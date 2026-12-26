import { CTA } from "@/components/CTA";
import { DestinationCard } from "@/components/DestinationCard";
import { WhatsAppIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { destinations } from "@/data/destinations";
import { whatsappLink } from "@/lib/config";
import { listSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kashmir Destinations: 7 Places to Visit | All In One Holidays",
  description: "Compare Srinagar, Gulmarg, Pahalgam, Sonmarg, Doodhpathri, Gurez and Bangus by season, height and distance, then open a full guide to each.",
  path: "/destinations",
});

export default function DestinationsPage() {
  return (
    <>
      <JsonLd data={listSchema("Kashmir destinations", destinations.map((d) => ({ name: d.name, path: `/destinations/${d.slug}` })))} />
      <PageHero title="Kashmir destinations" text="Compare the valley's best-loved places and its quiet corners, then open a guide for each." crumbs={[{ name: "Destinations", href: "/destinations" }]} />
      <section className="section" aria-label="All destinations">
        <h2 className="sr-only">Choose a destination</h2>
        <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d, i) => <DestinationCard key={d.slug} destination={d} eager={i < 4} />)}
          <div className="lattice flex flex-col justify-center rounded-3xl p-5">
            <h3 className="font-display text-[1.375rem] leading-tight font-normal text-white">Not sure where to go?</h3>
            <p className="mt-1.5 text-[0.9375rem] text-white/85">Send us your dates and we will suggest a route.</p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-white mt-4 self-start"><WhatsAppIcon /> Ask on WhatsApp</a>
          </div>
        </div>
      </section>
      <section className="section border-t border-line" aria-labelledby="compare">
        <div className="wrap">
          <h2 id="compare" className="h2">Compare at a glance</h2>
          <div className="mt-5 overflow-x-auto" tabIndex={0} role="group" aria-label="Destination comparison table">
            <table className="w-full min-w-[42rem] text-left text-[0.9375rem]">
              <thead className="border-b-2 border-navy text-navy">
                <tr>{["Destination", "District", "From Srinagar", "Height", "Best season"].map((h) => <th key={h} scope="col" className="py-2.5 pr-4 font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody>
                {destinations.map((d) => (
                  <tr key={d.slug} className="border-b border-line">
                    <th scope="row" className="py-2.5 pr-4 font-semibold text-navy">{d.name}</th>
                    <td className="py-2.5 pr-4">{d.district}</td>
                    <td className="py-2.5 pr-4">{d.fromSrinagar}</td>
                    <td className="py-2.5 pr-4">{d.altitude.toLocaleString("en-IN")} m</td>
                    <td className="py-2.5">{d.seasonShort}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-soft">Heights and distances are approximate.</p>
        </div>
      </section>
      <CTA title="Not sure which places to combine?" text="Send us your dates and we will suggest a route that fits." />
    </>
  );
}
