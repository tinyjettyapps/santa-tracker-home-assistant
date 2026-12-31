"""Season window tests: when the coordinator calls the API, and the New Year rollover."""

from datetime import UTC, datetime, timedelta

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import async_fire_time_changed
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.santa_tracker.coordinator import SantaCoordinator

from .common import DURATION, MINUTE, TAKEOFF, at, local_ms, mock_api, route_calls

NEXT_FALLBACK = int(datetime(2027, 12, 24, 10, tzinfo=UTC).timestamp() * 1000)


async def cache_route(
    freezer: FrozenDateTimeFactory, aioclient_mock: AiohttpClientMocker, make_coordinator
) -> SantaCoordinator:
    """Fetch the route in season so later coordinators start from the stored cache."""
    now = TAKEOFF - 60 * MINUTE
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    return await make_coordinator()


async def test_interval_in_season_vs_off_season(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    december = TAKEOFF - 60 * MINUTE
    freezer.move_to(at(december))
    mock_api(aioclient_mock, december)
    assert (await make_coordinator()).update_interval == timedelta(minutes=30)
    july = local_ms(2026, 7, 1)
    freezer.move_to(at(july))
    mock_api(aioclient_mock, july)
    assert (await make_coordinator()).update_interval == timedelta(hours=6)


async def test_off_season_with_cache_skips_api(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    await cache_route(freezer, aioclient_mock, make_coordinator)
    july = local_ms(2027, 7, 1)
    freezer.move_to(at(july))
    mock_api(aioclient_mock, july)
    coordinator = await make_coordinator()
    assert coordinator.last_update_success
    assert coordinator.data.state.status == "pre_flight"
    assert coordinator.data.takeoff_ms == NEXT_FALLBACK
    assert aioclient_mock.call_count == 0


async def test_off_season_without_cache_fetches(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    july = local_ms(2026, 7, 1)
    freezer.move_to(at(july))
    mock_api(aioclient_mock, july)
    coordinator = await make_coordinator()
    assert coordinator.last_update_success
    assert route_calls(aioclient_mock) == 1


async def test_season_opens_on_20_december(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    await cache_route(freezer, aioclient_mock, make_coordinator)
    before = local_ms(2027, 12, 19, 23, 59)
    freezer.move_to(at(before))
    mock_api(aioclient_mock, before)
    coordinator = await make_coordinator()
    assert aioclient_mock.call_count == 0
    opened = local_ms(2027, 12, 20)
    freezer.move_to(at(opened))
    mock_api(aioclient_mock, opened)
    await coordinator.async_refresh()
    assert aioclient_mock.call_count > 0
    assert coordinator.update_interval == timedelta(minutes=30)


async def test_no_fetch_after_landing(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    coordinator = await cache_route(freezer, aioclient_mock, make_coordinator)
    landed = TAKEOFF + DURATION + MINUTE
    freezer.move_to(at(landed))
    mock_api(aioclient_mock, landed)
    await coordinator.async_refresh()
    assert coordinator.data.state.status == "landed"
    assert coordinator.update_interval == timedelta(hours=6)
    assert aioclient_mock.call_count == 0


async def test_new_year_returns_to_pre_flight(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    coordinator = await cache_route(freezer, aioclient_mock, make_coordinator)
    eve = local_ms(2026, 12, 31, 23)
    freezer.move_to(at(eve))
    mock_api(aioclient_mock, eve)
    await coordinator.async_refresh()
    assert coordinator.data.state.status == "landed"
    freezer.move_to(at(local_ms(2027, 1, 1) + 1_000))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert coordinator.data.state.status == "pre_flight"
    assert coordinator.data.takeoff_ms == NEXT_FALLBACK
    assert aioclient_mock.call_count == 0


async def test_off_season_clears_failures(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    coordinator = await cache_route(freezer, aioclient_mock, make_coordinator)
    coordinator._failures = 4
    landed = TAKEOFF + DURATION + MINUTE
    freezer.move_to(at(landed))
    await coordinator.async_refresh()
    assert coordinator._failures == 0


async def test_preview_skips_new_year_rollover(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    make_coordinator,
) -> None:
    await cache_route(freezer, aioclient_mock, make_coordinator)
    now = TAKEOFF - 60 * MINUTE
    coordinator = await make_coordinator(
        {"preview": "60x", "preview_started_ms": now - 30 * MINUTE}
    )
    assert coordinator.data.state.status == "landed"
    assert coordinator._unsub_transition is None
