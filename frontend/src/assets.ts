/* Assets are served beside the card by the integration (/santa_tracker/assets), versioned like the card URL. */
import type { Label } from "./core/labels";

const moduleUrl = new URL(import.meta.url);
const base = new URL("assets/", moduleUrl);

export function asset(path: string): string {
  return `${new URL(path, base).pathname}${moduleUrl.search}`;
}

function cached<T>(load: () => Promise<T>): () => Promise<T> {
  let pending: Promise<T> | undefined;
  return () => {
    pending ??= load().catch((err: unknown) => {
      pending = undefined;
      throw err;
    });
    return pending;
  };
}

async function fetchOk(path: string): Promise<Response> {
  const resp = await fetch(asset(path));
  if (!resp.ok) {
    throw new Error(`${path}: HTTP ${resp.status}`);
  }
  return resp;
}

export const loadLandPath = cached(async () => {
  const doc = new DOMParser().parseFromString(await (await fetchOk("world.svg")).text(), "image/svg+xml");
  return doc.querySelector("path")?.getAttribute("d") ?? "";
});

export const loadLabels = cached(async () => (await (await fetchOk("labels.json")).json()) as Label[]);
