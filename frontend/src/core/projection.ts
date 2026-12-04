/* Web Mercator in the 1024-unit space of world.svg, plus the two card cameras. */
import { NORTH_POLE } from "./types";

export const WORLD = 1024;
const MAX_LAT = 85;
const FOLLOW_SPAN_DEG = 65;
const WORLD_TOP_LAT = 80;
const CLOUD_MIN_Y = 64;

export type Point = { x: number; y: number };
export type Camera = { cx: number; cy: number; scale: number };

export function project(lat: number, lng: number): Point {
  const phi = (Math.max(-MAX_LAT, Math.min(MAX_LAT, lat)) * Math.PI) / 180;
  return {
    x: ((lng + 180) / 360) * WORLD,
    y: WORLD / 2 - (WORLD / (2 * Math.PI)) * Math.log(Math.tan(Math.PI / 4 + phi / 2)),
  };
}

export function worldCamera(w: number, h: number, homeLng: number): Camera {
  const scale = w / WORLD;
  return { cx: project(0, homeLng).x, cy: project(WORLD_TOP_LAT, 0).y + h / 2 / scale, scale };
}

export type PanelBox = { right: number; top: number };
export type SleighBox = { halfW: number; halfH: number };

/* Screen x offset that moves Santa into the free area right of the panel when the two would overlap. */
export function followOffset(w: number, h: number, panel: PanelBox | undefined, sleigh: SleighBox): number {
  if (!panel || panel.top >= h / 2 + sleigh.halfH || panel.right <= w / 2 - sleigh.halfW) return 0;
  const x = Math.min((panel.right + w) / 2, w - sleigh.halfW);
  return Math.max(0, x - w / 2);
}

export function followCamera(w: number, _h: number, lat: number, lng: number, offsetX = 0): Camera {
  const { x, y } = project(lat, lng);
  const scale = w / ((FOLLOW_SPAN_DEG / 360) * WORLD);
  return { cx: x - offsetX / scale, cy: y, scale };
}

export function nearestWrapX(x: number, cx: number): number {
  return x + Math.round((cx - x) / WORLD) * WORLD;
}

export function toScreen(p: Point, cam: Camera, w: number, h: number): Point {
  return {
    x: (nearestWrapX(p.x, cam.cx) - cam.cx) * cam.scale + w / 2,
    y: (p.y - cam.cy) * cam.scale + h / 2,
  };
}

export function lerpCamera(a: Camera, b: Camera, t: number): Camera {
  return {
    cx: a.cx + (nearestWrapX(b.cx, a.cx) - a.cx) * t,
    cy: a.cy + (b.cy - a.cy) * t,
    scale: a.scale * (b.scale / a.scale) ** t,
  };
}

/* The North Pole sits above the world view's top edge, so a parked sleigh's cloud is clamped into view. */
export function cloudPoint(cam: Camera, w: number, h: number, clamp: boolean): Point {
  const p = toScreen(project(...NORTH_POLE), cam, w, h);
  return clamp ? { x: p.x, y: Math.max(p.y, CLOUD_MIN_Y) } : p;
}
