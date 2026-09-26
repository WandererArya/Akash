"use client";

import { useState, useSyncExternalStore } from "react";
import { contactPage, leadMagnets } from "@/content/authority";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/primitives";

type Status = { state: "idle" } | { state: "sending" } | { state: "sent" } | { state: "error"; message?: string };

const topics: Record<string, string> = {
  audit: "Digital Growth Audit",
  ...Object.fromEntries(leadMagnets.filter((m) => !m.available).map((m) => [m.href.split("topic=")[1], m.title])),
};

const field =
  "w-full rounded-[var(--radius-chip)] border border-[var(--line-strong)] bg-[var(--surface-glass)] px-4 py-3.5 text-soft-white placeholder:text-muted-gray " +
  "transition-[border-color,box-shadow] duration-300 hover:border-muted-gray focus:border-electric-blue focus:outline-none focus-visible:shadow-[0_0_0_3px_var(--glow-blue)]";

export function ContactForm() {
  const { form } = contactPage;
  // Read ?topic= without useSearchParams so the form is statically rendered
  // (no Suspense bailout → no layout shift when it hydrates).
  const search = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => "",
  );
  const topicKey = new URLSearchParams(search).get("topic") ?? "";
  const topic = topics[topicKey];
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    const payload = {
      ...Object.fromEntries(form.fields.map((f) => [f.name, String(data.get(f.name) ?? "")])),
      improve: data.getAll("improve").map(String),
      achieve: String(data.get("achieve") ?? ""),
      blocker: String(data.get("blocker") ?? ""),
      topic: topic ?? "",
      company_site: String(data.get("company_site") ?? ""), // honeypot
    };
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error((await res.json().catch(() => ({})))?.error);
      setStatus({ state: "sent" });
      formEl.reset();
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : undefined });
    }
  }

  if (status.state === "sent") {
    return (
      <div role="status" className="glass flex flex-col gap-3 p-8">
        <p className="text-h3 font-semibold">
          <Placeholder>Success message not provided in the content documents.</Placeholder>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8" noValidate={false}>
      <h2 className="text-h2 font-semibold">{form.title}</h2>
      {topic && (
        <p className="label">
          <span className="text-amber-gold">{topic}</span>
        </p>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        {form.fields.map((f) => (
          <label key={f.name} className="flex flex-col gap-2">
            <span className="text-sm font-semibold">
              {f.label}
              {f.required && <span aria-hidden="true" className="text-amber-gold"> *</span>}
            </span>
            <input name={f.name} type={f.type} autoComplete={f.autoComplete} required={f.required} placeholder={f.hint} className={field} />
          </label>
        ))}
      </div>

      {/* Honeypot — hidden from people, tempting to bots */}
      <label className="sr-only" aria-hidden="true">
        Leave empty
        <input name="company_site" tabIndex={-1} autoComplete="off" />
      </label>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 text-sm font-semibold">{form.improveLabel}</legend>
        <div className="flex flex-wrap gap-2.5">
          {form.improve.map((o) => (
            <label key={o} className="cursor-pointer">
              <input type="checkbox" name="improve" value={o} className="peer sr-only" />
              <span className="inline-block rounded-full border border-[var(--line-strong)] px-4 py-2 text-sm transition-colors duration-300 hover:border-muted-gray peer-checked:border-amber-gold peer-checked:bg-[color-mix(in_oklab,var(--color-amber-gold)_16%,transparent)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-amber-gold">
                {o}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold">{form.achieveLabel}</span>
        <textarea name="achieve" rows={4} className={field} />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold">{form.blockerLabel}</span>
        <textarea name="blocker" rows={4} className={field} />
      </label>

      <div className="flex flex-col gap-4">
        <Button type="submit" className="self-start" aria-disabled={status.state === "sending"}>
          {form.submit}
        </Button>
        <p aria-live="polite" className="text-sm">
          {status.state === "sending" && <Placeholder>Sending state message not provided.</Placeholder>}
          {status.state === "error" && <Placeholder>Error message not provided.{status.message ? ` (${status.message})` : ""}</Placeholder>}
        </p>
      </div>
    </form>
  );
}
