import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { q } from "./db";

const scrypt = promisify(scryptCb) as (p: string, s: string, n: number) => Promise<Buffer>;
export type Role = "admin" | "dispatcher" | "agent";
export type Staff = { id: number; name: string; email: string; role: Role; commission_pct: string };
const COOKIE = "staff_session";
const DAYS = 7;

export const newToken = (bytes = 18) => randomBytes(bytes).toString("base64url");
const sha = (s: string) => createHash("sha256").update(s).digest("hex");

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${(await scrypt(password.normalize(), salt, 64)).toString("hex")}`;
}
export async function checkPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":");
  return timingSafeEqual(Buffer.from(key, "hex"), await scrypt(password.normalize(), salt, 64));
}

export async function startSession(staffId: number) {
  const token = newToken(32);
  await q("delete from sessions where expires_at < now()");
  await q("insert into sessions values ($1, $2, now() + make_interval(days => $3))", [sha(token), staffId, DAYS]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: DAYS * 86400,
  });
}
export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await q("delete from sessions where token_hash = $1", [sha(token)]);
  jar.delete(COOKIE);
}

export const currentStaff = cache(async (): Promise<Staff | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [s] = await q<Staff>(
    `select s.id, s.name, s.email, s.role, s.commission_pct from sessions x join staff s on s.id = x.staff_id
     where x.token_hash = $1 and x.expires_at > now() and s.active`, [sha(token)]);
  return s ?? null;
});

/** Every staff page and action calls this. Admins may do everything. */
export async function need(...roles: Role[]): Promise<Staff> {
  const s = await currentStaff();
  if (!s) redirect("/staff/login");
  if (s.role !== "admin" && !roles.includes(s.role)) redirect("/staff");
  return s;
}
