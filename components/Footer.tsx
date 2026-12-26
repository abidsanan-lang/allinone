import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { siteConfig } from "@/lib/config";
import { FacebookIcon, InstagramIcon } from "./Icons";
import { Logo } from "./Logo";

const quickLinks = [
  { label: "Kashmir packages", href: "/kashmir-packages" },
  { label: "Destinations", href: "/destinations" },
  { label: "Activities", href: "/activities" },
  { label: "Travel blog", href: "/blog" },
  { label: "About us", href: "/about-us" },
  { label: "Contact us", href: "/contact-us" },
];

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-sans text-base font-semibold text-white">{title}</h2>
      <ul className="mt-1.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-block py-1 text-[0.9375rem] leading-snug text-white/75 lg:py-[3px] hover:text-white hover:underline">{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const { address, email, name, phones, registration, social, maps } = siteConfig;
  return (
    <footer className="bg-navy-deep text-white/75">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-[1.25fr_0.85fr_0.8fr_1.4fr_1.45fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo large />
          <p className="mt-3 max-w-xs text-[0.9375rem] leading-snug">Private, customised Kashmir tours from a local agency in Baramulla.</p>
          <div className="mt-1 flex gap-1">
            <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${name} on Instagram`} className="-ml-3 grid size-11 place-items-center rounded-md hover:bg-white/10 hover:text-white"><InstagramIcon /></a>
            <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label={`${name} on Facebook`} className="grid size-11 place-items-center rounded-md hover:bg-white/10 hover:text-white"><FacebookIcon /></a>
          </div>
        </div>
        <Column title="Quick links" links={quickLinks} />
        <Column title="Destinations" links={destinations.map((d) => ({ label: d.name, href: `/destinations/${d.slug}` }))} />
        <div className="col-span-2 sm:col-span-1">
          <Column title="Popular packages" links={packages.slice(0, 6).map((p) => ({ label: p.title, href: `/kashmir-packages/${p.slug}` }))} />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <h2 className="font-sans text-base font-semibold text-white">Contact</h2>
          <address className="mt-1.5 grid text-[0.9375rem] leading-snug not-italic">
            {phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="flex gap-2 py-1 lg:py-[3px] hover:text-white"><Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{p.display}</a>
            ))}
            <a href={`mailto:${email}`} className="flex gap-2 py-1 lg:py-[3px] hover:text-white"><Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" /><span className="lg:max-xl:text-[0.8125rem]">{email}</span></a>
            <a href={maps.link} target="_blank" rel="noopener noreferrer" className="flex gap-2 py-1 lg:py-[3px] hover:text-white"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{address.full}</a>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-x-6 gap-y-1 py-2.5 pb-20 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pb-2.5 sm:pr-24">
          <p>© {new Date().getFullYear()} {name}. <span className="max-sm:block">{registration.authority} registration {registration.number}</span></p>
          <p>Created by <a href="https://deenxconsultancy.com/" target="_blank" rel="noopener" className="inline-block py-1 font-bold text-leaf underline-offset-4 hover:text-white hover:underline">Deenx Consultancy</a></p>
          <ul className="flex flex-wrap gap-x-5">
            <li><Link href="/privacy-policy" className="inline-block py-1 hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions" className="inline-block py-1 hover:text-white">Terms &amp; Conditions</Link></li>
            <li><Link href="/image-credits" className="inline-block py-1 hover:text-white">Photo credits</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
