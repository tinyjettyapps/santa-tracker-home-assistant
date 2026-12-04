import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.santa_tracker.api import SantaApiError, fetch_info, fetch_route
from custom_components.santa_tracker.const import INFO_URL

ROUTE_URL = "https://firebasestorage.googleapis.com/v0/b/santa-api.appspot.com/o/route%2Fsanta.json?alt=media&token=x"
INFO = {
    "status": "OK",
    "now": 1796380800000,
    "takeoff": 1798106370078,
    "duration": 90000000,
    "location": "SG",
    "route": [ROUTE_URL],
}


async def test_fetch_info_parses(hass: HomeAssistant, aioclient_mock: AiohttpClientMocker) -> None:
    aioclient_mock.get(INFO_URL, json=INFO)
    info = await fetch_info(async_get_clientsession(hass))
    assert info.now_ms == 1796380800000
    assert info.takeoff_ms == 1798106370078
    assert info.duration_ms == 90000000
    assert info.route_url == ROUTE_URL


async def test_fetch_info_missing_fields(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(INFO_URL, json={"status": "OK", "now": 1})
    info = await fetch_info(async_get_clientsession(hass))
    assert (info.takeoff_ms, info.duration_ms, info.route_url) == (None, None, None)


async def test_fetch_info_bad_status_raises(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(INFO_URL, json={**INFO, "status": "ERROR"})
    with pytest.raises(SantaApiError):
        await fetch_info(async_get_clientsession(hass))


async def test_fetch_info_http_error_raises(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(INFO_URL, status=500)
    with pytest.raises(SantaApiError):
        await fetch_info(async_get_clientsession(hass))


async def test_fetch_info_non_json_raises(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(INFO_URL, text="<html>")
    with pytest.raises(SantaApiError):
        await fetch_info(async_get_clientsession(hass))


async def test_fetch_route_returns_destinations(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(ROUTE_URL, json={"destinations": [{"id": "takeoff"}]})
    assert await fetch_route(async_get_clientsession(hass), ROUTE_URL) == [{"id": "takeoff"}]


async def test_fetch_route_missing_destinations_raises(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(ROUTE_URL, json={"foo": 1})
    with pytest.raises(SantaApiError):
        await fetch_route(async_get_clientsession(hass), ROUTE_URL)


async def test_fetch_info_missing_now_raises(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(INFO_URL, json={"status": "OK"})
    with pytest.raises(SantaApiError):
        await fetch_info(async_get_clientsession(hass))
