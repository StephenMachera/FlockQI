"use client";

import { useState, type FormEvent } from "react";
import { submitDemoAction } from "@/lib/leads";

export default function DemoForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError(null);
    const result = await submitDemoAction(new FormData(form));
    if (!result.ok) {
      setError(result.error);
      setStatus("idle");
      return;
    }
    setSuccess(result.message);
    setStatus("sent");
    form.reset();
  }

  if (status === "sent") {
    return (
      <div className="card" role="status">
        <h2 className="text-xl font-semibold text-deep-forest">Demo request received</h2>
        <p className="mt-2 text-muted">{success}</p>
        <button type="button" className="btn-secondary mt-6" onClick={() => setStatus("idle")}>
          Request another demo
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="d-name" className="text-sm font-medium text-deep-forest">
            Full name
          </label>
          <input id="d-name" name="name" required minLength={2} className="input mt-1" />
        </div>
        <div>
          <label htmlFor="d-role" className="text-sm font-medium text-deep-forest">
            I am a
          </label>
          <select id="d-role" name="role" className="input mt-1" defaultValue="farmer" required>
            <option value="farmer">Farmer</option>
            <option value="agrovet">Agrovet</option>
            <option value="veterinarian">Veterinarian</option>
            <option value="partner">Partner or investor</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="d-email" className="text-sm font-medium text-deep-forest">
            Email
          </label>
          <input id="d-email" name="email" type="email" required className="input mt-1" />
        </div>
        <div>
          <label htmlFor="d-phone" className="text-sm font-medium text-deep-forest">
            Phone or WhatsApp
          </label>
          <input id="d-phone" name="phone" type="tel" required minLength={7} className="input mt-1" />
        </div>
      </div>

      <div>
        <label htmlFor="d-org" className="text-sm font-medium text-deep-forest">
          Organisation or farm name <span className="text-muted">(optional)</span>
        </label>
        <input id="d-org" name="organisation" className="input mt-1" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="d-date" className="text-sm font-medium text-deep-forest">
            Preferred date <span className="text-muted">(optional)</span>
          </label>
          <input id="d-date" name="preferredDate" type="date" className="input mt-1" />
        </div>
        <div>
          <label htmlFor="d-time" className="text-sm font-medium text-deep-forest">
            Preferred time <span className="text-muted">(optional)</span>
          </label>
          <select id="d-time" name="preferredTime" className="input mt-1" defaultValue="">
            <option value="">Any time</option>
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="d-message" className="text-sm font-medium text-deep-forest">
          Message <span className="text-muted">(optional)</span>
        </label>
        <textarea id="d-message" name="message" rows={4} className="input mt-1" />
      </div>

      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Book a demo"}
      </button>
    </form>
  );
}
