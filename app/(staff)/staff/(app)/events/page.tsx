import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { showDate } from "@/lib/format";
import { pick } from "@/lib/i18n";
export const metadata = { title: "News" };
export default async function Page() {
  await need();
  const rows = await q("select * from events order by event_date desc");
  return <><div className="headrow"><h1>News</h1><a className="btn dark" href="/staff/events/new">Write news</a></div><div className="box scroll">{rows.length ? <table><thead><tr><th>Title</th><th>Date</th><th>On the website</th></tr></thead><tbody>{rows.map((e) => <tr key={e.id}><td><a href={`/staff/events/${e.id}`}>{pick(e, "title", "en")}</a></td><td>{showDate(e.event_date)}</td><td>{e.published ? "Yes" : "No"}</td></tr>)}</tbody></table> : <p className="empty">No news yet. The news section stays hidden on the home page until you publish something.</p>}</div></>;
}
