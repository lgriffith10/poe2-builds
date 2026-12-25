import "server-only";
import craftJson from "../../public/data/craft.json";
import implicitsJson from "@/data/generated/base-implicits.json";
import { AffixFinder } from "./affix";
import { Crafter, type CraftData } from "./craft";
import { bases } from "./data";
import type { BaseItem } from "./types";

/** The crafting data, shared by the pages rendered on the server. */
export const crafter = new Crafter(craftJson as unknown as CraftData);
export const affixes = new AffixFinder(crafter);

export const baseImplicits = (b: BaseItem): string[] => (implicitsJson as Record<string, string[]>)[b.id] ?? [];

const byId = new Map(bases.map((b) => [b.id, b]));
/**
 * Runeforged and Runemastered versions roll exactly the modifiers of their plain base: they share its page
 * (three have no plain base and keep their own).
 */
const plainId = (id: string) => {
  const plain = id.replace(/^rune(forged|mastered)-/, "");
  return byId.has(plain) ? plain : id;
};
export const basePages: BaseItem[] = bases.filter((b) => plainId(b.id) === b.id);
export const getBasePage = (slug: string) => basePages.find((b) => b.id === slug);
export const basePath = (b: BaseItem) => `/database/bases/${plainId(b.id)}`;
export const baseVariants = (b: BaseItem) => bases.filter((x) => x !== b && plainId(x.id) === b.id);
