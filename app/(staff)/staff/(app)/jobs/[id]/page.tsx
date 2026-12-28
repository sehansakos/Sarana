import { notFound } from "next/navigation";
import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import type { Job } from "@/lib/jobs";
import { JOB_STEPS, isOpen, jobCharge, label, money, showPhone, showTime, showVehicle, telLink, waLink } from "@/lib/format";
import { districtById, kmBetween } from "@/lib/districts";
import { getSettings } from "@/lib/settings";
import { baseUrl } from "@/lib/url";
import { ActionButton, ActionForm, CopyLink } from "@/components/staff/form";
import { Field } from "@/components/form";
import { AutoRefresh } from "@/components/small";
import { assign, saveJob, step } from "../../../actions";
export const metadata = { title: "Job" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await need("dispatcher");
  const { id } = await params;
  const [j] = /^\d{1,9}$/.test(id) ? await q<Job & Record<string, any>>("select j.*, p.free_km, p.name_en plan, m.member_no, c.name driver, c.phone driver_phone, c.vehicle_no truck from jobs j left join members m on m.id=j.member_id left join plans p on p.id=m.plan_id left join carriers c on c.id=j.carrier_id where j.id=$1", [id]) : [];
  if (!j) notFound();
  const [s, base, log, free, garages] = await Promise.all([
    getSettings(), baseUrl(), q("select * from job_log where job_id=$1 order by id", [j.id]), q("select * from carriers where status='available'"), q("select * from garages where active and district=$1 order by name", [j.district])]);
  const here = j.lat !== null && j.lng !== null ? { lat: j.lat, lng: j.lng } : districtById(j.district)!;
  const near = free.map((c) => ({ ...c, km: kmBetween(here, districtById(c.district)!) }) as Record<string, any>).sort((a, b) => a.km - b.km);
  const open = isOpen(j.status), next = JOB_STEPS[JOB_STEPS.indexOf(j.status as any) + 1];
  const driverLink = `${base}/si/driver/${j.driver_token}`, track = `${base}/${j.lang}/track/${j.track_token}`;
  const suggest = j.distance_km !== null ? jobCharge(j.distance_km, j.member_id ? j.free_km : null, +s.callout_fee, +s.extra_km_rate) : null;
  return <>
    {open && <AutoRefresh seconds={15} />}
    <div className="headrow"><h1>{j.code} <span className="tag">{showVehicle(j.vehicle_no)}</span></h1><span className={"pill " + j.status}>{label(j.status)}</span></div>
    <div className="split"><div>
      <div className="box"><dl className="facts" style={{ marginTop: 0 }}>
        <div><dt>Customer</dt><dd>{j.name}<br /><a href={telLink(j.phone)}>{showPhone(j.phone)}</a></dd></div>
        <div><dt>Membership</dt><dd>{j.member_id ? <><a href={`/staff/members/${j.member_id}`}>{j.member_no}</a>, {j.plan}, {j.free_km} km free</> : "None"}</dd></div>
        <div><dt>Problem</dt><dd>{label(j.vehicle_type)}: {label(j.problem)}</dd></div>
        <div><dt>Where</dt><dd>{[j.place, districtById(j.district)!.en].filter(Boolean).join(", ")}{j.lat !== null && <><br /><a href={`https://www.google.com/maps/search/?api=1&query=${j.lat},${j.lng}`} target="_blank" rel="noreferrer">Open map</a></>}</dd></div>
      </dl><div className="act"><CopyLink text={track} /><a className="btn line" href={waLink(j.phone, track)} target="_blank" rel="noreferrer">Send tracking link</a></div></div>
      {j.carrier_id && <div className="box"><h2>Carrier</h2><p><b>{j.driver}</b>, {showVehicle(j.truck)}, <a href={telLink(j.driver_phone)}>{showPhone(j.driver_phone)}</a></p>
        {open && <div className="act"><a className="btn dark" href={waLink(j.driver_phone, `Job ${j.code} ${showVehicle(j.vehicle_no)}\n${driverLink}`)} target="_blank" rel="noreferrer">Send job to driver</a><CopyLink text={driverLink} />
          {next && <ActionButton action={step.bind(null, j.id, next)}>Mark {label(next).toLowerCase()}</ActionButton>}</div>}</div>}
      {["new", "assigned", "enroute"].includes(j.status) && <div className="box"><h2>{j.carrier_id ? "Change the carrier" : "Choose a carrier"}</h2>
        {near.length ? <ActionForm key={j.carrier_id ?? 0} action={assign.bind(null, j.id)} submit="Assign"><div className="grid2">
          <Field name="carrier_id" label="Available carriers, nearest first" empty="Select" options={near.map((c) => [String(c.id), `${c.name}, ${districtById(c.district)!.en}, about ${c.km} km`])} hint="Straight-line distance from the carrier's home district." />
          <Field name="eta_min" label="Arrives in (minutes)" inputMode="numeric" /></div></ActionForm> : <p className="empty">No carrier is available. <a href="/staff/carriers">Open the carrier list</a></p>}</div>}
    </div><div>
      <div className="box"><h2>Trip and charge</h2><ActionForm key={String(j.charge) + j.distance_km} action={saveJob.bind(null, j.id)} submit="Save"><div className="grid2">
        <Field name="distance_km" label="Distance carried (km)" inputMode="numeric" defaultValue={j.distance_km ?? ""} optional />
        <Field name="charge" label="Charge (Rs)" inputMode="numeric" defaultValue={j.charge ?? ""} optional hint={suggest !== null ? `Suggested: Rs ${money(suggest)}` : "Save the distance to see a suggestion."} />
        <Field name="destination" label="Take it to" defaultValue={j.destination} wide optional /><Field name="note" label="Note" defaultValue={j.note} area wide optional /></div></ActionForm></div>
      {garages.length > 0 && <div className="box"><h2>Partner garages in {districtById(j.district)!.en}</h2><ul className="log">{garages.map((g) => <li key={g.id}><b>{g.name}</b>, <a href={telLink(g.phone)}>{showPhone(g.phone)}</a><br /><span>{[g.address, g.hours].filter(Boolean).join(", ")}</span></li>)}</ul></div>}
      <div className="box"><h2>History</h2><ul className="log">{log.map((l) => <li key={l.id}>{label(l.status)} <span>{showTime(l.at)}, {l.by_whom}</span></li>)}</ul>
        {open && <div className="act"><ActionButton action={step.bind(null, j.id, "cancelled")} className="btn danger" confirm={`Cancel job ${j.code}?`}>Cancel job</ActionButton></div>}</div>
    </div></div>
  </>;
}
