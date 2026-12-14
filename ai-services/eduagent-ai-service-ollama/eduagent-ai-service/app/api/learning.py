import json
import re
import sqlite3
from contextlib import closing
from datetime import datetime, timezone
from typing import Any
from uuid import uuid4

from fastapi import APIRouter, HTTPException, Query

from app.config import ROOT_DIR
from app.services.llm_service import LLMError, ollama_service
from app.agents.router import run_agent
from app.agents.tutor import tutor_reply

router = APIRouter()
DATABASE_PATH = ROOT_DIR / "storage" / "learning.sqlite3"

COURSES = [
    {
        "id": "java-dsa",
        "title": "Java & Data Structures",
        "subtitle": "Build strong programming fundamentals",
        "category": "Programming",
        "level": "Beginner",
        "duration": "8 weeks",
        "lessons": 42,
        "rating": 4.9,
        "students": "2.4k",
        "instructor": "EduAgent Learning Team",
        "icon": "Code2",
        "tags": ["Java", "DSA", "Problem Solving"],
        "description": "Learn Java fundamentals, object-oriented programming, essential data structures, algorithms, and problem-solving techniques.",
        "modules": ["Java foundations", "Object-oriented programming", "Data structures", "Algorithms"],
    },
    {
        "id": "fullstack",
        "title": "Full Stack Web Development",
        "subtitle": "Create modern, responsive web applications",
        "category": "Web Development",
        "level": "Intermediate",
        "duration": "10 weeks",
        "lessons": 56,
        "rating": 4.8,
        "students": "1.8k",
        "instructor": "EduAgent Learning Team",
        "icon": "Globe",
        "tags": ["React", "Node.js", "MongoDB"],
        "description": "Explore frontend development, REST APIs, backend fundamentals, databases, authentication, and full-stack project development.",
        "modules": ["Web foundations", "Frontend development", "Backend APIs", "Full-stack projects"],
    },
    {
        "id": "agentic-ai",
        "title": "Agentic AI & LLMs",
        "subtitle": "Understand intelligent AI-powered workflows",
        "category": "Artificial Intelligence",
        "level": "Advanced",
        "duration": "6 weeks",
        "lessons": 35,
        "rating": 5.0,
        "students": "980",
        "instructor": "EduAgent Learning Team",
        "icon": "BrainCircuit",
        "tags": ["LLMs", "AI Agents", "RAG"],
        "description": "Explore large language models, tool calling, agent workflows, retrieval-augmented generation, and AI application architecture.",
        "modules": ["LLM foundations", "Agent workflows", "Retrieval-augmented generation", "AI application design"],
    },
    {
        "id": "sql",
        "title": "SQL & Database Design",
        "subtitle": "Query, model, and manage data confidently",
        "category": "Databases",
        "level": "Beginner",
        "duration": "4 weeks",
        "lessons": 28,
        "rating": 4.7,
        "students": "1.2k",
        "instructor": "EduAgent Learning Team",
        "icon": "Database",
        "tags": ["SQL", "MySQL", "Database Design"],
        "description": "Learn relational database concepts, SQL queries, joins, normalization, constraints, and practical database design.",
        "modules": ["Relational data", "SQL queries", "Joins and aggregation", "Database design"],
    },
    {
        "id": "python",
        "title": "Python Programming",
        "subtitle": "Start coding with a versatile language",
        "category": "Programming",
        "level": "Beginner",
        "duration": "5 weeks",
        "lessons": 32,
        "rating": 4.8,
        "students": "2.1k",
        "instructor": "EduAgent Learning Team",
        "icon": "Code2",
        "tags": ["Python", "Functions", "OOP"],
        "description": "Get comfortable with Python syntax, collections, functions, object-oriented programming, file handling, and practical exercises.",
        "modules": ["Python basics", "Functions and collections", "Object-oriented Python", "Practical projects"],
    },
    {
        "id": "software-engineering",
        "title": "Software Engineering",
        "subtitle": "Turn ideas into maintainable software",
        "category": "Computer Science",
        "level": "Intermediate",
        "duration": "5 weeks",
        "lessons": 30,
        "rating": 4.6,
        "students": "760",
        "instructor": "EduAgent Learning Team",
        "icon": "Layers3",
        "tags": ["SDLC", "Design Patterns", "Testing"],
        "description": "Understand software development life cycles, requirements, architecture, design principles, testing, and maintenance.",
        "modules": ["Requirements and design", "Architecture and patterns", "Testing", "Delivery and maintenance"],
    },
]
COURSE_BY_ID = {course["id"]: course for course in COURSES}

