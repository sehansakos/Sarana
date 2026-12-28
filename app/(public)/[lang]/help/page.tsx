import type { Metadata } from "next";
import { publicPage } from "@/lib/page";
import { showPhone, telLink } from "@/lib/format";
import { Help } from "@/components/help";
type P = { params: Promise<{ lang: string }> };
export const generateMetadata = async ({ params }: P): Promise<Metadata> => ({ title: (await publicPage(params)).t.help.title });
export default async function Page({ params }: P) {
  const { lang, t, s, districts } = await publicPage(params);
  return <div className="page wash"><div className="wrap narrow">
    <h1>{t.help.title}</h1>
    <div className="callfirst"><p>{t.help.text}</p><a className="btn dark" href={telLink(s.hotline)}>{t.hero.call} {showPhone(s.hotline)}</a></div>
    <p className="danger">{t.help.danger}</p>
    <Help t={{ help: t.help, join: t.join, errors: t.errors, vehicles: t.vehicles, problems: t.problems }} lang={lang} districts={districts} />
  </div></div>;
}
