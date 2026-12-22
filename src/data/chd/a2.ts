import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER } from "./helpers"

export const AIRPORT_TAXI = mk({
  slug: "chandigarh-airport-taxi-service",
  name: "Chandigarh airport taxi",
  h1: "Chandigarh Airport Cab: Met at Arrivals, Timed to Your Flight",
  tagline: "Pickup and Drop, Timed to Your Flight",
  metaTitle: "Chandigarh Airport Cab with Flight Tracking",
  metaDescription: "Book a Chandigarh airport taxi for arrivals and departures at Mohali. Add your flight number, get driver details first and go to the city, Shimla or Amritsar.",
  keywords: ["chandigarh airport taxi service", "chandigarh airport cab", "taxi from chandigarh airport to shimla", "mohali airport taxi", "chandigarh airport to amritsar taxi"],
  intro: "Chandigarh International Airport, named after Shaheed Bhagat Singh, sits at Mohali and serves a region far bigger than the city it is named for. Passengers land here to go to Chandigarh, Panchkula and Mohali, but also to Shimla, Kasauli, Ludhiana, Patiala, Ambala and the hill roads beyond. That mix shapes what a good airport taxi needs: a driver who is waiting when you land, a car that suits the next leg of your journey, and a plan for the hills if you are heading up. This page covers how the pickup works, how long the main drives take, and what to tell us before you travel.",
  quick: { q: "How do I book a taxi from Chandigarh airport?", a: "Enter the airport as your pickup and your destination as the drop, add your **flight number** and the number of bags, and read the **fare lines**. The driver follows your landing time, meets you at the arrival area and his details reach you before you fly." },
  cover: COVER.chd,
  mapFrom: "Chandigarh+International+Airport",
  mapTo: "Chandigarh+Sector+17",
  mapTitle: "Chandigarh Airport to Sector 17",
  ctaLabel: "Book an Airport Taxi",
  serviceName: "Chandigarh airport taxi service",
  crumb: "Chandigarh airport taxi service",
  vehiclesTitle: "Cars for Airport Transfers",
  faqTitle: "Chandigarh airport taxi: frequently asked questions",
  offers: ["Airport pickup", "Airport drop", "Airport to Shimla taxi", "Airport to Amritsar taxi"],
  photos: { 3: CP.vanFront, 7: CP.guestsDriver },
  links: ["chandigarh-to-shimla-cab-service", "chandigarh-railway-station-taxi", "chandigarh-tricity-cab-service", "innova-crysta-on-rent-in-chandigarh", "one-way-taxi-service-in-chandigarh", "local-taxi-service-in-chandigarh"],
  sections: [
    { heading: "Where the airport is and how the drives work", blocks: [
      p("The airport is on the south-eastern edge of the tricity, in Mohali's territory, and it shares its airfield with the Indian Air Force. That position explains most of what matters for a taxi. The airport is closer to Mohali and Zirakpur than to the middle of Chandigarh, and every route to the hills or to the north passes through the congested Zirakpur and Kharar belts."),
      table(["From the airport to", "Approximate distance", "Usual drive time"], [
        ["Mohali (Phase 7 and Phase 8)", "about 5 to 8 km", "15 to 30 minutes"],
        ["Zirakpur", "about 12 km", "25 to 40 minutes"],
        ["Chandigarh Sector 17", "about 15 km", "30 to 50 minutes"],
        ["Panchkula", "about 20 to 25 km", "40 to 60 minutes"],
        ["Kasauli", "about 70 km", "1 hour 45 minutes to 2 hours 30 minutes"],
        ["Shimla", "about 130 km", "3 hours 30 minutes to 4 hours 30 minutes"],
        ["Amritsar", "about 230 km", "4 hours to 5 hours"],
        ["Ludhiana", "about 105 km", "2 hours to 2 hours 30 minutes"],
      ], "Approximate figures; traffic, weather and road works change the time."),
      p("Distances to Shimla and Amritsar are from the city side, so they are approximate for the airport. Your quote is based on the exact pickup and drop."),
    ]},
    { heading: "How an airport pickup works from landing to the car", blocks: [
      p("Most arrival problems come from not knowing where to look. The process on our side is simple, and it is worth knowing before you land."),
      ol(
        "You send the flight number, the date, the passenger count and the bags when you book.",
        "We follow the flight status, so a delay does not leave the driver waiting at the wrong hour.",
        "Your driver's name, phone number and car plate reach you before you fly.",
        "After you collect your bags, you call or message the driver on the number we sent.",
        "He meets you at the agreed point outside the arrival area and takes you to the car."
      ),
      p("Parking close to the terminal is controlled, so the driver may wait a short walk away and come to meet you. If you cannot find him, call the number, or call our support team. Never accept a ride from someone who approaches you in the arrival hall and does not match the details you were sent."),
    ]},
    { heading: "Flight delays, early arrivals and waiting", blocks: [
      p("Flights land early, late or on time, and a good airport booking handles all three. Because we follow the flight, a delay of an hour or two does not change anything for you. For very long delays or cancellations, please message us as soon as you know, and we will plan the next step with you."),
      p("An early arrival is also common, especially for morning flights. If you land early and your driver is not there yet, call the number you were given, and he will come. Waiting time beyond a reasonable window can be charged, and the terms are shown in your quote. If your flight is domestic and you have no checked bags, tell us, because you may reach the exit faster than the usual estimate."),
    ]},
    { heading: "Airport to Chandigarh, Mohali and Panchkula", blocks: [
      p("The city drives are short, but the airport road meets busy junctions. From the airport to central Chandigarh the route usually runs along the Airport Road and into the Chandigarh sectors. For Mohali, the drive is shorter and often smoother. Panchkula lies on the far side of Chandigarh, so it takes longer than the distance suggests."),
      p("If you are staying in a hotel, give the driver the hotel's exact name and sector. If you are visiting a friend, send the house number and a landmark. For a transfer between the airport and the railway station, see our [Chandigarh railway station taxi](/chandigarh-railway-station-taxi) page."),
    ]},
    { heading: "Airport to Shimla, Kasauli and the hills", blocks: [
      p("Many arrivals at this airport are bound for Himachal. The road to Shimla runs through Zirakpur, Parwanoo, Solan and the Shimla bypass, and the drive is slower on the hill sections than on the plains. Kasauli turns off earlier and is a shorter, quieter trip."),
      p("An airport transfer to the hills is a different journey from a city ride. Pick a car with a steady ride, such as an Ertiga or an Innova Crysta. If you land late in the evening, think carefully about driving up at night. Hill roads are narrower after dark, and an overnight stay in Chandigarh or Zirakpur is often more comfortable. For the full details of the hill route, see our [Chandigarh to Shimla cab service](/chandigarh-to-shimla-cab-service) page."),
    ]},
    { heading: "Airport to Amritsar, Ludhiana and Punjab", blocks: [
      p("The airport is also used by travelers heading to the plains of Punjab. Ludhiana is about two hours away, Patiala about an hour and a half, and Amritsar four to five hours. For these trips a sedan or an Ertiga is usually enough."),
      p("Amritsar is a long road after a flight, and many pilgrims go in two stages, stopping for the night in Jalandhar or Ludhiana. If you want to plan the full trip, see our [Chandigarh to Amritsar cab service](/chandigarh-to-amritsar-cab-service) page, which covers the route and the timing."),
    ]},
    { heading: "Departures: reaching the airport on time", blocks: [
      p("A departure is more urgent than an arrival, so the plan must be tighter. Choose the pickup time with a margin for traffic, the security queue and baggage drop. As a rule, domestic travelers aim to be at the airport about two hours before the flight, and international travelers about three hours before, though your airline's own advice comes first."),
      h3("A simple way to work out your pickup time"),
      ol(
        "Start with your flight time.",
        "Subtract the time your airline asks you to be at the airport.",
        "Subtract the drive time from the table above.",
        "Subtract a margin of 30 to 45 minutes for traffic and bags."
      ),
      p("If you are traveling from Panchkula or Zirakpur at a busy hour, add a little more. Tell us your flight time when you book, and we will suggest a pickup time and confirm it with you."),
    ]},
    { heading: "Choosing a car for the airport", blocks: [
      table(["Car", "Suits", "Worth knowing"], [
        ["Sedan", "1 to 3 people with two suitcases", "Right for most city transfers"],
        ["Ertiga or Carens", "A family of up to 6", "More room for suitcases and a hill trip"],
        ["Innova Crysta", "Elders, hill roads and long drives", "Higher seats and a steady ride"],
        ["Tempo Traveller", "Groups of 9 to 12 and wedding parties", "Confirm the seats and the bags on your date"],
      ], "We confirm the exact car when your booking is accepted."),
      p("If you are traveling with a large family or a wedding party, tell us the number of bags as well as the number of people. A group van is easier to coordinate than three cars. See our [Tempo Traveller on rent in Chandigarh](/tempo-traveller-on-rent-in-chandigarh) page for the details."),
    ]},
    { heading: "Late-night and early-morning flights", blocks: [
      p("Many flights from Chandigarh leave in the early hours and many arrivals come in late at night. These are the hours when the right booking matters most, because public transport is thin and street taxis are harder to find. A pre-booked cab removes the uncertainty."),
      p("For a late arrival, share the flight number and your destination. For an early departure, confirm the pickup time the evening before. A night charge may apply for rides at very late hours, and it is shown before you confirm."),
    ]},
    { heading: "What the fare shows", blocks: [
      p("An airport fare should be clear before you travel. Our quote lists these items separately."),
      ol(
        "**Distance charge** for the route between the airport and your drop.",
        "**Parking and airport access charges**, where they apply.",
        "**Tolls** on the route, at current rates.",
        "**Waiting time** beyond the included window.",
        "**Night charge** for very late rides.",
        "**GST** as applicable."
      ),
      p("We do not print an airport fare on this page, because it depends on the exact address. Enter your pickup and drop in the search box and the amount appears before you pay."),
    ]},
    { heading: "Tips for a smooth airport transfer", blocks: [
      ol(
        "Add your flight number every time, even for departures.",
        "Save the driver's number as soon as you receive it.",
        "Tell us if you carry oversized luggage, sports gear or a pet.",
        "Check the car plate against the details we sent.",
        "Keep your phone charged and your ID handy."
      ),
      p("For the full range of Chandigarh services, visit the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page."),
    ]},
    { heading: "How to book your airport taxi", blocks: [
      ol(
        "Enter the airport and your destination in the search box.",
        "Add the date, the time and your flight number.",
        "Choose the car and read the fare lines.",
        "Pay the advance to confirm.",
        "Receive the driver's name, phone number and car plate before your flight."
      ),
    ]},
  ],
  faqs: [
    { question: "How do I book a taxi from Chandigarh airport?", answer: "Enter the airport as your pickup and your destination as the drop, add your flight number and the number of bags, and pay the advance. Your driver's details reach you before you fly." },
    { question: "How far is Chandigarh airport from Sector 17?", answer: "The airport at Mohali is about 15 km from Sector 17, and the drive takes 30 to 50 minutes depending on traffic. Mohali is closer, and Panchkula is farther." },
    { question: "Do you track my flight for the pickup?", answer: "Yes. Send your flight number and date, and we follow the status so that a delay does not leave the driver waiting at the wrong hour." },
    { question: "How long is the drive from Chandigarh airport to Shimla?", answer: "Shimla is about 130 km from the airport, and the drive takes roughly three and a half to four and a half hours. Hill sections are slower, so an early start in daylight is safer." },
    { question: "Can I book a Chandigarh airport to Amritsar taxi?", answer: "Yes. Amritsar is about 230 km away and takes four to five hours. Many travelers split the trip with a halt in Jalandhar or Ludhiana." },
    { question: "Where does the driver meet me at the airport?", answer: "He meets you outside the arrival area at an agreed point. Parking near the terminal is controlled, so call the number we sent, and he will come to you." },
    { question: "What if my flight is delayed or cancelled?", answer: "Message us as soon as you know. For a delay, the driver adjusts to the new landing time. For a cancellation, we help you change or cancel the booking." },
    { question: "Is a night charge applied for late flights?", answer: "A night charge may apply for rides at very late hours, and it is always shown in the fare lines before you confirm." },
    { question: "Which car is best for a family arriving at Chandigarh airport?", answer: "An Ertiga or Carens suits a family of up to six with suitcases. For hill roads or elders, an Innova Crysta has a steadier ride. A sedan is enough for up to three people." },
    { question: "Can I book an airport taxi for a group or a wedding party?", answer: "Yes. Send the number of people, the bags and the flight details, and we will confirm a Tempo Traveller or several cars so that everyone travels together." },
  ],
})
