import { siteConfig } from "./config";
import { absoluteUrl } from "./seo";
import type { Faq } from "@/data/faqs";

const orgId = `${siteConfig.url}/#organization`;

/** Only verified company facts. No ratings, awards, hours or coordinates are claimed. */
export function agencySchema(hasLogo: boolean) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "TravelAgency"],
    "@id": orgId,
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    description: `${siteConfig.name} is a Kashmir travel agency in Baramulla, registered with J&K Tourism.`,
    url: siteConfig.url,
    ...(hasLogo && { logo: absoluteUrl(siteConfig.images.logo) }),
    image: absoluteUrl(siteConfig.images.share),
    email: siteConfig.email,
    telephone: siteConfig.phones[0].tel,
    employee: { "@type": "Person", name: siteConfig.owner, jobTitle: "Owner" },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.countryCode,
    },
    areaServed: { "@type": "AdministrativeArea", name: "Jammu and Kashmir, India" },
    contactPoint: siteConfig.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "sales",
      areaServed: "IN",
    })),
    identifier: {
      "@type": "PropertyValue",
      name: `${siteConfig.registration.authority} registration number`,
      value: siteConfig.registration.number,
    },
    hasMap: siteConfig.maps.link,
    sameAs: [siteConfig.social.instagram, siteConfig.social.facebook],
  };
}

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: "en-IN",
  publisher: { "@id": orgId },
});

export type Crumb = { name: string; href: string };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: absoluteUrl(c.href),
  })),
});

/** The cards on a listing page, in order. */
export const listSchema = (name: string, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: absoluteUrl(x.path) })),
});

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

export const destinationSchema = (d: { name: string; slug: string; summary: string; image: string; attractions: { name: string }[] }) => ({
  "@context": "https://schema.org",
  "@type": "TouristDestination",
  name: d.name,
  description: d.summary,
  url: absoluteUrl(`/destinations/${d.slug}`),
  image: absoluteUrl(d.image),
  containedInPlace: { "@type": "AdministrativeArea", name: "Jammu and Kashmir, India" },
  includesAttraction: d.attractions.map((a) => ({ "@type": "TouristAttraction", name: a.name })),
});

/** Add an `offers` block here once real, bookable prices replace the indicative ones. */
export const tripSchema = (p: { title: string; slug: string; summary: string; image: string; itinerary: { title: string }[] }) => ({
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name: p.title,
  description: p.summary,
  url: absoluteUrl(`/kashmir-packages/${p.slug}`),
  image: absoluteUrl(p.image),
  provider: { "@id": orgId },
  itinerary: {
    "@type": "ItemList",
    itemListElement: p.itinerary.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.title })),
  },
});

export const articleSchema = (a: { title: string; slug: string; description: string; image: string; published: string; updated: string }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.title,
  description: a.description,
  image: [absoluteUrl(a.image)],
  datePublished: a.published,
  dateModified: a.updated,
  author: { "@type": "Organization", "@id": orgId, name: siteConfig.name, url: siteConfig.url },
  publisher: { "@id": orgId },
  mainEntityOfPage: absoluteUrl(`/blog/${a.slug}`),
});
