"""Environment smoke tests for integration dependencies."""

from homeassistant.components.frontend import DATA_EXTRA_MODULE_URL
from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component


async def test_frontend_and_http_set_up(hass: HomeAssistant) -> None:
    assert await async_setup_component(hass, "http", {})
    assert await async_setup_component(hass, "frontend", {})
    assert DATA_EXTRA_MODULE_URL in hass.data
