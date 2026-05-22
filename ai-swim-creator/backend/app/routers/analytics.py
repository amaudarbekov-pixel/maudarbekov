import random

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.analytics import Analytics
from app.models.content import Content
from app.models.user import User
from app.schemas.analytics import AnalyticsDashboard, AnalyticsResponse
from app.services.auth_service import get_current_user

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("/", response_model=AnalyticsDashboard)
async def get_dashboard(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    content_result = await db.execute(
        select(func.count(Content.id)).where(Content.user_id == current_user.id)
    )
    total_content = content_result.scalar() or 0

    # Get analytics for user's content
    analytics_result = await db.execute(
        select(Analytics)
        .join(Content, Analytics.content_id == Content.id)
        .where(Content.user_id == current_user.id)
    )
    analytics_list = analytics_result.scalars().all()

    if not analytics_list:
        return AnalyticsDashboard(
            total_content=total_content,
            total_reach=0,
            avg_engagement=0.0,
            total_saves=0,
            total_shares=0,
            avg_retention=0.0,
            avg_watch_time=0.0,
            top_platform=None,
        )

    total_reach = sum(a.reach for a in analytics_list)
    avg_engagement = sum(a.engagement for a in analytics_list) / len(analytics_list)
    total_saves = sum(a.saves for a in analytics_list)
    total_shares = sum(a.shares for a in analytics_list)
    avg_retention = sum(a.retention for a in analytics_list) / len(analytics_list)
    avg_watch_time = sum(a.watch_time for a in analytics_list) / len(analytics_list)

    # Find top platform
    platform_result = await db.execute(
        select(Content.platform, func.count(Content.id).label("cnt"))
        .where(Content.user_id == current_user.id)
        .group_by(Content.platform)
        .order_by(func.count(Content.id).desc())
        .limit(1)
    )
    top_row = platform_result.first()
    top_platform = top_row[0] if top_row else None

    return AnalyticsDashboard(
        total_content=total_content,
        total_reach=total_reach,
        avg_engagement=round(avg_engagement, 2),
        total_saves=total_saves,
        total_shares=total_shares,
        avg_retention=round(avg_retention, 2),
        avg_watch_time=round(avg_watch_time, 2),
        top_platform=top_platform,
    )


@router.get("/content/{content_id}", response_model=AnalyticsResponse)
async def get_content_analytics(
    content_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Verify the content belongs to the user
    content_result = await db.execute(
        select(Content).where(Content.id == content_id, Content.user_id == current_user.id)
    )
    content = content_result.scalar_one_or_none()
    if not content:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Content not found")

    result = await db.execute(
        select(Analytics).where(Analytics.content_id == content_id)
    )
    analytics = result.scalar_one_or_none()
    if not analytics:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Analytics not found for this content")
    return analytics


@router.get("/trends")
async def get_trends(current_user: User = Depends(get_current_user)):
    """Return mock trending data for the swim creator niche."""
    return {
        "trending_topics": [
            {"topic": "5AM swim routines", "growth": "+34%", "volume": 12400},
            {"topic": "Underwater filming tips", "growth": "+28%", "volume": 8900},
            {"topic": "Race day prep", "growth": "+22%", "volume": 7600},
            {"topic": "Swim technique breakdowns", "growth": "+19%", "volume": 15200},
            {"topic": "Recovery and nutrition", "growth": "+15%", "volume": 6300},
        ],
        "best_posting_times": [
            {"day": "Monday", "time": "07:00", "engagement_multiplier": 1.4},
            {"day": "Wednesday", "time": "18:00", "engagement_multiplier": 1.6},
            {"day": "Friday", "time": "12:00", "engagement_multiplier": 1.3},
            {"day": "Saturday", "time": "09:00", "engagement_multiplier": 1.8},
        ],
        "top_hashtags_this_week": [
            "#SwimTok", "#MorningLaps", "#PRAlert", "#SwimLife", "#LaneWarrior"
        ],
        "audience_growth": {
            "last_7_days": random.randint(50, 300),
            "last_30_days": random.randint(200, 1500),
            "growth_rate_percent": round(random.uniform(2.0, 12.0), 1),
        },
    }
