#!/usr/bin/env node
// Compiles the Atlas passive tree (src/data/generated/atlas.json) from RePoE's Atlas.json: the main tree ("Main") and
// the mechanic sub-trees Breach, Ritual, Delirium, Expedition, Abyss and Incursion (Vaal Temple). Guides draw them with
// ```atlas blocks and the Atlas planner lets readers allocate them (see src/lib/atlas-svg.ts).
// Positions follow the game: group centre plus orbit radius at the node's orbit slot.
//
// PoE2DB adds what RePoE lacks: when a node unlocks ("Requires completing..."), the options of the keystones, and the
// game's own art (icons, frames, sub-tree medallions, Atlas Masters), written to public/data/atlas-art.
//
// Usage: node scripts/atlas-data.mjs   (delete .cache/raw/Atlas.json and .cache/raw/atlas-db to fetch fresh copies)

import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const RAW = path.join(ROOT, ".cache", "raw", "Atlas.json");
const OUT = path.join(ROOT, "src", "data", "generated", "atlas.json");
const URL = "https://repoe-fork.github.io/poe2/passive_skill_trees/Atlas.min.json";

async function load() {
  try {
    return await fs.readFile(RAW, "utf8");
  } catch {
    console.log(`downloading ${URL}`);
    const res = await fetch(URL);
    if (!res.ok) throw new Error(`${res.status} ${URL}`);
    const text = await res.text();
    await fs.mkdir(path.dirname(RAW), { recursive: true });
    await fs.writeFile(RAW, text);
    return text;
  }
}

const atlas = JSON.parse(await load());
const { passives, groups, orbit_radii: radii, skills_per_orbit: perOrbit } = atlas;

/** "[ContainsBreach|Breach] Hives" -> "Breach Hives" */
const clean = (s) => s.replace(/\[([^|\]]*)\|([^\]]*)\]/g, "$2").replace(/\[([^\]]*)\]/g, "$1");
const lines = (v) => (Array.isArray(v) ? v : v ? [v] : []).flatMap((s) => clean(String(s)).split("\n")).filter(Boolean);
const round = (n) => Math.round(n * 10) / 10;

const place = new Map(); // hash -> { x, y, group, orbit, angle }
groups.forEach((g, gi) => {
  for (const p of g.passives) {
    const r = radii[p.radius] ?? 0;
    const angle = (2 * Math.PI * p.position_clockwise) / (perOrbit[p.radius] || 1);
    place.set(p.hash, { x: g.x + r * Math.sin(angle), y: g.y - r * Math.cos(angle), group: gi, orbit: p.radius, angle });
  }
});

// --- PoE2DB: unlock conditions, keystone options and art --------------------------------------------------------------

const DB_PAGES = path.join(ROOT, ".cache", "raw", "atlas-db");
const ART = path.join(ROOT, "public", "data", "atlas-art");
const UA = { "user-agent": "Mozilla/5.0 (offline data sync)" };
await fs.mkdir(DB_PAGES, { recursive: true });
await fs.mkdir(path.join(ART, "icons"), { recursive: true });

/** Runs `job` over a list, four at a time. */
async function each(list, job) {
  const queue = [...list];
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await job(queue.shift()); }));
}
const text = (html) =>
  html.replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "").replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim();

/** Some options show raw stat ids ("map item drop rarity +% [15]"): the one that says something is written out. */
const option = (s) =>
  s.split("\n").map((l) => l.trim().replace(/^map item drop rarity \+% \[(\d+)\]$/, "$1% increased Rarity of Items found")).filter((l) => l && !/^map .*\[-?\d+\]$/.test(l)).join("\n");

/** hash -> { requires, level, options }. Several nodes share a name and a page: the hash tells them apart. */
const details = new Map();
const missing = [];
await each(new Set(Object.values(passives).map((p) => p.name).filter(Boolean)), async (name) => {
  const file = path.join(DB_PAGES, `${name.replace(/[^\w]+/g, "_")}.html`);
  let html = await fs.readFile(file, "utf8").catch(() => null);
  if (html === null) {
    const res = await fetch(`https://poe2db.tw/us/${encodeURIComponent(name.replaceAll(" ", "_"))}`, { headers: UA });
    // An unknown page is cached empty, so it is not asked for again.
    if (!res.ok && res.status !== 404) throw new Error(`${res.status} PoE2DB page of "${name}"`);
    html = res.ok ? await res.text() : "";
    await fs.writeFile(file, html);
  }
  if (!html) missing.push(name);
  for (const part of html.split('<div class="Stats">').slice(1)) {
    const hash = part.match(/PassiveSkillsHash<\/div>\s*<div class="value">(\d+)/)?.[1];
    if (!hash) continue;
    const card = part.slice(0, part.indexOf('class="itemboximage"'));
    details.set(hash, {
      requires: text(card.match(/Requires [^<]*/)?.[0] ?? "").replace(/^Requires /, ""),
      level: Number(text(card.match(/Applies to .*?<\/div>/s)?.[0] ?? "").match(/\d+/)?.[0] ?? 0),
      options: [...card.matchAll(/<li>(.*?)<\/li>/gs)].map((m) => option(text(m[1]))),
    });
  }
});
if (missing.length) console.log(`no PoE2DB page: ${missing.join(", ")}`);

