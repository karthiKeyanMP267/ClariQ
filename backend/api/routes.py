from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy import desc, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from db.session import get_db
from models.question import Question
from models.schemas import AnalyzeResponse, DashboardResponse, QuestionOut, SessionCreate
from models.session import InterviewSession
from services.analysis_service import analyze_audio_file
from services.audio_utils import MissingAudioDependencyError

router = APIRouter()


@router.get("/questions", response_model=list[QuestionOut])
async def get_questions(db: AsyncSession = Depends(get_db)) -> list[QuestionOut]:
    result = await db.execute(select(Question))
    return [
        QuestionOut(id=q.id, prompt=q.prompt, category=q.category)
        for q in result.scalars().all()
    ]


@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_answer(
    audio: UploadFile = File(...),
    question_id: int | None = Form(None),
    question: str | None = Form(None),
    ideal_answer: str | None = Form(None),
    db: AsyncSession = Depends(get_db),
) -> AnalyzeResponse:
    prompt = question or ""
    ideal = ideal_answer or ""

    if question_id:
        result = await db.execute(select(Question).where(Question.id == question_id))
        record = result.scalar_one_or_none()
        if not record:
            raise HTTPException(status_code=404, detail="Question not found")
        prompt = record.prompt
        ideal = record.ideal_answer

    if not prompt:
        raise HTTPException(status_code=400, detail="Question prompt is required")

    try:
        analysis = await analyze_audio_file(audio, prompt, ideal)
    except MissingAudioDependencyError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    return AnalyzeResponse(**analysis)


@router.post("/session")
async def create_session(
    payload: SessionCreate,
    db: AsyncSession = Depends(get_db),
) -> dict[str, Any]:
    record = InterviewSession(
        question_id=payload.question_id,
        prompt=payload.prompt,
        transcript=payload.transcript,
        corrected_transcript=payload.corrected_transcript,
        sentiment=payload.sentiment,
        analysis=payload.analysis,
        scores=payload.scores,
        duration_seconds=payload.duration_seconds,
        words_per_minute=payload.words_per_minute,
        filler_words=payload.filler_words,
        overall_score=payload.scores.get("overall_score", 0.0),
    )
    db.add(record)
    await db.commit()
    await db.refresh(record)
    return {"id": str(record.id)}


@router.get("/dashboard", response_model=DashboardResponse)
async def get_dashboard(db: AsyncSession = Depends(get_db)) -> DashboardResponse:
    result = await db.execute(
        select(InterviewSession).order_by(desc(InterviewSession.created_at)).limit(30)
    )
    sessions = result.scalars().all()

    history = [
        {
            "id": str(session.id),
            "created_at": session.created_at,
            "prompt": session.prompt,
            "transcript": session.transcript,
            "scores": session.scores,
            "overall_score": session.overall_score,
        }
        for session in sessions
    ]

    averages = {}
    if sessions:
        scores = [session.scores for session in sessions]
        totals: dict[str, float] = {}
        for score_set in scores:
            for key, value in score_set.items():
                totals[key] = totals.get(key, 0.0) + float(value)
        averages = {key: round(total / len(scores), 2) for key, total in totals.items()}

    trend = [
        {
            "date": session.created_at.isoformat(),
            "overall_score": session.overall_score,
        }
        for session in reversed(sessions)
    ]

    return DashboardResponse(history=history, averages=averages, trend=trend)
