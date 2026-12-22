import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"

export const SEDAN_EXT2: Ext = {
  sections: [],
  faqs: [
    { question: "Can I book a sedan for a one-day Chandigarh to Shimla trip?", answer: "Yes. A same-day round trip is possible, but the day is long, around seven to nine hours of driving. A night in Shimla is more relaxing, and the car and driver stay with you." },
  ],
}

export const DZIRE_EXT2: Ext = {
  sections: [
    { heading: "Local errands, hospital visits and school runs", blocks: [
      p("A large share of Dzire bookings in Chandigarh are not holidays at all. They are medical appointments at PGIMER or a private hospital, a day of paperwork at government offices, an exam centre drop for a student, or a morning of shopping across several sectors. For these trips, a Dzire with a driver who waits is a practical choice."),
      table(["Errand", "How the Dzire helps", "What to tell us"], [
        ["Hospital visit", "Quiet ride, easy step-in, a driver who waits", "The hospital, the time and any mobility needs"],
        ["Government office day", "Predictable parking and waiting", "The offices and the order of visits"],
        ["Exam centre drop", "On-time arrival with a buffer", "The reporting time and the address"],
        ["Shopping across sectors", "Boot space for purchases", "The markets you plan to visit"],
        ["Railway station drop", "Quick and direct", "The train number and time"],
      ], "A guide to common local uses; your plan may differ."),
      p("For longer local days, see our [local taxi service in Chandigarh](/local-taxi-service-in-chandigarh) page, which explains hourly and daily options."),
    ]},
    { heading: "Questions to ask before you accept any Dzire quote", blocks: [
      p("A cab quote is easier to trust when you know what to look for. Whichever company you book with, these questions are worth asking."),
      ol(
        "What is the per-kilometer rate, and is it published?",
        "Is there a daily kilometer minimum, and what is it?",
        "How is the driver's allowance charged, and for how many nights?",
        "Are tolls, parking and state taxes shown separately or folded into one figure?",
        "What is the waiting charge, if I stop for long?",
        "What is the advance, and what happens if I cancel?",
        "Will I receive the driver's name, phone number and car plate before the trip?"
      ),
      p("With us, the rate is published, the extras appear on separate lines, and the 15% advance confirms the booking. If a quote from any provider blurs these points, ask for clarity before you pay."),
    ]},
    { heading: "Seasonal tips for Dzire passengers", blocks: [
      table(["Season", "What changes", "A useful tip"], [
        ["Summer, April to June", "Very hot cabin at pickup", "Ask the driver to pre-cool the car; carry water"],
        ["Monsoon, July to September", "Wet roads and slow traffic", "Allow extra time; keep a rain jacket handy"],
        ["Winter, December to January", "Fog on highways", "Start after nine; avoid very early drives"],
        ["Festival weeks", "Heavy traffic and parking pressure", "Book early and leave earlier than usual"],
      ], "General seasonal patterns; conditions change daily."),
      p("In summer, the Dzire's air conditioning copes well, but a parked car can reach very high temperatures. A short pre-cooling period before you board makes the first part of the ride far more pleasant."),
    ]},
    { heading: "Traveling with children in a Dzire", blocks: [
      p("A Dzire is the car many young families use because it is easy to handle. If you travel with a child, bring a suitable child seat or ask us in advance. Seat belts should be used in the back seat, and children should not sit on laps. On a longer trip, plan breaks every hour or so for the little ones, and keep snacks and wipes in a bag you can reach."),
      p("If you travel with a baby, tell us the age, and ask the driver for a gentle pace. A calm ride is easier on everyone, and the driver can adjust the speed on the highway."),
    ]},
  ],
  faqs: [
    { question: "Is a Dzire suitable for a hospital visit?", answer: "Yes. It is easy to step into, quiet and compact, and the driver can wait during the appointment. Tell us the hospital and the time, and we plan the pickup." },
    { question: "Can I change the Dzire booking time?", answer: "Usually yes, if you tell us in advance. Contact us as early as possible, and we confirm whether the new time works." },
    { question: "Is there a waiting charge for a Dzire?", answer: "A waiting charge may apply if the car waits for long. The quote shows it, so ask about it when you book." },
  ],
}

