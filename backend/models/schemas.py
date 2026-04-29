from __future__ import annotations

from datetime import datetime
from pydantic import BaseModel, Field


class QuestionOut(BaseModel):
    id: int
    prompt: str
    category: str


class AnalyzeResponse(BaseModel):
    transcript: str
    corrected_transcript: str
    sentiment: str
    evaluation: dict
    similarity_score: float
    filler_words: dict
    words_per_minute: float
    duration_seconds: float
    scores: dict


class SessionCreate(BaseModel):
    question_id: int | None = None
    prompt: str
    transcript: str
    corrected_transcript: str
    sentiment: str
    analysis: dict
    scores: dict
    duration_seconds: float
    words_per_minute: float
    filler_words: dict


class SessionOut(BaseModel):
    id: str
    created_at: datetime
    prompt: str
    transcript: str
    scores: dict
    overall_score: float


class DashboardResponse(BaseModel):
    history: list[SessionOut]
    averages: dict = Field(default_factory=dict)
    trend: list[dict] = Field(default_factory=list)
