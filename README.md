# AI Interview Assistant


## Overview

Full-stack AI interview practice platform with voice recording, NLP analysis, and performance analytics.

## Project Structure

- `frontend/` Next.js App Router UI
- `backend/` FastAPI async API

## Requirements

- Node.js 20+
- Python 3.10+
- PostgreSQL 14+
- FFmpeg available in PATH (required for webm audio decoding)

## Backend Setup

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Frontend Setup

```bash
cd frontend
npm install
copy .env.example .env.local
npm run dev
```

## Sample API Responses

### POST /analyze

```json
{
  "transcript": "I led a migration from a monolith to services...",
  "corrected_transcript": "I led a migration from a monolith to services...",
  "sentiment": "positive",
  "evaluation": {
    "strengths": ["Clear structure", "Specific results"],
    "weaknesses": ["Limited metrics"],
    "improvements": ["Add concrete impact"]
  },
  "similarity_score": 8.2,
  "filler_words": {"um": 1, "uh": 0, "like": 2, "you know": 0, "so": 1, "actually": 0, "basically": 0, "total": 4},
  "words_per_minute": 148.3,
  "duration_seconds": 62.4,
  "scores": {
    "content_score": 8.2,
    "confidence_score": 8.5,
    "clarity_score": 7.8,
    "grammar_score": 8.9,
    "overall_score": 8.35
  }
}
```

### GET /dashboard

```json
{
  "history": [
    {
      "id": "9d6d4f2a-8d2d-4b24-a48d-1e89fd9e3b42",
      "created_at": "2026-04-29T10:42:31.551Z",
      "prompt": "Explain how you would design a scalable API for a high-traffic application.",
      "transcript": "I would start by...",
      "scores": {"content_score": 8.2, "confidence_score": 8.5, "clarity_score": 7.8, "grammar_score": 8.9, "overall_score": 8.35},
      "overall_score": 8.35
    }
  ],
  "averages": {"content_score": 7.9, "confidence_score": 7.6, "clarity_score": 7.4, "grammar_score": 8.1, "overall_score": 7.75},
  "trend": [
    {"date": "2026-04-29T10:42:31.551Z", "overall_score": 8.35}
  ]
}
```
