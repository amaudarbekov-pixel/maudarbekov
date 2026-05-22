import os
import secrets

from pydantic_settings import BaseSettings


def _default_secret_key() -> str:
    """In production, SECRET_KEY env var is required. In dev, generate a random key per process."""
    if os.getenv("ENV") == "production":
        raise RuntimeError(
            "SECRET_KEY environment variable must be set in production. "
            "Generate one with: openssl rand -hex 64"
        )
    return secrets.token_hex(64)


class Settings(BaseSettings):
    SECRET_KEY: str = ""
    DATABASE_URL: str = "sqlite+aiosqlite:///./swim.db"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    ALLOWED_ORIGINS: str = "http://localhost:3000"
    ENCRYPTION_KEY: str = ""
    INSTAGRAM_APP_ID: str = ""
    INSTAGRAM_APP_SECRET: str = ""
    INSTAGRAM_REDIRECT_URI: str = ""
    ENV: str = "development"

    model_config = {"env_file": ".env", "extra": "ignore"}


settings = Settings()

# C2 FIX: Ensure SECRET_KEY is never the hardcoded dev default
if not settings.SECRET_KEY or settings.SECRET_KEY == "dev-secret-key-change-in-production":
    if settings.ENV == "production":
        raise RuntimeError(
            "SECRET_KEY environment variable must be set in production. "
            "Generate one with: openssl rand -hex 64"
        )
    settings.SECRET_KEY = secrets.token_hex(64)
