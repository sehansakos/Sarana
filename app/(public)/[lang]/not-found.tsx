import { headers } from "next/headers";
import { dict, isLang } from "@/lib/i18n";
export default async function NotFound() {
  const seg = new URL((await headers()).get("x-url") ?? "http://x/si").pathname.split("/")[1];
  const lang = isLang(seg) ? seg : "si", t = dict[lang].notFound;
  return <div className="page"><div className="wrap narrow"><h1>{t.title}</h1><p className="lead">{t.text}</p><p style={{ marginTop: "1.4rem" }}><a className="btn dark" href={`/${lang}`}>{t.home}</a></p></div></div>;
}
