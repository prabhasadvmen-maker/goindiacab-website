import { p, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER, roundTripFares } from "./helpers"

const bookSteps = (extra: string) => ol("Tell us your dates, the number of people and the places you want.", "We share a day-wise route with kilometers and a fare breakup.", "Pick the car class that fits your group.", "Pay the 15% advance to confirm.", extra)

export const SHIMLA_MANALI = mk({
  slug: "chandigarh-to-shimla-manali-tour-package", name: "Chandigarh Shimla Manali tour by cab", h1: "Shimla and Manali from Chandigarh: A Six-Day Cab Route", tagline: "A Six-Day Cab Route with a Driver",
  metaTitle: "Shimla Manali Tour by Cab from Chandigarh: 6 Days",
  metaDescription: "Plan a Chandigarh Shimla Manali tour by cab: a 6-day route with distances, stops, car choice and fare method. Cab and driver only; hotels are booked separately.",
  keywords: ["chandigarh shimla manali tour package", "shimla manali tour by cab from chandigarh", "shimla manali taxi package", "6 days shimla manali tour", "chandigarh shimla manali cab"],
  intro: "The Shimla and Manali circuit is the most popular hill holiday from Chandigarh, and a cab with a driver is the most flexible way to do it. You choose when to start, where to stop and how long to stay, and the same driver stays with you throughout. One thing to be clear about: this page describes a cab-and-driver plan. We provide the vehicle, the driver and the route. Hotels, meals, entry tickets and activities are not part of our fare and are booked separately by you. This page gives a six-day route, distances, how the fare is built and how to adjust the plan for your group.",
  quick: { q: "How many days do I need for Shimla and Manali from Chandigarh?", a: "Plan **six days** for a comfortable route: Chandigarh, Shimla, Manali and back, with two travel days. Total driving is about **725 to 800 km**. This is a **cab and driver** plan; hotels are booked separately." },
  cover: COVER.innova, mapFrom: "Chandigarh", mapTo: "Manali", mapTitle: "Chandigarh to Manali via Shimla",
  ctaLabel: "Get Tour Fare", serviceName: "Shimla Manali cab tour", crumb: "Shimla Manali tour by cab", vehiclesTitle: "Cars for the Shimla Manali Tour",
  faqTitle: "Shimla Manali tour by cab: frequently asked questions",
  offers: ["Six-day cab route", "Shimla and Kufri", "Manali sightseeing", "Cab and driver only"],
  photos: { 2: CP.seatsCream, 5: CP.tempoLed },
  links: ["chandigarh-to-shimla-cab-service", "chandigarh-to-manali-cab-service", "chandigarh-to-himachal-taxi-tour", "innova-crysta-on-rent-in-chandigarh", "tempo-traveller-on-rent-in-chandigarh", "family-tour-cab-in-chandigarh"],
  sections: [
    { heading: "What this plan includes and what it does not", blocks: [
      table(["Item", "Included in the cab fare?"], [["Car and driver for the full route", "Yes"], ["Distance charge at the published per-km rate", "Yes"], ["Driver allowance for nights away", "Shown as a separate line"], ["Tolls, parking, state taxes", "Shown as separate lines"], ["Hotels and meals", "No; you book them"], ["Entry tickets, rides, activities", "No; you pay on the spot"]], "We are a cab service, not a hotel package operator."),
      p("This keeps the plan honest and flexible. You choose hotels that suit your budget, and we handle the road."),
    ]},
    { heading: "A six-day route", blocks: [
      table(["Day", "Route", "Approximate distance", "Notes"], [
        ["Day 1", "Chandigarh to Shimla", "about 115 km", "Leave early; evening walk on the Ridge"],
        ["Day 2", "Shimla, Kufri and Naldehra", "about 80 km local", "A day of local sights"],
        ["Day 3", "Shimla to Manali", "about 245 km", "Via Bilaspur and Mandi; a long day"],
        ["Day 4", "Manali local", "about 60 km", "Hadimba, Old Manali, Solang if open"],
        ["Day 5", "Manali rest or Naggar and Kullu", "about 70 km", "An easier day"],
        ["Day 6", "Manali to Chandigarh", "about 310 km", "Leave by 6 AM"],
      ], "Approximate distances; the final route depends on the roads and weather."),
      p("Distances add up to roughly 800 km, which is the figure we use for the base distance estimate. Your own plan may shorten or extend it."),
    ]},
    { heading: "How the fare is built", blocks: [
      p("The base charge is the distance multiplied by the per-km rate for your car, with a daily minimum on multi-day trips. For a rough idea, the table below shows the base charge for a 800 km trip. It is indicative only, and the written quote shows every line before you pay."),
      roundTripFares(400, "Indicative base distance charge for an 800 km total route, shown as twice 400 km at the published per-km rate. Driver allowance, tolls, parking and state taxes are listed separately."),
    ]},
    { heading: "Choosing the right car", blocks: [
      table(["Group", "Car", "Why"], [["2 to 3 people", "Sedan", "Economical; light luggage"], ["4 to 6 people", "Ertiga or Innova Crysta", "More room for winter clothing"], ["9 to 12 people", "Tempo Traveller", "One vehicle for the group"]], "We confirm the exact car when your booking is accepted."),
      p("For a trip with elders or children, we suggest an Innova Crysta. See our [Innova Crysta on rent in Chandigarh](/innova-crysta-on-rent-in-chandigarh) page."),
    ]},
    { heading: "Adjusting the plan", blocks: [
      ol("**Shorter:** Drop the rest day and go for five days.", "**Longer:** Add Kasauli on the way, or Dharamshala on the return.", "**Winter:** Keep a spare day for snow delays.", "**Monsoon:** Check the road status before each leg.", "**Elders:** Reduce the long day between Shimla and Manali with a night in Mandi or Kullu."),
      p("For details on each leg, see the [Shimla](/chandigarh-to-shimla-cab-service) and [Manali](/chandigarh-to-manali-cab-service) pages."),
    ]},
    { heading: "Best time for the tour", blocks: [
      table(["Months", "What to expect", "Cab planning"], [["March to June", "Pleasant, busy", "Book early"], ["July to September", "Monsoon", "Delays are common"], ["October to November", "Clear", "A good time"], ["December to February", "Cold and snow", "Roads may close"]], "General patterns; weather changes daily."),
    ]},
    { heading: "How to book", blocks: [
      bookSteps("Receive the driver's name, number and car plate before you travel."),
      p("The [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page lists every service in one place."),
    ]},
  ],
  faqs: [
    { question: "Is this a full tour package with hotels?", answer: "No. We provide the car, the driver and the route. Hotels, meals and tickets are booked separately by you." },
    { question: "How many days do I need for Shimla and Manali?", answer: "Six days is a comfortable plan, with two long travel days. Five days is possible but tighter." },
    { question: "How far is the whole route?", answer: "Roughly 725 to 800 km, depending on the local trips you add." },
    { question: "Which car is best?", answer: "An Innova Crysta suits elders and children, an Ertiga suits a family, and a Tempo Traveller suits a group of nine or more." },
    { question: "How is the fare calculated?", answer: "Distance at the published per-km rate, with a daily minimum, driver allowance, tolls, parking and any state taxes shown as separate lines." },
    { question: "Can I change the route during the trip?", answer: "Small changes are fine. Extra distance is charged at the same per-km rate, and we tell you before you commit." },
    { question: "Can I add Kasauli or Dharamshala?", answer: "Yes. Mention it when you book, so that the quote covers the extra distance." },
    { question: "What if the road closes?", answer: "We adjust the plan with you. Keep a spare day in winter and the monsoon." },
    { question: "How much advance do I pay?", answer: "A 15% advance confirms the booking." },
    { question: "Can I use a one-way cab?", answer: "For a circuit, a round trip is usual. One-way fares depend on the route and date." },
  ],
})

