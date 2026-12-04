/* Spherical geometry, ported from the site's static/src/api/spherical.js. */
import type { LatLng } from "./types";

const EARTH_RADIUS_KM = 6378.137;
const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

function wrap(value: number, low: number, high: number): number {
  const span = high - low;
  return ((((value - low) % span) + span) % span) + low;
}

export function angleBetween([lat1, lng1]: LatLng, [lat2, lng2]: LatLng): number {
  const [p1, p2] = [rad(lat1), rad(lat2)];
  const dLat = p1 - p2;
  const dLng = rad(lng1) - rad(lng2);
  return (
    2 *
    Math.asin(
      Math.sqrt(Math.sin(dLat / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dLng / 2) ** 2),
    )
  );
}

export function computeHeading([lat1, lng1]: LatLng, [lat2, lng2]: LatLng): number {
  const [p1, p2] = [rad(lat1), rad(lat2)];
  const dLng = rad(lng2) - rad(lng1);
  const heading = Math.atan2(
    Math.sin(dLng) * Math.cos(p2),
    Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dLng),
  );
  return wrap(deg(heading), -180, 180);
}

export function interpolate(from: LatLng, to: LatLng, fraction: number): LatLng {
  const angle = angleBetween(from, to);
  const sinAngle = Math.sin(angle);
  if (sinAngle < 1e-6) {
    return from;
  }
  const [p1, l1, p2, l2] = [rad(from[0]), rad(from[1]), rad(to[0]), rad(to[1])];
  const a = Math.sin((1 - fraction) * angle) / sinAngle;
  const b = Math.sin(fraction * angle) / sinAngle;
  const x = a * Math.cos(p1) * Math.cos(l1) + b * Math.cos(p2) * Math.cos(l2);
  const y = a * Math.cos(p1) * Math.sin(l1) + b * Math.cos(p2) * Math.sin(l2);
  const z = a * Math.sin(p1) + b * Math.sin(p2);
  return [deg(Math.atan2(z, Math.sqrt(x * x + y * y))), deg(Math.atan2(y, x))];
}

export function distanceKm(a: LatLng, b: LatLng): number {
  return angleBetween(a, b) * EARTH_RADIUS_KM;
}
