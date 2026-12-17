import { AdminShell } from "@/components/admin/AdminShell";
import { PilotForwardForm } from "@/components/admin/PilotForwardForm";
import { requireAdmin } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import { updatePilotStatusAction } from "./actions";

export const instant = false;

export default async function AdminPilotsPage() {
  const profile = await requireAdmin();
  const supabase = await createClient();
  const { data: signups } = await supabase
    .from("flockiq_pilot_signups")
    .select("id, name, email, phone, role, message, status, created_at")
    .order("created_at", { ascending: false });

  const defaultForwardTo = process.env.RESEND_CONTACT_TO_EMAIL || "";

  return (
    <AdminShell profile={profile} active="pilots" title="Pilot signups">
      <p className="admin-soft mb-6 text-sm">
        People who join the pilot from the contact form. New signups are emailed via Resend; you can
        forward any lead from here.
      </p>

      <div className="space-y-4">
        {(signups || []).map((signup) => (
          <article key={signup.id} className="feature-card p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="font-display text-xl">{signup.name}</h2>
                <p className="admin-soft mt-1 text-sm">
                  {signup.email}
                  {signup.phone ? ` · ${signup.phone}` : ""} · {signup.role}
                </p>
                <p className="mt-3 whitespace-pre-wrap text-sm">{signup.message}</p>
                <p className="admin-soft mt-3 text-xs">
                  {new Date(signup.created_at).toLocaleString()} · status: {signup.status}
                </p>
              </div>
              <form action={updatePilotStatusAction} className="flex flex-wrap gap-2">
                <input type="hidden" name="id" value={signup.id} />
                <button className="btn-solid" name="status" value="contacted" type="submit">
                  Mark contacted
                </button>
                <button className="btn-solid" name="status" value="archived" type="submit">
                  Archive
                </button>
              </form>
            </div>
            <PilotForwardForm id={signup.id} defaultTo={defaultForwardTo} />
          </article>
        ))}

        {!signups?.length ? (
          <div className="feature-card p-8 text-center">
            <p className="font-display text-2xl">No pilot signups yet</p>
            <p className="admin-soft mt-2 text-sm">
              When someone submits Join the pilot on /contact, they appear here and Resend notifies the team.
            </p>
          </div>
        ) : null}
      </div>
    </AdminShell>
  );
}
