import "./env";
import { db } from "../lib/db";
import { seed } from "../lib/seed";

// For the live database. On your own computer the site does this by itself.
async function main() {
  const given = process.env.ADMIN_PASSWORD;
  if (given && given.length < 10) throw new Error("ADMIN_PASSWORD must have at least 10 characters.");
  const d = await db();
  await seed(d.q, d.exec, process.argv.includes("--reset-password"));
  await d.end();
  console.log("Database is ready.");
}
main().catch((e) => { console.error("Setup failed:", e.message); process.exit(1); });
