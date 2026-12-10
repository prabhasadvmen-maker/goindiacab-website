import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, YAMUNA_TOLL, est, fareTable } from "./shared"
import { GT_IMG } from "./pillar"

/* ───────────────────────── AGRA TO JAIPUR ───────────────────────── */
const agraToJaipur: GTPage = {
  slug: "agra-to-jaipur-taxi",
  group: "route",
  keyword: "agra to jaipur taxi",
  secondary: ["agra to jaipur cab", "agra to jaipur private taxi", "agra to jaipur one way cab"],
  label: "Agra to Jaipur Taxi",
  metaTitle: "Agra to Jaipur Taxi | One Way Cab via Fatehpur Sikri",
  metaDescription:
    "Agra to Jaipur taxi by Go India Cab: about 240 km, 4.5–5 hours on NH-21. Private one way cab from your Agra hotel with stops at Fatehpur Sikri and Abhaneri.",
  h1: "Agra to Jaipur Taxi",
  intro: [
    "An **Agra to Jaipur taxi** covers about 240 km on NH-21 through Bharatpur and Dausa and takes 4.5–5 hours without stops. Go India Cab picks you up from your Agra hotel or Agra Cantt station in a private sedan, Ertiga or Innova Crysta, and the one-way fare starts at about " +
      est(240, RATE.sedan) +
      " for a sedan before tolls and taxes.",
    "Most travellers turn the drive into a sightseeing day, with Fatehpur Sikri soon after leaving Agra and the Chand Baori stepwell at Abhaneri before Jaipur.",
  ],
  image: GT_IMG.jaipur,
  facts: [
    ["Pickup", "Agra hotel or Agra Cantt"],
    ["Drop", "Jaipur hotel, station or airport"],
    ["Distance", "≈240 km"],
    ["Drive time", "4.5–5 h without stops"],
  ],
  form: { trip: "One way transfer", pickup: "Agra", drop: "Jaipur" },
  sections: [
    {
      h2: "Agra to Jaipur by Taxi: Quick Answer",
      blocks: [
        {
          t: "p",
          text: "Agra to Jaipur is about **240 km by road** and takes **4.5 to 5 hours** of driving. The car leaves Agra on the Fatehpur Sikri road, enters Rajasthan near Bharatpur and follows NH-21 past Mahuwa and Dausa into Jaipur. With a stop at Fatehpur Sikri, plan 7–8 hours; with Abhaneri as well, leave Agra by 8 AM to reach Jaipur before dark.",
        },
        {
          t: "p",
          text: "This is the middle leg of the [Golden Triangle taxi](/golden-triangle-taxi) circuit. If you came to Agra from Delhi with us, your [Delhi to Agra cab](" +
            EXISTING.delhiAgra.href +
            ") booking can simply continue to Jaipur with the same car.",
        },
      ],
    },
    {
      h2: "Agra to Jaipur Route and Stops",
      blocks: [
        {
          t: "stops",
          title: "Agra to Jaipur in driving order",
          stops: [
            { name: "Agra", km: "0 km", note: "Pickup from your hotel, homestay or Agra Cantt railway station." },
            { name: "Fatehpur Sikri", km: "≈40 km", note: "Akbar's red sandstone capital: Buland Darwaza, Jama Masjid and the palace complex. Allow 1.5–2 hours." },
            { name: "Bharatpur", km: "≈55–60 km", note: "Gateway into Rajasthan. Keoladeo National Park, the bird sanctuary, is here for those with a spare morning." },
            { name: "Mahuwa and Dausa", km: "≈120–180 km", note: "Highway dhabas and fuel stations; the usual lunch stretch." },
            { name: "Abhaneri (Chand Baori)", km: "≈8 km off the highway", note: "A deep, many-stepped stepwell beside the Harshat Mata temple, about 90–95 km before Jaipur. Allow an hour including the detour." },
            { name: "Jaipur", km: "≈240 km", note: "Drop at your hotel in the old city, C-Scheme, Amer Road or at Jaipur Junction or the airport." },
          ],
        },
        { t: "map", title: "Agra to Jaipur by road via Fatehpur Sikri", origin: "Agra", via: "Fatehpur Sikri", destination: "Jaipur" },
      ],
    },
    {
      h2: "How Long Does the Agra to Jaipur Drive Take?",
      blocks: [
        {
          t: "table",
          head: ["Plan", "Driving", "Total day"],
          rows: [
            ["Straight transfer", "4.5–5 h", "5–5.5 h with a tea break"],
            ["With Fatehpur Sikri", "≈5 h", "7–7.5 h"],
            ["With Fatehpur Sikri and Abhaneri", "≈5.5 h", "8.5–9 h"],
          ],
        },
        {
          t: "p",
          text: "The road is a four-lane highway for most of the way, but it passes through towns and has slow stretches with tractors and trucks. In December and January, morning fog can slow the first hour, so a 7:30–8 AM start is better than dawn.",
        },
      ],
    },
    {
      h2: "Agra to Jaipur Taxi Fare",
      blocks: [
        {
          t: "p",
          text: "A one-way fare is the distance multiplied by the car's per-km rate. For about 240 km that gives the estimates below; the detours to Fatehpur Sikri and Abhaneri add only a few km.",
        },
        fareTable(240, 240, "One-way Agra to Jaipur estimate. Tolls, parking, Rajasthan state entry tax where it applies, night charge and GST are extra."),
        EXTRAS_NOTE,
        {
          t: "p",
          text: "Doing all three cities? A single [Golden Triangle 4 days](/golden-triangle-4-days) booking keeps one car from Delhi to Delhi and usually works out simpler than three separate one-way cabs.",
        },
      ],
    },
    {
      h2: "Choosing a Car for Agra to Jaipur",
      blocks: [
        {
          t: "table",
          head: ["Travellers and luggage", "Suggested car"],
          rows: [
            ["1–3 people, up to 2 large suitcases", `[Sedan](${VEHICLE.sedan.href})`],
            ["4–5 people, or 3 people with lots of luggage", `[Ertiga](${VEHICLE.ertiga.href})`],
            ["5–7 people, elders, or a long sightseeing day", `[Innova Crysta](${VEHICLE.crysta.href})`],
          ],
        },
        {
          t: "p",
          text: "On a day with two sightseeing stops your bags stay locked in the boot while you visit. The driver parks at the official parking for Fatehpur Sikri and waits.",
        },
      ],
    },
    {
      h2: "Pickup in Agra and Drop in Jaipur",
      blocks: [
        {
          t: "ul",
          items: [
            "**Agra pickup:** any hotel in Taj Ganj, Fatehabad Road or the city; Agra Cantt and Agra Fort railway stations.",
            "**Jaipur drop:** any hotel, Jaipur Junction railway station or Jaipur International Airport at Sanganer.",
            "**Early start after the Taj:** many travellers see the Taj at sunrise and leave Agra at about 10 AM. That still reaches Jaipur by late afternoon if you skip Abhaneri.",
          ],
        },
        TAJ_NOTE,
      ],
    },
    {
      h2: "After Jaipur: Getting Back to Delhi",
      blocks: [
        {
          t: "p",
          text: "Jaipur is usually the last city of the triangle. For the return, book a [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) to your Delhi hotel or straight to the airport. If you prefer to fly or take a train from Jaipur, the driver can drop you at Jaipur Airport or Jaipur Junction instead.",
        },
      ],
    },
  ],
  faqs: [
    { question: "How far is Jaipur from Agra by road?", answer: "About 240 km on NH-21 via Bharatpur and Dausa. Depending on your hotels it can be 235–250 km." },
    { question: "How much is a taxi from Agra to Jaipur?", answer: `About ${est(240, RATE.sedan)} in a sedan, ${est(240, RATE.ertiga)} in an Ertiga and ${est(240, RATE.crysta)} in an Innova Crysta for the one-way distance, before tolls, parking, state tax and GST.` },
    { question: "Can we visit Fatehpur Sikri on the way to Jaipur?", answer: "Yes. It is about 40 km from Agra, directly on the route. Most people spend 1.5–2 hours there, so the total day becomes 7–7.5 hours." },
    { question: "Is the Abhaneri stepwell worth the detour?", answer: "If you like architecture and photography, yes. Chand Baori is about 8 km off the highway, roughly 90–95 km before Jaipur, and the visit with the detour takes about an hour." },
    { question: "What time should we leave Agra for Jaipur?", answer: "Around 8 AM if you want both Fatehpur Sikri and Abhaneri, or 10 AM after a sunrise Taj visit for a direct drive." },
    { question: "Can the same car continue to Delhi after Jaipur?", answer: "Yes. Book it as a Golden Triangle round trip, or add a Jaipur to Delhi one-way leg; the driver stays with you in Jaipur." },
  ],
  related: [EXISTING.delhiAgra.slug, "jaipur-to-delhi-taxi", "golden-triangle-4-days", "golden-triangle-5-days", "golden-triangle-ertiga-taxi", "agra-to-delhi-taxi"],
  conclusion:
    "The Agra to Jaipur taxi is the most scenic leg of the Golden Triangle: about 240 km on NH-21, with Fatehpur Sikri and the Abhaneri stepwell as easy stops. Choose the car by group and luggage size, tell us your Agra pickup point and Jaipur hotel, and you get a written one-way fare before you book.",
}

