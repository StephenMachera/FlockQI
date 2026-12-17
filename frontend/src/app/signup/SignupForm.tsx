"use client";

import { useState, type FormEvent } from "react";
import { submitSignupAction } from "@/lib/leads";

export default function SignupForm() {
  const [role, setRole] = useState("farmer");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError(null);
    const result = await submitSignupAction(new FormData(form));
    if (!result.ok) {
      setError(result.error);
      setStatus("idle");
      return;
    }
    setSuccess(result.message);
    setStatus("sent");
    form.reset();
    setRole("farmer");
  }

  if (status === "sent") {
    return (
      <div className="card" role="status">
        <h2 className="text-xl font-semibold text-deep-forest">You&apos;re on the list</h2>
        <p className="mt-2 text-muted">{success}</p>
        <button type="button" className="btn-secondary mt-6" onClick={() => setStatus("idle")}>
          Sign up another person
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4">
      {/* Honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="s-name" className="text-sm font-medium text-deep-forest">
            Full name
          </label>
          <input id="s-name" name="name" required minLength={2} maxLength={100} className="input mt-1" />
        </div>
        <div>
          <label htmlFor="s-role" className="text-sm font-medium text-deep-forest">
            I am a
          </label>
          <select
            id="s-role"
            name="role"
            className="input mt-1"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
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
          <label htmlFor="s-email" className="text-sm font-medium text-deep-forest">
            Email
          </label>
          <input id="s-email" name="email" type="email" required className="input mt-1" />
        </div>
        <div>
          <label htmlFor="s-phone" className="text-sm font-medium text-deep-forest">
            Phone or WhatsApp <span className="text-muted">(optional)</span>
          </label>
          <input id="s-phone" name="phone" type="tel" className="input mt-1" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="s-location" className="text-sm font-medium text-deep-forest">
            Town or county <span className="text-muted">(optional)</span>
          </label>
          <input id="s-location" name="location" className="input mt-1" />
        </div>
        {role === "farmer" ? (
          <div>
            <label htmlFor="s-birds" className="text-sm font-medium text-deep-forest">
              Number of birds
            </label>
            <input id="s-birds" name="birds" type="number" min={1} required className="input mt-1" />
          </div>
        ) : null}
      </div>

      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>I agree to receive updates from FlockIQ. We use your details only to contact you about the pilot and product news.</span>
      </label>

      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
        {status === "sending" ? "Joining…" : "Join the list"}
      </button>
    </form>
  );
}
