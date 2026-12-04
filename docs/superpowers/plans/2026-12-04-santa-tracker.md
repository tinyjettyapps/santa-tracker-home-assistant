# Santa Tracker Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** HACS integration `santa_tracker` exposing Santa sensors from Google's Santa API, plus a bundled `custom:santa-tracker-card` that reproduces the current Google Santa Tracker look.

**Architecture:** Python integration computes Santa's state only at stop transitions (pure `route.py` math, `DataUpdateCoordinator`, point-in-time scheduling) and serves the card JS itself. The Lit/TypeScript card animates between `from_stop`/`to_stop` attributes with a TS port of the same leg math, over a pre-built Natural Earth world SVG.

**Tech Stack:** Python 3.14, Home Assistant 2026.10.4, `pytest-homeassistant-custom-component==0.13.375`, uv, ruff, mypy; TypeScript, Lit 3, Vite, vitest, Playwright, pnpm, Node 24.

**Spec:** `docs/superpowers/specs/2026-12-04-santa-tracker-design.md`

## Global Constraints

- Domain `santa_tracker`; single config entry; no API keys; no Google Maps APIs.
- Card type `custom:santa-tracker-card`; served at `/santa_tracker/santa-tracker-card.js`.
- Google assets pinned to `google/santa-tracker-web@2abbe519a55bd4d4a451e9281950d8642e1f6567` (CC BY 4.0); Natural Earth pinned to `nvkelso/natural-earth-vector@ca96624a56bd078437bca8184e78163e5039ad19`.
- Every source file < 300 lines. kebab-case TS filenames, PascalCase exports, `type` over `interface`, `switch` over `else if` chains.
- Conventional Commits; no co-author or tool attribution lines.
- Colours: water `#8ddfdc`, land `#ede7dc`, borders `#cecdc9`, country labels `#666666`, ocean labels `#6da09d`, panel `#00cc81`, panel values `#eefda5`, tether `#22a528`.
- North Pole `{lat: 84.6, lng: 168}`. Presents split: transit 0.3, in-city 0.7.
- Minimum HA 2024.11.0 in `hacs.json`; tests run against 2026.10.4.

## Review Focus

1. Santa leg crossing the antimeridian (e.g. Provideniya -> Anadyr is fine, but Pacific islands -> Alaska crosses 180): interpolated lng must stay in [-180, 180] and the card must not pan the long way round. Tests: Task 2 `test_interpolate_across_antimeridian`, Task 7 `projection wraps across antimeridian`.
2. HA restart mid-flight with the API unreachable: sensors must come back from the stored cache with the correct current leg. Test: Task 4 `test_restart_offline_uses_cache`.
3. Preview enabled, then HA restarted: preview must resume at the same virtual time, not restart the flight. Test: Task 4 `test_preview_survives_restart`.
4. API `takeoff` still pointing at last year after 1 Jan: status must be `pre_flight` counting to the fallback next 24 Dec 10:00 UTC, not `landed` forever. Test: Task 2 `test_effective_takeoff_rolls_to_next_year`.
5. `zone.home` missing lat/lng or the card added before the integration is set up: home sensors `unknown`; card renders an error message instead of throwing. Tests: Task 5 `test_no_home_zone`, Task 9 `renders setup hint without entities`.

---

### Task 1: Python scaffold and HA API check

**Files:**
- Create: `pyproject.toml`, `custom_components/santa_tracker/{manifest.json,const.py,__init__.py}`, `tests/__init__.py`, `tests/conftest.py`, `hacs.json`, `LICENSE` (Apache-2.0 text), `.gitignore`

**Interfaces:**
- Produces: `const.DOMAIN = "santa_tracker"`, `INFO_URL`, `NORTH_POLE = (84.6, 168.0)`, `CARD_URL = "/santa_tracker/santa-tracker-card.js"`, `PRESENTS_TRANSIT = 0.3`, `PRESENTS_IN_CITY = 0.7`, `FALLBACK_DURATION_MS = 90_000_000`.

