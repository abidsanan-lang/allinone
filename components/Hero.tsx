import Image from "next/image";
import Link from "next/link";
import { publicFile } from "@/lib/assets";
import { siteConfig } from "@/lib/config";
import { QuickEnquiry } from "./QuickEnquiry";

/** Uses the photo at siteConfig.images.hero as soon as the file exists; otherwise the navy lattice. */
export function Hero() {
  const { hero, heroAlt } = siteConfig.images;
  const hasPhoto = publicFile(hero) !== null;
  return (
    <>
    <section className={`relative isolate overflow-hidden ${hasPhoto ? "bg-navy-deep" : "lattice"}`}>
      {hasPhoto && (
        <>
          <Image src={hero} alt={heroAlt} fill preload fetchPriority="high" quality={70} placeholder="blur" blurDataURL={siteConfig.images.heroBlur} sizes="(max-width: 639px) 120vw, 100vw" className="-z-20 object-cover max-sm:!h-[116%] object-[61%_50%] sm:object-[50%_70%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy-deep/95 via-navy-deep/80 via-50% to-transparent to-78% sm:bg-linear-to-r sm:from-navy-deep/85 sm:via-navy-deep/45 sm:via-50% sm:to-100%" />
        </>
      )}
      <div className="wrap flex min-h-[25rem] flex-col justify-start pt-7 sm:min-h-[32rem] sm:justify-center sm:pt-10 sm:pb-24">
        <h1 className="max-w-3xl text-[min(2rem,8.4vw)] leading-[1.1] text-white sm:text-[3.5rem]"><span className="block">Kashmir Tour Packages</span> by Local Travel Experts</h1>
        <p className="mt-3 max-w-xl leading-normal text-white max-sm:font-medium sm:mt-4 sm:text-lg sm:text-white/90 sm:leading-relaxed">
          Explore the breathtaking beauty of Kashmir with customized holiday packages, unforgettable experiences and trusted local travel assistance.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5 sm:mt-6">
          <Link href="/kashmir-packages" className="btn btn-white max-sm:px-3 max-sm:text-sm">Explore Kashmir Packages</Link>
          <Link href="/contact-us#inquiry" className="btn btn-light max-sm:bg-navy-deep/60 max-sm:px-3 max-sm:text-sm">Plan Your Trip</Link>
        </div>
      </div>
    </section>
    {/* Half over the photo, half over the next section. */}
    <div className="relative z-10 flow-root bg-[#f1f6fd]">
      <div className="wrap -mt-10 sm:-mt-16"><QuickEnquiry /></div>
    </div>
    </>
  );
}
