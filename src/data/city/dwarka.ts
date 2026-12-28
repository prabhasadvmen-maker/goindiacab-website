import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily or local minimum are confirmed in your written quote."
const HEAD = ["Trip", "Sedan", "SUV", "Innova Crysta"]

export const DWARKA: CityPageData = {
  path: "/cab-service-in-dwarka",
  name: "Dwarka",
  state: "Gujarat",
  metaTitle: "Taxi Service in Dwarka, Gujarat: Cab ₹11/km",
  metaDescription:
    "Dwarka (Gujarat) cab service from ₹11/km sedan, ₹16 SUV, ₹20 Innova Crysta. Station pickup, Bet Dwarka, Nageshwar and Somnath taxi. Call 9792-000-555.",
  keywords: [
    "taxi service in dwarka gujarat",
    "dwarka to somnath taxi",
    "dwarka to somnath cab",
    "dwarka to somnath taxi fare",
    "somnath to dwarka cab",
    "somnath to dwarka taxi service",
    "dwarka to somnath one way taxi fare",
    "dwarka to bet dwarka taxi",
    "dwarka to nageshwar taxi",
    "dwarka station taxi",
  ],
  heroHeading: "Dwarka to Somnath Taxi, Nageshwar & Bet Dwarka Cab",
  h1: "Dwarka Taxi Service for Darshan and Somnath Trips",
  h1Tagline: "Local, Station, Airport and Pilgrimage Cabs in Gujarat",
  intro:
    "Dwarka, on the western tip of Gujarat, is one of the four great dhams and the city of Lord Krishna. Pilgrims arrive by train and road from across India, take darshan at Dwarkadhish and then go on to Bet Dwarka, Nageshwar and often Somnath. This page is about taxi service in Dwarka, Gujarat: per-km rates, vehicles, station pickup, the local darshan round, the Somnath drive, outstation fares and the questions families ask before booking.",
  quick: {
    q: "How much does a taxi service in Dwarka, Gujarat cost?",
    a: "Dwarka taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Short local rounds carry a minimum or package fare. Tolls, parking and driver allowance are written in your quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.welcomeSign,
  photos: { 2: CUST.besideCar, 8: CP.innova, 15: CUST.innovaGuests, 22: CP.tempoLed, 29: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Dwarka, Gujarat",
    cover: { src: CUST.welcomeSign.src, alt: CUST.welcomeSign.alt, position: "50% 45%" },
    newFleet: true,
    moreHref: "/cab-service-in-somnath",
    moreLabel: "Somnath cab service",
    ctaLabel: "Get Dwarka Cab Fare",
  },
  offers: ["Dwarka local darshan taxi", "Dwarka to Somnath cab", "Bet Dwarka and Nageshwar round", "Station and airport pickup"],
  related: [
    { label: "Cab service in Porbandar", href: "/cab-service-in-porbandar", note: "Kirti Mandir and coast road taxi" },
    { label: "Cab service in Somnath", href: "/cab-service-in-somnath", note: "about 235 km away" },
    { label: "Cab service in Jamnagar", href: "/cab-service-in-jamnagar", note: "airport and refinery taxi" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "about 225 km away" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 440 km away" },
    { label: "Cab service in Bhuj", href: "/cab-service-in-bhuj", note: "White Rann taxi" },
  ],
  sections: [
    {
      heading: "Cab service in Dwarka: what pilgrims book",
      blocks: [
        p("Most visits here follow a pattern: arrive, settle the bags, take darshan, cover the sacred places nearby and travel on. A car with a driver can serve any one part of that or all of it. Knowing which you need gives you an exact quote and saves bargaining on the street."),
        ol(
          "**Station pickup and drop** at Dwarka.",
          "**Local darshan round** including Nageshwar and Rukmini Devi.",
          "**Bet Dwarka trip** by road.",
          "**Airport transfer** from Porbandar, Jamnagar or Rajkot.",
          "**One-way cab** to Somnath, Rajkot or Ahmedabad.",
          "**Multi day yatra** across Saurashtra."
        ),
        p("Go India Cab provides the vehicle and driver. Darshan arrangements, pooja, rooms and tickets are booked separately. This page is about the temple town in Gujarat, not the Dwarka sub city in Delhi."),
      ],
    },
    {
      heading: "Dwarka taxi rates and vehicle list",
      blocks: [
        p("These indicative per-km rates help you work out a journey before you call. The written quote for your date, car and route is the figure that applies."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Suited to"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples, station runs"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Elders, long yatras"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Pilgrim groups"],
          ],
          "Indicative rates. Extras are listed in the quote."
        ),
        h3("Which car for a yatra"),
        p("Two or three pilgrims on a short stay manage well in a sedan. A family of five or six going on to Somnath is better in an SUV. For elders and several days on the road, the Innova Crysta is the comfortable choice, and larger parties usually take a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      heading: "Dwarka railway station pickup",
      blocks: [
        p("Dwarka station is close to the temple area, yet with bags, elders and early morning arrivals a waiting car makes the start easy. Send the train and coach number so the driver follows the arrival time."),
        p("Many pilgrims go first to their guest house to bathe and change, then to the temple. Say if your room is not ready early, so that the driver can plan a freshening point or begin with a place that opens sooner. Short transfers are charged as a minimum fare rather than by the kilometre."),
      ],
    },
    {
      heading: "Airports for Dwarka: Porbandar, Jamnagar and Rajkot",
      blocks: [
        p("Dwarka has no commercial airport. Porbandar is about 105 km away and Jamnagar about 130 km, both with limited flights. Rajkot International Airport at Hirasar, roughly 250 km, has more connections."),
        p("Confirm your flight a day before, since schedules at smaller airports change with the season. For a departure from Rajkot, leave most of a day and do not plan darshan on the same morning. Share flight number, terminal and passenger count while booking the transfer."),
      ],
    },
    {
      heading: "Dwarkadhish temple darshan and timings",
      blocks: [
        p("The Jagat Mandir rises above the old town with its tall spire and flag, changed several times a day. Devotees enter after bathing at or near the Gomti Ghat. Darshan is offered in sessions, with a closure in the afternoon."),
        p("Check the current timings before you set out, as festival days differ. Phones, cameras, smart watches and bags are restricted inside. The car cannot reach the gate, so expect to walk from the parking point, and arrange where the driver will meet you afterwards."),
      ],
    },
    {
      heading: "Dwarka to Bet Dwarka taxi",
      blocks: [
        p("Bet Dwarka is the island where Lord Krishna is said to have lived with his family. It was long reached only by boat from Okha. The Sudarshan Setu bridge now links it by road, which has made the visit far easier."),
        p("The island is about 35 km from Dwarka. Allow half a day with the temple queue and combine it with Nageshwar and Gopi Talav on the same road. Vehicle access and parking rules can change on crowded days, so follow local directions."),
        table(HEAD, [["Bet Dwarka return, about 70 km", "₹770", "₹1,120", "₹1,400"]], "Distance figures only. The local minimum or package fare raises the amount payable."),
      ],
    },
    {
      heading: "Nageshwar Jyotirlinga and Gopi Talav",
      blocks: [
        p("Nageshwar, about 17 km from Dwarka, is counted among the twelve jyotirlingas and is marked by a large seated figure of Shiva. Gopi Talav, a little further, is a pond linked in tradition with the gopis of Vrindavan."),
        p("Both sit conveniently on the way to Bet Dwarka. Mondays and the month of Shravan are very busy. Keep small change for footwear stands and buy pooja items at marked shops, not from those who press you on the road."),
      ],
    },
    {
      heading: "Rukmini Devi temple and Gomti Ghat",
      blocks: [
        p("The Rukmini Devi temple stands about 2 km from the town, known for its carving and the story of why the queen lives apart from the main shrine. It is usually visited on the way in or out."),
        p("Gomti Ghat, where the river meets the sea, is where many pilgrims bathe before darshan. Steps can be slippery and currents strong, so take care with children and elders. Sudama Setu and the sea front make a pleasant evening walk when open."),
      ],
    },
    {
      heading: "Shivrajpur beach and the lighthouse",
      blocks: [
        p("Shivrajpur, about 12 km north, has clear water and a long stretch of sand that families enjoy after the temple round. The Dwarka lighthouse at the western point is a favourite for sunset, on the days it admits visitors."),
        p("Swim only where permitted and only in calm weather. Water activities are run by separate operators with their own safety rules. Tell the driver how long you wish to stay, so waiting time is agreed in advance."),
      ],
    },
    {
      heading: "Okha and Harsiddhi temple",
      blocks: [
        p("Okha, about 30 km north, is the port town near the bridge to Bet Dwarka. To the south, the hill temple of Harsiddhi Mata near Gandhvi lies on the coastal road towards Porbandar."),
        p("Harsiddhi fits neatly into a Somnath journey as a short halt. It involves steps, so allow for the slowest walker. Mention it while booking, since even a small detour and waiting time should appear in the plan."),
      ],
    },
    {
      heading: "A local Dwarka darshan plan in one day",
      blocks: [
        h3("Early morning"),
        p("Arrive, freshen up, bathe at the ghat if you wish and take darshan at Dwarkadhish before the queue grows."),
        h3("Late morning to afternoon"),
        p("Drive to Nageshwar, Gopi Talav and Bet Dwarka while the main temple is closed for the afternoon."),
        h3("Evening"),
        p("Rukmini Devi temple, then back for the evening aarti and a walk by the sea."),
        p("This order uses the afternoon closure well and keeps driving short."),
      ],
    },
    {
      heading: "Dwarka to Somnath taxi fare and route",
      blocks: [
        p("This is the most requested drive from the town. Somnath is about 235 km down the coast, usually four and a half to five and a half hours, through Porbandar and Madhavpur."),
        p("Leave in the morning to reach for the evening aarti. The kilometre charge for a return is shown below. A one-way Dwarka to Somnath taxi is priced separately, because the car must come back, so ask for that figure by name. Read more on our [Somnath cab service](/cab-service-in-somnath) page."),
        table(HEAD, [["Somnath return, about 470 km", "₹5,170", "₹7,520", "₹9,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Somnath to Dwarka cab",
      blocks: [
        p("Pilgrims who start at Somnath drive the same road northwards. A morning start gives time for halts at Porbandar and Harsiddhi and still reaches Dwarka before the evening sessions."),
        p("Trains connect the two only with effort, so families with bags often prefer a car. Share your Somnath hotel name, the Dwarka stay and any halt you want. Ask whether the fare quoted is one way or includes a return."),
      ],
    },
    {
      heading: "Porbandar and Madhavpur on the coast road",
      blocks: [
        p("Porbandar, about 105 km from Dwarka, holds Kirti Mandir beside Mahatma Gandhi's birthplace and the temple of Sudama, Krishna's childhood friend. Madhavpur has an open beach and a temple linked with Krishna's marriage."),
        p("Both make natural breaks. An hour at Porbandar is enough for the main places. Lanes there are narrow, and the driver may drop you a short walk from the door."),
        table(HEAD, [["Porbandar return, about 210 km", "₹2,310", "₹3,360", "₹4,200"]], KM_NOTE),
      ],
    },
    {
      heading: "Dwarka to Jamnagar, Rajkot and Ahmedabad",
      blocks: [
        p("Jamnagar is about 130 km, Rajkot about 225 km and Ahmedabad about 440 km away. Pilgrims use these drives for flights, long distance trains and onward visits."),
        p("For Ahmedabad, start early and accept a full day on the road, or halt at Rajkot. See our [Rajkot cab service](/cab-service-in-rajkot) and [Ahmedabad cab service](/cab-service-in-ahmedabad) pages."),
        table(
          HEAD,
          [
            ["Jamnagar return, about 260 km", "₹2,860", "₹4,160", "₹5,200"],
            ["Rajkot return, about 450 km", "₹4,950", "₹7,200", "₹9,000"],
            ["Ahmedabad return, about 880 km", "₹9,680", "₹14,080", "₹17,600"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Dwarka and Somnath yatra in two or three days",
      blocks: [
        p("A two day plan gives Dwarka, Nageshwar and Bet Dwarka on the first day and the drive to Somnath with evening darshan on the second. Three days is kinder, leaving a slow morning at Somnath, Bhalka Tirth and Triveni Sangam before the drive home."),
        p("From Rajkot the full loop is roughly 650 km. Share your night halts when booking, so the daily minimum kilometres and the driver's night allowance are part of the quote from the start."),
      ],
    },
    {
      heading: "Adding Gir, Diu or Junagadh",
      blocks: [
        p("Families with an extra two days often continue from Somnath to Sasan Gir for a lion safari, to Diu for the sea or to Junagadh for Girnar and Uparkot."),
        p("Safari permits must be booked separately in advance, and most safaris stop in the monsoon. Liquor rules differ in Diu; carrying alcohol back into Gujarat is an offence and it is not allowed in the car. Add these places to the plan at the start rather than on the road."),
      ],
    },
    {
      heading: "Distances from Dwarka at a glance",
      blocks: [
        table(
          ["From Dwarka to", "One-way distance", "Usual time"],
          [
            ["Shivrajpur beach", "about 12 km", "25 minutes"],
            ["Nageshwar", "about 17 km", "30 minutes"],
            ["Okha", "about 30 km", "45 minutes"],
            ["Bet Dwarka", "about 35 km", "1 hour"],
            ["Porbandar", "about 105 km", "2 hours"],
            ["Jamnagar", "about 130 km", "2.5 hours"],
            ["Rajkot", "about 225 km", "4.5 to 5 hours"],
            ["Somnath", "about 235 km", "4.5 to 5.5 hours"],
            ["Ahmedabad", "about 440 km", "8 to 9 hours"],
          ],
          "Approximate road distances. Traffic, weather and road work change the time."
        ),
      ],
    },
    {
      heading: "Janmashtami, Holi and other festival days",
      blocks: [
        p("Janmashtami brings the largest crowds of the year, and the Phagun Holi season draws thousands who walk to Dwarka. Roads are regulated, parking moves further out and darshan queues stretch for hours."),
        p("Book rooms and cars weeks ahead, keep onward trains flexible and expect diversions. A driver cannot take the car into a closed zone. Agree a meeting point with a clear landmark, as mobile networks can slow in crowds."),
      ],
    },
    {
      heading: "Senior citizens on the Dwarka yatra",
      blocks: [
        p("Temple steps, long queues and sun off the stone can tire older pilgrims quickly. Choose the early sessions, carry medicines and water and rest in the afternoon."),
        p("Ask at the temple about wheelchair help and any priority arrangement on arrival. Mention a walker or folding chair while booking so that the boot has room. A cab is not an ambulance; if someone is unwell, seek medical help first and travel later."),
      ],
    },
    {
      heading: "Families with children",
      blocks: [
        p("Children enjoy the bridge to Bet Dwarka, the beach and the sea view, but lose patience in queues. Carry snacks, caps and a change of clothes."),
        p("Hold hands at the ghat, on the sea wall and in the temple crush. Write your phone number on a slip in a small child's pocket. Ask for a child seat at booking if you need one, since it is not fitted as standard."),
      ],
    },
    {
      heading: "Best time to visit Dwarka",
      blocks: [
        p("October to March is the most comfortable season, with cool mornings and calm sea. April to June is warm and humid, so use early and late hours."),
        p("From July to September there is rain and rough water. Beach visits are limited and the coast road slows. Check weather warnings before a long drive, especially if a cyclone alert has been issued for Saurashtra."),
      ],
    },
    {
      heading: "Where you stay and how it affects your cab",
      blocks: [
        p("Trust guest houses and hotels cluster near the temple, station and highway. A stay near the temple lets you walk to the aarti and use the car only for longer rounds. A highway hotel means a short ride each time."),
        p("Share the exact hotel name. Lanes near the temple are closed to vehicles at busy hours, so the driver may meet you at the nearest permitted point. Festival dates fill rooms early, so book the bed before fixing the car."),
      ],
    },
    {
      heading: "Temple etiquette and safety of belongings",
      blocks: [
        p("Dress modestly and be ready to leave footwear and electronics. Use official counters and lockers, and ignore anyone offering a quicker darshan for money."),
        p("Keep cash and jewellery with a family member rather than on a car seat. Count bags at every halt. If something is left behind, call the booking number with the date and route as soon as you notice."),
      ],
    },
    {
      heading: "Food and halts around Dwarka",
      blocks: [
        p("Vegetarian food is the rule near the temples: thali, khichdi, thepla and buttermilk. Sweets offered as prasad travel well, and coconut water is welcome on a warm day."),
        p("On the Somnath road, the better halts are around Porbandar and the larger villages. Eat lightly before long coastal stretches if anyone suffers from travel sickness. Gujarat restricts alcohol and none should be carried."),
      ],
    },
    {
      heading: "Cab or auto for local darshan",
      blocks: [
        p("Autos are handy for a single hop inside the town. For Nageshwar, Gopi Talav and Bet Dwarka together, a car is more comfortable, keeps your bags and lets elders rest between stops."),
        p("Shared tour buses cost less per seat but follow their own timings, which can cut darshan short. A private cab moves at your pace. Compare the total for your group, not the price for one seat."),
      ],
    },
    {
      heading: "Dwarka taxi fare: what changes the total",
      blocks: [
        p("The per-km rate is only one part. Distance counted from pickup back to pickup, number of days, daily minimum, night allowance, tolls and parking make up the rest."),
        p("Short local rounds are priced as a package or minimum. During Janmashtami and holiday weeks availability tightens. Ask for a single written figure that lists inclusions, and compare operators on the same basis."),
      ],
    },
    {
      heading: "Choosing a taxi operator in Dwarka",
      blocks: [
        ol(
          "Is the total fare written down?",
          "Is it one way or return, and what is the minimum?",
          "Are tolls, parking and driver allowance included?",
          "Will you get the driver's name and car number beforehand?",
          "Is the car registered for commercial use?",
          "What are the cancellation terms?"
        ),
        p("Offers shouted outside a station often change later. A booking in writing protects both the family and the driver."),
      ],
    },
    {
      heading: "What your written quote should show",
      blocks: [
        p("It should name the vehicle, pickup and drop, date and time, included kilometres and hours and the rate beyond them. For a yatra of two days or more it should show the daily minimum and night charge."),
        p("Keep the message until the journey ends. If you add a temple or an extra night, ask for the revised amount before agreeing."),
      ],
    },
    {
      heading: "Advance, balance and cancellation",
      blocks: [
        p("The booking is confirmed once the 15% advance is received and driver details are shared. The balance is paid as the quote states, by cash, UPI or card where offered."),
        p("Tell us early about a late train or a change of plan. Cancellation terms are explained at booking and matter most on festival dates."),
      ],
    },
    {
      heading: "Taxi near me in Dwarka",
      blocks: [
        p("If you need a car now, call with your exact location and ask what can reach you. On ordinary days that may be quick; on festival days it may not."),
        p("A booking made a day ahead brings a suitable car, a confirmed fare and a driver who already knows your train and hotel."),
      ],
    },
    {
      heading: "Group yatras and Tempo Traveller bookings",
      blocks: [
        p("Societies and large families often travel together. One vehicle keeps everyone on the same timetable and avoids cars losing each other between temples."),
        p("Send the passenger list, number of elders, luggage and the order of places. Name one organiser to speak to the driver and fix departure times the night before. One late riser can cost a whole group the morning darshan."),
      ],
    },
    {
      heading: "NRI and first time visitors",
      blocks: [
        p("Many devotees from abroad plan Dwarka within a longer family visit to Gujarat. Carry passports for hotel check in and share your arrival details before you land."),
        p("Give a local family contact if you do not yet have an Indian number. Keep some cash for parking and small offerings, and allow a buffer day before an international flight from Ahmedabad."),
      ],
    },
    {
      heading: "Arriving late at night or leaving before dawn",
      blocks: [
        p("Several trains reach Dwarka at awkward hours, and pilgrims heading to Somnath often want to set off while it is still dark. Book these rides the previous day at the latest, so that a driver is assigned and knows your guest house. Tell the reception that a car is coming, keep your bags ready and save the driver's number before you sleep."),
        p("Any night charge that applies appears in the written quote, so nothing has to be settled at the roadside. Before boarding in the dark, match the number plate with your booking message and share the details with a relative. If your train is running late, send the new time, and the driver can rest instead of waiting outside the station without news."),
      ],
    },
    {
      heading: "Half day and full day car hire in Dwarka",
      blocks: [
        p("A half day suits a family that has already taken darshan and wants to see Nageshwar and Rukmini Devi. A full day adds Gopi Talav, Bet Dwarka and perhaps Shivrajpur beach, with time for lunch and rest. Choose by the places you want, not by the clock alone, because temple queues can stretch any plan."),
        p("Ask what the package includes: hours, kilometres, parking and the rate after the limit. Mention if someone needs to go back to the room in between, as that adds distance. With one car for the day, bags, footwear and water stay together, and nobody has to look for a ride in the afternoon heat."),
      ],
    },
    {
      heading: "Luggage between temples",
      blocks: [
        p("Pilgrims often travel from one shrine to the next with all their bags. Count suitcases before picking a car: a sedan boot holds about two large ones, while an SUV or Innova Crysta gives more space, especially with a seat row folded. Folding wheelchairs, water cans and offerings take room too."),
        p("Ask the driver to stay with the vehicle whenever luggage is inside, and take phones, medicines, documents and money with you. Lockers at temples are for small items, not suitcases. If you will check out in the morning and leave at night, tell us, so the bags and the plan can be handled sensibly."),
      ],
    },
    {
      heading: "Changes on the day of travel",
      blocks: [
        p("A queue runs long, the sea turns rough or an elder wants to skip a stop. Tell the driver and the booking desk early. Extra kilometres and hours are charged at the agreed rate, and a shortened day may still carry the minimum in your quote. Knowing this in advance lets the family decide calmly what to keep and what to leave for another visit."),
      ],
    },
    {
      heading: "How to book a cab in Dwarka",
      blocks: [
        p("For cab booking in Dwarka, call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup, drop, date and time.",
          "Add your train or flight number.",
          "List the temples and places you wish to see.",
          "Choose the vehicle and read the written fare.",
          "Pay the advance and receive driver and car details."
        ),
      ],
    },
  ],
  faqs: [
    { question: "What is the per km rate of a taxi in Dwarka, Gujarat?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Minimum fares apply to short rounds." },
    { question: "What is the Dwarka to Somnath taxi fare?", answer: "For a return of about 470 km the kilometre charge is roughly ₹5,170 by sedan, ₹7,520 by SUV and ₹9,400 by Innova Crysta. Ask for a separate one-way quote." },
    { question: "How long does Dwarka to Somnath take by cab?", answer: "About four and a half to five and a half hours for roughly 235 km." },
    { question: "Can I reach Bet Dwarka by car?", answer: "Yes, the Sudarshan Setu bridge links Bet Dwarka by road. Local parking and traffic rules apply." },
    { question: "How far is Nageshwar from Dwarka?", answer: "About 17 km, around half an hour." },
    { question: "Which is the nearest airport to Dwarka?", answer: "Porbandar and Jamnagar are the closest, with limited flights; Rajkot has more connections." },
    { question: "Is one day enough for Dwarka darshan?", answer: "Yes, for Dwarkadhish, Nageshwar, Bet Dwarka and Rukmini Devi with an early start." },
    { question: "Are phones allowed inside Dwarkadhish temple?", answer: "Phones, cameras and bags are restricted. Check current rules before going." },
    { question: "Is one-way cab available from Dwarka?", answer: "Yes, on many routes with a written fare." },
    { question: "Is this the Dwarka in Delhi?", answer: "No, this page is for Dwarka in Gujarat, the Krishna temple town on the Arabian Sea." },
    { question: "Which car is best for elderly pilgrims?", answer: "An Innova Crysta, for easier boarding and more room." },
    { question: "Are tolls and parking included?", answer: "Your quote states what is included. Confirm before paying." },
    { question: "How early should I book?", answer: "A day ahead normally, and weeks ahead for Janmashtami and Holi." },
    { question: "What is the Dwarka taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
  ],
}
