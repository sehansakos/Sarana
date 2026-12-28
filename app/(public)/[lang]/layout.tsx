import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-semi-condensed/700.css";
import "@fontsource-variable/noto-sans-sinhala";
import "@fontsource-variable/noto-sans-tamil";
import "@/app/globals.css";
import type { Metadata, Viewport } from "next";
import { publicPage } from "@/lib/page";
import { pick } from "@/lib/i18n";
import { showPhone, telLink, waLink } from "@/lib/format";
import { LangSwitch } from "@/components/small";

export const dynamic = "force-dynamic";
type P = { params: Promise<{ lang: string }> };
export const viewport: Viewport = { themeColor: "#ffcb1f" };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, t, s } = await publicPage(params);
  const brand = pick(s, "brand", lang);
  return {
    metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
    title: { default: `${brand}: ${t.metaTitle}`, template: `%s | ${brand}` },
    description: t.metaDesc,
    openGraph: { title: brand, description: t.metaDesc, siteName: brand, type: "website" },
  };
}

export default async function Layout({ children, params }: P & { children: React.ReactNode }) {
  const { lang, t, s } = await publicPage(params);
  const home = `/${lang}`, brand = pick(s, "brand", lang), office = pick(s, "office", lang), about = pick(s, "about", lang);
  const wa = waLink(s.whatsapp, t.contact.hello);
  const links: [string, string][] = [[`${home}#plans`, t.nav.plans], [`${home}#map`, t.nav.map], [`${home}#join`, t.nav.join], [`${home}/events`, t.nav.events], ["#contact", t.nav.contact]];
  return (
    <html lang={lang}>
      <body>
        <a className="skip" href="#main">{t.nav.home}</a>
        <header className="top"><div className="wrap">
          <a className="brand" href={home}>{brand}</a>
          <nav>{links.map(([h, l]) => <a key={h} href={h}>{l}</a>)}</nav>
          <LangSwitch lang={lang} label={t.langName} />
          <a className="btn dark tel" href={telLink(s.hotline)}>{showPhone(s.hotline)}</a>
          <details className="menu"><summary>{t.nav.menu}</summary><div>{links.map(([h, l]) => <a key={h} href={h}>{l}</a>)}</div></details>
        </div></header>
        <main id="main">{children}</main>
        <footer className="foot" id="contact"><div className="wrap">
          <div className="cols">
            <div>
              <p>{t.contact.hotline}</p>
              <a className="num" href={telLink(s.hotline)}>{showPhone(s.hotline)}</a>
              {about && <><h3 style={{ marginTop: "1.6rem" }}>{t.contact.about}</h3><p className="about">{about}</p></>}
            </div>
            <dl>
              <dt>{t.contact.whatsapp}</dt><dd><a href={wa}>{showPhone(s.whatsapp)}</a></dd>
              {s.email && <><dt>{t.contact.email}</dt><dd><a href={`mailto:${s.email}`}>{s.email}</a></dd></>}
            </dl>
            <dl>{office && <><dt>{t.contact.office}</dt><dd>{office}</dd></>}</dl>
          </div>
          <div className="small"><span>© {new Date().getFullYear()} {brand}</span><a href={`${home}/terms`}>{t.contact.terms}</a><a href={`${home}/privacy`}>{t.contact.privacy}</a><a href="/staff">{t.contact.staff}</a></div>
        </div></footer>
        <div className="stick"><a href={telLink(s.hotline)}>{t.hero.call}</a><a href={wa}>{t.contact.whatsapp}</a></div>
      </body>
    </html>
  );
}
