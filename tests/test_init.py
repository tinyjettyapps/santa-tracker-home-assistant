from homeassistant.components.frontend import DATA_EXTRA_MODULE_URL
from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.typing import ClientSessionGenerator

from custom_components.santa_tracker.const import ASSETS_URL, CARD_URL, DOMAIN


async def test_card_url_registered(hass: HomeAssistant) -> None:
    assert await async_setup_component(hass, DOMAIN, {})
    urls = hass.data[DATA_EXTRA_MODULE_URL].urls
    assert any(url.startswith(f"{CARD_URL}?v=") for url in urls)


async def test_card_assets_served(hass: HomeAssistant, hass_client: ClientSessionGenerator) -> None:
    assert await async_setup_component(hass, DOMAIN, {})
    client = await hass_client()
    resp = await client.get(f"{ASSETS_URL}/sleigh/sleigh-s-santa.svg")
    assert resp.status == 200
