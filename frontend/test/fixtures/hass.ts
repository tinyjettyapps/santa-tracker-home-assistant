import type { Hass, HassEntity } from "../../src/entities";
import type { StopAttr } from "../../src/core/types";
import { ANADYR, PROVIDENIYA, TAKEOFF } from "./stops";

export const HOME = { latitude: 1.29, longitude: 103.85 };
export const HOME_ARRIVAL = TAKEOFF + 15.5 * 3_600_000;

const KEYS = [
  "status",
  "location",
  "next_stop",
  "next_stop_arrival",
  "presents_delivered",
  "distance_from_home",
  "arrival_at_home",
  "takeoff",
];

const entity = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({
  entity_id,
  state,
  attributes,
});

export type HassOptions = {
  status?: string;
  from?: StopAttr | null;
  to?: StopAttr | null;
  speed?: number;
  anchor?: number;
  homeArrival?: number | null;
};

export function mockHass(opts: HassOptions = {}): Hass {
  const status = opts.status ?? "flying";
  const from = opts.from === undefined ? PROVIDENIYA : opts.from;
  const to = opts.to === undefined ? ANADYR : opts.to;
  const homeArrival = opts.homeArrival === undefined ? HOME_ARRIVAL : opts.homeArrival;
  const states: Record<string, HassEntity> = {
    "sensor.santa_status": entity("sensor.santa_status", status),
    "sensor.santa_location": entity("sensor.santa_location", "In flight", {
      from_stop: from,
      to_stop: to,
      recent_stops: from ? [{ city: from.city, lat: from.lat, lng: from.lng }] : [],
      clock: {
        offset_ms: 0,
        real_anchor_ms: opts.anchor ?? 0,
        virtual_anchor_ms: opts.anchor ?? 0,
        speed: opts.speed ?? 1,
      },
    }),
    "sensor.santa_arrival_at_home": entity(
      "sensor.santa_arrival_at_home",
      homeArrival === null ? "unknown" : new Date(homeArrival).toISOString(),
    ),
    "sensor.santa_takeoff": entity("sensor.santa_takeoff", new Date(TAKEOFF).toISOString()),
    "zone.home": entity("zone.home", "0", HOME),
  };
  const entities = Object.fromEntries(
    KEYS.map((key) => [
      `sensor.santa_${key}`,
      { entity_id: `sensor.santa_${key}`, platform: "santa_tracker", translation_key: key },
    ]),
  );
  return { states, entities, locale: { language: "en" } };
}
