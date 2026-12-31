"""Coordinator: polls /info, caches the route, and schedules stop transitions."""

import logging
from bisect import bisect_right
from collections.abc import Callable
from dataclasses import dataclass
from datetime import UTC, datetime, timedelta, tzinfo
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import (
    async_track_point_in_utc_time,
    async_track_state_change_event,
)
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .api import SantaApiError, fetch_info, fetch_route
from .clock import ClockParams, santa_now, to_real
from .const import DOMAIN, FALLBACK_DURATION_MS
from .geo import LatLng
from .route import (
    SantaState,
    Stop,
    effective_takeoff,
    nearest_stop_index,
    next_stop_index,
    parse_destinations,
    skew_route,
    state_at,
)

_LOGGER = logging.getLogger(__name__)

STORE_VERSION = 1
STORE_KEY = f"{DOMAIN}.cache"
SEASON_INTERVAL = timedelta(minutes=30)
OFF_SEASON_INTERVAL = timedelta(hours=6)
BACKOFF_BASE = timedelta(minutes=5)
MAX_BACKOFF_EXPONENT = 7
PREVIEW_SPEEDS = {"1x": 1.0, "60x": 60.0}
ROUTE_KEYS = ("id", "city", "region", "location", "arrival", "departure", "presentsDelivered")
HOME_ZONE = "zone.home"
SEASON_START = (12, 20)


@dataclass(frozen=True)
class SantaData:
    stops: list[Stop]
    state: SantaState
    next_index: int | None
    home_index: int | None
    home: LatLng | None
    takeoff_ms: int
    clock: ClockParams
    preview: bool


def _now_ms() -> int:
    return int(dt_util.utcnow().timestamp() * 1000)


def _tz() -> tzinfo:
    return dt_util.get_default_time_zone()


def _next_new_year_ms(santa_ms: int) -> int:
    year = datetime.fromtimestamp(santa_ms / 1000, _tz()).year
    return int(datetime(year + 1, 1, 1, tzinfo=_tz()).timestamp() * 1000)


