"use client";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { driverNext } from "@/app/(public)/actions";
import { LANGS, type Lang } from "@/lib/i18n";

/** Reloads the data on this page every few seconds while it is visible. */
export function AutoRefresh({ seconds }: { seconds: number }) {
  const router = useRouter();
  useEffect(() => {
    const id = setInterval(() => document.visibilityState === "visible" && router.refresh(), seconds * 1000);
    const back = () => document.visibilityState === "visible" && router.refresh();
    document.addEventListener("visibilitychange", back);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", back); };
  }, [router, seconds]);
  return null;
}

const NAMES: Record<Lang, string> = { si: "සිංහල", en: "English", ta: "தமிழ்" };
export function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const path = usePathname();
  return (
    <div className="langs" role="group" aria-label={label}>
      {LANGS.map((l) => (
        <a key={l} href={path.replace(/^\/(si|en|ta)(?=\/|$)/, "/" + l)} lang={l} hrefLang={l} aria-current={l === lang ? "true" : undefined}
          onClick={() => { document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`; }}>{NAMES[l]}</a>
      ))}
    </div>
  );
}

export function DriverButton({ token, from, label, failed }: { token: string; from: string; label: string; failed: string }) {
  const [pending, start] = useTransition();
  const [bad, setBad] = useState(false);
  return <>
    <button className="btn yellow big full" disabled={pending} onClick={() => start(async () => {
      const r = await driverNext(token, from).catch(() => ({ error: "failed" }));
      setBad(!!r.error);
    })}>{label}</button>
    {bad && <p className="alert" role="alert">{failed}</p>}
  </>;
}
