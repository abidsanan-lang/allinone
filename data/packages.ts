import type { Faq } from "./faqs";
import type { ImageKey } from "./images";

export type ItineraryDay = {
  /** Short stop name used on the route profile. */
  place: string;
  /** Approximate highest point reached by road or at the main stop, in metres. */
  altitude: number;
  title: string;
  details: string[];
  /** Where the night is spent. Omit on departure day. */
  stay?: string;
};

export type PackageIcon = "calendar" | "compass" | "heart" | "snow" | "star" | "tree" | "users";

export type TourPackage = {
  slug: string;
  title: string;
  nights: number;
  days: number;
  /** EDIT HERE: starting price per person in rupees. See pricing.indicative in lib/config.ts. */
  price: number;
  priceBasis: string;
  destinations: string[];
  image: ImageKey;
  /** Wider photo for the page banner, when the card photo is too small for full width. */
  heroImage?: ImageKey;
  /** Label on the card photo. */
  badge: { icon: PackageIcon; label: string };
  /** Who the tour suits, shown on the card. */
  suits: string[];
  seoTitle: string;
  seoDescription: string;
  short: string;
  overview: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  accommodation: string[];
  transport: string[];
  inclusions: string[];
  exclusions: string[];
  bestTime: string;
  faqs: Faq[];
  related: string[];
  accessNotice?: string;
};

