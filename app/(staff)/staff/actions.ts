"use server";
import { after } from "next/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { q, tx, type Q } from "@/lib/db";
import { allow } from "@/lib/limit";
import { checkPassword, currentStaff, endSession, hashPassword, need, newToken, startSession, type Staff } from "@/lib/auth";
import { f, read, type FormState } from "@/lib/validate";
import { CARRIER_TYPES, PROBLEMS, VEHICLE_TYPES, addDays, today, yearEnd } from "@/lib/format";
import { DEFAULT_SETTINGS } from "@/config/site";
import { LANGS } from "@/lib/i18n";
import { assignCarrier, createJob, moveJob, tellCustomer } from "@/lib/jobs";
import { baseUrl } from "@/lib/url";
import { getSettings } from "@/lib/settings";

const saved = (): FormState => { revalidatePath("/staff", "layout"); return { ok: true }; };
const ID = z.coerce.number().int().positive();
const isDuplicate = (e: unknown) => (e as { code?: string })?.code === "23505";
const lang = z.enum(LANGS).default("si");

/* ---------- sign in ---------- */
const BLANK = "00:" + "0".repeat(128); // compared when the email is unknown, so both answers take the same time
export async function login(fd: FormData): Promise<FormState> {
  const r = read(z.object({ email: z.string().trim().toLowerCase().max(160), password: z.string().max(200) }), fd);
  if (r.bad) return { error: "login" };
  if (!(await allow("login", 8, 15, r.value.email))) return { error: "limit" };
  const [s] = await q("select id, password_hash from staff where email = $1 and active", [r.value.email]);
  if (!(await checkPassword(r.value.password, s?.password_hash ?? BLANK)) || !s) return { error: "login" };
  await startSession(s.id);
  redirect("/staff");
}
export async function logout() { await endSession(); redirect("/staff/login"); }
export async function changePassword(fd: FormData): Promise<FormState> {
  const me = await currentStaff();
  if (!me) redirect("/staff/login");
  const r = read(z.object({ old: z.string().max(200), password: z.string().min(10, "password").max(200) }), fd);
  if (r.bad) return r.bad;
  if (!(await allow("password", 8, 15, String(me.id)))) return { error: "limit" };
  const [s] = await q("select password_hash from staff where id = $1", [me.id]);
  if (!(await checkPassword(r.value.old, s.password_hash))) return { error: "check", fields: { old: "wrong" } };
  await q("update staff set password_hash = $2 where id = $1", [me.id, await hashPassword(r.value.password)]);
  await q("delete from sessions where staff_id = $1", [me.id]); // signs out every other device
  await startSession(me.id);
  return saved();
}

/* ---------- jobs ---------- */
const JOB = z.object({
  name: f.must(120, "name"), phone: f.phone, vehicle_no: f.vehicle, vehicle_type: f.oneOf(VEHICLE_TYPES), district: f.district, place: f.must(300),
  problem: f.oneOf(PROBLEMS), destination: f.text(300), note: f.text(500), lang,
});
export async function addJob(fd: FormData): Promise<FormState> {
  const me = await need("dispatcher");
  const r = read(JOB, fd);
  if (r.bad) return r.bad;
  const job = await createJob({ ...r.value, lat: null, lng: null }, me.name);
  const base = await baseUrl();
  after(() => tellCustomer(job.id, "created", base));
  revalidatePath("/staff", "layout");
  redirect("/staff/jobs/" + job.id);
}
export async function assign(id: number, fd: FormData): Promise<FormState> {
  const me = await need("dispatcher");
  const r = read(z.object({ carrier_id: z.coerce.number({ error: "choose" }).int().positive("choose"), eta_min: f.int(1, 600) }), fd);
  if (r.bad) return r.bad;
  if (!(await assignCarrier(ID.parse(id), r.value.carrier_id, r.value.eta_min, me.name))) return { error: "taken" };
  const base = await baseUrl();
  after(() => tellCustomer(id, "assigned", base));
  return saved();
}
const STEP = z.enum(["enroute", "arrived", "loaded", "done", "cancelled"]);
export async function step(id: number, to: string): Promise<FormState> {
  const me = await need("dispatcher");
  const next = STEP.parse(to);
  if (!(await moveJob(ID.parse(id), next, me.name))) return { error: "moved" };
  if (next === "arrived") { const base = await baseUrl(); after(() => tellCustomer(id, "arrived", base)); }
  return saved();
}
const maybe = (max: number) => z.union([z.literal("").transform(() => null), z.coerce.number().int("check").min(0, "check").max(max, "check")]).default(null);
export async function saveJob(id: number, fd: FormData): Promise<FormState> {
  await need("dispatcher");
  const r = read(z.object({ distance_km: maybe(2000), charge: maybe(5_000_000), destination: f.text(300), note: f.text(500) }), fd);
  if (r.bad) return r.bad;
  await q("update jobs set distance_km=$2, charge=$3, destination=$4, note=$5, updated_at=now() where id=$1", [ID.parse(id), r.value.distance_km, r.value.charge, r.value.destination, r.value.note]);
  return saved();
}

