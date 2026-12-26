import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/config";
import { emptyInquiry, enquirySubject, inquiryMessage, validateInquiry, type Inquiry } from "@/lib/inquiry";

/** Emails each enquiry to the company Gmail. Needs GMAIL_APP_PASSWORD; see .env.example. */

const WINDOW = 10 * 60 * 1000;
const PER_VISITOR = 5;
const TOTAL = 60;
/** Recent sends, kept in memory: enough to stop a flood that would use up Gmail's daily limit. */
let recent: { ip: string; at: number }[] = [];

function allowed(ip: string) {
  const now = Date.now();
  recent = recent.filter((r) => now - r.at < WINDOW);
  if (recent.length >= TOTAL || recent.filter((r) => r.ip === ip).length >= PER_VISITOR) return false;
  recent.push({ ip, at: now });
  return true;
}

const reply = (status: number, error?: string) => Response.json(error ? { ok: false, error } : { ok: true }, { status });

const limits: Record<keyof Inquiry, number> = { name: 100, mobile: 30, email: 150, travelDate: 10, travellers: 3, destination: 100, package: 150, message: 1000 };

function readInquiry(body: Record<string, unknown>): Inquiry {
  const out = { ...emptyInquiry };
  for (const key of Object.keys(limits) as (keyof Inquiry)[]) {
    let text = String(body[key] ?? "").slice(0, limits[key]);
    if (key !== "message") text = text.replace(/\s+/g, " ");
    out[key] = text.trim();
  }
  return out;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && URL.parse(origin)?.host !== host) return reply(403, "Not allowed");

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 10_000) return reply(413, "Too large");
    body = JSON.parse(text);
    if (!body || typeof body !== "object") return reply(400, "Invalid request");
  } catch {
    return reply(400, "Invalid request");
  }
  // Bots fill the hidden field. Answer as if it worked, and send nothing.
  if (body.company) return reply(200);

  const enquiry = readInquiry(body);
  // One day of slack, because the visitor may be in another time zone.
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  if (Object.keys(validateInquiry(enquiry, yesterday)).length) return reply(422, "Check the details");

  const user = process.env.GMAIL_USER?.trim() || siteConfig.email;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!pass) {
    console.error("Enquiry not sent: GMAIL_APP_PASSWORD is not set.");
    return reply(503, "Email is not set up");
  }
  if (!allowed(request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown")) return reply(429, "Too many enquiries");

  try {
    const mail = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 12_000,
    });
    await mail.sendMail({
      from: { name: `${siteConfig.name} website`, address: user },
      to: siteConfig.email,
      replyTo: enquiry.email || undefined,
      subject: enquirySubject(enquiry),
      text: inquiryMessage(enquiry),
    });
    return reply(200);
  } catch (e) {
    // The code says what went wrong (EAUTH means a wrong app password). Never log the visitor's details.
    console.error("Enquiry not sent:", (e as { code?: string }).code ?? "unknown error");
    return reply(502, "Email could not be sent");
  }
}
