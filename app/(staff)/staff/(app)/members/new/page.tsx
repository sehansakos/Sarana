import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { getPlans } from "@/lib/settings";
import { ActionForm } from "@/components/staff/form";
import { PayFields, PersonFields, VehicleFields } from "@/components/staff/fields";
import { addMember } from "../../../actions";
export const metadata = { title: "New member" };
export default async function Page({ searchParams }: { searchParams: Promise<{ enquiry?: string }> }) {
  const me = await need("agent");
  const { enquiry = "" } = await searchParams;
  const [e] = /^\d{1,9}$/.test(enquiry) ? await q("select * from enquiries where id=$1 and kind='member' and ($2 or handled_by is null or handled_by=$3)", [enquiry, me.role === "admin", me.id]) : [];
  const v = e ? { ...e, ...e.details } : {};
  return <><h1 style={{ marginBottom: "1.2rem" }}>Register a member</h1><div className="box"><ActionForm action={addMember.bind(null, e?.id ?? null)} submit="Register and record payment"><div className="grid3">
    <h3>Owner</h3><PersonFields v={v} /><h3>Vehicle</h3><VehicleFields v={v} /><h3>Payment received</h3><PayFields plans={await getPlans()} plan={v.plan} />
  </div></ActionForm></div></>;
}