- [ ] **Step 1:** `pyproject.toml` with `requires-python = ">=3.14"`, dependency-group `dev`: `pytest-homeassistant-custom-component==0.13.375`, `ruff`, `mypy`; `[tool.pytest.ini_options] asyncio_mode = "auto"`, `testpaths = ["tests"]`. Run `uv sync --python 3.14`.
- [ ] **Step 2:** Verify APIs exist: `uv run python -c "from homeassistant.components.http import StaticPathConfig; from homeassistant.components.frontend import add_extra_js_url"` -> no output.
- [ ] **Step 3:** `manifest.json`: `domain`, `name: "Santa Tracker"`, `config_flow: true`, `dependencies: ["frontend", "http"]`, `iot_class: "cloud_polling"`, `integration_type: "service"`, `single_config_entry: true`, `version: "0.1.0"`, `requirements: []`, `codeowners: ["@ShaunLWM"]`, documentation/issue_tracker URLs `https://github.com/ShaunLWM/ha-santa-tracker`. `hacs.json`: `{"name": "Santa Tracker", "homeassistant": "2024.11.0", "render_readme": true}`. `tests/conftest.py`: autouse fixture `auto_enable_custom_integrations`.
- [ ] **Step 4:** Smoke test `tests/test_setup.py::test_frontend_and_http_set_up`: `await async_setup_component(hass, "frontend", {})` and `"http"` succeed; record the actual `hass.data` key holding extra module URLs for Task 5. `uv run pytest` PASS. Commit `chore: scaffold santa_tracker integration`.

### Task 2: Pure route math (`geo.py`, `route.py`)

**Files:**
- Create: `custom_components/santa_tracker/geo.py`, `custom_components/santa_tracker/route.py`, `tests/fixtures/route_trimmed.json`, `tests/test_geo.py`, `tests/test_route.py`

**Interfaces:**
- Produces (`geo.py`, port of site `static/src/api/spherical.js`): `compute_heading(a: LatLng, b: LatLng) -> float` (degrees, -180..180), `interpolate(a, b, f: float) -> LatLng` (great circle, lng normalised to [-180,180]), `distance_km(a, b) -> float` (radius 6378.137 km as in spherical.js `EARTH_RADIUS`). `LatLng = tuple[float, float]`.
- Produces (`route.py`):
  - `@dataclass(frozen=True) Stop: id, city, region, lat, lng, arrival: int, departure: int, presents: int` (ms epoch).
  - `parse_destinations(raw: list[dict]) -> list[Stop]` (drops `details`).
  - `skew_route(stops, takeoff_ms, duration_ms) -> list[Stop]`: map `[stops[0].departure, stops[-1].arrival]` linearly onto `[takeoff, takeoff+duration]`; values `0` stay `0`.
  - `effective_takeoff(api_takeoff_ms: int | None, now_ms: int, tz: ZoneInfo) -> int`: api value if `now` <= 31 Dec 23:59:59 local of the api takeoff's year; else 24 Dec 10:00 UTC of `now`'s year.
  - `Status = Literal["pre_flight", "flying", "at_stop", "landed"]`
  - `@dataclass(frozen=True) SantaState: status, lat, lng, heading, presents, from_index: int | None, to_index: int | None`
  - `state_at(stops, t_ms) -> SantaState` per spec "Route logic" bullets.
  - `next_stop_index(stops, state) -> int | None` (flying -> to_index; at_stop -> to_index+1 unless last; pre_flight -> 1; landed -> None).
  - `nearest_stop_index(stops, home: LatLng) -> int` (excludes index 0 takeoff and last landing).

