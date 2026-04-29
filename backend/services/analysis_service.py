from __future__ import annotations

import asyncio
import difflib
import json
import os
from typing import Any

from sentence_transformers import util

from services.audio_utils import ensure_ffmpeg_available, get_audio_duration_seconds, save_upload_file
from services.model_registry import (
    get_flan_pipeline,
    get_grammar_pipeline,
    get_sentence_model,
    get_sentiment_pipeline,
    get_whisper_model,
)
from services.text_metrics import count_filler_words, words_per_minute


async def transcribe_audio(path: str) -> str:
    ensure_ffmpeg_available()
    model = await get_whisper_model()
    result = await asyncio.to_thread(model.transcribe, path, fp16=False)
    return result.get("text", "").strip()


async def correct_grammar(text: str) -> str:
    pipeline = await get_grammar_pipeline()
    output = await asyncio.to_thread(
        pipeline, text, max_new_tokens=128, clean_up_tokenization_spaces=True
    )
    if not output:
        return text
    return output[0].get("generated_text", text).strip()


async def analyze_sentiment(text: str) -> dict:
    pipeline = await get_sentiment_pipeline()
    output = await asyncio.to_thread(pipeline, text)
    if not output:
        return {"label": "neutral", "score": 0.0}
    result = output[0]
    return {"label": result.get("label", "neutral"), "score": result.get("score", 0.0)}


async def evaluate_answer(question: str, answer: str) -> dict:
    pipeline = await get_flan_pipeline()
    prompt = (
        "You are an interview coach. Provide structured JSON with keys strengths, "
        "weaknesses, improvements. Keep each value a short list of bullet strings. "
        f"Question: {question}\nAnswer: {answer}\nJSON:"
    )
    output = await asyncio.to_thread(pipeline, prompt, max_new_tokens=256)
    if not output:
        return {"strengths": [], "weaknesses": [], "improvements": []}
    raw = output[0].get("generated_text", "").strip()
    try:
        parsed = json.loads(raw)
        return {
            "strengths": parsed.get("strengths", []),
            "weaknesses": parsed.get("weaknesses", []),
            "improvements": parsed.get("improvements", []),
        }
    except json.JSONDecodeError:
        return {
            "strengths": ["Clear structure"],
            "weaknesses": ["Needs more detail"],
            "improvements": ["Add concrete outcomes"],
        }


async def semantic_similarity(answer: str, ideal_answer: str) -> float:
    if not ideal_answer:
        return 0.0
    model = await get_sentence_model()
    embeddings = await asyncio.to_thread(model.encode, [answer, ideal_answer])
    score = util.cos_sim(embeddings[0], embeddings[1]).item()
    return round(max(score, 0.0) * 10, 2)


def compute_grammar_score(original: str, corrected: str) -> float:
    ratio = difflib.SequenceMatcher(None, original, corrected).ratio()
    return round(ratio * 10, 2)


def compute_clarity_score(wpm: float, filler_total: int) -> float:
    wpm_penalty = 0.0
    if wpm < 110:
        wpm_penalty = min(2.5, (110 - wpm) / 30)
    elif wpm > 170:
        wpm_penalty = min(2.5, (wpm - 170) / 30)
    filler_penalty = min(3.0, filler_total * 0.3)
    return round(max(2.0, 10 - wpm_penalty - filler_penalty), 2)


def compute_confidence_score(sentiment_label: str, sentiment_score: float) -> float:
    label = sentiment_label.lower()
    if "positive" in label:
        base = 8.0
    elif "negative" in label:
        base = 4.5
    else:
        base = 6.0
    return round(min(10.0, base + sentiment_score * 2), 2)


def compute_overall_score(scores: dict) -> float:
    if not scores:
        return 0.0
    values = list(scores.values())
    return round(sum(values) / len(values), 2)


async def analyze_audio_file(
    upload_file,
    question: str,
    ideal_answer: str,
) -> dict[str, Any]:
    path = await save_upload_file(upload_file)
    try:
        transcript = await transcribe_audio(path)
        duration_seconds = get_audio_duration_seconds(path)
        filler_words = count_filler_words(transcript)
        wpm = words_per_minute(transcript, duration_seconds)

        grammar_task = correct_grammar(transcript)
        sentiment_task = analyze_sentiment(transcript)
        evaluation_task = evaluate_answer(question, transcript)
        similarity_task = semantic_similarity(transcript, ideal_answer)

        corrected, sentiment, evaluation, similarity_score = await asyncio.gather(
            grammar_task, sentiment_task, evaluation_task, similarity_task
        )

        grammar_score = compute_grammar_score(transcript, corrected)
        clarity_score = compute_clarity_score(wpm, filler_words.get("total", 0))
        confidence_score = compute_confidence_score(
            sentiment.get("label", "neutral"), sentiment.get("score", 0.0)
        )

        scores = {
            "content_score": similarity_score,
            "confidence_score": confidence_score,
            "clarity_score": clarity_score,
            "grammar_score": grammar_score,
        }
        scores["overall_score"] = compute_overall_score(scores)

        return {
            "transcript": transcript,
            "corrected_transcript": corrected,
            "sentiment": sentiment.get("label", "neutral"),
            "evaluation": evaluation,
            "similarity_score": similarity_score,
            "filler_words": filler_words,
            "words_per_minute": wpm,
            "duration_seconds": round(duration_seconds, 2),
            "scores": scores,
        }
    finally:
        if os.path.exists(path):
            os.remove(path)
