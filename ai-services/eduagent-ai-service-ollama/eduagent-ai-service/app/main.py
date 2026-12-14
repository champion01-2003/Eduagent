
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.api.routes import router
from app.api.learning import router as learning_router

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Ollama-powered multi-agent AI service for EduAgent.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=settings.allowed_origins != ["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)
app.include_router(router, prefix=settings.api_prefix)
app.include_router(learning_router, prefix=f"{settings.api_prefix}/learning")

@app.get("/")
async def root():
    return {
        "message": "EduAgent AI Service is running",
        "docs": "/docs",
        "health": "/health",
        "api_health": f"{settings.api_prefix}/health",
    }
