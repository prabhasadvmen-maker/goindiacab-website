import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, YAMUNA_TOLL, est, fareTable, range } from "./shared"
import { GT_IMG } from "./pillar"


/* ───────────────────────── 3 DAYS ───────────────────────── */
const days3: GTPage = {
  slug: "golden-triangle-3-days",
  group: "itinerary",
  keyword: "golden triangle tour 3 days by car",
  secondary: ["golden triangle 3 days itinerary", "delhi agra jaipur 3 days by car", "3 day golden triangle taxi"],
  label: "Golden Triangle 3 Days by Car",
  metaTitle: "Golden Triangle Tour 3 Days by Car | Day-wise Taxi Plan",
  metaDescription:
    "Golden Triangle tour 3 days by car: day-wise taxi plan for Delhi, Agra and Jaipur with distances, drive times, stops and fares. Private cab with Go India Cab.",
  h1: "Golden Triangle Tour 3 Days by Car",
  intro: [
    "A **3-day Golden Triangle by car** drives Delhi → Agra → Jaipur → Delhi in about 780–850 km, with nights in Agra and Jaipur. It is the shortest workable plan: you see the Taj Mahal, Agra Fort, Fatehpur Sikri and Jaipur's Amber Fort and old city, but Delhi sightseeing is limited to what fits around the drives.",
    `Go India Cab provides one private car and driver for all three days. A sedan works out at roughly ${range(780, 850, RATE.sedan)} for the km before extras.`,
  ],
  image: GT_IMG.agra,
  facts: [
    ["Total distance", "≈780–850 km"],
    ["Nights", "Agra, Jaipur"],
    ["Longest day", "Day 3: Jaipur → Delhi"],
    ["Pickup / drop", "Delhi hotel or airport"],
  ],
  form: { trip: "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Jaipur", "Delhi"],
  sections: [
    {
      h2: "Is 3 Days Enough for the Golden Triangle?",
      blocks: [
        {
          t: "p",
          text: "Yes, if your priority is the Taj Mahal and Jaipur and you are comfortable with two long driving days. Three days gives you one afternoon and one morning in Agra, a short evening plus a morning in Jaipur, and a drive back to Delhi in the afternoon. What gets cut is Delhi: plan to see it on an extra day before or after, or accept a brief stop on the way out.",
        },
        {
          t: "p",
          text: "If you can spare one more day, the [4-day Golden Triangle](/golden-triangle-4-days) adds a proper Delhi day and makes the trip noticeably more relaxed.",
        },
      ],
    },
    {
      h2: "3-Day Golden Triangle Itinerary by Taxi",
      blocks: [
        { t: "h3", text: "Day 1: Delhi to Agra (≈230 km, 3.5–4 h)" },
        {
          t: "p",
          text: `Pickup from your Delhi hotel, home or the airport at 6–7 AM. The car takes the Yamuna Expressway (about ₹${YAMUNA_TOLL} toll for a car) and reaches Agra by late morning. Check in, then visit Agra Fort after lunch and the Taj Mahal in the afternoon light. End the day at Mehtab Bagh across the river for the sunset view. Night in Agra.`,
        },
        { t: "h3", text: "Day 2: Agra to Jaipur via Fatehpur Sikri (≈240 km, 4.5–5 h + stops)" },
        {
          t: "p",
          text: "Optional sunrise visit to the Taj if you saw only the outside on Day 1. Leave Agra by 8–9 AM, spend about 1.5–2 hours at Fatehpur Sikri, have lunch on the highway near Mahuwa or Dausa and reach Jaipur by late afternoon. Evening at the Hawa Mahal and the old-city bazaars. Night in Jaipur.",
        },
        { t: "h3", text: "Day 3: Jaipur sightseeing and drive to Delhi (≈280 km, 5–6 h)" },
        {
          t: "p",
          text: "Start at Amber Fort when it opens, then City Palace and Jantar Mantar in the old city, with a photo stop at Jal Mahal on the way back from Amber. Leave Jaipur by 1–2 PM to reach Delhi by about 7–8 PM. For a late-night flight, the driver goes straight to Delhi Airport.",
        },
        TAJ_NOTE,
      ],
    },
    {
      h2: "Driving Distances and Times for 3 Days",
      blocks: [
        {
          t: "table",
          head: ["Day", "Route", "Approx. km", "Drive time"],
          rows: [
            ["1", "Delhi → Agra + Agra sightseeing", "260–280", "3.5–4 h + local"],
            ["2", "Agra → Fatehpur Sikri → Jaipur", "≈240", "4.5–5 h + stops"],
            ["3", "Jaipur sightseeing → Delhi", "320–340", "5–6 h + local"],
          ],
          caption: "Distances include local sightseeing in Agra and Jaipur. Total ≈780–850 km.",
        },
        {
          t: "p",
          text: "Day 3 is the long one. If that feels too much, see only Amber Fort and the Hawa Mahal on the last morning and leave Jaipur by noon, or move to the [4-day plan](/golden-triangle-4-days), which gives Delhi its own day.",
        },
      ],
    },
    {
      h2: "Running the 3-Day Plan in Reverse",
      blocks: [
        {
          t: "p",
          text: "If Day 1 of your trip falls on a Friday, start with Jaipur instead: Delhi → Jaipur on Day 1, Jaipur → Agra on Day 2 (Taj in the afternoon), and Agra → Delhi on Day 3 after a sunrise Taj visit. The Agra to Delhi drive is only 3.5–4 hours, which makes the final day lighter.",
        },
        {
          t: "p",
          text: `The legs are the same either way: see our [Delhi to Jaipur cab](${EXISTING.delhiJaipur.href}), the [Jaipur–Agra leg](/agra-to-jaipur-taxi) and the [taxi from Agra to Delhi](/agra-to-delhi-taxi) pages for route details.`,
        },
      ],
    },
    {
      h2: "Pickup and Drop for a 3-Day Trip",
      blocks: [
        {
          t: "ul",
          items: [
            "**Pickup:** any Delhi NCR hotel or home, New Delhi or Hazrat Nizamuddin railway station, or Delhi Airport (T1, T2, T3).",
            "**Drop:** back to the same place or a different one, such as your hotel on night three or the airport for an outbound flight.",
            "**Luggage:** stays in the car for the whole trip, so you can travel with full suitcases rather than overnight bags.",
          ],
        },
      ],
    },
    {
      h2: "Car and Fare for a 3-Day Golden Triangle",
      blocks: [
        fareTable(780, 850, "Estimate for ≈780–850 km over 3 days. Driver allowance for 2 nights, tolls, parking, state entry tax and GST are extra."),
        EXTRAS_NOTE,
        {
          t: "p",
          text: `Two travellers usually choose the [sedan](${VEHICLE.sedan.href}); families of five or six take the [Ertiga](${VEHICLE.ertiga.href}) or [Innova Crysta](${VEHICLE.crysta.href}), which is worth it on Day 3's long drive.`,
        },
      ],
    },
    {
      h2: "Tips for a Short Golden Triangle",
      blocks: [
        {
          t: "ul",
          items: [
            "Book Taj Mahal and Amber Fort tickets online the night before to save time at the gates.",
            "Keep each day's first stop fixed and treat the rest as optional; traffic in Agra and Jaipur is unpredictable.",
            "Carry snacks and water: highway meal stops can take 45 minutes at busy times.",
            "In December and January, fog can delay the 6 AM start from Delhi. A 7–8 AM departure is safer.",
          ],
        },
      ],
    },
    {
      h2: "What a 3-Day Plan Leaves Out",
      blocks: [
        { t: "p", text: "Three days is enough for the headline sights, but it is honest to know what does not fit:" },
        { t: "ul", items: ["**Delhi sightseeing:** at most a quick stop at India Gate or Humayun's Tomb on the way out. Old Delhi needs half a day on its own.", "**Abhaneri stepwell:** possible on Day 2, but it pushes your arrival in Jaipur to after dark.", "**A second visit to the Taj:** you choose either the afternoon on Day 1 or sunrise on Day 2, rarely both with enough rest.", "**Free time in Jaipur:** the evening of Day 2 is your only unscheduled time."] },
        { t: "p", text: "If any of these matter to you, the [4-day](/golden-triangle-4-days) or [5-day](/golden-triangle-5-days) plan costs only the extra local km and driver allowance for the additional nights." },
      ],
    },
  ],
  faqs: [
    { question: "Can you do the Golden Triangle in 3 days by car?", answer: "Yes. It covers about 780–850 km with nights in Agra and Jaipur. Delhi sightseeing is limited, so add a day if Delhi matters to you." },
    { question: "What is the 3-day Golden Triangle taxi fare?", answer: `About ${range(780, 850, RATE.sedan)} in a sedan and ${range(780, 850, RATE.crysta)} in an Innova Crysta for the km, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "Which day is the longest drive?", answer: "Day 3, when you see Jaipur in the morning and drive about 280 km back to Delhi, roughly 5–6 hours." },
    { question: "Can the trip start from Delhi Airport?", answer: "Yes. The driver can collect you from any terminal and head straight to Agra; see the [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page." },
    { question: "What if our Agra day falls on a Friday?", answer: "Run the circuit in reverse (Delhi → Jaipur → Agra → Delhi) so you reach the Taj Mahal on another day." },
    { question: "Is a 3-day trip good for elderly travellers?", answer: "It is tiring because of two long days. For elders, the 5-day plan with two nights in Jaipur is more comfortable." },
  ],
  related: [EXISTING.delhiAgra.slug, "agra-to-jaipur-taxi", "jaipur-to-delhi-taxi", "agra-to-delhi-taxi", "golden-triangle-4-days", "golden-triangle-sedan-taxi"],
  conclusion:
    "Three days by car is the fastest way to see the Golden Triangle's highlights: the Taj Mahal, Fatehpur Sikri and Jaipur, with one car and driver from Delhi and back. Expect two long driving days and little time in Delhi. Send us your start date and pickup point for a written quote.",
}

/* ───────────────────────── 4 DAYS ───────────────────────── */
const days4: GTPage = {
  slug: "golden-triangle-4-days",
  group: "itinerary",
  keyword: "golden triangle tour 4 days by car",
  secondary: ["golden triangle 4 days itinerary", "delhi agra jaipur 4 days", "4 day golden triangle taxi"],
  label: "Golden Triangle 4 Days by Car",
  metaTitle: "Golden Triangle Tour 4 Days by Car | Delhi, Agra, Jaipur",
  metaDescription:
    "Golden Triangle tour 4 days by car: a day-wise plan with Delhi sightseeing, Agra, Fatehpur Sikri and Jaipur, plus km, drive times and taxi fares.",
  h1: "Golden Triangle Tour 4 Days by Car",
  intro: [
    "A **4-day Golden Triangle by car** gives one day each to Delhi, Agra and Jaipur and a final drive back to Delhi, about 820–900 km in total. It is the most popular length because no day is overloaded and you still see all the major sights.",
    "Go India Cab provides one private car and driver from the first pickup to the last drop, with the route below as a starting point that you can change day by day.",
  ],
  image: GT_IMG.delhi,
  facts: [
    ["Total distance", "≈820–900 km"],
    ["Nights", "Delhi, Agra, Jaipur"],
    ["Direction", "Clockwise or anticlockwise"],
    ["Pickup / drop", "Delhi hotel or airport"],
  ],
  form: { trip: "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Jaipur", "Delhi"],
  sections: [
    {
      h2: "The 4-Day Golden Triangle in One Paragraph",
      blocks: [
        {
          t: "p",
          text: "Day 1 is Delhi sightseeing by car. Day 2 drives 230 km to Agra for the Taj Mahal and Agra Fort. Day 3 continues 240 km to Jaipur with a stop at Fatehpur Sikri. Day 4 covers Amber Fort and Jaipur's old city before the 270–290 km drive back to Delhi or the airport. The same car and driver stay with you throughout.",
        },
      ],
    },
    {
      h2: "Day-wise 4-Day Golden Triangle Itinerary",
      blocks: [
        { t: "h3", text: "Day 1: Delhi sightseeing (≈60–80 km in the city)" },
        {
          t: "p",
          text: "Morning in Old Delhi: Red Fort (now open every day), Jama Masjid and a walk or rickshaw ride through Chandni Chowk. Afternoon in New Delhi: India Gate, Humayun's Tomb and Qutub Minar, or the Lotus Temple and Akshardham if you prefer. The car waits at each stop. Night in Delhi.",
        },
        { t: "h3", text: "Day 2: Delhi to Agra (≈230 km, 3.5–4 h)" },
        {
          t: "p",
          text: "Leave at 7 AM on the Yamuna Expressway and reach Agra by about 11 AM. Taj Mahal first, then lunch and Agra Fort. Late afternoon at the Itimad-ud-Daulah tomb or Mehtab Bagh for the Taj at sunset. Night in Agra.",
        },
        { t: "h3", text: "Day 3: Agra to Jaipur via Fatehpur Sikri (≈240 km, 4.5–5 h + stops)" },
        {
          t: "p",
          text: "Leave Agra at 8–9 AM. Fatehpur Sikri is about 40 km out; allow 1.5–2 hours. Lunch on NH-21, then on to Jaipur by mid to late afternoon. Evening at the Hawa Mahal and the bazaars of the pink city. Night in Jaipur.",
        },
        { t: "h3", text: "Day 4: Jaipur sightseeing and return to Delhi (≈280 km, 5–6 h)" },
        {
          t: "p",
          text: "Amber Fort at opening time, Jal Mahal photo stop, then City Palace and Jantar Mantar. Leave Jaipur by 1–2 PM for Delhi, arriving early evening. For an international flight that night, the car goes straight to the airport.",
        },
      ],
    },
    {
      h2: "Km and Drive Time per Day",
      blocks: [
        {
          t: "table",
          head: ["Day", "Route", "Approx. km", "Time in the car"],
          rows: [
            ["1", "Delhi local", "60–80", "2–3 h (spread through the day)"],
            ["2", "Delhi → Agra + local", "260–280", "4–4.5 h"],
            ["3", "Agra → Fatehpur Sikri → Jaipur", "≈240", "4.5–5 h"],
            ["4", "Jaipur local → Delhi", "320–340", "6–7 h"],
          ],
          caption: "Total ≈820–900 km, depending on hotels and stops.",
        },
        { t: "map", title: "Delhi – Agra – Jaipur loop for a 4-day trip", origin: "New Delhi", via: "Agra", destination: "Jaipur" },
      ],
    },
    {
      h2: "Clockwise or Anticlockwise?",
      blocks: [
        {
          t: "table",
          head: [" ", "Clockwise (Delhi → Agra → Jaipur)", "Anticlockwise (Delhi → Jaipur → Agra)"],
          rows: [
            ["Last drive", "Jaipur → Delhi, 5–6 h", "Agra → Delhi, 3.5–4 h"],
            ["Good when", "Agra day is not a Friday", "You need to keep Agra off a Friday, or want a shorter last day"],
            ["Final morning", "Amber Fort", "Sunrise at the Taj Mahal"],
          ],
        },
        {
          t: "p",
          text: `Both directions use the same legs: the [cab from Delhi to Agra](${EXISTING.delhiAgra.href}), [Agra to Jaipur taxi](/agra-to-jaipur-taxi) and [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi), or for the reverse, [Delhi to Jaipur](${EXISTING.delhiJaipur.href}) and the [drive from Agra back to Delhi](/agra-to-delhi-taxi).`,
        },
        TAJ_NOTE,
      ],
    },
    {
      h2: "Pickup, Drop and Hotels",
      blocks: [
        {
          t: "p",
          text: "Pickup on Day 1 is from your Delhi hotel or home, or from the airport if you land that morning. Each evening the driver drops you at your hotel and confirms the next morning's start time. You book the hotels; the driver only needs the address. On Day 4 the drop can be your Delhi hotel, a railway station or any airport terminal.",
        },
      ],
    },
    {
      h2: "4-Day Golden Triangle Taxi Fare",
      blocks: [
        fareTable(820, 900, "Estimate for ≈820–900 km over 4 days. Driver allowance for 3 nights, tolls, parking, state entry tax and GST are extra."),
        EXTRAS_NOTE,
        {
          t: "p",
          text: `Choosing a car: a [sedan](${VEHICLE.sedan.href}) is right for two to three people, the [Ertiga](${VEHICLE.ertiga.href}) for families of four to six, and the [Innova Crysta](${VEHICLE.crysta.href}) when comfort on Day 4's long drive matters most.`,
        },
      ],
    },
    {
      h2: "Optional Changes to the 4-Day Plan",
      blocks: [
        {
          t: "ul",
          items: [
            "**Skip Delhi sightseeing** if you have seen it before, and start the trip on Day 2. The fare drops by the local km.",
            "**Swap Fatehpur Sikri for Abhaneri**: the Chand Baori stepwell is about 8 km off the highway before Jaipur.",
            "**End in Agra or Jaipur**: if you are flying out from Jaipur, the last drive is not needed and the fare reduces.",
            "**Add a fifth day** for two nights in Jaipur with the [5-day plan](/golden-triangle-5-days).",
          ],
        },
      ],
    },
    {
      h2: "Where to Stay for Easy Pickups",
      blocks: [
        { t: "p", text: "You book your own hotels. Choosing them in these areas keeps the daily drives short and the morning starts quick:" },
        { t: "table", head: ["City", "Convenient areas", "Why"], rows: [["Delhi", "Connaught Place, Karol Bagh, Aerocity", "Central for sightseeing; Aerocity is next to the airport for the first or last night"], ["Agra", "Taj Ganj, Fatehabad Road", "Close to the Taj's East Gate and Shilpgram parking, so sunrise visits are easy"], ["Jaipur", "C-Scheme, MI Road, Bani Park, Amer Road", "Short drives to the old city; Amer Road hotels are closest to Amber Fort"]] },
        { t: "p", text: "Send us the hotel names when you book. The driver checks the location the night before and confirms how long the morning drive will take." },
      ],
    },
  ],
  faqs: [
    { question: "Is 4 days enough for Delhi, Agra and Jaipur?", answer: "Yes. Four days gives one full day in each city and a final drive back to Delhi, which is why it is the most booked plan." },
    { question: "How many km is a 4-day Golden Triangle?", answer: "About 820–900 km including local sightseeing in each city." },
    { question: "What does a 4-day Golden Triangle taxi cost?", answer: `Roughly ${range(820, 900, RATE.sedan)} in a sedan, ${range(820, 900, RATE.ertiga)} in an Ertiga and ${range(820, 900, RATE.crysta)} in an Innova Crysta for the km, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "Which direction is better for 4 days?", answer: "Clockwise if your Agra day is not a Friday. Anticlockwise gives a shorter final drive and a sunrise Taj visit on the last morning." },
    { question: "Can we change the plan during the trip?", answer: "Yes. Tell the driver and the booking team; the fare is adjusted to the km actually driven." },
    { question: "Does the driver stay with us overnight?", answer: "The driver stays in the same city and arranges their own accommodation, which the driver allowance covers." },
  ],
  related: ["golden-triangle-3-days", "golden-triangle-5-days", EXISTING.delhiAgra.slug, "agra-to-jaipur-taxi", "jaipur-to-delhi-taxi", "golden-triangle-ertiga-taxi"],
  conclusion:
    "Four days by car is the best balance for most travellers: Delhi, Agra and Jaipur each get a full day, and Fatehpur Sikri fits on the way. Choose clockwise or anticlockwise around your Agra day, pick the car for your group, and send us the dates for a written quote.",
}

/* ───────────────────────── 5 DAYS ───────────────────────── */
const days5: GTPage = {
  slug: "golden-triangle-5-days",
  group: "itinerary",
  keyword: "golden triangle tour 5 days by car",
  secondary: ["golden triangle 5 days itinerary", "5 day golden triangle taxi", "delhi agra jaipur 5 days by car"],
  label: "Golden Triangle 5 Days by Car",
  metaTitle: "Golden Triangle Tour 5 Days by Car | 2 Nights in Jaipur",
  metaDescription:
    "Golden Triangle tour 5 days by car with two nights in Jaipur: day-wise plan, Fatehpur Sikri stop, km, drive times, car options and taxi fare estimates.",
  h1: "Golden Triangle Tour 5 Days by Car",
  intro: [
    "A **5-day Golden Triangle by car** adds a second night in Jaipur to the classic route, for about 880–960 km in total. You get a full day in Delhi, an unhurried Agra, Fatehpur Sikri on the way to Rajasthan and a whole day in Jaipur before the drive back.",
    "It suits families, elders and anyone who wants evenings free rather than spent in the car. One Go India Cab car and driver stay with you for all five days.",
  ],
  image: GT_IMG.jaipur,
  facts: [
    ["Total distance", "≈880–960 km"],
    ["Nights", "Delhi, Agra, Jaipur ×2"],
    ["Longest drive", "≈280 km (Jaipur → Delhi)"],
    ["Pickup / drop", "Delhi hotel or airport"],
  ],
  form: { trip: "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Jaipur", "Amber Fort", "Delhi"],
  sections: [
    {
      h2: "Why Choose 5 Days for the Golden Triangle",
      blocks: [
        {
          t: "p",
          text: "The extra day goes to Jaipur, which has the most to see and the most spread-out sights. With two nights there you can see Amber Fort in the cool of the morning, rest in the afternoon and go up to Nahargarh for the evening view, instead of rushing Amber and driving to Delhi on the same day. No single day has more than about five hours of driving.",
        },
      ],
    },
    {
      h2: "5-Day Golden Triangle Itinerary by Car",
      blocks: [
        { t: "h3", text: "Day 1: Delhi sightseeing" },
        {
          t: "p",
          text: "Pickup from your hotel. Old Delhi in the morning (Red Fort, Jama Masjid, Chandni Chowk), New Delhi in the afternoon (Humayun's Tomb, India Gate, Qutub Minar). Night in Delhi.",
        },
        { t: "h3", text: "Day 2: Delhi to Agra (≈230 km)" },
        {
          t: "p",
          text: "A relaxed 8 AM start on the Yamuna Expressway. Afternoon at the Taj Mahal and Agra Fort; sunset from Mehtab Bagh. Night in Agra.",
        },
        { t: "h3", text: "Day 3: Agra to Jaipur via Fatehpur Sikri (≈240 km)" },
        {
          t: "p",
          text: "Optional sunrise at the Taj, breakfast, then Fatehpur Sikri on the way out of Agra. Lunch on the highway and arrival in Jaipur by late afternoon. Free evening. Night in Jaipur.",
        },
        { t: "h3", text: "Day 4: Jaipur full day (≈50–60 km in and around the city)" },
        {
          t: "p",
          text: "Amber Fort at opening, Jal Mahal on the way back, lunch, then City Palace, Jantar Mantar and the Hawa Mahal. In the evening drive up to Nahargarh Fort for the view over the city. Night in Jaipur.",
        },
        { t: "h3", text: "Day 5: Jaipur to Delhi (≈270–290 km)" },
        {
          t: "p",
          text: "A late breakfast and some shopping in Jaipur, then the drive to Delhi on NH-48 or the expressway route. Drop at your Delhi hotel or the airport.",
        },
        TAJ_NOTE,
      ],
    },
    {
      h2: "Distances and Drive Times, Day by Day",
      blocks: [
        {
          t: "table",
          head: ["Day", "Route", "Approx. km", "Driving"],
          rows: [
            ["1", "Delhi local", "60–80", "2–3 h in short hops"],
            ["2", "Delhi → Agra + local", "250–270", "≈4 h"],
            ["3", "Agra → Fatehpur Sikri → Jaipur", "≈240", "4.5–5 h"],
            ["4", "Jaipur local", "50–60", "1.5–2 h in short hops"],
            ["5", "Jaipur → Delhi", "270–290", "4.5–6 h"],
          ],
          caption: "Total ≈880–960 km depending on hotels, routes and extra stops.",
        },
      ],
    },
    {
      h2: "Travelling with Family or Elders",
      blocks: [
        {
          t: "ul",
          items: [
            "Ask for a car with space to recline: the [Innova Crysta](" + VEHICLE.crysta.href + ") has the most legroom on long days.",
            "At Amber Fort, jeeps run from the base up to the fort for those who would rather not walk the ramp.",
            "At the Taj Mahal, electric buses and golf carts run from the parking to the gate, so the walk is short.",
            "Plan the afternoon of Day 4 as rest time in Jaipur; the heat from April to June makes midday sightseeing hard.",
          ],
        },
      ],
    },
    {
      h2: "Car Options and 5-Day Fare",
      blocks: [
        fareTable(880, 960, "Estimate for ≈880–960 km over 5 days. Driver allowance for 4 nights, tolls, parking, state entry tax and GST are extra."),
        EXTRAS_NOTE,
      ],
    },
    {
      h2: "Pickup and Drop Points",
      blocks: [
        {
          t: "p",
          text: "The trip starts from any Delhi NCR address or Delhi Airport. If you would rather fly out of Jaipur at the end, the car can drop you at Jaipur Airport on Day 5 instead; tell us when booking so the quote is worked out for that plan.",
        },
        {
          t: "p",
          text: `Need only part of the route? Book the [Delhi to Agra cab](${EXISTING.delhiAgra.href}), an [Agra to Jaipur one way cab](/agra-to-jaipur-taxi) or a [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) individually.`,
        },
      ],
    },
    {
      h2: "Best Time of Day at Each Sight",
      blocks: [
        { t: "p", text: "The extra day in a 5-day plan is most useful if you visit each place at its best hour. A rough guide:" },
        { t: "table", head: ["Sight", "Best time", "Why"], rows: [["Taj Mahal", "Sunrise or late afternoon", "Softer light, cooler air and smaller crowds than midday"], ["Mehtab Bagh", "Sunset", "View of the Taj across the Yamuna as the light changes"], ["Amber Fort", "At opening", "Before the heat and the tour-bus crowds"], ["Hawa Mahal", "Morning", "The façade faces east and catches the early sun"], ["Nahargarh Fort", "Late afternoon to sunset", "Evening view over the whole of Jaipur"], ["Chandni Chowk", "Late morning", "Shops are open but lanes are not yet at their busiest"]] },
        { t: "p", text: "Your driver plans the start times around these. On the two Jaipur nights you can also leave an evening free to wander the bazaars on foot." },
      ],
    },
  ],
  faqs: [
    { question: "Is the 5-day plan good for a family with children?", answer: "Yes. No day has more than about six hours in the car, and the second night in Jaipur leaves an afternoon free to rest." },
    { question: "What is the best 5-day Golden Triangle itinerary?", answer: "Delhi day, drive to Agra, Agra to Jaipur via Fatehpur Sikri, a full day in Jaipur, then back to Delhi. It keeps every drive under about five to six hours." },
    { question: "How much is a 5-day Golden Triangle by car?", answer: `About ${range(880, 960, RATE.sedan)} in a sedan and ${range(880, 960, RATE.crysta)} in an Innova Crysta for the km, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "Why spend two nights in Jaipur?", answer: "Jaipur's sights are spread out and Amber Fort is best in the morning. Two nights let you see them without rushing and without a long drive on the same day." },
    { question: "Can we end the trip in Jaipur?", answer: "Yes. The car can drop you at Jaipur Airport or Jaipur Junction on Day 5, and the quote is adjusted for the shorter distance." },
    { question: "Can we add Abhaneri to the 5-day trip?", answer: "Yes. The Chand Baori stepwell is about 8 km off the Agra–Jaipur highway; it adds roughly an hour on Day 3." },
  ],
  related: ["golden-triangle-4-days", "golden-triangle-6-days", "agra-to-jaipur-taxi", EXISTING.delhiJaipur.slug, "jaipur-to-delhi-taxi", "golden-triangle-innova-crysta-taxi"],
  conclusion:
    "Five days by car gives the Golden Triangle room to breathe, with two nights in Jaipur and no rushed mornings. It is the plan we suggest most often for families and elders. Share your dates and group size, and we send a written quote for the car you choose.",
}