QUIZ_CATALOG = [
    ("Java fundamentals", "Programming", "Beginner", "Practice variables, control flow, and object-oriented Java."),
    ("Data structures", "Computer Science", "Intermediate", "Review common data structures and their trade-offs."),
    ("Web development", "Web Development", "Intermediate", "Check your understanding of modern web application concepts."),
    ("Artificial intelligence", "Artificial Intelligence", "Advanced", "Practice core concepts in machine learning and AI agents."),
    ("Database systems", "Databases", "Beginner", "Review relational databases, SQL, and data modeling."),
    ("Computer science basics", "Computer Science", "Beginner", "Build confidence with foundational computer science concepts."),
]
QUIZ_COLORS = ["#B9A36A", "#71AFA5", "#9B91D5", "#D69B77", "#79A5CF", "#C49BAE"]


def _connect() -> sqlite3.Connection:
    DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DATABASE_PATH, timeout=10)
    connection.row_factory = sqlite3.Row
    connection.execute(
        """CREATE TABLE IF NOT EXISTS learning_records (
            student_id TEXT NOT NULL,
            record_type TEXT NOT NULL,
            record_id TEXT NOT NULL,
            payload TEXT NOT NULL,
            PRIMARY KEY (student_id, record_type, record_id)
        )"""
    )
    return connection


def _student_id(value: str | None) -> str:
    if value is None or not value.strip():
        raise HTTPException(status_code=400, detail="An authenticated student ID is required.")
    return value.strip()


def _get_record(student_id: str, record_type: str, record_id: str) -> dict[str, Any] | None:
    with closing(_connect()) as connection:
        row = connection.execute(
            "SELECT payload FROM learning_records WHERE student_id = ? AND record_type = ? AND record_id = ?",
            (student_id, record_type, record_id),
        ).fetchone()
    return json.loads(row["payload"]) if row else None


def _list_records(student_id: str, record_type: str) -> list[dict[str, Any]]:
    with closing(_connect()) as connection:
        rows = connection.execute(
            "SELECT payload FROM learning_records WHERE student_id = ? AND record_type = ? ORDER BY rowid DESC",
            (student_id, record_type),
        ).fetchall()
    return [json.loads(row["payload"]) for row in rows]


def _save_record(student_id: str, record_type: str, record_id: str, payload: dict[str, Any]) -> None:
    with closing(_connect()) as connection:
        connection.execute(
            """INSERT INTO learning_records (student_id, record_type, record_id, payload)
               VALUES (?, ?, ?, ?)
               ON CONFLICT(student_id, record_type, record_id)
               DO UPDATE SET payload = excluded.payload""",
            (student_id, record_type, record_id, json.dumps(payload)),
        )
        connection.commit()


def _delete_record(student_id: str, record_type: str, record_id: str) -> bool:
    with closing(_connect()) as connection:
        result = connection.execute(
            "DELETE FROM learning_records WHERE student_id = ? AND record_type = ? AND record_id = ?",
            (student_id, record_type, record_id),
        )
        connection.commit()
    return result.rowcount > 0


