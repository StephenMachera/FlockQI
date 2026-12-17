"use client";

import { useState, type FormEvent } from "react";
import { submitProviderAction } from "@/lib/leads";

export default function ProviderForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError(null);
    try {
      const result = await submitProviderAction(new FormData(form));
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
      <div className="card flex flex-col justify-center" role="status">
        <h3 className="text-xl font-semibold text-deep-forest">Application received</h3>
        <p className="mt-2 text-muted">{success || "Thank you. Our team will review your details and contact you by phone."}</p>
        <button className="btn-secondary mt-6 w-fit" onClick={() => setStatus("idle")}>
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4">
      <fieldset>
        <legend className="text-sm font-medium text-deep-forest">I am a</legend>
        <div className="mt-2 flex gap-3">
          {[
            ["vet", "Vet"],
            ["agrovet", "Agrovet"],
          ].map(([value, label]) => (
            <label
              key={value}
              className="flex flex-1 cursor-pointer items-center gap-2 rounded-xl border border-deep-forest/15 px-4 py-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-mint-soft"
            >
              <input type="radio" name="type" value={value} defaultChecked={value === "vet"} className="accent-brand" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="p-name" className="text-sm font-medium text-deep-forest">
          Name or business name
        </label>
        <input id="p-name" name="name" required minLength={2} className="input mt-1" autoComplete="organization" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="p-phone" className="text-sm font-medium text-deep-forest">
            Phone
          </label>
          <input
            id="p-phone"
            name="phone"
            type="tel"
            required
            minLength={7}
            className="input mt-1"
            placeholder="+254 7xx xxx xxx"
            autoComplete="tel"
          />
        </div>
        <div>
          <label htmlFor="p-email" className="text-sm font-medium text-deep-forest">
            Email <span className="text-muted">(optional)</span>
          </label>
          <input id="p-email" name="email" type="email" className="input mt-1" autoComplete="email" />
        </div>
      </div>
      <div>
        <label htmlFor="p-location" className="text-sm font-medium text-deep-forest">
          Town and county
        </label>
        <input
          id="p-location"
          name="location"
          required
          minLength={2}
          className="input mt-1"
          placeholder="e.g. Ruiru, Kiambu"
        />
      </div>
      <div>
        <label htmlFor="p-details" className="text-sm font-medium text-deep-forest">
          Specialty or products <span className="text-muted">(optional)</span>
        </label>
        <textarea id="p-details" name="details" rows={3} maxLength={1000} className="input mt-1" />
      </div>
      {error && (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60">
        {status === "sending" ? "Submitting…" : "Submit application"}
      </button>
    </form>
  );
}
