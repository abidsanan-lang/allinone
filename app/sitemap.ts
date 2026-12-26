import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { destinations } from "@/data/destinations";
import { images } from "@/data/images";
import { packages } from "@/data/packages";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/kashmir-packages", "/destinations", "/activities", "/about-us", "/contact-us", "/blog", "/privacy-policy", "/terms-and-conditions", "/image-credits"];
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p) })),
    ...destinations.map((d) => ({ url: absoluteUrl(`/destinations/${d.slug}`), images: [absoluteUrl(images[d.image].src)] })),
    ...packages.map((p) => ({ url: absoluteUrl(`/kashmir-packages/${p.slug}`), images: [absoluteUrl(images[p.image].src)] })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.updated, images: [absoluteUrl(images[p.image].src)] })),
  ];
}
