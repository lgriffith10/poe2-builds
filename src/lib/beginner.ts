// Builds recommended to players new to the game: easy to play (few buttons, no long boss setup), cheap to gear
// (low budget, few or no uniques) and solid from league start. Picked by hand among the Maxroll guides rated
// "easy" (complexity ≤ 2) with a low budget, keeping those whose rotations stay short; the ladder builds rated easy
// are left out because their gear is the expensive gear of top characters.

export interface BeginnerPick {
  slug: string;
  why: { en: string; fr: string };
}

export const BEGINNER_PICKS: BeginnerPick[] = [
  {
    slug: "shield-wall-warbringer",
    why: {
      en: "One attack and two war cries: shout, slam the shield, repeat. It plays the same from the first act to maps, and needs a single unique late in the endgame.",
      fr: "Une attaque et deux cris de guerre : on crie, on frappe avec le bouclier, on recommence. Il se joue pareil du premier acte aux maps et ne demande qu'un seul unique, tard en endgame.",
    },
  },
  {
    slug: "explosive-grenade-tactician",
    why: {
      en: "You throw grenades and let them explode, for huge area damage and very high boss damage. Its source calls it beginner-friendly, and it gears itself from what drops.",
      fr: "Vous lancez des grenades et les laissez exploser : énormes dégâts de zone et très gros dégâts sur les boss. Sa source le conseille aux débutants, et il s'équipe avec ce qui tombe.",
    },
  },
  {
    slug: "permafrost-bolt-witchhunter",
    why: {
      en: "No unique before the late endgame: every piece is a rare you can find or buy cheaply. The same skills from level 1, two buttons to clear, four against bosses.",
      fr: "Aucun unique avant la fin de l'endgame : chaque pièce est un rare que l'on trouve ou achète pour pas cher. Les mêmes compétences dès le niveau 1, deux touches pour nettoyer, quatre contre les boss.",
    },
  },
];

const SLUGS = new Set(BEGINNER_PICKS.map((p) => p.slug));
export const isBeginnerPick = (slug: string) => SLUGS.has(slug);
