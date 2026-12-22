import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER } from "./helpers"

export const RAILWAY = mk({
  slug: "chandigarh-railway-station-taxi",
  name: "Chandigarh railway station taxi",
  h1: "Chandigarh Railway Station Cab for Day and Late-Night Trains",
  tagline: "Pickup and Drop for Every Train",
  metaTitle: "Chandigarh Station Cab: Pickup, Drop & Late Trains",
  metaDescription: "Book a Chandigarh railway station taxi for day and late-night trains. Share your train number, get driver details first and go to the city, Mohali or hills.",
  keywords: ["chandigarh railway station taxi", "chandigarh railway station cab", "taxi from chandigarh station to shimla", "chandigarh junction taxi booking", "chandigarh station to airport cab"],
  intro: "A railway station is where a cab booking is tested hardest. Trains run late, platforms are crowded, and a passenger with luggage and children does not want to haggle at the taxi stand at midnight. Chandigarh's station is the point where travelers from Delhi, Punjab, Haryana and beyond step off a train and need one last leg to a hotel, a home, a hospital or a hill road. This page explains how a railway station taxi works with us, how to handle delays, how long the main drives take, and what to tell us before your train leaves.",
  quick: { q: "How do I book a taxi from Chandigarh railway station?", a: "Enter the station as your pickup and your destination as the drop, add your **train number** and **arrival time**, and read the **fare lines**. The driver follows the train status, and his name, phone number and car plate reach you before you travel." },
  cover: COVER.chd,
  mapFrom: "Chandigarh+Railway+Station",
  mapTo: "Chandigarh+Sector+17",
  mapTitle: "Station to Sector 17",
  ctaLabel: "Book a Station Taxi",
  serviceName: "Chandigarh railway station taxi",
  crumb: "Chandigarh railway station taxi",
  vehiclesTitle: "Cars for Railway Station Transfers",
  faqTitle: "Chandigarh railway station taxi: frequently asked questions",
  offers: ["Station pickup", "Station drop", "Station to airport taxi", "Station to Shimla taxi"],
  photos: { 2: CP.guestsDriver, 6: CP.tempoPink },
  links: ["chandigarh-airport-taxi-service", "local-taxi-service-in-chandigarh", "chandigarh-tricity-cab-service", "chandigarh-to-shimla-cab-service", "sedan-taxi-in-chandigarh", "one-way-taxi-service-in-chandigarh"],
  sections: [
    { heading: "Why book a station taxi in advance", blocks: [
      p("Railway stations draw touts and quoted prices that change with the hour. A pre-booked cab replaces that uncertainty with a written fare and a named driver. It matters most in three situations: a late-night arrival, a trip with children or elders, and a transfer to a place that is hard to find, such as a village or a hill hotel."),
      p("There is another benefit that people notice only once they have used it. The driver tracks the train, so a delay of two hours does not mean a wasted trip or a missed ride. You step off, call the number you were given and walk to the car."),
    ]},
    { heading: "How the pickup works from the platform to the car", blocks: [
      ol(
        "You send the train number, the date, the coach if you know it and the number of passengers and bags.",
        "We follow the running status, and the driver arrives at the station near the time the train is due.",
        "You receive his name, phone number and car plate before you leave home.",
        "When you step off, you call or message him and he tells you where the car is parked.",
        "He helps with your bags and drives to your drop."
      ),
      p("Station parking is crowded, so the driver may wait outside the main entrance or at a nearby lot. If you cannot find him, call. If you are unsure about a car or driver who approaches you, do not go with them unless the details match what we sent."),
    ]},
    { heading: "Late trains, early trains and waiting", blocks: [
      p("Indian trains run late more often than flights, and long delays are not unusual in winter fog. Because the driver follows the train, a delay does not change your booking. For a very long delay, message us, and we will confirm whether the driver should wait or return at a later time."),
      p("Early arrivals are rarer but possible. If your train comes in early, call the driver as soon as you reach the platform, and he will come to the pickup point. Waiting beyond a reasonable window can be charged, and the terms are shown in the quote."),
      table(["Situation", "What to do"], [
        ["Train delayed by under an hour", "Nothing; the driver follows the status"],
        ["Train delayed by several hours", "Message us; the plan is adjusted"],
        ["Train cancelled", "Tell us as soon as you know, and we help you cancel or reschedule"],
        ["You miss your connection", "Send us the new train details and we update the booking"],
      ], "Handling delays and changes."),
    ]},
    { heading: "Where the station sits and how long the drives take", blocks: [
      p("The railway station is on the city side of Chandigarh, with roads leading to the main sectors, the airport road and the highways to Panchkula, Mohali and Zirakpur. From here, most hotels in the central sectors are a short drive. The figures below are approximate, and traffic changes them."),
      table(["From the station to", "Approximate distance", "Usual drive time"], [
        ["Sector 17 market area", "about 5 to 7 km", "15 to 30 minutes"],
        ["Rock Garden and Sukhna Lake", "about 7 to 9 km", "20 to 35 minutes"],
        ["Mohali Phase 8", "about 12 to 15 km", "25 to 45 minutes"],
        ["Panchkula", "about 10 to 14 km", "25 to 45 minutes"],
        ["Chandigarh airport", "about 15 to 20 km", "30 to 55 minutes"],
        ["Kasauli", "about 60 km", "1 hour 30 minutes to 2 hours"],
        ["Shimla", "about 115 km", "3 hours 30 minutes to 4 hours 30 minutes"],
      ], "Approximate figures; peak hours add time."),
    ]},
    { heading: "Station to hospital and family visits", blocks: [
      p("A large share of the travelers who step off a train in Chandigarh are going to hospitals, either as patients or as attendants. They often arrive tired and anxious, and some need help getting into a car. When you book, tell us if the passenger needs a hand or a car with easy steps, and give the hospital or clinic name and its gate."),
      p("If you are visiting a relative, share the address and a landmark. In sector-based addresses the same number can exist in several sectors, so the sector name matters as much as the house number."),
    ]},
    { heading: "Station to the hills: Shimla, Kasauli and beyond", blocks: [
      p("Many travelers use Chandigarh as the rail gateway to Himachal. After the train, a taxi goes up through Zirakpur and Parwanoo to Kasauli or Shimla. It is best to arrive by an early train and travel in daylight, because hill roads are tiring at night."),
      p("If your train arrives late, consider a night in a hotel in Chandigarh or Zirakpur and driving up in the morning. For a route-specific plan, see our [Chandigarh to Shimla cab service](/chandigarh-to-shimla-cab-service) page. For day trips, our [Kasauli cab service](/chandigarh-to-kasauli-cab-service) page is useful."),
    ]},
    { heading: "Station and airport connections", blocks: [
      p("Some travelers take a train to Chandigarh and then a flight from the airport, or the reverse. The station and the airport are on different sides of the city, and the drive between them is longer than it looks on a map. Leave a margin of at least 45 minutes beyond the expected drive time for traffic, especially at peak hours."),
      p("Our [Chandigarh airport taxi service](/chandigarh-airport-taxi-service) page explains the airport side of the journey in detail."),
    ]},
    { heading: "Choosing a car for a station transfer", blocks: [
      table(["Car", "Suits", "Notes"], [
        ["Sedan", "1 to 3 people with two bags", "Right for most city transfers"],
        ["Ertiga or Carens", "A family or several bags", "Room for strollers and extra luggage"],
        ["Innova Crysta", "Elders and long transfers", "Higher seat and easier entry"],
        ["Tempo Traveller", "Groups of 9 to 12", "Pilgrim and family parties"],
      ], "We confirm the exact car when your booking is accepted."),
      p("If you are arriving with a group, tell us the number of people and bags. One group van is easier than three cars at a crowded station."),
    ]},
    { heading: "What the fare shows", blocks: [
      ol(
        "**Distance charge** between the station and your drop.",
        "**Parking and station access charges,** where they apply.",
        "**Waiting time** beyond the included window.",
        "**Night charge** for very late arrivals.",
        "**Tolls** on the route, at current rates.",
        "**GST** as applicable."
      ),
      p("We do not print a station fare on this page, since it depends on the exact address. Enter your pickup and drop in the search box, and the amount appears before you pay."),
    ]},
    { heading: "Safety for solo and night travelers", blocks: [
      p("Arriving alone at night is a situation worth planning. Share the driver's name, phone number and car plate with someone at home. Check the plate when you see the car. Sit in the back seat on the side of your choice, and keep your phone charged."),
      p("If anything feels wrong, call our support team immediately. We are reachable by phone and WhatsApp, and we can stay on the line until you are at your destination."),
    ]},
    { heading: "How to book your station taxi", blocks: [
      ol(
        "Enter the station and your destination in the search box.",
        "Add the date, the train number and the time.",
        "Choose the car and read the fare lines.",
        "Pay the advance to confirm.",
        "Receive the driver's details before your train."
      ),
      p("For the full picture, visit the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page."),
    ]},
  ],
  faqs: [
    { question: "How do I book a taxi from Chandigarh railway station?", answer: "Enter the station as your pickup, add your train number and arrival time, choose a car and pay the advance. Your driver's details reach you before you travel." },
    { question: "Will the driver wait if my train is late?", answer: "Yes. We follow the train status, so a delay does not cancel the pickup. For a very long delay, message us and we confirm the plan." },
    { question: "How far is Chandigarh railway station from the airport?", answer: "The airport is about 15 to 20 km from the station, and the drive takes 30 to 55 minutes depending on traffic. Leave a margin if you are catching a flight." },
    { question: "Can I book a station taxi to Shimla?", answer: "Yes. Shimla is about 115 km away and takes three and a half to four and a half hours. If your train arrives late, a night in Chandigarh and a morning drive is safer." },
    { question: "How long does it take to reach Sector 17 from the station?", answer: "About 15 to 30 minutes in normal traffic. Peak hours can add time." },
    { question: "Can I book a taxi for a late-night train?", answer: "Yes. Tell us the train number and arrival time. A night charge may apply for very late hours, and it is shown before you confirm." },
    { question: "Where does the driver meet me at the station?", answer: "He waits near the main entrance or at a nearby lot, and tells you the exact spot when you call. Always match the details we sent." },
    { question: "Can I book a taxi for a patient arriving by train?", answer: "Yes. Tell us if the passenger needs help, and give the hospital name and gate. We suggest a car with easy steps and a patient driver." },
    { question: "Which car is best for a family arriving by train?", answer: "An Ertiga or Carens suits a family with several bags. A sedan is enough for up to three people with two bags." },
    { question: "Can I book a group van from the station?", answer: "Yes. A Tempo Traveller seats up to twelve. Send the number of people, the bags and the train details, and we confirm the vehicle." },
  ],
})
