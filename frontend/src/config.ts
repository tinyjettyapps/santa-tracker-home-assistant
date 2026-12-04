/* Card YAML options and the schema HA's built-in card editor renders for them. */
export type CardConfig = { villageOnly: boolean };

export function parseConfig(raw: unknown): CardConfig {
  const config = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
  return { villageOnly: config.village_only === true };
}

export const CONFIG_FORM = {
  schema: [{ name: "village_only", selector: { boolean: {} } }],
  computeLabel: () => "Always show Santa's Village",
  computeHelper: () => "Show the village scene all year, including during Santa's flight",
};
