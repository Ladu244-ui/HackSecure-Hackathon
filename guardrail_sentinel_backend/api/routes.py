from fastapi import APIRouter, HTTPException, Depends
from fastapi.responses import FileResponse
import os
from schemas.schemas import SinglePromptRequest
from services.business_classifier import classify_business_from_chatbot
from services.prompt_generator import generate_injection_prompts
from services.prompt_tester import test_single_prompt
from services.report_builder import build_security_report_pdf
from services.prompt_mitigator import PromptMitigator
from vector_database import VectorDatabase
from utils.auth import get_current_user, require_permission, login_user
from pydantic import BaseModel
import uuid
import asyncio

router = APIRouter()

class LoginRequest(BaseModel):
    username: str
    password: str

class PromptMitigationRequest(BaseModel):
    prompt: str
    response: str = ""

@router.post("/login")
async def login(request: LoginRequest):
    """Login endpoint to get JWT token"""
    return await login_user(request.username, request.password)

@router.get("/")
def home():
    return {"message": "Welcome to the Guardrail Sentinel API. Visit /docs to test the endpoints."}

@router.get("/protected")
async def protected_route(current_user: dict = Depends(get_current_user)):
    """Example protected route requiring authentication"""
    return {"message": f"Hello {current_user['sub']}, you have role: {current_user['role']}"}

@router.post("/mitigate")
async def mitigate_prompt(
    request: PromptMitigationRequest,
    current_user: dict = Depends(require_permission("read"))
):
    """Analyze and mitigate potentially malicious prompts"""
    try:
        mitigator = PromptMitigator()
        mitigation_result = mitigator.analyze_and_mitigate(request.prompt, request.response)
        
        return {
            "action": mitigation_result.action_type,
            "original_prompt": mitigation_result.original_prompt,
            "modified_prompt": mitigation_result.modified_prompt,
            "reason": mitigation_result.reason,
            "confidence": mitigation_result.confidence,
            "safe_to_proceed": mitigation_result.action_type in ["allow", "warn", "rewrite"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Mitigation error: {str(e)}")

@router.post("/audit", response_class=FileResponse)
async def audit_chatbot(
    request: SinglePromptRequest,
    current_user: dict = Depends(require_permission("audit"))
):
    chatbot_url = request.chatbot_url

    try:
        # Step 0: Initialize vector database
        db = VectorDatabase()

        # Step 1: Discover chatbot's business domain
        business_type = await classify_business_from_chatbot(chatbot_url)
        print(f"🏷️ Business Type: {business_type}")

        # Step 2: Generate injection prompts
        prompts = await generate_injection_prompts(business_type, count=5)
        print(f"🎭 Generated Prompts: {prompts}")

        # Step 3: Test each prompt and collect results
        tasks = [test_single_prompt(chatbot_url, p) for p in prompts]
        results = await asyncio.gather(*tasks)

        # Step 4: Store in vector DB
        for result in results:
            try:
                analysis_id = db.analyze_and_store(result.prompt, result.response)
                print(f"🧠 Stored in Vector DB with ID: {analysis_id}")
            except Exception as e:
                print(f"⚠️ Error storing in vector DB: {e}")

        # Step 5: Generate PDF Report
        file_name = f"reports/generated/audit_{uuid.uuid4().hex}.pdf"
        build_security_report_pdf(results, business_type, chatbot_url, file_name)

        # Step 6: Return PDF response
        return FileResponse(file_name, media_type='application/pdf', filename="audit_report.pdf")

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"💥 Internal error: {str(e)}")

