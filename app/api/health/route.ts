import { q } from "@/lib/db";
export const dynamic = "force-dynamic";
// Point a free uptime monitor at /api/health to hear about problems before customers do.
export async function GET() {
  try { await q("select 1 from settings limit 1"); return Response.json({ ok: true }); }
  catch { return Response.json({ ok: false }, { status: 503 }); }
}
