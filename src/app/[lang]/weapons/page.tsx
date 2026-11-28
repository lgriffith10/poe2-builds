import { permanentRedirect } from "next/navigation";
import { localePath } from "@/i18n/config";
import { resolveLang } from "@/i18n/server";

// The weapon DPS comparator became the item comparator (weapons are compared there with their DPS).
export default async function WeaponsPage({ params }: PageProps<"/[lang]/weapons">) {
  permanentRedirect(localePath(await resolveLang(params), "/items"));
}
