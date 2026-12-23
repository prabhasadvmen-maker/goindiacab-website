import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, LEG, RATE, VEHICLE, WA, est, fareTable } from "./shared"
import { GT_IMG } from "./pillar"

export const airportJaipur: GTPage = {
  slug: "delhi-airport-to-jaipur-taxi",
  group: "airport",
  keyword: "delhi airport to jaipur taxi",
  secondary: ["delhi airport to jaipur cab", "igi airport to jaipur taxi", "delhi airport to jaipur one way taxi", "delhi airport to jaipur distance", "delhi airport to jaipur taxi fare", "airport to jaipur by road"],
  label: "Delhi Airport to Jaipur Taxi",
  metaTitle: "Delhi Airport to Jaipur Taxi – IGI Pickup, 270 km Drive",
  metaDescription:
    "Book a Delhi Airport to Jaipur taxi from IGI T1, T2 or T3: about 270 km in roughly five hours, flight tracking, luggage space, sedan estimate " + est(270, RATE.sedan) + ".",
  h1: "Delhi Airport to Jaipur Taxi: Direct IGI Transfer, No Delhi Stop",
  intro: [
    "A cab from **Delhi Airport to Jaipur** collects you at IGI Terminal 1, 2 or 3 and covers roughly 265–275 km to your Jaipur hotel, normally in around five hours. The airport lies right beside NH-48, so central Delhi is bypassed completely. A sedan works out at about " +
      est(270, RATE.sedan) +
      " one way before parking, tolls and taxes.",
    "Share your flight number and Go India Cab's driver tracks the landing, so an early or late flight does not leave you waiting at the kerb. The same car can also carry on into a full [Golden Triangle taxi](/golden-triangle-taxi) trip if you want to see Agra and Delhi as well.",
  ],
  image: GT_IMG.airport,
  photos: [
    { section: "Luggage and Choosing the Right Car", src: "/guest-photos/delhi-airport-innova-guests.jpg", alt: "Travellers with suitcases beside a white Go India Cab Innova at Delhi Airport before a transfer to Jaipur", width: 960, height: 1200, caption: "Suitcases loaded beside an Innova at the airport pickup bay" },
    { section: "Landing at Night", src: "/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", alt: "Group of travellers wearing marigold garlands at Delhi Airport on a late-night arrival beside a group vehicle", width: 960, height: 1280, caption: "A late-night group arrival at Delhi Airport" },
    { section: "What to See on Your First Day in Jaipur", src: "/guest-photos/amber-fort-jaipur-ganesh-pol-group.jpg", alt: "Large group of travellers on the steps below the painted Ganesh Pol gateway at Amber Fort, Jaipur", width: 960, height: 1280, caption: "Ganesh Pol, Amber Fort: the usual first sight near the Amer Road hotels" },
    { section: "A Welcome at Your Jaipur Hotel", src: "/guest-photos/rajasthan-turban-garland-welcome.jpg", alt: "Travellers in pink and yellow turbans and marigold garlands in a Rajasthani heritage interior in Jaipur", width: 1200, height: 900, caption: "Turbans and marigold garlands: a common welcome at heritage hotels" },
  ],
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
        { t: "p", text: "From Delhi's Indira Gandhi International Airport to Jaipur is roughly **265–275 km** by road, and a car usually needs **around five hours**, a little less at night and a little more at rush hour. The car leaves the airport onto NH-48, passes Gurugram, Manesar, Neemrana and Shahpura, and enters Jaipur from the north, close to Amber. Your driver meets you after arrivals, loads the luggage and heads straight out of Delhi." },
        { t: "p", text: "Landing in Delhi but going to Agra first? The [Delhi Airport to Agra taxi](" + EXISTING.airportAgra.href + ") page covers that transfer. For a city-to-city drive without the airport, see our [Delhi–Jaipur cab](" + EXISTING.delhiJaipur.href + ") page." },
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
        { t: "p", text: "International arrivals usually take 45–90 minutes from landing to the exit. Airport parking while the driver waits is charged as per the receipt. If your terminal changes after booking, a quick message is enough, because the driver is not tied to one gate." },
      ],
    },
    {
      h2: "Delhi Airport to Jaipur Distance and Route",
      blocks: [
        { t: "p", text: "The distance by road is about 265–275 km, and the exact number depends on where in Jaipur you are going. Most of it is a fast national highway, so the time is steady except at the two ends." },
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
        { t: "p", text: "Some drivers use the Delhi–Mumbai Expressway via Sohna and the Jaipur–Bandikui link instead, especially when NH-48 is congested at Gurugram. Your driver picks the route on the day." },
      ],
    },
    {
      h2: "Delhi Airport to Jaipur Taxi Fare",
      blocks: [
        fareTable(270, 270, "One-way estimate for about 270 km. Airport parking, tolls, state entry tax where it applies, night charge and GST are extra."),
        { t: "p", text: "These figures are the distance multiplied by the published per-km rate, rounded to the nearest hundred rupees. They are a fair starting point for a one-way drop, and the written quote adds the lines below." },
        EXTRAS_NOTE,
      ],
    },
    {
      h2: "What Changes the Final Fare",
      blocks: [
        {
          t: "ol",
          items: [
            "**Your Jaipur address.** A hotel on Amer Road is a few kilometres closer than one in the southern suburbs.",
            "**The car.** A larger car has a higher per-km rate.",
            "**Night driving.** A night charge applies between 10 PM and 6 AM.",
            "**Waiting time.** A reasonable wait after landing is normal; very long delays may add a waiting charge, which we tell you about first.",
            "**Stops.** A meal break is free of charge, but a detour to a place off the highway adds kilometres.",
          ],
        },
        { t: "p", text: "Ask for the written quote before you pay the advance, and compare each line, not only the total." },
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
            ["9 or more people", "[Tempo Traveller](/tempo-traveller-on-rent-in-delhi), quoted at ₹26 per km"],
          ],
        },
        { t: "p", text: "Tell us about golf bags, prams or wheelchairs when booking so we send a car with enough space. A fully loaded third row leaves almost no boot, so count suitcases before you count seats." },
        { t: "p", text: "If you are unsure, send us the number of bags and passengers, and we recommend the car in the written quote." },
      ],
    },
    {
      h2: "Landing at Night",
      blocks: [
        { t: "p", text: "Many international flights reach Delhi between midnight and 5 AM. The roads are empty and the drive is quicker, but a night charge applies for driving between 10 PM and 6 AM. If you are tired, rest at an Aerocity hotel next to the airport and leave for Jaipur after breakfast; the car can pick you up from the hotel instead." },
        { t: "p", text: "Groups arriving late often prefer to drive straight through, so that the whole party reaches the hotel and sleeps in the same city where the sightseeing begins. Tell us which you prefer, and we plan the pickup accordingly." },
        { t: "p", text: "A night arrival is common on long-haul flights, and the driver tracks the flight so that he is at the terminal when you come out." },
      ],
    },
    {
      h2: "Arrival Time and Departure Plan",
      blocks: [
        {
          t: "table",
          head: ["You land", "Suggested plan", "Why"],
          rows: [
            ["Between 6 AM and 11 AM", "Drive straight to Jaipur", "You reach by early evening with daylight to spare"],
            ["Between noon and 6 PM", "Drive on, with a dinner stop at Neemrana", "You reach Jaipur at night, and the hotel is ready"],
            ["Between 7 PM and 11 PM", "Rest in Delhi or Aerocity, leave after breakfast", "Avoids a long night drive after a flight"],
            ["Between midnight and 5 AM", "Either sleep near the airport or drive at once", "Empty roads, but a night charge applies"],
          ],
          caption: "A general guide; your fatigue and plans decide.",
        },
      ],
    },
    {
      h2: "Taxi, Flight or Bus: Getting from Delhi Airport to Jaipur",
      blocks: [
        {
          t: "table",
          head: ["Option", "Strength", "Limit"],
          rows: [
            ["Private taxi from the airport", "Door to door, with all luggage, at your timing", "Costs more than a seat on a shared bus"],
            ["Bus from a Delhi terminal", "Low fare", "You must first reach the bus stand with your bags"],
            ["Connecting flight to Jaipur", "About an hour in the air", "Check-in, security and two airport transfers add time"],
          ],
          caption: "A general comparison; schedules and prices change.",
        },
        { t: "p", text: "For a family, elders or anyone arriving after a long flight, the taxi is the least tiring option, because it removes the change of vehicle and the luggage handling." },
      ],
    },
    {
      h2: "Food and Rest Stops on the Way",
      blocks: [
        { t: "p", text: "The highway has regular food courts and fuel stops. Neemrana, roughly halfway, is the usual choice for a proper meal, and the food courts around Behror and Kotputli work for tea and snacks. Washrooms are generally available at the larger stops." },
        { t: "ul", items: ["Eat a light meal before the longest stretch, to avoid feeling unwell on the road.", "Carry water, and keep a few small notes for the washrooms.", "Tell the driver if you want to stop earlier or later than the usual break.", "Vegetarian options are easy to find at most highway restaurants."] },
        { t: "p", text: "If you are travelling with children or elders, ask the driver to choose the cleaner, busier stop rather than the first one that appears. A short walk and a hot drink at the halfway point make the second half of the drive feel much easier, and the schedule still holds, because the highway after Neemrana is quick." },
      ],
    },
    {
      h2: "Drop Points in Jaipur",
      blocks: [
        { t: "p", text: "The car takes you to the door of any Jaipur address. Arriving from Delhi, you enter the city from the north, so:" },
        { t: "ul", items: ["**Amer Road hotels** are reached first, about 15 minutes before the city centre.", "**Old city and C-Scheme hotels** are another 20–40 minutes through city traffic.", "**Jaipur Junction railway station** and **Jaipur International Airport** at Sanganer are also common drops if you are connecting onward."] },
        { t: "p", text: "Share the hotel's name and a phone number with the driver. Some old-city hotels sit in lanes where a car cannot enter, and the driver then drops you at the nearest point and helps with the bags." },
      ],
    },
    {
      h2: "What to See on Your First Day in Jaipur",
      blocks: [
        { t: "p", text: "Jaipur is compact in the old city but spread across hills and palaces on the outskirts, so a car with a driver saves time. A common first day starts at Amber Fort in the morning, before the crowds, and moves to the City Palace, Jantar Mantar and the Hawa Mahal in the old city." },
        {
          t: "table",
          head: ["Place", "Area", "Good to know"],
          rows: [
            ["Amber Fort", "Amer, north of the city", "Go early; the painted Ganesh Pol gateway is a highlight"],
            ["City Palace", "Old city", "Museum rooms and courtyards"],
            ["Jantar Mantar", "Next to City Palace", "An 18th-century astronomical site"],
            ["Hawa Mahal", "Old city", "Best photographed in the morning light"],
            ["Nahargarh Fort", "Hilltop above the city", "Popular for the sunset view"],
          ],
          caption: "Opening hours and ticket rules change, so check before you go.",
        },
        { t: "p", text: "Your driver can take you to each place, wait while you explore and suggest the order that avoids the heaviest traffic. Licensed guides are available at the gates." },
      ],
    },
    {
      h2: "A Welcome at Your Jaipur Hotel",
      blocks: [
        { t: "p", text: "Many Jaipur hotels, especially heritage properties, greet guests with a garland, a drink and a short welcome. If you arrive after a long drive, ask the hotel for an early check-in or a room that is ready, and tell them the likely arrival time, so that the staff expects you." },
        { t: "ul", items: ["Send the hotel your arrival time from the highway, about an hour before you reach.", "Ask whether the hotel has parking or a pickup point for the car.", "Keep the driver's number saved, in case you need the car again the next morning.", "Confirm the plan for the next day before the driver leaves."] },
      ],
    },
    {
      h2: "Families, Elders, Solo Travellers and Women: What to Ask",
      blocks: [
        { t: "ul", items: ["**Families with children:** ask for space for a child seat, and plan a break about every two hours.", "**Elders:** an Innova Crysta has higher seats that are easier to climb into.", "**Solo travellers and women:** you receive the driver's details in advance and can share them with someone at home.", "**Special needs:** tell us about a wheelchair, medicines or a diet in advance, so that we plan the stops."] },
      ],
    },
    {
      h2: "Continue the Golden Triangle from Jaipur",
      blocks: [
        { t: "p", text: "Starting your trip in Jaipur means the circuit runs anticlockwise: Jaipur, then the [Agra–Jaipur road](/agra-to-jaipur-taxi) in reverse with Fatehpur Sikri, then Agra and back to Delhi. Keep the same car for the whole trip by booking a [Golden Triangle taxi](/golden-triangle-taxi) from the airport. Our [private car with driver](/golden-triangle-private-car-with-driver) page explains how a typical day works." },
      ],
    },
    {
      h2: "How to Book a Delhi Airport to Jaipur Taxi",
      blocks: [
        { t: "ol", items: ["Send your flight number, date, terminal, number of travellers and bags through the form on this page or [WhatsApp](" + WA + ").", "We reply with a written quote in INR showing the car, estimated km and every extra.", "Confirm and pay the advance as the quote states.", "Before you land, you receive the driver's name, number and car details."] },
        { t: "p", text: "Cancellation terms are in our [Terms & Conditions](/terms-conditions). For a trip that continues beyond Jaipur, see our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page." },
      ],
    },
  ],
  faqs: [
    { question: "What is the Delhi Airport to Jaipur taxi fare?", answer: `About ${est(270, RATE.sedan)} in a sedan, ${est(270, RATE.ertiga)} in an Ertiga and ${est(270, RATE.crysta)} in an Innova Crysta one way, before parking, tolls, state tax, night charge and GST.` },
    { question: "How far is Jaipur from Delhi Airport?", answer: "About 265–275 km by road on NH-48, depending on your hotel in Jaipur." },
    { question: "How long does the taxi from Delhi Airport to Jaipur take?", answer: "Around five hours on most days. Late-night drives are quicker; weekday evening traffic around Gurugram can add an hour." },
    { question: "Will the driver wait if my flight is delayed?", answer: "Yes. The driver tracks your flight and comes for the actual landing time. Very long delays may add waiting charges, which we tell you about first." },
    { question: "Which terminal do international flights use?", answer: "Terminal 3. Domestic flights use T1, T2 or T3 depending on the airline; check your boarding pass." },
    { question: "Can we stop for food on the way to Jaipur?", answer: "Yes. Neemrana, roughly halfway, and the food courts around Behror and Kotputli are the usual stops. Tell the driver whenever you need a break." },
    { question: "Is a one-way taxi from Delhi Airport to Jaipur available?", answer: "Yes. A one-way drop is the most common booking, and you pay for the distance to your Jaipur address." },
    { question: "Which car should I book for four people with luggage?", answer: "An Ertiga suits four people with three or four suitcases when the third row is folded. For five or more suitcases, an Innova Crysta is roomier." },
    { question: "Is there a night charge for late arrivals?", answer: "A night charge applies for driving between 10 PM and 6 AM. If you prefer, rest near the airport and leave after breakfast." },
    { question: "Can the same car continue to Agra and Delhi?", answer: "Yes. Book a Golden Triangle taxi from the airport, and the same car and driver stay with you for the full circuit." },
    { question: "Can you drop me at Jaipur Airport or a railway station?", answer: "Yes. Jaipur International Airport at Sanganer and Jaipur Junction are both common drops if you are connecting onward." },
    { question: "Do you provide a Tempo Traveller from the airport?", answer: "Yes. A Tempo Traveller seats larger groups and is quoted at ₹26 per km. Tell us the group size and bags, and we confirm the vehicle." },
  ],
  related: [EXISTING.airportAgra.slug, "golden-triangle-airport-transfer", EXISTING.delhiJaipur.slug, "jaipur-to-delhi-taxi", "golden-triangle-6-days", "golden-triangle-private-car-with-driver"],
  conclusion:
    "A Delhi Airport to Jaipur taxi takes you from the arrivals hall to your Jaipur hotel in about five hours without entering central Delhi. Send your flight number, terminal and luggage count, and we reply with a written one-way fare and the driver's details before you land.",
}
