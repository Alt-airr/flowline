# Flowline API

FastAPI back-end for Flowline. Async SQLAlchemy 2.0 over PostgreSQL, Alembic
migrations, structured logging.

## Layout

```
src/flowline_api/
  core/      settings, logging, domain errors, pagination
  db/        declarative base, mixins, session and transaction scope
  api/       dependency wiring, error handlers, middleware, version routers
  modules/   one package per domain: models, schemas, repository, service, router
alembic/     migrations
tests/       pytest suite against a real PostgreSQL instance
```

Each module is a vertical slice. Dependencies point inwards only:
`router → service → repository → model`. A router never writes SQL, a service
never raises `HTTPException`, a repository never validates.

## Local development

```bash
python3 -m venv .venv
.venv/bin/pip install -e ".[dev]"
cp .env.example .env

docker compose up -d db          # from the repository root
.venv/bin/alembic upgrade head
.venv/bin/uvicorn flowline_api.main:app --reload
```

Interactive docs: http://localhost:8000/docs

## Checks

```bash
.venv/bin/ruff check . && .venv/bin/ruff format --check .
.venv/bin/mypy src
.venv/bin/pytest
```

Tests need a PostgreSQL database; point `FLOWLINE_TEST_DATABASE_URL` at one that
can be wiped.
