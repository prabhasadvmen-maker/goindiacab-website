import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, WA, fareTable, range } from "./shared"

export const days4: GTPage = {
  slug: "golden-triangle-4-days",
  group: "itinerary",
  keyword: "golden triangle tour 4 days by car",
  secondary: ["golden triangle 4 days itinerary", "4 days golden triangle tour", "golden triangle tour package 4 days", "delhi agra jaipur 4 days", "4 day golden triangle taxi", "golden triangle tour cost"],
  label: "Golden Triangle 4 Days by Car",
  metaTitle: "Golden Triangle Tour 4 Days by Car – Itinerary and Cost",
  metaDescription:
    "Golden Triangle 4 days by car: day-wise itinerary for Delhi, Agra, Fatehpur Sikri and Jaipur, clockwise or anticlockwise, with km, drive times and taxi fares.",
  h1: "Golden Triangle Tour 4 Days by Car: Day-Wise Itinerary, Route and Cost",
  intro: [
    "A **4-day Golden Triangle by car** gives one day each to Delhi, Agra and Jaipur and a final drive back to Delhi, about 820–900 km in total. It is the most popular length because no day is overloaded and you still see all the major sights.",
    "Go India Cab provides one private car and driver from the first pickup to the last drop, with the route below as a starting point that you can change day by day. On this page you will find the plan for each day, the distances, the cost, a clockwise and anticlockwise comparison and answers to the questions travellers ask most.",
  ],
  image: { src: "/guest-photos/taj-mahal-gate-agra-large-group.jpg", alt: "Large group of travellers posing in front of the red sandstone great gateway of the Taj Mahal complex in Agra", photo: true, position: "50% 45%" },
  photos: [
    { section: "Day 1: Delhi Sightseeing", src: "/guest-photos/india-gate-delhi-guests-with-driver.jpg", alt: "Three travellers and their driver standing in front of India Gate in New Delhi", width: 576, height: 920, caption: "India Gate, New Delhi, on the first day" },
    { section: "Day 2: Delhi to Agra and the Taj Mahal", src: "/guest-photos/taj-mahal-agra-guests-on-bench.jpg", alt: "Four travellers seated on a bench with the Taj Mahal and its gardens behind them in Agra", width: 960, height: 1280, caption: "A bench in the Taj Mahal gardens, Agra" },
    { section: "Day 3: Agra to Jaipur via Fatehpur Sikri", src: "/guest-photos/fatehpur-sikri-jama-masjid-tour-group.jpg", alt: "Group of travellers in the red sandstone courtyard of the Jama Masjid at Fatehpur Sikri", width: 1200, height: 900, caption: "Fatehpur Sikri, the stop between Agra and Jaipur" },
    { section: "Day 4: Jaipur Sightseeing and the Return to Delhi", src: "/guest-photos/amber-fort-jaipur-ganesh-pol-group.jpg", alt: "Travellers standing below the painted Ganesh Pol gateway at Amber Fort, Jaipur", width: 960, height: 1280, caption: "Ganesh Pol, Amber Fort, Jaipur, before the drive back to Delhi" },
  ],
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
        { t: "p", text: "Day 1 is Delhi sightseeing by car. Day 2 drives 230 km to Agra for the Taj Mahal and Agra Fort. Day 3 continues 240 km to Jaipur with a stop at Fatehpur Sikri. Day 4 covers Amber Fort and Jaipur's old city before the 270–290 km drive back to Delhi or the airport. The same car and driver stay with you throughout." },
        { t: "p", text: "Compared with the [Golden Triangle 3 days](/golden-triangle-3-days) plan, four days removes the rush, and compared with the [5-day plan](/golden-triangle-5-days) it keeps a single night in Jaipur. For most first visits it is the best balance of time and cost." },
      ],
    },
    {
      h2: "Golden Triangle 4 Days Itinerary at a Glance",
      blocks: [
        {
          t: "table",
          head: ["Day", "Where", "Night"],
          rows: [
            ["1", "Delhi sightseeing, old and new", "Delhi"],
            ["2", "Delhi to Agra, Taj Mahal and Agra Fort", "Agra"],
            ["3", "Agra to Jaipur via Fatehpur Sikri", "Jaipur"],
            ["4", "Jaipur sightseeing, then back to Delhi", "Delhi or flight home"],
          ],
          caption: "The clockwise order; the anticlockwise order is compared below.",
        },
      ],
    },
    {
      h2: "Day 1: Delhi Sightseeing",
      blocks: [
        { t: "p", text: "Morning in Old Delhi: Red Fort (now open every day), Jama Masjid and a walk or rickshaw ride through Chandni Chowk. Afternoon in New Delhi: India Gate, Humayun's Tomb and Qutub Minar, or the Lotus Temple and Akshardham if you prefer. The car waits at each stop. Night in Delhi." },
        { t: "p", text: "You cover about 60 to 80 km in the city, spread through the day. Old Delhi works best early, before the lanes fill, and the wide roads of New Delhi suit the afternoon. For more on local trips, see our [cab service in Delhi](/cab-service-in-delhi) page." },
        { t: "p", text: "If the weather is hazy or very hot, move the open-air sights to the morning and keep museums, markets and a long lunch for the afternoon." },
      ],
    },
    {
      h2: "Day 2: Delhi to Agra and the Taj Mahal",
      blocks: [
        { t: "p", text: "Leave at 7 AM on the Yamuna Expressway and reach Agra by about 11 AM. Taj Mahal first, then lunch and Agra Fort. Late afternoon at the Itimad-ud-Daulah tomb or Mehtab Bagh for the Taj at sunset. Night in Agra." },
        { t: "p", text: "The drive is about 230 km and takes 3.5 to 4 hours. The whole route is covered on our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page." },
        TAJ_NOTE,
        { t: "p", text: "Tickets for the Taj Mahal can be bought online, which saves time at the counter. Carry the same photo ID that you booked with, and avoid bringing large bags inside." },
      ],
    },
    {
      h2: "Day 3: Agra to Jaipur via Fatehpur Sikri",
      blocks: [
        { t: "p", text: "Leave Agra at 8–9 AM. Fatehpur Sikri is about 40 km out; allow 1.5–2 hours. Lunch on NH-21, then on to Jaipur by mid to late afternoon. Evening at the Hawa Mahal and the bazaars of the pink city. Night in Jaipur." },
        { t: "p", text: "The distance is about 240 km, and the driving time is 4.5 to 5 hours plus your stops. For more on the road, see our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page, which also covers the Abhaneri stepwell." },
        { t: "p", text: "The stop at Fatehpur Sikri works best with a guide for about two hours. Afterwards, the highway to Jaipur is quick, and lunch near Bharatpur breaks the drive. If you reach Jaipur by sunset, a short walk near the old city gates gives you a first taste of the Pink City." },
      ],
    },
    {
      h2: "Day 4: Jaipur Sightseeing and the Return to Delhi",
      blocks: [
        { t: "p", text: "Amber Fort at opening time, Jal Mahal photo stop, then City Palace and Jantar Mantar. Leave Jaipur by 1–2 PM for Delhi, arriving early evening. For an international flight that night, the car goes straight to the airport." },
        { t: "p", text: "The drive back is 270 to 290 km and takes five to six hours. Our [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) page has a table of departure times for different flights." },
        { t: "p", text: "Because the return drive is long, aim to leave Jaipur by early afternoon. Keep purchases from the bazaar in the boot, and ask the driver to plan a tea stop about halfway. The airport and hotels in Delhi are reached by the ring road, so he will choose the route that suits your destination." },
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
        { t: "map", title: "Golden Triangle 4-day route by road: Delhi, Agra, Jaipur and back to Delhi", origin: "New Delhi", via: "Agra to:Jaipur", destination: "New Delhi" },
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
        { t: "p", text: `Both directions use the same legs: the [cab from Delhi to Agra](${EXISTING.delhiAgra.href}), [Agra to Jaipur taxi](/agra-to-jaipur-taxi) and [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi), or for the reverse, [Delhi to Jaipur](${EXISTING.delhiJaipur.href}) and the [drive from Agra back to Delhi](/agra-to-delhi-taxi).` },
        { t: "p", text: "The Taj Mahal is closed on Fridays, so the direction often depends on the day your group is in Agra. Tell us your dates and we suggest the order that avoids a closed day." },
      ],
    },
    {
      h2: "Golden Triangle 4 Days Tour Cost by Car",
      blocks: [
        { t: "p", text: "Think of the price as kilometres times the per-km rate of your car. Over roughly 820 to 900 km across four days, the table below gives that basic kilometre amount, with the extras listed after it." },
        fareTable(820, 900, "Estimate for ≈820–900 km over 4 days. Driver allowance for 3 nights, tolls, parking, state entry tax and GST are extra."),
        EXTRAS_NOTE,
        { t: "ol", items: [
          "**Your choice of car.** A sedan is the cheapest per km, while an Ertiga or Innova Crysta costs more in exchange for space.",
          "**Actual distance.** Where your hotels are and any side trips decide the exact number within 820–900 km.",
          "**Driver allowance.** The driver stays away from home for three nights, so a nightly allowance appears as a separate line.",
          "**Tolls and parking.** Added as they occur, backed by receipts.",
          "**Outside the quote.** You settle hotels, monument tickets, guides and meals yourself.",
        ] },
      ],
    },
    {
      h2: "Choosing the Right Car for Four Days",
      blocks: [
        { t: "table", head: ["Travellers", "Suggested car"], rows: [["2–3 people", `[Sedan](${VEHICLE.sedan.href})`], ["4–6 people or more luggage", `[Ertiga](${VEHICLE.ertiga.href})`], ["Comfort on the long Day 4 drive, elders, 5–7 people", `[Innova Crysta](${VEHICLE.crysta.href})`], ["9 or more people", "Tempo Traveller, quoted at ₹26 per km"]] },
        { t: "p", text: "Day 4 is the longest drive of the trip, and the car becomes your base for four days, so extra legroom is worth a small difference in the fare." },
      ],
    },
    {
      h2: "Pickup, Drop and Hotels",
      blocks: [
        { t: "p", text: "Pickup on Day 1 is from your Delhi hotel or home, or from the airport if you land that morning. Each evening the driver drops you at your hotel and confirms the next morning's start time. You book the hotels; the driver only needs the address. On Day 4 the drop can be your Delhi hotel, a railway station or any airport terminal." },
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
    {
      h2: "Best Time of Day at Each Sight",
      blocks: [
        { t: "table", head: ["Sight", "Best time", "Why"], rows: [["Taj Mahal", "Dawn, or the hour before closing", "Soft light across the marble and thinner crowds than at noon"], ["Red Fort and Chandni Chowk", "Mid-morning", "Shops have opened, yet the lanes are still manageable"], ["Fatehpur Sikri", "Before noon", "The courtyards are bright and the stone is not yet scorching"], ["Amber Fort", "As soon as it opens", "You see it before the sun climbs and the tour buses arrive"], ["Hawa Mahal", "Sunrise to mid-morning", "Its east-facing front lights up with the early sun"]] },
        { t: "p", text: "Your driver sets each morning's start with these hours in mind, and you can change the timing whenever you like." },
      ],
    },
    {
      h2: "Best Season for a 4-Day Golden Triangle Trip",
      blocks: [
        { t: "table", head: ["Season", "Months", "What to expect"], rows: [["Winter", "October to March", "Mild days that suit long walks at monuments, with some fog at dawn in December and January"], ["Pre-monsoon heat", "April to June", "Afternoons can be punishing, so do your sightseeing early and stay indoors after lunch"], ["Monsoon", "July to September", "Fewer visitors, fresh green fields and occasional heavy rain"]], caption: "General patterns; weather changes from year to year." },
        { t: "p", text: "Four days is a compact plan, so in the hot months start early and give the middle of the day to rest. In winter, look at the morning fog forecast before setting out early on the expressway, because visibility sometimes slows traffic." },
      ],
    },
    {
      h2: "Optional Changes to the 4-Day Plan",
      blocks: [
        { t: "ul", items: [
          "**Skip Delhi sightseeing** if you have seen it before, and start the trip on Day 2. The fare drops by the local km.",
          "**Swap Fatehpur Sikri for Abhaneri**: the Chand Baori stepwell is about 8 km off the highway before Jaipur.",
          "**End in Agra or Jaipur**: if you are flying out from Jaipur, the last drive is not needed and the fare reduces.",
          "**Add a fifth day** for two nights in Jaipur with the [5-day plan](/golden-triangle-5-days).",
        ] },
      ],
    },
    {
      h2: "Family, Elders and Solo Travellers: Tips for Four Days",
      blocks: [
        { t: "ul", items: [
          "**Small children:** if you need a child seat, mention it when you book, and expect short halts on the longer drives.",
          "**Older guests:** the Innova Crysta is simpler to board; at Amber Fort jeeps carry you up, and at the Taj an electric bus covers the stretch to the gate.",
          "**Women and solo guests:** the chauffeur's name, number and car registration reach you ahead of time, so someone at home can follow your trip.",
          "**Food and health:** share any medicine or diet needs early, and we plan the halts around them. Useful items are slip-on shoes, a scarf for mosques, a power bank and a refillable water bottle.",
        ] },
      ],
    },
    {
      h2: "How to Book the 4-Day Golden Triangle by Car",
      blocks: [
        { t: "ol", items: [
          "Use the form on this page or message [WhatsApp](" + WA + ") with the first travel date, your Delhi pickup point, how many of you are travelling and how much luggage you carry.",
          "We send back a quote in rupees showing the car, the approximate kilometres and each extra item.",
          "Once you agree, pay the booking advance stated in it.",
          "Shortly before day one you get the driver's name, phone number and the vehicle's details.",
        ] },
        { t: "p", text: "For the wider picture, see our [Golden Triangle taxi](/golden-triangle-taxi) and [private car with driver](/golden-triangle-private-car-with-driver) pages. Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
  ],
  faqs: [
    { question: "Is 4 days enough for Delhi, Agra and Jaipur?", answer: "Yes. Four days gives one full day in each city and a final drive back to Delhi, which is why it is the most booked plan." },
    { question: "How many km is a 4-day Golden Triangle?", answer: "About 820–900 km including local sightseeing in each city." },
    { question: "What does a 4-day Golden Triangle taxi cost?", answer: `Roughly ${range(820, 900, RATE.sedan)} in a sedan, ${range(820, 900, RATE.ertiga)} in an Ertiga and ${range(820, 900, RATE.crysta)} in an Innova Crysta for the km, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "Which direction is better for 4 days?", answer: "Clockwise if your Agra day is not a Friday. Anticlockwise gives a shorter final drive and a sunrise Taj visit on the last morning." },
    { question: "What is the best 4-day Golden Triangle itinerary?", answer: "Delhi sightseeing on day one, Agra on day two, Jaipur via Fatehpur Sikri on day three, and Amber Fort before the drive back to Delhi on day four." },
    { question: "Can we change the plan during the trip?", answer: "Yes. Tell the driver and the booking team; the fare is adjusted to the km actually driven." },
    { question: "Does the driver stay with us overnight?", answer: "The driver stays in the same city and arranges their own accommodation, which the driver allowance covers." },
    { question: "Does the price include hotels and entry tickets?", answer: "No. What we quote is the car and the driver. Rooms, entry tickets, guides and meals are yours to pay separately." },
    { question: "The Taj Mahal is closed on Fridays: how does that affect the plan?", answer: "Choose the direction so that Agra does not fall on a Friday. Tell us your dates and we suggest the order." },
    { question: "Can you pick us up from Delhi Airport on day one?", answer: "Yes. Send your flight number and the driver waits at the terminal, then either begins sightseeing or drops you at your hotel first." },
    { question: "What is the best month for the 4-day Golden Triangle?", answer: "The winter months, October to March, are the most comfortable. From April to June, start every day early and rest around noon." },
    { question: "Is a Tempo Traveller available for a larger group?", answer: "Yes. For nine or more people we quote a Tempo Traveller at ₹26 per km; tell us the group size and we confirm." },
  ],
  related: ["golden-triangle-3-days", "golden-triangle-5-days", EXISTING.delhiAgra.slug, "agra-to-jaipur-taxi", "jaipur-to-delhi-taxi", "golden-triangle-ertiga-taxi"],
  conclusion:
    "Four days by car is the best balance for most travellers: Delhi, Agra and Jaipur each get a full day, and Fatehpur Sikri fits on the way. Choose clockwise or anticlockwise around your Agra day, pick the car for your group, and send us the dates for a written quote.",
}
