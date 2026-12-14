import logging

from app.services.llm_service import ollama_service
from app.rag.retriever import retriever

logger = logging.getLogger(__name__)

SYSTEM = """You are EduAgent, a patient Socratic Computer Science tutor.
Teach accurately and clearly. Start by understanding the student's question.
Prefer a short explanation, a small example, and one guiding question.
Do not immediately dump a complete solution when a hint would help.
If retrieved notes are provided, prioritize them and mention when they do not fully answer the question.
Use readable Markdown."""

async def tutor_reply(message: str, conversation_history: list[dict] | None = None) -> dict:
    retrieval_failed = False
    try:
        matches = retriever.search(message)
    except Exception:
        logger.exception("Study-note retrieval failed; continuing without retrieved context.")
        retrieval_failed = True
        matches = []
    context = "\n\n".join(
        f"[Source: {m['source']} | relevance: {m['score']:.2f}]\n{m['text']}"
        for m in matches
    )
    if retrieval_failed:
        context = "Study notes could not be retrieved for this question."
    history_text = ""
    for item in (conversation_history or [])[-8:]:
        role = "Student" if item.get("role") == "user" else "EduAgent"
        content = str(item.get("content", ""))[:2000]
        if content:
            history_text += f"\n{role}: {content}"
    prompt = f"""Retrieved study material:
{context or "No matching study notes were retrieved."}

Recent conversation:
{history_text or "No previous conversation."}

Student's question:
{message}

Respond as the Socratic tutor."""
    answer = await ollama_service.generate(prompt, system=SYSTEM, num_predict=64)
    return {
        "answer": answer,
        "response": answer,
        "agent": "tutor",
        "sources": [
            {"source": m["source"], "score": round(m["score"], 4)}
            for m in matches
        ],
        "retrieval_warning": (
            "Study-note retrieval is unavailable." if retrieval_failed else None
        ),
    }
