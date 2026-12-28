import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { addDays, money, showDate, showPhone, showVehicle, today, waLink } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { PLACEHOLDER_HOTLINE } from "@/config/site";

export default async function Page() {
  const me = await need("agent", "dispatcher");
  const s = await getSettings(), now = today(), agent = me.role === "agent";
  const mine = "($1 or agent_id = $2)", who = [!agent, me.id];
  const [[jobs], [enq], [mem], [pay], due] = await Promise.all([
    q("select count(*) filter (where status='new')::int waiting, count(*) filter (where status not in ('done','cancelled'))::int open from jobs"),
    q("select count(*)::int n from enquiries where status='new' and ($1 = 'admin' or (kind='member') = ($1 = 'agent'))", [me.role]),
    q(`select count(*)::int n from members where ${mine} and not cancelled and ends_on >= $3`, [...who, now]),
    q("select coalesce(sum(amount),0)::int total, coalesce(sum(commission),0)::int commission from payments where ($1 or staff_id = $2) and to_char(created_at at time zone 'Asia/Colombo','YYYY-MM') = $3", [...who, now.slice(0, 7)]),
    q(`select id, name, phone, vehicle_no, ends_on from members where ${mine} and not cancelled and ends_on between $3 and $4 order by ends_on limit 50`, [...who, addDays(now, -14), addDays(now, 30)]),
  ]);
  return <>
    <h1 style={{ marginBottom: "1.2rem" }}>Overview</h1>
    {s.hotline === PLACEHOLDER_HOTLINE && <p className="warn">The website still shows a sample hotline number. {me.role === "admin" ? <a href="/staff/settings">Set your real number in Settings</a> : "Ask an admin to set the real number."}</p>}
    <div className="figs">
      {!agent && <a href="/staff/jobs"><b>{jobs.waiting}</b><span>jobs waiting for a carrier</span></a>}
      {!agent && <a href="/staff/jobs"><b>{jobs.open}</b><span>jobs open</span></a>}
      <a href="/staff/enquiries"><b>{enq.n}</b><span>new enquiries</span></a>
      <a href="/staff/members"><b>{mem.n}</b><span>{agent ? "your active members" : "active members"}</span></a>
      {me.role !== "dispatcher" && <a href="/staff/payments"><b>Rs {money(pay.total)}</b><span>membership sales this month</span></a>}
      {agent && <div><b>Rs {money(pay.commission)}</b><span>your commission this month</span></div>}
    </div>
    <div className="box"><h2>Renewals due</h2>
      {due.length ? <div className="scroll"><table><thead><tr><th>Member</th><th>Vehicle</th><th>Ends</th><th /></tr></thead><tbody>
        {due.map((m) => <tr key={m.id}><td><a href={`/staff/members/${m.id}`}>{m.name}</a><small>{showPhone(m.phone)}</small></td><td>{showVehicle(m.vehicle_no)}</td><td>{showDate(m.ends_on)}</td>
          <td><a href={waLink(m.phone, `${s.brand_en}: membership for ${showVehicle(m.vehicle_no)} ${m.ends_on < now ? "ended" : "ends"} on ${showDate(m.ends_on)}. Would you like to renew it?`)} target="_blank" rel="noreferrer">Remind on WhatsApp</a></td></tr>)}
      </tbody></table></div> : <p className="empty">No membership ends in the next 30 days.</p>}
    </div>
  </>;
}
