import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"
import { roundTripFares } from "../helpers"

export const SM_EXT2: Ext = {
  sections: [
    { heading: "Packing list for a six-day Shimla and Manali trip", blocks: [
      table(["Category", "Pack", "Why"], [
        ["Clothing", "Layers, a warm jacket, thermal inner wear in winter, a rain jacket", "Temperatures change quickly with altitude"],
        ["Footwear", "Comfortable walking shoes with grip, light sandals", "Hill paths are uneven and often wet"],
        ["Health", "Motion-sickness tablets, regular medicines, sunscreen, lip balm", "Long drives and strong sun at height"],
        ["Documents", "Photo ID, hotel confirmations, any permits", "Checks can occur on hill roads"],
        ["Tech", "Power bank, charger, offline maps", "Signal drops in valleys"],
        ["Comfort", "A neck pillow, a shawl, snacks, water", "Eight-hour days need small comforts"],
      ], "A starter list; adjust it to the season."),
      p("Pack soft bags, because the boot fills quickly and hotel rooms are small. Keep a day bag in the cabin with the items you will want on the road."),
    ]},
    { heading: "Fare example: what a six-day route costs in distance terms", blocks: [
      p("Take the six-day route described above: about 800 km in total, including local sightseeing. At the published per-kilometer rates, the base distance charge for each class is shown below. This is a yardstick, and your written quote will show the exact route, the daily minimum, the driver allowance and every other line."),
      roundTripFares(400, "Yardstick for an 800 km total route, shown as twice 400 km at the published per-km rate."),
      p("A daily kilometer minimum applies on multi-day trips. If your plan has easy rest days, the minimum may be higher than the actual distance, and the quote explains how it works."),
    ]},
    { heading: "Local rules in Shimla and Manali that affect a cab trip", blocks: [
      ol(
        "**Shimla:** Cars are restricted on the Mall and the Ridge. Your driver drops you at the nearest permitted point.",
        "**Manali:** Local taxi unions limit how outside vehicles can be used for certain tourist points. We explain how this applies on your dates.",
        "**Rohtang and high passes:** Access is regulated and subject to permits and seasonal closures. Check current rules before you plan.",
        "**Parking:** Paid lots near tourist areas are common. Expect small fees.",
        "**Night driving:** Some hill sections have restrictions or are unsafe at night."
      ),
      p("These rules change from year to year, so treat this as a guide rather than a final word. We confirm current arrangements when you book."),
    ]},
  ],
  faqs: [
    { question: "What should I pack for Shimla and Manali in winter?", answer: "Thermal inner wear, a heavy jacket, gloves, a cap, warm socks and shoes with grip. Carry a rain jacket and keep spare layers in the cabin." },
    { question: "Do I need a permit for Rohtang?", answer: "Access to high passes is regulated and seasonal. Check the current rules before planning, and tell us if you want to include it." },
    { question: "Can the cab wait for me at tourist spots?", answer: "Yes. Waiting time is part of the quote, and the driver stays near the parking area." },
  ],
}

export const HIMACHAL_EXT2: Ext = {
  sections: [
    { heading: "A sample nine-day grand loop, day by day", blocks: [
      table(["Day", "Route", "Approximate distance", "Notes"], [
        ["1", "Chandigarh to Shimla", "115 km", "Evening on the Ridge"],
        ["2", "Shimla local, Kufri, Naldehra", "about 80 km", "A relaxed sightseeing day"],
        ["3", "Shimla to Manali", "245 km", "The long mountain day"],
        ["4", "Manali local", "about 60 km", "Hadimba, Old Manali, Solang"],
        ["5", "Manali to Dharamshala", "about 250 km", "A full driving day; start early"],
        ["6", "McLeod Ganj and Bhagsu", "about 40 km", "Tibetan culture and walks"],
        ["7", "Dharamshala to Dalhousie", "about 120 km", "Via Pathankot or the hill road, depending on conditions"],
        ["8", "Khajjiar and Dalhousie", "about 60 km", "A meadow and forest day"],
        ["9", "Dalhousie to Chandigarh", "about 340 km", "A long return; start by six"],
      ], "Approximate distances; the real route depends on the roads and weather."),
      p("The loop is demanding. Several days involve more than six hours of driving, and the whole route is about 1,250 km. A comfortable car and a steady driver are essential, and so is flexibility."),
    ]},
    { heading: "Fare example for a Himachal loop", blocks: [
      p("For a plan of around 1,250 km, the base distance charge at the published rates is a yardstick, not a final quote. The table below shows 1,250 km as twice 625 km, so that you can compare the classes."),
      roundTripFares(625, "Yardstick for a 1,250 km total route, shown as twice 625 km at the published per-km rate."),
      p("Driver allowance for eight nights, tolls, parking and state taxes are separate lines. Ask for the written quote, and compare it with the yardstick."),
    ]},
    { heading: "Staying flexible: what to do when plans change", blocks: [
      ol(
        "**Road closed:** Wait for clearance, or reroute with the driver's advice.",
        "**Bad weather:** Shift a sightseeing day, and keep the driving day as planned if the road is clear.",
        "**Someone falls ill:** Stop, rest and reassess. A day's delay is better than a risky push.",
        "**A hotel falls through:** Tell the driver, and he can suggest options nearby.",
        "**You love a place:** Add a night. We recalculate the quote with the extra day."
      ),
      p("A tour by cab is flexible by nature. That is the biggest advantage over a fixed package, and it is worth using."),
    ]},
  ],
  faqs: [
    { question: "Is a nine-day Himachal loop too tiring?", answer: "It involves a lot of driving. Plan rest days, choose a comfortable car and keep a spare day for weather." },
    { question: "Can I add a night in the middle of the trip?", answer: "Yes. Tell us, and we recalculate the quote with the extra day." },
    { question: "What happens if a road is closed?", answer: "The driver advises on waiting or rerouting. We adjust the plan with you, and extra distance is charged at the published rate." },
  ],
}

