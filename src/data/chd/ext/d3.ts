import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"

export const CORPORATE_EXT: Ext = {
  sections: [
    { heading: "How companies in the tricity use cabs", blocks: [
      p("Chandigarh, Mohali and Panchkula together host government offices, IT parks, hospitals, universities and industrial units. That mix creates a steady flow of visitors who need local transport, and companies that send their own staff on trips. Here are the patterns we see most often."),
      table(["Use case", "Typical need", "Planning notes"], [
        ["Visitor from the airport", "Meet and drop at a hotel or office", "Flight number and name board"],
        ["Day of meetings", "Several stops across sectors", "A driver who waits, and a clear schedule"],
        ["Site visit", "A trip to an industrial area or a campus", "Addresses and entry rules"],
        ["Training or conference", "Shuttle for a group", "A van and a fixed timetable"],
        ["Employee outing", "A day at Kasauli or Sukhna Lake", "A Tempo Traveller and a plan"],
        ["Outstation trip", "Delhi, Ludhiana, Amritsar or Shimla", "A comfortable car and a work-friendly schedule"],
      ], "Common patterns; yours may differ."),
    ]},
    { heading: "What a corporate booking should include in the request", blocks: [
      p("The more specific your request, the better the planning. A useful corporate booking note includes the following details."),
      ol(
        "**Passenger name and phone number,** so that the driver can call the guest.",
        "**Company or event name,** so that the driver can be briefed.",
        "**Pickup and drop addresses,** with entry gate details for campuses.",
        "**Arrival or departure time,** with flight or train numbers.",
        "**Number of passengers and bags,** with any special items such as equipment.",
        "**Special requests,** such as a name board, a quiet car or a particular route.",
        "**A contact at your end** for any last-minute change."
      ),
      p("If your company needs a particular invoice detail, tell us at the time of booking. We confirm what we can do, and we do not promise any billing arrangement that we cannot deliver."),
    ]},
    { heading: "Punctuality: how we plan for it", blocks: [
      p("Punctuality is not a feeling; it is a plan. For a corporate pickup, the driver works back from the guest's arrival time. He allows for the drive to the pickup point, the time to park, the walk to arrivals and a buffer for traffic. For airport pickups, he tracks the flight and adjusts."),
      table(["Step", "What happens"], [
        ["Before the day", "The driver's details are shared; the route is checked"],
        ["Morning of the day", "The driver confirms by message or call"],
        ["Pickup", "He arrives early and waits at the agreed point"],
        ["During the day", "He stays near the meeting venue and follows the schedule"],
        ["Drop", "He confirms the next pickup time with the guest"],
      ], "A typical sequence; details vary with each booking."),
      p("If a meeting runs long, the driver waits, and the waiting charge is shown in the quote. A clear schedule at the start avoids surprises later."),
    ]},
    { heading: "Cars for different corporate needs", blocks: [
      table(["Need", "Suggested car", "Reason"], [
        ["One visitor, short trip", "Sedan at ₹11 per km", "Quick and economical"],
        ["A team of three or four", "Ertiga at ₹14 per km", "Space for laptops and bags"],
        ["A senior visitor", "Innova Crysta at ₹16 per km, or a Hycross on request", "A comfortable and premium feel"],
        ["A team outing of ten", "Tempo Traveller at ₹26 per km", "One vehicle for the group"],
      ], "A guide for choosing; we confirm the exact car with your booking."),
      p("See our pages on the [sedan](/sedan-taxi-in-chandigarh), the [Innova Hycross](/innova-hycross-on-rent-in-chandigarh) and the [Tempo Traveller](/tempo-traveller-on-rent-in-chandigarh) for more detail."),
    ]},
    { heading: "Business travel from Chandigarh: Delhi, Ludhiana and beyond", blocks: [
      p("Road travel is often the best option for short business trips from Chandigarh. A car lets you work on the way, hold a private call and leave when your meeting ends, not when a train departs. Delhi is the most common destination, with a published sedan fare of ₹3,000 one-way and ₹5,500 round trip. Ludhiana and Amritsar are common for trade and industry."),
      table(["Destination", "Approximate distance", "Common reason"], [
        ["Delhi", "about 250 km", "Government and corporate meetings"],
        ["Ludhiana", "about 100 km", "Industry and trade"],
        ["Amritsar", "about 230 km", "Trade, tourism and hospitality"],
        ["Shimla", "about 115 km", "Offsites and government work"],
        ["Dehradun", "about 170 km", "Education and government"],
      ], "Approximate distances."),
      p("For details, see our [Chandigarh to Delhi cab service](/chandigarh-to-delhi-cab-service) and [Chandigarh to Amritsar cab service](/chandigarh-to-amritsar-cab-service) pages."),
    ]},
    { heading: "Standards we ask our drivers to follow", blocks: [
      ol(
        "Arrive early and be reachable by phone.",
        "Keep the car clean inside and out.",
        "Wear neat, simple clothes.",
        "Keep conversation light and let the passenger lead.",
        "Never discuss a passenger's business with anyone.",
        "Drive calmly and follow traffic rules.",
        "Report any issue early."
      ),
      p("If a driver falls short, tell us. We would rather correct it than lose a client."),
    ]},
  ],
  faqs: [
    { question: "Can you send a name board for an airport guest?", answer: "Yes. Tell us the name to put on the board, and the driver waits at arrivals." },
    { question: "Can the driver wait through a long meeting?", answer: "Yes. Waiting time is shown in the quote, so ask about it when you book." },
    { question: "Do you offer packages for regular corporate use?", answer: "Ask us with your requirements. We tell you what we can offer, and we do not promise arrangements we cannot deliver." },
    { question: "Can I book multiple cars for a team?", answer: "Yes. Share the number of people and the schedule, and we plan the cars and the timings." },
    { question: "Are tolls and parking billed separately?", answer: "They appear as separate lines at current rates, so you can see each item before you pay." },
  ],
}

