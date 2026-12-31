import "./env";
import { readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { db, q } from "../lib/db";
import { hashPassword } from "../lib/auth";
import { DEFAULT_PLANS, DEFAULT_SETTINGS } from "../config/site";

// Creates the tables, the starting plans and settings, and the first admin.
// Safe to run again: it never overwrites what is already there.
async function main() {
  const d = await db();
  await d.exec(readFileSync("db/schema.sql", "utf8"));
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS))
    await q("insert into settings values ($1, $2) on conflict do nothing", [k, v]);
  // Databases made with the earlier sample name move to the new one.
  await q("update settings set value = 'Oxiaura' where key like 'brand_%' and value in ('Sarana Roadside', 'සරණ මාර්ග සහාය', 'சரண வீதி உதவி')");
  for (const p of DEFAULT_PLANS)
  {
    const cols = Object.keys(p), vals = Object.values(p);
    // Adds a missing plan, and replaces one that is still the earlier sample. Plans you edited stay as they are.
    await q(`insert into plans (${cols}) values (${cols.map((_, i) => "$" + (i + 1))})
      on conflict (id) do update set ${cols.map((c) => `${c}=excluded.${c}`)}
      where (plans.name_en, plans.price) in (('Standard', 5000), ('Long distance', 7500))`, vals);
  }

  const reset = process.argv.includes("--reset-password");
  const email = (process.env.ADMIN_EMAIL || "admin@example.com").trim().toLowerCase();
  const [admin] = await q("select id from staff where role = 'admin' and active limit 1");
  if (!admin || reset) {
    const given = process.env.ADMIN_PASSWORD;
    if (given && given.length < 10) throw new Error("ADMIN_PASSWORD must have at least 10 characters.");
    const password = given || randomBytes(9).toString("base64url");
    await q(`insert into staff (name, email, role, password_hash) values ($1,$2,'admin',$3)
      on conflict (email) do update set password_hash = excluded.password_hash, active = true, role = 'admin'`,
      [process.env.ADMIN_NAME || "Admin", email, await hashPassword(password)]);
    console.log(`Admin account: ${email}`);
    console.log(given ? "Password: the one in ADMIN_PASSWORD" : `Password: ${password}   <- write this down, it is shown once`);
  }
  await d.end();
  console.log("Database is ready.");
}
main().catch((e) => { console.error("Setup failed:", e.message); process.exit(1); });
