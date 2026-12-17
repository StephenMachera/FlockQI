import { Resend } from "resend";

function siteOrigin() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

const escapeMap: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => escapeMap[char]);
}

export type PilotSignupEmail = {
  name: string;
  email: string;
  phone?: string | null;
  role: string;
  message: string;
  createdAt?: string;
};

export async function sendAccountWelcomeEmail(opts: {
  to: string;
  name: string;
  temporaryPassword: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "FlockIQ <onboarding@resend.dev>";
  if (!apiKey) return { ok: false as const, error: "RESEND_API_KEY is not configured." };

  const resend = new Resend(apiKey);
  try {
    const { error } = await resend.emails.send({
      from,
      to: opts.to,
      subject: "Your FlockIQ admin account is ready",
      html: `<div style="font-family:Arial,sans-serif;background:#f2f6f1;padding:32px"><div style="max-width:520px;margin:auto;background:#fff;border-radius:16px;padding:32px;border:1px solid #dff2e7"><p style="color:#2db87f;letter-spacing:.18em;text-transform:uppercase;font-size:12px">FlockIQ</p><h1 style="color:#102b29">Welcome, ${escapeHtml(opts.name)}</h1><p>Your admin account is ready. Sign in with this email and temporary password:</p><p><strong>Email:</strong> ${escapeHtml(opts.to)}</p><p><strong>Temporary password:</strong> <code>${escapeHtml(opts.temporaryPassword)}</code></p><p style="color:#1d4940"><strong>You must choose a new password the first time you sign in.</strong></p><p><a href="${escapeHtml(siteOrigin())}/admin/login" style="display:inline-block;background:#102b29;color:white;text-decoration:none;padding:14px 22px;border-radius:999px">Sign in</a></p><p>If you were not expecting this account, contact your FlockIQ administrator.</p></div></div>`,
    });
    if (error) return { ok: false as const, error: error.message };
    return { ok: true as const };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Email delivery failed." };
  }
}

export async function sendPasswordResetEmail(opts: {
  to: string;
  resetUrl: string;
  name?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "FlockIQ <onboarding@resend.dev>";

  if (!apiKey) {
    return { ok: false as const, error: "RESEND_API_KEY is not configured in .env.local" };
  }

  const resend = new Resend(apiKey);
  const name = opts.name || "there";

  const { error } = await resend.emails.send({
    from,
    to: opts.to,
    subject: "Reset your FlockIQ password",
    html: `
      <div style="font-family: Arial, sans-serif; background:#f2f6f1; padding:32px;">
        <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:16px;padding:32px;border:1px solid #dff2e7;">
          <p style="color:#2db87f;letter-spacing:0.18em;text-transform:uppercase;font-size:12px;">FlockIQ</p>
          <h1 style="color:#102b29;font-size:28px;margin:12px 0 16px;">Reset your password</h1>
          <p style="color:#4b6460;line-height:1.6;">Hi ${name},</p>
          <p style="color:#4b6460;line-height:1.6;">
            We received a request to reset your password. Click the button below to continue.
          </p>
          <p style="margin:28px 0;">
            <a href="${opts.resetUrl}" style="display:inline-block;background:#102b29;color:#fff;text-decoration:none;padding:14px 22px;border-radius:999px;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;">
              Reset password
            </a>
          </p>
          <p style="color:#4b6460;font-size:13px;line-height:1.6;">
            If you did not request this, you can ignore this email.
          </p>
        </div>
      </div>
    `,
  });

  if (error) {
    return { ok: false as const, error: error.message };
  }

  return { ok: true as const };
}

function pilotSignupHtml(signup: PilotSignupEmail, heading: string) {
  return `
    <div style="font-family:Arial,sans-serif;background:#f2f6f1;padding:32px">
      <div style="max-width:560px;margin:auto;background:#fff;border-radius:16px;padding:32px;border:1px solid #dff2e7">
        <p style="color:#2db87f;letter-spacing:.18em;text-transform:uppercase;font-size:12px">FlockIQ Pilot</p>
        <h1 style="color:#102b29;font-size:24px">${escapeHtml(heading)}</h1>
        <p><strong>Name:</strong> ${escapeHtml(signup.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(signup.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(signup.phone || "—")}</p>
        <p><strong>Role:</strong> ${escapeHtml(signup.role)}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap;color:#4b6460;line-height:1.6">${escapeHtml(signup.message)}</p>
        ${signup.createdAt ? `<p style="color:#4b6460;font-size:13px">Submitted: ${escapeHtml(signup.createdAt)}</p>` : ""}
        <p style="margin-top:24px">
          <a href="${escapeHtml(siteOrigin())}/admin/pilots" style="display:inline-block;background:#102b29;color:#fff;text-decoration:none;padding:12px 20px;border-radius:999px">Open pilot inbox</a>
        </p>
      </div>
    </div>
  `;
}

/** Notify the team inbox (+ optional admin list) when someone joins the pilot. */
export async function sendPilotSignupNotification(opts: {
  signup: PilotSignupEmail;
  to: string[];
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "FlockIQ <onboarding@resend.dev>";
  if (!apiKey) return { ok: false as const, error: "RESEND_API_KEY is not configured." };
  const recipients = [...new Set(opts.to.map((e) => e.trim().toLowerCase()).filter(Boolean))];
  if (!recipients.length) return { ok: false as const, error: "No notification recipients configured." };

  const resend = new Resend(apiKey);
  try {
    const { error } = await resend.emails.send({
      from,
      to: recipients,
      replyTo: opts.signup.email,
      subject: `New FlockIQ pilot signup — ${opts.signup.name}`,
      html: pilotSignupHtml(opts.signup, "New pilot interest"),
    });
    if (error) return { ok: false as const, error: error.message };
    return { ok: true as const };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Email delivery failed." };
  }
}

/** Forward one pilot lead to any email address via Resend. */
export async function forwardPilotSignupEmail(opts: {
  signup: PilotSignupEmail;
  to: string;
  note?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "FlockIQ <onboarding@resend.dev>";
  if (!apiKey) return { ok: false as const, error: "RESEND_API_KEY is not configured." };

  const resend = new Resend(apiKey);
  const noteHtml = opts.note
    ? `<p style="margin:16px 0;padding:12px 14px;background:#dff2e7;border-radius:10px;color:#102b29"><strong>Note from admin:</strong> ${escapeHtml(opts.note)}</p>`
    : "";

  try {
    const { error } = await resend.emails.send({
      from,
      to: opts.to.trim(),
      replyTo: opts.signup.email,
      subject: `FlockIQ pilot lead — ${opts.signup.name}`,
      html: noteHtml + pilotSignupHtml(opts.signup, "Forwarded pilot lead"),
    });
    if (error) return { ok: false as const, error: error.message };
    return { ok: true as const };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Email delivery failed." };
  }
}
