import { defineConfig } from "vitest/config";

const BANNER = `/*!
 * Santa Tracker card for Home Assistant. Copyright 2026 Shaun Lim. Apache-2.0.
 * Sleigh, chimney, North Pole, marker and village art: Copyright Google LLC, CC BY 4.0
 * (https://github.com/google/santa-tracker-web), served unmodified from ./assets/.
 * Panel styling, sleigh animation, village scene, heading mapping and route math reimplemented from
 * santa-tracker-web, Copyright Google LLC, Apache-2.0.
 * Map data: Natural Earth (public domain). Bundles Lit, Copyright Google LLC, BSD-3-Clause.
 * Not affiliated with or endorsed by Google. See NOTICE in the repository.
 */`;

export default defineConfig({
  build: {
    lib: {
      entry: "src/santa-tracker-card.ts",
      formats: ["es"],
      fileName: () => "santa-tracker-card.js",
    },
    outDir: "../custom_components/santa_tracker/www",
    emptyOutDir: false,
    minify: true,
    rolldownOptions: {
      output: { banner: BANNER },
    },
  },
  test: {
    include: ["test/**/*.test.ts"],
  },
});