def _course_modules(course: dict[str, Any]) -> list[dict[str, Any]]:
    lesson_steps = [
        "Introduction",
        "Core concepts",
        "Worked example",
        "Guided practice",
        "Common pitfalls",
        "Applied challenge",
        "Review and reflect",
        "Knowledge check",
        "Mini project",
        "Further practice",
    ]
    module_titles = course["modules"]
    base_count, remainder = divmod(course["lessons"], len(module_titles))
    modules = []
    for module_index, module_title in enumerate(module_titles):
        lesson_count = base_count + (1 if module_index < remainder else 0)
        lessons = []
        for lesson_index in range(lesson_count):
            step = lesson_steps[lesson_index % len(lesson_steps)]
            part = lesson_index // len(lesson_steps)
            title = f"{step}: {module_title}"
            if part:
                title += f" (Part {part + 1})"
            lessons.append({
                "id": f"{course['id']}-lesson-{module_index + 1}-{lesson_index + 1}",
                "title": title,
                "duration": f"{10 + lesson_index % 5 * 5} min",
                "type": "Reading" if lesson_index % 2 else "Lesson",
            })
        modules.append({
            "id": f"{course['id']}-module-{module_index + 1}",
            "title": module_title,
            "lessons": lessons,
        })
    return modules


def _course_progress(student_id: str, course_id: str) -> dict[str, Any]:
    return _get_record(student_id, "course_progress", course_id) or {
        "completed_lessons": [],
        "current_lesson": None,
    }


def _course_response(course: dict[str, Any], student_id: str) -> dict[str, Any]:
    result = {key: value for key, value in course.items() if key != "modules"}
    result["modules"] = _course_modules(course)
    progress = _course_progress(student_id, course["id"])
    total_lessons = sum(len(module["lessons"]) for module in result["modules"])
    result["progress"] = round(len(progress["completed_lessons"]) * 100 / total_lessons)
    return result


@router.get("/courses")
async def list_courses(student_id: str = Query(...)):
    learner = _student_id(student_id)
    return [_course_response(course, learner) for course in COURSES]


@router.get("/courses/{course_id}")
async def get_course(course_id: str, student_id: str = Query(...)):
    course = COURSE_BY_ID.get(course_id)
    if course is None:
        raise HTTPException(status_code=404, detail="Course not found.")
    return _course_response(course, _student_id(student_id))


@router.get("/courses/{course_id}/progress")
async def get_course_progress(course_id: str, student_id: str = Query(...)):
    if course_id not in COURSE_BY_ID:
        raise HTTPException(status_code=404, detail="Course not found.")
    return _course_progress(_student_id(student_id), course_id)


@router.put("/courses/{course_id}/progress")
async def update_course_progress(course_id: str, body: dict[str, Any]):
    if course_id not in COURSE_BY_ID:
        raise HTTPException(status_code=404, detail="Course not found.")
    learner = _student_id(body.get("student_id"))
    completed = body.get("completed_lessons", [])
    if not isinstance(completed, list) or not all(isinstance(item, str) for item in completed):
        raise HTTPException(status_code=422, detail="completed_lessons must be a list of lesson IDs.")
    lesson_ids = {
        lesson["id"]
        for module in _course_modules(COURSE_BY_ID[course_id])
        for lesson in module["lessons"]
    }
    if any(item not in lesson_ids for item in completed):
        raise HTTPException(status_code=422, detail="One or more lesson IDs do not belong to this course.")
    current_lesson = body.get("current_lesson")
    if current_lesson is not None and current_lesson not in lesson_ids:
        raise HTTPException(status_code=422, detail="current_lesson does not belong to this course.")
    progress = {"completed_lessons": list(dict.fromkeys(completed)), "current_lesson": current_lesson}
    _save_record(learner, "course_progress", course_id, progress)
    return progress