- [ ] **Step 1:** Create fixture: first 6 destinations + last destination of the live route (`https://firebasestorage.googleapis.com/v0/b/santa-api.appspot.com/o/route%2Fsanta.json?alt=media&token=x`), `details` removed, plus a synthetic pair `{"id":"fiji",lng 178.4,lat -18.1}` -> `{"id":"samoa", lng -171.8, lat -13.8}` inserted before the landing with consistent timestamps.
- [ ] **Step 2:** Write failing tests:
  - `test_heading_east_is_90`: `compute_heading((0,0),(0,10)) == pytest.approx(90)`.
  - `test_interpolate_across_antimeridian`: midpoint of `(-18.1,178.4)`->`(-13.8,-171.8)` has `abs(lng) > 170`.
  - `test_distance_singapore_london`: `distance_km((1.29,103.85),(51.5,-0.12)) == approx(10870, rel=0.01)`.
  - `test_skew_maps_range`: skewed `stops[0].departure == takeoff` and `stops[-1].arrival == takeoff + 90_000_000`.
  - `test_state_before_takeoff`: status `pre_flight`, `(lat,lng) == (84.6,168)`, presents 0.
  - `test_state_mid_flight`: at midpoint of leg 1->2, status `flying`, presents `== round(p1 + (p2-p1)*0.15)`.
  - `test_state_at_stop`: at `arrival` of stop 2, status `at_stop`, presents `== round(p1 + (p2-p1)*0.3)`.
  - `test_state_after_landing`: at real landing entry `arrival + 1`, status `landed`.
  - `test_next_stop_index_each_status`.
  - `test_nearest_stop_excludes_endpoints`.
  - `test_effective_takeoff_rolls_to_next_year`: api takeoff 2026-12-24T09:59:30Z, now 2027-01-02 Asia/Singapore -> `datetime(2027,12,24,10,tzinfo=UTC)` in ms.
  - `test_effective_takeoff_keeps_api_value_in_season`.
- [ ] **Step 3:** Run `uv run pytest tests/test_geo.py tests/test_route.py` -> FAIL (import errors).
- [ ] **Step 4:** Implement. `state_at`: `t >= stops[-1].arrival` -> `landed`; else `to_index` = first index with `departure > t` (bisect over departures); `to_index == 0` -> `pre_flight`.
- [ ] **Step 5:** Tests PASS. Commit `feat: add santa route math`.

### Task 3: Clock and API client

**Files:**
- Create: `custom_components/santa_tracker/clock.py`, `custom_components/santa_tracker/api.py`, `tests/test_clock.py`, `tests/test_api.py`

**Interfaces:**
- Produces (`clock.py`): `@dataclass ClockParams: offset_ms: int = 0, real_anchor_ms: int = 0, virtual_anchor_ms: int = 0, speed: float = 1.0`; `santa_now(p, real_ms) -> int = virtual_anchor + (real_ms + offset - real_anchor) * speed`; `to_real(p, virtual_ms) -> int` (inverse); `ClockParams.as_attr() -> dict` with keys `offset_ms, real_anchor_ms, virtual_anchor_ms, speed`. Real mode: anchors 0, speed 1. Preview: `real_anchor = virtual_anchor = preview_started_ms`.
- Produces (`api.py`): `@dataclass SantaInfo: now_ms, takeoff_ms | None, duration_ms | None, route_url | None`; `async fetch_info(session) -> SantaInfo`; `async fetch_route(session, url) -> list[dict]`; both raise `SantaApiError` on non-200, non-JSON, or `status != "OK"`.

- [ ] **Step 1:** Failing tests: `test_real_mode_applies_offset`, `test_preview_runs_at_speed` (speed 60, 1 real min -> 60 virtual min), `test_to_real_inverts`; `test_fetch_info_parses` and `test_fetch_info_bad_status_raises` using `aioclient_mock` with the live payload captured in spec Data source.
- [ ] **Step 2:** Run -> FAIL. **Step 3:** Implement. **Step 4:** PASS. Commit `feat: add santa clock and api client`.

### Task 4: Coordinator

**Files:**
- Create: `custom_components/santa_tracker/coordinator.py`, `tests/test_coordinator.py`

**Interfaces:**
- Consumes: Tasks 2, 3.
- Produces: `@dataclass SantaData: stops, state: SantaState, next_index, home_index | None, home: LatLng | None, takeoff_ms, clock: ClockParams, preview: bool`; `class SantaCoordinator(DataUpdateCoordinator[SantaData])` with `__init__(hass, entry)`, `async_shutdown()`.
- Behaviour:
  - `_async_update_data`: fetch info; fetch route only if URL != cached URL; persist `{info, route_url, destinations}` (details stripped) via `Store(hass, 1, "santa_tracker.cache")`; compute data; schedule next transition.
  - Interval: 30 min when local month == 12, else 6 h; on failure `min(5 min * 2**n, normal)`; single `_LOGGER.warning` per outage, `info` on recovery.
  - Failure with cache -> compute from cache; without -> `UpdateFailed`.
  - Transition scheduling: next boundary = smallest arrival/departure/takeoff `> santa_now`; real time via `to_real`; `async_track_point_in_utc_time` -> recompute state with `async_set_updated_data`.
  - Preview from `entry.options`: `preview` in `{"off","1x","60x"}`, `preview_started_ms`; route skewed to takeoff = `preview_started_ms`.
  - Listens to `zone.home` state changes -> recompute `home`, `home_index`.

