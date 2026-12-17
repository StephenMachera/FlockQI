"use server";

import { sendPasswordResetEmail } from "@/lib/email/resend";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export async function requestPasswordResetAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!email) return { ok: false as const, error: "Email is required." };

  const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  try {
    const admin = createAdminClient();
    const { data: flockProfile } = await admin
      .from("flockiq_profiles")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (!flockProfile) {
      return {
        ok: true as const,
        message: "If that email exists, a reset link is on its way.",
      };
    }

    const { data, error } = await admin.auth.admin.generateLink({
      type: "recovery",
      email,
      options: { redirectTo: `${origin}/auth/reset-password` },
    });

    if (error) {
      const supabase = await createClient();
      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${origin}/auth/reset-password`,
      });
      return {
        ok: true as const,
        message: "If that email exists, a reset link is on its way.",
      };
    }

    const resetUrl = data.properties?.action_link || `${origin}/admin/login`;
    const mailed = await sendPasswordResetEmail({
      to: email,
      resetUrl,
      name: data.user?.user_metadata?.full_name,
    });

    if (!mailed.ok) {
      const supabase = await createClient();
      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${origin}/auth/reset-password`,
      });
      return {
        ok: true as const,
        message:
          "If that email exists, a reset link was sent via Supabase. Add RESEND_API_KEY to use Resend.",
      };
    }

    return { ok: true as const, message: "If that email exists, a reset link is on its way." };
  } catch (e) {
    return {
      ok: false as const,
      error: e instanceof Error ? e.message : "Unable to send reset email.",
    };
  }
}

export async function updatePasswordAction(formData: FormData) {
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");

  if (password.length < 8) {
    return { ok: false as const, error: "Password must be at least 8 characters." };
  }
  if (password !== confirm) {
    return { ok: false as const, error: "Passwords do not match." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false as const, error: "Sign in before changing your password." };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { ok: false as const, error: error.message };

  const admin = createAdminClient();
  const { error: profileError } = await admin
    .from("flockiq_profiles")
    .update({ must_change_password: false })
    .eq("id", user.id);
  if (profileError) {
    return {
      ok: false as const,
      error: `Password changed, but account activation could not be completed: ${profileError.message}`,
    };
  }

  return {
    ok: true as const,
    message: "Password updated.",
    redirectTo: "/admin",
  };
}