/* ---------- enquiries ---------- */
/** Agents see only vehicle-owner enquiries that are free or already theirs. */
async function myEnquiry(me: Staff, id: number) {
  const [e] = await q("select * from enquiries where id = $1 and ($2 = 'admin' or (kind = 'member' and $2 = 'agent' and (handled_by is null or handled_by = $3)) or (kind <> 'member' and $2 = 'dispatcher'))", [ID.parse(id), me.role, me.id]);
  if (!e) throw new Error("No access to this enquiry");
  return e;
}
export async function saveEnquiry(id: number, fd: FormData): Promise<FormState> {
  const me = await need("agent", "dispatcher");
  const e = await myEnquiry(me, id);
  const r = read(z.object({ status: f.oneOf(["new", "contacted", "converted", "closed"] as const), note: f.text(1000) }), fd);
  if (r.bad) return r.bad;
  await q("update enquiries set status=$2, note=$3, handled_by=coalesce(handled_by,$4) where id=$1", [e.id, r.value.status, r.value.note, me.id]);
  return saved();
}
/** Turns a carrier or garage enquiry into a network record. */
export async function acceptEnquiry(id: number): Promise<FormState> {
  const me = await need("dispatcher");
  const e = await myEnquiry(me, id);
  if (e.kind === "member" || e.status === "converted") return { error: "moved" };
  const d = e.details;
  let to: string;
  try {
    to = await tx(async (t) => {
      const [row] = e.kind === "carrier"
        ? await t("insert into carriers (name, phone, vehicle_no, type, capacity, district, areas) values ($1,$2,$3,$4,$5,$6,$7) returning id", [`${e.name} (${d.business})`, e.phone, d.vehicle_no, d.carrier_type, d.capacity, e.district, d.areas])
        : await t("insert into garages (name, contact, phone, district, address, hours, services) values ($1,$2,$3,$4,$5,$6,$7) returning id", [d.garage_name, e.name, e.phone, e.district, e.address, d.hours, d.services]);
      await t("update enquiries set status='converted', handled_by=$2 where id=$1", [e.id, me.id]);
      return `/staff/${e.kind}s/${row.id}`;
    });
  } catch (err) {
    if (isDuplicate(err)) return { error: "duplicate" };
    throw err;
  }
  revalidatePath("/staff", "layout");
  redirect(to);
}

/* ---------- members and payments ---------- */
const PERSON = { name: f.must(120, "name"), phone: f.phone, email: f.email, district: f.district, address: f.text(300), lang };
const VEHICLE = { vehicle_no: f.vehicle, vehicle_type: f.oneOf(VEHICLE_TYPES), make: f.text(60), model: f.text(60), year: z.union([z.literal(""), z.string().regex(/^(19|20)\d{2}$/, "check")]).default("") };
const PAY = { plan_id: f.must(40, "choose"), method: f.oneOf(["cash", "bank", "card"] as const), reference: f.text(120) };

