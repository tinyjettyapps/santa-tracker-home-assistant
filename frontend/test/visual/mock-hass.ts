/* Mock hass for the visual harness: one fixed instant per mode, home at Singapore. */
import type { Hass, HassEntity } from "../../src/entities";
import type { StopAttr } from "../../src/core/types";

export const NOW = Date.UTC(2026, 11, 24, 12, 0, 0);
const MIN = 60_000;
const HOUR = 60 * MIN;

export type Mode = "pre_flight" | "flying" | "at_stop" | "landed";

const stop = (city: string, region: string, lat: number, lng: number, arrival: number, departure: number, presents: number): StopAttr => ({
  city,
  region,
  lat,
  lng,
  arrival,
  departure,
  presents_delivered: presents,
});

const POLE_TAKEOFF = stop("Santa's Village", "North Pole", 84.6, 168, NOW + 2 * HOUR, NOW + 2 * HOUR, 0);
const POLE_LANDING = stop("Santa's Village", "North Pole", 84.6, 168, NOW - HOUR, NOW - HOUR, 7_100_000_000);
const HONOLULU = stop("Honolulu", "United States", 21.3, -157.85, NOW - 15 * MIN, NOW - 5 * MIN, 6_310_000_000);
const ANCHORAGE_FLYING = stop("Anchorage", "United States", 61.2, -149.9, NOW + 5 * MIN, NOW + 6 * MIN, 6_330_000_000);
const ANCHORAGE_AT_STOP = { ...ANCHORAGE_FLYING, arrival: NOW - MIN, departure: NOW + 6 * MIN };
const RECENT = [
  { city: "Honolulu", lat: 21.3, lng: -157.85 },
  { city: "Hilo", lat: 19.7, lng: -155.08 },
  { city: "Papeete", lat: -17.53, lng: -149.57 },
];

const LEGS: Record<Mode, [StopAttr | null, StopAttr | null]> = {
  pre_flight: [null, POLE_TAKEOFF],
  flying: [HONOLULU, ANCHORAGE_FLYING],
  at_stop: [HONOLULU, ANCHORAGE_AT_STOP],
  landed: [POLE_LANDING, null],
};

const KEYS = ["status", "location", "next_stop", "next_stop_arrival", "presents_delivered", "distance_from_home", "arrival_at_home", "takeoff"];

const entity = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({
  entity_id,
  state,
  attributes,
});

export function mockHass(mode: Mode): Hass {
  const [from, to] = LEGS[mode];
  const live = mode === "flying" || mode === "at_stop";
  const id = (key: string) => `sensor.santa_${key}`;
  return {
    locale: { language: "en" },
    entities: Object.fromEntries(
      KEYS.map((key) => [id(key), { entity_id: id(key), platform: "santa_tracker", translation_key: key }]),
    ),
    states: {
      [id("status")]: entity(id("status"), mode),
      [id("location")]: entity(id("location"), "In flight", {
        from_stop: from,
        to_stop: to,
        recent_stops: live ? (mode === "at_stop" ? [{ city: "Anchorage", lat: 61.2, lng: -149.9 }, ...RECENT] : RECENT) : [],
        clock: { offset_ms: 0, real_anchor_ms: 0, virtual_anchor_ms: 0, speed: 1 },
      }),
      [id("arrival_at_home")]: entity(id("arrival_at_home"), new Date(NOW + 15.5 * HOUR).toISOString()),
      [id("takeoff")]: entity(id("takeoff"), new Date(POLE_TAKEOFF.departure).toISOString()),
      "zone.home": entity("zone.home", "0", { latitude: 1.29, longitude: 103.85 }),
    },
  };
}

export function emptyHass(): Hass {
  return { locale: { language: "en" }, entities: {}, states: {} };
}
