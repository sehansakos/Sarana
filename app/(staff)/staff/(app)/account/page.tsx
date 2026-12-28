import { need } from "@/lib/auth";
import { ActionForm } from "@/components/staff/form";
import { Field } from "@/components/form";
import { changePassword } from "../../actions";
export const metadata = { title: "My account" };
export default async function Page() {
  const me = await need("agent", "dispatcher");
  return <><h1 style={{ marginBottom: "1.2rem" }}>{me.name}</h1><div className="box" style={{ maxWidth: "28rem" }}><h2>Change password</h2><ActionForm action={changePassword} submit="Change password"><Field name="old" label="Current password" type="password" autoComplete="current-password" /><br /><Field name="password" label="New password" type="password" autoComplete="new-password" hint="At least 10 characters." /></ActionForm></div></>;
}
