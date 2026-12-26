import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowDown, Bus, CalendarDays, Car, CircleCheck, Compass, MapPin, Mountain, Phone, Plane, Route, Snowflake, TrainFront } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CTA } from "@/components/CTA";
import { destinationIcons } from "@/components/DestinationCard";
import { DotList } from "@/components/DotList";
import { FAQ } from "@/components/FAQ";
import { WhatsAppIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Notice } from "@/components/Notice";
import { PackageCard } from "@/components/PackageCard";
import { destinations, getDestination } from "@/data/destinations";
import { images } from "@/data/images";
import { packages } from "@/data/packages";
import { destinationMessage, siteConfig, whatsappLink } from "@/lib/config";
import { destinationSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const chip = "grid size-10 shrink-0 place-items-center rounded-xl bg-leaf-tint text-green";
const card = "rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgb(16_44_101/0.1)]";

const modeIcon = (mode: string) => {
  if (/air/i.test(mode)) return Plane;
  if (/train/i.test(mode)) return TrainFront;
  if (/snow/i.test(mode)) return Snowflake;
  if (/public/i.test(mode)) return Bus;
  return Car;
};

/** Section title in the homepage style: bold serif, last words in green. */
function Heading({ id, text, accent }: { id: string; text: string; accent: string }) {
  return <h2 id={id} className="font-serif text-[1.75rem] leading-tight font-bold sm:text-[2.125rem]">{text} <span className="text-green">{accent}</span></h2>;
}

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => destinations.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDestination((await params).slug);
  if (!d) return {};
  return pageMetadata({ title: d.seoTitle, description: d.seoDescription, path: `/destinations/${d.slug}`, image: images[d.image], keywords: [`${d.name} tour package`, `${d.name} travel guide`, `best time to visit ${d.name}`, `places to visit in ${d.name}`] });
}

