/**
 * Every photo used on the site. To replace one, add your file under a new name (the old name
 * may stay cached for a month), point `src` to it
 * (landscape, 3:2, about 1920 px wide), update the alt text and delete its `credit`.
 * Credited photos come from Wikimedia Commons; their licences require the attribution
 * shown on /image-credits, so keep the credit while the photo is in use.
 */
export type SiteImage = {
  src: string;
  alt: string;
  /** CSS object-position, for photos whose subject is off-centre in narrow crops. */
  focus?: string;
  credit?: { author: string; license: string; licenseUrl?: string; source: string };
};

const list = {
  srinagar: {
    src: "/images/destinations/srinagar.jpg",
    alt: "Yellow shikara passing houseboats on Dal Lake, Srinagar",
    credit: { author: "Fulvio Spada from Torino, Italy", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:Dal_Lake%27s_sunset_tour_on_a_shikara_-_Srinagar_(9967176373).jpg" },
  },
  gulmarg: {
    src: "/images/destinations/gulmarg.jpg",
    alt: "Green meadow with pine trees and huts in Gulmarg",
    credit: { author: "Vinayaraj", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Gulmarg_-_Srinagar_views_19.JPG" },
  },
  pahalgam: {
    src: "/images/destinations/pahalgam.jpg",
    alt: "Lidder river flowing past forested hills in Pahalgam",
    credit: { author: "Suhayl091", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Lavender_Park_7.jpg" },
  },
  sonmarg: {
    src: "/images/destinations/sonmarg.jpg",
    alt: "Mountain stream below snow-covered peaks in Sonmarg",
    credit: { author: "Mohammad Iliyas khanday", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Sonmarg_-_Paradise.jpg" },
  },
  doodhpathri: {
    src: "/images/destinations/doodhpathri.jpg",
    alt: "Meadow, pine trees and snowy mountains at Doodhpathri",
    credit: { author: "Ankur P from Pune, India", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:Doodhpathri_southwest_Jammu_Kashmir_India.jpg" },
  },
  gurez: {
    src: "/images/destinations/gurez.jpg",
    alt: "Habba Khatoon peak above the Kishanganga river in Gurez Valley",
    credit: { author: "Zahid samoon", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", source: "https://commons.wikimedia.org/wiki/File:Habba_Khatoon.jpg" },
  },
  bangus: {
    src: "/images/destinations/bangus.jpg",
    alt: "Wide green meadow ringed by forest in Bangus Valley",
    credit: { author: "Afghan Thug", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Beauty_of_bangus.jpg" },
  },
  betaab: {
    src: "/images/packages/betaab.jpg",
    alt: "River winding through Betaab Valley near Pahalgam",
    credit: { author: "Sauood07", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Betaab_Valley_Pahalgam_Anantnag.jpg" },
  },
  aru: {
    src: "/images/packages/aru.jpg",
    alt: "Forested slopes and village houses in Aru Valley",
    credit: { author: "TheAutumnal", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Aru_Valley_Pehalgam_Jammu_and_Kashmir.jpg" },
  },
  honeymoon: {
    src: "/images/packages/honeymoon-couple.jpg",
    alt: "Couple in winter jackets looking over a snowy valley at sunset",
  },
  gulmargmeadow: {
    src: "/images/packages/gulmargmeadow.jpg",
    alt: "Bright green Gulmarg meadow under drifting clouds",
    credit: { author: "Poet Shankar Gurjar", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Gulmarg_hill_Station.jpg" },
  },
  sonmargautumn: {
    src: "/images/packages/sonmargautumn.jpg",
    alt: "Autumn trees along a mountain trail in Sonmarg",
    credit: { author: "Tony Gladvin George", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Sonamarg,_Kashmir,_October_2007.jpg" },
  },
  gulmargsnow: {
    src: "/images/packages/gulmargsnow.jpg",
    alt: "Pine trees and snow on the slopes above Gulmarg",
    credit: { author: "Codik", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Gulmarg.JPG" },
  },
  gurezvillage: {
    src: "/images/packages/gurezvillage.jpg",
    alt: "Log houses of a hillside village in Gurez Valley",
    credit: { author: "Journo Mohsin", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Gurez_Valley_06.jpg" },
  },
  doodhpathri2: {
    src: "/images/packages/doodhpathri2.jpg",
    alt: "Sheep grazing on a green slope at Doodhpathri",
    credit: { author: "Ankur P from Pune, India", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:Doodhpathri_southwest_Jammu_Kashmir_India_(7).jpg" },
  },
  shikara: {
    src: "/images/activities/shikara-dusk.jpg",
    alt: "Shikara with a lit lantern on a calm lake at dusk, snow peaks behind",
  },
  houseboat: {
    src: "/images/activities/houseboat.jpg",
    alt: "Row of houseboats on Dal Lake at dusk",
    credit: { author: "Nilesh Keshri", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Houseboat_at_Dal_Lake,_Srinagar.jpg" },
  },
  gondola: {
    src: "/images/activities/gondola.jpg",
    alt: "Yellow gondola cabins above snowy forest in Gulmarg",
    credit: { author: "Slyronit", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Gondola_down_to_Gulmarg.jpg" },
  },
  snow: {
    src: "/images/activities/snow-family.jpg",
    alt: "Family in ski clothes playing in the snow beside their skis",
  },
  pony: {
    src: "/images/activities/pony.jpg",
    alt: "Horses grazing on a meadow below snow peaks in Sonmarg",
    credit: { author: "Mike Prince from Bangalore, India", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Sonamarg_%22Meadow_of_Gold%22_(14592437483).jpg" },
  },
  mughal: {
    src: "/images/activities/mughal.jpg",
    alt: "Fountain channel lined with trees in a Mughal garden in Srinagar",
    credit: { author: "Madhumita Das", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Shalimar_Gardens,_Kashmir.jpg" },
  },
  tulip: {
    src: "/images/blog/tulip.jpg",
    alt: "Rows of red and yellow tulips below the Zabarwan hills in Srinagar",
    credit: { author: "Aman Sachan", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Tulip_Garden_india_(cropped).jpg" },
  },
  wintersnow: {
    src: "/images/packages/winter-snow.jpg",
    alt: "Snow-covered pines below a high mountain",
  },
  about: {
    src: "/images/about-kashmir.jpg",
    alt: "Winter scene with a shikara, houseboats and cable cars below snowy hills",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof list;
export const images: Record<ImageKey, SiteImage> = list;
