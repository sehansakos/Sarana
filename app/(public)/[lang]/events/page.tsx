import type { Metadata } from "next";
import { publicPage } from "@/lib/page";
import { q } from "@/lib/db";
import { News, type Event } from "@/components/news";
type P = { params: Promise<{ lang: string }> };
export const generateMetadata = async ({ params }: P): Promise<Metadata> => ({ title: (await publicPage(params)).t.events.title });
export default async function Page({ params }: P) {
  const { lang, t } = await publicPage(params);
  const events = await q<Event>("select * from events where published order by event_date desc limit 60");
  return <div className="page"><div className="wrap"><h1>{t.events.title}</h1>{events.length ? <News events={events} lang={lang} /> : <p className="lead">{t.events.none}</p>}</div></div>;
}
