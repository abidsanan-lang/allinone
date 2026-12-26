"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children, onClick, variant = "bar" }: { href: string; children: React.ReactNode; onClick?: () => void; variant?: "bar" | "menu" }) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
  const base =
    variant === "bar"
      ? "relative block px-3 py-2 text-[0.9375rem] font-medium after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:bg-green after:transition-opacity"
      : "flex min-h-12 items-center border-b border-line text-lg font-medium";
  const state =
    variant === "bar"
      ? active ? "text-navy after:opacity-100" : "text-ink hover:text-navy after:opacity-0"
      : active ? "text-green" : "text-navy";
  return (
    <Link href={href} onClick={onClick} aria-current={active ? "page" : undefined} className={`${base} ${state}`}>
      {children}
    </Link>
  );
}
