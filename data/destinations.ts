import type { Faq } from "./faqs";
import type { ImageKey } from "./images";

export type Destination = {
  slug: string;
  name: string;
  /** Approximate height above sea level in metres. */
  altitude: number;
  district: string;
  fromSrinagar: string;
  seasonShort: string;
  image: ImageKey;
  /** Photo beside the introduction on the destination page. */
  secondImage?: ImageKey;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  /** Card text: about 85 characters fills three lines. */
  short: string;
  /** Three words on the card; the first is shown in green. */
  tags: [string, string, string];
  icon: "lake" | "mountain" | "forest" | "river";
  intro: string;
  about: string[];
  seasons: { period: string; note: string }[];
  attractions: { name: string; text: string }[];
  thingsToDo: { name: string; text: string }[];
  reach: { mode: string; text: string }[];
  tips: string[];
  /** Shown as a highlighted notice. Keep current: access rules in Kashmir change. */
  accessNotice?: { title: string; text: string };
  packages: string[];
  faqs: Faq[];
};

export const destinations: Destination[] = [
  {
    slug: "srinagar",
    name: "Srinagar",
    altitude: 1585,
    district: "Srinagar",
    fromSrinagar: "Arrival city",
    seasonShort: "All year",
    image: "srinagar",
    secondImage: "mughal",
    seoTitle: "Srinagar Travel Guide: Dal Lake, Gardens & Tours",
    seoDescription:
      "Plan a Srinagar trip with a local Kashmir agency: Dal Lake houseboats, Mughal gardens, old city shrines, best months, how to reach and tour packages.",
    h1: "Srinagar: Dal Lake, Mughal gardens and the old city",
    short: "The lake city of Kashmir, known for its houseboats, Mughal gardens and old shrines.",
    tags: ["Lakes", "Gardens", "Heritage"],
    icon: "lake",
    intro:
      "Almost every Kashmir holiday begins in Srinagar. The city wraps around Dal and Nigeen lakes, with the Zabarwan hills on one side and the Jhelum running through its old quarters on the other.",
    about: [
      "Srinagar is the summer capital of Jammu and Kashmir and the easiest base in the valley. Gulmarg, Doodhpathri and Sonmarg are all within reach as day trips, so many travellers keep one hotel here and head out each morning.",
      "Give the city itself at least a full day. The lakefront is what people picture, but the lanes around Jamia Masjid, the papier-mâché ceilings of Shah-i-Hamdan and the bakeries that open before sunrise show how Kashmiris actually live.",
    ],
    seasons: [
      { period: "Late March to April", note: "Almond blossom, then the tulip garden, which stays open for only a few weeks." },
      { period: "May to August", note: "Warm days and full gardens. This is the busiest season on the lake." },
      { period: "October to November", note: "Chinar trees turn copper at Nishat, Naseem Bagh and the university campus." },
      { period: "December to February", note: "Cold and quiet, with snow in most years. Dal Lake can partly freeze." },
    ],
    attractions: [
      { name: "Dal Lake", text: "Ride a shikara past houseboats, lotus beds and vegetable gardens grown on the water." },
      { name: "Nishat Bagh and Shalimar Bagh", text: "Two Mughal gardens on the lake's eastern shore, built on terraces with running water channels." },
      { name: "Shankaracharya Temple", text: "A stone temple on the hill above the Boulevard, with a wide view over the city and lake." },
      { name: "Jamia Masjid and Khanqah-e-Moula", text: "The old city's great mosque, held up by hundreds of deodar pillars, and its most richly painted shrine." },
      { name: "Indira Gandhi Memorial Tulip Garden", text: "Rows of tulips below the Zabarwan range, usually open from late March into April." },
    ],
    thingsToDo: [
      { name: "Sleep on a houseboat", text: "One night on Dal or quieter Nigeen Lake is enough to enjoy the carved cedar rooms and the morning light." },
      { name: "See the floating vegetable market", text: "Boats gather around sunrise, so your shikara leaves while it is still dark." },
      { name: "Eat a wazwan meal", text: "Try rista, gushtaba and tabakmaaz, then finish with a cup of kahwa." },
      { name: "Shop for real crafts", text: "Look for GI-tagged pashmina and ask to see papier-mâché and walnut carving at the workshop." },
    ],
    reach: [
      { mode: "By air", text: "Srinagar International Airport is around 12 km from the city centre, with daily flights from Delhi and other Indian cities." },
      { mode: "By train", text: "Vande Bharat trains now run between Jammu, Katra and Srinagar, so you can reach the valley without the highway drive." },
      { mode: "By road", text: "The Jammu to Srinagar highway is about 250 km. Landslides and snow can delay it, so keep some spare time." },
    ],
    tips: [
      "Only postpaid SIMs from other states work in Jammu and Kashmir. Prepaid SIMs from outside do not.",
      "Agree the shikara price and the length of the ride before you step in.",
      "Reach the airport early on your return. There are several security checks before the terminal.",
      "Cover your shoulders and head at shrines and mosques.",
    ],
    packages: ["srinagar-gulmarg-pahalgam-tour", "kashmir-honeymoon-package", "kashmir-5-days-tour"],
    faqs: [
      { question: "How many days do I need in Srinagar?", answer: "Two nights cover the lake, gardens and old city at a comfortable pace. Add a third if you want to use Srinagar as a base for day trips to Gulmarg or Doodhpathri." },
      { question: "Is a houseboat better than a hotel?", answer: "A houseboat is an experience, while a hotel is more practical for early starts and heavy luggage because you do not cross the water each time. A common choice is one night on a houseboat and the rest in a hotel." },
      { question: "When does the tulip garden open?", answer: "It usually opens in the second half of March and lasts three to four weeks, depending on the weather. The date is announced each year, so ask us before you book flights around it." },
    ],
  },
  {
    slug: "gulmarg",
    name: "Gulmarg",
    altitude: 2650,
    district: "Baramulla",
    fromSrinagar: "About 50 km",
    seasonShort: "Dec–Mar for snow, May–Sep for meadows",
    image: "gulmarg",
    secondImage: "gondola",
    seoTitle: "Gulmarg Tour Guide: Gondola, Snow & Best Time",
    seoDescription:
      "Gulmarg guide from an agency in Baramulla district: gondola phases, ski season, summer meadows, how to reach from Srinagar, tips and tour packages.",
    h1: "Gulmarg: gondola rides, ski slopes and summer meadows",
    short: "A bowl of meadows below Apharwat, known for its gondola rides and winter skiing.",
    tags: ["Meadows", "Snow", "Gondola"],
    icon: "mountain",
    intro:
      "Gulmarg sits in our home district of Baramulla, in a bowl of meadow ringed by pine and fir. In winter it is India's best-known ski resort. By June the same slopes are green and full of wildflowers.",
    about: [
      "The gondola is the main draw. It climbs in two phases: first to Kongdoori, then on towards the shoulder of Apharwat at close to 4,000 metres. On a clear day the view runs deep into the Pir Panjal, and sometimes as far as Nanga Parbat.",
      "Many visitors see Gulmarg as a day trip from Srinagar. If you can, stay a night. The day crowds leave by late afternoon and the meadow becomes very quiet.",
    ],
    seasons: [
      { period: "Mid December to early March", note: "Snow season. January and February are the most reliable months for skiing." },
      { period: "April", note: "Snow melts low down but usually holds on the upper gondola phase." },
      { period: "May to September", note: "Cool, green and good for walking. Expect short afternoon showers." },
      { period: "October to November", note: "Clear air, golden grass and fewer people." },
    ],
    attractions: [
      { name: "Gulmarg Gondola", text: "A two-phase cable car. Phase one reaches Kongdoori and phase two continues towards Apharwat." },
      { name: "Apharwat Peak", text: "The ridge above the top station, where snow often lasts into early summer." },
      { name: "St Mary's Church", text: "A small stone church on a rise in the meadow, built in the British period." },
      { name: "Maharani Temple", text: "The red-roofed hilltop temple you can see from almost anywhere in the bowl." },
      { name: "Alpather Lake", text: "A high lake below Apharwat that stays frozen well into June. It is reached on foot or by pony." },
    ],
    thingsToDo: [
      { name: "Learn to ski", text: "The gentle slopes near the base suit beginners, and instructors and equipment can be hired on the spot." },
      { name: "Walk the outer circle", text: "An easy forest path around the bowl with openings over the valley." },
      { name: "Play golf", text: "Gulmarg has one of the highest golf courses in the world, open in the warmer months." },
      { name: "Ride a snowmobile or sledge", text: "Available near the gondola base in winter. Use licensed operators and agree the route first." },
    ],
    reach: [
      { mode: "By road from Srinagar", text: "The drive takes around an hour and a half via Tangmarg. The last 13 km climb through forest." },
      { mode: "In heavy snow", text: "Regular cars often stop at Tangmarg, and you continue in a 4x4 or a vehicle with snow chains." },
      { mode: "By air", text: "Srinagar airport is the nearest, at roughly 50 km." },
    ],
    tips: [
      "Book gondola tickets online before you travel. Popular dates sell out, particularly for phase two.",
      "Phase two closes in high wind or poor visibility, even on days that look fine at the base.",
      "Hire boots and a warm coat in Tangmarg or Gulmarg if you do not own snow gear.",
      "Go up slowly and drink water. The top station is high enough to leave some people breathless.",
    ],
    packages: ["kashmir-winter-tour", "srinagar-gulmarg-pahalgam-tour", "kashmir-family-tour"],
    faqs: [
      { question: "Do I need to book the Gulmarg gondola in advance?", answer: "Yes. Tickets are sold online for a fixed date and run out quickly in peak season. You need a phase one ticket for the same day to ride phase two. We can help you book once your dates are fixed." },
      { question: "When does it snow in Gulmarg?", answer: "Snow usually settles from mid December and lasts until March on the lower slopes. The amount differs each year, so no agency can promise snow for a particular date." },
      { question: "Can I visit Gulmarg as a day trip?", answer: "Yes. Leave Srinagar by 8 am and you can ride the gondola, walk the meadow and return by evening. In winter, or if you plan to ski, staying overnight is much easier." },
    ],
  },
  {
    slug: "pahalgam",
    name: "Pahalgam",
    altitude: 2200,
    district: "Anantnag",
    fromSrinagar: "About 90 km",
    seasonShort: "Apr–Oct",
    image: "pahalgam",
    secondImage: "betaab",
    seoTitle: "Pahalgam Tour Guide: Betaab, Aru & Lidder Valley",
    seoDescription:
      "Pahalgam travel guide covering Betaab Valley, Aru, Chandanwari and the Lidder river, with best months, local taxi rules, travel tips and packages.",
    h1: "Pahalgam: the Lidder river, Betaab and Aru valleys",
    short: "A riverside town on the Lidder, close to the valleys of Betaab and Aru.",
    tags: ["River", "Valleys", "Forest"],
    icon: "river",
    intro:
      "Pahalgam began as a shepherds' village where the streams of the Lidder meet. The river still sets the mood. You hear it from most hotels, and nearly every good walk follows it.",
    about: [
      "The town makes a natural second stop after Srinagar. The drive south crosses the saffron fields of Pampore and passes the ruins of the Avantipora temples, so the journey is part of the day.",
      "Betaab Valley, Aru and Chandanwari each lie within about 16 km, up separate branches of the valley. Local union taxis cover these routes, which is why your own driver waits in town while you visit.",
    ],
    seasons: [
      { period: "April to June", note: "Fresh green meadows and a fast river fed by snowmelt." },
      { period: "July and August", note: "The Amarnath Yatra brings heavy traffic, extra security and full hotels. Book well ahead." },
      { period: "September to October", note: "Settled weather, apple harvest and autumn colour." },
      { period: "December to February", note: "Snowy and still. Some higher roads close, though the town stays open." },
    ],
    attractions: [
      { name: "Betaab Valley", text: "A broad, landscaped meadow beside the river, named after the 1983 Hindi film shot here." },
      { name: "Aru Valley", text: "A quieter village and meadow 12 km away, used as the starting point for treks to Kolahoi and Tarsar Marsar." },
      { name: "Chandanwari", text: "The road end on the Amarnath route, known for a snow bridge that lasts into early summer." },
      { name: "Lidder riverside", text: "Parks and walking paths through the town, best in the early morning." },
      { name: "Mamaleshwar Temple", text: "A small, very old stone Shiva temple across the river from the main market." },
    ],
    thingsToDo: [
      { name: "Raft on the Lidder", text: "Short runs suit first-timers and operate in the warmer months when water levels are safe." },
      { name: "Ride a pony", text: "Trails lead from town to nearby viewpoints. Fix the rate and the points covered before you start." },
      { name: "Fish for trout", text: "The Lidder is a well-known trout stream. A permit from the Fisheries Department is needed." },
      { name: "Take a day walk from Aru", text: "Follow the path towards Lidderwat as far as you like and turn back for lunch." },
    ],
    reach: [
      { mode: "By road from Srinagar", text: "Allow two and a half to three hours via Pampore, Avantipora and Bijbehara." },
      { mode: "By train", text: "Anantnag and Bijbehara stations are the closest, with about an hour's drive remaining." },
      { mode: "By air", text: "Srinagar airport is roughly 95 km away." },
    ],
    tips: [
      "Budget separately for the local union taxi to Betaab, Aru and Chandanwari.",
      "Some viewpoints were closed after April 2025 and have reopened in stages. We confirm what is open before you go.",
      "Carry a light jacket even in June. Evenings by the river are cold.",
      "Buy saffron from a trusted shop in Pampore and ask for a GI-tagged pack.",
    ],
    packages: ["srinagar-gulmarg-pahalgam-tour", "kashmir-family-tour", "kashmir-7-days-tour"],
    faqs: [
      { question: "Why can't my driver take me to Aru and Betaab Valley?", answer: "Sightseeing around Pahalgam is reserved for vehicles of the local taxi union. Your driver brings you to town and you hire a union cab at the published rate for the local points." },
      { question: "Is one night in Pahalgam enough?", answer: "One night lets you see Betaab, Aru and Chandanwari in a rush. Two nights leave time for a riverside walk, a pony ride or simply a slow morning." },
      { question: "Can we visit during the Amarnath Yatra?", answer: "Yes, but expect road checks, convoy timings and higher hotel rates. If your dates are flexible, May, June or September will feel far more relaxed." },
    ],
  },
  {
    slug: "sonmarg",
    name: "Sonmarg",
    altitude: 2730,
    district: "Ganderbal",
    fromSrinagar: "About 80 km",
    seasonShort: "May–Oct",
    image: "sonmarg",
    secondImage: "sonmargautumn",
    seoTitle: "Sonmarg Travel Guide: Thajiwas Glacier & Sindh Valley",
    seoDescription:
      "Visit Sonmarg from Srinagar: Thajiwas Glacier, Sindh river, Zojila excursions and lake treks, with the best season, road details, tips and packages.",
    h1: "Sonmarg: Thajiwas Glacier and the meadow of gold",
    short: "A breathtaking valley known for its glaciers, alpine meadows and the Sindh river.",
    tags: ["Meadows", "Glaciers", "River"],
    icon: "mountain",
    intro:
      "Sonmarg means meadow of gold. It is the last big meadow on the Srinagar to Leh road before the climb to Zojila, and the mountains stand closer here than anywhere else on the main tourist circuit.",
    about: [
      "The drive is half the reason to come. After Kangan the Sindh valley narrows, the river turns pale green and villages give way to walnut trees and pine slopes.",
      "Thajiwas Glacier hangs in the valley behind the meadow. You can walk to its base in a couple of hours or hire a pony. The Z-Morh tunnel, opened in January 2025, bypasses the avalanche-prone stretch below Sonmarg and has made the road far more dependable.",
    ],
    seasons: [
      { period: "May to June", note: "Snow patches near the glacier and waterfalls at their fullest." },
      { period: "July to August", note: "Warm days, wildflowers and the main season for high-altitude lake treks." },
      { period: "September to October", note: "Dry, crisp and golden, with fewer vehicles on the road." },
      { period: "November to April", note: "Deep snow. The tunnel has improved access, but open hotels and services are limited." },
    ],
    attractions: [
      { name: "Thajiwas Glacier", text: "Sonmarg's main sight, about 3 km from the road, with streams and grass at its foot." },
      { name: "Sindh River", text: "A clear, fast river that runs beside the road for most of the drive." },
      { name: "Zojila and Zero Point", text: "The high pass towards Ladakh, visited by local taxi when the road is open." },
      { name: "Baltal", text: "A valley 15 km onwards, used as a base camp for the shorter Amarnath route." },
      { name: "Nilagrad", text: "A stream near Sonmarg with reddish water that local people hold to be healing." },
    ],
    thingsToDo: [
      { name: "Walk to the glacier", text: "The path climbs gently from the meadow. Set off early to have it to yourself." },
      { name: "Start a lake trek", text: "The Kashmir Great Lakes trek begins near here, usually from July to mid September." },
      { name: "Picnic by the river", text: "There are good quiet stops between Gagangir and Sonmarg." },
      { name: "Go sledging in early summer", text: "Lingering snow near the glacier is often enough for a short run in May." },
    ],
    reach: [
      { mode: "By road from Srinagar", text: "Allow two to two and a half hours through Ganderbal, Kangan and the Z-Morh tunnel." },
      { mode: "Local taxis", text: "The glacier track, Baltal and Zero Point are run by the local union, separately from your main cab." },
      { mode: "By air", text: "Srinagar airport is the nearest, about 90 km away." },
    ],
    tips: [
      "Leave Srinagar by 8 am. Return traffic builds from mid afternoon.",
      "Set the pony price for the full round trip, including waiting time.",
      "Stay off the glacier itself. Snow bridges and falling rock are real hazards.",
      "Zero Point sits above 3,500 metres and may not suit very young children or guests with heart or breathing problems.",
    ],
    packages: ["kashmir-7-days-tour", "kashmir-family-tour", "kashmir-5-days-tour"],
    faqs: [
      { question: "Is Sonmarg better as a day trip or an overnight stay?", answer: "A day trip works well for the meadow and glacier. Stay the night if you want Zero Point as well, are starting a trek, or would like to see the valley at sunrise." },
      { question: "Is Sonmarg open in winter?", answer: "The tunnel has made winter access possible on many more days, but heavy snow can still close the road and few hotels operate. We check conditions on the day before confirming." },
      { question: "How hard is the walk to Thajiwas Glacier?", answer: "It is a moderate walk of about 3 km each way on a stony, rising track. Most reasonably fit people manage it in good shoes. Ponies are available if you would rather ride." },
    ],
  },
  {
    slug: "doodhpathri",
    name: "Doodhpathri",
    altitude: 2730,
    district: "Budgam",
    fromSrinagar: "About 42 km",
    seasonShort: "May–Oct",
    image: "doodhpathri2",
    secondImage: "doodhpathri",
    seoTitle: "Doodhpathri Guide: Meadows, Route & Best Season",
    seoDescription:
      "Doodhpathri travel guide: rolling meadows and the Shaliganga stream 42 km from Srinagar. See the best months, how to get there, tips and day tours.",
    h1: "Doodhpathri: open meadows close to Srinagar",
    short: "A serene and less-crowded destination with lush green meadows and crystal-clear streams.",
    tags: ["Meadows", "Streams", "Nature"],
    icon: "forest",
    intro:
      "Doodhpathri, the valley of milk, is where many Kashmiri families go for a day out. It has no market street and very few buildings. You come for grass, forest and the sound of water.",
    about: [
      "The meadows roll across the lower Pir Panjal in Budgam district. Local tradition says the saint Sheikh Noor-ud-Din Noorani prayed here and struck the ground for water, and that milk came out instead. The Shaliganga stream still runs white over the boulders.",
      "It suits travellers who find Gulmarg too busy. There is no gondola and no fixed list of sights, so plan for a slow day with a picnic and a walk.",
    ],
    seasons: [
      { period: "May to June", note: "Bright green meadows and strong streams." },
      { period: "July to August", note: "Shepherds bring their flocks up, and flowers cover the higher slopes." },
      { period: "September to October", note: "Cool, dry days that are good for walking." },
      { period: "November to April", note: "Snowbound for long spells. Access depends on road clearance." },
    ],
    attractions: [
      { name: "Shaliganga stream", text: "A shallow, icy stream with flat boulders, popular for picnics." },
      { name: "Tangnar", text: "A sloping meadow with pine groves on the approach road." },
      { name: "Mujpathri", text: "A smaller meadow beside the stream, usually quieter than the main area." },
      { name: "Palmaidan", text: "A wide grazing ground named after the big boulders spread across it, where herders gather in summer." },
    ],
    thingsToDo: [
      { name: "Walk between meadows", text: "Easy tracks link the main meadow with the river and forest edge." },
      { name: "Picnic by the water", text: "We can arrange a packed lunch, or tea and makki ki roti from local stalls." },
      { name: "Ride a pony to the upper slopes", text: "A comfortable way for children and older guests to go further." },
      { name: "Photograph shepherd life", text: "Ask first. Most families are friendly and will offer you nun chai." },
    ],
    reach: [
      { mode: "By road from Srinagar", text: "Allow one and a half to two hours through Budgam and Khansahib." },
      { mode: "From the airport", text: "Srinagar airport is about 40 km away, so this can work as a first-day or last-day outing." },
      { mode: "Public transport", text: "Shared cabs run part of the way, but a private car is far more practical." },
    ],
    accessNotice: {
      title: "Open again since early 2026",
      text: "Doodhpathri was among the places reopened in February 2026 after a security review. We check local access before every departure.",
    },
    tips: [
      "Carry food and water. Stalls are seasonal and basic.",
      "Wear shoes that can get wet if you plan to cross the stream.",
      "Mobile coverage is weak in places, so agree a meeting time with your driver.",
      "Take all your rubbish back with you. There is little waste collection here.",
    ],
    packages: ["bangus-doodhpathri-offbeat-tour", "kashmir-7-days-tour"],
    faqs: [
      { question: "Is Doodhpathri worth visiting if I am already going to Gulmarg?", answer: "Yes, if you enjoy open countryside. Gulmarg is about the gondola and activities, while Doodhpathri is about quiet meadows and water. They feel quite different." },
      { question: "Can I stay overnight in Doodhpathri?", answer: "Choices are limited to a few seasonal huts and camps. It is easier to visit for the day and sleep in Srinagar." },
      { question: "Is it suitable for elderly parents?", answer: "Yes. Cars reach close to the main meadow and the ground there is gentle. Ponies are available for those who do not want to walk far." },
    ],
  },
  {
    slug: "gurez-valley",
    name: "Gurez Valley",
    altitude: 2400,
    district: "Bandipora",
    fromSrinagar: "About 125 km",
    seasonShort: "Jun–Oct",
    image: "gurez",
    secondImage: "gurezvillage",
    seoTitle: "Gurez Valley Guide: Habba Khatoon, Dawar & Permits",
    seoDescription:
      "Gurez Valley travel guide: Habba Khatoon peak, Dawar, the Kishanganga river and Razdan Pass, with open months, ID checks, stays and tour packages.",
    h1: "Gurez Valley: log villages under Habba Khatoon",
    short: "A pristine valley known for its untouched beauty and the cultural charm of Habba Khatoon.",
    tags: ["Valley", "River", "Culture"],
    icon: "river",
    intro:
      "Gurez lies on the far side of Razdan Pass, close to the Line of Control. The people are Dard Shin, the language is Shina and the houses are built from whole logs. It feels like a different country from Srinagar.",
    about: [
      "Dawar is the main settlement and the place to stay. Above it rises Habba Khatoon, a near-perfect pyramid of rock named after the 16th-century poet queen of Kashmir. A strong spring comes out at its foot.",
      "The valley is cut off by snow for several months each year, so the season is short and rooms are few. Come for scenery and village life, not for restaurants or shopping, and allow at least two nights.",
    ],
    seasons: [
      { period: "Late May to June", note: "The pass opens once snow is cleared. The date changes every year." },
      { period: "July to August", note: "Buckwheat and potato fields in flower. The most popular months." },
      { period: "September to early October", note: "Clear skies, harvest time and the best light for photographs." },
      { period: "November to April", note: "Razdan Pass is usually closed by snow and we do not run tours." },
    ],
    attractions: [
      { name: "Habba Khatoon Peak", text: "The valley's landmark, seen from almost every corner of Dawar and lit beautifully before sunset." },
      { name: "Dawar", text: "The central village, with wooden houses, a small market and riverside walks." },
      { name: "Kishanganga River", text: "A blue-green trout river that runs the length of the valley." },
      { name: "Razdan Pass", text: "The crossing above 3,300 metres, with views back over Wular Lake and, on clear days, to Harmukh." },
      { name: "Tulail Valley", text: "The remote upper valley beyond Dawar, with traditional log hamlets along the river." },
    ],
    thingsToDo: [
      { name: "Walk through old log villages", text: "Go with a local host, who can introduce you and explain how the houses are built." },
      { name: "Camp by the river", text: "Seasonal camps operate near Dawar with simple meals and clear night skies." },
      { name: "Drive to Tulail", text: "A full day out on a rough but beautiful road, subject to local permission." },
      { name: "Try local food", text: "Ask for buckwheat bread, home-grown potatoes and trout." },
    ],
    reach: [
      { mode: "By road from Srinagar", text: "Six to seven hours to Dawar through Bandipora and over Razdan Pass." },
      { mode: "From Baramulla", text: "You can join the route near Wular Lake, which breaks up the journey." },
      { mode: "Vehicle", text: "An SUV with good ground clearance is strongly recommended." },
    ],
    accessNotice: {
      title: "Border area: check before you book",
      text: "Carry original government photo ID for checkpoints on the way. Foreign nationals need prior permission. The road closes for the winter and rules can change at short notice, so we confirm current requirements with you first.",
    },
    tips: [
      "Carry enough cash. Do not depend on ATMs or card payments.",
      "Do not photograph army posts, bridges or checkpoints.",
      "Mobile networks are patchy, so tell your family before you cross the pass.",
      "Keep a spare day in case the pass closes after rain or early snow.",
    ],
    packages: ["gurez-valley-tour", "bangus-doodhpathri-offbeat-tour"],
    faqs: [
      { question: "Do Indian citizens need a permit for Gurez?", answer: "Indian visitors are normally registered at checkpoints with original photo ID. Published advice on extra permits is not consistent, and rules can change, so we check with the local administration for your dates." },
      { question: "What are the hotels like?", answer: "Simple and clean guesthouses, homestays and a few small hotels. Expect hot water at set hours and occasional power cuts, not resort facilities." },
      { question: "Can I do Gurez in one day from Srinagar?", answer: "It is not advisable. You would spend 12 hours or more on mountain roads for an hour in the valley. Two nights in Dawar is the sensible minimum." },
    ],
  },
  {
    slug: "bangus-valley",
    name: "Bangus Valley",
    altitude: 3000,
    district: "Kupwara",
    fromSrinagar: "About 125 km",
    seasonShort: "Jun–Sep, when access is open",
    image: "bangus",
    seoTitle: "Bangus Valley Guide: Meadows, Access & Season",
    seoDescription:
      "Bangus Valley in Kupwara: a vast high meadow in north Kashmir. Read about current access, the route from Baramulla, when to go and what to expect.",
    h1: "Bangus Valley: the high grasslands of north Kashmir",
    short: "A vast high-altitude meadow surrounded by dense forests, perfect for nature lovers.",
    tags: ["Meadows", "Forest", "Peace"],
    icon: "forest",
    intro:
      "Bangus is a huge bowl of grass at around 3,000 metres in Kupwara district. There is no town, no hotel strip and hardly any phone signal. From our office in Baramulla it is almost a neighbour.",
    about: [
      "The valley has two parts: Bodh Bangus, the larger meadow, and Lokut Bangus, the smaller one to its north-east. Streams wander across both, and forests of spruce and fir close in the edges.",
      "Gujjar and Bakarwal families bring their animals here for the summer and live in low timber and earth huts called dokas. Facilities are minimal, so a visit needs planning, a suitable vehicle and permission to enter.",
    ],
    seasons: [
      { period: "June", note: "Snow clears and the first herds arrive. Tracks can still be muddy." },
      { period: "July to August", note: "The meadow is at its greenest, with wildflowers and grazing horses." },
      { period: "September", note: "Drier ground and cold nights, before the herders move down." },
      { period: "October to May", note: "Snow and cold close the valley to ordinary visitors." },
    ],
    attractions: [
      { name: "Bodh Bangus", text: "The main meadow, wide enough that people on the far side look like dots." },
      { name: "Lokut Bangus", text: "The smaller, more sheltered meadow, close to the tree line." },
      { name: "Meadow streams", text: "Clear, slow channels that wind through the grass and join lower down." },
      { name: "Reshwari and Mawar", text: "Forest and village scenery on the approach from Handwara." },
    ],
    thingsToDo: [
      { name: "Walk without a trail", text: "The ground is open and gentle, so you can simply pick a direction with your guide." },
      { name: "Meet the herding families", text: "Visit with someone local and accept the tea if it is offered." },
      { name: "Watch the night sky", text: "With no town nearby, stars are very bright on clear nights where camping is allowed." },
      { name: "Ride across the meadow", text: "Local horses can sometimes be hired in high summer." },
    ],
    reach: [
      { mode: "By road from Srinagar", text: "Four to five hours via Baramulla or Sopore and Handwara. The last stretch is unpaved." },
      { mode: "From Baramulla", text: "Around three hours, depending on the state of the forest road." },
      { mode: "Vehicle", text: "A 4x4 or high-clearance SUV is needed for the final climb." },
    ],
    accessNotice: {
      title: "Access may be closed: ask us first",
      text: "Bangus was closed to visitors in April 2025. A reopening was announced in February 2026, but reports in December 2026 say it had not taken effect. Please do not make travel plans for Bangus until we have confirmed the current position with you.",
    },
    tips: [
      "Bring everything you need for the day, including food, water, medicine and warm layers.",
      "Carry original photo ID. This is a border district with checkpoints.",
      "Expect no mobile signal in the meadow.",
      "Have a second choice ready. Doodhpathri and Gulmarg are easy to swap in if access is refused.",
    ],
    packages: ["bangus-doodhpathri-offbeat-tour", "gurez-valley-tour"],
    faqs: [
      { question: "Is Bangus Valley open to tourists right now?", answer: "Its status has been uncertain since April 2025. Message us with your dates and we will ask the local authorities before you commit to anything." },
      { question: "Are there hotels in Bangus?", answer: "No. Guests normally sleep in Handwara or Baramulla and visit for the day. Camping is possible only when the authorities allow it." },
      { question: "Is Bangus suitable for children?", answer: "It can be for older children who are used to rough roads. The altitude, long drive and lack of facilities make it a poor choice for toddlers." },
    ],
  },
];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);
