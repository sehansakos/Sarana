import { pick, type Lang } from "@/lib/i18n";
import { showDate } from "@/lib/format";
export type Event = { id: number; event_date: string; image_url: string } & Record<string, any>;
export const News = ({ events, lang }: { events: Event[]; lang: Lang }) => (
  <div className="news">{events.map((e) => (
    <a key={e.id} href={`/${lang}/events/${e.id}`}>
      {e.image_url && <img src={e.image_url} alt="" loading="lazy" />}
      <time dateTime={e.event_date}>{showDate(e.event_date, lang)}</time><h3>{pick(e, "title", lang)}</h3>
    </a>))}
  </div>
);
