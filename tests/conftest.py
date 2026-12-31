"""Shared fixtures for Santa Tracker tests."""

from collections.abc import AsyncIterator

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.santa_tracker.const import DOMAIN
from custom_components.santa_tracker.coordinator import SantaCoordinator


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Enable loading custom integrations in every test."""
    yield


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
