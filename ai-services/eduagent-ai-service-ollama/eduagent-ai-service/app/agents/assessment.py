from app.config import settings
from app.services.llm_service import ollama_service

SYSTEM = """You are EduAgent's assessment analyst.
Analyze scores carefully, identify weaker topics, and give actionable recommendations.
Never change or fabricate the supplied scores. Explain the calculation briefly.
Return structured, student-friendly Markdown."""

async def assess_performance(scores: dict, total_questions: int | None = None,
                             student_goal: str = "") -> dict:
    normalized = {}
    for topic, score in scores.items():
        try:
            value = float(score)
        except (TypeError, ValueError):
            continue
        normalized[str(topic)] = max(0.0, min(100.0, value))
    if not normalized:
        raise ValueError("Provide scores as a non-empty topic-to-score object.")
    weak = sorted(normalized.items(), key=lambda item: item[1])[:3]
    prompt = f"""Topic scores (percentage):
{normalized}

Lowest scoring topics:
{weak}

Total questions (if supplied): {total_questions or "Not supplied"}
Student goal: {student_goal or "Improve overall Computer Science performance"}

Provide:
1. Overall performance summary.
2. Weak topics and why they need attention.
3. A practical 7-day revision plan.
4. Suggested practice activities.
5. Encouragement without exaggerating the results."""
    answer = await ollama_service.generate(
        prompt,
        system=SYSTEM,
        model=settings.ollama_reasoning_model,
        num_predict=192,
    )
    return {"answer": answer, "response": answer, "agent": "assessment",
            "normalized_scores": normalized,
            "weak_topics": [{"topic": t, "score": s} for t, s in weak]}
