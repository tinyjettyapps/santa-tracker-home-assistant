"""Constants for the Santa Tracker integration."""

from typing import Final

DOMAIN: Final = "santa_tracker"

INFO_URL: Final = (
    "https://santa-api.appspot.com/info"
    "?client=web&language=en&fingerprint=&routeOffset=0&streamOffset=0"
)

NORTH_POLE: Final = (84.6, 168.0)
CARD_URL: Final = "/santa_tracker/santa-tracker-card.js"

PRESENTS_TRANSIT: Final = 0.3
PRESENTS_IN_CITY: Final = 0.7
FALLBACK_DURATION_MS: Final = 90_000_000
TRAIL_LENGTH: Final = 20
ASSETS_URL: Final = "/santa_tracker/assets"
