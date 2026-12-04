"""Santa clock: API-corrected real time, or accelerated virtual time in preview."""

from dataclasses import asdict, dataclass


@dataclass(frozen=True)
class ClockParams:
    offset_ms: int = 0
    real_anchor_ms: int = 0
    virtual_anchor_ms: int = 0
    speed: float = 1.0

    def as_attr(self) -> dict[str, int | float]:
        return asdict(self)


def santa_now(p: ClockParams, real_ms: int) -> int:
    return round(p.virtual_anchor_ms + (real_ms + p.offset_ms - p.real_anchor_ms) * p.speed)


def to_real(p: ClockParams, virtual_ms: int) -> int:
    return round((virtual_ms - p.virtual_anchor_ms) / p.speed + p.real_anchor_ms - p.offset_ms)
