import { notFound } from "next/navigation";
import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { ActionForm } from "@/components/staff/form";
import { Field } from "@/components/form";
import { YES_NO, districtOptions } from "@/components/staff/fields";
import { saveGarage } from "../../../actions";
export const metadata = { title: "Garage" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await need("dispatcher");
  const { id } = await params, isNew = id === "new";
  const [g] = isNew ? [{ active: true } as any] : /^\d{1,9}$/.test(id) ? await q("select * from garages where id=$1", [id]) : [];
  if (!g) notFound();
  return <><h1 style={{ marginBottom: "1.2rem" }}>{isNew ? "Add a garage" : g.name}</h1><div className="box"><ActionForm action={saveGarage.bind(null, g.id ?? null)} submit="Save"><div className="grid3">
    <Field name="name" label="Garage name" defaultValue={g.name} /><Field name="contact" label="Contact person" defaultValue={g.contact} optional /><Field name="phone" label="Phone" type="tel" defaultValue={g.phone} />
    <Field name="district" label="District" options={districtOptions} empty="Select" defaultValue={g.district} /><Field name="address" label="Address" defaultValue={g.address} optional /><Field name="hours" label="Opening hours" defaultValue={g.hours} optional />
    <Field name="services" label="Services" defaultValue={g.services} optional /><Field name="active" label="Active partner" options={YES_NO} defaultValue={g.active ? "yes" : "no"} /></div></ActionForm></div></>;
}
