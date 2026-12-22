import type { Block, GTPage } from "./types"
import { EXISTING, RATE, WA, est, range } from "./shared"

const PLANS: [string, string, number, number][] = [
  ["[3 days](/golden-triangle-3-days)", "Agra, Jaipur", 780, 850],
  ["[4 days](/golden-triangle-4-days)", "Delhi, Agra, Jaipur", 820, 900],
  ["[5 days](/golden-triangle-5-days)", "+ 2nd night in Jaipur", 880, 960],
  ["[6 days](/golden-triangle-6-days)", "Airport to airport", 950, 1050],
]

function sedanPlanTable(): Block {
  return {
    t: "table",
    head: ["Itinerary", "Where you sleep", "Distance (km)", "Sedan fare estimate"],
    rows: PLANS.map(([plan, nights, lo, hi]) => [plan, nights, `${lo}–${hi.toLocaleString("en-IN")}`, range(lo, hi, RATE.sedan)]),
    caption: `Distance times ₹${RATE.sedan}. The driver's night allowance, tolls, parking, any state levy and GST are added in the written quote.`,
  }
}

export const sedan: GTPage = {
  slug: "golden-triangle-sedan-taxi",
  group: "vehicle",
  keyword: "golden triangle sedan taxi",
  secondary: ["golden triangle dzire taxi", "sedan for delhi agra jaipur", "golden triangle tour by sedan", "golden triangle car for couple", "cheapest golden triangle taxi", "dzire on rent delhi agra jaipur"],
  label: "Golden Triangle Sedan Taxi",
  metaTitle: "Golden Triangle Sedan Taxi – Dzire or Etios at ₹11/km",
  metaDescription:
    "Golden Triangle sedan taxi: Dzire or Etios for up to 4 passengers at ₹11/km. Luggage space, comfort and fare estimates for 3 to 6 day Delhi, Agra, Jaipur trips.",
  h1: "Golden Triangle Sedan Taxi: Low-Cost Private Car with Driver for Delhi, Agra and Jaipur",
  intro: [
    `A **Golden Triangle sedan taxi** is a Swift Dzire, Toyota Etios or similar AC car for up to four passengers, at ₹${RATE.sedan} per km. It is the lowest-cost way to do Delhi, Agra and Jaipur by private car, and right for couples, solo travellers and small families with two large suitcases.`,
    `A 4-day circuit of about 820–900 km in a sedan comes to roughly ${range(820, 900, RATE.sedan)} before driver allowance, tolls and taxes. This page explains what fits in the car, the fare for each trip length and when a bigger car is the better choice.`,
  ],
  image: { src: "/guest-photos/couple-at-taj-mahal-agra-reflecting-pool.jpg", alt: "Couple seated on a marble bench beside the reflecting pool with the Taj Mahal behind them in Agra", photo: true, position: "50% 38%" },
  photos: [
    { section: "Luggage and the Separate Boot", src: "/guest-photos/guests-with-guide-beside-car-india.jpg", alt: "Two travellers and their driver standing beside a white car in India before a Golden Triangle drive", width: 900, height: 1200, caption: "Guests and their driver beside the car before a day on the road" },
    { section: "Comfort on Long Days", src: "/guest-photos/taj-mahal-agra-guests-on-bench.jpg", alt: "Four travellers seated on a bench with the Taj Mahal and its gardens behind them in Agra", width: 960, height: 1280, caption: "Four travellers at the Taj Mahal: the most a sedan carries" },
    { section: "Couples, Solo Travellers and Small Families", src: "/guest-photos/rajasthan-camel-ride-guest.jpg", alt: "Solo traveller riding a camel in Rajasthan during a Golden Triangle extension", width: 576, height: 1050, caption: "A solo traveller on a camel ride in Rajasthan" },
  ],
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
        { t: "p", text: "Yes, for up to three adults comfortably, or four when two are children. The Golden Triangle is mostly expressway and four-lane highway, so a sedan rides smoothly and handles the 230–290 km legs without trouble. It also fits easily into narrow old-city lanes in Delhi and Jaipur and into crowded monument parking." },
        { t: "p", text: "Choose something bigger if you have more than two large suitcases, four adults on a long day, or elders who need extra legroom." },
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
        { t: "p", text: "The boot is separate from the cabin, so your bags stay out of sight and locked while you visit the Taj Mahal or Amber Fort." },
      ],
    },
    {
      h2: "Golden Triangle Fare in a Sedan",
      blocks: [
        { t: "p", text: `A sedan fare is simple to work out: take the kilometres you will drive and multiply by ₹${RATE.sedan}. The table does this sum for each itinerary, and the items that sit above the base amount are explained under it.` },
        sedanPlanTable(),
        { t: "note", text: "Every amount above is for kilometres alone. When you ask for a quote we add the chauffeur's overnight allowance, expressway and highway tolls, parking, a state entry levy where applicable, a late-night charge for 10 PM to 6 AM driving, and GST. You pay nothing until you agree to that written figure." },
        { t: "ol", items: [
          "**Trip length.** Each extra night adds distance and one more night of allowance.",
          "**Hotel locations.** A hotel on the far side of a city moves the total within the range shown.",
          "**Detours.** A stop at Fatehpur Sikri, Abhaneri or Mathura costs the same per-km rate for the extra distance.",
          "**Road fees.** Tolls and parking are billed as paid, and receipts are available.",
          "**Your own spending.** Hotel rooms, monument tickets, guides and food are paid by you.",
        ] },
      ],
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
          caption: "One-way estimates for the distance alone; other charges are added in the written quote.",
        },
        { t: "p", text: `For a single Taj day trip in a sedan, the [Delhi to Agra sedan taxi](/delhi-to-agra-sedan-taxi) page has same-day return fares. For Jaipur only, see the [Delhi to Jaipur cab](${EXISTING.delhiJaipur.href}).` },
      ],
    },
    {
      h2: "Luggage and the Separate Boot",
      blocks: [
        { t: "p", text: "A sedan carries two large suitcases and two cabin bags, which is enough for most couples and solo travellers. Because the boot is separate, the suitcases stay out of sight while you are at a monument, and the cabin stays free for your day bags." },
        { t: "ul", items: [
          "Pack soft bags where you can; they sit more flat than hard shells.",
          "Keep passports, tickets and medicines in the cabin, not in the boot.",
          "Tell us the number and size of suitcases when booking, so we confirm that the sedan is enough.",
          "If you expect to shop in Jaipur, remember that the boot has limited space, and consider an Ertiga.",
        ] },
      ],
    },
    {
      h2: "Comfort on Long Days",
      blocks: [
        { t: "ul", items: [
          "Day legs are 4–6 hours; the driver stops every two hours or so for tea, food or washrooms.",
          "Three adults in the back seat is fine for a short city ride but tiring on a 280 km day; for three adults, one sits in front.",
          "Keep a small day bag in the cabin for water, sunscreen, cameras and monument tickets.",
        ] },
        { t: "table", head: ["Leg", "Distance", "Typical time"], rows: [["Delhi to Agra", "≈230 km", "3.5–4 h"], ["Agra to Jaipur", "≈240 km", "4.5–5 h"], ["Jaipur to Delhi", "≈270–290 km", "4.5–6 h"]], caption: "Typical times without long stops." },
        { t: "p", text: "A sedan is easy to drive on expressways, and its air-conditioning cools the cabin quickly. Four adults who want more room on these legs are better in an Ertiga." },
      ],
    },
    {
      h2: "Couples, Solo Travellers and Small Families",
      blocks: [
        { t: "p", text: "The sedan is the car most couples and solo travellers pick, because the price per person is lowest and the car is easy to park in busy monument areas. Two people with a suitcase each have a whole back seat to spread out in." },
        { t: "ul", items: [
          "**Couples:** the best value, with space for two large suitcases and day bags.",
          "**Solo travellers and women:** you receive the driver's name, number and car registration beforehand, so someone at home can follow the trip.",
          "**Small families:** two adults and one or two children fit comfortably; ask for a child seat when booking.",
          "**Business travellers:** a sedan is simple and quiet for a quick Delhi, Agra and Jaipur trip.",
        ] },
      ],
    },
    {
      h2: "Sedan or Ertiga for Four People?",
      blocks: [
        { t: "p", text: "Four adults is the point where the choice is not obvious. Compare the two for a 4-day trip:" },
        { t: "table", head: [" ", "Sedan", "Ertiga"], rows: [["Seats used", "4 (three in the back)", "4 (two rows, third row folded)"], ["Luggage", "2 large suitcases", "3–4 medium bags"], ["Comfort on 5-hour legs", "Tight in the back seat", "Each adult gets a proper seat"], ["4-day estimate", range(820, 900, RATE.sedan), range(820, 900, RATE.ertiga)]], caption: "Estimates for ≈820–900 km before the driver's allowance and the other charges listed in the quote." },
        { t: "p", text: "For four adults with full suitcases, the Ertiga is worth the difference. For two adults and two children, or four adults with soft bags, the sedan is fine. See the [Golden Triangle Ertiga taxi](/golden-triangle-ertiga-taxi) for that option, or the [Innova Crysta](/golden-triangle-innova-crysta-taxi) for six or seven." },
      ],
    },
    {
      h2: "Best Season for a Golden Triangle Trip in a Sedan",
      blocks: [
        { t: "table", head: ["Season", "Months", "What to expect"], rows: [["Cooler season", "October to March", "Pleasant for driving and walking; expect misty early starts in December and January"], ["Hot season", "April to June", "Midday is punishing, so keep monument visits for the morning and let the AC do its work"], ["Rains", "July to September", "Crowds thin out and the fields turn green, though heavy rain can slow the highway"]], caption: "General patterns; weather changes from year to year." },
      ],
    },
    {
      h2: "Sedan Day Routine on the Road",
      blocks: [
        { t: "p", text: "Expect your chauffeur a few minutes before the agreed time, with the boot ready for your suitcases. While you tour a fort or tomb he stays with the car at the designated parking. A meal break falls near midday and the longer part of the drive comes afterwards, with a stop whenever you ask for one." },
        { t: "p", text: "Once the day ends he leaves you at your hotel and fixes the following morning's pickup. You receive his name, number and the car registration before departure." },
      ],
    },
    {
      h2: "Pickup, Drop and Hotels",
      blocks: [
        { t: "p", text: "Your sedan can collect you from a hotel or house anywhere in Delhi NCR, from the airport, or from a station such as New Delhi. You may finish back in Delhi or in Jaipur if your flight leaves from there, and the quote shrinks with the distance. Hotel reservations are yours to make; the chauffeur simply needs each address." },
        { t: "p", text: "For an airport start, our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page explains how the driver tracks your flight and meets you at arrivals." },
      ],
    },
    {
      h2: "What a Sedan Costs Per Person",
      blocks: [
        { t: "p", text: "The sedan has the lowest per-km rate, and the saving shows most when the car is shared by two or three people. Divide the 4-day estimate by the number of travellers and the cost of the car itself becomes small." },
        { t: "table", head: ["Travellers", "Share of the 4-day sedan estimate"], rows: [["1 person", range(820, 900, RATE.sedan)], ["2 people", range(820, 900, RATE.sedan / 2)], ["3 people", range(820, 900, RATE.sedan / 3)], ["4 people", range(820, 900, RATE.sedan / 4)]], caption: "Car share only: the driver's allowance, tolls, parking and GST are not included, and hotels and tickets are separate." },
      ],
    },
    {
      h2: "Stops That Fit a Sedan Trip",
      blocks: [
        { t: "p", text: "A small car is nimble, so it is easy to add short stops without losing time. These three work well between the main cities:" },
        { t: "table", head: ["Stop", "Where", "Why add it"], rows: [["Fatehpur Sikri", "About 40 km from Agra on the Jaipur road", "A red sandstone capital that takes about two hours"], ["Abhaneri (Chand Baori)", "About 8 km off the Agra–Jaipur highway", "A deep stepwell, good for photographs, about an hour"], ["Mathura", "Near the Yamuna Expressway before Agra", "A temple town for those who want a spiritual halt"]], caption: "Each stop adds only a few kilometres at the same per-km rate." },
        { t: "p", text: "Leg-by-leg detail is on our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) and [Agra to Delhi taxi](/agra-to-delhi-taxi) pages." },
      ],
    },
    {
      h2: "Safety Checklist for Sedan Travellers",
      blocks: [
        { t: "ul", items: [
          "Sit in the back with the seat belt fastened on highways, even for short stretches.",
          "Avoid driving late at night on the highway; the chauffeur can shift the start time.",
          "Carry water, snacks and any medicines in the cabin rather than the boot.",
          "Share the chauffeur's details and your hotel names with someone at home.",
          "Tell the chauffeur early if you want to change the plan; the fare follows the kilometres actually driven.",
        ] },
      ],
    },
    {
      h2: "When to Upgrade from a Sedan",
      blocks: [
        { t: "p", text: "A sedan is the right call for most couples, but a few situations call for a larger car. Moving up is usually a small change in the quote and a big change in comfort on the long legs." },
        { t: "ul", items: [
          "You travel with four adults and every one of you has a full-size suitcase.",
          "An elderly relative needs a higher seat and extra legroom; the [Innova Crysta](/golden-triangle-innova-crysta-taxi) suits this best.",
          "You plan to shop heavily in Jaipur and bring home rugs, textiles or pottery.",
          "The group is five or six people, which needs the [Ertiga](/golden-triangle-ertiga-taxi) or two sedans.",
        ] },
        { t: "p", text: "Tell us your group and luggage when you write, and we will say honestly whether the sedan is enough, so that you do not pay for a bigger car than you need." },
      ],
    },
    {
      h2: "Book a Sedan for the Golden Triangle",
      blocks: [
        { t: "ol", items: [
          "Share the dates, the number of travellers and your suitcases using the form, [WhatsApp](" + WA + ") or a call to +91-9792-000-555.",
          "You get a rupee quote that names the sedan, the expected kilometres and each charge on top.",
          "Approve it and pay the advance mentioned there to hold the car.",
          "A few days before travel we send the chauffeur's name, contact number and car details.",
        ] },
        { t: "p", text: "For the full plan options, start at the [Golden Triangle taxi service](/golden-triangle-taxi) page, or see our [private car with driver](/golden-triangle-private-car-with-driver) guide. Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
  ],
  faqs: [
    { question: "How much is a sedan for the Golden Triangle?", answer: `At ₹${RATE.sedan}/km, about ${range(780, 850, RATE.sedan)} for 3 days and ${range(820, 900, RATE.sedan)} for 4 days, before the driver's allowance and the other charges listed in the quote.` },
    { question: "How many people fit in a Golden Triangle sedan?", answer: "Up to four passengers plus the driver. Three adults travel most comfortably on the long highway days." },
    { question: "How much luggage fits in a sedan?", answer: "Two large suitcases and two cabin bags. With more luggage, choose an Ertiga or Innova Crysta." },
    { question: "Is a sedan enough for a couple on a 6-day trip?", answer: "Yes. Two travellers with two large suitcases fit easily, and the sedan is the lowest-cost car for the whole airport-to-airport plan." },
    { question: "Which sedan models do you use?", answer: "Maruti Swift Dzire, Toyota Etios or a similar four-door AC sedan, depending on availability for your dates." },
    { question: "Can a sedan go to Amber Fort and the Taj Mahal?", answer: "Yes. It parks at the official parking areas; at the Taj you take the electric bus or golf cart from the parking to the gate." },
    { question: "What is the sedan rate per km for the Golden Triangle?", answer: `The sedan is priced at ₹${RATE.sedan} a kilometre. Allowance for the chauffeur, tolls, parking and GST then show up as separate lines in your quote.` },
    { question: "Is the sedan the cheapest option for the Golden Triangle?", answer: "Yes. It has the lowest per-km rate in our range, so it is the cheapest private car for couples and small groups." },
    { question: "Does the sedan have air conditioning?", answer: "Yes, every sedan we send is air-conditioned, which helps on hot days and long drives." },
    { question: "Can you pick us up from Delhi Airport in a sedan?", answer: "Yes. Give us your flight number and the chauffeur waits at the terminal. Tell us how many bags you have beforehand, so we can check the sedan will hold them." },
    { question: "Can we book the sedan for a single leg, like Agra to Jaipur?", answer: "Yes. A one-way leg is charged at the same rate for that leg's distance, and the single-leg table gives a rough figure." },
    { question: "Is a bigger vehicle available for a larger group?", answer: "Yes. For groups of nine or more we offer a Tempo Traveller at ₹26 per km. Send the headcount and we will confirm." },
  ],
  related: ["golden-triangle-ertiga-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-3-days", "golden-triangle-4-days", EXISTING.delhiAgra.slug, EXISTING.delhiJaipur.slug],
  conclusion: `A sedan is the economical choice for the Golden Triangle: up to four passengers, two large suitcases and ₹${RATE.sedan} per km. For couples and small families it is all the car you need on Delhi, Agra and Jaipur's roads. Send us your dates for a written quote.`,
}
