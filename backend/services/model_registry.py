from __future__ import annotations

import asyncio
from typing import Any

import whisper
from sentence_transformers import SentenceTransformer
from transformers import pipeline

from core.config import settings

_MODEL_CACHE: dict[str, Any] = {}
_LOCK = asyncio.Lock()


async def get_whisper_model() -> Any:
    async with _LOCK:
        if "whisper" not in _MODEL_CACHE:
            _MODEL_CACHE["whisper"] = await asyncio.to_thread(
                whisper.load_model, settings.WHISPER_MODEL
            )
    return _MODEL_CACHE["whisper"]


async def get_grammar_pipeline() -> Any:
    async with _LOCK:
        if "grammar" not in _MODEL_CACHE:
            _MODEL_CACHE["grammar"] = await asyncio.to_thread(
                pipeline, "text2text-generation", model=settings.GRAMMAR_MODEL
            )
    return _MODEL_CACHE["grammar"]


async def get_flan_pipeline() -> Any:
    async with _LOCK:
        if "flan" not in _MODEL_CACHE:
            _MODEL_CACHE["flan"] = await asyncio.to_thread(
                pipeline, "text2text-generation", model=settings.FLAN_MODEL
            )
    return _MODEL_CACHE["flan"]


async def get_sentiment_pipeline() -> Any:
    async with _LOCK:
        if "sentiment" not in _MODEL_CACHE:
            _MODEL_CACHE["sentiment"] = await asyncio.to_thread(
                pipeline, "sentiment-analysis", model=settings.SENTIMENT_MODEL
            )
    return _MODEL_CACHE["sentiment"]


async def get_sentence_model() -> SentenceTransformer:
    async with _LOCK:
        if "sentence" not in _MODEL_CACHE:
            _MODEL_CACHE["sentence"] = await asyncio.to_thread(
                SentenceTransformer, settings.SENTENCE_MODEL
            )
    return _MODEL_CACHE["sentence"]


async def warmup_models() -> None:
    await asyncio.gather(
        get_whisper_model(),
        get_grammar_pipeline(),
        get_flan_pipeline(),
        get_sentiment_pipeline(),
        get_sentence_model(),
    )
