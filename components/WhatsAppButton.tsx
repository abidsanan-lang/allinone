"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "./Icons";

/** Floating button. Prefills the package or destination of the page being viewed. */
export function WhatsAppButton({ links, fallback }: { links: Record<string, string>; fallback: string }) {
  const pathname = usePathname();
  return (
    <a
      href={links[pathname] ?? fallback}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-navy text-white shadow-[0_6px_20px_rgb(10_31_74/0.35)] ring-2 ring-white transition-colors hover:bg-navy-deep sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
