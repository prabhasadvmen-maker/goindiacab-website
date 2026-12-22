import { p, ol, table } from "@/src/data/enUsCluster/types"
import { CP, COVER, vehPage } from "./veh"

export const SEDAN = vehPage({
  slug: "sedan-taxi-in-chandigarh", name: "Sedan taxi in Chandigarh", h1: "Hire a Sedan Cab in Chandigarh at ₹11 per km", tagline: "The Everyday Car for Two to Four People",
  metaTitle: "Sedan Cab in Chandigarh: ₹11/km Rates & Uses",
  metaDescription: "Book a sedan taxi in Chandigarh at Rs 11 per km for outstation trips. See seats, luggage space, best routes, round trip fares and who should pick a sedan.",
  keywords: ["sedan taxi in chandigarh", "sedan cab chandigarh", "chandigarh sedan on rent", "chandigarh to delhi sedan taxi", "cheap taxi in chandigarh"],
  intro: "A sedan is the car most people book first, and for good reason. It is the lowest per-kilometer class on our rate card, it fits two to four people with a few bags, and it handles the plains highways around Chandigarh without any fuss. Yet a sedan is not the right answer for every trip. On a hill road with four adults and a large suitcase each, or on a nine-hour drive with elders, the extra space of an Ertiga or Innova Crysta is worth the difference. This page helps you decide when a sedan is the sensible, economical choice and when to move up a class.",
  quickQ: "How much does a sedan taxi cost from Chandigarh?", quickA: "Our published outstation rate for a sedan is **₹11 per km**, with a **15% advance** to confirm. A **Delhi to Chandigarh** one-way sedan is published at **₹3,000** and a round trip at **₹5,500**.",
  cover: COVER.sedan, rate: "₹11", fareKm: 250, fareKmNote: "Reference round trip for a 250 km route each way: twice the distance at the published per-km rate. Driver allowance, tolls, parking and state taxes are listed separately.",
  fareHeading: "Sedan taxi rates and a worked example", farePara: "The sedan rate is the lowest on our card. To see how the numbers work, take a 250 km route each way. The round trip covers 500 km, so the base distance charge at ₹11 per km is ₹5,500. The table below shows the same trip for every class so that you can compare. Real quotes also include the driver's allowance, tolls and parking, which appear as separate lines.",
  bookHeading: "How to book a sedan taxi",
  links: ["swift-dzire-on-rent-in-chandigarh", "ertiga-on-rent-in-chandigarh", "one-way-taxi-service-in-chandigarh", "chandigarh-to-delhi-cab-service", "chandigarh-airport-taxi-service", "local-taxi-service-in-chandigarh"],
  photos: { 2: CP.seatsWhite, 5: CP.guestsDriver },
  offers: ["Sedan one-way drops", "Sedan round trips", "Airport sedan pickup", "Economical outstation cab"],
  sections: [
    { heading: "What a sedan is good for", blocks: [
      p("A sedan makes sense when your group is small and your luggage is light. It is easy to park, quick on highways, and it uses less fuel than a larger vehicle, which is why its rate is lower. For many routes from Chandigarh, such as Delhi, Amritsar, Ludhiana or Kasauli, a sedan is simply the sensible default."),
      table(["Situation", "Sedan fits?", "Comment"], [
        ["A couple with two bags", "Yes", "Plenty of room"],
        ["A family of four with medium bags", "Yes, if bags are modest", "The boot fills quickly"],
        ["Five or six adults", "No", "Choose an Ertiga or Innova Crysta"],
        ["Elders on a long drive", "Maybe", "A higher seat is easier on knees"],
        ["Hill roads with heavy luggage", "Maybe", "Consider a larger car for comfort"],
        ["Airport pickups", "Yes", "Quick and easy for one to three travelers"],
      ], "A guide to choosing; confirm with us if you are unsure."),
    ]},
    { heading: "Seats and luggage: the honest numbers", blocks: [
      p("A sedan seats four passengers besides the driver, but comfort is best with three. The boot takes two large suitcases or three medium bags, and a cabin bag or two on the back seat. If you carry a stroller, golf clubs or a large sports kit, tell us before you book."),
      ol("Count the people, then count the bags.", "If you have more than two large suitcases, ask about a bigger car.", "Mention child seats, wheelchairs or a walker.", "Share the number of stops, because each one adds time and fuel."),
    ]},
    { heading: "Popular sedan routes from Chandigarh", blocks: [
      table(["Route", "Approximate distance", "Why a sedan works"], [
        ["Chandigarh to Delhi", "about 250 km", "Highway all the way; the published sedan fare is on the Delhi page"],
        ["Chandigarh to Amritsar", "about 230 km", "Flat road and a moderate load"],
        ["Chandigarh to Kasauli", "about 60 km", "A short hill road and easy parking"],
        ["Chandigarh to Dehradun", "about 170 km", "A comfortable run for a small group"],
        ["Chandigarh airport pickup", "within the tricity", "Quick, with a flight-tracked pickup"],
      ], "Approximate distances."),
      p("See the [Chandigarh to Delhi cab service](/chandigarh-to-delhi-cab-service) page for the published fare and the Delhi drop details."),
    ]},
    { heading: "Sedan versus Ertiga versus Innova Crysta", blocks: [
      table(["Class", "Per-km rate", "Seats", "Best for"], [
        ["Sedan", "₹11", "4", "Small groups, light luggage, budget"],
        ["Ertiga or Carens", "₹14", "6", "Families, more bags"],
        ["Innova Crysta", "₹16", "6", "Elders, hill roads, long drives"],
        ["Tempo Traveller", "₹26", "12", "Groups and events"],
      ], "Published outstation rates."),
      p("The difference between a sedan and an Ertiga is ₹3 per km. On a 500 km round trip, that is ₹1,500 for noticeably more room. If your group is borderline, the larger car is often worth it."),
    ]},
    { heading: "Hill roads in a sedan", blocks: [
      p("Sedans work on most hill routes, such as Shimla and Kasauli, particularly in dry weather. On a steep road in rain, or in a long drive to Manali, a car with a higher seat and more ground clearance is more comfortable. A sedan driver who knows the road will take it slowly. The final decision rests on your group and your tolerance for bends."),
    ]},
    { heading: "Tips to get the best from a sedan booking", blocks: [
      ol("Share the exact pickup and drop addresses.", "State the luggage honestly.", "Book early for weekends and festivals.", "Ask for the driver details a day before.", "Keep small change for tolls and parking.", "Tell us if you want a child seat."),
    ]},
  ],
  faqs: [
    { question: "What is the sedan taxi rate in Chandigarh?", answer: "The published outstation rate for a sedan is ₹11 per km. The final quote also shows driver allowance, tolls, parking and any state taxes as separate lines." },
    { question: "How many people can a sedan carry?", answer: "Four passengers besides the driver, though three is more comfortable with luggage. For five or six people, choose an Ertiga or Innova Crysta." },
    { question: "How much luggage fits in a sedan?", answer: "Two large suitcases or three medium bags in the boot, plus small bags inside. Tell us if you have more, so that we assign the right car." },
    { question: "Is a sedan good for Delhi?", answer: "Yes. The Delhi to Chandigarh sedan fare is published at ₹3,000 one way and ₹5,500 round trip, and the highway is smooth." },
    { question: "Is a sedan good for Shimla or Manali?", answer: "Shimla is fine for a small group. For Manali, a higher seat and more space make the long drive more comfortable." },
    { question: "How much advance do I pay?", answer: "A 15% advance confirms the booking. The rest is paid as shown in your booking details." },
    { question: "Can I book a sedan for the airport?", answer: "Yes. Share your flight number and arrival time, and we plan the pickup." },
    { question: "Is a one-way sedan available?", answer: "It depends on the route and date. Enter your route in the search box, and the one-way option appears with its fare if it is available." },
    { question: "Which sedan models do you use?", answer: "A sedan class such as the Dzire or Etios. We confirm the exact model when your booking is accepted." },
    { question: "Can I choose AC and non-AC?", answer: "Our cabs are air-conditioned. Tell us if you have any special request when you book." },
  ],
})

