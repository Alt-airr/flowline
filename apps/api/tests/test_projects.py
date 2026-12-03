import uuid

from httpx import AsyncClient

PAYLOAD = {"key": "FLOW", "name": "Flowline", "description": "Board", "color": "#6366F1"}


async def test_create_returns_the_stored_project(client: AsyncClient):
    response = await client.post("/api/v1/projects", json=PAYLOAD)

    assert response.status_code == 201
    body = response.json()
    assert body["key"] == "FLOW"
    assert body["name"] == "Flowline"
    assert uuid.UUID(body["id"])
    assert body["created_at"]


async def test_duplicate_key_is_a_conflict(client: AsyncClient):
    await client.post("/api/v1/projects", json=PAYLOAD)

    response = await client.post("/api/v1/projects", json={**PAYLOAD, "name": "Other"})

    assert response.status_code == 409
    assert response.json()["error"]["code"] == "conflict"


async def test_malformed_key_is_rejected_before_the_service(client: AsyncClient):
    response = await client.post("/api/v1/projects", json={**PAYLOAD, "key": "lowercase"})

    assert response.status_code == 422
    assert response.json()["error"]["code"] == "validation_failed"


async def test_list_is_paginated(client: AsyncClient):
    for index in range(3):
        await client.post("/api/v1/projects", json={**PAYLOAD, "key": f"PRJ{index}"})

    response = await client.get("/api/v1/projects", params={"limit": 2, "offset": 0})

    assert response.status_code == 200
    body = response.json()
    assert body["total"] == 3
    assert len(body["items"]) == 2
    assert body["limit"] == 2


async def test_missing_project_is_a_not_found(client: AsyncClient):
    response = await client.get(f"/api/v1/projects/{uuid.uuid4()}")

    assert response.status_code == 404
    assert response.json()["error"]["code"] == "not_found"


async def test_patch_touches_only_the_fields_that_were_sent(client: AsyncClient):
    created = (await client.post("/api/v1/projects", json=PAYLOAD)).json()

    response = await client.patch(f"/api/v1/projects/{created['id']}", json={"name": "Renamed"})

    assert response.status_code == 200
    body = response.json()
    assert body["name"] == "Renamed"
    assert body["description"] == PAYLOAD["description"]
    assert body["color"] == PAYLOAD["color"]


async def test_delete_removes_the_project(client: AsyncClient):
    created = (await client.post("/api/v1/projects", json=PAYLOAD)).json()

    deleted = await client.delete(f"/api/v1/projects/{created['id']}")
    fetched = await client.get(f"/api/v1/projects/{created['id']}")

    assert deleted.status_code == 204
    assert fetched.status_code == 404
