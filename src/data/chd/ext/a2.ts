import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"
import { roundTripFares } from "../helpers"

export const A_EXT2: Record<string, Ext> = {
  "local-taxi-service-in-chandigarh": { sections: [
    { heading: "Local taxi for shopping days, weddings and festivals", blocks: [
      p("Shopping in Chandigarh spreads across markets in different sectors. Sector 17 is the main plaza, Sector 22 and 35 have busy clothing and electronics markets, and Elante Mall in the Industrial Area draws large crowds at weekends. A local taxi that waits while you shop saves repeated parking and carrying. During wedding and festival seasons, markets are crowded, and a driver who knows the back lanes saves time."),
      table(["Occasion", "Local taxi advantage", "Planning note"], [
        ["Wedding shopping", "Boot space for large purchases", "Start early; markets are less crowded"],
        ["Diwali and Karwa Chauth", "Avoids parking hunts", "Expect heavy traffic near Sector 17 and Sector 22"],
        ["Lohri and Baisakhi", "Handles late returns", "Roads can be busy in the evening"],
        ["Weekend mall visit", "Drop-off near the entrance", "Elante is busy on weekends"],
      ], "General planning notes; conditions vary."),
    ]},
  ], faqs: [{ question: "Can the taxi wait while I shop?", answer: "Yes. Waiting time is part of the quote, so tell us how long you expect to stay." }, { question: "Which markets are busiest?", answer: "Sector 17, Sector 22 and Sector 35 are busy, especially around festivals and weekends." }] },

  "chandigarh-airport-taxi-service": { sections: [
    { heading: "Airport pickups by traveler type", blocks: [
      table(["Traveler", "What matters most", "Suggested approach"], [
        ["Business guest", "Punctuality and privacy", "A sedan or Innova Crysta, with a name board"],
        ["Family with children", "Space and patience", "An Ertiga, with a car seat if needed"],
        ["Elderly parents", "Easy entry and a gentle pace", "An Innova Crysta and a patient driver"],
        ["Student with luggage", "Boot space and a fair price", "A sedan or an Ertiga"],
        ["Large group", "One vehicle for all", "A Tempo Traveller"],
        ["Tourist heading to the hills", "A comfortable long drive", "An Innova Crysta, with a stop for lunch"],
      ], "A guide to choosing; the booking confirms the details."),
      p("Tell us who is travelling, and we match the car and the driver to them."),
    ]},
    { heading: "Common airport booking mistakes and how to avoid them", blocks: [
      ol(
        "**Giving the wrong terminal or date.** Double-check the flight date and the arrival time.",
        "**Not sharing a phone number.** The driver cannot find you without one.",
        "**Leaving no buffer for departures.** Allow time for traffic and check-in.",
        "**Forgetting luggage.** A sedan cannot take five large bags.",
        "**Not mentioning a child seat.** Tell us in advance.",
        "**Missing a message.** Save the driver's number, and check your phone on landing."
      ),
      p("A few minutes of care at booking saves a stressful moment at arrivals."),
    ]},
  ], faqs: [{ question: "Do you provide child seats for airport rides?", answer: "Tell us when you book, and we plan it. You can also bring your own." }] },

  "outstation-cab-from-chandigarh": { sections: [
    { heading: "Outstation cab for different purposes: what changes", blocks: [
      table(["Purpose", "What matters", "Our suggestion"], [
        ["Pilgrimage", "Comfort, patience, waiting time", "Ertiga or Innova Crysta; plan darshan timings"],
        ["Holiday", "Flexibility and comfort", "Innova Crysta for hills, sedan for plains"],
        ["Business", "Punctuality and privacy", "Sedan or Innova Crysta; share meeting times"],
        ["Wedding", "Capacity and timing", "Tempo Traveller or a mix of cars"],
        ["Medical trip", "Comfort and steady driving", "Innova Crysta; avoid hill roads at night"],
        ["Education move", "Luggage space", "Ertiga or Innova Crysta"],
      ], "A guide to choosing; share your purpose, and we advise."),
    ]},
    { heading: "Planning around festivals, exams and peak seasons", blocks: [
      p("Outstation demand rises sharply around festivals, school holidays and the wedding season. Hill roads see heavy traffic in May and June, and pilgrimage towns fill during religious events. Book early, and be flexible with the dates if you can. If your trip falls near a major festival, tell us, because roads, hotels and parking can all be affected."),
      ol(
        "Check festival and exam dates before fixing travel.",
        "Book the car and the hotel together.",
        "Leave earlier than you think you need.",
        "Keep a spare day for delays.",
        "Carry a printed copy of your booking details."
      ),
    ]},
    { heading: "Return planning: avoiding the evening rush", blocks: [
      p("The return leg is where many outstation trips lose time. Leaving a hill station on a Sunday afternoon means joining a long line of cars. Starting in the early morning or after dinner avoids the worst. Leaving a pilgrim town on a festival day can mean hours of queues. A driver who knows the route will suggest the best time, and your flexibility helps."),
    ]},
  ], faqs: [{ question: "How early should I book for the wedding season?", answer: "As early as your dates are fixed. Weekends in the cooler months fill first." }] },

  "one-way-taxi-service-in-chandigarh": { sections: [
    { heading: "One-way routes by distance band", blocks: [
      table(["Band", "Example drops", "Typical time", "Planning note"], [
        ["Under 100 km", "Kasauli, Patiala, Ludhiana", "1.5 to 2.5 hours", "Easy to arrange on most dates"],
        ["100 to 200 km", "Shimla, Dehradun, Anandpur Sahib", "3 to 5 hours", "Depends on the date"],
        ["200 to 300 km", "Delhi, Amritsar, Haridwar", "4.5 to 6 hours", "Delhi has published fares"],
        ["Over 300 km", "Manali, Dalhousie, Jaipur", "8 hours or more", "Often quoted on request"],
      ], "Approximate; availability and fares depend on the date."),
    ]},
    { heading: "A checklist for the day of a one-way drop", blocks: [
      ol(
        "Confirm the pickup time and the address the evening before.",
        "Keep the driver's number and the car plate saved.",
        "Load heavy bags first, soft bags last.",
        "Keep documents and valuables with you.",
        "Confirm the drop address before the car starts.",
        "Check the car on arrival, and take your bags with you.",
        "Pay any extras as per the quote, and thank the driver."
      ),
      p("If anything is unclear, call us before you leave, not after you reach."),
    ]},
    { heading: "Cost awareness: what a one-way fare includes", blocks: [
      p("A one-way fare covers the car and the driver for the distance. Tolls, parking and any state tax may appear on separate lines. If your drop is outside the usual area, the quote may carry a supplement. If the driver has to wait, a waiting charge may apply. Ask for the full picture before paying the advance."),
      table(["Line", "Usually included?"], [
        ["Base distance charge", "Yes"],
        ["Driver allowance (one-way, same day)", "Often folded into the base; shown in the quote"],
        ["Tolls", "Separate line at current rates"],
        ["Parking", "On the spot or as agreed"],
        ["State tax", "Where applicable"],
        ["Waiting", "If the car waits beyond the allowed time"],
      ], "A general guide; the written quote confirms the details."),
    ]},
  ], faqs: [{ question: "Is waiting time charged on a one-way drop?", answer: "A short loading time is fine. Long waits may be charged, and the quote shows how." }, { question: "Can a one-way drop have a stop on the way?", answer: "Yes. Tell us in advance, and the quote includes the extra distance and time." }] },

  "round-trip-taxi-from-chandigarh": { sections: [
    { heading: "Round trip for students, patients and families", blocks: [
      p("Round trips are not only for holidays. A student may travel to a university for an admission visit and return the same day. A patient may need a car to visit a hospital in another city and come back. A family may attend a ceremony and return the next morning. Each of these has its own rhythm, and the car and driver should fit it."),
      table(["Need", "What to share", "Car suggestion"], [
        ["Admission or exam visit", "Reporting time, address, return time", "Sedan"],
        ["Hospital visit", "Appointment time, patient's needs", "Innova Crysta or sedan"],
        ["Family ceremony", "Venue, duration, number of people", "Ertiga or Tempo Traveller"],
        ["Pilgrimage", "Darshan times, stops", "Ertiga or Innova Crysta"],
      ], "A guide to sharing details; the quote follows."),
    ]},
    { heading: "Waiting time and rest days on a round trip", blocks: [
      p("On a round trip, the car waits while you attend an event, rest at a hotel or explore. Waiting time is part of the plan, and the quote explains how it is charged. For a same-day trip, waiting beyond a certain number of hours may carry a charge. For a multi-day trip, the daily minimum and the driver's allowance cover the days when the car stays parked."),
      ol(
        "Ask how waiting is counted on a same-day trip.",
        "Ask whether the daily minimum applies on rest days.",
        "Tell the driver where to wait and how to reach you.",
        "Plan a meal break for the driver as well.",
        "Agree on the time for the return before you go in."
      ),
    ]},
  ], faqs: [{ question: "Does the car stay with us on rest days?", answer: "Yes. On a multi-day round trip, the car and driver stay, and the daily minimum and allowance apply as shown in the quote." }] },

  "chandigarh-sightseeing-taxi": { sections: [
    { heading: "A three-day sightseeing plan for Chandigarh and nearby", blocks: [
      table(["Day", "Plan", "Notes"], [
        ["1", "Rock Garden, Sukhna Lake, Rose Garden, Sector 17", "The city's classic loop"],
        ["2", "Capitol Complex (if permitted), museums, Leisure Valley, Elante Mall", "Architecture and culture"],
        ["3", "Morni Hills or Pinjore Gardens, or a day in Patiala", "A short escape"],
      ], "A sample plan; adjust it to your interests."),
      p("A three-day plan gives the city enough time without hurry. See our [Chandigarh to Kasauli cab service](/chandigarh-to-kasauli-cab-service) page if you want a hill day instead."),
    ]},
    { heading: "Local food guide for a sightseeing day", blocks: [
      p("A sightseeing day in Chandigarh includes meals, and the city has a range. Sector 17 and Sector 8 have restaurants for every budget. Sector 22 and 35 offer street food and sweet shops. For a classic Punjabi meal, look for dhabas on the outskirts. Ask your driver for his favourite, because he usually knows the cleanest and busiest spots."),
      table(["Meal", "Where to ask the driver to stop", "Good for"], [
        ["Breakfast", "A family restaurant near Sector 17", "Parathas, poori and tea"],
        ["Lunch", "A restaurant in Sector 35 or Elante", "A wide menu and air conditioning"],
        ["Evening snack", "A market stall in Sector 22", "Chaat and sweets"],
        ["Dinner", "A dhaba on the Zirakpur road", "Dal, tandoori roti and lassi"],
      ], "General suggestions; menus vary."),
    ]},
  ], faqs: [{ question: "Can the driver suggest places to eat?", answer: "Yes. Tell him your diet and budget, and he will suggest clean and popular places." }] },

  "chandigarh-railway-station-taxi": { sections: [
    { heading: "Station pickup by train type", blocks: [
      table(["Train type", "Arrival pattern", "Planning note"], [
        ["Shatabdi and express trains", "Usually on time, sometimes early", "Driver arrives before the scheduled time"],
        ["Overnight trains", "Early-morning arrival", "Confirm the time the night before"],
        ["Late-running trains", "Delays of an hour or more", "Share your PNR, and we track the train"],
        ["Kalka and hill trains", "Slow and scenic", "Plan a transfer at the destination"],
      ], "General patterns; the driver adjusts to the actual arrival."),
      p("Tell us your train number and date, and we plan around the schedule."),
    ]},
    { heading: "Solo travelers, women and night arrivals: practical safety", blocks: [
      ol(
        "Share the driver's name, number and car plate with someone at home.",
        "Verify the car plate against the details we send.",
        "Sit in the back seat if you prefer more space.",
        "Keep your phone charged and your location shared.",
        "Do not accept rides from strangers at the station.",
        "Tell us if you want a driver who will wait until you enter your door."
      ),
      p("A pre-booked cab is generally the safer choice at night, because you know the driver and the vehicle before you travel."),
    ]},
  ], faqs: [{ question: "Do you track train delays?", answer: "Share your train number and date, and we track the schedule to adjust the pickup." }] },

  "chandigarh-tricity-cab-service": { sections: [
    { heading: "Tricity trips by purpose: a quick guide", blocks: [
      table(["Purpose", "Typical route", "Planning note"], [
        ["Airport run", "Chandigarh or Panchkula to Mohali airport", "Allow extra time in peak hours"],
        ["Office commute", "Mohali IT City to Chandigarh", "Avoid peak at shift change"],
        ["Hospital visit", "Panchkula or Mohali to PGIMER", "Plan around visiting hours"],
        ["Shopping", "Mohali or Panchkula to Sector 17 or Elante", "Weekend traffic is heavy"],
        ["Dining out", "Between sectors and phases", "Late returns need a plan"],
        ["School and college", "Residential sectors to campuses", "Agree on fixed pickup times"],
      ], "General patterns; conditions change."),
    ]},
    { heading: "Hourly tricity packages: how to use them well", blocks: [
      p("An hourly package suits a day of errands across the three cities. Ask for a package that matches your plan, such as four hours or eight hours, and share the number of kilometers you expect. If you exceed the package, extra time or distance is charged as shown in the quote. A clear plan at the start keeps the costs predictable."),
      ol(
        "Share the full list of stops.",
        "Choose a package slightly longer than you expect.",
        "Agree on the rate for extra hours.",
        "Keep the driver informed of any delay.",
        "Check the final distance at the end."
      ),
    ]},
  ], faqs: [{ question: "Can I switch between cities within an hourly package?", answer: "Yes. A package covers movement across the tricity within the agreed hours and kilometers." }] },
}
