"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/tr";

type State = "idle" | "sending" | "sent" | "error";

export function ContactForm({ dict, email }: { dict: Dictionary; email: string }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <div className="form-row">
        <label>
          <span className="label">{dict.contact.name}</span>
          <input id="contact-name" name="name" required autoComplete="name" className="field" />
        </label>
        <label>
          <span className="label">{dict.contact.email}</span>
          <input id="contact-email" name="email" type="email" required autoComplete="email" className="field" />
        </label>
      </div>
      <label>
        <span className="label">{dict.contact.message}</span>
        <textarea id="contact-message" name="message" required minLength={10} rows={5} className="field" />
      </label>
      {/* Honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="form-actions">
        <button type="submit" id="contact-submit" disabled={state === "sending"} className="ob fill">
          {state === "sending" ? dict.contact.sending : dict.contact.send}
        </button>
        <span className="muted">
          {dict.contact.orMail}{" "}
          <a href={`mailto:${email}`} className="u">
            {email}
          </a>
        </span>
      </div>

      <p role="status" aria-live="polite" className="form-status">
        {state === "sent" && dict.contact.sent}
        {state === "error" && (
          <>
            {dict.contact.error}{" "}
            <a href={`mailto:${email}`} className="u">
              {email}
            </a>
          </>
        )}
      </p>
    </form>
  );
}
