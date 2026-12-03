from __future__ import annotations

import uuid
from datetime import datetime
from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field

KEY_PATTERN = r"^[A-Z][A-Z0-9]{1,9}$"
COLOR_PATTERN = r"^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$"

ProjectKey = Annotated[str, Field(pattern=KEY_PATTERN, examples=["FLOW"])]
ProjectName = Annotated[str, Field(min_length=1, max_length=120)]
ProjectColor = Annotated[str, Field(pattern=COLOR_PATTERN, examples=["#6366F1"])]


class ProjectCreate(BaseModel):
    key: ProjectKey
    name: ProjectName
    description: str | None = None
    color: ProjectColor = "#6366F1"


class ProjectUpdate(BaseModel):
    name: ProjectName | None = None
    description: str | None = None
    color: ProjectColor | None = None


class ProjectRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    key: str
    name: str
    description: str | None
    color: str
    created_at: datetime
    updated_at: datetime
