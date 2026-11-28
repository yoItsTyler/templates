"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BUDGETS, LIMITS, PROJECT_TYPES, TIMELINES, buildSource, leadFormSchema } from "@/lib/leads";
import { firebaseConfigured, submitLead } from "@/lib/firebase";
import { CALENDLY_URL } from "@/lib/site";
import s from "./LeadForm.module.css";

type Errors = Partial<Record<string, string>>;
type Status = "idle" | "sending" | "done" | "failed";

const EMAIL_FALLBACK = "[VERIFY: public contact email address]";

function Fallback({ intro }: { intro: string }) {
  return (
    <div className={s.result}>
      <p>{intro}</p>
      <p><a className="btn" href={CALENDLY_URL}>Book a call</a></p>
      <p>Or email us at {EMAIL_FALLBACK}.</p>
    </div>
  );
}

function Select({ id, label, options, error }: { id: string; label: string; options: readonly string[]; error?: string }) {
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      <select id={id} name={id} defaultValue="" required aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined}>
        <option value="" disabled>Choose one</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      {error && <p id={`${id}-err`} className={s.error}>{error}</p>}
    </div>
  );
}

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const hasErrors = Object.keys(errors).length > 0;

  useEffect(() => { if (hasErrors) summaryRef.current?.focus(); }, [errors, hasErrors]);
  useEffect(() => { if (status === "done" || status === "failed") resultRef.current?.focus(); }, [status]);

  if (!firebaseConfigured) return <Fallback intro="Our enquiry form is not available right now. Booking a call is the fastest way to reach us." />;

  if (status === "done") {
    return (
      <div className={s.result} ref={resultRef} tabIndex={-1} role="status">
        <h3>Thank you. We have your enquiry.</h3>
        <p>We read every enquiry. Book a call now to pick a time that suits you.</p>
        <p><a className="btn" href={CALENDLY_URL}>Book a call</a></p>
      </div>
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = leadFormSchema.safeParse({ ...raw, message: raw.message ?? "" });
    if (!parsed.success) {
      const next: Errors = {};
      for (const i of parsed.error.issues) next[String(i.path[0])] ??= i.message;
      setErrors(next);
      return;
    }
    setErrors({});
    if (parsed.data.website) { setStatus("done"); return; } // honeypot: pretend success, store nothing
    setStatus("sending");
    try {
      await submitLead(parsed.data, buildSource(window.location.search, document.referrer));
      // GA4: project type and budget only, no PII.
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", {
        project_type: parsed.data.projectType,
        budget: parsed.data.budget,
      });
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  const labels: Record<string, string> = { name: "Name", email: "Work email", company: "Company", projectType: "Project type", budget: "Budget range", timeline: "Timeline", message: "Message" };

  return (
    <form className={s.form} onSubmit={onSubmit} noValidate>
      {status === "failed" && (
        <div className={s.result} ref={resultRef} tabIndex={-1} role="alert">
          <h3>We could not send your enquiry</h3>
          <p>Please try again, or book a call directly at <a href={CALENDLY_URL}>Calendly</a>.</p>
        </div>
      )}
      {hasErrors && (
        <div className={s.summary} ref={summaryRef} tabIndex={-1} role="alert">
          <h3>Please fix {Object.keys(errors).length} {Object.keys(errors).length === 1 ? "field" : "fields"}</h3>
          <ul>{Object.keys(errors).map((k) => <li key={k}><a href={`#${k}`}>{labels[k] ?? k}: {errors[k]}</a></li>)}</ul>
        </div>
      )}
      {(
        [["name", "Name", "text", "name"], ["email", "Work email", "email", "email"], ["company", "Company", "text", "organization"]] as const
      ).map(([id, label, type, ac]) => (
        <div className={s.field} key={id}>
          <label htmlFor={id}>{label}</label>
          <input id={id} name={id} type={type} autoComplete={ac} required maxLength={LIMITS[id]} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} />
          {errors[id] && <p id={`${id}-err`} className={s.error}>{errors[id]}</p>}
        </div>
      ))}
      <Select id="projectType" label="Project type" options={PROJECT_TYPES} error={errors.projectType} />
      <Select id="budget" label="Budget range" options={BUDGETS} error={errors.budget} />
      <Select id="timeline" label="Timeline" options={TIMELINES} error={errors.timeline} />
      <div className={s.field}>
        <label htmlFor="message">Message (optional)</label>
        <span id="message-hint" className={s.hint}>What are you building, and what is the problem it solves? Up to {LIMITS.message} characters.</span>
        <textarea id="message" name="message" maxLength={LIMITS.message} aria-describedby={errors.message ? "message-hint message-err" : "message-hint"} aria-invalid={!!errors.message} />
        {errors.message && <p id="message-err" className={s.error}>{errors.message}</p>}
      </div>
      <div className={s.hp} aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className={s.hint}>We use these details only to reply to your enquiry. See the <a href="/privacy">privacy policy</a>.</p>
      <div className={s.row}>
        <button className={`btn ${s.btn}`} type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : status === "failed" ? "Try again" : "Send enquiry"}</button>
        <a href={CALENDLY_URL}>Or book a call directly</a>
      </div>
    </form>
  );
}
