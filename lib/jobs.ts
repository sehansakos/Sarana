import type { Q } from "./db";
import { q, tx } from "./db";
import { JOB_STEPS, showPhone, today, type JobStatus } from "./format";
import { newToken } from "./auth";
import { dict, fill, pick, type Lang } from "./i18n";
import { sms } from "./notify";
import { getSettings } from "./settings";

export type Job = {
  id: number; code: string; track_token: string; driver_token: string | null; name: string; phone: string; vehicle_no: string; vehicle_type: string;
  member_id: number | null; district: string; place: string; lat: number | null; lng: number | null; problem: string; destination: string; note: string;
  status: JobStatus; carrier_id: number | null; eta_min: number | null; distance_km: number | null; charge: number | null; lang: Lang; created_at: Date; updated_at: Date;
};
export type NewJob = Pick<Job, "name" | "phone" | "vehicle_no" | "vehicle_type" | "district" | "place" | "lat" | "lng" | "problem" | "destination" | "note" | "lang">;

const log = (t: Q, id: number, status: string, by: string) => t("insert into job_log (job_id, status, by_whom) values ($1,$2,$3)", [id, status, by]);

export async function createJob(j: NewJob, by: string) {
  return tx(async (t) => {
    const [m] = await t("select id from members where vehicle_no = $1 and not cancelled and $2 between starts_on and ends_on", [j.vehicle_no, today()]);
    const [row] = await t<Job>(
      `insert into jobs (track_token, name, phone, vehicle_no, vehicle_type, member_id, district, place, lat, lng, problem, destination, note, lang)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) returning *`,
      [newToken(), j.name, j.phone, j.vehicle_no, j.vehicle_type, m?.id ?? null, j.district, j.place, j.lat, j.lng, j.problem, j.destination, j.note, j.lang]);
    await log(t, row.id, "new", by);
    return row;
  });
}

const free = (t: Q, carrier: number) => t("update carriers set status = 'available' where id = $1 and status = 'busy'", [carrier]);

/** Gives the job to a carrier. Returns false when someone else took that carrier first. */
export async function assignCarrier(jobId: number, carrierId: number, eta: number, by: string) {
  return tx(async (t) => {
    const [job] = await t<Job>("select * from jobs where id = $1 for update", [jobId]);
    if (!job || !["new", "assigned", "enroute"].includes(job.status)) return false;
    const [taken] = await t("update carriers set status = 'busy' where id = $1 and status = 'available' returning id", [carrierId]);
    if (!taken) return false;
    if (job.carrier_id) await free(t, job.carrier_id);
    // A fresh driver link each time, so a replaced driver can no longer open the job.
    await t("update jobs set carrier_id=$2, eta_min=$3, driver_token=$4, status='assigned', updated_at=now() where id=$1", [jobId, carrierId, eta, newToken()]);
    await log(t, jobId, "assigned", by);
    return true;
  });
}

/** Moves a job forward, or cancels it. Going backwards or skipping the carrier is refused. */
export async function moveJob(jobId: number, to: JobStatus, by: string, driverToken?: string) {
  return tx(async (t) => {
    const [job] = await t<Job>("select * from jobs where id = $1 for update", [jobId]);
    if (!job || job.status === "done" || job.status === "cancelled") return false;
    if (driverToken !== undefined && job.driver_token !== driverToken) return false;
    if (to !== "cancelled") {
      const from = JOB_STEPS.indexOf(job.status as any), next = JOB_STEPS.indexOf(to as any);
      if (!job.carrier_id || next !== from + 1) return false;
    }
    await t("update jobs set status=$2, updated_at=now() where id=$1", [jobId, to]);
    if (to === "done" || to === "cancelled") if (job.carrier_id) await free(t, job.carrier_id);
    await log(t, jobId, to, by);
    return true;
  });
}

/** Text message to the customer for the moments that matter. */
export async function tellCustomer(jobId: number, what: "created" | "assigned" | "arrived", base: string) {
  const [j] = await q("select j.*, c.name as driver, c.phone as driver_phone from jobs j left join carriers c on c.id = j.carrier_id where j.id = $1", [jobId]);
  const s = await getSettings();
  await sms(j.phone, fill(dict[j.lang as Lang].sms[what], {
    brand: pick(s, "brand", j.lang), code: j.code, driver: j.driver ?? "", phone: j.driver_phone ? showPhone(j.driver_phone) : "",
    url: `${base}/${j.lang}/track/${j.track_token}`,
  }));
}
