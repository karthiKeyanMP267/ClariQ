from sqlalchemy import select
from sqlalchemy.ext.asyncio import async_sessionmaker

from models.question import Question

DEFAULT_QUESTIONS: list[dict[str, str]] = [
    {
        "prompt": "Tell me about a challenging project you worked on and how you delivered results.",
        "ideal_answer": "A strong response outlines the context, your role, the technical challenge, and specific actions you took. It should highlight measurable outcomes and collaboration.",
        "category": "behavioral",
    },
    {
        "prompt": "Explain how you would design a scalable API for a high-traffic application.",
        "ideal_answer": "Mention clear API contracts, pagination, caching, rate limiting, observability, and data modeling strategies. Discuss scaling horizontally and using async processing where needed.",
        "category": "system-design",
    },
    {
        "prompt": "Walk through a time you resolved a production incident.",
        "ideal_answer": "Describe detection, impact assessment, mitigation steps, root cause analysis, and post-incident improvements.",
        "category": "behavioral",
    },
    {
        "prompt": "How do you prioritize tasks when multiple stakeholders have urgent requests?",
        "ideal_answer": "Explain how you assess impact, urgency, dependencies, and communicate trade-offs while aligning with business goals.",
        "category": "leadership",
    },
    {
        "prompt": "Explain the difference between REST and GraphQL and when you would choose each.",
        "ideal_answer": "Contrast fixed endpoints versus flexible queries, caching implications, tooling, and client needs, and mention typical use cases for each.",
        "category": "technical",
    },
]


async def seed_questions(session_factory: async_sessionmaker) -> None:
    async with session_factory() as session:
        existing = await session.execute(select(Question).limit(1))
        if existing.scalars().first():
            return
        for item in DEFAULT_QUESTIONS:
            session.add(Question(**item))
        await session.commit()