async function art(source, file) {
  const out = path.join(ART, file);
  if (await fs.stat(out).catch(() => null)) return;
  const res = await fetch(`https://cdn.poe2db.tw/image/${source.replace(/\.dds$/, "")}.webp`, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${source}`);
  await fs.writeFile(out, Buffer.from(await res.arrayBuffer()));
}
const iconName = (icon) => path.basename(icon, ".dds");
await each(new Set(Object.values(passives).filter((p) => p.name).map((p) => p.icon)), (icon) => art(icon, `icons/${iconName(icon)}.webp`));
const SCREEN = "Art/2DArt/UIImages/InGame/AtlasScreen/";
for (const [kind, frame] of [["keystone", "AtlasPassiveSkillScreenKeystoneFrame"], ["notable", "AtlasPassiveSkillScreenNotableFrame"], ["small", "PassiveSkillScreenPassiveFrame"]]) {
  await art(`${SCREEN}${frame}Normal`, `${kind}.webp`);
  await art(`${SCREEN}${frame}Active`, `${kind}-on.webp`);
}

// Atlas Masters (src/lib/masters.ts): the character and the twelve ability tiles, named as in the game files.
await fs.mkdir(path.join(ART, "masters"), { recursive: true });
await each(["Jado", "Hilda", "Doryani"], async (name) => {
  await art(`Art/2DItems/Hideout/${name}`, `masters/${name}.webp`);
  for (let i = 1; i <= 12; i++) await art(`Art/2DArt/SkillIcons/passives/AtlasMasters/${name}Keystone${i}`, `masters/${name}Keystone${i}.webp`);
});

// --- Trees -----------------------------------------------------------------------------------------------------------

const MAIN = "Main";
const trees = {};
for (const [hash, node] of Object.entries(passives)) {
  const sub = node.atlas_subtree?.id ?? MAIN;
  const at = place.get(Number(hash));
  if (!at) throw new Error(`atlas node ${hash} has no position`);
  const tree = (trees[sub] ??= { root: 0, nodes: {}, edges: [] });
  const kind = node.name === "" ? "root" : node.is_keystone ? "keystone" : node.is_notable ? "notable" : "small";
  if (kind === "root") tree.root = Number(hash);
  const more = details.get(hash);
  tree.nodes[hash] = {
    x: round(at.x),
    y: round(at.y),
    name: node.name,
    kind,
    stats: lines(node.stat_text),
    ...(node.name && { icon: iconName(node.icon) }),
    ...(more?.requires && { requires: more.requires }),
    ...(more?.level && { level: more.level }),
    ...(more?.options.length && { options: more.options }),
  };
  if (kind === "root" && node.atlas_subtree) {
    // The medallion sits at a fixed offset from the root node.
    tree.art = node.atlas_subtree.illustration;
    await art(node.atlas_subtree.background, `bg-${sub}.webp`);
    await art(node.atlas_subtree.image, `root-${sub}.webp`);
  }
}

const seen = new Set();
groups.forEach((g) => {
  for (const p of g.passives) {
    for (const other of p.connections) {
      const key = [p.hash, other].sort((a, b) => a - b).join("-");
      if (seen.has(key)) continue;
      seen.add(key);
      if (!passives[p.hash] || !passives[other]) continue;
      const sub = passives[p.hash].atlas_subtree?.id ?? MAIN;
      if ((passives[other].atlas_subtree?.id ?? MAIN) !== sub) continue;
      const a = place.get(p.hash);
      const b = place.get(other);
      // Same orbit of the same group: the game draws an arc along the orbit circle.
      const arc = a.group === b.group && a.orbit === b.orbit && a.orbit > 0 ? radii[a.orbit] : 0;
      let sweep = 0;
      if (arc) {
        let d = b.angle - a.angle;
        while (d <= -Math.PI) d += 2 * Math.PI;
        while (d > Math.PI) d -= 2 * Math.PI;
        sweep = d > 0 ? 1 : 0;
      }
      trees[sub].edges.push(arc ? [p.hash, other, arc, sweep] : [p.hash, other]);
    }
  }
});

for (const [id, t] of Object.entries(trees)) {
  if (!t.root) throw new Error(`atlas sub-tree ${id} has no root`);
  const notables = Object.values(t.nodes).filter((n) => n.kind === "notable" || n.kind === "keystone").length;
  console.log(`${id}: ${Object.keys(t.nodes).length} nodes, ${notables} notables and keystones, ${t.edges.length} links`);
}
await fs.writeFile(OUT, JSON.stringify({ source: URL, trees }) + "\n");
console.log(`wrote ${path.relative(ROOT, OUT)}`);
