import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."
const HEAD = ["Trip", "Sedan", "SUV", "Innova Crysta"]

export const AHMEDABAD: CityPageData = {
  path: "/cab-service-in-ahmedabad",
  name: "Ahmedabad",
  state: "Gujarat",
  metaTitle: "Taxi Service in Ahmedabad: Sedan ₹11/km",
  metaDescription:
    "Cab service in Ahmedabad from ₹11/km sedan, ₹16 SUV, ₹20 Innova Crysta. Airport taxi, station pickup, Vadodara and Statue of Unity. Call 9792-000-555.",
  keywords: [
    "taxi service in ahmedabad",
    "cab service in ahmedabad",
    "ahmedabad airport taxi",
    "taxi service in ahmedabad airport",
    "ahmedabad to vadodara cab",
    "ahmedabad to vadodara taxi",
    "vadodara to ahmedabad cab",
    "vadodara to ahmedabad airport cab",
    "ahmedabad airport to vadodara taxi",
    "one way cab ahmedabad",
    "cab booking ahmedabad",
    "cab in ahmedabad",
    "taxi in ahmedabad",
  ],
  heroHeading: "Cab Service in Ahmedabad: One Way & Airport Taxi",
  h1: "Ahmedabad Taxi Service for Airport and City Rides",
  h1Tagline: "Local, Airport, One-Way and Outstation Cab Service",
  intro:
    "Ahmedabad moves early and works hard. Flights land through the night, offices fill along SG Highway, families head out to weddings, and travellers set off from here to the rest of Gujarat. This page sets out taxi service in Ahmedabad in one place: per-km rates, the vehicle list, airport and station transfers, the Vadodara run, local sightseeing, one-way and outstation fares, and the questions people ask before they book.",
  quick: {
    q: "How much does a taxi service in Ahmedabad cost?",
    a: "Ahmedabad taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Airport and local trips carry a minimum fare, and tolls, parking, driver allowance and state charges are written in your quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.innovaGuests,
  photos: { 2: CUST.welcomeSign, 8: CP.innova, 15: CUST.besideCar, 22: CP.tempoLed, 30: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Ahmedabad",
    cover: { src: CUST.innovaGuests.src, alt: CUST.innovaGuests.alt, position: "50% 50%" },
    newFleet: true,
    moreHref: "/popular-routes",
    moreLabel: "Popular cab routes",
    ctaLabel: "Get Ahmedabad Cab Fare",
  },
  offers: ["Ahmedabad airport taxi", "Ahmedabad to Vadodara cab", "Local 4 hour and 8 hour hire", "Outstation and one-way cab"],
  related: [
    { label: "Cab service in Nadiad", href: "/cab-service-in-nadiad", note: "Santram Mandir, Dakor and Vadtal side" },
    { label: "Cab service in Mehsana", href: "/cab-service-in-mehsana", note: "Modhera, Patan and Ambaji taxi" },
    { label: "Cab service in Anand", href: "/cab-service-in-anand", note: "Amul, Vidyanagar and Dakor taxi" },
    { label: "Cab service in Bhavnagar", href: "/cab-service-in-bhavnagar", note: "Palitana and Alang taxi" },
    { label: "Cab service in Mount Abu", href: "/cab-service-in-mount-abu", note: "about 225 km away" },
    { label: "Cab service in Jamnagar", href: "/cab-service-in-jamnagar", note: "airport and refinery taxi" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "about 260 km away" },
    { label: "Cab service in Mumbai", href: "/cab-service-in-mumbai", note: "airport and city taxi" },
    { label: "Cab service in Gandhinagar", href: "/cab-service-in-gandhinagar", note: "GIFT City taxi" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "Dwarka and Somnath cabs" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "Baroda taxi" },
    { label: "Cab service in Dwarka", href: "/cab-service-in-dwarka", note: "Gujarat temple taxi" },
    { label: "Cab service in Somnath", href: "/cab-service-in-somnath", note: "temple and Gir taxi" },
    { label: "Cab service in Bhuj", href: "/cab-service-in-bhuj", note: "White Rann taxi" },
    { label: "Cab service in Surat", href: "/cab-service-in-surat", note: "Diamond City taxi" },
    { label: "Cab service in Jodhpur", href: "/cab-service-in-jodhpur", note: "Blue City trips" },
    { label: "Statue of Unity cab, Ekta Nagar", href: "/cab-service-in-ekta-nagar", note: "200 km, Statue of Unity" },
  ],
  sections: [
    {
      heading: "Taxi service in Ahmedabad: what you can book",
      blocks: [
        p("A cab booking in Ahmedabad can be a ten minute hop or a five day tour. Knowing which kind of hire you need makes the fare clearer and avoids surprises at the end. These are the common choices."),
        ol(
          "**Airport transfer.** Pickup or drop at Sardar Vallabhbhai Patel International Airport.",
          "**Station transfer.** Ahmedabad Junction at Kalupur, or Sabarmati.",
          "**Local hire.** A car and driver for set hours and kilometres.",
          "**One-way cab.** A single drop to another city.",
          "**Round trip.** The same car going and returning, for one day or many.",
          "**Group travel.** A Tempo Traveller for weddings, offices and pilgrimages."
        ),
        p("Go India Cab provides the vehicle with a driver. Monument tickets, temple passes, safari permits and hotels are arranged separately."),
      ],
    },
    {
      heading: "Ahmedabad cab rates and vehicle list",
      blocks: [
        p("These indicative per-km rates are the ones we publish across our India routes. The written quote for your date, vehicle and route is the final figure."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Airport drops, business travel"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Long highway days, elders"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Weddings and tour groups"],
          ],
          "Indicative rates. Extras are listed in the quote."
        ),
        h3("Choosing between sedan, SUV and Crysta"),
        p("One or two passengers with cabin bags travel well in a sedan. Add large suitcases or a fifth person and an SUV is the sensible step. For Dwarka, Somnath or the Rann, where you may sit for hours, the Innova Crysta earns its higher rate with better seats and more room."),
        h3("When a Tempo Traveller makes sense"),
        p("Above seven people, two cars mean two drivers, two parking fees and two arrival times. A single [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) keeps everyone together and is often simpler for wedding guests."),
      ],
    },
    {
      heading: "Ahmedabad airport taxi: arrivals",
      blocks: [
        p("The airport lies on the north side of the city, with a domestic terminal and an international terminal. Tell us which one your flight uses, along with the flight number, so the driver follows the actual landing time and not only the schedule."),
        p("After collecting your bags, call the number sent with your booking and agree the pickup bay. Private and commercial pickup rules at airports change, so the driver will guide you to the permitted point. Parking or entry charges, where they apply, are stated in the quote or paid at actual."),
        h3("Late night landings"),
        p("International flights often arrive in the early hours. Book these the previous day at the latest, keep your phone charged and save the driver's number before you take off."),
      ],
    },
    {
      heading: "Ahmedabad airport drop: how early to leave",
      blocks: [
        p("Work backwards from the reporting time your airline gives. Add the drive, which from most city areas takes 30 to 60 minutes and longer in evening traffic, and then a margin for a breakdown of plans such as a procession or road work."),
        p("From Gandhinagar, Sanand or the outer western suburbs, allow more. From Vadodara or Rajkot the margin should be generous, since a highway jam cannot be driven around. Tell us your flight time and we will suggest a pickup hour, which you can accept or change."),
      ],
    },
    {
      heading: "Areas we cover for pickup",
      blocks: [
        p("Pickups are arranged across the city and its near neighbours. Common starting points include SG Highway, Satellite, Bopal, Prahlad Nagar, Vastrapur, Navrangpura, Maninagar, Chandkheda and Gota, as well as Gandhinagar, GIFT City and Sanand."),
        p("Give the society name, gate number and a landmark. Old city lanes are too narrow for some vehicles, so the driver may ask you to walk to the nearest main road. Mention heavy luggage or a passenger who cannot walk far."),
      ],
    },
    {
      heading: "Local cab hire: 4 hours and 8 hours",
      blocks: [
        p("Local hire suits a day of errands better than booking ride after ride. The car waits while you attend a meeting, visit a hospital, shop for a wedding or see relatives across town."),
        p("Packages are usually described by hours and kilometres, such as four hours with 40 kilometres or eight hours with 80 kilometres. Ask for the current price of the package you want, and the rate charged for each extra hour and kilometre, before the day starts."),
      ],
    },
    {
      heading: "Ahmedabad to Vadodara cab",
      blocks: [
        p("This is one of the busiest runs in Gujarat. Vadodara is about 110 km away, and the expressway makes it roughly two hours from door to door when city traffic is kind. People travel for work, family functions, college admissions and hospital visits."),
        p("A one-way cab suits a single journey; a same day return suits a meeting. Say whether your drop is at an office, a station or a home, and add the second address if you need to pick someone up on the way."),
        table(HEAD, [["Vadodara return, about 220 km", "₹2,420", "₹3,520", "₹4,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Vadodara to Ahmedabad airport taxi",
      blocks: [
        p("Many international travellers from Vadodara fly from Ahmedabad. The drive to the airport is about 120 km, usually two to two and a half hours. The expressway ends in the south east of the city, so there is still a cross city stretch to the airport."),
        p("For a departure, leave a full buffer for that last part. For an arrival, the car waits in Ahmedabad for your flight and takes you straight home. A one-way fare normally includes some cost for the car's empty leg, so compare totals rather than the per-km figure alone."),
      ],
    },
    {
      heading: "One-way cab from Ahmedabad",
      blocks: [
        p("A one-way booking is made for a single direction: to Rajkot, Surat, Udaipur or elsewhere, with no plan to return in the same car. It saves paying for days you do not use."),
        p("It is not simply half of a round trip, because the vehicle has to travel back. Availability also depends on the route. Ask for both a one-way and a round trip figure when you might come back within a day or two; the difference is sometimes small."),
      ],
    },
    {
      heading: "Ahmedabad sightseeing by cab",
      blocks: [
        p("The historic walled city is a UNESCO World Heritage City, and many of its sights are close together while others sit across the river or out of town. A car lets you link them without fuss."),
        ol(
          "**Sabarmati Ashram** in the quiet of the morning.",
          "**Hutheesing Jain Temple** with its fine marble carving.",
          "**Sidi Saiyyed Mosque**, famous for its stone lattice window.",
          "**Jama Masjid** and the old bazaars on foot.",
          "**Adalaj Stepwell**, a short drive to the north.",
          "**Sabarmati Riverfront** and **Kankaria Lake** towards evening."
        ),
        p("Opening days differ, and places of worship have dress and timing rules. Check on the day, and book ahead for museums that admit by appointment, such as the textile museum."),
      ],
    },
    {
      heading: "A one day Ahmedabad plan",
      blocks: [
        h3("Morning"),
        p("Start at Sabarmati Ashram, drive to Adalaj before the heat and return for lunch with a Gujarati thali."),
        h3("Afternoon"),
        p("Hutheesing temple, then the old city. The driver drops you at a convenient point and you walk the lanes between the mosques and the pols."),
        h3("Evening"),
        p("Riverfront at sunset, or Kankaria with children. Finish at a food street and be dropped at your hotel."),
      ],
    },
    {
      heading: "Gandhinagar, Akshardham and GIFT City",
      blocks: [
        p("The state capital is about 30 km away. Akshardham is the best known stop, with carved stone, gardens and exhibitions. It is normally closed on Mondays, and phones and bags are not allowed inside, so your car is a useful place to leave them if the rules permit."),
        p("GIFT City and the government offices draw business travellers through the week. For these, share the gate and visitor procedure in advance."),
        table(HEAD, [["Akshardham return, about 60 km", "₹660", "₹960", "₹1,200"]], "Distance figures only. The local minimum and waiting time raise the amount payable."),
      ],
    },
    {
      heading: "Modhera Sun Temple and Rani ki Vav",
      blocks: [
        p("A day north of the city takes in two of Gujarat's finest monuments. The Sun Temple at Modhera, about 100 km away, stands beside a stepped tank. Rani ki Vav at Patan, a little further, is a richly carved stepwell on the UNESCO list."),
        p("Start early, carry water and hats, and keep lunch simple. The round of both is around 260 km."),
        table(HEAD, [["Modhera and Patan round, about 260 km", "₹2,860", "₹4,160", "₹5,200"]], KM_NOTE),
      ],
    },
    {
      heading: "Ahmedabad to Statue of Unity taxi",
      blocks: [
        p("The Statue of Unity at Ekta Nagar, roughly 200 km south east, is possible as a long day trip and more relaxed with one night. Entry, viewing gallery and attraction tickets are booked separately, and the main site is usually closed on Mondays."),
        p("Inside the area, visitors move by the authority's own shuttle from the parking. Agree with your driver where to meet and when."),
        table(HEAD, [["Statue of Unity return, about 400 km", "₹4,400", "₹6,400", "₹8,000"]], KM_NOTE),
      ],
    },
    {
      heading: "Nal Sarovar and Lothal day trips",
      blocks: [
        p("Nal Sarovar, about 65 km out, is a shallow lake that fills with migratory birds in winter. Boats are hired at the site, and early morning is best. Lothal, about 80 km away, preserves the remains of a Harappan port town and appeals to anyone curious about very old history."),
        p("Choose one for an easy day. Both have limited food, so carry what you need."),
        table(HEAD, [["Nal Sarovar return, about 130 km", "₹1,430", "₹2,080", "₹2,600"]], KM_NOTE),
      ],
    },
    {
      heading: "Somnath and Dwarka tour by cab",
      blocks: [
        p("The pilgrimage circuit of Saurashtra is usually three to four days. Dwarka is about 440 km from Ahmedabad and Somnath about 410 km, with a coastal drive of around 230 km between them, often through Porbandar."),
        p("Darshan timings, queues and security rules shape each day, so avoid packing the schedule. Elders travel far better with night halts and an Innova Crysta. Nageshwar and Bet Dwarka can be added if time allows."),
        table(
          HEAD,
          [
            ["Somnath return, about 820 km", "₹9,020", "₹13,120", "₹16,400"],
            ["Dwarka return, about 880 km", "₹9,680", "₹14,080", "₹17,600"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Gir and the Rann of Kutch",
      blocks: [
        p("Gir, home of the Asiatic lion, is around 360 km away. Your cab takes you to Sasan and your hotel; safaris run only in authorised vehicles with permits booked in advance, and the park closes to most safaris during the monsoon."),
        p("Bhuj is about 330 km away, and the white desert near Dhordo lies further. Winter and the Rann festival are the busy months. Some areas near the border need a permit, so carry identity documents."),
        table(
          HEAD,
          [
            ["Bhuj return, about 660 km", "₹7,260", "₹10,560", "₹13,200"],
            ["Sasan Gir return, about 720 km", "₹7,920", "₹11,520", "₹14,400"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Ahmedabad to Rajkot and Surat",
      blocks: [
        p("Rajkot, about 215 km west, and Surat, about 265 km south, are steady business routes. A car gives door to door travel with a laptop on your knees and no changing of vehicles."),
        p("For a same day return, start before the city wakes and agree the return hour. Long days may attract a driver allowance or night charge, which the quote should show."),
        table(
          HEAD,
          [
            ["Rajkot return, about 430 km", "₹4,730", "₹6,880", "₹8,600"],
            ["Surat return, about 530 km", "₹5,830", "₹8,480", "₹10,600"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Across the border: Mount Abu, Udaipur, Ambaji",
      blocks: [
        p("Weekend travellers from Ahmedabad often look north. Ambaji, about 185 km away, is a major shrine. Mount Abu, about 225 km, offers cool hill air, and Udaipur, about 260 km, lakes and palaces."),
        p("Rajasthan trips attract state tax for the vehicle, which belongs in your quote. Read the sightseeing notes on our [cab service in Mount Abu](/cab-service-in-mount-abu) and [cab service in Udaipur](/cab-service-in-udaipur) pages."),
        table(
          HEAD,
          [
            ["Mount Abu return, about 450 km", "₹4,950", "₹7,200", "₹9,000"],
            ["Udaipur return, about 520 km", "₹5,720", "₹8,320", "₹10,400"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Distances from Ahmedabad at a glance",
      blocks: [
        table(
          ["From Ahmedabad to", "One-way distance", "Usual time"],
          [
            ["Gandhinagar", "about 30 km", "45 minutes"],
            ["Vadodara", "about 110 km", "2 hours"],
            ["Ambaji", "about 185 km", "3.5 to 4 hours"],
            ["Statue of Unity", "about 200 km", "3.5 to 4 hours"],
            ["Rajkot", "about 215 km", "4 hours"],
            ["Mount Abu", "about 225 km", "4.5 to 5 hours"],
            ["Surat", "about 265 km", "4.5 to 5 hours"],
            ["Somnath", "about 410 km", "7 to 8 hours"],
            ["Dwarka", "about 440 km", "7.5 to 8.5 hours"],
          ],
          "Approximate road distances. Traffic, weather and route choice change the time."
        ),
      ],
    },
    {
      heading: "Railway station pickup at Kalupur and Sabarmati",
      blocks: [
        p("Ahmedabad Junction, often called Kalupur station, is in a crowded part of the city where stopping space is tight. Send the train and coach number, and agree which side of the station you will exit."),
        p("Sabarmati and other stations serve some trains, so check your ticket carefully. A mistake between two stations costs more time than any traffic jam."),
      ],
    },
    {
      heading: "Corporate cab service in Ahmedabad",
      blocks: [
        p("Companies book cars for visiting clients, auditors, engineers and leadership teams, often with airport transfers on both ends and a day at a plant in Sanand, Changodar or further out."),
        p("Send the itinerary, passenger names, contact numbers, billing name and tax details before travel. Name one coordinator who can approve changes. Regular users can share a weekly plan so that cars are lined up early."),
      ],
    },
    {
      heading: "Wedding and event transport",
      blocks: [
        p("Winter wedding dates keep every car in the city busy. Guests land at different hours, stay in different hotels and need to reach a farmhouse or party plot with little public transport."),
        p("Make one sheet with arrivals, departures, addresses and function timings. Sedans can cover late arrivals, Innova Crystas the close family and Tempo Travellers the larger batches. Confirm vehicles as soon as the date is fixed."),
      ],
    },
    {
      heading: "Navratri, Uttarayan and festival travel",
      blocks: [
        p("Ahmedabad's festivals change the roads. During Navratri nights run late and garba venues cause slow exits. Around Uttarayan in January the sky fills with kites and riders must take care, and Rath Yatra closes parts of the old city."),
        p("Allow extra time on these days, keep pickup points away from the crowd and book early. A driver will not drive through a closed route, however urgent the plan."),
      ],
    },
    {
      heading: "Best time to travel in Gujarat",
      blocks: [
        p("October to February is the most comfortable season for sightseeing and long drives. March to June is very hot, so travel early in the day. July to September brings the monsoon, which greens the countryside but can flood low roads and underpasses."),
        p("Check the weather before coastal and Kutch trips, and keep a flexible hour in your plan during heavy rain."),
      ],
    },
    {
      heading: "Food stops and local flavours",
      blocks: [
        p("Gujarati food is largely vegetarian and easy to find on the highways: thali, khichdi, thepla, dhokla and buttermilk. Old city food streets are lively at night, and the driver can drop you close and collect you later."),
        p("Gujarat restricts alcohol, and the law applies on the road too. Do not carry it in the car."),
      ],
    },
    {
      heading: "Families, children and senior citizens",
      blocks: [
        p("Plan long days around the person who tires first. Stop every two to three hours, keep medicines within reach and choose temple visits for cooler hours."),
        p("Mention a child seat, wheelchair or oxygen equipment when booking so that the vehicle and boot space suit you. A cab is not an ambulance; call emergency services for anything urgent."),
      ],
    },
    {
      heading: "Safety on airport and night rides",
      blocks: [
        p("Before getting in, match the number plate with your booking message and confirm the driver's name. Share the details with family. Sit where you are comfortable and ask the driver to slow down or stop for tea if you feel uneasy."),
        p("On long night drives, a tired driver is the main risk. It is better to halt overnight than to insist on reaching a few hours earlier."),
      ],
    },
    {
      heading: "What your written quote should include",
      blocks: [
        p("A good quote names the vehicle type, pickup and drop points, dates, included kilometres and hours, and the rate beyond them. It states whether tolls, parking, state tax and driver allowance are inside the figure."),
        p("Keep the message on your phone. If the plan changes, ask for the revised amount in writing before agreeing. This protects both sides."),
      ],
    },
    {
      heading: "Payments, changes and cancellations",
      blocks: [
        p("The booking is confirmed once the 15% advance is received and your driver details are shared. Pay the balance as the quote states, by cash, UPI or card where offered."),
        p("If a flight is delayed or a meeting runs long, tell us early. Extra distance, waiting or nights are priced and agreed before they happen. Cancellation terms are explained at booking."),
      ],
    },
    {
      heading: "Cab service near me in Ahmedabad",
      blocks: [
        p("Searching for a cab near you usually means you need a car soon. Call with your exact location and time, and ask what is realistically available. A booking made a few hours ahead gives a far better choice of vehicle than one made at the door."),
        p("Judge any operator by three things: a fare in writing, a commercially registered car and a phone that is answered."),
      ],
    },
    {
      heading: "Ambulance, hospital and patient travel",
      blocks: [
        p("Families travel to Ahmedabad's hospitals from across Gujarat and Rajasthan. For a planned check-up or discharge, a cab with space for bags and a driver who waits is practical. Give the hospital gate and appointment time."),
        p("Tell us if the patient needs to lie down or needs medical support. In that case hire a proper ambulance instead of a taxi."),
      ],
    },
    {
      heading: "Student and family visits",
      blocks: [
        p("Universities and institutes in and around the city bring students and parents through admission and convocation seasons. A one day local hire covers the campus, hostel search and bank work without repeated bookings."),
        p("Arriving from Vadodara, Rajkot or Udaipur for the day, choose a round trip so the same car takes you home with the luggage."),
      ],
    },
    {
      heading: "Two and three day trips from Ahmedabad",
      blocks: [
        p("A short break works well with one car and one driver. For two days, pair the Statue of Unity with Vadodara, staying a night near Ekta Nagar so the evening can be enjoyed without rushing home. Another easy pair is Ambaji and Mount Abu, with prayers on the first day and the lake and temples of the hill station on the second."),
        p("With three days, families often choose Somnath, Dwarka and the coast road, or Udaipur with a stop at a temple on the way. Keep each day to a distance that leaves time to see something, and book rooms before the car sets out in the festival season."),
        p("Share every night halt while booking. The quote can then show total kilometres, the daily minimum and the driver's night allowance together, so the price you agree is the price you plan for."),
      ],
    },
    {
      heading: "How to book a cab in Ahmedabad",
      blocks: [
        p("For cab booking in Ahmedabad, call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup, drop, date and time.",
          "Add your flight or train number where it applies.",
          "Choose sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Read the written fare and what it includes.",
          "Pay the advance and receive the driver and car details."
        ),
      ],
    },
  ],
  faqs: [
    { question: "What is the per km rate of a taxi in Ahmedabad?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. The written quote is final." },
    { question: "How can I book an Ahmedabad airport taxi?", answer: "Call or WhatsApp +91-9792-000-555 with your flight number, terminal, date and drop address." },
    { question: "What happens if my flight is late?", answer: "Send the flight number while booking so the driver can follow the arrival time. Long waits or parking charges are explained in your quote." },
    { question: "What is the Ahmedabad to Vadodara cab fare?", answer: "For a return of about 220 km the kilometre charge is roughly ₹2,420 by sedan, ₹3,520 by SUV and ₹4,400 by Innova Crysta, before tolls and other charges." },
    { question: "How long does Ahmedabad to Vadodara take by taxi?", answer: "About two hours for roughly 110 km, depending on city traffic at both ends." },
    { question: "Can I book a one-way cab from Ahmedabad?", answer: "Yes, one-way drops are available on many routes with a written fare." },
    { question: "Do you provide taxi from Vadodara to Ahmedabad airport?", answer: "Yes, book in advance with your flight time so the pickup leaves enough margin." },
    { question: "Can I hire a cab for 8 hours in Ahmedabad?", answer: "Yes, local packages by hours and kilometres are available. Ask for the current package price and extra rates." },
    { question: "How far is the Statue of Unity from Ahmedabad?", answer: "About 200 km, usually three and a half to four hours each way." },
    { question: "Is one day enough for Ahmedabad sightseeing?", answer: "One day covers the ashram, Adalaj, a temple, the old city and the riverfront. Add a day for Gandhinagar or Modhera." },
    { question: "Which car is best for a Dwarka and Somnath tour?", answer: "An Innova Crysta for comfort over three to four days, or a Tempo Traveller for a large family." },
    { question: "Are tolls and state tax included in the fare?", answer: "Your quote states what is included. Confirm tolls, parking, tax and driver allowance before paying." },
    { question: "Can I book a cab for a wedding?", answer: "Yes, sedans, SUVs, Innova Crystas and Tempo Travellers can be combined for guests." },
    { question: "How early should I book a cab?", answer: "A day ahead for city and airport trips, and earlier for wedding dates and holiday tours." },
    { question: "Is Ahmedabad taxi available at night?", answer: "Night pickups are arranged when booked in advance. Any night charge is shown in the quote." },
    { question: "What is the Ahmedabad taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
  ],
}
