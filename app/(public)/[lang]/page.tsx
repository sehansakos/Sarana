import { publicPage } from "@/lib/page";
import { fill, pick } from "@/lib/i18n";
import { getPlans } from "@/lib/settings";
import { money, showPhone, telLink } from "@/lib/format";
import { q } from "@/lib/db";
import { Truck } from "@/components/truck";
import { Check } from "@/components/check";
import { Coverage } from "@/components/map";
import { Join } from "@/components/join";
import { News, type Event } from "@/components/news";

async function network() {
  try {
    const [carriers, garages, events] = await Promise.all([
      q<{ district: string; n: number }>("select district, count(*)::int n from carriers where status <> 'disabled' group by district"),
      q<{ district: string; n: number }>("select district, count(*)::int n from garages where active group by district"),
      q<Event>("select * from events where published order by event_date desc limit 3"),
    ]);
    return { carriers, garages, events };
  } catch (e) {
    console.error("home page data not loaded:", e);
    return { carriers: [], garages: [], events: [] };
  }
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, t, s, districts } = await publicPage(params);
  const [plans, net] = await Promise.all([getPlans(), network()]);
  const count = (rows: { district: string; n: number }[], id: string) => rows.find((r) => r.district === id)?.n ?? 0;
  const places = districts.map(([id, name]) => ({ id, name, carriers: count(net.carriers, id), garages: count(net.garages, id) }));
  const fees = { fee: money(+s.callout_fee), rate: money(+s.extra_km_rate) };
  const brand = pick(s, "brand", lang), about = pick(s, "about", lang), message = pick(s, "message", lang);
  return <>
    <section className="hero">
      <div className="wrap">
        <div className="hero-text">
          <h1>{fill(t.hero.title, { brand })}</h1>
          <p>{t.hero.text}</p>
          <div className="hero-act">
            <a className="btn dark callbig" href={telLink(s.hotline)}><span>{t.hero.call}</span><b>{showPhone(s.hotline)}</b></a>
            <a className="btn line" href={`/${lang}/help`}>{t.hero.send}</a>
            <a className="heroplan" href="#plans">{t.nav.plans}: {t.plans.title}</a>
          </div>
        </div>
        <Truck label={t.hero.truck} />
      </div>
      <div className="road" />
    </section>
    <section className="checkband"><div className="wrap"><Check t={{ check: t.check, errors: t.errors }} lang={lang} /></div></section>

    <section className="band"><div className="wrap story2">
      <h2>{t.story.title}</h2>
      <div><p>{fill(t.story.text, { brand })}</p><p className="note">{t.story.note}</p></div>
    </div></section>

    <section className="band wash" id="about"><div className="wrap">
      <h2>{fill(t.about.title, { brand })}</h2>
      {about && <p className="lead pre">{about}</p>}
      <div className="aims">
        <div><h3>{t.about.mission}</h3><p>{t.about.missionText}</p></div>
        <div><h3>{t.about.vision}</h3><p>{t.about.visionText}</p></div>
      </div>
      {message && <figure className="message"><h3>{t.about.message}</h3><blockquote className="pre">{message}</blockquote>
        {s.director_name && <figcaption><b>{s.director_name}</b>{s.director_role && <>, {s.director_role}</>}</figcaption>}</figure>}
    </div></section>

    <section className="band"><div className="wrap">
      <h2>{t.benefits.title}</h2>
      <dl className="gains">{t.benefits.items.map(([h, p]) => <div key={h}><dt>{h}</dt><dd>{p}</dd></div>)}</dl>
    </div></section>

    <section className="band wash" id="map"><div className="wrap">
      <h2 style={{ marginBottom: "2rem" }}>{t.map.title}</h2>
      <Coverage t={{ map: t.map, hero: t.hero }} places={places} hotline={s.hotline} />
      <p className="credit">{t.map.credit}: <a href="https://mapsvg.com">MapSVG</a>, CC BY 4.0</p>
    </div></section>

    {net.events.length > 0 && <section className="band"><div className="wrap">
      <div className="between"><h2>{t.events.title}</h2><a href={`/${lang}/events`}>{t.events.all}</a></div>
      <News events={net.events} lang={lang} />
    </div></section>}

    <section className="band"><div className="wrap">
      <h2>{t.how.title}</h2>
      <ol className="steps">{t.how.steps.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ol>
    </div></section>

    <section className="band wash" id="plans"><div className="wrap">
      <h2>{t.plans.title}</h2><p className="lead">{t.plans.text}</p>
      <div className="plans">
        {plans.map((p) => (
          <div className="plan" key={p.id}>
            <h3>{pick(p, "name", lang)}</h3>
            <p className="price">{t.cur} {money(p.price)}<small>{t.plans.year}</small></p>
            <p className="free">{fill(t.plans.km, { km: p.free_km })}</p>
            <ul>{pick(p, "perks", lang).split("\n").filter(Boolean).map((x) => <li key={x}>{x}</li>)}</ul>
            <a className="btn dark" href={`#join-${p.id}`}>{t.plans.choose}</a>
          </div>
        ))}
      </div>
      <div className="payg"><h3>{t.plans.none}</h3><p>{fill(t.plans.noneText, fees)}</p><p>{fill(t.plans.extra, fees)}</p></div>
    </div></section>

    <section className="band"><div className="wrap whorow">
      <div><h2>{t.who.title}</h2><ul className="who">{t.who.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
      <div><h3>{t.who.vehicles}</h3><ul className="kinds">{Object.entries(t.vehicles).map(([k, v]) => <li key={k}>{v}</li>)}</ul></div>
    </div></section>

    <section className="band wash" id="join"><div className="wrap joinrow">
      <div><h2>{t.join.title}</h2><p className="lead">{t.join.text}</p></div>
      <Join t={{ cur: t.cur, join: t.join, errors: t.errors, vehicles: t.vehicles, carriers: t.carriers }} lang={lang} districts={districts} plans={plans.map((p) => ({ id: p.id, name: pick(p, "name", lang), price: p.price }))} />
    </div></section>

    <section className="band"><div className="wrap faq">
      <h2>{t.faq.title}</h2>
      <div>{t.faq.items.map(([a, b]) => <details key={a}><summary>{a}</summary><p>{b}</p></details>)}</div>
    </div></section>
  </>;
}
