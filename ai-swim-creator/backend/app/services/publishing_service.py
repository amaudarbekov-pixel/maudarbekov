import random
import uuid
from datetime import datetime, timezone


def publish_to_instagram(content) -> dict:
    """Mock publishing to Instagram. Returns a fake response."""
    post_id = str(uuid.uuid4()).replace("-", "")[:18]
    return {
        "success": True,
        "platform": "instagram",
        "post_id": post_id,
        "url": f"https://www.instagram.com/p/{post_id}/",
        "published_at": datetime.now(timezone.utc).isoformat(),
        "estimated_reach": random.randint(500, 15000),
        "status": "published",
    }


def schedule_post(content_id: int, scheduled_time: str, platform: str = "instagram") -> dict:
    """Mock scheduling a post for later publishing."""
    return {
        "success": True,
        "schedule_id": str(uuid.uuid4()),
        "content_id": content_id,
        "platform": platform,
        "scheduled_time": scheduled_time,
        "status": "scheduled",
    }


def get_scheduled_posts() -> list[dict]:
    """Return mock scheduled posts."""
    return [
        {
            "schedule_id": str(uuid.uuid4()),
            "content_id": 1,
            "platform": "instagram",
            "scheduled_time": "2026-05-23T08:00:00Z",
            "status": "scheduled",
        },
        {
            "schedule_id": str(uuid.uuid4()),
            "content_id": 2,
            "platform": "tiktok",
            "scheduled_time": "2026-05-23T12:00:00Z",
            "status": "scheduled",
        },
    ]
