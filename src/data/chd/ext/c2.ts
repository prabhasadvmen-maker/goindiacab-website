import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"
import { roundTripFares } from "../helpers"

export const ERTIGA_EXT: Ext = {
  sections: [
    { heading: "Seating layout: who sits where in an Ertiga", blocks: [
      p("An Ertiga has three rows, and the way you fill them decides how comfortable the trip is. The front row holds the driver and one passenger. The middle row is the best seat for adults, and it seats two or three. The last row is smaller and suits children or short adults, with limited legroom and a slightly bouncier ride."),
      table(["Group", "Suggested seating", "Comfort", "Luggage"], [
        ["Four adults", "Two in front row and middle row, last row folded", "Excellent", "Large boot"],
        ["Five adults", "One in front, three in middle, one in last row", "Good", "Medium boot"],
        ["Six adults", "One in front, two or three in middle, two in last row", "Tight for long trips", "Small boot; use a roof carrier or soft bags"],
        ["Four adults and two children", "Children in the last row", "Very good", "Medium boot"],
      ], "A guide based on typical layouts; the exact car may vary."),
      p("For a family of six, the Ertiga works best on trips up to four or five hours. For longer drives with six adults, an Innova Crysta or a Tempo Traveller is more comfortable."),
    ]},
    { heading: "Ertiga fares across popular distances", blocks: [
      p("The Ertiga rate is ₹14 per km. The table shows the indicative base distance charge for several common round trips. Each figure is twice the one-way distance multiplied by ₹14."),
      table(["One-way distance", "Round trip kilometers", "Base charge at ₹14 per km", "Typical destination"], [
        ["60 km", "120 km", "₹1,680", "Kasauli"],
        ["115 km", "230 km", "₹3,220", "Shimla"],
        ["210 km", "420 km", "₹5,880", "Haridwar"],
        ["230 km", "460 km", "₹6,440", "Amritsar"],
        ["250 km", "500 km", "₹7,000", "Delhi (published round trip fare)"],
        ["310 km", "620 km", "₹8,680", "Manali"],
      ], "Indicative base distance charge; driver allowance, tolls, parking and state taxes are separate lines."),
      roundTripFares(115, "Reference round trip for a 115 km route each way, shown for every class."),
    ]},
    { heading: "Packing an Ertiga for a family holiday", blocks: [
      p("Ertiga trips go wrong in one way more than any other: too many hard suitcases. A little planning fixes it."),
      ol(
        "**Choose soft bags.** They fold into gaps between seats.",
        "**Limit the big suitcases to three** for a family of five or six.",
        "**Use a duffel for shoes.** Shoes take more space than people expect.",
        "**Keep a day bag per row.** Snacks, water and chargers should never be in the boot.",
        "**Mention special items** such as a stroller, a folding chair or a puja kit when you book.",
        "**Agree on a loading order.** Heavy bags first, soft bags on top."
      ),
      p("If your luggage still does not fit, a roof carrier may be available on request, or you may choose a larger vehicle. Tell us before the trip, not at the gate."),
    ]},
    { heading: "Family routes where the Ertiga shines", blocks: [
      h3("Weekend hills"),
      p("Kasauli, Shimla and Chail are within a few hours of Chandigarh. An Ertiga takes a family of five comfortably, and its smaller size makes narrow hill parking easier than a bigger vehicle."),
      h3("Pilgrimage routes"),
      p("Amritsar, Anandpur Sahib, Haridwar and Rishikesh draw families with elders. The Ertiga's middle row gives older passengers an easy seat, and the car is quiet on the plains highways that lead to these places."),
      h3("Delhi and beyond"),
      p("For a Delhi drop, the Ertiga's published round trip fare of ₹7,000 is a good middle option between a sedan and an Innova. For Jaipur, many families choose an Innova Crysta for the extra legroom on a nine-hour day."),
      p("See our [Chandigarh to Shimla](/chandigarh-to-shimla-cab-service), [Chandigarh to Amritsar](/chandigarh-to-amritsar-cab-service) and [Chandigarh to Haridwar](/chandigarh-to-haridwar-cab-service) pages for route detail."),
    ]},
    { heading: "Ertiga, Carens and similar six-seaters", blocks: [
      p("The Ertiga and the Kia Carens belong to the same class, and we price them at the same per-kilometer rate. Other six-seat MPVs may also be assigned in the same class. The main differences you notice are in the cabin finish, the boot shape and the feel of the ride, not in the fare."),
      table(["Point", "Ertiga", "Carens"], [
        ["Class and rate", "Six-seater, ₹14 per km", "Six-seater, ₹14 per km"],
        ["Cabin feel", "Practical and simple", "Slightly more modern interior"],
        ["Third row", "Compact; suits children", "Compact; suits children"],
        ["Assignment", "Confirmed when the booking is accepted", "Confirmed when the booking is accepted"],
      ], "General description; the exact car depends on availability."),
    ]},
    { heading: "When an Ertiga is not enough", blocks: [
      p("There are clear signals that you should look at a larger car. If you have six adults and long-distance travel, a third row is cramped. If anyone is elderly with joint pain, the higher seat of an Innova Crysta is easier. If you are a group of nine or more, an Ertiga cannot carry you, and a [Tempo Traveller](/tempo-traveller-on-rent-in-chandigarh) is the right choice."),
      table(["Signal", "Better choice"], [
        ["Six adults on a long drive", "Innova Crysta"],
        ["Elders with mobility issues", "Innova Crysta"],
        ["Nine to twelve people", "Tempo Traveller"],
        ["Premium guest or special occasion", "Innova Hycross on request"],
        ["Two or three people, light bags", "Sedan"],
      ], "A quick way to choose; ask us if you are unsure."),
    ]},
  ],
  faqs: [
    { question: "Can six adults travel in an Ertiga for a long trip?", answer: "It is possible, but the last row is cramped for adults on a long drive. For trips beyond four or five hours with six adults, an Innova Crysta or a Tempo Traveller is more comfortable." },
    { question: "How many suitcases fit in an Ertiga with six people?", answer: "About three medium bags, plus soft bags in the gaps. With the last row folded, more fit, but then you carry four people, not six." },
    { question: "Is the Ertiga rate the same on hill routes?", answer: "The published outstation rate is ₹14 per km. Hill routes may be quoted differently, and the written quote shows every line before you pay." },
    { question: "Can I request a Carens instead of an Ertiga?", answer: "You can mention a preference. The Carens and the Ertiga are in the same class and rate, and we confirm the exact car when the booking is accepted." },
    { question: "Does the Ertiga have a roof carrier?", answer: "A roof carrier may be available on request for extra luggage. Ask when you book, and we confirm whether it can be fitted on your date." },
  ],
}