- [ ] **Step 1:** Failing tests with `freezer` + `aioclient_mock`: `test_first_refresh_fetches_route_once`, `test_route_url_change_refetches`, `test_schedules_next_transition` (advance freezer past next arrival, `async_fire_time_changed`, status becomes `at_stop`), `test_restart_offline_uses_cache`, `test_failure_without_cache_raises`, `test_interval_december_vs_other`, `test_preview_survives_restart` (options with `preview_started_ms`, recreate coordinator 10 real min later at 60x -> 600 virtual min into flight).
- [ ] **Step 2-4:** FAIL -> implement -> PASS. Commit `feat: add santa coordinator`.

### Task 5: Config flow, sensors, card serving

**Files:**
- Create: `custom_components/santa_tracker/{config_flow.py,sensor.py,translations/en.json,strings.json}`, modify `__init__.py`, `tests/test_config_flow.py`, `tests/test_sensor.py`, `tests/test_init.py`

**Interfaces:**
- Consumes: `SantaCoordinator`, `SantaData`.
- Produces entity `translation_key`s (card discovery relies on these + `platform == "santa_tracker"`): `status`, `location`, `next_stop`, `next_stop_arrival`, `presents_delivered`, `distance_from_home`, `arrival_at_home`, `takeoff`. Unique id `f"{entry_id}_{key}"`. One `DeviceInfo(identifiers={(DOMAIN, entry_id)}, name="Santa", entry_type=SERVICE)`.
- `location` attributes: `latitude, longitude, heading, from_stop, to_stop` (each `{city, region, lat, lng, arrival, departure, presents_delivered}`, times as ms ints), `recent_stops` (last 20 visited, newest first, each `{city, lat, lng}`, mirrors site `trailLength = 20`), `clock` (`ClockParams.as_attr()`), `preview`. `from_stop`, `to_stop`, `recent_stops`, `clock` in `_unrecorded_attributes`. State: `"{city}, {region}"` when `at_stop`; `"In flight"` when `flying`; `"Santa's Village, North Pole"` otherwise.
- `status`: `SensorDeviceClass.ENUM`, options the four statuses.
- `__init__.async_setup`: register `StaticPathConfig(CARD_URL, <www/santa-tracker-card.js>, True)` and `add_extra_js_url(hass, f"{CARD_URL}?v={version}")` once.
- Options flow: select `preview`; on change to non-off store `preview_started_ms = now`; options update listener reloads entry.

- [ ] **Step 1:** Failing tests: `test_user_flow_creates_entry`, `test_single_instance_aborts`, `test_options_sets_preview_started`, `test_sensors_pre_flight` (states for all 8 entities at 2026-12-04), `test_sensors_at_stop`, `test_no_home_zone` (remove `zone.home` lat -> distance/arrival `unknown`), `test_card_url_registered` (key recorded in Task 1 contains `CARD_URL`).
- [ ] **Step 2-4:** FAIL -> implement -> PASS. Run `uv run ruff check . && uv run mypy custom_components`. Commit `feat: add santa sensors, config flow and card serving`.

### Task 6: Assets and map build

**Files:**
- Create: `scripts/fetch_assets.sh`, `scripts/build_map.py`, `frontend/assets/{sleigh/*.svg,effects.svg,northpole.png,marker.png,world.svg,labels.json}`, `NOTICE`

**Interfaces:**
- Produces `world.svg`: `viewBox="0 0 1024 1024"`, Web Mercator world (x = (lng+180)/360*1024, y from lat 85..-85), one `<path>` land fill/stroke from Global Constraints, no labels, no background.
- Produces `labels.json`: `[{"name": str, "lat": float, "lng": float, "min": float, "kind": "country" | "ocean"}]`; countries from `LABEL_X/LABEL_Y/MIN_LABEL/NAME`; oceans: Arctic (79, 40), Arctic (79, -150), Pacific (28, -165), Pacific (-20, -120), Atlantic (28, -40), Atlantic (-20, -15), Indian (-20, 80), each `min: 0`.

