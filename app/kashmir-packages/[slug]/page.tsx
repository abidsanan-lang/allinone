import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, CarFront, Check, Mail, X } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { CTA } from "@/components/CTA";
import { EnquiryButton } from "@/components/EnquiryDialog";
import { FAQ } from "@/components/FAQ";
import { WhatsAppIcon } from "@/components/Icons";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Notice } from "@/components/Notice";
import { PackageCard } from "@/components/PackageCard";
import { PageHero } from "@/components/PageHero";
import { RouteProfile } from "@/components/RouteProfile";
import { getDestination } from "@/data/destinations";
import { images } from "@/data/images";
import { inquiryOptions } from "@/data/options";
import { durationLabel, getPackage, packages } from "@/data/packages";
import { formatPrice, packageMessage, siteConfig, whatsappLink } from "@/lib/config";
import { tripSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => packages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPackage((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: `/kashmir-packages/${p.slug}`, image: images[p.image], keywords: [p.title, `Kashmir ${p.days} days ${p.nights} nights package`] });
}

export default async function PackagePage({ params }: Props) {
  const p = getPackage((await params).slug);
  if (!p) notFound();
  const image = images[p.heroImage ?? p.image];
  const duration = durationLabel(p);
  const places = p.destinations.flatMap((s) => getDestination(s) ?? []);
  const mainPlace = places.find((d) => d.slug !== "srinagar" && p.title.startsWith(d.name.split(" ")[0])) ?? places[0];
  const wa = whatsappLink(packageMessage(p.title, duration));
  const related = p.related.flatMap((s) => getPackage(s) ?? []);

  return (
    <>
      <PageHero title={p.title} crumbs={[{ name: "Kashmir Packages", href: "/kashmir-packages" }, { name: p.title, href: `/kashmir-packages/${p.slug}` }]} image={image}>
        <p className="mt-2 text-lg text-white/95">{duration} in {places.map((d) => d.name).join(", ")}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 lg:hidden">
          <p className="text-white/90">From <span className="text-2xl font-semibold text-white">{formatPrice(p.price)}</span></p>
          <EnquiryButton package={p.title} destination={mainPlace.name} className="btn btn-white"><Mail className="size-4" aria-hidden="true" /> Email Enquiry</EnquiryButton>
        </div>
      </PageHero>
      <JsonLd data={tripSchema({ title: p.title, slug: p.slug, summary: p.seoDescription, image: image.src, itinerary: p.itinerary })} />

      <div className="wrap grid gap-10 py-9 lg:grid-cols-[1fr_24rem] lg:gap-12">
        <div className="grid min-w-0 gap-9">
          {p.accessNotice && <Notice title="Check access before you book">{p.accessNotice}</Notice>}
          <section>
            <h2 className="h2">Package overview</h2>
            <div className="mt-3 grid max-w-[70ch] gap-3 leading-relaxed">{p.overview.map((t) => <p key={t}>{t}</p>)}</div>
            <p className="mt-3">
              Read our guides to{" "}
              {places.map((d, i) => (
                <span key={d.slug}>{i > 0 && (i === places.length - 1 ? " and " : ", ")}<Link href={`/destinations/${d.slug}`} className="link">{d.name}</Link></span>
              ))}.
            </p>
          </section>

          <section>
            <h2 className="h2">Tour highlights</h2>
            <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {p.highlights.map((h) => <li key={h} className="flex gap-2.5"><Check className="mt-0.5 size-5 shrink-0 text-green" aria-hidden="true" />{h}</li>)}
            </ul>
          </section>

          <section className="min-w-0">
            <h2 className="h2 mb-4">Day-wise itinerary</h2>
            <RouteProfile days={p.itinerary} />
            <div className="mt-3">
              {p.itinerary.map((d, i) => (
                <Accordion key={d.title} title={d.title} meta={`Day ${i + 1}`} open={i === 0}>
                  <ul className="grid list-disc gap-1.5 pl-5 marker:text-green">{d.details.map((t) => <li key={t}>{t}</li>)}</ul>
                  {d.stay && <p className="mt-2.5 font-medium text-navy">Night: {d.stay}</p>}
                </Accordion>
              ))}
            </div>
          </section>

          <section className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            <div>
              <h2 className="flex items-center gap-2.5 text-2xl"><BedDouble className="size-6 text-green" aria-hidden="true" />Accommodation</h2>
              <ul className="mt-3 grid list-disc gap-1.5 pl-5 marker:text-green">{p.accommodation.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div>
              <h2 className="flex items-center gap-2.5 text-2xl"><CarFront className="size-6 text-green" aria-hidden="true" />Transportation</h2>
              <ul className="mt-3 grid list-disc gap-1.5 pl-5 marker:text-green">{p.transport.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </section>

          <section className="grid gap-6 rounded-lg bg-ivory p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <h2 className="text-2xl">Included</h2>
              <ul className="mt-3 grid gap-2">{p.inclusions.map((t) => <li key={t} className="flex gap-2.5 leading-snug"><Check className="size-5 shrink-0 text-green" aria-hidden="true" />{t}</li>)}</ul>
            </div>
            <div>
              <h2 className="text-2xl">Not included</h2>
              <ul className="mt-3 grid gap-2">{p.exclusions.map((t) => <li key={t} className="flex gap-2.5 leading-snug"><X className="size-5 shrink-0 text-ink-soft" aria-hidden="true" />{t}</li>)}</ul>
            </div>
          </section>

          <section>
            <h2 className="h2">Best time for this tour</h2>
            <p className="mt-2 max-w-[70ch] leading-relaxed">{p.bestTime}</p>
          </section>

          <section>
            <h2 className="h2 mb-3">Questions about this tour</h2>
            <FAQ faqs={p.faqs} />
          </section>
        </div>

        <aside id="inquiry" aria-label="Enquiry" className="min-w-0 lg:[@media(min-height:54rem)]:sticky lg:[@media(min-height:54rem)]:top-24 lg:self-start">
          <div className="rounded-lg border border-line bg-white p-5 shadow-[0_8px_30px_rgb(16_44_101/0.10)]">
            <p className="text-sm text-ink-soft">Starting from</p>
            <p className="text-3xl font-semibold text-navy">{formatPrice(p.price)}</p>
            <p className="text-sm text-ink-soft">{p.priceBasis}{siteConfig.pricing.indicative && ". Indicative, confirmed in your quote."}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-navy !px-3"><WhatsAppIcon /> WhatsApp</a>
              <a href={`tel:${siteConfig.phones[0].tel}`} className="btn btn-line !px-3">Call us</a>
            </div>
            <h2 className="mt-5 mb-3 border-t border-line pt-4 font-sans text-lg font-semibold">Request a quote</h2>
            <InquiryForm {...inquiryOptions} defaultPackage={p.title} defaultDestination={mainPlace.name} />
          </div>
        </aside>
      </div>

      <section className="section border-t border-line" aria-labelledby="related">
        <div className="wrap">
          <h2 id="related" className="h2">Related packages</h2>
          <div className="rail mt-5 sm:grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <PackageCard key={r.slug} pkg={r} />)}</div>
        </div>
      </section>
      <CTA title="Ready to fix your dates?" text={`Ask us about the ${p.title} on WhatsApp.`} message={packageMessage(p.title, duration)} />
    </>
  );
}
