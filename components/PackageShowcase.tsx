import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MountainSnow } from "lucide-react";
import { PackageCard } from "@/components/PackageCard";
import { packages } from "@/data/packages";

/** Homepage packages, under a pale snow range. */
export function PackageShowcase() {
  return (
    <section className="later relative isolate overflow-hidden pt-7 pb-11 sm:pt-8 sm:pb-14" aria-labelledby="packages">
      <Image src="/images/decor/snow-range-2.webp" alt="" width={824} height={165} sizes="47vw" className="absolute top-0 right-0 -z-10 hidden w-[46.5%] lg:block" />
      <div className="wrap">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 sm:mb-6">
          <div>
            <p className="flex items-center gap-2.5 text-[0.9375rem] font-semibold text-green">
              <span className="h-px w-8 bg-green" /><MountainSnow className="size-5" aria-hidden="true" />Kashmir Tour Packages<span className="h-px w-8 bg-green" />
            </p>
            <h2 id="packages" className="mt-1 font-serif text-[1.875rem] leading-tight font-bold sm:text-[2.25rem] lg:text-[2.625rem]">
              Our Popular Kashmir Tour{" "}
              <span className="relative inline-block text-green italic">
                Packages
                <svg viewBox="0 0 270 18" preserveAspectRatio="none" className="absolute top-[92%] left-0 h-2.5 w-full" aria-hidden="true">
                  <path d="M20 12C95 2 180 3 269 14 180 7 95 7 20 12Z" fill="currentColor" />
                </svg>
              </span>
            </h2>
            <p className="mt-2.5 hidden text-ink-soft sm:block sm:text-[1.0625rem]">Handpicked tour packages to explore the best of Kashmir, from serene lakes to snow-clad mountains.</p>
          </div>
          <Link href="/kashmir-packages" className="btn rounded-full border-[1.5px] border-navy bg-white px-6 text-navy hover:bg-navy hover:text-white">View All Packages <ArrowRight className="size-5" aria-hidden="true" /></Link>
        </div>
        <div className="rail gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {packages.slice(0, 6).map((p) => <PackageCard key={p.slug} pkg={p} />)}
        </div>
      </div>
    </section>
  );
}
