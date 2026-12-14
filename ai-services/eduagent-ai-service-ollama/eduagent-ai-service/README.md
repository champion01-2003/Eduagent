# EduAgent AI Service (Ollama)

## 1. Requirements
- Python 3.10+
- Ollama installed and running
- At least one Ollama model pulled locally
- Internet is needed the first time Sentence Transformers downloads its embedding model.

## 2. Install Ollama model
Recommended starting model:
```powershell
ollama pull llama3.2:3b
ollama list
```
If your Ollama build only has the `llama3.2` tag available, use that exact tag in `.env`.
Start Ollama (usually the desktop app starts the server automatically). Verify:
```powershell
ollama serve
```
Do not run a second `ollama serve` if the Ollama server is already running.

## 3. Install Python dependencies (Windows PowerShell)
Open PowerShell in the `eduagent-ai-service` directory. A short virtualenv path
avoids Windows path-length failures while installing PyTorch:
```powershell
py -3.12 -m venv C:\ea-venv
& C:\ea-venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
```
Edit `.env` only if your Ollama URL or model tag differs.
The default response token limit is tuned for CPU-only local inference; the
configured model is kept loaded for 24 hours after use to reduce warm-up delays.

## 4. Start service
```powershell
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
Open:
- http://127.0.0.1:8000/
- http://127.0.0.1:8000/health
- http://127.0.0.1:8000/docs

## 5. Test Ollama independently
In another PowerShell window:
```powershell
ollama list
ollama run llama3.2:3b "Explain arrays in simple terms"
```
If `ollama list` does not show the configured model, pull it or update `OLLAMA_MODEL`.

## 6. Test API endpoints
```powershell
Invoke-RestMethod http://127.0.0.1:8000/health

Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8000/chat `
  -ContentType "application/json" `
  -Body '{"message":"Explain stack and queue with an example","mode":"tutor"}'

Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8000/learning-plan `
  -ContentType "application/json" `
  -Body '{"topic":"Data Structures","level":"beginner","days":7,"hours_per_day":2,"weak_topics":["Stacks","Queues"]}'

Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8000/code/evaluate `
  -ContentType "application/json" `
  -Body '{"language":"java","problem":"Find maximum element","code":"int max = a[0];"}'

Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8000/assessment `
  -ContentType "application/json" `
  -Body '{"scores":{"Arrays":80,"Stacks":45,"Queues":65}}'

Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8000/ingest
```

The service also exposes `/api/chat`, `/api/learning-plan`, etc. for applications configured to use an `/api` prefix.

## 7. Add RAG notes
Put `.txt`, `.md`, or text-based `.pdf` files inside `data/cs_notes/`, then call `POST /ingest`.
Scanned PDFs without a text layer need OCR before ingestion.

## 8. AI and learning features
The service provides:
- Socratic tutoring with optional Qdrant-backed study-note retrieval.
- Static code review, assessment analysis, and personalized study-plan generation.
- AI-generated course lessons and multiple-choice quizzes.
- Per-student course and roadmap progress, study tasks, quiz attempts, and scores.

The `/api/learning/*` endpoints used by Spring Boot store learning records in
`storage/learning.sqlite3`. Records are scoped to the `student_id` supplied by
Spring Boot. Chat conversation context is held in memory for the lifetime of the
AI service and is scoped by student and conversation ID.

Code review analyzes submitted source as text and does not execute it. A secure,
isolated code-execution sandbox is not included.

## 9. Spring Boot integration
Spring Boot should POST JSON to `http://127.0.0.1:8000/chat` (or `/api/chat`) with:
```json
{
  "message": "Explain binary search",
  "mode": "tutor",
  "student_id": "42",
  "conversation_id": "chat-1",
  "conversation_history": []
}
```
The response format is:
```json
{
  "answer": "AI-generated answer...",
  "response": "AI-generated answer...",
  "agent": "tutor",
  "sources": []
}
```
The service also exposes `/api/code/evaluate`, `/api/assessment`, and
`/api/learning-plan`. Learning endpoints include courses and lesson content,
roadmaps and progress, study-task CRUD, and quiz generation and attempts.
The Spring Boot server must be able to reach the FastAPI host; if services run
in separate containers, `127.0.0.1` will not refer to the other container.

## 10. Important scope and safety
- Assessment scores are supplied by the caller. Quiz attempts and learning progress are persisted by the AI service; authentication remains the main backend's responsibility.
- RAG is optional for chat: if no notes are indexed, tutoring still works without retrieved sources.
- First RAG use downloads the embedding model and may take time.
