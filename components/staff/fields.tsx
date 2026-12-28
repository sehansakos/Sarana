import { Field } from "@/components/form";
import { DISTRICTS } from "@/lib/districts";
import { VEHICLE_TYPES, label, money } from "@/lib/format";
import type { Plan } from "@/lib/settings";

type V = Record<string, any>;
export const districtOptions = DISTRICTS.map((d) => [d.id, d.en] as [string, string]).sort((a, b) => a[1].localeCompare(b[1]));
export const opts = (xs: readonly string[]) => xs.map((x) => [x, label(x)] as [string, string]);
export const YES_NO: [string, string][] = [["yes", "Yes"], ["no", "No"]];
const LANG: [string, string][] = [["si", "Sinhala"], ["en", "English"], ["ta", "Tamil"]];

export const PersonFields = ({ v = {} }: { v?: V }) => <>
  <Field name="name" label="Full name" defaultValue={v.name} />
  <Field name="phone" label="Phone" type="tel" defaultValue={v.phone} />
  <Field name="email" label="Email" type="email" defaultValue={v.email} optional />
  <Field name="district" label="District" options={districtOptions} empty="Select" defaultValue={v.district} />
  <Field name="address" label="Address" defaultValue={v.address} optional />
  <Field name="lang" label="Language" options={LANG} defaultValue={v.lang ?? "si"} />
</>;
export const VehicleFields = ({ v = {} }: { v?: V }) => <>
  <Field name="vehicle_no" label="Vehicle number" defaultValue={v.vehicle_no} placeholder="CAB-1234" />
  <Field name="vehicle_type" label="Type" options={opts(VEHICLE_TYPES)} empty="Select" defaultValue={v.vehicle_type} />
  <Field name="make" label="Make" defaultValue={v.make} optional /><Field name="model" label="Model" defaultValue={v.model} optional />
  <Field name="year" label="Year" defaultValue={v.year} inputMode="numeric" optional />
</>;
export const PayFields = ({ plans, plan }: { plans: Plan[]; plan?: string }) => <>
  <Field name="plan_id" label="Plan" options={plans.map((p) => [p.id, `${p.name_en}, Rs ${money(p.price)}`])} empty="Select" defaultValue={plan} />
  <Field name="method" label="Paid by" options={[["cash", "Cash"], ["bank", "Bank transfer"], ["card", "Card"]]} empty="Select" />
  <Field name="reference" label="Receipt or slip number" optional />
</>;
