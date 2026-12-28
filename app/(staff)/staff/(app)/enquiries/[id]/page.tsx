import { notFound } from "next/navigation";
import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { label, showPhone, showTime, showVehicle, telLink, waLink } from "@/lib/format";
import { districtById } from "@/lib/districts";
import { ActionButton, ActionForm } from "@/components/staff/form";
import { Field } from "@/components/form";
import { opts } from "@/components/staff/fields";
import { acceptEnquiry, saveEnquiry } from "../../../actions";
export const metadata = { title: "Enquiry" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const me = await need("agent", "dispatcher");
  const { id } = await params;
  const [e] = /^\d{1,9}$/.test(id) ? await q("select * from enquiries where id=$1 and ($2='admin' or ($2='agent' and kind='member' and (handled_by is null or handled_by=$3)) or ($2='dispatcher' and kind<>'member'))", [id, me.role, me.id]) : [];
  if (!e) notFound();
  return <><div className="headrow"><h1>R{e.id}: {e.name}</h1><span className={"pill " + e.status}>{label(e.status)}</span></div>
    <div className="split"><div className="box"><dl className="facts" style={{ marginTop: 0 }}>
      <div><dt>Phone</dt><dd><a href={telLink(e.phone)}>{showPhone(e.phone)}</a>, <a href={waLink(e.phone, "")} target="_blank" rel="noreferrer">WhatsApp</a></dd></div><div><dt>Received</dt><dd>{showTime(e.created_at)}</dd></div>
      <div><dt>District</dt><dd>{districtById(e.district)?.en}</dd></div><div><dt>Address</dt><dd>{e.address || "-"}</dd></div><div><dt>Email</dt><dd>{e.email || "-"}</dd></div>
      {Object.entries<string>(e.details).filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{label(k)}</dt><dd>{k === "vehicle_no" ? showVehicle(v) : k.endsWith("_type") ? label(v) : v}</dd></div>)}
    </dl>{e.status !== "converted" && <div className="act">{e.kind === "member" ? <a className="btn dark" href={`/staff/members/new?enquiry=${e.id}`}>Register this member</a> : <ActionButton action={acceptEnquiry.bind(null, e.id)} className="btn dark">Add as a {e.kind}</ActionButton>}</div>}</div>
    <div className="box"><h2>Follow up</h2><ActionForm key={e.status} action={saveEnquiry.bind(null, e.id)} submit="Save"><Field name="status" label="Status" options={opts(["new", "contacted", "converted", "closed"])} defaultValue={e.status} /><br /><Field name="note" label="Note" area defaultValue={e.note} optional /></ActionForm></div></div></>;
}
