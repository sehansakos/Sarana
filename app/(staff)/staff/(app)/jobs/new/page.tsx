import { need } from "@/lib/auth";
import { ActionForm } from "@/components/staff/form";
import { Field } from "@/components/form";
import { PROBLEMS } from "@/lib/format";
import { PersonFields, VehicleFields, opts } from "@/components/staff/fields";
import { addJob } from "../../../actions";
export const metadata = { title: "New job" };
export default async function Page() {
  await need("dispatcher");
  return <><h1 style={{ marginBottom: "1.2rem" }}>New job from a phone call</h1><div className="box"><ActionForm action={addJob} submit="Create job"><div className="grid3">
    <h3>Where and what</h3><Field name="place" label="Place or landmark" /><Field name="problem" label="Problem" options={opts(PROBLEMS)} empty="Select" /><Field name="destination" label="Take it to" optional />
    <h3>Customer</h3><PersonFields /><h3>Vehicle</h3><VehicleFields /><Field name="note" label="Note" optional />
  </div></ActionForm></div></>;
}
