import type { Section } from "./types"
import { RATE, ONE_WAY_KM, SAME_DAY_KM, est, TOLL } from "./facts"

export type Extra = { sections: Section[]; faqs: { question: string; answer: string }[] }

export const extrasA: Record<string, Extra> = {
  "delhi-to-agra-one-way-taxi": {
    sections: [
      {
        h2: "Coming back later? Booking the Agra to Delhi leg",
        blocks: [
          { t: "p", text: "Many one way passengers return a few days later. You can book the return as its own one way trip from your Agra hotel or home to any address in Delhi NCR. Booking it at the same time as the outward drop is useful in peak season, because it locks in a vehicle for your return date; you can still change the time later by calling support." },
          { t: "p", text: "If your return date is not fixed, book only the outward leg now and call when you know. A day's notice is normally enough for a sedan." },
        ],
      },
    ],
    faqs: [
      { question: "Can I pay the driver directly?", answer: "Payment terms are stated on your booking confirmation. Most trips accept UPI or cash at the end of the drop, and some require a small advance." },
    ],
  },

  "delhi-to-agra-round-trip-taxi": {
    sections: [
      {
        h2: "Worked example: a two-day family round trip",
        blocks: [
          { t: "p", text: "A family of five books an Ertiga for Saturday and Sunday: Delhi to Agra on day one with Agra Fort and Mehtab Bagh, the Taj at opening time on day two, and back to Delhi by evening. Total running is around 540 km." },
          { t: "table", head: ["Cost line", "How it is worked out"], rows: [
            ["Kilometres", `≈ 540 km × ₹${RATE.suv}/km ≈ ${est(540, RATE.suv)}`],
            ["Driver allowance", "Two days, including one night, as stated in the quote"],
            ["Tolls", `About ₹${TOLL.totalCar} each way on the Yamuna Expressway`],
            ["Parking", "Taj, Agra Fort and hotel, as per receipts"],
            ["GST", "As applicable"],
          ] },
          { t: "p", text: "Entry tickets and meals are outside the cab fare. Ask for the same breakdown for your own dates and vehicle." },
        ],
      },
      {
        h2: "Checklist before you confirm a round trip",
        blocks: [
          { t: "ul", items: [
            "Start and end dates, and the latest return time on the final day.",
            "Every town you want to visit, in order.",
            "Hotel names, so the driver can check parking in advance.",
            "Whether tolls are included or charged at actuals.",
            "The daily minimum distance and the allowance per day and night.",
            "Cancellation terms if your plans change.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Can I change the itinerary during the trip?", answer: "Yes. Tell the driver and support. Extra kilometres beyond the plan are billed at the per-km rate." },
      { question: "What happens if we return a day early?", answer: "You pay for the days and kilometres actually used, subject to the daily minimum for each day of the booking. Check the cancellation terms on your confirmation for unused days." },
      { question: "Can the driver take us around Agra in the evening?", answer: "Yes, within reasonable hours. The driver needs rest before the next day's drive, so agree on a finish time." },
    ],
  },

  "delhi-to-agra-taxi-fare": {
    sections: [
      {
        h2: "Fare examples by group size",
        blocks: [
          { t: "p", text: "The cheapest vehicle per kilometre is not always the cheapest per person. Here is how the base fare for a same-day return (about 500 km) divides across typical groups:" },
          { t: "table", head: ["Group", "Suggested vehicle", "Base fare", "Per person"], rows: [
            ["2 people", "Sedan", est(SAME_DAY_KM, RATE.sedan), `≈ ₹${Math.round((SAME_DAY_KM * RATE.sedan) / 2 / 10) * 10}`],
            ["4 people", "Sedan", est(SAME_DAY_KM, RATE.sedan), `≈ ₹${Math.round((SAME_DAY_KM * RATE.sedan) / 4 / 10) * 10}`],
            ["6 people", "Ertiga", est(SAME_DAY_KM, RATE.suv), `≈ ₹${Math.round((SAME_DAY_KM * RATE.suv) / 6 / 10) * 10}`],
            ["12 people", "Tempo Traveller 12", est(SAME_DAY_KM, RATE.tempo12), `≈ ₹${Math.round((SAME_DAY_KM * RATE.tempo12) / 12 / 10) * 10}`],
          ], caption: "Base fare only; tolls, parking, allowance and GST are shared on top." },
        ],
      },
      {
        h2: "Seasonal demand and availability",
        blocks: [
          { t: "p", text: "Per-km rates stay the same through the year, but availability does not. From October to March, and around Diwali, Christmas, New Year and long weekends, Innova Crystas and Tempo Travellers get booked out first. Booking early does not change the rate, but it gives you the vehicle you want." },
        ],
      },
      {
        h2: "How to pay",
        blocks: [
          { t: "p", text: "Payment terms are on your confirmation. Common options are UPI, bank transfer and cash. Group and corporate bookings may need an advance. Ask for a GST invoice when booking if you need one for business expenses." },
        ],
      },
    ],
    faqs: [
      { question: "Does the fare change on weekends?", answer: "The per-km rate is the same, but weekend availability is tighter, so book earlier." },
      { question: "Will I get a GST invoice?", answer: "Yes, on request. Mention your company details at booking." },
      { question: "Is there a waiting charge in Agra?", answer: "On round trips and same-day returns, waiting is part of the booking. On one way drops, waiting beyond a short period may be charged as stated in the quote." },
    ],
  },

  "delhi-to-agra-same-day-return-taxi": {
    sections: [
      {
        h2: "Adapting the day to your group",
        blocks: [
          { t: "h3", text: "Couples" },
          { t: "p", text: "Consider the sunrise version: leave around 3 AM, see the Taj at opening, and finish with a long lunch before an early-afternoon return." },
          { t: "h3", text: "Families with young children" },
          { t: "p", text: "Keep to two main sights, the Taj and Agra Fort, and add a midday rest at a restaurant with clean washrooms. Children under 15 enter the monuments free." },
          { t: "h3", text: "Senior citizens" },
          { t: "p", text: "Book an [Innova Crysta](/delhi-to-agra-innova-crysta-taxi) for easier access, and use the electric shuttle at the Taj. Wheelchairs can be requested at the Taj entry. Confirm availability on arrival." },
          { t: "h3", text: "Overseas visitors" },
          { t: "p", text: "Carry your passport for the foreigner ticket and allow extra time at security." },
        ],
      },
      {
        h2: "What if you run late in Agra?",
        blocks: [
          { t: "p", text: "Plans slip: a long lunch, a queue at the Taj, a shopping stop. Because the car is booked for the day, the driver will wait. If the trip runs beyond the hours or kilometres in your quote, extra time or distance is billed at the stated rates, and a night charge may apply after 10 PM. Tell the driver early if you expect to be late, so he can plan his rest." },
        ],
      },
      {
        h2: "A Mathura variant",
        blocks: [
          { t: "p", text: "Some travellers swap the afternoon sights for a Mathura stop on the way back, visiting Krishna Janmabhoomi before rejoining the expressway. This adds about 30–40 km and an hour or more. Temple timings in Mathura and Vrindavan include a midday closure, so plan it for late afternoon and confirm timings locally." },
        ],
      },
    ],
    faqs: [
      { question: "Is a same-day trip too tiring for elders?", answer: "It is a long day. An Innova Crysta, an early start and two main sights make it manageable. Otherwise, consider an overnight stay." },
      { question: "Can I return to a different place, such as Gurgaon?", answer: "Yes. Tell us the return drop at booking so kilometres are counted correctly." },
      { question: "What if traffic delays us on the way?", answer: "The driver adjusts the order of sights so the Taj, the main priority, still fits within its opening hours." },
    ],
  },

  "delhi-to-agra-private-cab": {
    sections: [
      {
        h2: "Safety on a private cab",
        blocks: [
          { t: "ul", items: [
            "Driver name, mobile number and vehicle number are shared before pickup.",
            "Vehicles are commercially registered with tourist permits for interstate travel.",
            "Seat belts are fitted for all passengers; please use them on the expressway.",
            "24x7 support can be reached if anything feels wrong.",
            "Share your live location with family, especially when travelling alone.",
          ] },
        ],
      },
      {
        h2: "Customising stops on the way",
        blocks: [
          { t: "p", text: "Popular add-ons include Akbar's Tomb at Sikandra on the Delhi side of Agra, Mathura's Krishna Janmabhoomi, Vrindavan's temples and Fatehpur Sikri west of Agra. Each adds kilometres and time; tell us at booking so your quote covers them." },
          { t: "table", head: ["Add-on", "Extra time (approx.)"], rows: [
            ["Sikandra (Akbar's Tomb)", "1 hour"],
            ["Mathura city temples", "2 hours"],
            ["Vrindavan", "2–3 hours"],
            ["Fatehpur Sikri", "3 hours incl. drive"],
          ] },
        ],
      },
      {
        h2: "What a private cab does not include",
        blocks: [
          { t: "p", text: "The fare covers the vehicle and driver. It does not include monument tickets, guides, meals, hotel stays or shopping. If you want a licensed guide at the Taj, hire one at the official counter or book one through your hotel." },
        ],
      },
    ],
    faqs: [
      { question: "Can a woman travelling alone book a private cab?", answer: "Yes. Driver and vehicle details are shared in advance and support is available round the clock." },
      { question: "Can the driver act as a guide?", answer: "Drivers know the routes and parking but are not licensed guides. Hire an approved guide at the monuments." },
      { question: "Can I book a private cab for just a few hours in Agra?", answer: "This page covers Delhi-to-Agra trips. For local Agra hire, ask our team about Agra local packages." },
    ],
  },

  "delhi-to-agra-sedan-taxi": {
    sections: [
      {
        h2: "Sedan compared with other options",
        blocks: [
          { t: "table", head: ["", "Sedan", "Ertiga", "Innova Crysta"], rows: [
            ["Seats", "4", "6", "6–7"],
            ["Large suitcases", "2", "3–4 (third row folded)", "4–5"],
            ["Rate", `₹${RATE.sedan}/km`, `₹${RATE.suv}/km`, `₹${RATE.crysta}/km`],
            ["One way (~230 km)", est(ONE_WAY_KM, RATE.sedan), est(ONE_WAY_KM, RATE.suv), est(ONE_WAY_KM, RATE.crysta)],
            ["Best for", "Couples, solo, small families", "Families of 5–6", "Elders, premium, heavy luggage"],
          ] },
        ],
      },
      {
        h2: "A day in a sedan: what to expect",
        blocks: [
          { t: "p", text: "Pickup is at your door at the agreed time; the driver calls 15–20 minutes ahead. After the city section, the car settles at a steady cruising speed on the expressway. Most drivers stop once for tea and washrooms. In Agra the driver drops you at monument parking, waits, and picks you up when you call. On the way back, the reclining front seat is the most comfortable spot for a nap." },
        ],
      },
      {
        h2: "Sedan for business travel",
        blocks: [
          { t: "p", text: "A sedan is ideal for one or two business travellers visiting Agra's footwear, leather and handicraft units. It is quiet enough for calls, economical for the company, and can be booked with a GST invoice. For client visits where presentation matters, consider an [Innova Crysta](/delhi-to-agra-innova-crysta-taxi). For meetings within the capital, see our [sedan cab service in Delhi](/delhi/sedan-car-rental) or book a [Swift Dzire taxi](/delhi/dzire-cab-service)." },
        ],
      },
      {
        h2: "Vehicle and driver standards",
        blocks: [
          { t: "ul", items: [
            "Cars are cleaned before each booking.",
            "AC, tyres and brakes are checked before outstation runs.",
            "Drivers hold valid commercial licences and know the Agra route.",
            "No smoking in the vehicle, by passengers or the driver.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is a sedan cheaper than an Ertiga for four people?", answer: `Yes, at ₹${RATE.sedan}/km versus ₹${RATE.suv}/km. But four adults with large bags will be more comfortable in an Ertiga.` },
      { question: "Can a sedan pick me up from Delhi Airport?", answer: "Yes, if you have no more than two large suitcases. See the Delhi Airport to Agra taxi page." },
      { question: "Can I request a CNG or petrol sedan?", answer: "Interstate outstation sedans are usually diesel or petrol. Mention any preference and we will try to match it." },
    ],
  },

  "delhi-to-agra-ertiga-taxi": {
    sections: [
      {
        h2: "Ertiga compared with Innova Crysta",
        blocks: [
          { t: "table", head: ["", "Ertiga / Carens", "Innova Crysta"], rows: [
            ["Seats", "6 + driver", "6–7 + driver"],
            ["Ride", "Car-like, light", "Heavier, more planted"],
            ["Third row", "Best for children", "Usable for adults"],
            ["Boot with all seats up", "Small", "Moderate"],
            ["Rate", `₹${RATE.suv}/km`, `₹${RATE.crysta}/km`],
          ] },
          { t: "p", text: "If your group has more than two elderly passengers, or every adult carries a large suitcase, the Crysta is worth the extra ₹" + (RATE.crysta - RATE.suv) + " per km. Seats, bags and other routes are on our [Innova Crysta taxi in Delhi](/delhi/innova-crysta-cab-service) page." },
        ],
      },
      {
        h2: "Child safety tips",
        blocks: [
          { t: "ul", items: [
            "Seat children in the middle or third row with seat belts fastened.",
            "Child car seats are limited; request one in advance or bring your own.",
            "Use the child lock on rear doors; ask the driver to enable it.",
            "Keep motion-sickness bags handy if a child tends to feel unwell on long drives.",
          ] },
        ],
      },
      {
        h2: "Sample family plan in an Ertiga",
        blocks: [
          { t: "ol", items: [
            "6:30 AM: Pickup in Delhi; children sleep in the third row.",
            "8:30 AM: Breakfast at an expressway food court.",
            "10:00 AM: Taj Mahal with the electric shuttle from parking.",
            "1:00 PM: Lunch and rest.",
            "2:30 PM: Agra Fort.",
            "4:30 PM: Petha shopping, then start back.",
            "8:30 PM: Home.",
          ] },
        ],
      },
      {
        h2: "Packing for six",
        blocks: [
          { t: "p", text: "With all six seats in use, swap hard suitcases for soft duffels, which squeeze into gaps. Keep one shared day bag in the cabin for water, snacks, tickets and medicines, so nobody has to dig through the boot at the Taj parking." },
        ],
      },
    ],
    faqs: [
      { question: "Can three children sit in the third row?", answer: "Two children are comfortable; three small children can manage for short distances. Seat belts are fitted for two." },
      { question: "Is the Ertiga available for a one way drop?", answer: "Yes, for one way, same-day return and multi-day round trips." },
      { question: "Can the Ertiga carry a folded stroller?", answer: "Yes, with half of the third row folded." },
    ],
  },

  "delhi-to-agra-innova-crysta-taxi": {
    sections: [
      {
        h2: "Crysta, Ertiga or Tempo Traveller?",
        blocks: [
          { t: "table", head: ["Group", "Best choice", "Why"], rows: [
            ["4 adults + 4 suitcases", "Innova Crysta", "Room for bags without folding seats"],
            ["5–6 adults, light bags", "[Ertiga](/delhi-to-agra-ertiga-taxi)", "Lower per-km rate"],
            ["6 adults incl. elders", "Innova Crysta", "Captain seats and easier access"],
            ["8–9 adults", "[Tempo Traveller](/delhi-to-agra-tempo-traveller)", "One vehicle instead of two"],
          ] },
        ],
      },
      {
        h2: "Corporate bookings",
        blocks: [
          { t: "p", text: "Companies use the Crysta for client visits, auditor trips and senior executives. We can arrange several Crystas for one group, a single coordinator, consolidated GST invoicing and pickups from offices or hotels across Delhi, Gurugram and Noida. Share the guest list and schedule; driver details for each car are sent ahead." },
        ],
      },
      {
        h2: "A senior-friendly Agra plan",
        blocks: [
          { t: "ul", items: [
            "Leave Delhi around 7 AM to avoid an overly early start.",
            "Use the Taj's electric shuttle from parking and ask about wheelchairs at entry.",
            "Do the Taj gardens and mausoleum, then rest over lunch.",
            "Visit only one more site, such as Agra Fort or Mehtab Bagh.",
            "Return by early evening, or stay a night and return the next morning.",
          ] },
        ],
      },
      {
        h2: "Innova Hycross as an alternative",
        blocks: [
          { t: "p", text: "The Hycross is the newer, more refined sibling with a hybrid petrol engine. It is quieter and smoother in city traffic. It is available on request at a different rate. For the expressway run, both are equally comfortable; the Crysta has a slight edge on rough roads." },
        ],
      },
    ],
    faqs: [
      { question: "Is the Crysta suitable for a same-day Agra trip?", answer: "Yes. It is the most comfortable car for a long same-day return, especially for elders." },
      { question: "Can a company book multiple Crystas?", answer: "Yes, with a single coordinator and consolidated billing." },
      { question: "Is the Crysta automatic?", answer: "Most taxis are manual. It makes no difference to passenger comfort." },
    ],
  },

  "delhi-to-agra-tempo-traveller": {
    sections: [
      {
        h2: "Seating layouts explained",
        blocks: [
          { t: "p", text: "Tempo Travellers come in different layouts. The most common for tours is a 2 + 1 arrangement, with two seats on one side of the aisle and one on the other, which gives every passenger a pushback seat and a walkway. Larger 20 and 26 seaters may use 2 + 2 seating in some rows. If seat comfort matters for a long day, ask which layout you are getting." },
        ],
      },
      {
        h2: "Sample school or college day trip",
        blocks: [
          { t: "table", head: ["Time", "Plan"], rows: [
            ["5:30 AM", "Assemble at the school gate; headcount"],
            ["6:00 AM", "Depart"],
            ["8:00 AM", "Breakfast and washroom break"],
            ["9:45 AM", "Coach parking at the Taj; shuttle to gate"],
            ["10:00 AM – 12:30 PM", "Taj Mahal in groups with teachers"],
            ["1:00 PM", "Packed lunch or group meal"],
            ["2:00 – 3:30 PM", "Agra Fort"],
            ["4:00 PM", "Depart for Delhi"],
            ["8:30 PM", "Arrive at school"],
          ] },
        ],
      },
      {
        h2: "Driver hours on long group days",
        blocks: [
          { t: "p", text: "A same-day Agra trip is a 14 to 16 hour day for the driver. We plan rest during your sightseeing, and ask organisers to keep to the agreed return time. For trips that would push beyond safe driving hours, we suggest an overnight halt or a two-driver arrangement." },
        ],
      },
      {
        h2: "What we need for an accurate group quote",
        blocks: [
          { t: "ul", items: [
            "Exact passenger count, including teachers or staff.",
            "Number of large bags (for overnight trips).",
            "All pickup and drop points.",
            "Travel date and preferred start time.",
            "Places to visit in Agra and on the way.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is a Tempo Traveller comfortable for a same-day Agra trip?", answer: "Yes, with pushback seats and AC. Ask for a 2 + 1 layout for more space." },
      { question: "Do you provide two drivers?", answer: "For very long days or overnight driving, a second driver can be arranged at extra cost." },
      { question: "Can we book two Tempo Travellers for one group?", answer: "Yes. We coordinate both vehicles on the same schedule." },
    ],
  },

  "delhi-airport-to-agra-taxi": {
    sections: [
      {
        h2: "The return: Agra to Delhi Airport",
        blocks: [
          { t: "p", text: "Flying out of Delhi after your Agra visit? Plan to reach the airport three hours before an international departure and two hours before a domestic one. With a four to four and a half hour drive, that means leaving Agra about seven to seven and a half hours before an international flight. Leave even earlier in winter fog or on Sunday evenings." },
          { t: "table", head: ["Flight time", "Suggested Agra departure"], rows: [
            ["International, 11 PM", "3:30 PM"],
            ["International, 2 AM", "6:30 PM"],
            ["Domestic, 9 PM", "2:30 PM"],
          ] },
        ],
      },
      {
        h2: "If you cannot find your driver",
        blocks: [
          { t: "ol", items: [
            "Switch on your phone and check messages; the driver will have called or texted.",
            "Call the driver's number on your confirmation.",
            "If you cannot reach him, call our 24x7 booking line.",
            "Wait at the terminal's main arrivals exit and do not go with anyone who approaches you claiming to be your driver without showing your booking name.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Can I book Agra to Delhi Airport as well?", answer: "Yes. Book it as a one way trip and give your flight time so we can suggest a safe departure time." },
      { question: "Does the driver hold a name sign?", answer: "On request. Otherwise the driver calls you and guides you to the pickup point." },
    ],
  },
}
