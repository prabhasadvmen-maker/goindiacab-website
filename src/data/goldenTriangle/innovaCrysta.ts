import type { Block, GTPage } from "./types"
import { EXISTING, RATE, WA, est, range } from "./shared"

const PLANS: [string, string, number, number][] = [
  ["[3 days](/golden-triangle-3-days)", "Agra, Jaipur", 780, 850],
  ["[4 days](/golden-triangle-4-days)", "Delhi, Agra, Jaipur", 820, 900],
  ["[5 days](/golden-triangle-5-days)", "+ 2nd night in Jaipur", 880, 960],
  ["[6 days](/golden-triangle-6-days)", "Airport to airport", 950, 1050],
]

function crystaPlanTable(): Block {
  return {
    t: "table",
    head: ["Trip length", "Overnight stays", "Distance in km", "Estimated Crysta fare"],
    rows: PLANS.map(([plan, nights, lo, hi]) => [plan, nights, `${lo}–${hi.toLocaleString("en-IN")}`, range(lo, hi, RATE.crysta)]),
    caption: `Kilometres multiplied by ₹${RATE.crysta}. The driver's nightly allowance, highway tolls, parking fees, any state entry levy and GST come on top.`,
  }
}

export const crysta: GTPage = {
  slug: "golden-triangle-innova-crysta-taxi",
  group: "vehicle",
  keyword: "golden triangle innova crysta taxi",
  secondary: ["innova crysta delhi agra jaipur", "golden triangle tour by innova crysta", "innova crysta taxi for golden triangle", "golden triangle suv taxi", "golden triangle premium car", "innova crysta on rent delhi agra jaipur"],
  label: "Golden Triangle Innova Crysta Taxi",
  metaTitle: "Golden Triangle Innova Crysta Taxi – ₹16/km, 6–7 Seats",
  metaDescription:
    "Golden Triangle Innova Crysta taxi for 6–7 passengers at ₹16/km: legroom, space for 4–5 bags and fare estimates for 3 to 6 day Delhi, Agra and Jaipur trips.",
  h1: "Golden Triangle Innova Crysta Taxi: Private SUV with Driver for Delhi, Agra and Jaipur",
  intro: [
    `A **Golden Triangle Innova Crysta taxi** gives six to seven passengers the most space on the Delhi–Agra–Jaipur circuit, at ₹${RATE.crysta} per km. It is the car to choose for elders, groups of adults, heavy luggage, or simply more comfort on the 4–6 hour legs.`,
    `A 4-day circuit of about 820–900 km in an Innova Crysta comes to roughly ${range(820, 900, RATE.crysta)} before driver allowance, tolls and taxes. This page explains who the car suits, what fits inside, the fare for each plan and how it compares with the Ertiga and the sedan.`,
  ],
  image: { src: "/guest-photos/delhi-airport-innova-guests.jpg", alt: "Travellers with large suitcases giving a thumbs up beside a white Go India Cab Toyota car at Delhi Airport", photo: true, position: "50% 55%" },
  photos: [
    { section: "Airport Arrivals, Luggage and the Crysta", src: "/guest-photos/delhi-airport-pickup-welcome.jpg", alt: "Go India Cab driver welcoming guests with a bouquet beside a luggage trolley at Delhi Airport", width: 960, height: 1200, caption: "Arrival at Delhi Airport: the Crysta's boot is made for trips like this" },
    { section: "Families and Elders in an Innova Crysta", src: "/guest-photos/taj-mahal-agra-family-group.jpg", alt: "Large family group of several generations posing together in front of the Taj Mahal in Agra", width: 1200, height: 900, caption: "Several generations at the Taj Mahal: the group a Crysta is built for" },
    { section: "Comfort on the Long Golden Triangle Drives", src: "/guest-photos/rajasthan-turban-garland-welcome.jpg", alt: "Guests in Rajasthani turbans and marigold garlands being welcomed on a Rajasthan trip", width: 1200, height: 900, caption: "A Rajasthan welcome at the end of a long drive" },
  ],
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
        { t: "p", text: "The Golden Triangle has three long driving days, and on those days space matters more than anything. The Innova Crysta has more legroom than an Ertiga, a higher seating position, a firmer ride on rough patches and a larger luggage area. Elders find it easier to get in and out of, and a group of six adults can travel without anyone squeezed into a small third row." },
        { t: "p", text: "Over a trip of three to six days the car becomes your base, so small comforts add up. Rear air-conditioning vents, a roomy second row and space for the bags mean you arrive at each hotel rested rather than tired." },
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
        { t: "p", text: "For four or five travellers with a lot of luggage, part of the third row can be folded to make a large boot while still leaving a comfortable middle row." },
      ],
    },
    {
      h2: "Golden Triangle Fare in an Innova Crysta",
      blocks: [
        { t: "p", text: `What you pay starts with the distance driven and the per-km rate of the car, ₹${RATE.crysta} in the Crysta's case. The table below shows that distance amount for every plan, and the charges that sit on top come right after it.` },
        crystaPlanTable(),
        { t: "note", text: "These figures cover distance only. Our written quote then adds the driver's allowance for nights away, highway tolls, parking fees, a state entry levy where one applies, a night charge for driving after 10 PM or before 6 AM, and GST. Nothing is booked until you accept that quote." },
        { t: "ol", items: [
          "**Total distance.** Your hotels and any side trips move the figure inside each plan's range.",
          "**Driver allowance.** A nightly amount applies for each night the driver stays with you, shown on its own line.",
          "**Highway tolls and parking fees.** Added at the actual amount, with receipts.",
          "**Night driving.** A night charge applies between 10 PM and 6 AM.",
          "**Outside the price.** Your hotels, entry tickets, guides and meals are your own expense.",
        ] },
      ],
    },
    {
      h2: "Who Should Book the Crysta",
      blocks: [
        { t: "ul", items: [
          "**Families with grandparents**: easier entry, more legroom, and room for a folding wheelchair.",
          "**Six adults**: everyone gets a proper seat without sharing space with luggage.",
          "**Airport arrivals with heavy bags**: four or five large suitcases fit for the whole trip; see the [Golden Triangle airport transfer](/golden-triangle-airport-transfer).",
          "**Long-haul visitors**: more comfort on the first day after a long flight; see our page for [foreign tourists](/golden-triangle-taxi-for-foreign-tourists).",
        ] },
      ],
    },
    {
      h2: "Airport Arrivals, Luggage and the Crysta",
      blocks: [
        { t: "p", text: "Most overseas guests land with a large suitcase each, and the Golden Triangle adds shopping on the way back. The Crysta's boot takes four or five bags with every seat in use, and folding part of the third row creates more room when only four people travel." },
        { t: "p", text: "The driver tracks your flight, meets you after you leave arrivals and loads the bags. For the airport routes, see our [Delhi Airport to Agra taxi](" + EXISTING.airportAgra.href + ") and [Delhi Airport to Jaipur taxi](/delhi-airport-to-jaipur-taxi) pages." },
        { t: "p", text: "Keep bags with valuables, passports and medicines in the cabin, and let the driver load the larger suitcases into the boot." },
      ],
    },
    {
      h2: "Families and Elders in an Innova Crysta",
      blocks: [
        { t: "p", text: "Three generations on one trip is the most common reason to choose a Crysta. The seat height is easier on the knees, the doors open wide, and a folding walking aid or wheelchair fits in the boot. Taj Mahal and Amber Fort have their own help for older visitors, including electric buses to the Taj gate and jeeps up to the fort." },
        { t: "ul", items: [
          "Choose a five or six day plan so that no day is too long for the oldest traveller.",
          "Ask for the second row for elders, where legroom and ride are best.",
          "Tell us about medicines, a wheelchair or special food when booking, and the halts are planned around them.",
          "Request a child seat in advance if small children travel with you.",
        ] },
      ],
    },
    {
      h2: "Comfort on the Long Golden Triangle Drives",
      blocks: [
        { t: "p", text: "The longest legs are Jaipur to Delhi, about 270 to 290 km, and Agra to Jaipur, about 240 km. A larger car cuts the fatigue on these days, because you can stretch out, keep your bags beside you and avoid squeezing into a third row." },
        { t: "table", head: ["Leg", "Distance", "Typical time"], rows: [["Delhi to Agra", "≈230 km", "3.5–4 h"], ["Agra to Jaipur", "≈240 km", "4.5–5 h"], ["Jaipur to Delhi", "≈270–290 km", "4.5–6 h"]], caption: "Typical times without long stops." },
        { t: "p", text: "A short break every two hours or so keeps everyone comfortable, and the driver stops whenever you ask." },
        { t: "p", text: "Sit in the second row if you want the smoothest ride, and use the third row for day bags and shopping." },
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
          caption: "One-way estimates for the distance alone; other charges are added in the written quote.",
        },
        { t: "p", text: "For a single Agra day in this car, see the [Delhi to Agra Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi) page." },
      ],
    },
    {
      h2: "Innova Crysta, Ertiga or Sedan: Which One?",
      blocks: [
        { t: "table", head: ["", "Sedan", "Ertiga", "Innova Crysta"], rows: [["Rate", "₹11/km", "₹14/km", "₹16/km"], ["Passengers", "Up to 4", "Up to 6", "6–7"], ["Luggage", "2 large suitcases", "3–4 medium bags", "4–5 bags"], ["Best for", "Couples, 2–3 people", "Families of 4–5", "Elders, 6 adults, heavy luggage"]], caption: "Published per-km rates; seats and bags are approximate." },
        { t: "p", text: "If you are four or five people with light bags, an [Ertiga](/golden-triangle-ertiga-taxi) is enough, and a couple can take the [sedan](/golden-triangle-sedan-taxi). The Crysta earns its higher rate when comfort, seat height and luggage space matter." },
      ],
    },
    {
      h2: "One Crysta or Two Smaller Cars?",
      blocks: [
        { t: "p", text: "Two couples or a family of six sometimes ask whether two sedans would be better than one Innova Crysta. For the Golden Triangle the answer depends on how you like to travel:" },
        { t: "table", head: [" ", "1 Innova Crysta", "2 sedans"], rows: [["Rate", "₹16/km", "2 × ₹11/km = ₹22/km"], ["Passengers", "6–7 together", "Up to 8, split in two"], ["Flexibility", "One plan for the group", "Each car can follow its own plan"], ["Driver allowance", "One driver", "Two drivers"]] },
        { t: "p", text: "One Crysta costs less and keeps the group together; two cars make sense only if the group wants to split up during the day. For very large groups, a Tempo Traveller is quoted at ₹26 per km." },
      ],
    },
    {
      h2: "Best Season for a Golden Triangle Trip in a Crysta",
      blocks: [
        { t: "table", head: ["Season", "Months", "What to expect"], rows: [["Cool months", "October to March", "Comfortable for long drives and walking, though fog can linger at dawn in December and January"], ["Hot months", "April to June", "Fierce afternoon heat; the rear AC helps, and sightseeing is best early"], ["Rainy months", "July to September", "Quieter monuments, green fields and heavy showers that can slow the highway"]], caption: "General patterns; weather changes from year to year." },
      ],
    },
    {
      h2: "A Typical Day in a Crysta on the Golden Triangle",
      blocks: [
        { t: "p", text: "A normal driving day starts after breakfast. The driver arrives a few minutes early, loads the bags and checks the air-conditioning before you step in. You sit where you like: elders in the second row, children near the window, and the extra seats keep the bags within reach instead of in a pile at your feet." },
        { t: "ul", items: [
          "**Morning:** the first stop is fixed, such as the Taj Mahal or Amber Fort, and the driver waits at the official parking.",
          "**Midday:** a meal stop at a clean restaurant, chosen with your preferences for food in mind.",
          "**Afternoon:** the longer stretch of road, with a halt whenever anyone asks.",
          "**Evening:** the driver drops you at the hotel and confirms the next morning\u0027s start time.",
        ] },
      ],
    },
    {
      h2: "Add-On Stops That Suit a Larger Car",
      blocks: [
        { t: "p", text: "Because a Crysta seats a bigger group, the stops on the way are easier to enjoy together. Three are popular on this route:" },
        { t: "table", head: ["Stop", "Where", "Why add it"], rows: [["Fatehpur Sikri", "About 40 km from Agra on the way to Jaipur", "A red sandstone city that suits the whole family; about two hours"], ["Abhaneri (Chand Baori)", "About 8 km off the Agra–Jaipur highway", "A deep stepwell that is good for photographs; about an hour"], ["Mathura and Vrindavan", "Beside the Yamuna Expressway before Agra", "Temple towns for families who want a spiritual stop; half a day"]], caption: "Each stop adds a few kilometres at the same per-km rate." },
        { t: "p", text: "Details of each leg are on our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) and [Agra to Delhi taxi](/agra-to-delhi-taxi) pages." },
      ],
    },
    {
      h2: "Driver, Safety and Trip Details",
      blocks: [
        { t: "p", text: "Before the trip you receive the driver\u0027s name, phone number and the car\u0027s registration. Solo travellers and women can share these with someone at home, who can follow the journey. The driver stays in the same city each night, and the driver allowance in the quote covers it." },
        { t: "ul", items: [
          "Ask the driver to avoid night driving on the highway if you are travelling with elders or children.",
          "Keep your passport, tickets and medicines in your hand luggage, not in the boot.",
          "Wear your seat belts in every row, including the third.",
          "Tell the driver if you want to change the day\u0027s plan; the fare follows the kilometres actually driven.",
        ] },
      ],
    },
    {
      h2: "Pickup and Drop Points",
      blocks: [
        { t: "p", text: "A Crysta can start from any Delhi NCR hotel or home, from the airport or from a railway station such as New Delhi or Hazrat Nizamuddin. The trip can end in Delhi, or in Jaipur if you fly out from there, and the quote is adjusted for the shorter distance." },
        { t: "p", text: "Share the exact hotel name or terminal when you book, and the driver plans the approach in advance, which saves time at both ends." },
      ],
    },
    {
      h2: "Book an Innova Crysta for the Golden Triangle",
      blocks: [
        { t: "ol", items: [
          "Send your start date, Delhi pickup, number of travellers and bags through the form here or on [WhatsApp](" + WA + ") or call +91-9792-000-555.",
          "We reply with a written quote in rupees naming the car, the estimated km and each extra charge.",
          "Confirm the plan and pay the booking advance stated in the quote.",
          "Before the trip you receive the driver's name, phone number and car details.",
        ] },
        { t: "p", text: "For route and duration choices, start with the [Golden Triangle taxi service](/golden-triangle-taxi) or our [private car with driver](/golden-triangle-private-car-with-driver) page. Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
  ],
  faqs: [
    { question: "How much is an Innova Crysta for the Golden Triangle?", answer: `At ₹${RATE.crysta}/km, about ${range(820, 900, RATE.crysta)} for 4 days and ${range(950, 1050, RATE.crysta)} for 6 days, before the driver's allowance and the other charges listed in the quote.` },
    { question: "How many passengers fit in an Innova Crysta?", answer: "Six to seven passengers plus the driver, with all adults seated comfortably in the second and third rows." },
    { question: "How much luggage fits in an Innova Crysta?", answer: "Four to five bags with all seats in use, more if part of the third row is folded." },
    { question: "Is one Innova Crysta cheaper than two sedans?", answer: "Yes. One Crysta at ₹16/km costs less than two sedans at ₹11/km each, and you pay one driver allowance instead of two." },
    { question: "Is the Crysta worth it over an Ertiga?", answer: "For six adults, elders or lots of luggage, yes: it has more legroom and boot space. For a family of four with light bags, an Ertiga is enough." },
    { question: "Can elderly travellers manage the Golden Triangle in a Crysta?", answer: "Yes. Choose the 5- or 6-day plan so no day is too long, and tell us about any mobility needs when booking." },
    { question: "Can the Crysta pick us up from Delhi Airport?", answer: "Yes. Share your flight details and the driver meets you at the terminal, helps with the bags and starts the trip or takes you to your hotel." },
    { question: "Does the Crysta have air conditioning for the back seats?", answer: "Yes. It has air conditioning with rear vents, which helps on hot days and long drives." },
    { question: "What is the Innova Crysta rate per km?", answer: `The published rate is ₹${RATE.crysta} per km. In the written quote, the driver's allowance, tolls, parking fees and GST each get a separate line.` },
    { question: "Can we book the Crysta for a single leg, like Agra to Jaipur?", answer: "Yes. A one-way leg is priced by the distance at the same per-km rate. See the single-leg table on this page for estimates." },
    { question: "Can a wheelchair fit in the boot?", answer: "A folding wheelchair usually fits, especially with part of the third row folded. Tell us when booking so we plan the space." },
    { question: "Is a larger vehicle available for a bigger group?", answer: "Yes. For nine or more people a Tempo Traveller is quoted at ₹26 per km. Tell us the group size and we confirm the vehicle." },
  ],
  related: ["golden-triangle-ertiga-taxi", "golden-triangle-sedan-taxi", "golden-triangle-5-days", "golden-triangle-private-car-with-driver", EXISTING.delhiJaipur.slug, EXISTING.airportAgra.slug],
  conclusion: `The Innova Crysta is the most comfortable car for the Golden Triangle: room for six or seven, four to five bags and an easy ride on long days. At ₹${RATE.crysta} per km it is the choice for elders, groups of adults and airport arrivals with heavy luggage. Send your dates for a written quote.`,
}
