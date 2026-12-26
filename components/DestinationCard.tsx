import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MountainSnow, Sailboat, TreePine, Waves } from "lucide-react";
import { DotList } from "@/components/DotList";
import type { Destination } from "@/data/destinations";
import { images } from "@/data/images";

export const destinationIcons = { lake: Sailboat, mountain: MountainSnow, forest: TreePine, river: Waves };

export function DestinationCard({ destination: d, eager = false }: { destination: Destination; eager?: boolean }) {
  const img = images[d.image];
  const Icon = destinationIcons[d.icon];
  return (
    <article className="group relative flex h-full flex-col rounded-3xl bg-white shadow-[0_4px_16px_rgb(16_44_101/0.12)] transition-shadow duration-200 hover:shadow-[0_8px_22px_rgb(16_44_101/0.2)]">
      <div className="relative aspect-[5/3] shrink-0 overflow-hidden rounded-3xl bg-navy-tint">
        <Image src={img.src} alt={img.alt} fill loading={eager ? "eager" : "lazy"} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 52vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-[#04120a]/95 via-[#04120a]/45 via-28% to-transparent to-55%" />
        <span className="absolute top-3 left-4 grid size-9 place-items-center rounded-lg bg-white text-green shadow-sm">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
          <h3 className="min-w-0 pb-1 font-serif text-xl leading-tight font-bold text-white">
            {d.name}
            <span className="mt-1 block h-[3px] w-20 rounded-full bg-linear-to-r from-[#5fd02c] from-60% to-transparent" />
          </h3>
          <span className="mb-1 grid size-8 shrink-0 place-items-center rounded-full bg-white text-navy transition-colors group-hover:bg-navy group-hover:text-white">
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
      <div className="px-4 pt-3 pb-4">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-navy">
          <MapPin className="size-4 shrink-0 fill-green text-white" aria-hidden="true" />
          <DotList items={d.tags} className="[&>:first-child]:text-green" />
        </p>
        <p className="mt-1.5 text-sm leading-snug text-navy/85">{d.short}</p>
      </div>
      <Link href={`/destinations/${d.slug}`} className="absolute inset-0 rounded-3xl"><span className="sr-only">Explore {d.name}</span></Link>
    </article>
  );
}
