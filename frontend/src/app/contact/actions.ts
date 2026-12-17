"use server";

import { sendPilotSignupNotification } from "@/lib/email/resend";
import { createAdminClient } from "@/lib/supabase/admin";

const ROLES = new Set(["farmer", "vet", "agrovet", "partner", "other"]);

export async function submitPilotInterestAction(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const phone = String(formData.get("phone") || "").trim() || null;
  const role = String(formData.get("role") || "farmer").trim();
  const message = String(formData.get("message") || "").trim();

  if (name.length < 2) return { ok: false as const, error: "Please enter your name." };
  if (!email.includes("@")) return { ok: false as const, error: "Please enter a valid email." };
  if (!ROLES.has(role)) return { ok: false as const, error: "Please choose a valid role." };
  if (message.length < 5) return { ok: false as const, error: "Please add a short message." };

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("flockiq_pilot_signups")
    .insert({ name, email, phone, role, message, status: "new" })
    .select("id, created_at")
    .single();

  if (error) {
    return { ok: false as const, error: `Could not save your signup: ${error.message}` };
  }

  const { data: staff } = await admin.from("flockiq_profiles").select("email").not("email", "is", null);
  const inbox = process.env.RESEND_CONTACT_TO_EMAIL?.trim();
  const recipients = [
    ...(inbox ? [inbox] : []),
    ...((staff || []).map((s) => s.email).filter(Boolean) as string[]),
  ];

  const mailed = await sendPilotSignupNotification({
    signup: {
      name,
      email,
      phone,
      role,
      message,
      createdAt: data?.created_at,
    },
    to: recipients,
  });

  if (!mailed.ok) {
    // Signup is kept even if email fails — admins can still see it in /admin/pilots
    return {
      ok: true as const,
      message: "Thanks — you're on the pilot list. (Team email notify failed; your signup was still saved.)",
      warn: mailed.error,
    };
  }

  return { ok: true as const, message: "Thanks — you're on the pilot list. We'll be in touch soon." };
}
