import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { TaxiRich } from "./uttarakhand"

const SEATS_CREAM: GuestPhoto = { src: "/hyderabad-photos/urbania-interior-cream-leather-seats-mood-lighting.jpg", width: 800, height: 1067, caption: "Cream leather seats in a group van", alt: "Cream leather reclining seats with cushions and warm cabin lighting inside a group van for long mountain journeys" }
const SEATS_WHITE: GuestPhoto = { src: "/hyderabad-photos/urbania-interior-white-quilted-seats.jpg", width: 600, height: 1285, caption: "Quilted reclining seats for long drives", alt: "White quilted reclining seats with armrests inside a group van for long highway journeys" }
const VAN_SUNSET: GuestPhoto = { src: "/hyderabad-photos/force-urbania-white-group-van-sunset.jpg", width: 1000, height: 750, caption: "A white group van at sunset", alt: "White Force Urbania group van parked at sunset, used for family and group trips from Delhi to Jammu and Kashmir" }

export const jammuKashmirRich: TaxiRich = {
  slug: "jammu-kashmir-taxi-service-from-delhi",
  state: "Jammu & Kashmir",
  fare: { mode: "cards", perKmDoc: "chandigarh-cab", slugs: ["jammu-cab-service", "katra-cab-service", "srinagar-cab-service"] },
  description:
    "Book a Delhi to Jammu and Kashmir taxi with a driver for Jammu, Katra for Vaishno Devi, Srinagar, Gulmarg and Pahalgam. See starting fares by route, plan your halts on the long drive, and get your driver's details before the trip.",
  metaTitle: "Delhi to Jammu & Kashmir Taxi: Katra, Srinagar Cab Fares",
  metaDescription:
    "Book a Delhi to Jammu and Kashmir taxi for Jammu, Katra and Srinagar. Starting fares by route, one-way or round trip, with driver details in advance.",
  photos: { 4: VAN_SUNSET, 8: SEATS_CREAM, 10: SEATS_WHITE },
  sections: [
    {
      heading: "Delhi to Jammu and Kashmir taxi service: what you can book",
      blocks: [
        p("Jammu and Kashmir is the north-western tip of India, and the road to it is among the longest and most scenic drives you can take from Delhi. The highway climbs from the plains of Punjab through the tunnels of the Pir Panjal range into the Kashmir Valley. Our Delhi to Jammu and Kashmir taxi service gives you a car and a driver for the whole journey, to Jammu, Katra for Vaishno Devi and Srinagar, and for the trips beyond."),
        p("Three kinds of booking cover most plans. A **one-way drop** takes you from Delhi to your destination and ends there. A **round trip** keeps the same car and driver with you for the whole holiday. A **multi-stop plan** joins several places, such as Katra, Srinagar, Gulmarg and Pahalgam, in one booking. We also arrange pickups from Delhi airport and railway stations, and drop-offs at Jammu, Srinagar and the hotel you choose."),
        p("You see a written fare before you pay, and the driver's name, phone number and car plate reach you before the trip."),
      ],
    },
    {
      heading: "Delhi to Jammu and Kashmir taxi fare: price list by route",
      slot: "fares",
      blocks: [
        p("The table shows the distance, the usual driving time and the starting fare from Delhi to Jammu, Katra and Srinagar. These are long drives, and fares depend on the vehicle, the number of halts and the season. The exact fare for your date appears in the search box before you pay."),
      ],
    },
    {
      heading: "Extra kilometer rates for local sightseeing",
      slot: "perkm",
      blocks: [
        p("A package fare covers the road from Delhi to your destination. Local sightseeing, such as Srinagar to Gulmarg or Katra to the base of the temple route, is charged at the vehicle's per-kilometer rate, shown below. In some tourist areas in Kashmir, local taxi rules apply for the last stretch, which we explain in a later section."),
      ],
    },
    {
      heading: "What the fare includes and what is listed separately",
      blocks: [
        p("A trip to Kashmir is a multi-day journey, and the quote should show every item so you can compare it with any other offer."),
        ol(
          "**Distance.** The kilometers charged, with a daily minimum on round trips.",
          "**Driver allowance.** A fixed amount per day, especially important when the driver stays in the valley for several nights.",
          "**Tolls.** The tolls on the national highway at current rates. They are revised from time to time, so this page prints no amount.",
          "**Parking and entry fees.** At hotels, tourist sites and busy town centres.",
          "**State taxes and permits.** Charges for entering Punjab, Himachal Pradesh and Jammu and Kashmir, where applicable.",
          "**Night driving.** Any extra for late travel, shown before you confirm.",
          "**GST.** Added as applicable."
        ),
        p("Gondola tickets, pony rides, houseboat stays and the Vaishno Devi helicopter are separate from the cab fare. We can suggest which of them to book in advance."),
      ],
    },
    {
      heading: "One-way, round trip or a full Kashmir tour",
      blocks: [
        p("For Jammu or Katra, a one-way drop is common for pilgrims who return by train or flight. For Srinagar and the valley, a round trip with the same driver is more practical, because local sightseeing in Gulmarg, Pahalgam and Sonamarg takes several days and you want the car to be there."),
        p("A typical Kashmir tour lasts seven to nine days: two days to reach Srinagar, three to four days in the valley and two days to return. We price the whole plan on total distance, with a daily driver allowance, and show the cost of two or three versions so you can compare them."),
      ],
    },
    {
      heading: "The road from Delhi to Jammu and Srinagar",
      blocks: [
        p("The journey follows the national highway through Panipat, Ambala, Ludhiana, Jalandhar and Pathankot to Jammu, about 590 km from Delhi. From Jammu, the road continues to Udhampur and through the Chenani–Nashri and Banihal tunnels to Qazigund and Srinagar, another 270 km or so. The tunnels have shortened the drive and made it safer in winter."),
        p("Delhi to Srinagar is about 800 km, and it is not a one-day drive. Most travelers halt at Jammu or Katra for the night and take the mountain section the next morning. The hill road between Udhampur and Banihal is the most demanding part, with narrow stretches and heavy trucks. Traffic on some sections is managed in turns, and delays of a few hours are common."),
        p("Check road conditions before you leave. Landslides in the rains and snow in winter can close the highway for a day or longer, and the driver will advise you if your plan needs a different date or a halt."),
      ],
    },
    {
      heading: "Delhi to Katra taxi: the Vaishno Devi journey",
      blocks: [
        p("Katra, about 630 km from Delhi, is the base for the Vaishno Devi shrine. Cars go as far as Katra. From there, the route to the shrine is on foot, by pony, by palanquin or by helicopter, and the trek is about 12 to 13 km each way. Pilgrims are expected to register for the yatra and collect a travel slip before starting, so complete this before you arrive."),
        p("A good plan leaves Delhi at night or early morning, reaches Katra by the afternoon, rests, and starts the trek in the early evening or the next dawn. Your driver waits in Katra while you go up, and can take you onward to Srinagar or back to Delhi when you return. Book early for the festival periods of Navratri and the summer holidays."),
      ],
    },
    {
      heading: "Destination guide: Jammu, Katra and the Kashmir Valley",
      blocks: [
        h3("Delhi to Jammu taxi"),
        p("Jammu, about 590 km from Delhi, is a temple city with the Raghunath Temple, Bahu Fort and Mubarak Mandi Palace. It is also a convenient overnight halt on the way to Katra or Srinagar."),
        h3("Delhi to Srinagar taxi"),
        p("Srinagar, about 800 km from Delhi, is the capital of the Kashmir Valley, with Dal Lake, the Mughal gardens and the old city. The Tulip Garden opens in April and draws large crowds. A stay in a houseboat on Dal Lake is one of the classic experiences, and your driver can drop you at the shore point where the shikara boats start."),
        h3("Gulmarg, Pahalgam and Sonamarg"),
        p("Gulmarg, about 55 km from Srinagar, is a meadow and ski area with a gondola. Pahalgam, about 90 km away, is a river valley on the way to the Amarnath Yatra route. Sonamarg, about 80 km away, is a high-altitude meadow at the gateway to Ladakh. All three can be visited in day trips from Srinagar, or as a combined circuit with a stay in each."),
        p("In some of these places, including Gulmarg and Pahalgam, local taxi unions require visitors to use a local vehicle for point-to-point sightseeing. Your driver will take you up to the allowed point and wait or hand you over to a local cab for the last stretch. We tell you how this works for your dates when you book, so there is no surprise on arrival."),
      ],
    },
    {
      heading: "Choosing a vehicle for a Kashmir journey",
      blocks: [
        table(
          ["Vehicle", "Best for", "Notes for mountain highways"],
          [
            ["Sedan", "1 to 3 people, Jammu and Katra", "Comfortable on the plains section; limited luggage space on multi-day tours"],
            ["Ertiga or Carens", "Families of up to 6", "More room for winter clothing and luggage"],
            ["Innova Crysta", "Srinagar and the valley, elders", "Higher seats, better ground clearance and a steadier ride on mountain roads"],
            ["Tempo Traveller", "Groups of 9 to 16, families and pilgrim groups", "A single vehicle for the group; confirm seats and luggage space"],
          ],
          "We confirm the exact vehicle when your booking is accepted."
        ),
        p("For winter trips, we recommend a vehicle with good ground clearance and a driver who has handled snow before. Tell us the month of travel, and we will advise on the best choice."),
      ],
    },
    {
      heading: "Best time to visit Jammu and Kashmir",
      blocks: [
        table(
          ["Months", "What to expect", "Road notes"],
          [
            ["March to June", "Pleasant, flowers in bloom, the main season", "Tulip Garden in April; book early for Gulmarg and Pahalgam"],
            ["July to August", "Warm in the valley, monsoon in Jammu", "Amarnath Yatra traffic; landslides possible on the highway"],
            ["September to November", "Autumn colours, clear skies", "A quieter season; some hotels begin to close in late November"],
            ["December to February", "Snow in Gulmarg and the high passes", "The highway may close for a day or more after snowfall"],
          ],
          "General patterns; weather and road status change daily."
        ),
        p("The best months for a first visit are April, May and the autumn. If you want snow, choose January or February, and keep a spare day in your plan for weather delays."),
      ],
    },
    {
      heading: "Sample itineraries from Delhi",
      blocks: [
        ol(
          "**Three days: Katra and Vaishno Devi.** Drive to Katra on day one, do the yatra on day two, and return on day three.",
          "**Seven days: Srinagar and the valley.** Two days to reach Srinagar with a halt in Jammu, three days of sightseeing in Srinagar, Gulmarg and Pahalgam, and two days to return.",
          "**Nine days: Katra and Kashmir.** Delhi to Katra, the yatra, then Srinagar, Gulmarg, Pahalgam and Sonamarg, and the return with a halt in Jammu.",
          "**Winter holiday, 6 days.** Delhi to Srinagar, a snow day in Gulmarg with a flexible date, and a relaxed return."
        ),
        p("We tailor each plan to your dates, the people travelling and the season. Tell us how many days you have, and we will propose a route and a price."),
      ],
    },
    {
      heading: "Safety and travel advice for the valley",
      blocks: [
        ol(
          "Check weather and road updates before each leg. The highway can close at short notice.",
          "Carry warm clothes in every season, because the temperature falls quickly with altitude.",
          "Keep a photo ID for every passenger. Security checks are common on the highway and at popular sites.",
          "Start early, and avoid driving at night on mountain sections.",
          "Carry some cash. ATMs and mobile networks can be limited outside the main towns.",
          "Share the driver's details with someone at home."
        ),
      ],
    },
    {
      heading: "Where to halt between Delhi and Srinagar",
      blocks: [
        p("The first night is usually at Jammu, Katra or Udhampur. Jammu has the widest choice of hotels, Katra is best if you are going for Vaishno Devi, and Udhampur or Patnitop give you a head start on the mountain section. Because traffic on the Udhampur to Banihal stretch is slow and can be stopped for hours, an early start from your halt is more important than a late finish the night before."),
        p("A few travelers try to reach Srinagar in a single push, driving through the night. We do not recommend it. Mountain roads at night are tiring and unsafe, and you miss the views that make the road worth taking."),
      ],
    },
    {
      heading: "Altitude, cold and health on the valley route",
      blocks: [
        p("Srinagar sits at about 1,600 meters, and Gulmarg and Sonamarg are higher. Most healthy travelers feel nothing at these heights, but older travelers or those with heart or breathing problems should speak to a doctor before the trip. Carry regular medicines, a basic first-aid kit and any motion sickness tablets, because the mountain road has many bends."),
        p("Even in summer, evenings in the valley are cool. Pack a jacket and, if you go in winter, thermals, gloves and waterproof boots. The car heater and a warm blanket in the boot are useful, and we can check the car before the trip."),
      ],
    },
    {
      heading: "The Amarnath Yatra season: what changes",
      blocks: [
        p("From the end of June or July to August, the Amarnath Yatra brings large convoys of pilgrims to the Pahalgam and Baltal routes. Security arrangements are tight, some roads are closed to private vehicles at certain hours and hotels are hard to find. If your dates fall in this period, share them early and keep your plan flexible. We will tell you what applies to your route before you pay."),
      ],
    },
    {
      heading: "How to book your Delhi to Jammu and Kashmir taxi",
      blocks: [
        ol(
          "Enter your Delhi pickup, your Jammu and Kashmir destination and the date in the search box.",
          "Choose one-way, round trip or a multi-stop plan, and pick a vehicle.",
          "Read the fare breakup and pay the advance to confirm.",
          "Tell us about any special request, such as halts, a child seat or a stop on the way.",
          "Receive the driver's name, phone number and car plate before you travel."
        ),
        p("You can also call or message us on WhatsApp. Go India Cab is rated 4.9 on Google across more than 500 reviews that are open for anyone to read."),
      ],
    },
  ],
  faqs: [
    {
      question: "What is the taxi fare from Delhi to Jammu and Kashmir?",
      answer: "Fares start from about ₹8,000 for Jammu, ₹9,000 for Katra and ₹14,000 for Srinagar. The price list on this page shows each route. The exact fare for your date and vehicle appears in the search box.",
    },
    {
      question: "How far is Srinagar from Delhi by taxi?",
      answer: "Srinagar is about 800 km from Delhi, and the drive takes eighteen hours or more in one go. Most travelers split it into two days with a halt at Jammu or Katra, and take the mountain section in daylight.",
    },
    {
      question: "Can I book a taxi from Delhi to Katra for Vaishno Devi?",
      answer: "Yes. Katra is about 630 km from Delhi. Cars go as far as Katra, and the shrine is reached on foot, by pony, palanquin or helicopter. Register for the yatra before you arrive, and your driver waits while you go up.",
    },
    {
      question: "Do you offer one-way taxi service from Delhi to Jammu?",
      answer: "Yes. A one-way drop takes you from Delhi to Jammu and ends there. It is a common choice for pilgrims who return by train or flight. A round trip is available if you want the same car back.",
    },
    {
      question: "Can I visit Gulmarg and Pahalgam in the same car?",
      answer: "Yes, though some places have local taxi rules. In Gulmarg and Pahalgam, a local vehicle may be needed for the last stretch or for sightseeing. We explain how this works for your dates when you book.",
    },
    {
      question: "Which car is best for a family trip to Kashmir?",
      answer: "An Innova Crysta suits a family because of its legroom and steady ride on mountain roads. An Ertiga works for up to six people. For eight or more travelers, a Tempo Traveller is the better choice.",
    },
    {
      question: "Are tolls and state taxes included in the fare?",
      answer: "Your quote lists the distance charge, driver allowance, tolls, parking, state taxes, night driving and GST on separate lines, so you see each item before you pay.",
    },
    {
      question: "What is the best time to go to Kashmir by road?",
      answer: "April to June and the autumn months are the most comfortable. For snow, travel in January or February and keep a spare day, because the highway can close after snowfall. Book early for the Tulip Garden season.",
    },
    {
      question: "Is the road to Srinagar safe in winter?",
      answer: "The tunnels have made the highway safer, but snow and landslides can still close it. Check the road status before each leg, travel in daylight and keep a flexible date. Your driver will advise on the day.",
    },
    {
      question: "Do you provide a Tempo Traveller for a group trip to Jammu and Kashmir?",
      answer: "Yes. A Tempo Traveller seats nine to sixteen people with pushback seats. Send the number of travelers, the bags and your dates, and we will confirm the vehicle and the fare.",
    },
  ],
}
