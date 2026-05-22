from datetime import datetime

from pydantic import BaseModel


class ContentCreate(BaseModel):
    training_id: int | None = None
    caption: str | None = None
    hook: str | None = None
    script: str | None = None
    hashtags: str | None = None
    cta: str | None = None
    platform: str
    status: str = "draft"


class ContentGenerate(BaseModel):
    training_id: int
    platform: str


class ContentResponse(BaseModel):
    id: int
    user_id: int
    training_id: int | None = None
    caption: str | None = None
    hook: str | None = None
    script: str | None = None
    hashtags: str | None = None
    cta: str | None = None
    platform: str
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}
