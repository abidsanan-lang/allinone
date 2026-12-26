import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

export function Breadcrumb({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const crumbs = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${light ? "text-white/85" : "text-ink-soft"}`}>
      <ol className="flex flex-wrap items-center gap-x-1.5">
        {crumbs.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />}
            {i < crumbs.length - 1 ? (
              <Link href={c.href} className="py-1 underline-offset-4 hover:underline">{c.name}</Link>
            ) : (
              <span aria-current="page" className="py-1">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </nav>
  );
}
