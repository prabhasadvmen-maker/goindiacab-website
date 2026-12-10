import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, LEG, RATE, VEHICLE, est, fareTable } from "./shared"
import { GT_IMG } from "./pillar"

/* ───────────────────────── DELHI AIRPORT TO JAIPUR ───────────────────────── */
const airportJaipur: GTPage = {
  slug: "delhi-airport-to-jaipur-taxi",
  group: "airport",
  keyword: "delhi airport to jaipur taxi",
  secondary: ["delhi airport to jaipur cab", "igi airport to jaipur taxi", "delhi airport to jaipur one way taxi"],
  label: "Delhi Airport to Jaipur Taxi",
  metaTitle: "Delhi Airport to Jaipur Taxi | IGI T1, T2, T3 Pickup",
  metaDescription:
    "Delhi Airport to Jaipur taxi from IGI T1, T2 or T3: about 265–275 km on NH-48 in 4.5–5.5 hours. Flight tracking, luggage space and one way fares.",
  h1: "Delhi Airport to Jaipur Taxi",
  intro: [
    "A **Delhi Airport to Jaipur taxi** picks you up at IGI Terminal 1, 2 or 3 and drives about 265–275 km to your Jaipur hotel, usually in 4.5–5.5 hours. Because the airport sits right beside NH-48, you skip central Delhi entirely. A sedan costs about " +
      est(270, RATE.sedan) +
      " one way before parking, tolls and taxes.",
    "Share your flight number and Go India Cab's driver tracks the landing, so an early or late flight does not leave you waiting at the kerb.",
  ],
  image: GT_IMG.airport,
  facts: [
    ["Pickup", "IGI T1 / T2 / T3"],
    ["Drop", "Jaipur hotel or address"],
    ["Distance", `${LEG.airportJaipur.km} km`],
    ["Drive time", LEG.airportJaipur.time],
  ],
  form: { trip: "Airport pickup and transfer", pickup: "Delhi Airport (IGI)", drop: "Jaipur", flight: true },
  sections: [
    {
      h2: "Delhi Airport to Jaipur: Quick Answer",
      blocks: [
        {
          t: "p",
          text: "From Delhi's Indira Gandhi International Airport to Jaipur is about **265–275 km** and **4.5–5.5 hours** by taxi. The car leaves the airport onto NH-48, passes Gurugram, Manesar, Neemrana and Shahpura, and enters Jaipur from the north, close to Amber. Your driver meets you after arrivals, loads the luggage and heads straight out of Delhi.",
        },
        {
          t: "p",
          text: "Landing in Delhi but going to Agra first? The [Delhi Airport to Agra taxi](" + EXISTING.airportAgra.href + ") page covers that transfer. For a city-to-city drive without the airport, see our [Delhi–Jaipur cab](" + EXISTING.delhiJaipur.href + ") page.",
        },
      ],
    },
    {
      h2: "How the Pickup Works at Delhi Airport",
      blocks: [
        {
          t: "ol",
          items: [
            "Send your flight number, date, terminal and the number of bags when booking.",
            "Before the trip you receive the driver's name, mobile number and car number.",
            "The driver tracks the flight and arrives for the actual landing time.",
            "After immigration and baggage, call or WhatsApp the driver; you are guided to the pickup point outside arrivals.",
            "Bags go in the boot and the car leaves for Jaipur.",
          ],
        },
        {
          t: "table",
          head: ["Terminal", "Used for", "Note"],
          rows: [
            ["T3", "International and many domestic flights", "Most long-haul arrivals land here"],
            ["T2", "Domestic flights of some airlines", "Next to T3"],
            ["T1", "Domestic flights, mainly low-cost airlines", "Separate building; tell us if your terminal changes"],
          ],
        },
        {
          t: "p",
          text: "International arrivals usually take 45–90 minutes from landing to the exit. Airport parking while the driver waits is charged as per the receipt.",
        },
      ],
    },
    {
      h2: "Route from IGI Airport to Jaipur",
      blocks: [
        {
          t: "stops",
          title: "Airport to Jaipur on NH-48",
          stops: [
            { name: "IGI Airport", km: "0 km", note: "Exit via Mahipalpur onto NH-48." },
            { name: "Gurugram and Manesar", km: "≈15–50 km", note: "The busiest stretch; slow at office peak hours." },
            { name: "Neemrana", km: "≈120 km", note: "Good place for a meal or tea break, about halfway." },
            { name: "Kotputli and Shahpura", km: "≈160–210 km", note: "Highway towns with fuel and food." },
            { name: "Jaipur", km: "≈265–275 km", note: "Arrive from the north via Amer Road; drop at your hotel." },
          ],
        },
        { t: "map", title: "Delhi Airport to Jaipur by road", origin: "Indira Gandhi International Airport, New Delhi", destination: "Jaipur" },
        {
          t: "p",
          text: "Some drivers use the Delhi–Mumbai Expressway via Sohna and the Jaipur–Bandikui link instead, especially when NH-48 is congested at Gurugram. Your driver picks the route on the day.",
        },
      ],
    },
    {
      h2: "Delhi Airport to Jaipur Taxi Fare",
      blocks: [
        fareTable(270, 270, "One-way estimate for about 270 km. Airport parking, tolls, state entry tax where it applies, night charge and GST are extra."),
        EXTRAS_NOTE,
      ],
    },
    {
      h2: "Luggage and Choosing the Right Car",
      blocks: [
        {
          t: "table",
          head: ["Travellers and bags", "Suggested car"],
          rows: [
            ["1–2 people, up to 2 large suitcases + cabin bags", `[Sedan](${VEHICLE.sedan.href})`],
            ["2–3 people, 3–4 large suitcases", `[Ertiga](${VEHICLE.ertiga.href}) with the third row folded`],
            ["4–6 people, 5 or more large suitcases", `[Innova Crysta](${VEHICLE.crysta.href})`],
          ],
        },
        { t: "p", text: "Tell us about golf bags, prams or wheelchairs when booking so we send a car with enough space." },
      ],
    },
    {
      h2: "Landing at Night",
      blocks: [
        {
          t: "p",
          text: "Many international flights reach Delhi between midnight and 5 AM. The roads are empty and the drive is quicker, but a night charge applies for driving between 10 PM and 6 AM. If you are tired, rest at an Aerocity hotel next to the airport and leave for Jaipur after breakfast; the car can pick you up from the hotel instead.",
        },
      ],
    },
    {
      h2: "Continue the Golden Triangle from Jaipur",
      blocks: [
        {
          t: "p",
          text: "Starting your trip in Jaipur means the circuit runs anticlockwise: Jaipur, then the [Agra–Jaipur road](/agra-to-jaipur-taxi) in reverse with Fatehpur Sikri, then Agra and back to Delhi. Keep the same car for the whole trip by booking a [Golden Triangle taxi](/golden-triangle-taxi) from the airport.",
        },
      ],
    },
    {
      h2: "Drop Points in Jaipur",
      blocks: [
        { t: "p", text: "The car takes you to the door of any Jaipur address. Arriving from Delhi, you enter the city from the north, so:" },
        { t: "ul", items: ["**Amer Road hotels** are reached first, about 15 minutes before the city centre.", "**Old city and C-Scheme hotels** are another 20–40 minutes through city traffic.", "**Jaipur Junction railway station** and **Jaipur International Airport** at Sanganer are also common drops if you are connecting onward."] },
        { t: "p", text: "If your plan is to fly from Delhi to Jaipur instead, compare the total time: an hour's flight plus check-in, security and the airport transfers at both ends often adds up to about as long as the drive, and the taxi takes you door to door with all your luggage." },
      ],
    },
  ],
  faqs: [
    { question: "Can we stop for food on the way to Jaipur?", answer: "Yes. Neemrana, roughly halfway, and the food courts around Behror and Kotputli are the usual stops. Tell the driver whenever you need a break." },
    { question: "How far is Jaipur from Delhi Airport?", answer: "About 265–275 km by road on NH-48, depending on your hotel in Jaipur." },
    { question: "How long does the taxi from Delhi Airport to Jaipur take?", answer: "Usually 4.5–5.5 hours. Late-night drives are quicker; weekday evening traffic around Gurugram can add an hour." },
    { question: "What is the Delhi Airport to Jaipur taxi fare?", answer: `About ${est(270, RATE.sedan)} in a sedan, ${est(270, RATE.ertiga)} in an Ertiga and ${est(270, RATE.crysta)} in an Innova Crysta one way, before parking, tolls, state tax, night charge and GST.` },
    { question: "Will the driver wait if my flight is delayed?", answer: "Yes. The driver tracks your flight and comes for the actual landing time. Very long delays may add waiting charges, which we tell you about first." },
    { question: "Which terminal do international flights use?", answer: "Terminal 3. Domestic flights use T1, T2 or T3 depending on the airline; check your boarding pass." },
  ],
  related: [EXISTING.airportAgra.slug, "golden-triangle-airport-transfer", EXISTING.delhiJaipur.slug, "jaipur-to-delhi-taxi", "golden-triangle-6-days"],
  conclusion:
    "A Delhi Airport to Jaipur taxi takes you from the arrivals hall to your Jaipur hotel in about five hours without entering central Delhi. Send your flight number, terminal and luggage count, and we reply with a written one-way fare and the driver's details before you land.",
}