- [ ] **Step 1:** `fetch_assets.sh` downloads pinned sleigh SVGs (8 dirs x back/santa/front), `effects.svg`, `chimney0.gif`, `chimney1.gif`, `northpole.png`, `marker.png`, and Natural Earth 50m countries to a temp dir, then runs `pnpm dlx mapshaper <geojson> -simplify <pct> keep-shapes -o format=geojson` (topology-preserving). Run it.
- [ ] **Step 2:** `build_map.py <simplified geojson> <out_dir>`: project, drop rings with projected area < 0.02 units², 1-decimal coordinates; tune mapshaper `<pct>` so `gzip -c world.svg | wc -c` <= 150000. Inspect a follow-zoom render for slivers. Record gzipped size.
- [ ] **Step 3:** `NOTICE`: Google CC BY 4.0 credit with repo link and pinned SHA, Natural Earth public domain note, list of modifications (none to Google art).
- [ ] **Step 4:** Commit `feat: add tracker assets and world map build`.

### Task 7: Frontend scaffold and core math

**Files:**
- Create: `frontend/{package.json,tsconfig.json,vite.config.ts,eslint.config.js}`, `frontend/src/core/{geo.ts,leg.ts,clock.ts,direction.ts,projection.ts,format.ts}`, `frontend/test/core/*.test.ts`, `frontend/test/fixtures/stops.ts`

**Interfaces:**
- Produces: `type StopAttr = {city, region, lat, lng, arrival, departure, presents_delivered}`; `type ClockAttr = {offset_ms, real_anchor_ms, virtual_anchor_ms, speed}`.
- `geo.ts`: `computeHeading`, `interpolate`, `distanceKm` (same semantics as Task 2).
- `leg.ts`: `legState(from: StopAttr | null, to: StopAttr | null, t: number) -> {status, lat, lng, heading, presents}` (same rules as `state_at` for one leg; `from == null` -> pre_flight at North Pole; `to == null` -> landed).
- `clock.ts`: `santaNow(c: ClockAttr, realMs: number): number`.
- `direction.ts`: `dirForHeading(h: number): "n"|"ne"|"e"|"se"|"s"|"sw"|"w"|"nw"` (port of site, default `"s"`).
- `projection.ts`: `project(lat, lng): {x, y}` in 0..1024 units; `type Camera = {cx, cy, scale}`; `worldCamera(w, h, homeLng)` (whole 1024 width fills card width, cy chosen so lat 80N is top edge), `followCamera(w, h, lat, lng)` (65 deg longitude across card width); `nearestWrapX(x, cx)` returns x +/- 1024 copy closest to cx.
- `format.ts`: `aboutHours(ms)` ("about 15½ hours", "about 45 minutes", "less than a minute"), `countdown(ms)` (`m:ss`, `h:mm:ss` >= 1 h, `Nd Nh Nm` >= 1 day), `formatInt`, `formatKm`.

- [ ] **Step 1:** `pnpm init` deps: `lit`; dev: `typescript`, `vite`, `vitest`, `eslint`, `typescript-eslint`, `@playwright/test`. Scripts: `build`, `test`, `lint`, `typecheck`, `visual`.
- [ ] **Step 2:** Failing vitest tests mirroring Task 2 cases (same fixture values copied into `stops.ts`), plus `dirForHeading(0)=="n"`, `(90)=="e"`, `(-135)=="sw"`, `(NaN)=="s"`; `projection wraps across antimeridian` (`nearestWrapX(project(0,179).x, project(0,-179).x)` within 10 units); `aboutHours(15.5*3600e3) == "about 15½ hours"`; `countdown(355e3) == "5:55"`.
- [ ] **Step 3-4:** FAIL -> implement -> PASS (`pnpm test`, `pnpm typecheck`, `pnpm lint`). Commit `feat: add card core math`.

### Task 8: Card components

**Files:**
- Create: `frontend/src/santa-tracker-card.ts` (entry), `frontend/src/entities.ts`, `frontend/src/components/{santa-map.ts,santa-sleigh.ts,santa-panel.ts}`, `frontend/src/styles/{map-styles.ts,panel-styles.ts}`

