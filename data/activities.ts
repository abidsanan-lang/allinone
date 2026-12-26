import type { ImageKey } from "./images";

export type Activity = {
  slug: string;
  name: string;
  where: string;
  destination: string;
  season: string;
  image: ImageKey;
  short: string;
  text: string;
  goodToKnow: string;
};

export const activities: Activity[] = [
  { slug: "shikara-ride", name: "Shikara ride", where: "Dal and Nigeen lakes", destination: "srinagar", season: "All year, if the lake is not frozen", image: "shikara", short: "An hour on the lake at sunrise or sunset.", text: "A shikara is a slim wooden boat with a canopy and cushioned seats. One hour is enough for the open lake and the lotus gardens. Two hours take you into the back channels where families farm on the water.", goodToKnow: "Government-approved rates are displayed at the ghats. Confirm the duration before boarding." },
  { slug: "houseboat-stay", name: "Houseboat stay", where: "Dal and Nigeen lakes", destination: "srinagar", season: "All year", image: "houseboat", short: "Sleep in a carved cedar room on the water.", text: "Srinagar's houseboats are moored in place, with a sitting room, a deck and bedrooms with attached bathrooms. Host families cook and serve meals on board. Nigeen is quieter, while Dal is closer to the city.", goodToKnow: "You cross by small boat, so pack an overnight bag and leave the big suitcases with your driver." },
  { slug: "gondola-cable-car", name: "Gondola cable car", where: "Gulmarg", destination: "gulmarg", season: "All year, subject to wind and maintenance", image: "gondola", short: "Rise from the meadow to the slopes of Apharwat.", text: "The first phase climbs through the pines to Kongdoori. The second continues to the high shoulder of Apharwat, where there is usually snow well into spring. Each phase needs its own ticket.", goodToKnow: "Tickets are sold online for fixed dates. Phase two closes quickly when the wind rises." },
  { slug: "snow-activities", name: "Snow activities", where: "Gulmarg", destination: "gulmarg", season: "Mid December to early March", image: "snow", short: "Ski lessons, snowboarding, sledges and snowmobiles.", text: "Beginners start on the gentle slopes near the base, where instructors and equipment are easy to hire. Experienced skiers head up the gondola for long powder runs, always with a guide who knows the avalanche report.", goodToKnow: "Boots, overalls and gloves can be hired by the day in Tangmarg and Gulmarg." },
  { slug: "pony-ride", name: "Pony ride", where: "Pahalgam, Sonmarg and Gulmarg", destination: "pahalgam", season: "April to November", image: "pony", short: "Reach meadows and viewpoints without the climb.", text: "Ponies are the traditional way to reach the viewpoints above Pahalgam and the foot of Thajiwas Glacier. A handler walks beside you the whole way, so no riding experience is needed.", goodToKnow: "Check the union rate board, agree the route and ask for a helmet for children." },
  { slug: "kashmir-sightseeing", name: "Kashmir sightseeing", where: "Srinagar and across the valley", destination: "srinagar", season: "All year", image: "mughal", short: "Mughal gardens, shrines, old bazaars and viewpoints.", text: "A private cab and a local driver turn the drives into part of the holiday. In Srinagar, combine the Mughal gardens with the old city. Further out, add the Avantipora ruins, Pampore's saffron fields or Wular Lake.", goodToKnow: "Friday afternoons are busy around the large mosques, so visit the old city in the morning." },
];
