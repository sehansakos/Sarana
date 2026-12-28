import type { Metadata } from "next";
import { publicPage } from "@/lib/page";
import { fill } from "@/lib/i18n";
import { money } from "@/lib/format";
type P = { params: Promise<{ lang: string }> };
export const generateMetadata = async ({ params }: P): Promise<Metadata> => ({ title: (await publicPage(params)).t.contact.terms });
export default async function Page({ params }: P) {
  const { t, s } = await publicPage(params);
  return <div className="page"><div className="wrap narrow legal"><h1>{t.contact.terms}</h1><p className="lead">{t.legal.updated}</p>
    {t.legal.terms.map(([h, p]) => <section key={h}><h2>{h}</h2><p>{fill(p, { rate: money(+s.extra_km_rate) })}</p></section>)}
  </div></div>;
}
