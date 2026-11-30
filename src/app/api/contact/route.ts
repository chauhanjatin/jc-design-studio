import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/config/site";

export const runtime = "nodejs";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field for spam bots
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function buildEmailContent(name: string, email: string, message: string) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const text = [
    `New portfolio inquiry from ${name} (${email})`,
    "",
    "Message:",
    message,
    "",
    `Sent from ${SITE_CONFIG.brandName} contact form.`,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #090a0f; background: #ffffff; border: 1px solid #e4e4e7; border-radius: 16px;">
      <div style="margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #f4f4f5;">
        <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #71717a;">
          ${escapeHtml(SITE_CONFIG.brandName)} • New Inquiry
        </p>
        <h2 style="margin: 0; font-size: 20px; color: #210124;">
          Message from ${safeName}
        </h2>
      </div>
      <div style="margin-bottom: 20px; font-size: 14px; line-height: 1.6;">
        <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 0 0 16px;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #210124;">${safeEmail}</a></p>
        <div style="padding: 16px; background: #fafafa; border: 1px solid #e4e4e7; border-radius: 12px; color: #18181b;">
          ${safeMessage}
        </div>
      </div>
      <p style="margin: 0; font-size: 12px; color: #71717a;">
        Reply directly to this email to respond to ${safeName}.
      </p>
    </div>
  `.trim();

  return { text, html };
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot submissions from automated bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter your name (2–120 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 200) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 5 || message.length > 5000) {
    return NextResponse.json(
      { error: "Please enter a message (5–5000 characters)." },
      { status: 400 }
    );
  }

  const recipientEmail = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email;
  const subject = `Project Inquiry from ${sanitizeHeader(name)} — ${SITE_CONFIG.brandName}`;
  const { text, html } = buildEmailContent(name, email, message);

  // 1. Resend API delivery (if configured)
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const fromAddress =
        process.env.RESEND_FROM_EMAIL ||
        `${SITE_CONFIG.brandName} <onboarding@resend.dev>`;

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipientEmail],
          reply_to: sanitizeHeader(email),
          subject,
          text,
          html,
        }),
      });

      if (!res.ok) {
        const errBody = await res.text();
        console.error("Resend email error:", res.status, errBody);
        return NextResponse.json(
          { error: "Failed to deliver your message. Please try again or email directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    } catch (error) {
      console.error("Resend request failed:", error);
      return NextResponse.json(
        { error: "Failed to deliver your message. Please try again or email directly." },
        { status: 502 }
      );
    }
  }

  // 2. SMTP / Gmail App Password delivery via Nodemailer
  const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
  if (smtpPass) {
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER || recipientEmail;

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${sanitizeHeader(SITE_CONFIG.brandName)}" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: `"${sanitizeHeader(name)}" <${sanitizeHeader(email)}>`,
        subject,
        text,
        html,
      });

      return NextResponse.json({ ok: true });
    } catch (error) {
      console.error("SMTP email delivery failed:", error);
      return NextResponse.json(
        { error: "Failed to send email via mail server. Please try again or email directly." },
        { status: 502 }
      );
    }
  }

  // 3. No mail transport configured yet
  return NextResponse.json(
    {
      error:
        "Mail server credentials are not configured yet. You can send your message directly via your email app below.",
      code: "EMAIL_NOT_CONFIGURED",
    },
    { status: 503 }
  );
}
