import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { label, money, showTime, showVehicle, today } from "@/lib/format";
export const metadata = { title: "Payments" };
export default async function Page({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const me = await need("agent"), admin = me.role === "admin";
  const p = await searchParams, month = /^\d{4}-\d{2}$/.test(p.month ?? "") ? p.month! : today().slice(0, 7);
  const where = "($1 or p.staff_id=$2) and to_char(p.created_at at time zone 'Asia/Colombo','YYYY-MM')=$3", args = [admin, me.id, month];
  const [rows, sums] = await Promise.all([
    q(`select p.*, m.name, m.vehicle_no, s.name staff from payments p join members m on m.id=p.member_id left join staff s on s.id=p.staff_id where ${where} order by p.id desc limit 500`, args),
    q(`select coalesce(s.name,'-') staff, count(*)::int n, sum(amount)::int amount, sum(commission)::int commission from payments p left join staff s on s.id=p.staff_id where ${where} group by 1 order by 3 desc`, args)]);
  return <><div className="headrow"><h1>Payments</h1>{admin && <span className="act" style={{ margin: 0 }}><a className="btn line" href={"/staff/export/payments"}>Download payments</a><a className="btn line" href="/staff/export/members">Download members</a><a className="btn line" href="/staff/export/jobs">Download jobs</a></span>}</div>
    <div className="filters"><form style={{ marginLeft: 0 }}><input type="month" name="month" defaultValue={month} aria-label="Month" /><button className="btn line">Show</button></form></div>
    <div className="box scroll"><h2>By seller</h2>{sums.length ? <table><thead><tr><th>Seller</th><th className="n">Sales</th><th className="n">Amount (Rs)</th><th className="n">Commission (Rs)</th></tr></thead><tbody>{sums.map((s) => <tr key={s.staff}><td>{s.staff}</td><td className="n">{s.n}</td><td className="n">{money(s.amount)}</td><td className="n">{money(s.commission)}</td></tr>)}
      {sums.length > 1 && <tr><td><b>Total</b></td>{(["n", "amount", "commission"] as const).map((k) => <td key={k} className="n"><b>{money(sums.reduce((a, s) => a + s[k], 0))}</b></td>)}</tr>}</tbody></table> : <p className="empty">No payments this month.</p>}</div>
    {rows.length > 0 && <div className="box scroll"><h2>All payments</h2><table><thead><tr><th>When</th><th>Member</th><th>Paid by</th><th>Seller</th><th className="n">Amount (Rs)</th></tr></thead><tbody>{rows.map((r) => <tr key={r.id}><td>{showTime(r.created_at)}</td><td><a href={`/staff/members/${r.member_id}`}>{r.name}</a><small>{showVehicle(r.vehicle_no)}</small></td><td>{label(r.method)}<small>{r.reference}</small></td><td>{r.staff}</td><td className="n">{money(r.amount)}</td></tr>)}</tbody></table></div>}</>;
}
