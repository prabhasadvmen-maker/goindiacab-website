import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily or local minimum are confirmed in your written quote."
const HEAD = ["Trip", "Sedan", "SUV", "Innova Crysta"]

export const GANDHINAGAR: CityPageData = {
  path: "/cab-service-in-gandhinagar",
  name: "Gandhinagar",
  state: "Gujarat",
  metaTitle: "Gandhinagar Taxi Service: GIFT City Cab ₹11/km",
  metaDescription:
    "Cab service in Gandhinagar from ₹11/km sedan, ₹16 SUV, ₹20 Innova Crysta. Ahmedabad airport taxi, GIFT City, Akshardham, local hire. Call 9792-000-555.",
  keywords: [
    "taxi service in gandhinagar",
    "cab service in gandhinagar",
    "taxi service in gandhinagar gujarat",
    "gandhinagar taxi",
    "cabs in gandhinagar",
    "taxi in gandhinagar",
    "gandhinagar to ahmedabad airport taxi",
    "ahmedabad airport to gandhinagar taxi",
    "ahmedabad airport to gandhinagar taxi fare",
    "gift city cab",
  ],
  heroHeading: "Taxi Service in Gandhinagar: Ahmedabad Airport Cab",
  h1: "Gandhinagar Cab Service for GIFT City and Airport",
  h1Tagline: "Local, Airport, Corporate and Outstation Taxi Booking",
  intro:
    "Gandhinagar is a capital built on a grid: numbered sectors, broad tree-lined roads and government campuses, with GIFT City rising on its southern edge. Distances look short on a map, yet getting from a sector home to the airport or a secretariat gate still needs a car you can rely on. This page explains taxi service in Gandhinagar in detail: per-km rates, vehicles, airport transfers, GIFT City rides, local hire, sightseeing, outstation fares and answers to common booking questions.",
  quick: {
    q: "How much does a taxi service in Gandhinagar cost?",
    a: "Gandhinagar taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Short city and airport rides carry a minimum fare, so the kilometre rate alone is not the total. Tolls, parking and any driver allowance are written in your quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.innovaGuests,
  photos: { 2: CUST.pickupWelcome, 9: CP.innova, 17: CUST.welcomeSign, 25: CP.tempoLed, 33: CUST.carPark },
  layout: "route",
  route: {
    badge: "Go India Cab – Gandhinagar",
    cover: { src: CUST.pickupWelcome.src, alt: CUST.pickupWelcome.alt, position: "50% 45%" },
    newFleet: true,
    moreHref: "/cab-service-in-ahmedabad",
    moreLabel: "Ahmedabad cab service",
    ctaLabel: "Get Gandhinagar Cab Fare",
  },
  offers: ["Ahmedabad airport to Gandhinagar taxi", "GIFT City cab", "Local 4 hour and 8 hour hire", "Outstation and one-way cab"],
  related: [
    { label: "Cab service in Mehsana", href: "/cab-service-in-mehsana", note: "Modhera, Patan and Ambaji taxi" },
    { label: "Cab service in Anand", href: "/cab-service-in-anand", note: "Amul, Vidyanagar and Dakor taxi" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 30 km away" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "Baroda taxi" },
    { label: "Cab service in Bhuj", href: "/cab-service-in-bhuj", note: "White Rann taxi" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "Dwarka and Somnath cabs" },
    { label: "Cab service in Mount Abu", href: "/cab-service-in-mount-abu", note: "the hill station" },
  ],
  sections: [
    {
      heading: "Cab service in Gandhinagar: the rides we arrange",
      blocks: [
        p("Demand in the capital is different from a market city. Officials and visitors move between sectors and the secretariat, professionals travel to GIFT City and Infocity, students shuttle to campuses and families head to the airport. Choosing the right kind of hire gets you a fair and accurate quote."),
        ol(
          "**Airport transfer** between Gandhinagar and Ahmedabad airport.",
          "**Station pickup and drop** at Gandhinagar Capital or Ahmedabad stations.",
          "**Local hire** by hours and kilometres.",
          "**Corporate travel** for GIFT City, offices and conventions.",
          "**One-way cab** to another town.",
          "**Round trip and tours** for temples, monuments and holidays."
        ),
        p("Go India Cab provides the car and driver. Entry passes, event registrations and hotels are booked separately."),
      ],
    },
    {
      heading: "Gandhinagar cab rates and vehicles",
      blocks: [
        p("These indicative per-km rates help you plan. The written quote for your date and route is the figure that applies."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Office and airport rides"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Delegates, elders, long runs"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Events, staff, yatras"],
          ],
          "Indicative rates. Extras are listed in the quote."
        ),
        h3("Which car for official visitors"),
        p("A clean sedan suits one or two guests with cabin bags. For senior delegates or a small team with presentation material, the Innova Crysta gives more room and an easier step in and out. Larger delegations travel together in a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
        h3("Why short rides have a minimum"),
        p("The car and driver have to reach you and return. That is why a ten kilometre ride is priced as a minimum fare or package rather than ten times the per-km rate."),
      ],
    },
    {
      heading: "Ahmedabad airport to Gandhinagar taxi",
      blocks: [
        p("The airport is the usual gateway for the capital and lies about 20 km away, often 30 to 45 minutes by road. Share your flight number and terminal so that the driver follows the landing time."),
        p("Once you have your bags, call the number on your booking and walk to the agreed pickup bay. Give your sector and plot number or the hotel name. Parking or entry charges are included or paid at actual, as your quote states."),
        table(HEAD, [["Airport return, about 40 km", "₹440", "₹640", "₹800"]], "Distance figures only. The airport minimum fare raises the amount payable."),
      ],
    },
    {
      heading: "Gandhinagar to Ahmedabad airport taxi: timing",
      blocks: [
        p("For a departure, start from the airline's reporting time and subtract the drive plus a margin. Twenty kilometres can take much longer during office hours, rain or a VIP movement on the airport road."),
        p("From Kudasan, Sargasan and Koba the drive is shorter than from the northern sectors. For an early morning flight, book the previous evening and keep the driver's number handy. The car should be at your gate before you begin to worry."),
      ],
    },
    {
      heading: "GIFT City cab",
      blocks: [
        p("Gujarat International Finance Tec-City sits beside the Sabarmati, about 12 km from central Gandhinagar. Banks, exchanges and technology firms there receive visitors who fly in for a day of meetings."),
        p("Share the tower name, the gate and any visitor pass steps in advance. A car booked for the day can wait and take you on to the airport, which is simpler than arranging two separate rides. For regular staff travel, send a weekly list of timings."),
      ],
    },
    {
      heading: "Local taxi in Gandhinagar by the hour",
      blocks: [
        p("A local package keeps one car with you between stops: a morning at the secretariat, lunch in Infocity, a hospital visit and a drop at Kudasan in the evening."),
        p("Packages are usually set by hours and kilometres, such as four hours with 40 kilometres or eight hours with 80 kilometres. Ask for the current price of the package and the rates for extra hours and distance. Mention if any stop is in Ahmedabad, since that changes the kilometres."),
      ],
    },
    {
      heading: "Sectors and neighbourhoods we serve",
      blocks: [
        p("Pickups are arranged across Sectors 1 to 30 and in Kudasan, Raysan, Sargasan, Randesan, Koba, Vavol, Pethapur, Adalaj and the Infocity area, as well as at the university campuses."),
        p("Sector addresses look similar, so send the sector, plot and nearest crossing, or a live location. The letter roads and number roads of the grid are helpful: quoting them saves a phone call."),
      ],
    },
    {
      heading: "Gandhinagar Capital railway station pickup",
      blocks: [
        p("The redeveloped Capital station serves a limited number of trains, while many long distance services use Ahmedabad Junction or Sabarmati. Read your ticket carefully before naming the station."),
        p("Send the train and coach number. For an Ahmedabad station pickup, allow for crowded approaches and agree the exit in advance."),
      ],
    },
    {
      heading: "Secretariat and government office visits",
      blocks: [
        p("Citizens, contractors and officers travel to the capital from every district. Office entry may need identification and a pass, and vehicles are not allowed up to every door."),
        p("Carry your documents, note the block and floor and keep your driver's number. A waiting hire is useful when the duration of a meeting is uncertain, and the waiting terms are agreed beforehand."),
      ],
    },
    {
      heading: "Mahatma Mandir conferences and Vibrant Gujarat",
      blocks: [
        p("Mahatma Mandir hosts large conventions and exhibitions, with the Vibrant Gujarat gathering the best known. In such weeks hotels fill, roads are regulated and cars are reserved well in advance."),
        p("Organisers should share delegate arrival sheets, hotel names, session timings and a single coordinator. Vehicles may need event passes, so tell us the rules as soon as they are issued."),
      ],
    },
    {
      heading: "Akshardham temple by cab",
      blocks: [
        p("Swaminarayan Akshardham in Sector 20 is the city's best known landmark, with carved pink stone, gardens, exhibitions and an evening water show."),
        p("It is normally closed on Mondays. Phones, cameras and bags are restricted inside, so ask where to leave them before you go. Allow three to four hours if you want the exhibitions and the show."),
      ],
    },
    {
      heading: "Gandhinagar sightseeing in one day",
      blocks: [
        p("A relaxed day covers the capital's main sights without long drives."),
        ol(
          "**Adalaj Stepwell** in the cool of the morning.",
          "**Dandi Kutir** museum beside Mahatma Mandir.",
          "**Indroda Nature Park** with children.",
          "**Sarita Udyan** for a quiet break by the river.",
          "**Akshardham** in the afternoon and evening."
        ),
        p("Weekly holidays differ between these places, so check each one before fixing the day."),
      ],
    },
    {
      heading: "Adalaj stepwell and heritage around the capital",
      blocks: [
        p("The five storey stepwell at Adalaj, about 18 km from the central sectors, is one of Gujarat's finest, cool and dim below ground with carving on every pillar. It takes about an hour."),
        p("It combines well with Ahmedabad's old city or with a drop to the airport if your flight is later in the day. Keep luggage with the driver and watch your step on worn stone."),
      ],
    },
    {
      heading: "Gandhinagar to Ahmedabad cab",
      blocks: [
        p("Ahmedabad is about 30 km away, yet the drive can stretch from 40 minutes to well over an hour depending on which side of the city you want. Shopping, hospitals, courts and the old city draw people every day."),
        p("A one-way drop is handy for a train or a meeting; a return with waiting suits shopping. Our [Ahmedabad cab service](/cab-service-in-ahmedabad) page lists the city's sights and stations."),
        table(HEAD, [["Ahmedabad return, about 60 km", "₹660", "₹960", "₹1,200"]], "Distance figures only. The local minimum and waiting time raise the amount payable."),
      ],
    },
    {
      heading: "Mahudi temple day trip",
      blocks: [
        p("Mahudi, about 50 km away, is a much visited Jain pilgrimage known for the shrine of Ghantakarna Mahavir and its sukhdi offering, which by custom is eaten within the premises."),
        p("The trip takes half a day. Holidays and special dates bring queues, so set out early."),
        table(HEAD, [["Mahudi return, about 100 km", "₹1,100", "₹1,600", "₹2,000"]], KM_NOTE),
      ],
    },
    {
      heading: "Modhera Sun Temple and Patan",
      blocks: [
        p("The Sun Temple at Modhera, about 90 km north, stands before a great stepped tank. Patan, a little further, holds Rani ki Vav, a UNESCO listed stepwell, and its famous patola weaving."),
        p("Seeing both makes a full day. Start early, carry hats and water and keep lunch light."),
        table(HEAD, [["Modhera return, about 180 km", "₹1,980", "₹2,880", "₹3,600"]], KM_NOTE),
      ],
    },
    {
      heading: "Ambaji and Mount Abu",
      blocks: [
        p("Ambaji, about 165 km away, is one of the foremost shakti shrines, with the Gabbar hill nearby. Mount Abu, about 210 km, adds lake views and the Dilwara temples."),
        p("Bhadarvi Poonam brings enormous crowds of walking pilgrims on the roads to Ambaji, so drive slowly and expect diversions. Entering Rajasthan attracts state tax, which belongs in your quote. See our [Mount Abu cab](/cab-service-in-mount-abu) page."),
        table(
          HEAD,
          [
            ["Ambaji return, about 330 km", "₹3,630", "₹5,280", "₹6,600"],
            ["Mount Abu return, about 420 km", "₹4,620", "₹6,720", "₹8,400"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Statue of Unity and Vadodara from Gandhinagar",
      blocks: [
        p("The Statue of Unity is about 220 km from the capital, so a day trip is long but possible. A night near Ekta Nagar or a halt in Vadodara makes it pleasant. The main site is normally closed on Mondays."),
        p("Vadodara itself, about 135 km, is a regular business and family route."),
        table(
          HEAD,
          [
            ["Vadodara return, about 270 km", "₹2,970", "₹4,320", "₹5,400"],
            ["Statue of Unity return, about 440 km", "₹4,840", "₹7,040", "₹8,800"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Udaipur weekend from Gandhinagar",
      blocks: [
        p("Udaipur, about 245 km away, is a favourite two night break, with the lake palaces, City Palace and old bazaars. The highway is good and the drive takes around five hours."),
        p("Book hotels before the holiday rush and share the night halt so that daily minimum and driver allowance are quoted."),
        table(HEAD, [["Udaipur return, about 490 km", "₹5,390", "₹7,840", "₹9,800"]], KM_NOTE),
      ],
    },
    {
      heading: "Distances from Gandhinagar at a glance",
      blocks: [
        table(
          ["From Gandhinagar to", "One-way distance", "Usual time"],
          [
            ["GIFT City", "about 12 km", "25 minutes"],
            ["Ahmedabad airport", "about 20 km", "30 to 45 minutes"],
            ["Ahmedabad city", "about 30 km", "40 to 75 minutes"],
            ["Mahudi", "about 50 km", "1 hour"],
            ["Modhera", "about 90 km", "2 hours"],
            ["Vadodara", "about 135 km", "2.5 hours"],
            ["Ambaji", "about 165 km", "3.5 hours"],
            ["Mount Abu", "about 210 km", "4.5 hours"],
            ["Udaipur", "about 245 km", "5 hours"],
          ],
          "Approximate road distances. Traffic, weather and route choice change the time."
        ),
      ],
    },
    {
      heading: "One-way cab from Gandhinagar",
      blocks: [
        p("Choose one way when you will not come back in the same car, for a flight from another city, a permanent move of luggage or a family who will stay on."),
        p("The price depends on the route because the car has to return empty or find another booking. If there is any chance of coming back within a day or two, ask for both fares."),
      ],
    },
    {
      heading: "Corporate car rental in Gandhinagar",
      blocks: [
        p("Companies, institutions and consultants need dependable cars for guests, auditors and leadership. Requirements usually include a named driver, punctual reporting and a clear bill."),
        p("Send the itinerary, passenger names, phone numbers, billing name and tax details beforehand. One coordinator should approve extra time. For monthly or repeat needs, ask for the terms in writing before the first duty."),
      ],
    },
    {
      heading: "Students and campus travel",
      blocks: [
        p("IIT Gandhinagar at Palaj, the energy university at Raisan, DA-IICT and several other institutes bring students, parents, faculty and exam candidates to the city."),
        p("Campuses have their own gate rules. Give the gate name, the hostel or department and a contact inside. For end of term moves, state the number of suitcases and cartons so the boot is large enough."),
      ],
    },
    {
      heading: "Wedding and family functions",
      blocks: [
        p("Weddings at party plots and resorts around the capital bring guests through Ahmedabad's airport and stations. Public transport to the venues is limited."),
        p("Make one list of arrivals and function hours. Use sedans for single guests, Innova Crystas for close relatives and a Tempo Traveller for groups. Confirm early in the winter season."),
      ],
    },
    {
      heading: "Hospital and senior citizen rides",
      blocks: [
        p("A waiting car helps with tests, consultations and discharge, when you cannot predict the time. For elders, choose a vehicle with an easy step and tell us about a walker or folding wheelchair."),
        p("A taxi does not offer medical care. For emergencies, or when a patient must lie down, call an ambulance."),
      ],
    },
    {
      heading: "Early morning and late night rides",
      blocks: [
        p("Flights and trains do not follow office hours. Book night rides a day ahead so that a driver is assigned and knows your sector. Inform your society's security so the car is let in."),
        p("Any night charge appears in the quote. Before you sit, match the number plate with your booking message and share the details with family."),
      ],
    },
    {
      heading: "Seasons and road conditions",
      blocks: [
        p("October to February is pleasant and busy with events and weddings. Summer afternoons are fierce, so schedule sightseeing early or late. The monsoon can waterlog underpasses and slow the airport road."),
        p("Kite season in January calls for care on open roads and bridges. Add buffer on festival evenings."),
      ],
    },
    {
      heading: "Cab or metro and bus from Gandhinagar",
      blocks: [
        p("The metro and city buses connect parts of Gandhinagar with Ahmedabad and are inexpensive for a traveller with light bags whose start and end lie near stations."),
        p("A cab is the better choice with heavy luggage, for a doorstep pickup from a sector or township, at odd hours or when the day has several addresses. Check current routes and timings before relying on public transport for a flight."),
      ],
    },
    {
      heading: "Choosing a taxi service in Gandhinagar",
      blocks: [
        p("Compare what each operator puts in writing."),
        ol(
          "Total fare and the minimum charged.",
          "One way or return.",
          "Tolls, parking and driver allowance.",
          "Extra kilometre and hour rates.",
          "Driver and car details before pickup.",
          "Commercial registration and cancellation terms."
        ),
        p("The lowest advertised rate is not always the lowest bill."),
      ],
    },
    {
      heading: "What your written quote should show",
      blocks: [
        p("It should name the vehicle, pickup and drop, date and time, included kilometres and hours and what happens beyond them. For multi day trips it should show the daily minimum and night charge."),
        p("Keep the message until the journey ends. If plans change, ask for the new amount in writing before agreeing."),
      ],
    },
    {
      heading: "Advance, balance and cancellation",
      blocks: [
        p("The booking is confirmed once the 15% advance is received and driver details are shared. The balance is paid as the quote states, by cash, UPI or card where offered."),
        p("Tell us early about a delayed flight or an extra stop. Cancellation terms are explained while booking."),
      ],
    },
    {
      heading: "Taxi near me in Gandhinagar",
      blocks: [
        p("A near me search usually means you want to leave soon. Call with your sector, landmark and time, and ask what can realistically reach you. Spread out townships can take longer than the map suggests."),
        p("If the plan is for tomorrow, book today and get a better choice of car."),
      ],
    },
    {
      heading: "NRI and overseas visitors",
      blocks: [
        p("Many households in and around the capital welcome relatives from abroad in winter. Their visits combine an airport arrival, village functions, temple visits and shopping."),
        p("Arrange the cars for the whole stay at once if you can. Share flight details, suitcase count, the local address and a family contact, since the visitor may not have an Indian number on arrival."),
      ],
    },
    {
      heading: "Planning checklist",
      blocks: [
        p("Before calling, note the pickup, every halt and the drop. Count passengers and bags. Decide whether the car should wait, return the same day or stay overnight."),
        p("Keep identity documents ready for offices, campuses, the airport and hotels, and name one person for the driver to call. Five minutes of planning saves an hour of confusion on the day."),
      ],
    },
    {
      heading: "Kudasan, Sargasan and Koba to the airport",
      blocks: [
        p("Much of the new housing around the capital lies south of the sectors, in Kudasan, Sargasan, Raysan, Randesan and Koba. These neighbourhoods are well placed for the airport, and many residents book a car for every departure instead of leaving their own vehicle in paid parking. Send the society name, tower and gate, and tell your security desk that a cab will come."),
        p("Morning departures are usually quick from this side, while evening traffic near the highway junctions can add time without warning. If two families are travelling together, say so while booking. One larger vehicle is often easier than two sedans, and it keeps everybody together at the terminal. Count the big suitcases before choosing, because seats and boot space are not the same thing."),
      ],
    },
    {
      heading: "A visitor's two day plan for the capital",
      blocks: [
        p("Travellers who come for work often have a spare day. On the first, finish meetings at the secretariat or GIFT City and spend the late afternoon at Akshardham, staying for the evening water show when it runs. Dinner in Kudasan or back towards Ahmedabad rounds off the day without long drives."),
        p("On the second, start at the Adalaj stepwell, continue to Dandi Kutir and Indroda Nature Park, and keep the afternoon for Ahmedabad's Sabarmati Ashram before an evening flight. A single hired car carries your luggage between these stops, provided the driver stays with it. Check weekly holidays first, so that the plan does not fall on a closed day."),
      ],
    },
    {
      heading: "How airport and local fares are calculated",
      blocks: [
        p("On a long highway journey the kilometre rate does most of the work. On a short ride it does not, because the vehicle must travel to you and back and a driver gives time to the duty. Airport transfers and local hires therefore carry a fixed minimum or a package price. Ask for that figure directly instead of multiplying the distance by the rate."),
        p("For an outstation round trip, the distance is counted from pickup to drop and back, and a minimum number of kilometres per day may apply. Tolls, parking, state tax and the driver's night allowance are separate items unless the quote says they are included. With these points written down, you can compare two operators fairly and avoid a surprise at the end."),
      ],
    },
    {
      heading: "Planning rides for offices and visiting teams",
      blocks: [
        p("Administrative teams in the capital often arrange transport for people they have never met. A simple sheet solves most problems: passenger name, mobile number, arrival time, flight or train number, pickup point, destination and the person who approves changes. Send it a day ahead and update it in one place only."),
        p("For audits, training programmes and inspections that run over several days, keep the same vehicle type throughout and fix reporting times in advance. Ask how waiting beyond office hours is charged. Guests should know the number plate and driver's name before they land, so they are not approached by strangers at the arrival gate."),
      ],
    },
    {
      heading: "Luggage, documents and comfort on the road",
      blocks: [
        p("Tell us about unusual baggage: exhibition material, musical instruments, laboratory samples or a folded wheelchair. A sedan boot takes a couple of large suitcases at best, so an SUV or Innova Crysta is safer for international arrivals. Label cartons and keep a list if several people are loading."),
        p("Carry identity documents for office gates, campuses and the airport, and keep laptops and papers with you at each halt. On longer drives, ask for a tea break whenever you need one and mention if the air conditioning should be adjusted. Small requests made early make a long day far more comfortable."),
      ],
    },
    {
      heading: "How to book a cab in Gandhinagar",
      blocks: [
        p("For cab booking in Gandhinagar, call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup, drop, date and time.",
          "Add your flight or train number where needed.",
          "Choose sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Read the written fare and inclusions.",
          "Pay the advance and receive driver and car details."
        ),
      ],
    },
  ],
  faqs: [
    { question: "What is the per km rate of a taxi in Gandhinagar?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Minimum fares apply to short rides." },
    { question: "How can I book an Ahmedabad airport to Gandhinagar taxi?", answer: "Call or WhatsApp +91-9792-000-555 with your flight number, terminal, date and drop address." },
    { question: "How far is Ahmedabad airport from Gandhinagar?", answer: "About 20 km, usually 30 to 45 minutes depending on traffic." },
    { question: "What is the Ahmedabad airport to Gandhinagar taxi fare?", answer: "The airport transfer is priced with a minimum fare. Ask for the current written quote with your sector or hotel name." },
    { question: "Do you provide cabs for GIFT City?", answer: "Yes, for drops, pickups and full day hire. Share the tower and gate details." },
    { question: "Can I hire a cab for 8 hours in Gandhinagar?", answer: "Yes, local packages by hours and kilometres are available. Ask for the price and extra rates." },
    { question: "Which day is Akshardham Gandhinagar closed?", answer: "It is normally closed on Mondays. Check the temple's current timings before going." },
    { question: "Is one-way cab available from Gandhinagar?", answer: "Yes, on many routes with a written fare." },
    { question: "Can I book a cab for Vibrant Gujarat or a convention?", answer: "Yes, but book early and share the schedule, hotels and any vehicle pass rules." },
    { question: "Is night pickup available?", answer: "Yes, when booked in advance. Any night charge is shown in the quote." },
    { question: "Are tolls and parking included?", answer: "Your quote states what is included. Confirm tolls, parking and driver allowance before paying." },
    { question: "Which car is best for delegates?", answer: "An Innova Crysta for comfort, or a Tempo Traveller when a team travels together." },
    { question: "How early should I book?", answer: "A day ahead for local and airport rides, and much earlier for conventions and wedding dates." },
    { question: "What is the Gandhinagar taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
  ],
}
