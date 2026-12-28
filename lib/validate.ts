import { z } from "zod";
import { districtById } from "./districts";
import { cleanPhone, cleanVehicle } from "./format";

// Error messages are short codes; the public site translates them, the staff area uses the English text.
const T = (max: number) => z.string().trim().max(max, "check").default("");
export const f = {
  text: (max = 200) => T(max),
  must: (max = 200, code = "required") => z.string({ error: code }).trim().min(1, code).max(max, "check"),
  phone: z.string({ error: "phone" }).transform(cleanPhone).refine(Boolean, "phone"),
  email: z.union([z.literal(""), z.email("email").max(160)]).default(""),
  district: z.string({ error: "district" }).refine((d) => !!districtById(d), "district"),
  vehicle: z.string({ error: "vehicle" }).transform(cleanVehicle).refine(Boolean, "vehicle"),
  oneOf: <T extends readonly [string, ...string[]]>(v: T) => z.enum(v, { error: "choose" }),
  int: (min: number, max: number) => z.coerce.number({ error: "required" }).int("check").min(min, "check").max(max, "check"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "required"),
};
export type FormState = { ok?: boolean; error?: string; fields?: Record<string, string>; data?: Record<string, string> };

export function read<S extends z.ZodType>(schema: S, fd: FormData): { value: z.output<S>; bad?: undefined } | { value?: undefined; bad: FormState } {
  const raw: Record<string, unknown> = {};
  for (const [k, v] of fd) if (typeof v === "string") raw[k] = v;
  const r = schema.safeParse(raw);
  if (r.success) return { value: r.data };
  const fields: Record<string, string> = {};
  for (const i of r.error.issues) fields[String(i.path[0])] ??= /^[a-z]+$/.test(i.message) ? i.message : "check";
  return { bad: { error: "check", fields } };
}
