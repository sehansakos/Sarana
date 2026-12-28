import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { publicPage } from "@/lib/page";
import { q } from "@/lib/db";
import { pick } from "@/lib/i18n";
import { showDate, showVehicle, today } from "@/lib/format";
import { baseUrl } from "@/lib/url";
type P = { params: Promise<{ lang: string; token: string }> };
export const generateMetadata = async ({ params }: P): Promise<Metadata> => ({ title: (await publicPage(params)).t.card.title, robots: { index: false } });

export default async function Page({ params }: P) {
  const { lang, t, s } = await publicPage(params);
  const { token } = await params;
  const [m] = await q("select m.*, p.name_en plan_en, p.name_si plan_si, p.name_ta plan_ta from members m join plans p on p.id = m.plan_id where card_token = $1", [token]);
  if (!m) notFound();
  const now = today();
  const state = m.cancelled ? "cancelled" : m.ends_on < now ? "expired" : m.starts_on > now ? "future" : "active";
  const qr = await QRCode.toString(`${await baseUrl()}/${lang}/card/${token}`, { type: "svg", margin: 0 });
  return <div className="page"><div className="wrap narrow">
    <h1 style={{ marginBottom: "1.4rem" }}>{t.card.title}</h1>
    <div className="mcard">
      <div className="between"><b>{pick(s, "brand", lang)}</b><span className={"state " + state}>{t.card[state]}</span></div>
      <span className="tag">{showVehicle(m.vehicle_no)}</span>
      <div className="low">
        <dl className="facts" style={{ margin: 0 }}>
          <div className="wide"><dt>{m.member_no}</dt><dd>{m.name}</dd></div>
          <div><dt>{t.card.plan}</dt><dd>{m["plan_" + lang]}</dd></div>
          <div><dt>{state === "future" ? t.card.from : t.card.valid}</dt><dd>{showDate(state === "future" ? m.starts_on : m.ends_on, lang)}</dd></div>
        </dl>
        <div className="qr" aria-hidden="true" dangerouslySetInnerHTML={{ __html: qr }} />
      </div>
    </div>
    <p className="lead">{t.card.show}</p>
    <p style={{ marginTop: "1.2rem" }} className="noprint"><a className="btn dark" href={`/${lang}/help`}>{t.card.help}</a></p>
  </div></div>;
}
