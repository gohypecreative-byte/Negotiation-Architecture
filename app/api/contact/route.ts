import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { CONTACT_EMAIL } from "@/lib/contact";

export const runtime = "nodejs";

const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) return true;
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const clientIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(clientIp)) {
    return Response.json({ error: "Please wait a moment before trying again." }, { status: 429 });
  }

  if (Number(request.headers.get("content-length")) > 20000) {
    return Response.json({ error: "Enquiry is too long." }, { status: 413 });
  }
  let data: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return Response.json({ error: "Enquiry is too long." }, { status: 413 });
    data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid body");
  } catch {
    return Response.json({ error: "Invalid enquiry." }, { status: 400 });
  }
  if (data.website) return Response.json({ success: true });
  const limits = { name: 120, organisation: 200, email: 200, interest: 200, message: 4000 };
  const values: Record<string, string> = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = data[key];
    if (typeof value !== "string" || value.length > max || (key !== "organisation" && !value.trim())) {
      return Response.json({ error: "Please check your enquiry details." }, { status: 400 });
    }
    values[key] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || /[\r\n]/.test(values.name + values.email + values.interest)) {
    return Response.json({ error: "Please enter a valid name and email address." }, { status: 400 });
  }
  const { SMTP_HOST, SMTP_USER, SMTP_PASSWORD } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    return Response.json({ error: "We could not submit your enquiry at this time. Please try again or contact us directly at t@negotiationarchitecture.com. Your entered information has been retained." }, { status: 503 });
  }
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
  });

  const enquiryId = randomUUID().slice(0, 8).toUpperCase();
  const receivedAt = new Date();
  const receivedFormatted = receivedAt.toLocaleString("en-GB", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Dubai",
  }) + " (GST)";

  const firstName = values.name.split(/\s+/)[0];

  try {
    const notificationResult = await transport.sendMail({
      from: { name: "Negotiation Architecture®", address: SMTP_USER },
      to: CONTACT_EMAIL,
      replyTo: { name: values.name, address: values.email },
      subject: `Website enquiry — ${values.interest}`,
      text: [
        `Name: ${values.name}`,
        `Organisation: ${values.organisation || "Not provided"}`,
        `Email: ${values.email}`,
        `Area of interest: ${values.interest}`,
        ``,
        `Message:`,
        values.message,
        ``,
        `Reference: ${enquiryId}`,
        `Received: ${receivedFormatted}`,
      ].join("\n"),
      disableFileAccess: true, disableUrlAccess: true,
    });
    if (!notificationResult.accepted.length) throw new Error("Recipient rejected");

    // Customer acknowledgement — sent separately; failure is logged but does not affect the enquiry acceptance.
    try {
      await transport.sendMail({
        from: { name: "Negotiation Architecture®", address: SMTP_USER },
        to: { name: values.name, address: values.email },
        replyTo: { name: "Negotiation Architecture®", address: CONTACT_EMAIL },
        subject: "Thank you for contacting Negotiation Architecture®",
        text: [
          `Dear ${firstName},`,
          ``,
          `Thank you for reaching out to Negotiation Architecture®.`,
          ``,
          `We have received your enquiry and appreciate your interest in our programmes and advisory services.`,
          ``,
          `We will review your requirements and be in touch within two business days.`,
          ``,
          `We look forward to the conversation.`,
          ``,
          `Warm regards,`,
          `Negotiation Architecture®`,
          `Structure. Precision. Influence by Design.`,
          `www.negotiationarchitecture.com`,
        ].join("\n"),
        disableFileAccess: true, disableUrlAccess: true,
      });
    } catch {
      console.error(`[enquiry ${enquiryId}] Acknowledgement email failed for ${values.email}`);
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "We could not submit your enquiry at this time. Please try again or contact us directly at t@negotiationarchitecture.com. Your entered information has been retained." }, { status: 502 });
  } finally {
    transport.close();
  }
}
