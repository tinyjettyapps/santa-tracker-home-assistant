# Santa Tracker for Home Assistant

Track Santa's Christmas Eve flight from Home Assistant. The integration polls Google's public Santa Tracker route, exposes sensors you can automate on, and serves one dashboard card. Before takeoff the card shows an animated Santa's Village with a countdown; once Santa leaves, it follows the sleigh over a world map with the green stats panel.

| Before takeoff | During the flight |
|---|---|
| <img src="docs/images/village.gif" alt="Santa's Village with the takeoff countdown"> | <img src="docs/images/flight.gif" alt="Santa's sleigh over New Zealand with gifts delivered and the next stop"> |

## Install

1. In HACS, search for **Santa Tracker** and download it.
2. Restart Home Assistant.
3. Go to **Settings > Devices & services > Add integration** and pick **Santa Tracker**.

If the search finds nothing, your HACS catalog may not have refreshed yet. Open the HACS menu > **Custom repositories**, add `https://github.com/tinyjettyapps/santa-tracker-home-assistant` with type **Integration**, then download **Santa Tracker**.

The integration registers the card's JavaScript as a frontend module itself. No dashboard resource needs adding.

## Card

```yaml
type: custom:santa-tracker-card
```

The card finds the integration's entities on its own and uses `zone.home` for the home pin and distance.

| Option | Default | Description |
|---|---|---|
| `village_only` | `false` | Always show Santa's Village, including during the flight. The panel still shows live stats. Also available in the visual editor as **Always show Santa's Village**. |
| `show_takeoff` | `true` | Takeoff countdown before the flight. |
| `show_distance` | `true` | Distance from home, before and during the flight. |
| `show_arrival` | `true` | Estimate of when Santa reaches your home. |
| `show_gifts` | `true` | Gifts delivered, during the flight and after landing. |
| `show_location` | `true` | Santa's current location during the flight. |
| `show_next_stop` | `true` | Next or current stop with its arriving or departing countdown. |

Every option is a toggle in the visual editor, set per card. The panel is hidden when all of its fields for the current status are off, for example a small card with `show_takeoff: false` and `show_distance: false` shows the village with no panel before takeoff. A lost signal is always reported.

```yaml
type: custom:santa-tracker-card
show_distance: false
show_arrival: false
```

| Status | Scene | Panel |
|---|---|---|
| Preparing | Santa's Village, elves riding through the square | Takeoff countdown, distance from home |
| Flying | Follows the sleigh, flight trail behind it | Arrival at home, gifts delivered, location, next stop countdown |
| Delivering | Follows Santa at the chimney | Same, with the current stop and departure countdown |
| Landed | World view, sleigh back at the North Pole | Total gifts delivered |

Cards narrower than 400 px drop the arrival and location fields.

## Entities

All entities belong to the **Santa** device.

| Entity | State | Notes |
|---|---|---|
| `sensor.santa_status` | `pre_flight`, `flying`, `at_stop`, `landed` | |
| `sensor.santa_location` | Current stop or "In flight" | Attributes drive the card; not recorded |
| `sensor.santa_next_stop` | City, region | |
| `sensor.santa_next_stop_arrival` | Timestamp | |
| `sensor.santa_presents_delivered` | Count | |
| `sensor.santa_distance_from_home` | km | Needs `zone.home` |
| `sensor.santa_arrival_at_home` | Timestamp | The stop on the route closest to `zone.home` |
| `sensor.santa_takeoff` | Timestamp | |

The API is called every 30 minutes from 20 December (local time) until Santa lands, with backoff on errors. Outside that window the cached route is reused with no network calls; the first install always fetches once. At local midnight on 1 January the card switches back to the village. Positions between fetches are interpolated locally.

## Preview

Santa only flies on 24 December. To see the card and sensors work on any other day, open the integration's **Configure** dialog and set **Preview**:

- **Real speed** flies the full route starting now.
- **60x speed** runs the 25 hour flight in about 25 minutes.

Set it back to **Off** to return to the real schedule.

## Automation example

Flash the lights an hour before Santa reaches your area:

```yaml
alias: Santa is close
triggers:
  - trigger: time
    at:
      entity_id: sensor.santa_arrival_at_home
      offset: "-01:00:00"
actions:
  - action: light.turn_on
    target:
      area_id: living_room
    data:
      flash: long
```

## Development

```sh
uv sync
uv run ruff check . && uv run mypy custom_components && uv run pytest

cd frontend
pnpm install
pnpm lint && pnpm typecheck && pnpm test
pnpm build    # writes custom_components/santa_tracker/www/
pnpm visual   # Playwright screenshots (snapshots are macOS-only)
```

The built card in `custom_components/santa_tracker/www/` is committed so HACS can install it without a build step. CI fails if it is out of date.

## Credits

- Sleigh, chimney, North Pole cloud, marker and Santa's Village artwork are from [Google Santa Tracker](https://github.com/google/santa-tracker-web), Copyright Google LLC, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), redistributed unmodified.
- The integration icon is adapted from the Google Santa Tracker app icon, Copyright Google LLC, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): the face is traced, rotated, cropped and placed on a new background.
- Panel styling, sleigh animation timing, heading-to-direction mapping, presents interpolation and the village scene's layout and elf animations are reimplemented from santa-tracker-web source code, Copyright Google LLC, Apache License 2.0.
- Map data from [Natural Earth](https://www.naturalearthdata.com/), public domain.
- Route data is fetched at runtime from Google's public Santa Tracker API. None is bundled.

See [NOTICE](NOTICE) for file-level details. This project is not affiliated with or endorsed by Google.

AI assisted: initial hand coding with full manual testing.

## License

Apache License 2.0. See [LICENSE](LICENSE).
