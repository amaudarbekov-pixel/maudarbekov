from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.content import Content
from app.models.user import User
from app.services.auth_service import get_current_user
from app.services.publishing_service import (
    get_scheduled_posts,
    publish_to_instagram,
    schedule_post,
)

router = APIRouter(prefix="/publishing", tags=["publishing"])


class ScheduleRequest(BaseModel):
    content_id: int
    scheduled_time: str
    platform: str = "instagram"


@router.post("/publish/{content_id}")
async def publish_content(
    content_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Content).where(Content.id == content_id, Content.user_id == current_user.id)
    )
    content = result.scalar_one_or_none()
    if not content:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Content not found")

    response = publish_to_instagram(content)

    content.status = "published"
    await db.flush()

    return response


@router.get("/schedule")
async def get_schedule(current_user: User = Depends(get_current_user)):
    return get_scheduled_posts()


@router.post("/schedule")
async def create_schedule(
    data: ScheduleRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Content).where(Content.id == data.content_id, Content.user_id == current_user.id)
    )
    content = result.scalar_one_or_none()
    if not content:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Content not found")

    response = schedule_post(data.content_id, data.scheduled_time, data.platform)

    content.status = "scheduled"
    await db.flush()

    return response
