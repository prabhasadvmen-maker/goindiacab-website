import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CUST } from "./photos"
import type { CityPageData } from "./types"

export const AZAMGARH: CityPageData = {
  path: "/cab-service-in-azamgarh",
  name: "Azamgarh",
  state: "Uttar Pradesh",
  metaTitle: "Azamgarh Cab Booking from ₹11/km | Varanasi Airport Taxi",
  metaDescription:
    "Hire an Azamgarh cab from ₹11/km for Varanasi and Gorakhpur airport drops, Purvanchal Expressway trips and weddings. Itemised fare, 4.9 Google rating.",
  keywords: [
    "cab service in azamgarh",
    "taxi service in azamgarh",
    "azamgarh to varanasi airport taxi",
    "azamgarh to lucknow taxi",
    "azamgarh to delhi taxi",
    "azamgarh to gorakhpur cab",
    "outstation cabs in azamgarh",
    "azamgarh railway station taxi",
  ],
  h1: "Azamgarh Cab Booking: Varanasi Airport and Expressway Taxi",
  h1Tagline: "Airport Drops, Expressway Trips and Outstation Taxi",
  intro:
    "Azamgarh sits in the Purvanchal region of eastern Uttar Pradesh, on the Tamsa river, in a district known for poets and scholars, for the black pottery of Nizamabad and for weavers whose silk travels to Varanasi. For a long time the district felt far from everything. The Purvanchal Expressway changed that, and Lucknow is now a few hours away by a road built for speed. Even so, flights, big hospitals and many trains are still reached from other cities, which is why a pre-booked car is part of ordinary life here. This page explains the trips people book from Azamgarh, the distances and drive times, and how a written fare is built.",
  quick: {
    q: "Which airport is best for travelers from Azamgarh?",
    a: "Most travelers use **Lal Bahadur Shastri Airport in Varanasi**, roughly 110 to 130 km away, or **Gorakhpur airport**, about 130 km away. **Lucknow** is further, around 270 km, but the expressway makes it practical for a wider choice of flights. Azamgarh has its own airfield at Manduri, so check the airline for current schedules, and share your **flight number** when you book.",
  },
  hero: CUST.welcomeSign,
  photos: { 1: CUST.innovaGuests, 7: CUST.garlandVan, 8: CUST.carPark, 11: CUST.pickupWelcome },
  layout: "route",
  route: {
    badge: "Go India Cab – Azamgarh",
    cover: { src: "/guest-photos/delhi-airport-welcome-sign-guests-with-driver.jpg", alt: "Guests posing with their Go India Cab driver before a trip from Azamgarh", position: "50% 30%" },
    mapFrom: "New+Delhi,+Delhi",
    mapTo: "Azamgarh,+Uttar+Pradesh",
    mapTitle: "Delhi to Azamgarh Route Map",
    rates: { from: "New Delhi, Delhi", to: "Azamgarh, Uttar Pradesh", fromLabel: "Delhi", toLabel: "Azamgarh" },
    newFleet: true,
    moreHref: "/taxi/uttar-pradesh-taxi-service-from-delhi",
    moreLabel: "Delhi to Uttar Pradesh taxi",
    ctaLabel: "Get Azamgarh Cab Fare",
  },
  offers: ["Varanasi airport transfer", "Railway station transfer", "Local day hire", "Outstation taxi"],
  related: [
    { label: "Cab service in Lucknow", href: "/cab-service-in-lucknow", note: "about 270 km by the expressway" },
    { label: "Cab service in Kanpur", href: "/cab-service-in-kanpur", note: "central Uttar Pradesh" },
    { label: "Delhi to Uttar Pradesh taxi service", href: "/taxi/uttar-pradesh-taxi-service-from-delhi", note: "fares from the capital" },
    { label: "Cab service in Varanasi", href: "/popular-routes/cab-service-in-varanasi", note: "airport and the ghats" },
    { label: "Cab service in Ayodhya", href: "/popular-routes/cab-service-in-ayodhya", note: "about 150 km away" },
    { label: "Cab service in Agra", href: "/popular-routes/cab-service-in-agra", note: "Taj Mahal and the Golden Triangle" },
    { label: "Best cab service in Noida", href: "/popular-routes/best-cab-service-in-noida", note: "Delhi airport, Greater Noida and outstation trips from Noida" },  ],
  sections: [
    {
      heading: "Cab service in Azamgarh: the trips people book",
      blocks: [
        p("Azamgarh is a district of many small towns and villages, and its families travel for a few well-defined reasons: flights from a bigger city, treatment at a hospital in Varanasi or Lucknow, weddings, exams and visits to relatives who have moved to Delhi, Mumbai or the Gulf. Public transport covers some of these journeys, but not at the hours people need."),
        ol(
          "**Airport drops and pickups.** Varanasi, Gorakhpur or Lucknow, timed to the flight.",
          "**Railway station transfers.** Azamgarh, Mau, Aunrihar and Varanasi stations.",
          "**Hospital and medical trips.** A comfortable car with a driver who waits.",
          "**Wedding and family travel.** Several cars for guests, or one group van.",
          "**Pilgrimage and day trips.** Varanasi, Ayodhya, Prayagraj and local ashrams.",
          "**Long-distance journeys.** Lucknow, Kanpur, Delhi and beyond."
        ),
        p("What we handle is the car and the driver. Send the details of the journey, receive a suggested vehicle with the sum written down, and a driver is named for the day. Lodging, tickets and guided tours stay outside the service."),
      ],
    },
    {
      heading: "Azamgarh to Varanasi airport: allow enough time",
      blocks: [
        p("Varanasi's Lal Bahadur Shastri airport at Babatpur is the nearest airport with regular scheduled flights for most Azamgarh travelers. The distance is roughly 110 to 130 km depending on where in the district you start, and the drive normally takes between two and a half and three and a half hours."),
        p("Roads in eastern Uttar Pradesh pass through market towns, level crossings and busy junctions, so the time on the map is a minimum, not a promise. For a domestic flight, leaving at least four hours before departure is a sensible habit. For an international flight, leave earlier. Winter fog can cut visibility on the road in the early morning, and a later start may be safer than a very early one."),
        table(
          ["Trip from Azamgarh", "Approximate distance", "Usual drive time"],
          [
            ["Varanasi airport", "about 110 to 130 km", "2 hours 30 minutes to 3 hours 30 minutes"],
            ["Gorakhpur airport", "about 130 km", "2 hours 45 minutes to 3 hours 45 minutes"],
            ["Lucknow airport", "about 270 km", "4 to 5 hours"],
            ["Prayagraj airport", "about 220 km", "4 to 5 hours"],
          ],
          "Approximate figures; road conditions and the season decide the real time."
        ),
        p("Tell us your flight number and which terminal or gate you want. We keep an eye on the schedule, and the driver's name, phone number and car plate come to you before the trip."),
      ],
    },
    {
      heading: "Station pickups and drops around Azamgarh",
      blocks: [
        p("Azamgarh town has its own railway station, and travelers also use Mau, Aunrihar and Varanasi Junction for faster long-distance trains. The right station depends on the train, and passengers sometimes arrive at one while their ride waits at another. When you book, send the train number and the station name."),
        p("Trains in the region run late often, especially in winter. We follow the running status and move the pickup time, so that you do not stand on a dark platform waiting for a car that left. If the train is badly delayed, the driver stays in touch by phone and meets you at the station gate."),
        p("A late-night arrival is the booking that benefits most. A driver with a name and a number is easier to trust than an unknown offer at the exit, and the fare is agreed before you travel."),
      ],
    },
    {
      heading: "Azamgarh to Lucknow by the Purvanchal Expressway",
      blocks: [
        p("The Purvanchal Expressway, about 340 km long, runs from the outskirts of Lucknow to Ghazipur and passes close to Azamgarh. It has cut the journey to the capital from a tiring day to a drive of roughly four to five hours. The road is a controlled-access highway with service areas, and the driver stops where you need a break."),
        p("This is the route for travelers who want to catch a Lucknow flight or train, attend a meeting in the capital or continue to Delhi. Our [Lucknow cab service](/cab-service-in-lucknow) page describes the airport, the stations and the city in detail, so you can plan the other end of the trip."),
        p("Toll plazas on the expressway charge by distance, and your quote lists them on a separate line at current rates. We print no toll amounts on this page because they change."),
      ],
    },
    {
      heading: "Outstation routes from Azamgarh: distances and drive times",
      blocks: [
        table(
          ["Route", "Approximate distance", "Usual drive time"],
          [
            ["Azamgarh to Mau", "about 40 km", "1 hour"],
            ["Azamgarh to Jaunpur", "about 65 km", "1 hour 30 minutes to 2 hours"],
            ["Azamgarh to Ghazipur", "about 75 km", "1 hour 45 minutes to 2 hours 15 minutes"],
            ["Azamgarh to Varanasi", "about 110 to 130 km", "2 hours 30 minutes to 3 hours 30 minutes"],
            ["Azamgarh to Gorakhpur", "about 130 km", "2 hours 45 minutes to 3 hours 45 minutes"],
            ["Azamgarh to Ayodhya", "about 150 km", "3 to 4 hours"],
            ["Azamgarh to Prayagraj", "about 220 km", "4 to 5 hours"],
            ["Azamgarh to Lucknow", "about 270 km", "4 to 5 hours"],
            ["Azamgarh to Delhi", "about 780 to 800 km", "12 to 14 hours"],
          ],
          "Approximate road distances and times; the route chosen and the day decide the final figure."
        ),
        p("For long drives, consider a split with a night halt. A driver who has been awake for fourteen hours is not a safe driver, and we plan breaks and rest accordingly."),
      ],
    },
    {
      heading: "Azamgarh to Varanasi and Ayodhya: the pilgrim roads",
      blocks: [
        p("Varanasi is the destination most Azamgarh families visit, either for the ghats and the Kashi Vishwanath temple or for a hospital appointment. A day trip works well: leave early, spend the day, and return in the evening. Our [Varanasi cab service](/popular-routes/cab-service-in-varanasi) page explains how parking and the narrow lanes near the temple work."),
        p("Ayodhya, about 150 km away, is a popular one-day trip for darshan at the Ram temple and an evening walk by the Saryu. On festival days and weekends, vehicles are stopped at a distance from the temple, so the driver will tell you where to meet. See the [Ayodhya cab service](/popular-routes/cab-service-in-ayodhya) page for more."),
        p("If you want to visit more than one place in a few days, tell us the sequence, and we price it as one booking with the same car and driver. Elders are often better served by a stop for rest than by one long push."),
      ],
    },
    {
      heading: "What to see around Azamgarh",
      blocks: [
        p("Azamgarh is not usually a stop on a tourist circuit, but the district has places worth a short drive for visitors with a local reason to be here, or an interest in culture."),
        h3("Nizamabad black pottery"),
        p("Nizamabad, a few kilometers from the town, is known for its black clay pottery with silver patterns, a craft that holds a Geographical Indication tag. A visit to a workshop shows how the pieces are fired and polished, and lets you buy directly from the maker."),
        h3("Mubarakpur and the weavers"),
        p("Mubarakpur, a short drive away, is known for its handloom silk weaving, and its sarees follow patterns linked to the Banarasi tradition. Visit in the morning, when workshops are active."),
        h3("Ashrams on the Tamsa and Chhatauna"),
        p("The district has ashrams associated with sages such as Durvasa and Dattatreya, where local pilgrims go on fair days. The roads can be narrow, so tell the driver in advance and he will plan the stop."),
        h3("The literary town"),
        p("Azamgarh produced poets and scholars such as Kaifi Azmi and Shibli Nomani, and the Shibli National College keeps that memory alive. A short city drive can include the campus and the old market."),
      ],
    },
    {
      heading: "Choosing a vehicle in Azamgarh",
      blocks: [
        table(
          ["Vehicle", "Best for", "Things to know"],
          [
            ["Sedan", "1 to 3 people; airport and station rides", "Two medium bags; comfortable for a day trip"],
            ["Ertiga or Carens", "Joint families of five or six", "Room for bags and for an elder who needs to stretch a leg"],
            ["Innova Crysta", "Long drives and medical trips", "Higher seats and good legroom on stretches of four hours or more"],
            ["Tempo Traveller or Force Urbania", "Baraat, pilgrim and village-group parties of 9 to 16", "Ask for the exact seat count on your date"],
          ],
          "The final model is named at the time we accept the booking."
        ),
        p("For a patient traveling to Varanasi or Lucknow, we suggest a car with a higher seat and a driver who drives smoothly. For a wedding, one Tempo Traveller is easier to manage than several small cars, because everyone arrives at the venue together."),
      ],
    },
    {
      heading: "Weddings, hospital trips and family travel",
      blocks: [
        p("Weddings in the district are a major reason to book cars in groups, with guests arriving from Delhi, Mumbai and abroad on several flights. A family host can send us the list of arrival times, the station or airport for each person and the venue, and we plan the vehicles around it."),
        p("Medical trips need extra care. If the traveler is unwell, tell us in advance, and we send a car with easy entry, a driver who avoids sudden braking and a plan for stops. We can also pick up at the hospital gate for the return trip once the appointment ends."),
        p("Students traveling for exams share a car and split the cost. A booking for a fixed day and time, with the exam centre address, helps the driver reach the gate in good time."),
      ],
    },
    {
      heading: "What the fare shows",
      blocks: [
        p("A quote ought to be readable by anyone in the family. Here is what each line of an Azamgarh quote means."),
        ol(
          "**Distance charge.** The road kilometers between your two points.",
          "**Driver bhatta.** The daily allowance for any night the driver halts away from home.",
          "**Expressway and highway tolls.** At the rate on the plaza that day, so no figure is given here.",
          "**Parking.** At airports, temples, stations and hospital gates.",
          "**Interstate tax.** Only when the road leaves Uttar Pradesh, for example towards Bihar.",
          "**Night driving.** A possible extra after late hours, told to you beforehand.",
          "**GST.** Added where it applies."
        ),
        p("Our indicative outstation rates per kilometer are ₹11 for a sedan, ₹14 for an Ertiga or Carens and ₹16 for an Innova Crysta. Your final amount depends on the route, the date and the car, and a 15% advance confirms the booking."),
      ],
    },
    {
      heading: "Best time to travel from Azamgarh",
      blocks: [
        table(
          ["Months", "What to expect", "Cab planning"],
          [
            ["November to February", "Pleasant days, chilly nights", "Fog at dawn on roads and the expressway; start a little later"],
            ["March to June", "Hot and dry; temperatures can be very high", "Travel in the morning or evening; carry water"],
            ["July to September", "Monsoon; fields are green", "Waterlogged lanes in towns; slower traffic"],
            ["Wedding and festival season", "Heavy travel around Diwali, Chhath and Holi", "Trains are full; book the car when you book the ticket"],
          ],
          "General patterns; festival dates change every year."
        ),
        p("Chhath and Diwali send large numbers of migrants home, and the roads fill up. If you plan to travel on those days, book your car early and send your train details."),
      ],
    },
    {
      heading: "Safety and comfort on the road",
      blocks: [
        p("Roads in the region carry trucks, tractors, motorbikes and animals, and good driving here means patience. Our drivers keep to a steady speed, avoid night driving when it is not needed and take breaks on long runs. If you want to stop for food, tell the driver, and he will choose a clean place."),
        p("When a woman or a child travels alone, send the driver's name, number and plate to a relative at home before the car moves. Our support line answers on phone and WhatsApp if the plan changes, and the 4.9 average from more than 500 Google reviews is there to check."),
      ],
    },
    {
      heading: "How to book your Azamgarh cab",
      blocks: [
        ol(
          "Enter the pickup, destination, date and time in the search box.",
          "Pick the car that fits your party and luggage.",
          "Go through the fare lines, then pay the 15% advance to lock the date.",
          "Share the flight or train number and how many people travel.",
          "Keep an eye out for the driver's name, mobile number and plate ahead of the trip."
        ),
        p("You can also call or message us on WhatsApp for a written quote. If you are traveling from Delhi, our [Uttar Pradesh taxi service from Delhi](/taxi/uttar-pradesh-taxi-service-from-delhi) page lists starting fares for the main destinations in the state, and the [Kanpur cab service](/cab-service-in-kanpur) page covers the industrial city in central Uttar Pradesh."),
      ],
    },
  ],
  faqs: [
    { question: "How do I book a cab in Azamgarh?", answer: "Enter your pickup, destination, date and time, choose a vehicle and pay a 15% advance. You can also message us on WhatsApp for a written quote. The driver's name, phone number and car plate reach you before the trip." },
    { question: "Which airport is nearest to Azamgarh?", answer: "Most travelers use Varanasi airport, about 110 to 130 km away, or Gorakhpur, about 130 km away. Lucknow is around 270 km and has more flights. Azamgarh has its own airfield, so check the airline for current schedules." },
    { question: "How long does it take to drive from Azamgarh to Lucknow?", answer: "About four to five hours for roughly 270 km, using the Purvanchal Expressway. Fog and traffic near Lucknow can add time, so keep a margin for flights and trains." },
    { question: "Can I book a taxi from Azamgarh to Varanasi for a hospital visit?", answer: "Yes. Tell us the hospital and the appointment time, and we choose a car with easy seats and a smooth driver. The driver waits and takes you home once the visit ends, if you book a round trip." },
    { question: "Do you offer pickups at Azamgarh, Mau and Aunrihar stations?", answer: "Yes. Send the train number and the station name, and the driver follows the running status. We confirm the exact meeting point before the trip." },
    { question: "How far is Ayodhya from Azamgarh?", answer: "About 150 km, and the drive takes three to four hours. A one-day round trip is common. On festival days, the driver advises on where to park and where to meet you." },
    { question: "Can you arrange a vehicle for a wedding in Azamgarh?", answer: "Yes. Send the number of guests, the arrival times and the venue, and we propose a Tempo Traveller or several cars on one timetable. Seats differ by model, so we confirm them at acceptance." },
    { question: "Are tolls and parking included in the fare?", answer: "The quote lists tolls, parking and any state charge on their own lines at current rates. Tolls on the expressway change from time to time, and this page does not print amounts." },
    { question: "Is it possible to book a one-way taxi from Azamgarh to Delhi?", answer: "Yes. Delhi is about 780 to 800 km away, and the drive takes twelve to fourteen hours. We recommend a night halt for safety, and the quote includes the driver's allowance for the period." },
    { question: "What if my train arrives late?", answer: "Share the train number. We follow the status and the driver moves the pickup time, so you are met on arrival. Any waiting terms are shown in the fare before you accept." },
  ],
}
