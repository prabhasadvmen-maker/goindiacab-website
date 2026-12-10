// Informational pages, part A: route map, distance guide, 10- and 12-day itineraries.
import type { CharDhamPage } from "./types"
import { KEDARNATH_NOTE, REGISTRATION_NOTE, fareRange, KM, RATE } from "./shared"
import { T } from "@/src/lib/fareZones"

const ROAD = "/offer_scenic_road.webp"
const UK = "/outstation-images/Uttarakhand-Taxi-Services.jpg.webp"
const HARIDWAR = "/popular-outstation/Haridhar.webp"

export const routeMap: CharDhamPage = {
  slug: "char-dham-yatra-route-map",
  group: "info",
  keyword: "Char Dham Yatra Route Map",
  secondary: ["Char Dham Route by Road", "Char Dham Yatra Route from Haridwar", "Char Dham Circuit Map", "Char Dham Road Route Order"],
  label: "Char Dham Route Map",
  metaTitle: "Char Dham Yatra Route Map | Stage-by-Stage Road Route",
  metaDescription:
    "Char Dham Yatra route map by road: Haridwar to Barkot, Yamunotri, Uttarkashi, Gangotri, Guptkashi, Kedarnath, Badrinath and back, with route options.",
  h1: "Char Dham Yatra Route Map",
  intro: [
    "The Char Dham Yatra by road is a loop through four river valleys of Garhwal. This route map breaks it into stages, with the road options at each point, so you can see where you will drive, where you will walk and where you will stay.",
  ],
  image: { src: ROAD, alt: "Himalayan mountain road, typical of the Char Dham Yatra route" },
  facts: [
    ["Order", "Yamunotri → Gangotri → Kedarnath → Badrinath"],
    ["Start / end", "Haridwar or Rishikesh"],
    ["Loop length", "≈1,350–1,600 km from Haridwar"],
    ["Treks", "Yamunotri ≈6 km, Kedarnath ≈16 km"],
  ],
  itinerary: ["Haridwar", "Barkot", "Janki Chatti", "Yamunotri", "Uttarkashi", "Gangotri", "Guptkashi", "Sonprayag", "Kedarnath", "Badrinath", "Rishikesh"],
  sections: [
    {
      h2: "Quick Answer: The Char Dham Route in Order",
      blocks: [
        {
          t: "p",
          text: "The road route runs **Haridwar → Barkot → (Yamunotri) → Uttarkashi → (Gangotri) → Guptkashi → (Kedarnath) → Badrinath → Rishikesh/Haridwar**. You go up the Yamuna valley first, cross to the Bhagirathi, then to the Mandakini, and finish in the Alaknanda valley before following the Ganga back down. From Haridwar the loop is about 1,350–1,600 km of driving; from Delhi add about 450 km.",
        },
      ],
    },
    {
      h2: "Stage 1: Haridwar to Barkot (Yamuna Valley)",
      blocks: [
        {
          t: "map",
          title: "Haridwar to Barkot via Dehradun and Mussoorie",
          origin: "Haridwar, Uttarakhand",
          destination: "Barkot, Uttarakhand",
          via: "Mussoorie, Uttarakhand",
        },
        {
          t: "p",
          text: "Two roads lead to Barkot: via **Dehradun, Mussoorie, Kempty Falls and Naugaon** (about 175–180 km), or via **Rishikesh, Chamba and Dharasu** (about 220–230 km). From Barkot, **Janki Chatti** is about 45 km; the 6 km walk to [Yamunotri](/yamunotri-yatra-taxi-service) starts there.",
        },
      ],
    },
    {
      h2: "Stage 2: Barkot to Uttarkashi and Gangotri (Bhagirathi Valley)",
      blocks: [
        {
          t: "stops",
          title: "Barkot → Gangotri",
          stops: [
            { name: "Barkot", km: "0 km", note: "Leave after Yamunotri day." },
            { name: "Dharasu", km: "≈60 km", note: "Junction with the Rishikesh–Uttarkashi road." },
            { name: "Uttarkashi", km: "≈82–100 km", note: "Base town; Kashi Vishwanath temple." },
            { name: "Gangnani", km: "≈130–145 km", note: "Hot spring by the road." },
            { name: "Harsil", km: "≈160–175 km", note: "Orchards and riverside stays." },
            { name: "Gangotri", km: "≈180–200 km", note: "Road head; temple a short walk away." },
          ],
        },
        {
          t: "p",
          text: "[Gangotri](/gangotri-yatra-taxi-service) is reached entirely by road. Most families sleep in Uttarkashi before and after, or in Harsil for a shorter darshan day.",
        },
      ],
    },
    {
      h2: "Stage 3: Uttarkashi to Guptkashi and Kedarnath (Mandakini Valley)",
      blocks: [
        {
          t: "p",
          text: "This is the longest driving day: about **190–210 km** from Uttarkashi to Guptkashi, 7 to 8 hours over ridges and down into the Mandakini valley. From Guptkashi the road continues past Phata, Sersi and Sitapur to **Sonprayag**, where outside vehicles stop.",
        },
        KEDARNATH_NOTE,
      ],
    },
    {
      h2: "Stage 4: Guptkashi to Badrinath (Alaknanda Valley)",
      blocks: [
        {
          t: "map",
          title: "Guptkashi to Badrinath via Chopta",
          origin: "Guptkashi, Uttarakhand",
          destination: "Badrinath, Uttarakhand",
          via: "Chopta, Uttarakhand",
        },
        {
          t: "p",
          text: "The **Chopta route** (Ukhimath, Chopta, Mandal, Gopeshwar, Chamoli) is shorter and runs through forest; the **Rudraprayag route** (Rudraprayag, Karnaprayag, Chamoli) is wider and used when Chopta is closed or for larger vehicles. Both reach the Badrinath highway near Chamoli and continue via Pipalkoti and Joshimath (Jyotirmath): about **185–195 km** in all. The car drives into [Badrinath](/badrinath-yatra-taxi-service) town.",
        },
      ],
    },
    {
      h2: "Stage 5: Badrinath Back to Rishikesh and Haridwar",
      blocks: [
        {
          t: "p",
          text: "The return follows the Alaknanda and then the Ganga past the Panch Prayag: **Vishnuprayag, Nandprayag, Karnaprayag, Rudraprayag and Devprayag**. Badrinath to Rishikesh is about **295–300 km**, 9 to 11 hours, usually split with a night at Rudraprayag or Srinagar (Garhwal). Haridwar is about 25 km beyond Rishikesh.",
        },
      ],
    },
    {
      h2: "Route Variations",
      blocks: [
        {
          t: "ul",
          items: [
            "**Starting from Delhi:** reach Haridwar, Rishikesh or Dehradun on day one; see [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi).",
            "**Starting from Dehradun:** the shortest way into the loop, via Mussoorie to Barkot; see [Dehradun to Char Dham taxi](/dehradun-to-char-dham-yatra-taxi).",
            "**Do Dham (Kedarnath + Badrinath):** Rishikesh → Guptkashi → Badrinath → Rishikesh, skipping stages 1 and 2.",
            "**Western Do Dham (Yamunotri + Gangotri):** stages 1 and 2, then back from Uttarkashi to Rishikesh via Chamba.",
          ],
        },
        {
          t: "p",
          text: "The km for every leg are on the [Char Dham distance guide](/char-dham-yatra-distance-guide); how to spread them over days is in the [10-day itinerary](/char-dham-yatra-itinerary-10-days). To drive this route with your family, book a [Char Dham Yatra taxi](/char-dham-yatra-taxi-service).",
        },
      ],
    },
    {
      h2: "Fuel, Cash and Medical Stops on the Route",
      blocks: [
        {
          t: "p",
          text: "Barkot, Uttarkashi, Guptkashi, Rudraprayag, Chamoli, Joshimath and Srinagar are the larger towns, with fuel pumps, ATMs, pharmacies and hospitals or health centres. Between them, villages have tea stalls and small shops. Carry enough cash for two or three days, since ATMs can run dry in peak season, and keep regular medicines with you rather than in the boot.",
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "What is the correct order of the Char Dham Yatra?",
      answer: "Yamunotri, Gangotri, Kedarnath and then Badrinath, moving from west to east. It is the traditional order and also the most practical by road.",
    },
    {
      question: "Where does the Char Dham Yatra route start?",
      answer: "Traditionally in Haridwar. Rishikesh and Dehradun are equally good starting points, and many pilgrims start from Delhi by car.",
    },
    {
      question: "Which is the longest driving day on the Char Dham route?",
      answer: "Uttarkashi to Guptkashi, about 190–210 km and 7 to 8 hours, and the return from Badrinath to Rishikesh, about 300 km, which is usually split over two days.",
    },
    {
      question: "Chopta route or Rudraprayag route to Badrinath?",
      answer: "Chopta is shorter and scenic but narrower; Rudraprayag is wider and preferred for big vehicles or bad weather. The driver chooses on the day.",
    },
  ],
  related: ["char-dham-yatra-distance-guide", "char-dham-yatra-itinerary-10-days", "haridwar-to-char-dham-yatra-taxi", "dehradun-to-char-dham-yatra-taxi", "char-dham-yatra-taxi-service"],
  conclusion:
    "The Char Dham route is a loop: Haridwar to Barkot for Yamunotri, Uttarkashi for Gangotri, Guptkashi for Kedarnath, then Badrinath and back down the Panch Prayag road. Pick the Mussoorie or Chamba road at the start and the Chopta or Rudraprayag road near the end, and let a private taxi handle the rest.",
}

export const distanceGuide: CharDhamPage = {
  slug: "char-dham-yatra-distance-guide",
  group: "info",
  keyword: "Char Dham Yatra Distance",
  secondary: ["Char Dham Distance Chart", "Delhi to Char Dham Distance", "Haridwar to Kedarnath Distance", "Char Dham Total Distance by Road"],
  label: "Char Dham Distance Guide",
  metaTitle: "Char Dham Yatra Distance Guide | Km Chart and Driving Time",
  metaDescription:
    "Char Dham distance chart: km and driving time from Delhi, Haridwar, Rishikesh and Dehradun to each Dham, leg by leg, plus trek distances.",
  h1: "Char Dham Yatra Distance Guide",
  intro: [
    "How far is each Dham, and how long will you be in the car? This guide puts the Char Dham distances in one place: from the four common starting cities, between the Dhams, and on foot from the road heads.",
  ],
  image: { src: UK, alt: "Kedarnath, Badrinath, Haridwar and Rishikesh in a Go India Cab Uttarakhand collage" },
  facts: [
    ["Delhi circuit", "≈1,800–2,100 km"],
    ["Haridwar circuit", "≈1,350–1,600 km"],
    ["Longest leg", "Badrinath → Rishikesh ≈300 km"],
    ["On foot", "≈6 km + ≈16 km"],
  ],
  sections: [
    {
      h2: "Quick Answer: Char Dham Distances",
      blocks: [
        {
          t: "p",
          text: "The full Char Dham circuit is about **1,350–1,600 km** of driving from Haridwar and back, or **1,800–2,100 km** from Delhi and back. On top of that come two treks: about **6 km** each way to Yamunotri from Janki Chatti, and about **16 km** each way to Kedarnath from Gaurikund. Hill driving averages 25–35 km an hour, so a 200 km leg takes most of a day.",
        },
      ],
    },
    {
      h2: "Distance from Starting Cities to Each Dham",
      blocks: [
        {
          t: "table",
          head: ["From", "Janki Chatti (Yamunotri)", "Gangotri", "Sonprayag (Kedarnath)", "Badrinath"],
          rows: [
            ["Delhi", "420–450 km", "≈500 km", "450–470 km", "530–540 km"],
            ["Haridwar", "220–275 km", "≈290 km", "225–245 km", "≈320 km"],
            ["Rishikesh", "≈245 km", "≈265 km", "≈210 km", "295–300 km"],
            ["Dehradun", "180–185 km", "270–300 km", "250–260 km", "≈340 km"],
          ],
          caption: "Approximate road distances to the last point a car can reach. Sources and routes differ, so figures are given as ranges.",
        },
        {
          t: "p",
          text: "Single-Dham trips by taxi from Delhi: [Yamunotri](/delhi-to-yamunotri-taxi), [Gangotri](/delhi-to-gangotri-taxi), [Kedarnath](/delhi-to-kedarnath-taxi) and [Badrinath](/delhi-to-badrinath-taxi).",
        },
      ],
    },
    {
      h2: "Leg-by-Leg Distance and Driving Time",
      blocks: [
        {
          t: "table",
          head: ["Leg", "Approx. km", "Driving time"],
          rows: [
            ["Delhi → Haridwar", "210–230", "5–6 hours"],
            ["Delhi → Dehradun (expressway)", "210–250", "2.5–3 hours"],
            ["Haridwar → Barkot (via Mussoorie)", "175–180", "6–7 hours"],
            ["Haridwar → Barkot (via Chamba)", "220–230", "7–8 hours"],
            ["Dehradun → Barkot", "135–140", "4.5–5 hours"],
            ["Barkot → Janki Chatti", "≈45", "1.5–2 hours"],
            ["Barkot → Uttarkashi", "82–100", "3–4 hours"],
            ["Uttarkashi → Gangotri", "≈100", "3–4 hours"],
            ["Uttarkashi → Guptkashi", "190–210", "7–8 hours"],
            ["Guptkashi → Sonprayag", "≈28–30", "About 1 hour"],
            ["Guptkashi → Badrinath", "185–195", "7–8 hours"],
            ["Badrinath → Rishikesh", "295–300", "9–11 hours"],
            ["Rishikesh → Haridwar", "≈25", "About 1 hour"],
            ["Rishikesh → Delhi", "≈240", "6–7 hours"],
          ],
          caption: "Driving times in normal conditions; add time for traffic in peak season, road works and landslide holds.",
        },
      ],
    },
    {
      h2: "Distances on Foot and by Shuttle",
      blocks: [
        {
          t: "table",
          head: ["Stretch", "Distance", "How"],
          rows: [
            ["Janki Chatti → Yamunotri", "≈6 km each way", "Walk, pony, palki or pithu"],
            ["Sonprayag → Gaurikund", "≈5 km", "Local shuttle (outside taxis stop at Sonprayag)"],
            ["Gaurikund → Kedarnath", "≈16 km each way", "Walk, pony, palki, pithu; or helicopter from Phata, Sersi, Guptkashi"],
            ["Gangotri → Gaumukh", "≈18 km each way", "Trek with a Gangotri National Park permit"],
            ["Badrinath → Mana", "≈3 km", "By car"],
          ],
        },
      ],
    },
    {
      h2: "Distance Between the Dhams",
      blocks: [
        {
          t: "ul",
          items: [
            "**Yamunotri to Gangotri:** Janki Chatti → Barkot → Uttarkashi → Gangotri, about 230–250 km, normally over two days with a night in Uttarkashi.",
            "**Gangotri to Kedarnath:** Gangotri → Uttarkashi → Guptkashi → Sonprayag, about 320–340 km, two days.",
            "**Kedarnath to Badrinath:** Sonprayag → Guptkashi → Badrinath, about 215–225 km by road, one long day after the trek.",
          ],
        },
      ],
    },
    {
      h2: "Distances for Shorter Yatras",
      blocks: [
        {
          t: "table",
          head: ["Trip (round trip)", "Approx. km by road", "Usual days"],
          rows: [
            ["Do Dham (Kedarnath + Badrinath) from Delhi", "1,200–1,300", "6–7"],
            ["Do Dham (Yamunotri + Gangotri) from Delhi", "about 1,100–1,200", "6"],
            ["Kedarnath from Delhi", "900–1,000", "4–5"],
            ["Badrinath from Delhi", "1,050–1,100", "4–5"],
            ["Gangotri from Delhi", "1,000–1,050", "4"],
            ["Yamunotri from Delhi", "850–900", "3–4"],
          ],
          caption: "Approximate km for the drive only; treks not included.",
        },
      ],
    },
    {
      h2: "What the Distance Means for Your Fare",
      blocks: [
        {
          t: "p",
          text: `Taxi fares are per km, so distance is the biggest part of the cost. At ₹{{r:11}}/km the Delhi circuit comes to roughly ${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.sedan)} in a sedan; the Haridwar circuit ${fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], RATE.sedan)}. Every vehicle and trip is worked out on the [Char Dham taxi fare](/char-dham-yatra-taxi-fare) page, and you can book on the [Char Dham Yatra taxi service](/char-dham-yatra-taxi-service) page.`,
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the total distance of the Char Dham Yatra?",
      answer: "About 1,350–1,600 km by road from Haridwar and back, or 1,800–2,100 km from Delhi and back, plus about 44 km of trekking (6 km each way to Yamunotri and 16 km each way to Kedarnath).",
    },
    {
      question: "What is the distance from Haridwar to Kedarnath?",
      answer: "About 225–245 km by road from Haridwar to Sonprayag, then 5 km by shuttle to Gaurikund and the 16 km trek to the temple.",
    },
    {
      question: "How far is Badrinath from Kedarnath?",
      answer: "About 215–225 km by road from Sonprayag, or 185–195 km from Guptkashi, via Chopta or Rudraprayag. It is one long day of driving.",
    },
    {
      question: "How long does it take to drive 200 km in the Char Dham hills?",
      answer: "Usually 7 to 8 hours, including short breaks. Average speeds on the mountain roads are about 25–35 km an hour.",
    },
    {
      question: "How far is Kedarnath from Delhi?",
      answer: "About 450–470 km by road from Delhi to Sonprayag, where outside taxis stop, then 5 km by shuttle to Gaurikund and a 16 km trek.",
    },
  ],
  related: ["char-dham-yatra-route-map", "char-dham-yatra-taxi-fare", "char-dham-yatra-itinerary-10-days", "delhi-to-char-dham-yatra-taxi", "char-dham-yatra-taxi-service"],
  conclusion:
    "The Char Dham Yatra is about 1,350–1,600 km of driving from Haridwar (1,800–2,100 km from Delhi) plus the Yamunotri and Kedarnath treks. Plan one main leg a day, expect 25–35 km an hour in the hills, and use these figures to compare taxi quotes.",
}

export const itinerary10: CharDhamPage = {
  slug: "char-dham-yatra-itinerary-10-days",
  group: "info",
  keyword: "Char Dham Yatra Itinerary 10 Days",
  secondary: ["10 Days Char Dham Yatra Plan", "Char Dham Yatra in 10 Days from Delhi", "Char Dham 9 Nights 10 Days by Car", "Char Dham Day Wise Itinerary"],
  label: "10-Day Char Dham Itinerary",
  metaTitle: "Char Dham Yatra Itinerary 10 Days from Delhi by Car",
  metaDescription:
    "A 10-day Char Dham Yatra itinerary from Delhi by private car: day-wise route, night halts, Yamunotri and Kedarnath trek days, and taxi cost.",
  h1: "Char Dham Yatra Itinerary: 10 Days from Delhi",
  intro: [
    "Ten days is the shortest practical plan for all four Dhams from Delhi by car. This day-wise itinerary keeps one main leg per day, puts the treks in the morning, and ends back in Delhi on day ten.",
  ],
  image: { src: UK, alt: "Char Dham temples and Haridwar ghats in a Go India Cab Uttarakhand collage" },
  facts: [
    ["Duration", "9 nights / 10 days"],
    ["Start / end", "Delhi"],
    ["Driving", "≈1,800–2,000 km"],
    ["Sedan estimate", fareRange(1800, 2000, RATE.sedan)],
  ],
  pickup: "Delhi",
  trip: "Char Dham (all four Dhams)",
  itinerary: ["Delhi", "Barkot", "Yamunotri", "Uttarkashi", "Gangotri", "Guptkashi", "Kedarnath", "Badrinath", "Srinagar", "Delhi"],
  sections: [
    {
      h2: "Quick Answer: The 10-Day Plan",
      blocks: [
        {
          t: "p",
          text: "Day 1 Delhi to Barkot; day 2 Yamunotri; day 3 to Uttarkashi; day 4 Gangotri; day 5 to Guptkashi; days 6–7 Kedarnath trek; day 8 to Badrinath; day 9 Badrinath and Mana, then down to Srinagar; day 10 back to Delhi. It is a full plan with no spare day, best for fit travellers in May–June or September–October.",
        },
      ],
    },
    {
      h2: "Day-by-Day Itinerary",
      blocks: [
        { t: "h3", text: "Day 1: Delhi to Barkot (≈350–390 km, 9–11 hours)" },
        { t: "p", text: "Leave Delhi by 4–5 am on the Delhi–Dehradun Expressway, breakfast near Dehradun, then climb via Mussoorie and Kempty Falls to Barkot. Night in Barkot." },
        { t: "h3", text: "Day 2: Yamunotri darshan" },
        { t: "p", text: "Drive 45 km to Janki Chatti early, walk or ride 6 km to Yamunotri, cook prasad in Surya Kund, darshan, return to Barkot. Details: [Yamunotri yatra taxi](/yamunotri-yatra-taxi-service)." },
        { t: "h3", text: "Day 3: Barkot to Uttarkashi (≈82–100 km)" },
        { t: "p", text: "A short drive; rest in the afternoon and visit the Kashi Vishwanath temple in the evening. Night in Uttarkashi." },
        { t: "h3", text: "Day 4: Gangotri darshan (≈200 km return)" },
        { t: "p", text: "Drive to Gangotri via Gangnani and Harsil, darshan and Surya Kund falls, back to Uttarkashi. Details: [Gangotri yatra taxi](/gangotri-yatra-taxi-service)." },
        { t: "h3", text: "Day 5: Uttarkashi to Guptkashi or Sitapur (≈190–210 km, 7–8 hours)" },
        { t: "p", text: "The longest hill day. Stay at Sitapur or Sonprayag if you are walking to Kedarnath, Guptkashi or Phata if you have a helicopter ticket." },
        { t: "h3", text: "Day 6: Trek to Kedarnath" },
        { t: "p", text: "Sonprayag, shuttle to Gaurikund and the 16 km climb. Evening aarti and night at Kedarnath." },
        { t: "h3", text: "Day 7: Darshan and trek down" },
        { t: "p", text: "Early darshan, walk down to Gaurikund and shuttle to Sonprayag, where the car is waiting. Night in Guptkashi. Details: [Kedarnath yatra taxi](/kedarnath-yatra-taxi-service)." },
        { t: "h3", text: "Day 8: Guptkashi to Badrinath (≈185–195 km)" },
        { t: "p", text: "Via Chopta or Rudraprayag, then Joshimath. Evening darshan if time allows. Night in Badrinath." },
        { t: "h3", text: "Day 9: Badrinath and Mana, drive to Srinagar (≈195 km)" },
        { t: "p", text: "Tapt Kund and early darshan, Mana village (3 km), then down the Panch Prayag road to Srinagar (Garhwal) or Rudraprayag. Details: [Badrinath yatra taxi](/badrinath-yatra-taxi-service)." },
        { t: "h3", text: "Day 10: Srinagar to Delhi (≈340–350 km)" },
        { t: "p", text: "Via Devprayag and Rishikesh; the hill section is done by lunch. Reach Delhi by late evening." },
      ],
    },
    {
      h2: "What Makes 10 Days Tight",
      blocks: [
      {
        t: "ul",
        items: [
          "**Day 1 is long.** With elders, spend the first night in Haridwar, Rishikesh or Dehradun and accept an 11-day trip.",
          "**No weather buffer.** A landslide hold of a few hours can push a leg into the next day. In July–August, use the [12-day itinerary](/char-dham-yatra-itinerary-12-days) instead.",
          "**Kedarnath takes two days** on foot. A helicopter ticket can save most of a day, but flights depend on weather.",
        ],
      },
      KEDARNATH_NOTE,
    ],
    },
    {
      h2: "Cost of This 10-Day Plan by Taxi",
      blocks: [
        {
          t: "table",
          head: ["Vehicle", "Rate", "Estimate for ≈1,800–2,000 km"],
          rows: [
            ["[Sedan](/char-dham-yatra-sedan-taxi)", `₹${T.rate(RATE.sedan)}/km`, fareRange(1800, 2000, RATE.sedan)],
            ["[Ertiga](/char-dham-yatra-ertiga-taxi)", `₹${T.rate(RATE.ertiga)}/km`, fareRange(1800, 2000, RATE.ertiga)],
            ["[Innova Crysta](/char-dham-yatra-innova-crysta-taxi)", `₹${T.rate(RATE.crysta)}/km`, fareRange(1800, 2000, RATE.crysta)],
            ["[Tempo Traveller 12 seater](/char-dham-yatra-tempo-traveller)", `₹${T.rate(RATE.tempo12)}/km`, fareRange(1800, 2000, RATE.tempo12)],
          ],
          caption: "Km charges only, rounded to ₹100. Driver allowance, tolls, parking, Uttarakhand state tax and GST extra; hotels, meals, ponies and helicopter tickets are separate.",
        },
        {
          t: "p",
          text: "To run this plan with a private car and driver, book a [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi).",
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "Can the Char Dham Yatra be done in 10 days from Delhi?",
      answer: "Yes, by private car, if you leave Delhi very early on day one and drive straight to Barkot. It leaves no spare day, so it suits fit travellers in good weather.",
    },
    {
      question: "Which days of the 10-day plan involve trekking?",
      answer: "Day 2 (about 6 km each way to Yamunotri) and days 6–7 (about 16 km each way to Kedarnath, with a night at the top). Ponies, palkis and pithus are available on both.",
    },
    {
      question: "Can we save a day with the Kedarnath helicopter?",
      answer: "Often, yes: with a confirmed IRCTC HeliYatra ticket, you can fly up and back on the same day. Keep the trek as a backup in case flights are cancelled for weather.",
    },
    {
      question: "How much does a 10-day Char Dham taxi cost?",
      answer: "For about 1,800–2,000 km, roughly ₹{{k:19800}}–₹{{k:22000}} in a sedan, ₹{{k:25200}}–₹{{k:28000}} in an Ertiga or ₹{{k:28800}}–₹{{k:32000}} in an Innova Crysta in km charges, plus driver allowance, tolls, parking, state tax and GST.",
    },
  ],
  related: ["char-dham-yatra-itinerary-12-days", "char-dham-yatra-itinerary-15-days", "delhi-to-char-dham-yatra-taxi", "char-dham-yatra-route-map", "char-dham-yatra-taxi-service"],
  conclusion:
    "The 10-day Char Dham itinerary from Delhi fits all four Dhams with one main leg a day: Barkot, Yamunotri, Uttarkashi, Gangotri, Guptkashi, two days for Kedarnath, Badrinath and the drive home. It is tight, so consider 12 days in the monsoon or with elders.",
}

export const itinerary12: CharDhamPage = {
  slug: "char-dham-yatra-itinerary-12-days",
  group: "info",
  keyword: "Char Dham Yatra Itinerary 12 Days",
  secondary: ["12 Days Char Dham Yatra Plan", "Char Dham 11 Nights 12 Days", "Char Dham Yatra Itinerary for Family", "Char Dham Yatra Plan with Rest Day"],
  label: "12-Day Char Dham Itinerary",
  metaTitle: "Char Dham Yatra Itinerary 12 Days | Family-Paced Plan",
  metaDescription:
    "A 12-day Char Dham Yatra itinerary for families: Ganga Aarti in Haridwar, shorter driving days, a night in Badrinath and a spare-day option.",
  h1: "Char Dham Yatra Itinerary: 12 Days",
  intro: [
    "Twelve days is the plan most families are happiest with. It adds a first night by the Ganga, a night in Badrinath and a gentler return, so no day is longer than it needs to be, and it leaves room to absorb a weather delay.",
  ],
  image: { src: HARIDWAR, alt: "Evening Ganga Aarti at Har Ki Pauri, Haridwar, where the 12-day Char Dham plan begins" },
  facts: [
    ["Duration", "11 nights / 12 days"],
    ["Start / end", "Delhi (or Haridwar)"],
    ["Driving", "≈1,850–2,100 km"],
    ["Crysta estimate", fareRange(1850, 2100, RATE.crysta)],
  ],
  pickup: "Delhi",
  trip: "Char Dham (all four Dhams)",
  itinerary: ["Delhi", "Haridwar", "Barkot", "Yamunotri", "Uttarkashi", "Gangotri", "Guptkashi", "Kedarnath", "Badrinath", "Rudraprayag", "Rishikesh", "Delhi"],
  sections: [
    {
      h2: "Quick Answer: The 12-Day Plan",
      blocks: [
        {
          t: "p",
          text: "Delhi → Haridwar (Ganga Aarti) → Barkot → Yamunotri → Uttarkashi → Gangotri → Guptkashi → Kedarnath (2 days) → Badrinath (night there) → Rudraprayag → Rishikesh → Delhi. The difference from the [10-day itinerary](/char-dham-yatra-itinerary-10-days): no 10-hour first day, a night in Badrinath for early darshan, and the return split into three easy days.",
        },
      ],
    },
    {
      h2: "Day-by-Day Itinerary",
      blocks: [
        {
          t: "table",
          head: ["Day", "Route", "Night"],
          rows: [
            ["1", "Delhi → Haridwar (≈210–230 km); evening Ganga Aarti at Har Ki Pauri", "Haridwar"],
            ["2", "Haridwar → Barkot via Dehradun and Mussoorie (≈175–180 km)", "Barkot"],
            ["3", "Janki Chatti and the 6 km walk to Yamunotri; back to Barkot", "Barkot"],
            ["4", "Barkot → Uttarkashi (≈82–100 km); Kashi Vishwanath temple", "Uttarkashi"],
            ["5", "Gangotri darshan via Gangnani and Harsil; back to Uttarkashi", "Uttarkashi"],
            ["6", "Uttarkashi → Guptkashi or Sitapur (≈190–210 km)", "Guptkashi / Sitapur"],
            ["7", "Sonprayag, Gaurikund and the 16 km trek to Kedarnath", "Kedarnath"],
            ["8", "Darshan, trek down, drive to Guptkashi", "Guptkashi"],
            ["9", "Guptkashi → Badrinath via Chopta (≈185–195 km)", "Badrinath"],
            ["10", "Early darshan, Tapt Kund, Mana village; drive to Rudraprayag (≈160 km)", "Rudraprayag"],
            ["11", "Rudraprayag → Rishikesh via Devprayag (≈140 km); evening at Triveni Ghat", "Rishikesh"],
            ["12", "Rishikesh → Delhi (≈240 km)", "Home"],
          ],
          caption: "Approximate km. Night halts can be swapped (for example Sitapur for Guptkashi, Pipalkoti for Rudraprayag) depending on hotel availability.",
        },
      ],
    },
    {
      h2: "Why 12 Days Works Better for Families",
      blocks: [
        {
          t: "ul",
          items: [
            "**No day over about 8 hours of driving**, except the Uttarkashi–Guptkashi leg, which no plan can avoid.",
            "**The night in Badrinath** lets you join the early-morning queue, which is far shorter than the midday one.",
            "**Three easy return days** with stops at Devprayag and Rishikesh instead of one long haul.",
            "**Built-in slack:** if a landslide costs a day, drop the Rishikesh night and drive from Rudraprayag to Delhi; you still finish on time.",
          ],
        },
      ],
    },
    {
      h2: "Night Halts and Hotels",
      blocks: [
        {
          t: "p",
          text: "Every halt in this plan is a town with a range of hotels, from dharamshalas and GMVN guest houses to private hotels. In May, June and October book the Barkot, Guptkashi and Badrinath nights early, since they fill first. At Kedarnath, stays are simpler (tents, cottages and dharamshalas) and should be booked before the trek day. We do not book hotels, but the driver and our team can suggest places in each town.",
        },
        {
          t: "p",
          text: "Flying to Kedarnath? With a helicopter ticket, days 7 and 8 can become a single day, and you can spend the spare day at Chopta or Tungnath on the way to Badrinath, or simply rest.",
        },
      ],
    },
    {
      h2: "Starting from Haridwar Instead",
      blocks: [
        {
          t: "p",
          text: "If you reach Haridwar by train, skip day 1 and day 12: the same plan becomes a 10-day [Haridwar to Char Dham taxi](/haridwar-to-char-dham-yatra-taxi) trip, ending in Rishikesh or Haridwar. From Rishikesh, see the [Rishikesh to Char Dham taxi](/rishikesh-to-char-dham-yatra-taxi).",
        },
      ],
    },
    {
      h2: "Cost of the 12-Day Plan by Taxi",
      blocks: [
        {
          t: "table",
          head: ["Vehicle", "Rate", "Estimate for ≈1,850–2,100 km"],
          rows: [
            ["[Sedan](/char-dham-yatra-sedan-taxi)", `₹${T.rate(RATE.sedan)}/km`, fareRange(1850, 2100, RATE.sedan)],
            ["[Ertiga](/char-dham-yatra-ertiga-taxi)", `₹${T.rate(RATE.ertiga)}/km`, fareRange(1850, 2100, RATE.ertiga)],
            ["[Innova Crysta](/char-dham-yatra-innova-crysta-taxi)", `₹${T.rate(RATE.crysta)}/km`, fareRange(1850, 2100, RATE.crysta)],
            ["[Tempo Traveller 12 seater](/char-dham-yatra-tempo-traveller)", `₹${T.rate(RATE.tempo12)}/km`, fareRange(1850, 2100, RATE.tempo12)],
          ],
          caption: "Km charges only, rounded to ₹100. Driver allowance for 12 days, tolls, parking, Uttarakhand state tax and GST extra.",
        },
        {
          t: "p",
          text: "More days do not change the per-km rate; they mainly add driver allowance and hotel nights. Book the plan with a [Char Dham Yatra taxi](/char-dham-yatra-taxi-service).",
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "Is 12 days enough for the Char Dham Yatra?",
      answer: "Yes. Twelve days from Delhi covers all four Dhams at a comfortable pace, with a night in Badrinath and a spare day's worth of slack for weather.",
    },
    {
      question: "Where do we stay in the 12-day plan?",
      answer: "Haridwar, Barkot (2 nights), Uttarkashi (2), Guptkashi or Sitapur, Kedarnath, Guptkashi, Badrinath, Rudraprayag and Rishikesh.",
    },
    {
      question: "Can we add Tungnath or Harsil to the 12-day plan?",
      answer: "One of them, by using the slack day: Tungnath on the Chopta route between Guptkashi and Badrinath, or a night in Harsil on the Gangotri day.",
    },
    {
      question: "What does the 12-day Char Dham taxi cost?",
      answer: "For about 1,850–2,100 km, roughly ₹{{k:20400}}–₹{{k:23100}} in a sedan or ₹{{k:29600}}–₹{{k:33600}} in an Innova Crysta in km charges, plus driver allowance for 12 days, tolls, parking, state tax and GST.",
    },
  ],
  related: ["char-dham-yatra-itinerary-10-days", "char-dham-yatra-itinerary-15-days", "haridwar-to-char-dham-yatra-taxi", "char-dham-yatra-tempo-traveller", "char-dham-yatra-taxi-service"],
  conclusion:
    "The 12-day Char Dham itinerary starts with the Ganga Aarti in Haridwar, keeps driving days reasonable, adds a night in Badrinath and splits the return into easy stages, with enough slack for one weather delay. From Haridwar the same plan is 10 days.",
}

export const infoPagesA: CharDhamPage[] = [routeMap, distanceGuide, itinerary10, itinerary12]
