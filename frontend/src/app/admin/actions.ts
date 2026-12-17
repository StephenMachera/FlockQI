"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin, requireSuperAdmin } from "@/lib/auth/admin";
import { sendAccountWelcomeEmail, sendPasswordResetEmail } from "@/lib/email/resend";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
const AVATAR_MAX = 5 * 1024 * 1024;

async function ensureAvatarsBucket() {
  const admin = createAdminClient();
  const { data: buckets } = await admin.storage.listBuckets();
  if (!buckets?.some((b) => b.id === "flockiq-avatars")) {
    await admin.storage.createBucket("flockiq-avatars", {
      public: true,
      fileSizeLimit: AVATAR_MAX,
      allowedMimeTypes: [...AVATAR_TYPES],
    });
  }
  return admin;
}

export async function createAccountAction(formData: FormData) {
  await requireSuperAdmin();

  const email = String(formData.get("email") || "").trim().toLowerCase();
  const fullName = String(formData.get("fullName") || "").trim();
  const password = String(formData.get("password") || "");
  const role = String(formData.get("role") || "admin");
  const avatar = formData.get("avatar");

  if (!email || password.length < 8 || !fullName) {
    return {
      ok: false as const,
      error: "Name, email, and a temporary password of at least 8 characters are required.",
    };
  }
  if (role !== "admin" && role !== "super_admin") {
    return { ok: false as const, error: "Choose Admin or Super admin." };
  }

  const admin = await ensureAvatarsBucket();
  let userId: string | null = null;
  let createdNewUser = false;

  // Valire shares this Auth project and blocks unprovisioned signups via trigger.
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName, flockiq_role: role },
    app_metadata: { provisioned_by_super_admin: "true" },
  });

  if (error && /already|registered|exists/i.test(error.message)) {
    const { data: linkData, error: linkError } = await admin.auth.admin.generateLink({
      type: "recovery",
      email,
    });
    if (linkError || !linkData.user) {
      return { ok: false as const, error: linkError?.message || error.message };
    }
    userId = linkData.user.id;
    const { error: pwError } = await admin.auth.admin.updateUserById(userId, {
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName, flockiq_role: role },
      app_metadata: { provisioned_by_super_admin: "true" },
    });
    if (pwError) return { ok: false as const, error: pwError.message };
  } else if (error) {
    return { ok: false as const, error: error.message };
  } else if (!data.user) {
    return { ok: false as const, error: "Account could not be created." };
  } else {
    userId = data.user.id;
    createdNewUser = true;
  }

  let avatarUrl: string | null = null;
  let imagePath: string | null = null;

  if (avatar instanceof File && avatar.size > 0) {
    if (!AVATAR_TYPES.includes(avatar.type as (typeof AVATAR_TYPES)[number]) || avatar.size > AVATAR_MAX) {
      if (createdNewUser && userId) await admin.auth.admin.deleteUser(userId);
      return { ok: false as const, error: "Use a JPG, PNG, or WebP image up to 5 MB." };
    }
    const extension = avatar.type === "image/jpeg" ? "jpg" : avatar.type === "image/png" ? "png" : "webp";
    imagePath = `${userId}/profile-${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await admin.storage.from("flockiq-avatars").upload(imagePath, avatar, {
      contentType: avatar.type,
      cacheControl: "3600",
      upsert: false,
    });
    if (uploadError) {
      if (createdNewUser && userId) await admin.auth.admin.deleteUser(userId);
      return { ok: false as const, error: `Profile image upload failed: ${uploadError.message}` };
    }
    avatarUrl = admin.storage.from("flockiq-avatars").getPublicUrl(imagePath).data.publicUrl;
  }

  const { error: profileError } = await admin.from("flockiq_profiles").upsert({
    id: userId,
    email,
    full_name: fullName,
    role,
    avatar_url: avatarUrl,
    must_change_password: true,
  });

  if (profileError) {
    if (imagePath) await admin.storage.from("flockiq-avatars").remove([imagePath]);
    if (createdNewUser && userId) await admin.auth.admin.deleteUser(userId);
    return { ok: false as const, error: `Profile setup failed: ${profileError.message}` };
  }

  const mailed = await sendAccountWelcomeEmail({ to: email, name: fullName, temporaryPassword: password });
  if (!mailed.ok) {
    // Keep the account even if email fails — return a soft warning.
    revalidatePath("/admin/settings");
    return {
      ok: true as const,
      message: `Account created, but welcome email failed: ${mailed.error}`,
    };
  }

  revalidatePath("/admin/settings");
  revalidatePath("/admin");
  return { ok: true as const, message: "Account created and welcome email sent." };
}

export async function sendPasswordResetAction(formData: FormData) {
  await requireAdmin();

  const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!email) return { ok: false as const, error: "Email is required." };

  const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const admin = createAdminClient();

  const { data: flockProfile } = await admin
    .from("flockiq_profiles")
    .select("id")
    .eq("email", email)
    .maybeSingle();
  if (!flockProfile) {
    return { ok: false as const, error: "No FlockIQ admin account uses that email." };
  }

  const { data, error } = await admin.auth.admin.generateLink({
    type: "recovery",
    email,
    options: {
      redirectTo: `${origin}/auth/reset-password`,
    },
  });

  if (error) return { ok: false as const, error: error.message };

  const resetUrl =
    data.properties?.action_link || `${origin}/auth/callback?next=/auth/reset-password`;

  const mailed = await sendPasswordResetEmail({
    to: email,
    resetUrl,
    name: data.user?.user_metadata?.full_name,
  });

  if (!mailed.ok) {
    const supabase = await createClient();
    const { error: fallbackError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${origin}/auth/reset-password`,
    });
    if (fallbackError) {
      return { ok: false as const, error: mailed.error + " | " + fallbackError.message };
    }
    return {
      ok: true as const,
      message: "Reset email sent via Supabase (add RESEND_API_KEY for Resend delivery).",
    };
  }

  return { ok: true as const, message: "Password reset email sent." };
}

export async function promoteSelfToAdminAction() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false as const, error: "Not signed in." };
  const initialSuperAdminEmail = process.env.INITIAL_SUPER_ADMIN_EMAIL?.trim().toLowerCase();
  if (!initialSuperAdminEmail || user.email?.toLowerCase() !== initialSuperAdminEmail) {
    return { ok: false as const, error: "This account is not configured for initial super admin setup." };
  }

  const admin = createAdminClient();
  const { count } = await admin
    .from("flockiq_profiles")
    .select("*", { count: "exact", head: true })
    .eq("role", "super_admin");

  if ((count || 0) > 0) {
    return { ok: false as const, error: "A super admin already exists." };
  }

  const { error } = await admin.from("flockiq_profiles").upsert({
    id: user.id,
    email: user.email,
    full_name: user.user_metadata?.full_name || user.email?.split("@")[0],
    role: "super_admin",
    must_change_password: false,
  });

  if (error) return { ok: false as const, error: error.message };

  return { ok: true as const };
}
