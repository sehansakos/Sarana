import { notFound } from "next/navigation";
import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { ActionForm } from "@/components/staff/form";
import { Field } from "@/components/form";
import { YES_NO } from "@/components/staff/fields";
import { saveStaff } from "../../../actions";
export const metadata = { title: "Team member" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await need();
  const { id } = await params, isNew = id === "new";
  const [s] = isNew ? [{ active: true, commission_pct: 0 } as any] : /^\d{1,9}$/.test(id) ? await q("select id, name, email, phone, role, commission_pct, active from staff where id=$1", [id]) : [];
  if (!s) notFound();
  return <><h1 style={{ marginBottom: "1.2rem" }}>{isNew ? "Add a person" : s.name}</h1><div className="box"><ActionForm action={saveStaff.bind(null, s.id ?? null)} submit="Save"><div className="grid3">
    <Field name="name" label="Name" defaultValue={s.name} /><Field name="email" label="Email" type="email" defaultValue={s.email} /><Field name="phone" label="Phone" type="tel" defaultValue={s.phone} optional />
    <Field name="role" label="Role" options={[["agent", "Agent: sells memberships"], ["dispatcher", "Dispatcher: sends carriers"], ["admin", "Admin: everything"]]} empty="Select" defaultValue={s.role} /><Field name="commission_pct" label="Commission (%)" inputMode="decimal" defaultValue={Number(s.commission_pct)} /><Field name="active" label="Can sign in" options={YES_NO} defaultValue={s.active ? "yes" : "no"} />
    <Field name="password" label={isNew ? "Password" : "New password"} type="password" autoComplete="new-password" optional={!isNew} hint={isNew ? "At least 10 characters. They can change it later." : "Leave empty to keep the current one."} />
  </div></ActionForm></div></>;
}
