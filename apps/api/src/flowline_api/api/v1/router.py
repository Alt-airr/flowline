from __future__ import annotations

from fastapi import APIRouter

from flowline_api.modules.health.router import router as health_router
from flowline_api.modules.projects.router import router as projects_router

api_router = APIRouter()
api_router.include_router(health_router)
api_router.include_router(projects_router)
