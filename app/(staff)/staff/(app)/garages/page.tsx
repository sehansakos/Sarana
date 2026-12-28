import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { showPhone, telLink } from "@/lib/format";
import { districtById } from "@/lib/districts";
export const metadata = { title: "Garages" };
export default async function Page() {
  await need("dispatcher");
  const rows = await q("select * from garages order by active desc, district, name");
  return <><div className="headrow"><h1>Garages</h1><a className="btn dark" href="/staff/garages/new">Add a garage</a></div>
    <div className="box scroll">{rows.length ? <table><thead><tr><th>Garage</th><th>District</th><th>Services</th><th>Hours</th><th>Status</th></tr></thead><tbody>
      {rows.map((g) => <tr key={g.id}><td><a href={`/staff/garages/${g.id}`}><b>{g.name}</b></a><small><a href={telLink(g.phone)}>{showPhone(g.phone)}</a> {g.contact}</small></td><td>{districtById(g.district)?.en}<small>{g.address}</small></td><td>{g.services}</td><td>{g.hours}</td><td><span className={"pill " + (g.active ? "active" : "disabled")}>{g.active ? "Partner" : "Hidden"}</span></td></tr>)}
    </tbody></table> : <p className="empty">No garages yet. Accept a garage enquiry or add one.</p>}</div></>;
}