export const CRYSTA_EXT: Ext = {
  sections: [
    { heading: "Crysta seating and cabin layout", blocks: [
      p("The Innova Crysta comes in seven and eight-seat layouts, and the cabin you get shapes your trip. In a seven-seat layout, the middle row has two captain chairs with an aisle between them, which gives each passenger more room and makes the third row easier to reach. In an eight-seat layout, the middle row is a bench, so the car carries one more person but feels less spacious."),
      table(["Layout", "Seats", "Middle row", "Best for"], [
        ["Seven-seater", "Seven including the driver's row counted separately", "Two captain chairs", "Elders and comfort"],
        ["Eight-seater", "One more passenger", "Bench seat", "A larger family"],
      ], "General description; the exact layout depends on the car assigned."),
      p("Tell us the number of passengers, and we assign the layout that fits. If comfort matters more than capacity, ask for a captain-chair layout."),
    ]},
    { heading: "Crysta fares for hill, plains and long routes", blocks: [
      p("The Crysta is priced at ₹16 per km. The table shows the indicative base distance charge for several common round trips. Each figure is twice the one-way distance multiplied by ₹16."),
      table(["One-way distance", "Round trip kilometers", "Base charge at ₹16 per km", "Typical destination"], [
        ["115 km", "230 km", "₹3,680", "Shimla"],
        ["170 km", "340 km", "₹5,440", "Dehradun"],
        ["240 km", "480 km", "₹7,680", "Dharamshala"],
        ["250 km", "500 km", "₹8,000", "Delhi (published round trip fare)"],
        ["310 km", "620 km", "₹9,920", "Manali"],
        ["540 km", "1,080 km", "₹17,280", "Jaipur"],
      ], "Indicative base distance charge; driver allowance, tolls, parking and state taxes are separate lines."),
      roundTripFares(310, "Reference round trip for a 310 km route each way, shown for every class."),
    ]},
    { heading: "Why the Crysta is the usual choice for mountain roads", blocks: [
      p("The Crysta's reputation on hill roads comes from four physical features. Its ground clearance is higher than a sedan's, so it clears broken edges and speed breakers without scraping. Its suspension is tuned to absorb rough surfaces. Its diesel engine delivers strong torque at low speeds, which helps on climbs. And its seat position is high, so passengers see the road ahead and tend to feel less car sick."),
      table(["Feature", "Why it matters on a hill road"], [
        ["High ground clearance", "Clears broken surfaces and drainage cuts"],
        ["Soft long-travel suspension", "Absorbs potholes without shaking the cabin"],
        ["Torquey engine", "Climbs steadily without constant gear changes"],
        ["High seating", "A clear view ahead reduces motion sickness"],
        ["Large cabin", "Room to shift position on a long drive"],
      ], "General characteristics; not a guarantee of any specific road condition."),
    ]},
    { heading: "The Crysta for elders: practical comfort", blocks: [
      p("Travelling with parents or grandparents asks for a different kind of planning. The Crysta helps in a few specific ways, and a few more come from how you plan the trip."),
      ol(
        "**Step-in height.** The seat is level with the hip for most adults, so getting in does not need a deep bend.",
        "**Wide door opening.** A walker or a cane fits easily.",
        "**Cabin air.** Rear vents keep the temperature even.",
        "**Pace.** Ask the driver to take bends gently and to stop at wide shoulders.",
        "**Rest stops.** Plan one every two hours, with washrooms, tea and a chance to walk.",
        "**Medicines.** Keep them in a handbag, not the boot."
      ),
      p("For a longer trip, split the drive into shorter days. Four to five hours of driving a day is comfortable for most elders, and it leaves the afternoon free for rest."),
    ]},
    { heading: "Hill-road behaviour: what to expect and how to help", blocks: [
      p("A good hill driver reads the road, not the clock. He slows before blind bends, sounds the horn at sharp corners, gives way to heavy trucks and avoids overtaking on a curve. You can help him by letting him set the pace and by not pressing for time."),
      table(["Situation", "What the driver does", "What passengers can do"], [
        ["Blind bend", "Slows, horns, keeps left", "Stay seated; avoid sudden movement"],
        ["Heavy truck ahead", "Waits for a safe stretch to pass", "Do not ask to overtake"],
        ["Rain on the road", "Reduces speed and keeps a longer gap", "Allow extra time"],
        ["Fatigue", "Takes a break at a wide spot", "Agree to the stop"],
        ["Landslide debris", "Stops and checks the road", "Wait for clearance"],
      ], "General hill-driving practice; conditions on the day decide the details."),
    ]},
    { heading: "Planning a multi-day Crysta trip", blocks: [
      p("On a multi-day trip, the Crysta stays with you, and a daily kilometer minimum applies. Plan your days around the car and the driver, not the other way round. Here is a simple template for a five-day hill trip."),
      ol(
        "**Day 1:** Drive from Chandigarh to your first hill town, arriving by mid-afternoon.",
        "**Day 2:** Local sightseeing within a 60 to 80 km radius, with a late start.",
        "**Day 3:** Drive to the second destination, with a long lunch break.",
        "**Day 4:** Local sightseeing, and a free evening.",
        "**Day 5:** Drive back to Chandigarh, leaving early to beat the afternoon traffic."
      ),
      p("For route detail, see our [Chandigarh to Manali](/chandigarh-to-manali-cab-service), [Chandigarh to Dharamshala](/chandigarh-to-dharamshala-cab-service) and [Himachal taxi tour](/chandigarh-to-himachal-taxi-tour) pages."),
    ]},
  ],
  faqs: [
    { question: "Is a seven-seater or an eight-seater Crysta better?", answer: "A seven-seater with captain chairs is more comfortable for elders. An eight-seater carries one more person. Tell us the number of passengers, and we assign the layout that fits." },
    { question: "Why is the Crysta better than an Ertiga on hills?", answer: "It has higher ground clearance, a firmer suspension and a torquey engine, which help on climbs and rough patches. The Ertiga is fine for many hill routes, but the Crysta is steadier on long ones." },
    { question: "How much does a Crysta cost to Jaipur?", answer: "At ₹16 per km, the indicative base charge for a 540 km route each way is ₹17,280 for a round trip. Driver allowance, tolls, parking and state taxes are separate lines in your quote." },
    { question: "Can a Crysta carry a wheelchair?", answer: "A folding wheelchair usually fits in the boot or the rear. Tell us the type when you book, so that we plan the space." },
    { question: "Does the Crysta have charging points?", answer: "Most Crysta cars have charging points in the front and sometimes in the middle row. Ask us if this is important, and we note it with your booking." },
  ],
}
