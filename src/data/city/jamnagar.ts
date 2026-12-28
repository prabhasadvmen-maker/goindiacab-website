import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily or local minimum are confirmed in your written quote."
const HEAD = ["Trip", "Sedan", "SUV", "Innova Crysta"]

export const JAMNAGAR: CityPageData = {
  path: "/cab-service-in-jamnagar",
  name: "Jamnagar",
  state: "Gujarat",
  metaTitle: "Taxi Service in Jamnagar: Dwarka Cab ₹11/km",
  metaDescription:
    "Cab service in Jamnagar from ₹11/km sedan, ₹16 SUV, ₹20 Innova Crysta. Airport and station taxi, refinery transfers, Dwarka and Rajkot. Call 9792-000-555.",
  keywords: [
    "taxi service in jamnagar",
    "cab service in jamnagar",
    "taxi in jamnagar",
    "cab in jamnagar",
    "jamnagar taxi",
    "jamnagar to dwarka taxi",
    "jamnagar to dwarka taxi fare",
    "jamnagar airport to dwarka taxi fare",
    "taxi service at jamnagar airport",
    "jamnagar to somnath taxi",
    "ahmedabad airport to jamnagar taxi",
  ],
  heroHeading: "Cab Service in Jamnagar: Jamnagar to Dwarka Taxi",
  h1: "Jamnagar Taxi Service for Airport, Refinery and Dwarka",
  h1Tagline: "Local, Airport, Corporate and Pilgrimage Cab Booking",
  intro:
    "Jamnagar works on two clocks: the shift timings of one of the world's largest refining belts and the slower pace of an old princely town with a lake at its centre. It is also the usual stepping stone to Dwarka. This page explains taxi service in Jamnagar in detail: per-km rates, vehicles, airport and station pickups, industrial transfers, the Dwarka drive, sightseeing, outstation fares and the questions people ask before booking.",
  quick: {
    q: "How much does a taxi service in Jamnagar cost?",
    a: "Jamnagar taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Local and airport rides carry a minimum fare. Tolls, parking and driver allowance are written in your quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.arrivalSign,
  photos: { 2: CUST.besideCar, 9: CP.innova, 17: CUST.welcomeSign, 26: CP.tempoLed, 35: CUST.innovaGuests },
  layout: "route",
  route: {
    badge: "Go India Cab – Jamnagar",
    cover: { src: CUST.arrivalSign.src, alt: CUST.arrivalSign.alt, position: "50% 45%" },
    newFleet: true,
    moreHref: "/cab-service-in-dwarka",
    moreLabel: "Dwarka cab service",
    ctaLabel: "Get Jamnagar Cab Fare",
  },
  offers: ["Jamnagar airport taxi", "Jamnagar to Dwarka cab", "Refinery and plant transfers", "Local 4 hour and 8 hour hire"],
  related: [
    { label: "Cab service in Morbi", href: "/cab-service-in-morbi", note: "tile factories, Wankaner and Tankara" },
    { label: "Cab service in Porbandar", href: "/cab-service-in-porbandar", note: "Kirti Mandir and coast road taxi" },
    { label: "Cab service in Dwarka", href: "/cab-service-in-dwarka", note: "about 130 km away" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "about 90 km away" },
    { label: "Cab service in Somnath", href: "/cab-service-in-somnath", note: "temple and Gir taxi" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 310 km away" },
  ],
  sections: [
    {
      heading: "Cab service in Jamnagar: the usual bookings",
      blocks: [
        p("The people who book a car here are a varied lot: engineers on a plant visit, pilgrims changing to the road for Dwarka, families at a wedding and residents catching a flight. Naming the kind of hire you need gets you a clear fare at once."),
        ol(
          "**Airport transfer** to and from Jamnagar airport.",
          "**Station pickup and drop** at Jamnagar or Hapa.",
          "**Plant and office transfers** around the industrial belt.",
          "**Local hire** by hours and kilometres.",
          "**One-way cab** to Rajkot, Dwarka or Ahmedabad.",
          "**Round trip and tours** across Saurashtra."
        ),
        p("Go India Cab provides the vehicle and driver. Forest permits, temple passes, gate passes and hotels are arranged separately."),
      ],
    },
    {
      heading: "Jamnagar cab rates and vehicles",
      blocks: [
        p("The indicative per-km rates below let you estimate a journey. The written quote for your date, car and route is the amount that applies."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Suited to"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Airport and office rides"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Senior guests, long drives"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Project teams and yatras"],
          ],
          "Indicative rates. Extras are listed in the quote."
        ),
        h3("Which vehicle to book"),
        p("A sedan serves one or two travellers with a suitcase each. A family heading to Dwarka with bags will be easier in an SUV. For senior visitors or a full day of travel, the Innova Crysta gives more space, while nine or more people should take a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      heading: "Jamnagar airport taxi",
      blocks: [
        p("The airport lies about 10 km from the town centre and handles a limited number of flights. Share your flight number so that the driver follows the actual arrival, and agree the meeting point after you collect your bags."),
        p("For departures, the drive is short from the city and longer from the industrial townships. Schedules at smaller airports change during the year, so confirm the flight the day before. Parking or entry charges are stated in your quote or paid at actual."),
      ],
    },
    {
      heading: "Railway station pickup: Jamnagar and Hapa",
      blocks: [
        p("Some trains serve Jamnagar station and some halt at Hapa on the edge of the city. Read your ticket carefully, because a mistake between the two costs time at the start of a journey."),
        p("Send your train and coach number. Pilgrims arriving in the morning often continue straight to Dwarka; mention this, so the driver can plan a clean halt for breakfast soon after leaving."),
      ],
    },
    {
      heading: "Refinery transfers: Moti Khavdi and Vadinar",
      blocks: [
        p("The refining and petrochemical complexes west of the city, around Moti Khavdi and further along towards Vadinar, bring contractors, inspectors and vendors through the year. A booked car takes them from airport or station to the gate without delay."),
        p("Gate rules at industrial sites are strict. Send the passenger names, identity details the site asks for, the gate name, reporting time and a contact inside. Vehicles may need their own entry permission, so tell us the requirement well before the visit."),
        table(HEAD, [["Moti Khavdi return, about 55 km", "₹605", "₹880", "₹1,100"]], "Distance figures only. The local minimum and waiting time raise the amount payable."),
      ],
    },
    {
      heading: "Corporate car rental in Jamnagar",
      blocks: [
        p("Companies need punctual cars, a named driver and a clear bill. Project teams often stay for weeks, with daily runs between a hotel or township and the site."),
        p("For repeat duties, share the weekly schedule, shift timings, billing name and tax details, and name one coordinator who approves extra hours. Ask for monthly or package terms in writing before the first duty."),
      ],
    },
    {
      heading: "Local taxi in Jamnagar by the hour",
      blocks: [
        p("A local package keeps one car with you for shopping, hospital visits, family calls or a round of meetings. It is usually set by hours and kilometres, such as four hours with 40 kilometres or eight hours with 80 kilometres."),
        p("Ask for the current package price and the rate for extra time and distance before you start. Mention any stop outside town, such as an industrial unit or the bird sanctuary."),
      ],
    },
    {
      heading: "Areas we pick up from",
      blocks: [
        p("Cabs are arranged from Patel Colony, Digvijay Plot, Ranjit Nagar, Park Colony, the Khambhalia Gate area, Saru Section Road, Airport Road, the newer townships on the Rajkot and Khambhalia highways and the industrial estates."),
        p("Give a society name, block and nearby circle, or send a live location. In the old city lanes the driver may ask you to walk to a wider road."),
      ],
    },
    {
      heading: "Jamnagar to Dwarka taxi",
      blocks: [
        p("Dwarka is about 130 km away, usually two and a half hours through Khambhalia. This is the most popular outstation run from the city, and it fits comfortably into a day."),
        p("Leave early for morning darshan, remember that the temple closes for part of the afternoon, and use that gap for Nageshwar or Bet Dwarka. More on the temple town is on our [Dwarka cab service](/cab-service-in-dwarka) page."),
        table(HEAD, [["Dwarka return, about 260 km", "₹2,860", "₹4,160", "₹5,200"]], KM_NOTE),
      ],
    },
    {
      heading: "Jamnagar airport to Dwarka taxi fare",
      blocks: [
        p("Flying pilgrims often land here and drive straight on. The fare from the airport depends on whether the car is kept for your return or only drops you."),
        p("For a same day or next day return, the kilometre charge is close to the Dwarka round trip shown above. A one-way drop is priced separately because the car must come back empty. Share flight number and passenger count and ask for the figure that matches your plan."),
      ],
    },
    {
      heading: "A Dwarka day trip plan from Jamnagar",
      blocks: [
        h3("Morning"),
        p("Leave before seven, reach Dwarka in time for darshan at Dwarkadhish."),
        h3("Midday"),
        p("While the main temple is closed, drive to Nageshwar and Bet Dwarka, with a simple lunch on the way."),
        h3("Evening"),
        p("Rukmini Devi temple, then head back, reaching Jamnagar after dark."),
      ],
    },
    {
      heading: "Jamnagar to Somnath taxi",
      blocks: [
        p("Somnath is around 260 km away, a long day each way. Most families make it a two day trip, often joined with Dwarka so that both shrines are covered in one circuit."),
        p("Share the night halt while booking. The quote then shows total kilometres, the daily minimum and the driver's night allowance together. See our [Somnath cab service](/cab-service-in-somnath) page."),
        table(HEAD, [["Somnath return, about 520 km", "₹5,720", "₹8,320", "₹10,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Jamnagar city sightseeing by cab",
      blocks: [
        p("The old town built by the Jam rulers deserves a few hours."),
        ol(
          "**Lakhota Palace and museum** on its island in the lake.",
          "**Lake promenade** in the evening.",
          "**Bala Hanuman temple**, known for its unbroken chanting of Ram's name.",
          "**Khambhalia Gate** and the old market streets.",
          "**Pratap Vilas Palace**, seen from outside unless entry is permitted."
        ),
        p("Timings and closing days vary. The bazaar is famous for bandhani tie and dye, and a waiting car makes shopping easy."),
      ],
    },
    {
      heading: "Khijadiya Bird Sanctuary",
      blocks: [
        p("About 12 km from the city, Khijadiya has both fresh and salt water wetlands that attract a wide range of birds, especially in winter. Early morning and late afternoon are best."),
        p("Carry binoculars, keep quiet on the paths and check opening times and any seasonal closure before going. A half day hire covers it easily."),
      ],
    },
    {
      heading: "Marine National Park at Narara",
      blocks: [
        p("Along the Gulf of Kutch near Narara, about 60 km away, visitors walk out at low tide to see corals, crabs and other sea life. It is unlike any other outing in Gujarat."),
        p("The visit depends on the tide table and needs permission and usually a guide from the forest department. Check the tide before fixing the date, wear shoes you can get wet and touch nothing. Some islands in the park need separate permission."),
        table(HEAD, [["Narara return, about 120 km", "₹1,320", "₹1,920", "₹2,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Jamnagar to Rajkot cab",
      blocks: [
        p("Rajkot is about 90 km and under two hours away. People travel for flights from Hirasar, specialist doctors, courts and business."),
        p("A one-way drop or a same day return both work well. Note that Rajkot's airport lies on the far side of that city, so allow extra time for a flight. Details are on our [Rajkot cab service](/cab-service-in-rajkot) page."),
        table(HEAD, [["Rajkot return, about 180 km", "₹1,980", "₹2,880", "₹3,600"]], KM_NOTE),
      ],
    },
    {
      heading: "Jamnagar to Ahmedabad and the airport",
      blocks: [
        p("Ahmedabad is about 310 km away, usually five and a half to six and a half hours. Travellers choose a car for international flights, when trains do not fit the departure time or when luggage is heavy."),
        p("Count back from the airline's reporting time and add a generous margin. An Ahmedabad airport to Jamnagar taxi can also meet you on arrival; send flight and terminal details."),
        table(HEAD, [["Ahmedabad return, about 620 km", "₹6,820", "₹9,920", "₹12,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Porbandar and Junagadh trips",
      blocks: [
        p("Porbandar, about 130 km, offers Kirti Mandir and the Sudama temple on a quiet coast. Junagadh, about 160 km, has Uparkot fort and Mount Girnar."),
        p("Both can be done in a long day, though a night halt is kinder if you plan to climb or take the ropeway."),
        table(
          HEAD,
          [
            ["Porbandar return, about 260 km", "₹2,860", "₹4,160", "₹5,200"],
            ["Junagadh return, about 320 km", "₹3,520", "₹5,120", "₹6,400"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Distances from Jamnagar at a glance",
      blocks: [
        table(
          ["From Jamnagar to", "One-way distance", "Usual time"],
          [
            ["Airport", "about 10 km", "20 minutes"],
            ["Khijadiya", "about 12 km", "25 minutes"],
            ["Moti Khavdi", "about 28 km", "45 minutes"],
            ["Narara", "about 60 km", "1.5 hours"],
            ["Rajkot", "about 90 km", "2 hours"],
            ["Dwarka", "about 130 km", "2.5 to 3 hours"],
            ["Porbandar", "about 130 km", "2.5 to 3 hours"],
            ["Somnath", "about 260 km", "5 to 6 hours"],
            ["Ahmedabad", "about 310 km", "5.5 to 6.5 hours"],
          ],
          "Approximate road distances. Traffic, weather and road work change the time."
        ),
      ],
    },
    {
      heading: "One-way cab from Jamnagar",
      blocks: [
        p("Choose one way when you will not return in the same car, for instance when catching a flight elsewhere or moving at the end of a project."),
        p("The price is set by route, as the car has to travel back. If you might come back within a day or two, ask for both figures and compare. A day's notice improves the choice of vehicle."),
      ],
    },
    {
      heading: "Wedding and event transport",
      blocks: [
        p("Weddings bring relatives through the airport, both stations and the highway from Rajkot. Venues are often outside the town."),
        p("Keep one sheet of arrivals and function timings, and name a coordinator. Sedans for single guests, Innova Crystas for close family and Tempo Travellers for groups usually work well. Reserve early for winter dates."),
      ],
    },
    {
      heading: "Navratri, Janmashtami and festival travel",
      blocks: [
        p("The roads towards Dwarka fill with walkers before Holi and crowds around Janmashtami, and Navratri nights in town run late."),
        p("Book early, expect diversions and drive gently past foot pilgrims. Agree a pickup point away from the crowd on festival evenings."),
      ],
    },
    {
      heading: "Hospital and senior citizen rides",
      blocks: [
        p("Patients from surrounding villages come to the city's hospitals and the Ayurveda institutes. A waiting car is easier than changing buses with reports and bags."),
        p("Give the appointment time and gate, and mention a walker or wheelchair. A taxi does not provide medical care; for emergencies call an ambulance."),
      ],
    },
    {
      heading: "Students and exam visitors",
      blocks: [
        p("Medical, Ayurveda and engineering students and their parents travel through in admission and exam seasons."),
        p("Carry the admit card, check the centre address and book the previous evening. At the end of term, state the amount of luggage so that the boot is large enough."),
      ],
    },
    {
      heading: "Early morning and late night rides",
      blocks: [
        p("Shift changes, dawn flights and night trains mean odd hours are normal here. Book such rides in advance so that a driver is assigned and knows your address."),
        p("Match the number plate with your booking message before getting in and share the details with someone at home. Any night charge is shown in the quote."),
      ],
    },
    {
      heading: "Best season to travel around Jamnagar",
      blocks: [
        p("October to February is pleasant and the best time for birds, the marine walk and temple tours. Summers are hot and humid, so travel early."),
        p("The monsoon brings heavy showers, closes some forest areas and slows the coast road. Check warnings if a cyclone alert is issued for the Gulf."),
      ],
    },
    {
      heading: "Food and halts",
      blocks: [
        p("Jamnagar is known for its ghughra, kachori and sweets, easy to pick up before a drive. Highway dhabas towards Rajkot and Dwarka serve Kathiawadi thali and buttermilk."),
        p("Agree the length of a meal halt if a darshan session or flight is waiting. Gujarat restricts alcohol and none should be carried."),
      ],
    },
    {
      heading: "Highway and industrial road safety",
      blocks: [
        p("The roads west of the city carry heavy tankers and trucks day and night. A patient driver is worth more than a fast one, so do not press for overtakes."),
        p("Wear seat belts, take breaks on long drives and halt overnight instead of pushing a tired driver to return."),
      ],
    },
    {
      heading: "What your written quote should show",
      blocks: [
        p("Vehicle type, pickup and drop, date and time, included kilometres and hours and the rate beyond them. It should say whether tolls, parking and driver allowance are included."),
        p("Multi day trips should show the daily minimum and night charge. Price any change in writing before agreeing."),
      ],
    },
    {
      heading: "Advance, balance and cancellation",
      blocks: [
        p("The booking is confirmed once the 15% advance is received and driver details are shared. The balance is paid as the quote states, by cash, UPI or card where offered."),
        p("Tell us early about a delayed flight or a shift change. Cancellation terms are explained while booking."),
      ],
    },
    {
      heading: "Choosing a taxi service in Jamnagar",
      blocks: [
        ol(
          "A full fare in writing.",
          "One way or return, and the minimum charged.",
          "Extra kilometre and hour rates.",
          "Driver name, number and car plate before pickup.",
          "A commercially registered vehicle.",
          "Clear cancellation terms."
        ),
        p("App cabs may be limited for long routes, so a booked car with a confirmed fare is safer for a flight or a temple timing."),
      ],
    },
    {
      heading: "Cab near me in Jamnagar",
      blocks: [
        p("When you need a car soon, call with your exact location and time and ask what can reach you. From the industrial belt, the wait can be longer than the map suggests."),
        p("If tomorrow's plan is known, book today. You get a suitable vehicle and time to read the fare."),
      ],
    },
    {
      heading: "Project teams and long stay visitors",
      blocks: [
        p("Maintenance shutdowns and expansion work bring specialists to Jamnagar for weeks at a time. Their travel has a rhythm: airport on arrival, daily runs to site, a Sunday outing and airport again. Arranging it as one plan is easier than booking ride by ride."),
        p("Share the roster of names with arrival and departure dates and the hotel list. Tell us when shifts change. A single coordinator and a weekly summary of duties keep the billing clear and avoid two cars turning up for one person."),
      ],
    },
    {
      heading: "A weekend from Jamnagar for working visitors",
      blocks: [
        p("A free Sunday is enough for a lot. One choice is a dawn visit to Khijadiya, breakfast in the city, Lakhota museum and an evening by the lake. Another is the Dwarka round with Nageshwar, leaving early and returning after dark."),
        p("With two days, add Somnath along the coast or cross to Junagadh and Gir. Book safari permits before the car, check temple timings and keep Monday morning free of long drives so that nobody starts the week tired."),
      ],
    },
    {
      heading: "Luggage, documents and valuables",
      blocks: [
        p("Tell us about tool cases, samples or large suitcases when you book, since a sedan boot holds only about two big bags. Carry identity documents for gates, hotels and airports with you rather than in the luggage."),
        p("Keep laptops and confidential papers with you at halts. Check seats and boot before the car leaves at the end of a trip, and call the booking number quickly if something is missing."),
      ],
    },
    {
      heading: "Changes on the day of travel",
      blocks: [
        p("A meeting overruns, a flight slips or the family decides to add Bet Dwarka. Inform the driver and booking desk early. Extra kilometres and hours are charged at the agreed rate, and a shortened day may still carry the minimum in your quote."),
        p("Keep the revised amount in a message, so the final settlement is quick and both sides agree on what changed."),
      ],
    },
    {
      heading: "Planning a flight departure from Jamnagar",
      blocks: [
        p("A short drive to a small airport can make people leave too late. Work backwards from the reporting time printed by your airline, add the distance from your hotel or township and keep a margin for a level crossing, a slow tanker or a last minute document. From the industrial side of the city the road takes noticeably longer than from the centre, especially when shifts change."),
        p("Keep tickets, identity proof and medicines in your hand bag, not in the boot. Ask the driver to reach ten minutes before the time you actually wish to leave, so that bags can be loaded without hurry. If the flight is cancelled or shifted, send a message at once. Waiting or a second trip is charged as your quote states, and early notice usually keeps the cost down."),
      ],
    },
    {
      heading: "Sharing a cab between colleagues or relatives",
      blocks: [
        p("Two engineers landing on the same flight, or cousins arriving for the same wedding, often do better in one car than in two. Give both names and phone numbers, say which person the driver should call and mention whether the drops are at one address or two. A second drop adds distance and time, which should be part of the fare."),
        p("For larger parties, compare two SUVs with one Tempo Traveller. Two cars give flexibility when plans differ; one larger vehicle keeps everyone on the same schedule and needs only one driver to coordinate. Count suitcases as carefully as seats before deciding, because a full vehicle with heavy luggage is uncomfortable on a long road."),
      ],
    },
    {
      heading: "Dwarka with elders: taking it slowly",
      blocks: [
        p("A single long day is possible, but it is tiring for grandparents. Consider a night at Dwarka, with the evening aarti on the first day and Nageshwar and Bet Dwarka the next morning before driving back. The car then does less in each stretch, and nobody has to rush through the temple queue with an eye on the clock."),
        p("Ask for the two day figure along with the day trip figure, since the daily minimum and the driver's night allowance change the total. Carry a light shawl for early hours, water for the road and any prescriptions. A halt every hour or so helps stiff knees more than a faster drive does."),
      ],
    },
    {
      heading: "After the ride: bills and feedback",
      blocks: [
        p("Ask for the trip summary when the journey ends, with the kilometres covered, the extra hours if any and the tolls and parking paid. Compare it with your written quote while the details are fresh. Office travellers should mention the billing name before the first duty, so that the invoice does not need to be corrected later. If something went well or badly, tell the booking desk; it helps in assigning the car and driver the next time you visit Jamnagar."),
      ],
    },
    {
      heading: "How to book a cab in Jamnagar",
      blocks: [
        p("For cab booking in Jamnagar, call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup, drop, date and time.",
          "Add your flight or train number.",
          "Choose sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Read the written fare and inclusions.",
          "Pay the advance and receive driver and car details."
        ),
      ],
    },
  ],
  faqs: [
    { question: "What is the per km rate of a taxi in Jamnagar?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Minimum fares apply to short rides." },
    { question: "What is the Jamnagar to Dwarka taxi fare?", answer: "For a return of about 260 km the kilometre charge is roughly ₹2,860 by sedan, ₹4,160 by SUV and ₹5,200 by Innova Crysta, before tolls and parking." },
    { question: "How long does Jamnagar to Dwarka take by cab?", answer: "About two and a half to three hours for roughly 130 km." },
    { question: "Do you provide taxi at Jamnagar airport?", answer: "Yes, book ahead with your flight number and drop address." },
    { question: "How far is Rajkot from Jamnagar?", answer: "About 90 km, usually under two hours." },
    { question: "Can I book a cab for refinery visits?", answer: "Yes. Share the gate, timings and any entry pass rules in advance." },
    { question: "Is one-way cab available from Jamnagar?", answer: "Yes, on many routes with a written fare." },
    { question: "Which station should I choose, Jamnagar or Hapa?", answer: "Follow your train ticket and tell us the station name exactly." },
    { question: "Can I visit the Marine National Park in a day?", answer: "Yes, if the low tide falls in daytime. Check the tide and permission before going." },
    { question: "Can I hire a cab for 8 hours in Jamnagar?", answer: "Yes, local packages by hours and kilometres are available." },
    { question: "Are tolls and parking included?", answer: "Your quote states what is included. Confirm before paying." },
    { question: "Do you have a Tempo Traveller for teams?", answer: "Yes, book early for project groups and pilgrimage dates." },
    { question: "How early should I book?", answer: "A day ahead for local and airport rides, and earlier for festivals and weddings." },
    { question: "What is the Jamnagar taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
  ],
}
