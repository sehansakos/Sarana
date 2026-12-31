import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { getSettings, type Plan } from "@/lib/settings";
import { ActionForm } from "@/components/staff/form";
import { Field } from "@/components/form";
import { YES_NO } from "@/components/staff/fields";
import { savePlan, saveSettings } from "../../actions";
export const metadata = { title: "Settings" };
const L = [["si", "Sinhala"], ["en", "English"], ["ta", "Tamil"]] as const;
export default async function Page() {
  await need();
  const s = await getSettings() as Record<string, string>, plans = await q<Plan>("select * from plans order by active desc, sort");
  return <><h1 style={{ marginBottom: "1.2rem" }}>Settings</h1>
    <div className="box"><h2>Business details on the website</h2><ActionForm action={saveSettings} submit="Save details"><div className="grid3">
      {L.map(([l, n]) => <Field key={l} name={"brand_" + l} label={"Business name, " + n} defaultValue={s["brand_" + l]} />)}
      <Field name="hotline" label="Hotline" type="tel" defaultValue={s.hotline} /><Field name="whatsapp" label="WhatsApp" type="tel" defaultValue={s.whatsapp} /><Field name="email" label="Email" type="email" defaultValue={s.email} optional />
      {L.map(([l, n]) => <Field key={l} name={"office_" + l} label={"Office address, " + n} defaultValue={s["office_" + l]} optional />)}
      {L.map(([l, n]) => <Field key={l} name={"about_" + l} label={"About us, " + n} area defaultValue={s["about_" + l]} optional />)}
      {L.map(([l, n]) => <Field key={l} name={"message_" + l} label={"Director's message, " + n} area defaultValue={s["message_" + l]} optional />)}
      <Field name="director_name" label="Director's name" defaultValue={s.director_name} optional /><Field name="director_role" label="Director's title" defaultValue={s.director_role} optional /><span />
      <Field name="callout_fee" label="Starting price without membership (Rs)" inputMode="numeric" defaultValue={s.callout_fee} /><Field name="extra_km_rate" label="Price per extra km (Rs)" inputMode="numeric" defaultValue={s.extra_km_rate} /><Field name="start_delay_days" label="Days before new cover starts" inputMode="numeric" defaultValue={s.start_delay_days} hint="0 means cover starts on the day of payment." />
    </div></ActionForm></div>
    {[...plans, null].map((p) => <div className="box" key={p?.id ?? "new-" + plans.length}><h2>{p ? "Plan: " + p.name_en : "Add a plan"}</h2><ActionForm action={savePlan.bind(null, p?.id ?? null)} submit={p ? "Save plan" : "Add plan"}><div className="grid3">
      {L.map(([l, n]) => <Field key={l} name={"name_" + l} label={"Name, " + n} defaultValue={(p as any)?.["name_" + l]} />)}
      {L.map(([l, n]) => <Field key={l} name={"badge_" + l} label={"Badge, " + n} defaultValue={(p as any)?.["badge_" + l]} optional hint="A plan with a badge gets the dark card." />)}
      {L.map(([l, n]) => <Field key={l} name={"note_" + l} label={"Line under the price, " + n} defaultValue={(p as any)?.["note_" + l]} optional />)}
      {L.map(([l, n]) => <Field key={l} name={"perks_" + l} label={"Benefits, " + n} area defaultValue={(p as any)?.["perks_" + l]} hint="One on each line. {km} shows the free distance." />)}
      <Field name="price" label="Price for a year (Rs)" inputMode="numeric" defaultValue={p?.price} /><Field name="free_km" label="Free km on each trip" inputMode="numeric" defaultValue={p?.free_km} /><Field name="active" label="On sale" options={YES_NO} defaultValue={p && !p.active ? "no" : "yes"} /><Field name="sort" label="Position" inputMode="numeric" defaultValue={p?.sort ?? plans.length + 1} />
    </div></ActionForm></div>)}</>;
}
