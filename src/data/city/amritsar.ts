import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "./photos"
import type { CityPageData } from "./types"

export const AMRITSAR: CityPageData = {
  path: "/cab-service-in-amritsar",
  name: "Amritsar",
  state: "Punjab",
  metaTitle: "Cab Service in Amritsar: Airport, Wagah & Outstation Taxi",
  metaDescription:
    "Book a cab service in Amritsar for airport pickups, Golden Temple and Wagah trips, and outstation rides to Delhi and Chandigarh. Written fare upfront.",
  keywords: ["cab service in amritsar", "taxi service in amritsar", "amritsar airport taxi", "amritsar to delhi taxi", "outstation cabs in amritsar", "amritsar wagah border cab"],
  h1: "Cab Service in Amritsar for Golden Temple and Wagah",
  h1Tagline: "Airport, Wagah and Outstation Taxi",
  intro:
    "Amritsar is a city people travel to for a reason: the Golden Temple, the evening ceremony at Wagah, the lanes of the old city and a food scene that is hard to beat. It is also a city where a car matters. The airport sits on the edge of town, the border is a half-hour drive out, and the best way to reach the hills of Himachal or the shrine at Katra is a long road journey. Go India Cab books airport transfers, sightseeing days and outstation trips from Amritsar, with the fare written down before you pay and your driver's details sent before the ride.",
  quick: {
    q: "How do I book a cab in Amritsar?",
    a: "Enter your pickup, drop, date and time in the search box, pick a sedan, Ertiga, Innova Crysta or group van, and check the **fare breakup**. For the airport, add your **flight number** so the pickup time follows your landing. For Wagah and the Golden Temple, tell us the number of people so we can plan the parking and waiting time.",
  },
  hero: CP.innova,
  photos: { 4: CP.tempoLed, 8: CP.guestsDriver },
  offers: ["Airport transfer", "Sightseeing cab", "Wagah border trip", "Outstation cab"],
  related: [
    { label: "Delhi to Amritsar cab", href: "/delhi-to-amritsar-cab-service", note: "one-way and round-trip from Delhi" },
    { label: "Delhi to Punjab taxi service", href: "/taxi/punjab-taxi-service-from-delhi", note: "fares for Chandigarh, Ludhiana and Jalandhar" },
    { label: "Cab service in Jalandhar", href: "/cab-service-in-jalandhar", note: "about 80 km from Amritsar" },
    { label: "Cab service in Ludhiana", href: "/cab-service-in-ludhiana", note: "city and outstation taxi" },
  ],
  sections: [
    {
      heading: "Cab service in Amritsar: what you can book",
      blocks: [
        p("People who search for a cab service in Amritsar usually want one of four things. Each works a little differently, and all four go through the same booking page."),
        ol(
          "**Airport pickup or drop.** A fixed-fare ride between your hotel or home and Sri Guru Ram Dass Jee International Airport, timed to your flight.",
          "**Sightseeing day.** A car and driver for the Golden Temple, Jallianwala Bagh, the Partition Museum and the Wagah ceremony.",
          "**Outstation trip.** A one-way drop or round trip to Delhi, Chandigarh, Dharamshala, Dalhousie, Katra or another town.",
          "**Station and bus transfers.** A pickup from the railway station or bus stand with a driver who waits if your train is late."
        ),
        p("Go India Cab works as a booking platform and not as a roadside taxi rank. Pick the ride, read the price we show, and a driver is allotted to your booking. Hotels, flights and tour packages are not part of what we sell, so you stay free to arrange those yourself."),
      ],
    },
    {
      heading: "Airport transfer: Amritsar airport to the city",
      blocks: [
        p("Sri Guru Ram Dass Jee International Airport is at Raja Sansi, roughly 11 to 13 km from the Golden Temple area. In normal traffic that is a drive of 25 to 40 minutes. The road is simple, but the last stretch into the old city slows down in the evening and on gurpurab days."),
        p("Give us your flight number when you book. We follow the landing time, so a delay does not cost you a missed driver. Your driver's name, phone number and car plate reach you before you travel, and he meets you at the arrivals area. If your flight lands at night, tell us where you are staying, because some old-city lanes are too narrow for a car and the driver will drop you at the nearest road."),
        table(
          ["Trip", "Approximate distance", "Usual drive time"],
          [
            ["Airport to Golden Temple area", "11 to 13 km", "25 to 40 minutes"],
            ["Airport to railway station", "about 12 km", "25 to 40 minutes"],
            ["Airport to Attari–Wagah border", "about 40 km", "50 minutes to 1 hour 15 minutes"],
            ["Airport to Pul Kanjari", "about 35 km", "50 minutes to 1 hour"],
          ],
          "Approximate figures; traffic and road works change the time."
        ),
      ],
    },
    {
      heading: "A day at the Golden Temple, Jallianwala Bagh and the old city",
      blocks: [
        p("A sightseeing day in Amritsar works best when it follows the heat and the crowds. The Golden Temple is open day and night, and the quietest hours are before sunrise and late at night. Many visitors go early, return to the hotel for breakfast and then see Jallianwala Bagh, the Partition Museum and the Gobindgarh Fort in the late morning."),
        p("Cars cannot get close to the temple, so the driver parks at an allowed area and waits while you walk or take an e-rickshaw for the last stretch. Cover your head, remove your shoes at the entrance and wash your feet in the shallow channel. The langar, the free community kitchen, serves meals throughout the day, and you are welcome to eat there."),
        h3("A simple order for the day"),
        ol(
          "Golden Temple at sunrise or in the early morning.",
          "Breakfast of kulcha or puri-chole in the old city.",
          "Jallianwala Bagh and the Partition Museum, which are close to each other.",
          "Durgiana Temple or Gobindgarh Fort in the afternoon.",
          "Wagah border in the late afternoon, then dinner on the way back."
        ),
        p("A car and driver for the full day is often better value than several short rides, because the driver waits at each stop and you do not search for a taxi after each visit."),
      ],
    },
    {
      heading: "Wagah border cab: timing, security and what to carry",
      blocks: [
        p("The Attari–Wagah border is about 28 km from the city centre, and the lowering of the flags happens every evening before sunset. The ceremony time changes with the season, so check the current time before you leave. We suggest reaching the border area about two hours early. The stands fill up, and the security queue takes time."),
        p("Carry a photo ID for every person and leave unnecessary bags in the car. Large bags and many electronic items are usually not allowed inside, and the rules are set by the security staff on the day. Vehicles stop at a designated parking area, from where you walk the last stretch. Your driver stays with the car and is there when you return."),
        p("The ceremony runs for a short time, but the whole trip takes three to four hours with the drive and the wait. Plan your dinner after, not before, because the road back is slow when the crowd leaves together."),
      ],
    },
    {
      heading: "Choosing a vehicle in Amritsar",
      blocks: [
        table(
          ["Vehicle", "Best for", "Things to know"],
          [
            ["Sedan", "1 to 3 people, airport and city rides", "Two medium bags in the boot; comfortable for Chandigarh"],
            ["Ertiga or Carens", "Families of up to 6", "More room for gifts and shopping from the old-city markets"],
            ["Innova Crysta", "Long drives, elders, and trips to the hills", "Higher seats and a steadier ride over 200 km or more"],
            ["Tempo Traveller or Force Urbania", "Groups of 9 to 16, weddings, pilgrim groups", "One vehicle keeps everyone together; confirm seats and luggage"],
          ],
          "We confirm the exact vehicle when your booking is accepted."
        ),
        p("Amritsar gets large family groups and wedding parties, especially in the winter months. If you are bringing nine or more people, a group van is easier at the temple parking and at the border, where fewer vehicles also means fewer parking problems."),
      ],
    },
    {
      heading: "Outstation cabs from Amritsar: popular routes",
      blocks: [
        p("Amritsar is a good starting point for the hills and for Delhi. The table lists the main routes, with approximate distances and driving times. Hill roads take longer than the distance suggests."),
        table(
          ["Route", "Approximate distance", "Usual drive time"],
          [
            ["Amritsar to Jalandhar", "about 80 km", "1 hour 30 minutes to 2 hours"],
            ["Amritsar to Ludhiana", "about 140 km", "2 hours 30 minutes to 3 hours"],
            ["Amritsar to Chandigarh", "about 230 km", "4 to 5 hours"],
            ["Amritsar to Delhi", "about 450 km", "7 to 8 hours"],
            ["Amritsar to Dharamshala", "about 200 km", "5 to 6 hours"],
            ["Amritsar to Dalhousie", "about 190 km", "5 to 6 hours"],
            ["Amritsar to Katra (Vaishno Devi)", "about 210 km", "5 to 6 hours"],
            ["Amritsar to Manali", "about 380 km", "10 to 12 hours"],
          ],
          "Approximate road distances and times; the exact route and conditions on the day decide the final figure."
        ),
        p("For these trips, the driver's allowance, tolls and parking are shown on separate lines in your quote. For a long hill trip, we recommend a full day with an early start, because hill roads are slower after dark."),
      ],
    },
    {
      heading: "Amritsar to Delhi taxi: one-way and round trip",
      blocks: [
        p("The road between the two cities is the old Grand Trunk Road and the national highway beside it. It is wide and mostly divided, with toll plazas at regular intervals. A one-way drop to Delhi takes around seven to eight hours, and a stop for breakfast or lunch at a dhaba near Ambala or Karnal is part of the pleasure."),
        p("From Delhi, the same route to Amritsar starts from about ₹6,000 for a standard car, as shown on our [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service) page. A one-way drop is the common choice for travelers who then fly out of Delhi. A round trip suits families who visit the city and return to Punjab afterward."),
        p("In winter, fog can reduce visibility on the plains in the early morning. A later start, after the fog lifts, is safer than a very early one."),
      ],
    },
    {
      heading: "Day trips and short drives around Amritsar",
      blocks: [
        h3("Tarn Taran Sahib and Goindwal Sahib"),
        p("Tarn Taran Sahib, about 22 km from Amritsar, is a major gurdwara with a large sarovar. Goindwal Sahib is a little further on the same road. Both can be combined in half a day."),
        h3("Kartarpur corridor at Dera Baba Nanak"),
        p("Dera Baba Nanak is about 55 km from Amritsar, and the Kartarpur corridor starts nearby. Crossing needs advance registration and a passport, and the rules are set by the authorities and change from time to time, so check the current process before you plan. Our driver can take you to the Indian side of the corridor and wait."),
        h3("Pul Kanjari and Ram Tirath"),
        p("Pul Kanjari is a small heritage site near the border, and Ram Tirath is a quiet temple complex linked with the Ramayana. They are less crowded than the main city sites and suit travelers who have seen the Golden Temple already."),
      ],
    },
    {
      heading: "Amritsar for families, pilgrims and weddings",
      blocks: [
        p("A large part of the traffic through Amritsar is made of families. Many visit for a wedding, a thanksgiving at the temple or a pilgrimage that continues to Anandpur Sahib or Patiala. These trips have their own rhythm. Guests arrive at different times, events run late and short drives between the hotel and the venue add up over several days."),
        p("For a wedding or a large visit, book the airport or station transfers as separate fares, and agree a simple plan for local movement. A group van can carry the main party from the airport to the hotel, while a sedan or an Ertiga stays for local runs. Share the number of people, the dates and the address of the venue, and we will propose a plan and show the cost of each part."),
        p("Elders and small children travel better with a vehicle that has easy steps and an unhurried driver. Tell us at booking if anyone needs help, and we will plan the drop points at the temple and the border."),
      ],
    },
    {
      heading: "What the fare shows and why it helps",
      blocks: [
        p("A cab quote that shows only one number is hard to compare. Our fare breakup lists each item on its own line, so you can see what you pay for."),
        ol(
          "**Distance charge.** The kilometers on your route.",
          "**Driver allowance.** A daily amount on trips that stay overnight.",
          "**Tolls.** The toll plazas on your route at current rates. Rates change from time to time, so this page does not print any amount.",
          "**Parking.** At the temple area, the border and busy city centres.",
          "**State taxes.** Entry charges where a state border is crossed, for example on a trip to Himachal Pradesh or Jammu and Kashmir.",
          "**Night driving.** Any extra for late-night travel, shown before you confirm.",
          "**GST.** Added as applicable."
        ),
        p("Our published outstation per-kilometer rates are ₹11 for a sedan, ₹14 for an Ertiga or Carens and ₹16 for an Innova Crysta. These apply to outstation trips, and your final quote depends on the route, the date and the vehicle."),
      ],
    },
    {
      heading: "Best time to visit Amritsar and what it means for your cab",
      blocks: [
        table(
          ["Months", "What to expect", "Cab planning"],
          [
            ["October to March", "Cool and pleasant, the main visiting season", "Book early for Lohri, Diwali and the wedding season; expect fog in December and January"],
            ["April to June", "Hot, often above 40 degrees", "Visit the temple at dawn; keep midday for rest"],
            ["July to September", "Monsoon, humid days, green fields", "Heavy rain can slow the highway; allow extra time"],
            ["Gurpurab and Baisakhi", "Large crowds at the Golden Temple", "Hotels fill up; book the car with your stay"],
          ],
          "General patterns; festival dates change every year."
        ),
        p("Weekdays are quieter than weekends at every major site. If you want to see the Wagah ceremony with fewer people, a weekday in winter is a good choice."),
      ],
    },
    {
      heading: "Safety and practical tips for traveling in and around Amritsar",
      blocks: [
        ol(
          "Share the driver's name, phone number and car plate with someone at home.",
          "Carry a photo ID for every passenger, especially for Wagah and the Kartarpur corridor.",
          "Dress modestly and keep a scarf or cap for the gurdwara.",
          "Keep small cash for parking, e-rickshaws and prasad.",
          "Start early on long drives, and avoid hill roads at night.",
          "Tell the driver about any dietary needs, so that the meal stop suits everyone."
        ),
      ],
    },
    {
      heading: "How to book your Amritsar cab",
      blocks: [
        ol(
          "Type your Amritsar pickup, drop, date and time into the search box.",
          "Pick a sedan, Ertiga, Innova Crysta or group van.",
          "Check the fare breakup, then pay the advance to lock the booking.",
          "Mention your flight number, a child seat or a stop at the temple or border.",
          "Your driver's name, number and car plate arrive before the ride."
        ),
        p("You can also call or message us on WhatsApp. Go India Cab is rated 4.9 on Google across more than 500 reviews that anyone can read before booking."),
      ],
    },
  ],
  faqs: [
    { question: "How do I book a cab in Amritsar?", answer: "Enter your pickup, drop, date and time in the search box, choose a sedan, Ertiga, Innova Crysta or group van, and pay the advance. You can also message us on WhatsApp, and we reply with the vehicle and the fare breakup." },
    { question: "How far is Amritsar airport from the Golden Temple?", answer: "The airport at Raja Sansi is roughly 11 to 13 km from the Golden Temple area. The drive takes 25 to 40 minutes in normal traffic and can take longer in the evening or on festival days." },
    { question: "Can I book a cab from Amritsar to the Wagah border?", answer: "Yes. The border is about 28 km from the city. Reach it about two hours before the ceremony, carry a photo ID and leave large bags in the car. Your driver waits at the parking area." },
    { question: "How long does it take to drive from Amritsar to Delhi?", answer: "Delhi is about 450 km from Amritsar, and the drive takes seven to eight hours with a break. Fog in winter mornings can slow the highway, so a later start is safer than a very early one." },
    { question: "Do you offer one-way taxi service from Amritsar to Chandigarh?", answer: "Yes. A one-way drop takes you from Amritsar to Chandigarh, about 230 km, and ends there. A round trip is available if you want the same car and driver for the return." },
    { question: "Can I take an Amritsar cab to Dharamshala or Dalhousie?", answer: "Yes. Both are about 190 to 200 km away and take five to six hours, because hill roads are slower. We suggest an early start, and the quote shows state charges where they apply." },
    { question: "Are tolls and parking included in the quoted fare?", answer: "They are shown as separate lines in the fare breakup at current rates, so you see each item before you pay. Parking near the Golden Temple and the border is charged as per the local lots." },
    { question: "Which car is best for a family visiting Amritsar?", answer: "An Ertiga or Carens suits a family of up to six. An Innova Crysta gives more space and a steadier ride on longer drives. For nine or more people, a Tempo Traveller or Force Urbania is easier." },
    { question: "Can I hire a cab for a full day in Amritsar?", answer: "Yes. A full-day car and driver covers the Golden Temple, Jallianwala Bagh, the Partition Museum and the Wagah ceremony. The driver waits at each stop, which is often better value than several short rides." },
    { question: "Do you provide cabs for Punjab weddings and group trips?", answer: "Yes. Send the number of guests, the dates and the venue, and we will plan the cars or a group van. Book early in the winter wedding season, because vehicles are in high demand." },
  ],
}