export const DZIRE = vehPage({
  slug: "swift-dzire-on-rent-in-chandigarh", name: "Swift Dzire on rent in Chandigarh", h1: "Hire a Swift Dzire with Driver in Chandigarh", tagline: "A Compact Sedan for City and Highway",
  metaTitle: "Swift Dzire with Driver in Chandigarh: Rates",
  metaDescription: "Hire a Swift Dzire in Chandigarh with a driver for local, airport and outstation trips. See seats, luggage space, per-km rate, fares and the best routes.",
  keywords: ["swift dzire on rent in chandigarh", "dzire taxi chandigarh", "swift dzire cab hire chandigarh", "dzire with driver chandigarh", "chandigarh dzire outstation"],
  intro: "The Swift Dzire is the most familiar cab in India, and in Chandigarh it is the car most visitors see waiting at the airport and the station. It is compact, easy to park in Sector markets and fuel efficient on the highway, which is why it keeps the sedan rate low. This page is for anyone who specifically wants a Dzire: what it offers, how many people and bags it handles, which routes it suits and how its rate compares to larger cars. We assign a Dzire or an equivalent sedan, and we confirm the model when your booking is accepted.",
  quickQ: "What is the rate for a Swift Dzire on rent in Chandigarh?", quickA: "A Dzire falls in our sedan class, with a published outstation rate of **₹11 per km** and a **15% advance** to confirm. It seats **four** passengers, and the exact model is confirmed with your booking.",
  cover: COVER.sedan, rate: "₹11", fareKm: 200, fareKmNote: "Reference round trip for a 200 km route each way at the published per-km rate. Driver allowance, tolls, parking and state taxes are listed separately.",
  fareHeading: "Swift Dzire rate and trip examples", farePara: "A Dzire is priced like any sedan. For a 200 km route each way, a round trip covers 400 km, and the base charge at ₹11 per km is ₹4,400. The table compares the same trip across all classes. For local trips, a daily or hourly rental may be quoted, and the quote appears before you pay.",
  bookHeading: "How to book a Swift Dzire",
  links: ["sedan-taxi-in-chandigarh", "local-taxi-service-in-chandigarh", "chandigarh-airport-taxi-service", "chandigarh-to-shimla-cab-service", "chandigarh-to-kasauli-cab-service", "round-trip-taxi-from-chandigarh"],
  photos: { 2: CP.seatsCream, 5: CP.vanFront },
  offers: ["Dzire for local use", "Dzire airport pickup", "Dzire outstation", "Dzire with driver"],
  sections: [
    { heading: "Why people ask for a Dzire", blocks: [
      p("People ask for a Dzire by name because it is familiar. Drivers know it, passengers have ridden in it and its size suits Indian roads. It has a quiet cabin, a boot that takes a couple of suitcases, and an air-conditioning system that copes with summer heat."),
      table(["Feature", "What to expect"], [["Seats", "Four passengers plus the driver"], ["Boot", "Two large or three medium bags"], ["Air conditioning", "Yes, with rear vents"], ["Fuel", "Petrol, diesel or CNG, depending on the car assigned"], ["Ride", "Smooth on highways, firm on rough roads"]], "General characteristics of the class; the assigned car may vary."),
    ]},
    { heading: "Local use inside Chandigarh", blocks: [
      p("In the city, a Dzire is the easiest car to use. It fits narrow market lanes, parks in tight spots and handles the grid of sectors without trouble. Many visitors book one for a day of errands, meetings or sightseeing. For details of hourly and daily options, see our [local taxi service in Chandigarh](/local-taxi-service-in-chandigarh) page."),
    ]},
    { heading: "Airport and station transfers", blocks: [
      p("Chandigarh airport is in Mohali, about 12 to 15 km from the centre, and the railway station is near Sector 17 and Industrial Area. A Dzire is ideal for a couple or a small family with two bags. For larger parties, choose an Ertiga. See our [Chandigarh airport taxi service](/chandigarh-airport-taxi-service) page for flight tracking and pickup details."),
    ]},
    { heading: "Outstation trips in a Dzire", blocks: [
      table(["Route", "Approximate distance", "Comment"], [["Chandigarh to Shimla", "about 115 km", "Fine in dry weather for three people"], ["Chandigarh to Kasauli", "about 60 km", "A relaxed day trip"], ["Chandigarh to Amritsar", "about 230 km", "Flat and smooth"], ["Chandigarh to Delhi", "about 250 km", "Published sedan fares apply"]], "Approximate distances."),
      p("For longer hill drives with four adults, a larger car is more comfortable. See the [Shimla](/chandigarh-to-shimla-cab-service) and [Kasauli](/chandigarh-to-kasauli-cab-service) pages for route detail."),
    ]},
    { heading: "When to choose something else", blocks: [
      ol("You have more than four passengers.", "You carry more than three medium bags.", "Anyone in the group dislikes low seats.", "The route is long and hilly, like Manali.", "You want more legroom for elders."),
      p("In these cases, an [Ertiga](/ertiga-on-rent-in-chandigarh) or [Innova Crysta](/innova-crysta-on-rent-in-chandigarh) is better value than it looks."),
    ]},
  ],
  faqs: [
    { question: "Can I book a Swift Dzire specifically?", answer: "We assign a Dzire or an equivalent sedan, and we confirm the model when your booking is accepted. Tell us if you have a strong preference." },
    { question: "What is the Dzire rate per km?", answer: "The Dzire falls in our sedan class, with a published outstation rate of ₹11 per km." },
    { question: "How many people fit in a Dzire?", answer: "Four passengers besides the driver, though three is more comfortable with luggage." },
    { question: "Is a Dzire good for Shimla?", answer: "Yes, for up to three people in dry weather. For a larger group or heavy luggage, choose an Ertiga or Innova Crysta." },
    { question: "Can I hire a Dzire for local use in Chandigarh?", answer: "Yes. Hourly and daily options are available, and the quote appears before you pay." },
    { question: "How much luggage does a Dzire carry?", answer: "Two large suitcases or three medium bags in the boot, plus small bags inside." },
    { question: "Do you offer a Dzire for the airport?", answer: "Yes. Share your flight number and arrival time, and we plan the pickup." },
    { question: "Is a Dzire available for one-way trips?", answer: "It depends on the route and date. Enter the route in the search box, and the one-way option appears with its fare if it is available." },
    { question: "How much advance do I pay?", answer: "A 15% advance confirms the booking." },
    { question: "Are tolls included in the Dzire fare?", answer: "They are shown as separate lines at current rates, so you see each item before you pay." },
  ],
})

