import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const tour = (file: string, width: number, height: number, caption: string, alt: string): GuestPhoto => ({ src: `/tour-photos/${file}.jpg`, width, height, caption, alt })

const COVER = tour("jodhpur-mehrangarh-and-umaid-bhawan-at-dusk", 1161, 775, "Mehrangarh Fort and Umaid Bhawan at dusk", "Mehrangarh Fort and Umaid Bhawan Palace above Jodhpur at dusk")

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."

export const JODHPUR: CityPageData = {
  path: "/cab-service-in-jodhpur",
  name: "Jodhpur",
  state: "Rajasthan",
  metaTitle: "Jodhpur Taxi Service: SUV Cab at ₹16/km",
  metaDescription:
    "Jodhpur cab with driver, SUV at ₹16/km. Mehrangarh and Blue City sightseeing, airport and station pickup, Jaisalmer and Udaipur trips. Call 9792-000-555.",
  keywords: [
    "cab service in jodhpur",
    "taxi service in jodhpur",
    "jodhpur taxi",
    "cab in jodhpur",
    "taxi in jodhpur",
    "jodhpur taxi booking",
    "jodhpur taxi rates",
    "best taxi service in jodhpur",
    "best cab service in jodhpur",
    "taxi service in jodhpur for outstation",
    "cheapest taxi service in jodhpur",
    "cab hire in jodhpur",
    "jaisalmer to jodhpur cab",
  ],
  h1: "Book a Jodhpur Taxi for Blue City Sightseeing",
  h1Tagline: "Airport, Sightseeing and Outstation Taxi",
  intro:
    "Jodhpur sits where the Thar begins. A huge sandstone fort looks down on a tangle of blue houses, a clock tower holds the middle of the bazaar, and long straight highways run out towards Jaisalmer, Bikaner and Udaipur. This page explains how cab service in Jodhpur works: per-km rates, the vehicles, airport and station pickups, a sightseeing plan, desert day trips and outstation fares, with plain answers to what travellers ask before booking.",
  quick: {
    q: "What are the taxi rates in Jodhpur?",
    a: "Jodhpur taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. The final amount depends on the route, date and daily minimum, and tolls, parking, driver allowance and state charges are shown in your written quote before the advance.",
  },
  hero: COVER,
  photos: {
    0: CUST.welcomeSign,
    13: tour("jodhpur-mehrangarh-cannon-over-the-blue-city", 1024, 683, "A cannon on the ramparts above the old city", "Old cannon on the walls of Mehrangarh Fort looking over the blue houses of Jodhpur"),
    5: tour("jodhpur-blue-lane-seen-from-above", 800, 533, "A blue lane seen from above", "Looking down on a narrow lane between blue painted houses in Jodhpur"),
    9: CUST.besideCar,
    12: CP.tempoLed,
    4: tour("mehrangarh-fort-phool-mahal-jodhpur", 864, 576, "Phool Mahal inside Mehrangarh Fort", "Gilded ceiling and arches of Phool Mahal inside Mehrangarh Fort, Jodhpur"),
  },
  layout: "route",
  route: {
    badge: "Go India Cab – Jodhpur",
    cover: { src: COVER.src, alt: COVER.alt },
    newFleet: true,
    moreHref: "/delhi-to-jodhpur-cab-service",
    moreLabel: "Delhi to Jodhpur cab",
    ctaLabel: "Get Jodhpur Cab Fare",
  },
  offers: ["Jodhpur airport transfer", "Railway station transfer", "Jodhpur sightseeing cab", "Outstation taxi from Jodhpur"],
  related: [
    { label: "Delhi to Jodhpur cab", href: "/delhi-to-jodhpur-cab-service", note: "one-way and round-trip from Delhi" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "lakes and palaces, about 250 km away" },
    { label: "Cab service in Jaisalmer", href: "/cab-service-in-jaisalmer", note: "the desert, about 285 km away" },
    { label: "Cab service in Ajmer", href: "/cab-service-in-ajmer", note: "the Dargah and Pushkar, about 205 km away" },
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "the Pink City, about 335 km away" },
    { label: "Delhi to Pushkar cab", href: "/delhi-to-pushkar-cab-service", note: "lake town and Brahma temple" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "the Gujarat side of the route" },
  ],
  sections: [
    {
      heading: "Taxi service in Jodhpur: which trip do you need?",
      blocks: [
        p("People searching for a cab in Jodhpur are rarely all after the same thing. One has landed at the airport with a child and four bags. Another stepped off an overnight train and wants a wash before the fort opens. A third is halfway through a Rajasthan circuit and needs to reach Jaisalmer by evening. Tell us which of these you are, and the car, the timing and the price become much easier to get right."),
        ol(
          "**Airport transfer.** Between Jodhpur airport and your hotel or haveli.",
          "**Railway station transfer.** From Jodhpur Junction or Raika Bagh, including early and late trains.",
          "**Sightseeing cab.** A half day or full day covering Mehrangarh, Jaswant Thada, Umaid Bhawan and Mandore.",
          "**Desert and village trip.** Osian, the Bishnoi villages or Khimsar and back.",
          "**Outstation taxi.** Jaisalmer, Udaipur, Jaipur, Bikaner, Pushkar, Mount Abu and Ahmedabad.",
          "**Group and wedding cars.** Several vehicles or a Tempo Traveller running to your function timings."
        ),
        p("Go India Cab books a vehicle with a driver. Monument tickets, guides, camel rides, desert camps and hotels are separate, so you can pick them to your own taste and budget."),
      ],
    },
    {
      heading: "Jodhpur taxi rates and vehicle list",
      blocks: [
        p("These indicative per-km rates match what we publish for our other North India routes. Choose by luggage and hours on the road as much as by seat count, because a desert highway feels very long in a crowded back seat."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Solo travellers, couples, transfers"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with suitcases"],
            ["Innova Crysta", "6 to 7", "₹20", "Long highway days, elders"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Tour groups and wedding guests"],
          ],
          "Indicative rates. The written quote for your date is final."
        ),
        h3("Sedan, Ertiga or Innova Crysta?"),
        p("Two people with a suitcase each will be comfortable in a sedan, even on the way to Jaisalmer. A family of four with large bags should think about an SUV, since the boot of a sedan fills quickly. The Innova Crysta earns its higher rate on journeys of five hours or more: seats are firmer, legroom is better and grandparents can get in and out without bending low. Groups of nine or more usually do better in one [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) than in a convoy."),
        h3("What moves the price"),
        p("Distance is only the start. Outstation hire normally has a daily minimum number of kilometres, night driving may add a driver charge, and peak dates between October and February can push rates up. Ask for the minimum in writing, and compare two quotes on the total amount rather than the headline per-km figure."),
      ],
    },
    {
      heading: "Jodhpur airport taxi and railway station pickup",
      blocks: [
        p("Jodhpur is one of the easier Indian cities to arrive in because the airport is close to the centre, only about 5 to 6 km from the Clock Tower. The drive usually takes 15 to 30 minutes. The slow part is often the last few hundred metres, where old-city lanes are too narrow for a car."),
        p("If your haveli or guesthouse is inside the walled city, ask the property which gate or corner a car can reach, and pass that on to us. Many stays send someone with a small vehicle to the meeting point. Share your flight or train number as well, so the driver follows the actual arrival and not only the printed time."),
        table(
          ["Pickup to drop", "Approximate distance", "Usual time"],
          [
            ["Airport to Clock Tower area", "about 6 km", "15 to 30 minutes"],
            ["Jodhpur Junction to Clock Tower", "about 3 km", "10 to 20 minutes"],
            ["Airport to Umaid Bhawan Palace", "about 4 km", "10 to 20 minutes"],
            ["Airport to Mandore side hotels", "about 14 km", "30 to 45 minutes"],
          ],
          "Approximate figures; bazaar traffic and wedding season change them."
        ),
        p("Short transfers are priced as a local trip with a minimum fare, not simply by multiplying a few kilometres by the per-km rate. You will see that figure before you confirm."),
      ],
    },
    {
      heading: "Jodhpur sightseeing cab: a full day done in the right order",
      blocks: [
        p("The sights of Jodhpur are close together, so a single well-planned day covers the main ones without rushing. The trick is to climb while it is cool and save the bazaar for the evening."),
        ol(
          "**Early morning:** Mehrangarh Fort at opening time, with the city still in soft light.",
          "**Mid morning:** Jaswant Thada, the white marble memorial a short drive below the fort.",
          "**Late morning:** Rao Jodha Desert Rock Park, if you enjoy a rocky walk.",
          "**Lunch:** back near the old city or a rooftop with a fort view.",
          "**Afternoon:** Umaid Bhawan Palace museum, then Mandore Gardens to the north.",
          "**Evening:** Toorji ka Jhalra stepwell, the Clock Tower and Sardar Market on foot."
        ),
        p("Cars cannot enter the market lanes, so your driver drops you at the nearest point and agrees a time and place to meet. Save the number and the car plate before you walk in; the lanes look alike after dark. Entry tickets and camera charges are paid by you at each monument, and timings can change on holidays, so check them for your date."),
      ],
    },
    {
      heading: "Mehrangarh Fort by taxi: what to know before you go",
      blocks: [
        p("Mehrangarh rises about 120 metres above the city and is the reason many people come. A cab takes you up to the main entrance, which saves a steep climb from the old town. Plan at least two to three hours inside for the courtyards, the museum galleries and the ramparts."),
        p("The paving is uneven and there are many steps, though a lift serves part of the route for a small fee when it is running. Wear shoes with grip, carry water and, between April and June, a hat. If someone in your group cannot walk far, tell the driver so they can wait at the closest permitted spot and not at the far end of the parking area."),
        p("Jaswant Thada lies on the way down and takes about half an hour. The view of the fort from its garden is one of the best in the city, and it is a quiet place to sit before the afternoon."),
      ],
    },
    {
      heading: "Two days in Jodhpur: the Blue City and the villages",
      blocks: [
        p("With a second day you can leave the walls behind. Keep day one for the fort and the old city, and give day two to the countryside, where the landscape that shaped Marwar is easiest to understand."),
        h3("Bishnoi village drive"),
        p("South of the city, Bishnoi villages are known for protecting trees and wildlife. Blackbuck, chinkara and peacocks are often seen from the road. Visits usually include a potter or weaver in villages such as Salawas. Village tracks may need a local jeep for part of the way; if you book such a tour separately, our car can take you to its starting point."),
        h3("Mandore and Kaylana"),
        p("For a gentler second day, pair Mandore, the old Marwar capital with its carved cenotaphs, with an evening at Kaylana Lake on the western side. Both are short drives, so this suits a morning with a late start or a day before an evening train."),
      ],
    },
    {
      heading: "Jodhpur to Osian day trip by cab",
      blocks: [
        p("Osian is about 65 km north of Jodhpur, roughly an hour and a half by road. It combines very old carved temples, including the Sachiya Mata temple and a Mahavira Jain temple, with the first proper stretch of sand dunes within easy reach of the city."),
        p("Leave after lunch if you want the dunes at sunset. See the temples first, then take a camel or jeep ride as the light softens, and drive back after dark. Those rides are run by local operators and are not part of the cab fare. Agree the price with them before you climb on."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Osian return, about 130 km", "₹1,430", "₹2,080", "₹2,600"],
            ["Ranakpur return, about 350 km", "₹3,850", "₹5,600", "₹7,000"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Jodhpur to Jaisalmer taxi",
      blocks: [
        p("Jaisalmer is the journey most often added to a Jodhpur stay. It is about 285 km and normally takes four and a half to five and a half hours on a good, open highway through Pokaran. Many travellers leave after breakfast, stop for lunch halfway and reach the golden fort by mid afternoon."),
        p("If you are going on to a desert camp at Sam or Khuri, say so while booking. Those lie beyond Jaisalmer town and add distance to the trip. For a two or three day plan, a round trip with the same car usually works well: one day out, one day for the fort, havelis and dunes, and one day back."),
        h3("Jaisalmer to Jodhpur cab"),
        p("The reverse run suits travellers who fly out of Jodhpur. Allow a wide margin before your flight, because a slow truck queue or a long lunch can easily cost an hour. A one-way drop normally includes part of the car's return journey, so compare the total amount."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Jaisalmer return, about 570 km", "₹6,270", "₹9,120", "₹11,400"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Jodhpur to Udaipur via Ranakpur",
      blocks: [
        p("This is one of the most rewarding road days in Rajasthan. The direct distance is about 250 km, and the route through Ranakpur takes you into the Aravalli hills past one of the finest Jain temples in India."),
        p("Start early and reach Ranakpur around noon, when visitors who are not Jain are usually admitted. Dress with shoulders and knees covered and leave leather items in the car. With the temple visit, expect the whole day to run seven to eight hours. Kumbhalgarh fort can be added, though that makes a long day with little time at either place. Once you arrive, our [cab service in Udaipur](/cab-service-in-udaipur) page covers the lakes and day trips there."),
      ],
    },
    {
      heading: "Outstation cabs from Jodhpur: distance and fare table",
      blocks: [
        p("A taxi service in Jodhpur for outstation travel can run one way or as a round trip. The figures below help you budget before you ask for a quote."),
        table(
          ["From Jodhpur to", "One-way distance", "Usual time"],
          [
            ["Pushkar", "about 190 km", "3.5 to 4 hours"],
            ["Ajmer", "about 205 km", "3.5 to 4.5 hours"],
            ["Bikaner", "about 250 km", "4.5 to 5 hours"],
            ["Udaipur", "about 250 km", "4.5 to 6 hours"],
            ["Mount Abu", "about 265 km", "5 to 6 hours"],
            ["Jaisalmer", "about 285 km", "4.5 to 5.5 hours"],
            ["Jaipur", "about 335 km", "5.5 to 6.5 hours"],
            ["Ahmedabad", "about 455 km", "7.5 to 9 hours"],
            ["Delhi", "about 600 km", "10 to 12 hours"],
          ],
          "Approximate road distances; the route chosen changes them."
        ),
        table(
          ["Round trip from Jodhpur", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Pushkar, about 380 km", "₹4,180", "₹6,080", "₹7,600"],
            ["Udaipur, about 500 km", "₹5,500", "₹8,000", "₹10,000"],
            ["Bikaner, about 500 km", "₹5,500", "₹8,000", "₹10,000"],
            ["Mount Abu, about 530 km", "₹5,830", "₹8,480", "₹10,600"],
            ["Jaipur, about 670 km", "₹7,370", "₹10,720", "₹13,400"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "One-way, round trip or local hire: how to choose",
      blocks: [
        p("The cheapest taxi service in Jodhpur on paper is not always the cheapest trip. What saves money is booking the type of hire that matches your plan."),
        ol(
          "**Local hire** for a day in the city, priced by hours and kilometres.",
          "**Round trip** when you return to Jodhpur, whether the same day or three days later.",
          "**One-way drop** when your journey carries on to another city or airport.",
          "**Multi-day tour** when several cities are linked, with one car and driver throughout."
        ),
        p("For a circuit such as Jaipur, Jodhpur, Jaisalmer and Udaipur, a single multi-day booking is simpler than four separate cabs. You keep your bags in one boot, the driver knows your pace and the total is agreed at the start. Travellers who begin in the capital can see the [Delhi to Jodhpur cab](/delhi-to-jodhpur-cab-service) page for that first leg."),
      ],
    },
    {
      heading: "Highway driving in Marwar: comfort and safety",
      blocks: [
        p("Roads west of Jodhpur are long, straight and fairly empty, which sounds easy and can be tiring. Plan a short stop every two to three hours. Food stops are spaced further apart than in busier parts of India, so carry water and something light to eat."),
        p("Cattle, goats and camels cross without warning, especially near dusk, so a sensible driver eases off after sunset. In winter, morning haze can slow the first hour. We suggest finishing long drives by early evening where the plan allows, and not asking the driver to push on late into the night."),
        p("Tell the driver if anyone is prone to travel sickness, needs a toilet break more often or wants the air conditioning set differently. These are small requests that make a six-hour day much better."),
      ],
    },
    {
      heading: "Wedding and group travel in Jodhpur",
      blocks: [
        p("Jodhpur's palaces and forts draw large weddings, and moving guests is a job of its own. Flights come in at different hours, venues may be well outside town and functions often end late."),
        p("Send one sheet with arrival times, hotel names and the function schedule. We suggest sedans for quick airport runs, Innova Crystas for elders and close family, and Tempo Travellers for larger groups. Name one coordinator on your side so changes reach us from a single phone. For the October to February season, confirm vehicles as early as you can."),
      ],
    },
    {
      heading: "Best time to visit Jodhpur by road",
      blocks: [
        p("October to March brings clear skies and comfortable days, and it is also the busiest and priciest stretch. Desert evenings turn cold in December and January, so pack a warm layer for dune visits."),
        p("April to June is very hot, often well above 40 degrees. Sightsee before eleven and again after five, and choose a vehicle with strong rear cooling. July to September is warm and occasionally rainy; the countryside turns green and crowds are thinner. The Rajasthan International Folk Festival, usually held around the October full moon at Mehrangarh, fills hotels and cars quickly, so check the dates for your year."),
      ],
    },
    {
      heading: "Khimsar, Nagaur and Jawai: longer day trips",
      blocks: [
        p("Once the classic sights are done, three places give a different side of western Rajasthan. Each is a long day, so it is worth choosing one rather than trying to string them together."),
        h3("Khimsar"),
        p("Khimsar is about 100 km north of Jodhpur, a drive of around two hours. It is known for its old fort, now run as a heritage hotel, and for a cluster of sand dunes near the village. It suits travellers who want a quiet desert afternoon without going all the way to Jaisalmer. Dune rides are booked locally."),
        h3("Nagaur"),
        p("Nagaur, about 135 km away, has a restored fort with gardens and old water channels, and far fewer visitors than the big names. The town is also known for its large cattle fair, usually held early in the year. If your visit falls in fair week, book the car early and expect slow traffic on the approach."),
        h3("Jawai"),
        p("The Jawai hills, roughly 165 km to the south, are known for granite outcrops where leopards are sometimes seen, and for birds around the reservoir. Wildlife drives use local jeeps and sighting is never guaranteed. Many guests stay a night, and the same car can then continue to Udaipur or Mount Abu in the morning."),
        p("For any of these, leave by eight, carry water and agree the return time with your driver before you set out. A long day is priced on the actual route, so send the names of all your stops together."),
      ],
    },
    {
      heading: "Shopping and food stops with your Jodhpur cab",
      blocks: [
        p("A car is useful for more than monuments. Jodhpur is a good place to buy textiles, leather footwear, spices and carved furniture, and the makers are spread around the city. Sardar Market near the Clock Tower is best on foot. Furniture and handicraft warehouses lie further out, mostly along the main roads, and are much easier to reach by cab."),
        p("For food, travellers often ask for mirchi vada, mawa kachori and makhaniya lassi, all found around the old market. Highway dhabas on the Jaisalmer and Udaipur roads serve simple, fresh meals, and your driver will usually know a clean one with toilets."),
        p("Please decide your own shops. Ask the driver to take you where you want to go, compare prices before you buy and keep receipts for anything being shipped. If you have a list, add it to the booking message so that the time and waiting are planned from the start."),
        h3("A simple packing list for the car"),
        ol(
          "Water for everyone, more in summer.",
          "A hat or scarf and sun cream for forts and dunes.",
          "A warm layer for winter evenings in the desert.",
          "Some cash for tickets, rides and small stalls.",
          "Your booking message with the driver's number saved on your phone."
        ),
      ],
    },
    {
      heading: "How to pick the best taxi service in Jodhpur",
      blocks: [
        p("Reviews help, but a few direct questions tell you more. The best cab service in Jodhpur for your trip is the one that answers them clearly and in writing."),
        ol(
          "Is every charge listed, including tolls, parking, driver allowance and state tax?",
          "What is the daily kilometre minimum and the extra-kilometre rate?",
          "Will you get the driver's name, mobile number and car plate before pickup?",
          "Is the car registered for commercial use with working air conditioning?",
          "How are flight or train delays handled?",
          "What advance is taken and what are the cancellation terms?"
        ),
        p("With Go India Cab the fare comes to you before the 15% advance, and you can call or message us on +91-9792-000-555 while you travel. Pay only to the official details given with your booking."),
      ],
    },
    {
      heading: "Jodhpur taxi booking: how it works",
      blocks: [
        ol(
          "Enter pickup, drop, date and time in the search box, or send your plan on WhatsApp.",
          "Pick a sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Add your flight or train number and list every stop.",
          "Read the written fare and what it includes.",
          "Pay the advance to confirm and receive your driver's details before the ride."
        ),
        p("Not sure of the order of places? Send the dates, the number of travellers and what you most want to see. We can suggest a route and a vehicle, and you decide after seeing the fare. Cab hire in Jodhpur for a single transfer and for a week-long desert circuit starts the same way, with a clear message about where you are and where you want to be."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a taxi in Jodhpur cost per km?", answer: "Indicative rates are ₹11 per km for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Your written quote for the route and date is final." },
    { question: "How far is Jodhpur airport from the old city?", answer: "The airport is about 5 to 6 km from the Clock Tower, and the drive normally takes 15 to 30 minutes." },
    { question: "Can I see Jodhpur in one day by cab?", answer: "Yes, one full day covers Mehrangarh Fort, Jaswant Thada, Umaid Bhawan, Mandore and the Clock Tower market if you start early." },
    { question: "What is the taxi fare from Jodhpur to Jaisalmer?", answer: "The kilometre charge for a round trip of about 570 km is roughly ₹6,270 by sedan, ₹9,120 by SUV and ₹11,400 by Innova Crysta. Ask for a written quote for a one-way drop, along with tolls and driver allowance." },
    { question: "How long is the drive from Jodhpur to Udaipur?", answer: "It is about 250 km and takes four and a half to six hours without long stops. Allow seven to eight hours if you visit Ranakpur on the way." },
    { question: "Can a cab drop me inside the walled city?", answer: "A car can reach many points but not the narrowest lanes. Ask your hotel for the closest corner a car can use and share it when booking." },
    { question: "Is Osian possible as a half-day trip?", answer: "Yes, Osian is about 65 km away, and an afternoon is enough for the temples and a sunset on the dunes." },
    { question: "Which vehicle is best for a long desert drive?", answer: "An Innova Crysta is the most comfortable choice for families or older travellers on drives of five hours or more. A sedan is fine for two people with light luggage." },
    { question: "Are tolls and parking included in the fare?", answer: "Your written quote states what is included and what is extra. Confirm tolls, parking, driver allowance and state tax before paying." },
    { question: "How early should I book a cab in Jodhpur?", answer: "A few days ahead is enough in quiet months. For October to February, weddings and festival dates, book several weeks ahead." },
    { question: "Can one driver stay with us across Rajasthan?", answer: "Yes, a multi-day booking normally keeps the same car and driver for the whole route. List every city when you book." },
  ],
}
