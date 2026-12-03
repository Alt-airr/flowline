from __future__ import annotations

from typing import Any

from fastapi import FastAPI, Request, status
from fastapi.encoders import jsonable_encoder
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel

from flowline_api.core.exceptions import (
    ConflictError,
    FlowlineError,
    NotFoundError,
    PermissionDeniedError,
    ValidationFailedError,
)
from flowline_api.core.logging import get_logger

logger = get_logger(__name__)

STATUS_BY_ERROR: dict[type[FlowlineError], int] = {
    NotFoundError: status.HTTP_404_NOT_FOUND,
    ConflictError: status.HTTP_409_CONFLICT,
    ValidationFailedError: status.HTTP_422_UNPROCESSABLE_CONTENT,
    PermissionDeniedError: status.HTTP_403_FORBIDDEN,
}


class ErrorBody(BaseModel):
    code: str
    message: str
    details: dict[str, Any] = {}


class ErrorResponse(BaseModel):
    error: ErrorBody


def _render(code: str, message: str, details: dict[str, Any], status_code: int) -> JSONResponse:
    payload = ErrorResponse(error=ErrorBody(code=code, message=message, details=details))
    return JSONResponse(status_code=status_code, content=jsonable_encoder(payload))


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(FlowlineError)
    async def _domain_error(_: Request, exc: FlowlineError) -> JSONResponse:
        status_code = STATUS_BY_ERROR.get(type(exc), status.HTTP_500_INTERNAL_SERVER_ERROR)
        if status_code >= status.HTTP_500_INTERNAL_SERVER_ERROR:
            logger.error("unhandled_domain_error", code=exc.code, message=exc.message)
        return _render(exc.code, exc.message, exc.details, status_code)

    @app.exception_handler(RequestValidationError)
    async def _validation_error(_: Request, exc: RequestValidationError) -> JSONResponse:
        return _render(
            "validation_failed",
            "Request payload failed validation.",
            {"errors": jsonable_encoder(exc.errors())},
            status.HTTP_422_UNPROCESSABLE_CONTENT,
        )

    @app.exception_handler(Exception)
    async def _unexpected_error(_: Request, exc: Exception) -> JSONResponse:
        logger.exception("unhandled_exception", error=str(exc))
        return _render(
            "internal_error",
            "Unexpected error.",
            {},
            status.HTTP_500_INTERNAL_SERVER_ERROR,
        )
