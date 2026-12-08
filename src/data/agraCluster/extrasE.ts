import { RATE, est, TOLL } from "./facts"
import type { Extra } from "./extrasA"

export const extrasE: Record<string, Extra> = {
  "delhi-to-agra-same-day-return-taxi": {
    sections: [],
    faqs: [
      { question: "Can I keep the car for an evening in Agra and return late?", answer: "Yes. Extra hours beyond the plan are billed at the stated rate, and a night charge applies for driving after 10 PM." },
      { question: "Do I need to book Taj tickets before the trip?", answer: "It is strongly recommended. Online tickets avoid the counter queue and carry a small discount." },
    ],
  },

  "delhi-to-agra-private-cab": {
    sections: [],
    faqs: [
      { question: "Can I bring my pet in a private cab?", answer: "Pets are allowed only with prior approval, so mention it at booking. Remember that pets are not allowed inside the monuments." },
      { question: "Can I book a private cab for a group of eight?", answer: "Yes. A 9 seater Tempo Traveller keeps the whole group in one private vehicle." },
    ],
  },

  "delhi-to-agra-sedan-taxi": {
    sections: [
      {
        h2: "Sedan in summer, monsoon and winter",
        blocks: [
          { t: "p", text: "In summer, a sedan's AC cools the small cabin quickly, which is a real advantage when you come back to the car after the Taj. In the monsoon, sedans handle the expressway well, but in Agra's waterlogged lanes the driver may drop you a little further from the gate. In winter, the heater keeps the cabin warm on a foggy early start, and drivers slow down considerably in low visibility." },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-ertiga-taxi": {
    sections: [
      {
        h2: "Booking an Ertiga at short notice",
        blocks: [
          { t: "p", text: "On weekdays outside the peak season, an Ertiga can often be arranged with a few hours' notice. On Friday evenings, weekends and holidays, same-day requests may not be possible. If you are booking late, be flexible on the exact model. A Kia Carens or a similar six-seater offers the same space and is billed at the same rate." },
        ],
      },
    ],
    faqs: [
      { question: "Is a Kia Carens the same price as an Ertiga?", answer: `Yes, both are billed at ₹${RATE.suv}/km.` },
    ],
  },

  "delhi-to-agra-innova-crysta-taxi": {
    sections: [
      {
        h2: "Is the Crysta worth the extra cost?",
        blocks: [
          { t: "p", text: `On a one way drop, the difference between an Ertiga and an Innova Crysta is about ${est(230, RATE.crysta - RATE.suv)} for the whole car (₹${RATE.crysta - RATE.suv} more per km over about 230 km). Spread across five or six passengers, that is a small amount per head for noticeably more legroom, a quieter ride and a larger boot. For short trips with young, light-travelling groups, the Ertiga is fine. For elders, long days and airport luggage, most travellers find the Crysta worth it.` },
        ],
      },
      {
        h2: "What the driver does for you",
        blocks: [
          { t: "ul", items: [
            "Loads and unloads luggage at pickup, hotel and drop.",
            "Drops elders as close to the monument entry as parking rules allow.",
            "Plans fuel, food and rest stops so you do not have to.",
            "Waits at parking while you sightsee and comes when you call.",
          ] },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-tempo-traveller": {
    sections: [
      {
        h2: "Food and breaks for groups",
        blocks: [
          { t: "p", text: "Large groups take longer at every stop, so plan breaks carefully. One breakfast stop on the way down and one tea break on the way back is usually enough. Many schools carry packed lunches to save time in Agra. If you want a sit-down group lunch, book a restaurant on Fatehabad Road in advance, as walk-in seating for 20 people is rarely available at short notice." },
        ],
      },
    ],
    faqs: [
      { question: "Can the group eat inside the vehicle?", answer: "Light snacks are fine. Please keep the vehicle clean; heavy meals are better at a stop." },
    ],
  },

  "delhi-airport-to-agra-taxi": {
    sections: [
      {
        h2: "Airport transfer checklist",
        blocks: [
          { t: "ul", items: [
            "Flight number, date and terminal shared at booking.",
            "Phone with an Indian SIM or roaming to receive the driver's call.",
            "Agra hotel name and address handy.",
            "Rupees or UPI for small expenses on the road.",
            "Passport for the hotel and the foreign-visitor ticket at the Taj.",
          ] },
        ],
      },
    ],
    faqs: [],
  },

  "noida-to-agra-taxi": {
    sections: [
      {
        h2: "Distance from popular Noida landmarks",
        blocks: [
          { t: "table", head: ["Pickup landmark", "Approx. km to Taj Mahal"], rows: [
            ["DLF Mall of India / Sector 18", "≈ 205"],
            ["Botanical Garden metro", "≈ 205"],
            ["Sector 62 IT hub", "≈ 210"],
            ["Noida Expressway (Sector 135–150)", "≈ 190"],
            ["Gaur City, Noida Extension", "≈ 200"],
            ["Pari Chowk, Greater Noida", "≈ 175"],
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is Greater Noida to Agra cheaper than Noida to Agra?", answer: "Slightly, because the distance is shorter and fares are per km." },
    ],
  },

  "gurgaon-to-agra-taxi": {
    sections: [
      {
        h2: "Distance from popular Gurugram landmarks",
        blocks: [
          { t: "table", head: ["Pickup landmark", "Approx. km to Taj Mahal"], rows: [
            ["Cyber City / Cyber Hub", "≈ 250"],
            ["Golf Course Road", "≈ 250"],
            ["Sohna Road (Subhash Chowk)", "≈ 240"],
            ["IFFCO Chowk", "≈ 250"],
            ["Sector 82–90, New Gurugram", "≈ 255"],
          ], caption: "Approximate; depends on route chosen on the day." },
        ],
      },
    ],
    faqs: [
      { question: "Is there a pickup surcharge for New Gurugram?", answer: "No surcharge; the fare reflects actual kilometres from your pickup." },
    ],
  },

  "ghaziabad-to-agra-taxi": {
    sections: [
      {
        h2: "Distance from popular Ghaziabad landmarks",
        blocks: [
          { t: "table", head: ["Pickup landmark", "Approx. km to Taj Mahal"], rows: [
            ["Indirapuram (Shipra Mall)", "≈ 215"],
            ["Vaishali metro", "≈ 215"],
            ["Kaushambi", "≈ 215"],
            ["Crossings Republik", "≈ 220"],
            ["Raj Nagar Extension", "≈ 230"],
            ["Ghaziabad Junction station", "≈ 225"],
          ], caption: "Approximate; varies with route." },
        ],
      },
      {
        h2: "Fare per person from Ghaziabad",
        blocks: [
          { t: "p", text: `For a same-day return of about 480 km, a sedan's base fare of about ${est(480, RATE.sedan)} splits to roughly ₹${Math.round((480 * RATE.sedan) / 4 / 10) * 10} each for four people, and an Ertiga's ${est(480, RATE.suv)} to about ₹${Math.round((480 * RATE.suv) / 6 / 10) * 10} each for six, before tolls, parking, allowance and GST.` },
        ],
      },
    ],
    faqs: [],
  },

  "faridabad-to-agra-taxi": {
    sections: [
      {
        h2: "Distance from popular Faridabad landmarks",
        blocks: [
          { t: "table", head: ["Pickup landmark", "Approx. km to Taj Mahal"], rows: [
            ["Badkhal Mor", "≈ 190"],
            ["NIT Faridabad", "≈ 190"],
            ["Sector 15–16", "≈ 188"],
            ["Ballabgarh", "≈ 180"],
            ["Greater Faridabad (Sector 80s)", "≈ 185"],
            ["Surajkund", "≈ 195"],
          ], caption: "Approximate, via NH-19." },
        ],
      },
      {
        h2: "Fare per person from Faridabad",
        blocks: [
          { t: "p", text: `For a same-day return of about 420 km, a sedan's base fare of about ${est(420, RATE.sedan)} works out to roughly ₹${Math.round((420 * RATE.sedan) / 4 / 10) * 10} each for four people, and an Ertiga's ${est(420, RATE.suv)} to about ₹${Math.round((420 * RATE.suv) / 6 / 10) * 10} each for six, before tolls, parking, allowance and GST. Faridabad's shorter distance makes it one of the more economical NCR starting points.` },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-distance": {
    sections: [
      {
        h2: "Distance in miles",
        blocks: [
          { t: "p", text: "For overseas visitors who think in miles: 230 km is about 143 miles by road via the Yamuna Expressway, and the straight-line distance of about 180 km is roughly 112 miles. The expressway section alone is about 103 miles." },
        ],
      },
    ],
    faqs: [
      { question: "How many miles is Delhi to Agra?", answer: "About 143 miles by road via the Yamuna Expressway." },
    ],
  },

  "delhi-to-agra-route-map": {
    sections: [
      {
        h2: "Landmarks to watch for",
        blocks: [
          { t: "ul", items: [
            "**Pari Chowk roundabout:** the sign that you are about to join the expressway.",
            "**Buddh International Circuit:** the former Formula One track, visible near the start of the expressway.",
            "**Noida International Airport area, Jewar:** large construction zone near the first plaza.",
            "**Mathura interchange:** signs for Mathura and Vrindavan.",
            "**Yamuna bridge into Agra:** your first view of the city.",
          ] },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-toll-charges": {
    sections: [
      {
        h2: "Toll compared with the total trip cost",
        blocks: [
          { t: "p", text: `For a car, the expressway toll is a modest share of the trip. On a sedan one way drop with a base of about ${est(230, RATE.sedan)}, the ₹${TOLL.totalCar} toll adds roughly 16 per cent. For a Tempo Traveller the toll is higher in absolute terms, but it is shared by more passengers.` },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-one-day-trip-guide": {
    sections: [
      {
        h2: "After you get home",
        blocks: [
          { t: "p", text: "A long day leaves most people tired. If you are flying the next day, keep a buffer, and if you are working, consider taking the next morning easy. Check your taxi bill against the quote: kilometres, tolls and parking. Raise any question with support the same evening while the details are fresh." },
        ],
      },
    ],
    faqs: [],
  },

  "best-time-to-visit-taj-mahal-from-delhi": {
    sections: [
      {
        h2: "Ramzan, Eid and Friday prayers",
        blocks: [
          { t: "p", text: "The Taj Mahal's mosque is in active use. On Fridays the complex is closed to visitors except for those attending afternoon prayers. During Ramzan, night viewing is not held. Around Eid, the Taj sees large local crowds. If your dates fall around these occasions, check the official site for any change in timings before you leave Delhi." },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-travel-guide": {
    sections: [
      {
        h2: "Staying connected",
        blocks: [
          { t: "p", text: "Mobile coverage is good in Agra city and generally fine on the expressway, with occasional weak patches. Download offline maps before you leave, keep your phone charged for e-tickets, and save your driver's and hotel's numbers. UPI payments are widely accepted in Agra, but keep some cash for small purchases and tips." },
        ],
      },
    ],
    faqs: [
      { question: "Is UPI accepted in Agra?", answer: "Widely, including at most shops and restaurants. Keep some cash as a backup." },
    ],
  },
}
