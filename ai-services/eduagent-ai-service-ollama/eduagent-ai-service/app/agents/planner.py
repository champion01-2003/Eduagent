from app.config import settings
from app.services.llm_service import ollama_service

SYSTEM = """You are EduAgent's personalized learning planner.
Create realistic, structured Computer Science study plans.
Adapt to the student's available time, current level, goals, and weak topics.
Include daily tasks, practice, revision, and measurable outcomes."""

async def create_learning_plan(topic: str, level: str = "beginner",
                               days: int = 7, hours_per_day: float = 1.5,
                               weak_topics: list[str] | None = None,
                               goal: str = "") -> dict:
    days = max(1, min(int(days), 30))
    hours_per_day = max(0.25, min(float(hours_per_day), 12))
    prompt = f"""Create a {days}-day study plan.
Main topic: {topic}
Current level: {level}
Available study time: {hours_per_day} hours/day
Weak topics: {weak_topics or []}
Goal: {goal or "Build conceptual understanding and solve practice problems"}

For each day include:
- Concepts to study
- Practical coding/problem-solving task
- Revision/checkpoint
End with measurable completion criteria."""
    answer = await ollama_service.generate(
        prompt,
        system=SYSTEM,
        model=settings.ollama_reasoning_model,
        num_predict=256,
    )
    return {"answer": answer, "response": answer, "agent": "planner",
            "plan_parameters": {"topic": topic, "level": level, "days": days,
                                "hours_per_day": hours_per_day}}
