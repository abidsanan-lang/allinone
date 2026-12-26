import type { Metadata } from "next";
import { publicFile } from "./assets";
import { siteConfig } from "./config";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string };
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
};

export const absoluteUrl = (path: string) =>
  path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;

const baseKeywords = ["Kashmir tour packages", "Kashmir travel agency", "Kashmir tour operator", "Baramulla travel agency"];

/** The small 1200 x 630 copy made for WhatsApp and Facebook previews, or the photo itself if there is none. */
function shareImage({ src, alt }: { src: string; alt: string }) {
  const small = src.replace("/images/", "/images/share/");
  return publicFile(small) ? { url: absoluteUrl(small), alt, width: 1200, height: 630 } : { url: absoluteUrl(src), alt };
}

/** One place that builds title, description, canonical, Open Graph and Twitter tags. */
export function pageMetadata({ title, description, path, image, type = "website", publishedTime, modifiedTime, keywords = [] }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const images = [
    shareImage(image ?? { src: siteConfig.images.share, alt: `${siteConfig.name}, Kashmir travel agency` }),
  ];
  const shared = { title, description, url, siteName: siteConfig.name, locale: "en_IN", images };
  return {
    title: { absolute: title },
    description,
    keywords: [...new Set([...keywords, ...baseKeywords])],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    publisher: siteConfig.name,
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    alternates: { canonical: url },
    openGraph:
      type === "article"
        ? { ...shared, type: "article", publishedTime, modifiedTime, authors: [siteConfig.name] }
        : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}
