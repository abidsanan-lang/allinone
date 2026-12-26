import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { DestinationCard } from "@/components/DestinationCard";
import { Slider } from "@/components/Slider";
import { destinations } from "@/data/destinations";

/** Homepage destinations: slider on a pale mountain-and-lake backdrop. */
export function DestinationShowcase() {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-[#f1f6fd] via-white to-[#eef5fb] pt-7 pb-8 sm:pt-8" aria-labelledby="destinations">
      <Image src="/images/decor/branch.webp" alt="" width={250} height={170} className="absolute top-0 left-0 -z-10 w-24 xl:w-[13%]" />
      <Image src="/images/decor/mountains-2.webp" alt="" width={694} height={262} sizes="40vw" className="absolute top-0 right-0 -z-10 hidden w-[39%] lg:block" />
      <Image src="/images/decor/lake.webp" alt="" width={734} height={117} sizes="(min-width: 640px) 41vw, 80vw" className="absolute right-0 bottom-0 -z-10 w-4/5 sm:w-[41%]" />
      <Image src="/images/decor/flowers.webp" alt="" width={620} height={135} sizes="(min-width: 640px) 35vw, 80vw" className="absolute bottom-0 left-0 -z-10 w-4/5 sm:w-[35%]" />

      <div className="wrap mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 sm:mb-6">
        <div>
          <div className="w-fit">
            <p className="flex items-center justify-center gap-3">
              <span className="h-0.5 w-10 bg-green" />
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-leaf bg-white px-3 py-1 text-[0.9375rem] font-semibold text-green">
                <MapPin className="size-4 fill-green stroke-white" aria-hidden="true" />Explore Kashmir
              </span>
              <span className="h-0.5 w-10 bg-green" />
            </p>
            <h2 id="destinations" className="mt-2 font-serif text-[1.875rem] leading-tight font-bold sm:text-[2.25rem] lg:text-[2.625rem]">
              Popular Destinations in{" "}
              <span className="relative inline-block text-green">
                Kashmir
                <svg viewBox="0 0 270 18" preserveAspectRatio="none" className="absolute top-[92%] left-0 h-2.5 w-full" aria-hidden="true">
                  <path d="M2 11C80-2 185-1 269 17 185 4 90 3 2 11Z" fill="currentColor" />
                </svg>
              </span>
            </h2>
          </div>
          <p className="mt-3 hidden max-w-[42rem] sm:block text-navy/85 sm:text-[1.0625rem]">Discover the most beautiful places in Kashmir, from serene lakes to stunning meadows and snow-clad mountains.</p>
        </div>
        <Link href="/destinations" className="btn btn-navy rounded-full px-6 shadow-md">View All Destinations <ArrowRight className="size-5" aria-hidden="true" /></Link>
      </div>
      <div className="wrap">
        <Slider label="Popular destinations">
          {destinations.map((d) => <DestinationCard key={d.slug} destination={d} />)}
        </Slider>
      </div>
    </section>
  );
}
