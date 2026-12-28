"use client";
import { useState } from "react";
import { MAP, MAP_VIEWBOX } from "@/lib/map";
import type { Dict } from "@/lib/i18n";
import { showPhone, telLink } from "@/lib/format";

type Place = { id: string; name: string; carriers: number; garages: number };
export function Coverage({ t, places, hotline }: { t: Pick<Dict, "map" | "hero">; places: Place[]; hotline: string }) {
  const [id, setId] = useState("");
  const total = { carriers: places.reduce((n, p) => n + p.carriers, 0), garages: places.reduce((n, p) => n + p.garages, 0) };
  const sel = places.find((p) => p.id === id);
  const show = sel ?? { name: t.map.all, ...total };
  return (
    <div className="coverage">
      <svg viewBox={MAP_VIEWBOX} className="island" role="img" aria-label={t.map.title}>
        {places.map((p) => <path key={p.id} d={MAP[p.id].d} className={(p.carriers ? "has" : "") + (p.id === id ? " sel" : "")} onClick={() => setId(p.id === id ? "" : p.id)}><title>{p.name}</title></path>)}
        {places.filter((p) => p.carriers).map((p) => <g key={p.id} className="count"><circle cx={MAP[p.id].x} cy={MAP[p.id].y} r="15" /><text x={MAP[p.id].x} y={MAP[p.id].y + 6}>{p.carriers}</text></g>)}
      </svg>
      <div className="coverage-side">
        <label className="field"><span>{t.map.text}</span>
          <select value={id} onChange={(e) => setId(e.target.value)}>
            <option value="">{t.map.all}</option>
            {places.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
        <div className="coverage-now" aria-live="polite">
          <h3>{show.name}</h3>
          {total.carriers === 0 ? <p>{t.map.empty}</p> : <>
            <p className="nums"><span><b>{show.carriers}</b> {t.map.carriers}</span><span><b>{show.garages}</b> {t.map.garages}</span></p>
            {sel && sel.carriers === 0 && <p>{t.map.none}</p>}
          </>}
          <a className="btn yellow" href={telLink(hotline)}>{t.hero.call} {showPhone(hotline)}</a>
        </div>
      </div>
    </div>
  );
}
