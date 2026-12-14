from functools import lru_cache
from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

ROOT_DIR = Path(__file__).resolve().parent.parent

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=ROOT_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    app_name: str = "EduAgent AI Service"
    app_version: str = "1.0.0"
    environment: str = "development"
    api_prefix: str = "/api"
    cors_origins: str = "*"

    ollama_base_url: str = "http://127.0.0.1:11434"
    ollama_model: str = "llama3.2:3b"
    ollama_reasoning_model: str = "llama3.2:3b"
    ollama_timeout: float = 300.0
    ollama_temperature: float = 0.3
    ollama_num_predict: int = 80
    ollama_num_ctx: int = 4096
    ollama_keep_alive: str = "24h"

    embedding_model: str = "sentence-transformers/all-MiniLM-L6-v2"
    qdrant_path: str = "./storage/qdrant"
    qdrant_collection: str = "eduagent_notes"
    retrieval_top_k: int = 4
    chunk_size: int = 900
    chunk_overlap: int = 150

    max_request_chars: int = 12000

    @property
    def allowed_origins(self) -> list[str]:
        value = self.cors_origins.strip()
        if value == "*":
            return ["*"]
        return [item.strip() for item in value.split(",") if item.strip()]

@lru_cache
def get_settings() -> Settings:
    return Settings()

settings = get_settings()
