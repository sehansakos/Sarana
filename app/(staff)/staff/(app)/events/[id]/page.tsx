import { notFound } from "next/navigation";
import { need } from "@/lib/auth";
import { q } from "@/lib/db";
import { today } from "@/lib/format";
import { ActionButton, ActionForm } from "@/components/staff/form";
import { Field } from "@/components/form";
import { YES_NO } from "@/components/staff/fields";
import { deleteEvent, saveEvent } from "../../../actions";
export const metadata = { title: "News item" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await need();
  const { id } = await params, isNew = id === "new";
  const [e] = isNew ? [{ event_date: today() } as any] : /^\d{1,9}$/.test(id) ? await q("select * from events where id=$1", [id]) : [];
  if (!e) notFound();
  return <><h1 style={{ marginBottom: "1.2rem" }}>{isNew ? "Write news" : "Edit news"}</h1><div className="box"><ActionForm action={saveEvent.bind(null, e.id ?? null)} submit="Save"><div className="grid3">
    <Field name="title_si" label="Title, Sinhala" defaultValue={e.title_si} hint="One language is enough. The others show it too." /><Field name="title_en" label="Title, English" defaultValue={e.title_en} /><Field name="title_ta" label="Title, Tamil" defaultValue={e.title_ta} />
    <Field name="body_si" label="Text, Sinhala" area defaultValue={e.body_si} /><Field name="body_en" label="Text, English" area defaultValue={e.body_en} /><Field name="body_ta" label="Text, Tamil" area defaultValue={e.body_ta} />
    <Field name="event_date" label="Date" type="date" defaultValue={e.event_date} /><Field name="image_url" label="Picture link" defaultValue={e.image_url} optional placeholder="https://" /><Field name="published" label="Show on the website" options={YES_NO} defaultValue={e.published ? "yes" : "no"} />
  </div></ActionForm></div>{!isNew && <div className="box"><ActionButton action={deleteEvent.bind(null, e.id)} className="btn danger" confirm="Delete this news item?">Delete</ActionButton></div>}</>;
}
