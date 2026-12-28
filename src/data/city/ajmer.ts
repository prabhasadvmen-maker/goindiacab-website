import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const COVER = {
  src: "/tour-photos/pushkar-decorated-camel-and-guest.jpg",
  width: 1100,
  height: 800,
  caption: "A decorated camel in Pushkar, a short drive from Ajmer",
  alt: "Guest beside a decorated camel in Pushkar near Ajmer",
}

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."

export const AJMER: CityPageData = {
  path: "/cab-service-in-ajmer",
  name: "Ajmer",
  state: "Rajasthan",
  metaTitle: "Ajmer Taxi Service: Sedan ₹11/km | Dargah Cab",
  metaDescription:
    "Local taxi in Ajmer from ₹11/km. Junction pickup, Dargah Sharif visit, Pushkar drop, Jaipur and Kishangarh airport cabs. Call 9792-000-555.",
  keywords: [
    "taxi service in ajmer",
    "ajmer taxi service",
    "ajmer cab service",
    "cab service in ajmer",
    "ajmer to pushkar taxi",
    "ajmer to pushkar taxi fare",
    "ajmer to jaipur cab",
    "jaipur to ajmer taxi",
    "jaipur to ajmer cab",
    "jaipur to ajmer taxi fare",
    "jaipur to ajmer one way taxi",
    "jaipur airport to ajmer taxi fare",
  ],
  h1: "Taxi Service in Ajmer for Dargah and Pushkar",
  h1Tagline: "Station, Airport, Pilgrimage and Outstation Taxi",
  intro:
    "Ajmer draws people who have somewhere particular to be: the shrine of Khwaja Moinuddin Chishti, the ghats at Pushkar just over the hill, a school by Ana Sagar lake or a train that leaves in two hours. A booked cab removes the bargaining at the station gate. This page explains taxi service in Ajmer, with per-km rates, the vehicle list, pickup points, a sightseeing plan, the Pushkar run, Jaipur transfers and outstation fares.",
  quick: {
    q: "How much does a cab in Ajmer cost?",
    a: "Ajmer cab rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Short trips such as the run to Pushkar carry a minimum fare, and tolls, parking, driver allowance and state charges are shown in your written quote before you pay the advance.",
  },
  hero: COVER,
  photos: { 0: CUST.welcomeSign, 6: CUST.besideCar, 10: CP.tempoLed, 15: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Ajmer",
    cover: { src: COVER.src, alt: COVER.alt },
    newFleet: true,
    moreHref: "/delhi-to-pushkar-cab-service",
    moreLabel: "Delhi to Pushkar cab",
    ctaLabel: "Get Ajmer Cab Fare",
  },
  offers: ["Ajmer station and Kishangarh airport transfer", "Ajmer sightseeing cab", "Ajmer to Pushkar taxi", "Outstation taxi from Ajmer"],
  related: [
    { label: "Delhi to Pushkar cab", href: "/delhi-to-pushkar-cab-service", note: "the lake town beside Ajmer" },
    { label: "Cab service in Pushkar", href: "/cab-service-in-pushkar", note: "the holy lake, about 15 km away" },
    { label: "Cab service in Kota", href: "/cab-service-in-kota", note: "the Chambal city, about 200 km away" },
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "about 135 km away" },
    { label: "Cab service in Jodhpur", href: "/cab-service-in-jodhpur", note: "the Blue City, about 205 km" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "lakes and palaces" },
    { label: "Cab service in Jaisalmer", href: "/cab-service-in-jaisalmer", note: "the desert circuit" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
  ],
  sections: [
    {
      heading: "Taxi service in Ajmer: the rides people ask for",
      blocks: [
        p("Most journeys that begin in Ajmer are short and purposeful. Pilgrims want to reach the Dargah area from the station. Families travel on to Pushkar the same afternoon. Parents arrive for a school or college visit. Others finish their prayers and need to be at Jaipur airport by night. Knowing which of these you are lets us suggest the right car and quote the right kind of fare."),
        ol(
          "**Station pickup or drop.** At Ajmer Junction, at any hour your train is due.",
          "**Airport transfer.** From Kishangarh airport or from Jaipur International Airport.",
          "**Ajmer sightseeing cab.** A few hours or a full day around the lake, temples and old monuments.",
          "**Ajmer to Pushkar taxi.** A drop, a return with waiting, or an overnight plan.",
          "**Outstation taxi.** Jaipur, Jodhpur, Udaipur, Chittorgarh, Bikaner, Delhi and beyond.",
          "**Group travel.** A Tempo Traveller or several cars for families and pilgrim groups."
        ),
        p("Go India Cab books a vehicle with a driver. Hotel rooms, offerings, guides, ropeway tickets and entry fees are separate, so you decide them yourself."),
      ],
    },
    {
      heading: "Ajmer taxi rates and vehicle list",
      blocks: [
        p("These indicative per-km rates match what we publish for our other North India routes. Count your bags as well as your people when choosing."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Station runs, couples, Pushkar trips"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Elders and longer highway drives"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Pilgrim groups and weddings"],
          ],
          "Indicative rates. The written quote for your date is final."
        ),
        h3("Which vehicle suits your group?"),
        p("A sedan handles two or three adults with light bags comfortably. Six people, or four with heavy luggage, should take an SUV. The Innova Crysta is easier for grandparents to step into and more restful on the road to Delhi or Udaipur. For a jatha or an extended family of nine or more, one [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) keeps everyone together and saves the trouble of losing a second car in traffic."),
        h3("Why the short trip does not cost per-km maths"),
        p("Pushkar is only about 15 km away, but a car and driver are still committed to you. Local runs therefore carry a minimum fare, and a waiting return is priced by time as well as distance. Ask for the figure in writing."),
      ],
    },
    {
      heading: "Ajmer railway station and airport pickup",
      blocks: [
        p("Ajmer Junction is close to the centre, about 2 km from the Dargah side of the old city. Trains arrive through the night, so send your train number and the driver will follow the running status. Stations are crowded at peak times; agree the exit and share your phone number."),
        p("The nearest airport is Kishangarh, roughly 30 km from Ajmer on the Jaipur side. Flights there are limited, and many travellers use Jaipur International Airport instead, about 140 km away and usually two and a half to three hours by road. Check your flight's current schedule, then keep a generous margin for the drive."),
        table(
          ["Pickup to Ajmer", "Approximate distance", "Usual time"],
          [
            ["Ajmer Junction to Dargah side", "about 2 km", "10 to 20 minutes"],
            ["Kishangarh airport", "about 30 km", "40 to 50 minutes"],
            ["Jaipur airport", "about 140 km", "2.5 to 3 hours"],
            ["Pushkar", "about 15 km", "30 to 40 minutes"],
          ],
          "Approximate figures; fairs, Urs days and road work change them."
        ),
      ],
    },
    {
      heading: "Visiting Ajmer Sharif Dargah by taxi",
      blocks: [
        p("The Dargah sits inside a dense old quarter where cars cannot reach the gate. Your driver drops you at the nearest permitted point and you walk, or take a local rickshaw, through the bazaar. Agree where to meet afterwards, because the lanes are busy and look alike."),
        p("Carry a head covering, leave footwear where directed and travel light. Keep valuables close in the crowd. Offerings are your own choice; if anyone presses you to give a particular amount, you are free to decline politely. Thursdays, Fridays and the days of the annual Urs are especially full. The Urs follows the Islamic calendar, so its date moves every year. Confirm it before booking, and book early."),
        p("If an elderly pilgrim cannot walk far, tell us in advance. The driver can wait at the closest allowed spot, and you can plan for a rickshaw for the last stretch."),
      ],
    },
    {
      heading: "Ajmer sightseeing cab: what to see in one day",
      blocks: [
        p("Ajmer has more than its shrine, and most of it lies within a short drive. A half day is enough for the highlights and a full day lets you go slowly."),
        ol(
          "**Morning:** the Dargah, while the air is cool.",
          "**Next:** Adhai Din ka Jhonpra, an old mosque with remarkable stone arches, close by.",
          "**Late morning:** Soniji ki Nasiyan, a Jain temple with a gilded model of the universe.",
          "**Midday:** the Akbari Fort and its government museum, then lunch.",
          "**Afternoon:** the road up towards Taragarh for views over the city.",
          "**Evening:** the walk and gardens beside Ana Sagar lake at sunset."
        ),
        p("Museums close on certain weekdays and holidays, and temple hours differ, so check before you set out. The driver can reorder the day to suit what is open."),
      ],
    },
    {
      heading: "Ajmer to Pushkar taxi fare and route",
      blocks: [
        p("This is the most requested ride from the city. Pushkar lies about 15 km away across the Nag Pahar hills, a winding but short drive of thirty to forty minutes. Visitors come for the holy lake, the ghats and the Brahma temple, one of very few dedicated to Brahma."),
        p("You can book a one-way drop if you are staying the night, or a return with a few hours of waiting. Three hours covers the lake and the main temple; five or six lets you add the Savitri temple on the hill, reached by ropeway or steps, and a stroll through the market. Cars are kept out of parts of the lakeside bazaar, so the last stretch is on foot."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Pushkar return, about 30 km", "₹330", "₹480", "₹600"]],
          "Distance figure only. The local minimum and waiting time make the fare you pay higher; see your written quote."
        ),
        p("At the lake, remove shoes before going down the ghats and be cautious about anyone who starts a ceremony for you without agreeing a price first."),
      ],
    },
    {
      heading: "Jaipur to Ajmer cab and the return to Jaipur",
      blocks: [
        p("Jaipur is about 135 km from Ajmer on a fast, divided highway, and the drive normally takes two and a half to three hours. A Jaipur to Ajmer taxi is often booked as a day trip: leave early, visit the Dargah and Pushkar, and return by night. That is a full day but very manageable with an early start."),
        p("A Jaipur to Ajmer one way taxi suits travellers who continue to Jodhpur or Udaipur afterwards. One-way fares normally include part of the car's return journey, so compare the total amount. For pickup from the airport, send your flight number. More on the city itself is on our [cab service in Jaipur](/popular-routes/cab-service-in-jaipur) page."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Jaipur return, about 270 km", "₹2,970", "₹4,320", "₹5,400"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Outstation cabs from Ajmer: distance and fare table",
      blocks: [
        p("Ajmer sits near the middle of Rajasthan, so it is a handy starting point. Use these figures to budget before asking for a quote."),
        table(
          ["From Ajmer to", "One-way distance", "Usual time"],
          [
            ["Kishangarh", "about 30 km", "40 minutes"],
            ["Jaipur", "about 135 km", "2.5 to 3 hours"],
            ["Chittorgarh", "about 190 km", "3.5 to 4 hours"],
            ["Jodhpur", "about 205 km", "3.5 to 4.5 hours"],
            ["Bikaner", "about 255 km", "4.5 to 5 hours"],
            ["Udaipur", "about 265 km", "5 to 6 hours"],
            ["Delhi", "about 400 km", "7 to 8 hours"],
          ],
          "Approximate road distances; the route chosen changes them."
        ),
        table(
          ["Round trip from Ajmer", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Chittorgarh, about 380 km", "₹4,180", "₹6,080", "₹7,600"],
            ["Jodhpur, about 410 km", "₹4,510", "₹6,560", "₹8,200"],
            ["Udaipur, about 530 km", "₹5,830", "₹8,480", "₹10,600"],
            ["Delhi, about 800 km", "₹8,800", "₹12,800", "₹16,000"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Two-day Ajmer and Pushkar plan with one car",
      blocks: [
        h3("Day one: Ajmer"),
        p("Arrive, drop your bags and visit the Dargah. Follow with Adhai Din ka Jhonpra and Soniji ki Nasiyan, rest in the afternoon and end at Ana Sagar."),
        h3("Day two: Pushkar"),
        p("Drive over the hill after breakfast. Spend the morning at the lake and Brahma temple, lunch in town and take the ropeway to Savitri temple later in the day. Return to Ajmer for an evening train, or stay in Pushkar and leave for your next city the following morning."),
        p("Booking both days together keeps one car and driver with you and allows bags to stay in the boot after checkout."),
      ],
    },
    {
      heading: "Pushkar Fair, Urs and other busy dates",
      blocks: [
        p("Two events change travel here completely. The Pushkar Fair, held around the Kartik full moon in October or November, brings very large crowds, camel and livestock trading and cultural programmes. The Urs at the Dargah brings pilgrims from across India and abroad."),
        p("On these dates police may close roads, move parking well outside the centre and limit where taxis can stop. Journeys take longer and cars are booked out. Reserve early, expect to walk more and ask your driver on the day where the pickup point will be."),
      ],
    },
    {
      heading: "Group and family pilgrimage travel",
      blocks: [
        p("Large families often travel to Ajmer together, sometimes with three generations. The planning is simple if the facts are shared early: how many people, how many cannot walk far, how many bags and what time each train arrives."),
        p("We can suggest one larger vehicle or a pair of cars, with a single coordinator on your side so that messages do not cross. Build in time for prayers, meals and toilet breaks. A plan with some slack is kinder to everyone than one timed to the minute."),
      ],
    },
    {
      heading: "Best time to visit Ajmer and Pushkar",
      blocks: [
        p("October to March is the most comfortable season, with mild days and cool evenings. It is also busiest, especially during the fair and winter holidays. April to June is very hot; visit shrines early or late, carry water and choose a car with good rear air conditioning."),
        p("The monsoon from July to September greens the Aravalli hills and fills the lakes. Rain can make old lanes slippery, so wear shoes with grip and allow extra time on the ghat road to Pushkar."),
      ],
    },
    {
      heading: "Taragarh, Foy Sagar and quieter corners of Ajmer",
      blocks: [
        p("Visitors with a spare half day often find that the calmer places are the ones they remember. Taragarh is the old hill fort above the city. A road climbs most of the way, with sharp bends and wide views at the top. Much of the fort is in ruins, so go for the outlook and the sense of age rather than for museum-style displays. Late afternoon is the best time."),
        p("Foy Sagar is a lake a little outside town, built in the nineteenth century, and a pleasant place for a short stop away from the bazaar. The Mayo College area, with its grand main building, is often admired from the road; entry to the campus is for those with permission. The Baradari pavilions beside Ana Sagar make an easy evening walk."),
        p("None of these takes long. A driver who knows the order can fit two of them between a morning prayer and an evening train, without you having to find an auto rickshaw at each point. Tell us the train time first, and we plan backwards from it."),
      ],
    },
    {
      heading: "Ajmer cab for school, college and work visits",
      blocks: [
        p("Not everyone in Ajmer is on pilgrimage. The city is home to well-known boarding schools, a university, training institutes and government offices. Parents arriving for an admission day or a school function often need a car that simply waits until they are finished and then returns them to the station or to Jaipur."),
        p("For such visits, give the name of the institution, the gate you need and the time you must be there. If there is a chance the meeting runs long, say so, and the quote can include extra hours at a stated rate. Business travellers can ask for a bill with the company name; mention this at booking and not after the ride."),
        h3("Medical visits"),
        p("Families travelling for treatment or to see a relative in hospital value a driver who can stop close to the entrance and come back when called. Mention if the patient needs help getting in or out, or carries a folding wheelchair. A cab is not an ambulance, so for anything urgent call emergency services."),
      ],
    },
    {
      heading: "What to eat and buy between stops",
      blocks: [
        p("Ajmer is famous for sohan halwa, a rich, brittle sweet that travels well and is sold in many shops around the Dargah and station areas. Kadhi kachori is a popular breakfast. Pushkar is known for malpua, a syrupy pancake, and for vegetarian cafes around the lake; meat, eggs and alcohol are not served in the holy town."),
        p("Shoppers look for rose products, since Pushkar and the surrounding fields grow roses, along with gulkand, leather footwear, printed cloth and silver jewellery. Check prices at more than one stall. If you want a shopping stop, add it to the plan so that the waiting time is counted, and choose the shop yourself."),
        h3("What to keep in the car"),
        ol(
          "A head scarf or cap for shrines and temples.",
          "Socks for hot stone floors in summer.",
          "Water and any regular medicines.",
          "A small bag for footwear.",
          "The driver's number and car plate saved on your phone."
        ),
      ],
    },
    {
      heading: "Payments, changes and cancellations",
      blocks: [
        p("A booking is confirmed once the advance is paid and you have received the details. The balance is settled as described in your quote, by cash, UPI or card where offered. Keep the written fare until the trip is over."),
        p("Plans change, especially with trains. Tell us as early as you can if the date, time or number of travellers is different. A new stop, a longer wait or a different city changes the distance and therefore the price, and it is fairest to agree that before the car moves. Cancellation terms are stated at the time of booking, so read them before paying."),
        p("If something is not right during the ride, call us while it is happening. A problem with air conditioning, cleanliness or the meeting point is much easier to fix the same day than after you have reached home."),
      ],
    },
    {
      heading: "How to choose a taxi service in Ajmer",
      blocks: [
        p("Offers shouted outside a station can sound cheap and grow later. Before you sit in any car, including ours, settle these points."),
        ol(
          "Is the full fare written down, with tolls, parking, allowance and tax?",
          "How many hours of waiting are included?",
          "Is there a minimum fare or daily kilometre limit?",
          "Will you receive the driver's name, number and car plate before pickup?",
          "Can you choose your own shops, guides and places to eat?",
          "What are the advance and cancellation terms?"
        ),
        p("With Go India Cab the fare reaches you before the 15% advance, and you can call or message us on +91-9792-000-555 during the trip. Pay only to the official details given in your booking."),
      ],
    },
    {
      heading: "How to book your Ajmer cab",
      blocks: [
        ol(
          "Enter pickup, drop, date and time in the search box, or message us on WhatsApp.",
          "Choose a sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Add your train or flight number and every stop you want.",
          "Read the written fare and its inclusions.",
          "Pay the advance to confirm and receive your driver's details."
        ),
        p("If you only know your arrival time and that you want both the Dargah and Pushkar, that is enough to begin. We can suggest the order and the vehicle. Travellers coming from the capital can also see the [Delhi to Pushkar cab](/delhi-to-pushkar-cab-service) page."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a taxi in Ajmer cost per km?", answer: "Indicative rates are ₹11 per km for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Local trips have a minimum fare, and your written quote is final." },
    { question: "How far is Pushkar from Ajmer by taxi?", answer: "Pushkar is about 15 km from Ajmer, and the drive over the hills takes thirty to forty minutes." },
    { question: "Can a taxi go up to Ajmer Sharif Dargah?", answer: "No, cars cannot reach the gate. The driver drops you at the nearest permitted point and you walk or take a rickshaw." },
    { question: "What is the Jaipur to Ajmer taxi fare?", answer: "The kilometre charge for a return of about 270 km is roughly ₹2,970 by sedan, ₹4,320 by SUV and ₹5,400 by Innova Crysta. A one-way fare, tolls and driver allowance are confirmed in your quote." },
    { question: "Which is the nearest airport to Ajmer?", answer: "Kishangarh airport is about 30 km away with limited flights. Jaipur airport, about 140 km away, has many more." },
    { question: "Can I visit Ajmer and Pushkar in one day?", answer: "Yes, start early with the Dargah and drive to Pushkar after lunch for the lake and Brahma temple." },
    { question: "Will the cab wait while we pray?", answer: "Yes, book a return or sightseeing hire and the waiting time is included as stated in your quote." },
    { question: "Which car is best for elderly pilgrims?", answer: "An Innova Crysta is usually the most comfortable because of its seats and easy entry. Mention walking difficulty when you book." },
    { question: "Do fares rise during the Pushkar Fair or Urs?", answer: "Demand is very high on those dates and rates and availability can change. Book early and get the fare in writing." },
    { question: "How early should I book a cab in Ajmer?", answer: "A day or two ahead is usually enough, but book weeks ahead for the Urs, the Pushkar Fair and winter holidays." },
  ],
}
