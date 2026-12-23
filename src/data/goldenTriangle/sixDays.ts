import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, WA, fareTable, range } from "./shared"

export const days6: GTPage = {
  slug: "golden-triangle-6-days",
  group: "itinerary",
  keyword: "golden triangle tour 6 days by car",
  secondary: ["golden triangle 6 days itinerary", "6 days golden triangle tour", "golden triangle tour package 6 days", "delhi agra jaipur 6 days by car", "6 day golden triangle taxi", "golden triangle tour cost"],
  label: "Golden Triangle 6 Days by Car",
  metaTitle: "Golden Triangle Tour 6 Days by Car – Itinerary and Cost",
  metaDescription:
    "Golden Triangle 6 days by car: airport pickup, day-wise itinerary for Delhi, Agra, Fatehpur Sikri, Abhaneri and Jaipur, drive times and fare estimates.",
  h1: "Golden Triangle Tour 6 Days by Car: Airport to Airport Itinerary and Cost",
  intro: [
    "A **6-day Golden Triangle by car** is the unhurried version: an arrival day in Delhi, a full Delhi sightseeing day, Agra, a scenic drive to Jaipur via Fatehpur Sikri and the Abhaneri stepwell, a full Jaipur day and the return to Delhi Airport. It covers about 950–1,050 km.",
    "It is designed for international arrivals and anyone recovering from a long flight: the first day is light and the last day ends at the departures gate. This page gives you the plan for every day, the distances, the cost, tips for the first days after landing and the answers to the questions travellers ask most.",
  ],
  image: { src: "/guest-photos/taj-mahal-agra-youth-group.jpg", alt: "Big group of young travellers posing together in front of the Taj Mahal during a Golden Triangle tour by car", photo: true, position: "50% 55%" },
  photos: [
    { section: "Day 1: Arrive at Delhi Airport", src: "/guest-photos/delhi-airport-pickup-welcome.jpg", alt: "Go India Cab driver greeting arriving guests with a bouquet and a welcome sign at Delhi Airport", width: 960, height: 1200, caption: "A name-sign welcome at Delhi Airport on arrival day" },
    { section: "Day 2: A Full Day in Delhi", src: "/guest-photos/india-gate-delhi-international-guests.jpg", alt: "Group of travellers standing in front of India Gate in New Delhi during a Delhi sightseeing day", width: 1200, height: 900, caption: "India Gate, New Delhi, on the full Delhi day" },
    { section: "Day 3: Delhi to Agra", src: "/guest-photos/taj-mahal-agra-guests-in-sarees-namaste.jpg", alt: "Women in colourful sarees greeting with folded hands in front of the Taj Mahal in Agra", width: 1200, height: 900, caption: "Guests in sarees at the Taj Mahal, Agra" },
    { section: "Day 4: Agra, Fatehpur Sikri and Abhaneri to Jaipur", src: "/guest-photos/fatehpur-sikri-red-sandstone-palace-group.jpg", alt: "Group of travellers in front of a red sandstone palace building at Fatehpur Sikri", width: 900, height: 1200, caption: "Fatehpur Sikri, the red sandstone stop on the way to Jaipur" },
    { section: "Day 5: A Full Day in Jaipur", src: "/guest-photos/amber-fort-jaipur-steps-group.jpg", alt: "Large group of travellers seated on the stone steps below a gateway at Amber Fort, Jaipur", width: 960, height: 1280, caption: "Amber Fort, Jaipur: the first stop of the full Jaipur day" },
  ],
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
        { t: "p", text: "Six days suits travellers who land from a long-haul flight, families with children or elders, and photographers who want the Taj and Amber Fort in good light without compromise. There is time for both Fatehpur Sikri and the Chand Baori stepwell at Abhaneri, and Delhi gets two half-days instead of one rushed one." },
        { t: "p", text: "If you have less time, the [Golden Triangle 5 days](/golden-triangle-5-days) plan drops the arrival-rest day, and the [4-day plan](/golden-triangle-4-days) is tighter again. Six days is the one we suggest for a first visit to India." },
      ],
    },
    {
      h2: "Golden Triangle 6 Days Itinerary at a Glance",
      blocks: [
        {
          t: "table",
          head: ["Day", "Where", "Night"],
          rows: [
            ["1", "Arrive at Delhi Airport, transfer to hotel", "Delhi"],
            ["2", "Delhi sightseeing, old and new", "Delhi"],
            ["3", "Delhi to Agra, Agra Fort and Mehtab Bagh", "Agra"],
            ["4", "Taj at sunrise, Fatehpur Sikri, Abhaneri, Jaipur", "Jaipur"],
            ["5", "Jaipur full day", "Jaipur"],
            ["6", "Jaipur to Delhi Airport", "Home or onward"],
          ],
          caption: "The classic order, airport to airport with one car and driver.",
        },
      ],
    },
    {
      h2: "Day 1: Arrive at Delhi Airport",
      blocks: [
        { t: "p", text: "The driver tracks your flight and meets you after you exit arrivals. Transfer to your Delhi hotel (about 15–25 km). If you land in the morning and feel fresh, an afternoon visit to Humayun's Tomb or India Gate fits easily. Night in Delhi." },
        { t: "p", text: "Most visitors land tired, so this day is light on purpose. A shower, a meal and an early night do more for the next five days than a rushed first afternoon. For the full pickup process, see our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page." },
        { t: "p", text: "Keep your first evening free of plans. A shower, a light dinner and an early night help you sleep through the jet lag, and the driver will confirm the next morning's pickup time before he leaves." },
      ],
    },
    {
      h2: "Day 2: A Full Day in Delhi",
      blocks: [
        { t: "p", text: "Old Delhi in the morning: Red Fort, Jama Masjid and Chandni Chowk. New Delhi after lunch: Qutub Minar, the Lotus Temple and Akshardham (closed on Mondays; check the day before). Night in Delhi." },
        { t: "p", text: "Old Delhi is easiest before the lanes fill up, so start around 8:30 or 9 AM. The afternoon in New Delhi is slower, with wide roads and gardens, which is kind to anyone still adjusting to the time difference. Our [cab service in Delhi](/cab-service-in-delhi) page explains local sightseeing in detail." },
        { t: "p", text: "If you feel strong, add the Akshardham complex or the lanes of Hauz Khas in the evening. If not, finish after Humayun's Tomb and rest, because the next day starts with a four-hour drive." },
      ],
    },
    {
      h2: "Day 3: Delhi to Agra",
      blocks: [
        { t: "p", text: "Mid-morning start on the Yamuna Expressway, about 230 km. Afternoon at Agra Fort and the Itimad-ud-Daulah tomb, sunset from Mehtab Bagh. Night in Agra." },
        { t: "p", text: "The drive takes close to four hours, and lunch at an expressway food court keeps the day easy. The full route is on our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page. Staying close to the Taj tonight means you can walk or ride a short distance to the gate at dawn." },
        TAJ_NOTE,
        { t: "p", text: "Check the Taj Mahal's Friday closure when you plan the order of days, and book tickets online if you can." },
      ],
    },
    {
      h2: "Day 4: Agra, Fatehpur Sikri and Abhaneri to Jaipur",
      blocks: [
        { t: "p", text: "Taj Mahal at sunrise, breakfast, and leave Agra by 9:30 AM. Fatehpur Sikri at about 10:30, lunch near Mahuwa, Chand Baori at Abhaneri in the afternoon, Jaipur by early evening. Night in Jaipur." },
        { t: "p", text: "This is the longest and most varied day, about 250 km with three major stops. The drive itself is described on our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page. If you feel tired by lunch, Abhaneri is the stop to drop; the others stay." },
        { t: "p", text: "Abhaneri's Chand Baori is a short detour of about 8 km from the highway and is best photographed when the sun is not overhead. If you prefer to arrive in Jaipur earlier, skip it and keep Fatehpur Sikri." },
      ],
    },
    {
      h2: "Day 5: A Full Day in Jaipur",
      blocks: [
        { t: "p", text: "Amber Fort in the morning, Jal Mahal, City Palace, Jantar Mantar and the Hawa Mahal. Evening at Nahargarh. Night in Jaipur." },
        { t: "p", text: "You travel only 50 to 60 km today, so there is room for a slow lunch, a bazaar walk and a rest before the evening view. Amber Fort is best when it opens, before the heat and the crowds." },
        { t: "p", text: "Spend the early hours at Amber Fort, then follow with the City Palace and Jantar Mantar. After a rest at the hotel, the evening is ideal for the bazaars and a farewell dinner. If you want a longer shopping session, tell the driver, and he will wait at a parking area close to the main market." },
      ],
    },
    {
      h2: "Day 6: Jaipur to Delhi Airport",
      blocks: [
        { t: "p", text: "Free morning for shopping, then the drive to Delhi Airport, about 265 to 285 km, timed to your flight with a buffer for traffic. For a late-night international departure, leaving Jaipur around 2–3 PM is comfortable." },
        { t: "p", text: "Our [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) page has a departure table for different flight times. Keep your passport and tickets in your hand luggage, not in the boot." },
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
        { t: "map", title: "Golden Triangle 6-day route by road: Delhi, Agra, Jaipur and back to Delhi", origin: "New Delhi", via: "Agra to:Jaipur", destination: "New Delhi" },
      ],
    },
    {
      h2: "Golden Triangle 6 Days Tour Cost by Car",
      blocks: [
        { t: "p", text: "Our price starts from the kilometres you travel multiplied by the per-km rate of your chosen car. Across roughly 950 to 1,050 km in six days, the table below shows that kilometre part alone, before any extras." },
        fareTable(950, 1050, "Estimate for ≈950–1,050 km over 6 days. Driver allowance for 5 nights, tolls, airport parking, state entry tax and GST are extra."),
        EXTRAS_NOTE,
        { t: "ol", items: [
          "**Vehicle class.** The sedan is the cheapest per km, while the Innova Crysta costs more but gives the most space on the long days.",
          "**Final kilometres.** Hotel locations, both airport transfers and any side trips decide where you land within 950–1,050 km.",
          "**Driver allowance.** A nightly amount applies while the driver stays with you, shown on a separate line.",
          "**Tolls and parking.** Billed according to the receipts.",
          "**Hotels and tickets.** The quote is for the car and chauffeur only. Rooms, monument entry and meals are paid by you directly.",
        ] },
      ],
    },
    {
      h2: "Choosing the Right Car for Six Days",
      blocks: [
        { t: "table", head: ["Travellers", "Suggested car"], rows: [["1–2 people, two large suitcases each", `[Sedan](${VEHICLE.sedan.href})`], ["3–5 people or full luggage", `[Ertiga](${VEHICLE.ertiga.href})`], ["5–7 people, elders, long days", `[Innova Crysta](${VEHICLE.crysta.href})`], ["9 or more people", "Tempo Traveller, quoted at ₹26 per km"]] },
        { t: "p", text: `With two large suitcases per person, a couple fits a [sedan](${VEHICLE.sedan.href}); three or four adults with full luggage need an [Ertiga](${VEHICLE.ertiga.href}) or [Innova Crysta](${VEHICLE.crysta.href}). Over six days the car becomes your base, so comfort counts for more than on a single transfer.` },
      ],
    },
    {
      h2: "Add-ons That Fit a 6-Day Trip",
      blocks: [
        { t: "ul", items: [
          "**Mathura and Vrindavan**: on the Yamuna Expressway route before Agra; adds half a day on Day 3.",
          "**Keoladeo National Park, Bharatpur**: the bird sanctuary is about 55–60 km from Agra on the Jaipur road; best in winter.",
          "**Fly home from Jaipur**: if your onward flight is from Jaipur, the car drops you at Jaipur Airport on Day 6.",
        ] },
        { t: "p", text: `For one-leg transfers, see the [Delhi Airport to Agra taxi](${EXISTING.airportAgra.href}), [Delhi to Agra cab](${EXISTING.delhiAgra.href}), [Agra to Jaipur taxi](/agra-to-jaipur-taxi) and [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) pages.` },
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
    {
      h2: "Best Time of Day at Each Sight",
      blocks: [
        { t: "table", head: ["Sight", "Best time", "Why"], rows: [["Taj Mahal", "First light", "Gentle colour on the marble, cooler air and fewer people"], ["Fatehpur Sikri", "Late morning", "Open courtyards are bright, and the stone has not yet heated fully"], ["Chand Baori, Abhaneri", "Afternoon", "The sun reaches into the steps, which suits photographs"], ["Amber Fort", "When the gates open", "You beat the midday warmth and the coach parties"], ["Hawa Mahal", "Early morning", "The east-facing front glows in the first sunlight"], ["Nahargarh Fort", "Around sunset", "A wide evening panorama of the whole city"]] },
        { t: "p", text: "The driver builds the daily start times around these hours, and you may change them on the day." },
      ],
    },
    {
      h2: "Best Season for a 6-Day Golden Triangle Trip",
      blocks: [
        { t: "table", head: ["Season", "Months", "What to expect"], rows: [["Cooler months", "October to March", "Best weather for walking around monuments; December and January mornings may be misty"], ["Summer", "April to June", "Intense afternoon heat, so sightsee early and rest indoors after lunch"], ["Rainy season", "July to September", "Thinner crowds, lush landscapes and the odd heavy downpour"]], caption: "General patterns; weather changes from year to year." },
        { t: "p", text: "Most visitors pick October to March. If you come in summer, the slower six-day pace is a real advantage, since each afternoon can be spent resting." },
      ],
    },
    {
      h2: "Food, Shopping and What to Pack",
      blocks: [
        { t: "p", text: "A six-day trip has space for what shorter plans skip. Chandni Chowk in Delhi is the place for street snacks, Agra for marble inlay work and leather, and Jaipur for block-print fabric, blue pottery, jewellery and carpets. Settle the price before you buy anything, and warn us early if big purchases are likely so the boot has room." },
        { t: "ul", items: [
          "Choose slip-on footwear, since shoes come off at many temples and mosques.",
          "Pack a scarf for mosques, sunglasses and a cap for the day, plus a light jacket for winter mornings.",
          "Take a photo ID for monument entry, and a passport copy if you are visiting from abroad.",
          "Keep a refillable bottle, a power bank and small change for washrooms and tips.",
        ] },
      ],
    },
    {
      h2: "Travelling with Family, Elders or Alone",
      blocks: [
        { t: "ul", items: [
          "**Young children:** request a child seat at booking time, and expect brief pauses on the long driving days.",
          "**Senior travellers:** the Innova Crysta is easier to step into; jeeps climb to Amber Fort and electric buses reach the Taj gate.",
          "**Women and solo guests:** you receive the chauffeur's name, phone number and the car plate beforehand, which you can pass to family.",
          "**Medical or food needs:** tell us about medication or diet restrictions early, and halts are timed around them.",
        ] },
      ],
    },
    {
      h2: "How to Book the 6-Day Golden Triangle by Car",
      blocks: [
        { t: "ol", items: [
          "Write to us through the form here or on [WhatsApp](" + WA + ") with your flight number, arrival date, party size and luggage.",
          "A rupee quote follows, listing the vehicle, the likely kilometres and every additional charge.",
          "If you are happy with it, confirm and send the advance mentioned in the quote.",
          "A day or two before you land we share the chauffeur's name, mobile number and car details.",
        ] },
        { t: "p", text: "For the wider picture, see our [Golden Triangle taxi](/golden-triangle-taxi) and [Golden Triangle taxi for foreign tourists](/golden-triangle-taxi-for-foreign-tourists) pages. Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
  ],
  faqs: [
    { question: "What does a 6-day Golden Triangle include?", answer: "An airport pickup, two Delhi days, Agra, Fatehpur Sikri, the Abhaneri stepwell, two nights in Jaipur and a drop at Delhi Airport, all with one car and driver." },
    { question: "How much is a 6-day Golden Triangle by car?", answer: `Roughly ${range(950, 1050, RATE.sedan)} in a sedan and ${range(950, 1050, RATE.crysta)} in an Innova Crysta for the km, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "How many km is the 6-day plan?", answer: "About 950–1,050 km including the airport transfers and local sightseeing." },
    { question: "What if our flight lands late at night?", answer: "The driver still meets you at arrivals and takes you to your hotel. Sightseeing then starts on Day 2; many visitors add one extra day so nothing is rushed." },
    { question: "Can the driver meet us at Delhi Airport?", answer: "Yes. Share your flight number; the driver tracks the flight and contacts you once you are out of the arrivals hall." },
    { question: "Can we add Mathura or Vrindavan?", answer: "Yes. Both are near the Yamuna Expressway before Agra and fit into Day 3 with an earlier start." },
    { question: "Is six days better than five for a first visit?", answer: "For most first-time visitors, yes. The extra Delhi day gives you time to recover from the flight and to see the city without hurry." },
    { question: "Are hotels and monument tickets part of the price?", answer: "No. Our price is for the car and driver. You pay separately for rooms, entry tickets, guides and meals." },
    { question: "Can we end the trip in Jaipur?", answer: "Yes. On Day 6 the car can leave you at Jaipur Airport or Jaipur Junction, and the quote is reduced for the shorter distance." },
    { question: "What is the best month for the 6-day Golden Triangle?", answer: "October to March brings the most pleasant weather. If you travel from April to June, begin each day early and rest around noon." },
    { question: "Can the tour run in reverse, starting from Jaipur?", answer: "Yes, the six days also work as Jaipur, Agra and Delhi. Say which order you prefer and we plan the drives to fit." },
    { question: "Is a Tempo Traveller available for a larger group?", answer: "Yes, groups of nine or more can take a Tempo Traveller at ₹26 per km. Share the head count and we confirm the vehicle." },
  ],
  related: ["golden-triangle-5-days", "golden-triangle-airport-transfer", "golden-triangle-taxi-for-foreign-tourists", "agra-to-jaipur-taxi", "jaipur-to-delhi-taxi", EXISTING.delhiAgra.slug],
  conclusion:
    "Six days by car is the Golden Triangle without compromises: airport to airport, two days in Delhi, a sunrise Taj, Fatehpur Sikri and Abhaneri on the way to Jaipur, and a full Jaipur day. Send us your flight details and dates for a written quote with every extra listed.",
}
