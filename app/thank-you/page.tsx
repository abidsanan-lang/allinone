import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Thank You | All In One Holidays", description: "We have received your enquiry.", path: "/thank-you" }),
  robots: { index: false },
};

export default function ThankYouPage() {
  const phone = siteConfig.phones[0];
  return (
    <section className="bg-linear-to-b from-[#f1f6fd] to-white">
      <div className="wrap flex min-h-[28rem] flex-col items-center justify-center py-12 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-leaf-tint text-green"><CircleCheck className="size-9" aria-hidden="true" /></span>
        <h1 className="mt-4 font-serif text-[2.25rem] leading-tight font-bold sm:text-5xl">Thank <span className="text-green">you!</span></h1>
        <p className="mt-3 max-w-md text-lg text-navy">We have received your enquiry. Our team will contact you on the mobile number you gave us.</p>
        <p className="mt-2 text-ink-soft">Need to talk sooner? Give us a call.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={`tel:${phone.tel}`} className="btn btn-navy"><Phone className="size-4" aria-hidden="true" /> {phone.display}</a>
          <Link href="/kashmir-packages" className="btn btn-line">See more packages</Link>
        </div>
      </div>
    </section>
  );
}