/* ───────────────────────── JAIPUR TO DELHI ───────────────────────── */
const jaipurToDelhi: GTPage = {
  slug: "jaipur-to-delhi-taxi",
  group: "route",
  keyword: "jaipur to delhi taxi",
  secondary: ["jaipur to delhi cab", "jaipur to delhi one way taxi", "jaipur to delhi private cab"],
  label: "Jaipur to Delhi Taxi",
  metaTitle: "Jaipur to Delhi Taxi | One Way Cab to Delhi & Airport",
  metaDescription:
    "Jaipur to Delhi taxi by Go India Cab: about 270–290 km by NH-48 or the expressway. One way private cab to Delhi, Gurugram, Noida or Delhi Airport.",
  h1: "Jaipur to Delhi Taxi",
  intro: [
    "A **Jaipur to Delhi taxi** covers about 270–290 km and takes 4.5–6 hours, either on NH-48 via Neemrana and Gurugram or on the Delhi–Mumbai Expressway through the Jaipur–Bandikui link. Go India Cab drops you at any Delhi NCR address or Delhi Airport, with one-way fares from about " +
      est(280, RATE.sedan) +
      " in a sedan before extras.",
    "It is the closing leg of most Golden Triangle trips, so the plan is built around your hotel check-in or flight time in Delhi.",
  ],
  image: GT_IMG.rajasthan,
  facts: [
    ["Pickup", "Jaipur hotel, station or airport"],
    ["Drop", "Delhi NCR or Delhi Airport"],
    ["Distance", "≈270–290 km"],
    ["Drive time", "4.5–6 h"],
  ],
  form: { trip: "One way transfer", pickup: "Jaipur", drop: "Delhi" },
  sections: [
    {
      h2: "Jaipur to Delhi by Taxi: Quick Answer",
      blocks: [
        {
          t: "p",
          text: "Jaipur to Delhi is **270–290 km** depending on the route and your drop point. On **NH-48** (Shahpura, Kotputli, Behror, Neemrana, Manesar, Gurugram) the drive takes about 5–6 hours. The **expressway route**, Jaipur–Bandikui link to the Delhi–Mumbai Expressway and on to Sohna, is often faster for south Delhi, Gurugram and the airport.",
        },
        {
          t: "p",
          text: "The driver picks the better route on the day based on traffic and where you are going. If you came the other way, our [Delhi to Jaipur cab service](" +
            EXISTING.delhiJaipur.href +
            ") page covers the outward drive.",
        },
      ],
    },
    {
      h2: "NH-48 or Expressway: Which Route to Delhi?",
      blocks: [
        {
          t: "table",
          head: [" ", "NH-48 via Neemrana", "Expressway via Bandikui link"],
          rows: [
            ["Distance", "≈270–280 km", "≈280–290 km"],
            ["Typical time", "5–6 h", "4.5–5 h"],
            ["Best for", "West and central Delhi, Dwarka, Gurugram", "South Delhi, Gurugram (Sohna Road), Faridabad, the airport"],
            ["Stops", "Many dhabas and food courts, Neemrana", "Fewer, but newer wayside amenities"],
            ["Traffic risk", "Gurugram–Manesar stretch at peak hours", "Lighter overall; access-controlled"],
          ],
          caption: "Times are typical without long stops. Tolls differ by route and are charged as per receipts.",
        },
        {
          t: "p",
          text: "For a flight, the driver usually takes the expressway route to avoid the NH-48 bottleneck at Gurugram. For a hotel in Connaught Place or Paharganj, NH-48 can be just as quick outside peak hours.",
        },
        { t: "map", title: "Jaipur to Delhi by road", origin: "Jaipur", destination: "New Delhi" },
      ],
    },
    {
      h2: "Jaipur to Delhi One Way Taxi Fare",
      blocks: [
        fareTable(280, 280, "One-way estimate for about 280 km. Tolls, parking, state entry tax where it applies, night charge and GST are extra."),
        EXTRAS_NOTE,
        {
          t: "p",
          text: "Ending a Golden Triangle trip? If your car has been with you since Delhi, this leg is already part of the round trip and no separate fare applies. See the [Golden Triangle taxi service](/golden-triangle-taxi) for how the full-circuit fare is worked out.",
        },
      ],
    },
    {
      h2: "Jaipur to Delhi Airport Drop",
      blocks: [
        {
          t: "p",
          text: "Delhi Airport sits on the Jaipur side of the city, so you do not have to cross central Delhi. Allow 5 hours of driving plus a 60–90-minute buffer for traffic. For international flights, plan to reach the terminal three hours before departure.",
        },
        {
          t: "table",
          head: ["Flight departs", "Leave Jaipur by"],
          rows: [
            ["6 PM (domestic)", "8–9 AM"],
            ["9 PM (international)", "10–11 AM"],
            ["After midnight", "3–5 PM"],
          ],
        },
        { t: "p", text: "Tell us the terminal (T1, T2 or T3) when booking; T1 is on a separate side of the airfield." },
      ],
    },
    {
      h2: "Pickup in Jaipur, Drop Anywhere in Delhi NCR",
      blocks: [
        {
          t: "ul",
          items: [
            "**Jaipur pickup:** any hotel or home, Jaipur Junction railway station or Jaipur International Airport.",
            "**Delhi drop:** hotels and homes across Delhi, Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad.",
            "**Last sightseeing on the way:** if you leave early, Amber Fort can be seen first, since it is on the northern edge of Jaipur.",
          ],
        },
      ],
    },
    {
      h2: "Choosing a Car for Jaipur to Delhi",
      blocks: [
        {
          t: "p",
          text: `Most couples and families of four take a [sedan](${VEHICLE.sedan.href}). If you are carrying shopping from Jaipur, such as rugs, textiles or pottery, an [Ertiga](${VEHICLE.ertiga.href}) gives more boot space; for 5–7 people or a group with elders, the [Innova Crysta](${VEHICLE.crysta.href}) is the comfortable choice for five hours on the road.`,
        },
      ],
    },
    {
      h2: "Where to Stop Between Jaipur and Delhi",
      blocks: [
        { t: "p", text: "Five hours is a long stretch, and NH-48 has plenty of places to break it. The driver stops whenever you ask; these are the usual choices:" },
        { t: "table", head: ["Stop", "From Jaipur", "Why stop"], rows: [["Shahpura", "≈60 km", "Highway dhabas for an early tea break"], ["Kotputli and Behror", "≈110–150 km", "Large food courts with clean washrooms; the usual lunch stretch"], ["Neemrana", "≈160 km", "About two hours short of Delhi; restaurants and the 15th-century Neemrana Fort, now a heritage hotel"], ["Manesar / Gurugram", "≈225–250 km", "Last stop before city traffic; good for a coffee if you are going to the airport"]], caption: "Distances are approximate and measured along NH-48. On the expressway route the stops are the newer wayside amenities on the Delhi–Mumbai Expressway." },
        { t: "p", text: "If you leave Jaipur after lunch, eat before you set off: the best-known food stops are in the first half of the drive, and the Gurugram end is often slow in the evening." },
      ],
    },
  ],
  faqs: [
    { question: "Can we see Amber Fort on the day we leave Jaipur?", answer: "Yes. Amber Fort is on the northern edge of Jaipur, on the way out towards Delhi. See it when it opens and leave by noon to reach Delhi in the early evening." },
    { question: "How far is Delhi from Jaipur by taxi?", answer: "About 270–290 km, depending on the route and where in Delhi NCR you are going." },
    { question: "How long does Jaipur to Delhi take by car?", answer: "About 5–6 hours on NH-48 and around 4.5–5 hours on the expressway route, without long stops." },
    { question: "What is the Jaipur to Delhi taxi fare?", answer: `About ${est(280, RATE.sedan)} in a sedan, ${est(280, RATE.ertiga)} in an Ertiga and ${est(280, RATE.crysta)} in an Innova Crysta for one way, before tolls, parking, state tax and GST.` },
    { question: "Can you drop us at Delhi Airport?", answer: "Yes. Share your flight time and terminal; the driver plans the departure from Jaipur with a buffer for traffic." },
    { question: "Is the Delhi–Mumbai Expressway route better?", answer: "Often, for south Delhi, Gurugram and the airport. For central or west Delhi the NH-48 route can be just as quick. The driver decides on the day." },
    { question: "Can we stop at Neemrana on the way?", answer: "Yes. Neemrana is on NH-48, about two hours from Delhi, and a lunch or tea stop there adds little time." },
  ],
  related: [EXISTING.delhiJaipur.slug, "agra-to-jaipur-taxi", "golden-triangle-airport-transfer", "golden-triangle-sedan-taxi", "golden-triangle-6-days"],
  conclusion:
    "A Jaipur to Delhi taxi closes the Golden Triangle with a door-to-door drop anywhere in Delhi NCR or at the airport. Two good routes are available, and the driver picks the faster one for your drop point. Send us your Jaipur pickup, Delhi address or flight time, and we reply with a written one-way fare.",
}

