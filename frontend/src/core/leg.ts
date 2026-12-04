/* One leg of the route, mirroring the integration's state_at (site DataManager._buildDetails). */
import { computeHeading, interpolate } from "./geo";
import {
  NORTH_POLE,
  PRESENTS_IN_CITY,
  PRESENTS_TRANSIT,
  type LatLng,
  type LegState,
  type StopAttr,
} from "./types";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const inverseLerp = (a: number, b: number, v: number) => (b === a ? 1 : (v - a) / (b - a));
const lerp = (a: number, b: number, r: number) => a + (b - a) * r;
const at = (s: StopAttr): LatLng => [s.lat, s.lng];

export function legState(from: StopAttr | null, to: StopAttr | null, t: number): LegState {
  if (to === null) {
    const last = from ?? { lat: NORTH_POLE[0], lng: NORTH_POLE[1], presents_delivered: 0 };
    return { status: "landed", lat: last.lat, lng: last.lng, heading: 0, presents: last.presents_delivered };
  }
  if (from === null) {
    return { status: "pre_flight", lat: NORTH_POLE[0], lng: NORTH_POLE[1], heading: 0, presents: 0 };
  }
  const heading = computeHeading(at(from), at(to));
  const presentsAt = (ratio: number) =>
    Math.round(lerp(from.presents_delivered, to.presents_delivered, ratio));
  if (t >= to.arrival) {
    const ratio = PRESENTS_TRANSIT + clamp01(inverseLerp(to.arrival, to.departure, t)) * PRESENTS_IN_CITY;
    return { status: "at_stop", lat: to.lat, lng: to.lng, heading, presents: presentsAt(ratio) };
  }
  const f = clamp01(inverseLerp(from.departure, to.arrival, t));
  const [lat, lng] = interpolate(at(from), at(to), f);
  return { status: "flying", lat, lng, heading, presents: presentsAt(f * PRESENTS_TRANSIT) };
}
