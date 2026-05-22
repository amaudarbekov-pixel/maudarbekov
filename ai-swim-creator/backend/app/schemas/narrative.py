from datetime import datetime
from typing import Any

from pydantic import BaseModel


class NarrativeResponse(BaseModel):
    id: int
    user_id: int
    athlete_identity: str | None = None
    recurring_themes: dict[str, Any] | None = None
    rivalries: dict[str, Any] | None = None
    emotional_triggers: dict[str, Any] | None = None
    viral_patterns: dict[str, Any] | None = None
    updated_at: datetime

    model_config = {"from_attributes": True}


class NarrativeUpdate(BaseModel):
    athlete_identity: str | None = None
    recurring_themes: dict[str, Any] | None = None
    rivalries: dict[str, Any] | None = None
    emotional_triggers: dict[str, Any] | None = None
    viral_patterns: dict[str, Any] | None = None
