from __future__ import annotations

from sqlalchemy import String, Text
from sqlalchemy.orm import Mapped, mapped_column

from flowline_api.db.base import Base
from flowline_api.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin


class Project(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "projects"

    key: Mapped[str] = mapped_column(String(10), unique=True, index=True)

    name: Mapped[str] = mapped_column(String(120))
    description: Mapped[str | None] = mapped_column(Text(), default=None)
    color: Mapped[str] = mapped_column(String(7), default="#6366F1")

    def __repr__(self) -> str:  # pragma: no cover - debugging aid
        return f"<Project {self.key} {self.name!r}>"
