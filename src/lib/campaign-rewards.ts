// Permanent rewards hidden in the campaign (passive points, Spirit, resistances, choices), per act, shown as reminders
// in the in-game view. Facts from Maxroll's "Permanent Stats From The Campaign" (updated December 12, 2026, patch 1.0:
// acts 5 and 6 replace the interludes) and the site's ascendancy trials guide; the wording is ours.

/** The six acts of the 1.0 campaign. */
export type CampaignPart = 1 | 2 | 3 | 4 | 5 | 6;

export type RewardKind = "points" | "spirit" | "res" | "life" | "choice" | "ascend";

export interface CampaignReward {
  id: string;
  part: CampaignPart;
  kind: RewardKind;
  zone: string;
  reward: { en: string; fr: string };
  how: { en: string; fr: string };
}

export const CAMPAIGN_REWARDS_SOURCE = "https://maxroll.gg/poe2/getting-started/permanent-stats-from-campaign";

const r = (
  id: string,
  part: CampaignPart,
  kind: RewardKind,
  zone: string,
  reward: [string, string],
  how: [string, string],
): CampaignReward => ({ id, part, kind, zone, reward: { en: reward[0], fr: reward[1] }, how: { en: how[0], fr: how[1] } });

export const CAMPAIGN_REWARDS: CampaignReward[] = [
  // Act 1
  r("beira", 1, "res", "Clearfell", ["+10% cold resistance", "+10 % de résistance au froid"], ["Kill Beira of the Rotten Pack.", "Tuez Beira of the Rotten Pack."]),
  r("crowbell", 1, "points", "Hunting Grounds", ["+2 passive points", "+2 points de passif"], ["Kill Crowbell.", "Tuez Crowbell."]),
  r("king-in-the-mist", 1, "spirit", "Freythorn", ["+30 Spirit", "+30 d'Esprit"], [
    "Complete the Ritual encounters to summon the King in the Mist, then kill him (he also drops an Uncut Spirit Gem).",
    "Terminez les rituels pour invoquer le King in the Mist, puis tuez-le (il lâche aussi une Uncut Spirit Gem).",
  ]),
  r("una", 1, "points", "Ogham Farmlands", ["+2 passive points", "+2 points de passif"], ["Find Una's Lute and bring it back to Una.", "Trouvez le luth d'Una et rapportez-le-lui."]),
  r("candlemass", 1, "life", "Ogham Manor", ["+20 maximum life", "+20 de vie maximum"], [
    "Click the Psalm of Madness to wake Candlemass, the Living Rite, and kill him.",
    "Cliquez sur le Psalm of Madness pour réveiller Candlemass, the Living Rite, puis tuez-le.",
  ]),
  // Act 2
  r("sekhemas", 2, "ascend", "Traitor's Passage", ["Ascendancy points 1 and 2", "Points d'ascendance 1 et 2"], [
    "Run the Trial of the Sekhemas with Balbala's Barya, from the campaign quest.",
    "Faites le Trial of the Sekhemas avec la Balbala's Barya donnée par la quête.",
  ]),
  r("kabala", 2, "points", "Keth", ["+2 passive points", "+2 points de passif"], ["Kill Kabala, Constrictor Queen.", "Tuez Kabala, Constrictor Queen."]),
  r("relics", 2, "choice", "Valley of the Titans", ["+1 charm slot and a charm bonus", "+1 emplacement de charme et un bonus de charmes"], [
    "Pick up the Kabala Clan Relic (Keth) and the Sun Clan Relic (Bone Pits), then place them on the altar. You can swap the bonus later.",
    "Ramassez la Kabala Clan Relic (Keth) et la Sun Clan Relic (Bone Pits), puis posez-les sur l'autel. Le bonus peut être changé plus tard.",
  ]),
  r("shambrin", 2, "points", "Deshar", ["+2 passive points", "+2 points de passif"], ["Find the Final Letter and give it to Shambrin.", "Trouvez la Final Letter et donnez-la à Shambrin."]),
  r("garukhan", 2, "res", "Spires of Deshar", ["+10% lightning resistance", "+10 % de résistance à la foudre"], [
    "Click the Sisters of Garukhan shrine.",
    "Cliquez sur l'autel des Sisters of Garukhan.",
  ]),
  // Act 3
  r("silverfist", 3, "points", "Jungle Ruins", ["+2 passive points", "+2 points de passif"], ["Kill Mighty Silverfist.", "Tuez Mighty Silverfist."]),
  r("ignagduk", 3, "spirit", "Azak Bog", ["+30 Spirit", "+30 d'Esprit"], [
    "Kill Ignagduk, the Bog Witch (she also drops an Uncut Spirit Gem).",
    "Tuez Ignagduk, the Bog Witch (elle lâche aussi une Uncut Spirit Gem).",
  ]),
  r("servi", 3, "choice", "Venom Crypts", ["A permanent draught", "Un breuvage permanent"], [
    "Bring the Venom Vial to Servi and pick stun threshold, elemental ailment threshold or mana regeneration. This choice is final.",
    "Rapportez la Venom Vial à Servi et choisissez seuil d'étourdissement, seuil d'altérations élémentaires ou régénération de mana. Ce choix est définitif.",
  ]),
  r("blackjaw", 3, "res", "Jiquani's Machinarium", ["+10% fire resistance", "+10 % de résistance au feu"], [
    "Put the Small Soul Core on a Stone Altar to open the way, then kill Blackjaw, the Remnant.",
    "Posez le Small Soul Core sur un Stone Altar pour ouvrir le passage, puis tuez Blackjaw, the Remnant.",
  ]),
  r("chaos-trial", 3, "ascend", "Chimeral Wetlands", ["Ascendancy points 3 and 4", "Points d'ascendance 3 et 4"], [
    "Run the Trial of Chaos with the Chimeral Inscribed Ultimatum dropped by Xyclucian, the Chimera.",
    "Faites le Trial of Chaos avec la Chimeral Inscribed Ultimatum lâchée par Xyclucian, the Chimera.",
  ]),
  r("aggorat", 3, "points", "Aggorat", ["+2 passive points", "+2 points de passif"], [
    "Kill monsters until a Sacrificial Heart drops (also in Utzaal) and offer it at the altar.",
    "Tuez des monstres jusqu'à obtenir un Sacrificial Heart (aussi à Utzaal) et offrez-le sur l'autel.",
  ]),
  // Act 4
  r("omniphobia", 4, "points", "Journey's End", ["+2 passive points", "+2 points de passif"], [
    "Finish the Dark Mists quest by killing Omniphobia, Fear Manifest.",
    "Terminez la quête Dark Mists en tuant Omniphobia, Fear Manifest.",
  ]),
  r("silent-hall", 4, "life", "Eye of Hinekora", ["+5% maximum mana", "+5 % de mana maximum"], ["Pay your respects at the Silent Hall.", "Rendez hommage au Silent Hall."]),
  r("tattoos", 4, "choice", "Halls of the Dead", ["3 × attribute or resistance", "3 × attribut ou résistance"], [
    "Complete the three trials: each tattoo gives +5 to an attribute or +5% to a resistance. These choices are final.",
    "Terminez les trois épreuves : chaque tatouage donne +5 à un attribut ou +5 % à une résistance. Ces choix sont définitifs.",
  ]),
  r("yama", 4, "points", "Trial of the Ancestors", ["+2 passive points", "+2 points de passif"], [
    "Kill Yama the White, then speak to Hinekora.",
    "Tuez Yama the White, puis parlez à Hinekora.",
  ]),
  r("justice", 4, "choice", "Abandoned Prison", ["+30% life or mana flask recovery", "+30 % de récupération des flacons de vie ou de mana"], [
    "Find the Goddess of Justice and pick a bonus. You can swap it later.",
    "Trouvez la Goddess of Justice et choisissez un bonus. Il peut être changé plus tard.",
  ]),
  r("great-white", 4, "choice", "Whakapanu Island", ["A defence bonus", "Un bonus de défense"], [
    "Kill the Great White One and bring the Shark Fin to Kaimana, then pick 30% more defences or the hybrid defence bonus.",
    "Tuez le Great White One et rapportez le Shark Fin à Kaimana, puis choisissez 30 % de défenses ou le bonus de défense hybride.",
  ]),
  // Act 5
  r("cisterns", 5, "life", "The Cisterns", ["+5% maximum life", "+5 % de vie maximum"], [
    "Finish Restoring the Supply: destroy the Roach Nests on the Waterwheel, then use the Mysterious Vial.",
    "Terminez Restoring the Supply : détruisez les Roach Nests sur la Waterwheel, puis utilisez la Mysterious Vial.",
  ]),
  r("thrax", 5, "points", "The Grand Arena", ["+2 passive points", "+2 points de passif"], [
    "Finish Dear Veronica by killing Thrax, Cyclops of Thrarthus.",
    "Terminez Dear Veronica en tuant Thrax, Cyclops of Thrarthus.",
  ]),
  r("gemcrust-skull", 5, "spirit", "Blighted Crypt", ["+40 Spirit", "+40 d'Esprit"], [
    "Finish The Blighted: destroy the Heart of the Blight, then consume the Gemcrust Skull it leaves.",
    "Terminez The Blighted : détruisez le Heart of the Blight, puis consommez le Gemcrust Skull obtenu.",
  ]),
  r("armando", 5, "points", "Den of Pleasure", ["+2 passive points", "+2 points de passif"], ["Kill Armando, the Showman.", "Tuez Armando, the Showman."]),
  // Act 6
  r("oriana", 6, "points", "Oriana's Dream", ["+2 passive points", "+2 points de passif"], ["Kill Oriana, the Fractured.", "Tuez Oriana, the Fractured."]),
  r("doryani", 6, "points", "The Ziggurat Refuge", ["+2 passive points", "+2 points de passif"], [
    "Once the campaign is done, speak to Doryani.",
    "Une fois la campagne terminée, parlez à Doryani.",
  ]),
];

