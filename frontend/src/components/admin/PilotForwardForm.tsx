"use client";

import { useState, useTransition } from "react";
import { forwardPilotAction } from "@/app/admin/pilots/actions";

export function PilotForwardForm({
  id,
  defaultTo,
}: {
  id: string;
  defaultTo?: string;
}) {
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="mt-3 space-y-2"
      onSubmit={(event) => {
        event.preventDefault();
        setMsg(null);
        setError(null);
        const fd = new FormData(event.currentTarget);
        fd.set("id", id);
        startTransition(async () => {
          const result = await forwardPilotAction(fd);
          if (!result.ok) {
            setError(result.error);
            return;
          }
          setMsg(result.message || "Forwarded.");
        });
      }}
    >
      <input type="hidden" name="id" value={id} />
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <input
          className="form-field"
          name="to"
          type="email"
          required
          placeholder="Forward to email"
          defaultValue={defaultTo || ""}
        />
        <button type="submit" className="btn-solid" disabled={pending}>
          {pending ? "Sending…" : "Forward via Resend"}
        </button>
      </div>
      <input className="form-field" name="note" placeholder="Optional note for the recipient" />
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {msg ? <p className="text-sm text-brand">{msg}</p> : null}
    </form>
  );
}
