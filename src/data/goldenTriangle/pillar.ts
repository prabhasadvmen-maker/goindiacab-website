import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, LEG, RATE, TAJ_NOTE, VEHICLE, YAMUNA_TOLL, est, fareTable, range } from "./shared"

export const GT_IMG = {
  agra: { src: "/popular-outstation/agra.jpg.webp", alt: "Taj Mahal, Agra Fort and Go India Cab sedan, Ertiga, Innova Crysta and Tempo Traveller" },
  jaipur: { src: "/popular-outstation/Best-Cab-Services-in-Jaipur.png.webp", alt: "Hawa Mahal and Amber Fort in Jaipur with Go India Cab Tempo Travellers" },
  rajasthan: { src: "/outstation-images/Rajasthan-Taxi-Services.jpg.webp", alt: "Travellers with suitcases beside a white Innova Crysta taxi for a Rajasthan road trip" },
  delhi: { src: "/all-tabs-image/Delhi-One-Day-Tour.jpg.webp", alt: "Lotus Temple in Delhi, a stop on the Delhi sightseeing day of the Golden Triangle" },
  up: { src: "/outstation-images/Uttar-Pradesh-Taxi-Services.jpg.webp", alt: "Taxi travelling between Agra and Delhi in Uttar Pradesh" },
  airport: { src: "/guest-photos/delhi-airport-welcome-sign-guests-with-driver.jpg", alt: "Go India Cab driver welcoming guests with a name sign at Delhi Airport before a private taxi transfer", photo: true, position: "50% 18%" },
  sedan: { src: "/hero_white_sedan.webp", alt: "White sedan taxi used for Golden Triangle trips" },
}

