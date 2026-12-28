import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const COVER = {
  src: "/tour-photos/udaipur-lakeside-palace-pool-and-domes.jpg",
  width: 1100,
  height: 800,
  caption: "A lakeside palace view in Udaipur",
  alt: "Pool and white domes of a lakeside palace in Udaipur",
}

const KM_NOTE = "Kilometre charge only, worked out as round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."

export const UDAIPUR: CityPageData = {
  path: "/cab-service-in-udaipur",
  name: "Udaipur",
  state: "Rajasthan",
  metaTitle: "Taxi Service in Udaipur: Innova Crysta ₹20/km",
  metaDescription:
    "Udaipur taxi with Innova Crysta at ₹20/km, plus sedan and SUV. Airport pickup, lake and palace sightseeing, outstation cabs. Call 9792-000-555.",
  keywords: [
    "cab service in udaipur",
    "taxi service in udaipur",
    "taxi in udaipur",
    "udaipur taxi service",
    "udaipur taxi",
    "best taxi service in udaipur",
    "best cab service in udaipur",
    "car service in udaipur",
    "udaipur sightseeing taxi",
    "cabs in udaipur with price",
    "udaipur to mount abu taxi fare",
    "udaipur to kumbhalgarh taxi",
    "udaipur to nathdwara taxi",
    "ahmedabad to udaipur cab",
  ],
  h1: "Taxi Service in Udaipur for Lakes and Palaces",
  h1Tagline: "Airport, Sightseeing and Outstation Taxi",
  intro:
    "Udaipur is built around water, and the roads follow it. They curve past Lake Pichola, squeeze through old-city lanes below the City Palace and then open towards the Aravalli hills, where forts and temples sit an hour or two away. A booked cab makes that easy. This page covers taxi service in Udaipur from the airport run to Mount Abu, with per-km rates, vehicle choices, sample distances and the questions travellers ask before they pay.",
  quick: {
    q: "What does a cab service in Udaipur cost?",
    a: "Per-km rates start at **₹11 for a sedan**, **₹16 for an SUV** such as the Ertiga and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Your final fare depends on the route, date and vehicle, and tolls, parking, driver allowance and state charges are shown in the written quote before you pay the advance.",
  },
  hero: COVER,
  photos: { 2: CUST.welcomeSign, 6: CUST.besideCar, 9: CP.tempoLed, 12: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Udaipur",
    cover: { src: COVER.src, alt: COVER.alt },
    newFleet: true,
    mapFrom: "Maharana+Pratap+Airport,+Udaipur",
    mapTo: "City+Palace,+Udaipur",
    mapTitle: "Udaipur Airport to City Palace Route Map",
    moreHref: "/delhi-to-udaipur-cab-service",
    moreLabel: "Delhi to Udaipur cab",
    ctaLabel: "Get Udaipur Cab Fare",
  },
  offers: ["Udaipur airport transfer", "Railway station transfer", "Udaipur sightseeing cab", "Outstation taxi from Udaipur"],
  related: [
    { label: "Delhi to Udaipur cab", href: "/delhi-to-udaipur-cab-service", note: "one-way and round-trip from Delhi" },
    { label: "Cab service in Jodhpur", href: "/cab-service-in-jodhpur", note: "the Blue City, about 250 km away" },
    { label: "Cab service in Mount Abu", href: "/cab-service-in-mount-abu", note: "the hill station, about 165 km away" },
    { label: "Cab service in Chittorgarh", href: "/cab-service-in-chittorgarh", note: "the great hill fort" },
    { label: "Golden Triangle with Udaipur", href: "/golden-triangle-with-udaipur-cab", note: "add the lakes to Delhi, Agra and Jaipur" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "the Pink City, about 395 km away" },
    { label: "Delhi to Jodhpur cab", href: "/delhi-to-jodhpur-cab-service", note: "the Blue City" },
    { label: "Delhi to Pushkar cab", href: "/delhi-to-pushkar-cab-service", note: "lake town and Brahma temple" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 260 km from Udaipur" },
  ],
  sections: [
    {
      heading: "Taxi service in Udaipur: what you can book",
      blocks: [
        p("Most people who search for a taxi in Udaipur have one clear job in mind. A family lands with three suitcases and wants to reach a lakeside hotel. A couple has one free day and a long list of palaces. A wedding party needs several cars for two evenings. Someone else is heading to Nathdwara before lunch. Each of these is priced and planned a little differently, so it helps to know which one you are asking for."),
        ol(
          "**Airport pickup or drop.** A ride between Maharana Pratap Airport and your hotel, timed to your flight.",
          "**Railway or bus stand transfer.** From Udaipur City station, Rana Pratap Nagar or the Udiapole bus stand area.",
          "**Sightseeing cab.** A car and driver for a half day or a full day around the lakes and old city.",
          "**Day trip.** Kumbhalgarh, Ranakpur, Chittorgarh, Nathdwara, Eklingji, Haldighati or Jaisamand, and back the same day.",
          "**Outstation taxi.** Mount Abu, Jodhpur, Jaipur, Pushkar, Ahmedabad and longer circuits.",
          "**Wedding and event cars.** Guest transfers that run to the hours of your functions."
        ),
        p("Go India Cab is a booking service for a vehicle with a driver. Hotel rooms, monument tickets, boat rides and guides are not part of the cab fare, which keeps the quote simple and lets you choose those yourself."),
      ],
    },
    {
      heading: "Udaipur cab rate list and vehicle list",
      blocks: [
        p("These are indicative per-km rates, the same ones we publish for our other North India routes. The right car depends less on the number of seats printed on it and more on how many bags you carry and how long you will sit."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Good for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples, solo travellers, airport runs"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Small families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Hill roads, elders, long days"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Groups and wedding guests"],
          ],
          "Indicative rates. The written quote for your date is final."
        ),
        h3("Which car should you pick?"),
        p("For the lanes around Jagdish Temple and Gangaur Ghat, a smaller car moves more easily. For Mount Abu or a long day to Ranakpur and Kumbhalgarh, the extra room of an Innova Crysta is worth it, especially with older parents. Four adults with four large suitcases will not sit comfortably in a sedan, so ask for an SUV. For a group of nine or more, one [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) usually costs less trouble than three small cars."),
      ],
    },
    {
      heading: "Udaipur airport taxi: from Dabok to your hotel",
      blocks: [
        p("Maharana Pratap Airport is at Dabok, roughly 22 km east of the city. The drive to the lake area normally takes 40 to 60 minutes. The first part is a fast highway and the last part is slow: old-city streets near Lake Pichola are narrow, and some hotels can only be reached by a small vehicle or on foot for the final stretch."),
        p("Send your flight number with the booking. The driver follows the arrival time, so a delay does not leave you waiting at the exit. Before you travel you receive the driver's name, mobile number and car plate. If your hotel is inside the walled city or across the lake, tell us its exact name. We can then plan the closest drop point, or the jetty if your hotel runs its own boat."),
        table(
          ["From the airport to", "Approximate distance", "Usual time"],
          [
            ["Udaipur City railway station", "about 22 km", "40 to 55 minutes"],
            ["City Palace and old city", "about 25 km", "45 minutes to 1 hour"],
            ["Fateh Sagar area", "about 27 km", "50 minutes to 1 hour 10 minutes"],
            ["Nathdwara", "about 60 km", "1 hour 15 minutes to 1 hour 30 minutes"],
          ],
          "Approximate figures. Traffic, wedding season and road work change them."
        ),
      ],
    },
    {
      heading: "Udaipur sightseeing taxi: a one-day plan that works",
      blocks: [
        p("A single day is enough for the central sights if the order is right. Start where crowds build first, leave the lakes and gardens for the middle, and keep a viewpoint for sunset."),
        ol(
          "**Morning:** City Palace as soon as it opens, then Jagdish Temple, a few minutes' walk away.",
          "**Late morning:** Bagore ki Haveli museum and the steps of Gangaur Ghat.",
          "**Lunch:** a lake-view restaurant in Ambrai or Lal Ghat.",
          "**Early afternoon:** Saheliyon ki Bari garden and the drive along Fateh Sagar.",
          "**Late afternoon:** Sajjangarh, the Monsoon Palace, for the view across the city.",
          "**Evening:** a boat ride on Lake Pichola or the folk dance show at Bagore ki Haveli."
        ),
        p("The Monsoon Palace stands inside a wildlife sanctuary, and visitors are often moved from the gate to the top in a separate local vehicle for a small ticket. Check the current rule on the day. Your driver waits at the gate. Boat timings and show timings also change with season, so keep the evening flexible rather than booking two things back to back."),
      ],
    },
    {
      heading: "Two days in Udaipur by cab",
      blocks: [
        p("With a second day you can slow down and add the places most visitors skip. Keep the first day for the old city and Lake Pichola. Use the second for the outer ring."),
        p("A comfortable second day starts at Eklingji, an old Shiva temple complex about 22 km north on the Nathdwara road. Continue to Nathdwara for darshan of Shrinathji, then loop through Haldighati, where the small museum tells the story of Maharana Pratap. You can be back in Udaipur by late afternoon for Shilpgram, the crafts village west of the city, or for the ropeway to the Karni Mata temple."),
        p("Darshan at Nathdwara opens in short slots through the day, and the gates close between them. Tell your driver which slot you are aiming for, and leave a margin for the walk from the parking area to the temple. Phones and leather items are often restricted inside temples, so plan to leave them in the locked car."),
      ],
    },
    {
      heading: "Udaipur to Mount Abu taxi fare and route",
      blocks: [
        p("Mount Abu is the hill station Udaipur travellers ask about most. It is about 165 km away, and the climb from Abu Road makes the last part slower than the map suggests. Allow three and a half to four and a half hours each way. A same-day return is possible but long, and one night on the hill is far more relaxed."),
        table(
          ["Vehicle", "Round trip, about 330 km"],
          [
            ["Sedan", "about ₹3,630"],
            ["SUV / Ertiga", "about ₹5,280"],
            ["Innova Crysta", "about ₹6,600"],
          ],
          KM_NOTE
        ),
        p("On the hill, the usual stops are the Dilwara Jain temples, Nakki Lake, Guru Shikhar and Sunset Point. Sightseeing inside Mount Abu may be counted separately from the transfer, so say at booking time whether you want the car for local use as well. Mount Abu gets busy on weekends and in summer, when traffic from Gujarat fills the climb."),
      ],
    },
    {
      heading: "Kumbhalgarh and Ranakpur in one day",
      blocks: [
        p("This is the classic day trip from Udaipur: a hill fort with a very long wall, and a marble temple in a forested valley. Kumbhalgarh is about 85 km from the city and Ranakpur about 95 km. The two are linked by a winding hill road, so a full loop takes most of the day."),
        p("Leave by eight. Visit Kumbhalgarh first, while it is cool enough to climb, then drive down to Ranakpur. Visitors who are not Jain are usually admitted to the Ranakpur temple from around noon, so this order fits well. Dress with shoulders and knees covered. The road between the two passes villages and cattle, which is why a driver who knows it is more useful than a fast car."),
        table(
          ["Vehicle", "Kumbhalgarh return (about 170 km)", "Ranakpur return (about 190 km)"],
          [
            ["Sedan", "about ₹1,870", "about ₹2,090"],
            ["SUV / Ertiga", "about ₹2,720", "about ₹3,040"],
            ["Innova Crysta", "about ₹3,400", "about ₹3,800"],
          ],
          KM_NOTE
        ),
        p("The combined loop covers more distance than either single return, so ask for it as one itinerary and the quote will reflect the actual route."),
      ],
    },
    {
      heading: "Nathdwara, Chittorgarh and other day trips",
      blocks: [
        p("Udaipur is a good base for short drives. A temple visit can be finished by lunch, while the great fort at Chittorgarh deserves most of a day. The table below shows round-trip distance and the kilometre charge for each."),
        table(
          ["Trip and return distance", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Nathdwara, about 96 km", "₹1,056", "₹1,536", "₹1,920"],
            ["Nathdwara with Haldighati, about 130 km", "₹1,430", "₹2,080", "₹2,600"],
            ["Chittorgarh, about 230 km", "₹2,530", "₹3,680", "₹4,600"],
          ],
          KM_NOTE
        ),
        p("Short trips are often priced on a daily or minimum-kilometre basis, so the amount you pay can be higher than distance alone. That is normal for outstation rules, and it is why we send the figure in writing first. Jaisamand Lake, about 50 km to the south-east, is another easy half day when you want water without crowds. At Chittorgarh the sites are spread across the hilltop, so keeping the car with you inside the fort saves a great deal of walking."),
      ],
    },
    {
      heading: "Ahmedabad to Udaipur cab and Gujarat routes",
      blocks: [
        p("Many visitors come in from Gujarat because Ahmedabad is only about 260 km away and the highway is good. The drive takes around four and a half to five and a half hours. Families often prefer it to changing trains, since the car goes from door to door and can stop for food when the children need it."),
        p("The same road works in reverse for a flight out of Ahmedabad. If your flight is fixed, leave a wide margin for city traffic at the far end. You can add Shamlaji or a stop near Himmatnagar, but tell us in advance so the route and fare match. For travel within Ahmedabad before or after the drive, see our [cab service in Ahmedabad](/cab-service-in-ahmedabad) page."),
        table(
          ["Route from Udaipur", "Approximate distance", "Usual time"],
          [
            ["Ahmedabad", "about 260 km", "4.5 to 5.5 hours"],
            ["Jodhpur", "about 250 km", "4.5 to 6 hours"],
            ["Pushkar", "about 280 km", "5 to 6 hours"],
            ["Jaipur", "about 395 km", "6.5 to 7.5 hours"],
            ["Delhi", "about 730 km", "11 to 13 hours"],
          ],
          "Approximate road distances; the route chosen changes them."
        ),
      ],
    },
    {
      heading: "One-way, round trip or local hire: which saves money",
      blocks: [
        p("The cheapest option is the one that matches how you will actually use the car. A local hire suits a day in the city with many short stops. A round trip suits any plan where you come back to Udaipur, even two or three days later. A one-way drop suits travel onwards to another city."),
        h3("Why can a one-way fare look high?"),
        p("The car still has to return to its base, so a one-way quote usually includes part of that journey. Compare the total amount rather than the per-km figure. If you plan to go to Jodhpur and fly out from there, a one-way drop with a stop at Ranakpur can be a very efficient day: you travel and sightsee on the same road."),
        h3("How to keep the fare predictable"),
        ol(
          "List every stop when you book, including shopping stops and detours.",
          "Ask what the quote includes: tolls, parking, driver allowance and state tax.",
          "Ask the daily kilometre limit and the charge for extra kilometres.",
          "Confirm night driving charges if you will travel late.",
          "Keep the written quote on your phone for the whole trip."
        ),
      ],
    },
    {
      heading: "Wedding and group cars in Udaipur",
      blocks: [
        p("Udaipur is one of India's favourite wedding cities, and guest movement is the part that most often goes wrong. Flights arrive at different hours, venues sit outside town or across water, and everyone wants to leave for the function at once."),
        p("Share a simple sheet with arrival times, hotel names and function timings. From that we suggest a mix of sedans for close family, Innova Crystas for elders and Tempo Travellers for groups. A single coordinator on your side and one point of contact on ours prevents most confusion. Book early for the October to February season, when vehicles in the city are in heavy demand."),
        p("The same approach suits company offsites and school or family groups: fewer, larger vehicles are easier to keep together on hill roads, and one driver per group knows where everyone is."),
      ],
    },
    {
      heading: "Best time to visit and how it affects your cab",
      blocks: [
        p("From October to March the weather is pleasant and the city is at its busiest. This is when to book cars and drivers well ahead, especially around Diwali, New Year and long weekends. From April to June it is hot, so start early, rest at midday and pick a vehicle with strong rear cooling."),
        p("July to September is the monsoon. The lakes fill, the hills turn green and the Monsoon Palace earns its name. Roads to Kumbhalgarh and Mount Abu can be misty, and drives take longer. A careful driver will slow down, so plan one major destination a day rather than two."),
        p("Festivals such as Gangaur and the Mewar celebrations in spring bring processions near the ghats, and some old-city lanes close for a few hours. Your driver will use the nearest open drop point."),
      ],
    },
    {
      heading: "How to choose the best taxi service in Udaipur",
      blocks: [
        p("A low headline rate means little if extra charges appear at the end. Before you pay any company, including us, check the basics. The best cab service in Udaipur for you is the one that answers these clearly."),
        ol(
          "Is the fare sent in writing with each charge listed?",
          "Will you receive the driver's name, phone number and car plate before pickup?",
          "Does the car have a commercial permit and working air conditioning?",
          "What happens if your flight or train is late?",
          "How much advance is taken, and what are the cancellation terms?",
          "Is there a phone number that someone answers during your trip?"
        ),
        p("With Go India Cab you see the fare before the 15% advance, and you can call or message us on +91-9792-000-555 during the trip. Please pay only to the company's official details given in your booking."),
      ],
    },
    {
      heading: "How to book a cab in Udaipur",
      blocks: [
        ol(
          "Enter pickup, drop, date and time in the search box, or send your plan on WhatsApp.",
          "Choose a sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Add your flight or train number for arrivals.",
          "Read the written fare and the inclusions.",
          "Pay the advance to confirm, then receive your driver's details before the ride."
        ),
        p("If you are still planning, send only the places you want to see and the number of travellers. We can suggest an order for the days and a vehicle that fits. Travellers coming from the capital can begin with our [Delhi to Udaipur cab](/delhi-to-udaipur-cab-service) page, and those building a longer holiday can look at [Golden Triangle with Udaipur](/golden-triangle-with-udaipur-cab)."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a taxi in Udaipur cost per km?", answer: "Indicative rates are ₹11 per km for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. The written quote for your route and date is final." },
    { question: "How far is Udaipur airport from the city?", answer: "Maharana Pratap Airport at Dabok is about 22 km from the city, and the drive to the lake area usually takes 40 to 60 minutes." },
    { question: "Can I book a cab for full-day sightseeing in Udaipur?", answer: "Yes, you can hire a car with a driver for a half day or full day. City Palace, Jagdish Temple, Saheliyon ki Bari, Fateh Sagar and the Monsoon Palace fit comfortably into one day." },
    { question: "What is the Udaipur to Mount Abu taxi fare?", answer: "The kilometre charge for a round trip of about 330 km is roughly ₹3,630 by sedan, ₹5,280 by SUV and ₹6,600 by Innova Crysta. Tolls, parking, driver allowance and state charges are confirmed in the quote." },
    { question: "Can Kumbhalgarh and Ranakpur be covered in one day?", answer: "Yes, both can be done in one day if you leave Udaipur by about eight in the morning. Visit Kumbhalgarh first and reach Ranakpur after noon." },
    { question: "How do I go from Udaipur to Nathdwara by taxi?", answer: "A cab takes about an hour to reach Nathdwara, roughly 48 km north of Udaipur. Plan your arrival around a darshan slot and add Eklingji on the way." },
    { question: "Is a cab available from Ahmedabad to Udaipur?", answer: "Yes, the drive is about 260 km and usually takes four and a half to five and a half hours. Ask for a one-way drop or a round trip." },
    { question: "Which is the best vehicle for a family in Udaipur?", answer: "An Innova Crysta suits most families of up to six because it has comfortable seats and better luggage room. Choose a Tempo Traveller for nine or more people." },
    { question: "Do fares include tolls and parking?", answer: "Your written quote shows what is included and what is extra. Ask about tolls, parking, driver allowance and state tax before you pay the advance." },
    { question: "How early should I book a cab in Udaipur?", answer: "Book at least a few days ahead in normal weeks and several weeks ahead for the October to February wedding and holiday season." },
    { question: "Can I keep the same driver for several days?", answer: "Yes, ask for a multi-day booking and one driver and car are normally assigned for the whole plan. Mention all destinations when you book." },
  ],
}
