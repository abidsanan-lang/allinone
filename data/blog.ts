import type { ImageKey } from "./images";

export type BlogSection = { heading: string; paragraphs: string[]; list?: string[] };
export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  image: ImageKey;
  category: string;
  published: string;
  updated: string;
  readMinutes: number;
  intro: string;
  sections: BlogSection[];
  links: { label: string; href: string }[];
};

/** Newest first. */
export const posts: BlogPost[] = [
  {
    slug: "best-places-to-visit-in-kashmir",
    title: "Best places to visit in Kashmir, and who each one suits",
    seoTitle: "7 Best Places to Visit in Kashmir (Local Guide)",
    description: "Seven of the best places to visit in Kashmir, from Dal Lake to Gurez, with who each one suits, how long to stay and what to skip if time is short.",
    image: "sonmarg",
    category: "Destinations",
    published: "2026-12-25",
    updated: "2026-12-25",
    readMinutes: 5,
    intro: "Most lists of Kashmir's best places name the same four stops. They are popular for good reasons, but they are not equally right for everyone. Here is how we help people choose.",
    sections: [
      { heading: "Srinagar: for the lake and the culture", paragraphs: ["Start here, and do not treat it as a transit stop. Dal Lake at sunrise, the wooden shrines of the old city and a proper wazwan meal are things the hill stations cannot give you.", "Stay two nights. If you only have one, choose a houseboat."] },
      { heading: "Gulmarg: for snow and big views", paragraphs: ["In winter Gulmarg is the clear first choice. In summer it is a cool, green meadow with a cable car above it. It can be crowded from mid-morning, so arrive early or sleep there."] },
      { heading: "Pahalgam: for slow days by a river", paragraphs: ["Families and couples tend to like Pahalgam because there is no single thing to queue for. Give it two nights, and spend one of the days in Aru rather than rushing around every viewpoint."] },
      { heading: "Sonmarg: for mountains up close", paragraphs: ["If you want jagged peaks and a glacier without a trek, this is the place. It works as a day trip from Srinagar. Trekkers start the Great Lakes route from here in July and August."] },
      { heading: "Doodhpathri: for a quiet picnic", paragraphs: ["Doodhpathri is under two hours from Srinagar and has little beyond grass, forest and a cold stream. That is its appeal. Skip it if you want cafes and activities."] },
      { heading: "Gurez and Bangus: for a second visit", paragraphs: ["Gurez needs three days and a tolerance for rough roads, and rewards you with log villages and the Habba Khatoon peak. Bangus is a remote high meadow whose access has been restricted since 2025, so check its status before you plan around it."] },
      { heading: "If you only have five days", paragraphs: ["Pick Srinagar and two others. A sensible split looks like this:"], list: ["First visit in summer: Srinagar, Gulmarg and Pahalgam", "Snow trip: Srinagar and two nights in Gulmarg", "Short on energy: Srinagar as a base, with day trips to Gulmarg and Sonmarg"] },
    ],
    links: [
      { label: "Browse all seven destinations", href: "/destinations" },
      { label: "See the Srinagar, Gulmarg and Pahalgam tour", href: "/kashmir-packages/srinagar-gulmarg-pahalgam-tour" },
    ],
  },
  {
    slug: "best-time-to-visit-kashmir",
    title: "Best time to visit Kashmir, month by month",
    seoTitle: "Best Time to Visit Kashmir: Month-by-Month Guide",
    description: "When to visit Kashmir for tulips, snow, autumn colour or fewer crowds. A month-by-month guide with what is open, what to pack and when prices rise.",
    image: "tulip",
    category: "Planning",
    published: "2026-12-24",
    updated: "2026-12-24",
    readMinutes: 5,
    intro: "Kashmir has four real seasons, and the same valley looks completely different in each. The best month depends on what you want to see from the window.",
    sections: [
      { heading: "March and April: blossom and tulips", paragraphs: ["Almond trees flower first, usually in the second half of March. The tulip garden in Srinagar follows and lasts only a few weeks. Days are mild and evenings are cold, with rain possible at any time.", "Snow is still lying high up in Gulmarg, so an April trip can include flowers and snow in the same week."] },
      { heading: "May and June: green valleys", paragraphs: ["These are the easiest months for a first visit. Roads are open, rivers are full and days are warm without being hot. School holidays make late May and June the busiest and most expensive part of the year."] },
      { heading: "July and August: high meadows", paragraphs: ["The upper meadows and trekking routes are at their best. Srinagar can feel hot and humid. The Amarnath Yatra affects traffic and hotels around Pahalgam and Sonmarg, so book early or look at Gurez instead."] },
      { heading: "September to mid November: clear skies and chinars", paragraphs: ["September is the month many people overlook. The weather is settled, the air is clear and hotels are easier to find. Apples are picked in September and October, saffron flowers around late October, and the chinars turn copper into early November."] },
      { heading: "Mid November to mid December: the quiet gap", paragraphs: ["The leaves are down and the snow has not settled. Prices are low and the lake is still. Choose this window for a calm city break, not for scenery."] },
      { heading: "Late December to February: snow", paragraphs: ["Gulmarg is the centre of the season. January and February are more reliable than December. Flights can be delayed by fog and snow, so leave a spare day before anything important at home."] },
      { heading: "What to pack", paragraphs: ["Layers matter more than one heavy coat. Whatever the month, bring:"], list: ["Closed shoes with good grip", "A light waterproof jacket", "Sun cream and sunglasses, especially on snow", "Thermals and gloves from December to March", "Any regular medicine, with a copy of the prescription"] },
    ],
    links: [
      { label: "Kashmir winter tour", href: "/kashmir-packages/kashmir-winter-tour" },
      { label: "Kashmir 7 days tour for summer and autumn", href: "/kashmir-packages/kashmir-7-days-tour" },
      { label: "More about Gulmarg", href: "/destinations/gulmarg" },
    ],
  },
  {
    slug: "kashmir-tour-package-planning-guide",
    title: "How to plan a Kashmir tour package without surprises",
    seoTitle: "Kashmir Tour Package Planning Guide: Cost & Tips",
    description: "What a Kashmir tour package should include, the extra costs people miss, how to compare quotes and the questions to ask an agency before you pay.",
    image: "srinagar",
    category: "Planning",
    published: "2026-12-23",
    updated: "2026-12-23",
    readMinutes: 6,
    intro: "Two quotes for the same Kashmir route can differ by thousands of rupees. Usually the difference is in what has been left out. This guide shows you what to check.",
    sections: [
      { heading: "Fix the days before the destinations", paragraphs: ["Count full days on the ground, not calendar days. A five-day trip with a late arrival and an early flight home gives you three. Then allow roughly one main place per day, and one hotel change every two nights at most."] },
      { heading: "What a standard package covers", paragraphs: ["Most land packages include the following. Ask for the hotel names, not only the star category."], list: ["Accommodation on a twin or triple sharing basis", "Breakfast and dinner", "A private cab, driver, fuel, tolls and parking", "Airport or station transfers", "One shikara ride"] },
      { heading: "The extra costs people miss", paragraphs: ["These are normally paid on the spot, whichever agency you use:"], list: ["Gulmarg gondola tickets, sold online for a fixed date", "Union taxis for Aru, Betaab and Chandanwari in Pahalgam", "Local taxis and ponies in Sonmarg", "A 4x4 from Tangmarg to Gulmarg in heavy snow", "Lunches, ski lessons and winter clothing hire"] },
      { heading: "How to compare two quotes", paragraphs: ["Put them side by side and check five things: hotel names, room type, meal plan, vehicle type and what happens if a road is closed. If one quote is much lower, the answer is nearly always in one of those lines.", "Check the number of people the price is based on as well. A per-person rate for six travellers will not hold for two."] },
      { heading: "Check that the agency is registered", paragraphs: ["Travel agencies in Jammu and Kashmir register with the tourism department and receive a number. Ask for it, and pay to an account in the company's name. Our number is JKAE00002420."] },
      { heading: "Keep the plan flexible", paragraphs: ["Weather and access can change a day at short notice. Carry original photo ID, buy refundable tickets where you can, and avoid booking a flight home within a few hours of a mountain drive."] },
    ],
    links: [
      { label: "Compare our Kashmir packages", href: "/kashmir-packages" },
      { label: "Send us your dates", href: "/contact-us" },
      { label: "Kashmir family tour", href: "/kashmir-packages/kashmir-family-tour" },
    ],
  },
  {
    slug: "gulmarg-gondola-guide",
    title: "Gulmarg gondola: how the two phases work",
    seoTitle: "Gulmarg Gondola Guide: Phases, Booking & Timing",
    description: "How the Gulmarg gondola works: the difference between phase one and two, when to book, what to wear and what to do if the wind closes the top.",
    image: "gondola",
    category: "Activities",
    published: "2026-12-22",
    updated: "2026-12-22",
    readMinutes: 4,
    intro: "The gondola is the one part of a Kashmir trip that needs booking ahead. A little planning saves a long wait, or a wasted drive.",
    sections: [
      { heading: "Phase one: Gulmarg to Kongdoori", paragraphs: ["The first ride takes you from the meadow to Kongdoori at about 3,080 metres. There are food stalls, open slopes and usually snow from December to April. For most families this phase is enough."] },
      { heading: "Phase two: Kongdoori to Apharwat", paragraphs: ["The second ride climbs to around 3,950 metres. The views are far bigger and so is the cold. You will need a phase two ticket for the same day as your phase one ticket.", "People with heart or breathing conditions, and parents of very young children, should ask a doctor before going this high."] },
      { heading: "Booking tickets", paragraphs: ["Tickets are sold online for a fixed date through the Jammu and Kashmir Cable Car Corporation. Peak dates sell out. Fares are revised from time to time, so check the official site instead of relying on a blog, including this one. Avoid anyone selling tickets on the roadside."] },
      { heading: "Best time of day", paragraphs: ["Go early. Mornings tend to be clearer and calmer, and queues build from about 11 am. If you are staying in Gulmarg, you can be at the base before the cars from Srinagar arrive."] },
      { heading: "If the top is closed", paragraphs: ["Wind closes phase two several times each season. If that happens, enjoy Kongdoori, walk to the Maharani Temple and St Mary's Church, or take a beginner ski lesson. Staying two nights gives you a second chance."] },
    ],
    links: [
      { label: "Gulmarg destination guide", href: "/destinations/gulmarg" },
      { label: "Kashmir winter tour with two nights in Gulmarg", href: "/kashmir-packages/kashmir-winter-tour" },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
