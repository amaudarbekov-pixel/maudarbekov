from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.narrative import NarrativeMemory
from app.models.training import Training
from app.models.user import User
from app.schemas.narrative import NarrativeResponse, NarrativeUpdate
from app.services.auth_service import get_current_user
from app.services.narrative_service import analyze_narrative

router = APIRouter(prefix="/narrative", tags=["narrative"])


@router.get("/", response_model=NarrativeResponse)
async def get_narrative(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(NarrativeMemory).where(NarrativeMemory.user_id == current_user.id)
    )
    narrative = result.scalar_one_or_none()
    if not narrative:
        narrative = NarrativeMemory(user_id=current_user.id)
        db.add(narrative)
        await db.flush()
        await db.refresh(narrative)
    return narrative


@router.put("/", response_model=NarrativeResponse)
async def update_narrative(
    data: NarrativeUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(NarrativeMemory).where(NarrativeMemory.user_id == current_user.id)
    )
    narrative = result.scalar_one_or_none()
    if not narrative:
        narrative = NarrativeMemory(user_id=current_user.id)
        db.add(narrative)
        await db.flush()

    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(narrative, key, value)

    await db.flush()
    await db.refresh(narrative)
    return narrative


@router.post("/analyze")
async def analyze_training_narrative(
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

    analysis = analyze_narrative(training, current_user.athlete_profile)
    return analysis
