import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, LEG, RATE, VEHICLE, est, fareTable } from "./shared"
import { GT_IMG } from "./pillar"
import { airportJaipur } from "./airportJaipur"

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
