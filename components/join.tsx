"use client";
import { useEffect, useRef, useState } from "react";
import { sendEnquiry } from "@/app/(public)/actions";
import { fill, type Dict, type Lang } from "@/lib/i18n";
import { CARRIER_TYPES, VEHICLE_TYPES, money } from "@/lib/format";
import { Field, FieldError, FormWords, Trap, useSend } from "./form";

type Kind = "member" | "carrier" | "garage";
const KINDS: Kind[] = ["member", "carrier", "garage"];
type Props = { t: Pick<Dict, "cur" | "join" | "errors" | "vehicles" | "carriers">; lang: Lang; districts: [string, string][]; plans: { id: string; name: string; price: number }[] };

export function Join(props: Props) {
  const { t } = props;
  const [kind, setKind] = useState<Kind>("member");
  const [plan, setPlan] = useState(props.plans[0]?.id ?? "");
  const tabs = useRef<HTMLDivElement>(null);
  // Plan buttons higher on the page link to #join-<plan>.
  useEffect(() => {
    const read = () => {
      const id = location.hash.replace("#join-", "");
      if (props.plans.some((p) => p.id === id)) { setKind("member"); setPlan(id); document.getElementById("join")?.scrollIntoView(); }
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, [props.plans]);
  const key = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const i = (KINDS.indexOf(kind) + step + 3) % 3;
    setKind(KINDS[i]);
    (tabs.current?.children[i] as HTMLElement).focus();
  };
  return (
    <div className="panel">
      <div className="tabs" role="tablist" ref={tabs} onKeyDown={key}>
        {KINDS.map((k) => (
          <button key={k} type="button" role="tab" id={"tab-" + k} aria-selected={k === kind} aria-controls="join-form" tabIndex={k === kind ? 0 : -1} onClick={() => setKind(k)}>{t.join.tabs[k]}</button>
        ))}
      </div>
      <div id="join-form" role="tabpanel" aria-labelledby={"tab-" + kind}>
        <OneForm key={kind} kind={kind} plan={plan} setPlan={setPlan} {...props} />
      </div>
    </div>
  );
}

function OneForm({ kind, t, lang, districts, plans, plan, setPlan }: Props & { kind: Kind; plan: string; setPlan: (p: string) => void }) {
  const j = t.join;
  const { state, setState, pending, ref, onSubmit } = useSend((fd) => sendEnquiry(kind, lang, fd));
  if (state.ok)
    return (
      <div className="sent" role="status">
        <h3>{j.done}</h3>
        <p>{fill(j.doneText, state.data ?? {})}</p>
        <button type="button" className="btn line" onClick={() => setState({})}>{j.again}</button>
      </div>
    );
  return (
    <FormWords state={state} words={t.errors} optional={j.optional}>
      <form ref={ref} onSubmit={onSubmit} noValidate>
        <p className="intro">{j.intro[kind]}</p>
        <fieldset>
          <legend>{j.you}</legend>
          <div className="grid2">
            <Field name="name" label={j.name} autoComplete="name" />
            <Field name="phone" label={j.phone} type="tel" autoComplete="tel" placeholder="077 123 4567" />
            <Field name="email" label={j.email} type="email" autoComplete="email" optional />
            <Field name="district" label={j.district} options={districts} empty={j.select} />
            <Field name="address" label={j.address} area wide optional={kind !== "garage"} />
          </div>
        </fieldset>
        <fieldset>
          <legend>{kind === "member" ? j.vehicle : j[kind]}</legend>
          <div className="grid2">
            {kind === "member" && <>
              <Field name="vehicle_no" label={j.vehicleNo} placeholder="CAB-1234" autoCapitalize="characters" autoComplete="off" />
              <Field name="vehicle_type" label={j.type} options={VEHICLE_TYPES.map((v) => [v, t.vehicles[v]])} empty={j.select} />
              <Field name="make" label={j.make} placeholder="Toyota" />
              <Field name="model" label={j.model} placeholder="Aqua" />
              <Field name="year" label={j.year} placeholder="2016" inputMode="numeric" maxLength={4} optional />
            </>}
            {kind === "carrier" && <>
              <Field name="business" label={j.business} autoComplete="organization" />
              <Field name="vehicle_no" label={j.vehicleNo} placeholder="LK-1234" autoCapitalize="characters" autoComplete="off" />
              <Field name="carrier_type" label={j.type} options={CARRIER_TYPES.map((v) => [v, t.carriers[v]])} empty={j.select} />
              <Field name="capacity" label={j.capacity} inputMode="numeric" optional />
              <Field name="areas" label={j.areas} area wide />
            </>}
            {kind === "garage" && <>
              <Field name="garage_name" label={j.garageName} autoComplete="organization" />
              <Field name="hours" label={j.hours} />
              <Field name="services" label={j.services} area wide />
            </>}
          </div>
          {kind === "member" && (
            <div className="choices" role="radiogroup" aria-label={j.plan}>
              {plans.map((p) => (
                <label key={p.id}><input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} /><span>{p.name}</span><b>{t.cur} {money(p.price)}</b></label>
              ))}
              <FieldError name="plan" />
            </div>
          )}
        </fieldset>
        <Trap />
        <label className="agree"><input type="checkbox" name="agree" /><span>{j.agree} <a href={`/${lang}/privacy`} target="_blank">{j.privacy}</a></span></label>
        <FieldError name="agree" />
        {state.error && <p className="alert" role="alert">{t.errors[state.error] ?? t.errors.failed}</p>}
        <button className="btn dark" disabled={pending}>{pending ? j.sending : j.send}</button>
      </form>
    </FormWords>
  );
}
