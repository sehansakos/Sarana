import type { MetadataRoute } from "next";
import { LANGS } from "@/lib/i18n";
export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.SITE_URL || "http://localhost:3000";
  return ["", "/help", "/events", "/terms", "/privacy"].flatMap((p) => LANGS.map((l) => ({
    url: `${site}/${l}${p}`, alternates: { languages: Object.fromEntries(LANGS.map((x) => [x, `${site}/${x}${p}`])) },
  })));
}
