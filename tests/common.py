"""Shared test data and API mocks."""

import json
from datetime import UTC, datetime
from pathlib import Path

from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.santa_tracker.const import INFO_URL

ROUTE = json.loads((Path(__file__).parent / "fixtures" / "route_trimmed.json").read_text())
ROUTE_URL = "https://example.test/route-a.json"
TAKEOFF = 1798106370078
DURATION = 90_000_000
MINUTE = 60_000


def at(ms: int) -> datetime:
    return datetime.fromtimestamp(ms / 1000, UTC)


def iso(ms: int) -> str:
    return at(ms).isoformat(timespec="seconds")


def mock_api(aioclient_mock: AiohttpClientMocker, now_ms: int, route_url: str = ROUTE_URL) -> None:
    aioclient_mock.clear_requests()
    aioclient_mock.get(
        INFO_URL,
        json={
            "status": "OK",
            "now": now_ms,
            "takeoff": TAKEOFF,
            "duration": DURATION,
            "route": [route_url],
        },
    )
    aioclient_mock.get(route_url, json=ROUTE)


def route_calls(aioclient_mock: AiohttpClientMocker) -> int:
    return sum(1 for call in aioclient_mock.mock_calls if "example.test" in str(call[1]))


def local_ms(year: int, month: int, day: int, hour: int = 0, minute: int = 0) -> int:
    local = datetime(year, month, day, hour, minute, tzinfo=dt_util.get_default_time_zone())
    return int(local.timestamp() * 1000)
