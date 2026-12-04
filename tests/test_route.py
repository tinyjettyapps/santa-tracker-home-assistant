"""Tests for route math mirroring the site's maputils.js."""

import json
from datetime import UTC, datetime
from pathlib import Path
from zoneinfo import ZoneInfo

import pytest

from custom_components.santa_tracker.route import (
    Stop,
    effective_takeoff,
    nearest_stop_index,
    next_stop_index,
    parse_destinations,
    skew_route,
    state_at,
)

RAW = json.loads((Path(__file__).parent / "fixtures" / "route_trimmed.json").read_text())
TAKEOFF = 1798106370078
DURATION = 90_000_000


def ms(dt: datetime) -> int:
    return int(dt.timestamp() * 1000)


@pytest.fixture
def stops() -> list[Stop]:
    return skew_route(parse_destinations(RAW["destinations"]), TAKEOFF, DURATION)


def test_parse_drops_details_and_maps_fields() -> None:
    first = parse_destinations(RAW["destinations"])[1]
    assert first.id == "provideniya"
    assert (first.city, first.region) == ("Provideniya", "Russia")
    assert (first.lat, first.lng) == (64.436249, -173.233337)
    assert first.presents == 40581


def test_skew_maps_range(stops: list[Stop]) -> None:
    assert stops[0].departure == TAKEOFF
    assert stops[-1].arrival == TAKEOFF + DURATION


def test_skew_keeps_zero() -> None:
    raw = parse_destinations(RAW["destinations"])
    zeroed = [raw[0], Stop(**{**raw[1].__dict__, "arrival": 0}), *raw[2:]]
    assert skew_route(zeroed, TAKEOFF, DURATION)[1].arrival == 0


def test_state_before_takeoff(stops: list[Stop]) -> None:
    s = state_at(stops, TAKEOFF - 1000)
    assert s.status == "pre_flight"
    assert (s.lat, s.lng) == (84.6, 168.0)
    assert s.presents == 0


def test_state_mid_flight(stops: list[Stop]) -> None:
    p1, p2 = stops[1], stops[2]
    s = state_at(stops, (p1.departure + p2.arrival) // 2)
    assert s.status == "flying"
    assert (s.from_index, s.to_index) == (1, 2)
    assert s.presents == round(p1.presents + (p2.presents - p1.presents) * 0.15)
    assert s.heading == pytest.approx(-90, abs=30)


def test_state_at_stop(stops: list[Stop]) -> None:
    p1, p2 = stops[1], stops[2]
    s = state_at(stops, p2.arrival)
    assert s.status == "at_stop"
    assert (s.lat, s.lng) == (p2.lat, p2.lng)
    assert s.presents == round(p1.presents + (p2.presents - p1.presents) * 0.3)


def test_state_after_landing(stops: list[Stop]) -> None:
    s = state_at(stops, stops[-1].arrival + 1)
    assert s.status == "landed"
    assert s.presents == stops[-1].presents


def test_next_stop_index_each_status(stops: list[Stop]) -> None:
    assert next_stop_index(stops, state_at(stops, TAKEOFF - 1)) == 1
    mid = (stops[1].departure + stops[2].arrival) // 2
    assert next_stop_index(stops, state_at(stops, mid)) == 2
    assert next_stop_index(stops, state_at(stops, stops[2].arrival)) == 3
    assert next_stop_index(stops, state_at(stops, stops[-1].arrival + 1)) is None


def test_nearest_stop_excludes_endpoints(stops: list[Stop]) -> None:
    assert nearest_stop_index(stops, (84.6, 168.0)) not in (0, len(stops) - 1)
    assert nearest_stop_index(stops, (-14.0, -172.0)) == 7


def test_effective_takeoff_rolls_to_next_year() -> None:
    api = ms(datetime(2026, 12, 24, 9, 59, 30, tzinfo=UTC))
    now = ms(datetime(2027, 1, 2, tzinfo=ZoneInfo("Asia/Singapore")))
    expected = ms(datetime(2027, 12, 24, 10, tzinfo=UTC))
    assert effective_takeoff(api, now, ZoneInfo("Asia/Singapore")) == expected


def test_effective_takeoff_keeps_api_value_in_season() -> None:
    api = ms(datetime(2026, 12, 24, 9, 59, 30, tzinfo=UTC))
    now = ms(datetime(2026, 12, 31, 23, 0, tzinfo=ZoneInfo("Asia/Singapore")))
    assert effective_takeoff(api, now, ZoneInfo("Asia/Singapore")) == api


def test_effective_takeoff_missing_uses_fallback() -> None:
    now = ms(datetime(2026, 12, 4, tzinfo=UTC))
    expected = ms(datetime(2026, 12, 24, 10, tzinfo=UTC))
    assert effective_takeoff(None, now, ZoneInfo("UTC")) == expected
