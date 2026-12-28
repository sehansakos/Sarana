"use client";
import { useParams } from "next/navigation";
import { dict, isLang } from "@/lib/i18n";
export default function Error({ reset }: { reset: () => void }) {
  const { lang } = useParams<{ lang: string }>();
  const t = dict[isLang(lang) ? lang : "si"];
  return <div className="page"><div className="wrap narrow"><h1>{t.errors.failed}</h1><p style={{ marginTop: "1.4rem" }}><button className="btn dark" onClick={reset}>↻</button></p></div></div>;
}
