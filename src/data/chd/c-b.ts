import { p, ol, table } from "@/src/data/enUsCluster/types"
import { CP, COVER, vehPage } from "./veh"

export const CRYSTA = vehPage({
  slug: "innova-crysta-on-rent-in-chandigarh", name: "Innova Crysta on rent in Chandigarh", h1: "Hire an Innova Crysta in Chandigarh for Hills and Long Drives", tagline: "The Comfort Choice for Hills and Long Drives",
  metaTitle: "Innova Crysta with Driver in Chandigarh: ₹16/km",
  metaDescription: "Hire an Innova Crysta in Chandigarh with a driver at Rs 16 per km. See seats, legroom, best hill routes, Delhi round trip fare and when to choose it.",
  keywords: ["innova crysta on rent in chandigarh", "innova crysta taxi chandigarh", "innova crysta hire chandigarh", "innova crysta for shimla manali", "innova crysta outstation chandigarh"],
  intro: "The Innova Crysta is the car people mean when they say they want a comfortable ride on a hill road. It sits higher than a sedan, its suspension is tuned for rough surfaces, and its second row has enough legroom for an adult to stretch. In and around Chandigarh it is the usual choice for Shimla, Manali, Dharamshala and Dehradun, for elders, for families with children who get car sick and for visitors who expect a premium feel. This page explains what the Crysta offers, where it earns its higher rate and when an Ertiga is enough.",
  quickQ: "What is the Innova Crysta rate in Chandigarh?", quickA: "Our published outstation rate for an Innova Crysta is **₹16 per km**, with a **15% advance**. It seats **six** passengers. The published Delhi and Chandigarh round trip is **₹8,000**.",
  cover: COVER.innova, rate: "₹16", fareKm: 250, fareKmNote: "Reference round trip for a 250 km route each way. This matches the published Delhi and Chandigarh round trip of ₹8,000 for an Innova Crysta. Driver allowance, tolls, parking and state taxes are listed separately.",
  fareHeading: "Innova Crysta rate and a worked example", farePara: "The Crysta is priced at ₹16 per km. On a 250 km route each way, a round trip covers 500 km, so the base distance charge is ₹8,000, which matches the published Delhi round trip. For one-way drops in larger cars, availability and the fare are on request. The table compares all classes on the same trip.",
  bookHeading: "How to book an Innova Crysta",
  links: ["ertiga-on-rent-in-chandigarh", "innova-hycross-on-rent-in-chandigarh", "chandigarh-to-shimla-cab-service", "chandigarh-to-manali-cab-service", "family-tour-cab-in-chandigarh", "chandigarh-to-himachal-taxi-tour"],
  photos: { 2: CP.seatsCream, 5: CP.innova },
  offers: ["Innova Crysta for hills", "Innova Crysta for elders", "Innova Crysta airport pickup", "Innova Crysta tours"],
  sections: [
    { heading: "What makes the Crysta different", blocks: [
      p("The key differences are height, suspension and space. A higher seat makes it easier for elders to get in and out. Longer travel in the suspension softens bad patches. The second-row captain or bench seats give real legroom, and the third row, while best for children, adds capacity when needed."),
      table(["Feature", "What to expect"], [["Seats", "Six or seven passengers plus the driver, depending on the layout"], ["Ride height", "High, with good ground clearance"], ["Luggage", "Three to four medium bags with all rows in use"], ["Air conditioning", "Dual-zone vents for every row"], ["Ride", "Solid and quiet on hills and highways"]], "General characteristics; the assigned vehicle may vary."),
    ]},
    { heading: "Routes where the Crysta earns its rate", blocks: [
      table(["Route", "Approximate distance", "Why a Crysta"], [["Chandigarh to Shimla", "about 115 km", "A steady ride on hill bends"], ["Chandigarh to Manali", "about 310 km", "Legroom for eight to nine hours"], ["Chandigarh to Dharamshala", "about 240 km", "Comfort on the final climb"], ["Chandigarh to Dehradun", "about 170 km", "Space for luggage and students"], ["Chandigarh to Jaipur", "about 540 km", "A long highway day"]], "Approximate distances."),
      p("See our [Chandigarh to Manali cab service](/chandigarh-to-manali-cab-service) and [Chandigarh to Shimla cab service](/chandigarh-to-shimla-cab-service) pages for route detail."),
    ]},
    { heading: "Comfort for elders and children", blocks: [
      ol("The seat height lets elders sit without bending deeply.", "The wide doors help with a walker or a child seat.", "The calmer ride reduces car sickness.", "The second row has room for a small cushion or a blanket.", "The driver can use the front seat for anyone prone to nausea."),
      p("Tell us about any mobility needs when you book, and we plan the stops and the seating."),
    ]},
    { heading: "Crysta versus Ertiga versus Hycross", blocks: [
      table(["Point", "Ertiga", "Innova Crysta", "Innova Hycross"], [["Rate per km", "₹14", "₹16", "On request"], ["Seats", "Six", "Six or seven", "Seven or eight"], ["Ride", "Soft", "Solid", "Smooth and premium"], ["Best for", "Families on a budget", "Hills and elders", "Premium trips"]], "Published outstation rates; the Hycross is quoted on request."),
      p("See our [Innova Hycross on rent in Chandigarh](/innova-hycross-on-rent-in-chandigarh) page for the newer model."),
    ]},
    { heading: "Planning a long trip with a Crysta", blocks: [
      p("For a long trip, plan the day around the car. Start early, stop every two hours and keep warm clothes within reach. On multi-day trips, the driver's allowance covers his meals and rest. A well-planned day in a Crysta is gentler on everyone."),
    ]},
  ],
  faqs: [
    { question: "What is the Innova Crysta rate per km?", answer: "The published outstation rate is ₹16 per km, with a 15% advance to confirm." },
    { question: "What is the Delhi round trip fare for an Innova Crysta?", answer: "The published Delhi and Chandigarh round trip for an Innova Crysta is ₹8,000, with driver allowance, tolls and parking shown separately." },
    { question: "How many people fit in an Innova Crysta?", answer: "Six or seven passengers, depending on the layout. With a full load, luggage space is limited." },
    { question: "Is the Crysta best for Shimla and Manali?", answer: "It is our usual recommendation for hill roads, particularly with elders, children or heavy luggage." },
    { question: "Is the Crysta worth the extra rate over an Ertiga?", answer: "It is a ₹2 per km difference. If your group values legroom and a calmer ride on hill roads, it is worth it." },
    { question: "Can I book a Crysta for the airport?", answer: "Yes. Share your flight number and arrival time, and we plan the pickup." },
    { question: "Is a one-way Crysta available?", answer: "One-way fares for larger cars are on request. Enter your route in the search box to check the date." },
    { question: "Can I choose the colour or the model year?", answer: "We confirm the vehicle when your booking is accepted. Tell us if you have any special request." },
    { question: "How much advance do I pay?", answer: "A 15% advance confirms the booking." },
    { question: "Are tolls included?", answer: "They are shown as separate lines at current rates, so you see each item before you pay." },
  ],
})

