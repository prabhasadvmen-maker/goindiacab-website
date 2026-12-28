import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily or local minimum are confirmed in your written quote."
const HEAD = ["Trip", "Sedan", "SUV", "Innova Crysta"]

export const SOMNATH: CityPageData = {
  path: "/cab-service-in-somnath",
  name: "Somnath",
  state: "Gujarat",
  metaTitle: "Taxi Service in Somnath: Darshan Cab ₹11/km",
  metaDescription:
    "Cab service in Somnath from ₹11/km sedan, ₹16 SUV, ₹20 Innova Crysta. Veraval station pickup, temple darshan, Gir, Diu and Dwarka taxi. Call 9792-000-555.",
  keywords: [
    "taxi service in somnath",
    "cab service in somnath",
    "taxi in somnath",
    "taxi service somnath",
    "car booking in somnath",
    "car on rent in somnath",
    "somnath to dwarka taxi",
    "somnath to sasan gir taxi",
    "somnath to diu cab",
    "veraval station to somnath taxi",
  ],
  heroHeading: "Cab Service in Somnath: Dwarka, Sasan Gir & Diu Taxi",
  h1: "Somnath Taxi Service for Darshan, Gir and Dwarka",
  h1Tagline: "Local, Station, Airport and Pilgrimage Taxi Booking",
  intro:
    "Somnath draws pilgrims to the edge of the Arabian Sea, where the first of the twelve jyotirlingas stands. Most visitors arrive by train at Veraval or by road from Rajkot and Dwarka, and many continue to Gir or Diu. This page explains taxi service in Somnath in detail: per-km rates, vehicles, station and airport pickups, local darshan rounds, the drives to Dwarka, Sasan Gir, Diu and Junagadh, outstation fares and the questions pilgrims ask before booking.",
  quick: {
    q: "How much does a taxi service in Somnath cost?",
    a: "Somnath taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Short local rides carry a minimum fare and tours a daily minimum. Tolls, parking and driver allowance are written in your quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.besideCar,
  photos: { 2: CUST.welcomeSign, 9: CP.innova, 17: CUST.innovaGuests, 25: CP.tempoLed, 33: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Somnath",
    cover: { src: CUST.besideCar.src, alt: CUST.besideCar.alt, position: "50% 45%" },
    newFleet: true,
    moreHref: "/cab-service-in-rajkot",
    moreLabel: "Rajkot cab service",
    ctaLabel: "Get Somnath Cab Fare",
  },
  offers: ["Somnath darshan taxi", "Somnath to Dwarka cab", "Somnath to Sasan Gir and Diu", "Veraval station pickup"],
  related: [
    { label: "Cab service in Porbandar", href: "/cab-service-in-porbandar", note: "Kirti Mandir and coast road taxi" },
    { label: "Cab service in Junagadh", href: "/cab-service-in-junagadh", note: "Girnar and Gir taxi" },
    { label: "Cab service in Bhavnagar", href: "/cab-service-in-bhavnagar", note: "Palitana and Alang taxi" },
    { label: "Cab service in Dwarka", href: "/cab-service-in-dwarka", note: "about 235 km away" },
    { label: "Cab service in Jamnagar", href: "/cab-service-in-jamnagar", note: "airport and refinery taxi" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "about 195 km away" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 410 km away" },
    { label: "Cab service in Bhuj", href: "/cab-service-in-bhuj", note: "White Rann taxi" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "Baroda taxi" },
    { label: "Cab service in Dwarka", href: "/cab-service-in-dwarka", note: "Gujarat temple taxi" },
  ],
  sections: [
    {
      heading: "Cab service in Somnath: what pilgrims book",
      blocks: [
        p("A visit to Somnath is rarely just one temple. Travellers arrive with luggage, want darshan, look at the sacred places around Prabhas Patan and then move on. The usual kinds of hire cover each of these."),
        ol(
          "**Station pickup and drop** at Veraval or Somnath.",
          "**Local darshan round** of the temples and tirthas.",
          "**Airport transfer** from Keshod, Diu or Rajkot.",
          "**Day trip** to Sasan Gir, Diu or Junagadh.",
          "**One-way cab** to Dwarka, Rajkot or Ahmedabad.",
          "**Multi day yatra** across Saurashtra."
        ),
        p("Go India Cab provides the car and driver. Temple services, safari permits, ferry or boat rides and rooms are arranged separately."),
      ],
    },
    {
      heading: "Somnath taxi rates and vehicles",
      blocks: [
        p("The indicative per-km rates below help you plan. The written quote for your date and route is the amount that applies."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Suited to"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples and station runs"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Elders and long yatras"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Pilgrim groups"],
          ],
          "Indicative rates. Extras are listed in the quote."
        ),
        h3("Choosing a car for a yatra"),
        p("For two or three pilgrims on a short stay, a sedan is enough. A family going on to Dwarka with bags is better in an SUV. When elders travel over several days, the Innova Crysta is easier to get into and kinder on the back. Groups from the same village or society usually take a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      heading: "Veraval station to Somnath taxi",
      blocks: [
        p("Veraval is the main railway junction for the temple, about 7 km away, while Somnath's own station handles fewer trains. Check your ticket and name the station correctly."),
        p("Send the train and coach number. Overnight trains arrive early, so ask the driver to take you first to your hotel or a freshening point before darshan. Short transfers are charged as a minimum fare, not by the kilometre."),
      ],
    },
    {
      heading: "Airport transfers: Keshod, Diu and Rajkot",
      blocks: [
        p("Keshod is the closest airfield, around 50 km away, with limited flights. Diu is about 85 km, and Rajkot International Airport at Hirasar, with more connections, is over 220 km."),
        p("Schedules at the smaller airports change through the year, so confirm your flight a day ahead and share the number with us. For Rajkot departures, leave a full half day margin after your darshan."),
        table(HEAD, [["Keshod airport return, about 100 km", "₹1,100", "₹1,600", "₹2,000"]], KM_NOTE),
      ],
    },
    {
      heading: "Somnath temple darshan by cab",
      blocks: [
        p("The present temple rises right beside the sea, with a long history of destruction and rebuilding behind it. Aarti is performed several times a day and the evening one is especially moving."),
        p("Vehicles stop at designated parking, from where you walk. Phones, cameras, bags and leather items are restricted inside, so decide what stays in the car. Check current darshan and aarti timings before you travel, since they change on festival days."),
      ],
    },
    {
      heading: "Evening light and sound show",
      blocks: [
        p("A show in the temple grounds tells the story of Somnath in the evening, when weather allows. It is popular with families and pilgrims who have a night to spare."),
        p("Confirm that it is running on your date, buy tickets at the official counter and tell the driver when to meet you. If you must catch a night train from Veraval, check that the timing leaves a margin."),
      ],
    },
    {
      heading: "Local sightseeing around Prabhas Patan",
      blocks: [
        p("Several places connected with scripture and legend lie within a few kilometres of the temple."),
        ol(
          "**Bhalka Tirth**, linked with the last moments of Lord Krishna.",
          "**Dehotsarg** on the bank of the Hiran river.",
          "**Triveni Sangam**, where three rivers meet the sea.",
          "**Gita Mandir** nearby.",
          "**Surya Mandir** ruins and old shrines.",
          "**Somnath beach** for a short walk."
        ),
        p("A half day hire covers these comfortably. The sea here is rough and bathing at the beach can be unsafe, so follow the warnings."),
      ],
    },
    {
      heading: "Somnath to Dwarka taxi",
      blocks: [
        p("Dwarka is about 235 km up the coast, usually four and a half to five and a half hours. The road passes Madhavpur beach and Porbandar, making it one of the pleasant drives of Gujarat."),
        p("Start in the morning to reach for evening darshan. A one-way fare suits those who will leave Dwarka by train, and it is priced differently from a return, so ask for it by name."),
        table(HEAD, [["Dwarka return, about 470 km", "₹5,170", "₹7,520", "₹9,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Porbandar and Madhavpur on the way",
      blocks: [
        p("Porbandar, about 130 km from Somnath, has Kirti Mandir beside the house where Mahatma Gandhi was born, and the Sudama temple. Madhavpur offers a long open beach and a temple associated with Krishna's wedding."),
        p("Both make natural halts on the Dwarka road. Tell us beforehand so that waiting time is allowed for."),
        table(HEAD, [["Porbandar return, about 260 km", "₹2,860", "₹4,160", "₹5,200"]], KM_NOTE),
      ],
    },
    {
      heading: "Somnath to Sasan Gir taxi",
      blocks: [
        p("Sasan Gir, the home of the Asiatic lion, is around 45 km inland. It is the closest wild escape from the temple town and can be done in half a day or overnight."),
        p("Safaris operate only in authorised vehicles with permits booked in advance, and most close during the monsoon. Your cab drops you at the reception point and waits. Book the permit first, then the car around your slot."),
        table(HEAD, [["Sasan Gir return, about 90 km", "₹990", "₹1,440", "₹1,800"]], KM_NOTE),
      ],
    },
    {
      heading: "Somnath to Diu cab",
      blocks: [
        p("Diu, about 85 km along the coast, has a Portuguese fort, old churches, the Gangeshwar temple in the rocks and quiet beaches. It suits a day trip or a night's rest after a busy yatra."),
        p("Liquor rules differ between Diu and Gujarat. Carrying alcohol back is an offence and it is not permitted in the car."),
        table(HEAD, [["Diu return, about 170 km", "₹1,870", "₹2,720", "₹3,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Junagadh and Girnar from Somnath",
      blocks: [
        p("Junagadh, about 95 km north, sits below Mount Girnar. Uparkot fort, the Mahabat Maqbara and the temples at the foot of the hill fill a day."),
        p("Climbing Girnar is a serious effort of thousands of steps; a ropeway covers part of the way when it operates. Do not promise it to elders without checking its status."),
        table(HEAD, [["Junagadh return, about 190 km", "₹2,090", "₹3,040", "₹3,800"]], KM_NOTE),
      ],
    },
    {
      heading: "Somnath to Rajkot and Ahmedabad",
      blocks: [
        p("Rajkot is about 195 km and Ahmedabad about 410 km from Somnath. Pilgrims use these runs to catch flights and long distance trains."),
        p("See our [Rajkot cab service](/cab-service-in-rajkot) and [Ahmedabad cab service](/cab-service-in-ahmedabad) pages for the city side."),
        table(
          HEAD,
          [
            ["Rajkot return, about 390 km", "₹4,290", "₹6,240", "₹7,800"],
            ["Ahmedabad return, about 820 km", "₹9,020", "₹13,120", "₹16,400"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "A one day plan in Somnath",
      blocks: [
        h3("Morning"),
        p("Arrive at Veraval, freshen up and take darshan before the day grows warm."),
        h3("Midday"),
        p("Bhalka Tirth, Dehotsarg and Triveni Sangam, followed by lunch and rest."),
        h3("Evening"),
        p("Return to the temple for the aarti and the show, then the station or your hotel."),
      ],
    },
    {
      heading: "Somnath, Gir and Diu in two or three days",
      blocks: [
        p("A relaxed circuit pairs faith with nature and sea. Spend the first day at Somnath, the second at Sasan Gir with a safari and a night nearby, and the third driving to Diu."),
        p("Add Dwarka if your pilgrimage calls for both shrines, which needs one more day. Share your night halts so the daily minimum and driver allowance are quoted from the start."),
      ],
    },
    {
      heading: "Somnath and Dwarka yatra",
      blocks: [
        p("Many families travel to both shrines in one journey. From Rajkot the loop through Dwarka, Porbandar and Somnath is roughly 650 km, usually done in two or three days."),
        p("Pilgrims already at Somnath can reverse it, finishing at Dwarka, Rajkot or Ahmedabad. Fix darshan timings first and let the drive fit around them."),
      ],
    },
    {
      heading: "Distances from Somnath at a glance",
      blocks: [
        table(
          ["From Somnath to", "One-way distance", "Usual time"],
          [
            ["Veraval station", "about 7 km", "20 minutes"],
            ["Sasan Gir", "about 45 km", "1 to 1.5 hours"],
            ["Keshod", "about 50 km", "1 hour"],
            ["Diu", "about 85 km", "2 hours"],
            ["Junagadh", "about 95 km", "2 hours"],
            ["Porbandar", "about 130 km", "2.5 to 3 hours"],
            ["Rajkot", "about 195 km", "4 hours"],
            ["Dwarka", "about 235 km", "4.5 to 5.5 hours"],
            ["Ahmedabad", "about 410 km", "7 to 8 hours"],
          ],
          "Approximate road distances. Traffic, weather and road work change the time."
        ),
      ],
    },
    {
      heading: "Festival days: Shivratri, Shravan and Kartik Purnima",
      blocks: [
        p("Mahashivratri, the month of Shravan, especially its Mondays, and the Kartik Purnima fair bring very large crowds. Queues are long and roads near the temple are regulated."),
        p("Book rooms and cars early, expect to walk further from parking and keep the onward journey flexible. A driver cannot take the car into a closed zone."),
      ],
    },
    {
      heading: "Senior citizens on pilgrimage",
      blocks: [
        p("Choose cooler hours for darshan, keep medicines in the cabin and break long drives every two hours. Ask at the temple about wheelchair assistance and priority arrangements on arrival."),
        p("Mention a walker or folding chair when booking so that the boot has room. A cab is not an ambulance, so seek medical help at once if someone feels unwell."),
      ],
    },
    {
      heading: "Families with children",
      blocks: [
        p("Children enjoy the sea breeze, the show and Gir, but tire in queues. Carry water, light snacks and a spare set of clothes."),
        p("Hold little hands near the sea wall and in crowds. Ask for a child seat at booking if you need one, as it is not fitted as standard."),
      ],
    },
    {
      heading: "Best time to visit Somnath",
      blocks: [
        p("October to February is the most comfortable season, with mild days by the sea. March to June is warm and humid, so visit early and late."),
        p("The monsoon brings heavy rain and high waves. Gir safaris largely stop and coastal roads can slow."),
      ],
    },
    {
      heading: "Food and halts on the coast road",
      blocks: [
        p("Vegetarian thali, Kathiawadi rotlo and buttermilk are easy to find, and coconut water is welcome on a warm day. Ask the driver for a clean, busy eatery."),
        p("Eat lightly before long coastal stretches if anyone gets car sick. Gujarat restricts alcohol and none should be carried."),
      ],
    },
    {
      heading: "What your written quote should show",
      blocks: [
        p("Vehicle type, pickup and drop, date and time, included kilometres and hours and the rate beyond them. It should say whether tolls, parking and driver allowance are included."),
        p("For yatras of two days or more, check the daily minimum and night charge. Price any change in writing before agreeing."),
      ],
    },
    {
      heading: "Advance, balance and cancellation",
      blocks: [
        p("The booking is confirmed once the 15% advance is received and driver details are shared. The balance is paid as the quote states, by cash, UPI or card where offered."),
        p("Tell us early about a late train or a new halt. Cancellation terms are explained while booking."),
      ],
    },
    {
      heading: "Choosing a Somnath taxi operator",
      blocks: [
        p("Judge by what is written, not by what is shouted outside the station."),
        ol(
          "A clear total fare and its inclusions.",
          "One way or return, with minimums.",
          "Extra kilometre and hour rates.",
          "Driver and car details before pickup.",
          "A commercially registered vehicle.",
          "Cancellation terms."
        ),
        p("Avoid paying large sums to strangers who promise special darshan."),
      ],
    },
    {
      heading: "Taxi near me in Somnath",
      blocks: [
        p("If you have just stepped off a train and need a car, call with your exact location and ask what can reach you. On ordinary days help is quick; on festival days it may not be."),
        p("Booking a day ahead gives a better car, a confirmed fare and a driver who knows your train."),
      ],
    },
    {
      heading: "Car on rent in Somnath for a full day",
      blocks: [
        p("Searches for a car on rent here usually mean a car with a driver for the day, which is what we arrange. It suits families who want to move at their own pace between temples, lunch and rest."),
        p("Packages are set by hours and kilometres. Ask for the current price and extra rates before starting, and mention any place outside town such as Prachi Tirth, about 22 km away."),
      ],
    },
    {
      heading: "Cab or train after Somnath darshan",
      blocks: [
        p("Trains from Veraval are economical for one or two travellers heading to large cities overnight. A cab is better when the party is larger, when the next stop is a temple or forest without a convenient train, or when elders cannot manage platforms."),
        p("A car also allows halts at Porbandar or Junagadh on the way, which a train does not."),
      ],
    },
    {
      heading: "NRI and first time visitors",
      blocks: [
        p("Visitors from abroad often combine Somnath with family villages and other shrines. Carry passports for hotels and share your arrival plan before you land in India."),
        p("Give a local family contact if you do not yet have an Indian number. Keep some cash for parking, offerings and small stalls."),
      ],
    },
    {
      heading: "Luggage and valuables",
      blocks: [
        p("Count your bags before choosing the car. A sedan takes two large suitcases at most. Religious gatherings and parking areas are busy, so keep cash and jewellery with a family member."),
        p("Check seats and boot before the car leaves at the end of the trip. If something is left behind, call the booking number with the date and route."),
      ],
    },
    {
      heading: "Early morning and late night rides",
      blocks: [
        p("Morning aarti and dawn trains call for early starts, and some trains reach Veraval late at night. Book such rides the previous day so that a driver is assigned."),
        p("Match the number plate with your booking message before boarding, and share the details with family. Any night charge is shown in the quote."),
      ],
    },
    {
      heading: "Somnath taxi fare: what changes the total",
      blocks: [
        p("The per-km rate is one part. Distance from pickup back to pickup, number of days, daily minimum, night allowance, tolls and parking make up the rest."),
        p("For short transfers a minimum fare applies. Ask for one written total and compare like with like."),
      ],
    },
    {
      heading: "Planning darshan around your train",
      blocks: [
        p("The most common mistake on a short visit is fitting darshan between two trains without any margin. Queues at the temple can be brief on an ordinary weekday and very long on a Monday in Shravan or a holiday morning. Tell us your arrival and departure times, and we will suggest how much of the local round fits between them."),
        p("If there are several hours to spare, take darshan first and see Bhalka Tirth and Triveni Sangam afterwards, so that a long queue only shortens the sightseeing. Keep tickets and identity documents with you, not in the luggage. When the train leaves late at night, a room for a few hours is often a better use of money than waiting on the platform with elders and bags."),
      ],
    },
    {
      heading: "Prachi Tirth, Tulsi Shyam and quieter shrines",
      blocks: [
        p("Pilgrims with an extra day often look beyond the main temple. Prachi Tirth, about 22 km away, is visited for rites in memory of ancestors, under an old sacred tree by the river. Tulsi Shyam, further inland among forested hills, is known for its temple and hot water springs."),
        p("Both involve smaller roads, so allow more time than the distance suggests. Forest stretches near Gir may have timing restrictions and wildlife on the road, and a driver will not stop or leave the vehicle where it is not permitted. If a priest or ritual is part of your visit, arrange it in advance and agree the fee directly, separate from the cab fare."),
      ],
    },
    {
      heading: "Staying in Somnath or Veraval",
      blocks: [
        p("Rooms near the temple include trust guest houses and private hotels, while Veraval offers more choice close to the station. Where you sleep affects your cab plan. A stay near the temple lets you walk to the evening aarti and use the car only for longer drives. A stay in Veraval suits an early train but adds a short transfer for each visit."),
        p("Festival dates fill rooms well ahead. Book the bed before the car, share the hotel name and ask whether vehicles can reach the door. Some lanes near the temple are restricted at busy hours, and the driver may drop you at the nearest permitted point with your bags."),
      ],
    },
    {
      heading: "The coast road: what to expect",
      blocks: [
        p("The drive between Somnath and Dwarka runs close to the sea for long stretches, with windmills, fishing villages and open beaches. It is scenic but exposed. In the monsoon, wind and spray are strong, and in summer the sun on the windows is fierce, so seat small children and elders on the shaded side if you can."),
        p("Fuel, food and washrooms are easier near Porbandar and the larger villages than on the open sections. Do not walk out on rocks or into the surf at halts, however calm it appears. A short tea break every two hours keeps the driver fresh and the passengers comfortable."),
      ],
    },
    {
      heading: "Group yatras from towns and societies",
      blocks: [
        p("Many pilgrims travel as a group of neighbours or relatives, often with one person organising everyone. A Tempo Traveller keeps the party together and avoids several drivers losing each other on the way. Share the passenger list, the number of elders, the amount of luggage and the order of temples."),
        p("Agree who collects money and who speaks to the driver. Fix departure times the night before and be firm about them, since one late riser can cost the whole group an aarti. The written quote should show the daily minimum kilometres, parking, driver allowance and the advance, so that each family can share the cost fairly."),
      ],
    },
    {
      heading: "Comparing a one-way drop with a return trip",
      blocks: [
        p("Pilgrims often ask whether to keep the car or release it. A one-way drop suits someone who will continue by train or flight, or who plans to stay several days in one place. Its price is set by the route, because the vehicle still has to travel back without you."),
        p("A return or multi day booking keeps one driver with the family, so bags can move from temple to temple without repacking and there is no hunt for transport in an unfamiliar town. It carries a daily minimum distance. If your stay is short and the onward town is where you started, the return is usually the simpler choice. Ask for both figures on the same dates and compare them side by side."),
      ],
    },
    {
      heading: "Changes on the day of travel",
      blocks: [
        p("A queue takes longer than expected, the sea breeze turns into rain or someone wants to add a shrine. Tell your driver and the booking desk as early as you can. Extra kilometres and hours are charged at the agreed rate, and knowing this beforehand lets the family decide calmly whether to add the halt or drive straight on to the hotel. Keep the revised amount in a message, so that the final settlement is quick and without argument."),
        p("If a train is running late, send the new time. The driver can then plan a meal or a rest instead of waiting outside the station with no information."),
      ],
    },
    {
      heading: "How to book a cab in Somnath",
      blocks: [
        p("For car booking in Somnath, call or WhatsApp +91-9792-000-555, or use the form on this page."),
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
    { question: "What is the per km rate of a taxi in Somnath?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Minimum fares apply to short rides." },
    { question: "How far is Veraval station from Somnath temple?", answer: "About 7 km, roughly twenty minutes by cab." },
    { question: "What is the Somnath to Dwarka taxi fare?", answer: "For a return of about 470 km the kilometre charge is roughly ₹5,170 by sedan, ₹7,520 by SUV and ₹9,400 by Innova Crysta. Ask for a separate one-way quote." },
    { question: "How far is Sasan Gir from Somnath?", answer: "About 45 km, around an hour or a little more." },
    { question: "Can I visit Diu from Somnath in one day?", answer: "Yes, it is about 85 km each way." },
    { question: "Which is the nearest airport to Somnath?", answer: "Keshod is the closest with limited flights; Diu and Rajkot are other options." },
    { question: "Are mobile phones allowed inside Somnath temple?", answer: "Phones, cameras and bags are restricted. Check current rules and use official lockers." },
    { question: "Is one-way cab available from Somnath?", answer: "Yes, on many routes with a written fare." },
    { question: "What is the best time for Somnath darshan?", answer: "Early morning or around the evening aarti, avoiding festival peaks if you prefer shorter queues." },
    { question: "Which car is best for elderly pilgrims?", answer: "An Innova Crysta, for easier boarding and more room." },
    { question: "Are tolls and parking included?", answer: "Your quote states what is included. Confirm before paying." },
    { question: "Can I book a Tempo Traveller for a group yatra?", answer: "Yes, book early for Shravan, Shivratri and holiday dates." },
    { question: "How early should I book?", answer: "A day ahead normally, and much earlier for festivals." },
    { question: "What is the Somnath taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
  ],
}