@router.post("/courses/{course_id}/content")
async def generate_course_content(course_id: str, body: dict[str, Any]):
    course = COURSE_BY_ID.get(course_id)
    if course is None:
        raise HTTPException(status_code=404, detail="Course not found.")
    lesson_title = str(body.get("lesson_title", "")).strip()
    module_title = str(body.get("module_title", "")).strip()
    if not lesson_title:
        raise HTTPException(status_code=422, detail="lesson_title is required.")
    prompt = (
        f"Teach the lesson '{lesson_title}' in the module '{module_title}' "
        f"from the course '{course['title']}'. Explain key ideas accurately, "
        "then give one short practice exercise. Keep the answer focused."
    )
    try:
        answer = (await tutor_reply(prompt))["answer"]
    except LLMError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    return {
        "content": answer,
        "practice": f"Write a small example that demonstrates {lesson_title.lower()}, then explain each step.",
        "key_points": [],
        "references": [],
    }


def _duration_days(value: Any) -> int:
    match = re.search(r"\d+", str(value or "8 weeks"))
    amount = int(match.group()) if match else 8
    duration = str(value).lower()
    if "month" in duration:
        amount *= 30
    elif "week" in duration:
        amount *= 7
    elif "day" not in duration:
        amount *= 7
    return max(1, min(amount, 30))


def _hours_per_day(value: Any) -> float:
    text = str(value or "1 hour").lower()
    match = re.search(r"\d+(?:\.\d+)?", text)
    amount = float(match.group()) if match else 1.0
    if "minute" in text:
        amount /= 60
    return max(0.25, min(amount, 12))


def _roadmap_modules(goal: str, days: int) -> list[dict[str, Any]]:
    weeks = max(1, (days + 6) // 7)
    return [
        {
            "title": f"Week {week + 1}: {goal}",
            "lessons": [{"title": f"Study and practise {goal}", "duration": "45 min"}],
        }
        for week in range(weeks)
    ]


@router.get("/roadmaps")
async def list_roadmaps(student_id: str = Query(...)):
    return _list_records(_student_id(student_id), "roadmap")


@router.post("/roadmaps")
async def create_roadmap(body: dict[str, Any]):
    learner = _student_id(body.get("student_id"))
    goal = body.get("goal")
    if not isinstance(goal, str) or len(goal.strip()) < 3:
        raise HTTPException(status_code=422, detail="goal must contain at least 3 characters.")
    goal = goal.strip()
    days = _duration_days(body.get("duration"))
    hours = _hours_per_day(body.get("hours"))
    level = str(body.get("level", "Beginner")).strip().title()
    preference = str(body.get("preference", "Project-based")).strip()
    try:
        plan = await run_agent("planner", {
            "topic": goal,
            "level": level.lower(),
            "days": days,
            "hours_per_day": hours,
            "goal": f"{goal}. Learning preference: {preference}.",
        })
    except LLMError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    modules = _roadmap_modules(goal, days)
    roadmap = {
        "id": str(uuid4()),
        "title": goal,
        "category": "Computer Science",
        "description": plan["response"],
        "status": "In progress",
        "total": len(modules),
        "completed": 0,
        "level": level,
        "duration": body.get("duration", "8 weeks"),
        "hours": body.get("hours", "1 hour"),
        "preference": preference,
        "modules": modules,
        "completed_lessons": [],
        "created_at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S"),
    }
    _save_record(learner, "roadmap", roadmap["id"], roadmap)
    return roadmap


@router.get("/roadmaps/{roadmap_id}")
async def get_roadmap(roadmap_id: str, student_id: str = Query(...)):
    roadmap = _get_record(_student_id(student_id), "roadmap", roadmap_id)
    if roadmap is None:
        raise HTTPException(status_code=404, detail="Roadmap not found.")
    return roadmap