export const pillarPage: GTPage = {
  slug: "golden-triangle-taxi",
  group: "pillar",
  keyword: "golden triangle taxi",
  secondary: ["India Gate Delhi sightseeing taxi", "Delhi to Agra Taj Mahal taxi", "Amber Fort Jaipur taxi", 
    "golden triangle taxi service",
    "golden triangle cab service",
    "delhi agra jaipur taxi",
    "golden triangle tour by car",
    "golden triangle private cab",
    "golden triangle car rental",
    "golden triangle taxi fare",
    "golden triangle private car with driver",
  ],
  label: "Golden Triangle Taxi",
  metaTitle: "Golden Triangle Taxi Service | Delhi, Agra & Jaipur Cab",
  metaDescription:
    "Book Golden Triangle Taxi Service with GO INDIA CAB for Delhi, Agra and Jaipur. Enjoy private AC cabs, professional drivers, flexible travel and easy online booking.",
  h1: "Golden Triangle Taxi Service – Delhi, Agra & Jaipur Private Cab",
  intro: [
    "A **Golden Triangle taxi** is a private car with a driver that takes you from Delhi to Agra, on to Jaipur and back to Delhi, about 750 km of driving plus local sightseeing. **Go India Cab** runs it in a sedan, Ertiga or Innova Crysta, usually over 3 to 6 days, at ₹11 to ₹16 per km with the extras listed in a written quote.",
    "The same car and driver stay with you for the whole trip, so you decide when each day begins, halt wherever something catches your eye and leave your bags in the boot between hotels.",
  ],
  image: { src: "/popular-outstation/golden-triangle-amber-fort-tour-group.jpg", alt: "Tourist group at Amber Fort, Jaipur on a Golden Triangle tour of Delhi, Agra and Jaipur", photo: true },
  photos: [
    { section: "Agra to Jaipur Taxi Service", src: "/popular-outstation/golden-triangle-amber-fort-jaipur-family.jpg", alt: "Family at Amber Fort, Jaipur after an Agra to Jaipur taxi ride", width: 576, height: 720, caption: "Amber Fort, Jaipur: the end of the Agra to Jaipur leg" },
    { section: "The Golden Triangle Route: Delhi, Agra and Jaipur", src: "/popular-outstation/golden-triangle-india-gate-delhi.jpg", alt: "Tourists at India Gate, Delhi, the starting point of a Golden Triangle taxi tour", width: 576, height: 660, caption: "India Gate, Delhi: where the circuit usually starts" },
    { section: "Delhi to Agra Cab Service", src: "/popular-outstation/golden-triangle-taj-mahal-agra.jpg", alt: "Visitor looking at the Taj Mahal and its reflection in Agra on a Delhi to Agra taxi trip", width: 736, height: 736, caption: "Taj Mahal, Agra: the first stop after Delhi" },
  ],
  facts: [
    ["Circuit", "Delhi → Agra → Jaipur → Delhi"],
    ["Total driving", "≈750 km + local"],
    ["Usual duration", "3–6 days"],
    ["Rates", `Sedan ₹${RATE.sedan}/km · Crysta ₹${RATE.crysta}/km`],
  ],
  form: { trip: "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Jaipur", "Delhi"],
  sections: [
    {
      h2: "Golden Triangle Taxi Service: The Short Answer",
      blocks: [
        {
          t: "p",
          text: "The Golden Triangle is the road circuit joining **Delhi, Agra and Jaipur**, India's most travelled first-time route. Its three road legs measure about 230 km (Delhi–Agra), 240 km (Agra–Jaipur) and 270–290 km (the return from Jaipur). Most travellers take three to five days; six days leaves time for Fatehpur Sikri, the Abhaneri stepwell and a slower Jaipur.",
        },
        {
          t: "p",
          text: "With Go India Cab you book one car for the whole circuit or separate one-way transfers for each leg. The fare is distance × per-km rate for the car you choose. Driver allowance, tolls, parking, state entry tax and GST are listed separately in the written quote, so you know the full amount before you confirm.",
        },
        {
          t: "table",
          head: ["Leg", "Distance", "Drive time", "Main road"],
          rows: [
            [`[Delhi to Agra](${EXISTING.delhiAgra.href})`, `${LEG.delhiAgra.km} km`, LEG.delhiAgra.time, LEG.delhiAgra.road],
            ["[Agra to Jaipur](/agra-to-jaipur-taxi)", `${LEG.agraJaipur.km} km`, LEG.agraJaipur.time, LEG.agraJaipur.road],
            ["[Jaipur to Delhi](/jaipur-to-delhi-taxi)", `${LEG.jaipurDelhi.km} km`, LEG.jaipurDelhi.time, LEG.jaipurDelhi.road],
          ],
          caption: "Drive times are without long stops. Traffic entering Delhi, Agra and Jaipur can add 30–60 minutes.",
        },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB for the Golden Triangle?",
      blocks: [
        {
          t: "ul",
          items: [
            "**One car, one driver, start to finish.** Your bags stay in the boot between cities and the driver learns how you like to travel.",
            "**A written fare before you pay.** Per-km rate, estimated km, driver allowance, tolls, parking and taxes are itemised in the quote.",
            "**Your pace.** Leave Delhi at 6 AM to beat traffic, or at 10 AM after a late flight. Add a stop, skip one, or stay an extra night: the fare follows the km actually driven.",
            "**Commercially registered AC cars** with tourist permits for driving across Delhi, Uttar Pradesh and Rajasthan.",
            "**24x7 phone and WhatsApp support** on +91-9792-000-555 if a flight moves or plans change mid-trip.",
            "**Pickups across Delhi NCR**: hotels, homes, railway stations and all three terminals of Delhi Airport.",
          ],
        },
        {
          t: "p",
          text: "Go India Cab is a Delhi-based taxi operator. We arrange the car and driver; hotels, monument tickets and guides stay in your hands, which keeps the price clear and the plan flexible.",
        },
      ],
    },
    {
      h2: "The Golden Triangle Route: Delhi, Agra and Jaipur",
      blocks: [
        {
          t: "p",
          text: "The three cities sit roughly at the corners of a triangle, which gives the circuit its name. The classic direction is clockwise: Delhi first, then Agra for the Taj Mahal, then Jaipur, then back to Delhi. Going anticlockwise works just as well and is sometimes better if you want to avoid a Friday in Agra, when the Taj is closed.",
        },
        {
          t: "stops",
          title: "The circuit in driving order",
          stops: [
            { name: "Delhi", km: "start", note: "Pickup from your hotel, home or the airport. A sightseeing day is usually spent here before or after the circuit." },
            { name: "Agra", km: "≈230 km", note: "Home of the Taj, with Agra's red fort and the Mehtab Bagh gardens. Allow 3.5–4 hours by expressway." },
            { name: "Fatehpur Sikri", km: "≈40 km past Agra", note: "Mughal capital on the road to Jaipur; most people stop for 1.5–2 hours." },
            { name: "Abhaneri (Chand Baori)", km: "≈8 km off NH-21", note: "Deep stepwell about 90–95 km before Jaipur; an optional 1-hour detour." },
            { name: "Jaipur", km: "≈240 km from Agra", note: "Hilltop forts at Amber and Nahargarh, plus the palace and observatory quarter of the old city." },
            { name: "Delhi", km: "≈270–290 km", note: "Drop at your hotel, home or Delhi Airport for an onward flight." },
          ],
        },
        { t: "map", title: "Golden Triangle circuit: Delhi – Agra – Jaipur – Delhi", origin: "New Delhi", via: "Agra", destination: "Jaipur" },
        { t: "p", text: "Full maps of each leg are on the [Golden Triangle 4 days by car](/golden-triangle-4-days) page and the individual route pages below." },
      ],
    },
    {
      h2: "Delhi to Agra Cab Service",
      blocks: [
        {
          t: "p",
          text: `You begin on the Yamuna Expressway, which covers the roughly 230 km to Agra in 3.5–4 hours. The car toll across the expressway's three plazas is about ₹${YAMUNA_TOLL}. Set off around 6 or 7 AM to see the Taj while the light is still gentle, and keep the fort for the afternoon.`,
        },
        {
          t: "p",
          text: `If you only need this leg, our [Delhi to Agra cab](${EXISTING.delhiAgra.href}) page covers one-way drops, same-day return trips and fares in detail. For the full circuit the Agra stop simply becomes the first night of your Golden Triangle booking.`,
        },
        TAJ_NOTE,
      ],
    },
    {
      h2: "Delhi to Jaipur Cab Service",
      blocks: [
        {
          t: "p",
          text: "Some travellers start the triangle with Jaipur and finish with Agra. Delhi to Jaipur is about 270–290 km: NH-48 via Gurugram, Neemrana and Shahpura takes 5–6 hours, and the newer route on the Delhi–Mumbai Expressway with the Jaipur–Bandikui link is often quicker from south Delhi and Gurugram.",
        },
        {
          t: "p",
          text: `Starting in Jaipur makes sense if you land late, want Rajasthan first, or need to keep Agra off a Friday. For a simple transfer, see our [cab from Delhi to Jaipur](${EXISTING.delhiJaipur.href}) page; for the anticlockwise circuit, book the Golden Triangle with Jaipur as the first night.`,
        },
      ],
    },
    {
      h2: "Agra to Jaipur Taxi Service",
      blocks: [
        {
          t: "p",
          text: "The middle leg is the most interesting drive of the three. From Agra the road heads west through **Fatehpur Sikri** (about 40 km), crosses into Rajasthan near Bharatpur and continues on NH-21 past Mahuwa and Dausa to Jaipur: roughly 240 km and 4.5–5 hours without stops. With Fatehpur Sikri and the Abhaneri stepwell it becomes a full day.",
        },
        {
          t: "p",
          text: "Already in Agra and only need this leg? Book an [Agra to Jaipur taxi](/agra-to-jaipur-taxi) as a one-way transfer with pickup from your Agra hotel.",
        },
        { t: "p", text: "Most visitors add Fatehpur Sikri on the way, which turns the drive into a half-day outing with a guided visit and a lunch stop." },
      ],
    },
    {
      h2: "Jaipur to Delhi Taxi Service",
      blocks: [
        {
          t: "p",
          text: "The last leg brings you back to Delhi, often straight to the airport for an evening or night flight. Allow 5–6 hours on NH-48, or a little less on the expressway route, plus a buffer for traffic at the Delhi end. For a flight after 9 PM, leaving Jaipur by noon is comfortable.",
        },
        {
          t: "p",
          text: "The [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) page compares both routes and covers one-way drops to Delhi, Gurugram, Noida and the airport. If you finish in Agra instead, an [Agra to Delhi taxi](/agra-to-delhi-taxi) does the same job on the Yamuna Expressway.",
        },
      ],
    },
    {
      h2: "Golden Triangle Taxi Packages by Duration",
      blocks: [
        {
          t: "p",
          text: "These are transport plans, not hotel packages: the car, driver and route are fixed, and you choose where you stay. Each page has a day-by-day plan with distances and drive times.",
        },
        {
          t: "table",
          head: ["Plan", "Best for", "Approx. km", "Nights"],
          rows: [
            ["[Golden Triangle 3 days](/golden-triangle-3-days)", "Short stopover, Taj and Jaipur highlights", "≈780–850", "Agra, Jaipur"],
            ["[Golden Triangle 4 days](/golden-triangle-4-days)", "The most popular balance of time and sights", "≈820–900", "Delhi, Agra, Jaipur"],
            ["[Golden Triangle 5 days](/golden-triangle-5-days)", "Two nights in Jaipur, Fatehpur Sikri on the way", "≈880–960", "Delhi, Agra, Jaipur ×2"],
            ["[Golden Triangle 6 days](/golden-triangle-6-days)", "Slow travel with Abhaneri and a full Delhi day", "≈950–1,050", "Delhi ×2, Agra, Jaipur ×2"],
          ],
          caption: "Km include the three legs plus typical local sightseeing in each city. Your actual km depend on hotels and stops.",
        },
      ],
    },
    {
      h2: "Golden Triangle Taxi Fare and Vehicle Options",
      blocks: [
        {
          t: "p",
          text: `The fare is the km driven multiplied by the car's per-km rate: ₹${RATE.sedan} for a sedan, ₹${RATE.ertiga} for an Ertiga or Carens and ₹${RATE.crysta} for an Innova Crysta. For a typical 4-day circuit of about 820–900 km that comes to roughly ${range(820, 900, RATE.sedan)} in a sedan before extras.`,
        },
        fareTable(820, 900, "Estimate for a 4-day Golden Triangle (≈820–900 km). Driver allowance, tolls, parking, state entry tax and GST are extra."),
        EXTRAS_NOTE,
        {
          t: "h3",
          text: "Which car should you choose?",
        },
        {
          t: "ul",
          items: [
            `**[Sedan](${VEHICLE.sedan.href})** – up to 4 passengers with ${VEHICLE.sedan.bags}; our cheapest choice when two to four people are travelling light.`,
            `**[Ertiga](${VEHICLE.ertiga.href})** – up to 6 passengers; with the third row folded it carries more luggage for 3–4 people.`,
            `**[Innova Crysta](${VEHICLE.crysta.href})** – up to 6–7 passengers with ${VEHICLE.crysta.bags}, more legroom and a smoother ride on long days.`,
          ],
        },
        { t: "p", text: "Groups of 9 or more can book a Tempo Traveller; tell us the group size and we quote by seats." },
      ],
    },
    {
      h2: "Private Car with a Professional Driver",
      blocks: [
        {
          t: "p",
          text: "Your driver knows the expressways, hotel areas and parking at each monument. At each sight you get out near the gate or car park and phone when you are ready to leave. You do not book a room for the driver: the allowance on your quote pays for their night.",
        },
        {
          t: "ul",
          items: [
            "You receive the driver's name, phone number and car number before the trip.",
            "The car is yours for the day: there is no shared seating and no fixed group schedule.",
            "Drivers speak Hindi and varying levels of English. If good English matters to you, tell us when booking.",
            "Guides are not included. At the Taj Mahal, Agra Fort and Amber Fort you can hire licensed guides at the entrance or book one in advance.",
          ],
        },
        { t: "p", text: "Visitors from abroad can read our [Golden Triangle private car with driver](/golden-triangle-private-car-with-driver) page for what to expect day to day." },
      ],
    },
    {
      h2: "Delhi, Agra and Jaipur Airport Transfers",
      blocks: [
        {
          t: "p",
          text: "Most international travellers land at Delhi's Indira Gandhi International Airport (IGI). You can start the Golden Triangle straight from the arrivals hall, without a night in Delhi, or end the trip with a drop at the departures gate.",
        },
        {
          t: "table",
          head: ["Transfer", "Distance", "Drive time"],
          rows: [
            [`[Delhi Airport to Agra](${EXISTING.airportAgra.href})`, `${LEG.airportAgra.km} km`, LEG.airportAgra.time],
            ["[Delhi Airport to Jaipur](/delhi-airport-to-jaipur-taxi)", `${LEG.airportJaipur.km} km`, LEG.airportJaipur.time],
            ["Jaipur or Agra back to Delhi Airport", "≈240–280 km", "4–5.5 h"],
          ],
        },
        { t: "p", text: "Foreign passport holders and OCI cardholders also need the free [India e-Arrival Card](/blog/india-e-arrival-card) within 72 hours before landing. Our guide explains both arrival forms." },
        { t: "p", text: "Flight tracking, terminal pickup points and luggage planning are explained on the [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page." },
      ],
    },
    {
      h2: "Tourist Destinations Covered",
      blocks: [
        { t: "h3", text: "Delhi" },
        { t: "p", text: "Red Fort (open on all days since February 2026), Jama Masjid and Chandni Chowk in Old Delhi; Humayun's Tomb, Qutub Minar, India Gate, the Lotus Temple and Akshardham in New Delhi. A full day by car covers four or five of these." },
        { t: "h3", text: "Agra" },
        { t: "p", text: "Visit the Taj early or late in the day, then give a few hours to the fort. The small marble tomb of Itimad-ud-Daulah, often called the \"Baby Taj\", is worth the stop, and at dusk you can look back at the Taj from the Mehtab Bagh gardens over the river. Keep Fatehpur Sikri for the morning you leave for Jaipur." },
        { t: "h3", text: "Jaipur" },
        { t: "p", text: "Amber Fort, about 11–13 km north of the city, is best visited early. The old city holds the royal residence (City Palace), the stone instruments of Jantar Mantar and the many-windowed front of Hawa Mahal. You can photograph the lake palace, Jal Mahal, from the road, and end the day above the city at Nahargarh." },
        { t: "note", text: "Monument timings and closing days change from time to time. Check the official site of each monument before you fix your plan, especially for the Taj Mahal (closed on Fridays)." },
      ],
    },
    {
      h2: "One-Way and Round-Trip Taxi Options",
      blocks: [
        {
          t: "table",
          head: ["Your plan", "What to book"],
          rows: [
            ["Delhi → Agra → Jaipur → Delhi with the same car", "Golden Triangle round trip (one booking)"],
            ["Arriving by train or flight in Agra, leaving from Jaipur", "[Agra to Jaipur taxi](/agra-to-jaipur-taxi), one way"],
            ["Finishing in Jaipur and flying home from Delhi", "[Jaipur to Delhi one-way taxi](/jaipur-to-delhi-taxi)"],
            ["Taj Mahal only, back the same day", `[Delhi–Agra cab service](${EXISTING.delhiAgra.href}), same-day return`],
            ["Ending in Agra with a Delhi flight", "[Agra to Delhi taxi](/agra-to-delhi-taxi) or a drop at Delhi Airport"],
          ],
        },
        {
          t: "p",
          text: "A round trip keeps the same car and driver throughout and avoids paying for an empty return on each leg. Separate one-way transfers suit travellers who mix trains, flights and cars or stay several nights in one city.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the Golden Triangle taxi fare?",
      answer: `It depends on the car and the km driven. A 4-day circuit of about 820–900 km is roughly ${range(820, 900, RATE.sedan)} in a sedan, ${range(820, 900, RATE.ertiga)} in an Ertiga and ${range(820, 900, RATE.crysta)} in an Innova Crysta, before driver allowance, tolls, parking, state entry tax and GST.`,
    },
    {
      question: "How many days do you need for the Golden Triangle by car?",
      answer: "You can do it in three, though it is hurried. Four gives a comfortable pace, and a fifth or sixth day buys a second night in Jaipur plus the halts at Sikri and Abhaneri.",
    },
    {
      question: "Does the same car and driver stay with us for the whole trip?",
      answer: "Yes, on a Golden Triangle round trip one car and driver stay with you from pickup to drop. The driver arranges their own stay each night.",
    },
    {
      question: "Can the taxi pick us up from Delhi Airport and go straight to Agra?",
      answer: `Yes. Share your flight number and the driver tracks the flight. Delhi Airport to Agra is about 235–250 km, roughly 4–4.5 hours; see the [Delhi Airport to Agra taxi](${EXISTING.airportAgra.href}) page.`,
    },
    {
      question: "Are hotels, monument tickets and guides included?",
      answer: "No. The booking covers the car, driver and fuel. Hotels, monument tickets, guides and the electric bus at the Taj Mahal are paid separately.",
    },
    {
      question: "Which day should we avoid in Agra?",
      answer: "Avoid being in Agra on a Friday, when tourists cannot enter the Taj. Shift your Agra day, or run the route in reverse through Jaipur first.",
    },
    {
      question: "Can we stop at Fatehpur Sikri on the way to Jaipur?",
      answer: "Yes, it needs no real detour, as it lies some 40 km out of Agra on your way west. Allow one and a half to two hours. If you have time to spare, add the old stepwell at Abhaneri nearer Jaipur.",
    },
    {
      question: "How do we pay for the Golden Triangle taxi?",
      answer: "You confirm the written quote and pay as it states: online through our [Pay Now](/paynow) page, or as agreed with the booking team. Ask for the payment options when you book.",
    },
  ],
  related: [
    EXISTING.delhiAgra.slug,
    EXISTING.delhiJaipur.slug,
    "agra-to-jaipur-taxi",
    "jaipur-to-delhi-taxi",
    "golden-triangle-4-days",
    "golden-triangle-airport-transfer",
    "golden-triangle-innova-crysta-taxi",
  ],
  conclusion: `A Golden Triangle taxi gives you Delhi, Agra and Jaipur on your own schedule with one car and driver throughout. Pick the duration that suits you, choose a sedan, Ertiga or Innova Crysta, and send us your dates: you get a written quote with every extra itemised. For a sedan, the 4-day circuit starts at about ${est(820, RATE.sedan)} before extras.`,
}
