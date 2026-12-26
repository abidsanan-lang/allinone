import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Compass, Heart, Mail, MapPin, Phone, Snowflake, Star, TreePine, Users, type LucideIcon } from "lucide-react";
import { getDestination } from "@/data/destinations";
import { images } from "@/data/images";
import { type PackageIcon, type TourPackage } from "@/data/packages";
import { formatPrice, siteConfig } from "@/lib/config";
import { EnquiryButton } from "./EnquiryDialog";
import { DotList } from "./DotList";
import { SaveButton } from "./SaveButton";

const icons: Record<PackageIcon, LucideIcon> = {
  calendar: CalendarDays, compass: Compass, heart: Heart, snow: Snowflake, star: Star, tree: TreePine, users: Users,
};

/** Icons that still read clearly when filled in. */
const solid: PackageIcon[] = ["star", "heart", "users", "tree"];

/** A click anywhere opens the package page, except on the heart and the three buttons. */
export function PackageCard({ pkg, first = false }: { pkg: TourPackage; first?: boolean }) {
  const img = images[pkg.image];
  const href = `/kashmir-packages/${pkg.slug}`;
  const BadgeIcon = icons[pkg.badge.icon];
  const places = pkg.destinations.map((s) => getDestination(s)?.name);
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_4px_16px_rgb(16_44_101/0.13)] transition-shadow duration-200 hover:shadow-[0_8px_24px_rgb(16_44_101/0.2)]">
      <div className="relative">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-[15/8] overflow-hidden rounded-br-3xl bg-navy-tint">
          <Image src={img.src} alt="" fill loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 62vw" className="object-cover" />
          <svg viewBox="0 0 200 26" className="absolute -bottom-px left-0 w-[46%]">
            <path d="M0 11C45-3 95 3 200 26H0Z" fill="var(--color-green)" />
            <path d="M0 20C50 3 100 10 200 26H0Z" fill="#fff" />
          </svg>
        </Link>
        <p className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border-[1.5px] border-white/90 bg-green px-2.5 py-1 text-[0.8125rem] leading-none font-semibold text-white">
          <BadgeIcon className={`size-3.5 ${solid.includes(pkg.badge.icon) ? "fill-current" : ""}`} strokeWidth={2.5} aria-hidden="true" />{pkg.badge.label}
        </p>
        <SaveButton slug={pkg.slug} title={pkg.title} />
        <p className="pointer-events-none absolute right-3 bottom-2.5 flex max-w-[calc(100%-1.5rem)] items-center gap-1 rounded-full border border-white/80 bg-navy-deep/75 py-1 pr-2.5 pl-2 text-xs font-semibold text-white">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <DotList items={places.length > 4 ? [...places.slice(0, 4), `+${places.length - 4}`] : places} className="!flex-nowrap !gap-x-1" />
        </p>
      </div>
      <div className="flex flex-1 flex-col px-4 pt-2.5 pb-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.8125rem] font-semibold">
          <p className="flex items-center gap-1.5 rounded-md bg-leaf-tint px-2 py-1 text-green"><CalendarDays className="size-4" aria-hidden="true" />{pkg.nights} Nights / {pkg.days} Days</p>
          <p className="flex items-center gap-1.5 text-navy"><Users className="size-4" aria-hidden="true" /><DotList items={pkg.suits} /></p>
        </div>
        <h3 className="mt-2 text-lg leading-snug font-bold"><Link href={href} className="after:absolute after:inset-0 after:z-[1] hover:text-green">{pkg.title}</Link></h3>
        <p className="mt-1 mb-3 text-sm leading-snug text-ink-soft">{pkg.short}</p>
        <div className="relative mt-auto overflow-hidden rounded-lg bg-leaf-tint px-3 py-1.5">
          <svg viewBox="0 0 130 44" className="absolute right-0 bottom-0 h-[85%] text-green" aria-hidden="true">
            <path d="M0 44 26 20 36 28 62 2 84 24 98 13 130 42V44Z" fill="currentColor" opacity=".22" />
            <path d="M62 2 50 14 58 17 54 27 66 20 74 30 78 18ZM26 20 17 28 25 30 31 36 32 25ZM98 13 90 20 97 23 103 30 106 20Z" fill="#fff" opacity=".75" />
          </svg>
          <p className="relative flex items-center gap-2 text-[0.8125rem] leading-tight text-navy">
            From <span className="text-2xl leading-tight font-bold text-green">{formatPrice(pkg.price)}</span>
            <span>per person{siteConfig.pricing.indicative && <span className="block text-xs text-ink-soft">indicative</span>}</span>
          </p>
        </div>
        <div className="relative z-[2] mt-3 @container">
          <div className="grid grid-cols-2 gap-2 *:!gap-1.5 *:!px-2 *:!text-sm @[21.5rem]:flex @[21.5rem]:*:flex-auto">
            <Link href={href} className="btn btn-line" aria-label={`View package: ${pkg.title}`}>View Package</Link>
            <a href={`tel:${siteConfig.phones[0].tel}`} className="btn btn-line" aria-label={`Call about ${pkg.title}`}><Phone className="size-4" aria-hidden="true" /> Call Now</a>
            <EnquiryButton package={pkg.title} label={`Email enquiry about ${pkg.title}`} className="btn btn-navy col-span-2"><Mail className="size-4" aria-hidden="true" /> Email Enquiry</EnquiryButton>
          </div>
        </div>
      </div>
    </article>
  );
}