async function takePayment(t: Q, memberId: number, planId: string, method: string, reference: string, me: Staff) {
  const [p] = await t("select price from plans where id = $1 and active", [planId]);
  if (!p) throw new Error("Unknown plan");
  await t("insert into payments (member_id, plan_id, amount, method, reference, commission, staff_id) values ($1,$2,$3,$4,$5,$6,$7)",
    [memberId, planId, p.price, method, reference, Math.round((p.price * Number(me.commission_pct)) / 100), me.id]);
}
const firstDay = async () => addDays(today(), Number((await getSettings()).start_delay_days) || 0);

export async function addMember(enquiryId: number | null, fd: FormData): Promise<FormState> {
  const me = await need("agent");
  const r = read(z.object({ ...PERSON, ...VEHICLE, ...PAY }), fd);
  if (r.bad) return r.bad;
  const v = r.value, start = await firstDay();
  if (enquiryId) await myEnquiry(me, enquiryId);
  let id: number;
  try {
    id = await tx(async (t) => {
      const [m] = await t(
        `insert into members (name, phone, email, district, address, vehicle_no, vehicle_type, make, model, year, plan_id, starts_on, ends_on, card_token, lang, agent_id)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) returning id`,
        [v.name, v.phone, v.email, v.district, v.address, v.vehicle_no, v.vehicle_type, v.make, v.model, v.year, v.plan_id, start, yearEnd(start), newToken(), v.lang, me.id]);
      await takePayment(t, m.id, v.plan_id, v.method, v.reference, me);
      if (enquiryId) await t("update enquiries set status='converted', handled_by=coalesce(handled_by,$2) where id=$1", [enquiryId, me.id]);
      return m.id;
    });
  } catch (e) {
    if (isDuplicate(e)) return { error: "duplicate", fields: { vehicle_no: "duplicate" } };
    throw e;
  }
  revalidatePath("/staff", "layout");
  redirect("/staff/members/" + id);
}
async function myMember(me: Staff, id: number) {
  const [m] = await q("select * from members where id = $1 and ($2 = 'admin' or agent_id = $3)", [ID.parse(id), me.role, me.id]);
  if (!m) throw new Error("No access to this member");
  return m;
}
export async function saveMember(id: number, fd: FormData): Promise<FormState> {
  const m = await myMember(await need("agent"), id);
  const r = read(z.object({ ...PERSON, ...VEHICLE }), fd);
  if (r.bad) return r.bad;
  const v = r.value;
  try {
    await q("update members set name=$2, phone=$3, email=$4, district=$5, address=$6, vehicle_no=$7, vehicle_type=$8, make=$9, model=$10, year=$11, lang=$12 where id=$1",
      [m.id, v.name, v.phone, v.email, v.district, v.address, v.vehicle_no, v.vehicle_type, v.make, v.model, v.year, v.lang]);
  } catch (e) {
    if (isDuplicate(e)) return { error: "duplicate", fields: { vehicle_no: "duplicate" } };
    throw e;
  }
  return saved();
}
export async function renewMember(id: number, fd: FormData): Promise<FormState> {
  const me = await need("agent");
  await myMember(me, id);
  const r = read(z.object(PAY), fd);
  if (r.bad) return r.bad;
  const start = await firstDay();
  const done = await tx(async (t) => {
    const [m] = await t("select * from members where id = $1 for update", [id]);
    if (m.cancelled) return false;
    // Still running: add a year to the end. Already ended: begin a new year.
    const running = m.ends_on >= today();
    if (running && m.ends_on > addDays(today(), 366)) return false; // already renewed for next year
    const from = running ? addDays(m.ends_on, 1) : start;
    await t("update members set plan_id=$2, starts_on=$3, ends_on=$4 where id=$1", [id, r.value.plan_id, running ? m.starts_on : from, yearEnd(from)]);
    await takePayment(t, id, r.value.plan_id, r.value.method, r.value.reference, me);
    return true;
  });
  return done ? saved() : { error: "renewed" };
}
export async function cancelMember(id: number): Promise<FormState> {
  await need();
  await q("update members set cancelled = true where id = $1", [ID.parse(id)]);
  return saved();
}
export async function deletePayment(id: number): Promise<FormState> {
  await need();
  await q("delete from payments where id = $1", [ID.parse(id)]);
  return saved();
}

