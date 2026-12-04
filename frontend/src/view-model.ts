/* Turns sensor state (read per hass update) into per-frame view data for the map, sleigh and panel. */
import { santaNow } from "./core/clock";
import { distanceKm } from "./core/geo";
import { legState } from "./core/leg";
import { aboutHours, countdown, formatInt, formatKm } from "./core/format";
import type { ClockAttr, LatLng, LegState, Status, StopAttr } from "./core/types";
import type { Hass, SantaEntityIds } from "./entities";

export type CameraMode = "world" | "follow";
export type Scene = "village" | "map";
export type RecentStop = { city: string; lat: number; lng: number };

export type Snapshot = {
  status: Status | "unavailable";
  from: StopAttr | null;
  to: StopAttr | null;
  recent: RecentStop[];
  clock: ClockAttr;
  home: LatLng | null;
  homeArrivalMs: number | null;
  takeoffMs: number | null;
  locale?: string;
};

export type PanelModel =
  | { kind: "unavailable" }
  | { kind: "pre_flight"; takeoffIn: string | null; distance: string | null }
  | { kind: "landed"; gifts: string }
  | {
      kind: "live";
      atStop: boolean;
      arrival: string | null;
      gifts: string;
      stop: string;
      countdown: string;
      location: string;
      distance: string | null;
    };

export type FrameView = {
  status: Snapshot["status"];
  scene: Scene;
  camera: CameraMode;
  leg: LegState;
  trail: LatLng[];
  panel: PanelModel;
};

const STATUSES: Status[] = ["pre_flight", "flying", "at_stop", "landed"];
const ARRIVAL_CUTOFF_MS = 10 * 60_000;
const DEFAULT_CLOCK: ClockAttr = { offset_ms: 0, real_anchor_ms: 0, virtual_anchor_ms: 0, speed: 1 };

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const asStop = (v: unknown): StopAttr | null => (isObject(v) ? (v as StopAttr) : null);

function timestamp(hass: Hass, id: string | undefined): number | null {
  const ms = id ? Date.parse(hass.states[id]?.state ?? "") : NaN;
  return Number.isNaN(ms) ? null : ms;
}

function homeOf(hass: Hass): LatLng | null {
  const attrs = hass.states["zone.home"]?.attributes;
  const [lat, lng] = [attrs?.latitude, attrs?.longitude];
  return typeof lat === "number" && typeof lng === "number" ? [lat, lng] : null;
}

export function readSnapshot(hass: Hass, ids: SantaEntityIds | null): Snapshot {
  const state = ids ? hass.states[ids.status]?.state : undefined;
  const attrs = ids ? hass.states[ids.location]?.attributes : undefined;
  const known = STATUSES.includes(state as Status) && isObject(attrs?.clock);
  return {
    status: known ? (state as Status) : "unavailable",
    from: asStop(attrs?.from_stop),
    to: asStop(attrs?.to_stop),
    recent: Array.isArray(attrs?.recent_stops) ? (attrs.recent_stops as RecentStop[]) : [],
    clock: known ? (attrs?.clock as ClockAttr) : DEFAULT_CLOCK,
    home: homeOf(hass),
    homeArrivalMs: timestamp(hass, ids?.arrival_at_home),
    takeoffMs: timestamp(hass, ids?.takeoff),
    locale: hass.locale?.language,
  };
}

function panelFor(snap: Snapshot, leg: LegState, santaMs: number, realMs: number): PanelModel {
  const { to, home, locale } = snap;
  const distance = home ? formatKm(distanceKm(home, [leg.lat, leg.lng]), locale) : null;
  const realUntil = (santaTarget: number) => (santaTarget - santaMs) / snap.clock.speed;
  switch (snap.status) {
    case "unavailable":
      return { kind: "unavailable" };
    case "pre_flight":
      return {
        kind: "pre_flight",
        takeoffIn: snap.takeoffMs === null ? null : countdown(snap.takeoffMs - realMs),
        distance,
      };
    case "landed":
      return { kind: "landed", gifts: formatInt(leg.presents, locale) };
  }
  const atStop = leg.status === "at_stop";
  const untilHome = snap.homeArrivalMs === null ? 0 : snap.homeArrivalMs - realMs;
  return {
    kind: "live",
    atStop,
    arrival: untilHome > ARRIVAL_CUTOFF_MS ? `Santa will arrive in ${aboutHours(untilHome)}` : null,
    gifts: formatInt(leg.presents, locale),
    stop: to ? `${to.city}, ${to.region}` : "",
    countdown: to ? countdown(realUntil(atStop ? to.departure : to.arrival)) : "",
    location: atStop && to ? `${to.city}, ${to.region}` : "In flight",
    distance,
  };
}

export function frameView(snap: Snapshot, realMs: number, opts: { villageOnly?: boolean } = {}): FrameView {
  const santaMs = santaNow(snap.clock, realMs);
  const leg = legState(snap.from, snap.to, santaMs);
  const live = snap.status === "flying" || snap.status === "at_stop";
  return {
    status: snap.status,
    scene: opts.villageOnly || snap.status === "pre_flight" ? "village" : "map",
    camera: live ? "follow" : "world",
    leg,
    trail: live ? [[leg.lat, leg.lng], ...snap.recent.map((s): LatLng => [s.lat, s.lng])] : [],
    panel: panelFor(snap, leg, santaMs, realMs),
  };
}
