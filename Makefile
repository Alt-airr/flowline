.DEFAULT_GOAL := help
API := apps/api

help: ## Show available targets
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-18s\033[0m %s\n", $$1, $$2}'

up: ## Start the whole stack in Docker
	docker compose up --build

down: ## Stop the stack
	docker compose down

db: ## Start only PostgreSQL (for local development)
	docker compose up -d db

install: ## Install front-end and back-end dependencies
	pnpm install
	cd $(API) && python3 -m venv .venv && .venv/bin/pip install -e ".[dev]"

migrate: ## Apply database migrations
	cd $(API) && .venv/bin/alembic upgrade head

revision: ## Autogenerate a migration: make revision m="add cards"
	cd $(API) && .venv/bin/alembic revision --autogenerate -m "$(m)"

api-dev: ## Run the API with reload
	cd $(API) && .venv/bin/uvicorn flowline_api.main:app --reload

web-dev: ## Run the web app
	pnpm --filter @flowline/web dev

lint: ## Lint everything
	pnpm lint
	cd $(API) && .venv/bin/ruff check . && .venv/bin/ruff format --check .

typecheck: ## Type-check everything
	pnpm typecheck
	cd $(API) && .venv/bin/mypy src

test: ## Run all tests
	pnpm test
	cd $(API) && .venv/bin/pytest

contracts: ## Regenerate TypeScript types from the running API
	pnpm contracts:generate

.PHONY: help up down db install migrate revision api-dev web-dev lint typecheck test contracts
