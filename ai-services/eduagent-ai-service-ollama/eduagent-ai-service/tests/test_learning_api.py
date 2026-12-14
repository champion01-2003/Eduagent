import json

from fastapi.testclient import TestClient

from app.api import learning, routes
from app.main import app

client = TestClient(app)


def test_learning_data_is_persistent_and_scoped_to_student(tmp_path, monkeypatch):
    monkeypatch.setattr(learning, "DATABASE_PATH", tmp_path / "learning.sqlite3")

    created = client.post(
        "/api/learning/study-tasks",
        json={
            "student_id": "student-1",
            "title": "Review recursion",
            "subject": "Java",
            "date": "2026-12-03",
            "startTime": "09:00",
            "duration": 45,
            "priority": "High",
            "type": "Practice",
        },
    )

    assert created.status_code == 200
    task_id = created.json()["id"]
    assert client.get(
        "/api/learning/study-tasks", params={"student_id": "student-1"}
    ).json()[0]["title"] == "Review recursion"
    assert client.get(
        "/api/learning/study-tasks", params={"student_id": "student-2"}
    ).json() == []

    updated = client.put(
        f"/api/learning/study-tasks/{task_id}",
        json={"student_id": "student-1", "completed": True},
    )
    assert updated.status_code == 200
    assert updated.json()["completed"] is True


def test_course_progress_rejects_lesson_ids_from_another_course():
    response = client.put(
        "/api/learning/courses/python/progress",
        json={
            "student_id": "student-1",
            "completed_lessons": ["java-dsa-lesson-1-1"],
        },
    )

    assert response.status_code == 422


def test_course_catalog_has_matching_lesson_count_and_scoped_progress(tmp_path, monkeypatch):
    monkeypatch.setattr(learning, "DATABASE_PATH", tmp_path / "learning.sqlite3")

    course = client.get(
        "/api/learning/courses/python", params={"student_id": "student-1"}
    ).json()
    lessons = [
        lesson
        for module in course["modules"]
        for lesson in module["lessons"]
    ]
    assert len(lessons) == course["lessons"]
    assert len({lesson["id"] for lesson in lessons}) == len(lessons)

    response = client.put(
        "/api/learning/courses/python/progress",
        json={
            "student_id": "student-1",
            "completed_lessons": [lessons[0]["id"]],
            "current_lesson": lessons[1]["id"],
        },
    )
    assert response.status_code == 200
    assert client.get(
        "/api/learning/courses/python/progress",
        params={"student_id": "student-1"},
    ).json()["completed_lessons"] == [lessons[0]["id"]]
    assert client.get(
        "/api/learning/courses/python/progress",
        params={"student_id": "student-2"},
    ).json()["completed_lessons"] == []


def test_roadmap_generation_and_progress_are_persisted(tmp_path, monkeypatch):
    monkeypatch.setattr(learning, "DATABASE_PATH", tmp_path / "learning.sqlite3")

    async def fake_run_agent(mode, payload):
        assert mode == "planner"
        assert payload["topic"] == "Learn graph algorithms"
        return {"response": "A generated weekly learning plan."}

    monkeypatch.setattr(learning, "run_agent", fake_run_agent)
    created = client.post(
        "/api/learning/roadmaps",
        json={
            "student_id": "student-1",
            "goal": "Learn graph algorithms",
            "level": "Beginner",
            "duration": "2 weeks",
            "hours": "1 hour",
            "preference": "Practice-based",
        },
    )

    assert created.status_code == 200
    roadmap = created.json()
    assert roadmap["description"] == "A generated weekly learning plan."
    assert len(roadmap["modules"]) == 2
    roadmap_id = roadmap["id"]

    updated = client.put(
        f"/api/learning/roadmaps/{roadmap_id}/progress",
        json={"student_id": "student-1", "completed_lessons": ["0-0", "1-0"]},
    )
    assert updated.status_code == 200
    assert updated.json()["status"] == "Completed"
    assert client.get(
        f"/api/learning/roadmaps/{roadmap_id}",
        params={"student_id": "student-1"},
    ).json()["completed"] == 2
    assert client.get(
        f"/api/learning/roadmaps/{roadmap_id}",
        params={"student_id": "student-2"},
    ).status_code == 404


def test_generated_quiz_is_graded_and_attempt_is_saved(tmp_path, monkeypatch):
    monkeypatch.setattr(learning, "DATABASE_PATH", tmp_path / "learning.sqlite3")
    generated = {
        "questions": [
            {
                "q": "Which structure uses FIFO order?",
                "options": ["Stack", "Queue", "Tree", "Graph"],
                "answer": 1,
                "explanation": "A queue removes items in the order they were added.",
            },
            {
                "q": "Which operation adds an item to a queue?",
                "options": ["Push", "Pop", "Enqueue", "Peek"],
                "answer": 2,
                "explanation": "Enqueue adds an item to the back of a queue.",
            },
        ]
    }

    async def fake_generate(*args, **kwargs):
        return json.dumps(generated)

    monkeypatch.setattr(learning.ollama_service, "generate", fake_generate)
    created = client.post(
        "/api/learning/quizzes",
        json={
            "student_id": "student-1",
            "topic": "Queues",
            "level": "Beginner",
            "question_count": 2,
        },
    )

    assert created.status_code == 200
    quiz = created.json()
    attempt = client.post(
        f"/api/learning/quizzes/{quiz['id']}/attempts",
        json={"student_id": "student-1", "answers": [1, 0]},
    )
    assert attempt.status_code == 200
    assert attempt.json()["correct"] == 1
    assert attempt.json()["total"] == 2
    assert attempt.json()["score"] == 50
    assert client.get(
        "/api/learning/quizzes/attempts", params={"student_id": "student-1"}
    ).json()[0]["quiz_id"] == quiz["id"]


def test_chat_returns_answer_and_remembers_conversation(monkeypatch):
    routes._conversation_history.clear()
    seen_histories = []

    async def fake_run_agent(mode, payload):
        seen_histories.append(payload["conversation_history"])
        return {"answer": "A guided explanation.", "response": "A guided explanation."}

    monkeypatch.setattr(routes, "run_agent", fake_run_agent)
    for message in ("What is a queue?", "Can you give an example?"):
        response = client.post(
            "/api/chat",
            json={
                "message": message,
                "student_id": "student-1",
                "conversation_id": "chat-1",
            },
        )
        assert response.status_code == 200
        assert response.json()["answer"] == "A guided explanation."

    assert seen_histories[0] == []
    assert seen_histories[1][-1] == {
        "role": "assistant",
        "content": "A guided explanation.",
    }
