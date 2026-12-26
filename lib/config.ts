/**
 * Central company configuration. Edit company details here only;
 * every page, schema block and WhatsApp link reads from this file.
 */
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

export const siteConfig = {
  name: "All In One Holidays",
  tagline: "Explore • Experience • Travel More",
  statement: "Your Trusted Travel Partner in Kashmir & Beyond",
  owner: "Abid Ahmad Dar",

  /** The live address, with www because the bare domain redirects there. NEXT_PUBLIC_SITE_URL overrides it. */
  url: configuredUrl || "https://www.allinoneholidays.com",

  email: "sales.allinoneholidays@gmail.com",
  phones: [
    { display: "+91 99066 82846", tel: "+919906682846" },
    { display: "+91 94698 87348", tel: "+919469887348" },
    { display: "+91 70065 63462", tel: "+917006563462" },
  ],
  /** Digits only, with country code. Must be a number that has WhatsApp. */
  whatsapp: "919906682846",

  address: {
    street: "Khawaja Bagh",
    city: "Baramulla",
    region: "Jammu & Kashmir",
    country: "India",
    countryCode: "IN",
    full: "Khawaja Bagh, Baramulla, Jammu & Kashmir, India",
  },

  registration: {
    number: "JKAE00002420",
    authority: "J&K Tourism",
  },

  maps: {
    link: "https://maps.app.goo.gl/7aTiVUKKf6zef4us5?g_st=awb",
    embed:
      "https://www.google.com/maps?q=Khawaja%20Bagh%2C%20Baramulla%2C%20Jammu%20and%20Kashmir&z=14&output=embed",
  },

  social: {
    instagram: "https://www.instagram.com/all_in_one_holidays/",
    facebook: "https://www.facebook.com/people/All-In-One-Holidays/61597783347215/",
  },

  images: {
    /** Official logo. Shown automatically once the file exists; a plain text name is used until then. */
    logo: "/images/logo.png",
    /** Homepage hero. Shown automatically once the file exists. Recommended 2400 px wide, under 600 KB. */
    hero: "/images/hero/kashmir-hero.jpg",
    heroAlt: "Shikara on Dal Lake with houseboats and snow-covered mountains",
    /** Tiny preview shown while the hero loads. Remake it when the hero photo changes. */
    heroBlur: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAABQBACdASoUAAkAPu1kqU2ppaQiMAgBMB2JbACdMoR3FyAANJSd3YZ525YgAP7WD8Y2xaRo2/2LdXhqyk8uMfoGkw6j9vCfHEYBodd4u4Y8dP1RhiSqKtShazNz9FtZQt9AJv1co9uNm2DOPLi+VOeLBzbVukZhukAAAA==",
    /** Used for link previews on pages without their own photo. */
    share: "/images/destinations/srinagar.jpg",
  },

  pricing: {
    currency: "INR",
    /** Keep true until real prices are in data/packages.ts. Labels every price as indicative. */
    indicative: true,
  },

  features: {
    /** Sample reviews are always labelled as samples. Set false to hide the section. */
    showSampleTestimonials: true,
  },

  /** Receives the enquiry form. The default route emails it through Gmail. */
  inquiryEndpoint: process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT?.trim() || "/api/enquiry",
  analyticsId: process.env.NEXT_PUBLIC_GA_ID?.trim() || "",
  googleVerification: process.env.GOOGLE_SITE_VERIFICATION?.trim() || "",
} as const;

export function whatsappLink(message?: string) {
  const text = message ?? `Hello ${siteConfig.name}, I would like help planning a Kashmir trip.`;
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const packageMessage = (title: string, duration: string) =>
  `Hello ${siteConfig.name}, I am interested in the "${title}" package (${duration}). Please share availability and a quote.`;

export const destinationMessage = (name: string) =>
  `Hello ${siteConfig.name}, I would like to plan a trip to ${name}. Please share suitable packages.`;

export const formatPrice = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Kashmir Packages", href: "/kashmir-packages" },
  { label: "Destinations", href: "/destinations" },
  { label: "Activities", href: "/activities" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
] as const;
