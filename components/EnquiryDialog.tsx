"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { InquiryForm } from "./InquiryForm";

const EVENT = "open-enquiry";
/** Remembers, until the tab is closed, that the popup has opened by itself once. */
const SEEN = "enquiry-popup-seen";
const WELCOME_DELAY = 1200;
/** Pages that already have the form, or that people open to read the small print. */
const NO_WELCOME = ["/contact-us", "/thank-you", "/privacy-policy", "/terms-and-conditions"];
type Request = { package?: string; destination?: string };

type ButtonProps = Request & { className?: string; label?: string; onOpen?: () => void; children: React.ReactNode };

/** Opens the enquiry popup, with the package already chosen when one is given. */
export function EnquiryButton({ package: pkg, destination, className, label, onOpen, children }: ButtonProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={label}
      className={className}
      onClick={() => {
        onOpen?.();
        window.dispatchEvent(new CustomEvent<Request>(EVENT, { detail: { package: pkg, destination } }));
      }}
    >
      {children}
    </button>
  );
}

/** One popup for the whole site; it sits in the root layout. It also opens by itself once per visit. */
export function EnquiryDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [request, setRequest] = useState<Request & { id: number }>({ id: 0 });
  const close = () => ref.current?.close();

  useEffect(() => {
    const open = (e: Event) => {
      const detail = (e as CustomEvent<Request>).detail;
      setRequest((r) => ({ ...detail, id: r.id + 1 }));
      ref.current?.showModal();
      // The popup itself, not the name field: that would raise the phone keyboard over the form.
      ref.current?.focus();
    };
    window.addEventListener(EVENT, open);

    const welcome = setTimeout(() => {
      const busy = document.querySelector("dialog[open]") || document.activeElement?.matches("input, textarea, select");
      if (busy || NO_WELCOME.includes(window.location.pathname)) return;
      try {
        if (sessionStorage.getItem(SEEN)) return;
        sessionStorage.setItem(SEEN, "1");
      } catch {
        return; // Without storage it would open on every page.
      }
      window.dispatchEvent(new CustomEvent<Request>(EVENT, { detail: {} }));
    }, WELCOME_DELAY);
    return () => {
      clearTimeout(welcome);
      window.removeEventListener(EVENT, open);
    };
  }, []);

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-labelledby="enquiry-title"
      onMouseDown={(e) => e.target === ref.current && close()}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(29rem,calc(100vw-2rem))] max-w-none overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-2xl outline-none backdrop:bg-navy-deep/65"
    >
      <div className="relative isolate overflow-hidden bg-navy-deep px-4 pt-3.5 pb-3 sm:px-5 sm:pt-4 sm:pb-3.5">
        <Image src={siteConfig.images.hero} alt="" fill sizes="(min-width: 640px) 464px, 100vw" quality={70} className="-z-20 object-cover object-[75%_72%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep via-navy-deep/75 to-navy-deep/15" />
        <h2 id="enquiry-title" className="pr-12 font-serif text-[1.375rem] leading-tight font-bold text-white sm:text-2xl">Email <span className="text-leaf">Enquiry</span></h2>
        <p className="mt-0.5 max-w-[17rem] text-sm leading-snug text-white/90">{request.package ?? "We will call you and plan your trip."}</p>
        <button type="button" aria-label="Close enquiry" onClick={close} className="absolute top-2 right-2 grid size-11 place-items-center rounded-full">
          <span className="grid size-8 place-items-center rounded-full bg-white text-navy shadow-md"><X className="size-[1.125rem]" aria-hidden="true" /></span>
        </button>
      </div>
      <div className="px-4 pt-3.5 pb-3.5 sm:px-5 sm:pb-4">
        {request.id > 0 && <InquiryForm key={request.id} package={request.package} destination={request.destination} onSent={close} />}
        <p className="mt-2 text-center text-sm text-ink-soft">Prefer to talk? <a href={`tel:${siteConfig.phones[0].tel}`} className="link whitespace-nowrap">Call {siteConfig.phones[0].display}</a></p>
      </div>
    </dialog>
  );
}
