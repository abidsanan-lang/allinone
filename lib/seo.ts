import type { Metadata } from "next";
import { siteConfig } from "./config";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string };
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export const absoluteUrl = (path: string) =>
  path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;

/** One place that builds title, description, canonical, Open Graph and Twitter tags. */
export function pageMetadata({ title, description, path, image, type = "website", publishedTime, modifiedTime }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const images = [
    image
      ? { url: absoluteUrl(image.src), alt: image.alt }
      : { url: absoluteUrl(siteConfig.images.share), alt: `${siteConfig.name}, Kashmir travel agency` },
  ];
  const shared = { title, description, url, siteName: siteConfig.name, locale: "en_IN", images };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph:
      type === "article"
        ? { ...shared, type: "article", publishedTime, modifiedTime, authors: [siteConfig.name] }
        : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}
