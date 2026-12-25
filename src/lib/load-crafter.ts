import { Crafter, type CraftData } from "./craft";

let loading: Promise<Crafter> | null = null;
/** The crafting data, downloaded once for the whole visit. */
export const loadCrafter = () =>
  (loading ??= fetch("/data/craft.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((d: CraftData) => new Crafter(d))
    .catch((e) => {
      loading = null;
      throw e;
    }));