/* ───────────────────────── GOLDEN TRIANGLE AIRPORT TRANSFER ───────────────────────── */
const airportTransfer: GTPage = {
  slug: "golden-triangle-airport-transfer",
  group: "airport",
  keyword: "golden triangle airport transfer",
  secondary: ["delhi airport golden triangle pickup", "jaipur airport taxi golden triangle", "agra airport transfer"],
  label: "Golden Triangle Airport Transfer",
  metaTitle: "Golden Triangle Airport Transfer | Delhi, Jaipur & Agra",
  metaDescription:
    "Golden Triangle airport transfers: start your Delhi–Agra–Jaipur trip at Delhi Airport and finish at Delhi or Jaipur Airport. Flight tracking and luggage help.",
  h1: "Golden Triangle Airport Transfer",
  intro: [
    "A **Golden Triangle airport transfer** starts or ends your Delhi–Agra–Jaipur trip at the airport instead of a hotel. Go India Cab picks you up at Delhi Airport and drives straight to Delhi, Agra or Jaipur, and at the end of the trip drops you at Delhi or Jaipur Airport, timed to your flight.",
    "It can be a single one-way transfer or the first and last legs of a full Golden Triangle booking with the same car.",
  ],
  image: GT_IMG.airport,
  facts: [
    ["Airports", "Delhi IGI, Jaipur, Agra"],
    ["Pickup", "Arrivals, any terminal"],
    ["Flight tracking", "Yes, share flight no."],
    ["Cars", "Sedan, Ertiga, Crysta"],
  ],
  form: { trip: "Airport pickup and transfer", pickup: "Delhi Airport (IGI)", drop: "", flight: true },
  sections: [
    {
      h2: "Airport Transfers on the Golden Triangle: How It Works",
      blocks: [
        {
          t: "p",
          text: "Most visitors fly into **Delhi (IGI)**, which has the most international flights. From there you can begin the circuit in any of the three cities. At the end, you either return to Delhi Airport or, if your flight leaves from **Jaipur International Airport**, finish there and avoid the drive back to Delhi. **Agra Airport** has limited domestic flights, so it is rarely used for the circuit.",
        },
        {
          t: "p",
          text: "Every transfer is a private car for your group only. You share the flight number, the driver tracks it, and you are collected after you clear arrivals.",
        },
      ],
    },
    {
      h2: "Common Golden Triangle Airport Transfers",
      blocks: [
        {
          t: "table",
          head: ["Transfer", "Distance", "Drive time", "Sedan estimate"],
          rows: [
            ["Delhi Airport → Delhi hotel", "15–30 km", "30–75 min", "Quoted by area"],
            [`[Delhi Airport → Agra](${EXISTING.airportAgra.href})`, `${LEG.airportAgra.km} km`, LEG.airportAgra.time, est(245, RATE.sedan)],
            ["[Delhi Airport → Jaipur](/delhi-airport-to-jaipur-taxi)", `${LEG.airportJaipur.km} km`, LEG.airportJaipur.time, est(270, RATE.sedan)],
            ["[Jaipur → Delhi Airport](/jaipur-to-delhi-taxi)", "≈265–285 km", "4.5–5.5 h", est(275, RATE.sedan)],
            ["[Agra → Delhi Airport](/agra-to-delhi-taxi)", "≈235–250 km", "4–4.5 h", est(245, RATE.sedan)],
          ],
          caption: "One-way sedan estimates (km × ₹11). Airport parking, tolls, state entry tax, night charge and GST are extra.",
        },
      ],
    },
    {
      h2: "Flight Arrival Coordination",
      blocks: [
        {
          t: "ol",
          items: [
            "When booking, give the flight number, scheduled arrival time and terminal.",
            "You receive the driver's name, mobile number and car number before the day.",
            "The driver follows the flight's live status and arrives for the actual landing.",
            "After baggage and customs, message the driver on WhatsApp or call; you are guided to the pickup point.",
            "If your flight is badly delayed or diverted, the booking team re-plans the pickup with you.",
          ],
        },
        {
          t: "p",
          text: "A reasonable waiting time after landing is included for immigration and baggage. Long delays beyond that may add a waiting charge, which we tell you about before it applies. Airport parking during the wait is paid as per the receipt.",
        },
      ],
    },
    {
      h2: "Luggage Planning for Airport Pickups",
      blocks: [
        {
          t: "p",
          text: "Airport transfers carry more luggage than city trips, and the car has to hold it for the whole Golden Triangle. As a guide:",
        },
        {
          t: "table",
          head: ["Car", "Passengers", "Large suitcases"],
          rows: [
            [`[Sedan](${VEHICLE.sedan.href})`, "1–3", "2 + cabin bags"],
            [`[Ertiga](${VEHICLE.ertiga.href})`, "2–4 with third row folded", "3–4"],
            [`[Innova Crysta](${VEHICLE.crysta.href})`, "4–6", "4–5"],
          ],
        },
        { t: "p", text: "Groups of 9 or more with luggage need a Tempo Traveller; tell us the group size and bag count." },
      ],
    },
    {
      h2: "Starting the Golden Triangle at the Airport",
      blocks: [
        {
          t: "p",
          text: "Landing in the morning? The car can go straight to Agra (about 4–4.5 hours) and you see the Taj the same afternoon. Landing late at night? Spend the first night at a Delhi or Aerocity hotel and start the circuit next morning; the same car collects you from the hotel. The [Golden Triangle 6 days](/golden-triangle-6-days) plan starts and ends at Delhi Airport.",
        },
      ],
    },
    {
      h2: "Ending the Trip with an Airport Drop",
      blocks: [
        {
          t: "ul",
          items: [
            "**International departure from Delhi:** reach T3 about three hours before the flight. From Jaipur that means leaving 8–9 hours ahead; from Agra, 7–8 hours ahead.",
            "**Domestic departure:** reach the terminal two hours before the flight.",
            "**Flying out of Jaipur:** finish the circuit in Jaipur and take a short drop to Jaipur Airport at Sanganer.",
          ],
        },
        EXTRAS_NOTE,
      ],
    },
    {
      h2: "Jaipur and Agra Airports",
      blocks: [
        { t: "p", text: "Delhi is the main gateway, but the other two cities have airports too:" },
        { t: "table", head: ["Airport", "Where", "Use on the Golden Triangle"], rows: [["Jaipur International Airport", "Sanganer, south of the city", "Fly home or onward from Jaipur at the end of the circuit; pickups here start an anticlockwise trip"], ["Agra Airport", "Kheria, west of the city", "Limited domestic flights; useful only if your schedule matches"], ["Delhi (IGI) Airport", "South-west Delhi", "International arrivals and departures; start and end point for most trips"]] },
        { t: "p", text: "The process is the same at every airport: share your flight number, the driver tracks it, and you are collected after you exit. Airport parking during the wait is charged as per the receipt." },
      ],
    },
  ],
  faqs: [
    { question: "Can you pick us up at Jaipur Airport?", answer: "Yes. Share your flight number and the driver meets you after arrivals. From Jaipur the Golden Triangle runs anticlockwise via Agra back to Delhi." },
    { question: "Can the Golden Triangle start directly from Delhi Airport?", answer: "Yes. The driver meets you after arrivals and can drive straight to Agra, Jaipur or your Delhi hotel." },
    { question: "Do you track flights?", answer: "Yes. Share your flight number and the driver comes for the actual landing time, so early or late arrivals are covered." },
    { question: "Can we end the trip at Jaipur Airport?", answer: "Yes. If your flight leaves from Jaipur, the car drops you at Jaipur International Airport and the drive back to Delhi is not part of your plan." },
    { question: "How much luggage fits in the car?", answer: "A sedan takes two large suitcases, an Ertiga three to four with the third row folded, and an Innova Crysta four to five." },
    { question: "Is there a charge for late-night pickups?", answer: "A night charge applies for driving between 10 PM and 6 AM, and airport parking is charged as per the receipt." },
  ],
  related: [EXISTING.airportAgra.slug, "delhi-airport-to-jaipur-taxi", "agra-to-delhi-taxi", "jaipur-to-delhi-taxi", "golden-triangle-6-days", "golden-triangle-taxi-for-foreign-tourists"],
  conclusion:
    "Airport transfers make the Golden Triangle simpler: one car meets you at Delhi Airport and can take you to any city on the circuit, then drop you at Delhi or Jaipur Airport at the end. Send your flight numbers and bag count, and we confirm the driver and a written fare before you travel.",
}

export const airportPages: GTPage[] = [airportJaipur, airportTransfer]
