import "server-only";
import type { Build } from "./builds";
import { changesFor, patchesSince, type BuildFootprint, type PatchChange, type PatchNotes } from "./release";
import { GEAR_STAGES } from "./types";

/** Gems, uniques and key passives of a build: what a patch note change can touch. */
export function footprint(b: Build): BuildFootprint {
  const sets = [b.gear, ...GEAR_STAGES.map((s) => b.gearStages[s] ?? {})];
  return {
    gems: [...new Set([...b.skills.flatMap((s) => [s.gem, ...s.supports]), ...b.leveling.flatMap((p) => p.steps.flatMap((st) => st.skills.flatMap((s) => [s.gem, ...s.supports])))])],
    uniques: [...new Set(sets.flatMap((g) => Object.values(g).flatMap((p) => (p?.unique ? [p.unique] : []))))],
    passives: [...new Set([...b.keyPassives, ...b.ascendancyOrder])],
  };
}

/** Changes of one patch that touch a build, whatever version the build was written for. */
export const patchChanges = (b: Build, patch: PatchNotes): PatchChange[] => changesFor(footprint(b), patch.changes);

/** Changes the build has not been updated for: those of every patch newer than the version it was written for. */
export const buildChanges = (b: Build): PatchChange[] => {
  const fp = footprint(b);
  return patchesSince(b.patch).flatMap((p) => changesFor(fp, p.changes));
};