export const WEDDING_EXT: Ext = {
  sections: [
    { heading: "A transport timeline for a wedding week", blocks: [
      p("A wedding is spread across several days, and guests arrive in waves. A transport plan that follows the timeline avoids chaos."),
      table(["Day", "Typical transport needs", "Vehicle suggestion"], [
        ["Three days before", "Arrival of close family from the airport and station", "Sedans and Ertigas"],
        ["Two days before", "Arrival of friends and relatives; mehndi and sangeet movements", "Ertigas and Tempo Travellers"],
        ["One day before", "Haldi, ritual shuttles and shopping", "Ertigas and a van for the family"],
        ["Wedding day", "Hotel to venue, baraat movements, guest shuttles", "Tempo Travellers and Ertigas"],
        ["Day after", "Departures to the airport and station", "Sedans and Ertigas"],
      ], "A sample timeline; yours will follow the family's schedule."),
      p("The key principle is to separate arrival flows from event flows. Airport pickups are timed to flights. Event shuttles run to the ritual schedule. If both use the same cars, delays in one affect the other."),
    ]},
    { heading: "Guest pickups: the details that matter", blocks: [
      ol(
        "**Collect flight and train details early.** A spreadsheet with names, numbers and times is worth the effort.",
        "**Group arrivals within a 30 to 60 minute window.** One vehicle can handle two or three flights.",
        "**Name a family coordinator.** One person who speaks to us and to the driver.",
        "**Share the guest's phone number.** The driver calls on arrival.",
        "**Plan for delays.** Flights run late, and a buffer prevents a pile-up.",
        "**Confirm the hotel and the address.** Sector numbers and landmarks help."
      ),
      p("For airport and station details, see our [Chandigarh airport taxi service](/chandigarh-airport-taxi-service) and [Chandigarh railway station taxi](/chandigarh-railway-station-taxi) pages."),
    ]},
    { heading: "Shuttle planning between the hotel and the venue", blocks: [
      p("On the day of the wedding, a loop service is usually the most efficient. One or two vans run between the hotel and the venue, and guests board at fixed times. This avoids a long line of cars and keeps parking manageable."),
      table(["Item", "Suggested approach"], [
        ["Number of vans", "One per 12 guests per trip, with a spare if the venue is far"],
        ["Timing", "Fixed departures every 15 to 20 minutes"],
        ["Pickup point", "A single hotel entrance with a marked spot"],
        ["Drop point", "The venue's guest drop zone"],
        ["Return", "Staggered, based on the ritual schedule"],
        ["Contact", "A coordinator with a phone for the driver"],
      ], "A practical outline; your venue's rules decide the details."),
    ]},
    { heading: "Outstation weddings: travelling together", blocks: [
      p("Many families from Chandigarh travel for weddings in Delhi, Jaipur, Haridwar or the hills. A convoy of cars is hard to coordinate. A van keeps people together and cuts the number of drivers. For a long trip, plan rest stops and meal breaks, and give elders a comfortable seat."),
      table(["Destination", "Approximate distance", "Suggested vehicle"], [
        ["Delhi", "about 250 km", "Ertiga or Tempo Traveller"],
        ["Jaipur", "about 540 km", "Innova Crysta or Tempo Traveller"],
        ["Haridwar", "about 210 km", "Ertiga or Tempo Traveller"],
        ["Shimla", "about 115 km", "Innova Crysta or Tempo Traveller"],
      ], "Approximate distances and suggestions."),
      p("See our [Chandigarh to Jaipur cab service](/chandigarh-to-jaipur-cab-service) and [Chandigarh to Delhi cab service](/chandigarh-to-delhi-cab-service) pages for route detail."),
    ]},
    { heading: "Planning the budget for wedding transport", blocks: [
      p("The cab line in a wedding budget is easy to underestimate. Many families count only the airport runs and forget the shuttles, the waiting time and the late returns. A simple approach is to list every movement, assign a vehicle, estimate the kilometers and add a buffer."),
      ol(
        "List all movements: airport, station, hotel, venue and rituals.",
        "Assign a vehicle to each movement.",
        "Estimate the kilometers and the waiting time.",
        "Add a buffer of 10 to 15 percent for delays and extra trips.",
        "Share the plan with us, and we send a written quote."
      ),
      p("A good plan lets us give an accurate quote, and it leaves less room for confusion on the day."),
    ]},
    { heading: "What we can and cannot do for a wedding", blocks: [
      table(["We can", "We cannot"], [
        ["Provide cars and vans with drivers", "Decorate vehicles"],
        ["Plan pickups and shuttles", "Manage the wedding events"],
        ["Share driver details in advance", "Provide a special bridal car with fittings"],
        ["Handle outstation travel for guests", "Promise a fixed vehicle model on every date"],
      ], "A clear boundary helps everyone plan."),
      p("Being clear about this keeps the relationship honest and the plan realistic."),
    ]},
  ],
  faqs: [
    { question: "How many Tempo Travellers do I need for sixty guests?", answer: "Roughly five to six, if everyone travels at the same time. For a shuttle that runs in a loop, fewer vans can serve the same number of guests." },
    { question: "Can you handle pickups from several flights?", answer: "Yes. Share the flight details, and we group the arrivals and assign vehicles." },
    { question: "Do you provide cars for the baraat?", answer: "We provide cars and vans with drivers for guest transport. We do not decorate vehicles or offer specially fitted bridal cars." },
    { question: "How far ahead should I book for the wedding season?", answer: "As early as your dates are fixed, especially for weekends in the cooler months." },
    { question: "Can I add more vehicles later?", answer: "Usually yes, subject to availability. Tell us early, so that we can plan." },
  ],
}
