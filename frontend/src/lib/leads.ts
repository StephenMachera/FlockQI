"use server";

import { Resend } from "resend";

const INBOX = process.env.RESEND_CONTACT_TO_EMAIL?.trim() || "peterkelvinkibiru1532@gmail.com";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendLeadEmail(opts: {
  subject: string;
  title: string;
  rows: { label: string; value: string }[];
  replyTo?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "FlockIQ <onboarding@resend.dev>";
  if (!apiKey) {
    return { ok: false as const, error: "Email is not configured (missing RESEND_API_KEY)." };
  }

  const rowsHtml = opts.rows
    .map(
      (row) =>
        `<p style="margin:0 0 10px"><strong>${escapeHtml(row.label)}:</strong> ${escapeHtml(row.value || "—")}</p>`,
    )
    .join("");

  const resend = new Resend(apiKey);
  try {
    const { error } = await resend.emails.send({
      from,
      to: [INBOX],
      replyTo: opts.replyTo,
      subject: opts.subject,
      html: `<div style="font-family:Arial,sans-serif;background:#f2f6f1;padding:32px"><div style="max-width:560px;margin:auto;background:#fff;border-radius:16px;padding:28px;border:1px solid #dff2e7"><p style="color:#2db87f;letter-spacing:.16em;text-transform:uppercase;font-size:12px">FlockIQ</p><h1 style="color:#102b29;font-size:22px;margin:8px 0 18px">${escapeHtml(opts.title)}</h1>${rowsHtml}<p style="margin-top:20px;color:#4b6460;font-size:13px">Delivered to ${escapeHtml(INBOX)}</p></div></div>`,
    });
    if (error) return { ok: false as const, error: error.message };
    return { ok: true as const };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Email failed." };
  }
}

const ROLES = new Set(["farmer", "agrovet", "veterinarian", "vet", "partner", "other"]);

export async function submitContactAction(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const phone = String(formData.get("phone") || "").trim();
  const role = String(formData.get("role") || "farmer").trim();
  const message = String(formData.get("message") || "").trim();

  if (name.length < 2) return { ok: false as const, error: "Please enter your name." };
  if (!email.includes("@")) return { ok: false as const, error: "Please enter a valid email." };
  if (!ROLES.has(role)) return { ok: false as const, error: "Please choose a valid role." };
  if (message.length < 5) return { ok: false as const, error: "Please add a short message." };

  const mailed = await sendLeadEmail({
    subject: `FlockIQ contact — ${name}`,
    title: "New contact / pilot message",
    replyTo: email,
    rows: [
      { label: "Name", value: name },
      { label: "Email", value: email },
      { label: "Phone", value: phone },
      { label: "Role", value: role },
      { label: "Message", value: message },
    ],
  });

  if (!mailed.ok) return mailed;
  return {
    ok: true as const,
    message: "Thanks — your message was sent. We'll get back to you soon.",
  };
}

export async function submitSignupAction(formData: FormData) {
  if (String(formData.get("website") || "").trim()) {
    return { ok: true as const, message: "Thanks — you're on the list." };
  }

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const phone = String(formData.get("phone") || "").trim();
  const role = String(formData.get("role") || "").trim();
  const location = String(formData.get("location") || "").trim();
  const birds = String(formData.get("birds") || "").trim();
  const consent = formData.get("consent") === "on" || formData.get("consent") === "true";

  if (name.length < 2 || name.length > 100) return { ok: false as const, error: "Enter your full name." };
  if (!email.includes("@")) return { ok: false as const, error: "Enter a valid email." };
  if (!ROLES.has(role)) return { ok: false as const, error: "Choose your role." };
  if (!consent) return { ok: false as const, error: "Please agree to receive updates." };
  if (role === "farmer" && (!birds || Number(birds) < 1)) {
    return { ok: false as const, error: "Enter how many birds you keep." };
  }

  const mailed = await sendLeadEmail({
    subject: `FlockIQ signup — ${name}`,
    title: "New newsletter / interest signup",
    replyTo: email,
    rows: [
      { label: "Name", value: name },
      { label: "Email", value: email },
      { label: "Phone", value: phone },
      { label: "Role", value: role },
      { label: "Location", value: location },
      { label: "Birds", value: birds },
    ],
  });

  if (!mailed.ok) return mailed;
  return { ok: true as const, message: "Thanks — you're on the list. We'll keep you posted." };
}

export async function submitDemoAction(formData: FormData) {
  if (String(formData.get("website") || "").trim()) {
    return { ok: true as const, message: "Thanks — we'll be in touch within two working days." };
  }

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const phone = String(formData.get("phone") || "").trim();
  const role = String(formData.get("role") || "").trim();
  const organisation = String(formData.get("organisation") || "").trim();
  const preferredDate = String(formData.get("preferredDate") || "").trim();
  const preferredTime = String(formData.get("preferredTime") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (name.length < 2) return { ok: false as const, error: "Enter your full name." };
  if (!email.includes("@")) return { ok: false as const, error: "Enter a valid email." };
  if (phone.length < 7) return { ok: false as const, error: "Enter a phone or WhatsApp number." };
  if (!ROLES.has(role)) return { ok: false as const, error: "Choose your role." };

  const mailed = await sendLeadEmail({
    subject: `FlockIQ demo request — ${name}`,
    title: "New book-a-demo request",
    replyTo: email,
    rows: [
      { label: "Name", value: name },
      { label: "Email", value: email },
      { label: "Phone / WhatsApp", value: phone },
      { label: "Role", value: role },
      { label: "Organisation / farm", value: organisation },
      { label: "Preferred date", value: preferredDate },
      { label: "Preferred time", value: preferredTime },
      { label: "Message", value: message },
    ],
  });

  if (!mailed.ok) return mailed;
  return {
    ok: true as const,
    message: "Thanks — we reply within two working days.",
  };
}

export async function submitProviderAction(formData: FormData) {
  const type = String(formData.get("type") || "").trim();
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const location = String(formData.get("location") || "").trim();
  const details = String(formData.get("details") || "").trim();

  if (type !== "vet" && type !== "agrovet") {
    return { ok: false as const, error: "Choose vet or agrovet." };
  }
  if (name.length < 2) return { ok: false as const, error: "Enter your name or business name." };
  if (phone.length < 7) return { ok: false as const, error: "Enter a valid phone number." };
  if (location.length < 2) return { ok: false as const, error: "Enter your town and county." };

  const mailed = await sendLeadEmail({
    subject: `FlockIQ ${type} application — ${name}`,
    title: "New vet / agrovet marketplace application",
    replyTo: email || undefined,
    rows: [
      { label: "Type", value: type },
      { label: "Name", value: name },
      { label: "Phone", value: phone },
      { label: "Email", value: email },
      { label: "Location", value: location },
      { label: "Details", value: details },
    ],
  });

  if (!mailed.ok) return mailed;
  return {
    ok: true as const,
    message: "Thank you. Our team will review your details and contact you.",
  };
}
