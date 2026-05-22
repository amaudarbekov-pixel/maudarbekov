from datetime import datetime

from pydantic import BaseModel


class AnalyticsResponse(BaseModel):
    id: int
    content_id: int
    reach: int
    engagement: float
    saves: int
    shares: int
    retention: float
    watch_time: float
    created_at: datetime

    model_config = {"from_attributes": True}


class AnalyticsDashboard(BaseModel):
    total_content: int
    total_reach: int
    avg_engagement: float
    total_saves: int
    total_shares: int
    avg_retention: float
    avg_watch_time: float
    top_platform: str | None = None