export const ERTIGA_EXT2: Ext = {
  sections: [
    { heading: "A weekend plan for a family in an Ertiga", blocks: [
      p("The Ertiga's sweet spot is a weekend trip for a family of five or six. Here is a plan that has worked for many families leaving Chandigarh on a Friday evening or a Saturday morning."),
      table(["Time", "Saturday", "Sunday"], [
        ["7:00 AM", "Leave Chandigarh with a light breakfast on the way", "Breakfast at the hotel"],
        ["10:00 AM", "Arrive in the hill town; check in", "A short walk or a local sight"],
        ["1:00 PM", "Lunch at a roadside restaurant", "Lunch and check out"],
        ["3:00 PM", "Local sightseeing", "Start the drive back"],
        ["7:00 PM", "Dinner and a walk", "Reach Chandigarh by evening"],
      ], "A sample plan; adjust it to your family's pace."),
      p("For Shimla, Kasauli or Chail, this works well. See our [Chandigarh to Kasauli cab service](/chandigarh-to-kasauli-cab-service) page for a gentler first trip."),
    ]},
    { heading: "Comparing the cost: one Ertiga against two sedans", blocks: [
      p("Families of seven or eight sometimes consider two sedans. The numbers below compare one Ertiga against two sedans on a 250 km route each way, using published rates."),
      table(["Option", "Rate per km", "Cars", "Base charge for 500 km", "Notes"], [
        ["One Ertiga (six passengers)", "₹14", "1", "₹7,000", "One driver; everyone together"],
        ["Two sedans (eight passengers)", "₹11 each", "2", "₹11,000", "Two drivers; more luggage space"],
        ["One Tempo Traveller (twelve passengers)", "₹26", "1", "₹13,000", "Best for ten to twelve people"],
      ], "Indicative base distance charges; extras are separate lines."),
      p("If your group is six or fewer, one Ertiga is almost always cheaper than two sedans. At seven or eight, the comparison tightens, and the choice depends on luggage and comfort."),
    ]},
    { heading: "Children, elders and the middle row", blocks: [
      p("Plan your seating around the middle row. Elders sit there for easy entry and a comfortable backrest. Children can sit in the last row, where the seat is smaller. If you carry an infant in a car seat, the middle row is also the usual place. Remember to keep the aisle clear for quick access, and use the front passenger seat for anyone prone to nausea."),
    ]},
  ],
  faqs: [
    { question: "Is an Ertiga cheaper than two sedans?", answer: "For six or fewer people, yes. One Ertiga at ₹14 per km is cheaper than two sedans at ₹11 each, and it keeps the group together." },
    { question: "Can I fit a car seat in an Ertiga?", answer: "Yes. The middle row is the usual place. Tell us in advance, and we plan accordingly." },
    { question: "Is the Ertiga good for a Delhi airport trip?", answer: "Yes, for a family of up to six. The published Ertiga round trip to Delhi is ₹7,000 for the base distance, with extras listed separately." },
  ],
}

