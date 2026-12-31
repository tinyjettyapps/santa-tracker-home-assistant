# Santa Tracker for Home Assistant — Design

Date: 2026-12-04
Status: approved in brainstorming, pending written-spec review

## Goal

A HACS-distributed Home Assistant integration that tracks Santa on Christmas Eve using Google's public Santa API, exposes automation-ready sensors, and ships one dashboard tile (`custom:santa-tracker-card`) that reproduces the current Google Santa Tracker look (sleigh on a teal/cream map with the green stats panel).

## Non-goals

- The 2016-era tracker design (sidebar, drifting clouds); its assets are CC-BY-NC.
- Google Maps JS/Static API usage of any kind; no API keys.
- Live feed, photo cards, Local Guides, village games.
- A visual card editor.
- Google Sans font (proprietary).

## Sources and licensing

| Item | Source | License |
|---|---|---|
| Sleigh SVGs `sleigh-{n,ne,e,se,s,sw,w,nw}-{back,santa,front}.svg`, `effects.svg` | `google/santa-tracker-web` `static/img/sleigh/` (main) | CC BY 4.0 |
| `northpole.png`, `marker.png` | `static/img/tracker/` (main) | CC BY 4.0 |
| `chimney0.gif`, `chimney1.gif` (delivering at a stop) | `static/img/sleigh/` (main) | CC BY 4.0 |
| Map colours | `static/src/deps/mapstyles.json` | Apache-2.0 |
| Panel styles | `static/scenes/modvil/elements/modvil-tracker-stats.scss` | Apache-2.0 |
| Route year-shift and heading logic (reference) | `maputils.js` `fetchRoute()`, `santa-santa.js` `dirForHeading()` | Apache-2.0 |
| Country polygons and label points | Natural Earth `ne_50m_admin_0_countries` | Public domain |

Attribution lives in the repo only: `NOTICE`, README credits section, and a license banner comment at the top of the built card JS. No on-card credit.

Project code license: Apache-2.0.

## Data source

