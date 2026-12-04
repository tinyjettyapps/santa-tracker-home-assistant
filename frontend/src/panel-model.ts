/* Stats panel content per status, and the per-card filter that hides fields the card config turns off. */
export type PanelModel =
  | { kind: "unavailable" }
  | { kind: "pre_flight"; takeoffIn: string | null; distance: string | null }
  | { kind: "landed"; gifts: string }
  | {
      kind: "live";
      atStop: boolean;
      arrival: string | null;
      gifts: string | null;
      stop: string | null;
      countdown: string | null;
      location: string | null;
      distance: string | null;
    };

export type PanelField = "takeoff" | "distance" | "arrival" | "gifts" | "location" | "next_stop";
export type PanelFields = Record<PanelField, boolean>;

export const ALL_FIELDS: PanelFields = {
  takeoff: true,
  distance: true,
  arrival: true,
  gifts: true,
  location: true,
  next_stop: true,
};

const keep = <T>(on: boolean, value: T): T | null => (on ? value : null);

/* Null when the card has nothing left to show; a lost signal is a status, not a field, so it always shows. */
export function visiblePanel(model: PanelModel, show: PanelFields): PanelModel | null {
  switch (model.kind) {
    case "unavailable":
      return model;
    case "pre_flight": {
      const takeoffIn = keep(show.takeoff, model.takeoffIn);
      const distance = keep(show.distance, model.distance);
      return takeoffIn === null && distance === null ? null : { ...model, takeoffIn, distance };
    }
    case "landed":
      return show.gifts ? model : null;
    case "live": {
      const next = show.next_stop;
      const panel = {
        ...model,
        arrival: keep(show.arrival, model.arrival),
        gifts: keep(show.gifts, model.gifts),
        location: keep(show.location, model.location),
        distance: keep(show.distance, model.distance),
        stop: keep(next, model.stop),
        countdown: keep(next, model.countdown),
      };
      const { arrival, gifts, location, distance, stop } = panel;
      return [arrival, gifts, location, distance, stop].every((v) => v === null) ? null : panel;
    }
  }
}
