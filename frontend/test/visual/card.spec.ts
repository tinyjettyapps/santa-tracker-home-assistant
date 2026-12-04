import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";
import type { Hass } from "../../src/entities";
import { emptyHass, mockHass, NOW, type Mode } from "./mock-hass";

const WWW = new URL("../../../custom_components/santa_tracker/www/", import.meta.url);
const HARNESS = new URL("./harness.html", import.meta.url);
const TYPES: Record<string, string> = {
  js: "text/javascript",
  svg: "image/svg+xml",
  json: "application/json",
  png: "image/png",
  gif: "image/gif",
  html: "text/html",
};
const MODES: Mode[] = ["pre_flight", "flying", "at_stop", "landed"];
const SIZES = [480, 1000];

test.beforeEach(async ({ page }) => {
  await page.route("http://harness.test/**", async (route) => {
    const path = new URL(route.request().url()).pathname;
    const file = path.startsWith("/santa_tracker/") ? new URL(path.slice("/santa_tracker/".length), WWW) : HARNESS;
    try {
      const body = await readFile(file);
      await route.fulfill({ body, contentType: TYPES[file.pathname.split(".").pop() ?? "html"] });
    } catch {
      await route.fulfill({ status: 404 });
    }
  });
});

type MountOptions = { height?: number; config?: Record<string, unknown> };
type MountCard = (h: unknown, w: number, height?: number, config?: Record<string, unknown>) => void;

async function mount(page: Page, hass: Hass, width: number, opts: MountOptions = {}): Promise<void> {
  await page.clock.install({ time: NOW });
  await page.clock.pauseAt(NOW);
  await page.setViewportSize({ width: width + 40, height: (opts.height ?? Math.round(width * 0.5625)) + 40 });
  await page.goto("/");
  await page.waitForFunction(() => (window as unknown as { harnessReady?: boolean }).harnessReady);
  await page.evaluate(
    ([h, w, o]) => (window as unknown as { mountCard: MountCard }).mountCard(h, w, o.height, o.config),
    [hass, width, opts] as const,
  );
  await page.waitForLoadState("networkidle");
}

for (const mode of MODES) {
  for (const width of SIZES) {
    test(`${mode} at ${width}px`, async ({ page }) => {
      await mount(page, mockHass(mode), width);
      await expect(page.locator("santa-tracker-card")).toHaveScreenshot(`${mode}-${width}.png`);
    });
  }
}

const SHORT_CARD = { width: 182, height: 248 };

for (const mode of ["flying", "at_stop"] as const) {
  test(`keeps Santa clear of the panel in a short ${mode} card`, async ({ page }) => {
    await mount(page, mockHass(mode), SHORT_CARD.width, { height: SHORT_CARD.height });
    const card = page.locator("santa-tracker-card");
    const sleigh = await card.locator("santa-sleigh").boundingBox();
    const panel = await card.locator("santa-panel").boundingBox();
    expect(sleigh && panel).toBeTruthy();
    const overlaps = sleigh!.y + sleigh!.height > panel!.y && sleigh!.x + sleigh!.width > panel!.x;
    expect(overlaps).toBe(false);
  });
}

test("shows the village during the flight when village_only is set", async ({ page }) => {
  await mount(page, mockHass("flying"), 480, { config: { village_only: true } });
  const card = page.locator("santa-tracker-card");
  await expect(card.locator("santa-village")).toHaveCount(1);
  await expect(card.locator("santa-map")).toHaveCount(0);
});

const ALL_OFF = Object.fromEntries(
  ["takeoff", "distance", "arrival", "gifts", "location", "next_stop"].map((f) => [`show_${f}`, false]),
);

test("shows only the enabled panel fields", async ({ page }) => {
  await mount(page, mockHass("pre_flight"), 480, { config: { show_distance: false } });
  const panel = page.locator("santa-tracker-card santa-panel");
  await expect(panel).toContainText("Takeoff in");
  await expect(panel).not.toContainText("Distance from home");
});

test("recentres Santa when the panel is switched off", async ({ page }) => {
  await mount(page, mockHass("flying"), SHORT_CARD.width, { height: SHORT_CARD.height });
  const card = page.locator("santa-tracker-card");
  await page.evaluate((config) => {
    const el = document.querySelector("santa-tracker-card") as unknown as { setConfig(c: unknown): void };
    el.setConfig({ type: "custom:santa-tracker-card", ...config });
  }, ALL_OFF);
  await page.clock.runFor(100);
  await expect(card.locator("santa-panel")).toHaveCount(0);
  const box = (await card.boundingBox())!;
  const sleigh = (await card.locator("santa-sleigh").boundingBox())!;
  expect(Math.abs(sleigh.x + sleigh.width / 2 - (box.x + box.width / 2))).toBeLessThan(2);
  expect(Math.abs(sleigh.y + sleigh.height / 2 - (box.y + box.height / 2))).toBeLessThan(2);
});

test("renders setup hint without entities", async ({ page }) => {
  await mount(page, emptyHass(), 480);
  await expect(page.getByText("Santa Tracker integration is not set up")).toBeVisible();
});

test("tracks host size after being detached and re-attached", async ({ page }) => {
  await mount(page, mockHass("flying"), 480);
  const mapWidth = () =>
    page.evaluate(() => {
      const card = document.querySelector("santa-tracker-card");
      const map = card?.shadowRoot?.querySelector("santa-map") as { width?: number } | null;
      return map?.width;
    });
  await page.evaluate(() => {
    const host = document.getElementById("host")!;
    const card = host.firstElementChild!;
    card.remove();
    host.append(card);
    host.style.width = "600px";
  });
  await expect.poll(mapWidth).toBe(600);
});
