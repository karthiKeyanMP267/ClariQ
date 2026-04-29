from __future__ import annotations

import uuid
from datetime import datetime

from sqlalchemy import DateTime, Float, ForeignKey, JSON, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from db.base import Base


class InterviewSession(Base):
    __tablename__ = "sessions"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    question_id: Mapped[int | None] = mapped_column(ForeignKey("questions.id"), nullable=True)
    prompt: Mapped[str] = mapped_column(String(512))
    transcript: Mapped[str] = mapped_column(Text)
    corrected_transcript: Mapped[str] = mapped_column(Text)
    sentiment: Mapped[str] = mapped_column(String(32))
    analysis: Mapped[dict] = mapped_column(JSON)
    scores: Mapped[dict] = mapped_column(JSON)
    duration_seconds: Mapped[float] = mapped_column(Float)
    words_per_minute: Mapped[float] = mapped_column(Float)
    filler_words: Mapped[dict] = mapped_column(JSON)
    overall_score: Mapped[float] = mapped_column(Float)