const ACT1_PLACES = /\b(beach|clearfell|grelwood|grim tangle|ogham|freythorn|devourer|areagne)\b/i;

/** Campaign part a character level falls in, roughly (where leveling guides usually are at that level). */
const partOfLevel = (level: number): CampaignPart => (level < 16 ? 1 : level < 30 ? 2 : level < 44 ? 3 : level < 54 ? 4 : level < 63 ? 5 : 6);

/** Where a step starts: a campaign part, null once past the campaign (maps), undefined when the name says nothing. */
function startOf(name: string): CampaignPart | null | undefined {
  const act = name.match(/\bact\s*(\d)/i);
  if (act) return Math.min(6, Math.max(1, Number(act[1]))) as CampaignPart;
  // Guides written before 1.0 end the campaign with the interludes, which acts 5 and 6 replaced.
  if (/interlude/i.test(name)) return 5;
  if (/\b(maps?|mapping|endgame|optional)\b/i.test(name)) return null;
  if (/end of campaign|late campaign/i.test(name)) return 5;
  if (ACT1_PLACES.test(name)) return 1;
  const level = name.match(/\blevel\s*(\d+)/i) ?? name.match(/^(\d+)\s*\+/);
  if (level) return partOfLevel(Number(level[1]));
  if (/\b(campaign|leveling|default|early)\b/i.test(name)) return 1;
  return undefined;
}

