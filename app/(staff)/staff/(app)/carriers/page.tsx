import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { label, showPhone, showVehicle, telLink } from "@/lib/format";
import { districtById } from "@/lib/districts";
import { ActionButton } from "@/components/staff/form";
import { setCarrier } from "../../actions";
export const metadata = { title: "Carriers" };
export default async function Page() {
  await need("dispatcher");
  const rows = await q("select * from carriers order by array_position(array['available','busy','offline','disabled'], status), district, name");
  return <><div className="headrow"><h1>Carriers</h1><a className="btn dark" href="/staff/carriers/new">Add a carrier</a></div>
    <div className="box scroll">{rows.length ? <table><thead><tr><th>Carrier</th><th>Truck</th><th>District</th><th>Status</th><th>Change</th></tr></thead><tbody>
      {rows.map((c) => <tr key={c.id}><td><a href={`/staff/carriers/${c.id}`}><b>{c.name}</b></a><small><a href={telLink(c.phone)}>{showPhone(c.phone)}</a></small></td><td>{showVehicle(c.vehicle_no)}<small>{label(c.type)}</small></td><td>{districtById(c.district)?.en}<small>{c.areas}</small></td><td><span className={"pill " + c.status}>{label(c.status)}</span></td>
        <td>{c.status === "busy" ? "On a job" : <span style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>{c.status !== "available" && <ActionButton action={setCarrier.bind(null, c.id, "available")}>Set available</ActionButton>}{c.status !== "offline" && <ActionButton action={setCarrier.bind(null, c.id, "offline")}>Set offline</ActionButton>}{c.status === "offline" && <ActionButton action={setCarrier.bind(null, c.id, "disabled")} confirm="Disable this carrier? It is hidden from the website and cannot get jobs.">Disable</ActionButton>}</span>}</td></tr>)}
    </tbody></table> : <p className="empty">No carriers yet. Accept a carrier enquiry or add one.</p>}</div></>;
}