def _strip(destinations: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Keep only the keys the route needs; reject a route that would not parse."""
    try:
        stripped = [{key: d[key] for key in ROUTE_KEYS} for d in destinations]
        parse_destinations(stripped)
    except (KeyError, TypeError, ValueError) as err:
        raise SantaApiError(f"Malformed route: {err!r}") from err
    return stripped


class SantaCoordinator(DataUpdateCoordinator[SantaData]):
    """Fetches the route rarely and recomputes Santa's state at each stop boundary."""

    config_entry: ConfigEntry

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=DOMAIN,
            update_interval=SEASON_INTERVAL,
        )
        self._store: Store[dict[str, Any]] = Store(hass, STORE_VERSION, STORE_KEY)
        self._cache: dict[str, Any] | None = None
        self._cache_loaded = False
        self._offset_ms = 0
        self._failures = 0
        self._stops: list[Stop] = []
        self._boundaries: list[int] = []
        self._clock = ClockParams()
        self._preview = False
        self._unsub_transition: CALLBACK_TYPE | None = None
        self._unsub_home = async_track_state_change_event(hass, HOME_ZONE, self._on_home_change)

    async def async_shutdown(self) -> None:
        self._cancel_transition()
        self._unsub_home()
        await super().async_shutdown()

    async def _async_update_data(self) -> SantaData:
        if not self._cache_loaded:
            self._cache = await self._store.async_load()
            self._cache_loaded = True
        in_season = self._in_season(_now_ms())
        self.update_interval = SEASON_INTERVAL if in_season else OFF_SEASON_INTERVAL
        if self._cache is None or in_season:
            try:
                await self._refresh_cache()
            except SantaApiError as err:
                self._on_failure(err)
                if not self._cache:
                    raise UpdateFailed(str(err)) from err
            else:
                self._on_success()
        else:
            self._failures = 0
        assert self._cache is not None
        now = _now_ms()
        self._rebuild_route(self._cache, now)
        return self._compute(now)

    def _in_season(self, real_ms: int) -> bool:
        """The API only has new data from 20 Dec local until Santa lands; else use the cache."""
        now_ms = real_ms + self._offset_ms
        local = datetime.fromtimestamp(now_ms / 1000, _tz())
        if (local.month, local.day) < SEASON_START:
            return False
        if self._cache is None:
            return True
        takeoff = effective_takeoff(self._cache["takeoff_ms"], now_ms, _tz())
        return now_ms < takeoff + (self._cache["duration_ms"] or FALLBACK_DURATION_MS)

    async def _refresh_cache(self) -> None:
        session = async_get_clientsession(self.hass)
        info = await fetch_info(session)
        self._offset_ms = info.now_ms - _now_ms()
        cached = self._cache or {}
        route_url = info.route_url or cached.get("route_url")
        if route_url is None:
            raise SantaApiError("No route URL from /info and no cached route")
        if route_url != cached.get("route_url"):
            destinations = _strip(await fetch_route(session, route_url))
        else:
            destinations = cached["destinations"]
        fresh = {
            "takeoff_ms": info.takeoff_ms,
            "duration_ms": info.duration_ms,
            "route_url": route_url,
            "destinations": destinations,
        }
        if fresh != cached:
            self._cache = fresh
            await self._store.async_save(fresh)

    def _on_failure(self, err: SantaApiError) -> None:
        if self._failures == 0 and self._cache:
            _LOGGER.warning("Santa API unavailable, using cached route: %s", err)
        exponent = min(self._failures, MAX_BACKOFF_EXPONENT)
        assert self.update_interval is not None
        self.update_interval = min(BACKOFF_BASE * 2**exponent, self.update_interval)
        self._failures += 1

    def _on_success(self) -> None:
        if self._failures:
            _LOGGER.info("Santa API reachable again")
        self._failures = 0

    def _rebuild_route(self, cache: dict[str, Any], real_ms: int) -> None:
        options = self.config_entry.options
        speed = PREVIEW_SPEEDS.get(options.get("preview", "off"))
        started = options.get("preview_started_ms")
        self._preview = speed is not None and isinstance(started, int)
        if self._preview:
            assert speed is not None and isinstance(started, int)
            self._clock = ClockParams(
                real_anchor_ms=started, virtual_anchor_ms=started, speed=speed
            )
            takeoff = started
        else:
            self._clock = ClockParams(offset_ms=self._offset_ms)
            takeoff = effective_takeoff(
                cache["takeoff_ms"],
                santa_now(self._clock, real_ms),
                _tz(),
            )
        duration = cache["duration_ms"] or FALLBACK_DURATION_MS
        self._stops = skew_route(parse_destinations(cache["destinations"]), takeoff, duration)
        self._boundaries = sorted(
            {t for s in self._stops[:-1] for t in (s.arrival, s.departure) if t}
            | {self._stops[-1].arrival}
        )

    def _compute(self, real_ms: int) -> SantaData:
        stops = self._stops
        state = state_at(stops, santa_now(self._clock, real_ms))
        home = self._home()
        self._schedule_transition(real_ms)
        return SantaData(
            stops=stops,
            state=state,
            next_index=next_stop_index(stops, state),
            home_index=nearest_stop_index(stops, home) if home else None,
            home=home,
            takeoff_ms=stops[0].departure,
            clock=self._clock,
            preview=self._preview,
        )

    def _home(self) -> LatLng | None:
        zone = self.hass.states.get(HOME_ZONE)
        if zone is None:
            return None
        lat, lng = zone.attributes.get("latitude"), zone.attributes.get("longitude")
        if not isinstance(lat, int | float) or not isinstance(lng, int | float):
            return None
        return float(lat), float(lng)

    def _next_wakeup(self, santa_ms: int) -> tuple[int, Callable[[datetime], None]] | None:
        """Next stop boundary; after landing, local New Year for the rollover (never in preview)."""
        index = bisect_right(self._boundaries, santa_ms)
        if index < len(self._boundaries):
            return self._boundaries[index], self._on_transition
        if self._preview:
            return None
        return _next_new_year_ms(santa_ms), self._on_new_year

    def _schedule_transition(self, real_ms: int) -> None:
        self._cancel_transition()
        wakeup = self._next_wakeup(santa_now(self._clock, real_ms))
        if wakeup is None:
            return
        target, action = wakeup
        fire_ms = to_real(self._clock, target) + 1
        self._unsub_transition = async_track_point_in_utc_time(
            self.hass, action, datetime.fromtimestamp(fire_ms / 1000, UTC)
        )

    def _cancel_transition(self) -> None:
        if self._unsub_transition:
            self._unsub_transition()
            self._unsub_transition = None

    def _publish(self, real_ms: int) -> None:
        """Update listeners without resetting the poll timer (async_set_updated_data would)."""
        if not self._stops:
            return
        self.data = self._compute(real_ms)
        self.async_update_listeners()

    @callback
    def _on_transition(self, when: datetime) -> None:
        self._unsub_transition = None
        self._publish(max(_now_ms(), int(when.timestamp() * 1000)))

    @callback
    def _on_new_year(self, when: datetime) -> None:
        """Move the cached route onto next season's takeoff, returning the card to the village."""
        self._unsub_transition = None
        real_ms = max(_now_ms(), int(when.timestamp() * 1000))
        assert self._cache is not None
        self._rebuild_route(self._cache, real_ms)
        self._publish(real_ms)

    @callback
    def _on_home_change(self, _event: Event[EventStateChangedData]) -> None:
        self._publish(_now_ms())


type SantaConfigEntry = ConfigEntry[SantaCoordinator]
