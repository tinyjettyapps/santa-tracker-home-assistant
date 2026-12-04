"""Spherical geometry, ported from the site's static/src/api/spherical.js."""

from math import asin, atan2, cos, degrees, radians, sin, sqrt

type LatLng = tuple[float, float]

EARTH_RADIUS_KM = 6378.137


def _wrap(value: float, low: float, high: float) -> float:
    span = high - low
    return ((value - low) % span + span) % span + low


def angle_between(a: LatLng, b: LatLng) -> float:
    """Haversine central angle in radians."""
    lat1, lng1, lat2, lng2 = map(radians, (*a, *b))
    return 2 * asin(
        sqrt(sin((lat1 - lat2) / 2) ** 2 + cos(lat1) * cos(lat2) * sin((lng1 - lng2) / 2) ** 2)
    )


def compute_heading(a: LatLng, b: LatLng) -> float:
    """Initial bearing from a to b in degrees, wrapped to [-180, 180)."""
    lat1, lng1, lat2, lng2 = map(radians, (*a, *b))
    d_lng = lng2 - lng1
    heading = atan2(
        sin(d_lng) * cos(lat2),
        cos(lat1) * sin(lat2) - sin(lat1) * cos(lat2) * cos(d_lng),
    )
    return _wrap(degrees(heading), -180, 180)


def interpolate(a: LatLng, b: LatLng, fraction: float) -> LatLng:
    """Great-circle (slerp) interpolation between a and b."""
    angle = angle_between(a, b)
    sin_angle = sin(angle)
    if sin_angle < 1e-6:
        return a
    lat1, lng1, lat2, lng2 = map(radians, (*a, *b))
    ka = sin((1 - fraction) * angle) / sin_angle
    kb = sin(fraction * angle) / sin_angle
    x = ka * cos(lat1) * cos(lng1) + kb * cos(lat2) * cos(lng2)
    y = ka * cos(lat1) * sin(lng1) + kb * cos(lat2) * sin(lng2)
    z = ka * sin(lat1) + kb * sin(lat2)
    return degrees(atan2(z, sqrt(x * x + y * y))), degrees(atan2(y, x))


def distance_km(a: LatLng, b: LatLng) -> float:
    return angle_between(a, b) * EARTH_RADIUS_KM
