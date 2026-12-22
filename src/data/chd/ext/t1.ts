import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"

export const T1: Record<string, Ext> = {
  "outstation-cab-from-chandigarh": { sections: [
    { heading: "What makes a good outstation driver", blocks: [
      p("A long trip depends on the person behind the wheel. A good outstation driver knows the highway, anticipates traffic, keeps a steady speed and communicates calmly. He does not rush, does not drive tired and tells you honestly when a stop is needed. Ask for these qualities when you book, and tell us if anything falls short on the trip."),
    ]},
  ], faqs: [] },

  "one-way-taxi-service-in-chandigarh": { sections: [
    { heading: "One-way drops for events: weddings, exams and interviews", blocks: [
      p("One-way drops are common for events that end in another city. A guest might travel to a wedding in Delhi and return by train. A candidate might attend an interview in Dehradun and stay with relatives. A student might report to a college and not come back until the term ends. In each case, the one-way format saves the cost of a return the traveler does not need."),
      table(["Event", "Why one-way fits", "Share with us"], [
        ["Wedding in another city", "Return plans differ among guests", "Venue, date, number of guests"],
        ["Exam or interview", "The return depends on the result or a stay", "Reporting time, address"],
        ["College admission", "Return is later or by another route", "Number of bags, hostel gate"],
        ["Job relocation", "A single trip with belongings", "List of items, drop address"],
      ], "A guide to sharing details; the quote follows."),
      p("Arrive with a plan for the return, so that you do not have to hunt for transport at the other end."),
    ]},
  ], faqs: [] },

  "round-trip-taxi-from-chandigarh": { sections: [
    { heading: "Round trip cost control: five habits that work", blocks: [
      ol(
        "**Decide the loop before you book.** A clear route avoids detours and surprise kilometers.",
        "**Share the stops honestly.** The quote is only as good as the plan.",
        "**Pick the right car size.** A larger car costs more per kilometer; a smaller one can be cramped.",
        "**Combine nearby places.** One longer trip is cheaper than two short ones.",
        "**Read the quote fully.** Allowance, tolls and taxes decide the final amount."
      ),
      p("These habits are simple, and they make a visible difference to the total."),
      table(["Habit", "Effect on the trip"], [
        ["A clear loop", "Fewer extra kilometers"],
        ["Honest stops", "A more accurate quote"],
        ["The right car", "Better comfort per rupee"],
        ["Combining places", "Lower cost per sight"],
        ["Reading the quote", "No surprises at the end"],
      ], "Practical effects of good planning."),
    ]},
  ], faqs: [] },

  "chandigarh-sightseeing-taxi": { sections: [
    { heading: "Sightseeing for visitors with limited time: a four-hour plan", blocks: [
      p("If you have only four hours, such as between a morning meeting and an evening flight, a short route works well. Start at the Rock Garden, which takes about 90 minutes. Continue to Sukhna Lake for a walk of 30 to 40 minutes. End with a stroll and a cup of tea in Sector 17. The driver keeps the car close, so that you lose no time in parking."),
      table(["Time", "Stop", "Duration"], [
        ["0:00", "Rock Garden", "About 90 minutes"],
        ["1:45", "Sukhna Lake", "About 40 minutes"],
        ["2:30", "Rose Garden or a museum", "About 45 minutes"],
        ["3:15", "Sector 17 plaza", "About 45 minutes"],
      ], "A sample four-hour plan; adjust it to your day."),
    ]},
  ], faqs: [] },

  "chandigarh-railway-station-taxi": { sections: [
    { heading: "A station taxi for students and first-time travelers", blocks: [
      p("Students arriving in a new city, often with heavy bags and no local contact, benefit from a pre-booked taxi. The driver meets them, takes them to a hostel or a rented room and helps with the bags. For parents sending a child, it brings peace of mind, because they get the driver's details in advance. If the student arrives at night, the cab is the safer option."),
      ol(
        "Share the student's name and number with us.",
        "Tell us the train, the coach and the arrival time.",
        "Share the hostel or room address and any gate rules.",
        "Send the driver's details to the parent as well.",
        "Ask the driver to wait until the student is inside."
      ),
    ]},
  ], faqs: [] },

  "chandigarh-tricity-cab-service": { sections: [
    { heading: "Tricity weekend ideas by cab", blocks: [
      table(["Idea", "Where", "Good for"], [
        ["A lake evening", "Sukhna Lake, Chandigarh", "A walk and a snack"],
        ["A garden morning", "Rose Garden or Zakir Hussain Rose Garden", "Flowers in season"],
        ["A shopping afternoon", "Elante Mall or Sector 17", "Families and friends"],
        ["A cricket match", "PCA Stadium, Mohali", "Sports fans, with a plan for traffic"],
        ["A hill walk", "Morni Hills near Panchkula", "A nature outing"],
        ["A temple visit", "Mansa Devi complex, Panchkula", "A quiet morning"],
      ], "General ideas; opening hours and rules vary."),
      p("A cab with a driver lets you chain two or three of these in one day without hunting for parking."),
    ]},
  ], faqs: [] },

  "ertiga-on-rent-in-chandigarh": { sections: [], faqs: [{ question: "Can an Ertiga be booked for a day in Chandigarh?", answer: "Yes. A local rental by the day is available, and the quote shows the hours and kilometers included." }] },
  "innova-crysta-on-rent-in-chandigarh": { sections: [], faqs: [{ question: "Can I book a Crysta for a single day in the city?", answer: "Yes. A local day rental is available, and the quote shows what is included." }] },
  "innova-hycross-on-rent-in-chandigarh": { sections: [
    { heading: "Hycross for a business day in the tricity", blocks: [
      p("A Hycross suits a day of meetings across Chandigarh, Mohali and Panchkula. The cabin is quiet enough for phone calls, and the seats are comfortable for long stretches. Share the schedule, the addresses and the guest's preferences, and we confirm availability. If the car is free, the driver keeps to your timetable and waits near each venue."),
      table(["Item", "What to share"], [
        ["Schedule", "Times and addresses for every meeting"],
        ["Guest", "Name, number and any preferences"],
        ["Duration", "Half day or full day"],
        ["Special needs", "Quiet cabin, a name board or a particular route"],
      ], "A guide to sharing details; availability decides the final plan."),
    ]},
    { heading: "Why we keep the Hycross on request", blocks: [
      p("Keeping a vehicle on request lets us avoid overpromising. A premium car is only useful if it is available when you need it, and a published rate that we cannot honour helps no one. By asking for your date first, we tell you the truth, and we give you a good alternative if needed."),
    ]},
  ], faqs: [] },
  "tempo-traveller-on-rent-in-chandigarh": { sections: [
    { heading: "Tempo Traveller for a school or college trip: what to plan", blocks: [
      ol(
        "Share the headcount, including teachers and helpers.",
        "Share the route, the stops and the timings.",
        "Share any health needs or medicines for students.",
        "Appoint one teacher as the contact person.",
        "Agree on a lost-item process and a headcount at every stop.",
        "Keep a list of emergency numbers."
      ),
      p("A trip with students needs a calm, careful driver. Tell us about the group, and we assign a driver who is used to such trips."),
    ]},
  ], faqs: [] },

  "chandigarh-to-shimla-manali-tour-package": { sections: [
    { heading: "When to book the Shimla Manali route", blocks: [
      p("Peak dates, such as May and June, school holidays and the New Year, fill quickly. Book at least three to four weeks ahead for those periods. For quieter months, a week or two is usually enough. If you are flexible with dates, ask us about nearby days, because prices and availability can differ."),
    ]},
  ], faqs: [] },
  "chandigarh-to-himachal-taxi-tour": { sections: [
    { heading: "Himachal road etiquette for visitors", blocks: [
      ol(
        "Give way to uphill traffic on narrow roads.",
        "Avoid honking at blind bends unless needed; use short, gentle horn signals.",
        "Do not litter, and carry waste to the next dustbin.",
        "Do not feed wildlife.",
        "Respect local customs, temples and village rules.",
        "Keep the volume down in quiet towns and near monasteries.",
        "Support local shops, and bargain politely."
      ),
      p("Himachal's beauty depends on how visitors behave. A few habits make the roads, the towns and the valleys better for everyone."),
    ]},
    { heading: "Staying connected: mobile coverage and offline maps", blocks: [
      p("Mobile coverage in the hills is patchy. Some valleys have no signal for long stretches, and data speeds drop. Download offline maps and save key phone numbers before you travel. Share your itinerary with someone at home, and agree on times to check in. Carry a power bank, because charging points can be unreliable in remote areas."),
      table(["Item", "Why"], [
        ["Offline maps", "Navigation without a signal"],
        ["Saved phone numbers", "Access to the driver and hotels"],
        ["Power bank", "Phones drain quickly in the cold"],
        ["A paper copy of bookings", "A backup if the phone fails"],
      ], "A practical guide for the hills."),
    ]},
  ], faqs: [] },
  "chandigarh-to-punjab-taxi-tour": { sections: [
    { heading: "Planning a Punjab tour around your interests", blocks: [
      table(["Interest", "Suggested stops", "Notes"], [
        ["Sikh history", "Anandpur Sahib, Fatehgarh Sahib, Amritsar", "Dress modestly, and plan time at each"],
        ["Royal heritage", "Patiala, Kapurthala", "Forts, palaces and bazaars"],
        ["Food", "Amritsar, Ludhiana, roadside dhabas", "Pace your meals"],
        ["Partition history", "Amritsar Partition Museum, Wagah", "A reflective day"],
        ["Rural Punjab", "Villages near Ludhiana or Jalandhar", "Ask the driver for a safe stop"],
      ], "A guide to choosing stops."),
    ]},
  ], faqs: [] },
  "family-tour-cab-in-chandigarh": { sections: [
    { heading: "Quiet family trips: Chail, Mashobra and Morni", blocks: [
      p("Not every family wants the busiest hill stations. Chail, with its cricket ground and forests, is a calmer option. Mashobra, near Shimla, has wooded walks and a few quiet stays. Morni Hills, closer to Chandigarh, is a short drive with a small lake and views. A cab with a driver lets you reach these without worrying about parking or schedules."),
      table(["Place", "Approximate distance from Chandigarh", "Good for"], [
        ["Morni Hills", "about 40 km", "A half-day or day trip"],
        ["Kasauli", "about 60 km", "A quiet weekend"],
        ["Chail", "about 110 km", "Forest walks and a calm stay"],
        ["Mashobra", "about 125 km", "Nature, near Shimla"],
      ], "Approximate distances."),
    ]},
  ], faqs: [] },
  "corporate-taxi-service-in-chandigarh": { sections: [
    { heading: "Conference and event transport in the tricity", blocks: [
      p("Conferences bring delegates who arrive from several places and need to move between the airport, hotels and the venue. A good plan groups the arrivals, assigns vehicles and posts a clear schedule. A coordinator at the venue holds the master list, and drivers get a copy. On the day, shuttles run at fixed times, and delegates know where to board."),
      ol(
        "Collect arrival details from delegates in a single sheet.",
        "Group arrivals into windows of 45 to 60 minutes.",
        "Assign vehicles by group size.",
        "Share the schedule with drivers and delegates.",
        "Appoint a coordinator for the day."
      ),
    ]},
  ], faqs: [] },
  "wedding-car-rental-in-chandigarh": { sections: [
    { heading: "Wedding transport for guests with special needs", blocks: [
      p("Some guests need extra care, such as elders with limited mobility, pregnant women or guests with a disability. Tell us in advance, so that we assign a vehicle with easy entry and a driver who will help. Plan the seating, and keep the aisle clear. Allow extra time for boarding and alighting. Small details like these are noticed and appreciated."),
      table(["Need", "What we can do"], [
        ["Limited mobility", "Assign a higher-seat vehicle such as an Innova Crysta"],
        ["Wheelchair", "Plan the boot space for a folding chair"],
        ["Pregnancy", "A gentle pace and a comfortable seat"],
        ["Young children", "Space for a car seat; a calm driver"],
        ["Elders", "Front or middle row seating; short walks at drop points"],
      ], "A guide to planning; share the details, and we advise."),
    ]},
    { heading: "Wedding timeline checklist for transport", blocks: [
      ol(
        "Three weeks before: share dates, venues and guest numbers.",
        "Two weeks before: confirm vehicles and the pickup list.",
        "One week before: share final flight and train details.",
        "Two days before: reconfirm with the driver and the coordinator.",
        "On the day: keep phones on, and keep a spare vehicle if possible.",
        "After the event: settle extras and share feedback."
      ),
    ]},
  ], faqs: [] },
}
