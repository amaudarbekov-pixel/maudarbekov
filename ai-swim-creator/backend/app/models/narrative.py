import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, JSON, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class NarrativeMemory(Base):
    __tablename__ = "narrative_memories"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), unique=True, nullable=False, index=True)
    athlete_identity: Mapped[str | None] = mapped_column(Text, nullable=True)
    recurring_themes: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    rivalries: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    emotional_triggers: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    viral_patterns: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    updated_at: Mapped[datetime.datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False
    )

    user = relationship("User", back_populates="narrative_memory")
