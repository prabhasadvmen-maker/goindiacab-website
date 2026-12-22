import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER } from "./helpers"

export const TRICITY = mk({
  slug: "chandigarh-tricity-cab-service",
  name: "Chandigarh tricity cabs",
  h1: "Tricity Cabs Across Chandigarh, Mohali, Panchkula & Zirakpur",
  tagline: "Chandigarh, Mohali and Panchkula",
  metaTitle: "Tricity Cab: Chandigarh, Mohali & Panchkula",
  metaDescription: "Book a tricity cab across Chandigarh, Mohali, Panchkula and Zirakpur. Point-to-point or hourly rides, with car, fare and driver shown before you confirm.",
  keywords: ["chandigarh tricity cab service", "tricity taxi", "mohali panchkula chandigarh cab", "zirakpur taxi service", "chandigarh mohali taxi"],
  intro: "The word tricity describes a place that is not quite one city. Chandigarh is a Union Territory, Mohali belongs to Punjab and Panchkula to Haryana, yet the three run into each other so closely that a resident may cross two borders on the way to dinner. Zirakpur, Kharar and Derabassi add a ring of fast-growing towns beyond. For a cab, that means one booking can cross several administrative lines, and the usual city rules do not quite apply. This page explains how tricity taxis work, the main routes between the three cities, and how to plan a day that crosses them.",
  quick: { q: "Can I book a cab that runs between Chandigarh, Mohali and Panchkula?", a: "Yes. A tricity ride is treated as a local trip. Enter your **pickup and drop** with the sector or phase number, pick a car and read the **fare lines**. For several stops, the **Hourly Rentals** tab is usually better value." },
  cover: COVER.chd,
  mapFrom: "Mohali",
  mapTo: "Panchkula",
  mapTitle: "Mohali to Panchkula via Chandigarh",
  ctaLabel: "Book a Tricity Cab",
  serviceName: "Chandigarh tricity cab service",
  crumb: "Chandigarh tricity cab service",
  vehiclesTitle: "Cars for Tricity Rides",
  faqTitle: "Chandigarh tricity cab: frequently asked questions",
  offers: ["Chandigarh to Mohali taxi", "Chandigarh to Panchkula taxi", "Zirakpur taxi", "Tricity hourly cab"],
  photos: { 1: CP.seatsTan, 7: CP.guestsDriver },
  links: ["local-taxi-service-in-chandigarh", "chandigarh-airport-taxi-service", "chandigarh-sightseeing-taxi", "corporate-taxi-service-in-chandigarh", "chandigarh-railway-station-taxi", "sedan-taxi-in-chandigarh"],
  sections: [
    { heading: "What the tricity is and why cabs treat it as one", blocks: [
      p("Chandigarh was built first, in the 1950s, as the planned capital of Punjab and later of Haryana as well. As the city filled, development spilled to the east and west. Mohali, officially Sahibzada Ajit Singh Nagar, grew in Punjab with an industrial and IT focus. Panchkula grew in Haryana as a residential and administrative extension. The three share roads, bus services and a daily flow of people who live in one and work in another."),
      p("For a traveler, the important point is that these are practical neighbours. A hotel in Mohali may be closer to the airport and a hospital in Chandigarh, while a friend's house in Panchkula may be on the far side of the city. A cab that treats all three as one local area saves you from rebooking at every border."),
    ]},
    { heading: "Main routes inside the tricity and how long they take", blocks: [
      table(["Route", "Approximate distance", "Usual drive time"], [
        ["Chandigarh Sector 17 to Mohali Phase 7", "about 10 to 12 km", "25 to 40 minutes"],
        ["Chandigarh Sector 17 to Panchkula Sector 5", "about 8 to 10 km", "20 to 35 minutes"],
        ["Mohali Phase 8 to Panchkula", "about 18 to 22 km", "35 to 55 minutes"],
        ["Chandigarh to Zirakpur", "about 14 to 16 km", "30 to 50 minutes"],
        ["Mohali to Kharar", "about 12 to 15 km", "25 to 40 minutes"],
        ["Chandigarh airport to Panchkula", "about 20 to 25 km", "40 to 60 minutes"],
        ["Panchkula to Pinjore", "about 15 to 20 km", "30 to 45 minutes"],
      ], "Approximate figures; traffic and road works change the time."),
      p("These times assume ordinary traffic. The routes that cross between cities are most crowded around the Tribune Chowk, the Zirakpur junction and the airport road."),
    ]},
    { heading: "Crossing borders inside the tricity", blocks: [
      p("Because the three cities belong to different administrative units, commercial vehicles are subject to the rules of each. In practice, tricity rides are a routine part of a taxi's day, and a booking that runs inside the area is handled as a local trip. For longer journeys that leave the tricity, state taxes and entry charges can apply, and our quote lists them on a separate line."),
      p("If your plan is unusual, such as a long hourly booking that visits Mohali, Panchkula and a hill town, tell us when you book and we will price it correctly."),
    ]},
    { heading: "Chandigarh: sectors, markets and the capital", blocks: [
      p("The Chandigarh core is where most visitors begin. The Capitol Complex, the Rock Garden and Sukhna Lake lie to the north. Sector 17 is the central plaza. Sectors 8 to 11 hold government offices, hospitals and institutions. The south has residential sectors, and Industrial Area hosts factories, showrooms and the Elante mall."),
      p("Cab drivers use the numbered sectors as a map. Give the sector number and a landmark, and your pickup will be accurate. For a day of sightseeing in the city, our [Chandigarh sightseeing taxi](/chandigarh-sightseeing-taxi) page gives a complete plan."),
    ]},
    { heading: "Mohali: airport, IT City and the stadium", blocks: [
      p("Mohali is the home of the airport, the IT City, many hospitals and a growing set of housing societies. It is a common choice for travelers who want a hotel near the airport, and for business visitors to the IT campuses. Phases numbered from 1 to 11 are laid out like the Chandigarh sectors, and Sector numbers (such as Sector 70 or 71) continue further out."),
      p("The traffic at the Mohali end tends to peak when offices open and close, and when matches or events are held at the stadium. If you have a flight, allow extra time on event days."),
    ]},
    { heading: "Panchkula: Haryana's gateway to the hills", blocks: [
      p("Panchkula is quieter and greener than the other two. It is the starting point for trips to Pinjore Gardens, Morni Hills and the Kalka road towards Shimla. Many hotels and guest houses here are used by families who want a calmer base than Sector 17."),
      p("The road from Panchkula to Pinjore and Kalka is a main route to the hills, and traffic is heavy at weekends. If you are going to Shimla from Panchkula, start early to beat the weekend rush."),
    ]},
    { heading: "Zirakpur, Kharar and the outer ring", blocks: [
      p("Zirakpur sits on the highway to Ambala and Delhi, and on the road to Shimla through Parwanoo. It has grown into a town of malls, residential towers and highway hotels, and it is the point where the tricity ends and the hills begin. The Zirakpur junction is among the slowest on the route, so a driver who knows the lanes saves time."),
      p("Kharar and Derabassi lie further out. They are growing quickly with housing and colleges. A cab booking from there should include a clear landmark, because the addresses are newer and less well mapped."),
    ]},
    { heading: "Hourly bookings across the tricity", blocks: [
      p("If you plan to visit all three cities in a day, an hourly booking is usually the best fit. The car stays with you, the driver learns your plan and you are not rebooking at every border. A common plan is a morning in Chandigarh, lunch in Mohali, an afternoon in Panchkula and a return to the hotel in the evening."),
      p("Use the Hourly Rentals tab in the search box to compare plans, or send your list of places on WhatsApp, and we will suggest one. For the same booking within Chandigarh only, see our [local taxi service in Chandigarh](/local-taxi-service-in-chandigarh) page."),
    ]},
    { heading: "Business travel across the tricity", blocks: [
      p("Business travelers often move between the Industrial Area, the Mohali IT City and offices in Panchkula in a single day. A tricity cab with a driver who waits is faster than ordering a new car after each meeting. Our team can set up a plan for visiting teams, with a clear list of addresses and times."),
      p("For regular business needs, see our [corporate taxi service in Chandigarh](/corporate-taxi-service-in-chandigarh) page."),
    ]},
    { heading: "Choosing a car for the tricity", blocks: [
      table(["Car", "Suits", "Notes"], [
        ["Sedan", "1 to 3 people", "Easy to park and economical"],
        ["Ertiga or Carens", "A family of up to 6", "Room for shopping bags"],
        ["Innova Crysta", "Elders and long hourly days", "Higher seat and a steady ride"],
        ["Tempo Traveller", "Groups of 9 to 12", "Weddings, school trips and events"],
      ], "We confirm the exact car when your booking is accepted."),
      p("For one or two passengers, a sedan is the simplest option. See our [sedan taxi in Chandigarh](/sedan-taxi-in-chandigarh) page for details."),
    ]},
    { heading: "What the fare shows", blocks: [
      ol(
        "**Distance or hourly charge** for the plan you choose.",
        "**Extra kilometers or hours** beyond the plan.",
        "**Parking** at paid lots.",
        "**State taxes** where a longer trip crosses a border.",
        "**Night charge** for very late rides.",
        "**GST** as applicable."
      ),
      p("The fare depends on the plan and the date, so we do not print one here. Enter your route in the search box to see the amount before you pay."),
    ]},
    { heading: "How to book your tricity cab", blocks: [
      ol(
        "Enter your pickup and drop with the sector or phase number.",
        "Choose point-to-point or the Hourly Rentals tab.",
        "Pick the car and read the fare lines.",
        "Pay the advance to confirm.",
        "Receive the driver's name, phone number and car plate before the ride."
      ),
      p("Return to the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page for the full set of options."),
    ]},
  ],
  faqs: [
    { question: "Can I book a cab from Chandigarh to Mohali?", answer: "Yes. Chandigarh to Mohali is a local tricity ride of about 10 to 12 km. Give the phase or sector and a landmark, and the fare appears before you pay." },
    { question: "How long does it take to go from Chandigarh to Panchkula by cab?", answer: "About 20 to 35 minutes in normal traffic for the nearer sectors. Peak hours can add time." },
    { question: "Is a tricity cab the same as a local taxi?", answer: "Yes. Rides inside Chandigarh, Mohali and Panchkula are treated as local trips. Longer journeys outside the tricity are outstation trips." },
    { question: "Can I book a cab to Zirakpur?", answer: "Yes. Zirakpur is about 14 to 16 km from Chandigarh and takes 30 to 50 minutes, depending on the Zirakpur junction traffic." },
    { question: "Are there extra charges for crossing between Chandigarh, Mohali and Panchkula?", answer: "Tricity rides are routine local trips. If a longer journey crosses a state border, state taxes appear on a separate line in the quote." },
    { question: "Can I hire a car by the hour in the tricity?", answer: "Yes. Choose the Hourly Rentals tab in the search box to compare plans. An hourly car suits a day that includes several cities." },
    { question: "Which area is best to stay in for the airport?", answer: "Mohali is closest to the airport. Chandigarh central sectors are 30 to 50 minutes away, and Panchkula is farther." },
    { question: "Can I book a cab for a business day across the tricity?", answer: "Yes. Send the list of addresses and times, and we assign a car and a driver for the day." },
    { question: "How do I give my address to the driver?", answer: "Give the sector or phase number, the house number and a landmark. Addresses with the same number can exist in several sectors." },
    { question: "Which car is best for the tricity?", answer: "A sedan is easy to park and economical for one to three people. An Ertiga suits a family. For a group, a Tempo Traveller is better." },
  ],
})