export const PUNJAB_EXT2: Ext = {
  sections: [
    { heading: "A five-day Punjab circuit, day by day", blocks: [
      table(["Day", "Route", "Approximate distance", "Notes"], [
        ["1", "Chandigarh to Patiala and Sirhind", "about 160 km", "Fort, bazaar and Fatehgarh Sahib"],
        ["2", "Patiala to Ludhiana and Jalandhar", "about 200 km", "A city day with lunch in Ludhiana"],
        ["3", "Jalandhar and Kapurthala to Amritsar", "about 100 km", "Palaces and an evening in Amritsar"],
        ["4", "Amritsar local and Wagah", "about 60 km", "Temple, museum and the border ceremony"],
        ["5", "Amritsar to Anandpur Sahib to Chandigarh", "about 310 km", "A long return with a stop at Anandpur"],
      ], "Approximate distances; your plan may differ."),
      p("This route covers about 830 km and avoids repeating roads. Each day has a clear theme, and nothing requires driving at night."),
    ]},
    { heading: "Fare example for a Punjab circuit", blocks: [
      p("For the circuit above, a yardstick of 830 km is close to 2 times 415 km. The table shows what that distance costs at the published rates. Your written quote will show the exact route, the daily minimum, the driver's allowance and the extras."),
      roundTripFares(415, "Yardstick for an 830 km total route, shown as twice 415 km at the published per-km rate."),
    ]},
    { heading: "Photography, dress and behaviour at religious sites", blocks: [
      p("Respect matters more than any other rule at Punjab's shrines. Dress modestly and cover your head. Remove footwear and wash your feet where facilities exist. Avoid smoking, alcohol and tobacco anywhere near a gurdwara. Keep phones silent, and follow signs about photography. Sit if invited to, and accept prasad with both hands."),
      table(["Do", "Avoid"], [
        ["Cover your head with a scarf or cap", "Entering with uncovered hair"],
        ["Remove shoes and socks", "Wearing footwear inside the premises"],
        ["Speak softly", "Loud talk and selfies at the sanctum"],
        ["Ask before photographing people", "Photographing devotees without permission"],
        ["Accept langar with gratitude", "Wasting food"],
      ], "Respectful practice at gurdwaras."),
    ]},
  ],
  faqs: [
    { question: "Is the five-day Punjab circuit suitable for elders?", answer: "Yes. The roads are flat, the days are moderate and there are many rest stops. Choose a comfortable car and keep the pace relaxed." },
    { question: "Can I skip Jalandhar and Kapurthala?", answer: "Yes. You can shorten the plan to Patiala, Amritsar and Anandpur Sahib in three days." },
    { question: "How do I dress for gurdwaras?", answer: "Modestly, with the head covered and feet bare inside. A scarf or cap is useful, and shoes are left at designated counters." },
  ],
}

export const FAMILY_EXT2: Ext = {
  sections: [
    { heading: "Fare example for a family weekend", blocks: [
      p("Take a typical weekend: Chandigarh to Shimla and back, with a local day. That is about 230 km of road distance plus around 80 km of local driving, so roughly 310 km. At the published rates, the base distance charge for each class is shown below. Your quote will show the daily minimum, allowance and extras on separate lines."),
      roundTripFares(155, "Yardstick for a 310 km total route, shown as twice 155 km at the published per-km rate."),
      p("For a family of five, the Ertiga is often the best value. For a family with elders, the extra rate of the Innova Crysta may be worth the comfort."),
    ]},
    { heading: "Family safety essentials, kept short", blocks: [
      ol(
        "Everyone wears seat belts, in every row.",
        "Children use a suitable child seat or booster.",
        "Never leave children alone in a parked car.",
        "Keep windows locked on the child side, and use child locks on rear doors.",
        "Carry a small first-aid kit, and know where the nearest hospital is on a long trip.",
        "Share the driver's details and your route with someone at home.",
        "Avoid driving at night on hill roads."
      ),
      p("A cab with a professional driver is a safe option, and these small habits make it safer still."),
    ]},
    { heading: "Fun on the road: ideas for a family trip", blocks: [
      p("A family trip is more than the destination. Make the journey part of the experience. Stop at a roadside orchard or a viewpoint. Let children choose a snack stop. Play a song game or a number plate game. Take photographs together at each stop. Keep a small notebook to record the day's highlights, and let each family member add a line."),
      p("A driver who is friendly and unhurried helps. Many of our drivers know good places for tea, local food and quiet viewpoints, and they are happy to suggest them if you ask."),
    ]},
  ],
  faqs: [
    { question: "What is a good family weekend near Chandigarh?", answer: "Kasauli and Shimla are the most popular. Chail, Mashobra and Dharampur are quieter options." },
    { question: "Can the driver suggest places for children?", answer: "Yes. Ask him for parks, playgrounds and clean restaurants on the route." },
    { question: "How should I seat a child who gets car sick?", answer: "In the front or the middle row, near a window, with the driver asked to avoid sharp braking." },
  ],
}

