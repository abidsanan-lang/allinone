import { Suspense } from "react";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { PackageCard } from "@/components/PackageCard";
import { PackageExplorer } from "@/components/PackageExplorer";
import { PageHero } from "@/components/PageHero";
import { destinations, getDestination } from "@/data/destinations";
import { durationOptions } from "@/data/options";
import { packages } from "@/data/packages";
import { siteConfig } from "@/lib/config";
import { listSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kashmir Tour Packages: 5 to 7 Days | All In One Holidays",
  description: "Browse private Kashmir packages for families, couples, winter and offbeat trips. Filter by destination or days, compare prices and ask on WhatsApp.",
  path: "/kashmir-packages",
});

export default function PackagesPage() {
  const items = packages.map((p, i) => ({
    key: p.slug,
    text: [p.title, p.short, ...p.highlights, ...p.destinations.map((s) => getDestination(s)?.name)].join(" ").toLowerCase(),
    destinations: p.destinations,
    days: p.days,
    card: <PackageCard pkg={p} first={i === 0} />,
  }));
  return (
    <>
      <JsonLd data={listSchema("Kashmir tour packages", packages.map((p) => ({ name: p.title, path: `/kashmir-packages/${p.slug}` })))} />
      <PageHero title="Kashmir tour packages" text="Private tours you can change. Choose a starting point, then tell us what to adjust." crumbs={[{ name: "Kashmir Packages", href: "/kashmir-packages" }]} />
      <section className="py-8 sm:py-10" aria-label="Tour packages">
        <div className="wrap">
          <h2 className="sr-only">All packages</h2>
          <Suspense fallback={<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{packages.map((p, i) => <PackageCard key={p.slug} pkg={p} first={i === 0} />)}</div>}>
            <PackageExplorer items={items} destinations={destinations.map((d) => ({ value: d.slug, label: d.name }))} durations={durationOptions} />
          </Suspense>
          {siteConfig.pricing.indicative && (
            <p className="mt-6 text-sm text-ink-soft">Prices are indicative. The final price depends on your dates, group size and hotel choice, and is confirmed in your quote.</p>
          )}
        </div>
      </section>
      <CTA title="Want something different?" text="We can build a private trip around your dates, budget and pace." />
    </>
  );
}
