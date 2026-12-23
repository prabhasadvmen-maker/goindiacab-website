import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, WA, est, fareTable } from "./shared"
import { GT_IMG } from "./pillar"

export const agraToJaipur: GTPage = {
  slug: "agra-to-jaipur-taxi",
  group: "route",
  keyword: "agra to jaipur taxi",
  secondary: ["agra to jaipur cab", "agra to jaipur taxi fare", "agra to jaipur distance", "agra to jaipur one way cab", "agra to jaipur via fatehpur sikri", "agra to jaipur private taxi", "agra to jaipur by road"],
  label: "Agra to Jaipur Taxi",
  metaTitle: "Agra to Jaipur Taxi – One Way Cab via Fatehpur Sikri",
  metaDescription:
    "Book an Agra to Jaipur taxi: about 240 km on NH-21, roughly five hours. Private one-way cab with Fatehpur Sikri and Abhaneri stops, sedan estimate " + est(240, RATE.sedan) + ".",
  h1: "Agra to Jaipur Taxi: Private One-Way Cab via Fatehpur Sikri",
  intro: [
    "An **Agra to Jaipur taxi** covers about 240 km on NH-21 through Bharatpur and Dausa, and the wheel time is close to five hours before any stops. Go India Cab collects you from your Agra hotel or Agra Cantt station in a private sedan, Ertiga or Innova Crysta, and the one-way fare starts at about " +
      est(240, RATE.sedan) +
      " for a sedan before tolls and taxes.",
    "Most travellers turn the drive into a sightseeing day, with Fatehpur Sikri soon after leaving Agra and the Chand Baori stepwell at Abhaneri before Jaipur. This page covers the route, the time, the fare, the stops and how to plan the day, so you can book with the full picture.",
  ],
  image: GT_IMG.jaipur,
  photos: [
    { section: "Fatehpur Sikri on the Way: What to See", src: "/guest-photos/fatehpur-sikri-buland-darwaza-tour-group.jpg", alt: "Group of travellers standing below the Buland Darwaza gateway at Fatehpur Sikri on the Agra to Jaipur road", width: 768, height: 1024, caption: "Buland Darwaza, Fatehpur Sikri: the first big stop after Agra" },
    { section: "Pickup in Agra and Drop in Jaipur", src: "/guest-photos/taj-mahal-gate-agra-tour-group.jpg", alt: "Group of travellers in front of the red sandstone great gateway of the Taj Mahal complex in Agra before a drive to Jaipur", width: 1200, height: 900, caption: "The Taj Mahal's great gateway, Agra: many trips to Jaipur start from here" },
    { section: "Your Arrival in Jaipur: The First Evening", src: "/guest-photos/amber-fort-jaipur-steps-group.jpg", alt: "Large group of travellers seated on the stone steps below a gateway at Amber Fort, Jaipur", width: 960, height: 1280, caption: "Amber Fort, Jaipur: a usual first morning after arriving from Agra" },
  ],
  facts: [
    ["Pickup", "Agra hotel or Agra Cantt"],
    ["Drop", "Jaipur hotel, station or airport"],
    ["Distance", "≈240 km"],
    ["Drive time", "≈5 h before stops"],
  ],
  form: { trip: "One way transfer", pickup: "Agra", drop: "Jaipur" },
  sections: [
    {
      h2: "Agra to Jaipur by Taxi: Quick Answer",
      blocks: [
        { t: "p", text: "Agra to Jaipur is roughly **240 km by road**, which means close to **five hours** behind the wheel. The car leaves Agra on the Fatehpur Sikri road, enters Rajasthan near Bharatpur and follows NH-21 past Mahuwa and Dausa into Jaipur. With a stop at Fatehpur Sikri, plan 7–8 hours; with Abhaneri as well, leave Agra by 8 AM to reach Jaipur before dark." },
        { t: "p", text: "This is the middle leg of the [Golden Triangle taxi](/golden-triangle-taxi) circuit. If you came to Agra from Delhi with us, your [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") booking can simply continue to Jaipur with the same car." },
      ],
    },
    {
      h2: "Agra to Jaipur Distance and Route",
      blocks: [
        { t: "p", text: "The two cities are about 240 km apart. Where you start and finish shifts the figure by a few kilometres, from the mid-230s up to about 250. The road is mostly a four-lane highway, with the usual town stretches and slow trucks. The list below follows the order in which you pass each place." },
        {
          t: "stops",
          title: "Agra to Jaipur in driving order",
          stops: [
            { name: "Agra", km: "0 km", note: "Pickup from your hotel, homestay or Agra Cantt railway station." },
            { name: "Fatehpur Sikri", km: "≈40 km", note: "The red sandstone city Akbar built, with the towering Buland Darwaza gate, the mosque and the palace courtyards. Allow 1.5–2 hours." },
            { name: "Bharatpur", km: "≈55–60 km", note: "Gateway into Rajasthan. The Keoladeo bird sanctuary is here for anyone with a spare morning." },
            { name: "Mahuwa and Dausa", km: "≈120–180 km", note: "Highway dhabas and fuel stations; the usual lunch stretch." },
            { name: "Abhaneri (Chand Baori)", km: "≈8 km off the highway", note: "A deep, many-stepped stepwell beside the Harshat Mata temple, about 90–95 km before Jaipur. Allow an hour including the detour." },
            { name: "Jaipur", km: "≈240 km", note: "Drop at your hotel in the old city, C-Scheme, Amer Road or at Jaipur Junction or the airport." },
          ],
        },
        { t: "map", title: "Agra to Jaipur by road via Fatehpur Sikri", origin: "Agra", via: "Fatehpur Sikri", destination: "Jaipur" },
      ],
    },
    {
      h2: "How Long Does the Agra to Jaipur Drive Take?",
      blocks: [
        {
          t: "table",
          head: ["Plan", "Driving", "Total day"],
          rows: [
            ["Straight transfer", "≈5 h", "5–5.5 h with a tea break"],
            ["With Fatehpur Sikri", "≈5 h", "7–7.5 h"],
            ["With Fatehpur Sikri and Abhaneri", "≈5.5 h", "8.5–9 h"],
          ],
        },
        { t: "p", text: "The road is a four-lane highway for most of the way, but it passes through towns and has slow stretches with tractors and trucks. In December and January, morning fog can slow the first hour, so a 7:30–8 AM start is better than dawn." },
        { t: "p", text: "Festival days and weekends add traffic near Bharatpur and Dausa. If your Jaipur plan includes a fixed appointment, such as a dinner booking or a flight, add a buffer of about an hour to the driving time." },
      ],
    },
    {
      h2: "Agra to Jaipur Taxi Fare",
      blocks: [
        { t: "p", text: "Our one-way price is the distance times the per-km rate of the car you choose. Over roughly 240 km that produces the estimates below, and the side trips to Fatehpur Sikri and Abhaneri add only a few kilometres." },
        fareTable(240, 240, "One-way Agra to Jaipur estimate. Tolls, parking, Rajasthan state entry tax where it applies, night charge and GST are extra."),
        EXTRAS_NOTE,
        {
          t: "ol",
          items: [
            "**Your Jaipur address.** A hotel on Amer Road is a little closer than one in the southern suburbs.",
            "**The car.** A larger car carries a higher per-km rate.",
            "**Detours.** Fatehpur Sikri is on the route, but Abhaneri is a short detour and adds a few kilometres.",
            "**Night driving.** A night charge applies between 10 PM and 6 AM.",
            "**Waiting time.** A long wait at a sightseeing stop is part of the plan and is agreed before you set out.",
          ],
        },
        { t: "p", text: "Doing all three cities? A single [Golden Triangle 4 days](/golden-triangle-4-days) booking keeps one car from Delhi to Delhi and usually works out simpler than three separate one-way cabs." },
      ],
    },
    {
      h2: "Choosing a Car for Agra to Jaipur",
      blocks: [
        {
          t: "table",
          head: ["Travellers and luggage", "Suggested car"],
          rows: [
            ["1–3 people, up to 2 large suitcases", `[Sedan](${VEHICLE.sedan.href})`],
            ["4–5 people, or 3 people with lots of luggage", `[Ertiga](${VEHICLE.ertiga.href})`],
            ["5–7 people, elders, or a long sightseeing day", `[Innova Crysta](${VEHICLE.crysta.href})`],
            ["9 or more people", "[Tempo Traveller](/tempo-traveller-on-rent-in-delhi), quoted at ₹26 per km"],
          ],
        },
        { t: "p", text: "On a day with two sightseeing stops your bags stay locked in the boot while you visit. The driver parks at the official parking for Fatehpur Sikri and waits. A roomier car is worth the small extra if the day is long, because you sit for five hours or more." },
      ],
    },
    {
      h2: "Fatehpur Sikri on the Way: What to See",
      blocks: [
        { t: "p", text: "Fatehpur Sikri is the best stop on this route. Akbar had this city raised in red sandstone and ruled from it for a short period before moving on. The tall gateway at the entrance, the Buland Darwaza, is the image most visitors remember, and inside lie a large mosque and a palace area of courtyards and pavilions." },
        { t: "ul", items: ["Allow 1.5 to 2 hours, because the site is large and the walk is mostly in the open.", "Go before noon, when the stone is cooler and the light is better for photographs.", "A licensed guide can be hired at the entrance; agree on the fee before you start.", "Dress modestly for the mosque and keep a scarf handy.", "Keep valuables with you, and let the driver wait at the official parking."] },
      ],
    },
    {
      h2: "Abhaneri Stepwell and Bharatpur: Other Stops",
      blocks: [
        { t: "p", text: "If you have time, two more stops break the drive without adding much to the day. The first is **Chand Baori** at Abhaneri, a deep stepwell with thousands of steps in a geometric pattern, about 8 km off the highway before Jaipur. The second is the **Keoladeo bird sanctuary** at Bharatpur, which is quietest in the morning." },
        {
          t: "table",
          head: ["Stop", "Time to allow", "Best for"],
          rows: [
            ["Fatehpur Sikri", "1.5–2 hours", "History and architecture"],
            ["Keoladeo bird sanctuary, Bharatpur", "A morning", "Birdwatching and quiet"],
            ["Chand Baori, Abhaneri", "About an hour with the detour", "Photography and architecture"],
          ],
          caption: "Opening hours and rules change, so check before you go.",
        },
        { t: "p", text: "You do not need to see all three. Pick one or two that match your interests, and tell the driver so that the departure time fits." },
      ],
    },
    {
      h2: "Best Departure Time from Agra",
      blocks: [
        {
          t: "table",
          head: ["Your plan", "Leave Agra", "Reach Jaipur"],
          rows: [
            ["Direct drive", "9–10 AM, after a sunrise Taj visit", "Mid to late afternoon"],
            ["With Fatehpur Sikri", "8 AM", "Late afternoon"],
            ["With Fatehpur Sikri and Abhaneri", "By 8 AM", "Before dark"],
            ["Late departure", "After 2 PM", "Evening, with a night charge possible after 10 PM"],
          ],
          caption: "A general guide; traffic and stops decide when you actually arrive.",
        },
      ],
    },
    {
      h2: "Pickup in Agra and Drop in Jaipur",
      blocks: [
        {
          t: "ul",
          items: [
            "**Agra pickup:** any hotel in Taj Ganj, Fatehabad Road or the city; Agra Cantt and Agra Fort railway stations.",
            "**Jaipur drop:** any hotel, Jaipur Junction railway station or Jaipur International Airport at Sanganer.",
            "**Early start after the Taj:** many travellers see the Taj at sunrise and leave Agra at about 10 AM. That still reaches Jaipur by late afternoon if you skip Abhaneri.",
          ],
        },
        TAJ_NOTE,
      ],
    },
    {
      h2: "Taxi, Train or Bus from Agra to Jaipur",
      blocks: [
        {
          t: "table",
          head: ["Option", "Strength", "Limit"],
          rows: [
            ["Private taxi", "Door to door, with stops of your choice", "Costs more than a seat on a bus"],
            ["Train", "Good for solo travellers on a budget", "You must reach and leave the stations, and schedules are fixed"],
            ["Bus", "Low fare", "Fixed stops, shared seats and limited luggage space"],
          ],
          caption: "A general comparison; schedules and prices change.",
        },
        { t: "p", text: "The taxi suits anyone who wants Fatehpur Sikri or Abhaneri on the way, because neither is reachable by train or bus without extra transfers. It also makes sense for families and elders, who gain most from a single, comfortable vehicle." },
      ],
    },
    {
      h2: "Food and Rest Stops on NH-21",
      blocks: [
        { t: "p", text: "The usual lunch stretch is around Mahuwa and Dausa, where highway restaurants serve North Indian and Rajasthani meals. Fuel stations with clean washrooms appear at regular intervals. Tell the driver if you want to stop earlier, particularly with children or elders." },
        { t: "ul", items: ["Have a light breakfast in Agra, so that the first hours of driving feel comfortable.", "Keep a bottle of water and some small change for washrooms.", "Pick a restaurant with plenty of customers; the food is usually fresher.", "Try dal baati churma or a simple thali for a taste of Rajasthan."] },
      ],
    },
    {
      h2: "Best Season for the Drive",
      blocks: [
        {
          t: "table",
          head: ["Season", "Months", "What to expect"],
          rows: [
            ["Cool and dry", "October to March", "The most pleasant time; fog can slow the early morning in December and January"],
            ["Hot", "April to June", "Daytime heat often above 40°C; plan sightseeing early"],
            ["Monsoon", "July to September", "Green views, with occasional showers and delays"],
          ],
          caption: "General patterns; weather changes from year to year.",
        },
      ],
    },
    {
      h2: "Families, Elders, Solo Travellers and Women: What to Ask",
      blocks: [
        { t: "ul", items: ["**Travelling with children:** mention a child seat when you book, and expect to pause roughly every couple of hours.", "**Older passengers:** choose the Innova Crysta, whose seats sit higher and are simpler to get in and out of, and avoid squeezing in extra stops.", "**Travelling alone or as a woman:** the driver's name, number and car plate reach you beforehand, so you can pass them to someone you trust.", "**Health or diet needs:** tell us about medicines, a wheelchair or special food ahead of time, and the stops can be planned around them."] },
      ],
    },
    {
      h2: "Your Arrival in Jaipur: The First Evening",
      blocks: [
        { t: "p", text: "After a long day, keep the first evening in Jaipur light. Check in, rest and have an early dinner. The Hawa Mahal and the bazaars of the old city look good at dusk, and they are a gentle introduction to the pink city." },
        { t: "p", text: "Save Amber Fort for the next morning, before the crowds arrive. A car with a driver takes you to the fort, waits while you explore and then continues to the City Palace and Jantar Mantar in the old city. For the full plan, see our [Golden Triangle 5 days](/golden-triangle-5-days) itinerary." },
        { t: "p", text: "If you arrive after sunset, a quiet dinner near the hotel is enough, and the old city is easier to explore the next morning." },
      ],
    },
    {
      h2: "After Jaipur: Getting Back to Delhi",
      blocks: [
        { t: "p", text: "Jaipur is usually the last city of the triangle. For the return, book a [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) to your Delhi hotel or straight to the airport. If you prefer to fly or take a train from Jaipur, the driver can drop you at Jaipur Airport or Jaipur Junction instead. Our [private car with driver](/golden-triangle-private-car-with-driver) page explains how a multi-day trip works." },
      ],
    },
    {
      h2: "How to Book an Agra to Jaipur Taxi",
      blocks: [
        { t: "ol", items: ["Send your travel date, Agra pickup point, Jaipur drop, number of travellers and bags through the form on this page or [WhatsApp](" + WA + ").", "We reply with a written quote in INR showing the car, estimated km and every extra.", "Confirm and pay the advance as the quote states.", "Before the trip you receive the driver's name, number and car details."] },
        { t: "p", text: "Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
  ],
  faqs: [
    { question: "How much is a taxi from Agra to Jaipur?", answer: `About ${est(240, RATE.sedan)} in a sedan, ${est(240, RATE.ertiga)} in an Ertiga and ${est(240, RATE.crysta)} in an Innova Crysta for the one-way distance, before tolls, parking, state tax and GST.` },
    { question: "How many kilometres is Agra from Jaipur?", answer: "Around 240 km along NH-21 through Bharatpur and Dausa. Your hotels at either end nudge the figure up or down by a few kilometres." },
    { question: "How many hours is the road trip from Agra to Jaipur?", answer: "Close to five hours at the wheel with no stops. Add Fatehpur Sikri and the day stretches to 7 or 7.5 hours; add Abhaneri too and it runs to 8.5 or 9." },
    { question: "Is Fatehpur Sikri on the route, and is it worth stopping?", answer: "It lies about 40 km out of Agra on the same road, so a stop costs almost no extra distance. Most visitors give it 1.5 to 2 hours, which turns the transfer into a 7 to 7.5 hour day." },
    { question: "Is the Abhaneri stepwell worth the detour?", answer: "If you like architecture and photography, yes. Chand Baori is about 8 km off the highway, roughly 90–95 km before Jaipur, and the visit with the detour takes about an hour." },
    { question: "When is the best time to leave Agra?", answer: "Set off around 8 AM to fit in both Fatehpur Sikri and Abhaneri, or leave about 10 AM after a sunrise Taj visit if you are driving straight through." },
    { question: "Which car is best for four people with luggage?", answer: "An Ertiga suits four people with a few suitcases. For elders or a long sightseeing day, an Innova Crysta is roomier and more comfortable." },
    { question: "Can the same car continue to Delhi after Jaipur?", answer: "Yes. Book it as a Golden Triangle round trip, or add a Jaipur to Delhi one-way leg; the driver stays with you in Jaipur." },
    { question: "Are tolls included in the Agra to Jaipur fare?", answer: "No. Tolls, parking and any state entry tax are listed as separate lines in the written quote, along with GST." },
    { question: "Is a one-way Agra to Jaipur taxi available?", answer: "Yes. A one-way drop is the most common booking, and you pay for the distance from your Agra pickup to your Jaipur address." },
    { question: "Can you pick me up from Agra Cantt station?", answer: "Yes. Share your train number and arrival time, and the driver meets you at the station and takes you straight on to Jaipur." },
    { question: "Do you provide a Tempo Traveller for groups?", answer: "Yes. A Tempo Traveller seats larger groups and is quoted at ₹26 per km. Tell us the group size and bags, and we confirm the vehicle." },
  ],
  related: [EXISTING.delhiAgra.slug, "jaipur-to-delhi-taxi", "golden-triangle-4-days", "golden-triangle-5-days", "golden-triangle-ertiga-taxi", "agra-to-delhi-taxi"],
  conclusion:
    "The Agra to Jaipur taxi is the most scenic leg of the Golden Triangle: about 240 km on NH-21, with Fatehpur Sikri and the Abhaneri stepwell as easy stops. Choose the car by group and luggage size, tell us your Agra pickup point and Jaipur hotel, and you get a written one-way fare before you book.",
}
