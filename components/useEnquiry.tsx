"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Minus, Phone, Plus, User, Users, type LucideIcon } from "lucide-react";
import { emptyInquiry, sendInquiry, validateInquiry, type Inquiry, type InquiryErrors } from "@/lib/inquiry";
import { SendFailed } from "./SendFailed";

const inputs = {
  name: { label: "Full name", Icon: User, type: "text", autoComplete: "name", placeholder: "Your name", maxLength: 100, required: true },
  mobile: { label: "Mobile number", Icon: Phone, type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "Your mobile", maxLength: 30, required: true },
  travellers: { label: "Travellers", Icon: Users, type: "text", inputMode: "numeric", autoComplete: "off", maxLength: 3, required: true },
  email: { label: "Email", Icon: Mail, type: "email", inputMode: "email", autoComplete: "email", placeholder: "Your email", maxLength: 150 },
} satisfies Record<string, { label: string; Icon: LucideIcon } & React.InputHTMLAttributes<HTMLInputElement>>;

const stepper = "grid h-full w-9 place-items-center rounded-md bg-navy-tint text-navy hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-50";

type Options = { destination?: string; package?: string; /** Runs after a successful send, before the thank-you page opens. */ onSent?: () => void };

/** State, sending and fields shared by the popup, the page forms and the homepage bar. */
export function useEnquiry({ destination = "", package: pkg = "", onSent }: Options = {}) {
  const id = useId();
  const router = useRouter();
  const [values, setValues] = useState<Inquiry>({ ...emptyInquiry, travellers: "2", destination, package: pkg });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");

  const set = (key: keyof Inquiry, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: undefined }));
  };
  const count = Number(values.travellers) || 0;
  const step = (by: number) => set("travellers", String(Math.min(100, Math.max(1, count + by))));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validateInquiry(values);
    setErrors(found);
    const first = Array.from(form.elements).find((el) => found[(el as HTMLInputElement).name as keyof Inquiry]);
    if (first) return (first as HTMLElement).focus();
    setStatus("sending");
    // Bots fill the hidden field; people never see it.
    if (!(await sendInquiry(values, (form.elements.namedItem("company") as HTMLInputElement).value))) return setStatus("failed");
    onSent?.();
    router.push("/thank-you");
  }

  const field = (key: keyof typeof inputs) => {
    const { label, Icon, ...input } = inputs[key];
    return (
      <div className="min-w-0">
        <label htmlFor={`${id}-${key}`} className="mb-1 block truncate text-sm font-semibold text-navy">
          {label}{key === "email" && <span className="font-normal text-ink-soft"> (optional)</span>}
        </label>
        <div className="relative">
          <Icon className="pointer-events-none absolute top-1/2 left-3 size-[1.125rem] -translate-y-1/2 text-green" aria-hidden="true" />
          <input
            {...input}
            id={`${id}-${key}`}
            name={key}
            value={values[key]}
            onChange={(e) => set(key, e.target.value)}
            aria-invalid={errors[key] ? true : undefined}
            aria-describedby={errors[key] ? `${id}-${key}-error` : undefined}
            className={`field min-h-12 rounded-lg !pl-9.5 placeholder:text-ink-soft/80 ${key === "travellers" ? "!pr-20 font-semibold" : ""}`}
          />
          {key === "travellers" && (
            <span className="absolute inset-y-1 right-1 flex gap-1">
              <button type="button" aria-label="Fewer travellers" disabled={count <= 1} onClick={() => step(-1)} className={stepper}><Minus className="size-4" aria-hidden="true" /></button>
              <button type="button" aria-label="More travellers" disabled={count >= 100} onClick={() => step(1)} className={stepper}><Plus className="size-4" aria-hidden="true" /></button>
            </span>
          )}
        </div>
        {errors[key] && <p id={`${id}-${key}-error`} className="mt-1 text-sm leading-snug text-error">{errors[key]}</p>}
      </div>
    );
  };

  /** The field that only bots fill, and the notice when sending fails. */
  const extras = (
    <>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {status === "failed" && <SendFailed values={values} />}
    </>
  );

  return { id, values, set, sending: status === "sending", onSubmit, field, extras };
}
