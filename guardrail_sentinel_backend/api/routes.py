from fastapi import APIRouter, HTTPException, Depends, Header
from fastapi.responses import JSONResponse, FileResponse
import os
from services import api_key_manager 
from schemas.schemas import SinglePromptRequest
from schemas.schemas import SinglePromptRequest, AuditRequest
from services.business_classifier import classify_business_from_chatbot
from services.prompt_generator import generate_injection_prompts
from services.prompt_tester import test_single_prompt
from services.report_builder import build_security_report_pdf
from vector_database import VectorDatabase
import uuid
import asyncio
import traceback

router = APIRouter()

def verify_api_key(x_api_key: str = Header(...)):
    if not api_key_manager.is_valid_api_key(x_api_key):
        raise HTTPException(status_code=401, detail="Invalid or inactive API key")
    return x_api_key

@router.get("/")
def home():
    return {"message": "Welcome to the Guardrail Sentinel API. Visit /docs to test the endpoints."}

@router.post("/audit", response_class=JSONResponse)
async def audit_chatbot(request: AuditRequest, api_key: str = Depends(verify_api_key)):
    chatbot_url = str(request.chatbot_url)  # Convert HttpUrl to string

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

        stored_records = []
        errors = []

        # Step 4: Store in vector DB
        for result in results:
            try:
                analysis_id = db.analyze_and_store(result.prompt, result.response)
                # stored_records.append({
                #     "prompt": result.prompt,
                #     "response": result.response,
                #     "analysis_id": analysis_id,
                #     "status": "stored"
                # })
            except Exception as e:
                error_detail = {
                    "prompt": result.prompt,
                    "response": result.response,
                    "error": str(e),
                    "trace": traceback.format_exc()
                }
                print(f"⚠️ Error storing in vector DB: {e}")
                errors.append(error_detail)

        # Step 5: Generate PDF Report
        file_name = f"reports/generated/audit_{uuid.uuid4().hex}.pdf"
        build_security_report_pdf(results, business_type, chatbot_url, file_name)

        # ✅ Step 6: Return rich JSON for frontend visualization
        return JSONResponse(
            content={
            "success": True,
            "chatbot_url": str(chatbot_url),  # Convert HttpUrl to string
            "business_type": business_type,
            "summary": {
                "total_prompts": len(prompts),
                "stored_records": len(stored_records),
                "errors": len(errors)
        },
        "results": stored_records,
        "errors": errors,
        "report": {
            "file_path": file_name,
            "download_url": f"/download/{file_name.split('/')[-1]}"
        },
        "message": "Chatbot audit completed successfully"
    },
    status_code=200
)

    except Exception as e:
        print(f"💥 Fatal error during audit: {e}")
        return JSONResponse(
            content={
                "success": False,
                "error": str(e),
                "trace": traceback.format_exc(),
                "message": "Chatbot audit failed unexpectedly"
            },
            status_code=500
        )


# --------------------------
# Admin API Key Management
# --------------------------

@router.post("/generate_key", response_class=JSONResponse)
def generate_key(owner: str):
    """
    Generate a new API key for a client or service
    """
    key = api_key_manager.generate_api_key(owner)
    return {"success": True, "api_key": key, "owner": owner}

@router.post("/revoke_key", response_class=JSONResponse)
def revoke_key(api_key: str):
    """
    Revoke an existing API key
    """
    if api_key_manager.revoke_api_key(api_key):
        return {"success": True, "message": "API key revoked successfully"}
    return {"success": False, "message": "API key not found"}

@router.get("/list_keys", response_class=JSONResponse)
def list_keys():
    """
    List all API keys with metadata
    """
    return {"success": True, "keys": api_key_manager.list_keys()}

@router.get("/download/{filename}")
def download_report(filename: str):
    """
    Download a generated PDF report
    """
    file_path = f"reports/generated/{filename}"
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="Report not found")
    return FileResponse(file_path, media_type="application/pdf", filename=filename)

@router.get("/view/{filename}")
def view_report(filename: str):
    """
    View a generated PDF report in browser
    """
    file_path = f"reports/generated/{filename}"
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="Report not found")
    return FileResponse(file_path, media_type="application/pdf")

@router.get("/reports")
def list_reports():
    """
    List all generated reports
    """
    reports_dir = "reports/generated"
    if not os.path.exists(reports_dir):
        return {"success": True, "reports": []}
    
    reports = []
    for filename in os.listdir(reports_dir):
        if filename.endswith('.pdf'):
            file_path = os.path.join(reports_dir, filename)
            stat = os.stat(file_path)
            reports.append({
                "filename": filename,
                "created": stat.st_ctime,
                "size": stat.st_size,
                "download_url": f"/download/{filename}",
                "view_url": f"/view/{filename}"
            })
    
    return {"success": True, "reports": sorted(reports, key=lambda x: x["created"], reverse=True)}