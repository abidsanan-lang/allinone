import { PageHero } from "@/components/PageHero";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Photo Credits | All In One Holidays",
  description: "Photographers and licences for the Kashmir photographs used on the All In One Holidays website.",
  path: "/image-credits",
});

export default function CreditsPage() {
  const credited = Object.values(images).filter((i) => i.credit);
  return (
    <>
      <PageHero title="Photo credits" text="Thank you to the photographers who share their work. Photos have been resized and cropped." crumbs={[{ name: "Photo credits", href: "/image-credits" }]} />
      <ul className="wrap grid gap-x-8 py-10 sm:grid-cols-2">
        {credited.map((i) => (
          <li key={i.src} className="border-b border-line py-3">
            <a href={i.credit!.source} target="_blank" rel="noopener noreferrer" className="link">{i.alt}</a>
            <p className="mt-0.5 text-sm text-ink-soft">
              By {i.credit!.author}, {i.credit!.licenseUrl ? <a href={i.credit!.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline">{i.credit!.license}</a> : i.credit!.license}, via Wikimedia Commons
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
