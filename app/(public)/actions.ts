"use server";
import { after } from "next/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { q } from "@/lib/db";
import { isLang, type Lang } from "@/lib/i18n";
import { allow } from "@/lib/limit";
import { alertTeam } from "@/lib/notify";
import { f, read, type FormState } from "@/lib/validate";
import { CARRIER_TYPES, JOB_STEPS, PROBLEMS, VEHICLE_TYPES, showPhone, showVehicle, today } from "@/lib/format";
import { districtById } from "@/lib/districts";
import { createJob, moveJob, tellCustomer, type Job } from "@/lib/jobs";
import { baseUrl } from "@/lib/url";

const lang = (l: unknown): Lang => (typeof l === "string" && isLang(l) ? l : "si");
const person = { name: f.must(120, "name"), phone: f.phone, email: f.email, district: f.district, agree: z.literal("on", { error: "agree" }) };
const FORMS = {
  member: z.object({ ...person, address: f.text(300), vehicle_no: f.vehicle, vehicle_type: f.oneOf(VEHICLE_TYPES), make: f.must(60), model: f.must(60),
    year: z.union([z.literal(""), z.string().regex(/^(19|20)\d{2}$/, "check")]).default(""), plan: f.must(40, "choose") }),
  carrier: z.object({ ...person, address: f.text(300), business: f.must(120), vehicle_no: f.vehicle, carrier_type: f.oneOf(CARRIER_TYPES), capacity: f.text(40), areas: f.must(300) }),
  garage: z.object({ ...person, address: f.must(300), garage_name: f.must(120), hours: f.must(120), services: f.must(400) }),
};

export async function sendEnquiry(kind: string, l: string, fd: FormData): Promise<FormState> {
  if (!Object.hasOwn(FORMS, kind)) return { error: "failed" };
  if (fd.get("website")) return { ok: true, data: { ref: "-", phone: "" } }; // filled only by spam robots
  const r = read(FORMS[kind as keyof typeof FORMS] as z.ZodType<Record<string, string>>, fd);
  if (r.bad) return r.bad;
  if (!(await allow("enquiry", 6, 10))) return { error: "limit" };
  const { name, phone, email, district, address, agree, ...details } = r.value;
  const [row] = await q<{ id: number }>(
    "insert into enquiries (kind, name, phone, email, district, address, details, lang) values ($1,$2,$3,$4,$5,$6,$7,$8) returning id",
    [kind, name, phone, email, district, address, JSON.stringify(details), lang(l)]);
  after(() => alertTeam(`New ${kind} enquiry R${row.id}\n${name}, ${showPhone(phone)}\n${districtById(district)!.en}`));
  return { ok: true, data: { ref: "R" + row.id, phone: showPhone(phone) } };
}

const coord = (min: number, max: number) => z.union([z.literal("").transform(() => null), z.coerce.number().min(min).max(max)]).default(null);
const HELP = z.object({
  name: f.must(120, "name"), phone: f.phone, vehicle_no: f.vehicle, vehicle_type: f.oneOf(VEHICLE_TYPES), district: f.district, place: f.text(300),
  lat: coord(5.5, 10.2), lng: coord(79, 82.3), problem: f.oneOf(PROBLEMS), destination: f.text(300), note: f.text(500),
}).refine((v) => v.place || v.lat !== null, { path: ["place"], message: "place" });

export async function askForCarrier(l: string, fd: FormData): Promise<FormState> {
  if (fd.get("website")) return { ok: true };
  const r = read(HELP, fd);
  if (r.bad) return r.bad;
  if (!(await allow("help", 5, 15))) return { error: "limit" };
  // Pressing the button twice opens the same job instead of making two.
  const [open] = await q<Job>("select * from jobs where vehicle_no=$1 and phone=$2 and status not in ('done','cancelled') limit 1", [r.value.vehicle_no, r.value.phone]);
  const job = open ?? (await createJob({ ...r.value, lang: lang(l) }, "Customer"));
  if (!open) {
    const base = await baseUrl();
    after(async () => {
      await Promise.all([
        tellCustomer(job.id, "created", base),
        alertTeam(`CARRIER NEEDED ${job.code}\n${job.name}, ${showPhone(job.phone)}\n${showVehicle(job.vehicle_no)}, ${job.problem}\n${districtById(job.district)!.en}: ${job.place}\n${base}/staff/jobs/${job.id}`),
      ]);
    });
  }
  redirect(`/${lang(l)}/track/${job.track_token}`);
}

const CHECK = z.object({ vehicle_no: f.vehicle, phone: f.phone });
export async function checkMembership(fd: FormData): Promise<FormState> {
  const r = read(CHECK, fd);
  if (r.bad) return r.bad;
  if (!(await allow("check", 10, 10))) return { error: "limit" };
  const [m] = await q(`select m.starts_on, m.ends_on, p.name_en, p.name_si, p.name_ta from members m join plans p on p.id = m.plan_id
    where m.vehicle_no = $1 and m.phone = $2 and not m.cancelled`, [r.value.vehicle_no, r.value.phone]);
  if (!m) return { ok: true, data: { state: "none" } };
  const now = today();
  const state = m.ends_on < now ? "expired" : m.starts_on > now ? "future" : "active";
  return { ok: true, data: { state, date: state === "future" ? m.starts_on : m.ends_on, en: m.name_en, si: m.name_si, ta: m.name_ta } };
}

/** `from` is the step the driver was looking at, so a double tap cannot skip one. */
export async function driverNext(token: string, from: string): Promise<FormState> {
  if (typeof token !== "string" || !token) return { error: "failed" };
  const [job] = await q<Job & { driver: string }>("select j.*, c.name as driver from jobs j join carriers c on c.id = j.carrier_id where driver_token = $1", [token]);
  const at = job ? JOB_STEPS.indexOf(job.status as any) : -1;
  if (at < 1 || job.status !== from || at >= JOB_STEPS.length - 1) return { error: "failed" };
  const to = JOB_STEPS[at + 1];
  if (!(await moveJob(job.id, to, job.driver, token))) return { error: "failed" };
  if (to === "arrived") { const base = await baseUrl(); after(() => tellCustomer(job.id, "arrived", base)); }
  revalidatePath("/[lang]/driver/[token]", "page");
  return { ok: true };
}
