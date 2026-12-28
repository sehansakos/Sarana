import { currentStaff } from "@/lib/auth";
import { q } from "@/lib/db";
import { today } from "@/lib/format";
const SQL: Record<string, string> = {
  members: "select member_no, name, phone, email, district, address, vehicle_no, vehicle_type, make, model, year, plan_id, starts_on, ends_on, cancelled from members order by id",
  payments: "select to_char(p.created_at at time zone 'Asia/Colombo','YYYY-MM-DD HH24:MI') paid_at, m.member_no, m.name, p.plan_id, p.amount, p.method, p.reference, s.name seller, p.commission from payments p join members m on m.id=p.member_id left join staff s on s.id=p.staff_id order by p.id",
  jobs: "select code, to_char(j.created_at at time zone 'Asia/Colombo','YYYY-MM-DD HH24:MI') created_at, j.name, j.phone, j.vehicle_no, j.district, place, problem, destination, j.status, c.name carrier, distance_km, charge, (member_id is not null) member from jobs j left join carriers c on c.id=j.carrier_id order by j.id",
};
// A leading apostrophe stops a spreadsheet from running customer text as a formula.
const cell = (v: unknown) => { let s = v === null ? "" : String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
export async function GET(_: Request, { params }: { params: Promise<{ what: string }> }) {
  if ((await currentStaff())?.role !== "admin") return new Response("Not allowed", { status: 403 });
  const { what } = await params;
  if (!Object.hasOwn(SQL, what)) return new Response("Not found", { status: 404 });
  const rows = await q(SQL[what]);
  const csv = rows.length ? [Object.keys(rows[0]).join(","), ...rows.map((r) => Object.values(r).map(cell).join(","))].join("\r\n") : "No records";
  return new Response("\ufeff" + csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${what}-${today()}.csv"`, "Cache-Control": "no-store" } });
}
