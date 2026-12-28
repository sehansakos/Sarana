import { redirect } from "next/navigation";
import { currentStaff } from "@/lib/auth";
import { ActionForm } from "@/components/staff/form";
import { Field } from "@/components/form";
import { getSettings } from "@/lib/settings";
import { login } from "../actions";
export const metadata = { title: "Sign in" };
export default async function Page() {
  if (await currentStaff()) redirect("/staff");
  return <main className="wrap"><div className="box signin"><h1>{(await getSettings()).brand_en}</h1>
    <ActionForm action={login} submit="Sign in">
      <Field name="email" label="Email" type="email" autoComplete="username" /><Field name="password" label="Password" type="password" autoComplete="current-password" hint="Forgotten? Ask an admin to set a new one." />
    </ActionForm></div></main>;
}
