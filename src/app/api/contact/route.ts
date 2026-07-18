import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/content/site";

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";

  const limit = rateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many messages from this connection. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { name, email, organisation, service, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.contact.email;

  /**
   * No key configured means the message cannot be delivered. Return an
   * error rather than a cheerful 200 — a form that reports success while
   * dropping the enquiry loses real business silently, which is worse
   * than telling the user to email directly.
   */
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set — contact form cannot deliver mail.");
    return NextResponse.json(
      { error: "Our contact form is not available right now. Please email us directly." },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `AITS Website <noreply@${siteConfig.domain}>`,
      to: [to],
      replyTo: email,
      subject: `Website enquiry: ${service} — ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Organisation: ${organisation || "—"}`,
        `Service: ${service}`,
        "",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend rejected the message:", error);
      return NextResponse.json(
        { error: "We could not send that just now. Please email us directly." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (caught) {
    console.error("Contact form send failed:", caught);
    return NextResponse.json(
      { error: "We could not send that just now. Please email us directly." },
      { status: 500 },
    );
  }
}