export const HYCROSS = vehPage({
  slug: "innova-hycross-on-rent-in-chandigarh", name: "Innova Hycross on rent in Chandigarh", h1: "Innova Hycross in Chandigarh: Premium Comfort, Booked on Request", tagline: "The Premium MPV, Booked on Request",
  metaTitle: "Innova Hycross Cab in Chandigarh: On Request",
  metaDescription: "Looking for an Innova Hycross on rent in Chandigarh? See what the Hycross offers, how on-request booking works, and the Crysta alternative with published rates.",
  keywords: ["innova hycross on rent in chandigarh", "innova hycross taxi chandigarh", "hycross hire chandigarh", "premium taxi chandigarh", "innova hycross outstation"],
  intro: "The Innova Hycross is the newer, more refined sibling of the Crysta. It has a hybrid option, a car-like ride and a more premium cabin, and it is the vehicle people ask for when they want a smooth, quiet journey for a family, a business guest or a wedding party. Because Hycross cars are fewer in the market, we treat them as an on-request vehicle: we check availability for your date, confirm the rate and tell you before you pay. This page explains what to expect and what we offer if a Hycross is not free on your date.",
  quickQ: "Is the Innova Hycross available for rent in Chandigarh?", quickA: "A Hycross is booked **on request**. We check availability and quote the rate for your date before you pay. If it is not free, the **Innova Crysta at ₹16 per km** is the closest alternative.",
  cover: COVER.innova, rate: "On request", fareKm: 250, fareKmNote: "Reference round trip for a 250 km route each way, shown for the published classes. The Hycross rate is quoted on request.",
  fareHeading: "How Hycross pricing works", farePara: "We do not publish a fixed per-kilometer rate for the Hycross, because availability and cost vary by date. When you send a request, we confirm whether a Hycross is free and give you the figure. The table shows published rates for other classes, so that you have a reference point. Driver allowance, tolls and parking appear as separate lines.",
  bookHeading: "How to request an Innova Hycross",
  links: ["innova-crysta-on-rent-in-chandigarh", "wedding-car-rental-in-chandigarh", "corporate-taxi-service-in-chandigarh", "family-tour-cab-in-chandigarh", "ertiga-on-rent-in-chandigarh", "chandigarh-airport-taxi-service"],
  photos: { 2: CP.seatsWhite, 5: CP.guestsDriver },
  offers: ["Hycross on request", "Premium airport pickup", "Premium family trips", "Crysta alternative"],
  sections: [
    { heading: "What the Hycross offers", blocks: [
      p("The Hycross is built on a car-like platform, unlike the older Crysta, which is built on a truck-based frame. That gives it a smoother ride, less body roll and a quieter cabin. The second row has captain or bench seats, and many versions offer a wider cabin and a bigger glass area."),
      table(["Feature", "What to expect"], [["Seats", "Seven or eight, depending on the layout"], ["Ride", "Smooth and car-like"], ["Cabin", "Quiet, with a premium finish"], ["Fuel", "Petrol or petrol hybrid, depending on the car assigned"], ["Availability", "On request, subject to date"]], "General characteristics; the assigned vehicle may vary."),
    ]},
    { heading: "Hycross or Crysta: which one?", blocks: [
      table(["Point", "Innova Crysta", "Innova Hycross"], [["Rate", "₹16 per km, published", "On request"], ["Ride", "Solid and firm", "Smooth and car-like"], ["Hill roads", "A strong choice", "Comfortable; confirm for steep routes"], ["Availability", "Widely available", "Limited; subject to date"], ["Best for", "Hills, elders, long drives", "Premium trips and guests"]], "A general comparison."),
      p("If you need a car on a fixed date and cannot wait, the Crysta is the safer choice. See our [Innova Crysta on rent in Chandigarh](/innova-crysta-on-rent-in-chandigarh) page."),
    ]},
    { heading: "Who asks for a Hycross", blocks: [
      ol("Business guests who want a quiet, premium arrival.", "Families who value a smooth ride on a long highway.", "Wedding parties where the car is part of the occasion.", "Travelers who find truck-based vehicles harsh.", "Anyone who wants a newer car for a special trip."),
      p("For events, see our [wedding car rental in Chandigarh](/wedding-car-rental-in-chandigarh) page."),
    ]},
    { heading: "How the request works", blocks: [
      p("Send your date, pickup, drop and number of passengers. We check whether a Hycross is free. If it is, we confirm the rate before you pay the advance. If it is not, we offer an Innova Crysta and tell you the rate. There is no obligation, and you pay only after you accept the quote."),
    ]},
  ],
  faqs: [
    { question: "Is the Innova Hycross available in Chandigarh?", answer: "It is available on request, subject to your date. We check and confirm before you pay." },
    { question: "What is the Hycross rate?", answer: "We do not publish a fixed rate. We quote it for your date and confirm it before you pay the advance." },
    { question: "How many people fit in a Hycross?", answer: "Seven or eight passengers, depending on the layout." },
    { question: "What if the Hycross is not available?", answer: "We offer an Innova Crysta at the published ₹16 per km, and you decide whether to book it." },
    { question: "Is the Hycross better than the Crysta?", answer: "It is smoother and quieter, while the Crysta is a firm favourite for hill roads. The better choice depends on your route." },
    { question: "Can I book a Hycross for a wedding?", answer: "You can request one. Share the date, the venue and the number of guests." },
    { question: "Is a Hycross good for the airport?", answer: "Yes, if one is available on your date. Share your flight number and arrival time." },
    { question: "Is a one-way Hycross available?", answer: "On request. Share your route and date, and we confirm the options." },
    { question: "How much advance do I pay?", answer: "A 15% advance confirms the booking once you accept the quote." },
    { question: "Are tolls included?", answer: "They are shown as separate lines at current rates, so you see each item before you pay." },
  ],
})

