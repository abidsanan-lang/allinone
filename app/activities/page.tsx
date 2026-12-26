import Image from "next/image";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { WhatsAppIcon } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { activities } from "@/data/activities";
import { getDestination } from "@/data/destinations";
import { images } from "@/data/images";
import { siteConfig, whatsappLink } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Things to Do in Kashmir | All In One Holidays",
  description: "Shikara rides, houseboat stays, the Gulmarg gondola, skiing and pony rides in Kashmir: where to do them, the right season and what to know first.",
  path: "/activities",
});

export default function ActivitiesPage() {
  return (
    <>
      <PageHero title="Things to do in Kashmir" text="Six experiences worth planning for, with the season and the small print for each." crumbs={[{ name: "Activities", href: "/activities" }]} />
      <div className="wrap grid gap-10 py-10 sm:py-12">
        {activities.map((a, i) => {
          const img = images[a.image];
          const d = getDestination(a.destination)!;
          return (
            <section key={a.slug} id={a.slug} className="grid items-center gap-5 md:grid-cols-2 md:gap-10">
              <div className={`relative aspect-[16/10] overflow-hidden rounded-lg bg-navy-tint ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={img.src} alt={img.alt} fill preload={i === 0} sizes="(min-width: 768px) 570px, 100vw" className="object-cover" />
              </div>
              <div>
                <h2 className="h2">{a.name}</h2>
                <p className="mt-2 max-w-[62ch] leading-relaxed">{a.text}</p>
                <dl className="mt-3 grid gap-1 text-[0.9375rem]">
                  <div className="flex gap-2"><dt className="font-semibold text-navy">Where:</dt><dd>{a.where}</dd></div>
                  <div className="flex gap-2"><dt className="font-semibold text-navy">Season:</dt><dd>{a.season}</dd></div>
                  <div className="flex gap-2"><dt className="font-semibold whitespace-nowrap text-navy">Good to know:</dt><dd>{a.goodToKnow}</dd></div>
                </dl>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a href={whatsappLink(`Hello ${siteConfig.name}, I would like to add this to my Kashmir trip: ${a.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-navy" aria-label={`Ask about ${a.name} on WhatsApp`}><WhatsAppIcon /> Ask on WhatsApp</a>
                  <Link href={`/destinations/${d.slug}`} className="link py-2">{d.name} guide</Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>
      <CTA />
    </>
  );
}
