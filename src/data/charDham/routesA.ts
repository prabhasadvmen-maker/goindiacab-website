// Route pages by starting city: Delhi, Haridwar, Rishikesh, Dehradun (full Char Dham circuit).
import type { CharDhamPage } from "./types"
import { estimateTable, REGISTRATION_NOTE, KEDARNATH_NOTE, fareRange, KM, RATE, TEMPO_DRIVER_ALLOWANCE } from "./shared"
import { T } from "@/src/lib/fareZones"

const UK = "/outstation-images/Uttarakhand-Taxi-Services.jpg.webp"
const HARIDWAR = "/popular-outstation/Haridhar.webp"
const DEHRADUN = "/popular-outstation/dehradun.jpg.webp"
const DELHI = "/popular-outstation/delhi.jpg.webp"

const fourDhams = ["Yamunotri", "Gangotri", "Kedarnath", "Badrinath"]

export const delhiToCharDham: CharDhamPage = {
  slug: "delhi-to-char-dham-yatra-taxi",
  group: "route",
  keyword: "Delhi to Char Dham Taxi",
  secondary: ["Char Dham Yatra from Delhi by Car", "Delhi to Char Dham Cab", "Char Dham Taxi Booking from Delhi", "Char Dham Package from Delhi by Taxi"],
  label: "Delhi to Char Dham Taxi",
  metaTitle: "Delhi to Char Dham Yatra Taxi | Pickup Anywhere in NCR",
  metaDescription:
    "Delhi to Char Dham Yatra taxi with home pickup in Delhi NCR: 10–12 days, about 1,800–2,100 km. Sedan from ₹{{r:11}}/km, Innova Crysta ₹{{r:16}}/km. Get a written quote.",
  h1: "Delhi to Char Dham Yatra Taxi",
  intro: [
    "Book a **Delhi to Char Dham taxi** that collects you from home anywhere in Delhi NCR, takes your family to Yamunotri, Gangotri, Kedarnath and Badrinath, and drops you back at your door. The same car and driver stay with you for the whole yatra.",
    "Most families take 10 to 12 days. Here is how the first and last days work from Delhi, what the trip costs and how to book.",
  ],
  image: { src: DELHI, alt: "Go India Cab sedan and Tempo Traveller for Delhi pickups, with Delhi landmarks" },
  facts: [
    ["Pickup", "Anywhere in Delhi NCR"],
    ["Round trip", "≈1,800–2,100 km"],
    ["Duration", "10–12 days"],
    ["Sedan estimate", fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.sedan)],
  ],
  pickup: "Delhi",
  trip: "Char Dham (all four Dhams)",
  itinerary: ["Delhi", ...fourDhams, "Delhi"],
  sections: [
    {
      h2: "Quick Answer: Delhi to Char Dham by Taxi",
      blocks: [
        {
          t: "p",
          text: `A Delhi to Char Dham taxi covers about **1,800–2,100 km** over **10 to 12 days**, in the order Yamunotri, Gangotri, Kedarnath, Badrinath. The first day ends in Haridwar, Rishikesh or Dehradun (or, with an early start, in Barkot), and the last day is the drive from Rishikesh or Haridwar back to Delhi. The km charge is roughly **${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.sedan)}** in a sedan and **${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.crysta)}** in an Innova Crysta, plus driver allowance, tolls, parking, state tax and GST.`,
        },
      ],
    },
    {
      h2: "Pickup Points Across Delhi NCR",
      blocks: [
        {
          t: "p",
          text: "The car comes to you: a home in South Delhi, a society in Noida or Gurgaon, a hotel in Paharganj, IGI Airport after a flight, New Delhi or Hazrat Nizamuddin railway station, or Anand Vihar ISBT. Pickups from Faridabad and Ghaziabad are planned the same way; send the exact address and we include those km in the quote.",
        },
        {
          t: "p",
          text: "If part of your group is flying in, we can collect them at the airport and then pick up the rest of the family on the way out of the city. Tell us when you book so the driver plans the order of pickups.",
        },
      ],
    },
    {
      h2: "Day One: Leaving Delhi for the Hills",
      blocks: [
        {
          t: "p",
          text: "Day one decides how tiring the trip feels, and there are two good ways to plan it.",
        },
        { t: "h3", text: "Option 1: Delhi to Haridwar, Rishikesh or Dehradun (recommended)" },
        {
          t: "p",
          text: "Leave Delhi by mid-morning and reach Haridwar or Rishikesh in about 5 to 7 hours, in time for the evening Ganga Aarti. Dehradun is quicker on the new **Delhi–Dehradun Expressway**, inaugurated in April 2026, which brings the drive down to about 2.5 to 3 hours in normal traffic. On day two you drive into the hills to Barkot fresh, in daylight. This is the plan we suggest for families with elders or children.",
        },
        { t: "h3", text: "Option 2: Delhi straight to Barkot" },
        {
          t: "p",
          text: "Leave Delhi around 4 or 5 am, take the expressway to Dehradun, then climb past Mussoorie, Kempty Falls and Naugaon to Barkot. It is about 350–390 km and 9 to 11 hours, the last part on a mountain road. It saves a day but makes day one very long, so we suggest it only for fit travellers on tight leave.",
        },
        {
          t: "note",
          text: "During the Kanwar Yatra in Sawan (usually July–August) the Meerut–Muzaffarnagar–Haridwar road has diversions and heavy traffic. The driver will pick the route on the day, and the expressway to Dehradun is usually the better choice then.",
        },
      ],
    },
    {
      h2: "The Circuit After Day One",
      blocks: [
        {
          t: "ol",
          items: [
            "**Barkot** is the base for [Yamunotri](/yamunotri-yatra-taxi-service). The taxi goes to Janki Chatti; you walk about 6 km to the temple or take a pony or palki.",
            "**Uttarkashi** is the base for [Gangotri](/gangotri-yatra-taxi-service), about 100 km up the Bhagirathi valley; the car goes all the way to Gangotri town.",
            "**Guptkashi or Sitapur** is the base for [Kedarnath](/kedarnath-yatra-taxi-service). The car stops at Sonprayag and waits while you complete the trek, usually with a night at Kedarnath.",
            "**Badrinath** is reached by road via Chopta or Rudraprayag, then Joshimath (Jyotirmath). A [Badrinath taxi](/badrinath-yatra-taxi-service) drives right into the town; Mana village is about 3 km further.",
            "**Return** via Rudraprayag and Devprayag to Rishikesh or Haridwar for the night, then back to Delhi the next day.",
          ],
        },
        KEDARNATH_NOTE,
        {
          t: "p",
          text: "For the full day-by-day plan see the [10-day Char Dham itinerary](/char-dham-yatra-itinerary-10-days), or the [12-day plan](/char-dham-yatra-itinerary-12-days) if you want a spare day for weather.",
        },
      ],
    },
    {
      h2: "Delhi to Char Dham Taxi Fare",
      blocks: [
        estimateTable("delhiCircuit"),
        {
          t: "p",
          text: `Groups larger than seven usually travel in a Tempo Traveller: a 12 seater at ₹${T.rate(RATE.tempo12)}/km plus a driver allowance of ${TEMPO_DRIVER_ALLOWANCE}. Fewer days? A Do Dham (Kedarnath and Badrinath) trip from Delhi is about 1,200–1,300 km, roughly ${fareRange(KM.delhiDoDham[0], KM.delhiDoDham[1], RATE.sedan)} in a sedan. Every option is on the [Char Dham taxi fare](/char-dham-yatra-taxi-fare) page.`,
        },
      ],
    },
    {
      h2: "Before You Leave Delhi",
      blocks: [
        REGISTRATION_NOTE,
        {
          t: "ul",
          items: [
            "Register every passenger online and keep the letters on your phone and on paper; mobile data is patchy beyond Uttarkashi.",
            "Book the Kedarnath helicopter, if you want one, before fixing the taxi dates.",
            "Pack warm layers even in June: mornings at Kedarnath and Badrinath are cold.",
            "Carry some cash; ATMs exist in the bigger towns but can run dry in peak season.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How far is Char Dham from Delhi by road?",
      answer:
        "A complete Delhi–Char Dham–Delhi circuit is about 1,800–2,100 km of driving, depending on the route to Barkot and to Badrinath and on how many side trips you take. It does not include the treks to Yamunotri and Kedarnath.",
    },
    {
      question: "What time should we leave Delhi?",
      answer:
        "If you are stopping the first night in Haridwar, Rishikesh or Dehradun, leaving by 8–9 am is fine. If you want to reach Barkot on day one, leave by 4–5 am so the mountain stretch after Mussoorie is done in daylight.",
    },
    {
      question: "Can you pick us up from Noida, Gurgaon or Ghaziabad?",
      answer:
        "Yes. We pick up anywhere in Delhi NCR, including Noida, Greater Noida, Gurgaon, Faridabad and Ghaziabad, and drop you back at the same address. The km from your address are included in the quote.",
    },
    {
      question: "Is the Delhi–Dehradun Expressway useful for the Char Dham Yatra?",
      answer:
        "Yes, especially for Yamunotri. It cuts Delhi to Dehradun to about 2.5–3 hours, and Dehradun to Barkot via Mussoorie is about 135 km. For Haridwar and Rishikesh, the driver chooses between the expressway and the Meerut route on the day.",
    },
    {
      question: "How many people fit in one taxi from Delhi?",
      answer:
        "A sedan takes 4, an Ertiga 6 and an Innova Crysta 6–7 with luggage for about five on a 10-day trip. For 8 or more people, a 12 or 16 seater Tempo Traveller works out cheaper per person than two cars.",
    },
  ],
  related: ["haridwar-to-char-dham-yatra-taxi", "dehradun-to-char-dham-yatra-taxi", "char-dham-yatra-itinerary-10-days", "char-dham-yatra-taxi-fare", "char-dham-yatra-innova-crysta-taxi"],
  conclusion:
    "A Delhi to Char Dham taxi picks you up anywhere in Delhi NCR and covers about 1,800–2,100 km over 10 to 12 days. Spend the first night in Haridwar, Rishikesh or Dehradun so you reach the hills fresh, keep the yatra registration and ID ready, and send us your dates and group size for a written quote.",
}

export const haridwarToCharDham: CharDhamPage = {
  slug: "haridwar-to-char-dham-yatra-taxi",
  group: "route",
  keyword: "Haridwar to Char Dham Taxi",
  secondary: ["Char Dham Yatra from Haridwar by Car", "Haridwar to Char Dham Cab", "Char Dham Taxi Haridwar", "Haridwar Char Dham Package by Taxi"],
  label: "Haridwar to Char Dham Taxi",
  metaTitle: "Haridwar to Char Dham Yatra Taxi | Station & Hotel Pickup",
  metaDescription:
    "Haridwar to Char Dham Yatra taxi from the railway station or your hotel: 8–10 days, about 1,350–1,600 km. Sedan ₹{{r:11}}/km, Ertiga ₹{{r:14}}/km, Crysta ₹{{r:16}}/km.",
  h1: "Haridwar to Char Dham Yatra Taxi",
  intro: [
    "Haridwar is where the Char Dham Yatra has always begun. Arrive by train, take a dip at Har Ki Pauri, and start the circuit next morning in a private taxi from **Go India Cab** that stays with you until you are back in Haridwar.",
    "Starting here saves about a day of highway driving compared with Delhi, and Haridwar Junction is served by trains from all over India.",
  ],
  image: { src: HARIDWAR, alt: "Har Ki Pauri Ganga Aarti in Haridwar with a Go India Cab Innova and Tempo Traveller" },
  facts: [
    ["Pickup", "Station, bus stand or hotel"],
    ["Circuit", "≈1,350–1,600 km"],
    ["Duration", "8–10 days"],
    ["Sedan estimate", fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], RATE.sedan)],
  ],
  pickup: "Haridwar",
  trip: "Char Dham (all four Dhams)",
  itinerary: ["Haridwar", ...fourDhams, "Haridwar"],
  sections: [
    {
      h2: "Quick Answer: Char Dham Taxi from Haridwar",
      blocks: [
        {
          t: "p",
          text: `From Haridwar the Char Dham circuit is about **1,350–1,600 km** and takes **8 to 10 days**. The first drive is to Barkot for Yamunotri (about 175–230 km, depending on the route), and the yatra ends with the drive from Badrinath back to Haridwar. The km charge is roughly **${fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], RATE.sedan)}** in a sedan, **${fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], RATE.ertiga)}** in an Ertiga and **${fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], RATE.crysta)}** in an Innova Crysta, before extras.`,
        },
      ],
    },
    {
      h2: "Pickup in Haridwar",
      blocks: [
        {
          t: "p",
          text: "The driver meets you at **Haridwar Junction railway station**, the bus stand or your hotel or dharamshala. The lanes around Har Ki Pauri are closed to cars, so for hotels in that area we fix a pickup point on the main road a short walk away. Early-morning departures are normal: the driver will be at the pickup point the night before if your train arrives late.",
        },
        {
          t: "p",
          text: "Coming from Delhi first? You can travel to Haridwar by train and start the taxi here, or book our [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi) from your door. For a Haridwar-only trip from Delhi, see [cab service in Haridwar](/popular-routes/cab-service-in-haridwar).",
        },
      ],
    },
    {
      h2: "Two Roads from Haridwar to Barkot",
      blocks: [
        {
          t: "table",
          head: ["Route", "Via", "Approx. distance", "Driving time"],
          rows: [
            ["Mussoorie route", "Dehradun, Mussoorie, Kempty Falls, Naugaon", "175–180 km", "6–7 hours"],
            ["Chamba route", "Rishikesh, Chamba, Dharasu", "220–230 km", "7–8 hours"],
          ],
          caption: "Distances from published route charts; actual km depend on your pickup point and diversions on the day.",
        },
        {
          t: "p",
          text: "The Mussoorie road is shorter and is the usual choice. The Chamba road is used when traffic or weather on the Mussoorie side is bad, and it links neatly with Rishikesh. The driver decides on the morning based on road updates.",
        },
      ],
    },
    {
      h2: "A Typical Haridwar Circuit",
      blocks: [
        {
          t: "ol",
          items: [
            "Haridwar to Barkot.",
            "[Yamunotri](/yamunotri-yatra-taxi-service) darshan from Janki Chatti, back to Barkot.",
            "Barkot to Uttarkashi; Kashi Vishwanath temple in the evening.",
            "[Gangotri](/gangotri-yatra-taxi-service) darshan and back to Uttarkashi.",
            "Uttarkashi to Guptkashi or Sitapur.",
            "[Kedarnath](/kedarnath-yatra-taxi-service) trek from Gaurikund (night at Kedarnath).",
            "Return trek, drive to Guptkashi.",
            "Guptkashi to [Badrinath](/badrinath-yatra-taxi-service) via Chopta or Rudraprayag.",
            "Badrinath darshan and Mana village, drive to Rudraprayag or Srinagar.",
            "Return to Haridwar.",
          ],
        },
        {
          t: "p",
          text: "Ten days with one night at each base is comfortable; fit travellers can compress it to eight or nine. The [Char Dham distance guide](/char-dham-yatra-distance-guide) lists the km of every leg.",
        },
      ],
    },
    {
      h2: "Haridwar to Char Dham Taxi Fare",
      blocks: [
        estimateTable("haridwarCircuit"),
        {
          t: "p",
          text: "The same rates apply to the Do Dham (Kedarnath and Badrinath) from Haridwar, which is a much shorter circuit; ask for a quote with your dates.",
        },
      ],
    },
    {
      h2: "Registration and Last-Minute Checks in Haridwar",
      blocks: [
        REGISTRATION_NOTE,
        {
          t: "p",
          text: "In the 2026 season the offline registration counters in Haridwar were at the **Rishikul ground**. Counters fill quickly in May and June, so register online before you travel if you can. Haridwar is also the easiest place to buy rain covers, walking sticks and warm clothes before the hills.",
        },
        KEDARNATH_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "How many days does the Char Dham Yatra take from Haridwar?",
      answer:
        "Plan 9 to 10 days from Haridwar back to Haridwar with one night at each base. Fit travellers can do it in 8 days, but that leaves no spare time for weather or road closures.",
    },
    {
      question: "What is the distance from Haridwar to Char Dham?",
      answer:
        "The full circuit from Haridwar and back is about 1,350–1,600 km by road. The first leg, Haridwar to Barkot, is about 175–180 km via Mussoorie or 220–230 km via Rishikesh and Chamba.",
    },
    {
      question: "Can the taxi pick us up from Haridwar railway station?",
      answer:
        "Yes. Share your train number and arrival time; the driver meets you at Haridwar Junction. For hotels near Har Ki Pauri, where cars cannot enter, we agree a pickup point on the main road.",
    },
    {
      question: "Where can we register for the yatra in Haridwar?",
      answer:
        "Online registration is open to everyone before travel. During the 2026 season, offline counters in Haridwar ran at the Rishikul ground. Check the Tourist Care Uttarakhand portal for the current season's counters.",
    },
    {
      question: "Can we end the yatra in Rishikesh instead of Haridwar?",
      answer:
        "Yes. Rishikesh is on the way back from Badrinath and about 25 km before Haridwar, so the drop can be in Rishikesh, Haridwar or at Dehradun airport; the quote is adjusted for the km.",
    },
  ],
  related: ["rishikesh-to-char-dham-yatra-taxi", "dehradun-to-char-dham-yatra-taxi", "char-dham-yatra-route-map", "char-dham-yatra-ertiga-taxi", "char-dham-yatra-tempo-traveller"],
  conclusion:
    "Starting the Char Dham Yatra in Haridwar cuts about a day of driving: the circuit is about 1,350–1,600 km over 8 to 10 days. The taxi meets you at the station, bus stand or a pickup point near your hotel, and takes the Mussoorie or Chamba road to Barkot depending on the day's conditions. Send your train arrival and group size for a quote.",
}

export const rishikeshToCharDham: CharDhamPage = {
  slug: "rishikesh-to-char-dham-yatra-taxi",
  group: "route",
  keyword: "Rishikesh to Char Dham Taxi",
  secondary: ["Char Dham Yatra from Rishikesh by Taxi", "Rishikesh to Char Dham Cab", "Char Dham Taxi Rishikesh", "Rishikesh Char Dham Car Rental"],
  label: "Rishikesh to Char Dham Taxi",
  metaTitle: "Rishikesh to Char Dham Yatra Taxi | Tapovan & Airport Pickup",
  metaDescription:
    "Rishikesh to Char Dham Yatra taxi with pickup in Tapovan, Muni Ki Reti, the station or Jolly Grant airport. About 1,300–1,550 km in 8–10 days, from ₹{{r:11}}/km.",
  h1: "Rishikesh to Char Dham Yatra Taxi",
  intro: [
    "Rishikesh is the last big town before the mountains and the gateway to both the Yamuna–Bhagirathi side and the Alaknanda–Mandakini side of the yatra. A **Rishikesh to Char Dham taxi** from Go India Cab picks you up from your ashram, hotel or the airport and stays with you through all four Dhams.",
  ],
  image: { src: DEHRADUN, alt: "Rishikesh suspension bridge over the Ganga and Dehradun valley with a Go India Cab Dzire and Tempo Travellers" },
  facts: [
    ["Pickup", "Tapovan, Muni Ki Reti, station, airport"],
    ["Circuit", "≈1,300–1,550 km"],
    ["Duration", "8–10 days"],
    ["Crysta estimate", fareRange(KM.rishikeshCircuit[0], KM.rishikeshCircuit[1], RATE.crysta)],
  ],
  pickup: "Rishikesh",
  trip: "Char Dham (all four Dhams)",
  itinerary: ["Rishikesh", ...fourDhams, "Rishikesh"],
  sections: [
    {
      h2: "Quick Answer: Char Dham Taxi from Rishikesh",
      blocks: [
        {
          t: "p",
          text: `From Rishikesh the circuit is about **1,300–1,550 km** over **8 to 10 days**. You drive to Barkot via Chamba and Dharasu (about 200 km) to start with Yamunotri, and you come back down the Alaknanda valley through Devprayag at the end. Estimated km charges: **${fareRange(KM.rishikeshCircuit[0], KM.rishikeshCircuit[1], RATE.sedan)}** in a sedan and **${fareRange(KM.rishikeshCircuit[0], KM.rishikeshCircuit[1], RATE.crysta)}** in an Innova Crysta, plus driver allowance, tolls, parking, state tax and GST.`,
        },
      ],
    },
    {
      h2: "Pickup Points in Rishikesh",
      blocks: [
        {
          t: "ul",
          items: [
            "**Tapovan, Laxman Jhula and Ram Jhula area:** many lanes are narrow, so the driver meets you at the nearest road the car can reach.",
            "**Muni Ki Reti and the ashram belt:** pickup from the ashram gate on the main road.",
            "**Yog Nagari Rishikesh railway station and the ISBT:** we track your train or bus and wait if it is late.",
            "**Jolly Grant airport (Dehradun):** the airport sits between Dehradun and Rishikesh, about 20 km from Rishikesh; we meet you at arrivals.",
          ],
        },
        {
          t: "p",
          text: "Coming from Delhi to Rishikesh first? See our [Delhi to Rishikesh cab](/delhi-to-rishikesh-cab), or book the full [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi).",
        },
      ],
    },
    {
      h2: "Why Start the Yatra in Rishikesh",
      blocks: [
        {
          t: "p",
          text: "Many pilgrims end a yoga or meditation stay in Rishikesh with the yatra, and many others choose it over Haridwar because it is quieter and closer to the hills. Practical reasons too:",
        },
        {
          t: "ul",
          items: [
            "In the 2026 season the state ran offline registration counters and health screening at the **Rishikesh transit camp** and ISBT, so last-minute paperwork is easiest here.",
            "Rishikesh to Barkot via Chamba avoids the Dehradun and Mussoorie traffic on weekends.",
            "On the way back you pass **Devprayag**, where the Alaknanda and Bhagirathi meet to form the Ganga: a natural last halt before Rishikesh.",
          ],
        },
      ],
    },
    {
      h2: "Rishikesh Circuit at a Glance",
      blocks: [
        {
          t: "table",
          head: ["Leg", "Approx. km", "Notes"],
          rows: [
            ["Rishikesh → Barkot", "about 200", "Via Chamba and Dharasu"],
            ["Barkot → Janki Chatti → Barkot", "about 90", "Trek of about 6 km to [Yamunotri](/yamunotri-yatra-taxi-service)"],
            ["Barkot → Uttarkashi", "82–100", "Along the Yamuna, then over to the Bhagirathi"],
            ["Uttarkashi → Gangotri → Uttarkashi", "about 200", "[Gangotri](/gangotri-yatra-taxi-service) by road"],
            ["Uttarkashi → Guptkashi", "190–210", "Longest hill day, over to the Mandakini valley"],
            ["Guptkashi ↔ Sonprayag", "about 60 return", "[Kedarnath](/kedarnath-yatra-taxi-service) trek in between"],
            ["Guptkashi → Badrinath", "185–195", "Via Chopta or via Rudraprayag"],
            ["Badrinath → Rishikesh", "about 300", "Via Joshimath, Rudraprayag, Devprayag"],
          ],
          caption: "Approximate road distances from published route charts. Your quote uses the expected total for your route.",
        },
      ],
    },
    {
      h2: "Rishikesh to Char Dham Taxi Fare",
      blocks: [
        estimateTable("rishikeshCircuit"),
        {
          t: "p",
          text: "Doing only Kedarnath and Badrinath from Rishikesh? The Do Dham loop is roughly half the distance; send your dates for a quote. Tempo Traveller rates for groups are on the [Char Dham Tempo Traveller](/char-dham-yatra-tempo-traveller) page.",
        },
        REGISTRATION_NOTE,
        KEDARNATH_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "How far is Char Dham from Rishikesh?",
      answer:
        "The full circuit from Rishikesh and back is about 1,300–1,550 km. Rishikesh to Barkot (for Yamunotri) is about 200 km, and Badrinath back to Rishikesh is about 300 km.",
    },
    {
      question: "Can you pick us up from Jolly Grant airport?",
      answer:
        "Yes. Jolly Grant (Dehradun) airport is about 20 km from Rishikesh. Share your flight number; the driver meets you at arrivals and you can start the yatra the same day or rest a night in Rishikesh.",
    },
    {
      question: "Can we register for the yatra in Rishikesh?",
      answer:
        "Online registration is the easiest. During the 2026 season the state also ran offline registration counters at the Rishikesh transit camp and ISBT. Check the Tourist Care Uttarakhand portal for the current season.",
    },
    {
      question: "Is Rishikesh better than Haridwar as a starting point?",
      answer:
        "Both work. Rishikesh is about 25 km closer to the hills and quieter; Haridwar has more trains. From Rishikesh the first drive to Barkot is via Chamba; from Haridwar it is usually via Dehradun and Mussoorie.",
    },
    {
      question: "Can we do only Kedarnath from Rishikesh?",
      answer:
        "Yes. Rishikesh to Guptkashi is about 180 km and Sonprayag another 30 km or so. A Kedarnath-only trip usually takes 4 days from Rishikesh including the trek.",
    },
  ],
  related: ["haridwar-to-char-dham-yatra-taxi", "dehradun-to-char-dham-yatra-taxi", "char-dham-yatra-distance-guide", "char-dham-yatra-itinerary-12-days", "char-dham-yatra-sedan-taxi"],
  conclusion:
    "A Rishikesh to Char Dham taxi covers about 1,300–1,550 km in 8 to 10 days, starting via Chamba to Barkot and finishing through Devprayag. Pickup is from Tapovan, Muni Ki Reti, the station, the ISBT or Jolly Grant airport. Register online before you arrive, and send your group size and dates for a written quote.",
}

export const dehradunToCharDham: CharDhamPage = {
  slug: "dehradun-to-char-dham-yatra-taxi",
  group: "route",
  keyword: "Dehradun to Char Dham Taxi",
  secondary: ["Char Dham Yatra from Dehradun by Car", "Dehradun Airport to Char Dham Taxi", "Dehradun to Char Dham Cab", "Char Dham Taxi from Jolly Grant"],
  label: "Dehradun to Char Dham Taxi",
  metaTitle: "Dehradun to Char Dham Yatra Taxi | Airport & City Pickup",
  metaDescription:
    "Dehradun to Char Dham Yatra taxi from Jolly Grant airport, the railway station or your hotel. Shortest road to Yamunotri via Mussoorie. From ₹{{r:11}}/km.",
  h1: "Dehradun to Char Dham Yatra Taxi",
  intro: [
    "Fly into Jolly Grant, or take the new expressway from Delhi, and start the yatra in Dehradun. From here the road to **Yamunotri via Mussoorie** is the shortest approach to the first Dham, and a **Go India Cab** taxi stays with you through all four Dhams.",
  ],
  image: { src: DEHRADUN, alt: "Dehradun and Rishikesh with Go India Cab Dzire and Tempo Travellers for Char Dham pickups" },
  facts: [
    ["Pickup", "Jolly Grant airport, station, city"],
    ["To Barkot", "≈135–140 km via Mussoorie"],
    ["Circuit", "≈1,300–1,550 km"],
    ["Ertiga estimate", fareRange(KM.dehradunCircuit[0], KM.dehradunCircuit[1], RATE.ertiga)],
  ],
  pickup: "Dehradun",
  trip: "Char Dham (all four Dhams)",
  itinerary: ["Dehradun", ...fourDhams, "Dehradun"],
  sections: [
    {
      h2: "Quick Answer: Char Dham Taxi from Dehradun",
      blocks: [
        {
          t: "p",
          text: `From Dehradun the Char Dham circuit is about **1,300–1,550 km** and takes **8 to 10 days**. Day one is the shortest start of any city: Dehradun to Barkot via Mussoorie, Kempty Falls and Naugaon is about **135–140 km** (4.5–5 hours). The km charge is roughly **${fareRange(KM.dehradunCircuit[0], KM.dehradunCircuit[1], RATE.sedan)}** in a sedan and **${fareRange(KM.dehradunCircuit[0], KM.dehradunCircuit[1], RATE.crysta)}** in an Innova Crysta, plus extras.`,
        },
      ],
    },
    {
      h2: "Airport, Station and City Pickup",
      blocks: [
        {
          t: "ul",
          items: [
            "**Jolly Grant airport:** about 25 km from Dehradun city, on the Rishikesh side. Most pilgrims flying in start from here; send your flight details and the driver waits at arrivals.",
            "**Dehradun railway station and ISBT:** pickup at the station exit or the bus stand.",
            "**Hotels in Rajpur Road, Clock Tower and Prem Nagar areas**, or a home anywhere in the city.",
          ],
        },
        {
          t: "p",
          text: "Driving up from Delhi? The **Delhi–Dehradun Expressway**, inaugurated in April 2026, makes Delhi to Dehradun about 2.5–3 hours, so a Delhi family can reach Dehradun by lunch and Barkot the same evening. See the [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi) page for that plan, or our [Delhi to Dehradun cab](/delhi-to-dehradun-cab-service) for a one-way transfer.",
        },
      ],
    },
    {
      h2: "Dehradun to Barkot via Mussoorie",
      blocks: [
        {
          t: "stops",
          title: "First day: Dehradun to Barkot",
          stops: [
            { name: "Dehradun", km: "0 km", note: "Start early; the climb to Mussoorie begins at Rajpur." },
            { name: "Mussoorie", km: "≈35 km", note: "Tea stop; weekend traffic can be heavy on the Mall Road side." },
            { name: "Kempty Falls", km: "≈50 km", note: "Short photo stop; the road then drops towards the Yamuna." },
            { name: "Naugaon", km: "≈125–130 km", note: "Small town in the Yamuna valley, a short drive before Barkot." },
            { name: "Barkot", km: "≈135–140 km", note: "Night halt; base for Yamunotri." },
          ],
        },
        {
          t: "p",
          text: "Next morning the taxi takes you to Janki Chatti (about 45 km) for the [Yamunotri](/yamunotri-yatra-taxi-service) walk. The rest of the circuit, Gangotri, Kedarnath and Badrinath, follows the usual order; see the [route map](/char-dham-yatra-route-map).",
        },
      ],
    },
    {
      h2: "Dehradun to Char Dham Taxi Fare",
      blocks: [
        estimateTable("dehradunCircuit"),
        {
          t: "p",
          text: "The return can end at Dehradun city, the airport for an evening flight, Rishikesh or Haridwar; the quote is adjusted for the km. If your return flight is early, plan the last night in Rishikesh, about 20 km from the airport.",
        },
      ],
    },
    {
      h2: "Paperwork and Planning from Dehradun",
      blocks: [
        REGISTRATION_NOTE,
        {
          t: "p",
          text: "In 2026 the state also opened an offline registration counter at Vikasnagar in Dehradun district, but online registration before you fly is far less stressful. If you plan the Kedarnath helicopter, book it on IRCTC HeliYatra first and share the date and helipad with us.",
        },
        KEDARNATH_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "What is the distance from Dehradun to Yamunotri?",
      answer:
        "Dehradun to Barkot via Mussoorie is about 135–140 km, and Barkot to Janki Chatti, where the road ends, is about 45 km. From Janki Chatti it is a walk of about 6 km to the Yamunotri temple.",
    },
    {
      question: "Can we start the Char Dham Yatra straight from Dehradun airport?",
      answer:
        "Yes. If your flight lands by late morning, you can drive to Barkot the same day. With a later flight, stay the first night in Dehradun or Mussoorie and leave early the next morning.",
    },
    {
      question: "How many days from Dehradun for all four Dhams?",
      answer:
        "Plan 9 to 10 days from Dehradun back to Dehradun or the airport, with one night at each base. Add a day or two if you are travelling in the monsoon or with elders.",
    },
    {
      question: "Is the Mussoorie road safe for elders?",
      answer:
        "It is a well-used hill road with many bends. Elders who get motion sickness should sit in front, take medicine before the climb and ask the driver for short breaks; travelling in the morning also helps.",
    },
    {
      question: "Can the trip end at Jolly Grant airport?",
      answer:
        "Yes. Coming back from Badrinath, the airport is on the way, before Dehradun city. Book a flight that leaves in the evening, or stay the last night in Rishikesh.",
    },
  ],
  related: ["delhi-to-char-dham-yatra-taxi", "rishikesh-to-char-dham-yatra-taxi", "delhi-to-yamunotri-taxi", "char-dham-yatra-route-map", "char-dham-yatra-ertiga-taxi"],
  conclusion:
    "Dehradun is the quickest start for the Char Dham Yatra: Jolly Grant airport for flights, the expressway from Delhi, and the shortest road to Barkot via Mussoorie. The circuit is about 1,300–1,550 km over 8 to 10 days. Share your flight or train details and group size for a written quote.",
}

export const routePagesA: CharDhamPage[] = [delhiToCharDham, haridwarToCharDham, rishikeshToCharDham, dehradunToCharDham]
