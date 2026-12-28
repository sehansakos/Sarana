import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { q } from "./db";

/** True when this visitor may go on; false after `max` tries inside `minutes`. */
export async function allow(what: string, max: number, minutes: number, extra = "") {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "local";
  const key = what + ":" + createHash("sha256").update(ip + "|" + extra).digest("hex").slice(0, 32);
  const [r] = await q<{ count: number }>(
    `insert into rate_limits values ($1, 1, now() + make_interval(mins => $2))
     on conflict (key) do update set
       count = case when rate_limits.resets_at < now() then 1 else rate_limits.count + 1 end,
       resets_at = case when rate_limits.resets_at < now() then excluded.resets_at else rate_limits.resets_at end
     returning count`, [key, minutes]);
  if (Math.random() < 0.02) await q("delete from rate_limits where resets_at < now()");
  return r.count <= max;
}
