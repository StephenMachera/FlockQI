import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function AdminHomePage() {
  const profile = await requireAdmin();
  const supabase = await createClient();

  const [{ count: accounts }, { count: pilots }, { count: newPilots }] = await Promise.all([
    supabase.from("flockiq_profiles").select("*", { count: "exact", head: true }),
    supabase.from("flockiq_pilot_signups").select("*", { count: "exact", head: true }),
    supabase.from("flockiq_pilot_signups").select("*", { count: "exact", head: true }).eq("status", "new"),
  ]);

  return (
    <AdminShell profile={profile} active="overview" title="Dashboard">
      <div className="admin-stat-grid">
        <div className="admin-stat-card" style={{ ["--accent" as string]: "#2db87f" }}>
          <div>
            <p className="admin-stat-label">Pilot signups</p>
            <Link href="/admin/pilots" className="admin-stat-link">
              Review →
            </Link>
          </div>
          <p className="admin-stat-value">{pilots ?? 0}</p>
        </div>
        <div className="admin-stat-card" style={{ ["--accent" as string]: "#1d4940" }}>
          <div>
            <p className="admin-stat-label">New leads</p>
            <Link href="/admin/pilots" className="admin-stat-link">
              Open inbox →
            </Link>
          </div>
          <p className="admin-stat-value">{newPilots ?? 0}</p>
        </div>
        <div className="admin-stat-card" style={{ ["--accent" as string]: "#a9dcc0" }}>
          <div>
            <p className="admin-stat-label">Admins</p>
            <Link href="/admin/settings" className="admin-stat-link">
              Settings →
            </Link>
          </div>
          <p className="admin-stat-value">{accounts ?? 0}</p>
        </div>
      </div>
    </AdminShell>
  );
}
