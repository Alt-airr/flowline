from __future__ import annotations

import uuid
from typing import Annotated

from fastapi import APIRouter, Depends, status

from flowline_api.api.deps import ProjectServiceDep
from flowline_api.core.pagination import Page, PageParams
from flowline_api.modules.projects.schemas import ProjectCreate, ProjectRead, ProjectUpdate

router = APIRouter(prefix="/projects", tags=["projects"])


@router.post(
    "",
    response_model=ProjectRead,
    status_code=status.HTTP_201_CREATED,
    summary="Create a project",
)
async def create_project(payload: ProjectCreate, service: ProjectServiceDep) -> ProjectRead:
    project = await service.create(payload)
    return ProjectRead.model_validate(project)


@router.get("", response_model=Page[ProjectRead], summary="List projects")
async def list_projects(
    service: ProjectServiceDep,
    params: Annotated[PageParams, Depends()],
) -> Page[ProjectRead]:
    items, total = await service.list(params)
    return Page.of([ProjectRead.model_validate(item) for item in items], total, params)


@router.get("/{project_id}", response_model=ProjectRead, summary="Get a project")
async def get_project(project_id: uuid.UUID, service: ProjectServiceDep) -> ProjectRead:
    project = await service.get(project_id)
    return ProjectRead.model_validate(project)


@router.patch("/{project_id}", response_model=ProjectRead, summary="Update a project")
async def update_project(
    project_id: uuid.UUID,
    payload: ProjectUpdate,
    service: ProjectServiceDep,
) -> ProjectRead:
    project = await service.update(project_id, payload)
    return ProjectRead.model_validate(project)


@router.delete(
    "/{project_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a project",
)
async def delete_project(project_id: uuid.UUID, service: ProjectServiceDep) -> None:
    await service.delete(project_id)
