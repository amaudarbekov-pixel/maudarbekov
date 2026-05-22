from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class InstagramConnect(BaseModel):
    code: str


class InstagramAccountResponse(BaseModel):
    id: int
    username: str
    is_connected: bool
    connected_at: datetime
    followers_count: int = 0
    media_count: int = 0

    model_config = {"from_attributes": True}


class InstagramPublishRequest(BaseModel):
    content_id: int
    caption: Optional[str] = None


class InstagramPublishResponse(BaseModel):
    post_id: str
    permalink: str
    status: str