@router.put("/roadmaps/{roadmap_id}/progress")
async def update_roadmap_progress(roadmap_id: str, body: dict[str, Any]):
    learner = _student_id(body.get("student_id"))
    roadmap = _get_record(learner, "roadmap", roadmap_id)
    if roadmap is None:
        raise HTTPException(status_code=404, detail="Roadmap not found.")
    completed = body.get("completed_lessons", [])
    if not isinstance(completed, list) or not all(isinstance(item, str) for item in completed):
        raise HTTPException(status_code=422, detail="completed_lessons must be a list of lesson keys.")
    lesson_keys = {
        f"{module_index}-{lesson_index}"
        for module_index, module in enumerate(roadmap["modules"])
        for lesson_index, _ in enumerate(module["lessons"])
    }
    if any(key not in lesson_keys for key in completed):
        raise HTTPException(status_code=422, detail="One or more lesson keys do not belong to this roadmap.")
    roadmap["completed_lessons"] = list(dict.fromkeys(completed))
    roadmap["completed"] = len(roadmap["completed_lessons"])
    roadmap["status"] = "Completed" if roadmap["completed"] == roadmap["total"] else "In progress"
    _save_record(learner, "roadmap", roadmap_id, roadmap)
    return roadmap


@router.get("/study-tasks")
async def list_study_tasks(student_id: str = Query(...)):
    return _list_records(_student_id(student_id), "study_task")


@router.post("/study-tasks")
async def create_study_task(body: dict[str, Any]):
    learner = _student_id(body.get("student_id"))
    title = body.get("title")
    if not isinstance(title, str) or not title.strip():
        raise HTTPException(status_code=422, detail="title is required.")
    task = {key: value for key, value in body.items() if key != "student_id"}
    task["id"] = str(uuid4())
    task["title"] = title.strip()
    task.setdefault("completed", False)
    _save_record(learner, "study_task", task["id"], task)
    return task


@router.put("/study-tasks/{task_id}")
async def update_study_task(task_id: str, body: dict[str, Any]):
    learner = _student_id(body.get("student_id"))
    task = _get_record(learner, "study_task", task_id)
    if task is None:
        raise HTTPException(status_code=404, detail="Study task not found.")
    task.update({key: value for key, value in body.items() if key not in {"student_id", "id"}})
    title = task.get("title")
    if not isinstance(title, str) or not title.strip():
        raise HTTPException(status_code=422, detail="title is required.")
    task["title"] = title.strip()
    _save_record(learner, "study_task", task_id, task)
    return task


@router.delete("/study-tasks/{task_id}")
async def delete_study_task(task_id: str, student_id: str = Query(...)):
    if not _delete_record(_student_id(student_id), "study_task", task_id):
        raise HTTPException(status_code=404, detail="Study task not found.")
    return {"deleted": True}


@router.get("/quizzes")
async def list_quizzes(student_id: str = Query(...)):
    _student_id(student_id)
    return [
        {
            "id": f"catalog-{index + 1}",
            "title": title,
            "topic": title,
            "category": category,
            "level": level,
            "description": description,
            "question_count": 5,
            "duration": "10 min",
            "color": QUIZ_COLORS[index],
        }
        for index, (title, category, level, description) in enumerate(QUIZ_CATALOG)
    ]


def _extract_json(text: str) -> dict[str, Any]:
    candidate = text.strip()
    if candidate.startswith("```"):
        candidate = candidate.split("\n", 1)[-1].rsplit("```", 1)[0].strip()
    start, end = candidate.find("{"), candidate.rfind("}")
    if start < 0 or end < start:
        raise ValueError("The model response did not contain a JSON object.")
    value = json.loads(candidate[start:end + 1])
    if not isinstance(value, dict):
        raise ValueError("The model response must be a JSON object.")
    return value