/**
 * Campaign parts each leveling step covers, from the step names of a route ("Act 1", "Act 3+", "Level 6 to 14",
 * "Interludes", "Early Maps"…). A step runs until the next step that starts later; steps past the campaign cover none.
 */
export function stepParts(names: string[]): CampaignPart[][] {
  const starts: (CampaignPart | null)[] = [];
  for (const name of names) {
    const prev = starts.at(-1);
    const s = startOf(name);
    if (prev === null) starts.push(null); // Once in maps, the route does not go back to the campaign.
    else if (s === undefined) starts.push(prev ?? 1);
    else starts.push(s === null ? null : (Math.max(s, prev ?? 1) as CampaignPart));
  }
  return starts.map((s, i) => {
    if (s === null) return [];
    let end: number = 6;
    for (const next of starts.slice(i + 1)) {
      if (next === null) break;
      if (next > s) {
        end = next - 1;
        break;
      }
    }
    return Array.from({ length: end - s + 1 }, (_, k) => (s + k) as CampaignPart);
  });
}

/** Campaign rewards that offer a choice, as set in a build guide's planner (see scripts/choices-from-maxroll.cjs). */
export type ChoiceId = "relics" | "venom" | "tawhoa" | "tasalio" | "ngamahu" | "justice" | "kaimana";

