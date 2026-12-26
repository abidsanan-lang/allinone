import Image from "next/image";
import type { SiteImage } from "@/data/images";
import type { Crumb } from "@/lib/schema";
import { Breadcrumb } from "./Breadcrumb";

/** Inner-page banner. With a photo it uses a dark overlay; without one, the lattice. */
export function PageHero({ title, text, crumbs, image, children }: { title: string; text?: string; crumbs: Crumb[]; image?: SiteImage; children?: React.ReactNode }) {
  return (
    <section className={`relative isolate overflow-hidden ${image ? "bg-navy-deep" : "lattice"}`}>
      {image && (
        <>
          <Image src={image.src} alt={image.alt} fill preload fetchPriority="high" sizes="100vw" quality={70} className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep/95 via-navy-deep/55 via-55% to-navy-deep/10" />
        </>
      )}
      <div className={`wrap flex flex-col justify-end ${image ? "min-h-[19rem] pt-6 pb-8 sm:min-h-[23rem] sm:pb-10" : "py-9 sm:py-11"}`}>
        <Breadcrumb items={crumbs} light />
        <h1 className="mt-2 max-w-3xl text-[2rem] leading-[1.12] text-white sm:text-[2.75rem]">{title}</h1>
        {text && <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-white/90">{text}</p>}
        {children}
      </div>
    </section>
  );
}