def _validate_questions(value: dict[str, Any], expected_count: int) -> list[dict[str, Any]]:
    questions = value.get("questions")
    if not isinstance(questions, list) or len(questions) != expected_count:
        raise ValueError(f"The model must return exactly {expected_count} questions.")
    validated = []
    for question in questions:
        if not isinstance(question, dict):
            raise ValueError("Each question must be an object.")
        prompt = question.get("q")
        options = question.get("options")
        answer = question.get("answer")
        explanation = question.get("explanation")
        if (
            not isinstance(prompt, str)
            or not prompt.strip()
            or not isinstance(options, list)
            or len(options) < 2
            or len(options) > 6
            or not all(isinstance(option, str) and option.strip() for option in options)
            or not isinstance(answer, int)
            or isinstance(answer, bool)
            or answer < 0
            or answer >= len(options)
            or not isinstance(explanation, str)
            or not explanation.strip()
        ):
            raise ValueError("A generated question did not match the required format.")
        validated.append({
            "q": prompt.strip(),
            "options": options,
            "answer": answer,
            "explanation": explanation.strip(),
        })
    return validated


@router.post("/quizzes")
async def generate_quiz(body: dict[str, Any]):
    learner = _student_id(body.get("student_id"))
    topic = str(body.get("topic", "")).strip()
    if not topic:
        raise HTTPException(status_code=422, detail="topic is required.")
    level = str(body.get("level", "Beginner")).strip().title()
    try:
        question_count = int(body.get("question_count", 5))
    except (TypeError, ValueError) as exc:
        raise HTTPException(status_code=422, detail="question_count must be an integer.") from exc
    if question_count < 1 or question_count > 10:
        raise HTTPException(status_code=422, detail="question_count must be between 1 and 10.")
    prompt = (
        f"Create exactly {question_count} multiple-choice questions about {topic} "
        f"for a {level} student. Return only a JSON object with a 'questions' array. "
        "Each question must have 'q' (string), 'options' (four strings), 'answer' "
        "(zero-based integer index), and 'explanation' (string). Ensure exactly one "
        "correct answer per question."
    )
    try:
        raw = await ollama_service.generate(
            prompt,
            system="You are a careful educational assessment author. Return valid JSON only.",
            temperature=0.1,
            response_format="json",
            num_predict=max(256, question_count * 50),
        )
        questions = _validate_questions(_extract_json(raw), question_count)
    except LLMError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except (ValueError, json.JSONDecodeError) as exc:
        raise HTTPException(status_code=502, detail=f"Could not validate generated quiz: {exc}") from exc
    quiz = {
        "id": str(uuid4()),
        "title": f"{topic} quiz",
        "topic": topic,
        "category": body.get("category") or "Computer Science",
        "level": level,
        "description": f"AI-generated {level.lower()} practice questions on {topic}.",
        "question_count": len(questions),
        "duration": f"{max(5, len(questions) * 2)} min",
        "color": QUIZ_COLORS[0],
        "questions": questions,
    }
    _save_record(learner, "quiz", quiz["id"], quiz)
    return quiz


@router.get("/quizzes/attempts")
async def list_quiz_attempts(student_id: str = Query(...)):
    return _list_records(_student_id(student_id), "quiz_attempt")


@router.post("/quizzes/{quiz_id}/attempts")
async def submit_quiz_attempt(quiz_id: str, body: dict[str, Any]):
    learner = _student_id(body.get("student_id"))
    quiz = _get_record(learner, "quiz", quiz_id)
    if quiz is None:
        raise HTTPException(status_code=404, detail="Quiz not found.")
    answers = body.get("answers")
    if not isinstance(answers, list) or len(answers) != len(quiz["questions"]):
        raise HTTPException(status_code=422, detail="Submit one answer for each quiz question.")
    correct = sum(
        isinstance(answer, int)
        and not isinstance(answer, bool)
        and answer == question["answer"]
        for answer, question in zip(answers, quiz["questions"])
    )
    total = len(quiz["questions"])
    attempt = {
        "id": str(uuid4()),
        "quiz_id": quiz_id,
        "title": quiz["title"],
        "correct": correct,
        "total": total,
        "score": round(correct * 100 / total),
        "created_at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S"),
    }
    _save_record(learner, "quiz_attempt", attempt["id"], attempt)
    return attempt
