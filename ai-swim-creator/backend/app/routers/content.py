from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.content import Content
from app.models.training import Training
from app.models.user import User
from app.schemas.content import ContentCreate, ContentGenerate, ContentResponse
from app.services.ai_service import (
    generate_caption,
    generate_cta,
    generate_hashtags,
    generate_hook,
    generate_script,
)
from app.services.auth_service import get_current_user

router = APIRouter(prefix="/content", tags=["content"])

MAX_PAGE_SIZE = 100

# H4 FIX: Whitelist of fields allowed for update (prevents mass assignment)
ALLOWED_UPDATE_FIELDS = {"caption", "hook", "script", "hashtags", "cta", "platform", "status"}


@router.post("/generate", response_model=ContentResponse, status_code=status.HTTP_201_CREATED)
async def generate_content(
    data: ContentGenerate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Training).where(Training.id == data.training_id, Training.user_id == current_user.id)
    )
    training = result.scalar_one_or_none()
    if not training:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Training not found")

    content = Content(
        user_id=current_user.id,
        training_id=training.id,
        caption=generate_caption(training),
        hook=generate_hook(training),
        script=generate_script(training),
        hashtags=generate_hashtags(training, data.platform),
        cta=generate_cta(training),
        platform=data.platform,
        status="draft",
    )
    db.add(content)
    await db.flush()
    await db.refresh(content)
    return content


# H2 FIX: Pagination on list endpoints
@router.get("/")
async def list_content(
    limit: int = Query(default=20, ge=1, le=MAX_PAGE_SIZE),
    offset: int = Query(default=0, ge=0),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    count_result = await db.execute(
        select(func.count(Content.id)).where(Content.user_id == current_user.id)
    )
    total = count_result.scalar() or 0

    result = await db.execute(
        select(Content)
        .where(Content.user_id == current_user.id)
        .order_by(Content.created_at.desc())
        .limit(limit)
        .offset(offset)
    )
    items = result.scalars().all()

    return {"items": items, "total": total, "limit": limit, "offset": offset}


@router.get("/{content_id}", response_model=ContentResponse)
async def get_content(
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
    return content


# H4 FIX: Only update whitelisted fields
@router.put("/{content_id}", response_model=ContentResponse)
async def update_content(
    content_id: int,
    data: ContentCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Content).where(Content.id == content_id, Content.user_id == current_user.id)
    )
    content = result.scalar_one_or_none()
    if not content:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Content not found")

    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        if key in ALLOWED_UPDATE_FIELDS:
            setattr(content, key, value)

    await db.flush()
    await db.refresh(content)
    return content


@router.delete("/{content_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_content(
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
    await db.delete(content)
