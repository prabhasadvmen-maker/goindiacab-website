import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, WA, YAMUNA_TOLL, est, fareTable } from "./shared"
import { GT_IMG } from "./pillar"

export const agraToDelhi: GTPage = {
  slug: "agra-to-delhi-taxi",
  group: "route",
  keyword: "agra to delhi taxi",
  secondary: ["agra to delhi cab", "agra to delhi taxi fare", "agra to delhi distance", "agra to delhi one way taxi", "agra to delhi airport taxi", "agra to delhi by road", "agra to delhi yamuna expressway"],
  label: "Agra to Delhi Taxi",
  metaTitle: "Agra to Delhi Taxi – One Way Cab, Airport Drop",
  metaDescription:
    "Book an Agra to Delhi taxi: about 230 km on the Yamuna Expressway, roughly four hours. One-way private cab to Delhi NCR or the airport, sedan estimate " + est(230, RATE.sedan) + ".",
  h1: "Agra to Delhi Taxi: Private One-Way Cab via the Yamuna Expressway",
  intro: [
    "An **Agra to Delhi taxi** takes about 3.5–4 hours on the Yamuna Expressway, roughly 230 km to central Delhi or 235–250 km to Delhi Airport. Go India Cab picks you up from your Agra hotel or station, and a sedan costs about " +
      est(230, RATE.sedan) +
      ` one way before the ₹${YAMUNA_TOLL} expressway toll and other extras.`,
    "Use it to end an anticlockwise Golden Triangle, to get back to Delhi after a night at the Taj, or to reach the airport for a flight home. The sections below cover the route, fare, airport timing, stops and booking steps.",
  ],
  image: GT_IMG.up,
  photos: [
    { section: "Make the Most of Your Last Morning in Agra", src: "/guest-photos/couple-at-taj-mahal-agra-reflecting-pool.jpg", alt: "Couple seated on a marble bench beside the reflecting pool with the Taj Mahal behind them in Agra", width: 900, height: 1200, caption: "A sunrise visit to the Taj Mahal, then the drive to Delhi" },
    { section: "Agra to Delhi Airport Taxi", src: "/guest-photos/delhi-airport-arrival-guests-with-goindiacab-sign.jpg", alt: "Four travellers waving and holding a Go India Cab sign outside a Delhi Airport terminal", width: 946, height: 946, caption: "Delhi Airport: the usual end point for guests flying home" },
    { section: "Pickup in Agra and Drop in Delhi NCR", src: "/guest-photos/taj-mahal-agra-family-and-friends-group.jpg", alt: "Family and friends posing together at the Taj Mahal in Agra before leaving for Delhi", width: 1200, height: 900, caption: "Many groups leave Agra straight after the Taj" },
  ],
  facts: [
    ["Pickup", "Agra hotel or station"],
    ["Drop", "Delhi NCR or Delhi Airport"],
    ["Distance", "≈230–250 km"],
    ["Drive time", "3.5–4.5 h"],
  ],
  form: { trip: "One way transfer", pickup: "Agra", drop: "Delhi", flight: true },
  sections: [
    {
      h2: "Agra to Delhi by Taxi: Quick Answer",
      blocks: [
        { t: "p", text: "Agra to Delhi is about **230 km** and **3.5 to 4 hours** by car. The route is almost entirely on the **Yamuna Expressway** from Agra to Greater Noida, then the Noida–Greater Noida Expressway into Noida and across the Yamuna into Delhi. To Delhi Airport it is 235–250 km and about 4–4.5 hours." },
        { t: "p", text: "Travelling the other way? The [Delhi to Agra taxi service](" + EXISTING.delhiAgra.href + ") page covers the outward trip, same-day Taj visits and round trips." },
      ],
    },
    {
      h2: "Agra to Delhi Distance and Route",
      blocks: [
        { t: "p", text: "Central Delhi is close to 230 km from Agra, and the airport is a little further, at 235 to 250 km. The Yamuna Expressway is a controlled-access road with wide lanes, so the speed stays steady for most of the way. The real variation in journey time comes at the Noida and Delhi end, where city traffic takes over. Plan your arrival with that stretch in mind, particularly on weekday evenings and festival days." },
        {
          t: "table",
          head: ["Leg", "Approx. km", "Approx. time"],
          rows: [
            ["Agra hotel → Yamuna Expressway", "10–20", "20–40 min"],
            ["Yamuna Expressway to Greater Noida (Pari Chowk)", "≈165", "1 h 45 min – 2 h"],
            ["Pari Chowk → Noida", "25–30", "30–40 min"],
            ["Noida → central Delhi", "20–30", "40–70 min"],
          ],
          caption: `Expressway car toll across the three plazas: about ₹${YAMUNA_TOLL}.`,
        },
        { t: "map", title: "Agra to Delhi on the Yamuna Expressway", origin: "Agra", destination: "New Delhi" },
        { t: "p", text: "The expressway has food courts at regular intervals. If you are heading to Noida, Greater Noida or Ghaziabad, the trip is shorter because you leave the expressway before Delhi." },
      ],
    },
    {
      h2: "Agra to Delhi Airport Taxi",
      blocks: [
        { t: "p", text: "The airport is in south-west Delhi, on the far side of the city from Agra, so allow 4–4.5 hours plus a traffic buffer. The driver usually crosses from Noida via Kalindi Kunj and the Outer Ring Road, or takes another route if traffic is heavy." },
        {
          t: "table",
          head: ["Flight departs", "Leave Agra by"],
          rows: [
            ["Noon (domestic)", "5–6 AM"],
            ["Evening (international)", "Noon"],
            ["Late night / after midnight", "4–6 PM"],
          ],
        },
        { t: "p", text: "A late-night drive has empty roads but a night charge applies for driving between 10 PM and 6 AM. Share your terminal (T1, T2 or T3) when booking. For the reverse journey, see [Delhi Airport to Agra taxi](" + EXISTING.airportAgra.href + ")." },
        { t: "p", text: "For an international flight, keep your passport and tickets in hand luggage and tell the driver if you need a last fuel or tea stop. Leaving Agra early is worth it, because a missed flight costs far more than an hour of waiting at the terminal." },
      ],
    },
    {
      h2: "Agra to Delhi One Way Taxi Fare",
      blocks: [
        { t: "p", text: "The one-way price follows the distance and the per-km rate of the car you choose. For a drop in central Delhi, about 230 km, the estimates below apply." },
        fareTable(230, 230, `One-way estimate to central Delhi (~230 km). Add about ₹${YAMUNA_TOLL} expressway toll, parking, night charge if applicable and GST.`),
        { t: "p", text: `To Delhi Airport (about 245 km) a sedan is roughly ${est(245, RATE.sedan)} and an Innova Crysta about ${est(245, RATE.crysta)} before extras.` },
        EXTRAS_NOTE,
      ],
    },
    {
      h2: "What Changes the Agra to Delhi Taxi Fare",
      blocks: [
        { t: "ol", items: [
          "**The car.** Each class has a different per-km rate, so a sedan costs less than an Ertiga or an Innova Crysta.",
          "**Your Delhi drop.** Noida and Greater Noida are closer, while Gurugram and the airport lie further.",
          "**The expressway toll.** It is shown as its own line, at about ₹" + YAMUNA_TOLL + " for a car.",
          "**Stops and detours.** A visit to Mathura or Vrindavan adds distance and waiting time.",
          "**Night driving.** A night charge applies between 10 PM and 6 AM.",
        ] },
        { t: "p", text: "Because the quote is in writing, every line is visible before you agree to it. Hidden extras are the usual source of fare arguments, which is why we list them one by one. If the plan changes, tell us early and the numbers follow." },
      ],
    },
    {
      h2: "Make the Most of Your Last Morning in Agra",
      blocks: [
        { t: "p", text: "Many travellers see the Taj Mahal at sunrise, return to the hotel for breakfast and leave Agra at about 10 AM, reaching Delhi by mid-afternoon. Agra Fort and the Itimad-ud-Daulah tomb are close to the expressway entry if you want one more stop." },
        TAJ_NOTE,
        { t: "p", text: "Coming from Jaipur and heading home via Agra? That is the anticlockwise Golden Triangle; the [Golden Triangle 3 days](/golden-triangle-3-days) and [4 days](/golden-triangle-4-days) plans show both directions." },
      ],
    },
    {
      h2: "Best Time to Leave Agra",
      blocks: [
        {
          t: "table",
          head: ["Your plan", "Leave Agra", "Reach Delhi"],
          rows: [
            ["Early flight or train in Delhi", "The evening before, or by 3–4 AM", "Early morning"],
            ["Sunrise Taj, then Delhi", "About 10 AM", "Mid-afternoon"],
            ["With Mathura and Vrindavan", "By 8 AM", "Late evening"],
            ["Evening flight", "See the airport table above", "With a traffic buffer"],
          ],
          caption: "A general guide; traffic and stops decide the exact arrival.",
        },
        { t: "p", text: "Delhi evening traffic builds from about 5 PM, so reaching the Noida end before then keeps the last hour smooth." },
      ],
    },
    {
      h2: "Which Car for Agra to Delhi?",
      blocks: [
        { t: "ul", items: [
          `[Sedan](${VEHICLE.sedan.href}): couples and families of up to four with two large suitcases.`,
          `[Ertiga](${VEHICLE.ertiga.href}): five or six people, or fewer people with more luggage.`,
          `[Innova Crysta](${VEHICLE.crysta.href}): groups of 6–7, elders, or an airport run with heavy bags.`,
          "**Tempo Traveller:** nine or more people, quoted at ₹26 per km.",
        ] },
      ],
    },
    {
      h2: "Mathura and Vrindavan on the Way to Delhi",
      blocks: [
        { t: "p", text: "Mathura, the birthplace of Krishna, sits beside the Yamuna Expressway about an hour north of Agra, and Vrindavan is a short drive beyond it. Many families add them to the Agra to Delhi drive instead of making a separate trip." },
        { t: "ul", items: ["**Mathura:** Shri Krishna Janmabhoomi temple complex and the ghats on the Yamuna. Allow 1.5–2 hours.", "**Vrindavan:** Banke Bihari, ISKCON and Prem Mandir. Allow 2–3 hours; Prem Mandir is best in the evening when it is lit up.", "**Extra km:** the detour from the expressway adds roughly 30–40 km in total, which is added to the fare at the same per-km rate."] },
        { t: "p", text: "Temples in Mathura and Vrindavan close for a few hours in the afternoon, so leave Agra by 8 AM if you want to see them before the midday break, or plan to arrive after 4 PM and reach Delhi late in the evening." },
      ],
    },
    {
      h2: "Pickup in Agra and Drop in Delhi NCR",
      blocks: [
        { t: "ul", items: [
          "**Agra pickup:** any hotel in Taj Ganj, Fatehabad Road or the city; Agra Cantt and Agra Fort railway stations.",
          "**Delhi drop:** hotels and homes across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad and Faridabad, or any airport terminal.",
          "**Railway stations:** New Delhi, Old Delhi and Hazrat Nizamuddin are common drops for onward trains.",
        ] },
        { t: "p", text: "Share the exact hotel, station or terminal, not just the area. Delhi is large, and a precise address saves the last half hour." },
        { t: "p", text: "Share the Delhi address when you book, and the driver will confirm the route, which differs for Noida, South Delhi and the airport terminals." },
      ],
    },
    {
      h2: "Taxi, Train or Bus from Agra to Delhi",
      blocks: [
        {
          t: "table",
          head: ["Option", "Strength", "Limit"],
          rows: [
            ["Private taxi", "Collects you at the hotel door, halts wherever you wish, carries all your bags", "One price for the whole car, which is less economical for a lone traveller"],
            ["Train", "A calm way to travel for a pair or a single passenger", "You must get to and from the stations and keep to a set timetable"],
            ["Bus", "The cheapest seat", "Fixed halts, packed seating and tight luggage room"],
          ],
          caption: "A general comparison; schedules and prices change.",
        },
        { t: "p", text: "Families, passengers racing to a flight and pilgrims who want Mathura or Vrindavan on the way are best served by a car, since reaching those towns by train or bus needs extra changes and waiting." },
      ],
    },
    {
      h2: "Food and Rest Stops on the Yamuna Expressway",
      blocks: [
        { t: "p", text: "The expressway has service areas with food courts, fuel and washrooms at regular intervals, so there is no need to carry a big meal. Tell the driver if you want to stop earlier, particularly with children or elders." },
        { t: "ul", items: ["Eat something light before you leave Agra, so you are comfortable early in the drive.", "Carry a water bottle and a few coins for the washrooms.", "Prefer a busy food court; fresher dishes usually go with a crowd.", "Keep your boarding documents within reach if you are heading to the airport."] },
      ],
    },
    {
      h2: "Best Season for the Drive",
      blocks: [
        {
          t: "table",
          head: ["Season", "Months", "What to expect"],
          rows: [
            ["Winter and spring", "October to March", "Pleasant weather for the road, but thick fog may slow the first hours of the morning"],
            ["Hot months", "April to June", "Very warm afternoons; start at dawn and keep drinking water within reach"],
            ["Monsoon", "July to September", "Fresh green scenery, sudden downpours and a slower pace on the road"],
          ],
          caption: "General patterns; weather changes from year to year.",
        },
        { t: "p", text: "In December and January, dense fog sometimes slows expressway traffic in the morning. If you have a flight, leave a little earlier on those days, and the driver adjusts the speed to the conditions. Safe driving matters more than saving ten minutes, so do not ask for speed in poor visibility." },
      ],
    },
    {
      h2: "Families, Elders, Solo Travellers and Women: What to Ask",
      blocks: [
        { t: "ul", items: [
          "**Young children:** if you need a child seat, say so at the time of booking, and expect a short rest every two hours or so.",
          "**Senior travellers:** the Innova Crysta is higher off the ground and easier to step into, and one halt at a service area breaks the trip well.",
          "**Women and solo guests:** the chauffeur's identity and the registration number come to you in advance, so a relative can follow the journey.",
          "**Health or diet requirements:** let us know about medication or food restrictions early, and the stops are timed around them.",
        ] },
      ],
    },
    {
      h2: "After Delhi: Where Next",
      blocks: [
        { t: "p", text: "If your trip continues after Delhi, a [cab service in Delhi](/cab-service-in-delhi) covers local sightseeing, and an [Agra to Jaipur taxi](/agra-to-jaipur-taxi) or [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) completes the other legs of the triangle. The [Golden Triangle private car with driver](/golden-triangle-private-car-with-driver) page explains how a multi-day plan works." },
      ],
    },
    {
      h2: "How to Book an Agra to Delhi Taxi",
      blocks: [
        { t: "ol", items: [
          "Use the enquiry form here or write to us on [WhatsApp](" + WA + "), giving the travel date, where in Agra we collect you, where in Delhi you are going (or the airport terminal), plus the number of guests and suitcases.",
          "Our reply is a quote in rupees that lists the vehicle, the likely kilometres, the expressway toll and any other charge.",
          "If it suits you, confirm the booking and send the advance stated in the quote.",
          "Ahead of the journey you get the chauffeur's name, mobile number and the car's details.",
        ] },
        { t: "p", text: "Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
  ],
  faqs: [
    { question: "How much is a taxi from Agra to Delhi?", answer: `About ${est(230, RATE.sedan)} in a sedan, ${est(230, RATE.ertiga)} in an Ertiga and ${est(230, RATE.crysta)} in an Innova Crysta, plus about ₹${YAMUNA_TOLL} toll, parking and GST.` },
    { question: "How many kilometres is Delhi from Agra?", answer: "About 230 km to central Delhi and 235–250 km to Delhi Airport, almost all of it on the Yamuna Expressway." },
    { question: "How long does the Agra to Delhi drive take?", answer: "Around 3.5–4 hours to central Delhi and 4–4.5 hours to the airport, plus extra time in peak-hour traffic." },
    { question: "Can you drop us directly at Delhi Airport from Agra?", answer: "Yes. Share the flight time and terminal and we plan the departure from Agra with a traffic buffer." },
    { question: "Can we stop at Mathura and Vrindavan on the way to Delhi?", answer: "Yes. Both are near the Yamuna Expressway about an hour from Agra. The detour adds about 30–40 km plus your visit time; tell us when booking so the quote includes it." },
    { question: "Is there a night charge from Agra to Delhi?", answer: "Yes, a night charge applies when driving falls between 10 PM and 6 AM. It is shown in the quote." },
    { question: "Can we drop in Noida or Gurugram instead of Delhi?", answer: "Yes. Noida and Greater Noida are on the way and closer; Gurugram is a little further than central Delhi." },
    { question: "Are tolls included in the Agra to Delhi fare?", answer: "No. In our written quote the expressway toll, parking charges and GST appear separately from the kilometre fare." },
    { question: "Is a one-way Agra to Delhi taxi available?", answer: "Yes. Most of our Agra bookings are one way, and the charge covers only the road distance from your Agra pickup to your Delhi address, without any return fare." },
    { question: "Which car suits a family with a lot of luggage?", answer: "For four or five guests with additional bags the Ertiga works well, while the Innova Crysta gives more room to elders or a party of six or seven." },
    { question: "Can you pick me up from Agra Cantt station?", answer: "Yes. Send the train number and its arrival time, and the driver waits at Agra Cantt, helps with your bags and sets off for Delhi." },
    { question: "Do you provide a Tempo Traveller for groups?", answer: "Yes, groups of nine or more can travel in a Tempo Traveller at ₹26 per km. Give us the number of people and bags, and we confirm the vehicle." },
  ],
  related: [EXISTING.delhiAgra.slug, EXISTING.airportAgra.slug, "golden-triangle-airport-transfer", "agra-to-jaipur-taxi", "golden-triangle-3-days", "jaipur-to-delhi-taxi"],
  conclusion:
    "An Agra to Delhi taxi is a quick, predictable drive on the Yamuna Expressway: about 230 km to the city or 245 km to the airport. Tell us your Agra pickup, Delhi drop or flight details, and you get a written one-way fare with the toll and any night charge listed.",
}
