import "server-only";
import YAML from "yaml";
import atlasJson from "@/data/generated/atlas.json";
import { atlasNeighbours, drawAtlasTree, type AtlasTree } from "./atlas-svg";

/**
 * A mechanic's Atlas sub-tree for guides: a fenced ```atlas block naming the sub-tree and the order to take its
 * notables in. The block draws the sub-tree (src/data/generated/atlas.json, from `npm run atlas:data`), numbers
 * the listed notables, lights up the path that reaches them, and lists them under the drawing with their effect.
 *
 *   ```atlas
 *   tree: Ritual            # Breach | Ritual | Delirium | Expedition | Abyss | Incursion
 *   order:
 *     - Reborn in Shadow    # a node name...
 *     - node: Traveller's Woe
 *       choice: Tainted     # ...or an object with the option to pick and a note
 *       note: "Tainted Rituals favour belts, charms and flasks."
 *   ```
 *
 * Each listed node must be reachable from the previous ones through small nodes only: a path that crosses a
 * notable not listed yet is an error, so the numbers always match what the reader allocates.
 */
export interface AtlasStep {
  node: string;
  choice?: string;
  note?: string;
}

export const atlasTrees = (atlasJson as unknown as { trees: Record<string, AtlasTree> }).trees;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A sub-tree's bare shape (lines, then nodes with their radius), to draw in a page header. */
export function atlasShape(name: string): { viewBox: string; lines: string; nodes: { x: number; y: number; r: number }[]; stroke: number } {
  const { nodes, edges } = atlasTrees[name];
  const list = Object.values(nodes);
  const xs = list.map((n) => n.x);
  const ys = list.map((n) => n.y);
  const [minX, minY, w, h] = [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
  const k = Math.max(w, h) / 520;
  const pad = 14 * k;
  const size = { root: 11, keystone: 11, notable: 8, small: 4 };
  return {
    viewBox: [minX - pad, minY - pad, w + 2 * pad, h + 2 * pad].map(Math.round).join(" "),
    lines: edges
      .map(([a, b, r, sweep]) => `M${nodes[a].x} ${nodes[a].y}${r ? `A${r} ${r} 0 0 ${sweep}` : "L"}${r ? " " : ""}${nodes[b].x} ${nodes[b].y}`)
      .join(""),
    nodes: list.map((n) => ({ x: n.x, y: n.y, r: Math.round(size[n.kind] * k) })),
    stroke: Math.round(2.5 * k),
  };
}

/** The steps of a ```atlas block, with the node each one takes and every node on the way. */
function readAtlasBlock(source: string, where: string) {
  const spec = YAML.parse(source) as { tree?: string; order?: (string | AtlasStep)[] };
  const fail = (msg: string): never => {
    throw new Error(`[${where}] atlas block: ${msg}`);
  };
  const name = spec.tree ?? "";
  const tree = atlasTrees[name] ?? fail(`unknown tree "${name}" (expected ${Object.keys(atlasTrees).join(", ")})`);
  const steps: AtlasStep[] = (spec.order ?? []).map((s) => (typeof s === "string" ? { node: s } : s));
  if (!steps.length) fail("empty order");

  const byName = new Map(Object.entries(tree.nodes).filter(([, n]) => n.kind !== "small").map(([id, n]) => [n.name, Number(id)]));
  const adj = atlasNeighbours(tree);

  // Allocate each listed node in turn by the shortest path from what is already taken.
  const taken = new Set([tree.root]);
  const numbers = new Map<number, number>();
  steps.forEach((step, i) => {
    const target = byName.get(step.node) ?? fail(`unknown node "${step.node}" in ${name}`);
    if (numbers.has(target)) fail(`"${step.node}" is listed twice`);
    const from = new Map<number, number>();
    const queue = [...taken];
    for (const id of queue) from.set(id, -1);
    while (queue.length && !from.has(target)) {
      const id = queue.shift()!;
      for (const next of adj.get(id)!) {
        if (from.has(next)) continue;
        from.set(next, id);
        if (next === target) break;
        if (tree.nodes[next].kind === "small") queue.push(next);
      }
    }
    if (!from.has(target)) fail(`"${step.node}" cannot be reached without an unlisted notable first`);
    for (let id = target; !taken.has(id); id = from.get(id)!) taken.add(id);
    numbers.set(target, i + 1);
  });
  return { name, tree, steps: steps.map((s) => ({ ...s, id: byName.get(s.node)! })), taken, numbers };
}

/** The recommended order of a mechanic's sub-tree, from the ```atlas block of its page (for the Atlas planner). */
export function atlasOrder(markdown: string, where: string): { name: string; steps: (AtlasStep & { id: number })[]; taken: number[] } | null {
  const block = markdown.match(/^```atlas\n([\s\S]*?)^```/m)?.[1];
  if (!block) return null;
  const { name, steps, taken } = readAtlasBlock(block, where);
  return { name, steps, taken: [...taken] };
}

export function renderAtlasTree(source: string, where: string): string {
  const { name, tree, steps, taken, numbers } = readAtlasBlock(source, where);
  const legend = steps
    .map((s) => {
      const n = tree.nodes[s.id];
      return `<li><span class="at-name">${esc(n.name)}</span>${n.kind === "keystone" ? ' <span class="at-tag">keystone</span>' : ""}${
        s.choice ? ` <span class="at-choice">→ ${esc(s.choice)}</span>` : ""
      }${s.note ? `<span class="at-note">${esc(s.note)}</span>` : ""}<span class="at-stats">${esc(n.stats.join(" · "))}</span></li>`;
    })
    .join("");
  return `<figure class="atlas-tree">${drawAtlasTree(tree, name, { taken, numbers })}<ol class="atlas-order">${legend}</ol></figure>\n`;
}
