import "server-only";
import { tree } from "./data";

/**
 * The main passive tree as SVG path data, for the home page: thousands of nodes in two or three paths.
 * Unit: 10 tree units, origin at the centre of the tree, whole numbers.
 */
export const TREE_VIEWBOX = "-1280 -1280 2560 2560";

const unit = (v: number) => Math.round(v / 10);
const on = (id: number) => {
  const n = tree.nodes[id];
  return n && !n.a ? { x: unit(n.x), y: unit(n.y) } : null;
};

/** Edges between two of the `nodes` (all of them by default). Same arcs as the interactive tree (passive-tree.tsx). */
export function treeLines(nodes?: Set<number>): string {
  let d = "";
  for (const [a, b, radius, sweep] of tree.edges) {
    if (nodes && !(nodes.has(a) && nodes.has(b))) continue;
    const p = on(a);
    const q = on(b);
    if (!p || !q) continue;
    const r = unit(radius ?? 0);
    const dx = q.x - p.x;
    const dy = q.y - p.y;
    d += `M${p.x} ${p.y}` + (r && r >= Math.hypot(dx, dy) / 2 ? `a${r} ${r} 0 0 ${sweep ? 1 : 0} ${dx} ${dy}` : `l${dx} ${dy}`);
  }
  return d;
}

/** One zero-length line per node: a dot once stroked with round caps. */
export function treeDots(key: boolean, nodes: Iterable<number> = Object.keys(tree.nodes).map(Number)): string {
  let d = "";
  for (const id of nodes) {
    const p = on(id);
    const { t } = tree.nodes[id];
    if (p && t !== "start" && key === (t === "notable" || t === "keystone")) d += `M${p.x} ${p.y}h0`;
  }
  return d;
}