/* ───────────────────────── AGRA TO DELHI ───────────────────────── */
const agraToDelhi: GTPage = {
  slug: "agra-to-delhi-taxi",
  group: "route",
  keyword: "agra to delhi taxi",
  secondary: ["agra to delhi cab", "agra to delhi one way taxi", "agra to delhi airport taxi"],
  label: "Agra to Delhi Taxi",
  metaTitle: "Agra to Delhi Taxi | One Way Cab & Delhi Airport Drop",
  metaDescription:
    "Agra to Delhi taxi by Go India Cab: about 230 km on the Yamuna Expressway in 3.5–4 hours. One way cab to Delhi, Noida, Gurugram or Delhi Airport.",
  h1: "Agra to Delhi Taxi",
  intro: [
    "An **Agra to Delhi taxi** takes about 3.5–4 hours on the Yamuna Expressway, roughly 230 km to central Delhi or 235–250 km to Delhi Airport. Go India Cab picks you up from your Agra hotel or station, and a sedan costs about " +
      est(230, RATE.sedan) +
      ` one way before the ₹${YAMUNA_TOLL} expressway toll and other extras.`,
    "Use it to end an anticlockwise Golden Triangle, to get back to Delhi after a night at the Taj, or to reach the airport for a flight home.",
  ],
  image: GT_IMG.up,
  facts: [
    ["Pickup", "Agra hotel or station"],
    ["Drop", "Delhi NCR or Delhi Airport"],
    ["Distance", "≈230–250 km"],
    ["Drive time", "3.5–4.5 h"],
  ],
  form: { trip: "One way transfer", pickup: "Agra", drop: "Delhi", flight: true },
  sections: [
    {
      h2: "Agra to Delhi by Taxi: Quick Answer",
      blocks: [
        {
          t: "p",
          text: "Agra to Delhi is about **230 km** and **3.5 to 4 hours** by car. The route is almost entirely on the **Yamuna Expressway** from Agra to Greater Noida, then the Noida–Greater Noida Expressway into Noida and across the Yamuna into Delhi. To Delhi Airport it is 235–250 km and about 4–4.5 hours.",
        },
        {
          t: "p",
          text: "Travelling the other way? The [Delhi to Agra taxi service](" +
            EXISTING.delhiAgra.href +
            ") page covers the outward trip, same-day Taj visits and round trips.",
        },
      ],
    },
    {
      h2: "Agra to Delhi Route",
      blocks: [
        {
          t: "table",
          head: ["Leg", "Approx. km", "Approx. time"],
          rows: [
            ["Agra hotel → Yamuna Expressway", "10–20", "20–40 min"],
            ["Yamuna Expressway to Greater Noida (Pari Chowk)", "≈165", "1 h 45 min – 2 h"],
            ["Pari Chowk → Noida", "25–30", "30–40 min"],
            ["Noida → central Delhi", "20–30", "40–70 min"],
          ],
          caption: `Expressway car toll across the three plazas: about ₹${YAMUNA_TOLL}.`,
        },
        { t: "map", title: "Agra to Delhi on the Yamuna Expressway", origin: "Agra", destination: "New Delhi" },
        {
          t: "p",
          text: "The expressway has food courts at regular intervals. If you are heading to Noida, Greater Noida or Ghaziabad, the trip is shorter because you leave the expressway before Delhi.",
        },
      ],
    },
    {
      h2: "Agra to Delhi Airport Taxi",
      blocks: [
        {
          t: "p",
          text: "The airport is in south-west Delhi, on the far side of the city from Agra, so allow 4–4.5 hours plus a traffic buffer. The driver usually crosses from Noida via Kalindi Kunj and the Outer Ring Road, or takes another route if traffic is heavy.",
        },
        {
          t: "table",
          head: ["Flight departs", "Leave Agra by"],
          rows: [
            ["Noon (domestic)", "5–6 AM"],
            ["Evening (international)", "Noon"],
            ["Late night / after midnight", "4–6 PM"],
          ],
        },
        {
          t: "p",
          text: "A late-night drive has empty roads but a night charge applies for driving between 10 PM and 6 AM. Share your terminal (T1, T2 or T3) when booking. For the reverse journey, see [Delhi Airport to Agra taxi](" + EXISTING.airportAgra.href + ").",
        },
      ],
    },
    {
      h2: "Agra to Delhi One Way Taxi Fare",
      blocks: [
        fareTable(230, 230, `One-way estimate to central Delhi (~230 km). Add about ₹${YAMUNA_TOLL} expressway toll, parking, night charge if applicable and GST.`),
        {
          t: "p",
          text: `To Delhi Airport (about 245 km) a sedan is roughly ${est(245, RATE.sedan)} and an Innova Crysta about ${est(245, RATE.crysta)} before extras.`,
        },
        EXTRAS_NOTE,
      ],
    },
    {
      h2: "Make the Most of Your Last Morning in Agra",
      blocks: [
        {
          t: "p",
          text: "Many travellers see the Taj Mahal at sunrise, return to the hotel for breakfast and leave Agra at about 10 AM, reaching Delhi by mid-afternoon. Agra Fort and the Itimad-ud-Daulah tomb are close to the expressway entry if you want one more stop.",
        },
        TAJ_NOTE,
        {
          t: "p",
          text: "Coming from Jaipur and heading home via Agra? That is the anticlockwise Golden Triangle; the [Golden Triangle 3 days](/golden-triangle-3-days) and [4 days](/golden-triangle-4-days) plans show both directions.",
        },
      ],
    },
    {
      h2: "Which Car for Agra to Delhi?",
      blocks: [
        {
          t: "ul",
          items: [
            `[Sedan](${VEHICLE.sedan.href}): couples and families of up to four with two large suitcases.`,
            `[Ertiga](${VEHICLE.ertiga.href}): five or six people, or fewer people with more luggage.`,
            `[Innova Crysta](${VEHICLE.crysta.href}): groups of 6–7, elders, or an airport run with heavy bags.`,
          ],
        },
      ],
    },
    {
      h2: "Mathura and Vrindavan on the Way to Delhi",
      blocks: [
        { t: "p", text: "Mathura, the birthplace of Krishna, sits beside the Yamuna Expressway about an hour north of Agra, and Vrindavan is a short drive beyond it. Many families add them to the Agra to Delhi drive instead of making a separate trip." },
        { t: "ul", items: ["**Mathura:** Shri Krishna Janmabhoomi temple complex and the ghats on the Yamuna. Allow 1.5–2 hours.", "**Vrindavan:** Banke Bihari, ISKCON and Prem Mandir. Allow 2–3 hours; Prem Mandir is best in the evening when it is lit up.", "**Extra km:** the detour from the expressway adds roughly 30–40 km in total, which is added to the fare at the same per-km rate."] },
        { t: "p", text: "Temples in Mathura and Vrindavan close for a few hours in the afternoon, so leave Agra by 8 AM if you want to see them before the midday break, or plan to arrive after 4 PM and reach Delhi late in the evening." },
      ],
    },
  ],
  faqs: [
    { question: "Can we stop at Mathura and Vrindavan on the way to Delhi?", answer: "Yes. Both are near the Yamuna Expressway about an hour from Agra. The detour adds about 30–40 km plus your visit time; tell us when booking so the quote includes it." },
    { question: "How far is Delhi from Agra by taxi?", answer: "About 230 km to central Delhi and 235–250 km to Delhi Airport, almost all of it on the Yamuna Expressway." },
    { question: "How long does Agra to Delhi take?", answer: "Around 3.5–4 hours to central Delhi and 4–4.5 hours to the airport, plus extra time in peak-hour traffic." },
    { question: "What is the Agra to Delhi taxi fare?", answer: `About ${est(230, RATE.sedan)} in a sedan, ${est(230, RATE.ertiga)} in an Ertiga and ${est(230, RATE.crysta)} in an Innova Crysta, plus about ₹${YAMUNA_TOLL} toll, parking and GST.` },
    { question: "Can you drop us directly at Delhi Airport from Agra?", answer: "Yes. Share the flight time and terminal and we plan the departure from Agra with a traffic buffer." },
    { question: "Is there a night charge from Agra to Delhi?", answer: "Yes, a night charge applies when driving falls between 10 PM and 6 AM. It is shown in the quote." },
    { question: "Can we drop in Noida or Gurugram instead of Delhi?", answer: "Yes. Noida and Greater Noida are on the way and closer; Gurugram is a little further than central Delhi." },
  ],
  related: [EXISTING.delhiAgra.slug, EXISTING.airportAgra.slug, "golden-triangle-airport-transfer", "agra-to-jaipur-taxi", "golden-triangle-3-days"],
  conclusion:
    "An Agra to Delhi taxi is a quick, predictable drive on the Yamuna Expressway: about 230 km to the city or 245 km to the airport. Tell us your Agra pickup, Delhi drop or flight details, and you get a written one-way fare with the toll and any night charge listed.",
}

export const routePages: GTPage[] = [agraToJaipur, jaipurToDelhi, agraToDelhi]
