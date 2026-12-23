import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CUST } from "./photos"
import type { CityPageData } from "./types"

export const KANPUR: CityPageData = {
  path: "/cab-service-in-kanpur",
  name: "Kanpur",
  state: "Uttar Pradesh",
  metaTitle: "Kanpur Taxi Service from ₹11/km: Lucknow Airport Cab",
  metaDescription:
    "Book a Kanpur taxi from ₹11/km: Kanpur Central pickups, Lucknow airport drops, Prayagraj and Delhi trips. Written fare, driver details, 15% advance.",
  keywords: [
    "cab service in kanpur",
    "taxi service in kanpur",
    "kanpur to lucknow airport taxi",
    "kanpur to delhi taxi",
    "kanpur to prayagraj cab",
    "kanpur central railway station taxi",
    "outstation cabs in kanpur",
    "kanpur to agra taxi",
  ],
  h1: "Taxi Service in Kanpur for Lucknow Airport and Outstation Trips",
  h1Tagline: "Station Pickups, Lucknow Airport and Outstation Taxi",
  intro:
    "Kanpur is the industrial heart of Uttar Pradesh, a long city strung along the Ganga with factories, markets, universities and one of the busiest railway junctions in the north. Its people travel constantly: to Lucknow for flights, to Delhi for work, to Prayagraj for the Sangam and to relatives in a dozen towns in between. Most of those trips begin early or end late, which is exactly when a pre-booked car helps. This page sets out the trips travelers ask for from Kanpur, the distances and times involved, the choice of vehicle and the way a written fare is built.",
  quick: {
    q: "Which airport do travelers use when flying from Kanpur?",
    a: "Most use **Chaudhary Charan Singh International Airport in Lucknow**, about 80 km away, which has the widest choice of flights. Kanpur has its own airfield at Chakeri, but scheduled service there has been limited, so check your airline first. Allow **two to three hours** for the road to Lucknow and give us your **flight number**, so that the driver can plan around it.",
  },
  hero: CUST.garlandVan,
  photos: { 1: CUST.arrivalSign, 2: CUST.pickupWelcome, 8: CUST.carPark, 12: CUST.besideCar },
  layout: "route",
  route: {
    badge: "Go India Cab – Kanpur",
    cover: { src: "/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", alt: "Guests welcomed with garlands beside a Go India Cab Tempo Traveller for a Kanpur trip", position: "50% 30%" },
    mapFrom: "New+Delhi,+Delhi",
    mapTo: "Kanpur,+Uttar+Pradesh",
    mapTitle: "Delhi to Kanpur Route Map",
    rates: { from: "New Delhi, Delhi", to: "Kanpur, Uttar Pradesh", fromLabel: "Delhi", toLabel: "Kanpur" },
    newFleet: true,
    moreHref: "/taxi/uttar-pradesh-taxi-service-from-delhi",
    moreLabel: "Delhi to Uttar Pradesh taxi",
    ctaLabel: "Get Kanpur Cab Fare",
  },
  offers: ["Kanpur Central railway station transfer", "Lucknow airport drop", "Local sightseeing car", "Outstation taxi"],
  related: [
    { label: "Cab service in Lucknow", href: "/cab-service-in-lucknow", note: "airport city, about 80 km away" },
    { label: "Delhi to Uttar Pradesh taxi service", href: "/taxi/uttar-pradesh-taxi-service-from-delhi", note: "fares from the capital" },
    { label: "Delhi to Lucknow cab", href: "/delhi-to-lucknow-cab-service", note: "one-way and round trip" },
    { label: "Cab service in Azamgarh", href: "/cab-service-in-azamgarh", note: "eastern Uttar Pradesh" },
    { label: "Cab service in Ayodhya", href: "/popular-routes/cab-service-in-ayodhya", note: "Ram temple, about 240 km away" },
    { label: "Cab service in Agra", href: "/popular-routes/cab-service-in-agra", note: "Taj Mahal, about 280 km away" },
    { label: "Best cab service in Noida", href: "/popular-routes/best-cab-service-in-noida", note: "Delhi airport, Greater Noida and outstation trips from Noida" },  ],
  sections: [
    {
      heading: "Cab service in Kanpur: why people book ahead",
      blocks: [
        p("Kanpur is a city of departures and arrivals. Trains from Delhi, Howrah, Mumbai and Prayagraj stop here at all hours, businesses send people to Lucknow and Delhi every week, and thousands of students and patients travel in and out. The ride that most people remember is not the sightseeing, but the one at five in the morning."),
        ol(
          "**Station transfers.** Pickups and drops at Kanpur Central and the smaller stations around the city.",
          "**Airport runs to Lucknow.** The most frequent long-distance booking from Kanpur.",
          "**Outstation journeys.** Prayagraj, Agra, Jhansi, Varanasi and Delhi.",
          "**Local day hire.** Meetings and errands across a spread-out city.",
          "**Pilgrimage and day trips.** Bithoor, Kannauj and the Ganga ghats.",
          "**Group transfers.** Office and wedding groups in a Tempo Traveller."
        ),
        p("Our part is the car and the person driving it. Describe the trip, and you get back a vehicle suggestion with the amount written out; a driver is then named for your date. Rooms, entry passes and tours are outside what we sell."),
      ],
    },
    {
      heading: "Kanpur Central and the other stations: pickup and drop",
      blocks: [
        p("Kanpur Central is one of the largest junctions on the Delhi–Howrah line, with dozens of long-distance trains stopping every day, many of them at night. Smaller stations such as Govindpuri handle some of the mail and express traffic, and passengers sometimes confuse them. Tell us the exact station and the train number when you book."),
        p("The forecourt of Kanpur Central is busy at every hour, and a stranger stepping out at 3 AM with luggage is easy prey for touts. A pre-booked car avoids that. We send the driver's name, phone number and plate in advance, and he meets you at a stated spot. If the train runs late, he follows the status and adjusts the time."),
        p("Winter fog on the Delhi–Howrah route delays trains by hours, and the Kanpur stretch is no exception. In that season, share a contact number that works even during a long delay, and we keep in touch until you step off."),
      ],
    },
    {
      heading: "Kanpur to Lucknow airport: planning the transfer",
      blocks: [
        p("Lucknow's airport at Amausi is about 80 km from Kanpur, and the highway between the two cities is one of the busiest in the state. The drive often takes between one hour 45 minutes and two and a half hours, longer at peak times and during the fog season."),
        p("For a flight, count backwards. Subtract the airline's check-in deadline, then the drive time, then a margin for the traffic at the Lucknow end. Many travelers leave Kanpur at least three to four hours before a domestic departure, and more for an international one. A morning flight often means a departure in the small hours, which is where a driver who is already booked matters most."),
        table(
          ["Trip from Kanpur", "Approximate distance", "Usual drive time"],
          [
            ["Lucknow airport (Amausi)", "about 80 to 90 km", "1 hour 45 minutes to 2 hours 30 minutes"],
            ["Lucknow city centre", "about 75 to 80 km", "1 hour 30 minutes to 2 hours 15 minutes"],
            ["Kanpur Central to Chakeri airfield", "about 15 km", "30 to 50 minutes"],
            ["Kanpur to Prayagraj airport area", "about 200 km", "3 hours 30 minutes to 4 hours 30 minutes"],
          ],
          "Approximate figures; traffic and the season decide the real time."
        ),
        p("The airport is also the starting point for return trips. If you are flying into Lucknow and heading for Kanpur, the same booking works in the other direction, and the driver waits at the arrival gate with your name."),
      ],
    },
    {
      heading: "Seeing Kanpur by car: JK Temple, the Ganga and the old city",
      blocks: [
        p("Kanpur is not usually a tourist destination, but it has more to see than first impressions suggest. A car with a driver makes the distances manageable, because the city stretches many kilometers along the river."),
        h3("The riverside"),
        p("The Ganga ghats at Sarsaiya and the Ganga Barrage give an open view of the river and a cooler spot on a hot afternoon. Evening is the better hour, when the heat has gone."),
        h3("Temples and churches"),
        p("The JK Temple, a large temple of white stone dedicated to Radha and Krishna, is among the best-known landmarks, and the All Souls Memorial Church, in red brick, recalls the colonial years. Both fit into a half-day plan."),
        h3("Parks and the zoo"),
        p("The Kanpur Zoological Park, often called the Allen Forest Zoo, and the Moti Jheel are popular with families. Check the opening days before you set out, because zoos usually close on one day of the week."),
        p("Add the markets of the old city for textiles and leather goods, and a food stop for the city's chaat, lassi and sweet shops, and you have a full day."),
      ],
    },
    {
      heading: "Bithoor and the Ganga: a short pilgrimage from Kanpur",
      blocks: [
        p("Bithoor lies about 20 km north-west of the city on the Ganga, and is linked in tradition with Valmiki and with the story of Sita. It is also tied to the history of 1857 through Nana Saheb, who lived here. The ghats are quiet on weekdays and crowded on festival days and on full-moon nights."),
        p("A half-day trip with a car and a driver is the usual arrangement. The road is narrow in places, and the driver will advise on where to park. If your party includes elders, tell us in advance so that we choose a vehicle with an easy step and plan the stops with care."),
        p("From Kanpur you can also reach Kannauj, a town long known for its perfume industry and for its attars, about 80 to 90 km away. A day trip to Kannauj suits visitors who want to see how scent is made and to buy small bottles to take home."),
      ],
    },
    {
      heading: "Kanpur to Delhi and Agra: the long highway runs",
      blocks: [
        p("Kanpur to Delhi is roughly 470 km, and the drive takes about seven to nine hours depending on the route and the traffic. Many travelers go by way of Etawah and Agra, joining the Yamuna Expressway for the last stretch to Greater Noida and Delhi. The road passes through several toll plazas, and your quote lists them separately."),
        p("Agra is about 280 km from Kanpur, and the drive takes five to six hours. A common plan is a one-way drop in Agra for a Taj Mahal visit, with the onward trip to Delhi the next morning. Our [Cab service in Agra](/popular-routes/cab-service-in-agra) page covers the city and its sights."),
        p("If you are traveling from Delhi to Kanpur, begin with our [Delhi to Uttar Pradesh taxi service](/taxi/uttar-pradesh-taxi-service-from-delhi) page, which lists starting fares and drive times for the main cities in the state."),
      ],
    },
    {
      heading: "Outstation routes from Kanpur: distances and drive times",
      blocks: [
        table(
          ["Route", "Approximate distance", "Usual drive time"],
          [
            ["Kanpur to Lucknow", "about 80 km", "1 hour 30 minutes to 2 hours 15 minutes"],
            ["Kanpur to Prayagraj", "about 195 km", "3 hours 30 minutes to 4 hours 30 minutes"],
            ["Kanpur to Agra", "about 280 km", "5 to 6 hours"],
            ["Kanpur to Jhansi", "about 215 km", "4 to 5 hours"],
            ["Kanpur to Varanasi", "about 330 km", "6 to 7 hours"],
            ["Kanpur to Delhi", "about 470 km", "7 to 9 hours"],
            ["Kanpur to Kannauj", "about 85 km", "1 hour 30 minutes to 2 hours"],
            ["Kanpur to Bithoor", "about 20 km", "40 to 60 minutes"],
          ],
          "Approximate road distances and times; the day and the route decide the final figure."
        ),
        p("The quote shows tolls, parking and any state charge as separate lines at current rates. Toll rates change from time to time, so no amounts are printed on this page."),
      ],
    },
    {
      heading: "Kanpur to Prayagraj and Varanasi: the Sangam road",
      blocks: [
        p("Prayagraj, where the Ganga and Yamuna meet, is about 195 km southeast of Kanpur, and the highway passes through Fatehpur. For a pilgrim party bound for the Sangam, an early start gets you to the ghats before the day heats up, and a late-evening return is possible if the group is organised."),
        p("Varanasi is farther, at around 330 km. Most travelers either make it a long one-day trip or split it, stopping a night in Prayagraj on the way. Share your dates and plan, and we suggest the split that fits. See our [Varanasi cab service](/popular-routes/cab-service-in-varanasi) page for the city itself."),
        p("During the Magh Mela and other large bathing festivals, roads around Prayagraj are restricted, and cars may be asked to park at a distance from the ghats. Plan extra time on those days, and ask the driver where to meet."),
      ],
    },
    {
      heading: "Choosing a vehicle in Kanpur",
      blocks: [
        table(
          ["Vehicle", "Best for", "Things to know"],
          [
            ["Sedan", "1 to 3 people; station and airport rides", "Two medium bags; a steady highway ride"],
            ["Ertiga or Carens", "A family of five or six", "Spare room for bags on the Prayagraj and Agra runs"],
            ["Innova Crysta", "Long drives, elders and business guests", "Higher seats; comfortable for six to eight hours"],
            ["Tempo Traveller or Force Urbania", "Wedding, factory-visit and office parties of 9 to 16", "Check the seat count for your date before you rely on it"],
          ],
          "The model on the road is fixed once we accept the booking."
        ),
        p("An executive traveling alone to the Lucknow airport usually takes a sedan, a family of five going to Prayagraj for a ritual picks the Ertiga, and an office group visiting a client in Delhi books a Tempo Traveller for a single arrival."),
      ],
    },
    {
      heading: "Business, medical and student travel from Kanpur",
      blocks: [
        p("Kanpur has leather and textile units, a large industrial area at Panki, an engineering institute at IIT Kanpur and several universities and medical colleges. That produces a steady flow of business visitors, students and patients with their families."),
        p("For a business visit, tell us the address of the factory or office, the time of the meeting and whether a driver should wait. Some industrial sites need a gate pass, and a driver with the details saves a visitor time. For a medical trip, mention the hospital, the appointment time and any mobility needs, and we choose a car with an easy seat."),
        p("Students traveling home between terms often share a vehicle. A group of three or four going to the same city can split a sedan or Ertiga, and we quote the whole car, not by seat, so the arrangement stays clear."),
      ],
    },
    {
      heading: "What the fare shows",
      blocks: [
        p("A quote helps only when you can read it. Here is what each line in a Kanpur quote stands for."),
        ol(
          "**Kilometers.** The road distance of the journey you asked for.",
          "**Allowance.** A daily sum when the driver has to stay overnight outside his base city.",
          "**Toll plazas.** Billed at the rate in force on the day; this page quotes none.",
          "**Parking.** Fees at stations, hospital gates and visitor sites.",
          "**Border tax.** Added only if the road leaves Uttar Pradesh.",
          "**Late hours.** A possible extra after midnight, which we state beforehand.",
          "**GST.** Added as the rules require."
        ),
        p("As a guide, outstation cars run at ₹11 a kilometer in a sedan, ₹14 in an Ertiga or Carens and ₹16 in an Innova Crysta. These are indicative; the 15% advance holds your date and the rest is settled as written in your fare."),
      ],
    },
    {
      heading: "Best time to travel from Kanpur",
      blocks: [
        table(
          ["Months", "What to expect", "Cab planning"],
          [
            ["November to February", "Mild days, cold nights", "Dense fog slows trains and highways; leave later with a margin"],
            ["March to June", "Hot and dry; temperatures can pass 40 degrees", "Travel early or late; carry water"],
            ["July to September", "Monsoon", "Waterlogged lanes in the old city; slower highway traffic"],
            ["Wedding season", "Many weddings between November and June", "Book vehicles early for peak dates"],
          ],
          "General patterns; dates change every year."
        ),
        p("If you travel for a festival, such as Diwali or Chhath, the trains and roads fill up. Book your car when you book your ticket."),
      ],
    },
    {
      heading: "Safety and comfort on a Kanpur booking",
      blocks: [
        p("The highways around Kanpur carry heavy truck traffic, and night driving needs care. Our drivers are briefed to keep to a steady speed, to avoid fatigue by taking breaks on long runs, and to follow the route we have agreed. If you want a stop for food, say so, and he will choose a clean place."),
        p("If a child or an older parent is traveling without you, forward the driver details to the person waiting at the other end and keep our support number handy. Calls and WhatsApp messages are answered by our team, and more than 500 reviews on Google, averaging 4.9, are open for anyone to read."),
      ],
    },
    {
      heading: "How to book your Kanpur cab",
      blocks: [
        ol(
          "Enter the pickup, destination, date and time in the search box.",
          "Choose the vehicle that matches your group and luggage.",
          "Check each fare line and pay the 15% advance to hold the booking.",
          "Send the train or flight number along with the headcount.",
          "Expect the driver's name, phone number and plate before departure."
        ),
        p("You can also ring or message us on WhatsApp for a quote. For trips from Delhi into the state, our [Uttar Pradesh taxi service from Delhi](/taxi/uttar-pradesh-taxi-service-from-delhi) page lists fares city by city, and the [Lucknow cab service](/cab-service-in-lucknow) page covers the capital and its airport."),
      ],
    },
  ],
  faqs: [
    { question: "How do I book a cab in Kanpur?", answer: "Enter your pickup, destination, date and time, choose the vehicle and pay a 15% advance. You can also message us on WhatsApp for a written quote. The driver's name, phone number and plate arrive before the trip." },
    { question: "How far is Lucknow airport from Kanpur?", answer: "About 80 to 90 km. The drive takes between one hour 45 minutes and two and a half hours, and longer in fog or heavy traffic. Add your flight number so that the driver plans the departure." },
    { question: "Can I book a pickup at Kanpur Central at night?", answer: "Yes. Send the train number and we follow its status, so the driver reaches the forecourt when the train arrives, even if it is late. His name and number are shared with you in advance." },
    { question: "How long does Kanpur to Delhi take by car?", answer: "Delhi is about 470 km away and the drive takes seven to nine hours with breaks, depending on the route and the traffic. Many travelers split the trip with a night in Agra." },
    { question: "Do you run taxis from Kanpur to Prayagraj?", answer: "Yes. Prayagraj is about 195 km away, and the drive takes three and a half to four and a half hours. A one-way drop or a round trip is available, and we advise on parking near the Sangam on busy days." },
    { question: "Can I hire a car for Bithoor and Kannauj?", answer: "Yes. Bithoor is about 20 km from Kanpur, and Kannauj about 85 km. Either one works as a half-day or full-day trip, and the driver waits while you visit." },
    { question: "Which vehicle is best for a family of five?", answer: "An Ertiga or Carens suits up to six people with luggage, and an Innova Crysta adds comfort on long drives. A sedan is better for two or three travelers with two bags." },
    { question: "Are tolls and parking included in the quote?", answer: "The quote lists tolls, parking and any state charge on their own lines at current rates, so you see them before paying. Toll rates change from time to time, and this page does not print amounts." },
    { question: "Can you arrange a group vehicle for a wedding or office trip?", answer: "Yes. Send the size of the group, the dates and the route, and we propose a Tempo Traveller or Force Urbania. Seats differ by model, so we confirm them when we accept the booking." },
    { question: "Is the 15% advance refundable?", answer: "The cancellation and refund terms are stated in our Terms and Conditions and in your booking confirmation. Read them before you pay, and ask us if anything is unclear." },
  ],
}