export const TEMPO = vehPage({
  slug: "tempo-traveller-on-rent-in-chandigarh", name: "Tempo Traveller on rent in Chandigarh", h1: "Hire a Tempo Traveller in Chandigarh for Groups of 9 to 12", tagline: "Group Travel for Nine to Twelve People",
  metaTitle: "Tempo Traveller in Chandigarh: ₹26/km Group Cab",
  metaDescription: "Hire a Tempo Traveller in Chandigarh at Rs 26 per km for groups of 9 to 12. See seats, luggage, round trip fares, best routes and how to plan a group trip.",
  keywords: ["tempo traveller on rent in chandigarh", "tempo traveller chandigarh", "12 seater tempo traveller chandigarh", "group taxi chandigarh", "tempo traveller for shimla manali"],
  intro: "A Tempo Traveller changes how a group travels. Instead of three cars, with three drivers and three separate arrival times, one vehicle carries nine to twelve people together, with luggage space behind and pushback seats for long drives. In Chandigarh it is the standard choice for family gatherings, pilgrim parties, school and college trips, corporate outings and wedding guests. This page explains the seating, the rates, the routes it suits, the hill roads where it needs care and the planning needed to keep a large group comfortable.",
  quickQ: "What is the Tempo Traveller rate in Chandigarh?", quickA: "Our published outstation rate for a Tempo Traveller is **₹26 per km**, with a **15% advance**. It seats **up to twelve**. The published Delhi and Chandigarh round trip is **₹13,000**.",
  cover: COVER.tempo, rate: "₹26", fareKm: 250, fareKmNote: "Reference round trip for a 250 km route each way. This matches the published Delhi and Chandigarh round trip of ₹13,000 for a Tempo Traveller. Driver allowance, tolls, parking and state taxes are listed separately.",
  fareHeading: "Tempo Traveller rate and a worked example", farePara: "A Tempo Traveller is priced at ₹26 per km. On a 250 km route each way, a round trip covers 500 km, so the base distance charge is ₹13,000. Split among twelve people, that is a little over ₹1,000 each, which is often cheaper than three separate cars. Driver allowance, tolls and parking appear as separate lines.",
  bookHeading: "How to book a Tempo Traveller",
  links: ["chandigarh-to-shimla-manali-tour-package", "wedding-car-rental-in-chandigarh", "corporate-taxi-service-in-chandigarh", "chandigarh-to-himachal-taxi-tour", "chandigarh-to-punjab-taxi-tour", "family-tour-cab-in-chandigarh"],
  photos: { 2: CP.tempoLed, 5: CP.tempoPink },
  offers: ["Tempo Traveller for groups", "Tempo Traveller for tours", "Tempo Traveller for weddings", "Tempo Traveller for corporate trips"],
  sections: [
    { heading: "What a Tempo Traveller offers", blocks: [
      p("A Tempo Traveller is a van with a high roof, rows of pushback seats and a luggage area at the rear. Most carry nine to twelve passengers, with air conditioning vents for every row and a music system for long drives. Some have LED lighting inside, as the cabin in our photos shows."),
      table(["Feature", "What to expect"], [["Seats", "Nine to twelve passengers plus the driver"], ["Luggage", "A rear compartment and a roof carrier on request"], ["Seating", "Pushback seats with headrests"], ["Air conditioning", "Yes, with vents for every row"], ["Ride", "Stable on highways; needs care on narrow hill roads"]], "General characteristics; the assigned vehicle may vary."),
    ]},
    { heading: "Group trips where a Tempo Traveller wins", blocks: [
      ol("A family gathering where everyone should arrive together.", "A pilgrim party to Amritsar, Haridwar or Vaishno Devi.", "A school or college trip.", "A corporate outing or conference transfer.", "Wedding guests moving between a hotel and a venue."),
      p("See our [wedding car rental in Chandigarh](/wedding-car-rental-in-chandigarh) and [corporate taxi service in Chandigarh](/corporate-taxi-service-in-chandigarh) pages for event plans."),
    ]},
    { heading: "Routes and hill roads", blocks: [
      table(["Route", "Approximate distance", "Comment"], [["Chandigarh to Shimla", "about 115 km", "Fine, with a driver used to hill bends"], ["Chandigarh to Manali", "about 310 km", "Pushback seats help on a nine-hour drive"], ["Chandigarh to Amritsar", "about 230 km", "A flat, easy run for a group"], ["Chandigarh to Delhi", "about 250 km", "Published fares apply"], ["Chandigarh to Haridwar", "about 210 km", "A common pilgrim route"]], "Approximate distances."),
      p("Narrow hill lanes, as in McLeod Ganj or Mussoorie, restrict where a van can stop. Tell us your hotel, and we confirm the nearest drop point."),
    ]},
    { heading: "Planning a large group", blocks: [
      ol("Confirm the headcount, including children.", "Count the bags, and note large items.", "Choose a meeting point and a time.", "Plan stops every two hours for a long drive.", "Share one contact person with the driver.", "Agree on meal stops before the trip."),
    ]},
    { heading: "Tempo Traveller versus several cars", blocks: [
      table(["Point", "One Tempo Traveller", "Three cars"], [["Arrival", "Together", "Separate"], ["Drivers", "One", "Three"], ["Cost for 12 people on 500 km", "₹13,000 base distance charge", "Three Ertigas at ₹7,000 each is ₹21,000"], ["Luggage", "A shared compartment", "Space in each boot"], ["Flexibility", "One schedule", "Independent schedules"]], "Indicative base distance charges at published rates."),
    ]},
  ],
  faqs: [
    { question: "What is the Tempo Traveller rate per km?", answer: "The published outstation rate is ₹26 per km, with a 15% advance to confirm." },
    { question: "How many people fit in a Tempo Traveller?", answer: "Up to twelve passengers besides the driver, depending on the layout." },
    { question: "What is the Delhi round trip fare?", answer: "The published Delhi and Chandigarh round trip for a Tempo Traveller is ₹13,000, with driver allowance, tolls and parking shown separately." },
    { question: "Can a Tempo Traveller go to Shimla and Manali?", answer: "Yes, with a driver used to hill roads. Narrow lanes in some towns restrict where it can stop." },
    { question: "How much luggage can a Tempo Traveller carry?", answer: "A rear compartment holds several bags, and a roof carrier is available on request. Share your luggage list in advance." },
    { question: "Is a one-way Tempo Traveller available?", answer: "One-way fares for larger vehicles are on request. Share your route and date." },
    { question: "Can I book a Tempo Traveller for a wedding?", answer: "Yes. Share the date, the venue and the number of guests, and we plan the pickups." },
    { question: "How much advance do I pay?", answer: "A 15% advance confirms the booking." },
    { question: "Are tolls included?", answer: "They are shown as separate lines at current rates, so you see each item before you pay." },
    { question: "Is a Tempo Traveller cheaper than three cars?", answer: "For a full group of twelve, it often is, and everyone arrives together." },
  ],
})
