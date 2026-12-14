# EduAgent Frontend

A zone-based React + Vite scaffold for the Agentic AI Learning Platform.

## Prerequisites
- Node.js 20 LTS (18+ should work with this Vite setup)
- npm
- Git

## Setup
```powershell
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm run dev
```
If `.env` already exists, keep it and set `VITE_API_BASE_URL=http://localhost:8080/api`.

## Run the integrated AI tutor locally

The local backend profile uses an in-memory H2 database, so PostgreSQL is not
required for this chat test. H2 data is cleared when the backend stops. Docker
is only required for the AI service's isolated code-execution endpoint; chat
uses the configured Gemini API key.

Start each service in a separate PowerShell terminal from the repository root:

```powershell
# Backend
Set-Location .\backend
.\mvnw.cmd "-Dspring-boot.run.profiles=local" spring-boot:run
```

```powershell
# AI service (configure GEMINI_API_KEY; optional GROQ_API_KEY fallback)
Set-Location .\ai-services\EduAgent\eduagent-ai-starter
..\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

```powershell
# Frontend
Set-Location .\frontend
npm run dev
```

Open `http://localhost:5173/register`, create an account, sign in, then open
`http://localhost:5173/student/tutor`. The tutor sends authenticated chat
requests through Spring Boot at `/api/ai/chat`, which forwards them to the AI
service at `http://localhost:8000/api/chat`. The backend proxy requires a
valid login token. Gemini is tried first; if it is unavailable, the AI service
uses Groq when `GROQ_API_KEY` is configured. Without a working provider, course
lessons, quizzes, and roadmaps use the service's local curriculum fallbacks.

The student course catalog and lesson content, study planner, runtime quiz
generation and saved attempts, and generated roadmaps with progress and
scheduled tasks are also connected through authenticated `/api/learning/**`
endpoints. Backend accounts use in-memory H2 in the local profile; learning
content, progress, quizzes, attempts, roadmaps, and study tasks are stored in
the AI service's local SQLite database.

## Design direction
Palette inspired by the supplied reference: ink navy `#1a2039`, muted brass `#b0a36e`, soft gray `#d9d8da`, and near-white `#f6f6f7`. Use generous whitespace, editorial typography, subtle borders, warm brass highlights, motion used purposefully, and a persistent light/dark theme toggle.

## Zones
- General: public pages, catalog, resources, roadmaps and authentication
- Student: learning dashboard, AI tutor, courses, quizzes, planner and progress
- Admin: content, users, analytics and AI monitoring

Other zones such as admin tools and general resources remain scaffolded and
are not part of this local student-learning integration.
