import Link from "next/link";
import { Mail } from "lucide-react";
import { nav, siteConfig } from "@/lib/config";
import { Logo } from "./Logo";
import { EnquiryButton } from "./EnquiryDialog";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <EnquiryButton className="btn btn-navy !hidden sm:!inline-flex"><Mail className="size-4" aria-hidden="true" /> Email Enquiry</EnquiryButton>
          <MobileMenu
            items={nav.map((n) => ({ ...n }))}
            phone={siteConfig.phones[0]}
            registration={`${siteConfig.registration.authority} registration ${siteConfig.registration.number}`}
          />
        </div>
      </div>
    </header>
  );
}
