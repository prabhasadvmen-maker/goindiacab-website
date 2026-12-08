import { RATE, ONE_WAY_KM, SAME_DAY_KM, est, TOLL } from "./facts"
import type { Extra } from "./extrasA"

export const extrasC: Record<string, Extra> = {
  "delhi-to-agra-round-trip-taxi": {
    sections: [
      {
        h2: "Round trip vs hiring a local cab in Agra",
        blocks: [
          { t: "p", text: "Some travellers take a one way drop to Agra and plan to hire a local cab there. That can work for a long stay, but for one or two days it usually costs more effort than it saves: you negotiate with a new driver, and you still need another car to get back. Keeping the same vehicle means your luggage stays put, your driver already knows your hotel and plans, and there is one bill at the end." },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-taxi-fare": {
    sections: [
      {
        h2: "Reading a taxi quote line by line",
        blocks: [
          { t: "p", text: "A clear quote for a Delhi to Agra trip should contain all of the following. If any line is missing, ask for it before confirming:" },
          { t: "ul", items: [
            "Vehicle category and seating (e.g. sedan, 4 seats).",
            "Trip type and dates (one way, same-day return or multi-day).",
            "Billable kilometres or minimum daily distance, and the per-km rate.",
            "Driver allowance per day and per night, where relevant.",
            "Toll: included, or charged at actuals.",
            "Parking and night charge treatment.",
            "GST and the final payable amount.",
            "Cancellation terms.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Why do some websites show a lower Agra fare?", answer: "Often because tolls, driver allowance, parking or GST are left out of the headline price. Compare the final payable amount, not just the base." },
    ],
  },

  "delhi-to-agra-same-day-return-taxi": {
    sections: [
      {
        h2: "Same-day return checklist",
        blocks: [
          { t: "ul", items: [
            "Check the date is not a Friday.",
            "Book Taj Mahal tickets online for every traveller.",
            "Confirm pickup time and address the evening before.",
            "Carry ID, water, a cap and a phone charger.",
            "Save the driver's number and our support number.",
            "Agree on a latest return time to avoid extra-hour charges.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is breakfast included?", answer: "No. Meals are paid separately; the driver stops at clean food courts on the expressway." },
    ],
  },

  "delhi-to-agra-private-cab": {
    sections: [
      {
        h2: "Private cab for overseas guests: what to know",
        blocks: [
          { t: "p", text: "Visitors from abroad often book a private car for their first trip outside Delhi because it removes most of the friction of travelling in a new country. A few practical points help the day go smoothly:" },
          { t: "ul", items: [
            "Foreign nationals buy a separate Taj Mahal ticket; carry your passport.",
            "Indian roads use left-hand traffic; seat belts are fitted in the back, and it is wise to use them.",
            "Tipping drivers is customary but not compulsory; a modest amount at the end of a good day is appreciated.",
            "If you need a specific pickup at a Delhi hotel, share the hotel name and booking name so the driver can be announced at reception.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Can a private cab pick me up from my Delhi hotel at 5 AM?", answer: "Yes. Pickups run 24 hours; a night charge applies before 6 AM." },
    ],
  },

  "delhi-to-agra-sedan-taxi": {
    sections: [
      {
        h2: "Sedan fare per person",
        blocks: [
          { t: "table", head: ["Passengers", "One way base per person", "Same-day base per person"], rows: [
            ["1", est(ONE_WAY_KM, RATE.sedan), est(SAME_DAY_KM, RATE.sedan)],
            ["2", `≈ ₹${Math.round((ONE_WAY_KM * RATE.sedan) / 2 / 10) * 10}`, `≈ ₹${Math.round((SAME_DAY_KM * RATE.sedan) / 2 / 10) * 10}`],
            ["3", `≈ ₹${Math.round((ONE_WAY_KM * RATE.sedan) / 3 / 10) * 10}`, `≈ ₹${Math.round((SAME_DAY_KM * RATE.sedan) / 3 / 10) * 10}`],
            ["4", `≈ ₹${Math.round((ONE_WAY_KM * RATE.sedan) / 4 / 10) * 10}`, `≈ ₹${Math.round((SAME_DAY_KM * RATE.sedan) / 4 / 10) * 10}`],
          ], caption: "Base fare only; tolls, parking, allowance and GST are extra and shared too." },
          { t: "p", text: "For three or four people, a sedan often costs less per head than premium train tickets once you add station transfers at both ends." },
        ],
      },
    ],
    faqs: [
      { question: "Can I sit in the front seat?", answer: "Yes. One passenger can sit in front beside the driver." },
    ],
  },

  "delhi-to-agra-ertiga-taxi": {
    sections: [
      {
        h2: "Per-person cost in an Ertiga",
        blocks: [
          { t: "p", text: `For a same-day return of about ${SAME_DAY_KM} km, an Ertiga's base fare is roughly ${est(SAME_DAY_KM, RATE.suv)}. Shared among five, that is about ₹${Math.round((SAME_DAY_KM * RATE.suv) / 5 / 10) * 10} per person; among six, about ₹${Math.round((SAME_DAY_KM * RATE.suv) / 6 / 10) * 10}, before tolls, parking, allowance and GST. Two sedans for the same group would cost more and split the family across two cars.` },
        ],
      },
      {
        h2: "What families ask us most",
        blocks: [
          { t: "ul", items: [
            "**Can we stop for the children whenever needed?** Yes. Tell the driver; a short stop is no problem.",
            "**Will the car be clean?** Cars are cleaned before every booking; tell support if anything is not right.",
            "**Can grandparents sit in front?** Yes. The front seat is the easiest to get in and out of.",
            "**Is there space for a cooler box or snacks?** Yes, in the footwell or the boot with half the third row folded.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is the Ertiga good for the expressway?", answer: "Yes. It cruises comfortably at the expressway car speed limit." },
    ],
  },

  "delhi-to-agra-innova-crysta-taxi": {
    sections: [
      {
        h2: "Per-person cost in an Innova Crysta",
        blocks: [
          { t: "p", text: `A same-day Agra trip of about ${SAME_DAY_KM} km has a base of roughly ${est(SAME_DAY_KM, RATE.crysta)} in a Crysta. Split between six travellers, that is about ₹${Math.round((SAME_DAY_KM * RATE.crysta) / 6 / 10) * 10} each before tolls, parking, allowance and GST. Many groups find the extra comfort over an Ertiga worth the small difference per head.` },
        ],
      },
      {
        h2: "Innova Crysta through the seasons",
        blocks: [
          { t: "ul", items: [
            "**Summer:** the Crysta's dual AC keeps the rear cool even at 45°C outside.",
            "**Monsoon:** higher ground clearance handles waterlogged city roads better than a sedan.",
            "**Winter:** the heavier vehicle feels steadier on foggy mornings, though drivers still slow down for safety.",
          ] },
        ],
      },
      {
        h2: "Questions to ask when booking a Crysta",
        blocks: [
          { t: "ol", items: [
            "Is the vehicle a 6-seat captain or 7-seat bench version?",
            "Is the rear AC working? (It always should be; ask anyway.)",
            "Can the driver help with luggage for elderly passengers?",
            "Is toll included in the quote or charged at actuals?",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is the Innova Crysta diesel?", answer: "Most taxi Crystas run on diesel, which suits long highway trips." },
    ],
  },

  "delhi-to-agra-tempo-traveller": {
    sections: [
      {
        h2: "Per-person cost for groups",
        blocks: [
          { t: "table", head: ["Vehicle", "Same-day base", "Per person (full)"], rows: [
            ["12 seater", est(SAME_DAY_KM, RATE.tempo12), `≈ ₹${Math.round((SAME_DAY_KM * RATE.tempo12) / 12 / 10) * 10}`],
            ["16 seater", est(SAME_DAY_KM, RATE.tempo16), `≈ ₹${Math.round((SAME_DAY_KM * RATE.tempo16) / 16 / 10) * 10}`],
            ["20 seater", est(SAME_DAY_KM, RATE.tempo20), `≈ ₹${Math.round((SAME_DAY_KM * RATE.tempo20) / 20 / 10) * 10}`],
            ["26 seater", est(SAME_DAY_KM, RATE.tempo26), `≈ ₹${Math.round((SAME_DAY_KM * RATE.tempo26) / 26 / 10) * 10}`],
          ], caption: "Base fare for about 500 km; tolls, parking, allowance and GST extra." },
          { t: "p", text: "Per-person cost falls as the group grows, which makes a full Tempo Traveller one of the most economical ways to visit the Taj from Delhi." },
        ],
      },
    ],
    faqs: [
      { question: "Can children count as half a seat?", answer: "No. Every passenger, including children, needs a seat with a belt." },
    ],
  },

  "delhi-airport-to-agra-taxi": {
    sections: [
      {
        h2: "Breaking the journey after a long flight",
        blocks: [
          { t: "p", text: "Not everyone wants a four-hour drive straight after a long-haul flight. Two common alternatives: rest at an Aerocity hotel next to the airport and leave for Agra the next morning, or ask the driver to stop for a proper meal and a short walk on the way. Both are easy to arrange. Tell us your preference when booking so the pickup and route are planned accordingly." },
        ],
      },
    ],
    faqs: [
      { question: "Can I book an airport pickup and an Agra drop the next morning?", answer: "Yes. Book an airport-to-hotel transfer for arrival night and a separate Delhi to Agra trip the next day." },
    ],
  },

  "noida-to-agra-taxi": {
    sections: [
      {
        h2: "Choosing a car for a Noida trip",
        blocks: [
          { t: "table", head: ["Group", "Recommended", "One way base (~200 km)"], rows: [
            ["1–3 people", "[Sedan](/delhi-to-agra-sedan-taxi)", est(200, RATE.sedan)],
            ["4–6 family members", "[Ertiga](/delhi-to-agra-ertiga-taxi)", est(200, RATE.suv)],
            ["Elders or heavy luggage", "[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)", est(200, RATE.crysta)],
            ["Office team of 10–12", "[Tempo Traveller 12](/delhi-to-agra-tempo-traveller)", est(200, RATE.tempo12)],
          ] },
        ],
      },
      {
        h2: "Why book from Noida with us",
        blocks: [
          { t: "ul", items: [
            "Pickups from every sector, Noida Extension and Greater Noida.",
            "Driver details shared a day ahead for society gate entry.",
            "Fare based on actual kilometres from your sector.",
            "One way, same-day and multi-day options.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Can I book a taxi from Noida Sector 62?", answer: "Yes. All Noida sectors and office campuses are covered." },
    ],
  },

  "gurgaon-to-agra-taxi": {
    sections: [
      {
        h2: "Choosing a car for a Gurgaon trip",
        blocks: [
          { t: "p", text: "Because the Gurgaon to Agra drive is about 20 km longer than from central Delhi, comfort counts for a little more. For a same-day return of around 540 km, many Gurugram travellers prefer an [Ertiga](/delhi-to-agra-ertiga-taxi) or [Innova Crysta](/delhi-to-agra-innova-crysta-taxi) even for small groups, while solo business travellers stick with a [sedan](/delhi-to-agra-sedan-taxi)." },
        ],
      },
      {
        h2: "Return planning to Gurugram",
        blocks: [
          { t: "ul", items: [
            "Weekday evening: Route A via Noida is usually fine after 8 PM.",
            "Sunday evening: Route B via NH-19 and KMP often avoids south Delhi jams.",
            "Airport drop on the way back: tell us at booking; the airport is on the Gurugram side.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is there a toll on the KMP Expressway?", answer: "Yes. The KMP is tolled; if your route uses it, the toll appears in your quote or at actuals." },
    ],
  },

  "ghaziabad-to-agra-taxi": {
    sections: [
      {
        h2: "Choosing a car for a Ghaziabad trip",
        blocks: [
          { t: "table", head: ["Group", "Recommended", "One way base (~220 km)"], rows: [
            ["1–3 people", "[Sedan](/delhi-to-agra-sedan-taxi)", est(220, RATE.sedan)],
            ["Family of 5–6", "[Ertiga](/delhi-to-agra-ertiga-taxi)", est(220, RATE.suv)],
            ["Elders, heavy bags", "[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)", est(220, RATE.crysta)],
          ] },
        ],
      },
      {
        h2: "Ghaziabad residents' frequently used trips",
        blocks: [
          { t: "ul", items: [
            "Weekend Taj visit with house guests from other cities.",
            "Dropping a family member at Agra Cantt for an onward train to Madhya Pradesh.",
            "Wedding party transport to Agra and Firozabad.",
            "Return pickups from Agra after a family function.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Can I book an Agra to Ghaziabad return trip separately?", answer: "Yes, as a one way trip from your Agra address." },
    ],
  },

  "faridabad-to-agra-taxi": {
    sections: [
      {
        h2: "Choosing a car for a Faridabad trip",
        blocks: [
          { t: "table", head: ["Group", "Recommended", "One way base (~190 km)"], rows: [
            ["1–3 people", "[Sedan](/delhi-to-agra-sedan-taxi)", est(190, RATE.sedan)],
            ["Family of 5–6", "[Ertiga](/delhi-to-agra-ertiga-taxi)", est(190, RATE.suv)],
            ["Elders, heavy bags", "[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)", est(190, RATE.crysta)],
            ["Groups of 9–26", "[Tempo Traveller](/delhi-to-agra-tempo-traveller)", "By seats"],
          ] },
        ],
      },
      {
        h2: "Points of interest along NH-19",
        blocks: [
          { t: "ul", items: [
            "**Kosi Kalan:** a historic market town and a common tea stop.",
            "**Chhata:** gateway to Barsana and Nandgaon, important during Holi.",
            "**Mathura:** Krishna Janmabhoomi and Dwarkadhish temple.",
            "**Runkata:** near the Keetham lake and Sur Sarovar bird sanctuary.",
            "**Sikandra:** Akbar's Tomb, the last stop before Agra city.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Can I visit Barsana on the way?", answer: "Yes, with a detour from Chhata. Mention it so the route and fare are adjusted." },
    ],
  },

  "delhi-to-agra-distance": {
    sections: [
      {
        h2: "Distance vs time: what to expect by departure hour",
        blocks: [
          { t: "table", head: ["Leaving central Delhi at", "Expected arrival in Agra"], rows: [
            ["5:00 AM", "8:30 AM"],
            ["6:00 AM", "9:30–9:45 AM"],
            ["8:00 AM", "12:00–12:30 PM"],
            ["10:00 AM", "1:45–2:15 PM"],
            ["6:00 PM", "10:00–10:45 PM"],
          ], caption: "Typical times in normal conditions with one short stop; fog, holidays and incidents can add more." },
        ],
      },
      {
        h2: "Return distance and time",
        blocks: [
          { t: "p", text: "The return is the same distance, but it is often slower in the last stretch because evening traffic into Delhi and Noida peaks between 6 and 9 PM. Leaving Agra at 4 PM typically gets you to central Delhi by 8 to 8:30 PM, while a 6 PM departure can stretch to 10:30 PM on a busy day." },
        ],
      },
    ],
    faqs: [
      { question: "Is the return from Agra to Delhi faster?", answer: "Not usually. Evening traffic entering Delhi often makes it slower." },
    ],
  },

  "delhi-to-agra-route-map": {
    sections: [
      {
        h2: "Agra city entry points",
        blocks: [
          { t: "p", text: "From the expressway end the car crosses the Yamuna into the city. For Taj Ganj and Fatehabad Road hotels, drivers head towards the Taj's East Gate side. For Agra Fort, Sadar Bazaar or the Cantonment, they take the bridges nearer the Fort. If you arrive on NH-19, you enter from the north-west through Sikandra and pass Bhagwan Talkies before reaching the Fort area." },
        ],
      },
      {
        h2: "Route for a Gurugram or airport start",
        blocks: [
          { t: "p", text: "From Gurugram or IGI Airport the map line usually runs east across south Delhi to Kalindi Kunj and Noida before joining the expressway. When Delhi traffic is heavy, the alternative is south through Sohna and the KMP Expressway to NH-19 at Palwal. See [Gurgaon to Agra taxi](/gurgaon-to-agra-taxi) and [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi) for details." },
        ],
      },
    ],
    faqs: [
      { question: "Does the route pass through Mathura city?", answer: "The expressway bypasses Mathura city; NH-19 goes through its outskirts." },
    ],
  },

  "delhi-to-agra-toll-charges": {
    sections: [
      {
        h2: "Self-drive vs taxi: who pays the toll?",
        blocks: [
          { t: "p", text: "If you drive your own car, the toll is deducted from your FASTag. If you hire a taxi, the toll is paid from the taxi's FASTag and either included in your fare or added at actuals. You never need to pay cash at the plaza yourself. Ask your operator which method applies before you travel." },
          { t: "p", text: `For a sedan on a same-day return, the expressway toll of about ₹${TOLL.totalCar * 2} is small compared with the base fare of about ${est(SAME_DAY_KM, RATE.sedan)}, but it is still worth confirming so the final bill matches your expectations.` },
        ],
      },
      {
        h2: "Toll and journey planning",
        blocks: [
          { t: "ul", items: [
            "Plazas can queue up on holiday weekends; allow 10–15 extra minutes.",
            "FASTag lanes move fastest; avoid the lanes reserved for non-FASTag or exempt vehicles.",
            "Keep the vehicle's FASTag account funded before a long trip.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Do I pay toll if I go only from Delhi to Jewar?", answer: `Only the Jewar plaza, about ₹${TOLL.jewar} for a car.` },
    ],
  },

  "delhi-to-agra-one-day-trip-guide": {
    sections: [
      {
        h2: "Common mistakes on an Agra day trip",
        blocks: [
          { t: "ul", items: [
            "Planning the trip on a Friday, when the Taj is closed.",
            "Leaving Delhi after 8 AM and arriving in the midday crowds.",
            "Trying to add Fatehpur Sikri and Mathura on the same day.",
            "Carrying food and large bags to the Taj, which are not allowed.",
            "Following touts for tickets or guides instead of using official counters.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "How do I get from the Taj parking to the gate?", answer: "By the electric shuttle or golf cart service from the designated parking area." },
    ],
  },

  "best-time-to-visit-taj-mahal-from-delhi": {
    sections: [
      {
        h2: "Best time by traveller type",
        blocks: [
          { t: "table", head: ["Traveller", "Best plan"], rows: [
            ["Photographers", "October–November or February–March, at sunrise"],
            ["Families with children", "October–March, mid-morning on a weekday"],
            ["Senior citizens", "November–February, late morning when it is warmer"],
            ["Budget travellers", "May–September weekdays; fewer crowds"],
            ["Overseas visitors", "October–March; book tickets and transport early"],
          ] },
        ],
      },
      {
        h2: "Planning your drive from Delhi by season",
        blocks: [
          { t: "ul", items: [
            "**Winter:** leave a little later to avoid the densest fog; plan a midday Taj visit.",
            "**Summer:** leave very early so you are inside the Taj at opening time.",
            "**Monsoon:** allow extra time for waterlogging on city roads.",
            "**Peak season:** book your [taxi](/delhi-to-agra-same-day-return-taxi) and tickets several days ahead.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is October a good time to visit the Taj Mahal?", answer: "Yes. It is one of the best months, with warm days and clear skies." },
    ],
  },

  "delhi-to-agra-travel-guide": {
    sections: [
      {
        h2: "Budget planning for an Agra trip",
        blocks: [
          { t: "table", head: ["Item", "What to budget"], rows: [
            ["Transport", `Sedan one way about ${est(ONE_WAY_KM, RATE.sedan)}, same-day return about ${est(SAME_DAY_KM, RATE.sedan)} base, plus tolls, parking and GST`],
            ["Taj Mahal tickets", "₹50 (Indian) / ₹1,100 (foreign) + ₹200 for the main mausoleum"],
            ["Agra Fort tickets", "₹50 (Indian) / ₹650 (foreign)"],
            ["Meals", "Varies from street food to hotel dining"],
            ["Hotel (if staying)", "Guesthouses to luxury hotels"],
          ], caption: "Ticket prices as published by the ASI; confirm before travel." },
        ],
      },
      {
        h2: "Shopping in Agra",
        blocks: [
          { t: "p", text: "Agra's best-known souvenirs are marble inlay pieces made in the pietra dura style used on the Taj, leather shoes and bags, carpets, and boxes of petha. Sadar Bazaar is the easiest market for visitors; Kinari Bazaar is busier and more local. Compare prices, ask for a bill, and avoid shops a guide or driver insists on unless you have checked them yourself." },
        ],
      },
    ],
    faqs: [
      { question: "What is the best souvenir from Agra?", answer: "Marble inlay work and petha are the most popular." },
    ],
  },
}
