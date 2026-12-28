import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const gp = (file: string, width: number, height: number, caption: string, alt: string): GuestPhoto => ({ src: `/guest-photos/${file}.jpg`, width, height, caption, alt })

const COVER = gp("rajasthan-guest-meeting-decorated-elephant", 960, 1280, "A guest meeting a decorated elephant on a Rajasthan trip", "A guest gently touching the trunk of a decorated elephant in Rajasthan")
const CARS = gp("rajasthan-guests-beside-white-cars", 493, 1280, "Two guests beside their cars on a road break", "Two smiling guests standing beside white cars during a road trip")

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."

export const ALWAR: CityPageData = {
  path: "/cab-service-in-alwar",
  name: "Alwar",
  state: "Rajasthan",
  metaTitle: "Alwar Taxi Booking: SUV at ₹16/km | Sariska",
  metaDescription:
    "Alwar taxi with SUV at ₹16/km. Station pickup, Sariska and Bhangarh trips, Delhi airport cab. Sedan and Innova Crysta too. Call 9792-000-555.",
  keywords: [
    "taxi service in alwar",
    "alwar cab",
    "alwar cab services",
    "alwar taxi",
    "delhi to alwar cab",
    "alwar to delhi cab",
    "alwar to delhi taxi",
    "alwar to delhi taxi service",
    "alwar to delhi airport taxi service",
    "alwar to sariska taxi fare",
    "alwar taxi number",
  ],
  h1: "Hire an Alwar Taxi for Sariska and Bhangarh",
  h1Tagline: "Delhi, Sariska, Sightseeing and Outstation Taxi",
  intro:
    "Alwar lies in the folds of the Aravalli hills, between Delhi and Jaipur, with a fort on the ridge, palaces below and the forest of Sariska a short drive away. It is near enough for a weekend from the capital and full enough to reward a longer stay. This page explains taxi service in Alwar: per-km rates, the vehicle list, the Delhi and airport runs, Sariska and Bhangarh, sightseeing, outstation fares and the questions people ask before booking.",
  quick: {
    q: "How much does a taxi in Alwar cost?",
    a: "Alwar taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Local trips carry a minimum fare, and tolls, parking, driver allowance and state charges are listed in your written quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: COVER,
  photos: { 1: CUST.welcomeSign, 6: CARS, 12: CUST.besideCar, 16: CP.tempoLed, 23: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Alwar",
    cover: { src: COVER.src, alt: COVER.alt, position: "50% 45%" },
    newFleet: true,
    moreHref: "/taxi/rajasthan-taxi-service-from-delhi",
    moreLabel: "Delhi to Rajasthan taxi",
    ctaLabel: "Get Alwar Cab Fare",
  },
  offers: ["Alwar station transfer", "Alwar to Delhi airport taxi", "Sariska and Bhangarh day trip", "Outstation taxi from Alwar"],
  related: [
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "about 150 km away" },
    { label: "Cab service in Bharatpur", href: "/cab-service-in-bharatpur", note: "bird park and Lohagarh" },
    { label: "Cab service in Ajmer", href: "/cab-service-in-ajmer", note: "the Dargah and Pushkar side" },
    { label: "Cab service in Kota", href: "/cab-service-in-kota", note: "the Chambal city" },
    { label: "Cab service in Bikaner", href: "/cab-service-in-bikaner", note: "Junagarh Fort and Deshnok" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "lakes and palaces" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
  ],
  sections: [
    {
      heading: "Taxi service in Alwar: the trips people book",
      blocks: [
        p("Alwar sends people in two directions. Residents and business travellers head to Delhi and its airport, while visitors come the other way for the forest, the forts and a slower weekend. Both need a car that arrives on time. Choose the kind of hire that matches your day."),
        ol(
          "**Alwar to Delhi cab.** Home to office, station or the airport terminal.",
          "**Delhi to Alwar cab.** A weekend or a wedding, one way or return.",
          "**Station transfer.** From Alwar Junction at any hour.",
          "**Sightseeing cab.** Bala Quila, the City Palace, the cenotaphs and Siliserh.",
          "**Forest and fort day.** Sariska, Pandupol and Bhangarh.",
          "**Outstation and group travel.** Jaipur, Agra, Mathura and beyond, with a Tempo Traveller if needed."
        ),
        p("Go India Cab books a vehicle with a driver. Safari permits, entry tickets, guides and hotels are arranged separately."),
      ],
    },
    {
      heading: "Alwar taxi rates and vehicle list",
      blocks: [
        p("These indicative per-km rates match what we publish for our other North India routes."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Airport drops, couples"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with bags"],
            ["Innova Crysta", "6 to 7", "₹20", "Elders, long days, hill roads"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Weddings and groups"],
          ],
          "Indicative rates. The written quote for your date is final."
        ),
        h3("Picking the right car"),
        p("For one or two passengers heading to the airport with cabin bags, a sedan is enough. A family with large suitcases should take an SUV. The Innova Crysta is kinder on a long day that combines Sariska and Bhangarh. Nine or more people travel best in one [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
        h3("What can change the fare"),
        p("Outstation hire often has a daily kilometre minimum, early or late driving may add a charge and crossing into another state brings tax. Ask for every item in writing and compare the total."),
      ],
    },
    {
      heading: "Alwar to Delhi taxi service",
      blocks: [
        p("Delhi is about 160 km away, usually three to four hours by road. The newer expressway links have shortened parts of the journey, but city traffic at the Delhi end can still add an hour. Plan by your appointment time, not by the best case."),
        p("A one-way Alwar to Delhi taxi suits people catching a train or moving luggage, and a return suits a day of meetings. One-way fares normally include part of the car's journey back, so judge them by the total amount."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Delhi return, about 320 km", "₹3,520", "₹5,120", "₹6,400"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Alwar to Delhi airport taxi",
      blocks: [
        p("The airport run is the trip where timing matters most. Indira Gandhi International Airport is roughly 150 km from Alwar. For an international flight, work backwards: the airline's reporting time, then three to four hours on the road, then a margin for fog or a jam."),
        p("Give us the flight number and terminal. Night departures are common, so book the day before at least and confirm the pickup address with a landmark. On arrivals, the driver follows the landing time and waits at the agreed exit, so a delayed flight does not leave you without a car."),
        h3("Winter fog"),
        p("From late December into January, dense morning fog can slow every road north. Add extra time and accept that a careful driver will not hurry through poor visibility."),
      ],
    },
    {
      heading: "Delhi to Alwar cab for a weekend",
      blocks: [
        p("From Delhi, Alwar makes an easy two day break. Leave early on Saturday, reach by late morning, see the palace and lake, spend the next day at Sariska and drive home in the evening. Booking one car for both days means there is no search for local transport."),
        p("Guests arriving at Delhi airport can start straight away, though after a long flight a night's rest first is wiser. Share your hotel name, since several heritage properties sit outside town on small approach roads."),
      ],
    },
    {
      heading: "Alwar Junction pickup and local hire",
      blocks: [
        p("Alwar Junction is on the line between Delhi and Jaipur, with many daily trains. Send your train number and the driver follows its running status. Agree where to meet, because the approach can be crowded."),
        p("A local package gives a car and driver for set hours and kilometres inside the city, useful for family functions, hospital visits, bank work or shopping. Extra time and distance are charged at the rate in your quote. A cab is not an ambulance; call emergency services for anything urgent."),
      ],
    },
    {
      heading: "Alwar sightseeing cab: one full day",
      blocks: [
        p("The town's main sights sit close together, with the lake a short hop away."),
        ol(
          "**Morning:** Bala Quila, the hill fort above the city.",
          "**Late morning:** the City Palace complex and its museum.",
          "**Midday:** Moosi Maharani ki Chhatri beside the tank.",
          "**Lunch:** in town, with milk cake to finish.",
          "**Afternoon:** Siliserh Lake and its palace viewpoint.",
          "**Evening:** a slow drive back as the hills turn golden."
        ),
        p("The road to Bala Quila passes through protected forest, so vehicle entry and timings are controlled. Check the current rules on the day. Museums close on some weekdays and holidays."),
      ],
    },
    {
      heading: "Siliserh Lake and palace",
      blocks: [
        p("Siliserh is about 15 km from Alwar, a sheet of water held by the hills with a former royal lodge, now run as a hotel, on its edge. It is at its best after a good monsoon, when the level is high and the slopes are green."),
        p("Boating depends on the season and water level. Birdwatchers enjoy the cooler months. Keep a respectful distance from the water's edge, since crocodiles are reported in the area."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Siliserh return, about 30 km", "₹330", "₹480", "₹600"]],
          "Distance figure only. The local minimum and waiting time make the fare you pay higher."
        ),
      ],
    },
    {
      heading: "Alwar to Sariska taxi fare and safari tips",
      blocks: [
        p("Sariska Tiger Reserve is around 40 km from Alwar, about an hour by road. It protects tigers, leopards, sambar, nilgai and many birds in dry hill forest. Tigers are not guaranteed, and a good safari is one where you enjoy everything else too."),
        p("Your taxi takes you to the safari gate. Inside the reserve you travel in the forest department's authorised jeep or canter, booked separately through official channels. Slots are limited on holidays, so reserve early and carry the identity card used for booking."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Sariska return, about 80 km", "₹880", "₹1,280", "₹1,600"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Pandupol Hanuman temple",
      blocks: [
        p("Deep inside the Sariska area, Pandupol is a Hanuman shrine beside a natural rock arch, linked in local belief to the Pandavas. Devotees visit in large numbers on Tuesdays and Saturdays."),
        p("Because the road runs through the reserve, the authorities set which vehicles may enter, on which days and at what time, and private cars may be stopped at the gate in favour of local transport. These rules change, so confirm them before you go and do not expect a driver to get around them."),
      ],
    },
    {
      heading: "Bhangarh Fort day trip",
      blocks: [
        p("Bhangarh, roughly 85 to 90 km from Alwar, is famous for ghost stories and worth seeing for its ruins: gateways, bazaar streets, temples and a palace against a steep hill. Entry is permitted only between sunrise and sunset."),
        p("Start by late morning to leave comfortably before closing, wear sturdy shoes and carry water. It pairs naturally with a look at the Sariska side of the hills, though a safari on the same day is a squeeze."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Bhangarh return, about 180 km", "₹1,980", "₹2,880", "₹3,600"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Neemrana and Bhiwadi trips",
      blocks: [
        p("Neemrana, about 75 km to the north, is known for its hillside fort hotel and a large industrial area. Visitors come for lunch with a view or a short stay, and many business travellers need transfers between the factories, Alwar and the airport."),
        p("Bhiwadi, further towards Delhi, is another industrial town with regular staff and client movement. For company travel, share the gate pass rules, billing details and timings while booking."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Neemrana return, about 150 km", "₹1,650", "₹2,400", "₹3,000"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Alwar to Jaipur, Agra and Mathura",
      blocks: [
        p("Alwar sits neatly for onward travel. Jaipur is about 150 km, and Agra and Mathura are reached through Bharatpur side roads. These figures help you plan."),
        table(
          ["From Alwar to", "One-way distance", "Usual time"],
          [
            ["Gurugram", "about 125 km", "2.5 to 3 hours"],
            ["Delhi airport", "about 150 km", "3 to 4 hours"],
            ["Jaipur", "about 150 km", "3 to 3.5 hours"],
            ["Bharatpur", "about 115 km", "2.5 hours"],
            ["Mathura", "about 110 km", "2.5 hours"],
            ["Agra", "about 170 km", "3.5 to 4 hours"],
          ],
          "Approximate road distances; the route chosen changes them."
        ),
        table(
          ["Round trip from Alwar", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Mathura, about 220 km", "₹2,420", "₹3,520", "₹4,400"],
            ["Jaipur, about 300 km", "₹3,300", "₹4,800", "₹6,000"],
            ["Agra, about 340 km", "₹3,740", "₹5,440", "₹6,800"],
          ],
          KM_NOTE
        ),
        p("Read about arrival and sightseeing on our [cab service in Jaipur](/popular-routes/cab-service-in-jaipur) page."),
      ],
    },
    {
      heading: "Two days in Alwar with one car",
      blocks: [
        h3("Day one: town and lake"),
        p("Fort, palace and cenotaphs in the morning, Siliserh after lunch and a quiet dinner."),
        h3("Day two: forest and ruins"),
        p("An early safari at Sariska if you have a booking, then lunch and either Pandupol or Bhangarh, depending on rules and energy. Return towards Delhi or Jaipur in the evening. One driver for both days keeps the timing tight and the bags safe."),
      ],
    },
    {
      heading: "Weddings and group travel",
      blocks: [
        p("Alwar's resorts and heritage properties host many weddings. Guests arrive from Delhi and Jaipur at different hours, and venues are often out of town with little public transport."),
        p("Send one list of arrivals, addresses and function timings, and name a coordinator. We can suggest sedans for late arrivals, Innova Crystas for family elders and Tempo Travellers for larger groups. Confirm vehicles early in the winter season."),
      ],
    },
    {
      heading: "Food and shopping in Alwar",
      blocks: [
        p("Alwar milk cake, also called kalakand, is the sweet the town is known for, grainy, caramel-brown and often carried home in boxes. Kachori and lassi make a quick breakfast. Ask your driver for a clean, busy counter and buy fresh."),
        p("Shoppers look for local pottery, papier-mache items and textiles. Bazaar lanes are best walked. Choose your own shops and add the stop to the plan if your train time is close."),
      ],
    },
    {
      heading: "Best time to visit Alwar and Sariska",
      blocks: [
        p("October to March is comfortable for forts and safaris, with chilly early mornings. April to June is very hot, yet animals are often easier to spot near water. July to September turns the hills green and fills the lakes; parts of the reserve may close or restrict entry during the rains."),
        p("Weekends and public holidays fill quickly because Delhi and Jaipur are so near. Book safari slots and cars ahead."),
      ],
    },
    {
      heading: "Safety and comfort on the road",
      blocks: [
        p("Check that the car plate matches the details sent to you and share them with family, especially on night airport runs. Ask for a break on long days and tell the driver to slow down if you feel uneasy."),
        p("Near the forest, never ask to stop and step out where it is not permitted, do not feed monkeys or other animals and do not press the driver to enter closed roads. These rules protect you as much as the wildlife."),
      ],
    },
    {
      heading: "Families, elders and children",
      blocks: [
        p("Plan the day around the slowest walker. The City Palace area and Siliserh need little effort, while Bhangarh has long uneven paths. Young children may find a three hour safari long, so think about it before booking."),
        p("Carry warm layers for open safari vehicles in winter, snacks, water and regular medicines. Mention a folding wheelchair or a child seat while booking so there is room and no surprise on the day."),
      ],
    },
    {
      heading: "Payments, changes and cancellations",
      blocks: [
        p("The booking is confirmed once the advance is paid and you have your details. The balance is paid as written in your quote, by cash, UPI or card where offered."),
        p("If a train is late or a meeting runs over, tell us at once. New stops or longer waiting can change the price, which is agreed before the car moves. Cancellation terms are stated at booking."),
      ],
    },
    {
      heading: "Bala Quila and City Palace: visitor notes",
      blocks: [
        p("Bala Quila, the young fort, stretches along the ridge above Alwar with long walls, gateways and wide views over the town and hills. The climb is by a narrow forest road, so a driver who knows the bends is welcome. Much of the fort is weathered and some parts may be closed, so treat it as a place for views and atmosphere. Morning light is best and the air is cooler."),
        p("Below, the City Palace shows a mix of Rajput and Mughal styles around open courtyards, with government offices using parts of the building. The museum upstairs holds manuscripts, paintings and arms. Behind the palace a stepped tank reflects the Moosi Maharani cenotaph, with its painted ceiling and graceful pillars."),
        p("Allow half a day for the three together. Remove shoes where asked at the cenotaph, keep your camera fee receipt if one is charged and agree a meeting point with your driver, since parking near the palace fills with office traffic on working days."),
      ],
    },
    {
      heading: "Business travel between Alwar, Bhiwadi and Delhi",
      blocks: [
        p("Factories and offices along the Delhi side of the district bring a steady flow of engineers, auditors and visiting buyers. Many land at Delhi airport, work for a day or two and fly out again. A booked car removes the guesswork of finding transport at an industrial gate after dark."),
        p("Share the site address, the gate number, the person to contact and the visitor rules. Say whether the car should wait through meetings or return at a fixed time. If your company needs an invoice with its name and tax details, give them while booking, not after the trip. Regular travellers can send a weekly schedule so that vehicles are planned ahead."),
      ],
    },
    {
      heading: "What to carry on an Alwar day trip",
      blocks: [
        p("A few small things make the forest and fort days easier. Much of the route has little shade and few shops, so sort these out before leaving town."),
        ol(
          "Photo identity, the same one used for any safari booking.",
          "Water and light snacks for everyone.",
          "A hat, sun cream and shoes with good grip.",
          "A warm layer for winter mornings in an open vehicle.",
          "Regular medicines and a small first aid kit.",
          "Some cash for tickets and small stalls."
        ),
      ],
    },
    {
      heading: "How to choose the best taxi service in Alwar",
      blocks: [
        ol(
          "Is the full fare written down, with tolls, parking, allowance and tax?",
          "Is it one way or return, and what is the daily minimum?",
          "How much waiting is included?",
          "Will you receive the driver's name, number and car plate in advance?",
          "Is the car registered for commercial use and properly maintained?",
          "What are the advance and cancellation terms?"
        ),
        p("With Go India Cab the fare reaches you before the 15% advance, and you pay only to the official details given with your booking."),
      ],
    },
    {
      heading: "Alwar cab booking and contact number",
      blocks: [
        p("Looking for an Alwar taxi number? Call or WhatsApp +91-9792-000-555, or book through the form on this page."),
        ol(
          "Enter pickup, drop, date and time.",
          "Choose a sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Add your train or flight number and every stop.",
          "Read the written fare and what it includes.",
          "Pay the advance and receive your driver's details."
        ),
      ],
    },
  ],
  faqs: [
    { question: "How much does a taxi in Alwar cost per km?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Your written quote is final." },
    { question: "How far is Delhi from Alwar by cab?", answer: "About 160 km, usually three to four hours depending on traffic." },
    { question: "What is the Alwar to Delhi taxi fare?", answer: "The kilometre charge for a return of about 320 km is roughly ₹3,520 by sedan, ₹5,120 by SUV and ₹6,400 by Innova Crysta. Ask for a one-way quote if you are not returning." },
    { question: "Can I book an Alwar to Delhi airport taxi at night?", answer: "Yes, book at least a day ahead with your flight number and terminal." },
    { question: "What is the Alwar to Sariska taxi fare?", answer: "The distance charge for a return of about 80 km starts near ₹880 by sedan, before any minimum, parking or waiting charge." },
    { question: "Can my taxi go inside Sariska Tiger Reserve?", answer: "Safaris use authorised vehicles booked separately. Your taxi takes you to the gate." },
    { question: "Is Bhangarh Fort open at night?", answer: "No, entry is allowed only between sunrise and sunset." },
    { question: "What is the Alwar taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
    { question: "Is one day enough for Alwar?", answer: "One day covers the fort, palace and Siliserh. Add a second for Sariska and Bhangarh." },
    { question: "Which car is best for a family?", answer: "An Innova Crysta for up to six on long days, or a sedan for two people with light luggage." },
    { question: "Are tolls and state tax included?", answer: "The written quote states what is included. Confirm tolls, parking, allowance and tax before paying." },
    { question: "Can I book only a drop from Alwar to Jaipur?", answer: "Yes, a one-way drop is available on request with a written fare." },
    { question: "How early should I book?", answer: "A day ahead is usually fine, but book earlier for weekends, wedding dates and holiday safaris." },
    { question: "Can the cab wait during a safari?", answer: "Yes, book a return or full-day hire and the waiting time is included as stated in your quote." },
  ],
}
