# Flowline

Open-source, self-hosted task board. Projects, columns, cards — running on your
own machine, with your data in your own PostgreSQL.

Front-end and back-end are separate services: a Next.js application and a
FastAPI service that share nothing but a generated OpenAPI contract.

## Stack

| Layer     | Choice                                               |
| --------- | ---------------------------------------------------- |
| Web       | Next.js (App Router), TypeScript, styled-components  |
| Web state | TanStack Query for server data, Redux Toolkit for UI |
| API       | Python, FastAPI, async SQLAlchemy 2.0, Alembic       |
| Database  | PostgreSQL                                           |
| Contract  | OpenAPI → generated TypeScript types                 |
| Packaging | Docker Compose, one command to run the whole thing   |

## Run it

```bash
docker compose up --build
```

Web on http://localhost:3000, API on http://localhost:8000, interactive API
documentation on http://localhost:8000/docs.

## Develop

```bash
make install     # front-end and back-end dependencies
make db          # PostgreSQL in Docker
make migrate     # apply migrations
make api-dev     # API with reload, port 8000
make web-dev     # web application, port 3000
```

`make help` lists every target.

## Checks

```bash
make lint
make typecheck
make test
```

The API suite runs against a real PostgreSQL instance. Point
`FLOWLINE_TEST_DATABASE_URL` at a database that can be wiped.

## Layout

```
apps/
  web/        Next.js application
  api/        FastAPI service
packages/
  contracts/  TypeScript types generated from the API's OpenAPI document
```

Each side documents its own conventions: [apps/api/README.md](apps/api/README.md),
[packages/contracts/README.md](packages/contracts/README.md).

## Contract

Response types come from `@flowline/contracts`, generated from the schema.
After changing an endpoint:

```bash
make contracts
```

This dumps the schema from the application (no server needed) and regenerates
`packages/contracts/src/schema.d.ts`. CI runs the same command and fails if the
committed schema no longer matches the code.

## Status

Early. The projects slice is complete end to end — model, migration, service,
endpoints, tests, screen — and exists as the reference pattern for the modules
that follow. Columns, cards, authentication and real-time updates are next.

## Licence

Apache-2.0. See [LICENSE](LICENSE).
