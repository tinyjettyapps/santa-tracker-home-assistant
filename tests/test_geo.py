"""Tests for spherical geometry helpers."""

import pytest

from custom_components.santa_tracker.geo import compute_heading, distance_km, interpolate


def test_heading_east_is_90() -> None:
    assert compute_heading((0, 0), (0, 10)) == pytest.approx(90)


def test_heading_west_is_minus_90() -> None:
    assert compute_heading((0, 10), (0, 0)) == pytest.approx(-90)


def test_interpolate_endpoints() -> None:
    a, b = (1.29, 103.85), (51.5, -0.12)
    assert interpolate(a, b, 0) == pytest.approx(a)
    assert interpolate(a, b, 1) == pytest.approx(b)


def test_interpolate_across_antimeridian() -> None:
    lat, lng = interpolate((-18.1, 178.4), (-13.8, -171.8), 0.5)
    assert abs(lng) > 170
    assert -180 <= lng <= 180
    assert -18.1 < lat < -13.8


def test_interpolate_same_point_returns_start() -> None:
    assert interpolate((10, 10), (10, 10), 0.5) == (10, 10)


def test_distance_singapore_london() -> None:
    assert distance_km((1.29, 103.85), (51.5, -0.12)) == pytest.approx(10870, rel=0.01)
