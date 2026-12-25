// The PoE2 1.0 release: date, what is confirmed, and the patch note changes once published (content/patch/1.0.json),
// crossed with the site's builds. Until the notes are out, `changes` is empty and pages say so.
import patchJson from "../../content/patch/1.0.json";
import patch101Json from "../../content/patch/1.0.1.json";

export const RELEASE = {
  version: "1.0",
  /** Launch day (Pacific time). */
  date: "2026-12-11",
  /** Exact launch moment (ISO, with offset) once GGG announces it; null until then. */
  launchAt: "2026-12-11T11:00:00-08:00" as string | null,
  sources: [
    { title: "Path of Exile 2 Fully Releases on December 11! (pathofexile.com)", url: "https://www.pathofexile.com/forum/view-thread/3999366" },
    { title: "ExileCon 2026 Announcements (pathofexile.com)", url: "https://www.pathofexile.com/forum/view-thread/4012710" },
    { title: "Content Update 1.0.0 patch notes (pathofexile2.com)", url: "https://pathofexile2.com/community/post/683" },
    { title: "1.0.1 patch notes (pathofexile2.com)", url: "https://pathofexile2.com/community/post/24252" },
  ],
};

export type ChangeKind = "gem" | "unique" | "passive" | "mechanic" | "class";
export type ChangeType = "buff" | "nerf" | "rework" | "removed" | "new";

export interface PatchChange {
  kind: ChangeKind;
  /** Exact in-game name (gem, unique, notable…), used to find the builds that use it. */
  name: string;
  /** Name after the patch, when it renamed the gem (guides are updated to it). */
  newName?: string;
  type: ChangeType;
  text: { en: string; fr: string };
}

export interface PatchNotes {
  version: string;
  published: boolean;
  notesUrl: string | null;
  changes: PatchChange[];
}

export const patch = patchJson as PatchNotes;
/** Every published patch of the 1.0 cycle, newest first. Add the next one here (and its JSON in content/patch). */
export const PATCHES: PatchNotes[] = [patch101Json as PatchNotes, patch];
export const LATEST_PATCH = PATCHES[0].version;

/** What a build uses that a change can touch. */
export interface BuildFootprint {
  gems: string[];
  uniques: string[];
  passives: string[];
}

/** Changes that touch a build: its gems, its uniques or its key passives. */
export function changesFor(fp: BuildFootprint, changes: PatchChange[] = patch.changes): PatchChange[] {
  const gems = new Set(fp.gems);
  const uniques = new Set(fp.uniques);
  const passives = new Set(fp.passives);
  return changes.filter(
    (c) => (c.kind === "gem" && (gems.has(c.name) || (c.newName !== undefined && gems.has(c.newName)))) || (c.kind === "unique" && uniques.has(c.name)) || (c.kind === "passive" && passives.has(c.name)),
  );
}

/** Whether version `a` comes before version `b` (e.g. "0.5.5" before "1.0", "1.0" before "1.0.1"). */
export const isBefore = (a: string, b: string) => {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) < (y[i] ?? 0);
  return false;
};

/** Whether a build was written before the 1.0 release. */
export const beforeRelease = (buildPatch: string) => isBefore(buildPatch, RELEASE.version);

/** Patches published after the version a build was written for, newest first. */
export const patchesSince = (buildPatch: string) => PATCHES.filter((p) => p.published && isBefore(buildPatch, p.version));