/* ---------- carriers and garages ---------- */
const CARRIER = z.object({ name: f.must(120, "name"), phone: f.phone, vehicle_no: f.vehicle, type: f.oneOf(CARRIER_TYPES), capacity: f.text(40), district: f.district, areas: f.text(300) });
const GARAGE = z.object({ name: f.must(120, "name"), contact: f.text(120), phone: f.phone, district: f.district, address: f.text(300), hours: f.text(120), services: f.text(400), active: z.enum(["yes", "no"]).transform((v) => v === "yes") });

/** Insert when id is null, otherwise update. Column names come from the schemas above, never from the form. */
async function put(table: "carriers" | "garages" | "events", id: number | null, v: Record<string, unknown>) {
  const cols = Object.keys(v), vals = Object.values(v);
  const [row] = id === null
    ? await q(`insert into ${table} (${cols}) values (${cols.map((_, i) => "$" + (i + 1))}) returning id`, vals)
    : await q(`update ${table} set ${cols.map((c, i) => `${c}=$${i + 2}`)} where id=$1 returning id`, [ID.parse(id), ...vals]);
  return row.id as number;
}
export async function saveCarrier(id: number | null, fd: FormData): Promise<FormState> {
  await need("dispatcher");
  const r = read(CARRIER, fd);
  if (r.bad) return r.bad;
  try { await put("carriers", id, r.value); }
  catch (e) { if (isDuplicate(e)) return { error: "duplicate", fields: { vehicle_no: "duplicate" } }; throw e; }
  if (id !== null) return saved();
  revalidatePath("/staff", "layout");
  redirect("/staff/carriers");
}
export async function setCarrier(id: number, status: string): Promise<FormState> {
  await need("dispatcher");
  const to = z.enum(["available", "offline", "disabled"]).parse(status);
  // A carrier on a job becomes free only when that job ends.
  const [row] = await q("update carriers set status=$2 where id=$1 and status <> 'busy' returning id", [ID.parse(id), to]);
  return row ? saved() : { error: "busy" };
}
export async function saveGarage(id: number | null, fd: FormData): Promise<FormState> {
  await need("dispatcher");
  const r = read(GARAGE, fd);
  if (r.bad) return r.bad;
  await put("garages", id, r.value);
  if (id !== null) return saved();
  revalidatePath("/staff", "layout");
  redirect("/staff/garages");
}

