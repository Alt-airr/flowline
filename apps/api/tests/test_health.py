from httpx import AsyncClient


async def test_liveness_does_not_touch_the_database(client: AsyncClient):
    response = await client.get("/api/v1/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database": None}


async def test_readiness_reports_the_database(client: AsyncClient):
    response = await client.get("/api/v1/health/ready")

    assert response.status_code == 200
    assert response.json()["database"] == "up"


async def test_every_response_carries_a_request_id(client: AsyncClient):
    response = await client.get("/api/v1/health")

    assert response.headers["X-Request-ID"]


async def test_supplied_request_id_is_echoed_back(client: AsyncClient):
    response = await client.get("/api/v1/health", headers={"X-Request-ID": "trace-123"})

    assert response.headers["X-Request-ID"] == "trace-123"