export const HIMACHAL = mk({
  slug: "chandigarh-to-himachal-taxi-tour", name: "Chandigarh Himachal taxi tour", h1: "Himachal by Taxi from Chandigarh: Routes for 3 to 9 Days", tagline: "Choose a Himachal Route by Days",
  metaTitle: "Himachal Taxi Tour from Chandigarh: 3 to 9 Days",
  metaDescription: "Plan a Himachal taxi tour from Chandigarh with 3 to 9 day route ideas: Shimla, Kasauli, Manali, Dharamshala and Dalhousie. Cab and driver only; hotels separate.",
  keywords: ["chandigarh himachal taxi tour", "himachal taxi tour from chandigarh", "himachal tour by cab", "himachal pradesh road trip from chandigarh", "chandigarh to himachal cab"],
  intro: "Himachal Pradesh is a state of hill towns, valleys and passes, and the best way to see more than one of them is a car with a driver who knows the roads. The difficulty is choosing. Shimla and Kasauli are close, Manali is far, Dharamshala and Dalhousie lie on the western side and the combinations multiply. This page offers route ideas by the number of days you have, from a short three-day break to a nine-day loop, with the distances and the planning logic behind each. It is a cab-and-driver plan; hotels, meals and activities are booked separately.",
  quick: { q: "Which Himachal route is best for my number of days?", a: "Three days suits **Shimla and Kasauli**, five days suits **Shimla and Manali**, seven days adds **Dharamshala**, and nine days adds **Dalhousie**. This is a **cab and driver** plan; hotels are booked separately." },
  cover: COVER.chd, ctaLabel: "Get Himachal Tour Fare", serviceName: "Himachal taxi tour from Chandigarh", crumb: "Chandigarh Himachal taxi tour", vehiclesTitle: "Cars for a Himachal Tour",
  faqTitle: "Himachal taxi tour: frequently asked questions",
  offers: ["3 to 9 day routes", "Shimla and Kasauli", "Manali and Dharamshala", "Cab and driver only"],
  photos: { 2: CP.vanSunset, 5: CP.seatsTan },
  links: ["chandigarh-to-shimla-manali-tour-package", "chandigarh-to-shimla-cab-service", "chandigarh-to-kasauli-cab-service", "chandigarh-to-dharamshala-cab-service", "chandigarh-to-dalhousie-cab-service", "chandigarh-to-manali-cab-service"],
  sections: [
    { heading: "Route ideas by number of days", blocks: [
      table(["Days", "Route", "Approximate driving", "Best for"], [
        ["3", "Chandigarh, Kasauli, Shimla, back", "about 300 km", "A first hill break"],
        ["5", "Chandigarh, Shimla, Manali, back", "about 700 km", "The classic circuit"],
        ["7", "Chandigarh, Shimla, Manali, Dharamshala, back", "about 950 km", "Add the Tibetan town"],
        ["9", "Chandigarh, Shimla, Manali, Dharamshala, Dalhousie, back", "about 1,250 km", "A full loop"],
      ], "Approximate figures; your route may differ."),
      p("These are starting points. We adjust the days, the stops and the order to match your plans. Starting in the capital instead? See our [Delhi to Himachal taxi service](/taxi/delhi-to-himachal-taxi-service)."),
    ]},
    { heading: "Three days: Kasauli and Shimla", blocks: [
      ol("**Day 1:** Chandigarh to Kasauli, a quiet walk and an overnight stay.", "**Day 2:** Kasauli to Shimla, the Ridge and the Mall.", "**Day 3:** Kufri or Naldehra in the morning, then back to Chandigarh."),
      p("See our [Chandigarh to Kasauli](/chandigarh-to-kasauli-cab-service) and [Chandigarh to Shimla](/chandigarh-to-shimla-cab-service) pages."),
    ]},
    { heading: "Five and seven days: adding Manali and Dharamshala", blocks: [
      p("A five-day plan runs Shimla, Manali and back. Seven days add Dharamshala on the return, going from Manali through Mandi and Kangra. The extra distance is moderate, and McLeod Ganj makes a good change from the Manali valley."),
      p("See our [Chandigarh to Manali](/chandigarh-to-manali-cab-service) and [Chandigarh to Dharamshala](/chandigarh-to-dharamshala-cab-service) pages for route detail."),
    ]},
    { heading: "Nine days: the full loop", blocks: [
      p("A nine-day plan adds Dalhousie and Khajjiar on the western side. It is a lot of driving, and it works best for groups who enjoy the road. Keep one rest day in the middle, and avoid the loop in the monsoon. See our [Chandigarh to Dalhousie](/chandigarh-to-dalhousie-cab-service) page."),
    ]},
    { heading: "How the fare is built", blocks: [
      p("The base charge is distance multiplied by the per-km rate for your car, with a daily minimum. The table shows an indicative figure for a 700 km route as a reference, and your written quote shows every line."),
      roundTripFares(350, "Indicative base distance charge for a 700 km total route, shown as twice 350 km at the published per-km rate. Driver allowance, tolls, parking and state taxes are listed separately."),
    ]},
    { heading: "What is and is not included", blocks: [
      table(["Item", "Included?"], [["Car and driver", "Yes"], ["Distance charge", "Yes"], ["Driver allowance, tolls, parking, state taxes", "Separate lines"], ["Hotels, meals, tickets", "No; you book them"]], "We are a cab service, not a hotel package operator."),
    ]},
    { heading: "Seasons and road conditions", blocks: [
      table(["Months", "What to expect", "Cab planning"], [["March to June", "Pleasant", "Book early"], ["July to September", "Monsoon", "Landslides can delay; keep spare days"], ["October to November", "Clear", "A good time"], ["December to February", "Cold, snow", "Roads may close"]], "General patterns; weather changes daily."),
    ]},
    { heading: "How to book", blocks: [bookSteps("Receive the driver's name, number and car plate before you travel.")] },
  ],
  faqs: [
    { question: "Is this a hotel package?", answer: "No. We provide the car, the driver and the route. Hotels, meals and tickets are booked by you." },
    { question: "Which route is best for a first trip?", answer: "Three days for Kasauli and Shimla, or five days for Shimla and Manali." },
    { question: "How is the fare calculated?", answer: "Distance at the published per-km rate, with a daily minimum, driver allowance, tolls, parking and any state taxes shown as separate lines." },
    { question: "Which car should I choose?", answer: "A sedan for two or three people, an Ertiga or Innova Crysta for families, and a Tempo Traveller for groups." },
    { question: "Can I add Spiti or Kinnaur?", answer: "Those routes are remote and seasonal. Tell us what you have in mind, and we check what is practical on your dates." },
    { question: "Can I change the route during the trip?", answer: "Small changes are fine. Extra distance is charged at the same per-km rate." },
    { question: "What if the weather is bad?", answer: "We adjust the plan with you. Keep a spare day in winter and the monsoon." },
    { question: "How much advance do I pay?", answer: "A 15% advance confirms the booking." },
    { question: "Can I use a one-way cab for a tour?", answer: "For a circuit, a round trip is usual." },
    { question: "Do you suggest hotels?", answer: "We can share general advice on areas to stay, but hotels are booked by you." },
  ],
})

