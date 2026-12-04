"""Santa Tracker sensors. State changes only at stop transitions."""

from collections.abc import Callable, Mapping
from dataclasses import dataclass, field
from datetime import UTC, datetime
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
)
from homeassistant.const import UnitOfLength
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.typing import StateType
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .clock import to_real
from .const import DOMAIN, TRAIL_LENGTH
from .coordinator import SantaConfigEntry, SantaCoordinator, SantaData
from .geo import distance_km
from .route import Stop

HOME_NAME = "Santa's Village, North Pole"
STATUSES = ["pre_flight", "flying", "at_stop", "landed"]

type Value = StateType | datetime
type Attrs = Mapping[str, Any] | None


@dataclass(frozen=True, kw_only=True)
class SantaSensorDescription(SensorEntityDescription):
    value_fn: Callable[[SantaData], Value]
    attrs_fn: Callable[[SantaData], Attrs] = field(default=lambda _data: None)


def stop_name(stop: Stop) -> str:
    return f"{stop.city}, {stop.region}"


def real_time(data: SantaData, santa_ms: int) -> datetime:
    return datetime.fromtimestamp(to_real(data.clock, santa_ms) / 1000, UTC)


def _stop_attr(data: SantaData, index: int | None) -> dict[str, Any] | None:
    if index is None:
        return None
    s = data.stops[index]
    return {
        "city": s.city,
        "region": s.region,
        "lat": s.lat,
        "lng": s.lng,
        "arrival": s.arrival,
        "departure": s.departure,
        "presents_delivered": s.presents,
    }


def _last_visited(data: SantaData) -> int:
    state = data.state
    match state.status:
        case "at_stop":
            return state.to_index or 0
        case "flying":
            return state.from_index or 0
        case "landed":
            return len(data.stops) - 2
        case _:
            return 0


def _recent_stops(data: SantaData) -> list[dict[str, Any]]:
    last = _last_visited(data)
    visited = data.stops[max(1, last - TRAIL_LENGTH + 1) : last + 1]
    return [{"city": s.city, "lat": s.lat, "lng": s.lng} for s in reversed(visited)]


def _location(data: SantaData) -> str:
    match data.state.status:
        case "at_stop":
            assert data.state.to_index is not None
            return stop_name(data.stops[data.state.to_index])
        case "flying":
            return "In flight"
        case _:
            return HOME_NAME


def _location_attrs(data: SantaData) -> Attrs:
    state = data.state
    return {
        "latitude": state.lat,
        "longitude": state.lng,
        "heading": state.heading,
        "from_stop": _stop_attr(data, state.from_index),
        "to_stop": _stop_attr(data, state.to_index),
        "recent_stops": _recent_stops(data),
        "clock": data.clock.as_attr(),
        "preview": data.preview,
    }


def _next_stop(data: SantaData) -> str | None:
    return None if data.next_index is None else stop_name(data.stops[data.next_index])


def _next_arrival(data: SantaData) -> datetime | None:
    if data.next_index is None:
        return None
    return real_time(data, data.stops[data.next_index].arrival)


def _distance(data: SantaData) -> int | None:
    if data.home is None:
        return None
    return round(distance_km(data.home, (data.state.lat, data.state.lng)))


def _home_arrival(data: SantaData) -> datetime | None:
    if data.home_index is None:
        return None
    return real_time(data, data.stops[data.home_index].arrival)


def _home_attrs(data: SantaData) -> Attrs:
    if data.home_index is None:
        return None
    return {"stop": stop_name(data.stops[data.home_index])}


SENSORS: tuple[SantaSensorDescription, ...] = (
    SantaSensorDescription(
        key="status",
        translation_key="status",
        device_class=SensorDeviceClass.ENUM,
        options=STATUSES,
        value_fn=lambda d: d.state.status,
        attrs_fn=lambda d: {"preview": d.preview},
    ),
    SantaSensorDescription(
        key="location",
        translation_key="location",
        value_fn=_location,
        attrs_fn=_location_attrs,
    ),
    SantaSensorDescription(key="next_stop", translation_key="next_stop", value_fn=_next_stop),
    SantaSensorDescription(
        key="next_stop_arrival",
        translation_key="next_stop_arrival",
        device_class=SensorDeviceClass.TIMESTAMP,
        value_fn=_next_arrival,
    ),
    SantaSensorDescription(
        key="presents_delivered",
        translation_key="presents_delivered",
        value_fn=lambda d: d.state.presents,
    ),
    SantaSensorDescription(
        key="distance_from_home",
        translation_key="distance_from_home",
        device_class=SensorDeviceClass.DISTANCE,
        native_unit_of_measurement=UnitOfLength.KILOMETERS,
        suggested_display_precision=0,
        value_fn=_distance,
    ),
    SantaSensorDescription(
        key="arrival_at_home",
        translation_key="arrival_at_home",
        device_class=SensorDeviceClass.TIMESTAMP,
        value_fn=_home_arrival,
        attrs_fn=_home_attrs,
    ),
    SantaSensorDescription(
        key="takeoff",
        translation_key="takeoff",
        device_class=SensorDeviceClass.TIMESTAMP,
        value_fn=lambda d: real_time(d, d.takeoff_ms),
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: SantaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    coordinator = entry.runtime_data
    async_add_entities(SantaSensor(coordinator, entry.entry_id, d) for d in SENSORS)


class SantaSensor(CoordinatorEntity[SantaCoordinator], SensorEntity):
    _attr_has_entity_name = True
    _unrecorded_attributes = frozenset({"from_stop", "to_stop", "recent_stops", "clock"})
    entity_description: SantaSensorDescription

    def __init__(
        self, coordinator: SantaCoordinator, entry_id: str, description: SantaSensorDescription
    ) -> None:
        super().__init__(coordinator)
        self.entity_description = description
        self._attr_unique_id = f"{entry_id}_{description.key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name="Santa",
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def native_value(self) -> Value:
        return self.entity_description.value_fn(self.coordinator.data)

    @property
    def extra_state_attributes(self) -> Attrs:
        return self.entity_description.attrs_fn(self.coordinator.data)
