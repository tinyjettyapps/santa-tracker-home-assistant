const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;

export function aboutHours(ms: number): string {
  if (ms >= HOUR) {
    const halves = Math.round(ms / (HOUR / 2));
    const whole = Math.floor(halves / 2);
    const label = halves % 2 ? `${whole}½ hours` : plural(whole, "hour");
    return `about ${label}`;
  }
  if (ms < MINUTE) {
    return "less than a minute";
  }
  return `about ${plural(Math.round(ms / MINUTE), "minute")}`;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function countdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const [d, h, m, s] = [
    Math.floor(total / 86400),
    Math.floor(total / 3600) % 24,
    Math.floor(total / 60) % 60,
    total % 60,
  ];
  if (ms >= DAY) {
    return `${d}d ${h}h ${m}m`;
  }
  if (ms >= HOUR) {
    return `${Math.floor(total / 3600)}:${pad(m)}:${pad(s)}`;
  }
  return `${m}:${pad(s)}`;
}

export function formatInt(n: number, locale?: string): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n);
}

export function formatKm(km: number, locale?: string): string {
  return `${formatInt(km, locale)} km`;
}
