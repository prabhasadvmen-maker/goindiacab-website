// Route pages from Delhi to a single Dham (multi-day yatra taxi with the car waiting).
// The older /delhi-to-*-cab-service pages stay live for one-way drops and are linked from here.
import type { CharDhamPage } from "./types"
import { estimateTable, REGISTRATION_NOTE, KEDARNATH_NOTE, fareRange, KM, RATE, DELHI_DROP_FARE, OLD_CAB } from "./shared"

const UK = "/outstation-images/Uttarakhand-Taxi-Services.jpg.webp"
const ROAD = "/offer_scenic_road.webp"

export const delhiToYamunotri: CharDhamPage = {
  slug: "delhi-to-yamunotri-taxi",
  group: "route",
  keyword: "Delhi to Yamunotri Taxi",
  secondary: ["Delhi to Yamunotri Cab", "Yamunotri Taxi from Delhi", "Delhi to Janki Chatti Taxi", "Yamunotri Yatra from Delhi by Car"],
  label: "Delhi to Yamunotri Taxi",
  metaTitle: "Delhi to Yamunotri Taxi | Via Mussoorie to Janki Chatti",
  metaDescription:
    "Delhi to Yamunotri taxi via the expressway, Mussoorie and Barkot to Janki Chatti, about 420–450 km. 3–4 day round trip with the car waiting. From ₹{{r:11}}/km.",
  h1: "Delhi to Yamunotri Taxi",
  intro: [
    "Yamunotri, the source of the Yamuna and the first of the four Dhams, is the closest Dham to Delhi. A **Delhi to Yamunotri taxi** from Go India Cab drives you to Janki Chatti, where the road ends, waits while you complete the walk to the temple, and brings you home.",
  ],
  image: { src: UK, alt: "Uttarakhand pilgrimage collage with a Go India Cab sedan and Tempo Traveller for the Yamunotri yatra" },
  facts: [
    ["Road head", "Janki Chatti"],
    ["Delhi to Janki Chatti", "≈420–450 km"],
    ["Trek", "≈6 km each way"],
    ["Round trip", "3–4 days"],
  ],
  pickup: "Delhi",
  trip: "Yamunotri only",
  itinerary: ["Delhi", "Dehradun", "Mussoorie", "Barkot", "Janki Chatti", "Yamunotri"],
  sections: [
    {
      h2: "Quick Answer: Delhi to Yamunotri by Taxi",
      blocks: [
        {
          t: "p",
          text: `Delhi to Janki Chatti is about **420–450 km**, usually driven via the Delhi–Dehradun Expressway, Mussoorie and Barkot. From Janki Chatti the temple is a walk of about **6 km**, or a pony or palki ride. A comfortable round trip takes **3 to 4 days** and about 850–900 km of driving, roughly **${fareRange(KM.delhiYamunotri[0], KM.delhiYamunotri[1], RATE.sedan)}** in a sedan at ₹{{r:11}}/km before extras. Only need a drop? Our [Delhi to Yamunotri cab service](${OLD_CAB.yamunotri}) lists one-way fares from ${DELHI_DROP_FARE.yamunotri}.`,
        },
      ],
    },
    {
      h2: "Route from Delhi to Yamunotri",
      blocks: [
        {
          t: "stops",
          title: "Delhi → Janki Chatti",
          stops: [
            { name: "Delhi", km: "0 km", note: "Early start; Delhi–Dehradun Expressway (opened April 2026)." },
            { name: "Dehradun", km: "≈210–250 km", note: "About 2.5–3 hours on the expressway in normal traffic." },
            { name: "Mussoorie and Kempty Falls", km: "≈260–300 km", note: "The hill road starts; tea and breakfast stops." },
            { name: "Barkot", km: "≈350–390 km", note: "Night halt for most families; base for the Yamunotri walk." },
            { name: "Janki Chatti", km: "≈400–450 km", note: "Road head and parking; the walk to Yamunotri starts here." },
          ],
        },
        {
          t: "p",
          text: "The alternative is via Haridwar or Rishikesh, then Chamba and Dharasu to Barkot. It is longer but useful if the Mussoorie side is jammed on a holiday weekend. The driver chooses on the day.",
        },
      ],
    },
    {
      h2: "Suggested 4-Day Plan",
      blocks: [
        {
          t: "ol",
          items: [
            "**Day 1:** Delhi to Barkot (9–11 hours). With elders, stop the first night in Dehradun or Mussoorie instead.",
            "**Day 2:** Barkot to Janki Chatti (about 45 km), walk or ride to Yamunotri, darshan, back down to Barkot by evening.",
            "**Day 3:** Barkot to Dehradun or Rishikesh, with time at Kempty Falls or Mussoorie.",
            "**Day 4:** Back to Delhi on the expressway.",
          ],
        },
        {
          t: "p",
          text: "Fit travellers who leave Delhi at 4 am can make it a 3-day trip. If you also want Gangotri, continue from Barkot to Uttarkashi instead of returning: a two-Dham trip of about 6 days.",
        },
      ],
    },
    {
      h2: "At Janki Chatti: the Walk, Ponies and Palkis",
      blocks: [
        {
          t: "p",
          text: "The path from Janki Chatti is paved but steep in places. Most people take 3 to 4 hours up and a little less down. Ponies, palkis (carried chairs) and pithus (baskets carried by porters) are booked at the **prepaid counters**; rates are fixed by the Uttarkashi district administration, so pay at the counter, not to touts.",
        },
        {
          t: "p",
          text: "At the temple, pilgrims cook rice or potatoes tied in cloth in the **Surya Kund** hot spring and offer prayers at the **Divya Shila** before darshan. Start the walk early: afternoons can bring rain and the queue grows through the day. More about the Dham itself is on the [Yamunotri yatra taxi service](/yamunotri-yatra-taxi-service) page.",
        },
      ],
    },
    {
      h2: "Delhi to Yamunotri Taxi Fare",
      blocks: [
        estimateTable("delhiYamunotri", "Round trip Delhi–Janki Chatti–Delhi with the car waiting. Estimate = approximate km × per-km rate, rounded to ₹100; driver allowance, tolls, parking, Uttarakhand state tax and GST are extra."),
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "How far is Yamunotri from Delhi by road?",
      answer:
        "Delhi to Janki Chatti, the last point a car can reach, is about 420–450 km via Dehradun, Mussoorie and Barkot. The temple is about 6 km further on foot, pony or palki.",
    },
    {
      question: "How many days are needed for Yamunotri from Delhi?",
      answer:
        "Three days is possible with a very early start; four days is comfortable: Delhi to Barkot, Yamunotri darshan, Barkot to Dehradun or Rishikesh, then home.",
    },
    {
      question: "Can a taxi go up to the Yamunotri temple?",
      answer:
        "No. Vehicles stop at Janki Chatti. From there you walk about 6 km or hire a pony, palki or pithu at the prepaid counter.",
    },
    {
      question: "What is the taxi fare from Delhi to Yamunotri?",
      answer:
        "For a round trip of about 850–900 km with the car waiting, the km charge is roughly ₹{{k:9400}}–₹{{k:9900}} in a sedan, ₹{{k:11900}}–₹{{k:12600}} in an Ertiga and ₹{{k:13600}}–₹{{k:14400}} in an Innova Crysta, plus driver allowance, tolls, parking, state tax and GST.",
    },
    {
      question: "Is the Yamunotri walk difficult for elders?",
      answer:
        "The path is steep in parts. Elders usually take a palki or pony from Janki Chatti. Start early, carry water and a rain jacket, and rest at the halts on the way.",
    },
  ],
  related: ["yamunotri-yatra-taxi-service", "delhi-to-gangotri-taxi", "dehradun-to-char-dham-yatra-taxi", "char-dham-yatra-distance-guide", "char-dham-yatra-sedan-taxi"],
  conclusion:
    "A Delhi to Yamunotri taxi covers about 420–450 km each way via the expressway, Mussoorie and Barkot to Janki Chatti, where the 6 km walk to the temple begins. Plan 3 to 4 days with the car waiting, register for the yatra before you leave, and ask us for a quote with your dates.",
}

export const delhiToGangotri: CharDhamPage = {
  slug: "delhi-to-gangotri-taxi",
  group: "route",
  keyword: "Delhi to Gangotri Taxi",
  secondary: ["Delhi to Gangotri Cab", "Gangotri Taxi from Delhi", "Delhi to Uttarkashi Gangotri Taxi", "Gangotri Yatra from Delhi by Car"],
  label: "Delhi to Gangotri Taxi",
  metaTitle: "Delhi to Gangotri Taxi | Via Rishikesh & Uttarkashi by Car",
  metaDescription:
    "Delhi to Gangotri taxi via Rishikesh, Chamba and Uttarkashi, about 500 km. The car drives right to Gangotri town; 4-day round trip from ₹{{r:11}}/km.",
  h1: "Delhi to Gangotri Taxi",
  intro: [
    "Gangotri is the one Dham you can reach entirely by road: the car drives up the Bhagirathi valley to Gangotri town, a few minutes' walk from the temple. A **Delhi to Gangotri taxi** from Go India Cab makes it a relaxed 4-day trip, with a night in Uttarkashi on the way.",
  ],
  image: { src: ROAD, alt: "Mountain road in the Himalayas on the way to Gangotri" },
  facts: [
    ["Road head", "Gangotri town"],
    ["Delhi to Gangotri", "≈500 km"],
    ["Night halt", "Uttarkashi or Harsil"],
    ["Round trip", "4 days"],
  ],
  pickup: "Delhi",
  trip: "Gangotri only",
  itinerary: ["Delhi", "Rishikesh", "Uttarkashi", "Harsil", "Gangotri"],
  sections: [
    {
      h2: "Quick Answer: Delhi to Gangotri by Taxi",
      blocks: [
        {
          t: "p",
          text: `Delhi to Gangotri is about **500 km** via Rishikesh, Chamba and Uttarkashi, roughly 12 to 14 hours of driving, so it is split over two days. A round trip takes **4 days** and about 1,000–1,050 km: roughly **${fareRange(KM.delhiGangotri[0], KM.delhiGangotri[1], RATE.sedan)}** in a sedan or **${fareRange(KM.delhiGangotri[0], KM.delhiGangotri[1], RATE.crysta)}** in an Innova Crysta before extras. For a one-way drop, see our [Delhi to Gangotri cab service](${OLD_CAB.gangotri}) (from ${DELHI_DROP_FARE.gangotri}).`,
        },
      ],
    },
    {
      h2: "The Road to Gangotri",
      blocks: [
        {
          t: "stops",
          title: "Delhi → Gangotri",
          stops: [
            { name: "Delhi", km: "0 km", note: "Leave early; Haridwar or Dehradun by late morning." },
            { name: "Rishikesh", km: "≈240 km", note: "Last big town; lunch stop." },
            { name: "Chamba", km: "≈300 km", note: "Hill town above the Tehri lake area." },
            { name: "Uttarkashi", km: "≈400 km", note: "Night halt; Kashi Vishwanath temple in the evening." },
            { name: "Gangnani", km: "≈445 km", note: "Hot spring (Rishi Kund) by the road." },
            { name: "Harsil", km: "≈475 km", note: "Apple orchards and the Bhagirathi; quiet place to stay." },
            { name: "Gangotri", km: "≈500 km", note: "Car parks in town; short walk to the temple." },
          ],
        },
        {
          t: "note",
          text: "The stretch beyond Uttarkashi has known slide zones, especially in the monsoon. If police hold traffic, the driver waits for the road to open; build a spare half-day into a July–August trip.",
        },
      ],
    },
    {
      h2: "Suggested 4-Day Plan",
      blocks: [
        {
          t: "ol",
          items: [
            "**Day 1:** Delhi to Uttarkashi (10–12 hours). Families with elders can split it with a night in Rishikesh.",
            "**Day 2:** Uttarkashi to Gangotri (about 100 km, 3–4 hours), darshan, Surya Kund falls, back to Harsil or Uttarkashi.",
            "**Day 3:** Uttarkashi to Rishikesh or Haridwar.",
            "**Day 4:** Back to Delhi.",
          ],
        },
        {
          t: "p",
          text: "Adding Yamunotri? Go Delhi–Barkot–Yamunotri–Uttarkashi–Gangotri and back: the Do Dham of the western side, about 6 days. Our [Delhi to Yamunotri taxi](/delhi-to-yamunotri-taxi) page has the Barkot part of the route.",
        },
      ],
    },
    {
      h2: "What to See at Gangotri",
      blocks: [
        {
          t: "ul",
          items: [
            "**Gangotri temple** on the bank of the Bhagirathi, with the **Bhagirath Shila** where King Bhagirath is said to have meditated.",
            "**Surya Kund**, a waterfall a short walk from the temple.",
            "**Bhaironghati**, the Bhairon temple a few km before Gangotri, traditionally visited on the way.",
            "**Mukhba**, the village where the goddess is worshipped in winter, across the river near Harsil.",
            "**Gaumukh**, the glacier snout about 18 km on foot, needs a Gangotri National Park permit (limited to 150 a day) and a separate day or two.",
          ],
        },
        {
          t: "p",
          text: "More about the temple and Uttarkashi base on the [Gangotri yatra taxi service](/gangotri-yatra-taxi-service) page.",
        },
      ],
    },
    {
      h2: "Delhi to Gangotri Taxi Fare",
      blocks: [
        estimateTable("delhiGangotri", "Round trip Delhi–Gangotri–Delhi, about 1,000–1,050 km, with the car for the whole trip. Estimate = km × rate, rounded to ₹100; driver allowance, tolls, parking, Uttarakhand state tax and GST extra."),
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "How far is Gangotri from Delhi by car?",
      answer:
        "About 500 km via Rishikesh, Chamba and Uttarkashi, around 12 to 14 hours of driving. Most families break the journey at Uttarkashi, about 100 km before Gangotri.",
    },
    {
      question: "Does the taxi go all the way to Gangotri temple?",
      answer:
        "Yes. Gangotri is road-connected; the car parks in Gangotri town and the temple is a short walk away. There is no trek needed for darshan.",
    },
    {
      question: "How many days for Gangotri from Delhi?",
      answer:
        "Four days is comfortable: Delhi to Uttarkashi, Gangotri darshan, Uttarkashi to Rishikesh or Haridwar, and back to Delhi.",
    },
    {
      question: "Can we visit Gaumukh on the same trip?",
      answer:
        "Yes, with extra days. Gaumukh is about 18 km on foot from Gangotri and needs a permit from Gangotri National Park, which issues 150 a day. Plan two extra days; the car waits in Gangotri.",
    },
    {
      question: "What is the taxi fare for Delhi to Gangotri and back?",
      answer:
        "For about 1,000–1,050 km, the km charge is roughly ₹{{k:11000}}–₹{{k:11600}} in a sedan, ₹{{k:14000}}–₹{{k:14700}} in an Ertiga and ₹{{k:16000}}–₹{{k:16800}} in an Innova Crysta, plus driver allowance, tolls, parking, state tax and GST.",
    },
  ],
  related: ["gangotri-yatra-taxi-service", "delhi-to-yamunotri-taxi", "rishikesh-to-char-dham-yatra-taxi", "char-dham-yatra-route-map", "char-dham-yatra-ertiga-taxi"],
  conclusion:
    "Gangotri is about 500 km from Delhi and the car drives all the way to the temple town, so a 4-day round trip with a night in Uttarkashi is enough. Keep a spare half-day in the monsoon, register for the yatra, and send us your dates for a quote.",
}

export const delhiToKedarnath: CharDhamPage = {
  slug: "delhi-to-kedarnath-taxi",
  group: "route",
  keyword: "Delhi to Kedarnath Taxi",
  secondary: ["Kedarnath Taxi Booking from Delhi", "Delhi to Sonprayag Taxi", "Kedarnath Yatra from Delhi by Car", "Delhi to Kedarnath Cab Round Trip"],
  label: "Delhi to Kedarnath Taxi",
  metaTitle: "Delhi to Kedarnath Taxi | To Sonprayag, Car Waits for You",
  metaDescription:
    "Delhi to Kedarnath taxi to Sonprayag, about 450–470 km. The car waits while you trek or fly to the temple; 4–5 day round trip from ₹{{r:11}}/km.",
  h1: "Delhi to Kedarnath Taxi",
  intro: [
    "Kedarnath is the Dham most people want to reach first, and the one with the most planning: the last 16 km are on foot or by helicopter. A **Delhi to Kedarnath taxi** from Go India Cab takes you to Sonprayag or your helipad, waits while you complete the darshan, and drives you home.",
  ],
  image: { src: UK, alt: "Kedarnath temple with snow peaks, Badrinath and Haridwar in a Go India Cab Uttarakhand collage" },
  facts: [
    ["Taxi goes to", "Sonprayag / helipad"],
    ["Delhi to Sonprayag", "≈450–470 km"],
    ["Trek", "≈16 km from Gaurikund"],
    ["Round trip", "4–5 days"],
  ],
  pickup: "Delhi",
  trip: "Kedarnath only",
  itinerary: ["Delhi", "Rishikesh", "Rudraprayag", "Guptkashi", "Sonprayag", "Gaurikund", "Kedarnath"],
  sections: [
    {
      h2: "Quick Answer: Delhi to Kedarnath by Taxi",
      blocks: [
        {
          t: "p",
          text: `The taxi drives from Delhi to **Sonprayag**, about **450–470 km** via Rishikesh, Devprayag, Rudraprayag and Guptkashi. A local shuttle covers the next 5 km to Gaurikund, and the temple is a trek of about **16 km** from there, or a helicopter ride from Phata, Sersi or Guptkashi. A round trip takes **4 to 5 days** and about 900–1,000 km: roughly **${fareRange(KM.delhiKedarnath[0], KM.delhiKedarnath[1], RATE.sedan)}** in a sedan or **${fareRange(KM.delhiKedarnath[0], KM.delhiKedarnath[1], RATE.crysta)}** in an Innova Crysta, before extras.`,
        },
        KEDARNATH_NOTE,
      ],
    },
    {
      h2: "Route from Delhi to Sonprayag",
      blocks: [
        {
          t: "stops",
          title: "Delhi → Sonprayag",
          stops: [
            { name: "Delhi", km: "0 km", note: "Early start; Haridwar or Rishikesh by late morning." },
            { name: "Rishikesh", km: "≈240 km", note: "Common first-night halt for families." },
            { name: "Devprayag", km: "≈310 km", note: "Confluence of the Alaknanda and Bhagirathi." },
            { name: "Rudraprayag", km: "≈380 km", note: "The road turns up the Mandakini valley." },
            { name: "Guptkashi", km: "≈420–430 km", note: "Hotels, a helipad and the usual base." },
            { name: "Sonprayag", km: "≈450–470 km", note: "Parking for outside vehicles; shuttle to Gaurikund." },
          ],
        },
      ],
    },
    {
      h2: "Suggested 5-Day Plan",
      blocks: [
        {
          t: "ol",
          items: [
            "**Day 1:** Delhi to Rishikesh or Haridwar (5–7 hours). Evening Ganga Aarti.",
            "**Day 2:** Rishikesh to Guptkashi or Sitapur (about 180–200 km, 7–8 hours).",
            "**Day 3:** Early drive to Sonprayag, shuttle to Gaurikund, trek up. Night at Kedarnath.",
            "**Day 4:** Morning darshan, trek down, drive back to Guptkashi or Rudraprayag.",
            "**Day 5:** Drive to Delhi (long day), or break at Rishikesh and make it a 6-day trip.",
          ],
        },
        {
          t: "p",
          text: "With a helicopter ticket, day 3 becomes the flight up and down from your helipad, and you can do it in 4 days. Want to add Badrinath? It is about 190 km from Guptkashi: see [Delhi to Badrinath taxi](/delhi-to-badrinath-taxi) or plan a Do Dham trip of 6–7 days.",
        },
      ],
    },
    {
      h2: "Trek or Helicopter?",
      blocks: [
        {
          t: "table",
          head: ["", "Trek from Gaurikund", "Helicopter"],
          rows: [
            ["Start point", "Gaurikund (shuttle from Sonprayag)", "Phata, Sersi or Guptkashi helipad"],
            ["Time", "Usually 6–8 hours up", "A short flight each way, plus waiting"],
            ["Options", "On foot, pony, palki or pithu", "Booked only on IRCTC HeliYatra"],
            ["Taxi role", "Waits at Sonprayag or your hotel", "Drops you at the helipad and waits"],
          ],
        },
        {
          t: "p",
          text: "Helicopter seats sell out quickly and flights stop in bad weather, so book early and keep the trek as a fallback. More detail on the Kedarnath base towns, Triyuginarayan and the trek halts is on the [Kedarnath yatra taxi service](/kedarnath-yatra-taxi-service) page.",
        },
      ],
    },
    {
      h2: "Delhi to Kedarnath Taxi Fare",
      blocks: [
        estimateTable("delhiKedarnath", "Round trip Delhi–Sonprayag–Delhi, about 900–1,000 km, with the car waiting during the trek. Estimate = km × rate, rounded to ₹100; driver allowance, tolls, parking, Uttarakhand state tax and GST extra."),
        {
          t: "p",
          text: `Only need a one-way drop to Sonprayag or Guptkashi? Our [Delhi to Kedarnath cab service](${OLD_CAB.kedarnath}) lists fares from ${DELHI_DROP_FARE.kedarnath}.`,
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "Can a taxi go to Kedarnath temple?",
      answer:
        "No. Outside taxis stop at Sonprayag. A local shuttle runs about 5 km to Gaurikund, and the temple is a trek of about 16 km from there, or a helicopter flight from Phata, Sersi or Guptkashi.",
    },
    {
      question: "How far is Kedarnath from Delhi by road?",
      answer:
        "Delhi to Sonprayag is about 450–470 km via Rishikesh, Devprayag, Rudraprayag and Guptkashi. Add about 5 km by shuttle to Gaurikund and the 16 km trek.",
    },
    {
      question: "How many days for Kedarnath from Delhi by taxi?",
      answer:
        "Five days is comfortable: Delhi to Rishikesh, on to Guptkashi, trek up with a night at Kedarnath, trek down, and the drive back. With a helicopter ticket it can be done in four.",
    },
    {
      question: "Where does the driver wait during the Kedarnath trek?",
      answer:
        "At the Sonprayag parking or at your hotel in Sitapur or Guptkashi. You call the driver when you are coming down, and he meets you at Sonprayag.",
    },
    {
      question: "Do you book Kedarnath helicopter tickets?",
      answer:
        "No. Helicopter tickets are sold only on the IRCTC HeliYatra website, and you need your yatra registration to book. Send us your flight date and helipad and we plan the taxi around it.",
    },
    {
      question: "What is the taxi fare from Delhi to Kedarnath and back?",
      answer:
        "For about 900–1,000 km with the car waiting, the km charge is roughly ₹{{k:9900}}–₹{{k:11000}} in a sedan, ₹{{k:12600}}–₹{{k:14000}} in an Ertiga and ₹{{k:14400}}–₹{{k:16000}} in an Innova Crysta, plus driver allowance, tolls, parking, state tax and GST.",
    },
  ],
  related: ["kedarnath-yatra-taxi-service", "delhi-to-badrinath-taxi", "rishikesh-to-char-dham-yatra-taxi", "char-dham-yatra-innova-crysta-taxi", "best-time-for-char-dham-yatra"],
  conclusion:
    "A Delhi to Kedarnath taxi takes you about 450–470 km to Sonprayag or your helipad and waits while you complete the 16 km trek or the flight. Plan 4 to 5 days, register for the yatra, book any helicopter seat on IRCTC HeliYatra first, and send us your dates for a quote.",
}

export const delhiToBadrinath: CharDhamPage = {
  slug: "delhi-to-badrinath-taxi",
  group: "route",
  keyword: "Badrinath Taxi Service from Delhi",
  secondary: ["Delhi to Badrinath Taxi", "Delhi to Badrinath Cab Round Trip", "Badrinath Yatra from Delhi by Car", "Delhi to Badrinath by Road"],
  label: "Delhi to Badrinath Taxi",
  metaTitle: "Delhi to Badrinath Taxi | Via the Panch Prayag Road by Car",
  metaDescription:
    "Delhi to Badrinath taxi via Rishikesh, the Panch Prayag and Joshimath, about 530–540 km by road. 4–5 day round trip with Mana village, from ₹{{r:11}}/km.",
  h1: "Delhi to Badrinath Taxi",
  intro: [
    "Badrinath is reached by road all the way, along the Alaknanda through the five Prayags. A **Delhi to Badrinath taxi** from Go India Cab takes you into Badrinath town, a short walk from the temple, with time for Mana village and the return through Rishikesh.",
  ],
  image: { src: UK, alt: "Badrinath temple facade with Kedarnath and Haridwar in a Go India Cab Uttarakhand taxi collage" },
  facts: [
    ["Road head", "Badrinath town"],
    ["Delhi to Badrinath", "≈530–540 km"],
    ["Night halts", "Rishikesh, Joshimath"],
    ["Round trip", "4–5 days"],
  ],
  pickup: "Delhi",
  trip: "Badrinath only",
  itinerary: ["Delhi", "Rishikesh", "Devprayag", "Rudraprayag", "Karnaprayag", "Joshimath", "Badrinath", "Mana"],
  sections: [
    {
      h2: "Quick Answer: Delhi to Badrinath by Taxi",
      blocks: [
        {
          t: "p",
          text: `Delhi to Badrinath is about **530–540 km** via Rishikesh, Devprayag, Rudraprayag, Karnaprayag and Joshimath (Jyotirmath). The car reaches Badrinath town, so no trek is needed. A round trip takes **4 to 5 days** and about 1,050–1,100 km: roughly **${fareRange(KM.delhiBadrinath[0], KM.delhiBadrinath[1], RATE.sedan)}** in a sedan or **${fareRange(KM.delhiBadrinath[0], KM.delhiBadrinath[1], RATE.crysta)}** in an Innova Crysta, before extras. For a one-way drop see our [Delhi to Badrinath cab service](${OLD_CAB.badrinath}) (from ${DELHI_DROP_FARE.badrinath}).`,
        },
      ],
    },
    {
      h2: "The Panch Prayag Road to Badrinath",
      blocks: [
        {
          t: "p",
          text: "Beyond Rishikesh the road follows the Ganga and then the Alaknanda past five river confluences, the **Panch Prayag**. Each is a short stop for a dip or a photograph:",
        },
        {
          t: "table",
          head: ["Prayag", "Rivers that meet", "Approx. km from Delhi"],
          rows: [
            ["Devprayag", "Alaknanda and Bhagirathi (forming the Ganga)", "≈310"],
            ["Rudraprayag", "Alaknanda and Mandakini", "≈380"],
            ["Karnaprayag", "Alaknanda and Pindar", "≈410"],
            ["Nandprayag", "Alaknanda and Nandakini", "≈430"],
            ["Vishnuprayag", "Alaknanda and Dhauliganga, near Joshimath", "≈490"],
          ],
          caption: "Approximate km along the road; exact figures depend on your pickup point.",
        },
        {
          t: "p",
          text: "Joshimath (officially Jyotirmath) is the last large town. It has had land-subsidence problems since 2023, so follow the administration's advice on where to stay; Pipalkoti and Badrinath itself are alternatives for the night.",
        },
      ],
    },
    {
      h2: "Suggested 5-Day Plan",
      blocks: [
        {
          t: "ol",
          items: [
            "**Day 1:** Delhi to Rishikesh or Haridwar.",
            "**Day 2:** Rishikesh to Joshimath or Pipalkoti (about 250–260 km, 9–10 hours), with stops at Devprayag and Rudraprayag.",
            "**Day 3:** On to Badrinath (about 45 km), Tapt Kund and darshan, Mana village in the afternoon. Night in Badrinath.",
            "**Day 4:** Early darshan, drive back towards Rudraprayag or Srinagar.",
            "**Day 5:** Return to Delhi.",
          ],
        },
        {
          t: "p",
          text: "To add Kedarnath, go from Rishikesh to Guptkashi first, then cross to Badrinath via Chopta or Rudraprayag: the Do Dham trip, 6 to 7 days from Delhi. See [Delhi to Kedarnath taxi](/delhi-to-kedarnath-taxi).",
        },
      ],
    },
    {
      h2: "Around Badrinath",
      blocks: [
        {
          t: "ul",
          items: [
            "**Tapt Kund**, the hot spring below the temple where pilgrims bathe before darshan.",
            "**Brahma Kapal** on the Alaknanda bank, where pind daan rituals are performed.",
            "**Mana village**, about 3 km away, with Vyas Gufa, Ganesh Gufa and Bhim Pul.",
            "**Vasudhara falls**, a walk of a few km beyond Mana for fit travellers.",
            "**Govindghat**, on the way, the starting point for Hemkund Sahib and the Valley of Flowers treks.",
          ],
        },
        {
          t: "p",
          text: "More on the Dham and the base towns is on the [Badrinath yatra taxi service](/badrinath-yatra-taxi-service) page.",
        },
      ],
    },
    {
      h2: "Delhi to Badrinath Taxi Fare",
      blocks: [
        estimateTable("delhiBadrinath", "Round trip Delhi–Badrinath–Delhi, about 1,050–1,100 km including Mana. Estimate = km × rate, rounded to ₹100; driver allowance, tolls, parking, Uttarakhand state tax and GST extra."),
        REGISTRATION_NOTE,
        {
          t: "p",
          text: "Badrinath is also the easiest Dham for elders: there is no trek, and the car parks a short walk from the temple. Families travelling with grandparents usually pick the [Innova Crysta](/char-dham-yatra-innova-crysta-taxi) for the two long days between Delhi and Joshimath, and leave early each morning so the mountain stretches are covered in daylight.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How far is Badrinath from Delhi by road?",
      answer:
        "About 530–540 km via Rishikesh, Devprayag, Rudraprayag, Karnaprayag and Joshimath. It is usually driven over two days with a night in Rishikesh or Joshimath.",
    },
    {
      question: "Can we go to Badrinath by car?",
      answer:
        "Yes. Badrinath is connected by road and taxis drive into the town; the temple is a short walk from the parking. No trek is needed.",
    },
    {
      question: "How many days for a Delhi to Badrinath trip?",
      answer:
        "Four days at minimum, five for a comfortable pace with Mana village and a night in Badrinath. Add two days to include Kedarnath.",
    },
    {
      question: "What is the taxi fare from Delhi to Badrinath and back?",
      answer:
        "For about 1,050–1,100 km, the km charge is roughly ₹{{k:11600}}–₹{{k:12100}} in a sedan, ₹{{k:14700}}–₹{{k:15400}} in an Ertiga and ₹{{k:16800}}–₹{{k:17600}} in an Innova Crysta, plus driver allowance, tolls, parking, state tax and GST.",
    },
    {
      question: "Is Mana village included in the Badrinath taxi?",
      answer:
        "Yes, if you tell us when booking. Mana is about 3 km from Badrinath and the car can take you there and back; the extra km are small.",
    },
    {
      question: "Where should we stop for the night between Delhi and Badrinath?",
      answer:
        "Rishikesh or Haridwar on the first night, then Joshimath (Jyotirmath), Pipalkoti or Badrinath itself on the second. On the way back, Rudraprayag or Srinagar (Garhwal) breaks the drive.",
    },
  ],
  related: ["badrinath-yatra-taxi-service", "delhi-to-kedarnath-taxi", "haridwar-to-char-dham-yatra-taxi", "char-dham-yatra-route-map", "char-dham-yatra-innova-crysta-taxi"],
  conclusion:
    "A Delhi to Badrinath taxi drives about 530–540 km along the Panch Prayag road right into Badrinath town. Plan 4 to 5 days with a night at Rishikesh and one in Badrinath or Joshimath, add Mana village, and send us your dates for a quote.",
}

export const routePagesB: CharDhamPage[] = [delhiToYamunotri, delhiToGangotri, delhiToKedarnath, delhiToBadrinath]
