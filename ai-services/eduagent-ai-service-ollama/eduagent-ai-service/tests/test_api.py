from fastapi.testclient import TestClient
from app.main import app
from app.rag.retriever import retriever
from app.services.llm_service import LLMError, ollama_service

client = TestClient(app)

def test_root():
    response = client.get("/")
    assert response.status_code == 200
    assert "EduAgent" in response.json()["message"]

def test_health_route_exists():
    response = client.get("/health")
    assert response.status_code == 200
    assert "llm" in response.json()

def test_chat_rejects_empty_message():
    response = client.post("/chat", json={"message": ""})
    assert response.status_code == 422

def test_chat_route_reports_unavailable_model(monkeypatch):
    monkeypatch.setattr(retriever, "search", lambda message: [])

    async def unavailable_model(*args, **kwargs):
        raise LLMError("Ollama is unavailable.")

    monkeypatch.setattr(ollama_service, "generate", unavailable_model)
    response = client.post("/chat", json={"message": "Explain arrays"})
    assert response.status_code == 503
    assert response.json()["detail"] == "Ollama is unavailable."
