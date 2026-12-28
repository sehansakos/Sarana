import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { label, showPhone, showTime } from "@/lib/format";
import { districtById } from "@/lib/districts";
export const metadata = { title: "Enquiries" };
const TABS = ["new", "contacted", "converted", "closed"];
export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const me = await need("agent", "dispatcher");
  const p = await searchParams, status = TABS.includes(p.status ?? "") ? p.status! : "new";
  const rows = await q(`select e.*, s.name handler from enquiries e left join staff s on s.id=e.handled_by where e.status=$1 and ($2='admin' or ($2='agent' and e.kind='member' and (handled_by is null or handled_by=$3)) or ($2='dispatcher' and e.kind<>'member')) order by e.id desc limit 200`, [status, me.role, me.id]);
  return <><h1 style={{ marginBottom: "1.2rem" }}>Enquiries</h1>
    <div className="filters">{TABS.map((t) => <a key={t} href={"?status=" + t} aria-current={t === status ? "page" : undefined}>{label(t)}</a>)}</div>
    <div className="box scroll">{rows.length ? <table><thead><tr><th>Ref</th><th>For</th><th>Name</th><th>District</th><th>Handled by</th></tr></thead><tbody>
      {rows.map((e) => <tr key={e.id}><td><a href={`/staff/enquiries/${e.id}`}><b>R{e.id}</b></a><small>{showTime(e.created_at)}</small></td><td>{label(e.kind)}</td><td>{e.name}<small>{showPhone(e.phone)}</small></td><td>{districtById(e.district)?.en}</td><td>{e.handler ?? "-"}</td></tr>)}
    </tbody></table> : <p className="empty">Nothing here.</p>}</div></>;
}
