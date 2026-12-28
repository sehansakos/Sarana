import { notFound } from "next/navigation";
import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { CARRIER_TYPES } from "@/lib/format";
import { ActionForm } from "@/components/staff/form";
import { Field } from "@/components/form";
import { districtOptions, opts } from "@/components/staff/fields";
import { saveCarrier } from "../../../actions";
export const metadata = { title: "Carrier" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await need("dispatcher");
  const { id } = await params, isNew = id === "new";
  const [c] = isNew ? [{} as any] : /^\d{1,9}$/.test(id) ? await q("select * from carriers where id=$1", [id]) : [];
  if (!c) notFound();
  return <><h1 style={{ marginBottom: "1.2rem" }}>{isNew ? "Add a carrier" : c.name}</h1><div className="box"><ActionForm action={saveCarrier.bind(null, c.id ?? null)} submit="Save"><div className="grid3">
    <Field name="name" label="Driver or business name" defaultValue={c.name} hint="Customers see this name." /><Field name="phone" label="Phone" type="tel" defaultValue={c.phone} hint="Customers call this number during a job." /><Field name="vehicle_no" label="Truck number" defaultValue={c.vehicle_no} />
    <Field name="type" label="Type" options={opts(CARRIER_TYPES)} empty="Select" defaultValue={c.type} /><Field name="capacity" label="Capacity (kg)" defaultValue={c.capacity} optional /><Field name="district" label="Home district" options={districtOptions} empty="Select" defaultValue={c.district} />
    <Field name="areas" label="Areas covered" defaultValue={c.areas} wide optional /></div></ActionForm></div></>;
}
