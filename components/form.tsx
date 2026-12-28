"use client";
import { createContext, useContext, useId, useRef, useState, useTransition, type ReactNode } from "react";
import { unstable_rethrow } from "next/navigation";
import type { FormState } from "@/lib/validate";

type Ctx = { fields: Record<string, string>; words: Record<string, string>; optional: string };
const FormCtx = createContext<Ctx>({ fields: {}, words: {}, optional: "optional" });

/** Sends a form without clearing what the person typed when something is wrong. */
export function useSend(action: (fd: FormData) => Promise<FormState | void>) {
  const [state, setState] = useState<FormState>({});
  const [pending, start] = useTransition();
  const ref = useRef<HTMLFormElement>(null);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const fd = new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter);
    start(async () => {
      let next: FormState;
      try {
        next = (await action(fd)) ?? { ok: true };
      } catch (err) {
        unstable_rethrow(err); // lets redirects through
        next = { error: "failed" };
      }
      start(() => setState(next));
      const first = next.fields && Object.keys(next.fields);
      if (first?.length) requestAnimationFrame(() => {
        const bad = [...(ref.current?.querySelectorAll<HTMLElement>("[name]") ?? [])].find((el) => first.includes(el.getAttribute("name")!));
        bad?.focus();
      });
    });
  };
  return { state, setState, pending, ref, onSubmit };
}

export function FormWords({ state, words, optional, children }: { state: FormState; words: Record<string, string>; optional: string; children: ReactNode }) {
  return <FormCtx value={{ fields: state.fields ?? {}, words, optional }}>{children}</FormCtx>;
}

type FieldProps = {
  name: string; label: string; optional?: boolean; wide?: boolean; options?: [string, string][]; area?: boolean; empty?: string; hint?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name">;

export function Field({ name, label, optional, wide, options, area, empty, hint, ...rest }: FieldProps) {
  const id = useId();
  const { fields, words, optional: opt } = useContext(FormCtx);
  const code = fields[name];
  const common = { id, name, "aria-invalid": code ? true : undefined, "aria-describedby": code || hint ? id + "-m" : undefined } as const;
  return (
    <div className={"field" + (wide ? " wide" : "")}>
      <label htmlFor={id}>{label}{optional && <span className="opt"> ({opt})</span>}</label>
      {options ? (
        <select {...common} defaultValue={(rest.defaultValue as string) ?? ""}>
          {empty !== undefined && <option value="">{empty}</option>}
          {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
      ) : area ? (
        <textarea {...common} rows={3} defaultValue={rest.defaultValue as string} placeholder={rest.placeholder} />
      ) : (
        <input type="text" {...rest} {...common} />
      )}
      {(code || hint) && <p id={id + "-m"} className={code ? "bad" : "hint"}>{code ? (words[code] ?? words.check) : hint}</p>}
    </div>
  );
}

export function FieldError({ name }: { name: string }) {
  const { fields, words } = useContext(FormCtx);
  return fields[name] ? <p className="bad">{words[fields[name]] ?? words.check}</p> : null;
}
/** Hidden from people. Robots fill it and give themselves away. */
export const Trap = () => <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>;
