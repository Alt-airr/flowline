from __future__ import annotations

from typing import Any


class FlowlineError(Exception):
    code: str = "internal_error"
    message: str = "Unexpected error."

    def __init__(self, message: str | None = None, **details: Any) -> None:
        self.message = message or self.message
        self.details: dict[str, Any] = details
        super().__init__(self.message)


class NotFoundError(FlowlineError):
    code = "not_found"
    message = "Resource not found."


class ConflictError(FlowlineError):
    code = "conflict"
    message = "Resource conflicts with the current state."


class ValidationFailedError(FlowlineError):
    code = "validation_failed"
    message = "Request payload failed validation."


class PermissionDeniedError(FlowlineError):
    code = "permission_denied"
    message = "Not allowed to perform this action."
