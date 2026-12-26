"use client";

import { Send } from "lucide-react";
import { useEnquiry } from "./useEnquiry";

/** Enquiry form for the popup, the contact page and package pages. `package` and `destination` go into the email. */
export function InquiryForm(props: { destination?: string; package?: string; onSent?: () => void }) {
  const { id, values, set, sending, onSubmit, field, extras } = useEnquiry(props);
  return (
    <form onSubmit={onSubmit} noValidate className="@container [&_input]:min-h-11">
      <div className="grid items-start gap-x-3 gap-y-2.5 @[19rem]:grid-cols-2 @md:gap-x-4 @md:gap-y-3">
        {field("name")}
        {field("mobile")}
        {field("travellers")}
        {field("email")}
        <div className="@[19rem]:col-span-2">
          <label htmlFor={`${id}-message`} className="mb-1 block text-sm font-semibold text-navy">Message<span className="font-normal text-ink-soft"> (optional)</span></label>
          <textarea id={`${id}-message`} name="message" rows={2} maxLength={1000} placeholder="Your travel dates and places you want to see" value={values.message} onChange={(e) => set("message", e.target.value)} className="field block resize-none rounded-lg placeholder:text-ink-soft/80" />
        </div>
      </div>
      {extras}
      <button type="submit" disabled={sending} className="btn btn-navy mt-3 w-full rounded-lg disabled:opacity-60">
        <Send className="size-4" aria-hidden="true" /> {sending ? "Sending" : "Send Enquiry"}
      </button>
    </form>
  );
}
