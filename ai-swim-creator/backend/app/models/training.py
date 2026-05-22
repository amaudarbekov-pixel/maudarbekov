import datetime

from sqlalchemy import DateTime, Float, ForeignKey, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Training(Base):
    __tablename__ = "trainings"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    distance: Mapped[float] = mapped_column(Float, nullable=False)
    pace: Mapped[float] = mapped_column(Float, nullable=False)
    heart_rate: Mapped[int] = mapped_column(Integer, nullable=False)
    swim_type: Mapped[str] = mapped_column(String(100), nullable=False)
    fatigue_score: Mapped[float] = mapped_column(Float, nullable=False)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime.datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    user = relationship("User", back_populates="trainings")
    contents = relationship("Content", back_populates="training", cascade="all, delete-orphan")
