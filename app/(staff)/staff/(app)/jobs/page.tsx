import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { label, showPhone, showTime, showVehicle } from "@/lib/format";
import { districtById } from "@/lib/districts";
import { AutoRefresh } from "@/components/small";
import { JobBell } from "@/components/staff/form";
export const metadata = { title: "Jobs" };
export default async function Page({ searchParams }: { searchParams: Promise<{ show?: string; q?: string }> }) {
  await need("dispatcher");
  const { show, q: find = "" } = await searchParams, past = show === "past";
  const like = "%" + find.replace(/[%_\\]/g, "").replace(/[\s-]/g, "") + "%";
  const [rows, [info]] = await Promise.all([
    q(`select j.*, c.name driver from jobs j left join carriers c on c.id=j.carrier_id where (j.status in ('done','cancelled')) = $1 and ($2 = '%%' or j.vehicle_no ilike $2 or j.phone like $2 or j.code ilike $2)
       order by ${past ? "j.id desc" : "(j.status='new') desc, j.id"} limit 200`, [past, like]),
    q("select coalesce(max(id),0)::int latest, count(*) filter (where status='new')::int waiting from jobs"),
  ]);
  return <>
    <AutoRefresh seconds={10} /><JobBell latest={info.latest} waiting={info.waiting} />
    <div className="headrow"><h1>Jobs</h1><a className="btn dark" href="/staff/jobs/new">Add a phone call</a></div>
    <div className="filters"><a href="/staff/jobs" aria-current={past ? undefined : "page"}>Open</a><a href="/staff/jobs?show=past" aria-current={past ? "page" : undefined}>Finished</a>
      <form>{past && <input type="hidden" name="show" value="past" />}<input name="q" defaultValue={find} placeholder="Vehicle, phone or job" aria-label="Search jobs" /><button className="btn line">Search</button></form></div>
    <div className="box scroll">{rows.length ? <table><thead><tr><th>Job</th><th>Status</th><th>Customer</th><th>Vehicle</th><th>Where</th><th>Carrier</th></tr></thead><tbody>
      {rows.map((j) => <tr key={j.id}><td><a href={`/staff/jobs/${j.id}`}><b>{j.code}</b></a><small>{showTime(j.created_at)}</small></td><td><span className={"pill " + j.status}>{label(j.status)}</span></td><td>{j.name}<small>{showPhone(j.phone)}</small></td><td>{showVehicle(j.vehicle_no)}<small>{j.member_id ? "Member" : "Not a member"}</small></td><td>{districtById(j.district)?.en}<small>{j.place}</small></td><td>{j.driver ?? "-"}</td></tr>)}
    </tbody></table> : <p className="empty">{past ? "No finished jobs found." : "No open jobs. This page checks for new ones every 10 seconds."}</p>}</div>
  </>;
}