export const packages: TourPackage[] = [
  {
    slug: "srinagar-gulmarg-pahalgam-tour",
    title: "Srinagar, Gulmarg & Pahalgam Tour",
    nights: 5,
    days: 6,
    price: 12000,
    priceBasis: "per person, 4 travellers sharing",
    destinations: ["srinagar", "gulmarg", "pahalgam"],
    image: "betaab",
    badge: { icon: "star", label: "Most Popular" },
    suits: ["Family", "Couple", "Group"],
    seoTitle: "Srinagar Gulmarg Pahalgam Tour Package: 6 Days",
    seoDescription:
      "Six-day Srinagar, Gulmarg and Pahalgam tour with houseboat night, private cab, breakfast and dinner. See the day-wise plan and ask for a quote.",
    short: "The classic first trip: Dal Lake, the Gulmarg gondola and two nights by the Lidder river.",
    overview: [
      "If this is your first time in Kashmir, start here. The route covers the three places most travellers have on their list and leaves enough time in each one to enjoy it.",
      "You sleep in only two towns, so there is little packing and unpacking. One night is on a Dal Lake houseboat, and Gulmarg is visited as a full day from Srinagar.",
    ],
    highlights: [
      "Sunset shikara ride and a night on a houseboat",
      "Full day in Gulmarg with time for the gondola",
      "Two nights in Pahalgam, close to the river",
      "Saffron fields and Avantipora ruins on the drive",
      "Nishat, Shalimar and the old city of Srinagar",
    ],
    itinerary: [
      { place: "Srinagar", altitude: 1585, title: "Arrive in Srinagar and settle into your houseboat", details: ["Your driver meets you at the airport or railway station and takes you to the lake.", "After tea on the deck, take an hour-long shikara ride as the light fades over the Zabarwan hills."], stay: "Houseboat, Dal or Nigeen Lake" },
      { place: "Gulmarg", altitude: 2650, title: "Day trip to Gulmarg", details: ["Leave after an early breakfast and drive up through Tangmarg.", "Ride the gondola if you have tickets, or walk to St Mary's Church and the Maharani Temple.", "Return to Srinagar by evening."], stay: "Hotel, Srinagar" },
      { place: "Pahalgam", altitude: 2200, title: "Drive to Pahalgam through saffron country", details: ["Stop in Pampore for saffron and kahwa, then at the 9th-century temple ruins in Avantipora.", "Reach Pahalgam by afternoon and walk along the Lidder."], stay: "Hotel, Pahalgam" },
      { place: "Aru & Betaab", altitude: 2400, title: "Betaab, Aru and Chandanwari", details: ["Take a local union cab to the three valleys around town.", "Keep the afternoon for a pony ride, rafting in season or a rest by the river."], stay: "Hotel, Pahalgam" },
      { place: "Srinagar", altitude: 1585, title: "Mughal gardens and the old city", details: ["Drive back to Srinagar in the morning.", "Visit Nishat and Shalimar, then Jamia Masjid and the craft lanes near Zaina Kadal."], stay: "Hotel, Srinagar" },
      { place: "Departure", altitude: 1585, title: "Fly home", details: ["Breakfast and transfer to the airport or station, with an early start to allow for security checks."] },
    ],
    accommodation: ["1 night on a houseboat", "2 nights in a Srinagar hotel", "2 nights in a Pahalgam hotel", "Standard, deluxe and premium options are quoted separately"],
    transport: ["Private cab for the full route, sized to your group", "Local union taxis in Pahalgam are paid directly on the spot"],
    inclusions: ["5 nights' accommodation on a sharing basis", "Daily breakfast and dinner", "Airport or station pick-up and drop", "Private cab with driver, fuel, tolls and parking", "One-hour shikara ride"],
    exclusions: ["Flights and train tickets", "Gondola tickets", "Union cabs, ponies and activity charges in Pahalgam", "Lunches, entry fees and personal expenses", "Travel insurance"],
    bestTime: "April to October gives the best mix of open roads and green valleys. In January and February the same route becomes a snow trip, with shorter days and slower drives.",
    faqs: [
      { question: "Can we spend a night in Gulmarg instead of a day trip?", answer: "Yes. We can move one Srinagar night to Gulmarg. Hotels there cost more, especially in the snow season, so the price changes." },
      { question: "Is this tour suitable for a couple travelling alone?", answer: "Yes. It runs as a private tour for any group size. The per-person cost is higher for two because the cab is shared between fewer people." },
      { question: "How much driving is involved?", answer: "The longest drive is about three hours between Srinagar and Pahalgam. Gulmarg takes around an hour and a half each way." },
    ],
    related: ["kashmir-7-days-tour", "kashmir-5-days-tour", "kashmir-family-tour"],
  },
  {
    slug: "kashmir-family-tour",
    title: "Kashmir Family Tour",
    nights: 5,
    days: 6,
    price: 15000,
    priceBasis: "per person, 4 travellers sharing",
    destinations: ["srinagar", "sonmarg", "gulmarg", "pahalgam"],
    image: "aru",
    badge: { icon: "users", label: "Family Special" },
    suits: ["Family", "Group"],
    seoTitle: "Kashmir Family Tour Package: 6 Days with Kids",
    seoDescription:
      "Kashmir family tour for children and grandparents: short drives, family rooms, easy walks and flexible days. Six-day plan covering four destinations.",
    short: "Later starts, shorter walks and family rooms, planned around children and grandparents.",
    overview: [
      "Travelling with three generations needs a different pace. This plan keeps mornings unhurried, puts a park, garden or river stop into each day, and breaks the longer drives with a proper stop.",
      "Tell us the ages in your group and any food or mobility needs. We choose hotels with lifts or ground-floor rooms where they are available, and adjust stops to suit.",
    ],
    highlights: [
      "Family rooms or adjoining rooms on request",
      "Pony and sledge options at child-friendly spots",
      "Easy meadows at Sonmarg and Betaab Valley",
      "Vehicle with space for luggage and a stroller",
      "Mild or child-friendly meals arranged with hotels",
    ],
    itinerary: [
      { place: "Srinagar", altitude: 1585, title: "Arrival and an easy evening by the lake", details: ["Check in, rest and have an early dinner.", "If everyone has the energy, stroll along the Boulevard or take a short shikara ride."], stay: "Hotel, Srinagar" },
      { place: "Sonmarg", altitude: 2730, title: "Picnic day in Sonmarg", details: ["Drive beside the Sindh river with a break at Kangan.", "Children can play on the meadow while others take ponies towards Thajiwas Glacier."], stay: "Hotel, Srinagar" },
      { place: "Gulmarg", altitude: 2650, title: "Gondola and meadow in Gulmarg", details: ["Ride phase one to Kongdoori, which most families find comfortable.", "Older children may enjoy a beginner ski session in winter or a cycle ride in summer."], stay: "Hotel, Srinagar" },
      { place: "Pahalgam", altitude: 2200, title: "To Pahalgam with an apple-orchard stop", details: ["Break the journey at Avantipora and, in season, at an orchard near Bijbehara.", "Free time in the riverside park before dinner."], stay: "Hotel, Pahalgam" },
      { place: "Betaab", altitude: 2400, title: "Betaab Valley, then back to Srinagar", details: ["Spend the morning on the level paths of Betaab Valley.", "Drive to Srinagar after lunch, with a visit to Nishat Bagh if there is time."], stay: "Hotel or houseboat, Srinagar" },
      { place: "Departure", altitude: 1585, title: "Shopping and departure", details: ["Pick up walnuts, kahwa and crafts if your flight is later in the day, then transfer to the airport."] },
    ],
    accommodation: ["4 nights in Srinagar, with the last on a houseboat if you prefer", "1 night in Pahalgam", "Extra beds or child-sharing rates confirmed with your quote"],
    transport: ["Private Innova, Tempo Traveller or similar, based on group size", "Child seats are not standard in local cabs, so please bring one or ask us early"],
    inclusions: ["5 nights in family-suitable hotels", "Breakfast and dinner each day", "All transfers and sightseeing by private vehicle", "Driver's allowance, tolls and parking", "One shikara ride for the family"],
    exclusions: ["Air or rail fare", "Gondola tickets and ski lessons", "Pony, sledge and local taxi charges", "Meals not listed, laundry and tips", "Medical or travel insurance"],
    bestTime: "May, June, September and October are the most comfortable months for children and older travellers. For snow, choose late January or February and bring proper winter clothing.",
    faqs: [
      { question: "Is the altitude safe for small children?", answer: "The overnight stops are between about 1,600 and 2,200 metres, which most children handle well. The upper gondola phase is far higher, so ask your doctor first if your child has a heart or breathing condition." },
      { question: "Can you arrange vegetarian or Jain food?", answer: "Vegetarian meals are easy to find at every stop. Jain meals can be requested from most hotels in advance, so tell us when you book." },
      { question: "Can we slow the trip down further?", answer: "Yes. Adding a second night in Pahalgam is the simplest change, and it takes the pressure off day five." },
    ],
    related: ["srinagar-gulmarg-pahalgam-tour", "kashmir-7-days-tour", "kashmir-winter-tour"],
  },
  {
    slug: "kashmir-honeymoon-package",
    title: "Kashmir Honeymoon Package",
    nights: 5,
    days: 6,
    price: 20000,
    priceBasis: "per person, couple sharing",
    destinations: ["srinagar", "gulmarg", "pahalgam"],
    image: "honeymoon",
    badge: { icon: "heart", label: "Honeymoon Special" },
    suits: ["Couple Only"],
    seoTitle: "Kashmir Honeymoon Package: 6 Days, Private Tour",
    seoDescription:
      "Private Kashmir honeymoon with a houseboat stay, a night in snowy or green Gulmarg and river-view time in Pahalgam. See the plan and request a quote.",
    short: "A private trip for two, with a houseboat, a mountain night in Gulmarg and slow mornings.",
    overview: [
      "This is a private plan for two with one simple rule: only one main thing each day. You have your own cab, your own timings and plenty of room to do nothing.",
      "The route moves from the lake to the mountains and then the river, so each stay feels different. Tell us your wedding date or a special occasion and we will plan the evenings around it.",
    ],
    highlights: [
      "Private houseboat room with a sunset shikara",
      "One night in Gulmarg after the day visitors leave",
      "Two nights beside the river in Pahalgam",
      "Room decoration on the first night",
      "One candlelight dinner",
    ],
    itinerary: [
      { place: "Srinagar", altitude: 1585, title: "Welcome to the lake", details: ["Private pick-up and a shikara transfer to your houseboat.", "An unhurried sunset ride, followed by dinner on board."], stay: "Houseboat, Nigeen or Dal Lake" },
      { place: "Gulmarg", altitude: 2650, title: "Up to Gulmarg", details: ["Have a late breakfast on the water, then drive into the hills.", "Walk the meadow in the evening once it has emptied out."], stay: "Hotel, Gulmarg" },
      { place: "Pahalgam", altitude: 2200, title: "Gondola morning, river evening", details: ["Take an early gondola slot before the queues build.", "Drive on to Pahalgam. This is the longest day, at around four hours on the road."], stay: "Hotel, Pahalgam" },
      { place: "Aru Valley", altitude: 2400, title: "Aru Valley and time to yourselves", details: ["Visit Aru for a quiet walk away from the main sights.", "Candlelight dinner at the hotel."], stay: "Hotel, Pahalgam" },
      { place: "Srinagar", altitude: 1585, title: "Gardens and a last evening in the city", details: ["Return through Pampore to see the gardens of Nishat and Shalimar.", "Shop for pashmina, or have dinner at a lakeside restaurant."], stay: "Hotel, Srinagar" },
      { place: "Departure", altitude: 1585, title: "Goodbye to the valley", details: ["Breakfast and a private transfer to the airport."] },
    ],
    accommodation: ["1 night in a private houseboat room", "1 night in Gulmarg", "2 nights in a river-side or valley-view hotel in Pahalgam, subject to availability", "1 night in Srinagar"],
    transport: ["Private sedan or SUV for the two of you", "4x4 transfer from Tangmarg in heavy snow, charged at the local rate"],
    inclusions: ["5 nights in double rooms", "Breakfast and dinner for two", "Room decoration and cake on arrival", "One candlelight dinner", "Private cab throughout", "Sunset shikara ride"],
    exclusions: ["Flights", "Gondola tickets, skiing and snow-gear hire", "Union cabs in Pahalgam", "Photography, drinks and anything not listed", "Hotel supplements on Christmas and New Year dates"],
    bestTime: "Couples who want snow should look at January and February. For flowers and gardens choose April and May, and for autumn colour late October.",
    faqs: [
      { question: "Can we add a photographer?", answer: "Yes. We can put you in touch with a local photographer for a shoot on the lake or in Gulmarg. The fee is agreed directly and is not part of the package price." },
      { question: "Will we get a private houseboat?", answer: "The standard plan includes a private room with its own bathroom on a houseboat with other guests. A whole houseboat can be arranged at extra cost." },
      { question: "What documents do couples need to check in?", answer: "Both guests need original government photo ID. Foreign nationals also need a passport and visa for hotel registration." },
    ],
    related: ["kashmir-winter-tour", "srinagar-gulmarg-pahalgam-tour", "kashmir-7-days-tour"],
  },
  {
    slug: "kashmir-5-days-tour",
    title: "Kashmir 5 Days Tour",
    nights: 4,
    days: 5,
    price: 13000,
    priceBasis: "per person, 4 travellers sharing",
    destinations: ["srinagar", "gulmarg", "sonmarg"],
    image: "gulmargmeadow",
    badge: { icon: "calendar", label: "Long Weekend" },
    suits: ["Family", "Couple", "Group"],
    seoTitle: "Kashmir 5 Days Tour Package: Srinagar, Gulmarg, Sonmarg",
    seoDescription:
      "Short on leave? A 4-night, 5-day Kashmir tour from one Srinagar base, with day trips to Gulmarg and Sonmarg. View the itinerary and starting price.",
    short: "One base in Srinagar and day trips to Gulmarg and Sonmarg. Made for a long weekend.",
    overview: [
      "Five days is enough for Kashmir if you do not keep changing hotels. Here you unpack once in Srinagar and drive out to the mountains each morning.",
      "It works well around a long weekend, and it is our lowest-cost plan because city hotels are better value than those in Gulmarg or Pahalgam.",
    ],
    highlights: [
      "No hotel changes, except a houseboat night if you want one",
      "Two mountain days in different valleys",
      "Half day in the Mughal gardens",
      "Optional sunrise trip to the floating market",
    ],
    itinerary: [
      { place: "Srinagar", altitude: 1585, title: "Land in Srinagar and see the gardens", details: ["Check in and visit Nishat Bagh and Shalimar Bagh in the afternoon.", "End the day on Dal Lake with a shikara ride."], stay: "Srinagar" },
      { place: "Gulmarg", altitude: 2650, title: "Gulmarg and back", details: ["Start by 8 am to reach the gondola before the busiest hours.", "Lunch in Gulmarg, a walk in the forest and return by evening."], stay: "Srinagar" },
      { place: "Sonmarg", altitude: 2730, title: "Sonmarg and the Sindh valley", details: ["Drive through the Z-Morh tunnel to the meadow.", "Walk or ride towards Thajiwas Glacier, then stop for tea by the river on the way back."], stay: "Srinagar" },
      { place: "Old city", altitude: 1700, title: "Sunrise market, shrines and shopping", details: ["An optional dawn shikara to the floating vegetable market.", "Visit Shankaracharya hill, Jamia Masjid and Khanqah-e-Moula, with time left for shopping."], stay: "Srinagar" },
      { place: "Departure", altitude: 1585, title: "Head home", details: ["Transfer to the airport or railway station after breakfast."] },
    ],
    accommodation: ["4 nights in one Srinagar hotel", "Swap any night for a houseboat on request"],
    transport: ["Private cab on all sightseeing days", "Snow chains or a 4x4 for Gulmarg are extra when conditions need them"],
    inclusions: ["4 nights' hotel stay", "Breakfast and dinner", "Both day trips by private cab", "Arrival and departure transfers", "One shikara ride"],
    exclusions: ["Travel to and from Srinagar", "Gondola fare", "Pony or taxi to Thajiwas Glacier", "The optional sunrise shikara", "Lunch and garden entry tickets"],
    bestTime: "April to early November suits this route best. In winter, Sonmarg depends on road conditions, so we usually replace it with Doodhpathri or a second day in Gulmarg.",
    faqs: [
      { question: "Can I include Pahalgam in five days?", answer: "You can swap Sonmarg for Pahalgam. As a day trip it means around six hours in the car, so we suggest the six-day tour if Pahalgam matters to you." },
      { question: "What flight times work best?", answer: "Arrive before 1 pm on day one and leave after 11 am on day five. That keeps the first afternoon useful and avoids a rush on the last morning." },
      { question: "Can I extend the trip after I arrive?", answer: "Usually, outside peak weeks. Tell your trip contact a day ahead and we will check rooms and the vehicle." },
    ],
    related: ["srinagar-gulmarg-pahalgam-tour", "kashmir-7-days-tour", "kashmir-winter-tour"],
  },
  {
    slug: "kashmir-7-days-tour",
    title: "Kashmir 7 Days Tour",
    nights: 6,
    days: 7,
    price: 18000,
    priceBasis: "per person, 4 travellers sharing",
    destinations: ["srinagar", "sonmarg", "gulmarg", "pahalgam", "doodhpathri"],
    image: "sonmargautumn",
    badge: { icon: "compass", label: "Full Week" },
    suits: ["Family", "Couple", "Group"],
    seoTitle: "Kashmir 7 Days Tour Package: Five Destinations",
    seoDescription:
      "One week in Kashmir: Srinagar, Sonmarg, Gulmarg, Doodhpathri and Pahalgam in 7 days. Read the day-by-day route, inclusions and starting price.",
    short: "A full week with all four famous stops, plus the quiet meadows of Doodhpathri.",
    overview: [
      "With a week you can see the valley properly. This tour joins the well-known places with Doodhpathri, a meadow that many visitors miss even though it is close to Srinagar.",
      "The order is deliberate. You start with the lake, build up to the higher valleys and finish with two nights beside the river in Pahalgam.",
    ],
    highlights: [
      "Five destinations on one relaxed loop",
      "Doodhpathri's meadows and Shaliganga stream",
      "Thajiwas Glacier in Sonmarg",
      "A night in Gulmarg after the crowds leave",
      "Two nights in Pahalgam to finish",
    ],
    itinerary: [
      { place: "Srinagar", altitude: 1585, title: "Arrive and board your houseboat", details: ["Transfer to the lake, settle in and take a shikara ride before dinner."], stay: "Houseboat, Srinagar" },
      { place: "Sonmarg", altitude: 2730, title: "Into the Sindh valley", details: ["Drive to Sonmarg for the glacier walk and lunch by the water.", "Return to a Srinagar hotel for the night."], stay: "Hotel, Srinagar" },
      { place: "Doodhpathri", altitude: 2730, title: "The valley of milk", details: ["Follow village roads through Budgam to the meadows.", "Picnic at the Shaliganga and walk to the forest edge."], stay: "Hotel, Srinagar" },
      { place: "Gulmarg", altitude: 2650, title: "Gulmarg for the night", details: ["Check in, ride the gondola and see the church and temple.", "Watch the last light on Apharwat from the meadow."], stay: "Hotel, Gulmarg" },
      { place: "Pahalgam", altitude: 2200, title: "Across the valley to Pahalgam", details: ["Leave after breakfast, with stops for saffron at Pampore and ruins at Avantipora."], stay: "Hotel, Pahalgam" },
      { place: "Aru & Betaab", altitude: 2400, title: "Three valleys around Pahalgam", details: ["Explore Aru, Betaab and Chandanwari by local cab.", "Spend the rest of the day at your own pace."], stay: "Hotel, Pahalgam" },
      { place: "Departure", altitude: 1585, title: "Return to Srinagar and fly", details: ["Drive straight to the airport. Please book a flight after 2 pm."] },
    ],
    accommodation: ["1 houseboat night and 2 hotel nights in Srinagar", "1 night in Gulmarg", "2 nights in Pahalgam", "Upgrade any single stop without changing the rest"],
    transport: ["One private vehicle and driver for the week", "Local taxis in Pahalgam and near the Sonmarg glacier are separate"],
    inclusions: ["6 nights' accommodation", "Breakfast and dinner daily", "All intercity drives and listed sightseeing", "Picnic lunch in Doodhpathri", "Shikara ride", "Fuel, tolls, parking and driver's stay"],
    exclusions: ["Airfare or rail fare", "Gondola tickets", "Pony rides and union taxis", "Other lunches and snacks", "Costs caused by weather, road closures or missed flights"],
    bestTime: "Mid May to mid October, when all five places are normally reachable. September and early October have the most settled weather.",
    faqs: [
      { question: "What happens if Doodhpathri is closed on the day?", answer: "We replace it with another open meadow, or an extra half day in Srinagar's old city, and tell you as soon as we know." },
      { question: "Can we fly out on an early flight on day seven?", answer: "Not from Pahalgam. If you have a morning flight, we shift the last night to Srinagar and shorten the Pahalgam stay by one night." },
      { question: "Is a week too long for Kashmir?", answer: "No. Drives are scenic but slow, and an extra day protects your plan if the weather turns." },
    ],
    related: ["srinagar-gulmarg-pahalgam-tour", "gurez-valley-tour", "kashmir-family-tour"],
  },
  {
    slug: "kashmir-winter-tour",
    title: "Kashmir Winter Tour",
    nights: 4,
    days: 5,
    price: 15000,
    priceBasis: "per person, 4 travellers sharing",
    destinations: ["srinagar", "gulmarg"],
    image: "wintersnow",
    heroImage: "gulmargsnow",
    badge: { icon: "snow", label: "Snow Special" },
    suits: ["Family", "Couple", "Group"],
    seoTitle: "Kashmir Winter Tour Package: Gulmarg Snow, 5 Days",
    seoDescription:
      "Kashmir winter tour with two nights in snowy Gulmarg, ski lessons on request and warm stays in Srinagar. Five-day plan, packing advice and prices.",
    short: "Two nights in snowbound Gulmarg, with time to ski, and warm evenings in Srinagar.",
    overview: [
      "Winter Kashmir is about Gulmarg, so this plan gives you two nights there. That means a full day on the snow without a long drive at either end, and a second chance at the gondola if wind closes it.",
      "Hotels are chosen with heating in mind. Your cab carries chains when needed, and the timings avoid icy roads after dark.",
    ],
    highlights: [
      "Two nights inside Gulmarg in the snow season",
      "Beginner ski or snowboard lessons on request",
      "A spare gondola day in case of wind",
      "Hot kahwa and a bukhari-warmed houseboat",
      "Planned daylight driving in snow",
    ],
    itinerary: [
      { place: "Srinagar", altitude: 1585, title: "A winter welcome in Srinagar", details: ["Transfer to your heated room and collect any warm clothing you want to hire.", "A short afternoon shikara, wrapped in blankets, if the lake is not frozen."], stay: "Hotel or heated houseboat, Srinagar" },
      { place: "Gulmarg", altitude: 2650, title: "Through the pines to Gulmarg", details: ["Drive to Tangmarg and change to a 4x4 if snow is heavy.", "Check in and take a first walk on the snow."], stay: "Hotel, Gulmarg" },
      { place: "Kongdoori", altitude: 3080, title: "A whole day on the snow", details: ["Ride the gondola to Kongdoori, weather permitting.", "Join a ski lesson, or try a sledge or snowmobile on the lower slopes."], stay: "Hotel, Gulmarg" },
      { place: "Srinagar", altitude: 1585, title: "Back to the city", details: ["Use the morning as a second gondola chance, then drive down after lunch.", "Try harissa, the slow-cooked winter breakfast, before you leave the next day."], stay: "Hotel, Srinagar" },
      { place: "Departure", altitude: 1585, title: "Depart Srinagar", details: ["Airport transfer. Fog and snow can delay winter flights, so avoid tight connections."] },
    ],
    accommodation: ["2 nights in a centrally heated or well-heated Gulmarg hotel", "2 nights in Srinagar", "Ask us for the heating type at each hotel before you confirm"],
    transport: ["Private cab with snow chains when required", "4x4 between Tangmarg and Gulmarg is paid locally in heavy snow"],
    inclusions: ["4 nights in heated rooms", "Breakfast and dinner", "Private transfers and sightseeing", "Help with gondola and ski-instructor bookings", "Shikara ride if the lake allows"],
    exclusions: ["Flights and trains", "Gondola, ski pass, instructor and equipment hire", "4x4 snow transfer", "Snow boots and clothing hire", "Christmas and New Year surcharges"],
    bestTime: "January and February are the most reliable. Late December is festive but expensive, and early March can bring sunny days with good snow on the upper slopes.",
    faqs: [
      { question: "Is snow guaranteed on this tour?", answer: "No one can guarantee snow. January and February give you the best chance in Gulmarg. If it is thin at the base, there is usually more at Kongdoori." },
      { question: "How cold does it get?", answer: "Gulmarg nights commonly fall to minus 8 degrees Celsius or lower in January. Bring thermals, a windproof jacket, gloves and waterproof shoes. Boots and overcoats can be hired." },
      { question: "I have never skied. Can I still try?", answer: "Yes. The gentle slopes near the base are used for first lessons. Two or three hours with an instructor is enough to enjoy a short run." },
    ],
    related: ["kashmir-honeymoon-package", "kashmir-5-days-tour", "kashmir-family-tour"],
  },
  {
    slug: "gurez-valley-tour",
    title: "Gurez Valley Tour",
    nights: 5,
    days: 6,
    price: 26500,
    priceBasis: "per person, 4 travellers sharing",
    destinations: ["srinagar", "gurez-valley"],
    image: "gurezvillage",
    badge: { icon: "compass", label: "Offbeat" },
    suits: ["Couple", "Group"],
    seoTitle: "Gurez Valley Tour Package: 6 Days via Razdan Pass",
    seoDescription:
      "Six-day Gurez Valley tour over Razdan Pass with three nights in Dawar, Habba Khatoon peak and a day in Tulail. Summer only. Check dates and price.",
    short: "Over Razdan Pass to log villages, the Kishanganga river and the peak of Habba Khatoon.",
    overview: [
      "Gurez is for travellers who have already seen the famous places, or who would rather skip them. The road crosses Razdan Pass, drops into a different language and culture, and ends in a valley with very few hotels.",
      "Our office in Baramulla is on the north Kashmir side, so this is familiar country for us. We check the pass, permissions and rooms before you set off.",
    ],
    highlights: [
      "Three nights in Dawar below Habba Khatoon",
      "A full day in remote Tulail, if permitted",
      "Views of Wular Lake from Razdan Pass",
      "Shina-speaking log villages with a local host",
      "A flexible day built in for weather",
    ],
    itinerary: [
      { place: "Srinagar", altitude: 1585, title: "Arrive in Srinagar", details: ["Meet your driver, check in and go over the documents and packing for the border area."], stay: "Hotel, Srinagar" },
      { place: "Razdan Pass", altitude: 3300, title: "Over Razdan Pass to Dawar", details: ["Leave early past Manasbal and Wular lakes.", "Climb to the pass, register at the checkpoints and reach Dawar by late afternoon."], stay: "Guesthouse, Dawar" },
      { place: "Dawar", altitude: 2400, title: "Habba Khatoon and the old villages", details: ["Walk to the spring below the peak.", "Visit a log village with a local host and rest by the river."], stay: "Guesthouse, Dawar" },
      { place: "Tulail", altitude: 2750, title: "A day in Tulail", details: ["Drive up the valley through small hamlets, depending on permission and the road.", "Pack lunch, as there are no restaurants on the way."], stay: "Guesthouse, Dawar" },
      { place: "Srinagar", altitude: 1585, title: "Return over the pass", details: ["Cross Razdan in the morning, when the views are clearest.", "Evening shikara ride if you arrive in time."], stay: "Houseboat or hotel, Srinagar" },
      { place: "Departure", altitude: 1585, title: "Leave for home", details: ["Transfer to the airport or station after breakfast."] },
    ],
    accommodation: ["2 nights in Srinagar", "3 nights in a simple guesthouse or homestay in Dawar", "Rooms in Gurez are basic, with limited power and hot water"],
    transport: ["Private SUV with good ground clearance", "An experienced driver who knows the pass"],
    inclusions: ["5 nights' accommodation", "Breakfast and dinner", "SUV, fuel, tolls and driver's stay", "Help with registration and permission", "A local host for the village walk"],
    exclusions: ["Travel to Srinagar", "Lunches and snacks", "Trout permits and camping gear", "Extra nights if the road closes", "Permit fees for foreign nationals, if any"],
    bestTime: "June to early October. The pass opens after the snow is cleared, and the date varies each year.",
    accessNotice: "Gurez is a border area and closes in winter. Carry original photo ID. We confirm the road and entry rules for your dates before you book.",
    faqs: [
      { question: "Can foreign visitors join this tour?", answer: "Foreign nationals need prior permission and rules change. Send us your nationality and dates at least three weeks ahead, and we will find out whether it is possible." },
      { question: "How rough is the road?", answer: "The road is paved in long stretches but narrow and winding, with broken sections near the pass. If you suffer from motion sickness, bring medicine." },
      { question: "Will my phone work in Gurez?", answer: "Coverage is limited to certain networks and areas around Dawar. Treat any signal as a bonus." },
    ],
    related: ["bangus-doodhpathri-offbeat-tour", "kashmir-7-days-tour", "srinagar-gulmarg-pahalgam-tour"],
  },
  {
    slug: "bangus-doodhpathri-offbeat-tour",
    title: "Doodhpathri & Bangus Offbeat Tour",
    nights: 4,
    days: 5,
    price: 21500,
    priceBasis: "per person, 4 travellers sharing",
    destinations: ["srinagar", "doodhpathri", "bangus-valley"],
    image: "doodhpathri2",
    badge: { icon: "tree", label: "Nature Special" },
    suits: ["Couple", "Group"],
    seoTitle: "Doodhpathri & Bangus Valley Tour: 5 Offbeat Days",
    seoDescription:
      "Offbeat five-day Kashmir tour through Doodhpathri, Baramulla and the Bangus meadows, run by a Baramulla agency. Access is confirmed before booking.",
    short: "Two high meadows and our home town of Baramulla, far from the main tourist trail.",
    overview: [
      "This is the quieter side of Kashmir, where local families go for a day out. You picnic at Doodhpathri, stay in Baramulla by the Jhelum and, when the authorities allow it, spend a day on the grasslands of Bangus.",
      "It is a simple trip with long views and few facilities. Bangus access has been restricted, so every booking has a second plan agreed in advance.",
    ],
    highlights: [
      "Two of Kashmir's largest open meadows",
      "Two nights in Baramulla, our home town",
      "Wular Lake on the way back to Srinagar",
      "An agreed alternative if Bangus is closed",
      "Suited to walkers and photographers",
    ],
    itinerary: [
      { place: "Srinagar", altitude: 1585, title: "Arrive and rest in Srinagar", details: ["Airport pick-up, check-in and a sunset walk along Nigeen or Dal Lake."], stay: "Hotel, Srinagar" },
      { place: "Doodhpathri", altitude: 2730, title: "Doodhpathri, then on to Baramulla", details: ["Spend the morning on the meadow and beside the Shaliganga.", "Drive to Baramulla in the afternoon for an evening by the Jhelum."], stay: "Hotel, Baramulla" },
      { place: "Bangus", altitude: 3000, title: "A day on the Bangus grasslands", details: ["Leave at dawn by 4x4 through Handwara and the Mawar forests.", "Walk, picnic and return before dark. If access is closed, we visit Gulmarg or the Lolab Valley instead."], stay: "Hotel, Baramulla" },
      { place: "Wular Lake", altitude: 1580, title: "Wular Lake and back to Srinagar", details: ["Stop at one of the viewpoints over Wular Lake.", "Reach Srinagar by afternoon for shopping or a shikara ride."], stay: "Houseboat, Srinagar" },
      { place: "Departure", altitude: 1585, title: "Departure", details: ["Breakfast on the houseboat and transfer to the airport."] },
    ],
    accommodation: ["1 hotel night and 1 houseboat night in Srinagar", "2 nights in Baramulla", "Camping in Bangus only when officially permitted"],
    transport: ["Private cab for the main route", "4x4 for the Bangus day"],
    inclusions: ["4 nights' stay with breakfast and dinner", "4x4 vehicle on the Bangus day", "Packed lunches on both meadow days", "Local guide for Bangus", "All tolls, fuel and parking"],
    exclusions: ["Flights", "Any permit fee introduced by the authorities", "Pony or horse hire", "Gondola tickets if Gulmarg is the alternative", "Personal expenses and insurance"],
    bestTime: "Mid June to mid September, subject to permission. Doodhpathri alone is lovely from May to October.",
    accessNotice: "Bangus Valley was closed to visitors in April 2025 and its current status needs checking. We will confirm access with you, or agree an alternative, before you book.",
    faqs: [
      { question: "What if Bangus Valley is closed when we travel?", answer: "You visit Gulmarg or the Lolab Valley on that day instead. We agree the choice with you before booking, so there are no surprises on the road." },
      { question: "How fit do I need to be?", answer: "Normal fitness is enough. The meadows are gentle, and you decide how far to walk. The bumpy drive to Bangus is the harder part." },
      { question: "Why stay in Baramulla?", answer: "It cuts the drive to Bangus and shows you a riverside town that sees few tourists. Our office is here too, so help is close by." },
    ],
    related: ["gurez-valley-tour", "kashmir-7-days-tour", "kashmir-5-days-tour"],
  },
];

export const getPackage = (slug: string) => packages.find((p) => p.slug === slug);
export const durationLabel = (p: Pick<TourPackage, "nights" | "days">) => `${p.nights} nights / ${p.days} days`;
