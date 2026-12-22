import type { Block, GTPage } from "./types"
import { EXISTING, RATE, WA, est, range } from "./shared"

const PLANS: [string, string, number, number][] = [
  ["[3 days](/golden-triangle-3-days)", "Agra, Jaipur", 780, 850],
  ["[4 days](/golden-triangle-4-days)", "Delhi, Agra, Jaipur", 820, 900],
  ["[5 days](/golden-triangle-5-days)", "+ 2nd night in Jaipur", 880, 960],
  ["[6 days](/golden-triangle-6-days)", "Airport to airport", 950, 1050],
]

function ertigaPlanTable(): Block {
  return {
    t: "table",
    head: ["Itinerary", "Where you sleep", "Distance (km)", "Ertiga fare estimate"],
    rows: PLANS.map(([plan, nights, lo, hi]) => [plan, nights, `${lo}–${hi.toLocaleString("en-IN")}`, range(lo, hi, RATE.ertiga)]),
    caption: `Distance times ₹${RATE.ertiga}. The driver's night allowance, tolls, parking, any state levy and GST are added in the written quote.`,
  }
}

export const ertiga: GTPage = {
  slug: "golden-triangle-ertiga-taxi",
  group: "vehicle",
  keyword: "golden triangle ertiga taxi",
  secondary: ["ertiga taxi delhi agra jaipur", "golden triangle tour by ertiga", "ertiga taxi for golden triangle", "golden triangle 6 seater car", "golden triangle family car", "ertiga on rent delhi agra jaipur"],
  label: "Golden Triangle Ertiga Taxi",
  metaTitle: "Golden Triangle Ertiga Taxi – ₹14/km, 6 Seater Family Car",
  metaDescription:
    "Golden Triangle Ertiga taxi for up to 6 at ₹14/km: seats, luggage with the third row folded and fare estimates for 3 to 6 day Delhi, Agra, Jaipur trips.",
  h1: "Golden Triangle Ertiga Taxi: 6-Seater Family Car with Driver for Delhi, Agra and Jaipur",
  intro: [
    `A **Golden Triangle Ertiga taxi** is a Maruti Ertiga or Kia Carens with three rows of seats, for up to six passengers at ₹${RATE.ertiga} per km. It is the family car of the circuit: six seats when you need them, or four seats and a large luggage area with the third row folded.`,
    `For a 4-day Delhi–Agra–Jaipur trip of about 820–900 km, an Ertiga costs roughly ${range(820, 900, RATE.ertiga)} before driver allowance, tolls and taxes. This page shows how the seats and bags work, what the fare looks like for each trip length and when a different car is the better choice.`,
  ],
  image: { src: "/guest-photos/taj-mahal-agra-family-and-friends-group.jpg", alt: "Family and friends posing together in front of the Taj Mahal in Agra on a Golden Triangle trip", photo: true, position: "50% 45%" },
  photos: [
    { section: "The Ertiga for Airport Arrivals", src: "/guest-photos/delhi-airport-arrival-guests-with-goindiacab-sign.jpg", alt: "Four travellers waving and holding a Go India Cab sign outside a Delhi Airport terminal with their luggage", width: 946, height: 946, caption: "Arriving at Delhi Airport with luggage: set the Ertiga seats to match" },
    { section: "Family Tips for the Golden Triangle by Ertiga", src: "/guest-photos/fatehpur-sikri-palace-courtyard-guests.jpg", alt: "Group of guests standing in a palace courtyard at Fatehpur Sikri during a Golden Triangle trip", width: 1024, height: 768, caption: "A family stop at Fatehpur Sikri on the Agra to Jaipur road" },
    { section: "Shopping in Jaipur and the Folded Third Row", src: "/guest-photos/rajasthan-traditional-dress-guests.jpg", alt: "Two travellers in block-printed Rajasthani clothes standing below a white palace tower in Rajasthan", width: 576, height: 1170, caption: "Block-print clothes and textiles fit easily in a folded third row" },
  ],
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
        { t: "p", text: "Pick an Ertiga when a sedan is too tight but an Innova Crysta is more than you need. It suits a family of four or five with luggage, two couples travelling together, or three friends with large suitcases who want the third row folded for bags." },
        {
          t: "table",
          head: ["Your group", "Ertiga set-up"],
          rows: [
            ["4 adults + 4 medium bags", "Third row folded; all bags in the back"],
            ["5–6 people, light luggage", "All three rows up; soft bags only"],
            ["3 adults + 3 large suitcases", "Third row folded; a roomy second row"],
          ],
        },
        { t: "p", text: "The Ertiga is the middle car of our range. It costs more than the [sedan](/golden-triangle-sedan-taxi) and less than the [Innova Crysta](/golden-triangle-innova-crysta-taxi), so it fits budgets that want space without the highest rate." },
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
        { t: "note", text: "With all six seats in use there is room only for small soft bags. If six people travel with suitcases, book an Innova Crysta or two cars." },
      ],
    },
    {
      h2: "Golden Triangle Fare in an Ertiga",
      blocks: [
        { t: "p", text: `Your fare starts from the distance and the per-km rate of the car, which is ₹${RATE.ertiga} for the Ertiga. The table shows that distance amount for each trip length, and the extras that go on top are listed straight after it.` },
        ertigaPlanTable(),
        { t: "note", text: "These numbers cover distance only. Our written quote then adds the driver's allowance for nights away, highway tolls, parking fees, a state entry levy where one applies, a night charge for driving after 10 PM or before 6 AM, and GST. Nothing is booked until you accept that quote." },
        { t: "ol", items: [
          "**Number of days.** More nights mean more kilometres and more driver allowance.",
          "**Your hotels.** Where you stay shifts the distance a little within each range.",
          "**Side trips.** Fatehpur Sikri, Abhaneri or Mathura add a few kilometres at the same rate.",
          "**Tolls and parking.** Added at the actual amount, with receipts.",
          "**Outside the price.** Your hotels, entry tickets, guides and meals are your own expense.",
        ] },
      ],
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
          caption: "One-way estimates for the distance alone; other charges are added in the written quote.",
        },
        { t: "p", text: "Just doing Agra for the day with family? The [Delhi to Agra Ertiga taxi](/delhi-to-agra-ertiga-taxi) page covers same-day return trips." },
      ],
    },
    {
      h2: "How the Ertiga Seats and Bags Work Day to Day",
      blocks: [
        { t: "p", text: "The Ertiga is flexible, and most travellers use two set-ups. With four people, you fold the third row and the back becomes a boot, big enough for three or four medium bags. With five or six people, all the seats stay up and only small soft bags travel with you." },
        { t: "ul", items: [
          "**Four guests, more luggage:** the second row stays roomy, and the folded third row carries the suitcases.",
          "**Six guests, light bags:** the third row is best for children or short rides, and adults prefer the second row on the long drives.",
          "**Switching on the way:** the driver can fold or raise the third row when you add or drop passengers.",
          "**Shopping on the return:** keep the third row folded on the last day, so rugs, textiles and pottery fit.",
        ] },
      ],
    },
    {
      h2: "Family Tips for the Golden Triangle by Ertiga",
      blocks: [
        { t: "ul", items: [
          "Put children in the third row on city days and adults in the second row on the long highway legs.",
          "Bring a child seat if you need one and tell us when booking; there is space to fit it in the second row.",
          "Jaipur's bazaars are good for shopping; the folded third row leaves space for rugs and textiles on the way home.",
          "Plan a short break about every two hours on the long drives, so that children and older relatives can stretch.",
        ] },
        { t: "p", text: "Families usually pick a four or five day plan. The extra night in Jaipur makes the middle of the trip calmer, and the [5-day Golden Triangle](/golden-triangle-5-days) page lays out the days in detail." },
      ],
    },
    {
      h2: "The Ertiga for Airport Arrivals",
      blocks: [
        { t: "p", text: "Many families land at Delhi Airport with a suitcase each. An Ertiga with the third row folded fits three or four large suitcases plus cabin bags for up to four passengers, which makes it a good fit for the [Delhi Airport to Jaipur taxi](/delhi-airport-to-jaipur-taxi) or a circuit that starts at the airport." },
        { t: "ul", items: ["Tell us the number and size of suitcases when booking, so the driver arrives with the third row already folded.", "Five passengers with large suitcases will not fit; choose an Innova Crysta instead.", "Child seats are not standard; bring your own if you need one and we make sure there is space for it."] },
      ],
    },
    {
      h2: "Shopping in Jaipur and the Folded Third Row",
      blocks: [
        { t: "p", text: "Jaipur is where many families fill the boot: block-printed cotton, blue pottery, jewellery, leather footwear and rugs. A folded third row gives you a flat loading area, so large rolled items sit flat and fragile pottery can be wrapped in clothes." },
        { t: "ul", items: [
          "Agree on the price in a shop before you buy, because the driver cannot bargain on your behalf.",
          "Keep fragile pottery in the second row beside you, not in the boot.",
          "Tell the driver before you shop, so the third row stays folded for the day.",
          "If you expect very large purchases, an Innova Crysta gives more space.",
        ] },
      ],
    },
    {
      h2: "Ertiga, Sedan or Innova Crysta: Which One?",
      blocks: [
        { t: "table", head: ["", "Sedan", "Ertiga", "Innova Crysta"], rows: [["Rate", "₹11/km", "₹14/km", "₹16/km"], ["Passengers", "Up to 4", "Up to 6", "6–7"], ["Luggage", "2 large suitcases", "3–4 medium bags", "4–5 bags"], ["Best for", "Couples, 2–3 people", "Families of 4–5", "Elders, 6 adults, heavy luggage"]], caption: "Published per-km rates; seats and bags are approximate." },
        { t: "p", text: "The Ertiga earns its place when you are four or five people and a sedan feels tight. If elders or six adults travel, or the luggage is heavy, the Crysta is more comfortable." },
      ],
    },
    {
      h2: "Best Season for a Golden Triangle Trip in an Ertiga",
      blocks: [
        { t: "table", head: ["Season", "Months", "What to expect"], rows: [["Winter", "October to March", "The easiest time for road trips; early mornings can be foggy in December and January"], ["Summer", "April to June", "Afternoons get very hot, so use the rear AC and do your walking in the morning"], ["Monsoon", "July to September", "Fewer tourists, fresh greenery and downpours that can slow the road"]], caption: "General patterns; weather changes from year to year." },
      ],
    },
    {
      h2: "A Typical Driving Day in an Ertiga",
      blocks: [
        { t: "p", text: "On a driving day the chauffeur turns up a little early, puts the bags in and arranges the rows for your party. At each monument he waits in the official car park while you walk around. Lunch usually comes around midday, and the longer half of the road follows, with a pause whenever someone needs one." },
        { t: "p", text: "At night he drops you at the hotel and agrees the next morning's start with you. You get his name, number and the car registration before the trip, so a relative at home can follow your journey." },
      ],
    },
    {
      h2: "Stops That Work Well for Families",
      blocks: [
        { t: "p", text: "Families usually enjoy a few easy stops more than a long list of sights. Three suit this route well, and each adds only a few kilometres at the same per-km rate:" },
        { t: "table", head: ["Stop", "Where", "Why families like it"], rows: [["Fatehpur Sikri", "About 40 km from Agra on the Jaipur road", "Open courtyards where children can walk freely; allow about two hours"], ["Abhaneri (Chand Baori)", "About 8 km off the Agra–Jaipur highway", "A striking stepwell for photographs; allow about an hour"], ["Mathura and Vrindavan", "Beside the Yamuna Expressway before Agra", "Temple towns for a spiritual stop; allow half a day"]], caption: "Opening hours and rules change, so check before you go." },
        { t: "p", text: "The driver can fold or raise the third row at these stops, so children can nap on the long stretches and sit up for the sights." },
      ],
    },
    {
      h2: "Pickup, Drop and Hotels",
      blocks: [
        { t: "p", text: "An Ertiga can start from any Delhi NCR hotel or home, from the airport or from a railway station. The trip can end in Delhi, or in Jaipur if you fly out from there, and the quote is adjusted for the shorter distance. You book the hotels yourself, and the driver only needs the address." },
        { t: "p", text: "Send the exact hotel names when you book. The driver checks each address the evening before and tells you how long the next morning's drive will take." },
      ],
    },
    {
      h2: "Safety and Comfort Checklist",
      blocks: [
        { t: "ul", items: [
          "Ask for the second row for older relatives, where the seat is easier to enter and the ride is steadier.",
          "Wear seat belts in every row, including the third, especially on the highway.",
          "Keep passports, tickets and medicines in your hand luggage rather than the boot.",
          "Avoid night driving on the highway with children or elders; the driver can adjust the start time.",
          "Tell us about food or health needs in advance, and the halts are timed around them.",
        ] },
      ],
    },
    {
      h2: "Book an Ertiga Taxi",
      blocks: [
        { t: "ol", items: [
          "Tell us your travel dates, how many passengers there are and how many bags you carry, by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555.",
          "A quote in rupees comes back, naming the Ertiga, the likely distance and every additional charge.",
          "If it suits you, confirm the trip and send the advance given in the quote.",
          "Ahead of departure you are sent the chauffeur's name, mobile number and the car's details.",
        ] },
        { t: "p", text: "For trip lengths and routes, go back to the [Golden Triangle taxi](/golden-triangle-taxi) overview, or see our [private car with driver](/golden-triangle-private-car-with-driver) page. Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
  ],
  faqs: [
    { question: "How much is an Ertiga for the Golden Triangle?", answer: `At ₹${RATE.ertiga}/km, about ${range(820, 900, RATE.ertiga)} for a 4-day circuit and ${range(880, 960, RATE.ertiga)} for 5 days, before the driver's allowance and the other charges listed in the quote.` },
    { question: "How many people can travel in an Ertiga on the Golden Triangle?", answer: "Up to six passengers plus the driver. With four people you can fold the third row and carry more luggage." },
    { question: "Can four adults and four suitcases fit in an Ertiga?", answer: "Yes, with the third row folded: four passengers in the first two rows and the bags in the back." },
    { question: "Is the Ertiga comfortable for long drives?", answer: "Yes for the first two rows. The third row is best for children or shorter rides; on 5-hour legs adults prefer the second row." },
    { question: "Ertiga or Innova Crysta: which is better?", answer: "The Ertiga costs less per km and suits families of four or five. The Innova Crysta has more legroom and luggage space for six adults or elders." },
    { question: "Can you send a Kia Carens instead?", answer: "Ertiga and Carens are offered in the same category at the same rate; the model depends on availability. Ask when booking if you prefer one." },
    { question: "What is the Ertiga rate per km for the Golden Triangle?", answer: `Our published rate for the Ertiga is ₹${RATE.ertiga} for every kilometre. The quote then lists the driver's allowance, tolls, parking fees and GST on separate lines.` },
    { question: "Does the Ertiga have air conditioning for the rear seats?", answer: "Yes, the cabin is air-conditioned and the rear rows have their own vents, which makes long hot drives easier." },
    { question: "Is an Ertiga cheaper than a sedan for the Golden Triangle?", answer: "No. The Ertiga's rate is higher per km, but it carries up to six passengers, so the cost per person is lower for a family." },
    { question: "Can you pick us up from Delhi Airport in an Ertiga?", answer: "Yes. Send your flight number and the driver will be at the terminal. Mention the number of bags in advance so the third row is set up before you land." },
    { question: "Can we book the Ertiga for a single leg, like Delhi to Agra?", answer: "Yes. A single one-way leg uses the same per-km rate, applied to that leg's distance. The single-leg table above gives estimates." },
    { question: "Is a bigger vehicle available for a larger group?", answer: "Yes, for nine or more passengers we quote a Tempo Traveller at ₹26 per km. Share the group size and we confirm." },
  ],
  related: ["golden-triangle-sedan-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-4-days", "golden-triangle-5-days", EXISTING.delhiAgra.slug, "agra-to-jaipur-taxi"],
  conclusion: `An Ertiga is the practical family car for the Golden Triangle: six seats when you need them, real luggage space when you fold the third row, and ₹${RATE.ertiga} per km. Tell us how many people and bags are travelling and we confirm the right set-up in the quote.`,
}
