from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "AI Interview Assistant API"
    ENVIRONMENT: str = "development"
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/ai_interviewer"
    ALLOWED_ORIGINS: str = "http://localhost:3000"
    WHISPER_MODEL: str = "base"
    FLAN_MODEL: str = "google/flan-t5-base"
    SENTIMENT_MODEL: str = "cardiffnlp/twitter-roberta-base-sentiment-latest"
    GRAMMAR_MODEL: str = "pszemraj/grammar-synthesis-small"
    SENTENCE_MODEL: str = "sentence-transformers/all-MiniLM-L6-v2"
    WARMUP_MODELS: bool = False
    MAX_AUDIO_MB: int = 25

    class Config:
        env_file = ".env"
        case_sensitive = True

    @property
    def allowed_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.ALLOWED_ORIGINS.split(",") if origin.strip()]


settings = Settings()
