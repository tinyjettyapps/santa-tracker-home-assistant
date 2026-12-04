/* Map labels from labels.json: zoom-gated by Natural Earth MIN_LABEL, then greedy collision culling. */
import { project, toScreen, WORLD, type Camera } from "./projection";

export type Label = { name: string; lat: number; lng: number; min: number; kind: "country" | "ocean" };
export type PlacedLabel = Label & { x: number; y: number };

const TILE = 256;
const CHAR_WIDTH = { country: 6.2, ocean: 8 };
const HEIGHT = 14;
const PAD = 4;

type Box = { left: number; right: number; top: number; bottom: number };

export function zoomLevel(cam: Camera): number {
  return Math.log2((WORLD * cam.scale) / TILE);
}

const overlaps = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

export function visibleLabels(labels: Label[], cam: Camera, w: number, h: number): PlacedLabel[] {
  const zoom = zoomLevel(cam);
  const placed: PlacedLabel[] = [];
  const boxes: Box[] = [];
  for (const label of labels) {
    if (label.min > zoom) {
      continue;
    }
    const { x, y } = toScreen(project(label.lat, label.lng), cam, w, h);
    const half = (label.name.length * CHAR_WIDTH[label.kind]) / 2 + PAD;
    const box = { left: x - half, right: x + half, top: y - HEIGHT / 2, bottom: y + HEIGHT / 2 };
    if (box.right < 0 || box.left > w || box.bottom < 0 || box.top > h) {
      continue;
    }
    if (boxes.some((b) => overlaps(b, box))) {
      continue;
    }
    boxes.push(box);
    placed.push({ ...label, x, y });
  }
  return placed;
}
