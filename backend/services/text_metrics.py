from __future__ import annotations

import re

FILLER_WORDS = ["um", "uh", "like", "you know", "so", "actually", "basically"]


def count_filler_words(text: str) -> dict:
    counts: dict[str, int] = {}
    lowered = text.lower()
    for filler in FILLER_WORDS:
        pattern = r"\b" + re.escape(filler) + r"\b"
        matches = re.findall(pattern, lowered)
        counts[filler] = len(matches)
    counts["total"] = sum(counts.values())
    return counts


def words_per_minute(text: str, duration_seconds: float) -> float:
    words = len(re.findall(r"\b\w+\b", text))
    minutes = max(duration_seconds / 60.0, 0.01)
    return round(words / minutes, 2)
