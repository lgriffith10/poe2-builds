/**
 * Draws an Atlas passive tree (src/data/generated/atlas.json, from `npm run atlas:data`) with the game's own icons,
 * frames and medallions (public/data/atlas-art). Shared by the guides (lib/atlas-tree.ts, on the server) and the
 * Atlas planner (components/atlas-board.tsx, in the browser), which allocates nodes by toggling the `on` class.
 */
import type { RefTip } from "./types";

export interface AtlasNode {
  x: number;
  y: number;
  name: string;
  kind: "root" | "small" | "notable" | "keystone";
  stats: string[];
  icon?: string;
  /** What unlocks the node ("completing the Burning Monolith"). */
  requires?: string;
  /** Lowest area level it works in. */
  level?: number;
  /** Keystones: the effects to choose from. */
  options?: string[];
}
export interface AtlasTree {
  root: number;
  nodes: Record<string, AtlasNode>;
  /** [a, b] straight, or [a, b, radius, sweep] along an orbit arc. */
  edges: number[][];
  /** Offset of the medallion's centre from the root. */
  art?: { x: number; y: number };
}

const ART = "/data/atlas-art/";
/** Frame size in tree units, and the part of it the icon fills. */
const FRAME = { small: 92, notable: 142, keystone: 196 };
const ICON = { small: 0.62, notable: 0.62, keystone: 0.62 };
const ROOT = 150;
const MEDALLION = 2500;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function atlasNeighbours(tree: AtlasTree): Map<number, number[]> {
  const adj = new Map<number, number[]>(Object.keys(tree.nodes).map((id) => [Number(id), []]));
  for (const [a, b] of tree.edges) {
    adj.get(a)!.push(b);
    adj.get(b)!.push(a);
  }
  return adj;
}

/** `numbers`: the order to take nodes in. `interactive`: nodes can be focused and read as checkboxes. */
export function drawAtlasTree(
  tree: AtlasTree,
  name: string,
  { taken, numbers, interactive = false }: { taken: ReadonlySet<number>; numbers: ReadonlyMap<number, number>; interactive?: boolean },
): string {
  const ids = Object.keys(tree.nodes).map(Number);
  const image = (file: string, x: number, y: number, size: number, cls = "") =>
    `<image href="${ART}${file}.webp" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}"${cls && ` class="${cls}"`}/>`;

  const root = tree.nodes[tree.root];
  const xs = ids.map((id) => tree.nodes[id].x);
  const ys = ids.map((id) => tree.nodes[id].y);
  let box = { x: Math.min(...xs) - 120, y: Math.min(...ys) - 120, x2: Math.max(...xs) + 120, y2: Math.max(...ys) + 120 };
  let medallion = "";
  if (tree.art) {
    const cx = root.x + tree.art.x;
    const cy = root.y + tree.art.y;
    const r = MEDALLION * 0.42;
    // Faded towards its edge, which the frame would otherwise cut straight.
    medallion =
      `<defs><radialGradient id="fade-${name}"><stop offset="0.66" stop-color="#fff"/><stop offset="0.84" stop-color="#000"/></radialGradient>` +
      `<mask id="medallion-${name}"><rect x="${cx - MEDALLION / 2}" y="${cy - MEDALLION / 2}" width="${MEDALLION}" height="${MEDALLION}" fill="url(#fade-${name})"/></mask></defs>` +
      `<g mask="url(#medallion-${name})">${image(`bg-${name}`, cx, cy, MEDALLION, "at-medallion")}</g>`;
    box = { x: Math.min(box.x, cx - r), y: Math.min(box.y, cy - r), x2: Math.max(box.x2, cx + r), y2: Math.max(box.y2, cy + r) };
  }

  const edges = tree.edges
    .map(([a, b, r, sweep]) => {
      const p = tree.nodes[a];
      const q = tree.nodes[b];
      const d = r ? `M${p.x} ${p.y}A${r} ${r} 0 0 ${sweep} ${q.x} ${q.y}` : `M${p.x} ${p.y}L${q.x} ${q.y}`;
      return `<path d="${d}" data-a="${a}" data-b="${b}"${taken.has(a) && taken.has(b) ? ' class="on"' : ""}/>`;
    })
    .join("");

  const nodes = ids
    .map((id) => {
      const n = tree.nodes[id];
      if (n.kind === "root")
        return tree.art ? image(`root-${name}`, n.x, n.y, ROOT) : `<circle class="at-start" cx="${n.x}" cy="${n.y}" r="34"/>`;
      const size = FRAME[n.kind];
      const on = taken.has(id);
      const step = numbers.get(id);
      const tip: RefTip = { kind: "atlas", name: n.name, type: n.kind, stats: n.stats, options: n.options, requires: n.requires, level: n.level };
      const control = interactive ? ` role="checkbox" aria-checked="${on}" tabindex="-1" aria-label="${esc(n.name)}"` : "";
      return (
        `<g class="at-node${on ? " on" : ""}" data-node="${id}" data-tip="${esc(JSON.stringify(tip))}"${control}>` +
        `<circle class="at-back" cx="${n.x}" cy="${n.y}" r="${size * 0.36}"/>` +
        image(`icons/${n.icon}`, n.x, n.y, size * ICON[n.kind], "at-icon") +
        image(n.kind, n.x, n.y, size, "at-frame") +
        image(`${n.kind}-on`, n.x, n.y, size, "at-frame-on") +
        `<g class="at-badge"${step ? "" : ' display="none"'}><circle cx="${n.x + size * 0.36}" cy="${n.y + size * 0.36}" r="30"/>` +
        `<text x="${n.x + size * 0.36}" y="${n.y + size * 0.36}">${step ?? ""}</text></g></g>`
      );
    })
    .join("");

  return `<svg viewBox="${[box.x, box.y, box.x2 - box.x, box.y2 - box.y].map(Math.round).join(" ")}" role="${
    interactive ? "group" : "img"
  }" aria-label="${esc(`${name} Atlas passive tree`)}">${medallion}<g class="at-edges">${edges}</g>${nodes}</svg>`;
}