export const ERTIGA = vehPage({
  slug: "ertiga-on-rent-in-chandigarh", name: "Ertiga on rent in Chandigarh", h1: "Hire an Ertiga in Chandigarh: Six Seats for Family Trips", tagline: "The Family Car for Six",
  metaTitle: "Ertiga with Driver in Chandigarh: ₹14/km",
  metaDescription: "Hire an Ertiga in Chandigarh with a driver at Rs 14 per km. See seats, luggage, best routes for families, round trip fares and how it compares to an Innova.",
  keywords: ["ertiga on rent in chandigarh", "ertiga taxi chandigarh", "ertiga cab hire chandigarh", "7 seater taxi chandigarh", "ertiga outstation chandigarh"],
  intro: "An Ertiga is the car a family reaches for when a sedan is too small and an Innova feels like more than the trip needs. It seats six comfortably, takes luggage for a short holiday and costs less per kilometer than a premium MPV. In Chandigarh it is the most common choice for families heading to Shimla, Manali, Amritsar or Delhi, for small wedding groups and for visitors who simply want room to stretch. This page covers what the Ertiga offers, where it works well and where an Innova Crysta is the better pick.",
  quickQ: "What is the Ertiga rate in Chandigarh?", quickA: "Our published outstation rate for an Ertiga or Carens is **₹14 per km**, with a **15% advance**. It seats **six** passengers, and on the Delhi route a round trip is published at **₹7,000**.",
  cover: COVER.ertiga, rate: "₹14", fareKm: 250, fareKmNote: "Reference round trip for a 250 km route each way. This matches the published Delhi and Chandigarh round trip of ₹7,000 for an Ertiga. Driver allowance, tolls, parking and state taxes are listed separately.",
  fareHeading: "Ertiga rate and a worked example", farePara: "The Ertiga rate is ₹14 per km. For a route of 250 km each way, a round trip covers 500 km, so the base distance charge is ₹7,000, which is also the published Delhi round trip. The table shows every class on the same trip, so that you can compare. Driver allowance, tolls and parking appear as separate lines.",
  bookHeading: "How to book an Ertiga",
  links: ["innova-crysta-on-rent-in-chandigarh", "sedan-taxi-in-chandigarh", "family-tour-cab-in-chandigarh", "chandigarh-to-manali-cab-service", "chandigarh-to-shimla-cab-service", "chandigarh-to-punjab-taxi-tour"],
  photos: { 2: CP.seatsTan, 5: CP.guestsDriver },
  offers: ["Ertiga for families", "Ertiga outstation", "Ertiga airport pickup", "Ertiga hill trips"],
  sections: [
    { heading: "What an Ertiga offers", blocks: [
      p("An Ertiga has three rows of seats and a flexible interior. With all three rows in use, six passengers fit, though luggage space shrinks. With the last row folded, the boot is large enough for the bags of a family on a holiday."),
      table(["Feature", "What to expect"], [["Seats", "Six passengers plus the driver"], ["Luggage", "Three to four medium bags with the last row in use; more with it folded"], ["Air conditioning", "Yes, with vents for every row"], ["Ride", "A soft and stable ride on highways"], ["Fuel", "Petrol or CNG, depending on the car assigned"]], "General characteristics; the assigned vehicle may vary."),
    ]},
    { heading: "Who should pick an Ertiga", blocks: [
      ol("A family of five or six with a few bags.", "Two couples sharing a trip.", "Parents with children and a stroller.", "A small group of colleagues on a business trip.", "Anyone who finds a sedan cramped on a long drive."),
    ]},
    { heading: "Ertiga on popular routes", blocks: [
      table(["Route", "Approximate distance", "Why an Ertiga works"], [["Chandigarh to Shimla", "about 115 km", "Space and a stable hill ride"], ["Chandigarh to Manali", "about 310 km", "Room for winter clothes"], ["Chandigarh to Amritsar", "about 230 km", "Comfortable for a family pilgrimage"], ["Chandigarh to Delhi", "about 250 km", "Published fares apply"], ["Chandigarh to Haridwar", "about 210 km", "Space for puja items and elders"]], "Approximate distances."),
      p("For the full Manali plan, see our [Chandigarh to Manali cab service](/chandigarh-to-manali-cab-service) page."),
    ]},
    { heading: "Ertiga versus Innova Crysta", blocks: [
      table(["Point", "Ertiga", "Innova Crysta"], [["Rate per km", "₹14", "₹16"], ["Seats", "Six", "Six"], ["Ride", "Soft and stable", "Firmer and more solid on hills"], ["Legroom", "Good", "Very good"], ["Best for", "Families, budget", "Elders, long hill drives"]], "Published outstation rates and general comparison."),
      p("The Innova Crysta costs ₹2 per km more. Over a 500 km round trip that is ₹1,000. If anyone in the party has back problems or is prone to car sickness, the Innova is worth it. See our [Innova Crysta on rent in Chandigarh](/innova-crysta-on-rent-in-chandigarh) page."),
    ]},
    { heading: "Luggage tips for an Ertiga", blocks: [
      p("Because the last row reduces the boot, plan your luggage. A good rule is three medium suitcases plus small bags for six people, or five to six suitcases with the last row folded for four people. Soft bags are easier to pack than hard cases."),
    ]},
  ],
  faqs: [
    { question: "What is the Ertiga rate per km?", answer: "The published outstation rate for an Ertiga or Carens is ₹14 per km, with a 15% advance to confirm." },
    { question: "How many people fit in an Ertiga?", answer: "Six passengers besides the driver. With six people, luggage space is limited, so tell us the number of bags." },
    { question: "What is the Delhi round trip fare for an Ertiga?", answer: "The published Delhi and Chandigarh round trip for an Ertiga is ₹7,000, with driver allowance, tolls and parking shown separately." },
    { question: "Is an Ertiga good for Manali?", answer: "Yes. It is a comfortable family choice. For elders or heavy luggage, an Innova Crysta gives more legroom." },
    { question: "Can I book an Ertiga for the airport?", answer: "Yes. Share your flight number and arrival time, and we plan the pickup." },
    { question: "Is a one-way Ertiga available?", answer: "It depends on the route and date. Enter the route in the search box, and the one-way option appears with its fare if it is available." },
    { question: "Do you also offer Carens?", answer: "Yes, a Carens is in the same class and rate. We confirm the model when your booking is accepted." },
    { question: "How much luggage fits?", answer: "Three to four medium bags with six people. More fit with the last row folded." },
    { question: "Are tolls included?", answer: "They are shown as separate lines at current rates, so you see each item before you pay." },
    { question: "Can I choose the Ertiga model?", answer: "We confirm the exact model when your booking is accepted. Tell us if you have a strong preference." },
  ],
})