**Interfaces:**
- `entities.ts`: `findSantaEntities(hass) -> Record<key, entity_id> | null` using `hass.entities` filtered by `platform === "santa_tracker"` and `translation_key`.
- `santa-tracker-card`: `setConfig`, `set hass`, `getGridOptions() -> {columns: 12, rows: 6, min_columns: 6, min_rows: 4}`, `static getStubConfig() -> {}`, registers `window.customCards` entry. rAF loop (paused when `document.hidden` or disconnected) computes `santaNow` + `legState`; mode from `sensor.santa_status`; camera: world for `pre_flight`/`landed`/unavailable, follow otherwise; `ResizeObserver` for size; tap -> `hass-more-info` event for location entity.
- `santa-map`: props `camera`, `home`, `santa: {lat,lng}`, `fromStop`, `recentStops`, `nextStop`, `showTrail`, `width`, `height`; renders world SVG via `<use>` at x offsets -1024/0/1024 inside a transformed `<g>` (transition 1.2s only on world <-> follow switch, none per frame, none under reduced motion); geodesic trail (`#22a528`, 2px, opacity `1 - i/20`, live segment from `fromStop` to Santa, sampled via `interpolate`); `northpole.png` takeoff marker always; labels as absolutely positioned HTML culled by `min <= zoomLevel` and greedy box overlap, home pin, `marker.png` at visited stops, next-stop city label.
- `santa-sleigh`: props `heading`, `status`; `flying`/`pre_flight`/`landed`: stacks back/santa/front for `dirForHeading` (forced `s` when parked) with site bounce keyframes and `effects.svg` under the santa layer while flying; `at_stop`: sleigh hidden, `chimney{floor(abs(heading)) % 2}.gif`.
- `santa-panel`: props `status`, values; styles per spec Green panel; collapses when host width < 400px via container query; unavailable -> "Santa's signal is lost".
- Visited stops: markers come from the `recent_stops` attribute (site's `trailLength = 20`).

- [ ] **Step 1:** Implement components; `vite.config.ts` lib mode, `formats: ["es"]`, `fileName: "santa-tracker-card"`, `assetsInlineLimit: Infinity`, `outDir: "../custom_components/santa_tracker/www"`, `emptyOutDir: false`, banner from `NOTICE` summary.
- [ ] **Step 2:** `pnpm build` -> `custom_components/santa_tracker/www/santa-tracker-card.js` exists; `gzip -c | wc -c` reported.
- [ ] **Step 3:** `pnpm typecheck && pnpm lint && pnpm test` pass. Commit `feat: add santa tracker card`.

### Task 9: Visual harness

**Files:**
- Create: `frontend/test/visual/{harness.html,mock-hass.ts,card.spec.ts}`, `frontend/playwright.config.ts`

- [ ] **Step 1:** `mock-hass.ts` builds `hass` with `entities`, `states` for the four modes and `zone.home` at Singapore (1.29, 103.85); harness mounts the built card at 480x270 and 1000x562.
- [ ] **Step 2:** `card.spec.ts`: freeze time with `page.clock.install({time})` per mode; screenshot per mode x size (`toHaveScreenshot`); one 60x-preview run observed manually for camera lag/drift; plus `renders setup hint without entities` (text "Santa Tracker integration is not set up").
- [ ] **Step 3:** `pnpm visual --update-snapshots`; inspect each PNG manually against the spec mode table; fix and re-run until correct. Commit `test: add card visual harness`.

### Task 10: CI, README, release metadata

**Files:**
- Create: `.github/workflows/validate.yml` (hassfest `home-assistant/actions/hassfest@master`, `hacs/action@main` category integration), `.github/workflows/ci.yml` (uv + ruff + mypy + pytest; pnpm lint/typecheck/test/build and `git diff --exit-code custom_components/santa_tracker/www`), `README.md`

- [ ] **Step 1:** README: install via HACS custom repo, add integration, add card YAML `type: custom:santa-tracker-card`, entities table, preview mode, automation example (`trigger: time`, `at: {entity_id: sensor.santa_arrival_at_home, offset: "-01:00:00"}`), Credits section (Google CC BY 4.0 + Natural Earth).
- [ ] **Step 2:** Run full local suite: `uv run ruff check . && uv run mypy custom_components && uv run pytest && cd frontend && pnpm lint && pnpm typecheck && pnpm test && pnpm build`. All pass. Commit `ci: add validation workflows and readme`.
