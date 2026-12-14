from collections import OrderedDict
from asyncio import Lock
import json

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from app.config import settings, ROOT_DIR
from app.services.llm_service import ollama_service, LLMError
from app.rag.retriever import retriever
from app.rag.ingest import ingest_directory
from app.agents.router import run_agent

router = APIRouter()
_conversation_history: OrderedDict[str, list[dict[str, str]]] = OrderedDict()
_conversation_lock = Lock()
_max_conversations = 500

class ChatRequest(BaseModel):
    message: str = Field(min_length=1)
    mode: str = "auto"
    student_id: str | None = None
    conversation_id: str | None = None
    conversation_history: list[dict] = Field(default_factory=list)

class CodeRequest(BaseModel):
    code: str = Field(min_length=1)
    language: str = "python"
    problem: str = ""
    expected_output: str = ""
    actual_output: str = ""

class AssessmentRequest(BaseModel):
    scores: dict[str, float]
    total_questions: int | None = None
    goal: str = ""

class PlannerRequest(BaseModel):
    topic: str = "Computer Science"
    level: str = "beginner"
    days: int = 7
    hours_per_day: float = 1.5
    weak_topics: list[str] = Field(default_factory=list)
    goal: str = ""

def _validate_size(value: str):
    if len(value) > settings.max_request_chars:
        raise HTTPException(status_code=413, detail="Request content is too large.")

async def _run(mode: str, payload: dict):
    try:
        return await run_agent(mode, payload)
    except LLMError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"AI processing failed: {exc}") from exc

@router.get("/health")
async def health():
    llm = await ollama_service.health()
    rag = retriever.status()
    return {
        "status": "ok",
        "service": settings.app_name,
        "llm": llm,
        "rag": rag,
    }

@router.get("/ollama/health")
async def ollama_health():
    return await ollama_service.health()

@router.post("/chat")
@router.post("/tutor")
async def chat(request: ChatRequest):
    _validate_size(request.message)
    if len(request.conversation_history) > 40:
        raise HTTPException(status_code=413, detail="Conversation history is too large.")
    _validate_size(json.dumps(request.conversation_history, ensure_ascii=False))

    history = request.conversation_history[-8:]
    conversation_key = None
    if request.conversation_id:
        conversation_key = f"{request.student_id or 'anonymous'}:{request.conversation_id}"
        async with _conversation_lock:
            if not history:
                history = list(_conversation_history.get(conversation_key, []))
            if conversation_key in _conversation_history:
                _conversation_history.move_to_end(conversation_key)

    payload = {
        "message": request.message,
        "conversation_history": history,
    }
    if request.student_id:
        payload["student_id"] = request.student_id
    if request.conversation_id:
        payload["conversation_id"] = request.conversation_id
    result = await _run(request.mode, payload)
    answer = result.get("answer") or result.get("response")
    if conversation_key and isinstance(answer, str) and answer.strip():
        async with _conversation_lock:
            updated = [*history, {"role": "user", "content": request.message},
                       {"role": "assistant", "content": answer}]
            _conversation_history[conversation_key] = updated[-8:]
            _conversation_history.move_to_end(conversation_key)
            while len(_conversation_history) > _max_conversations:
                _conversation_history.popitem(last=False)
    return result

@router.post("/code/evaluate")
@router.post("/code-review")
async def code_review(request: CodeRequest):
    _validate_size(request.code)
    return await _run("code", request.model_dump())

@router.post("/assessment")
async def assessment(request: AssessmentRequest):
    return await _run("assessment", request.model_dump())

@router.post("/learning-plan")
@router.post("/planner")
async def planner(request: PlannerRequest):
    return await _run("planner", request.model_dump())

@router.post("/agent/run")
async def generic_agent(payload: dict):
    mode = str(payload.get("mode", "auto"))
    _validate_size(str(payload))
    return await _run(mode, payload)

@router.post("/ingest")
async def ingest():
    notes_dir = ROOT_DIR / "data" / "cs_notes"
    try:
        return ingest_directory(notes_dir)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Ingestion failed: {exc}") from exc

@router.get("/rag/status")
async def rag_status():
    return retriever.status()
