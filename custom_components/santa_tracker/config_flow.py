"""Config and options flow: a single instance with an optional preview mode."""

from typing import Any

import voluptuous as vol
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import callback
from homeassistant.helpers.selector import SelectSelector, SelectSelectorConfig
from homeassistant.util import dt as dt_util

from .const import DOMAIN

PREVIEW_MODES = ["off", "1x", "60x"]


class SantaTrackerConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(title="Santa Tracker", data={})
        return self.async_show_form(step_id="user")

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return SantaTrackerOptionsFlow()


class SantaTrackerOptionsFlow(OptionsFlow):
    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        current = self.config_entry.options
        if user_input is not None:
            mode = user_input["preview"]
            if mode == "off":
                return self.async_create_entry(data={"preview": "off"})
            if mode == current.get("preview") and "preview_started_ms" in current:
                return self.async_create_entry(data=dict(current))
            started = int(dt_util.utcnow().timestamp() * 1000)
            return self.async_create_entry(data={"preview": mode, "preview_started_ms": started})
        schema = vol.Schema(
            {
                vol.Required("preview", default=current.get("preview", "off")): SelectSelector(
                    SelectSelectorConfig(options=PREVIEW_MODES, translation_key="preview")
                )
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)  # type: ignore[arg-type]
