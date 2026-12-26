import Image from "next/image";
import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { CTA } from "@/components/CTA";
import { DestinationShowcase } from "@/components/DestinationShowcase";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { PackageShowcase } from "@/components/PackageShowcase";
import { Testimonials } from "@/components/Testimonial";
import { activities } from "@/data/activities";
import { posts } from "@/data/blog";
import { homeFaqs } from "@/data/faqs";
import { images } from "@/data/images";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kashmir Tour Packages by a Local Agency | All In One Holidays",
  description: "Customized Kashmir tour packages from a J&K Tourism registered agency in Baramulla. Srinagar, Gulmarg, Pahalgam, Sonmarg, Gurez and more. Get a quote.",
  path: "/",
  keywords: ["Kashmir tour packages", "Kashmir holiday packages", "Srinagar Gulmarg Pahalgam tour", "Kashmir family tour", "Kashmir honeymoon package", "Kashmir travel agency"],
});

const steps = [
  { title: "Choose your destination", text: "Pick a package or tell us which places you have in mind." },
  { title: "Customize your tour", text: "We adjust the days, hotels and vehicle, then send a clear quote." },
  { title: "Enjoy your Kashmir holiday", text: "Your driver meets you on arrival, and we stay a phone call away." },
];

function SectionHead({ id, title, text, href, link }: { id: string; title: string; text: string; href: string; link: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <h2 id={id} className="h2">{title}</h2>
        <p className="mt-1.5 max-w-2xl text-ink-soft">{text}</p>
      </div>
      <Link href={href} className="link py-1">{link}</Link>
    </div>
  );
}

export default function HomePage() {
  const about = images.about;
  return (
    <>
      <Hero />

      <DestinationShowcase />

      <PackageShowcase />

      <section className="later section border-t border-line" aria-labelledby="experiences">
        <div className="wrap">
          <SectionHead id="experiences" title="Kashmir experiences" text="Add any of these to your tour, or build your days around one." href="/activities" link="All activities" />
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {activities.map((a) => {
              const img = images[a.image];
              return (
                <li key={a.slug} className="card group relative">
                  <div className="card-photo aspect-[3/2]">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 400px, 34vw" style={{ objectPosition: img.focus }} className="object-cover" />
                  </div>
                  <div className="p-3.5 sm:p-4">
                    <h3 className="leading-snug sm:text-lg"><Link href={`/activities#${a.slug}`} className="after:absolute after:inset-0 group-hover:text-green">{a.name}</Link></h3>
                    <p className="mt-1 text-sm leading-snug text-ink-soft sm:text-[0.9375rem]">{a.short}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="later section border-t border-line" aria-labelledby="about">
        <div className="wrap grid gap-7 lg:grid-cols-2 lg:gap-12">
          <div className="relative min-h-60 overflow-hidden rounded-lg bg-navy-tint">
            <Image src={about.src} alt={about.alt} fill sizes="(min-width: 1024px) 800px, 70vw" className="object-cover" />
          </div>
          <div>
            <h2 id="about" className="h2">About {siteConfig.name}</h2>
            <p className="mt-3 leading-relaxed">
              {siteConfig.name} is a Kashmir-based travel agency in Khawaja Bagh, Baramulla, owned by {siteConfig.owner}. We help travellers explore the valley through customized tours and local assistance.
            </p>
            <p className="mt-3 leading-relaxed">
              Gulmarg is in our own district, and the roads to Gurez and Bangus start on our side of the valley. That is why you will find quieter places here alongside the famous ones.
            </p>
            <Link href="/about-us" className="btn btn-line mt-4">More about us</Link>
            <h3 className="mt-7 border-t border-line pt-5 text-lg">How it works</h3>
            <ol className="mt-3 grid gap-3">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-leaf-tint font-semibold text-green">{i + 1}</span>
                  <p className="leading-snug"><span className="block font-semibold text-navy">{s.title}</span><span className="text-ink-soft">{s.text}</span></p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {siteConfig.features.showSampleTestimonials && <Testimonials />}

      <section className="later section border-t border-line" aria-labelledby="blog">
        <div className="wrap">
          <SectionHead id="blog" title="From the travel blog" text="Practical reading before you book." href="/blog" link="All articles" />
          <div className="rail sm:grid gap-6 sm:grid-cols-3">{posts.slice(0, 3).map((p) => <BlogCard key={p.slug} post={p} />)}</div>
        </div>
      </section>

      <section className="later section bg-ivory" aria-labelledby="faq">
        <div className="wrap grid gap-6 lg:grid-cols-[20rem_1fr] lg:gap-12">
          <div>
            <h2 id="faq" className="h2">Questions about visiting Kashmir</h2>
            <p className="mt-2 text-ink-soft">Not listed here? <Link href="/contact-us" className="link">Ask us directly</Link>.</p>
          </div>
          <FAQ faqs={homeFaqs} />
        </div>
      </section>

      <CTA />
    </>
  );
}