export interface CampaignChoice {
  id: ChoiceId;
  /** The reward of CAMPAIGN_REWARDS it is made at. */
  reward: string;
  part: CampaignPart;
  zone: string;
  name: { en: string; fr: string };
  /** False when the pick is final. */
  swappable: boolean;
  options: Record<string, { en: string; fr: string }>;
}

const o = (en: string, fr: string) => ({ en, fr });

/** In game order. Option wording from Path of Building's Data/QuestRewards.lua and Maxroll's 1.0 list. */
export const CAMPAIGN_CHOICES: CampaignChoice[] = [
  {
    id: "relics", reward: "relics", part: 2, zone: "Valley of the Titans", swappable: true,
    name: o("Clan relics", "Reliques des clans"),
    options: {
      charges: o("30% increased charm charges gained", "30 % de charges de charme gagnées en plus"),
      duration: o("30% increased charm effect duration", "30 % de durée d'effet des charmes en plus"),
    },
  },
  {
    id: "venom", reward: "servi", part: 3, zone: "Venom Crypts", swappable: false,
    name: o("Servi's draught", "Breuvage de Servi"),
    options: {
      stun: o("25% increased stun threshold", "25 % de seuil d'étourdissement en plus"),
      ailment: o("30% increased elemental ailment threshold", "30 % de seuil d'altérations élémentaires en plus"),
      mana: o("25% increased mana regeneration rate", "25 % de régénération de mana en plus"),
    },
  },
  {
    id: "tawhoa", reward: "tattoos", part: 4, zone: "Halls of the Dead", swappable: false,
    name: o("Tawhoa's tattoo", "Tatouage de Tawhoa"),
    options: { dexterity: o("+5 dexterity", "+5 en dextérité"), lightning: o("+5% lightning resistance", "+5 % de résistance à la foudre") },
  },
  {
    id: "tasalio", reward: "tattoos", part: 4, zone: "Halls of the Dead", swappable: false,
    name: o("Tasalio's tattoo", "Tatouage de Tasalio"),
    options: { intelligence: o("+5 intelligence", "+5 en intelligence"), cold: o("+5% cold resistance", "+5 % de résistance au froid") },
  },
  {
    id: "ngamahu", reward: "tattoos", part: 4, zone: "Halls of the Dead", swappable: false,
    name: o("Ngamahu's tattoo", "Tatouage de Ngamahu"),
    options: { strength: o("+5 strength", "+5 en force"), fire: o("+5% fire resistance", "+5 % de résistance au feu") },
  },
  {
    id: "justice", reward: "justice", part: 4, zone: "Abandoned Prison", swappable: true,
    name: o("Goddess of Justice", "Déesse de la Justice"),
    options: {
      life: o("30% increased life recovery from flasks", "30 % de récupération de vie des flacons en plus"),
      mana: o("30% increased mana recovery from flasks", "30 % de récupération de mana des flacons en plus"),
    },
  },
  {
    id: "kaimana", reward: "great-white", part: 4, zone: "Whakapanu Island", swappable: false,
    name: o("Kaimana's medicine", "Remède de Kaimana"),
    options: {
      defences: o("30% increased armour, evasion and energy shield", "30 % d'armure, d'évasion et de bouclier d'énergie en plus"),
      conversion: o(
        "15% of armour also applies to elemental damage, deflection equal to 12% of evasion, 12% faster start of energy shield recharge",
        "15 % de l'armure s'applique aussi aux dégâts élémentaires, déviation égale à 12 % de l'évasion, recharge du bouclier d'énergie 12 % plus tôt",
      ),
    },
  },
];

/** A build's picks: the option at each choice, and the swappable ones it changes once in maps. */
export type CampaignChoices = Partial<Record<ChoiceId, string>> & { maps?: Partial<Record<ChoiceId, string>> };
