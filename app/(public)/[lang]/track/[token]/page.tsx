import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publicPage } from "@/lib/page";
import { q } from "@/lib/db";
import type { Job } from "@/lib/jobs";
import { fill } from "@/lib/i18n";
import { JOB_STEPS, isOpen, showPhone, showVehicle, telLink } from "@/lib/format";
import { AutoRefresh } from "@/components/small";
type P = { params: Promise<{ lang: string; token: string }> };
export const generateMetadata = async ({ params }: P): Promise<Metadata> => ({ title: (await publicPage(params)).t.track.title, robots: { index: false } });

export default async function Page({ params }: P) {
  const { t, s } = await publicPage(params);
  const [j] = await q<Job & { driver: string; driver_phone: string; truck: string }>(
    "select j.*, c.name driver, c.phone driver_phone, c.vehicle_no truck from jobs j left join carriers c on c.id = j.carrier_id where track_token = $1", [(await params).token]);
  if (!j) notFound();
  const at = JOB_STEPS.indexOf(j.status as any), open = isOpen(j.status);
  return <div className="page"><div className="wrap narrow">
    {open && <AutoRefresh seconds={15} />}
    <div className="between"><h1>{t.track.title}</h1><span className="tag">{showVehicle(j.vehicle_no)}</span></div>
    <p className="lead">{t.track.code} {j.code}{open && ". " + t.track.keep}</p>
    {j.status === "cancelled" ? <p className="danger" style={{ marginTop: "1.5rem" }}>{t.track.steps.cancelled}</p> : (
      <ol className="progress" aria-live="polite">{JOB_STEPS.map((x, i) => (
        <li key={x} className={i < at || j.status === "done" ? "past" : i === at ? "now" : ""} aria-current={i === at ? "step" : undefined}>
          {t.track.steps[x]}
          {i === at && x === "new" && <p>{t.track.wait}</p>}
          {i === at && (x === "assigned" || x === "enroute") && j.eta_min ? <p>{fill(t.track.eta, { m: j.eta_min })}</p> : null}
        </li>))}</ol>)}
    {open && j.driver && <div className="panel"><h2 style={{ fontSize: "1.3rem" }}>{t.track.carrier}</h2>
      <p style={{ margin: ".6rem 0 1rem" }}>{j.driver} <span className="tag" style={{ fontSize: "1.1rem", marginLeft: ".5rem" }}>{showVehicle(j.truck)}</span></p>
      <a className="btn yellow full" href={telLink(j.driver_phone)}>{t.track.callDriver} <span className="nw">{showPhone(j.driver_phone)}</span></a></div>}
    <div className="stack"><a className="btn line" href={telLink(s.hotline)}>{t.track.callUs} <span className="nw">{showPhone(s.hotline)}</span></a></div>
    {open && <p className="hint" style={{ marginTop: "1rem" }}>{t.track.refresh}</p>}
  </div></div>;
}