export const PUNJAB = mk({
  slug: "chandigarh-to-punjab-taxi-tour", name: "Chandigarh Punjab taxi tour", h1: "Punjab by Taxi from Chandigarh: Gurdwaras, Forts and Amritsar", tagline: "Gurdwaras, Forts and Fields by Road",
  metaTitle: "Punjab Taxi Tour from Chandigarh: 2 to 5 Days",
  metaDescription: "Plan a Punjab taxi tour from Chandigarh: Anandpur Sahib, Patiala, Amritsar, Wagah and Jalandhar in 2 to 5 days. Cab and driver only; hotels booked separately.",
  keywords: ["chandigarh punjab taxi tour", "punjab tour by cab from chandigarh", "punjab heritage taxi tour", "amritsar anandpur sahib patiala tour", "punjab road trip from chandigarh"],
  intro: "Punjab is a state that rewards a slow drive. The roads are flat and fast, the gurdwaras are open at any hour, and the food is among the best in the country. From Chandigarh, a car with a driver can link Anandpur Sahib, Patiala, Ludhiana, Jalandhar and Amritsar in a way that no train timetable allows. This page offers route ideas for two to five days, with the places that suit each plan, the distances and practical points. Our part is the car, the driver and the road; stays and meals stay in your hands.",
  quick: { q: "How many days do I need for a Punjab tour from Chandigarh?", a: "Two days covers **Anandpur Sahib and Amritsar**, three days adds **Patiala or Jalandhar**, and five days gives a relaxed **heritage circuit**. We supply the **car and driver**, and you arrange stays and meals." },
  cover: COVER.ertiga, ctaLabel: "Get Punjab Tour Fare", serviceName: "Punjab taxi tour from Chandigarh", crumb: "Chandigarh Punjab taxi tour", vehiclesTitle: "Cars for a Punjab Tour",
  faqTitle: "Punjab taxi tour: frequently asked questions",
  offers: ["Amritsar and Wagah", "Anandpur Sahib", "Patiala heritage", "Cab and driver only"],
  photos: { 2: CP.vanFront, 5: CP.guestsDriver },
  links: ["chandigarh-to-amritsar-cab-service", "round-trip-taxi-from-chandigarh", "family-tour-cab-in-chandigarh", "ertiga-on-rent-in-chandigarh", "chandigarh-to-dharamshala-cab-service", "outstation-cab-from-chandigarh"],
  sections: [
    { heading: "Route ideas by number of days", blocks: [
      table(["Days", "Route", "Approximate driving", "Best for"], [
        ["2", "Chandigarh, Anandpur Sahib, Amritsar, back", "about 480 km", "A pilgrim weekend"],
        ["3", "Add Patiala or Jalandhar", "about 650 km", "A heritage weekend"],
        ["4", "Chandigarh, Patiala, Ludhiana, Amritsar, Jalandhar, back", "about 700 km", "A balanced loop"],
        ["5", "Add Kapurthala and Pathankot or a hill day", "about 900 km", "A relaxed circuit"],
      ], "Approximate figures; your route may differ."),
      p("The roads are mostly flat and quick, so the days are about stops rather than driving time."),
    ]},
    { heading: "Places worth a stop", blocks: [
      table(["Place", "Distance from Chandigarh", "Why visit"], [
        ["Anandpur Sahib", "about 80 km", "A major Sikh pilgrimage site and the Khalsa Heritage Complex"],
        ["Patiala", "about 65 km", "The royal city, with its fort and Qila Mubarak"],
        ["Ludhiana", "about 100 km", "A bustling industrial city"],
        ["Jalandhar", "about 150 km", "Sports goods and a lively market"],
        ["Amritsar", "about 230 km", "The Golden Temple, Jallianwala Bagh and Wagah"],
        ["Kapurthala", "about 175 km", "Palaces with French influence"],
      ], "Approximate distances."),
      p("For the Amritsar leg, see our [Chandigarh to Amritsar cab service](/chandigarh-to-amritsar-cab-service) page."),
    ]},
    { heading: "A four-day heritage plan", blocks: [
      ol("**Day 1:** Chandigarh to Patiala, the fort and the old bazaar, then on to Ludhiana for the night.", "**Day 2:** Ludhiana to Jalandhar and Kapurthala, then to Amritsar.", "**Day 3:** The Golden Temple, Jallianwala Bagh, Partition Museum and the Wagah ceremony.", "**Day 4:** Amritsar to Anandpur Sahib, and back to Chandigarh."),
    ]},
    { heading: "How the fare is built", blocks: [
      p("Punjab distances are modest, so the fare depends mostly on how many stops you add. As a yardstick, the table below prices a 650 km loop, and the written quote lists every line before you pay."),
      roundTripFares(325, "Yardstick for a 650 km Punjab loop, worked as twice 325 km at the published rates. Allowance, tolls and parking are extra lines."),
    ]},
    { heading: "Choosing a car", blocks: [
      table(["Group", "Car", "Why"], [["2 to 3 people", "Sedan", "Economical on flat roads"], ["4 to 6 people", "Ertiga", "Space for luggage and gifts"], ["9 to 12 people", "Tempo Traveller", "Pilgrim parties"]], "We confirm the exact car when your booking is accepted."),
      p("See our [Ertiga on rent in Chandigarh](/ertiga-on-rent-in-chandigarh) page for family travel."),
    ]},
    { heading: "Etiquette and timing", blocks: [
      ol("Cover your head and remove your shoes at gurdwaras.", "Avoid tobacco and alcohol in sacred areas.", "Visit the Golden Temple early or late to avoid peak crowds.", "Expect fog in December and January.", "Carry a photo ID for Wagah."),
    ]},
    { heading: "What is and is not included", blocks: [
      table(["What you pay for", "In our fare?"], [["The car and driver", "Yes"], ["Kilometers driven", "Yes, at the published rate"], ["Night allowance, tolls, parking", "Itemised on their own lines"], ["Rooms, food, gurdwara or museum extras", "Not ours; you pay directly"]], "Ours is a cab service, so stays are outside the fare."),
      ol("Send your dates and the places you want to stop.", "Review the day-wise route and the itemised quote.", "Pick the car for your party and pay the 15% advance.", "Get the driver's contact details ahead of departure."),
    ]},
  ],
  faqs: [
    { question: "Do you arrange hotels in Punjab?", answer: "No. We run the car and driver. Rooms, meals and any tickets are yours to book." },
    { question: "How many days do I need?", answer: "Two days for Anandpur Sahib and Amritsar, three or four for a heritage loop, and five for a relaxed circuit." },
    { question: "Can I do Amritsar and Wagah in one day?", answer: "From Chandigarh it is long. A night in Amritsar is more relaxing." },
    { question: "What car suits a Punjab trip?", answer: "Roads here are flat, so a sedan is fine for a couple, an Ertiga suits a family, and a Tempo Traveller carries a pilgrim party." },
    { question: "How is the Punjab fare worked out?", answer: "We multiply the kilometers by the rate for your car, add a daily minimum on longer plans and list the extras separately." },
    { question: "Is Patiala worth visiting?", answer: "Yes, for the fort, the old bazaar and its royal heritage." },
    { question: "Is there fog in winter?", answer: "Yes, in December and January. A later start is safer." },
    { question: "Can I add a hill day?", answer: "Yes. Pathankot leads to Dalhousie and Dharamshala. Mention it when you book." },
    { question: "What do I pay first?", answer: "Fifteen percent up front holds the booking." },
    { question: "Can the plan change on the road?", answer: "Yes, within reason; extra kilometers use the same rate and we tell you first." },
  ],
})
