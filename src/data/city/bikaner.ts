import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const COVER = {
  src: "/guest-photos/delhi-airport-welcome-guest-with-flowers-and-sign.jpg",
  width: 960,
  height: 1280,
  caption: "A guest welcomed with flowers by Go India Cab at Delhi airport",
  alt: "Go India Cab representative with a bouquet welcoming a guest who holds a name sign at Delhi airport",
}

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."

export const BIKANER: CityPageData = {
  path: "/cab-service-in-bikaner",
  name: "Bikaner",
  state: "Rajasthan",
  metaTitle: "Taxi Service in Bikaner: Innova Crysta ₹20/km",
  metaDescription:
    "Bikaner taxi with Innova Crysta at ₹20/km. Junagarh Fort, Deshnok Karni Mata temple, station pickup, Jaisalmer and Jodhpur cabs. Call 9792-000-555.",
  keywords: [
    "taxi service in bikaner",
    "cab service in bikaner",
    "taxi in bikaner",
    "cab in bikaner",
    "bikaner cab",
    "bikaner taxi",
    "bikaner cab booking",
    "bikaner taxi numbers",
    "bikaner to delhi cab",
    "bikaner to delhi taxi",
    "bikaner to deshnok taxi",
  ],
  h1: "Book a Taxi in Bikaner with a Local Driver",
  h1Tagline: "Station, Sightseeing, Temple and Outstation Taxi",
  intro:
    "Bikaner is a desert city of red sandstone, crowded snack counters and one of the best-kept forts in Rajasthan. The rat temple at Deshnok is a short drive south, the camel research centre lies just outside town and long highways run to Jaisalmer, Jodhpur, Jaipur and Delhi. This page explains taxi service in Bikaner: per-km rates, vehicles, station pickup, a sightseeing plan, temple trips, outstation fares and the answers travellers look for before booking.",
  quick: {
    q: "How much does a taxi in Bikaner cost?",
    a: "Bikaner taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Short local trips carry a minimum fare, and tolls, parking, driver allowance and state charges are shown in your written quote before you pay the advance. Call **+91-9792-000-555** to book.",
  },
  hero: COVER,
  photos: { 2: CUST.welcomeSign, 6: CUST.besideCar, 11: CP.tempoLed, 19: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Bikaner",
    cover: { src: COVER.src, alt: COVER.alt, position: "50% 40%" },
    newFleet: true,
    moreHref: "/taxi/rajasthan-taxi-service-from-delhi",
    moreLabel: "Delhi to Rajasthan taxi",
    ctaLabel: "Get Bikaner Cab Fare",
  },
  offers: ["Bikaner railway station transfer", "Bikaner sightseeing cab", "Deshnok Karni Mata taxi", "Outstation taxi from Bikaner"],
  related: [
    { label: "Cab service in Jaisalmer", href: "/cab-service-in-jaisalmer", note: "the golden fort, about 330 km" },
    { label: "Cab service in Jodhpur", href: "/cab-service-in-jodhpur", note: "the Blue City, about 250 km" },
    { label: "Cab service in Ajmer", href: "/cab-service-in-ajmer", note: "the Dargah and Pushkar side" },
    { label: "Cab service in Pushkar", href: "/cab-service-in-pushkar", note: "the holy lake" },
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "about 335 km away" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
  ],
  sections: [
    {
      heading: "Taxi service in Bikaner: what you can book",
      blocks: [
        p("A cab in Bikaner does different jobs for different people. Some travellers step off a morning train and want the fort before lunch. Pilgrims head straight to Deshnok. Families on a Rajasthan circuit need a long, comfortable transfer to Jaisalmer. Local residents book a car to the capital for a flight or a hospital visit. Say which one is yours and we match the car and the fare to it."),
        ol(
          "**Railway station transfer.** From Bikaner Junction or Lalgarh station.",
          "**Sightseeing cab.** Junagarh Fort, Lalgarh Palace, havelis, temples and the camel centre.",
          "**Deshnok temple taxi.** A return trip to Karni Mata with waiting time.",
          "**Desert and village drive.** Gajner, Kolayat and the countryside around the city.",
          "**Outstation taxi.** Delhi, Jaipur, Jodhpur, Jaisalmer, Ajmer, Salasar and Khatu Shyam.",
          "**Group and wedding cars.** A Tempo Traveller or several cars on one plan."
        ),
        p("Go India Cab books a vehicle with a driver. Monument tickets, guides, camel rides and hotels are separate, so you choose them yourself."),
      ],
    },
    {
      heading: "Bikaner taxi rates and vehicle list",
      blocks: [
        p("These indicative per-km rates match what we publish for our other North India routes. On long desert highways, comfort matters as much as price."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples, station runs, city sightseeing"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with suitcases"],
            ["Innova Crysta", "6 to 7", "₹20", "Delhi drives, elders, long days"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Pilgrim groups and tours"],
          ],
          "Indicative rates. The written quote for your date is final."
        ),
        h3("Which car should you take?"),
        p("A sedan suits two or three people with light bags. Choose an SUV for a family with large luggage. The Innova Crysta is the comfortable option for the seven to nine hour run to Delhi and for older travellers. Nine or more people are usually better off in one [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
        h3("What changes the final fare"),
        p("Outstation hire usually carries a daily kilometre minimum, night driving may add a driver charge and festival dates raise demand. Ask for the minimum, the extra-kilometre rate and every included item in writing, then compare totals."),
      ],
    },
    {
      heading: "Station pickup and airport welcome",
      blocks: [
        p("Most visitors reach Bikaner by train. Bikaner Junction is in the middle of the city, while Lalgarh station is a few kilometres north. Share your train number so the driver follows the running status, and confirm which station your ticket shows. The airport at Nal, roughly 15 km out, has limited flights, so check the current schedule."),
        p("Many of our guests fly into Delhi and begin their Rajasthan journey there. The photo at the top of this page shows such a welcome at Delhi airport: a representative waiting with flowers and a name sign, so that a tired traveller does not have to search. Ask about a name board when you book an airport pickup."),
        table(
          ["From Bikaner city to", "Approximate distance", "Usual time"],
          [
            ["Nal airport", "about 15 km", "25 minutes"],
            ["Lalgarh Palace", "about 4 km", "10 to 15 minutes"],
            ["Camel research centre", "about 10 km", "20 minutes"],
            ["Deshnok Karni Mata", "about 30 km", "40 to 50 minutes"],
            ["Gajner", "about 32 km", "40 to 50 minutes"],
          ],
          "Approximate figures; traffic and road work change them."
        ),
      ],
    },
    {
      heading: "Bikaner sightseeing cab: one full day",
      blocks: [
        p("A well-ordered day covers the main sights without doubling back. Start with the fort while it is cool."),
        ol(
          "**Morning:** Junagarh Fort, with its painted and gilded halls and museum.",
          "**Late morning:** Rampuria and other havelis in the old city lanes.",
          "**Midday:** Bhandasar Jain temple, then lunch near Kote Gate.",
          "**Afternoon:** Lalgarh Palace and its museum.",
          "**Late afternoon:** the camel research centre outside town.",
          "**Sunset:** Devi Kund Sagar, the royal cenotaphs."
        ),
        p("Old-city lanes are narrow, so the driver drops you at the closest point and you walk or take a rickshaw. Museums and the camel centre keep fixed hours and may close on holidays, so check for your date."),
      ],
    },
    {
      heading: "Bikaner to Deshnok taxi: Karni Mata temple",
      blocks: [
        p("The Karni Mata temple at Deshnok, about 30 km south of Bikaner, is known across the world for the thousands of rats that live inside and are cared for as sacred. Devotees consider it fortunate to see a white one."),
        p("Shoes are left outside, so many visitors carry an old pair of socks that they can discard or wash. Watch your step, keep food closed and follow the temple's photography rules. The temple is very busy during the two Navratri periods, when the road and parking fill quickly. Allow two to three hours for the round trip with darshan."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Deshnok return, about 60 km", "₹660", "₹960", "₹1,200"]],
          "Distance figure only. The local minimum and waiting time make the fare you pay higher; see your written quote."
        ),
      ],
    },
    {
      heading: "Gajner, Kolayat and the desert around Bikaner",
      blocks: [
        p("A half day to the south-west takes you out of the city into open country. Gajner is known for its lake and old hunting palace, now a hotel. Kolayat, a little further, is a pilgrimage town with a lake ringed by ghats and a temple linked to the sage Kapil Muni, with a large fair around the Kartik full moon."),
        p("Entry to hotel property may depend on the management, so ask before counting on a visit inside. In winter the drive is pleasant at any hour; in summer, leave early and carry water."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Gajner and Kolayat return, about 110 km", "₹1,210", "₹1,760", "₹2,200"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Bikaner to Delhi cab and taxi",
      blocks: [
        p("Delhi is about 450 km from Bikaner, and the drive normally takes seven and a half to nine hours with a meal stop. It suits families with plenty of luggage who prefer a door-to-door ride to a station change. A Bikaner to Delhi taxi can be booked one way or as a round trip."),
        p("If you are catching an international flight from Delhi, leave a wide margin for city traffic and possible winter fog. One-way fares normally include part of the car's return journey, so compare the total rather than the rate per kilometre."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Delhi return, about 900 km", "₹9,900", "₹14,400", "₹18,000"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Outstation cabs from Bikaner: distance and fare",
      blocks: [
        p("Use these figures to budget a longer journey before asking for a quote."),
        table(
          ["From Bikaner to", "One-way distance", "Usual time"],
          [
            ["Nagaur", "about 112 km", "2 hours"],
            ["Salasar Balaji", "about 170 km", "3 to 3.5 hours"],
            ["Jodhpur", "about 250 km", "4.5 to 5 hours"],
            ["Ajmer", "about 255 km", "4.5 to 5 hours"],
            ["Jaisalmer", "about 330 km", "5 to 6 hours"],
            ["Jaipur", "about 335 km", "6 to 7 hours"],
            ["Delhi", "about 450 km", "7.5 to 9 hours"],
          ],
          "Approximate road distances; the route chosen changes them."
        ),
        table(
          ["Round trip from Bikaner", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Salasar, about 340 km", "₹3,740", "₹5,440", "₹6,800"],
            ["Jodhpur, about 500 km", "₹5,500", "₹8,000", "₹10,000"],
            ["Jaisalmer, about 660 km", "₹7,260", "₹10,560", "₹13,200"],
            ["Jaipur, about 670 km", "₹7,370", "₹10,720", "₹13,400"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Salasar Balaji and Khatu Shyam yatra by cab",
      blocks: [
        p("Devotees often combine a Bikaner visit with the temples of Shekhawati. Salasar Balaji is about 170 km away, and Khatu Shyam lies further east. Covering both in one long day from Bikaner is tiring, so many families stay a night on the way or continue to Jaipur."),
        p("Weekends, full moon days and the Phalguna fair at Khatu bring very long queues and traffic restrictions. Tell us your darshan plan and the number of older travellers, and we suggest a realistic timing. Offerings and any special passes are arranged by you."),
      ],
    },
    {
      heading: "A two-day Bikaner plan with one car",
      blocks: [
        h3("Day one: the city"),
        p("Arrive, visit Junagarh Fort, walk the haveli lanes, eat near Kote Gate and finish at the cenotaphs."),
        h3("Day two: temple and desert"),
        p("Drive to Deshnok early, return for lunch, then choose Gajner and Kolayat or the camel research centre before an evening train. Keeping one car for both days means your bags can stay in the boot after checkout."),
      ],
    },
    {
      heading: "Food, shopping and short stops",
      blocks: [
        p("Few cities are so closely tied to their snacks. Bikaneri bhujia, papad, rasgulla and other sweets are sold in busy shops across town, and many travellers take home a box or two. Ask for a stop on the way to the station, and leave time for the queue."),
        p("Handicrafts include camel leather goods, miniature painting in the Bikaner style and woollen items. Compare prices and choose your own shops. A driver who is asked not to stop for commission shopping should respect that."),
      ],
    },
    {
      heading: "Bikaner Camel Festival and busy seasons",
      blocks: [
        p("The Camel Festival, usually held in January, brings decorated camels, folk music and large crowds. Rooms and cars fill early, and some roads near the venues are controlled. Check the official dates for your year before booking travel."),
        p("Navratri at Deshnok, the Kolayat fair and winter wedding dates are other busy times. Book early and expect to walk a little further from the parking point."),
      ],
    },
    {
      heading: "Best time to visit Bikaner",
      blocks: [
        p("October to March offers mild days and cold nights, the best weather for forts and open country. Carry a warm layer in December and January, when morning fog can slow highway travel."),
        p("April to June is extremely hot. Sightsee at opening time and again late in the day, drink water often and choose a car with rear air conditioning. July to September is warm with occasional rain and fewer visitors."),
      ],
    },
    {
      heading: "Highway safety and comfort",
      blocks: [
        p("Roads around Bikaner are long and fairly straight, with stretches between towns. Plan a break every two to three hours, keep water in the car and try to finish long drives before late evening, when animals on the road are harder to see."),
        p("Before you set out, save the driver's number and car plate and share the plan with someone at home. Ask the driver to slow down if you feel uneasy at any point; your comfort comes before the clock."),
      ],
    },
    {
      heading: "Weddings, corporate and group travel",
      blocks: [
        p("For weddings, send one list of arrivals, hotels and function timings. We can mix sedans for close family, Innova Crystas for elders and Tempo Travellers for larger groups. Business visitors heading to industrial areas or offices can book by the day, and should mention billing needs at the start."),
        p("For students, sports teams and tour groups, fewer and larger vehicles are easier to manage. Name one coordinator so that changes reach us from a single phone."),
      ],
    },
    {
      heading: "Junagarh Fort visit: what to know before you go",
      blocks: [
        p("Junagarh is unusual among the great forts of Rajasthan because it stands on level ground and not on a hill. That makes it far easier for older visitors and families with small children. Your driver can usually stop close to the entrance, and the walk begins almost at once."),
        p("Inside, a series of courtyards and palaces shows carved stone, painted ceilings, mirror work and rooms decorated in gold. The museum holds royal furniture, weapons and manuscripts. Allow two hours at a steady pace, longer if you like to read the displays. Entry is ticketed, guided visits cover some sections, and photography may carry a separate charge."),
        p("Go soon after opening to avoid tour groups and heat. Tell the driver the time you expect to come out, and call when you reach the last courtyard so that the car is waiting at the gate with the air conditioning on."),
        h3("Pairing the fort with a second stop"),
        p("The old city lanes with their havelis are a short drive away and make a natural next step. Lalgarh Palace is better left for the afternoon, when you want a cooler indoor visit."),
      ],
    },
    {
      heading: "Families and elderly travellers in Bikaner",
      blocks: [
        p("A desert city asks a little planning from families. Keep one main outing for the morning and another for late afternoon, and rest in the hottest hours. Children usually enjoy the camel research centre, where young camels can often be seen, while grandparents may prefer the level courtyards of the fort."),
        p("At Deshnok, think about who will be comfortable walking among rats without shoes. Those who are not can wait in the car or outside the main entrance, and nobody should be hurried into it. Mention walking difficulties, a folding wheelchair or a need for frequent stops when you book, so that the vehicle and timing suit your group."),
        p("For the long road to Delhi or Jaisalmer, carry motion sickness tablets if anyone needs them, light snacks and a shawl, since the air conditioning can feel cold after hours in the seat."),
      ],
    },
    {
      heading: "Airport pickup from Delhi to start your Rajasthan trip",
      blocks: [
        p("International travellers often begin in Delhi and want one company to look after the road from the arrivals hall onwards. Send your flight number, the number of passengers, the number of large bags and your first destination. The driver follows the arrival time, and a name board makes the meeting quick."),
        p("After a night flight, starting straight for Bikaner means a long day. Many guests rest in Delhi first, or break the journey in the Shekhawati towns or Jaipur. We can quote either way. Immigration and baggage can take longer than expected, so do not fix tight plans for the first afternoon."),
        p("A multi-day booking with one car can continue from Bikaner to Jaisalmer, Jodhpur and Udaipur and end at an airport of your choice. The total is written down at the start, with the route listed day by day."),
      ],
    },
    {
      heading: "How to choose a taxi service in Bikaner",
      blocks: [
        p("A low number on a phone call can grow by the end of the trip. Before you agree with any company, including ours, settle the following."),
        ol(
          "Is the whole fare written down, with tolls, parking, allowance and tax?",
          "What is the daily kilometre minimum and the extra-kilometre rate?",
          "How much waiting time is included at temples and monuments?",
          "Will you get the driver's name, number and car plate before pickup?",
          "Is the car registered for commercial use and air conditioned?",
          "What are the advance and cancellation terms?"
        ),
        p("With Go India Cab the fare reaches you before the advance, and the same phone number stays open while you travel."),
      ],
    },
    {
      heading: "Bikaner cab booking and contact number",
      blocks: [
        p("People searching for Bikaner taxi numbers usually want a person to answer. You can call or WhatsApp us on +91-9792-000-555, or book on this page."),
        ol(
          "Enter pickup, drop, date and time in the search box, or send your plan on WhatsApp.",
          "Choose a sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Add your train or flight number and every stop.",
          "Read the written fare and what it includes.",
          "Pay the 15% advance to confirm and receive your driver's details."
        ),
        p("Plans change. Tell us as soon as yours does, so that a new fare can be agreed before the car moves. Cancellation terms are stated at booking. Pay only to the official details given to you."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a taxi in Bikaner cost per km?", answer: "Indicative rates are ₹11 per km for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Your written quote is final." },
    { question: "What is the contact number for a cab in Bikaner?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555 for a written fare and booking." },
    { question: "How far is Deshnok Karni Mata temple from Bikaner?", answer: "Deshnok is about 30 km south of Bikaner, a drive of 40 to 50 minutes." },
    { question: "What is the taxi fare from Bikaner to Deshnok?", answer: "The distance charge for a return of about 60 km starts near ₹660 by sedan, but a local minimum and waiting time apply, so ask for the written fare." },
    { question: "How long does a Bikaner to Delhi cab take?", answer: "It takes about seven and a half to nine hours for roughly 450 km, depending on traffic and fog." },
    { question: "What is the Bikaner to Delhi taxi fare?", answer: "The kilometre charge for a round trip of about 900 km is roughly ₹9,900 by sedan, ₹14,400 by SUV and ₹18,000 by Innova Crysta. Ask for a one-way quote if you are not returning." },
    { question: "Can I see Bikaner in one day?", answer: "Yes, one day covers Junagarh Fort, the havelis, Lalgarh Palace and the camel research centre. Add a second day for Deshnok and Gajner." },
    { question: "Will a driver meet me at the station with a name board?", answer: "Ask for it when booking. Share your train number and coach, and you receive the driver's name and number in advance." },
    { question: "Is there an airport in Bikaner?", answer: "Yes, a small airport at Nal about 15 km from the city with limited flights. Many travellers arrive by train or via Delhi or Jodhpur." },
    { question: "Which car is best for a long drive from Bikaner?", answer: "An Innova Crysta is the most comfortable for families and older travellers. A sedan is enough for two people with light luggage." },
    { question: "Do fares include tolls and parking?", answer: "The written quote states what is included and what is extra. Confirm tolls, parking, driver allowance and state tax before paying." },
    { question: "Can I book a cab from Bikaner to Jaisalmer?", answer: "Yes, the drive is about 330 km and takes five to six hours. Book it one way or as part of a longer tour." },
    { question: "Can the cab wait while we take darshan?", answer: "Yes, a return or half-day booking includes waiting time as stated in your quote." },
    { question: "How early should I book a taxi in Bikaner?", answer: "A day or two ahead is usually enough, but book weeks ahead for the Camel Festival, Navratri and winter weddings." },
    { question: "Can I change my plan after booking?", answer: "Yes, tell us early. A new stop or date may change the fare, which is agreed with you before travel." },
  ],
}
