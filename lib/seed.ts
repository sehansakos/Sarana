import { readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import path from "node:path";
import { DEFAULT_PLANS, DEFAULT_SETTINGS } from "@/config/site";
import type { Q } from "./db";
import { hashPassword } from "./password";

/** Creates the tables, starting plans, settings and first admin. Safe to repeat: your own changes are kept. */
export async function seed(q: Q, exec: (sql: string) => Promise<void>, resetPassword = false) {
  await exec(readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8"));
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS))
    await q("insert into settings values ($1, $2) on conflict do nothing", [k, v]);
  // Databases made with the earlier sample name move to the new one.
  await q("update settings set value = 'Oxiaura' where key like 'brand_%' and value in ('Sarana Roadside', 'සරණ මාර්ග සහාය', 'சரண வீதி உதவி')");
  for (const p of DEFAULT_PLANS) {
    const cols = Object.keys(p), vals = Object.values(p);
    // Adds a missing plan, and replaces one that is still the earlier sample. Plans you edited stay as they are.
    await q(`insert into plans (${cols}) values (${cols.map((_, i) => "$" + (i + 1))})
      on conflict (id) do update set ${cols.map((c) => `${c}=excluded.${c}`)}
      where (plans.name_en, plans.price) in (('Standard', 5000), ('Long distance', 7500))`, vals);
  }
  const [admin] = await q("select id from staff where role = 'admin' and active limit 1");
  if (admin && !resetPassword) return;
  const email = (process.env.ADMIN_EMAIL || "admin@example.com").trim().toLowerCase();
  const given = (process.env.ADMIN_PASSWORD ?? "").length >= 10 ? process.env.ADMIN_PASSWORD! : "";
  const password = given || randomBytes(9).toString("base64url");
  await q(`insert into staff (name, email, role, password_hash) values ($1,$2,'admin',$3)
    on conflict (email) do update set password_hash = excluded.password_hash, active = true, role = 'admin'`,
    [process.env.ADMIN_NAME || "Admin", email, await hashPassword(password)]);
  console.log(`\nStaff sign-in: /staff\nAdmin account: ${email}`);
  console.log(given ? "Password: the one in ADMIN_PASSWORD\n" : `Password: ${password}   <- write this down, it is shown once\n`);
}
