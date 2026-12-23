import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CUST } from "./photos"
import type { CityPageData } from "./types"

export const LUCKNOW: CityPageData = {
  path: "/cab-service-in-lucknow",
  name: "Lucknow",
  state: "Uttar Pradesh",
  metaTitle: "Lucknow Cab Service from ₹11/km: Airport & Ayodhya Taxi",
  metaDescription:
    "Lucknow taxi from ₹11/km for Amausi airport, Charbagh station, Nawabi sightseeing and Ayodhya trips. See your fare in writing before the 15% advance.",
  keywords: [
    "cab service in lucknow",
    "taxi service in lucknow",
    "lucknow airport taxi",
    "lucknow to ayodhya taxi",
    "lucknow to kanpur taxi",
    "lucknow to varanasi cab",
    "lucknow railway station cab",
    "outstation cabs in lucknow",
  ],
  h1: "Lucknow Cab Service for Airport, Sightseeing and Ayodhya Trips",
  h1Tagline: "Airport, Station, Sightseeing and Outstation Taxi",
  intro:
    "Lucknow is the capital of Uttar Pradesh and a city that rewards a slow day: the great imambaras of the Nawabs, the lanes of Chowk, kebab counters that have run for generations, and wide modern roads around Gomti Nagar. It is also a hub. Ayodhya lies roughly three hours to the east, Kanpur is closer than most people expect, and the expressways to Agra and Varanasi make long journeys easier than they were. This page explains how a booked cab works in Lucknow, which trips travelers ask for, how long they usually take and what a clear fare looks like, so that you can plan before you pay.",
  quick: {
    q: "How do I book a taxi in Lucknow for the airport or a day of sightseeing?",
    a: "Enter your **pickup, drop, date and time** in the search box, choose a car and pay the advance. For an arrival, add your **flight or train number** so the driver can follow the schedule. You receive a written fare, the driver's name, mobile number and car plate before the trip, and you can also message us on WhatsApp for a quote.",
  },
  hero: CUST.innovaGuests,
  photos: { 1: CUST.welcomeSign, 10: CUST.garlandVan, 11: CUST.besideCar, 15: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Lucknow",
    cover: { src: "/guest-photos/delhi-airport-innova-guests.jpg", alt: "Guests beside a white Innova Crysta before a Go India Cab ride in Lucknow", position: "50% 25%" },
    mapFrom: "New+Delhi,+Delhi",
    mapTo: "Lucknow,+Uttar+Pradesh",
    mapTitle: "Delhi to Lucknow Route Map",
    rates: { from: "New Delhi, Delhi", to: "Lucknow, Uttar Pradesh", fromLabel: "Delhi", toLabel: "Lucknow" },
    newFleet: true,
    moreHref: "/taxi/uttar-pradesh-taxi-service-from-delhi",
    moreLabel: "Delhi to Uttar Pradesh taxi",
    ctaLabel: "Get Lucknow Cab Fare",
  },
  offers: ["Lucknow airport transfer", "Railway station transfer", "City sightseeing car", "Outstation taxi"],
  related: [
    { label: "Delhi to Lucknow cab", href: "/delhi-to-lucknow-cab-service", note: "one-way and round-trip from the capital" },
    { label: "Delhi to Uttar Pradesh taxi service", href: "/taxi/uttar-pradesh-taxi-service-from-delhi", note: "fares across the state" },
    { label: "Cab service in Kanpur", href: "/cab-service-in-kanpur", note: "about 80 km away" },
    { label: "Cab service in Azamgarh", href: "/cab-service-in-azamgarh", note: "along the Purvanchal Expressway" },
    { label: "Cab service in Ayodhya", href: "/popular-routes/cab-service-in-ayodhya", note: "Ram temple and the Saryu ghats" },
    { label: "Cab service in Varanasi", href: "/popular-routes/cab-service-in-varanasi", note: "Kashi Vishwanath and the ghats, about 312 km" },
    { label: "Cab service in Agra", href: "/popular-routes/cab-service-in-agra", note: "Taj Mahal, about 336 km on the expressway" },
    { label: "Best cab service in Noida", href: "/popular-routes/best-cab-service-in-noida", note: "Delhi airport, Greater Noida and outstation trips from Noida" },    { label: "Golden Triangle with Lucknow", href: "/golden-triangle-with-lucknow-cab", note: "add the Nawabi city to Delhi, Agra and Jaipur" },
  ],
  sections: [
    {
      heading: "Cab service in Lucknow: the trips travelers book",
      blocks: [
        p("A capital city generates every kind of ride at once. Officials arrive for meetings, families come in for weddings, students travel home for the holidays, and visitors spend two days eating their way through the old city. A single phone call to a street taxi rarely covers all of that well, which is why a pre-booked car is popular here."),
        ol(
          "**Airport pickup or drop.** Timed to your flight, with the driver tracking the landing.",
          "**Railway station transfer.** From Charbagh, Lucknow Junction or Gomti Nagar, including late-night trains.",
          "**Sightseeing car.** A half or full day around the imambaras, the Residency and the riverfront.",
          "**Outstation trip.** Ayodhya, Kanpur, Prayagraj, Varanasi, Agra and beyond.",
          "**Wedding and event cars.** Several vehicles for a family, running to a fixed plan.",
          "**Business and hospital runs.** Meetings, medical visits and government offices, with a driver who waits."
        ),
        p("Tell us the trip and we answer with a suitable car and a written amount; a driver is then allotted to your date. The service covers the vehicle and driver alone, so hotel rooms, monument tickets and guides are not included."),
      ],
    },
    {
      heading: "Lucknow airport taxi: from Amausi to your hotel",
      blocks: [
        p("Chaudhary Charan Singh International Airport sits at Amausi on the south-western edge of the city. Depending on where you are going, the ride into town covers roughly 15 to 25 km: Charbagh and the old city are at the shorter end, Gomti Nagar and the newer districts at the longer end. Allow somewhere between 30 and 60 minutes, and expect the upper figure at rush hour."),
        p("For an arrival, give us the flight number rather than only the time. Flights from Delhi, Mumbai and the Gulf do not always land on schedule, and a driver who follows the flight is at the arrival gate when you walk out, not an hour early or twenty minutes late. Your driver's name, phone number and car plate come to you before you land."),
        p("For a departure, count backwards from the check-in deadline of your airline, not from the flight time. Domestic passengers usually allow a comfortable margin, and international passengers more. A drop from Hazratganj on a weekday morning can be quick, while a drop from the old city through the Charbagh crossing may take far longer than the map suggests."),
        table(
          ["Trip", "Approximate distance", "Usual drive time"],
          [
            ["Airport to Charbagh station", "about 12 to 15 km", "30 to 50 minutes"],
            ["Airport to Hazratganj", "about 16 to 20 km", "40 to 60 minutes"],
            ["Airport to Gomti Nagar", "about 20 to 25 km", "45 to 70 minutes"],
            ["Airport to the old city and Chowk", "about 18 to 22 km", "45 to 75 minutes"],
          ],
          "Approximate figures; traffic and construction decide the real time."
        ),
      ],
    },
    {
      heading: "Station pickups: Charbagh, Lucknow Junction and Gomti Nagar",
      blocks: [
        p("Lucknow is served by more than one station, and travelers mix them up more often than you would think. Charbagh is the grand red-and-white station near the centre, Lucknow Junction lies on the north-eastern line, and Gomti Nagar is the newer station on the eastern side of the river. Always tell us which station your train uses, and we send the driver to the right forecourt."),
        p("Trains in this region are often late, particularly in winter fog. Send us the train number, and we follow the running status instead of the printed time. If the train is delayed by two hours, the driver arrives two hours later, and you are not charged a surprise waiting fee for it; any waiting terms appear in the fare before you accept."),
        p("Charbagh is crowded and its approach roads are narrow. At busy hours the driver may meet you at a nearby parking point, with the exact spot sent by phone. If you travel with elders or heavy luggage, mention it when booking, and we plan the pickup around it."),
      ],
    },
    {
      heading: "A day in Nawabi Lucknow by car",
      blocks: [
        p("The old part of Lucknow was built by the Nawabs of Awadh in the late eighteenth and nineteenth centuries, and a day with a car and driver lets you cover it without the stress of parking. A common plan runs from the old city to the colonial quarter and ends at the riverfront."),
        h3("The old city"),
        p("Start at the Bara Imambara, completed in 1784 under Asaf-ud-Daula, with its vast central hall and the labyrinth known as Bhul Bhulaiya. The Rumi Darwaza, a tall ornamental gate, stands close by, and the Chota Imambara, the Hussainabad clock tower and the Picture Gallery are a short drive further on. Check the current ticket and visiting hours, because they vary with the day and the season."),
        h3("The colonial quarter"),
        p("The ruins of the Residency preserve the story of the 1857 siege, and La Martiniere, built by Claude Martin, is among the most unusual school buildings in the country. Both are easy stops between the old city and Hazratganj."),
        h3("Modern Lucknow"),
        p("The wide parks and memorials of Gomti Nagar, including the Ambedkar Memorial Park, and the riverfront stretch give the day a calmer ending. Sunset is a good time to be there, when the stone catches the light."),
      ],
    },
    {
      heading: "Chowk, Aminabad and Hazratganj: parking and walking",
      blocks: [
        p("The best-known shopping districts of Lucknow are also the hardest to drive through. Chowk has lanes where two cars cannot pass, Aminabad is packed with stalls and Hazratganj is the older boulevard of shops and cafes with a traffic flow that changes by the hour."),
        p("Your driver will drop you at the nearest point where a car may stop and agree a meeting place and time. Walk the lanes, shop for chikankari embroidery and attar, and message when you are ready. The car waits where the police allow and avoids the narrowest stretches, so the plan runs smoothly."),
        p("A useful rule of thumb is to book a half day for the old city and shopping area, and a separate half day for the rest. Trying to fit the imambaras, a long lunch, Chowk and the riverfront into three hours leaves nobody happy."),
      ],
    },
    {
      heading: "Lucknow to Ayodhya taxi: the temple town trip",
      blocks: [
        p("Ayodhya is about 130 to 140 km east of Lucknow, and the drive normally takes between two and a half and three and a half hours. The road is a four-lane highway through Barabanki and Faizabad district, and most travelers choose a one-day round trip or a one-way drop to continue to Varanasi."),
        p("Darshan at the Ram temple and the walk along the Saryu are the usual aims. On weekends, festival days and the days around the new-moon fortnights, Ayodhya fills up, and vehicles may be stopped some distance from the temple. Your driver can tell you where to be dropped and where to be picked up. For a longer stay, read our [Ayodhya cab service](/popular-routes/cab-service-in-ayodhya) page."),
        p("Start early. A seven o'clock departure reaches the town by mid-morning, gives time for darshan, lunch and the ghats, and brings you back before dark. In winter, fog can make early starts slower, so ask the driver about visibility before leaving."),
      ],
    },
    {
      heading: "Outstation routes from Lucknow: distances and drive times",
      blocks: [
        table(
          ["Route", "Approximate distance", "Usual drive time"],
          [
            ["Lucknow to Kanpur", "about 80 km", "1 hour 30 minutes to 2 hours 15 minutes"],
            ["Lucknow to Ayodhya", "about 130 to 140 km", "2 hours 30 minutes to 3 hours 30 minutes"],
            ["Lucknow to Prayagraj", "about 200 km", "3 hours 30 minutes to 4 hours 30 minutes"],
            ["Lucknow to Varanasi", "about 300 km", "5 to 6 hours 30 minutes"],
            ["Lucknow to Azamgarh", "about 270 km", "4 to 5 hours"],
            ["Lucknow to Agra", "about 330 km", "4 hours 30 minutes to 5 hours 30 minutes"],
            ["Lucknow to Delhi", "about 520 km", "7 to 9 hours"],
            ["Lucknow to Gorakhpur", "about 270 km", "5 to 6 hours"],
          ],
          "Approximate road distances and times; the route chosen and the day decide the final figure."
        ),
        p("Your quote shows tolls, parking and any state charge as separate lines at current rates. This page prints no toll amounts because they change from time to time."),
      ],
    },
    {
      heading: "Lucknow to Kanpur, Azamgarh and the eastern towns",
      blocks: [
        p("Kanpur is the nearest big city, and many business travelers go there and back the same day; our [Kanpur cab service](/cab-service-in-kanpur) page covers that city in detail. To the east, the Purvanchal Expressway starts near Lucknow and runs through Barabanki, Ayodhya and Sultanpur on its way towards Azamgarh and Ghazipur, which makes the journey to [Azamgarh](/cab-service-in-azamgarh) quicker than the older roads."),
        p("A one-way drop works well for these routes if you plan to stay. If you want the same car for the return, a round trip is available, and the quote then includes the waiting and the driver's daily allowance for the full period. Mention the number of people and bags in advance, so that the right size of vehicle is sent."),
        p("Eastern Uttar Pradesh towns are less well served by scheduled transport after dark. A booked car with a named driver is helpful when a family arrives late and has to travel on to a village or a smaller town."),
      ],
    },
    {
      heading: "Lucknow to Agra and Delhi: the expressway run",
      blocks: [
        p("The Agra–Lucknow Expressway, about 300 km long, has turned a tiring day into a straight drive of roughly four and a half to five and a half hours. It joins the Yamuna Expressway near Agra, which continues to Greater Noida and Delhi. Together they make the capital-to-capital journey a long but simple day."),
        p("Many travelers plan the stretch as a one-way drop at Agra for the Taj Mahal, and carry on to Delhi next morning. Others go straight through. We recommend a rest stop every two hours or so, and the driver will point out the service areas that are open."),
        p("If you are coming the other way, our [Delhi to Lucknow cab](/delhi-to-lucknow-cab-service) page lists the route from the capital, and our [Delhi to Uttar Pradesh taxi service](/taxi/uttar-pradesh-taxi-service-from-delhi) page shows fares for the whole state."),
      ],
    },
    {
      heading: "Day trips from Lucknow beyond the city",
      blocks: [
        h3("Kakori and Malihabad"),
        p("Kakori, about 15 km from the city, is remembered for the 1925 train robbery by freedom fighters, and the Kakori Martyrs memorial recalls it. Malihabad, a little further, is known for its mango orchards, which are at their best in the early summer."),
        h3("Naimisharanya"),
        p("Naimisharanya, in the Sitapur district about 90 km from Lucknow, is an ancient pilgrimage site with a sacred pool and a number of temples. A day trip is comfortable, and a driver who waits makes it simple for elders."),
        h3("Dewa Sharif"),
        p("The dargah of Haji Waris Ali Shah at Dewa Sharif, in the Barabanki district, draws visitors of all faiths and is within an easy drive. Dress modestly and cover your head if asked."),
        p("Each of these can be added to an airport transfer day or a sightseeing day, if you tell us in advance and agree a plan."),
      ],
    },
    {
      heading: "Choosing a vehicle in Lucknow",
      blocks: [
        table(
          ["Vehicle", "Best for", "Things to know"],
          [
            ["Sedan", "1 to 3 people; airport, station and city rides", "Two medium bags; comfortable for highway trips of a day"],
            ["Ertiga or Carens", "Three-generation families of five or six", "Space for the bags that a trip to Ayodhya or Varanasi brings"],
            ["Innova Crysta", "Longer drives and elders", "Higher seats and good legroom on a six-hour stretch"],
            ["Tempo Traveller or Force Urbania", "Wedding guests and temple parties of 9 to 16", "Seat counts differ by model; ask before the date"],
          ],
          "The exact model is named once the booking is accepted."
        ),
        p("For a four-person family going to Ayodhya with luggage, the Ertiga or the Innova Crysta is the common pick. A wedding guest list is usually better served by one Tempo Traveller than by four taxis, because the group arrives at the venue at the same moment."),
      ],
    },
    {
      heading: "Weddings, events and business visits in Lucknow",
      blocks: [
        p("Weddings in Lucknow tend to be large, with guests arriving on several trains and flights across a single weekend. A family host can book several cars to a single timetable: one for the airport run, one waiting at Charbagh, a Tempo Traveller for the baraat guests. Send the list of arrival times and the venue, and we plan the vehicles around it."),
        p("For business, the government district around Vidhan Bhavan and the offices of Hazratganj and Gomti Nagar generate regular day bookings. A driver who knows the entry gates, the security checks and the parking rules saves a visitor much time. Please send ID details in advance if an office requires them."),
        p("Hospital visits are common, too, because the city's medical colleges draw patients from many districts. Tell us if the traveler needs a lower seat, a wheelchair space or an early start, and we take that into account when assigning the car."),
      ],
    },
    {
      heading: "What the fare shows",
      blocks: [
        p("Two prices with the same total can hide different conditions, so a Lucknow quote is broken into lines you can check one by one."),
        ol(
          "**Distance.** Road kilometers from pickup to drop, including the return on a round trip.",
          "**Driver allowance.** A fixed sum for every night the driver sleeps away from home.",
          "**Tolls.** The rate on the day for each expressway and highway plaza you pass; no figures are given on this page.",
          "**Parking.** Fees at Amausi, the stations and the monuments.",
          "**State tax.** Only if the route leaves Uttar Pradesh.",
          "**Night hours.** A possible extra for a very late run, mentioned beforehand.",
          "**GST.** Added as the rules require."
        ),
        p("For orientation, our indicative outstation rates are ₹11 per kilometer (sedan), ₹14 (Ertiga or Carens) and ₹16 (Innova Crysta). The number on your quote follows the route, the date and the vehicle, and a 15% advance secures the booking."),
      ],
    },
    {
      heading: "Best time to visit and travel from Lucknow",
      blocks: [
        table(
          ["Months", "What to expect", "Cab planning"],
          [
            ["October to February", "Cool and pleasant; the best sightseeing weather", "Dense fog on highways in December and January; start later"],
            ["March to June", "Hot; summer afternoons can be fierce", "Sightsee in the morning and late afternoon"],
            ["July to September", "Monsoon rain; green and humid", "Waterlogging on city roads after heavy rain"],
            ["Muharram and major festival days", "Processions through the old city", "Roads close in the Chowk area; plan routes with the driver"],
          ],
          "General patterns; festival dates move every year."
        ),
        p("The old city is the area most affected by processions and fairs. If your dates fall in such a period, tell us in advance and we plan drop points and timings around the closures."),
      ],
    },
    {
      heading: "Eating your way around Lucknow",
      blocks: [
        p("A trip to Lucknow is also a food trip. Visitors usually come for the kebabs, biryani and sweets, and names such as Tunday Kababi in the old city and Prakash Kulfi in Aminabad appear on nearly every list. Hazratganj has cafes and restaurants of every kind, and the stretch around Gomti Nagar has newer places."),
        p("A car with a driver is practical for a food crawl because the best-known counters lie in different corners of the city. Tell the driver your list, and he can order the stops to avoid backtracking and warn you if a place is closed on that day. Many small shops shut for a break in the afternoon and open again in the evening."),
        p("If you have dietary needs, ask your hotel to suggest vegetarian or Jain options in advance, and tell the driver before you set off."),
      ],
    },
    {
      heading: "Why a booked car makes sense in Lucknow",
      blocks: [
        p("Auto-rickshaws and app cabs run all over the city, but a long-distance ride or an early flight is different. A booked car fixes the vehicle, the driver and the price before the day, so that the 5 AM airport run does not depend on finding a driver in the dark."),
        p("This is especially useful for families with children, for elders and for women traveling alone. Share the driver's name, phone number and car plate with someone at home, and use our support number if a plan changes. Our team answers by phone and WhatsApp, and more than 500 reviews on Google, averaging 4.9, are public for you to read."),
      ],
    },
    {
      heading: "How to book your Lucknow cab",
      blocks: [
        ol(
          "Enter the pickup, destination, date and time in the search box.",
          "Pick the car that fits your group and bags.",
          "Read the fare lines, then pay the 15% advance to confirm.",
          "Give us the flight or train number and the passenger count.",
          "The driver's name, number and plate reach you before the trip."
        ),
        p("You can also call or message on WhatsApp, and we reply with a written quote. If you travel from Delhi, start with our [Uttar Pradesh taxi service from Delhi](/taxi/uttar-pradesh-taxi-service-from-delhi) page, which lists starting fares for every major city in the state."),
      ],
    },
  ],
  faqs: [
    { question: "How do I book a cab in Lucknow?", answer: "Enter your pickup, drop, date and time in the search form, choose a vehicle and pay a 15% advance. You can also message us on WhatsApp for a written quote. The driver's name, phone number and car plate reach you before the trip." },
    { question: "How far is Lucknow airport from the city centre?", answer: "Chaudhary Charan Singh International Airport at Amausi is roughly 15 to 25 km from most parts of Lucknow, and the drive takes 30 to 70 minutes depending on the destination and traffic. Add your flight number so the driver can follow the landing." },
    { question: "Can I hire a taxi from Lucknow to Ayodhya for a day?", answer: "Yes. Ayodhya is about 130 to 140 km away and the drive takes two and a half to three and a half hours each way. A one-day round trip or a one-way drop towards Varanasi are both common, and the driver advises on the drop point near the temple." },
    { question: "Which railway station should I give for my pickup?", answer: "Lucknow has several stations, including Charbagh, Lucknow Junction and Gomti Nagar. Tell us the station and the train number so the driver goes to the right forecourt and follows the running status." },
    { question: "How long does it take to drive from Lucknow to Kanpur?", answer: "Kanpur is about 80 km away, and the usual drive is one and a half to two and a quarter hours. Traffic at the entry points of both cities decides the exact time." },
    { question: "Is there a taxi for Lucknow to Varanasi?", answer: "Yes. Varanasi is about 300 km away, and the drive takes five to six and a half hours depending on the route and the day. A sedan suits two or three people, while an Innova Crysta gives more comfort on the long stretch." },
    { question: "Can I book several cars for a wedding in Lucknow?", answer: "Yes. Send the list of arrival times, the venue and the number of guests, and we plan vehicles to a single timetable, from airport pickups to a Tempo Traveller for the group. Seats differ by model, so we confirm them at acceptance." },
    { question: "Do the fares include tolls and parking?", answer: "The fare breakup lists tolls, parking and any state charge on separate lines at current rates, so you see them before you pay. Tolls on the expressways change from time to time, which is why they are not printed on this page." },
    { question: "Can the driver wait while I visit the imambaras and shop?", answer: "Yes. On a sightseeing booking the driver waits and meets you at an agreed point. In the narrow lanes of Chowk the car may stand at a nearby permitted spot, and you walk the last stretch." },
    { question: "What happens if my train or flight is late?", answer: "Send the train or flight number. We follow the status and the driver adjusts, so you are met at the new time. Any waiting terms are shown in the fare before you accept the booking." },
  ],
}
