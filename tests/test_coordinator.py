"""Coordinator tests: polling, caching, transitions, preview."""

from collections.abc import AsyncIterator
from datetime import UTC, datetime, timedelta

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.santa_tracker.clock import santa_now
from custom_components.santa_tracker.const import DOMAIN, INFO_URL
from custom_components.santa_tracker.coordinator import SantaCoordinator

from .common import MINUTE, TAKEOFF, at, mock_api

BROKEN_URL = "https://example.test/route-b.json"


def route_calls(aioclient_mock: AiohttpClientMocker) -> int:
    return sum(1 for call in aioclient_mock.mock_calls if "example.test" in str(call[1]))


@pytest.fixture
async def make_coordinator(hass: HomeAssistant) -> AsyncIterator:
    created: list[SantaCoordinator] = []

    async def factory(options: dict | None = None) -> SantaCoordinator:
        entry = MockConfigEntry(domain=DOMAIN, options=options or {})
        entry.add_to_hass(hass)
        coordinator = SantaCoordinator(hass, entry)
        created.append(coordinator)
        await coordinator.async_refresh()
        return coordinator

    yield factory
    for coordinator in created:
        await coordinator.async_shutdown()


async def test_first_refresh_fetches_route_once(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    now = TAKEOFF - 60 * MINUTE
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    coordinator = await make_coordinator()
    assert coordinator.last_update_success
    assert coordinator.data.state.status == "pre_flight"
    assert coordinator.data.takeoff_ms == TAKEOFF
    await coordinator.async_refresh()
    assert route_calls(aioclient_mock) == 1


async def test_route_url_change_refetches(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    now = TAKEOFF - 60 * MINUTE
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    coordinator = await make_coordinator()
    mock_api(aioclient_mock, now, "https://example.test/route-b.json")
    await coordinator.async_refresh()
    assert route_calls(aioclient_mock) == 1
    assert any("route-b" in str(call[1]) for call in aioclient_mock.mock_calls)


async def test_schedules_next_transition(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    now = TAKEOFF + 700_000
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    coordinator = await make_coordinator()
    assert coordinator.data.state.status == "flying"
    calls = aioclient_mock.call_count
    freezer.move_to(at(TAKEOFF + 900_000 + 1_000))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert coordinator.data.state.status == "at_stop"
    assert coordinator.data.state.to_index == 2
    assert aioclient_mock.call_count == calls


async def test_restart_offline_uses_cache(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    now = TAKEOFF + 700_000
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    await make_coordinator()
    aioclient_mock.clear_requests()
    aioclient_mock.get(INFO_URL, status=503)
    restarted = await make_coordinator()
    assert restarted.last_update_success
    assert restarted.data.state.status == "flying"
    assert (restarted.data.state.from_index, restarted.data.state.to_index) == (1, 2)


async def test_failure_without_cache_raises(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    freezer.move_to(at(TAKEOFF))
    aioclient_mock.get(INFO_URL, status=503)
    coordinator = await make_coordinator()
    assert not coordinator.last_update_success
    assert coordinator.update_interval == timedelta(minutes=5)


async def test_interval_december_vs_other(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    december = TAKEOFF - 60 * MINUTE
    freezer.move_to(at(december))
    mock_api(aioclient_mock, december)
    assert (await make_coordinator()).update_interval == timedelta(minutes=30)
    july = int(datetime(2026, 7, 1, tzinfo=UTC).timestamp() * 1000)
    freezer.move_to(at(july))
    mock_api(aioclient_mock, july)
    assert (await make_coordinator()).update_interval == timedelta(hours=6)


async def test_preview_survives_restart(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    started = int(datetime(2026, 12, 4, 12, tzinfo=UTC).timestamp() * 1000)
    now = started + 10 * MINUTE
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    coordinator = await make_coordinator({"preview": "60x", "preview_started_ms": started})
    data = coordinator.data
    assert data.preview
    assert data.takeoff_ms == started
    assert santa_now(data.clock, now) - data.takeoff_ms == 600 * MINUTE
    assert data.state.status == "flying"
    assert (data.state.from_index, data.state.to_index) == (7, 8)


async def test_zone_home_change_recomputes(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    now = TAKEOFF - 60 * MINUTE
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    hass.states.async_set("zone.home", "0", {"latitude": 64.7, "longitude": 177.5})
    coordinator = await make_coordinator()
    assert coordinator.data.home_index == 2
    hass.states.async_set("zone.home", "0", {"latitude": -14.0, "longitude": -172.0})
    await hass.async_block_till_done()
    assert coordinator.data.home == (-14.0, -172.0)
    assert coordinator.data.home_index == 7


async def test_no_home_zone(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    now = TAKEOFF - 60 * MINUTE
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    coordinator = await make_coordinator()
    assert (coordinator.data.home, coordinator.data.home_index) == (None, None)


async def test_long_outage_keeps_cached_state(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    now = TAKEOFF + 700_000
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    coordinator = await make_coordinator()
    aioclient_mock.clear_requests()
    aioclient_mock.get(INFO_URL, status=503)
    coordinator._failures = 40
    await coordinator.async_refresh()
    assert coordinator.last_update_success
    assert coordinator.update_interval == timedelta(minutes=30)


async def test_malformed_route_keeps_cached_state(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    now = TAKEOFF + 700_000
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    coordinator = await make_coordinator()
    aioclient_mock.clear_requests()
    aioclient_mock.get(
        INFO_URL,
        json={"status": "OK", "now": now, "takeoff": TAKEOFF, "duration": 1, "route": [BROKEN_URL]},
    )
    aioclient_mock.get(BROKEN_URL, json={"destinations": [{"id": "x"}]})
    await coordinator.async_refresh()
    assert coordinator.last_update_success
    assert coordinator.data.state.status == "flying"