export const CORPORATE_EXT2: Ext = {
  sections: [
    { heading: "Fare example for a business day trip to Delhi", blocks: [
      p("A one-day business trip from Chandigarh to Delhi is among the most common corporate bookings. The published Delhi fares apply: for a sedan, ₹3,000 one-way and ₹5,500 round trip. The table shows how other classes compare on the same distance."),
      roundTripFares(250, "Reference round trip for 250 km each way, shown for every class at the published per-km rate."),
      p("A same-day round trip involves long hours. If your meetings run into the evening, consider an overnight stay and a return in the morning."),
    ]},
    { heading: "Planning a team outing from the office", blocks: [
      p("Team outings need more thought than they appear to. The aim is a relaxed day, and the logistics should disappear into the background."),
      ol(
        "**Pick the destination.** Kasauli, Sukhna Lake, Morni Hills or a heritage day in Patiala are popular.",
        "**Choose the vehicle.** A Tempo Traveller for ten to twelve, or two Ertigas for a group of eight to ten.",
        "**Fix the time.** An early start avoids traffic, and a clear return time helps everyone plan.",
        "**Share the plan.** Send the route, the stops and the contact number to all participants.",
        "**Appoint a coordinator.** One person handles questions and the headcount.",
        "**Keep a buffer.** A late lunch or a slow road should not break the schedule."
      ),
      p("See our [Chandigarh sightseeing taxi](/chandigarh-sightseeing-taxi) and [Chandigarh to Kasauli](/chandigarh-to-kasauli-cab-service) pages for outing ideas."),
    ]},
  ],
  faqs: [
    { question: "Is a same-day Delhi trip practical for business?", answer: "It is possible, with an early start and a late return. For meetings that may run long, an overnight stay is more comfortable." },
    { question: "Can I book the same driver for repeated trips?", answer: "Ask us. We try to assign familiar drivers where we can, but we cannot guarantee it for every date." },
    { question: "Can a cab wait outside a factory or campus?", answer: "Yes, subject to entry rules. Share the address and any gate procedures in advance." },
  ],
}

export const WEDDING_EXT2: Ext = {
  sections: [
    { heading: "Fare example for a wedding party travelling to Jaipur", blocks: [
      p("Suppose a family of twelve travels from Chandigarh to Jaipur for a wedding, a distance of about 540 km each way. The table shows the base distance charge at the published rates for a round trip. The rest of the quote includes driver allowance, tolls, parking and state taxes."),
      roundTripFares(540, "Reference round trip for 540 km each way, shown for every class at the published per-km rate."),
      p("For a group of twelve, one Tempo Traveller is often more economical than several smaller cars. It also keeps the family together on a long highway day."),
    ]},
    { heading: "Common wedding transport mistakes, and how to avoid them", blocks: [
      ol(
        "**Booking too late.** Peak dates fill up. Book as soon as your dates are fixed.",
        "**Ignoring buffers.** Flights are delayed, and rituals run long. Keep a spare vehicle or time.",
        "**No coordinator.** Without one person, calls multiply and mistakes follow.",
        "**Unclear pickup points.** Guests wait at the wrong gate. Name a clear meeting spot.",
        "**Forgetting late-night returns.** Plan vehicles for the end of the event, not just the start.",
        "**Overloading cars.** Keep to the seating capacity for safety and comfort."
      ),
      p("A short written plan, shared with the driver and the coordinator, prevents most of these problems."),
    ]},
    { heading: "Guest comfort: small touches that matter", blocks: [
      p("Guests remember the small things. Ask drivers to keep water bottles in the car if you wish to provide them. Let elders sit in the front. Keep a map or a note with the venue address in the glove box. Share the driver's number with guests, so that they can call directly. And remember to thank the driver, who often works long hours during wedding week."),
    ]},
  ],
  faqs: [
    { question: "Can I share the driver's phone number with guests?", answer: "Yes. We share the driver's details with you, and you may share them with guests who travel in that vehicle." },
    { question: "What if a guest's flight is delayed?", answer: "The driver tracks flights and waits, with waiting charges shown in the quote. A buffer in the plan helps." },
    { question: "Can you arrange vehicles for the morning after the wedding?", answer: "Yes. Departures to the airport and station are a common part of the plan. Share the schedule early." },
  ],
}
