"use client";

import { useState, type FormEvent } from "react";
import { submitPilotInterestAction } from "@/app/contact/actions";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError(null);
    setSuccess(null);
    try {
      const result = await submitPilotInterestAction(new FormData(form));
      if (!result.ok) {
        setError(result.error);
        setStatus("idle");
        return;
      }
      setSuccess(result.message);
      setStatus("sent");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="card" role="status">
        <h2 className="text-xl font-semibold text-deep-forest">You&apos;re on the pilot list</h2>
        <p className="mt-2 text-muted">{success || "Thanks for reaching out. We'll get back to you soon."}</p>
        <button className="btn-secondary mt-6" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="text-sm font-medium text-deep-forest">
            Full name
          </label>
          <input id="c-name" name="name" required minLength={2} className="input mt-1" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="c-role" className="text-sm font-medium text-deep-forest">
            I am a
          </label>
          <select id="c-role" name="role" className="input mt-1" defaultValue="farmer">
            <option value="farmer">Poultry farmer</option>
            <option value="vet">Vet</option>
            <option value="agrovet">Agrovet</option>
            <option value="partner">Partner or investor</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-email" className="text-sm font-medium text-deep-forest">
            Email
          </label>
          <input id="c-email" name="email" type="email" required className="input mt-1" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="c-phone" className="text-sm font-medium text-deep-forest">
            Phone <span className="text-muted">(optional)</span>
          </label>
          <input id="c-phone" name="phone" type="tel" className="input mt-1" autoComplete="tel" />
        </div>
      </div>
      <div>
        <label htmlFor="c-message" className="text-sm font-medium text-deep-forest">
          Message
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          minLength={5}
          maxLength={2000}
          rows={6}
          className="input mt-1"
          placeholder="e.g. I keep 300 layers in Kiambu and want to join the pilot."
        />
      </div>
      {error && (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Join the pilot"}
      </button>
    </form>
  );
}
