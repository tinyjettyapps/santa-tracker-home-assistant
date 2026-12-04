import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.santa_tracker.const import DOMAIN, NORTH_POLE
from custom_components.santa_tracker.geo import distance_km

from .common import TAKEOFF, at, iso, mock_api

ANADYR = (64.736656, 177.477371)


async def setup_at(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    aioclient_mock: AiohttpClientMocker,
    now: int,
) -> MockConfigEntry:
    freezer.move_to(at(now))
    mock_api(aioclient_mock, now)
    entry = MockConfigEntry(domain=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def state(hass: HomeAssistant, key: str) -> str:
    entity = hass.states.get(f"sensor.santa_{key}")
    assert entity is not None, key
    return entity.state


@pytest.fixture
def home(hass: HomeAssistant) -> None:
    hass.states.async_set("zone.home", "0", {"latitude": 64.7, "longitude": 177.5})


@pytest.mark.usefixtures("home")
async def test_sensors_pre_flight(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, aioclient_mock: AiohttpClientMocker
) -> None:
    now = int(at(TAKEOFF).replace(day=4, hour=0, minute=0, second=0).timestamp() * 1000)
    await setup_at(hass, freezer, aioclient_mock, now)
    assert state(hass, "status") == "pre_flight"
    assert state(hass, "location") == "Santa's Village, North Pole"
    assert state(hass, "next_stop") == "Provideniya, Russia"
    assert state(hass, "next_stop_arrival") == iso(TAKEOFF + 540_000)
    assert state(hass, "presents_delivered") == "0"
    assert state(hass, "distance_from_home") == str(round(distance_km(NORTH_POLE, (64.7, 177.5))))
    assert state(hass, "arrival_at_home") == iso(TAKEOFF + 900_000)
    assert state(hass, "takeoff") == iso(TAKEOFF)
    arrival = hass.states.get("sensor.santa_arrival_at_home")
    assert arrival is not None and arrival.attributes["stop"] == "Anadyr, Russia"


@pytest.mark.usefixtures("home")
async def test_sensors_at_stop(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, aioclient_mock: AiohttpClientMocker
) -> None:
    await setup_at(hass, freezer, aioclient_mock, TAKEOFF + 900_000)
    assert state(hass, "status") == "at_stop"
    assert state(hass, "location") == "Anadyr, Russia"
    assert state(hass, "next_stop") == "Petropavlovsk-Kamchatskiy, Russia"
    assert state(hass, "presents_delivered") == str(round(40581 + (179911 - 40581) * 0.3))
    assert state(hass, "distance_from_home") == str(round(distance_km(ANADYR, (64.7, 177.5))))
    location = hass.states.get("sensor.santa_location")
    assert location is not None
    attrs = location.attributes
    assert (attrs["latitude"], attrs["longitude"]) == ANADYR
    assert attrs["from_stop"]["city"] == "Provideniya"
    assert attrs["to_stop"]["arrival"] == TAKEOFF + 900_000
    assert [s["city"] for s in attrs["recent_stops"]] == ["Anadyr", "Provideniya"]
    assert attrs["clock"] == {
        "offset_ms": 0,
        "real_anchor_ms": 0,
        "virtual_anchor_ms": 0,
        "speed": 1.0,
    }
    assert attrs["preview"] is False


async def test_no_home_zone(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, aioclient_mock: AiohttpClientMocker
) -> None:
    hass.states.async_set("zone.home", "0", {"longitude": 177.5})
    await setup_at(hass, freezer, aioclient_mock, TAKEOFF + 900_000)
    assert state(hass, "distance_from_home") == "unknown"
    assert state(hass, "arrival_at_home") == "unknown"
    assert state(hass, "status") == "at_stop"