export const CRYSTA_EXT2: Ext = {
  sections: [
    { heading: "Crysta for the long weekend: three practical plans", blocks: [
      h3("A three-day hill break"),
      p("Day one to Shimla, day two to Kufri and Naldehra, day three back. About 300 km of driving in total, with an easy pace for elders."),
      h3("A four-day pilgrimage"),
      p("Day one to Amritsar, day two for the Golden Temple and Wagah, day three to Anandpur Sahib, day four back. Flat roads, long days of waiting, and a calm ride matter."),
      h3("A five-day mountain loop"),
      p("Chandigarh to Dharamshala, a day at McLeod Ganj, a drive to Dalhousie, a day at Khajjiar and back. Around 900 km of driving, so the Crysta's comfort is worth the rate."),
      p("See our [Chandigarh to Dharamshala](/chandigarh-to-dharamshala-cab-service) and [Chandigarh to Dalhousie](/chandigarh-to-dalhousie-cab-service) pages for route detail."),
    ]},
    { heading: "Crysta against Ertiga: a decision table", blocks: [
      table(["Your situation", "Choose", "Reason"], [
        ["Family of six, trip under four hours", "Ertiga", "Lower rate, enough space"],
        ["Family of six, trip over six hours", "Innova Crysta", "More legroom and a steadier ride"],
        ["Elders with joint pain", "Innova Crysta", "Higher seat, calmer ride"],
        ["Hill drive with luggage", "Innova Crysta", "Ground clearance and torque"],
        ["Tight budget, five people", "Ertiga", "A saving of ₹2 per km"],
        ["Business guest", "Innova Crysta or Hycross", "A more premium feel"],
      ], "A guide for choosing; ask us if you are unsure."),
    ]},
    { heading: "What the Crysta driver needs to know about you", blocks: [
      p("A driver is more helpful when he knows a little about the passengers. For a Crysta trip, share the number of elders, any health conditions that affect travel, the number of children, the luggage and your preferred pace. Share the plan too: where you want to stop, where you want to eat and any time-sensitive visits such as a temple darshan or a meeting."),
      p("A short phone call the evening before often smooths out small details that a booking form cannot hold."),
    ]},
  ],
  faqs: [
    { question: "Is the Crysta worth the higher rate for a short trip?", answer: "For a short, easy trip with a small group, an Ertiga or a sedan is enough. The Crysta earns its rate on long drives, hill roads and trips with elders." },
    { question: "Can I choose the Crysta for a local Chandigarh day?", answer: "Yes. A local rental may be quoted by the hour or the day. Share your plan, and we quote the package." },
    { question: "Is the Crysta diesel or petrol?", answer: "Most Crysta cars run on diesel. The exact car depends on the assignment, and we confirm it when the booking is accepted." },
  ],
}

export const HYCROSS_EXT2: Ext = {
  sections: [
    { heading: "Hycross and the Chandigarh wedding season", blocks: [
      p("Wedding season in north India stretches across the cooler months, and transport demand rises sharply. A Hycross can serve as the car for the groom's family, the bride's parents or senior guests, because it offers comfort and a polished look without any decoration. We do not decorate cars, and we do not offer a bridal car with special fittings. We provide the vehicle and the driver."),
      table(["Wedding use", "Hycross role", "Alternative"], [
        ["Senior guests from the airport", "Comfortable, quiet arrival", "Innova Crysta"],
        ["Family elders between venues", "Smooth ride in the city", "Ertiga"],
        ["Outstation wedding trip", "Long highway comfort", "Innova Crysta"],
        ["Large guest group", "Not suitable on its own", "Tempo Traveller"],
      ], "General guidance; availability decides the final plan."),
      p("See our [wedding car rental in Chandigarh](/wedding-car-rental-in-chandigarh) page for a full transport plan."),
    ]},
    { heading: "Questions to ask when you request a premium car", blocks: [
      ol(
        "Is the car available on my date, and what is the exact rate?",
        "How many seats does the layout have, and are the middle seats captain chairs?",
        "Is the driver the same for the whole trip?",
        "What happens if the car becomes unavailable closer to the date?",
        "Are tolls, parking and state taxes shown on separate lines?",
        "What is the advance, and what is the cancellation rule?"
      ),
      p("We answer these when we confirm the request, so that you know the details before paying anything."),
    ]},
    { heading: "A premium airport pickup, from landing to the hotel", blocks: [
      p("A premium pickup is mostly a matter of small, well-handled details. The driver tracks the flight and arrives early. He waits at arrivals with a name board if you ask for one. He helps with the bags, opens the door and keeps the cabin cool. On the way, he follows the route you prefer, and he drops the guest right at the hotel entrance."),
      p("Share the guest's name, the flight, the phone number and the hotel. If the guest has any preference, such as quiet, a particular route or a stop for tea, add it to the booking notes."),
    ]},
    { heading: "Hycross or a larger group vehicle?", blocks: [
      p("A Hycross carries seven or eight people at most. If your group is larger, a Tempo Traveller is the better tool. If you need a mix, you can book a Hycross for the senior guests and a Tempo Traveller for the rest, with the same booking contact. See our [Tempo Traveller on rent in Chandigarh](/tempo-traveller-on-rent-in-chandigarh) page."),
    ]},
  ],
  faqs: [
    { question: "Do you decorate the Hycross for weddings?", answer: "No. We provide the car and the driver only. Decoration is arranged separately by the family or a florist." },
    { question: "Can I book a Hycross for a one-way airport drop?", answer: "You can request it. We check availability for your date and confirm the rate before you pay." },
    { question: "Does the Hycross have rear air conditioning?", answer: "Yes, it has rear vents. The exact features depend on the car assigned." },
    { question: "What if my Hycross request is declined?", answer: "We offer an Innova Crysta at the published ₹16 per km, and you decide whether to book it." },
  ],
}

