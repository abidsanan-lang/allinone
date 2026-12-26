"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { InquiryForm } from "./InquiryForm";

const EVENT = "open-enquiry";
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

/** One popup for the whole site; it sits in the root layout. */
export function EnquiryDialog({ destinations, packages }: { destinations: string[]; packages: string[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [request, setRequest] = useState<Request & { id: number }>({ id: 0 });
  const close = () => ref.current?.close();

  useEffect(() => {
    const open = (e: Event) => {
      const detail = (e as CustomEvent<Request>).detail;
      setRequest((r) => ({ ...detail, id: r.id + 1 }));
      ref.current?.showModal();
    };
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="enquiry-title"
      onMouseDown={(e) => e.target === ref.current && close()}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(36rem,calc(100vw-1.5rem))] max-w-none overflow-y-auto overscroll-contain rounded-3xl bg-white shadow-2xl backdrop:bg-navy-deep/65"
    >
      <div className="p-5 sm:p-7">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id="enquiry-title" className="font-serif text-2xl leading-tight font-bold sm:text-[1.75rem]">Email <span className="text-green">Enquiry</span></h2>
            <p className="mt-1 text-[0.9375rem] leading-snug text-ink-soft">{request.package ?? "Tell us your dates and we will plan your trip."}</p>
          </div>
          <button type="button" aria-label="Close enquiry" onClick={close} className="-mt-1.5 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-navy hover:bg-navy-tint"><X aria-hidden="true" /></button>
        </div>
        {request.id > 0 && <InquiryForm key={request.id} destinations={destinations} packages={packages} defaultPackage={request.package} defaultDestination={request.destination} onSent={close} />}
      </div>
    </dialog>
  );
}
