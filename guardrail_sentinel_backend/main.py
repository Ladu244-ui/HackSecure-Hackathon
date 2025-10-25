from fastapi import FastAPI
from api.routes import router
import os
import uvicorn
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Guardrail Sentinel API",
    description="API for testing prompts against security guardrails",
    version="1.0.0",
    docs_url="/docs",   # will serve the interactive Swagger UI
    # redoc_url="/redoc"   # will serve the ReDoc documentation
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://192.168.56.1:3000",  # Your frontend origin
        "http://localhost:3000/",    # Alternative localhost
        # Add other origins if needed
    ],
    allow_credentials=True,
    allow_methods=["*"],  # Or specify ["GET", "POST", etc.]
    allow_headers=["*"],
)

app.include_router(router)

if not os.path.exists("reports/generated"):
    os.makedirs("reports/generated")

# Run using `uvicorn main:app --reload`

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000) 
