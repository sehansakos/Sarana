import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { showDate, showPhone, showVehicle, today } from "@/lib/format";
export const metadata = { title: "Members" };
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const me = await need("agent", "dispatcher");
  const { q: find = "" } = await searchParams, word = find.replace(/[%_\\]/g, "").trim();
  const rows = await q(`select m.*, p.name_en plan, s.name agent from members m join plans p on p.id=m.plan_id left join staff s on s.id=m.agent_id
    where ($1 <> 'agent' or m.agent_id=$2) and ($3 = '' or m.name ilike '%'||$3||'%' or m.member_no ilike $3 or m.vehicle_no ilike '%'||$4||'%' or m.phone like '%'||$4||'%') order by m.id desc limit 200`, [me.role, me.id, word, word.replace(/[\s-]/g, "")]);
  const now = today(), state = (m: any) => (m.cancelled ? "cancelled" : m.ends_on < now ? "expired" : m.starts_on > now ? "future" : "active");
  return <><div className="headrow"><h1>Members</h1>{me.role !== "dispatcher" && <a className="btn dark" href="/staff/members/new">Register a member</a>}</div>
    <div className="filters"><form style={{ marginLeft: 0 }}><input name="q" defaultValue={find} placeholder="Name, vehicle, phone or number" aria-label="Search members" /><button className="btn line">Search</button></form></div>
    <div className="box scroll">{rows.length ? <table><thead><tr><th>Member</th><th>Vehicle</th><th>Plan</th><th>Status</th><th>Sold by</th></tr></thead><tbody>
      {rows.map((m) => <tr key={m.id}><td><a href={`/staff/members/${m.id}`}><b>{m.name}</b></a><small>{m.member_no}, {showPhone(m.phone)}</small></td><td>{showVehicle(m.vehicle_no)}<small>{[m.make, m.model].join(" ")}</small></td><td>{m.plan}</td><td><span className={"pill " + state(m)}>{state(m) === "future" ? "Starts soon" : state(m)[0].toUpperCase() + state(m).slice(1)}</span><small>to {showDate(m.ends_on)}</small></td><td>{m.agent ?? "-"}</td></tr>)}
    </tbody></table> : <p className="empty">No members found.</p>}</div></>;
}
