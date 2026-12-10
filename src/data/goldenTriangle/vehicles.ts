import type { Block, GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, est, range } from "./shared"
import { GT_IMG } from "./pillar"

const PLANS: [string, string, number, number][] = [
  ["[3 days](/golden-triangle-3-days)", "Agra, Jaipur", 780, 850],
  ["[4 days](/golden-triangle-4-days)", "Delhi, Agra, Jaipur", 820, 900],
  ["[5 days](/golden-triangle-5-days)", "+ 2nd night in Jaipur", 880, 960],
  ["[6 days](/golden-triangle-6-days)", "Airport to airport", 950, 1050],
]

/** Golden Triangle estimates by duration for one car. */
function planTable(rate: number, name: string): Block {
  return {
    t: "table",
    head: ["Plan", "Nights", "Approx. km", `${name} estimate`],
    rows: PLANS.map(([plan, nights, lo, hi]) => [plan, nights, `${lo}–${hi.toLocaleString("en-IN")}`, range(lo, hi, rate)]),
    caption: `km × ₹${rate}/km. Driver allowance, tolls, parking, state entry tax and GST are extra.`,
  }
}

/* ───────────────────────── SEDAN ───────────────────────── */
const sedan: GTPage = {
  slug: "golden-triangle-sedan-taxi",
  group: "vehicle",
  keyword: "golden triangle sedan taxi",
  secondary: ["golden triangle dzire taxi", "sedan for delhi agra jaipur", "golden triangle car for couple"],
  label: "Golden Triangle Sedan Taxi",
  metaTitle: "Golden Triangle Sedan Taxi | Dzire or Etios at ₹11/km",
  metaDescription:
    "Golden Triangle sedan taxi: a Dzire or Etios for up to 4 passengers at ₹11/km for Delhi, Agra and Jaipur. Luggage space, comfort and fares by trip length.",
  h1: "Golden Triangle Sedan Taxi",
  intro: [
    `A **Golden Triangle sedan taxi** is a Swift Dzire, Toyota Etios or similar AC car for up to four passengers, at ₹${RATE.sedan} per km. It is the lowest-cost way to do Delhi, Agra and Jaipur by private car, and right for couples, solo travellers and small families with two large suitcases.`,
    `A 4-day circuit of about 820–900 km in a sedan comes to roughly ${range(820, 900, RATE.sedan)} before driver allowance, tolls and taxes.`,
  ],
  image: GT_IMG.sedan,
  facts: [
    ["Models", "Dzire / Etios or similar"],
    ["Passengers", "Up to 4"],
    ["Luggage", "2 large suitcases"],
    ["Rate", `₹${RATE.sedan}/km`],
  ],
  form: { trip: "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  sections: [
    {
      h2: "Is a Sedan Right for the Golden Triangle?",
      blocks: [
        {
          t: "p",
          text: "Yes, for up to three adults comfortably, or four when two are children. The Golden Triangle is mostly expressway and four-lane highway, so a sedan rides smoothly and handles the 230–290 km legs without trouble. It also fits easily into narrow old-city lanes in Delhi and Jaipur and into crowded monument parking.",
        },
        {
          t: "p",
          text: "Choose something bigger if you have more than two large suitcases, four adults on a long day, or elders who need extra legroom.",
        },
      ],
    },
    {
      h2: "Sedan Specifications",
      blocks: [
        {
          t: "table",
          head: ["Feature", "Sedan (Dzire / Etios or similar)"],
          rows: [
            ["Passengers", "4 plus the driver"],
            ["Luggage", "2 large suitcases + 2 cabin bags"],
            ["Air conditioning", "Yes"],
            ["Best for", "Couples, solo travellers, families with 1–2 children"],
            ["Per-km rate", `₹${RATE.sedan}`],
          ],
          caption: "The exact model depends on availability on your dates; all are four-door AC sedans with a separate boot.",
        },
        {
          t: "p",
          text: "The boot is separate from the cabin, so your bags stay out of sight and locked while you visit the Taj Mahal or Amber Fort.",
        },
      ],
    },
    {
      h2: "Golden Triangle Fare in a Sedan",
      blocks: [planTable(RATE.sedan, "Sedan"), EXTRAS_NOTE],
    },
    {
      h2: "Sedan Fares for Single Legs",
      blocks: [
        {
          t: "table",
          head: ["Leg", "Approx. km", "Sedan estimate"],
          rows: [
            [`[Delhi to Agra](${EXISTING.delhiAgra.href})`, "≈230", est(230, RATE.sedan)],
            ["[Agra to Jaipur](/agra-to-jaipur-taxi)", "≈240", est(240, RATE.sedan)],
            ["[Jaipur to Delhi](/jaipur-to-delhi-taxi)", "≈280", est(280, RATE.sedan)],
            ["[Delhi Airport to Jaipur](/delhi-airport-to-jaipur-taxi)", "≈270", est(270, RATE.sedan)],
          ],
          caption: "One-way estimates; tolls, parking, state tax and GST are extra.",
        },
        {
          t: "p",
          text: `For a single Taj day trip in a sedan, the [Delhi to Agra sedan taxi](/delhi-to-agra-sedan-taxi) page has same-day return fares. For Jaipur only, see the [Delhi to Jaipur cab](${EXISTING.delhiJaipur.href}).`,
        },
      ],
    },
    {
      h2: "Comfort on Long Days",
      blocks: [
        {
          t: "ul",
          items: [
            "Day legs are 4–6 hours; the driver stops every two hours or so for tea, food or washrooms.",
            "Three adults in the back seat is fine for a short city ride but tiring on a 280 km day; for three adults, one sits in front.",
            "Keep a small day bag in the cabin for water, sunscreen, cameras and monument tickets.",
          ],
        },
      ],
    },
    {
      h2: "Book a Sedan for the Golden Triangle",
      blocks: [
        {
          t: "p",
          text: "Use the booking form on this page, WhatsApp, or call +91-9792-000-555 with your dates, pickup point and number of passengers. The quote confirms the car type, the estimated km and every extra. For the full plan options, start at the [Golden Triangle taxi service](/golden-triangle-taxi) page.",
        },
      ],
    },
    {
      h2: "Sedan or Ertiga for Four People?",
      blocks: [
        { t: "p", text: "Four adults is the point where the choice is not obvious. Compare the two for a 4-day trip:" },
        { t: "table", head: [" ", "Sedan", "Ertiga"], rows: [["Seats used", "4 (three in the back)", "4 (two rows, third row folded)"], ["Luggage", "2 large suitcases", "3–4 medium bags"], ["Comfort on 5-hour legs", "Tight in the back seat", "Each adult gets a proper seat"], ["4-day estimate", "₹9,000 – ₹9,900", "₹11,500 – ₹12,600"]], caption: "Estimates for ≈820–900 km before driver allowance, tolls, parking, state tax and GST." },
        { t: "p", text: "For four adults with full suitcases, the Ertiga is worth the difference. For two adults and two children, or four adults with soft bags, the sedan is fine. See the [Golden Triangle Ertiga taxi](/golden-triangle-ertiga-taxi) for that option." },
      ],
    },
  ],
  faqs: [
    { question: "Is a sedan enough for a couple on a 6-day trip?", answer: "Yes. Two travellers with two large suitcases fit easily, and the sedan is the lowest-cost car for the whole airport-to-airport plan." },
    { question: "How many people fit in a Golden Triangle sedan?", answer: "Up to four passengers plus the driver. Three adults travel most comfortably on the long highway days." },
    { question: "How much luggage fits in a sedan?", answer: "Two large suitcases and two cabin bags. With more luggage, choose an Ertiga or Innova Crysta." },
    { question: "What is the sedan fare for the Golden Triangle?", answer: `At ₹${RATE.sedan}/km, about ${range(780, 850, RATE.sedan)} for 3 days and ${range(820, 900, RATE.sedan)} for 4 days, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "Which sedan models do you use?", answer: "Maruti Swift Dzire, Toyota Etios or a similar four-door AC sedan, depending on availability for your dates." },
    { question: "Can a sedan go to Amber Fort and the Taj Mahal?", answer: "Yes. It parks at the official parking areas; at the Taj you take the electric bus or golf cart from the parking to the gate." },
  ],
  related: ["golden-triangle-ertiga-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-3-days", "golden-triangle-4-days", EXISTING.delhiAgra.slug, EXISTING.delhiJaipur.slug],
  conclusion: `A sedan is the economical choice for the Golden Triangle: up to four passengers, two large suitcases and ₹${RATE.sedan} per km. For couples and small families it is all the car you need on Delhi, Agra and Jaipur's roads. Send us your dates for a written quote.`,
}

/* ───────────────────────── ERTIGA ───────────────────────── */
const ertiga: GTPage = {
  slug: "golden-triangle-ertiga-taxi",
  group: "vehicle",
  keyword: "golden triangle ertiga taxi",
  secondary: ["ertiga taxi delhi agra jaipur", "golden triangle 6 seater car", "golden triangle family car"],
  label: "Golden Triangle Ertiga Taxi",
  metaTitle: "Golden Triangle Ertiga Taxi | 6 Seater for Delhi-Agra-Jaipur",
  metaDescription:
    "Golden Triangle Ertiga taxi for families of up to 6 at ₹14/km. Seating, luggage with the third row folded, comfort and fares for 3 to 6-day trips.",
  h1: "Golden Triangle Ertiga Taxi",
  intro: [
    `A **Golden Triangle Ertiga taxi** is a Maruti Ertiga or Kia Carens with three rows of seats, for up to six passengers at ₹${RATE.ertiga} per km. It is the family car of the circuit: six seats when you need them, or four seats and a large luggage area with the third row folded.`,
    `For a 4-day Delhi–Agra–Jaipur trip of about 820–900 km, an Ertiga costs roughly ${range(820, 900, RATE.ertiga)} before driver allowance, tolls and taxes.`,
  ],
  image: { src: GT_IMG.agra.src, alt: "Maruti Ertiga in the Go India Cab fleet, shown with the Taj Mahal and Agra Fort" },
  facts: [
    ["Models", "Ertiga / Carens or similar"],
    ["Passengers", "Up to 6"],
    ["Luggage", "3–4 medium bags"],
    ["Rate", `₹${RATE.ertiga}/km`],
  ],
  form: { trip: "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  sections: [
    {
      h2: "When to Choose an Ertiga for the Golden Triangle",
      blocks: [
        {
          t: "p",
          text: "Pick an Ertiga when a sedan is too tight but an Innova Crysta is more than you need. It suits a family of four or five with luggage, two couples travelling together, or three friends with large suitcases who want the third row folded for bags.",
        },
        {
          t: "table",
          head: ["Your group", "Ertiga set-up"],
          rows: [
            ["4 adults + 4 medium bags", "Third row folded; all bags in the back"],
            ["5–6 people, light luggage", "All three rows up; soft bags only"],
            ["3 adults + 3 large suitcases", "Third row folded; a roomy second row"],
          ],
        },
      ],
    },
    {
      h2: "Ertiga Specifications",
      blocks: [
        {
          t: "table",
          head: ["Feature", "Ertiga / Carens or similar"],
          rows: [
            ["Passengers", "Up to 6 plus the driver"],
            ["Seating", "3 rows; the third row is best for children or short trips"],
            ["Luggage", "3–4 medium bags with the third row folded; little space with all rows up"],
            ["Air conditioning", "Yes, with vents for the rear rows"],
            ["Per-km rate", `₹${RATE.ertiga}`],
          ],
        },
        {
          t: "note",
          text: "With all six seats in use there is room only for small soft bags. If six people travel with suitcases, book an Innova Crysta or two cars.",
        },
      ],
    },
    {
      h2: "Golden Triangle Fare in an Ertiga",
      blocks: [planTable(RATE.ertiga, "Ertiga"), EXTRAS_NOTE],
    },
    {
      h2: "Single-Leg Ertiga Fares",
      blocks: [
        {
          t: "table",
          head: ["Leg", "Approx. km", "Ertiga estimate"],
          rows: [
            [`[Delhi to Agra cab](${EXISTING.delhiAgra.href})`, "≈230", est(230, RATE.ertiga)],
            ["[Agra to Jaipur taxi](/agra-to-jaipur-taxi)", "≈240", est(240, RATE.ertiga)],
            ["[Jaipur to Delhi taxi](/jaipur-to-delhi-taxi)", "≈280", est(280, RATE.ertiga)],
          ],
          caption: "One-way estimates; tolls, parking, state tax and GST are extra.",
        },
        {
          t: "p",
          text: "Just doing Agra for the day with family? The [Delhi to Agra Ertiga taxi](/delhi-to-agra-ertiga-taxi) page covers same-day return trips.",
        },
      ],
    },
    {
      h2: "Family Tips for the Golden Triangle by Ertiga",
      blocks: [
        {
          t: "ul",
          items: [
            "Put children in the third row on city days and adults in the second row on the long highway legs.",
            "Bring a child seat if you need one and tell us when booking; there is space to fit it in the second row.",
            "Jaipur's bazaars are good for shopping; the folded third row leaves space for rugs and textiles on the way home.",
          ],
        },
      ],
    },
    {
      h2: "Book an Ertiga Taxi",
      blocks: [
        {
          t: "p",
          text: "Send your dates, passenger count and number of bags through the form, WhatsApp or a call. The written quote confirms the car and every extra before you pay. For trip lengths and routes, go back to the [Golden Triangle taxi](/golden-triangle-taxi) overview.",
        },
      ],
    },
    {
      h2: "The Ertiga for Airport Arrivals",
      blocks: [
        { t: "p", text: "Many families land at Delhi Airport with a suitcase each. An Ertiga with the third row folded fits three or four large suitcases plus cabin bags for up to four passengers, which makes it a good fit for the [Delhi Airport to Jaipur taxi](/delhi-airport-to-jaipur-taxi) or a circuit that starts at the airport." },
        { t: "ul", items: ["Tell us the number and size of suitcases when booking, so the driver arrives with the third row already folded.", "Five passengers with large suitcases will not fit; choose an Innova Crysta instead.", "Child seats are not standard; bring your own if you need one and we make sure there is space for it."] },
      ],
    },
  ],
  faqs: [
    { question: "Can four adults and four suitcases fit in an Ertiga?", answer: "Yes, with the third row folded: four passengers in the first two rows and the bags in the back." },
    { question: "How many people can travel in an Ertiga on the Golden Triangle?", answer: "Up to six passengers plus the driver. With four people you can fold the third row and carry more luggage." },
    { question: "What is the Ertiga fare for the Golden Triangle?", answer: `At ₹${RATE.ertiga}/km, about ${range(820, 900, RATE.ertiga)} for a 4-day circuit and ${range(880, 960, RATE.ertiga)} for 5 days, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "Is the Ertiga comfortable for long drives?", answer: "Yes for the first two rows. The third row is best for children or shorter rides; on 5-hour legs adults prefer the second row." },
    { question: "Ertiga or Innova Crysta: which is better?", answer: "The Ertiga costs less per km and suits families of four or five. The Innova Crysta has more legroom and luggage space for six adults or elders." },
    { question: "Can you send a Kia Carens instead?", answer: "Ertiga and Carens are offered in the same category at the same rate; the model depends on availability. Ask when booking if you prefer one." },
  ],
  related: ["golden-triangle-sedan-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-4-days", "golden-triangle-5-days", EXISTING.delhiAgra.slug, "agra-to-jaipur-taxi"],
  conclusion: `An Ertiga is the practical family car for the Golden Triangle: six seats when you need them, real luggage space when you fold the third row, and ₹${RATE.ertiga} per km. Tell us how many people and bags are travelling and we confirm the right set-up in the quote.`,
}

/* ───────────────────────── INNOVA CRYSTA ───────────────────────── */
const crysta: GTPage = {
  slug: "golden-triangle-innova-crysta-taxi",
  group: "vehicle",
  keyword: "golden triangle innova crysta taxi",
  secondary: ["innova crysta delhi agra jaipur", "golden triangle suv taxi", "golden triangle premium car"],
  label: "Golden Triangle Innova Crysta Taxi",
  metaTitle: "Golden Triangle Innova Crysta Taxi | Comfort for 6–7",
  metaDescription:
    "Golden Triangle Innova Crysta taxi for up to 7 passengers at ₹16/km. Legroom, luggage for 4–5 bags and smooth long drives across Delhi, Agra and Jaipur.",
  h1: "Golden Triangle Innova Crysta Taxi",
  intro: [
    `A **Golden Triangle Innova Crysta taxi** gives six to seven passengers the most space on the Delhi–Agra–Jaipur circuit, at ₹${RATE.crysta} per km. It is the car to choose for elders, groups of adults, heavy luggage, or simply more comfort on the 4–6 hour legs.`,
    `A 4-day circuit of about 820–900 km in an Innova Crysta comes to roughly ${range(820, 900, RATE.crysta)} before driver allowance, tolls and taxes.`,
  ],
  image: { src: GT_IMG.rajasthan.src, alt: "White Toyota Innova Crysta taxi with travellers and suitcases for a Rajasthan trip" },
  facts: [
    ["Model", "Toyota Innova Crysta"],
    ["Passengers", "6–7"],
    ["Luggage", "4–5 bags"],
    ["Rate", `₹${RATE.crysta}/km`],
  ],
  form: { trip: "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  sections: [
    {
      h2: "Why the Innova Crysta Suits the Golden Triangle",
      blocks: [
        {
          t: "p",
          text: "The Golden Triangle has three long driving days, and on those days space matters more than anything. The Innova Crysta has more legroom than an Ertiga, a higher seating position, a firmer ride on rough patches and a larger luggage area. Elders find it easier to get in and out of, and a group of six adults can travel without anyone squeezed into a small third row.",
        },
      ],
    },
    {
      h2: "Innova Crysta Specifications",
      blocks: [
        {
          t: "table",
          head: ["Feature", "Toyota Innova Crysta"],
          rows: [
            ["Passengers", "6–7 plus the driver"],
            ["Seating", "3 rows; roomy second row, usable third row for adults"],
            ["Luggage", "4–5 bags; more with part of the third row folded"],
            ["Air conditioning", "Yes, with rear AC vents"],
            ["Per-km rate", `₹${RATE.crysta}`],
          ],
        },
        {
          t: "p",
          text: "For four or five travellers with a lot of luggage, part of the third row can be folded to make a large boot while still leaving a comfortable middle row.",
        },
      ],
    },
    {
      h2: "Golden Triangle Fare in an Innova Crysta",
      blocks: [planTable(RATE.crysta, "Innova Crysta"), EXTRAS_NOTE],
    },
    {
      h2: "Who Should Book the Crysta",
      blocks: [
        {
          t: "ul",
          items: [
            "**Families with grandparents**: easier entry, more legroom, and room for a folding wheelchair.",
            "**Six adults**: everyone gets a proper seat without sharing space with luggage.",
            "**Airport arrivals with heavy bags**: four or five large suitcases fit for the whole trip; see the [Golden Triangle airport transfer](/golden-triangle-airport-transfer).",
            "**Long-haul visitors**: more comfort on the first day after a long flight; see our page for [foreign tourists](/golden-triangle-taxi-for-foreign-tourists).",
          ],
        },
      ],
    },
    {
      h2: "Single-Leg Innova Crysta Fares",
      blocks: [
        {
          t: "table",
          head: ["Leg", "Approx. km", "Crysta estimate"],
          rows: [
            [`[Delhi–Agra cab](${EXISTING.delhiAgra.href})`, "≈230", est(230, RATE.crysta)],
            ["[Agra–Jaipur taxi](/agra-to-jaipur-taxi)", "≈240", est(240, RATE.crysta)],
            ["[Jaipur–Delhi taxi](/jaipur-to-delhi-taxi)", "≈280", est(280, RATE.crysta)],
            [`[Delhi Airport–Agra taxi](${EXISTING.airportAgra.href})`, "≈245", est(245, RATE.crysta)],
          ],
          caption: "One-way estimates; tolls, parking, state tax and GST are extra.",
        },
        {
          t: "p",
          text: "For a single Agra day in this car, see the [Delhi to Agra Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi) page.",
        },
      ],
    },
    {
      h2: "Book an Innova Crysta for the Golden Triangle",
      blocks: [
        {
          t: "p",
          text: "Use the form, WhatsApp or call +91-9792-000-555 with your dates, pickup point and group size. The written quote confirms the car, the estimated km and each extra. For route and duration choices, start with the [Golden Triangle taxi service](/golden-triangle-taxi).",
        },
      ],
    },
    {
      h2: "One Crysta or Two Smaller Cars?",
      blocks: [
        { t: "p", text: "Two couples or a family of six sometimes ask whether two sedans would be better than one Innova Crysta. For the Golden Triangle the answer depends on how you like to travel:" },
        { t: "table", head: [" ", "1 Innova Crysta", "2 sedans"], rows: [["Rate", "₹16/km", "2 × ₹11/km = ₹22/km"], ["Passengers", "6–7 together", "Up to 8, split in two"], ["Flexibility", "One plan for the group", "Each car can follow its own plan"], ["Driver allowance", "One driver", "Two drivers"]] },
        { t: "p", text: "One Crysta costs less and keeps the group together; two cars make sense only if the group wants to split up during the day. For very large groups, ask about a Tempo Traveller." },
      ],
    },
  ],
  faqs: [
    { question: "Is one Innova Crysta cheaper than two sedans?", answer: "Yes. One Crysta at ₹16/km costs less than two sedans at ₹11/km each, and you pay one driver allowance instead of two." },
    { question: "How many passengers fit in an Innova Crysta?", answer: "Six to seven passengers plus the driver, with all adults seated comfortably in the second and third rows." },
    { question: "What is the Innova Crysta fare for the Golden Triangle?", answer: `At ₹${RATE.crysta}/km, about ${range(820, 900, RATE.crysta)} for 4 days and ${range(950, 1050, RATE.crysta)} for 6 days, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "Is the Crysta worth it over an Ertiga?", answer: "For six adults, elders or lots of luggage, yes: it has more legroom and boot space. For a family of four with light bags, an Ertiga is enough." },
    { question: "How much luggage fits in an Innova Crysta?", answer: "Four to five bags with all seats in use, more if part of the third row is folded." },
    { question: "Can elderly travellers manage the Golden Triangle in a Crysta?", answer: "Yes. Choose the 5- or 6-day plan so no day is too long, and tell us about any mobility needs when booking." },
  ],
  related: ["golden-triangle-ertiga-taxi", "golden-triangle-sedan-taxi", "golden-triangle-5-days", "golden-triangle-private-car-with-driver", EXISTING.delhiJaipur.slug, EXISTING.airportAgra.slug],
  conclusion: `The Innova Crysta is the most comfortable car for the Golden Triangle: room for six or seven, four to five bags and an easy ride on long days. At ₹${RATE.crysta} per km it is the choice for elders, groups of adults and airport arrivals with heavy luggage. Send your dates for a written quote.`,
}

export const vehiclePages: GTPage[] = [sedan, ertiga, crysta]