/* ---------- admin only ---------- */
const EVENT = z.object({
  title_en: f.text(200), title_si: f.text(200), title_ta: f.text(200), body_en: f.text(8000), body_si: f.text(8000), body_ta: f.text(8000),
  image_url: z.union([z.literal(""), z.url({ protocol: /^https$/, error: "link" })]).default(""), event_date: f.date, published: z.enum(["yes", "no"]).transform((v) => v === "yes"),
}).refine((v) => v.title_en || v.title_si || v.title_ta, { path: ["title_si"], message: "required" });
export async function saveEvent(id: number | null, fd: FormData): Promise<FormState> {
  await need();
  const r = read(EVENT, fd);
  if (r.bad) return r.bad;
  await put("events", id, r.value);
  if (id !== null) return saved();
  revalidatePath("/staff", "layout");
  redirect("/staff/events");
}
export async function deleteEvent(id: number): Promise<FormState> {
  await need();
  await q("delete from events where id = $1", [ID.parse(id)]);
  revalidatePath("/staff", "layout");
  redirect("/staff/events");
}
export async function saveStaff(id: number | null, fd: FormData): Promise<FormState> {
  const me = await need();
  const r = read(z.object({
    name: f.must(120, "name"), email: z.string().trim().toLowerCase().pipe(z.email("email")), phone: z.union([z.literal(""), f.phone]), role: f.oneOf(["admin", "dispatcher", "agent"] as const),
    commission_pct: z.coerce.number().min(0, "check").max(100, "check"), active: z.enum(["yes", "no"]).default("yes"),
    password: id === null ? z.string().min(10, "password").max(200) : z.union([z.literal(""), z.string().min(10, "password").max(200)]),
  }), fd);
  if (r.bad) return r.bad;
  const v = r.value;
  if (id === me.id && (v.role !== "admin" || v.active === "no")) return { error: "self" };
  const hash = v.password ? await hashPassword(v.password) : null;
  try {
    if (id === null) await q("insert into staff (name, email, phone, role, commission_pct, password_hash) values ($1,$2,$3,$4,$5,$6)", [v.name, v.email, v.phone, v.role, v.commission_pct, hash]);
    else {
      await q("update staff set name=$2, email=$3, phone=$4, role=$5, commission_pct=$6, active=$7, password_hash=coalesce($8, password_hash) where id=$1", [ID.parse(id), v.name, v.email, v.phone, v.role, v.commission_pct, v.active === "yes", hash]);
      if ((hash || v.active === "no") && id !== me.id) await q("delete from sessions where staff_id = $1", [id]);
    }
  } catch (e) {
    if (isDuplicate(e)) return { error: "check", fields: { email: "used" } };
    throw e;
  }
  if (id !== null) return saved();
  revalidatePath("/staff", "layout");
  redirect("/staff/team");
}
const SETTINGS = z.object({
  brand_en: f.must(80), brand_si: f.must(80), brand_ta: f.must(80), hotline: f.phone, whatsapp: f.phone, email: f.email,
  office_en: f.text(300), office_si: f.text(300), office_ta: f.text(300), about_en: f.text(2000), about_si: f.text(2000), about_ta: f.text(2000),
  director_name: f.text(120), director_role: f.text(120), message_en: f.text(2000), message_si: f.text(2000), message_ta: f.text(2000),
  callout_fee: f.int(0, 1_000_000), extra_km_rate: f.int(0, 100_000), start_delay_days: f.int(0, 60),
} satisfies Record<keyof typeof DEFAULT_SETTINGS, z.ZodType>);
export async function saveSettings(fd: FormData): Promise<FormState> {
  await need();
  const r = read(SETTINGS, fd);
  if (r.bad) return r.bad;
  await tx(async (t) => { for (const [k, v] of Object.entries(r.value)) await t("insert into settings values ($1,$2) on conflict (key) do update set value = excluded.value", [k, String(v)]); });
  return saved();
}
export async function savePlan(id: string | null, fd: FormData): Promise<FormState> {
  await need();
  const r = read(z.object({ name_en: f.must(60), name_si: f.must(60), name_ta: f.must(60), perks_en: f.text(600), perks_si: f.text(600), perks_ta: f.text(600), price: f.int(0, 10_000_000), free_km: f.int(0, 2000), sort: f.int(0, 99), active: z.enum(["yes", "no"]) }), fd);
  if (r.bad) return r.bad;
  const v = r.value;
  await q(`insert into plans (id, name_en, name_si, name_ta, perks_en, perks_si, perks_ta, price, free_km, sort, active) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
    on conflict (id) do update set name_en=excluded.name_en, name_si=excluded.name_si, name_ta=excluded.name_ta, perks_en=excluded.perks_en, perks_si=excluded.perks_si, perks_ta=excluded.perks_ta,
      price=excluded.price, free_km=excluded.free_km, sort=excluded.sort, active=excluded.active`,
    [id ?? "p" + newToken(4).replace(/[^a-zA-Z0-9]/g, "x"), v.name_en, v.name_si, v.name_ta, v.perks_en, v.perks_si, v.perks_ta, v.price, v.free_km, v.sort, v.active === "yes"]);
  return saved();
}
