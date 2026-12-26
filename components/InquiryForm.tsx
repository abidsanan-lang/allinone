"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { emptyInquiry, enquiryGmail, enquiryMailto, sendInquiry, validateInquiry, type Inquiry, type InquiryErrors } from "@/lib/inquiry";

type Props = {
  destinations: string[];
  packages: string[];
  defaultDestination?: string;
  defaultPackage?: string;
  /** Runs after a successful send, before the thank-you page opens. */
  onSent?: () => void;
};

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export function InquiryForm({ destinations, packages, defaultDestination = "", defaultPackage = "", onSent }: Props) {
  const id = useId();
  const router = useRouter();
  const [values, setValues] = useState<Inquiry>({ ...emptyInquiry, destination: defaultDestination, package: defaultPackage });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");

  const set = (key: keyof Inquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validateInquiry(values, today());
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    // Bots fill the hidden field; people never see it.
    if (!(await sendInquiry(values, (form.elements.namedItem("company") as HTMLInputElement).value))) return setStatus("failed");
    onSent?.();
    router.push("/thank-you");
  }

  const props = (key: keyof Inquiry) => ({
    id: `${id}-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined,
    className: "field",
  });
  const label = (key: keyof Inquiry, text: string, optional = false) => (
    <label htmlFor={`${id}-${key}`} className="mb-1 block text-sm font-semibold text-navy">
      {text}{optional && <span className="font-normal text-ink-soft"> (optional)</span>}
    </label>
  );
  const error = (key: keyof Inquiry) => errors[key] && <p id={`${id}-${key}-error`} className="mt-1 text-sm text-error">{errors[key]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="@container">
      <div className="grid gap-3 @[19rem]:grid-cols-2">
        <div className="@[19rem]:col-span-2 @md:col-span-1">{label("name", "Full name")}<input type="text" autoComplete="name" required {...props("name")} />{error("name")}</div>
        <div className="@[19rem]:col-span-2 @md:col-span-1">{label("mobile", "Mobile number")}<input type="tel" autoComplete="tel" inputMode="tel" required {...props("mobile")} />{error("mobile")}</div>
        <div className="@[19rem]:col-span-2">{label("email", "Email address", true)}<input type="email" autoComplete="email" inputMode="email" maxLength={150} {...props("email")} />{error("email")}</div>
        <div>{label("travelDate", "Travel date")}<input type="date" required onFocus={(e) => { e.currentTarget.min = today(); }} {...props("travelDate")} />{error("travelDate")}</div>
        <div>{label("travellers", "Number of travellers")}<input type="number" min={1} max={100} inputMode="numeric" required {...props("travellers")} />{error("travellers")}</div>
        <div>
          {label("destination", "Destination")}
          <select {...props("destination")}>
            <option value="">Not sure yet</option>
            {destinations.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          {label("package", "Selected package")}
          <select {...props("package")}>
            <option value="">Custom trip</option>
            {packages.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div className="@[19rem]:col-span-2">{label("message", "Message", true)}<textarea rows={2} maxLength={1000} {...props("message")} /></div>
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {status === "failed" && (
        <p role="alert" className="mt-3 rounded-md bg-notice p-3 text-sm">
          Your enquiry was not sent. Try again in a minute, or send it from <a className="link" href={enquiryMailto(values)}>your email app</a> or <a className="link" href={enquiryGmail(values)} target="_blank" rel="noopener noreferrer">Gmail</a>.
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn btn-navy mt-4 w-full disabled:opacity-60">
        <Send className="size-4" aria-hidden="true" /> {status === "sending" ? "Sending" : "Send Email Enquiry"}
      </button>
    </form>
  );
}
