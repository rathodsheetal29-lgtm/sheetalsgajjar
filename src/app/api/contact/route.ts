import { NextResponse } from "next/server";
import {
  buildContactMailtoUrl,
  CONTACT_PROFILE,
  validateContactPayload,
  type ContactFormPayload,
} from "@/data/contactData";

export async function POST(request: Request) {
  let body: Partial<ContactFormPayload>;
  try {
    body = (await request.json()) as Partial<ContactFormPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, mode: "error", message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const { isValid, fieldErrors, cleaned } = validateContactPayload(body);
  if (!isValid) {
    return NextResponse.json(
      {
        ok: false,
        mode: "validation_error",
        message: "Please review the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Option 1: Formspree server-side forward (configure FORMSPREE_ENDPOINT in .env.local)
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();
  if (formspreeEndpoint) {
    try {
      const upstream = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: cleaned.fullName,
          email: cleaned.email,
          subject: `[${cleaned.inquiryType}] ${cleaned.subject}`,
          inquiryType: cleaned.inquiryType,
          message: cleaned.message,
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            mode: "error",
            message: `Email service returned HTTP ${upstream.status}. You can still send via direct email below.`,
            mailtoUrl: buildContactMailtoUrl(cleaned),
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "delivered",
        message: `Thank you, ${cleaned.fullName}! Your inquiry has been sent to ${CONTACT_PROFILE.name}.`,
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          mode: "error",
          message: "Unable to reach the email delivery service right now. Please use the direct email option below.",
          mailtoUrl: buildContactMailtoUrl(cleaned),
        },
        { status: 502 }
      );
    }
  }

  // Option 2: Resend API (configure RESEND_API_KEY and optional CONTACT_FROM_EMAIL in .env.local)
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    try {
      const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL?.trim() || CONTACT_PROFILE.email;
      const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          reply_to: cleaned.email,
          subject: `[${cleaned.inquiryType}] ${cleaned.subject}`,
          text: `Name: ${cleaned.fullName}\nEmail: ${cleaned.email}\nInquiry Type: ${cleaned.inquiryType}\n\n${cleaned.message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            mode: "error",
            message: `Email delivery provider returned HTTP ${resendRes.status}. You can still send via direct email below.`,
            mailtoUrl: buildContactMailtoUrl(cleaned),
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "delivered",
        message: `Thank you, ${cleaned.fullName}! Your inquiry has been sent to ${CONTACT_PROFILE.name}.`,
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          mode: "error",
          message: "Unable to reach the email delivery service right now. Please use the direct email option below.",
          mailtoUrl: buildContactMailtoUrl(cleaned),
        },
        { status: 502 }
      );
    }
  }

  // Honest Mailto Fallback when no server email provider is configured yet
  return NextResponse.json({
    ok: false,
    mode: "mailto_fallback",
    mailtoUrl: buildContactMailtoUrl(cleaned),
    message:
      "Direct server email delivery is not configured yet (set FORMSPREE_ENDPOINT or RESEND_API_KEY in .env.local to send directly). Opening your email client with a pre-filled draft instead.",
  });
}
