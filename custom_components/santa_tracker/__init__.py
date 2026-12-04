"""Santa Tracker: follows Santa's Christmas Eve route and serves the dashboard card."""

from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from .const import ASSETS_URL, CARD_URL, DOMAIN
from .coordinator import SantaConfigEntry, SantaCoordinator

PLATFORMS = [Platform.SENSOR]
WWW = Path(__file__).parent / "www"
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    integration = await async_get_integration(hass, DOMAIN)
    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(CARD_URL, str(WWW / "santa-tracker-card.js"), cache_headers=True),
            StaticPathConfig(ASSETS_URL, str(WWW / "assets"), cache_headers=True),
        ]
    )
    add_extra_js_url(hass, f"{CARD_URL}?v={integration.version}")
    return True


async def async_setup_entry(hass: HomeAssistant, entry: SantaConfigEntry) -> bool:
    coordinator = SantaCoordinator(hass, entry)
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator
    entry.async_on_unload(entry.add_update_listener(_async_reload))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: SantaConfigEntry) -> bool:
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def _async_reload(hass: HomeAssistant, entry: SantaConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)
