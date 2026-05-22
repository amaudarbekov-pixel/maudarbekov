from datetime import datetime

from pydantic import BaseModel


class TrainingCreate(BaseModel):
    distance: float
    pace: float
    heart_rate: int
    swim_type: str
    fatigue_score: float
    notes: str | None = None


class TrainingResponse(BaseModel):
    id: int
    user_id: int
    distance: float
    pace: float
    heart_rate: int
    swim_type: str
    fatigue_score: float
    notes: str | None = None
    created_at: datetime

    model_config = {"from_attributes": True}
