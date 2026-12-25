import type { Dictionary } from "@/i18n";
import type { BaseItem } from "./types";

/** Defences, damage and speed of a base, labelled, in the order of the data. */
export function baseProps(b: BaseItem, t: Dictionary["database"]): [string, string][] {
  const labels: Record<string, string> = {
    armour: t.propArmour,
    evasion: t.propEvasion,
    energy_shield: t.propEnergyShield,
    damage: t.propDamage,
    aps: t.propAps,
    crit: t.propCrit,
    block: t.propBlock,
  };
  return Object.entries(b.props).map(([k, v]) => [labels[k] ?? k, k === "crit" || k === "block" ? `${v}%` : String(v)]);
}

/** "115 Strength, 40 Dexterity", or "" without requirement. */
export function baseRequirements(b: BaseItem, p: Dictionary["planner"]): string {
  const names: Record<string, string> = { str: p.strength, dex: p.dexterity, int: p.intelligence };
  return Object.entries(b.req)
    .filter(([, v]) => v > 0)
    .map(([k, v]) => `${v} ${names[k] ?? k}`)
    .join(", ");
}
