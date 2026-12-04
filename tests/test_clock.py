from custom_components.santa_tracker.clock import ClockParams, santa_now, to_real

MINUTE = 60_000


def test_real_mode_applies_offset() -> None:
    params = ClockParams(offset_ms=1_500)
    assert santa_now(params, 1_000_000) == 1_001_500


def test_preview_runs_at_speed() -> None:
    start = 1_798_000_000_000
    params = ClockParams(real_anchor_ms=start, virtual_anchor_ms=start, speed=60.0)
    assert santa_now(params, start + MINUTE) == start + 60 * MINUTE


def test_to_real_inverts() -> None:
    params = ClockParams(offset_ms=250, real_anchor_ms=5_000, virtual_anchor_ms=9_000, speed=60.0)
    for real in (5_000, 6_000, 123_456):
        assert to_real(params, santa_now(params, real)) == real


def test_as_attr_keys() -> None:
    assert ClockParams().as_attr() == {
        "offset_ms": 0,
        "real_anchor_ms": 0,
        "virtual_anchor_ms": 0,
        "speed": 1.0,
    }