/* ───────────────────────── 6 DAYS ───────────────────────── */
const days6: GTPage = {
  slug: "golden-triangle-6-days",
  group: "itinerary",
  keyword: "golden triangle tour 6 days by car",
  secondary: ["golden triangle 6 days itinerary", "6 day golden triangle taxi", "slow golden triangle by car"],
  label: "Golden Triangle 6 Days by Car",
  metaTitle: "Golden Triangle Tour 6 Days by Car | Unhurried Taxi Plan",
  metaDescription:
    "Golden Triangle tour 6 days by car: airport arrival, two Delhi days, Agra, Fatehpur Sikri, Abhaneri and two Jaipur nights. Day-wise km, times and fares.",
  h1: "Golden Triangle Tour 6 Days by Car",
  intro: [
    "A **6-day Golden Triangle by car** is the unhurried version: an arrival day in Delhi, a full Delhi sightseeing day, Agra, a scenic drive to Jaipur via Fatehpur Sikri and the Abhaneri stepwell, a full Jaipur day and the return to Delhi Airport. It covers about 950–1,050 km.",
    "It is designed for international arrivals and anyone recovering from a long flight: the first day is light and the last day ends at the departures gate.",
  ],
  image: GT_IMG.rajasthan,
  facts: [
    ["Total distance", "≈950–1,050 km"],
    ["Nights", "Delhi ×2, Agra, Jaipur ×2"],
    ["Extra stops", "Fatehpur Sikri, Abhaneri"],
    ["Pickup / drop", "Delhi Airport"],
  ],
  form: { trip: "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi Airport", drop: "Delhi Airport", flight: true },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Abhaneri", "Jaipur", "Delhi"],
  sections: [
    {
      h2: "Who the 6-Day Golden Triangle Is For",
      blocks: [
        {
          t: "p",
          text: "Six days suits travellers who land from a long-haul flight, families with children or elders, and photographers who want the Taj and Amber Fort in good light without compromise. There is time for both Fatehpur Sikri and the Chand Baori stepwell at Abhaneri, and Delhi gets two half-days instead of one rushed one.",
        },
      ],
    },
    {
      h2: "6-Day Golden Triangle Itinerary by Taxi",
      blocks: [
        { t: "h3", text: "Day 1: Arrive at Delhi Airport" },
        {
          t: "p",
          text: "The driver tracks your flight and meets you after you exit arrivals. Transfer to your Delhi hotel (about 15–25 km). If you land in the morning and feel fresh, an afternoon visit to Humayun's Tomb or India Gate fits easily. Night in Delhi.",
        },
        { t: "h3", text: "Day 2: Delhi full day" },
        {
          t: "p",
          text: "Old Delhi in the morning: Red Fort, Jama Masjid and Chandni Chowk. New Delhi after lunch: Qutub Minar, the Lotus Temple and Akshardham (closed on Mondays; check the day before). Night in Delhi.",
        },
        { t: "h3", text: "Day 3: Delhi to Agra (≈230 km)" },
        {
          t: "p",
          text: "Mid-morning start on the Yamuna Expressway. Afternoon at Agra Fort and the Itimad-ud-Daulah tomb, sunset from Mehtab Bagh. Night in Agra.",
        },
        { t: "h3", text: "Day 4: Taj at sunrise, then Fatehpur Sikri and Abhaneri to Jaipur (≈250 km)" },
        {
          t: "p",
          text: "Taj Mahal at sunrise, breakfast, and leave Agra by 9:30 AM. Fatehpur Sikri at about 10:30, lunch near Mahuwa, Chand Baori at Abhaneri in the afternoon, Jaipur by early evening. Night in Jaipur.",
        },
        { t: "h3", text: "Day 5: Jaipur full day" },
        {
          t: "p",
          text: "Amber Fort in the morning, Jal Mahal, City Palace, Jantar Mantar and the Hawa Mahal. Evening at Nahargarh. Night in Jaipur.",
        },
        { t: "h3", text: "Day 6: Jaipur to Delhi Airport (≈265–285 km)" },
        {
          t: "p",
          text: "Free morning for shopping, then the drive to Delhi Airport, timed to your flight with a buffer for traffic. For a late-night international departure, leaving Jaipur around 2–3 PM is comfortable.",
        },
        TAJ_NOTE,
      ],
    },
    {
      h2: "Day-by-Day Distances",
      blocks: [
        {
          t: "table",
          head: ["Day", "Route", "Approx. km"],
          rows: [
            ["1", "Delhi Airport → hotel (+ optional sightseeing)", "20–50"],
            ["2", "Delhi full day", "60–80"],
            ["3", "Delhi → Agra + local", "250–270"],
            ["4", "Agra → Fatehpur Sikri → Abhaneri → Jaipur", "≈250–260"],
            ["5", "Jaipur full day", "50–60"],
            ["6", "Jaipur → Delhi Airport", "265–285"],
          ],
          caption: "Total ≈950–1,050 km.",
        },
        { t: "map", title: "Agra to Jaipur via Fatehpur Sikri and Abhaneri", origin: "Agra", via: "Abhaneri, Rajasthan", destination: "Jaipur" },
      ],
    },
    {
      h2: "Fare and Car for 6 Days",
      blocks: [
        fareTable(950, 1050, "Estimate for ≈950–1,050 km over 6 days. Driver allowance for 5 nights, tolls, airport parking, state entry tax and GST are extra."),
        EXTRAS_NOTE,
        {
          t: "p",
          text: `With two large suitcases per person, a couple fits a [sedan](${VEHICLE.sedan.href}); three or four adults with full luggage need an [Ertiga](${VEHICLE.ertiga.href}) or [Innova Crysta](${VEHICLE.crysta.href}).`,
        },
      ],
    },
    {
      h2: "Add-ons That Fit a 6-Day Trip",
      blocks: [
        {
          t: "ul",
          items: [
            "**Mathura and Vrindavan**: on the Yamuna Expressway route before Agra; adds half a day on Day 3.",
            "**Keoladeo National Park, Bharatpur**: the bird sanctuary is about 55–60 km from Agra on the Jaipur road; best in winter.",
            "**Fly home from Jaipur**: if your onward flight is from Jaipur, the car drops you at Jaipur Airport on Day 6.",
          ],
        },
        {
          t: "p",
          text: `For one-leg transfers, see the [Delhi Airport to Agra taxi](${EXISTING.airportAgra.href}), [Delhi to Agra cab](${EXISTING.delhiAgra.href}), [Agra to Jaipur taxi](/agra-to-jaipur-taxi) and [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) pages.`,
        },
      ],
    },
    {
      h2: "Pacing the Trip After a Long-Haul Flight",
      blocks: [
        { t: "p", text: "The first two days of this plan are deliberately light, because most visitors arrive tired. How Day 1 works depends on when you land:" },
        { t: "table", head: ["You land", "Day 1 plan"], rows: [["Early morning (5–9 AM)", "Hotel transfer, rest, and an easy afternoon at Humayun's Tomb or India Gate"], ["Afternoon", "Straight to the hotel; dinner nearby; sightseeing starts on Day 2"], ["Late night", "Transfer to an Aerocity or Delhi hotel; the trip effectively starts on Day 2, so consider adding a day"]] },
        { t: "ul", items: ["Keep Day 2 flexible: if you are still jet-lagged, do Old Delhi in the morning and rest in the afternoon.", "Drink plenty of water and avoid long midday walks in the first two days, especially from April to June.", "The drive days start no earlier than 8–9 AM in this plan, apart from the optional Taj sunrise on Day 4."] },
      ],
    },
  ],
  faqs: [
    { question: "What if our flight lands late at night?", answer: "The driver still meets you at arrivals and takes you to your hotel. Sightseeing then starts on Day 2; many visitors add one extra day so nothing is rushed." },
    { question: "What does a 6-day Golden Triangle include?", answer: "An airport pickup, two Delhi days, Agra, Fatehpur Sikri, the Abhaneri stepwell, two nights in Jaipur and a drop at Delhi Airport, all with one car and driver." },
    { question: "How many km is the 6-day plan?", answer: "About 950–1,050 km including the airport transfers and local sightseeing." },
    { question: "What is the 6-day Golden Triangle taxi fare?", answer: `Roughly ${range(950, 1050, RATE.sedan)} in a sedan and ${range(950, 1050, RATE.crysta)} in an Innova Crysta for the km, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "Can the driver meet us at Delhi Airport?", answer: "Yes. Share your flight number; the driver tracks the flight and contacts you once you are out of the arrivals hall." },
    { question: "Can we add Mathura or Vrindavan?", answer: "Yes. Both are near the Yamuna Expressway before Agra and fit into Day 3 with an earlier start." },
  ],
  related: ["golden-triangle-5-days", "golden-triangle-airport-transfer", "golden-triangle-taxi-for-foreign-tourists", "agra-to-jaipur-taxi", "jaipur-to-delhi-taxi", EXISTING.delhiAgra.slug],
  conclusion:
    "Six days by car is the Golden Triangle without compromises: airport to airport, two days in Delhi, a sunrise Taj, Fatehpur Sikri and Abhaneri on the way to Jaipur, and a full Jaipur day. Send us your flight details and dates for a written quote with every extra listed.",
}

export const itineraryPages: GTPage[] = [days3, days4, days5, days6]
