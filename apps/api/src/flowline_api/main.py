from __future__ import annotations

from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from flowline_api.api.errors import ErrorResponse, register_exception_handlers
from flowline_api.api.middleware import RequestContextMiddleware
from flowline_api.api.v1.router import api_router
from flowline_api.core.config import Settings, get_settings
from flowline_api.core.logging import configure_logging, get_logger
from flowline_api.db.session import create_engine, create_session_factory

logger = get_logger(__name__)

COMMON_ERROR_RESPONSES: dict[int | str, dict[str, object]] = {
    403: {"model": ErrorResponse, "description": "Permission denied"},
    404: {"model": ErrorResponse, "description": "Not found"},
    409: {"model": ErrorResponse, "description": "Conflict"},
    422: {"model": ErrorResponse, "description": "Validation failed"},
    500: {"model": ErrorResponse, "description": "Internal error"},
}


def create_app(settings: Settings | None = None) -> FastAPI:
    settings = settings or get_settings()
    configure_logging(settings)

    @asynccontextmanager
    async def lifespan(app: FastAPI) -> AsyncIterator[None]:
        engine = create_engine(settings)
        app.state.engine = engine
        app.state.session_factory = create_session_factory(engine)
        logger.info("api_started", environment=settings.environment)
        try:
            yield
        finally:
            await engine.dispose()
            logger.info("api_stopped")

    app = FastAPI(
        title=settings.project_name,
        version="0.1.0",
        summary="Open-source, self-hosted task board.",
        docs_url="/docs" if not settings.is_production else None,
        redoc_url=None,
        openapi_url="/openapi.json",
        lifespan=lifespan,
    )

    app.add_middleware(RequestContextMiddleware)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
        expose_headers=["X-Request-ID"],
    )

    register_exception_handlers(app)
    app.include_router(
        api_router,
        prefix=settings.api_v1_prefix,
        responses=COMMON_ERROR_RESPONSES,
    )

    return app


app = create_app()
