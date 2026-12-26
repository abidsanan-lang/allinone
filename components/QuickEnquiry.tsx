"use client";

import Link from "next/link";
import { Send } from "lucide-react";
import { useEnquiry } from "./useEnquiry";

/** Short enquiry bar under the homepage hero. It sends the same email as the full form. */
export function QuickEnquiry() {
  const { sending, onSubmit, field, extras } = useEnquiry();
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Quick trip enquiry" className="rounded-2xl bg-white p-4 shadow-[0_10px_32px_rgb(16_44_101/0.18)] sm:p-5">
      <div className="grid grid-cols-2 items-start gap-3 max-[359px]:grid-cols-1 lg:grid-cols-[1.15fr_1fr_1.1fr_1.15fr_auto] lg:gap-4">
        {field("name")}
        {field("travellers")}
        {field("mobile")}
        {field("email")}
        <button type="submit" disabled={sending} className="btn btn-navy col-span-2 min-h-12 rounded-lg disabled:opacity-60 max-[359px]:col-span-1 lg:col-span-1 lg:mt-6">
          <Send className="size-4" aria-hidden="true" /> {sending ? "Sending" : "Send Enquiry"}
        </button>
      </div>
      {extras}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-ink-soft">
        <p>We use these details to reply to you. Read our <Link href="/privacy-policy" className="link">Privacy Policy</Link>.</p>
        <Link href="/kashmir-packages" className="link max-sm:hidden">See all packages</Link>
      </div>
    </form>
  );
}
