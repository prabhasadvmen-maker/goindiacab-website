import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER } from "./helpers"

export const TO_DELHI = mk({
  slug: "chandigarh-to-delhi-cab-service",
  name: "Chandigarh to Delhi cab",
  h1: "Chandigarh to Delhi by Cab: Published Fares and a Smooth Drive",
  tagline: "One-Way and Round-Trip Taxi",
  metaTitle: "Chandigarh to Delhi Cab: Fares, Route & Timing",
  metaDescription: "Book a Chandigarh to Delhi cab with a published sedan one-way fare from ₹3,000. See the route, drive time, airport tips and fares by car before you confirm.",
  keywords: ["chandigarh to delhi cab service", "chandigarh to delhi taxi", "chandigarh to delhi airport taxi", "chandigarh to delhi one way cab", "chandigarh to delhi taxi fare"],
  intro: "Few road journeys in India are as well worn as the one between Chandigarh and Delhi. About 250 km of divided highway link the two, and the traffic that uses it ranges from office workers and students to patients, pilgrims and travelers catching an international flight. Because so many people make the trip, the details matter: which hour to leave, how to reach the airport without a scare, what the fare really includes, and whether to choose a one-way or a round trip. This page answers those questions for the Chandigarh to Delhi route in particular.",
  quick: { q: "How much is a taxi from Chandigarh to Delhi?", a: "A sedan one-way drop starts at **₹3,000** and a sedan round trip is **₹5,500**. An Ertiga or Carens round trip is ₹7,000, an Innova Crysta ₹8,000 and a Tempo Traveller ₹13,000. The distance is about **250 km** and the drive takes **4.5 to 5.5 hours**." },
  cover: COVER.sedan,
  mapFrom: "Chandigarh",
  mapTo: "New+Delhi",
  mapTitle: "Chandigarh to Delhi Route Map",
  ctaLabel: "Get Chandigarh to Delhi Fare",
  moreHref: "/delhi-to-chandigarh-cab",
  moreLabel: "Delhi to Chandigarh cab fare",
  serviceName: "Chandigarh to Delhi cab service",
  crumb: "Chandigarh to Delhi cab service",
  vehiclesTitle: "Cars for Chandigarh to Delhi",
  faqTitle: "Chandigarh to Delhi cab: frequently asked questions",
  offers: ["One-way drop to Delhi", "Round trip to Delhi", "Chandigarh to Delhi airport taxi", "Chandigarh to Noida and Gurgaon taxi"],
  photos: { 3: CP.guestsDriver, 7: CP.seatsCream },
  links: ["one-way-taxi-service-in-chandigarh", "round-trip-taxi-from-chandigarh", "chandigarh-airport-taxi-service", "sedan-taxi-in-chandigarh", "corporate-taxi-service-in-chandigarh", "outstation-cab-from-chandigarh"],
  sections: [
    { heading: "Chandigarh to Delhi by road: the short version", blocks: [
      p("The route runs south from Chandigarh through Zirakpur, Ambala, Kurukshetra, Karnal, Panipat and Sonipat, and enters Delhi at the Singhu border. The distance is about 250 km, and a drive without long stops takes four and a half to five and a half hours. The road is almost entirely a divided highway, which is why the journey feels easy compared with hill routes."),
      p("The same journey in the other direction is covered on our [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab) route page, which has the published fare tables from the Delhi side."),
    ]},
    { heading: "Chandigarh to Delhi taxi fare by car", blocks: [
      p("These are the published fares for the route. Tolls, parking and state charges are shown separately in your quote."),
      table(["Car", "Seats", "One-way drop", "Round trip", "Extra km"], [
        ["Sedan (Dzire or Etios)", "4", "₹3,000", "₹5,500", "₹11 per km"],
        ["Ertiga or Carens", "6", "On request", "₹7,000", "₹14 per km"],
        ["Innova Crysta", "6", "On request", "₹8,000", "₹16 per km"],
        ["Tempo Traveller", "12", "On request", "₹13,000", "₹26 per km"],
      ], "Chandigarh and Delhi fares in rupees. The amount for your date appears in the search box before you pay."),
      p("Round trips are charged on the full distance, including any local running in Delhi or the NCR. One-way fares for larger cars are quoted for your date."),
    ]},
    { heading: "The road, town by town", blocks: [
      table(["Stretch", "Approximate distance from Chandigarh", "What to know"], [
        ["Zirakpur", "about 14 km", "A busy junction; the highway to Ambala and Delhi starts here"],
        ["Ambala", "about 45 km", "A railway junction and a military town; traffic thins after it"],
        ["Kurukshetra (Pipli)", "about 90 km", "A common breakfast and tea stop"],
        ["Karnal", "about 125 km", "A large town; the highway bypasses most of it"],
        ["Panipat", "about 165 km", "Industrial area; heavier trucks"],
        ["Sonipat (Murthal)", "about 210 km", "Famous for roadside dhabas"],
        ["Singhu border", "about 230 km", "The entry into Delhi; traffic builds up here"],
        ["Central Delhi", "about 250 km", "Depends on your drop"],
      ], "Approximate distances; the exact route varies with your pickup and drop."),
      p("Almost the whole drive is on the old Grand Trunk Road, now a wide, divided national highway with service lanes. The slowest parts are the exit from Chandigarh at Zirakpur and the final stretch toward the Singhu border, where traffic from several roads merges."),
    ]},
    { heading: "Best time to leave", blocks: [
      p("For a morning meeting in Delhi, leaving Chandigarh by five or six in the morning gets you there by ten or eleven, with time for breakfast on the way. For a relaxed family trip, a seven o'clock start avoids the first rush. For a return from Delhi, leave before the late afternoon, because the evening traffic around the border can add an hour."),
      table(["Month", "Fog risk", "Suggested start"], [
        ["December", "High, especially in the early morning", "After 9 AM if possible"],
        ["January", "High", "After 9 AM if possible"],
        ["February", "Moderate", "7 to 8 AM"],
        ["March to October", "Low", "Any time that suits your meeting"],
      ], "A guide to winter fog on the highway."),
      p("In dense fog, speeds drop and accidents rise. A later start, after the fog lifts, is safer than a very early one, and your driver will suggest the right time."),
    ]},
    { heading: "Chandigarh to Delhi airport: how to plan", blocks: [
      p("A large share of this route's passengers are flying out of Delhi. Delhi airport's Terminal 3 is usually 270 to 290 km from Chandigarh, and the drive takes five to six hours with the airport approach included. Plan to arrive at the terminal at least three hours before an international flight and two hours before a domestic one."),
      ol(
        "Work backward from your flight time and your airline's check-in rule.",
        "Add the drive time of about five and a half hours.",
        "Add a margin of one to two hours for tolls, fog or an accident ahead.",
        "Consider traveling the evening before and staying near the airport."
      ),
      p("Many travelers choose the night-before option for early flights. It costs a hotel night, but it removes the risk of a missed flight. Tell us your flight time and terminal, and we will suggest a pickup time."),
    ]},
    { heading: "Drops across Delhi and the NCR", blocks: [
      p("Delhi is a large city, and 250 km gets you only to its edge. From the Singhu border, the drive to Connaught Place can take another hour or more, and to Gurgaon or Noida it can take even longer. When you book, give the exact drop address, so that the fare matches the real distance."),
      table(["Drop in Delhi NCR", "Extra distance beyond the border", "Extra time"], [
        ["North Delhi (Civil Lines, Kashmere Gate)", "about 15 to 25 km", "30 to 60 minutes"],
        ["Central Delhi (Connaught Place)", "about 25 to 35 km", "1 to 1.5 hours"],
        ["South Delhi", "about 40 to 50 km", "1.5 to 2 hours"],
        ["Gurgaon", "about 55 to 70 km", "2 to 2.5 hours"],
        ["Noida", "about 50 to 65 km", "2 to 2.5 hours"],
      ], "Approximate figures; Delhi traffic varies widely."),
    ]},
    { heading: "One-way or round trip for this route", blocks: [
      p("A one-way drop suits someone who is going to Delhi to catch a flight, relocate or stay. A round trip suits a person who needs a day in Delhi and a return to Chandigarh, such as a business visit or a medical appointment. If your return is a day or more later, compare the round-trip fare against a one-way drop plus a train ticket back, because the cheaper option varies."),
      p("For more on the difference, see our pages on [one-way taxi service in Chandigarh](/one-way-taxi-service-in-chandigarh) and [round-trip taxi from Chandigarh](/round-trip-taxi-from-chandigarh)."),
    ]},
    { heading: "Which car for the Delhi run", blocks: [
      table(["Car", "Suits", "Notes"], [
        ["Sedan", "1 to 3 people with two bags", "Economical and comfortable on the highway"],
        ["Ertiga or Carens", "A family or a group of 5 to 6", "Room for luggage"],
        ["Innova Crysta", "Long journeys and elders", "More legroom for five hours"],
        ["Tempo Traveller", "Groups of 9 to 12", "Weddings and group trips"],
      ], "We confirm the exact car when your booking is accepted."),
      p("The drive is mostly on a smooth highway, so a sedan is enough for many travelers. If you carry several large bags or travel with children and elders, step up to an Ertiga or an Innova Crysta."),
    ]},
    { heading: "Tolls, stops and costs on the way", blocks: [
      p("The highway has several toll plazas, and the total depends on the route and the vehicle. We list tolls on a separate line in the quote at current rates, because they change from time to time. Parking and entry charges at your drop are shown separately too."),
      ol(
        "Keep the toll amount in the quote handy when you pay at the booths.",
        "Ask the driver for a receipt for any parking fee.",
        "If you add a stop or a detour, tell us early so that the fare is updated."
      ),
      p("Meal stops are your choice. Murthal near Sonipat is famous for its parathas, and Pipli near Kurukshetra is a long-time favourite for tea and snacks."),
    ]},
    { heading: "Safety on the highway", blocks: [
      p("The Chandigarh to Delhi highway is busy with trucks and buses. A good driver keeps a safe distance, avoids overtaking on blind curves and slows in fog. We ask drivers not to exceed a sensible number of hours and to rest every two hours."),
      p("For your part, wear a seat belt in every seat, keep the doors locked and tell the driver if you feel unwell. Share the driver's name, phone number and car plate with someone at home."),
    ]},
    { heading: "How to book your Chandigarh to Delhi cab", blocks: [
      ol(
        "Enter Chandigarh and your Delhi drop in the search box.",
        "Choose One Way or Round Trip, then pick a car.",
        "Read the fare lines and pay the advance.",
        "Add your flight number if you are heading to the airport.",
        "Receive the driver's name, phone number and car plate before you travel."
      ),
      p("For the full range of Chandigarh services, visit the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page."),
    ]},
  ],
  faqs: [
    { question: "What is the taxi fare from Chandigarh to Delhi?", answer: "A sedan one-way drop starts at ₹3,000 and a sedan round trip is ₹5,500. An Ertiga or Carens round trip is ₹7,000, an Innova Crysta ₹8,000 and a Tempo Traveller ₹13,000. Tolls and parking are listed separately." },
    { question: "How far is Delhi from Chandigarh by road?", answer: "About 250 km. The exact figure depends on your pickup and drop, and the drive takes four and a half to five and a half hours." },
    { question: "Can I book a Chandigarh to Delhi airport taxi?", answer: "Yes. Add your flight number and terminal, and we suggest a pickup time with a safe margin. For an early flight, many travelers go the evening before and stay near the airport." },
    { question: "Is a one-way cab available from Chandigarh to Delhi?", answer: "Yes. A sedan one-way drop starts at ₹3,000. Larger cars are quoted on request for your date." },
    { question: "What is the best time to leave Chandigarh for Delhi?", answer: "Between five and seven in the morning for a morning meeting. In December and January, a later start after the fog lifts is safer." },
    { question: "Are tolls included in the Chandigarh to Delhi fare?", answer: "Tolls appear as a separate line in your quote at current rates, so you see them before you pay." },
    { question: "Can I be dropped in Gurgaon or Noida?", answer: "Yes. Give the exact address, so that the fare reflects the extra distance beyond the Delhi border." },
    { question: "Which car is best for a family going to Delhi?", answer: "An Ertiga or Carens suits a family of up to six with luggage. An Innova Crysta adds legroom for elders. A sedan is enough for up to three people." },
    { question: "How long does it take to reach Delhi airport from Chandigarh?", answer: "Five to six hours in normal conditions. Allow a margin of one to two hours beyond that for tolls and traffic." },
    { question: "Can I book a Tempo Traveller from Chandigarh to Delhi?", answer: "Yes. A Tempo Traveller seats up to twelve. The published round-trip fare is ₹13,000, and a one-way quote is given for your date." },
  ],
})
