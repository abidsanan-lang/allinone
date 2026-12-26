import { siteConfig } from "./config";

export type Inquiry = {
  name: string;
  mobile: string;
  /** Optional; used as the reply address. */
  email: string;
  travelDate: string;
  travellers: string;
  destination: string;
  package: string;
  message: string;
};
export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

export const emptyInquiry: Inquiry = { name: "", mobile: "", email: "", travelDate: "", travellers: "", destination: "", package: "", message: "" };

/** `today` is YYYY-MM-DD in the visitor's time zone. */
export function validateInquiry(v: Inquiry, today: string): InquiryErrors {
  const e: InquiryErrors = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  const digits = v.mobile.replace(/\D/g, "");
  if (!/^\+?[\d\s()-]+$/.test(v.mobile.trim()) || digits.length < 10 || digits.length > 15) e.mobile = "Enter a mobile number with at least 10 digits.";
  if (v.email.trim() && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(v.email.trim())) e.email = "Enter a valid email address, or leave it empty.";
  if (!v.travelDate) e.travelDate = "Choose your travel date.";
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(v.travelDate) || v.travelDate < today) e.travelDate = "Choose today or a later date.";
  const n = Number(v.travellers);
  if (!Number.isInteger(n) || n < 1 || n > 100) e.travellers = "Enter a number from 1 to 100.";
  return e;
}

export function inquiryMessage(v: Inquiry) {
  const lines = [
    `Hello ${siteConfig.name}, I would like to plan a trip.`,
    "",
    `Name: ${v.name.trim()}`,
    `Mobile: ${v.mobile.trim()}`,
    `Travel date: ${v.travelDate}`,
    `Travellers: ${v.travellers}`,
    `Destination: ${v.destination || "Not sure yet"}`,
    `Package: ${v.package || "Custom trip"}`,
  ];
  if (v.email.trim()) lines.splice(4, 0, `Email: ${v.email.trim()}`);
  if (v.message.trim()) lines.push(`Message: ${v.message.trim()}`);
  return lines.join("\n");
}

export const enquirySubject = (v: Inquiry) => `Trip enquiry from ${v.name.trim()}: ${v.package || v.destination || "Kashmir trip"}`;

/** Opens the visitor's own email app with the enquiry written out. */
export const enquiryMailto = (v: Inquiry) =>
  `mailto:${siteConfig.email}?subject=${encodeURIComponent(enquirySubject(v))}&body=${encodeURIComponent(inquiryMessage(v).replace(/\n/g, "\r\n"))}`;

/** The same email in Gmail's website, for computers without an email app. */
export const enquiryGmail = (v: Inquiry) =>
  `https://mail.google.com/mail/?${new URLSearchParams({ view: "cm", fs: "1", to: siteConfig.email, su: enquirySubject(v), body: inquiryMessage(v) })}`;

/**
 * Posts to app/api/enquiry, which emails the enquiry through Gmail. To use a PHP API or CRM
 * instead, set NEXT_PUBLIC_INQUIRY_ENDPOINT to a URL that accepts this JSON body by POST and
 * answers with any 2xx status. `company` is the hidden field that only bots fill.
 */
export async function sendInquiry(v: Inquiry, company: string): Promise<boolean> {
  try {
    const res = await fetch(siteConfig.inquiryEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...v, company, travellers: Number(v.travellers), page: window.location.pathname, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(30000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
