import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, WA, YAMUNA_TOLL, fareTable, range } from "./shared"

export const days3: GTPage = {
  slug: "golden-triangle-3-days",
  group: "itinerary",
  keyword: "golden triangle tour 3 days by car",
  secondary: ["golden triangle 3 days itinerary", "3 days golden triangle tour", "golden triangle tour package 3 days", "delhi agra jaipur 3 days by car", "3 day golden triangle taxi", "golden triangle tour cost"],
  label: "Golden Triangle 3 Days by Car",
  metaTitle: "Golden Triangle Tour 3 Days by Car – Itinerary and Cost",
  metaDescription:
    "Golden Triangle 3 days by car: day-wise itinerary for Delhi, Agra, Fatehpur Sikri and Jaipur, nights in Agra and Jaipur, drive times and fare estimates.",
  h1: "Golden Triangle Tour 3 Days by Car: Day-Wise Itinerary, Route and Cost",
  intro: [
    "A **3-day Golden Triangle by car** drives Delhi → Agra → Jaipur → Delhi in about 780–850 km, with nights in Agra and Jaipur. It is the shortest workable plan: you see the Taj Mahal, Agra Fort, Fatehpur Sikri and Jaipur's Amber Fort and old city, but Delhi sightseeing is limited to what fits around the drives.",
    `Go India Cab provides one private car and driver for all three days. A sedan works out at roughly ${range(780, 850, RATE.sedan)} for the km before extras. Below you will find each day's plan, the distances, the cost, how to run the trip in reverse and what a three-day plan leaves out.`,
  ],
  image: { src: "/guest-photos/taj-mahal-agra-group-tour.jpg", alt: "Group of travellers posing together with the Taj Mahal behind them during a Golden Triangle tour by car", photo: true, position: "50% 45%" },
  photos: [
    { section: "Day 1: Delhi to Agra and the Taj Mahal", src: "/guest-photos/taj-mahal-agra-guests-in-sarees.jpg", alt: "Women in colourful sarees standing in a row in front of the Taj Mahal in Agra", width: 1200, height: 900, caption: "Guests in sarees at the Taj Mahal, Agra, on day one" },
    { section: "Day 2: Agra to Jaipur via Fatehpur Sikri", src: "/guest-photos/fatehpur-sikri-buland-darwaza-tour-group.jpg", alt: "Group of travellers standing below the huge Buland Darwaza gateway at Fatehpur Sikri", width: 768, height: 1024, caption: "Buland Darwaza, Fatehpur Sikri, on the road to Jaipur" },
    { section: "Day 3: Jaipur Sightseeing and the Drive to Delhi", src: "/guest-photos/amber-fort-jaipur-steps-group.jpg", alt: "Large group of travellers seated on the stone steps below a gateway at Amber Fort, Jaipur", width: 960, height: 1280, caption: "Amber Fort, Jaipur, before the long drive back to Delhi" },
  ],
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
        { t: "p", text: "Yes, if your priority is the Taj Mahal and Jaipur and you are comfortable with two long driving days. Three days gives you one afternoon and one morning in Agra, a short evening plus a morning in Jaipur, and a drive back to Delhi in the afternoon. What gets cut is Delhi: plan to see it on an extra day before or after, or accept a brief stop on the way out." },
        { t: "p", text: "If you can spare one more day, the [4-day Golden Triangle](/golden-triangle-4-days) adds a proper Delhi day and makes the trip noticeably more relaxed." },
      ],
    },
    {
      h2: "Golden Triangle 3 Days Itinerary at a Glance",
      blocks: [
        {
          t: "table",
          head: ["Day", "Where", "Night"],
          rows: [
            ["1", "Delhi to Agra, Agra Fort and the Taj Mahal", "Agra"],
            ["2", "Agra to Jaipur via Fatehpur Sikri", "Jaipur"],
            ["3", "Jaipur sightseeing, then back to Delhi", "Delhi or flight home"],
          ],
          caption: "The clockwise order; the reverse order is explained below.",
        },
      ],
    },
    {
      h2: "Day 1: Delhi to Agra and the Taj Mahal",
      blocks: [
        { t: "p", text: `The driver collects you from your Delhi hotel, home or the airport at 6–7 AM. The car takes the Yamuna Expressway (about ₹${YAMUNA_TOLL} toll for a car) and reaches Agra by late morning. After checking in, see Agra Fort following lunch and the Taj Mahal in the warm afternoon light, then finish at Mehtab Bagh, across the river, to watch the sunset. Night in Agra.` },
        { t: "p", text: "The drive is about 230 km and takes 3.5 to 4 hours. Our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page covers the route and the airport option in detail." },
        TAJ_NOTE,
      ],
    },
    {
      h2: "Day 2: Agra to Jaipur via Fatehpur Sikri",
      blocks: [
        { t: "p", text: "If you saw the Taj only from outside on Day 1, you can add a sunrise visit now. Drive out of Agra by 8–9 AM, give Fatehpur Sikri around two hours, eat at a highway restaurant near Mahuwa or Dausa, and arrive in Jaipur in the late afternoon. The evening belongs to the Hawa Mahal and the bazaars of the old city. Night in Jaipur." },
        { t: "p", text: "The distance is about 240 km, and the drive is 4.5 to 5 hours plus stops. Our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page has the stop-by-stop route and the Abhaneri option." },
        { t: "p", text: "Because day three is a full sightseeing day, keep this evening quiet. A short walk, a thali dinner and an early night help more than another attraction." },
      ],
    },
    {
      h2: "Day 3: Jaipur Sightseeing and the Drive to Delhi",
      blocks: [
        { t: "p", text: "Begin at Amber Fort as soon as it opens, stop at Jal Mahal for photographs on the way back, and then visit City Palace and Jantar Mantar in the old city. Set off for Delhi between 1 and 2 PM to be there around 7–8 PM. If you have a late flight, the driver heads directly to the airport." },
        { t: "p", text: "The drive is 270 to 290 km and takes five to six hours. Our [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) page has a departure table for evening and late-night flights." },
        { t: "p", text: "Ask the driver to wait at the fort exit so that the bags are loaded and you leave straight from Amber. If you have a flight, give yourself a generous buffer, since the Delhi approach roads slow down in the late afternoon." },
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
        { t: "map", title: "Golden Triangle 3-day route by road: Delhi, Agra, Jaipur and back to Delhi", origin: "New Delhi", via: "Agra to:Jaipur", destination: "New Delhi" },
        { t: "p", text: "Day 3 is the long one. If that feels too much, see only Amber Fort and the Hawa Mahal on the last morning and leave Jaipur by noon, or move to the [4-day plan](/golden-triangle-4-days), which gives Delhi its own day." },
      ],
    },
    {
      h2: "Running the 3-Day Plan in Reverse",
      blocks: [
        { t: "p", text: "If Day 1 of your trip falls on a Friday, start with Jaipur instead: Delhi → Jaipur on Day 1, Jaipur → Agra on Day 2 (Taj in the afternoon), and Agra → Delhi on Day 3 after a sunrise Taj visit. The Agra to Delhi drive is only 3.5–4 hours, which makes the final day lighter." },
        { t: "p", text: `The legs are the same either way: see our [Delhi to Jaipur cab](${EXISTING.delhiJaipur.href}), the [Jaipur–Agra leg](/agra-to-jaipur-taxi) and the [taxi from Agra to Delhi](/agra-to-delhi-taxi) pages for route details.` },
      ],
    },
    {
      h2: "Golden Triangle 3 Days Tour Cost by Car",
      blocks: [
        { t: "p", text: "Our fare is built from the distance driven and the per-km rate of the car you book. For about 780 to 850 km spread over three days, the table below shows the distance part only, and the charges that sit on top of it follow." },
        fareTable(780, 850, "Estimate for ≈780–850 km over 3 days. Driver allowance for 2 nights, tolls, parking, state entry tax and GST are extra."),
        EXTRAS_NOTE,
        { t: "ol", items: [
          "**The car you book.** Sedans carry the lowest rate per kilometre; Ertigas and Innova Crystas charge more and give you extra room.",
          "**Real mileage.** Where your hotels sit and which side trips you add settle the final number between 780 and 850 km.",
          "**Driver allowance.** Two nights away from home mean a nightly allowance, which shows as its own line in the quote.",
          "**Tolls and parking.** Passed on at cost, with receipts.",
          "**Not covered.** Hotel rooms, monument tickets, guides and food are your own expense.",
        ] },
      ],
    },
    {
      h2: "Pickup and Drop for a 3-Day Trip",
      blocks: [
        { t: "ul", items: [
          "**Pickup:** any Delhi NCR hotel or home, New Delhi or Hazrat Nizamuddin railway station, or Delhi Airport (T1, T2, T3).",
          "**Drop:** back to the same place or a different one, such as your hotel on night three or the airport for an outbound flight.",
          "**Luggage:** stays in the car for the whole trip, so you can travel with full suitcases rather than overnight bags.",
        ] },
      ],
    },
    {
      h2: "Choosing the Right Car for Three Days",
      blocks: [
        { t: "table", head: ["Travellers", "Suggested car"], rows: [["2–3 people", `[Sedan](${VEHICLE.sedan.href})`], ["4–6 people or more luggage", `[Ertiga](${VEHICLE.ertiga.href})`], ["Comfort on Day 3, elders, 5–7 people", `[Innova Crysta](${VEHICLE.crysta.href})`], ["9 or more people", "Tempo Traveller, quoted at ₹26 per km"]] },
        { t: "p", text: "With two long driving days, the car matters more than on a short transfer. Extra legroom is worth a small difference in the fare, especially on the six-hour drive back to Delhi. A bigger car also means your suitcases and any shopping from Agra or Jaipur travel without squeezing anyone." },
      ],
    },
    {
      h2: "Tips for a Short Golden Triangle",
      blocks: [
        { t: "ul", items: [
          "Book Taj Mahal and Amber Fort tickets online the night before to save time at the gates.",
          "Keep each day's first stop fixed and treat the rest as optional; traffic in Agra and Jaipur is unpredictable.",
          "Carry snacks and water: highway meal stops can take 45 minutes at busy times.",
          "In December and January, fog can delay the 6 AM start from Delhi. A 7–8 AM departure is safer.",
        ] },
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
    {
      h2: "Best Time of Day at Each Sight",
      blocks: [
        { t: "table", head: ["Sight", "Best time", "Why"], rows: [["Taj Mahal", "Late afternoon on Day 1, or sunrise on Day 2", "Warmer light on the marble and fewer visitors than at noon"], ["Mehtab Bagh", "Sunset", "A calm view of the Taj from across the river"], ["Fatehpur Sikri", "Around 10 AM", "Bright courtyards before the full heat of the day"], ["Amber Fort", "At the opening hour", "Cooler air and no queue of coaches yet"], ["Hawa Mahal", "First half of the morning", "The pink-sandstone front catches the low eastern sun"]] },
        { t: "p", text: "Because the plan is tight, keep each day's first stop fixed and let the later stops flex around traffic. If you arrive in Agra late on Day 1, choose the Taj in the last light and leave Agra Fort for the morning." },
      ],
    },
    {
      h2: "Best Season for a 3-Day Golden Triangle Trip",
      blocks: [
        { t: "table", head: ["Season", "Months", "What to expect"], rows: [["Cool months", "October to March", "Comfortable for long drives and walking, though fog can linger at dawn in December and January"], ["Hot months", "April to June", "Fierce afternoon heat, so drive in the morning and see the sights in the early hours"], ["Rainy months", "July to September", "Quieter monuments, green fields and heavy showers that can slow the highway"]], caption: "General patterns; weather changes from year to year." },
        { t: "p", text: "A three-day trip leaves no spare day, so a delayed start from fog or rain costs more than on a longer plan. Leave a margin if you travel in winter or in the monsoon, and tell the driver the night before if you need a later start. If fog is heavy, safety comes first, and the day shortens rather than the driving speeding up." },
      ],
    },
    {
      h2: "Families, Elders and Solo Travellers: Is It Suitable?",
      blocks: [
        { t: "ul", items: [
          "**Young children:** request a child seat when you book. With two long driving days, plan regular short halts.",
          "**Older guests:** the plan is tiring because of the two long days, so a five-day plan with two nights in Jaipur is kinder.",
          "**Women and solo guests:** you are sent the driver's name, phone number and car registration beforehand, which a relative can use to follow the trip.",
          "**Food and health:** let us know about medicines or special diets early, and we time the stops accordingly.",
        ] },
      ],
    },
    {
      h2: "How to Book the 3-Day Golden Triangle by Car",
      blocks: [
        { t: "ol", items: [
          "Fill in the enquiry form here, or send a [WhatsApp](" + WA + ") message, with the date you start, where in Delhi we pick you up, the size of your party and your luggage.",
          "You receive a rupee quote naming the vehicle, the expected kilometres and every additional charge.",
          "When you accept, you pay the advance stated in the quote.",
          "A little before the trip begins we send the driver's name, mobile number and car details.",
        ] },
        { t: "p", text: "For the wider picture, see our [Golden Triangle taxi](/golden-triangle-taxi) and [private car with driver](/golden-triangle-private-car-with-driver) pages. Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
  ],
  faqs: [
    { question: "Can you do the Golden Triangle in 3 days by car?", answer: "Yes. It covers about 780–850 km with nights in Agra and Jaipur. Delhi sightseeing is limited, so add a day if Delhi matters to you." },
    { question: "What is the 3-day Golden Triangle taxi fare?", answer: `About ${range(780, 850, RATE.sedan)} in a sedan and ${range(780, 850, RATE.crysta)} in an Innova Crysta for the km, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "What is the best 3-day Golden Triangle itinerary?", answer: "Delhi to Agra and the Taj Mahal on day one, Agra to Jaipur via Fatehpur Sikri on day two, and Amber Fort before the drive back to Delhi on day three." },
    { question: "Which day is the longest drive?", answer: "Day 3, when you see Jaipur in the morning and drive about 280 km back to Delhi, roughly 5–6 hours." },
    { question: "How many kilometres is a 3-day Golden Triangle?", answer: "About 780 to 850 km in total, depending on your hotels, local sightseeing and any extra stops." },
    { question: "Can the trip start from Delhi Airport?", answer: "Yes. The driver can collect you from any terminal and head straight to Agra; see the [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page." },
    { question: "What if our Agra day falls on a Friday?", answer: "Run the circuit in reverse (Delhi → Jaipur → Agra → Delhi) so you reach the Taj Mahal on another day." },
    { question: "Is a 3-day trip good for elderly travellers?", answer: "It is tiring because of two long days. For elders, the 5-day plan with two nights in Jaipur is more comfortable." },
    { question: "Does the price include hotels and entry tickets?", answer: "No. What we quote is the car and the driver. Rooms, entry tickets, guides and meals are yours to pay separately." },
    { question: "Can we add Delhi sightseeing to a 3-day plan?", answer: "Only a short stop fits. For a proper Delhi day, choose the 4-day plan, or add a day before or after the trip." },
    { question: "What is the best month for the 3-day Golden Triangle?", answer: "October to March is the most comfortable stretch. Between April and June, set out early each morning and take a break at midday." },
    { question: "Is a Tempo Traveller available for a larger group?", answer: "Yes, a Tempo Traveller is quoted at ₹26 per km for parties of nine or more. Give us your numbers and we confirm the vehicle." },
  ],
  related: [EXISTING.delhiAgra.slug, "agra-to-jaipur-taxi", "jaipur-to-delhi-taxi", "agra-to-delhi-taxi", "golden-triangle-4-days", "golden-triangle-sedan-taxi"],
  conclusion:
    "Three days by car is the fastest way to see the Golden Triangle's highlights: the Taj Mahal, Fatehpur Sikri and Jaipur, with one car and driver from Delhi and back. Expect two long driving days and little time in Delhi. Send us your start date and pickup point for a written quote.",
}
