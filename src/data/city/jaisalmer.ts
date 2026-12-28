import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const ph = (src: string, width: number, height: number, caption: string, alt: string): GuestPhoto => ({ src, width, height, caption, alt })

const COVER = ph("/tour-photos/jaisalmer-golden-city-rooftops-at-dusk.jpg", 1109, 739, "Jaisalmer's sandstone rooftops at dusk", "Golden sandstone rooftops of Jaisalmer at dusk")

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."

export const JAISALMER: CityPageData = {
  path: "/cab-service-in-jaisalmer",
  name: "Jaisalmer",
  state: "Rajasthan",
  metaTitle: "Jaisalmer Taxi Service: Tempo from ₹24/km",
  metaDescription:
    "Jaisalmer Tempo Traveller from ₹24/km, with sedan and SUV cabs too. Fort, havelis, Sam sand dunes and station pickup. Call 9792-000-555.",
  keywords: [
    "taxi service in jaisalmer",
    "jaisalmer taxi",
    "cab service in jaisalmer",
    "jaisalmer cab service",
    "taxi in jaisalmer",
    "jaisalmer taxi service cab",
    "best cab service in jaisalmer",
    "car rental jaisalmer",
    "jaisalmer sightseeing taxi fare",
    "jaisalmer to sam sand dunes taxi fare",
    "jaisalmer to tanot mata taxi fare",
    "jodhpur to jaisalmer taxi",
    "jodhpur to jaisalmer cab",
    "jodhpur to jaisalmer taxi fare",
  ],
  h1: "Taxi in Jaisalmer for the Fort and Sand Dunes",
  h1Tagline: "Station, Sightseeing, Desert and Outstation Taxi",
  intro:
    "Jaisalmer is a sandstone town at the far western end of Rajasthan, where a lived-in fort rises above the bazaars and the road out of town soon runs into scrub and sand. Distances here are long and public transport thins out quickly, so a booked car matters. This page covers taxi service in Jaisalmer: per-km rates, vehicles, station and airport pickups, sightseeing, the Sam dunes, Tanot Mata, Kuldhara and outstation fares.",
  quick: {
    q: "What is the taxi fare in Jaisalmer?",
    a: "Jaisalmer taxi fares start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Short local trips and desert runs carry a minimum fare, and tolls, parking, driver allowance and state charges are shown in your written quote before you pay the advance.",
  },
  hero: COVER,
  photos: {
    0: CUST.welcomeSign,
    3: ph("/tour-photos/jaisalmer-sandstone-rooftops-and-guests.jpg", 1230, 820, "Guests above the sandstone rooftops", "Guests looking over the sandstone rooftops of Jaisalmer"),
    5: ph("/guest-photos/rajasthan-camel-ride-guest.jpg", 576, 1050, "A camel ride in Rajasthan", "A guest enjoying a camel ride in Rajasthan"),
    6: ph("/rajasthan-photos/thar-desert-camp-dinner.jpg", 678, 452, "Evening at a desert camp", "Dinner set out at a desert camp in the Thar"),
    11: CUST.besideCar,
    13: CP.tempoLed,
  },
  layout: "route",
  route: {
    badge: "Go India Cab – Jaisalmer",
    cover: { src: COVER.src, alt: COVER.alt },
    newFleet: true,
    moreHref: "/delhi-to-jaisalmer-cab-service",
    moreLabel: "Delhi to Jaisalmer cab",
    ctaLabel: "Get Jaisalmer Cab Fare",
  },
  offers: ["Jaisalmer station and airport transfer", "Jaisalmer sightseeing cab", "Sam sand dunes transfer", "Outstation taxi from Jaisalmer"],
  related: [
    { label: "Delhi to Jaisalmer cab", href: "/delhi-to-jaisalmer-cab-service", note: "one-way and round-trip from Delhi" },
    { label: "Cab service in Jodhpur", href: "/cab-service-in-jodhpur", note: "the Blue City, about 285 km away" },
    { label: "Cab service in Bikaner", href: "/cab-service-in-bikaner", note: "Junagarh Fort and Deshnok, about 330 km" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "lakes and palaces" },
    { label: "Golden Triangle with Jaisalmer", href: "/golden-triangle-with-jaisalmer-cab", note: "add the desert to Delhi, Agra and Jaipur" },
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "the Pink City" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
  ],
  sections: [
    {
      heading: "Cab service in Jaisalmer: what travellers book",
      blocks: [
        p("A visit to Jaisalmer usually mixes short hops with long, empty stretches. You might need a pickup from the station at breakfast, a drive to the lake and cenotaphs before noon, a run out to the dunes for sunset and, two days later, a full day on the highway to Jodhpur. One booking can cover all of it, provided the plan is clear from the start."),
        ol(
          "**Station or airport transfer.** To a hotel in town, below the fort or out on the Sam road.",
          "**City sightseeing cab.** Gadisar Lake, the fort gate, the havelis, Bada Bagh and Lodurva.",
          "**Desert transfer.** A drop and pickup, or a waiting car, for Sam or Khuri.",
          "**Border day trip.** Tanot Mata temple and Longewala.",
          "**Outstation taxi.** Jodhpur, Bikaner, Barmer, Udaipur, Jaipur or Ahmedabad.",
          "**Group travel.** A Tempo Traveller or several cars for families, tours and weddings."
        ),
        p("The fare covers a vehicle and driver. Desert camps, camel and jeep rides, monument tickets and guides are booked and paid separately, which lets you compare them yourself."),
      ],
    },
    {
      heading: "Jaisalmer taxi rates and vehicle list",
      blocks: [
        p("These indicative per-km rates match what we publish for our other North India routes. In the desert, comfort and cooling count for as much as the price, so read the notes beside each car."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples, transfers, town sightseeing"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with bags, desert runs"],
            ["Innova Crysta", "6 to 7", "₹20", "Tanot, long highway days, elders"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Tour groups and wedding parties"],
          ],
          "Indicative rates. The written quote for your date is final."
        ),
        h3("Choosing the right car for desert roads"),
        p("The main roads to Sam and Tanot are sealed, so an ordinary sedan can drive them. No taxi of ours goes off the road onto the sand; dune driving belongs to the local jeep operators. For a family of five or six, or for anyone with a bad back, the Innova Crysta is the comfortable choice on the four to six hour runs. A larger group is easier to manage in one [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) than in three cars."),
        h3("Car rental in Jaisalmer: with a driver"),
        p("Many people search for car rental in Jaisalmer. What we offer is a car with a driver, not a self-drive vehicle. You do not need to think about fuel, parking, permits or finding your way after dark, and you can look out of the window."),
      ],
    },
    {
      heading: "Station and airport pickup in Jaisalmer",
      blocks: [
        p("Most visitors arrive by train or by road. Jaisalmer railway station is close to town, about 2 km from the fort area, and overnight trains from Jodhpur, Jaipur and Delhi often arrive early in the morning. The airport lies roughly 17 km away. Flights are limited and change with the season, so check the current schedule before you build a plan around one."),
        p("Send your train or flight number with the booking. The driver follows the actual arrival and shares a name, number and car plate in advance. If your hotel is inside the fort, ask the property how far a car can go: the lanes are narrow and vehicle entry is restricted, so the last part is normally on foot or by auto rickshaw."),
        table(
          ["From Jaisalmer town to", "Approximate distance", "Usual time"],
          [
            ["Railway station", "about 2 km", "10 minutes"],
            ["Airport", "about 17 km", "25 to 35 minutes"],
            ["Bada Bagh", "about 6 km", "15 minutes"],
            ["Lodurva", "about 16 km", "25 to 30 minutes"],
            ["Sam sand dunes", "about 40 km", "50 minutes to 1 hour"],
            ["Tanot Mata", "about 122 km", "2 to 2.5 hours"],
          ],
          "Approximate figures; festival crowds and road work change them."
        ),
      ],
    },
    {
      heading: "Jaisalmer sightseeing by cab: a one-day plan",
      blocks: [
        p("The town sights fit into one unhurried day if you start early and leave the warmest hours for shaded places."),
        ol(
          "**Early morning:** Gadisar Lake while the light is soft and the steps are quiet.",
          "**Morning:** Jaisalmer Fort on foot, with its Jain temples and palace museum.",
          "**Midday:** lunch, then Patwon ki Haveli and its carved balconies.",
          "**Afternoon:** Salim Singh ki Haveli and Nathmal ki Haveli nearby.",
          "**Late afternoon:** Bada Bagh cenotaphs outside town.",
          "**Sunset:** Vyas Chhatri or a rooftop facing the fort."
        ),
        p("Jain temples usually open to general visitors only for part of the day, so ask your hotel or driver for the current hours and visit them first if needed. The car waits at the permitted points while you walk. Jaisalmer sightseeing taxi fare is normally set as a half-day or full-day charge, and you will see it in writing with the hours and kilometres it covers."),
      ],
    },
    {
      heading: "Kuldhara, Khaba and Lodurva",
      blocks: [
        p("West of town is a half day that combines history and quiet. Kuldhara is an abandoned village of low stone walls and empty lanes, linked to many stories about why its people left. Nearby Khaba has a small fort that looks over another deserted settlement. Lodurva, the older capital, is known for finely carved Jain temples."),
        p("These places are exposed and have little shade, so go in the morning or late afternoon and carry water. Small entry fees may apply at each. The loop pairs well with a sunset at Sam, turning a transfer into a full day."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Kuldhara and Khaba return, about 60 km", "₹660", "₹960", "₹1,200"]],
          KM_NOTE
        ),
        p("Short outings like this are usually billed at the local minimum, which is higher than the distance figure alone."),
      ],
    },
    {
      heading: "Jaisalmer to Sam sand dunes taxi",
      blocks: [
        p("Sam is where most people go to see the dunes. It is about 40 km west of town, under an hour by road. Camps line the approach, and camel and jeep rides start near the dunes. Arrive by mid afternoon in winter so that you are not fighting the sunset rush."),
        p("There are three common ways to book. A one-way drop suits travellers staying overnight at a camp. A drop with next-morning pickup adds a second run. A waiting cab takes you out in the afternoon and brings you back after dinner, which is the usual choice for people sleeping in town. Say which you want, and give the camp's name."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Sam return, about 80 km", "₹880", "₹1,280", "₹1,600"]],
          KM_NOTE
        ),
        p("The Jaisalmer to Sam sand dunes taxi fare you actually pay includes waiting time or a minimum charge, so compare quotes on the same basis."),
      ],
    },
    {
      heading: "Sam or Khuri: which dunes should you choose?",
      blocks: [
        p("Sam has the larger dunes, many camps, music in the evening and plenty of company. It suits people who want activity and an easy, well-known experience. Khuri, about 45 km south-west, is smaller and calmer, with village stays and fewer vehicles. It suits travellers who would rather hear the wind than a loudspeaker."),
        p("Neither choice is wrong. Read recent reviews of the particular camp, ask what is included in its price and confirm the check-in time. Tell your driver the camp's location pin, because signboards can be confusing after dark."),
      ],
    },
    {
      heading: "Jaisalmer to Tanot Mata taxi fare and Longewala",
      blocks: [
        p("Tanot Mata temple stands near the western border, about 122 km from Jaisalmer. It is cared for by the Border Security Force and is widely associated with the 1965 and 1971 wars. Longewala, site of a well-known 1971 battle, has a war memorial with tanks and vehicles on display and can be covered on the same day."),
        p("The full loop is about 300 to 320 km and takes eight to nine hours with stops. Leave by eight. Food and fuel are limited once you are out of town, so carry water and snacks. Visiting the border post beyond Tanot needs permission, and rules change; check them on the day and carry photo identity."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Tanot and Longewala, about 320 km", "₹3,520", "₹5,120", "₹6,400"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Jodhpur to Jaisalmer taxi and the return drive",
      blocks: [
        p("This is the busiest route in and out of town. The distance is about 285 km and the drive usually takes four and a half to five and a half hours through Pokaran on an open highway. A morning start from Jodhpur brings you in by mid afternoon, in time for a first walk in the fort."),
        p("A Jodhpur to Jaisalmer cab can be booked one way or as a round trip. One-way fares normally include part of the car's journey back, so judge them by the total. If you are flying out of Jodhpur on the way home, keep a generous margin. For the city itself, see our [cab service in Jodhpur](/cab-service-in-jodhpur) page."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Jodhpur return, about 570 km", "₹6,270", "₹9,120", "₹11,400"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Outstation cabs from Jaisalmer: distance and fare",
      blocks: [
        p("Jaisalmer is far from most places, so plan longer legs with care. These figures help you budget before you ask for a quote."),
        table(
          ["From Jaisalmer to", "One-way distance", "Usual time"],
          [
            ["Barmer", "about 155 km", "2.5 to 3 hours"],
            ["Jodhpur", "about 285 km", "4.5 to 5.5 hours"],
            ["Bikaner", "about 330 km", "5 to 6 hours"],
            ["Udaipur", "about 500 km", "8.5 to 10 hours"],
            ["Ahmedabad", "about 540 km", "9 to 11 hours"],
            ["Jaipur", "about 560 km", "9 to 10 hours"],
            ["Delhi", "about 780 km", "12 to 14 hours"],
          ],
          "Approximate road distances; the route chosen changes them."
        ),
        table(
          ["Round trip from Jaisalmer", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Bikaner, about 660 km", "₹7,260", "₹10,560", "₹13,200"],
            ["Udaipur, about 1,000 km", "₹11,000", "₹16,000", "₹20,000"],
            ["Jaipur, about 1,120 km", "₹12,320", "₹17,920", "₹22,400"],
          ],
          KM_NOTE
        ),
        p("For anything over eight hours, consider breaking the journey. Jodhpur is a natural halt on the way to Udaipur or Jaipur, and Bikaner on the way towards Delhi."),
      ],
    },
    {
      heading: "A three-day Jaisalmer plan with one car",
      blocks: [
        h3("Day one: the town"),
        p("Arrive, rest, then take Gadisar Lake, the fort and the havelis at an easy pace. End with dinner facing the walls."),
        h3("Day two: villages and dunes"),
        p("Spend the morning free, leave after lunch for Lodurva and Kuldhara and continue to Sam for sunset. Stay at a camp or drive back after dinner."),
        h3("Day three: the border"),
        p("Start early for Tanot and Longewala and return by late afternoon, ready for an evening train. If the border drive does not appeal, use the day for Khuri, the Wood Fossil Park at Akal or simply the bazaars."),
        p("Booking all three days together keeps the same car and driver with you, and your bags can stay in the boot on the last day after checkout."),
      ],
    },
    {
      heading: "Travelling safely in the Thar",
      blocks: [
        p("The roads around Jaisalmer are mostly straight and quiet. That makes drives pleasant and also easy to underestimate. Animals wander across, sand can drift onto the edges and mobile signal weakens in places towards the border."),
        ol(
          "Carry more water than you think you need.",
          "Finish long drives before late evening where possible.",
          "Ask the driver for breaks every two to three hours.",
          "Keep photo identity handy for any checkpoint.",
          "Share your day's plan with someone at your hotel."
        ),
        p("Do not ask a driver to take the car off the road onto soft sand. It can get stuck, and it is not what a road taxi is for."),
      ],
    },
    {
      heading: "Best time to visit Jaisalmer",
      blocks: [
        p("November to February is the classic season: pleasant days, cold nights and full camps. Book cars and rooms early around Christmas, New Year and the Desert Festival, which is usually held in January or February around the full moon. Carry a warm jacket for evenings at the dunes."),
        p("March and October are warmer and quieter. From April to June the heat is severe, often above 42 degrees, so sightsee early and late and choose a car with rear air conditioning. July to September brings humidity and a little rain, and some desert camps close or run reduced programmes."),
      ],
    },
    {
      heading: "Wedding and group transport in Jaisalmer",
      blocks: [
        p("Desert weddings have become popular, and venues are often well outside town. Guests may arrive by different trains, or fly into Jodhpur and drive across. Without a plan, someone is always waiting."),
        p("Send one list with arrival places and times, hotel names and function timings. We suggest a mix of sedans, Innova Crystas and Tempo Travellers, with airport-style pickups from Jodhpur if needed. Choose one coordinator on your side. Book as early as you can for the winter months."),
      ],
    },
    {
      heading: "Jaisalmer Fort: what your driver can and cannot do",
      blocks: [
        p("Jaisalmer Fort is unusual because people still live, cook, pray and run shops inside it. That is what makes a walk there memorable, and it is also why a car cannot simply drive you to every door. Your taxi takes you to the permitted drop point below the main gate, and you continue on foot through a series of turning gateways."),
        p("Allow two to three hours. The stone paving is smooth and can be slippery, the slope is steady and shade comes and goes. Wear comfortable shoes and carry water. Older travellers may prefer an auto rickshaw for part of the climb, which you arrange and pay on the spot."),
        p("Inside, the palace museum and the group of Jain temples are the main sights. Temples ask visitors to leave shoes and leather items outside and to dress modestly, and photography rules differ from place to place. Please respect homes and residents when taking pictures. Because the fort stands on a hill of soft sandstone, many guides also ask visitors to use water sparingly if they stay inside."),
        p("Agree a meeting time before you go in. A simple message to the driver when you start walking down means the car is at the gate, engine cool and ready, instead of parked somewhere far off."),
      ],
    },
    {
      heading: "Visiting Jaisalmer with children and parents",
      blocks: [
        p("The desert is exciting for children and tiring for them too. Plan one big outing a day, leave the middle of the afternoon for rest and keep snacks in the car. On the way to Tanot the road is long and the view changes slowly, so bring something to keep young travellers busy."),
        p("For parents and grandparents, the things that matter are easy boarding, a seat with back support and frequent stops. An Innova Crysta does this well. If someone uses a folding wheelchair or walking frame, mention it while booking so that there is boot space for it. Ask your camp about toilets and whether rooms or tents are close to the parking area."),
        p("Camel rides sway more than people expect. They are not a good idea for a very small child, a pregnant traveller or anyone with a weak back. A jeep ride can be rough as well. It is perfectly fine to sit at the edge of the dunes, watch the sunset and walk back to the car."),
      ],
    },
    {
      heading: "Food, shopping and short stops around town",
      blocks: [
        p("A car makes it easy to add small stops that turn a sightseeing day into a relaxed one. Rooftop restaurants below the fort look up at the walls in the evening. Local dishes include ker sangri, a tangy preparation of desert beans and berries, gatte ki sabzi and ghotua ladoo, a sweet many visitors carry home."),
        p("Jaisalmer is known for mirror-work textiles, camel leather goods, stone carving in miniature and warm woollen blankets. Bazaars near the fort gate and around the havelis are best explored on foot. Compare a few stalls before you buy, and check the stitching and finish of leather items."),
        p("You should never feel pushed into a shop. Tell your driver where you wish to stop and where you do not. If you want time at a particular market, include it in the plan so that the waiting is already counted."),
      ],
    },
    {
      heading: "Barmer, Bikaner and onward journeys",
      blocks: [
        p("Not every trip ends by returning the way it came. Barmer, about 155 km to the south, is a centre for block printing and wood carving and makes a good halt on the road towards Gujarat. Kiradu, a group of old temple ruins, lies in the same direction from Barmer town and interests travellers who like quiet historical sites."),
        p("Bikaner, around 330 km to the north-east, is a natural next stop for a Rajasthan circuit, with Junagarh Fort and its well-known snacks. The road passes through open country with few large towns, so fill up on water before you leave."),
        p("For a longer tour such as Jaisalmer, Bikaner and Jaipur, or Jaisalmer, Jodhpur and Udaipur, book the whole route at once. One car, one driver and one written fare are easier to manage than a new negotiation in every city, and our [cab service in Udaipur](/cab-service-in-udaipur) page shows what to do at the far end."),
      ],
    },
    {
      heading: "How to choose the best cab service in Jaisalmer",
      blocks: [
        p("Touts meet many trains, and a very low first price can grow by the end of the day. A good cab service in Jaisalmer is clear about these points before you sit in the car."),
        ol(
          "Is the fare written down with tolls, parking, allowance and tax?",
          "Does it include waiting time at the dunes?",
          "Is there a minimum kilometre or hour charge?",
          "Will you get the driver's name, number and car plate in advance?",
          "Are you free to choose your own camp, shops and guide?",
          "What are the advance and cancellation terms?"
        ),
        p("With Go India Cab you see the fare before the 15% advance, and you can call or message us on +91-9792-000-555 during the trip. Pay only to the official details given in your booking."),
      ],
    },
    {
      heading: "Jaisalmer taxi booking in five steps",
      blocks: [
        ol(
          "Enter pickup, drop, date and time in the search box, or message us on WhatsApp.",
          "Choose a sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Add your train or flight number, camp name and every stop.",
          "Read the written fare and what it includes.",
          "Pay the advance to confirm and receive your driver's details."
        ),
        p("If you are unsure how many days you need, send your arrival and departure times and the places you care about most. We can suggest an order that avoids doubling back, and you decide after seeing the fare. Travellers coming from the capital can start with the [Delhi to Jaisalmer cab](/delhi-to-jaisalmer-cab-service) page."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a taxi in Jaisalmer cost per km?", answer: "Indicative rates are ₹11 per km for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Minimum charges apply to short trips, and your written quote is final." },
    { question: "How far are the Sam sand dunes from Jaisalmer?", answer: "Sam is about 40 km west of Jaisalmer, and the drive takes 50 minutes to an hour." },
    { question: "What is the taxi fare from Jaisalmer to Tanot Mata?", answer: "The kilometre charge for a Tanot and Longewala day of about 320 km is roughly ₹3,520 by sedan, ₹5,120 by SUV and ₹6,400 by Innova Crysta. Tolls, parking, driver allowance and state charges are confirmed in the quote." },
    { question: "Can a taxi go inside Jaisalmer Fort?", answer: "Vehicle entry in the fort is restricted and the lanes are narrow. Plan to walk or take an auto rickshaw for the last stretch." },
    { question: "How long does Jodhpur to Jaisalmer take by taxi?", answer: "The 285 km drive usually takes four and a half to five and a half hours, plus any meal stop." },
    { question: "Is one day enough for Jaisalmer?", answer: "One day covers the fort, havelis and Gadisar Lake. Allow two to three days if you also want the dunes, Kuldhara and Tanot." },
    { question: "Do you offer self-drive car rental in Jaisalmer?", answer: "No, our cars come with a driver. You choose the vehicle and the plan, and the driver handles the road and parking." },
    { question: "Can the cab wait at the desert camp?", answer: "Yes, a waiting cab can be booked for an afternoon and evening at Sam or Khuri. Waiting terms are shown in the quote." },
    { question: "Which car is best for a family going to Tanot?", answer: "An Innova Crysta suits most families because the day is long and it has more room. A sedan is fine for two people." },
    { question: "How early should I book a cab in Jaisalmer?", answer: "Book a few days ahead in quiet months and several weeks ahead for December, January and the Desert Festival." },
  ],
}
