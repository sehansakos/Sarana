import "./env";
import { db, q } from "../lib/db";
import { newToken } from "../lib/auth";
import { addDays, today, yearEnd } from "../lib/format";

// Sample carriers, garages and one member, for trying the system on your own computer only.
async function main() {
  if (process.env.DATABASE_URL && !process.argv.includes("--yes")) throw new Error("DATABASE_URL is set. Sample data is not for a live site. Add --yes if you are sure.");
  const districts = ["colombo", "colombo", "gampaha", "kandy", "kandy", "galle", "kurunegala", "matale", "jaffna", "badulla"];
  for (const [i, d] of districts.entries())
    await q("insert into carriers (name, phone, vehicle_no, type, district, status) values ($1,$2,$3,'flatbed',$4,'available') on conflict do nothing", [`Sample carrier ${i + 1}`, `070000000${i}`, `LX${1000 + i}`, d]);
  for (const d of ["colombo", "kandy", "galle"]) await q("insert into garages (name, phone, district, hours, services) select $1,'0700000099',$2,'8.00 to 18.00','Engine, tyres' where not exists (select 1 from garages where name=$1)", [`Sample garage ${d}`, d]);
  const start = addDays(today(), -30);
  await q(`insert into members (name, phone, district, vehicle_no, vehicle_type, make, model, plan_id, starts_on, ends_on, card_token) values ('Sample Member','0771234567','kandy','CAB1234','car','Toyota','Aqua','standard',$1,$2,$3) on conflict do nothing`, [start, yearEnd(start), newToken()]);
  await (await db()).end();
  console.log("Sample data added. Try the membership check with CAB-1234 and 077 123 4567.");
}
main().catch((e) => { console.error(e.message); process.exit(1); });
