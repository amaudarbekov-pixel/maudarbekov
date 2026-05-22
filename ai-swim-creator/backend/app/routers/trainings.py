from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.training import Training
from app.models.user import User
from app.schemas.training import TrainingCreate, TrainingResponse
from app.services.auth_service import get_current_user

router = APIRouter(prefix="/trainings", tags=["trainings"])

MAX_PAGE_SIZE = 100


@router.post("/", response_model=TrainingResponse, status_code=status.HTTP_201_CREATED)
async def create_training(
    data: TrainingCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    training = Training(user_id=current_user.id, **data.model_dump())
    db.add(training)
    await db.flush()
    await db.refresh(training)
    return training


# H2 FIX: Pagination on list endpoints
@router.get("/")
async def list_trainings(
    limit: int = Query(default=20, ge=1, le=MAX_PAGE_SIZE),
    offset: int = Query(default=0, ge=0),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Get total count
    count_result = await db.execute(
        select(func.count(Training.id)).where(Training.user_id == current_user.id)
    )
    total = count_result.scalar() or 0

    # Get paginated items
    result = await db.execute(
        select(Training)
        .where(Training.user_id == current_user.id)
        .order_by(Training.created_at.desc())
        .limit(limit)
        .offset(offset)
    )
    items = result.scalars().all()

    return {"items": items, "total": total, "limit": limit, "offset": offset}


@router.get("/{training_id}", response_model=TrainingResponse)
async def get_training(
    training_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Training).where(Training.id == training_id, Training.user_id == current_user.id)
    )
    training = result.scalar_one_or_none()
    if not training:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Training not found")
    return training


@router.delete("/{training_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_training(
    training_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Training).where(Training.id == training_id, Training.user_id == current_user.id)
    )
    training = result.scalar_one_or_none()
    if not training:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Training not found")
    await db.delete(training)
