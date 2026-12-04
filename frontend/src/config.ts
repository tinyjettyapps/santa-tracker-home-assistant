/* Card YAML options and the schema HA's built-in card editor renders for them. */
import { ALL_FIELDS, type PanelField, type PanelFields } from "./panel-model";

export type CardConfig = { villageOnly: boolean; show: PanelFields };

const FIELDS = Object.keys(ALL_FIELDS) as PanelField[];

const LABELS: Record<string, string> = {
  village_only: "Always show Santa's Village",
  show_takeoff: "Show takeoff countdown",
  show_distance: "Show distance from home",
  show_arrival: "Show arrival estimate",
  show_gifts: "Show gifts delivered",
  show_location: "Show current location",
  show_next_stop: "Show next stop",
};

const HELPERS: Record<string, string> = {
  village_only: "Show the village scene all year, including during Santa's flight",
  show_next_stop: "Includes the arriving and departing countdown",
};

export function parseConfig(raw: unknown): CardConfig {
  const config = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
  const show = Object.fromEntries(FIELDS.map((f) => [f, config[`show_${f}`] !== false])) as PanelFields;
  return { villageOnly: config.village_only === true, show };
}

type FormItem = { name: string; selector: { boolean: object }; default?: boolean };

/* `default: true` makes HA's boolean selector render an unset show_* key as on, matching parseConfig. */
export const CONFIG_FORM = {
  schema: [
    { name: "village_only", selector: { boolean: {} } },
    ...FIELDS.map((f) => ({ name: `show_${f}`, selector: { boolean: {} }, default: true })),
  ] as FormItem[],
  computeLabel: (item: { name: string }) => LABELS[item.name],
  computeHelper: (item: { name: string }) => HELPERS[item.name],
};
