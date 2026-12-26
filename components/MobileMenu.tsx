"use client";

import { useRef } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";
import { NavLink } from "./NavLink";
import { EnquiryButton } from "./EnquiryDialog";

type Props = {
  items: { label: string; href: string }[];
  phone: { display: string; tel: string };
  registration: string;
};

/** Native <dialog>: focus trap, Escape and background inertness come from the browser. */
export function MobileMenu({ items, phone, registration }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <div className="lg:hidden">
      <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => ref.current?.showModal()} className="grid size-11 place-items-center rounded-md text-navy hover:bg-navy-tint">
        <Menu aria-hidden="true" />
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        onClick={(e) => e.target === ref.current && close()}
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,100vw)] max-w-none bg-white backdrop:bg-navy-deep/60"
      >
        <div className="flex min-h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-xl text-navy">Menu</p>
            <button type="button" aria-label="Close menu" onClick={close} className="grid size-11 place-items-center rounded-md text-navy hover:bg-navy-tint">
              <X aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-2">
            <ul>
              {[...items, { label: "Travel Blog", href: "/blog" }].map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} onClick={close} variant="menu">{item.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto grid gap-2.5 pt-8">
            <EnquiryButton onOpen={close} className="btn btn-navy"><Mail className="size-4" aria-hidden="true" /> Email Enquiry</EnquiryButton>
            <a href={`tel:${phone.tel}`} className="btn btn-line"><Phone className="size-4" aria-hidden="true" /> Call {phone.display}</a>
            <p className="pt-1 text-center text-[0.8125rem] text-ink-soft">{registration}</p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
