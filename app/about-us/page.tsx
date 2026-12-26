import Image from "next/image";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { TrustSection } from "@/components/TrustSection";
import { images } from "@/data/images";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us: Travel Agency in Baramulla | All In One Holidays",
  description: "Meet All In One Holidays, a J&K Tourism registered travel agency in Baramulla owned by Abid Ahmad Dar. See how we plan customized Kashmir tours.",
  path: "/about-us",
});

export default function AboutPage() {
  const img = images.houseboat;
  const { address, name, owner, registration, tagline, statement } = siteConfig;
  const facts = [["Owner", owner], ["Office", address.full], ["Registered with", registration.authority], ["Registration number", registration.number]];
  return (
    <>
      <PageHero title="A Kashmir travel agency from Baramulla" text={statement} crumbs={[{ name: "About Us", href: "/about-us" }]} />
      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <h2 className="h2">Who we are</h2>
            <div className="mt-3 grid max-w-[68ch] gap-3 leading-relaxed">
              <p>{name} is a travel agency based in Khawaja Bagh, Baramulla. It is owned by {owner} and registered with {registration.authority}.</p>
              <p>We plan private tours of the Kashmir Valley. Some guests want the well-known circuit of <Link href="/destinations/srinagar" className="link">Srinagar</Link>, <Link href="/destinations/gulmarg" className="link">Gulmarg</Link> and <Link href="/destinations/pahalgam" className="link">Pahalgam</Link>. Others come for the quieter north, including <Link href="/destinations/gurez-valley" className="link">Gurez</Link>.</p>
              <p>Being local matters most when plans change. Snow closes a road, a viewpoint shuts for a day or a flight is delayed. We follow conditions on the ground and rearrange the day so that you still enjoy it.</p>
            </div>
            <h2 className="h2 mt-8">How we work</h2>
            <ul className="mt-3 grid max-w-[68ch] list-disc gap-2 pl-5 leading-relaxed marker:text-green">
              <li>We ask about your group first, then suggest a route.</li>
              <li>Your quote lists what is included and what you will pay on the spot.</li>
              <li>We say so when a place is closed, or when a plan is too rushed.</li>
              <li>You can reach us by phone or WhatsApp while you travel.</li>
            </ul>
          </div>
          <div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-navy-tint">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
            </div>
            <dl className="mt-5 border-t border-line">
              {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[9.5rem_1fr] gap-3 border-b border-line py-2.5"><dt className="text-ink-soft">{k}</dt><dd className="font-semibold text-navy">{v}</dd></div>)}
            </dl>
            <p className="mt-4 font-display text-xl text-green">{tagline}</p>
          </div>
        </div>
      </section>
      <TrustSection />
      <CTA />
    </>
  );
}