export default async function DestinationPage({ params }: Props) {
  const d = getDestination((await params).slug);
  if (!d) notFound();
  const image = images[d.image];
  const recommended = d.packages.flatMap((slug) => packages.find((p) => p.slug === slug) ?? []);
  const second = d.secondImage && images[d.secondImage];
  const notice = d.accessNotice && <Notice title={d.accessNotice.title}>{d.accessNotice.text}</Notice>;
  const [name, tagline] = d.h1.split(": ");
  const Icon = destinationIcons[d.icon];
  const facts = [
    { icon: Mountain, label: "Height", value: `About ${d.altitude.toLocaleString("en-IN")} m` },
    { icon: MapPin, label: "District", value: d.district },
    { icon: Route, label: "From Srinagar", value: d.fromSrinagar },
    { icon: CalendarDays, label: "Best season", value: d.seasonShort },
  ];
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep">
        <Image src={image.src} alt={image.alt} fill preload fetchPriority="high" sizes="100vw" quality={70} style={{ objectPosition: image.focus ?? "50% 30%" }} className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep/90 via-navy-deep/45 to-navy-deep/25 sm:bg-linear-to-r sm:from-navy-deep/90 sm:via-navy-deep/50 sm:via-45% sm:to-transparent sm:to-80%" />
        <div className="wrap pt-6 pb-20 sm:pt-8 sm:pb-24">
          <Breadcrumb items={[{ name: "Destinations", href: "/destinations" }, { name: d.name, href: `/destinations/${d.slug}` }]} light />
          <p className="mt-8 flex w-fit items-center gap-2 rounded-full border-[1.5px] border-white/90 bg-green py-1 pr-3.5 pl-2.5 text-sm font-semibold text-white sm:mt-12">
            <Icon className="size-4" aria-hidden="true" /><DotList items={d.tags} />
          </p>
          <h1 className="mt-3 max-w-2xl text-white">
            <span className="block font-serif text-[2.75rem] leading-[1.05] font-bold sm:text-6xl">{name}<span className="sr-only">: </span></span>
            <span className="mt-3 block h-1 w-28 rounded-full bg-linear-to-r from-[#5fd02c] from-60% to-transparent" />
            <span className="mt-3 block font-sans text-lg leading-snug font-medium first-letter:uppercase sm:text-xl">{tagline}</span>
          </h1>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappLink(destinationMessage(d.name))} target="_blank" rel="noopener noreferrer" className="btn btn-white rounded-full px-6"><WhatsAppIcon /> Plan this trip</a>
            <a href="#packages" className="btn btn-light rounded-full px-6">See packages <ArrowDown className="size-4" aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      <JsonLd data={destinationSchema({ name: d.name, slug: d.slug, summary: d.seoDescription, image: image.src, attractions: d.attractions })} />

      <div className="wrap relative z-10 -mt-12">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-3xl bg-white p-5 shadow-[0_6px_24px_rgb(16_44_101/0.16)] sm:px-7 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <span className={chip}><f.icon className="size-5" aria-hidden="true" /></span>
              <div><dt className="text-sm text-ink-soft">{f.label}</dt><dd className="leading-snug font-semibold text-navy">{f.value}</dd></div>
            </div>
          ))}
        </dl>
      </div>

      <section className="py-10 sm:py-12" aria-labelledby="about">
        <div className={`wrap grid gap-7 ${second || d.accessNotice ? "items-center lg:grid-cols-2 lg:gap-12" : ""}`}>
          <div>
            <Heading id="about" text="About" accent={d.name} />
            <p className="mt-3 max-w-[70ch] text-lg leading-relaxed text-navy">{d.intro}</p>
            <div className="mt-3 grid max-w-[70ch] gap-3 leading-relaxed">{d.about.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          {!second && notice}
          {second && (
            <div className="relative min-h-64 self-stretch overflow-hidden rounded-3xl bg-navy-tint">
              <Image src={second.src} alt={second.alt} fill sizes="(min-width: 1024px) 720px, 100vw" style={{ objectPosition: second.focus }} className="object-cover" />
            </div>
          )}
        </div>
        {second && notice && <div className="wrap mt-7">{notice}</div>}
      </section>

      <section className="relative isolate overflow-hidden bg-linear-to-b from-[#f1f6fd] to-[#f8fbfe] py-10 sm:py-12" aria-labelledby="season">
        <Image src="/images/decor/mountains-2.webp" alt="" width={694} height={262} sizes="40vw" className="absolute top-0 right-0 -z-10 hidden w-[36%] lg:block" />
        <div className="wrap">
          <Heading id="season" text="Best time to visit" accent={d.name} />
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.seasons.map((s) => (
              <li key={s.period} className={card}>
                <h3 className="flex items-center gap-2 text-green"><CalendarDays className="size-5 shrink-0" aria-hidden="true" />{s.period}</h3>
                <p className="mt-2 text-[0.9375rem] leading-snug">{s.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap grid items-start gap-10 py-10 sm:py-12 lg:grid-cols-2 lg:gap-12">
        {[
          { id: "attractions", text: "Popular", accent: "attractions", icon: MapPin, items: d.attractions },
          { id: "things", text: "Things to", accent: "do", icon: Compass, items: d.thingsToDo },
        ].map((g) => (
          <section key={g.id} aria-labelledby={g.id}>
            <Heading id={g.id} text={g.text} accent={g.accent} />
            <ul className="mt-5 grid gap-3">
              {g.items.map((a) => (
                <li key={a.name} className={`flex gap-3.5 ${card}`}>
                  <span className={chip}><g.icon className="size-5" aria-hidden="true" /></span>
                  <div><h3 className="leading-snug">{a.name}</h3><p className="mt-0.5 text-[0.9375rem] leading-snug text-ink-soft">{a.text}</p></div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="border-t border-line py-10 sm:py-12">
        <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <Heading id="reach" text="How to reach" accent={d.name} />
            <ul className="mt-5 grid gap-5">
              {d.reach.map((r) => {
                const ModeIcon = modeIcon(r.mode);
                return (
                  <li key={r.mode} className="flex gap-3.5">
                    <span className={chip}><ModeIcon className="size-5" aria-hidden="true" /></span>
                    <div><h3 className="leading-snug">{r.mode}</h3><p className="mt-0.5 leading-normal text-ink-soft">{r.text}</p></div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="rounded-3xl bg-leaf-tint p-5 sm:p-7">
            <Heading id="tips" text="Travel" accent="tips" />
            <ul className="mt-4 grid gap-3">
              {d.tips.map((t) => <li key={t} className="flex gap-2.5 leading-normal"><CircleCheck className="mt-0.5 size-5 shrink-0 text-green" aria-hidden="true" />{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-10 sm:py-12" aria-labelledby="packages">
        <div className="wrap">
          <Heading id="packages" text="Tour packages for" accent={d.name} />
          <div className="rail mt-6 gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((p) => <PackageCard key={p.slug} pkg={p} />)}
            {recommended.length < 3 && (
              <div className="lattice flex h-full flex-col justify-center rounded-3xl p-6 sm:max-lg:col-span-2">
                <h3 className="font-serif text-2xl leading-tight font-bold text-white">Want your own plan?</h3>
                <p className="mt-2 text-white/85">Tell us your dates and group size. We will build a private {d.name} trip around them.</p>
                <a href={whatsappLink(destinationMessage(d.name))} target="_blank" rel="noopener noreferrer" className="btn btn-white mt-5 self-start"><WhatsAppIcon /> Ask on WhatsApp</a>
                <a href={`tel:${siteConfig.phones[0].tel}`} className="mt-3 flex items-center gap-2 self-start py-1 font-semibold text-white underline-offset-4 hover:underline"><Phone className="size-4" aria-hidden="true" />{siteConfig.phones[0].display}</a>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section bg-ivory" aria-labelledby="faq">
        <div className="wrap grid gap-6 lg:grid-cols-[20rem_1fr] lg:gap-12">
          <Heading id="faq" text={d.name} accent="travel questions" />
          <FAQ faqs={d.faqs} />
        </div>
      </section>
      <CTA title={`Plan your ${d.name} trip`} text="Tell us your dates and group size, and we will reply with options." message={destinationMessage(d.name)} packagesHref={`/kashmir-packages?destination=${d.slug}`} />
    </>
  );
}
