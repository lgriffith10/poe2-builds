// Adds `campaignChoices` to build guides: which option the guide takes at each campaign reward that offers a choice
// (Act 2 relics, Servi's draught, the three Halls of the Dead tattoos, the Goddess of Justice, Kaimana's medicine).
// Read from the "quest rewards" settings of the Maxroll planner the guide's leveling comes from (`levelingSource`,
// else the Maxroll `source`). Rewrites the `campaignChoices:` block of the front matter and leaves the rest untouched.
//
// Planners store the choices in `questMods`, as an option index, under two key styles:
//   1.0 planners: game quest flags (QuestFlagRewardPassiveTattoo1_ …); Tattoo1/2/3 are Tawhoa/Tasalio/Ngamahu (quest
//     items Metadata/Items/QuestItems/Gallows/Act4/Tattoo1…3, the attribute one first, the resistance one as TattooN_2).
//   older planners: Path of Building's keys ("questAct 4Halls Of The DeadTawhoa's Test"), options in the order of
//     Path of Building's Data/QuestRewards.lua, which is the in-game order.
// Keys from 0.1 planners ("questAct2NormalValley of the Titans") and the Seven Pillars (gone in 1.0) are ignored.
//
// Which profile: choices that can be swapped later (relics, Justice) are read from the campaign profile, and the
// first map profile's pick is kept as `maps:` when it differs. Final choices are read from the first map profile,
// since they stay for the endgame; the campaign profile is the fallback.
//
// Usage: node scripts/choices-from-maxroll.cjs [slug...]   (no slug = every guide with a Maxroll planner)
/* eslint-disable @typescript-eslint/no-require-imports -- plain CommonJS dev script */
const fs = require("fs");
const path = require("path");
const { guidePlanner } = require("./maxroll-planner.cjs");

const DIR = path.resolve(__dirname, "..", "content/builds") + "/";

/** Choice id -> option names by planner index, the planner keys that hold it, and whether it can be swapped later. */
const CHOICES = {
  relics: { options: ["charges", "duration"], keys: ["QuestFlagRewardPassiveMedallion", "questAct 2Valley of the TitansMedallion"], swappable: true },
  venom: {
    options: ["stun", "ailment", "mana"],
    keys: ["QuestFlagRewardPassiveSnakeLadyPotion_", "questAct 3Venom CryptsVenom Draught"],
  },
  tawhoa: { options: ["dexterity", "lightning"], keys: ["QuestFlagRewardPassiveTattoo1_", "questAct 4Halls Of The DeadTawhoa's Test"] },
  tasalio: { options: ["intelligence", "cold"], keys: ["QuestFlagRewardPassiveTattoo2", "questAct 4Halls Of The DeadTasalio's Test"] },
  ngamahu: { options: ["strength", "fire"], keys: ["QuestFlagRewardPassiveTattoo3", "questAct 4Halls Of The DeadNgamahu's Test"] },
  justice: {
    options: ["life", "mana"],
    keys: ["QuestFlagRewardPassiveJusticeScaleActive", "questAct 4Abandoned PrisonGoddess of Justice"],
    swappable: true,
  },
  kaimana: { options: ["defences", "conversion"], keys: ["QuestFlagRewardPassiveAct4Totem", "questAct 4Whakapanu IslandGreat White One"] },
};

const isCampaign = (name) => /campaign|leveling|act\s*\d|level\s*\d|interlude/i.test(name);

/**
 * A profile's picks: { choiceId: option }, only for the choices it sets. A profile where every choice is still on
 * the first option is the planner's default, never set by the author: it counts as no pick at all.
 */
function picks(profile) {
  const q = profile.questMods ?? {};
  const out = {};
  let changed = false;
  for (const [id, c] of Object.entries(CHOICES)) {
    const key = c.keys.find((k) => Number.isInteger(q[k]));
    const option = key && c.options[q[key]];
    if (option) out[id] = option;
    if (option && q[key] > 0) changed = true;
  }
  return changed ? out : {};
}

function choices(data) {
  const profiles = data.profiles.map((p) => ({ name: p.name, hidden: p.hidden, picks: picks(p) })).filter((p) => Object.keys(p.picks).length);
  const campaign = profiles.find((p) => isCampaign(p.name)) ?? profiles[0];
  if (!campaign) return null;
  const maps = profiles.find((p) => p !== campaign && !p.hidden && !isCampaign(p.name) && !/aspir|min.?max/i.test(p.name));
  const out = {};
  const later = {};
  for (const [id, c] of Object.entries(CHOICES)) {
    const now = campaign.picks[id];
    const end = maps?.picks[id];
    if (c.swappable) {
      if (now ?? end) out[id] = now ?? end;
      if (now && end && end !== now) later[id] = end;
    } else if (end ?? now) out[id] = end ?? now;
  }
  if (Object.keys(later).length) out.maps = later;
  return Object.keys(out).length ? out : null;
}

function yaml(c) {
  if (!c) return [];
  const out = ["campaignChoices:"];
  for (const [k, v] of Object.entries(c)) {
    if (typeof v === "string") out.push(`  ${k}: ${v}`);
    else out.push(`  ${k}: { ${Object.entries(v).map(([a, b]) => `${a}: ${b}`).join(", ")} }`);
  }
  return out;
}

/** Replaces (or inserts before `gear:`) the top-level campaignChoices block of a front matter. */
function rewrite(file, block) {
  const text = fs.readFileSync(file, "utf8");
  const end = text.indexOf("\n---", 4);
  const lines = text.slice(0, end).split("\n");
  const kept = [];
  let skipping = false;
  for (const line of lines) {
    if (/^campaignChoices:/.test(line)) skipping = true;
    else if (skipping && /^\S/.test(line)) skipping = false;
    if (!skipping) kept.push(line);
  }
  const at = kept.findIndex((l) => /^gear:/.test(l));
  kept.splice(at < 0 ? kept.length : at, 0, ...block);
  fs.writeFileSync(file, kept.join("\n") + text.slice(end));
}

/** Planner of the guide the leveling comes from: `levelingSource`, else a Maxroll `source`. */
function plannerUrl(text) {
  const fm = text.slice(0, text.indexOf("\n---", 4));
  const block = (name) => fm.match(new RegExp(`^${name}:\\n((?:[ \\t]+.*\\n?)+)`, "m"))?.[1] ?? "";
  const url = (s) => s.match(/^\s+url:\s*"?(https:\/\/maxroll\.gg\/[^\s"]+)/m)?.[1];
  return url(block("levelingSource")) ?? url(block("source"));
}

(async () => {
  const wanted = process.argv.slice(2);
  const files = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .filter((f) => !wanted.length || wanted.includes(f.replace(/\.md$/, "")));
  for (const f of files) {
    const url = plannerUrl(fs.readFileSync(DIR + f, "utf8"));
    if (!url) {
      console.log(`- ${f}: no Maxroll planner, skipped`);
      continue;
    }
    const found = await guidePlanner(url);
    const c = found.data && choices(found.data);
    if (!c) {
      if (found.data) rewrite(DIR + f, []); // drops choices read from an earlier version of the planner
      console.log(`! ${f}: no quest reward choices in the planner of ${url}`);
      continue;
    }
    rewrite(DIR + f, yaml(c));
    console.log(`✓ ${f}: ${yaml(c).slice(1).map((l) => l.trim()).join(", ")}`);
  }
})();
