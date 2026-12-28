import { notFound } from "next/navigation";
import { dict, isLang } from "./i18n";
import { DISTRICTS } from "./districts";
import { getSettings } from "./settings";

/** What every public page needs: language, words and contact settings. */
export async function publicPage(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return { lang, t: dict[lang], s: await getSettings(), districts: DISTRICTS.map((d) => [d.id, d[lang]] as [string, string]).sort((a, b) => a[1].localeCompare(b[1], lang)) };
}