- `GET https://santa-api.appspot.com/info?client=web&language=en&fingerprint=&routeOffset=0&streamOffset=0` returns `status`, `now`, `takeoff` (ms), `duration` (ms), `route` (array of URLs). CORS `*`.
- Route JSON (~727 KB): `{destinations: [...]}`, 420 entries. Each: `id`, `arrival`, `departure`, `population`, `presentsDelivered` (cumulative), `city`, `region`, `location {lat,lng}`, `details`. First entry `takeoff`, last `landing` (Santa's Village, 84.6, 168).
- Route timestamps are 2019-based (`takeoff.departure` = 2019-12-24T10:00Z). Mirror the site's `maputils.js` `fetchRoute()` skew: linearly map `[route[0].departure, route[-1].arrival]` onto `[takeoff, takeoff + duration]`; values equal to 0 stay 0. Fallback when `takeoff`/`duration` are missing: 24 Dec 10:00 UTC of the season year, 25 h (same as the site).

## Repository layout

```
custom_components/santa_tracker/
  __init__.py          setup/unload; static path + frontend.add_extra_js_url
  manifest.json        domain santa_tracker, config_flow, iot_class cloud_polling, requirements []
  config_flow.py       single instance, no fields; options flow for preview mode
  const.py
  clock.py             SantaClock: real or preview (virtual) time
  api.py               fetch /info and route via async_get_clientsession
  route.py             pure functions (no HA imports)
  coordinator.py       DataUpdateCoordinator + transition scheduling
  sensor.py
  translations/en.json
  www/santa-tracker-card.js   built artifact, committed
frontend/
  src/                 Lit + TypeScript card
  assets/              sleigh SVGs, northpole.png, marker.png, world.svg
  vite.config.ts       library build -> ../custom_components/santa_tracker/www/
scripts/build_map.py   Natural Earth -> simplified world.svg (output committed)
tests/                 pytest (python), frontend/test (vitest, playwright)
hacs.json, LICENSE, NOTICE, README.md
.github/workflows/     hassfest, HACS validation, lint/test
```

Every source file stays under 300 lines; split by responsibility.

## Integration

### Config and options

- Config flow: single instance (`async_set_unique_id(DOMAIN)`), no input. Home location read from `zone.home`.
- Options flow: `preview` = `off` | `1x` | `60x`.

### Clock (`clock.py`)

- `SantaClock.now()` returns API-corrected real time, or virtual time in preview.
- Skew: `offset = api.now - local_now` at each `/info` fetch.
- Preview: on enable, record `real_anchor = now`; route is shifted so takeoff = `real_anchor`; `virtual_now = real_anchor + (real_now - real_anchor) * speed`. Disabling preview restores real mode.
- Clock parameters `{real_anchor, virtual_anchor, speed, offset}` are exposed as an attribute so the card computes the same time.

### Route logic (`route.py`, pure)

- `skew_route(destinations, takeoff_ms, duration_ms) -> list[Stop]`
- `state_at(stops, t) -> SantaState`, mirroring `maputils.js` `DataManager._buildDetails()`. Let `to_stop` = first stop with `departure > t` (next-or-current), `from_stop` = the one before it.
  - Before first departure: `pre_flight`, location = North Pole (84.6, 168), presents 0.
  - `t >= to_stop.arrival`: `at_stop`; presents ratio = `0.3 + 0.7 * inverseLerp(arrival, departure, t)`.
  - Otherwise `flying`; `f = inverseLerp(from.departure, to.arrival, t)`; location = great-circle interpolate(from, to, f); presents ratio = `0.3 * f`.
  - presents = `round(lerp(from.presentsDelivered, to.presentsDelivered, ratio))`; heading = `computeHeading(from, to)` (port of the site's `spherical.js`).
  - `t >= stops[-1].arrival`: `landed` (the landing stop's `departure` is a year later, so it cannot be used).
- `nearest_stop(stops, home_lat, home_lng)`: haversine minimum.
- `season_status(t, stops)`: `pre_flight` before takeoff; `flying`/`at_stop` during; `landed` from landing until 31 Dec 23:59 local; `pre_flight` from 1 Jan.

### Coordinator (`coordinator.py`)

- Polls `/info` every 30 min from 20 Dec local until landing. Outside that window, reuses the cached route with no network calls (fetches once if there is no cache) and recomputes locally every 6 h. After landing, schedules a rollover at 1 Jan 00:00 local that rebuilds the route onto next season's takeoff. The API clock offset is not persisted, so after an off-season restart the clock (and the rollover) follows the host clock until the next in-season fetch.
- Downloads the route only when the route URL changes; persists route + last `/info` with `helpers.storage.Store` so restarts and outages work offline.
- During flight, no position polling: schedules `async_track_point_in_time` for the next arrival or departure, recomputes state, schedules the next. In preview, schedule times are converted through the clock speed.
- Recomputes nearest stop when `zone.home` changes.
- Failures: exponential backoff, single warning log per outage. With a cached route, continue normally. Without any route ever fetched, entities are `unavailable`.

### Entities (one device "Santa")

| Entity | State | Attributes |
|---|---|---|
| `sensor.santa_status` | enum `pre_flight`, `flying`, `at_stop`, `landed` | `preview` |
| `sensor.santa_location` | `"City, Region"` at a stop, `"In flight"` between | `latitude`, `longitude`, `heading`, `from_stop`, `to_stop` (each: city, region, lat, lng, arrival, departure, presents_delivered), `clock`, `preview` |
| `sensor.santa_next_stop` | `"City, Region"` | |
| `sensor.santa_next_stop_arrival` | timestamp | |
| `sensor.santa_presents_delivered` | integer, updates per stop | |
| `sensor.santa_distance_from_home` | km, `device_class: distance` | |
| `sensor.santa_arrival_at_home` | timestamp of arrival at nearest stop | `stop` |
| `sensor.santa_takeoff` | timestamp | |

State changes occur only at stop transitions (~840 per flight). `from_stop`, `to_stop`, `recent_stops`, `clock` are `_unrecorded_attributes`. Home-dependent entities are `unknown` without `zone.home`.

### Frontend registration

- `hass.http.async_register_static_paths([StaticPathConfig("/santa_tracker/santa-tracker-card.js", <www file>, cache_headers=True)])`
- `frontend.add_extra_js_url(hass, "/santa_tracker/santa-tracker-card.js?v=<manifest version>")`

## Card (`custom:santa-tracker-card`)

### Config and sizing

- `type: custom:santa-tracker-card`; no other options. Entities discovered through the integration's device via the entity registry.
- Sections view: full-width default, 16:9 aspect, resizable via `getGridOptions`.
- Tap: more-info for `sensor.santa_location`.
- Radius follows `--ha-card-border-radius`. Map colours are fixed in dark mode.
- Font: Roboto (already loaded by HA).

### Map

- `scripts/build_map.py` renders Natural Earth 50m countries to Web Mercator SVG, simplified so the gzipped bundle contribution is <= 150 KB. Spike showed unsimplified 50m = 1.6 MB SVG.
- Colours: background/water `#8ddfdc` (`#68d5d0` + lightness 25), land `#ede7dc` (`#ebe4d8` + lightness 10), borders `#cecdc9`, country labels `#666666`, ocean labels `#6da09d` with letter-spacing.
- Country labels from Natural Earth `LABEL_X/LABEL_Y/MIN_LABEL`, greedy collision culling; ocean labels hand-placed.
- Three horizontal copies of the world for antimeridian wrap; pan/zoom via transform on the map group. Follow mode sets the transform every frame with no CSS transition; a 1.2 s transition applies only on world <-> follow switches, disabled under `prefers-reduced-motion`.
- Simplification must be topology-preserving (mapshaper) so shared borders leave no slivers.
- Home pin at `zone.home`.

### Modes

| Status | View | Sleigh | Panel |
|---|---|---|---|
| `pre_flight` | World view centred on home longitude | Parked on the North Pole cloud (clamped to top edge), facing `s`, no trail | Takeoff countdown, distance from home |
| `flying` | Follow view (~65 deg longitude span), centred on Santa | 8-direction sprite from heading, site bounce keyframes, `effects.svg` confetti beneath | Full panel |
| `at_stop` | Follow view | Sleigh hidden; `chimney{0,1}.gif` (mode = `floor(abs(heading)) % 2`) | Full panel |
| `landed` | World view | Parked on the North Pole cloud, no trail | Total gifts delivered, "See you next year" |

Follow view (mirrors site `StopManager`):
- Flight trail `#22a528`, 2px, geodesic: live segment `from_stop` -> Santa, plus up to 20 segments through `recent_stops` with opacity `1 - i/20`. No trail at North Pole (pre_flight, landed).
- `marker.png` pins at `recent_stops` (site pins every visited stop; limited to 20 to keep attributes small).
- North Pole cloud (`northpole.png`) is the takeoff marker and is always drawn.
- Next stop labelled with its city name.

### Sleigh

- Stack `back`, `santa`, `front` layers (shared 125.9x103 viewBox), `background-size: 85%`, drop-shadow `2px 4px 1px rgba(0,0,0,.25)`, keyframes `tracker-sleigh-bounce` / `tracker-santa-bounce` (6s) ported from `santa-santa.scss`; `effects.svg` positioned under the santa layer (top 66%, height 52%).
- Direction from heading using the site's `dirForHeading` mapping.
- Position, heading and presents recomputed per animation frame from `from_stop`/`to_stop` and the clock attribute, using a TypeScript port of the same `state_at` leg math.

### Green panel

- Bottom-left overlay. Styles from `modvil-tracker-stats.scss`: background `#00cc81`, radius 8px, shadow `2px 4px 0 rgba(0,0,0,.125)`, headings white uppercase bold 11px, values `#eefda5` 13px weight 500 tabular-nums.
- Fields: ARRIVAL ("Santa will arrive in about 15½ hours"), GIFTS DELIVERED (live count), NEXT STOP, ARRIVING IN (`m:ss`), CURRENT LOCATION + distance from home (live, computed from interpolated position).
- Card width < 400px: NEXT STOP, ARRIVING IN, GIFTS DELIVERED only.
- Entities unavailable: world view, panel reads "Santa's signal is lost".

### Build

- Vite library mode, single ES module, assets inlined, license banner with Google CC BY 4.0 credit, output to `custom_components/santa_tracker/www/`.

## Testing

- Python: `pytest-homeassistant-custom-component`, freezegun. Cases: before takeoff, mid-leg, at stop, antimeridian crossing, after landing, 31 Dec -> 1 Jan rollover, API failure with and without cache, route URL change, `zone.home` change, preview at 60x.
- `route.py` unit tests against a trimmed route fixture.
- Frontend: vitest for projection, heading -> direction, interpolation, wrap-around, presents interpolation. Playwright screenshots of all four modes with a mock `hass`.
- CI: hassfest, HACS validation action, ruff, mypy, tsc, eslint, pytest, vitest.

## HACS packaging

- One repo, category integration. `hacs.json` with `name`, `render_readme`, `homeassistant` minimum.
- Minimum HA version: 2025.2.0 (`async_register_static_paths` from 2024.7, card `getGridOptions` from 2024.11); developed against 2026.10.4.
- Releases tagged with semver matching `manifest.json` version.
