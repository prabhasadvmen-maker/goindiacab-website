import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, WA, fareTable, range } from "./shared"

export const days5: GTPage = {
  slug: "golden-triangle-5-days",
  group: "itinerary",
  keyword: "golden triangle tour 5 days by car",
  secondary: ["golden triangle 5 days itinerary", "5 days golden triangle tour", "golden triangle tour package 5 days", "delhi agra jaipur 5 days by car", "5 day golden triangle taxi", "golden triangle tour cost"],
  label: "Golden Triangle 5 Days by Car",
  metaTitle: "Golden Triangle Tour 5 Days by Car – Itinerary and Cost",
  metaDescription:
    "Golden Triangle 5 days by car: day-wise itinerary for Delhi, Agra, Fatehpur Sikri and Jaipur, two nights in Jaipur, drive times and fare estimates.",
  h1: "Golden Triangle Tour 5 Days by Car: Day-Wise Itinerary, Route and Cost",
  intro: [
    "A **5-day Golden Triangle by car** adds a second night in Jaipur to the classic route, for about 880–960 km in total. You get a full day in Delhi, an unhurried Agra, Fatehpur Sikri on the way to Rajasthan and a whole day in Jaipur before the drive back.",
    "It suits families, elders and anyone who wants evenings free rather than spent in the car. One Go India Cab car and driver stay with you for all five days. Below you will find the plan for each day, the distances, the cost, the best hour for every sight and the answers to the questions travellers ask most.",
  ],
  image: { src: "/guest-photos/taj-mahal-agra-international-tour-group.jpg", alt: "Large group of travellers posing with the Taj Mahal behind them on a Golden Triangle tour by car", photo: true, position: "50% 60%" },
  photos: [
    { section: "Day 1: Delhi Sightseeing", src: "/guest-photos/india-gate-delhi-tour-group.jpg", alt: "Group of travellers standing together in front of India Gate in New Delhi", width: 1200, height: 900, caption: "India Gate, New Delhi: a usual stop on the first afternoon" },
    { section: "Day 2: Delhi to Agra and the Taj Mahal", src: "/guest-photos/taj-mahal-agra-large-tour-group.jpg", alt: "Large group of travellers posing together at the Taj Mahal in Agra", width: 1200, height: 900, caption: "A group at the Taj Mahal, Agra, on day two" },
    { section: "Day 3: Agra to Jaipur via Fatehpur Sikri", src: "/guest-photos/fatehpur-sikri-panch-mahal-tour-group.jpg", alt: "Group of travellers in front of the five-storey Panch Mahal at Fatehpur Sikri", width: 900, height: 1200, caption: "Panch Mahal, Fatehpur Sikri, on the road to Jaipur" },
    { section: "Day 4: A Full Day in Jaipur", src: "/guest-photos/amber-fort-jaipur-ganesh-pol-group.jpg", alt: "Travellers standing below the painted Ganesh Pol gateway at Amber Fort, Jaipur", width: 960, height: 1280, caption: "Ganesh Pol, Amber Fort, Jaipur: best seen when the fort opens" },
  ],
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
        { t: "p", text: "The extra day goes to Jaipur, which has the most to see and the most spread-out sights. With two nights there you can see Amber Fort in the cool of the morning, rest in the afternoon and go up to Nahargarh for the evening view, instead of rushing Amber and driving to Delhi on the same day. No single day has more than about five hours of driving." },
        { t: "p", text: "Compared with the shorter [Golden Triangle 4 days](/golden-triangle-4-days) plan, five days gives each city a proper morning and an evening to yourself. Compared with the [6-day plan](/golden-triangle-6-days), it skips the arrival-rest day, which suits travellers who are already in Delhi and ready to start." },
      ],
    },
    {
      h2: "Golden Triangle 5 Days Itinerary at a Glance",
      blocks: [
        {
          t: "table",
          head: ["Day", "Where", "Night"],
          rows: [
            ["1", "Delhi sightseeing", "Delhi"],
            ["2", "Delhi to Agra, Taj Mahal and Agra Fort", "Agra"],
            ["3", "Agra to Jaipur via Fatehpur Sikri", "Jaipur"],
            ["4", "Jaipur: Amber Fort, City Palace, Hawa Mahal", "Jaipur"],
            ["5", "Jaipur to Delhi, then drop or flight", "Home or onward"],
          ],
          caption: "The classic order; it can also be run in reverse, starting in Jaipur.",
        },
      ],
    },
    {
      h2: "Day 1: Delhi Sightseeing",
      blocks: [
        { t: "p", text: "Pickup from your hotel. Old Delhi in the morning (Red Fort, Jama Masjid, Chandni Chowk), New Delhi in the afternoon (Humayun's Tomb, India Gate, Qutub Minar). Night in Delhi." },
        { t: "p", text: "Old Delhi is best before the lanes fill up, so a start around 8:30 or 9 AM works well. The afternoon is slower, with wide roads and gardens, which is a gentle pace after a flight. If you land late the night before, ask us to move the start to 10 AM." },
        { t: "p", text: "If you have time after lunch, the National Museum or a rickshaw ride around Connaught Place gives you a different side of the capital, away from the monuments." },
      ],
    },
    {
      h2: "Day 2: Delhi to Agra and the Taj Mahal",
      blocks: [
        { t: "p", text: "A relaxed 8 AM start on the Yamuna Expressway. Afternoon at the Taj Mahal and Agra Fort; sunset from Mehtab Bagh. Night in Agra." },
        { t: "p", text: "The drive is about 230 km and takes close to four hours. Lunch at an expressway food court keeps the schedule easy. For the full drive, see our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page." },
        TAJ_NOTE,
        { t: "p", text: "Buying tickets online and carrying a photo ID saves time at the gate. Dress lightly, wear comfortable shoes and keep large bags in the car." },
      ],
    },
    {
      h2: "Day 3: Agra to Jaipur via Fatehpur Sikri",
      blocks: [
        { t: "p", text: "Optional sunrise at the Taj, breakfast, then Fatehpur Sikri on the way out of Agra. Lunch on the highway and arrival in Jaipur by late afternoon. Free evening. Night in Jaipur." },
        { t: "p", text: "The distance is about 240 km. Fatehpur Sikri lies roughly 40 km from Agra on the same road, and a visit takes about two hours. Abhaneri's Chand Baori stepwell is an optional hour more. The full drive is covered on our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page." },
        { t: "p", text: "Many guests ask whether to hire a guide at Fatehpur Sikri. For a first visit, a licensed guide at the entrance is worth it, because the buildings have little signage and the stories behind the courtyards are the interesting part." },
      ],
    },
    {
      h2: "Day 4: A Full Day in Jaipur",
      blocks: [
        { t: "p", text: "Amber Fort at opening, Jal Mahal on the way back, lunch, then City Palace, Jantar Mantar and the Hawa Mahal. In the evening drive up to Nahargarh Fort for the view over the city. Night in Jaipur." },
        { t: "p", text: "This is the day that makes five days worthwhile. You travel only 50 to 60 km, mostly in short hops, so there is time for a long lunch, a bazaar walk or a rest in the hotel before the evening." },
        { t: "p", text: "Pace the day around the heat. Amber Fort is best at the opening hour, the City Palace and observatory suit the late morning, and the bazaars are most pleasant after 4 PM when the lanes come alive and the shade returns." },
      ],
    },
    {
      h2: "Day 5: Jaipur to Delhi",
      blocks: [
        { t: "p", text: "A late breakfast and some shopping in Jaipur, then the drive to Delhi on NH-48 or the expressway route. Drop at your Delhi hotel or the airport." },
        { t: "p", text: "The drive is 270 to 290 km and takes four and a half to six hours. For a flight, leave early and keep a buffer; our [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) page has a departure table for evening and late-night flights." },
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
        { t: "map", title: "Golden Triangle 5-day route by road: Delhi, Agra, Jaipur and back to Delhi", origin: "New Delhi", via: "Agra to:Jaipur", destination: "New Delhi" },
      ],
    },
    {
      h2: "Golden Triangle 5 Days Tour Cost by Car",
      blocks: [
        { t: "p", text: "The cost follows the distance and the per-km rate of the car you choose. For about 880 to 960 km over five days, the estimates below apply to the kilometres alone." },
        fareTable(880, 960, "Estimate for ≈880–960 km over 5 days. Driver allowance for 4 nights, tolls, parking, state entry tax and GST are extra."),
        EXTRAS_NOTE,
        { t: "ol", items: [
          "**The car.** A sedan has the lowest per-km rate, and the Innova Crysta the highest of the three, with more room and comfort.",
          "**Total kilometres.** Your hotels and extra stops move the figure inside the 880–960 km range.",
          "**Driver allowance.** It is charged for each night the driver stays with you, and appears as its own line.",
          "**Tolls and parking.** These are charged as per receipts.",
          "**Hotels and tickets.** Our quote covers the car and driver only; hotels, monument tickets and meals are paid separately.",
        ] },
      ],
    },
    {
      h2: "Choosing the Right Car for Five Days",
      blocks: [
        { t: "table", head: ["Travellers", "Suggested car"], rows: [["1–3 people with two large suitcases", `[Sedan](${VEHICLE.sedan.href})`], ["4–5 people or more luggage", `[Ertiga](${VEHICLE.ertiga.href})`], ["5–7 people, elders, long days", `[Innova Crysta](${VEHICLE.crysta.href})`], ["9 or more people", "Tempo Traveller, quoted at ₹26 per km"]] },
        { t: "p", text: "Over five days the car becomes your base, so comfort counts for more than on a single transfer. A bigger car also means the shopping from Jaipur fits in the boot on the last day." },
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
    {
      h2: "Best Season for a 5-Day Golden Triangle Trip",
      blocks: [
        { t: "table", head: ["Season", "Months", "What to expect"], rows: [["Winter and spring", "October to March", "The most comfortable weather for sightseeing, though winter mornings can be foggy"], ["Hot months", "April to June", "Very warm afternoons; start early and rest at midday"], ["Monsoon", "July to September", "Fewer crowds, green scenery and a few heavy showers"]], caption: "General patterns; weather changes from year to year." },
        { t: "p", text: "Most travellers choose October to March. In the hot months, the early start and the afternoon rest built into the five-day plan help a great deal." },
      ],
    },
    {
      h2: "Food, Shopping and Rest Along the Way",
      blocks: [
        { t: "p", text: "Five days leave room for the things a shorter trip squeezes out. Delhi has street food in Chandni Chowk, Agra is known for its marble inlay and leather goods, and Jaipur is the place for block-printed cotton, blue pottery, jewellery and rugs. Ask your driver for an honest opinion on where to eat, and agree on prices in the shops before you buy." },
        { t: "ul", items: [
          "Eat a proper breakfast on Days 2, 3 and 5, because they begin with a long drive.",
          "Choose busy restaurants for lunch on the highway; the food is usually fresher.",
          "Keep Day 4 evening free for the Jaipur bazaars, which stay lively after dark.",
          "Leave space in the boot for shopping, and tell us early if you expect large purchases.",
        ] },
      ],
    },
    {
      h2: "Travelling with Family or Elders",
      blocks: [
        { t: "ul", items: [
          "Ask for a car with space to recline: the [Innova Crysta](" + VEHICLE.crysta.href + ") has the most legroom on long days.",
          "At Amber Fort, jeeps run from the base up to the fort for those who would rather not walk the ramp.",
          "At the Taj Mahal, electric buses and golf carts run from the parking to the gate, so the walk is short.",
          "Plan the afternoon of Day 4 as rest time in Jaipur; the heat from April to June makes midday sightseeing hard.",
        ] },
        { t: "p", text: "Solo travellers and women receive the driver's name, number and car plate in advance, and can share them with someone at home. Tell us about any medicine or diet needs so that meal stops are planned around them." },
      ],
    },
    {
      h2: "Pickup and Drop Points",
      blocks: [
        { t: "p", text: "The trip starts from any Delhi NCR address or Delhi Airport. If you would rather fly out of Jaipur at the end, the car can drop you at Jaipur Airport on Day 5 instead; tell us when booking so the quote is worked out for that plan." },
        { t: "p", text: `Need only part of the route? Book the [Delhi to Agra cab](${EXISTING.delhiAgra.href}), an [Agra to Jaipur one way cab](/agra-to-jaipur-taxi) or a [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) individually.` },
      ],
    },
    {
      h2: "What to Pack and Carry",
      blocks: [
        { t: "p", text: "Dress for walking and for shade. Comfortable shoes matter more than anything else, because you remove them at several temples and mosques, so slip-ons are easier. Carry a scarf for mosques, sunglasses and a hat for daytime, and a light jacket for winter mornings and evenings." },
        { t: "ul", items: [
          "A photo ID for monument entry, and a printed or saved copy of your passport for foreign visitors.",
          "A water bottle, which the driver can refill, and a few snacks for the longer drives.",
          "A power bank, because photos and maps drain a phone quickly over a full day.",
          "Small notes for washrooms, tips and street purchases.",
        ] },
      ],
    },
    {
      h2: "How to Book the 5-Day Golden Triangle by Car",
      blocks: [
        { t: "ol", items: [
          "Send your start date, Delhi pickup, number of travellers and bags through the form on this page or [WhatsApp](" + WA + ").",
          "We reply with a written quote in rupees naming the car, the estimated distance and each extra charge.",
          "Confirm the plan and pay the booking advance stated in the quote.",
          "Before day one you receive the driver's name, phone number and vehicle details.",
        ] },
        { t: "p", text: "For the bigger picture, our [Golden Triangle taxi](/golden-triangle-taxi) and [private car with driver](/golden-triangle-private-car-with-driver) pages explain the options. Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
  ],
  faqs: [
    { question: "What is the best 5-day Golden Triangle itinerary?", answer: "Delhi day, drive to Agra, Agra to Jaipur via Fatehpur Sikri, a full day in Jaipur, then back to Delhi. It keeps every drive under about five to six hours." },
    { question: "How much is a 5-day Golden Triangle by car?", answer: `About ${range(880, 960, RATE.sedan)} in a sedan and ${range(880, 960, RATE.crysta)} in an Innova Crysta for the km, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "Is the 5-day plan good for a family with children?", answer: "Yes. No day has more than about six hours in the car, and the second night in Jaipur leaves an afternoon free to rest." },
    { question: "Why spend two nights in Jaipur?", answer: "Jaipur's sights are spread out and Amber Fort is best in the morning. Two nights let you see them without rushing and without a long drive on the same day." },
    { question: "How many kilometres is the 5-day Golden Triangle?", answer: "About 880 to 960 km in total, depending on your hotels, the route back from Jaipur and any extra stops." },
    { question: "Can we end the trip in Jaipur?", answer: "Yes. The car can drop you at Jaipur Airport or Jaipur Junction on Day 5, and the quote is adjusted for the shorter distance." },
    { question: "Can we add Abhaneri to the 5-day trip?", answer: "Yes. The Chand Baori stepwell is about 8 km off the Agra–Jaipur highway; it adds roughly an hour on Day 3." },
    { question: "Does the quote include hotels and entry tickets?", answer: "No. The quote covers the car and driver. Hotels, monument tickets, guides and meals are paid separately." },
    { question: "Can the tour run in reverse, starting from Jaipur?", answer: "Yes. The same five days work as Jaipur, Agra and Delhi. Tell us the order you prefer and we plan the drives to match." },
    { question: "What is the best month for the 5-day Golden Triangle?", answer: "October to March has the most comfortable weather. In April to June, start early and rest at midday." },
    { question: "Can you pick us up from Delhi Airport?", answer: "Yes. Share your flight details and the driver meets you at the terminal, and you can start Day 1 the next morning or the same day." },
    { question: "Is a Tempo Traveller available for a larger group?", answer: "Yes. For nine or more people a Tempo Traveller is quoted at ₹26 per km. Tell us the group size and we confirm the vehicle." },
  ],
  related: ["golden-triangle-4-days", "golden-triangle-6-days", "agra-to-jaipur-taxi", EXISTING.delhiJaipur.slug, "jaipur-to-delhi-taxi", "golden-triangle-innova-crysta-taxi"],
  conclusion:
    "Five days by car gives the Golden Triangle room to breathe, with two nights in Jaipur and no rushed mornings. It is the plan we suggest most often for families and elders. Share your dates and group size, and we send a written quote for the car you choose.",
}
