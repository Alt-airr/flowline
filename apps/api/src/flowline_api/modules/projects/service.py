from __future__ import annotations

import uuid
from collections.abc import Sequence

from flowline_api.core.exceptions import ConflictError, NotFoundError
from flowline_api.core.pagination import PageParams
from flowline_api.modules.projects.models import Project
from flowline_api.modules.projects.repository import ProjectRepository
from flowline_api.modules.projects.schemas import ProjectCreate, ProjectUpdate


class ProjectService:
    def __init__(self, repository: ProjectRepository) -> None:
        self._repository = repository

    async def create(self, payload: ProjectCreate) -> Project:
        if await self._repository.get_by_key(payload.key) is not None:
            raise ConflictError(
                f"Project key {payload.key!r} is already taken.",
                key=payload.key,
            )

        project = Project(
            key=payload.key,
            name=payload.name,
            description=payload.description,
            color=payload.color,
        )
        self._repository.add(project)
        await self._repository.flush()
        return project

    async def get(self, project_id: uuid.UUID) -> Project:
        project = await self._repository.get(project_id)
        if project is None:
            raise NotFoundError(f"Project {project_id} does not exist.", project_id=str(project_id))
        return project

    async def list(self, params: PageParams) -> tuple[Sequence[Project], int]:
        items = await self._repository.list(limit=params.limit, offset=params.offset)
        total = await self._repository.count()
        return items, total

    async def update(self, project_id: uuid.UUID, payload: ProjectUpdate) -> Project:
        project = await self.get(project_id)

        for field, value in payload.model_dump(exclude_unset=True).items():
            setattr(project, field, value)

        await self._repository.flush()
        return project

    async def delete(self, project_id: uuid.UUID) -> None:
        project = await self.get(project_id)
        await self._repository.delete(project)
