"use client";
import { useState } from "react";
import { askForCarrier } from "@/app/(public)/actions";
import { fill, type Dict, type Lang } from "@/lib/i18n";
import { DISTRICTS, kmBetween } from "@/lib/districts";
import { PROBLEMS, VEHICLE_TYPES } from "@/lib/format";
import { Field, FormWords, Trap, useSend } from "./form";

type Spot = { lat: number; lng: number; m: number };
export function Help({ t, lang, districts }: { t: Pick<Dict, "help" | "join" | "errors" | "vehicles" | "problems">; lang: Lang; districts: [string, string][] }) {
  const { state, pending, ref, onSubmit } = useSend((fd) => askForCarrier(lang, fd));
  const [spot, setSpot] = useState<Spot | null>(null);
  const [geo, setGeo] = useState<"" | "busy" | "failed">("");
  const h = t.help, j = t.join;

  const locate = () => {
    if (!navigator.geolocation) return setGeo("failed");
    setGeo("busy");
    navigator.geolocation.getCurrentPosition(({ coords: c }) => {
      const here = { lat: c.latitude, lng: c.longitude, m: Math.round(c.accuracy) };
      // Outside Sri Lanka or too vague to send a truck to.
      if (here.lat < 5.5 || here.lat > 10.2 || here.lng < 79 || here.lng > 82.3 || here.m > 5000) return setGeo("failed");
      setSpot(here);
      setGeo("");
      const select = ref.current?.elements.namedItem("district") as HTMLSelectElement | null;
      if (select && !select.value) select.value = [...DISTRICTS].sort((a, b) => kmBetween(here, a) - kmBetween(here, b))[0].id;
    }, () => setGeo("failed"), { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 });
  };

  return (
    <FormWords state={state} words={t.errors} optional={j.optional}>
      <form ref={ref} onSubmit={onSubmit} noValidate className="panel">
        <fieldset>
          <legend>{h.where}</legend>
          <input type="hidden" name="lat" value={spot?.lat ?? ""} />
          <input type="hidden" name="lng" value={spot?.lng ?? ""} />
          <div className="locate" role="status">
            {spot ? <><p className="ok">{fill(h.located, { m: spot.m })}</p><button type="button" className="link" onClick={() => setSpot(null)}>{h.remove}</button></>
              : <button type="button" className="btn yellow" onClick={locate} disabled={geo === "busy"}><Pin />{geo === "busy" ? h.locating : h.locate}</button>}
            {geo === "failed" && <p className="bad">{h.noLocation}</p>}
          </div>
          <div className="grid2">
            <Field name="place" label={h.place} hint={h.placeHint} />
            <Field name="district" label={j.district} options={districts} empty={j.select} />
          </div>
        </fieldset>
        <fieldset>
          <legend>{j.vehicle}</legend>
          <div className="grid2">
            <Field name="vehicle_no" label={j.vehicleNo} placeholder="CAB-1234" autoCapitalize="characters" autoComplete="off" />
            <Field name="vehicle_type" label={j.type} options={VEHICLE_TYPES.map((v) => [v, t.vehicles[v]])} empty={j.select} />
            <Field name="problem" label={h.problem} options={PROBLEMS.map((v) => [v, t.problems[v]])} empty={j.select} />
            <Field name="destination" label={h.destination} placeholder={h.destinationHint} optional />
          </div>
        </fieldset>
        <fieldset>
          <legend>{j.you}</legend>
          <div className="grid2">
            <Field name="name" label={j.name} autoComplete="name" />
            <Field name="phone" label={j.phone} type="tel" autoComplete="tel" placeholder="077 123 4567" />
            <Field name="note" label={h.note} area wide optional />
          </div>
        </fieldset>
        <Trap />
        {state.error && <p className="alert" role="alert">{t.errors[state.error] ?? t.errors.failed}</p>}
        <button className="btn dark big" disabled={pending}>{pending ? j.sending : h.send}</button>
      </form>
    </FormWords>
  );
}
const Pin = () => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>;
