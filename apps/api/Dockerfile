# syntax=docker/dockerfile:1

FROM python:3.12-slim AS base
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

FROM base AS builder
COPY pyproject.toml README.md ./
COPY src ./src
RUN python -m venv /opt/venv \
    && /opt/venv/bin/pip install --upgrade pip \
    && /opt/venv/bin/pip install .

FROM base AS runtime
# Running as a non-root user is the cheapest container hardening there is.
RUN useradd --create-home --uid 10001 flowline
COPY --from=builder /opt/venv /opt/venv
COPY alembic.ini ./
COPY alembic ./alembic
COPY src ./src
ENV PATH="/opt/venv/bin:$PATH"
USER flowline
EXPOSE 8000
CMD ["uvicorn", "flowline_api.main:app", "--host", "0.0.0.0", "--port", "8000"]