export const TEMPO_EXT2: Ext = {
  sections: [
    { heading: "Two sample group itineraries", blocks: [
      h3("A pilgrim weekend from Chandigarh"),
      ol(
        "**Friday night:** Leave Chandigarh for Amritsar and arrive after midnight, or leave early on Saturday.",
        "**Saturday:** Golden Temple, Jallianwala Bagh and the Partition Museum.",
        "**Saturday evening:** Wagah ceremony.",
        "**Sunday:** Drive to Anandpur Sahib on the way back, and reach Chandigarh by evening."
      ),
      h3("A family hill trip"),
      ol(
        "**Day 1:** Chandigarh to Shimla, with a lunch stop at Dharampur.",
        "**Day 2:** Kufri and Naldehra, with an easy afternoon.",
        "**Day 3:** Shimla to Chandigarh via Kasauli, if the group is up for it."
      ),
      p("For more detail, see our [Chandigarh Punjab taxi tour](/chandigarh-to-punjab-taxi-tour) and [Chandigarh Himachal taxi tour](/chandigarh-to-himachal-taxi-tour) pages."),
    ]},
    { heading: "Questions group organisers ask us", blocks: [
      table(["Question", "Short answer"], [
        ["Can the driver wait while we visit places?", "Yes, with waiting time shown in the quote"],
        ["Can we change the route on the day?", "Small changes are fine; extra kilometers are charged at the published rate"],
        ["Can we stop for meals when we like?", "Yes; agree on the stops in advance"],
        ["Can we split into two groups?", "Only if you book two vehicles"],
        ["Can we leave luggage in the van while we visit?", "Usually yes, but keep valuables with you"],
      ], "General answers; the written plan confirms the details."),
    ]},
    { heading: "Safety and comfort for a full van", blocks: [
      ol(
        "Everyone wears a seat belt, including in the rear rows.",
        "Children sit near adults, not alone in the back.",
        "Standing is not allowed while the vehicle moves.",
        "Keep the aisle clear of bags.",
        "Use the roof carrier for large items only if it is fitted and secure.",
        "Agree on a lost-item process: a headcount and a quick check at every stop."
      ),
      p("A full van is a shared space, and a little discipline keeps it pleasant. A short briefing at the start sets the tone."),
    ]},
  ],
  faqs: [
    { question: "Can a Tempo Traveller wait for several hours at a temple?", answer: "Yes. Waiting time is part of the plan, and the quote shows how it is handled. Tell us the expected duration." },
    { question: "Is a Tempo Traveller good for senior citizens?", answer: "Yes, with a front seat or an aisle seat for easy access. The step is higher than in a car, so help with boarding is useful." },
    { question: "Can we book one Tempo Traveller for two days locally?", answer: "Yes. Local rentals may be quoted by the day. Share your plan, and we quote the package." },
  ],
}
