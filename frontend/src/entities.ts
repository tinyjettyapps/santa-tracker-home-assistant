/* Minimal Home Assistant frontend types and discovery of the integration's sensors. */
export type HassEntity = { entity_id: string; state: string; attributes: Record<string, unknown> };
export type RegistryEntry = { entity_id: string; platform?: string; translation_key?: string };
export type Hass = {
  states: Record<string, HassEntity | undefined>;
  entities: Record<string, RegistryEntry | undefined>;
  locale?: { language: string };
};

export type EntityKey =
  | "status"
  | "location"
  | "next_stop"
  | "next_stop_arrival"
  | "presents_delivered"
  | "distance_from_home"
  | "arrival_at_home"
  | "takeoff";
export type SantaEntityIds = Partial<Record<EntityKey, string>> & { status: string; location: string };

const PLATFORM = "santa_tracker";

export function findSantaEntities(hass: Hass): SantaEntityIds | null {
  const ids: Partial<Record<EntityKey, string>> = {};
  for (const entry of Object.values(hass.entities)) {
    if (entry?.platform === PLATFORM && entry.translation_key) {
      ids[entry.translation_key as EntityKey] = entry.entity_id;
    }
  }
  const { status, location } = ids;
  return status && location ? { ...ids, status, location } : null;
}
