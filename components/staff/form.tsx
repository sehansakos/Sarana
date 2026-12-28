"use client";
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { unstable_rethrow } from "next/navigation";
import type { FormState } from "@/lib/validate";
import { FormWords, useSend } from "@/components/form";

const WORDS: Record<string, string> = {
  required: "Fill this in.", name: "Enter a name.", phone: "Enter a Sri Lankan number, such as 077 123 4567.", email: "Check the email address.", district: "Choose a district.",
  vehicle: "Enter the number as on the plate, such as CAB-1234.", choose: "Choose one.", check: "Check this value.", link: "Use a full link that starts with https://", password: "Use at least 10 characters.",
  wrong: "That is not your current password.", used: "Another account uses this email.", duplicate: "This vehicle number is already registered.",
};
const ERRORS: Record<string, string> = {
  check: "Fix the marked fields.", login: "Email or password is not right.", limit: "Too many tries. Wait 15 minutes.", taken: "That carrier was just taken or the job has moved on. Choose another.",
  moved: "This has already been changed by someone else. The page shows the latest.", duplicate: "This vehicle number is already registered.", busy: "This carrier is on a job. It becomes free when the job ends.",
  renewed: "This membership cannot be renewed: it is cancelled or already paid for next year.", self: "You cannot remove your own admin access.", failed: "That did not go through. Please try again.",
};

export function ActionForm({ action, children, submit, className }: { action: (fd: FormData) => Promise<FormState>; children: ReactNode; submit: string; className?: string }) {
  const { state, pending, ref, onSubmit } = useSend(action);
  return (
    <FormWords state={state} words={WORDS} optional="optional">
      <form ref={ref} onSubmit={onSubmit} noValidate className={className}>
        {children}
        {state.error && <p className="alert" role="alert">{ERRORS[state.error] ?? ERRORS.failed}</p>}
        <div className="act"><button className="btn dark" disabled={pending}>{submit}</button>{state.ok && !pending && <span className="ok" role="status">Saved</span>}</div>
      </form>
    </FormWords>
  );
}

export function ActionButton({ action, children, confirm: ask, className = "btn line" }: { action: () => Promise<FormState>; children: ReactNode; confirm?: string; className?: string }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  return <span className="actbtn">
    <button type="button" className={className} disabled={pending} onClick={() => {
      if (ask && !confirm(ask)) return;
      start(async () => {
        try { setError((await action()).error ?? ""); } catch (e) { unstable_rethrow(e); setError("failed"); }
      });
    }}>{children}</button>
    {error && <span className="bad" role="alert">{ERRORS[error] ?? ERRORS.failed}</span>}
  </span>;
}

/** Beeps and changes the tab title when a new request comes in. Browsers allow sound after the first click on the page. */
export function JobBell({ latest, waiting }: { latest: number; waiting: number }) {
  const seen = useRef(latest);
  useEffect(() => {
    document.title = waiting ? `(${waiting}) Waiting | Jobs` : "Jobs";
    if (latest <= seen.current) return;
    seen.current = latest;
    try {
      const a = new AudioContext();
      [0, 0.35, 0.7].forEach((t) => {
        const o = a.createOscillator(), g = a.createGain();
        o.frequency.value = 880; g.gain.value = 0.2; o.connect(g).connect(a.destination);
        o.start(a.currentTime + t); o.stop(a.currentTime + t + 0.2);
      });
      setTimeout(() => a.close(), 1500);
    } catch { /* no sound on this device */ }
  }, [latest, waiting]);
  return null;
}
export function CopyLink({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return <button type="button" className="btn line" onClick={() => navigator.clipboard.writeText(text).then(() => setDone(true), () => prompt("Copy this link", text))}>{done ? "Copied" : "Copy link"}</button>;
}
