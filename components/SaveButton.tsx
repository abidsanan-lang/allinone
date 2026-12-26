"use client";

import { Heart } from "lucide-react";
import { toggleSaved, useSaved } from "@/lib/saved";

export function SaveButton({ slug, title }: { slug: string; title: string }) {
  const saved = useSaved().includes(slug);
  return (
    <button type="button" aria-pressed={saved} aria-label={`Save ${title}`} onClick={() => toggleSaved(slug)} className="absolute top-1.5 right-1.5 z-10 grid size-11 place-items-center">
      <span className={`grid size-8 place-items-center rounded-full border-[1.5px] border-white transition-colors ${saved ? "bg-white text-green" : "bg-navy-deep/60 text-white hover:bg-navy-deep"}`}>
        <Heart className={`size-[1.125rem] ${saved ? "fill-current" : ""}`} aria-hidden="true" />
      </span>
    </button>
  );
}
