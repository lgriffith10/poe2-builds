import { TREE_VIEWBOX, treeDots, treeLines } from "@/lib/tree-lines";

/** The whole passive tree, unlit: backdrop of the home page. An image of its own, so pages do not carry its size. */
export async function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${TREE_VIEWBOX}" fill="none" stroke-linecap="round"><path stroke="#3a454f" stroke-width="2.5" d="${treeLines()}"/><path stroke="#434f5a" stroke-width="7" d="${treeDots(false)}"/><path stroke="#4f5d69" stroke-width="13" d="${treeDots(true)}"/></svg>`;
  return new Response(svg, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=86400" } });
}
