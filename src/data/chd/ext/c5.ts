import { p, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"

export const ERTIGA_EXT3: Ext = {
  sections: [
    { heading: "Ertiga etiquette: small habits that make a family trip smoother", blocks: [
      p("A six-seater makes everyone's habits visible. Agree on a few ground rules before you leave, and the trip tends to go well."),
      ol(
        "Decide the seating once, and keep it for the day, apart from planned rotations.",
        "Keep the middle row's armrest and cup space free for the elders.",
        "Use headphones for videos and music, so that the driver can concentrate.",
        "Avoid eating strong-smelling food inside the car; take food breaks outside.",
        "Keep wrappers in a bag, and hand them over at the next stop.",
        "Tell the driver early if you need a halt, rather than at the last moment."
      ),
      p("A clean, calm cabin is also a safer cabin. The driver notices when the car is relaxed, and drives accordingly."),
      table(["Habit", "Why it helps"], [["One seating plan", "No confusion at every stop"], ["Headphones", "Less distraction for the driver"], ["Waste bag", "A clean car at the end of the day"], ["Early stop requests", "Safer places to halt"]], "Simple practices that work on every trip."),
    ]},
  ],
  faqs: [{ question: "Can I eat inside the Ertiga?", answer: "Light snacks are fine. For full meals, stop at a restaurant, so that the car stays clean and the driver can rest too." }],
}

export const CRYSTA_EXT3: Ext = {
  sections: [
    { heading: "Preparing elders and children for a Crysta journey", blocks: [
      p("A little preparation before the trip makes the ride easier for the two groups who need it most. For elders, confirm medicines, keep a list of doctors' contacts and carry any support items such as a cane or a cushion. For children, plan entertainment, bring a favourite blanket and keep a spare set of clothes within reach."),
      table(["Group", "Pack in the day bag", "Plan for the trip"], [
        ["Elders", "Medicines, spectacles, a shawl, a water bottle", "Shorter driving days and regular halts"],
        ["Children", "Snacks, wipes, a change of clothes, a toy", "A break every one to two hours"],
        ["Everyone", "Phone chargers, a power bank, tissues", "A shared plan for meals and stops"],
      ], "A practical packing guide; adjust it to your family."),
      p("The Crysta's cabin is spacious enough for these items, but they must be reachable. A day bag at each row, rather than one in the boot, makes the difference."),
    ]},
  ],
  faqs: [{ question: "Can I book a Crysta with an English-speaking or Hindi-speaking driver?", answer: "Drivers speak Hindi and Punjabi, and many can manage basic English. Tell us your preference, and we note it with the booking." }],
}

export const HYCROSS_EXT3: Ext = {
  sections: [
    { heading: "What we promise about a Hycross, and what we do not", blocks: [
      p("Honest expectations make a better trip, so here is a plain statement of what a Hycross request means with us."),
      table(["We promise", "We do not promise"], [
        ["To check availability for your date and tell you quickly", "That a Hycross will be free on every date"],
        ["To confirm the rate before you pay the advance", "A fixed published rate for the Hycross"],
        ["To offer the Crysta if the Hycross is not free", "That the Crysta will feel the same"],
        ["A driver who is punctual and courteous", "Decoration, special fittings or event services"],
        ["To share the driver's name, number and car plate before the trip", "A particular colour or model year"],
      ], "A clear description of the on-request arrangement."),
      p("This approach keeps the Hycross honest. If a car is free, you get it. If it is not, you hear that early, and you still have a good alternative."),
    ]},
    { heading: "Hycross trips worth planning early", blocks: [
      ol(
        "A wedding week with several arrivals and departures.",
        "A senior guest's visit, with a fixed itinerary.",
        "A family trip to Jaipur or Delhi during a festival week.",
        "A long highway day for a group who value a quiet cabin.",
        "A multi-day tour with elders, where comfort is the priority."
      ),
      p("For each of these, an early request gives us time to look for a free car and to offer a sensible backup."),
    ]},
  ],
  faqs: [{ question: "How do I know the exact Hycross model I will get?", answer: "We confirm the vehicle when your request is accepted. Share any preference in your request, and we tell you what is possible." }],
}

export const TEMPO_EXT3: Ext = {
  sections: [
    { heading: "Costs beyond the per-kilometer rate for a group trip", blocks: [
      p("Group trips involve a few costs that people forget to budget for. The per-kilometer rate covers the vehicle's distance. Other items appear on separate lines, and a clear budget avoids surprises."),
      table(["Item", "How it is handled"], [
        ["Driver allowance", "A daily amount for nights away, shown on its own line"],
        ["Tolls", "At current rates on your route"],
        ["Parking", "At tourist spots, temples and hotels"],
        ["State taxes", "Where a border is crossed"],
        ["Waiting time", "If the vehicle waits for long at a stop"],
        ["Night charge", "For very late driving, shown in advance"],
        ["Meals and rooms", "Not part of our fare; you pay directly"],
      ], "A checklist of costs to expect; the written quote shows the exact lines."),
      p("Add a small contingency for parking and small purchases. A group trip runs smoother when someone holds a shared kitty for small expenses."),
    ]},
    { heading: "Booking a Tempo Traveller: a checklist for the organiser", blocks: [
      ol(
        "Confirm the headcount, with children counted.",
        "List the bags and special items.",
        "Fix the pickup point and time, with a grace period.",
        "Decide the route, stops and overnight places.",
        "Share the contact number of the group leader.",
        "Pay the 15% advance to confirm.",
        "Reconfirm with us two days before the trip."
      ),
    ]},
  ],
  faqs: [{ question: "Who should be the contact person on a group booking?", answer: "One organiser who can answer questions about the schedule and the headcount. We share the driver's details with that person and with anyone else you name." }],
}
