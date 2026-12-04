"""Client for the Santa Tracker /info endpoint and route JSON."""

from dataclasses import dataclass
from typing import Any

from aiohttp import ClientError, ClientSession, ClientTimeout

from .const import INFO_URL

TIMEOUT = ClientTimeout(total=30)


class SantaApiError(Exception):
    """The Santa API returned an unusable response."""


@dataclass(frozen=True)
class SantaInfo:
    now_ms: int
    takeoff_ms: int | None
    duration_ms: int | None
    route_url: str | None


async def _get_json(session: ClientSession, url: str) -> Any:
    try:
        async with session.get(url, timeout=TIMEOUT) as resp:
            if resp.status != 200:
                raise SantaApiError(f"HTTP {resp.status} from {url}")
            return await resp.json(content_type=None)
    except (ClientError, TimeoutError, ValueError) as err:
        raise SantaApiError(f"Request to {url} failed: {err}") from err


def _optional_int(value: Any) -> int | None:
    return int(value) if isinstance(value, int | float) else None


async def fetch_info(session: ClientSession) -> SantaInfo:
    data = await _get_json(session, INFO_URL)
    if not isinstance(data, dict) or data.get("status") != "OK":
        raise SantaApiError(f"Unexpected /info status: {data!r:.200}")
    now_ms = _optional_int(data.get("now"))
    if now_ms is None:
        raise SantaApiError("/info response has no 'now'")
    routes = data.get("route")
    return SantaInfo(
        now_ms=now_ms,
        takeoff_ms=_optional_int(data.get("takeoff")),
        duration_ms=_optional_int(data.get("duration")),
        route_url=routes[0] if isinstance(routes, list) and routes else None,
    )


async def fetch_route(session: ClientSession, url: str) -> list[dict[str, Any]]:
    data = await _get_json(session, url)
    destinations = data.get("destinations") if isinstance(data, dict) else None
    if not isinstance(destinations, list) or not destinations:
        raise SantaApiError("Route JSON has no destinations")
    return destinations
