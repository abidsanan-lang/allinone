import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Marcellus, Source_Serif_4 } from "next/font/google";
import Script from "next/script";
import { EnquiryDialog } from "@/components/EnquiryDialog";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { destinations } from "@/data/destinations";
import { inquiryOptions } from "@/data/options";
import { durationLabel, packages } from "@/data/packages";
import { publicFile } from "@/lib/assets";
import { destinationMessage, packageMessage, siteConfig, whatsappLink } from "@/lib/config";
import { agencySchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const heading = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-heading", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], weight: "700", style: ["normal", "italic"], variable: "--font-destination", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: siteConfig.name,
  formatDetection: { telephone: false },
  verification: siteConfig.googleVerification ? { google: siteConfig.googleVerification } : undefined,
};

export const viewport: Viewport = { themeColor: "#102C65" };

const pageMessages = Object.fromEntries([
  ...packages.map((p) => [`/kashmir-packages/${p.slug}`, whatsappLink(packageMessage(p.title, durationLabel(p)))]),
  ...destinations.map((d) => [`/destinations/${d.slug}`, whatsappLink(destinationMessage(d.name))]),
]);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ga = siteConfig.analyticsId;
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${body.variable} ${heading.variable} ${serif.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton links={pageMessages} fallback={whatsappLink()} />
        <EnquiryDialog {...inquiryOptions} />
        <JsonLd data={[agencySchema(publicFile(siteConfig.images.logo) !== null), websiteSchema()]} />
        {ga && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
