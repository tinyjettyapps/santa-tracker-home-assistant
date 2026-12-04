/* Geodesic flight trail in screen space: newest segment first, fading by 1/20 per segment (site trailLength). */
import { interpolate } from "./geo";
import { project, toScreen, WORLD, type Camera, type Point } from "./projection";
import type { LatLng } from "./types";

export const TRAIL_LENGTH = 20;
const SAMPLES = 12;

export type TrailSegment = { d: string; opacity: number };

function unwrapped(points: Point[]): Point[] {
  const out: Point[] = [];
  for (const p of points) {
    const prev = out.at(-1);
    out.push(prev ? { x: p.x + Math.round((prev.x - p.x) / WORLD) * WORLD, y: p.y } : p);
  }
  return out;
}

function segmentPath(a: LatLng, b: LatLng, cam: Camera, w: number, h: number): string {
  const world = unwrapped(
    Array.from({ length: SAMPLES + 1 }, (_, i) => {
      const [lat, lng] = interpolate(a, b, i / SAMPLES);
      return project(lat, lng);
    }),
  );
  const anchor = toScreen(world[0], cam, w, h);
  const shift = anchor.x - ((world[0].x - cam.cx) * cam.scale + w / 2);
  return world
    .map((p, i) => {
      const x = (p.x - cam.cx) * cam.scale + w / 2 + shift;
      const y = (p.y - cam.cy) * cam.scale + h / 2;
      return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join("");
}

export function trailSegments(chain: LatLng[], cam: Camera, w: number, h: number): TrailSegment[] {
  return chain.slice(0, TRAIL_LENGTH + 1).flatMap((point, i) => {
    const next = chain[i + 1];
    if (!next || i >= TRAIL_LENGTH) {
      return [];
    }
    return [{ d: segmentPath(point, next, cam, w, h), opacity: 1 - i / TRAIL_LENGTH }];
  });
}
