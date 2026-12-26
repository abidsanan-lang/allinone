import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { destinations } from "@/data/destinations";
import { durationOptions } from "@/data/options";
import { publicFile } from "@/lib/assets";
import { siteConfig } from "@/lib/config";

/** Uses the photo at siteConfig.images.hero as soon as the file exists; otherwise the navy lattice. */
export function Hero() {
  const { hero, heroAlt } = siteConfig.images;
  const hasPhoto = publicFile(hero) !== null;
  return (
    <section className={`relative isolate overflow-hidden ${hasPhoto ? "bg-navy-deep" : "lattice"}`}>
      {hasPhoto && (
        <>
          <Image src={hero} alt={heroAlt} fill preload fetchPriority="high" quality={70} placeholder="blur" blurDataURL={siteConfig.images.heroBlur} sizes="(max-width: 639px) 120vw, 100vw" className="-z-20 object-cover max-sm:!h-[116%] object-[61%_50%] sm:object-[50%_70%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy-deep/85 via-navy-deep/45 via-45% to-transparent to-75% sm:bg-linear-to-r sm:via-50% sm:to-100%" />
        </>
      )}
      <div className="wrap flex min-h-[28.5rem] flex-col justify-start pt-7 sm:min-h-[32rem] sm:justify-center sm:py-12">
        <h1 className="max-w-3xl text-[min(2rem,8.4vw)] leading-[1.1] text-white sm:text-[3.5rem]"><span className="block">Kashmir Tour Packages</span> by Local Travel Experts</h1>
        <p className="mt-3 max-w-xl leading-normal text-white/90 sm:mt-4 sm:text-lg sm:leading-relaxed">
          Explore the breathtaking beauty of Kashmir with customized holiday packages, unforgettable experiences and trusted local travel assistance.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5 sm:mt-6">
          <Link href="/kashmir-packages" className="btn btn-white max-sm:px-3 max-sm:text-sm">Explore Kashmir Packages</Link>
          <Link href="/contact-us#inquiry" className="btn btn-light max-sm:px-3 max-sm:text-sm">Plan Your Trip</Link>
        </div>
        <form action="/kashmir-packages" className="mt-8 hidden max-w-xl gap-3 sm:grid rounded-lg bg-white p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div>
            <label htmlFor="hero-destination" className="mb-1 block text-sm font-semibold text-navy">Where to?</label>
            <select id="hero-destination" name="destination" className="field">
              <option value="">All destinations</option>
              {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="hero-days" className="mb-1 block text-sm font-semibold text-navy">How long?</label>
            <select id="hero-days" name="days" className="field">
              <option value="">Any duration</option>
              {durationOptions.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
            </select>
          </div>
          <button type="submit" className="btn btn-navy"><Search className="size-4" aria-hidden="true" /> Find packages</button>
        </form>
      </div>
    </section>
  );
}
