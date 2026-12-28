import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publicPage } from "@/lib/page";
import { pick } from "@/lib/i18n";
import { q } from "@/lib/db";
import { showDate } from "@/lib/format";
import type { Event } from "@/components/news";
type P = { params: Promise<{ lang: string; id: string }> };
async function load(id: string) {
  const [e] = /^\d{1,9}$/.test(id) ? await q<Event>("select * from events where id = $1 and published", [id]) : [];
  return e ?? notFound();
}
export const generateMetadata = async ({ params }: P): Promise<Metadata> => { const { lang } = await publicPage(params); return { title: pick(await load((await params).id), "title", lang) }; };
export default async function Page({ params }: P) {
  const { lang, t } = await publicPage(params);
  const e = await load((await params).id);
  return <div className="page"><article className="wrap"><div className="story">
    <p style={{ marginTop: 0 }}><a href={`/${lang}/events`}>{t.events.back}</a></p>
    <h1>{pick(e, "title", lang)}</h1><time dateTime={e.event_date}>{showDate(e.event_date, lang)}</time>
    {e.image_url && <img src={e.image_url} alt="" />}<p>{pick(e, "body", lang)}</p>
  </div></article></div>;
}
