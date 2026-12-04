"""Santa route math, mirroring the site's maputils.js (fetchRoute, DataManager)."""

from bisect import bisect_right
from dataclasses import dataclass, replace
from datetime import UTC, datetime
from typing import Any, Literal
from zoneinfo import ZoneInfo

from .const import NORTH_POLE, PRESENTS_IN_CITY, PRESENTS_TRANSIT
from .geo import LatLng, compute_heading, distance_km, interpolate

type Status = Literal["pre_flight", "flying", "at_stop", "landed"]


@dataclass(frozen=True)
class Stop:
    id: str
    city: str
    region: str
    lat: float
    lng: float
    arrival: int
    departure: int
    presents: int


@dataclass(frozen=True)
class SantaState:
    status: Status
    lat: float
    lng: float
    heading: float
    presents: int
    from_index: int | None
    to_index: int | None


def parse_destinations(raw: list[dict[str, Any]]) -> list[Stop]:
    return [
        Stop(
            id=d["id"],
            city=d["city"],
            region=d["region"],
            lat=d["location"]["lat"],
            lng=d["location"]["lng"],
            arrival=int(d["arrival"]),
            departure=int(d["departure"]),
            presents=int(d["presentsDelivered"]),
        )
        for d in raw
    ]


def skew_route(stops: list[Stop], takeoff_ms: int, duration_ms: int) -> list[Stop]:
    """Linearly map [first departure, last arrival] onto [takeoff, takeoff + duration]."""
    start, end = stops[0].departure, stops[-1].arrival
    span = end - start

    def skew(value: int) -> int:
        if value == 0:
            return 0
        return round(takeoff_ms + (value - start) / span * duration_ms)

    return [replace(s, arrival=skew(s.arrival), departure=skew(s.departure)) for s in stops]


def _fallback_takeoff(year: int) -> int:
    return int(datetime(year, 12, 24, 10, tzinfo=UTC).timestamp() * 1000)


def effective_takeoff(api_takeoff_ms: int | None, now_ms: int, tz: ZoneInfo) -> int:
    """Use the API takeoff until its season ends (31 Dec local), else next 24 Dec 10:00 UTC."""
    now = datetime.fromtimestamp(now_ms / 1000, tz)
    if api_takeoff_ms is None:
        return _fallback_takeoff(now.year)
    season_year = datetime.fromtimestamp(api_takeoff_ms / 1000, tz).year
    if now.year <= season_year:
        return api_takeoff_ms
    return _fallback_takeoff(now.year)


def _lerp(a: float, b: float, ratio: float) -> float:
    return a + (b - a) * ratio


def _inverse_lerp(a: float, b: float, value: float) -> float:
    return (value - a) / (b - a) if b != a else 1.0


def state_at(stops: list[Stop], t: int) -> SantaState:
    last = stops[-1]
    if t >= last.arrival:
        return SantaState("landed", last.lat, last.lng, 0.0, last.presents, len(stops) - 1, None)
    to_index = bisect_right([s.departure for s in stops], t)
    if to_index == 0:
        return SantaState("pre_flight", *NORTH_POLE, 0.0, 0, None, 0)
    prev, curr = stops[to_index - 1], stops[to_index]
    heading = compute_heading((prev.lat, prev.lng), (curr.lat, curr.lng))
    if t >= curr.arrival:
        ratio = PRESENTS_TRANSIT + _inverse_lerp(curr.arrival, curr.departure, t) * PRESENTS_IN_CITY
        presents = round(_lerp(prev.presents, curr.presents, ratio))
        return SantaState("at_stop", curr.lat, curr.lng, heading, presents, to_index - 1, to_index)
    flight = _inverse_lerp(prev.departure, curr.arrival, t)
    lat, lng = interpolate((prev.lat, prev.lng), (curr.lat, curr.lng), flight)
    presents = round(_lerp(prev.presents, curr.presents, flight * PRESENTS_TRANSIT))
    return SantaState("flying", lat, lng, heading, presents, to_index - 1, to_index)


def next_stop_index(stops: list[Stop], state: SantaState) -> int | None:
    match state.status:
        case "pre_flight":
            return 1
        case "flying":
            return state.to_index
        case "at_stop":
            assert state.to_index is not None
            return state.to_index + 1 if state.to_index + 1 < len(stops) else None
        case _:
            return None


def nearest_stop_index(stops: list[Stop], home: LatLng) -> int:
    candidates = range(1, len(stops) - 1)
    return min(candidates, key=lambda i: distance_km(home, (stops[i].lat, stops[i].lng)))
