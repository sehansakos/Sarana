import type { Metadata } from "next";
import { publicPage } from "@/lib/page";
import { q } from "@/lib/db";
import type { Job } from "@/lib/jobs";
import { districtById } from "@/lib/districts";
import { isOpen, showPhone, showVehicle, telLink } from "@/lib/format";
import { AutoRefresh, DriverButton } from "@/components/small";
type P = { params: Promise<{ lang: string; token: string }> };
export const generateMetadata = async ({ params }: P): Promise<Metadata> => ({ title: (await publicPage(params)).t.driver.title, robots: { index: false } });

export default async function Page({ params }: P) {
  const { lang, t, s } = await publicPage(params);
  const [j] = await q<Job>("select * from jobs where driver_token = $1", [(await params).token]);
  const office = <a className="btn line full" href={telLink(s.hotline)}>{t.track.callUs}</a>;
  // Once the job is over the customer's details are no longer shown.
  if (!j || !isOpen(j.status))
    return <div className="page"><div className="wrap narrow"><h1>{t.driver.title}</h1><p className="lead">{j?.status === "done" ? t.driver.finished : t.driver.closed}</p><div className="stack">{office}</div></div></div>;
  const spot = j.lat !== null ? `${j.lat},${j.lng}` : `${j.place}, ${districtById(j.district)!.en}, Sri Lanka`;
  return <div className="page"><div className="wrap narrow">
    <AutoRefresh seconds={30} />
    <div className="between"><h1>{t.driver.title} {j.code}</h1><span className="tag">{showVehicle(j.vehicle_no)}</span></div>
    <p className="lead">{t.track.steps[j.status]}</p>
    <dl className="facts">
      <div><dt>{t.driver.customer}</dt><dd>{j.name}</dd></div>
      <div><dt>{t.driver.problem}</dt><dd>{t.vehicles[j.vehicle_type]}: {t.problems[j.problem]}</dd></div>
      <div><dt>{t.driver.from}</dt><dd>{[j.place, districtById(j.district)![lang]].filter(Boolean).join(", ")}</dd></div>
      <div><dt>{t.driver.to}</dt><dd>{j.destination || "-"}</dd></div>
      {j.note && <div className="wide"><dt>{t.help.note}</dt><dd>{j.note}</dd></div>}
    </dl>
    <div className="stack">
      <DriverButton token={j.driver_token!} from={j.status} label={t.driver.next[j.status as "assigned"]} failed={t.errors.failed} />
      <a className="btn dark full" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot)}`} target="_blank" rel="noreferrer">{t.driver.map}</a>
      <a className="btn line full" href={telLink(j.phone)}>{t.driver.call} <span className="nw">{showPhone(j.phone)}</span></a>
      {office}
    </div>
  </div></div>;
}
