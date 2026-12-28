import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const COVER = {
  src: "/tour-photos/pushkar-decorated-camel-and-guest.jpg",
  width: 1100,
  height: 800,
  caption: "A decorated camel in Pushkar",
  alt: "Guest standing beside a decorated camel in Pushkar",
}

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."

export const PUSHKAR: CityPageData = {
  path: "/cab-service-in-pushkar",
  name: "Pushkar",
  state: "Rajasthan",
  metaTitle: "Pushkar Taxi Service: Family SUV ₹16/km",
  metaDescription:
    "Pushkar taxi with SUV at ₹16/km for families. Ajmer station drop, temple visits, Jaipur cab and fair season booking. Call 9792-000-555.",
  keywords: [
    "taxi service in pushkar",
    "taxi in pushkar",
    "pushkar cab service",
    "pushkar taxi",
    "cab service in pushkar",
    "jaipur to pushkar taxi",
    "jaipur to pushkar cab",
    "cab from jaipur to pushkar",
    "jaipur to pushkar taxi fare",
    "ajmer to pushkar taxi",
    "ajmer to pushkar taxi fare",
    "delhi to pushkar cab",
    "delhi to pushkar taxi service",
  ],
  h1: "Pushkar Taxi Service for Temple and Fair Visits",
  h1Tagline: "Jaipur, Ajmer, Temple and Outstation Taxi",
  intro:
    "Pushkar is a small town with an outsized place in the hearts of travellers. Steps lead down to a sacred lake, the Brahma temple draws pilgrims all year, and lanes full of roses, sweets and silver run between them, with sandy country just beyond. This page explains taxi service in Pushkar: per-km rates, vehicles, the Jaipur and Ajmer rides, what to see, fair-time travel and outstation fares.",
  quick: {
    q: "What does a taxi to or from Pushkar cost?",
    a: "Pushkar cab rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Short rides such as Ajmer to Pushkar carry a minimum fare, and tolls, parking, driver allowance and state charges are shown in your written quote before you pay the advance.",
  },
  hero: COVER,
  photos: { 0: CUST.welcomeSign, 5: CUST.besideCar, 10: CP.tempoLed, 15: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Pushkar",
    cover: { src: COVER.src, alt: COVER.alt },
    newFleet: true,
    moreHref: "/delhi-to-pushkar-cab-service",
    moreLabel: "Delhi to Pushkar cab",
    ctaLabel: "Get Pushkar Cab Fare",
  },
  offers: ["Ajmer station and airport pickup for Pushkar", "Jaipur to Pushkar cab", "Pushkar temple and village drive", "Outstation taxi from Pushkar"],
  related: [
    { label: "Delhi to Pushkar cab", href: "/delhi-to-pushkar-cab-service", note: "one-way and round-trip from Delhi" },
    { label: "Cab service in Ajmer", href: "/cab-service-in-ajmer", note: "the Dargah, just over the hill" },
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "about 150 km away" },
    { label: "Cab service in Jodhpur", href: "/cab-service-in-jodhpur", note: "the Blue City, about 190 km" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "lakes and palaces" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
  ],
  sections: [
    {
      heading: "Taxi service in Pushkar: the trips people book",
      blocks: [
        p("Few people need a car to move around Pushkar itself, since the centre is small and best explored on foot. A cab matters for getting in, getting out and reaching the places beyond the lanes. These are the requests we hear most."),
        ol(
          "**Jaipur to Pushkar cab.** From the city or the airport, one way or as a day return.",
          "**Ajmer to Pushkar taxi.** From Ajmer Junction or a hotel near the Dargah.",
          "**Airport transfer.** To and from Kishangarh or Jaipur airport.",
          "**Temple and village drive.** For travellers who want more than the main bazaar.",
          "**Outstation taxi.** Onward to Jodhpur, Udaipur, Bikaner, Jaipur or Delhi.",
          "**Group and wedding cars.** Several vehicles or a Tempo Traveller for families and events."
        ),
        p("Go India Cab books a vehicle with a driver. Hotel stays, camel rides, ropeway tickets, guides and temple offerings are paid separately, so you choose them yourself."),
      ],
    },
    {
      heading: "Pushkar taxi rates and vehicle list",
      blocks: [
        p("These indicative per-km rates match what we publish for our other North India routes. Choose by the number of bags and the length of the drive, not only by seats."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples, solo travellers, transfers"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Elders and long highway drives"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Pilgrim groups and wedding guests"],
          ],
          "Indicative rates. The written quote for your date is final."
        ),
        h3("Which car is right for you?"),
        p("Two or three adults with cabin bags are comfortable in a sedan. A family with large suitcases should ask for an SUV. The Innova Crysta is the easiest for grandparents and the most restful on the way to Delhi or Udaipur. Larger groups travel best together in a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi), which also saves arranging two parking spots in a crowded town."),
        h3("What can change the fare"),
        p("A daily kilometre minimum applies to most outstation hires, night driving may add a driver charge, and fair dates raise demand sharply. Ask for the minimum and the extra-kilometre rate in writing and compare totals."),
      ],
    },
    {
      heading: "Jaipur to Pushkar cab: fare, distance and time",
      blocks: [
        p("This is the ride most visitors ask about. Pushkar is about 150 km from Jaipur. The road is a good divided highway as far as Kishangarh and Ajmer, followed by the short climb over the hills, and the drive usually takes about three hours. City traffic leaving Jaipur can add to that."),
        p("A day return is possible if you start early: leave by seven, reach in time for the lake and Brahma temple, have lunch and be back in Jaipur by evening. Staying one night is calmer and lets you see the ghats at sunset and sunrise. A one-way cab from Jaipur to Pushkar normally includes part of the car's journey back, so look at the total amount."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Jaipur return, about 300 km", "₹3,300", "₹4,800", "₹6,000"]],
          KM_NOTE
        ),
        p("If you are landing at Jaipur airport, send your flight number. The driver follows the arrival time and meets you at the exit. Our [cab service in Jaipur](/popular-routes/cab-service-in-jaipur) page covers the city itself."),
      ],
    },
    {
      heading: "Ajmer to Pushkar taxi fare and station pickup",
      blocks: [
        p("Most trains stop at Ajmer Junction, about 15 km from Pushkar. The taxi ride across the Nag Pahar hills takes thirty to forty minutes on a winding road with good views. It is a short trip, so the fare is set as a local transfer with a minimum charge and not by distance alone."),
        p("Share your train number so the driver can follow a delayed arrival. Kishangarh airport, with limited flights, is roughly 45 km away. If you want to visit the Dargah before going to the lake, book it as one plan and mention how long you expect to spend there."),
        table(
          ["To Pushkar from", "Approximate distance", "Usual time"],
          [
            ["Ajmer Junction", "about 15 km", "30 to 40 minutes"],
            ["Kishangarh airport", "about 45 km", "1 hour to 1 hour 15 minutes"],
            ["Jaipur", "about 150 km", "about 3 hours"],
            ["Jaipur airport", "about 155 km", "3 to 3.5 hours"],
          ],
          "Approximate figures; fair days and road work change them."
        ),
        p("The city side of this route is described on our [cab service in Ajmer](/cab-service-in-ajmer) page."),
      ],
    },
    {
      heading: "Pushkar Lake and Brahma temple: how your cab fits in",
      blocks: [
        p("The lake is ringed by dozens of ghats and the town has grown around them. Cars are kept out of the inner lanes, so your driver drops you at a parking point and you walk from there. Agree a meeting time and place and save the driver's number."),
        p("At the ghats, take off your shoes well before the water and do not photograph people who are bathing. If someone offers to perform a prayer for you, ask the cost first, or say no politely. Brahma temple is one of very few major temples to the creator. It may close for a break in the middle of the day, and bags, phones and cameras are often restricted, so lock what you do not need in the car or use the official lockers."),
        p("Pushkar is a holy town where meat, eggs and alcohol are not served. Dress modestly, with shoulders and knees covered, in temples and on the ghats."),
      ],
    },
    {
      heading: "Temples and viewpoints beyond the bazaar",
      blocks: [
        p("Visitors with more than a few hours can see a side of Pushkar that day trips miss."),
        ol(
          "**Savitri temple** on a hill above town, reached by ropeway or a long flight of steps, with a wide view at sunrise or sunset.",
          "**Pap Mochani temple**, also associated with Gayatri, on another hillock.",
          "**Varaha temple**, one of the older shrines, dedicated to Vishnu's boar form.",
          "**Rangji temple**, noted for architecture in a South Indian style.",
          "**Atmateshwar temple**, a Shiva shrine with an underground chamber.",
          "**The sandy outskirts**, where local operators offer camel and cart rides."
        ),
        p("Your driver can wait at the base of the ropeway. Rides and tickets are paid to the operator, and it is sensible to agree the price and duration of a camel ride before getting on."),
      ],
    },
    {
      heading: "Rose fields, villages and food",
      blocks: [
        p("The fields around Pushkar are known for roses, which become rose water, incense and gulkand sold in the bazaar. Some farms welcome visitors in the flowering season, mostly in the cooler months. Ask locally before walking into any field."),
        p("For food, malpua is the sweet most people try, and the lakeside cafes serve a wide range of vegetarian dishes. Shoppers look for printed cloth, leather footwear, silver jewellery and musical instruments. Compare prices, and choose the shops yourself instead of being led to one."),
        p("A village drive makes a gentle half day. Fields, temples and small settlements lie within a short distance, and the pace is far slower than in the town. Tell us you want this, so that the driver's time is included."),
      ],
    },
    {
      heading: "Pushkar Camel Fair: travel tips",
      blocks: [
        p("The Pushkar Fair is held around the Kartik full moon, usually in October or November. Thousands of camels, horses and traders gather on the sands, with folk performances, competitions and a great number of pilgrims who bathe in the lake on the full moon day."),
        p("This is the hardest time to travel here and the most memorable. Police often restrict vehicles, parking is moved outside the town and the walk to the lake becomes longer. Rooms and cars are reserved far in advance. If you plan to visit, check the official dates for the year, book early, carry little and agree a clear meeting point with your driver, as phone networks can be slow in the crowd."),
        p("Staying in Ajmer and travelling in by day is one option, though queues on the hill road can be long near the main dates."),
      ],
    },
    {
      heading: "Outstation cabs from Pushkar: distance and fare table",
      blocks: [
        p("Pushkar sits well for onward travel across Rajasthan. Use these figures to budget before asking for a quote."),
        table(
          ["From Pushkar to", "One-way distance", "Usual time"],
          [
            ["Ajmer", "about 15 km", "30 to 40 minutes"],
            ["Jaipur", "about 150 km", "about 3 hours"],
            ["Jodhpur", "about 190 km", "3.5 to 4 hours"],
            ["Bikaner", "about 235 km", "4.5 to 5 hours"],
            ["Udaipur", "about 280 km", "5 to 6 hours"],
            ["Delhi", "about 415 km", "7 to 8 hours"],
          ],
          "Approximate road distances; the route chosen changes them."
        ),
        table(
          ["Round trip from Pushkar", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Jodhpur, about 380 km", "₹4,180", "₹6,080", "₹7,600"],
            ["Udaipur, about 560 km", "₹6,160", "₹8,960", "₹11,200"],
            ["Delhi, about 830 km", "₹9,130", "₹13,280", "₹16,600"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Delhi to Pushkar cab",
      blocks: [
        p("From Delhi the drive is about 415 km, through Jaipur and Ajmer, and normally takes seven to eight hours with a meal stop. Many families leave before dawn to avoid city traffic. It suits a two or three night break, and Jaipur makes an easy halt in either direction."),
        p("A round trip with one driver is usually simpler than booking two one-way cars. The [Delhi to Pushkar cab](/delhi-to-pushkar-cab-service) page lists that route in more detail."),
      ],
    },
    {
      heading: "One-day and two-day Pushkar plans",
      blocks: [
        h3("One day"),
        p("Arrive by mid morning. Walk to the lake and Brahma temple before the midday break, eat lunch, browse the bazaar and leave after a short ghat visit. Add the ropeway only if you start early."),
        h3("Two days"),
        p("Spend the first day on the lake, the main temples and sunset. On the second, take the ropeway to Savitri temple in the morning, drive out to the villages and continue to your next city after lunch, or return to Ajmer for an evening train."),
        p("Keeping the same car for both days means your luggage is looked after after checkout and you do not have to find transport for the last leg."),
      ],
    },
    {
      heading: "Families, elders and group pilgrims",
      blocks: [
        p("The lanes are uneven and busy, with cattle and two-wheelers passing close. Hold children's hands near the water, where steps can be slippery. For elderly relatives, ask the driver for the parking point nearest to the ghat you want and allow for rests."),
        p("For large groups, send one list with arrival times, the number of people who cannot walk far and the amount of luggage. One coordinator on your side and one point of contact on ours keeps messages from crossing. In winter, mornings are cold on the stone ghats, so pack a warm layer."),
      ],
    },
    {
      heading: "Best time to visit Pushkar",
      blocks: [
        p("October to March is pleasant and popular. April to June is very hot, so visit temples at opening and in the evening, and choose a car with strong rear air conditioning. July to September brings greener hills and a fuller lake, with occasional heavy showers."),
        p("Full moon days and festival weekends are crowded even outside the fair. If you prefer quiet ghats, come midweek and arrive early."),
      ],
    },
    {
      heading: "Pushkar weddings and event transport",
      blocks: [
        p("Pushkar has become a favourite for small destination weddings, with resorts set in the sandy country around the town. Those venues are often a few kilometres out, and there is little passing transport, so guest movement needs a plan of its own."),
        p("Guests tend to arrive through three doors: trains at Ajmer, flights at Jaipur or Kishangarh, and cars from Delhi. Send us one sheet with names of arrival points, times, the number of people and the venue. We can then group arrivals that fall close together into one vehicle and keep smaller cars for late or single travellers."),
        p("During the functions, decide whether cars should wait at the venue or return at set times. Waiting is convenient and costs more; fixed timings are cheaper but need guests to be punctual. A temple or lake visit for the whole family is best placed in the morning, when the ghats are cooler and quieter. For the winter wedding months, confirm vehicles as soon as your dates are fixed."),
      ],
    },
    {
      heading: "What to pack and check before you set out",
      blocks: [
        p("Pushkar is easy to enjoy if a few small things are sorted before the car leaves. The notes below come from the nature of the place: stone steps, strong sun for much of the year, cold winter mornings and long walks from the parking point."),
        ol(
          "Footwear that slips on and off easily for ghats and temples.",
          "Clothes that cover shoulders and knees.",
          "A head scarf or cap for the sun.",
          "Drinking water and any regular medicine.",
          "A small amount of cash for offerings, lockers and rides.",
          "Photo identity, which hotels ask for at check-in."
        ),
        p("Check your return train time before you leave for the lake, and allow for the hill road back to Ajmer. Ten spare minutes on paper can vanish behind a procession or a slow bus. When in doubt, ask the driver when you should be back at the car and follow that time."),
        p("Tell the driver about anyone who feels sick on winding roads, so that the climb is taken gently and there is a stop if needed."),
      ],
    },
    {
      heading: "Payments, plan changes and support",
      blocks: [
        p("Your booking is confirmed when the advance is paid and you have received the details. The balance is settled as written in your quote, by cash, UPI or card where offered. Keep that message until the trip is complete, since it is the record of what was agreed."),
        p("Trains run late, a ceremony takes longer or the family decides to add Ajmer on the way back. Tell us as soon as you know. A new stop or a longer wait changes the distance or time, and it is fairest to agree the revised figure before the car moves. Cancellation terms are stated at the time of booking."),
        p("If something is wrong during the ride, such as weak air conditioning or a mistake in the meeting point, call while the trip is on. It is much easier to put right the same day. After the journey, your honest feedback helps the next traveller and helps us choose drivers."),
        h3("Solo and women travellers"),
        p("Many people visit Pushkar alone. Share the car plate and driver's name with someone at home, sit where you are comfortable and travel in daylight where you can. You are free to ask the driver not to stop anywhere you did not request."),
      ],
    },
    {
      heading: "How to choose a cab service for Pushkar",
      blocks: [
        p("A very low price can grow with tolls, waiting and night charges. Settle these points with any company before you travel."),
        ol(
          "Is the full fare written down, including tolls, parking, allowance and tax?",
          "How much waiting time is included in Pushkar?",
          "Is there a minimum fare or kilometre limit?",
          "Will you get the driver's name, number and car plate in advance?",
          "Can you skip shops and tours you did not ask for?",
          "What are the advance and cancellation terms?"
        ),
        p("With Go India Cab you see the fare before the 15% advance, and you can call or message us on +91-9792-000-555 during the trip. Pay only to the official details given in your booking."),
      ],
    },
    {
      heading: "Booking your Pushkar taxi",
      blocks: [
        ol(
          "Enter pickup, drop, date and time in the search box, or send your plan on WhatsApp.",
          "Choose a sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Add your train or flight number and every stop.",
          "Read the written fare and what it includes.",
          "Pay the advance to confirm and receive your driver's details."
        ),
        p("If your plan is still loose, tell us where you start, how long you have and whether the temples or the drive matter more. We suggest a timing and a vehicle, and you decide after seeing the price."),
      ],
    },
  ],
  faqs: [
    { question: "How much is a Jaipur to Pushkar taxi fare?", answer: "The kilometre charge for a return of about 300 km is roughly ₹3,300 by sedan, ₹4,800 by SUV and ₹6,000 by Innova Crysta. One-way fare, tolls and driver allowance are confirmed in your written quote." },
    { question: "How long does it take from Jaipur to Pushkar by cab?", answer: "It takes about three hours for roughly 150 km, plus any time lost leaving Jaipur." },
    { question: "What is the distance from Ajmer to Pushkar by taxi?", answer: "About 15 km, which takes thirty to forty minutes over the hill road." },
    { question: "Can a taxi drop me at Pushkar Lake?", answer: "Cars are kept out of the inner lanes. The driver drops you at the nearest parking point and you walk the rest." },
    { question: "Is one day enough for Pushkar?", answer: "One day covers the lake, Brahma temple and bazaar. Stay a night if you want Savitri temple, sunset and the villages." },
    { question: "How much does a taxi in Pushkar cost per km?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Short trips carry a minimum fare." },
    { question: "Should I book early for the Pushkar Fair?", answer: "Yes, cars and rooms fill weeks ahead. Confirm the fair dates for the year and book as soon as your plan is fixed." },
    { question: "Is there an airport in Pushkar?", answer: "No. Kishangarh airport is about 45 km away with limited flights, and Jaipur airport about 155 km." },
    { question: "Can the cab wait while we visit the temples?", answer: "Yes, book a return or half-day hire and the waiting time is included as stated in your quote." },
    { question: "Can I travel from Delhi to Pushkar by cab?", answer: "Yes, it is about 415 km and takes seven to eight hours. A round trip with one driver is the simplest option." },
  ],
}
