"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { GOALS, STAGES, type Goal, type Stage } from "./atlas-strategies";
import type { AtlasTree } from "./atlas-svg";
import { FARMING_STYLES, FARMING_TRAITS, type FarmingProfile } from "./farming";

// The Atlas planner's answers and the trees changed by hand, kept in this browser.
const KEY = "exile-codex:atlas-planner";
const listeners = new Set<() => void>();

export interface AtlasSaved {
  goal: Goal;
  stage: Stage;
  strength: "solid" | "fragile";
  /** Build slug, or the "describe it" choice; null until one is picked. */
  pick: string | null;
  custom: FarmingProfile;
  /** Nodes taken, by tree, for the trees changed by hand. */
  edited: Record<string, number[]>;
}

const DEFAULTS: AtlasSaved = {
  goal: "progress",
  stage: "start",
  strength: "solid",
  pick: null,
  custom: { clear: 2, single: 2, tank: 2, speed: 2, style: "ranged", traits: [], adjust: {}, notes: {} },
  edited: {},
};

/** Kept in memory too, so the planner still works when storage is unavailable (private mode, blocked site data). */
let memory = "";
const read = () => {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
};
const subscribe = (notify: () => void) => {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
};

/** What was saved, minus anything the site no longer knows (a removed build is handled by the planner). */
function parse(raw: string, trees: Record<string, AtlasTree>): AtlasSaved {
  let v: Partial<AtlasSaved> | null = null;
  try {
    v = JSON.parse(raw);
  } catch {
    // Nothing saved, or unreadable: start from the defaults.
  }
  if (!v || typeof v !== "object") return DEFAULTS;
  const one = <T,>(list: readonly T[], x: unknown, fallback: T) => (list.includes(x as T) ? (x as T) : fallback);
  const c: Partial<FarmingProfile> = v.custom ?? {};
  const rating = (x: unknown) => one([1, 2, 3] as const, x, 2);
  const edited = Object.entries(v.edited ?? {}).filter(
    ([name, ids]) => trees[name] && Array.isArray(ids) && ids.includes(trees[name].root) && ids.every((id) => trees[name].nodes[id]),
  );
  return {
    goal: one(GOALS, v.goal, DEFAULTS.goal),
    stage: one(STAGES, v.stage, DEFAULTS.stage),
    strength: one(["solid", "fragile"] as const, v.strength, DEFAULTS.strength),
    pick: typeof v.pick === "string" ? v.pick : null,
    custom: {
      clear: rating(c.clear),
      single: rating(c.single),
      tank: rating(c.tank),
      speed: rating(c.speed),
      style: one(FARMING_STYLES, c.style, "ranged"),
      traits: FARMING_TRAITS.filter((x) => Array.isArray(c.traits) && c.traits.includes(x)),
      adjust: {},
      notes: {},
    },
    edited: Object.fromEntries(edited),
  };
}

export function useAtlasSaved(trees: Record<string, AtlasTree>): [AtlasSaved, (change: Partial<AtlasSaved>) => void] {
  const raw = useSyncExternalStore(subscribe, read, () => "");
  const saved = useMemo(() => parse(raw, trees), [raw, trees]);
  const save = useCallback(
    (change: Partial<AtlasSaved>) => {
      memory = JSON.stringify({ ...parse(read(), trees), ...change });
      try {
        localStorage.setItem(KEY, memory);
      } catch {
        // Kept for this visit only.
      }
      listeners.forEach((l) => l());
    },
    [trees],
  );
  return [saved, save];
}
