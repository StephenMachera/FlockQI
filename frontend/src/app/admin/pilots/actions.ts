"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";
import { forwardPilotSignupEmail } from "@/lib/email/resend";
import { createAdminClient } from "@/lib/supabase/admin";

export async function forwardPilotAction(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") || "").trim();
  const to = String(formData.get("to") || "").trim().toLowerCase();
  const note = String(formData.get("note") || "").trim();

  if (!id) return { ok: false as const, error: "Missing signup id." };
  if (!to.includes("@")) return { ok: false as const, error: "Enter a valid email to forward to." };

  const admin = createAdminClient();
  const { data: signup, error } = await admin
    .from("flockiq_pilot_signups")
    .select("id, name, email, phone, role, message, created_at, status")
    .eq("id", id)
    .maybeSingle();

  if (error || !signup) {
    return { ok: false as const, error: error?.message || "Pilot signup not found." };
  }

  const mailed = await forwardPilotSignupEmail({
    signup: {
      name: signup.name,
      email: signup.email,
      phone: signup.phone,
      role: signup.role,
      message: signup.message,
      createdAt: signup.created_at,
    },
    to,
    note: note || undefined,
  });

  if (!mailed.ok) return mailed;

  await admin.from("flockiq_pilot_signups").update({ status: "forwarded" }).eq("id", id);
  revalidatePath("/admin/pilots");
  revalidatePath("/admin");
  return { ok: true as const, message: `Forwarded to ${to}.` };
}

export async function updatePilotStatusAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "").trim();
  const status = String(formData.get("status") || "").trim();
  if (!id || !["new", "contacted", "forwarded", "archived"].includes(status)) {
    return { ok: false as const, error: "Invalid status update." };
  }

  const admin = createAdminClient();
  const { error } = await admin.from("flockiq_pilot_signups").update({ status }).eq("id", id);
  if (error) return { ok: false as const, error: error.message };

  revalidatePath("/admin/pilots");
  revalidatePath("/admin");
  return { ok: true as const };
}
