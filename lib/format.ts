// Small helpers shared by server and browser code. No secrets here.
const PROVINCE = /^(?:WP|CP|SP|NP|EP|NW|NC|UP|SG)(?=[A-Z]{2,3}\d{4}$)/;

/** "wp cab-1234" -> "CAB1234". Empty text if it cannot be a vehicle number. */
export function cleanVehicle(raw: string) {
  const v = raw.normalize("NFC").toUpperCase().replace(/[\s\-–—._/]/g, "").replace(PROVINCE, "");
  return /^(?=.*\d{4}$).{5,14}$/u.test(v) && !/[<>"'`&]/.test(v) ? v : "";
}
export const showVehicle = (v: string) => v.replace(/(\d{4})$/, "-$1");

/** Any common way of writing a Sri Lankan number -> "0771234567". Empty if wrong. */
export function cleanPhone(raw: string) {
  const d = raw.replace(/[^\d+]/g, "").replace(/^(?:\+94|0094|94(?=\d{9}$))/, "0").replace(/^00/, "0");
  return /^0[1-9]\d{8}$/.test(d) ? d : "";
}
export const showPhone = (p: string) => p.replace(/^(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3");
export const intlPhone = (p: string) => "94" + p.replace(/^0/, "");
export const telLink = (p: string) => "tel:+" + intlPhone(p);
export const waLink = (p: string, text: string) => `https://wa.me/${intlPhone(p)}?text=${encodeURIComponent(text)}`;
export const money = (n: number) => n.toLocaleString("en-LK");

export const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Colombo" }).format(new Date());
export function addDays(date: string, n: number) {
  const d = new Date(date + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
/** Last day of a one-year membership that begins on `start`. */
export function yearEnd(start: string) {
  const d = new Date(start + "T00:00:00Z");
  d.setUTCFullYear(d.getUTCFullYear() + 1);
  return addDays(d.toISOString().slice(0, 10), -1);
}
const LOCALE = { en: "en-GB", si: "si-LK", ta: "ta-LK" } as const;
export const showDate = (d: string, lang: keyof typeof LOCALE = "en") =>
  new Intl.DateTimeFormat(LOCALE[lang], { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(d + "T00:00:00Z"));
export const showTime = (d: Date | string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Colombo" }).format(new Date(d));

export const VEHICLE_TYPES = ["car", "van", "suv", "cab", "three_wheeler", "motorcycle", "small_lorry"] as const;
export const CARRIER_TYPES = ["flatbed", "wheel_lift", "crane"] as const;
export const PROBLEMS = ["breakdown", "accident", "tyre", "battery", "fuel", "stuck", "other"] as const;
export const JOB_STEPS = ["new", "assigned", "enroute", "arrived", "loaded", "done"] as const;
export type JobStatus = (typeof JOB_STEPS)[number] | "cancelled";
export const isOpen = (s: string) => s !== "done" && s !== "cancelled";
export const label = (s: string) => (s === "enroute" ? "On the way" : s === "suv" ? "SUV / jeep" : s === "cab" ? "Cab / pickup" : (s[0].toUpperCase() + s.slice(1)).replace(/_/g, " "));

/** What the customer pays for a job, before staff adjust it. */
export function jobCharge(km: number, freeKm: number | null, callout: number, perKm: number) {
  return freeKm === null ? callout + km * perKm : Math.max(0, km - freeKm) * perKm;
}
