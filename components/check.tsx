"use client";
import { checkMembership } from "@/app/(public)/actions";
import { fill, type Dict, type Lang } from "@/lib/i18n";
import { showDate } from "@/lib/format";
import { Field, FormWords, useSend } from "./form";

export function Check({ t, lang }: { t: Pick<Dict, "check" | "errors">; lang: Lang }) {
  const { state, pending, ref, onSubmit } = useSend(checkMembership);
  const d = state.data;
  const say = d && (d.state === "none" ? t.check.none : fill(t.check[d.state as "active"], { plan: d[lang], date: showDate(d.date, lang) }));
  return (
    <FormWords state={state} words={t.errors} optional="">
      <form ref={ref} onSubmit={onSubmit} noValidate className="check">
        <h2>{t.check.title}</h2>
        <div className="check-row">
          <div className="plate"><Field name="vehicle_no" label={t.check.vehicle} placeholder="CAB-1234" autoCapitalize="characters" autoComplete="off" spellCheck={false} maxLength={16} /></div>
          <Field name="phone" label={t.check.phone} type="tel" autoComplete="tel" placeholder="077 123 4567" />
          <button className="btn dark" disabled={pending}>{t.check.button}</button>
        </div>
        <div role="status">
          {say && <p className={"answer " + d!.state}>{say}</p>}
          {state.error && !state.fields && <p className="answer expired">{t.errors[state.error]}</p>}
        </div>
      </form>
    </FormWords>
  );
}
