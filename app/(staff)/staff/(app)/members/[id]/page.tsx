import { notFound } from "next/navigation";
import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { label, money, showDate, showTime, showVehicle, today, waLink } from "@/lib/format";
import { getPlans, getSettings } from "@/lib/settings";
import { baseUrl } from "@/lib/url";
import { ActionButton, ActionForm, CopyLink } from "@/components/staff/form";
import { PayFields, PersonFields, VehicleFields } from "@/components/staff/fields";
import { cancelMember, deletePayment, renewMember, saveMember } from "../../../actions";
export const metadata = { title: "Member" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const me = await need("agent", "dispatcher");
  const { id } = await params;
  const [m] = /^\d{1,9}$/.test(id) ? await q("select m.*, p.name_en plan from members m join plans p on p.id=m.plan_id where m.id=$1 and ($2 <> 'agent' or agent_id=$3)", [id, me.role, me.id]) : [];
  if (!m) notFound();
  const [pays, jobs, plans, base, s] = await Promise.all([q("select p.*, s.name staff from payments p left join staff s on s.id=p.staff_id where member_id=$1 order by p.id desc", [m.id]), q("select id, code, status, created_at from jobs where member_id=$1 order by id desc limit 30", [m.id]), getPlans(), baseUrl(), getSettings()]);
  const card = `${base}/${m.lang}/card/${m.card_token}`, admin = me.role === "admin", edit = me.role !== "dispatcher", now = today();
  const state = m.cancelled ? "cancelled" : m.ends_on < now ? "expired" : m.starts_on > now ? "future" : "active";
  return <><div className="headrow"><h1>{m.name} <span className="tag">{showVehicle(m.vehicle_no)}</span></h1><span className={"pill " + state}>{state === "future" ? "Starts soon" : label(state)}</span></div>
    <div className="split"><div>
      <div className="box"><p><b>{m.member_no}</b>, {m.plan}, {showDate(m.starts_on)} to {showDate(m.ends_on)}</p>
        {!m.cancelled && <div className="act"><a className="btn dark" href={waLink(m.phone, `${s.brand_en}: ${card}`)} target="_blank" rel="noreferrer">Send card on WhatsApp</a><a className="btn line" href={card} target="_blank">Open card</a><CopyLink text={card} /></div>}</div>
      {edit && <div className="box"><h2>Details</h2><ActionForm action={saveMember.bind(null, m.id)} submit="Save"><div className="grid2"><PersonFields v={m} /><VehicleFields v={m} /></div></ActionForm></div>}
    </div><div>
      {edit && !m.cancelled && <div className="box"><h2>Renew for a year</h2><ActionForm key={m.ends_on} action={renewMember.bind(null, m.id)} submit="Renew and record payment"><div className="stack" style={{ marginTop: 0 }}><PayFields plans={plans} plan={m.plan_id} /></div></ActionForm></div>}
      {edit && <div className="box"><h2>Payments</h2><ul className="log">{pays.map((p) => <li key={p.id}>Rs {money(p.amount)}, {label(p.method)}{p.reference && `, ${p.reference}`}<br /><span>{showTime(p.created_at)}, {p.staff}</span>{admin && <> <ActionButton action={deletePayment.bind(null, p.id)} className="link" confirm="Delete this payment record? Use this only for a mistake. It does not change the membership dates.">Delete</ActionButton></>}</li>)}</ul></div>}
      <div className="box"><h2>Carrier trips</h2>{jobs.length ? <ul className="log">{jobs.map((j) => <li key={j.id}>{edit && !admin ? j.code : <a href={`/staff/jobs/${j.id}`}>{j.code}</a>} <span>{label(j.status)}, {showTime(j.created_at)}</span></li>)}</ul> : <p className="empty">None yet.</p>}</div>
      {admin && !m.cancelled && <div className="box"><ActionButton action={cancelMember.bind(null, m.id)} className="btn danger" confirm="Cancel this membership? This cannot be undone.">Cancel membership</ActionButton></div>}
    </div></div></>;
}
