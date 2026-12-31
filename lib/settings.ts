import { cache } from "react";
import { DEFAULT_SETTINGS, DEFAULT_PLANS, type Settings } from "@/config/site";
import { q } from "./db";

export type Plan = (typeof DEFAULT_PLANS)[number] & { active: boolean };
let lastSettings: Settings | null = null;
let lastPlans: Plan[] | null = null;

// If the database is unreachable the public pages still open and show the hotline.
export const getSettings = cache(async (): Promise<Settings> => {
  try {
    const rows = await q<{ key: string; value: string }>("select key, value from settings");
    lastSettings = { ...DEFAULT_SETTINGS, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) };
  } catch (e) {
    console.error("settings not loaded:", e);
  }
  return lastSettings ?? DEFAULT_SETTINGS;
});

export const getPlans = cache(async (): Promise<Plan[]> => {
  try {
    lastPlans = await q<Plan>("select * from plans where active order by sort, price");
  } catch (e) {
    console.error("plans not loaded:", e);
  }
  return lastPlans ?? DEFAULT_PLANS.filter((p) => p.active);
});
