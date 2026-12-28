import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { label } from "@/lib/format";
export const metadata = { title: "Team" };
export default async function Page() {
  await need();
  const rows = await q("select id, name, email, role, commission_pct, active from staff order by active desc, role, name");
  return <><div className="headrow"><h1>Team</h1><a className="btn dark" href="/staff/team/new">Add a person</a></div><div className="box scroll"><table><thead><tr><th>Name</th><th>Role</th><th className="n">Commission</th><th>Can sign in</th></tr></thead><tbody>{rows.map((s) => <tr key={s.id}><td><a href={`/staff/team/${s.id}`}><b>{s.name}</b></a><small>{s.email}</small></td><td>{label(s.role)}</td><td className="n">{Number(s.commission_pct)}%</td><td>{s.active ? "Yes" : "No"}</td></tr>)}</tbody></table></div></>;
}
