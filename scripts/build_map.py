"""Project simplified Natural Earth countries to a 1024x1024 Web Mercator world.svg + labels.json.

Usage: python scripts/build_map.py <simplified.geojson> <out_dir>
"""

import json
import math
import sys
from pathlib import Path

SIZE = 1024
MAX_LAT = 85.0
MIN_RING_AREA = 0.02
LAND = "#ede7dc"
BORDER = "#cecdc9"
OCEANS = [
    ("Arctic Ocean", 79, 40),
    ("Arctic Ocean", 79, -150),
    ("Pacific Ocean", 28, -165),
    ("Pacific Ocean", -20, -120),
    ("Atlantic Ocean", 28, -40),
    ("Atlantic Ocean", -20, -15),
    ("Indian Ocean", -20, 80),
]

type Point = tuple[float, float]


def project(lng: float, lat: float) -> Point:
    lat = max(-MAX_LAT, min(MAX_LAT, lat))
    x = (lng + 180) / 360 * SIZE
    y = SIZE / 2 - SIZE / (2 * math.pi) * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))
    return x, y


def area(points: list[Point]) -> float:
    return (
        abs(
            sum(
                x1 * y2 - x2 * y1
                for (x1, y1), (x2, y2) in zip(points, points[1:] + points[:1], strict=True)
            )
        )
        / 2
    )


def fmt(value: float) -> str:
    text = f"{value:.1f}".rstrip("0").rstrip(".")
    return "0" if text in ("-0", "") else text


def ring_path(ring: list[list[float]]) -> str | None:
    points = [project(lng, lat) for lng, lat, *_ in ring]
    if area(points) < MIN_RING_AREA:
        return None
    rounded: list[tuple[int, int]] = []
    for x, y in points:
        p = (round(x * 10), round(y * 10))
        if not rounded or rounded[-1] != p:
            rounded.append(p)
    if len(rounded) > 1 and rounded[0] == rounded[-1]:
        rounded.pop()
    if len(rounded) < 3:
        return None
    (x0, y0), out = rounded[0], []
    out.append(f"M{fmt(x0 / 10)} {fmt(y0 / 10)}l")
    deltas = []
    for (ax, ay), (bx, by) in zip(rounded, rounded[1:], strict=False):
        deltas.append(f"{fmt((bx - ax) / 10)} {fmt((by - ay) / 10)}")
    out.append(" ".join(deltas).replace(" -", "-"))
    return "".join(out) + "z"


def build_svg(features: list[dict]) -> str:
    rings: list[str] = []
    for feature in features:
        geometry = feature["geometry"]
        if geometry is None:
            continue
        polygons = (
            geometry["coordinates"]
            if geometry["type"] == "MultiPolygon"
            else [geometry["coordinates"]]
        )
        rings.extend(p for poly in polygons for ring in poly if (p := ring_path(ring)))
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIZE} {SIZE}">'
        f'<path fill="{LAND}" stroke="{BORDER}" stroke-width="0.8" stroke-linejoin="round" '
        f'vector-effect="non-scaling-stroke" d="{"".join(rings)}"/></svg>\n'
    )


def build_labels(features: list[dict]) -> list[dict]:
    labels = [
        {
            "name": p["NAME"],
            "lat": round(p["LABEL_Y"], 3),
            "lng": round(p["LABEL_X"], 3),
            "min": p["MIN_LABEL"],
            "kind": "country",
        }
        for p in (f["properties"] for f in features)
        if p.get("NAME") and p.get("LABEL_X") is not None
    ]
    labels.sort(key=lambda label: (label["min"], label["name"]))
    oceans = [
        {"name": name, "lat": lat, "lng": lng, "min": 0, "kind": "ocean"}
        for name, lat, lng in OCEANS
    ]
    return oceans + labels


def main(source: Path, out_dir: Path) -> None:
    features = json.loads(source.read_text())["features"]
    (out_dir / "world.svg").write_text(build_svg(features))
    (out_dir / "labels.json").write_text(
        json.dumps(build_labels(features), ensure_ascii=False, separators=(",", ":")) + "\n"
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
