import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, VEHICLE, WA, est, fareTable } from "./shared"
import { GT_IMG } from "./pillar"

export const jaipurToDelhi: GTPage = {
  slug: "jaipur-to-delhi-taxi",
  group: "route",
  keyword: "jaipur to delhi taxi",
  secondary: ["jaipur to delhi cab", "jaipur to delhi taxi fare", "jaipur to delhi distance", "jaipur to delhi one way taxi", "jaipur to delhi airport taxi", "jaipur to delhi by road", "jaipur to delhi private cab"],
  label: "Jaipur to Delhi Taxi",
  metaTitle: "Jaipur to Delhi Taxi – One Way Cab, Airport Drop",
  metaDescription:
    "Book a Jaipur to Delhi taxi: 270–290 km by NH-48 or the expressway, about five hours. One-way private cab to Delhi NCR or the airport, sedan estimate " + est(280, RATE.sedan) + ".",
  h1: "Jaipur to Delhi Taxi: Private One-Way Cab to Delhi NCR and the Airport",
  intro: [
    "A **Jaipur to Delhi taxi** covers about 270–290 km and takes 4.5–6 hours, either on NH-48 via Neemrana and Gurugram or on the Delhi–Mumbai Expressway through the Jaipur–Bandikui link. Go India Cab drops you at any Delhi NCR address or Delhi Airport, with one-way fares from about " +
      est(280, RATE.sedan) +
      " in a sedan before extras.",
    "It is the closing leg of most Golden Triangle trips, so the plan is built around your hotel check-in or flight time in Delhi. This page explains the two routes, the fare, airport timing, the stops and how to book, so that the last day of your trip runs without stress.",
  ],
  image: GT_IMG.rajasthan,
  photos: [
    { section: "Before You Leave Jaipur: Sightseeing and Shopping", src: "/guest-photos/rajasthan-traditional-dress-guests.jpg", alt: "Two travellers in block-printed Rajasthani clothes standing below a white palace tower in Rajasthan", width: 576, height: 1170, caption: "Block-print clothes are a favourite buy before the drive to Delhi" },
    { section: "Jaipur to Delhi Airport Drop", src: "/guest-photos/delhi-airport-pickup-welcome.jpg", alt: "Go India Cab driver handing a bouquet to arriving guests beside a luggage trolley at Delhi Airport", width: 960, height: 1200, caption: "Delhi Airport: the same team handles arrivals and drops" },
    { section: "Pickup in Jaipur, Drop Anywhere in Delhi NCR", src: "/guest-photos/india-gate-delhi-guests-with-driver.jpg", alt: "Three travellers and their driver standing in front of India Gate in New Delhi", width: 576, height: 920, caption: "India Gate, New Delhi: many guests end the trip with a last stop here" },
  ],
  facts: [
    ["Pickup", "Jaipur hotel, station or airport"],
    ["Drop", "Delhi NCR or Delhi Airport"],
    ["Distance", "≈270–290 km"],
    ["Drive time", "4.5–6 h"],
  ],
  form: { trip: "One way transfer", pickup: "Jaipur", drop: "Delhi" },
  sections: [
    {
      h2: "Jaipur to Delhi by Taxi: Quick Answer",
      blocks: [
        { t: "p", text: "Jaipur to Delhi is **270–290 km** depending on the route and your drop point. On **NH-48** (Shahpura, Kotputli, Behror, Neemrana, Manesar, Gurugram) the drive takes about 5–6 hours. The **expressway route**, Jaipur–Bandikui link to the Delhi–Mumbai Expressway and on to Sohna, is often faster for south Delhi, Gurugram and the airport." },
        { t: "p", text: "The driver picks the better route on the day based on traffic and where you are going. If you came the other way, our [Delhi to Jaipur cab service](" + EXISTING.delhiJaipur.href + ") page covers the outward drive." },
      ],
    },
    {
      h2: "Jaipur to Delhi Distance and Route",
      blocks: [
        { t: "p", text: "The two cities are roughly 270 to 290 km apart. The lower figure belongs to NH-48, and the higher one to the expressway link, which is a little longer but moves faster. Your Delhi address matters too, because Dwarka, Connaught Place and Noida sit at different ends of the city." },
        {
          t: "table",
          head: [" ", "NH-48 via Neemrana", "Expressway via Bandikui link"],
          rows: [
            ["Distance", "≈270–280 km", "≈280–290 km"],
            ["Typical time", "5–6 h", "4.5–5 h"],
            ["Best for", "West and central Delhi, Dwarka, Gurugram", "South Delhi, Gurugram (Sohna Road), Faridabad, the airport"],
            ["Stops", "Many dhabas and food courts, Neemrana", "Fewer, but newer wayside amenities"],
            ["Traffic risk", "Gurugram–Manesar stretch at peak hours", "Lighter overall; access-controlled"],
          ],
          caption: "Times are typical without long stops. Tolls differ by route and are charged as per receipts.",
        },
        { t: "p", text: "For a flight, the driver usually takes the expressway route to avoid the NH-48 bottleneck at Gurugram. For a hotel in Connaught Place or Paharganj, NH-48 can be just as quick outside peak hours." },
        { t: "map", title: "Jaipur to Delhi by road", origin: "Jaipur", destination: "New Delhi" },
      ],
    },
    {
      h2: "Jaipur to Delhi One Way Taxi Fare",
      blocks: [
        { t: "p", text: "Our one-way price is the distance multiplied by the per-km rate of the car you pick. At about 280 km, the estimates below show what to expect before extras." },
        fareTable(280, 280, "One-way estimate for about 280 km. Tolls, parking, state entry tax where it applies, night charge and GST are extra."),
        EXTRAS_NOTE,
        { t: "p", text: "Ending a Golden Triangle trip? If your car has been with you since Delhi, this leg is already part of the round trip and no separate fare applies. See the [Golden Triangle taxi service](/golden-triangle-taxi) for how the full-circuit fare is worked out." },
      ],
    },
    {
      h2: "What Changes the Jaipur to Delhi Taxi Fare",
      blocks: [
        { t: "ol", items: [
          "**The car you choose.** Each class has its own per-km rate, so a sedan costs less than an Ertiga or an Innova Crysta.",
          "**Your Delhi drop point.** Gurugram is nearer than Noida or Ghaziabad, and the figure follows the real distance.",
          "**The route.** The expressway link is slightly longer, yet it can save time, so the driver weighs both.",
          "**Tolls and parking.** These are charged as per receipts and shown as separate lines in the quote.",
          "**Night driving.** A night charge applies between 10 PM and 6 AM.",
        ] },
        { t: "p", text: "Because the quote is written, you read each line before agreeing to anything. Most disputes on taxi fares come from extras that were never mentioned, which is why we list them one by one. Should your plan change later, let us know early and the figures are updated to match." },
      ],
    },
    {
      h2: "Jaipur to Delhi Airport Drop",
      blocks: [
        { t: "p", text: "Delhi Airport sits on the Jaipur side of the city, so you do not have to cross central Delhi. Allow 5 hours of driving plus a 60–90-minute buffer for traffic. For international flights, plan to reach the terminal three hours before departure." },
        {
          t: "table",
          head: ["Flight departs", "Leave Jaipur by"],
          rows: [
            ["6 PM (domestic)", "8–9 AM"],
            ["9 PM (international)", "10–11 AM"],
            ["After midnight", "3–5 PM"],
          ],
        },
        { t: "p", text: "Tell us the terminal (T1, T2 or T3) when booking; T1 is on a separate side of the airfield. If you are flying out of Delhi on the same day, keep your passport and tickets in your hand luggage rather than the boot, and let the driver know if you want a final fuel or tea stop before the terminal." },
      ],
    },
    {
      h2: "Pickup in Jaipur, Drop Anywhere in Delhi NCR",
      blocks: [
        { t: "ul", items: [
          "**Jaipur pickup:** any hotel or home, Jaipur Junction railway station or Jaipur International Airport.",
          "**Delhi drop:** hotels and homes across Delhi, Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad.",
          "**Last sightseeing on the way:** if you leave early, Amber Fort can be seen first, since it is on the northern edge of Jaipur.",
        ] },
        { t: "p", text: "If your Delhi hotel check-in starts in the afternoon, there is no need to rush out of Jaipur at dawn. A relaxed morning and a mid-day start still reach the city before dinner." },
        { t: "p", text: "Give the driver the exact address of your Delhi hotel, house or terminal before you set out, so that he can check the best approach road and the entry rules for that area." },
      ],
    },
    {
      h2: "Best Time to Leave Jaipur",
      blocks: [
        {
          t: "table",
          head: ["Your plan", "Leave Jaipur", "Reach Delhi"],
          rows: [
            ["Early hotel check-in in Delhi", "6–7 AM", "Late morning"],
            ["Amber Fort first, then Delhi", "After the fort, by noon", "Early evening"],
            ["Evening flight from Delhi", "See the airport table above", "With a traffic buffer"],
            ["Relaxed day", "10 AM to noon", "Late afternoon to evening"],
          ],
          caption: "A general guide; traffic and stops decide the exact arrival.",
        },
        { t: "p", text: "Leaving before 7 AM keeps you ahead of the town traffic in Jaipur and the Gurugram build-up in the evening. A start after 3 PM means driving into the night, which attracts the night charge from 10 PM." },
      ],
    },
    {
      h2: "Before You Leave Jaipur: Sightseeing and Shopping",
      blocks: [
        { t: "p", text: "Jaipur is a place to shop as much as to see. Block-printed cotton, blue pottery, rugs, jewellery and leather footwear fill the markets, and many travellers realise on the last morning that their bags are heavier than they were on arrival." },
        { t: "ul", items: [
          "Ask the driver to keep the boot free if you plan to buy rugs or large items.",
          "Choose an Ertiga or Innova Crysta when the shopping is big, since the extra space is worth the small difference.",
          "Pay attention to shop prices and agree them before buying; the driver cannot negotiate for you.",
          "Pack fragile pottery in your hand luggage or on the seat beside you, not in the boot.",
        ] },
      ],
    },
    {
      h2: "Choosing a Car for Jaipur to Delhi",
      blocks: [
        { t: "p", text: `Most couples and families of four take a [sedan](${VEHICLE.sedan.href}). If you are carrying shopping from Jaipur, such as rugs, textiles or pottery, an [Ertiga](${VEHICLE.ertiga.href}) gives more boot space; for 5–7 people or a group with elders, the [Innova Crysta](${VEHICLE.crysta.href}) is the comfortable choice for five hours on the road.` },
        {
          t: "table",
          head: ["Travellers", "Suggested car"],
          rows: [
            ["1–3 people, a couple of suitcases", "Sedan"],
            ["4–5 people or heavy luggage", "Ertiga"],
            ["5–7 people, elders", "Innova Crysta"],
            ["9 or more people", "Tempo Traveller, quoted at ₹26 per km"],
          ],
        },
      ],
    },
    {
      h2: "Where to Stop Between Jaipur and Delhi",
      blocks: [
        { t: "p", text: "Five hours is a long stretch, and NH-48 has plenty of places to break it. The driver stops whenever you ask; these are the usual choices:" },
        { t: "table", head: ["Stop", "From Jaipur", "Why stop"], rows: [["Shahpura", "≈60 km", "Highway dhabas for an early tea break"], ["Kotputli and Behror", "≈110–150 km", "Large food courts with clean washrooms; the usual lunch stretch"], ["Neemrana", "≈160 km", "About two hours short of Delhi; restaurants and the 15th-century Neemrana Fort, now a heritage hotel"], ["Manesar / Gurugram", "≈225–250 km", "Last stop before city traffic; good for a coffee if you are going to the airport"]], caption: "Distances are approximate and measured along NH-48. On the expressway route the stops are fewer." },
        { t: "p", text: "If you leave Jaipur after lunch, eat before you set off: the best-known food stops are in the first half of the drive, and the Gurugram end is often slow in the evening." },
      ],
    },
    {
      h2: "Taxi, Train or Bus from Jaipur to Delhi",
      blocks: [
        {
          t: "table",
          head: ["Option", "Strength", "Limit"],
          rows: [
            ["Private taxi", "Hotel to hotel, stops on request, plenty of boot space", "Priced per car, so a solo traveller pays more per head"],
            ["Train", "Restful for one or two people", "Station transfers at both ends and fixed departure times"],
            ["Bus", "The lowest ticket price", "Set stops, crowded seats and little room for bags"],
          ],
          caption: "A general comparison; schedules and prices change.",
        },
        { t: "p", text: "A car is the better choice for families, for anyone with a flight to catch and for travellers carrying shopping home. It also lets you pause at Neemrana or fit in Amber Fort on your way out of town, which neither the train nor the bus allows." },
      ],
    },
    {
      h2: "Best Season for the Drive",
      blocks: [
        {
          t: "table",
          head: ["Season", "Months", "What to expect"],
          rows: [
            ["Cool season", "October to March", "Comfortable driving, though winter fog can hold up the first hours of the day"],
            ["Summer", "April to June", "Fierce afternoon heat, so leave early and carry plenty of water"],
            ["Rains", "July to September", "Greener fields, a few heavy showers and slower traffic"],
          ],
          caption: "General patterns; weather changes from year to year.",
        },
      ],
    },
    {
      h2: "Families, Elders, Solo Travellers and Women: What to Ask",
      blocks: [
        { t: "ul", items: [
          "**Children on board:** request a child seat while booking, and plan a brief break after every couple of hours.",
          "**Elderly passengers:** the Innova Crysta sits higher and is easier to board, and a halt at Neemrana splits the journey nicely.",
          "**Solo and women travellers:** you get the driver's details and the car number in advance, which you can forward to family or a friend.",
          "**Medical or food needs:** mention medicines or a special diet before the trip and we plan the halts around them.",
        ] },
      ],
    },
    {
      h2: "Arriving in Delhi: Hotels, Stations and the Airport",
      blocks: [
        { t: "p", text: "Delhi is a huge city, so give us the exact hotel name or the flight terminal rather than only the neighbourhood, because a wrong gate or lane can cost twenty minutes at the end of a long drive. The driver then plans the final approach in advance, which saves the last half hour of searching for the right gate or lane." },
        { t: "p", text: "If your trip continues from Delhi, a [cab service in Delhi](/cab-service-in-delhi) can pick you up for local sightseeing, and a [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") covers the other side of the triangle. A longer plan is explained on the [Golden Triangle private car with driver](/golden-triangle-private-car-with-driver) page." },
      ],
    },
    {
      h2: "How to Book a Jaipur to Delhi Taxi",
      blocks: [
        { t: "ol", items: [
          "Fill in the form on this page or message us on [WhatsApp](" + WA + ") with the date, your Jaipur pickup, the Delhi hotel or flight terminal, and how many people and bags are travelling.",
          "A written quote in rupees comes back, naming the car, the estimated distance and each extra charge.",
          "Accept it and pay the booking advance mentioned in the quote.",
          "A day or so before departure we share the driver's name, phone number and vehicle details.",
        ] },
        { t: "p", text: "Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
  ],
  faqs: [
    { question: "How much is a taxi from Jaipur to Delhi?", answer: `About ${est(280, RATE.sedan)} in a sedan, ${est(280, RATE.ertiga)} in an Ertiga and ${est(280, RATE.crysta)} in an Innova Crysta for one way, before tolls, parking, state tax and GST.` },
    { question: "How many kilometres is Delhi from Jaipur?", answer: "Roughly 270 to 290 km, depending on the route and where in Delhi NCR you are going." },
    { question: "How long does the Jaipur to Delhi drive take?", answer: "About 5–6 hours on NH-48 and around 4.5–5 hours on the expressway route, without long stops." },
    { question: "Can you drop us at Delhi Airport?", answer: "Yes. Share your flight time and terminal; the driver plans the departure from Jaipur with a buffer for traffic." },
    { question: "Is the Delhi–Mumbai Expressway route better?", answer: "Often, for south Delhi, Gurugram and the airport. For central or west Delhi the NH-48 route can be just as quick. The driver decides on the day." },
    { question: "Can we see Amber Fort on the day we leave Jaipur?", answer: "Yes. Amber Fort is on the northern edge of Jaipur, on the way out towards Delhi. See it when it opens and leave by noon to reach Delhi in the early evening." },
    { question: "Can we stop at Neemrana on the way?", answer: "Yes. Neemrana is on NH-48, about two hours from Delhi, and a lunch or tea stop there adds little time." },
    { question: "Are tolls included in the Jaipur to Delhi fare?", answer: "No. The quote shows tolls, parking, any state entry tax and GST on their own lines, apart from the distance fare." },
    { question: "Is a one-way Jaipur to Delhi taxi available?", answer: "Yes, and it is the booking we get most often. You pay for the road distance between your Jaipur pickup and your Delhi address, with no return charge." },
    { question: "Which car suits a family with a lot of luggage?", answer: "An Ertiga suits four or five people with shopping, and an Innova Crysta is roomier for elders or a group of six or seven." },
    { question: "Can you pick me up from Jaipur Junction or the airport?", answer: "Yes. Share the train number or flight details, and the driver meets you and starts the drive to Delhi." },
    { question: "Do you provide a Tempo Traveller for groups?", answer: "Yes. For bigger groups a Tempo Traveller is available at ₹26 per km. Send us the head count and luggage, and we confirm the right vehicle." },
  ],
  related: [EXISTING.delhiJaipur.slug, "agra-to-jaipur-taxi", "golden-triangle-airport-transfer", "golden-triangle-sedan-taxi", "golden-triangle-6-days", "agra-to-delhi-taxi"],
  conclusion:
    "A Jaipur to Delhi taxi closes the Golden Triangle with a door-to-door drop anywhere in Delhi NCR or at the airport. Two good routes are available, and the driver picks the faster one for your drop point. Send us your Jaipur pickup, Delhi address or flight time, and we reply with a written one-way fare.",
}
