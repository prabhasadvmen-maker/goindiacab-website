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

export const KOTA: CityPageData = {
  path: "/cab-service-in-kota",
  name: "Kota",
  state: "Rajasthan",
  metaTitle: "Kota Taxi Service: Sedan Cab ₹11/km",
  metaDescription:
    "Taxi service in Kota: sedan ₹11/km, SUV ₹16, Innova Crysta ₹20. Junction pickup, coaching visits, Chambal sightseeing, Jaipur cabs.",
  keywords: [
    "taxi service in kota",
    "cab service in kota",
    "cab service in kota rajasthan",
    "cabs in kota rajasthan",
    "kota taxi",
    "kota cab",
    "cab booking kota",
    "kota taxi booking",
    "book cab in kota",
    "best taxi service in kota",
    "kota taxi contact number",
    "delhi to kota cab",
  ],
  h1: "Taxi Service in Kota for Students and Families",
  h1Tagline: "Station, Local, Sightseeing and Outstation Taxi",
  intro:
    "Kota grew up beside the Chambal and is now known across India for the students who come to prepare for entrance exams. Parents arrive at the junction with bags and bedding, visitors walk the riverfront in the evening and travellers head out to Bundi, Chittorgarh or Jaipur. This page explains taxi service in Kota: per-km rates, the vehicle list, station pickup, local and sightseeing hire, day trips, outstation fares and the questions people ask before booking.",
  quick: {
    q: "What is the taxi fare in Kota?",
    a: "Kota taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Local trips carry a minimum fare, and tolls, parking, driver allowance and state charges appear in your written quote before you pay the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: COVER,
  photos: { 2: CUST.welcomeSign, 7: CUST.besideCar, 13: CP.tempoLed, 20: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Kota",
    cover: { src: COVER.src, alt: COVER.alt, position: "50% 40%" },
    newFleet: true,
    moreHref: "/taxi/rajasthan-taxi-service-from-delhi",
    moreLabel: "Delhi to Rajasthan taxi",
    ctaLabel: "Get Kota Cab Fare",
  },
  offers: ["Kota railway station transfer", "Kota local cab hire", "Kota sightseeing cab", "Outstation taxi from Kota"],
  related: [
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "about 250 km away" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "lakes and palaces, about 285 km" },
    { label: "Cab service in Ajmer", href: "/cab-service-in-ajmer", note: "the Dargah, about 200 km" },
    { label: "Cab service in Alwar", href: "/cab-service-in-alwar", note: "Sariska and Bhangarh side" },
    { label: "Cab service in Pushkar", href: "/cab-service-in-pushkar", note: "the holy lake" },
    { label: "Cab service in Jodhpur", href: "/cab-service-in-jodhpur", note: "the Blue City" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
  ],
  sections: [
    {
      heading: "Taxi service in Kota: who books a cab here",
      blocks: [
        p("Kota has its own pattern of travel. In admission season families step off overnight trains with trunks and mattresses. During the year parents visit for a weekend, and students go home for festivals. Alongside them are industrial visitors, wedding guests and travellers exploring the Hadoti region. Tell us which you are, and the car, timing and fare are easy to set."),
        ol(
          "**Station transfer.** From Kota Junction or Dakaniya Talav to your hotel or hostel.",
          "**Local cab hire.** A few hours or a full day for errands around the coaching areas.",
          "**Sightseeing cab.** The riverfront, City Palace, Kishore Sagar and Garadia Mahadev.",
          "**Day trip.** Bundi, Keshoraipatan, Baroli, Jhalawar and Gagron.",
          "**Outstation taxi.** Jaipur, Udaipur, Ajmer, Indore, Ujjain and Delhi.",
          "**Group and wedding cars.** Several vehicles or a Tempo Traveller on one schedule."
        ),
        p("Go India Cab books a vehicle with a driver. Tickets, boat rides, guides and hotel rooms are separate."),
      ],
    },
    {
      heading: "Kota taxi rates and vehicle list",
      blocks: [
        p("These indicative per-km rates are the ones we publish for our other North India routes. With luggage-heavy trips common in Kota, choose by bags as well as seats."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Station runs, couples, local work"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with student luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Long highway drives, elders"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Wedding and tour groups"],
          ],
          "Indicative rates. The written quote for your date is final."
        ),
        h3("Which car for hostel luggage?"),
        p("A sedan boot takes two medium suitcases. If you are moving a student in or out with a trunk, bedding, a fan and boxes of books, ask for an SUV. An Innova Crysta is the comfortable choice for a family driving home through the night. For nine or more guests, one [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) is simpler than several cars."),
        h3("What changes the fare"),
        p("Outstation hire normally has a daily kilometre minimum, night travel may add a driver charge and festival weeks push demand up. Ask for the minimum, the extra-kilometre rate and every inclusion in writing."),
      ],
    },
    {
      heading: "Kota Junction pickup and station transfers",
      blocks: [
        p("Kota Junction is on the main Delhi to Mumbai line, so many long-distance trains stop here at all hours. Dakaniya Talav, on the other side of town, serves some trains and is closer to several coaching and hostel areas. Check which station is printed on your ticket before you book."),
        p("Send the train number, coach and arrival time. The driver follows the running status and shares a name, mobile number and car plate. Agree the exit side in advance, as platforms open to different roads."),
        p("Kota has no regular scheduled passenger flights at present. Travellers who fly usually use Jaipur or Udaipur airport and continue by road, so keep a generous margin for the four to six hour drive and check for any change in flight services."),
        table(
          ["From Kota Junction to", "Approximate distance", "Usual time"],
          [
            ["City Palace area", "about 6 km", "20 minutes"],
            ["Talwandi and coaching areas", "about 10 km", "25 to 35 minutes"],
            ["Dakaniya Talav station", "about 10 km", "25 minutes"],
            ["Bundi", "about 40 km", "1 hour"],
          ],
          "Approximate figures; traffic and class timings change them."
        ),
      ],
    },
    {
      heading: "A cab for parents visiting students in Kota",
      blocks: [
        p("A weekend visit is short and full. Parents want to see the hostel or rented room, speak with the institute, buy supplies, perhaps see a doctor and share a meal before the return train. Booking one car for the day is calmer than finding an auto rickshaw at every point."),
        p("Give us the hostel name and area, the institute and your train time. The driver plans the order around class timings, since roads near coaching centres fill when batches change. If a meeting runs late, call the driver and the waiting is counted at the rate stated in your quote."),
        h3("Admission and move-out days"),
        p("In spring and summer many families arrive or leave together. Cars are in demand, so book once your date is fixed and mention the luggage. If you are taking a student home by road, a one-way cab can collect everything from the door and deliver it to yours."),
      ],
    },
    {
      heading: "Local cab hire in Kota",
      blocks: [
        p("A local package gives you a car and driver for a set number of hours and kilometres within the city. It suits shopping, medical appointments, bank and office work or a family function. Extra hours and kilometres are charged at the rate written in your quote."),
        p("Be ready at the pickup time and share the full list of stops. Lanes in the older parts of town can be narrow, so the driver may stop at the nearest open corner. For a hospital visit, tell us whether the patient needs help getting in or has a folding wheelchair. A cab is not an ambulance; for an emergency, call emergency services."),
      ],
    },
    {
      heading: "Kota sightseeing cab: one full day",
      blocks: [
        p("The city has more to show than its classrooms. A single day covers the main places at an easy pace."),
        ol(
          "**Morning:** City Palace and the Rao Madho Singh museum.",
          "**Late morning:** Godavari Dham temple.",
          "**Midday:** lunch, then Chambal Garden beside the river.",
          "**Afternoon:** Seven Wonders Park and the view of Jag Mandir on Kishore Sagar.",
          "**Evening:** the Chambal River Front with its ghats and lighting."
        ),
        p("Opening days, entry tickets and boat services vary with season and river level, so check for your date. The driver waits at the parking point for each stop and can change the order if something is closed."),
      ],
    },
    {
      heading: "Garadia Mahadev and the Chambal gorge",
      blocks: [
        p("Garadia Mahadev is the view Kota is proudest of: the Chambal making a wide bend deep inside a rocky gorge, seen from a cliff near a small Shiva shrine. It is roughly 25 km from the city, in a protected forest area, and the last stretch is rough."),
        p("Entry rules and timings are set by the forest department and may include a fee for people and vehicles. Go in the morning or late afternoon, wear firm shoes and keep well back from the edge, which has sheer drops. It is especially green just after the monsoon, when the track can also be muddy."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Garadia Mahadev return, about 50 km", "₹550", "₹800", "₹1,000"]],
          "Distance figure only. The local minimum, forest fees and waiting time make the total higher."
        ),
      ],
    },
    {
      heading: "Kota to Bundi taxi",
      blocks: [
        p("Bundi, about 40 km away, is a favourite half day. It has a palace with celebrated wall paintings, the Taragarh fort on the hill above, carved stepwells and blue-washed lanes. It is quieter than the larger tourist towns and rewards slow walking."),
        p("Leave by nine, visit the palace first, then the stepwells, and have lunch before returning. The climb to the fort is steep and uneven, so judge it by your party's fitness. Keshoraipatan, with its old temple on the Chambal, can be added from the Kota side with a small detour."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Bundi return, about 80 km", "₹880", "₹1,280", "₹1,600"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Baroli, Jhalawar and Gagron day trips",
      blocks: [
        p("The wider Hadoti region holds sites that many visitors never hear of."),
        h3("Baroli temples"),
        p("Near Rawatbhata, about 50 km from Kota, the Baroli group is known for finely carved stone temples in a calm setting. It combines well with a view of the Chambal on the way."),
        h3("Jhalawar and Gagron"),
        p("Jhalawar is about 85 km south. Close to it stands Gagron Fort, surrounded on several sides by water and listed with the hill forts of Rajasthan. Jhalrapatan's Sun temple can be added. This is a full day, so start early."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Jhalawar and Gagron, about 200 km", "₹2,200", "₹3,200", "₹4,000"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Kota to Jaipur and Udaipur cabs",
      blocks: [
        p("Jaipur is about 250 km from Kota, usually four and a half to five and a half hours by road. It is the common choice for flights and for government work. Udaipur is about 285 km, five to six hours, and can be routed past Chittorgarh to see the great fort on the way."),
        p("One-way fares normally include part of the car's return journey, so compare the total. For an airport drop, share your flight time and leave room for city traffic at the far end. Our [cab service in Jaipur](/popular-routes/cab-service-in-jaipur) and [cab service in Udaipur](/cab-service-in-udaipur) pages describe what to do on arrival."),
        table(
          ["Round trip from Kota", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Chittorgarh, about 360 km", "₹3,960", "₹5,760", "₹7,200"],
            ["Jaipur, about 500 km", "₹5,500", "₹8,000", "₹10,000"],
            ["Udaipur, about 570 km", "₹6,270", "₹9,120", "₹11,400"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Delhi to Kota cab and the return",
      blocks: [
        p("Delhi is roughly 500 km away. The drive usually takes seven and a half to nine hours, depending on the route, traffic and fog. Trains are frequent, but a car makes sense for a family with heavy luggage moving a student in or out, since nothing has to be carried across platforms."),
        p("Leave early to clear the city, plan two breaks and avoid pressing on when tired. A round trip with one driver can include a night in Kota, and the cost of the driver's stay or allowance is stated in the quote."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Delhi return, about 1,000 km", "₹11,000", "₹16,000", "₹20,000"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Outstation distances from Kota",
      blocks: [
        p("Use these figures to plan before asking for a quote."),
        table(
          ["From Kota to", "One-way distance", "Usual time"],
          [
            ["Bundi", "about 40 km", "1 hour"],
            ["Sawai Madhopur (Ranthambore)", "about 120 km", "2.5 to 3 hours"],
            ["Chittorgarh", "about 180 km", "3 to 3.5 hours"],
            ["Ajmer", "about 200 km", "3.5 to 4.5 hours"],
            ["Jaipur", "about 250 km", "4.5 to 5.5 hours"],
            ["Ujjain", "about 260 km", "5 to 6 hours"],
            ["Udaipur", "about 285 km", "5 to 6 hours"],
            ["Khatu Shyam", "about 330 km", "6 to 7 hours"],
            ["Delhi", "about 500 km", "7.5 to 9 hours"],
          ],
          "Approximate road distances; the route chosen changes them."
        ),
        p("Pilgrim trips to Ujjain or Khatu Shyam are long for a single day. Plan a night's halt when elders or small children are travelling."),
      ],
    },
    {
      heading: "Wedding, corporate and group travel",
      blocks: [
        p("For a wedding, send one sheet with arrival trains, times, hotel names and function hours. We suggest a mix of sedans for quick runs, Innova Crystas for close family and Tempo Travellers for larger groups. Name one coordinator so changes reach us from a single phone."),
        p("Visitors to industrial units and offices around the city can book by the day. If a company bill is needed, say so while booking, and share the gate and visitor rules of the site so the driver is not held outside without notice."),
      ],
    },
    {
      heading: "Food, shopping and short stops",
      blocks: [
        p("Kota kachori is the snack the city is known for, usually eaten hot with chutney. Kota Doria, a light woven fabric with a fine checked pattern, is the classic thing to take home, and the weaving village of Kaithoon lies not far from town. Kota stone, used for floors across India, comes from the region."),
        p("If you want to visit a weaver or a particular market, add it to the plan so the time is counted. Compare prices and choose your own shop. You are free to decline any stop you did not ask for."),
      ],
    },
    {
      heading: "Dussehra fair and busy dates",
      blocks: [
        p("Kota's Dussehra fair, held in September or October according to the lunar calendar, is one of the best known in Rajasthan and runs for many days with large crowds. Roads near the fair ground may be restricted and parking moved further away."),
        p("Entrance exam dates, result days and the start of new batches also fill trains and cars. Book early for these, allow extra time and agree a clear pickup point away from the densest crowd."),
      ],
    },
    {
      heading: "Best time to visit Kota",
      blocks: [
        p("October to March is pleasant for sightseeing, with cool mornings in December and January. April to June is very hot, so travel early and late and choose a car with good rear cooling. July to September brings rain, full waterfalls and a green gorge, along with slippery paths and occasional road diversions near rivers."),
        p("In the monsoon, never ask a driver to cross a flooded causeway. Waiting or taking a longer road is always the right choice."),
      ],
    },
    {
      heading: "Safety and comfort on the road",
      blocks: [
        p("Before a ride, check that the car plate matches the details you received and share them with a family member. This matters most for students and solo travellers. Keep the company's number saved, and call during the trip if anything feels wrong."),
        p("On night journeys, sit where you are comfortable, ask for a break when you need one and tell the driver to slow down if you feel uneasy. A good driver will welcome a clear request."),
      ],
    },
    {
      heading: "A two-day Kota and Bundi plan with one car",
      blocks: [
        h3("Day one: Kota"),
        p("Start at the City Palace while the courtyards are cool, move on to Godavari Dham and lunch, spend the afternoon around Kishore Sagar and keep the evening for the riverfront. If you have family studying here, place the hostel or institute visit in the middle of the day and let sightseeing flow around it."),
        h3("Day two: Bundi or the gorge"),
        p("Drive to Bundi after breakfast for the palace and stepwells and return by mid afternoon, or choose Garadia Mahadev in the morning with a relaxed lunch afterwards. Either way there is time to reach an evening train."),
        p("One booking for both days means the same driver, a known vehicle and bags that can stay in the boot after checkout. It also lets you swap the order on the day if the weather changes or a museum is closed."),
      ],
    },
    {
      heading: "How to choose the best taxi service in Kota",
      blocks: [
        p("A cheap figure quoted on a call can grow by the end of the day. Settle these points with any company, including ours."),
        ol(
          "Is the full fare written down with tolls, parking, allowance and tax?",
          "What is the daily minimum and the extra-kilometre rate?",
          "How much waiting time is included?",
          "Will you get the driver's name, number and car plate before pickup?",
          "Is the car registered for commercial use and air conditioned?",
          "What are the advance and cancellation terms?"
        ),
        p("With Go India Cab the fare reaches you before the 15% advance, and you pay only to the official details given with your booking."),
      ],
    },
    {
      heading: "Cab booking in Kota and contact number",
      blocks: [
        p("To book a cab in Kota, or if you are looking for a taxi contact number, call or WhatsApp +91-9792-000-555 or use the form on this page."),
        ol(
          "Enter pickup, drop, date and time in the search box, or send your plan on WhatsApp.",
          "Choose a sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Add your train number, hostel or hotel name and every stop.",
          "Read the written fare and what it includes.",
          "Pay the advance to confirm and receive your driver's details."
        ),
        p("If the date or plan changes, tell us early. A new stop or longer wait can change the fare, which is agreed with you before the car moves."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a taxi in Kota cost per km?", answer: "Indicative rates are ₹11 per km for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. Your written quote is final." },
    { question: "What is the Kota taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555 for a written fare and booking." },
    { question: "Can a cab pick me up from Kota Junction at night?", answer: "Yes, book in advance with your train number so the driver follows the running status." },
    { question: "Is there an airport in Kota?", answer: "Kota has no regular scheduled passenger flights at present. Most people fly to Jaipur or Udaipur and continue by road." },
    { question: "Can parents hire a cab for a full day in Kota?", answer: "Yes, a local package gives you a car and driver for set hours and kilometres, which suits hostel, institute and shopping visits." },
    { question: "Can a taxi carry a student's full luggage home?", answer: "Yes, mention the number of trunks and boxes. An SUV or Innova Crysta is usually needed for a full move." },
    { question: "How far is Bundi from Kota by taxi?", answer: "About 40 km, or roughly an hour each way." },
    { question: "What is the Kota to Jaipur taxi fare?", answer: "The kilometre charge for a return of about 500 km is roughly ₹5,500 by sedan, ₹8,000 by SUV and ₹10,000 by Innova Crysta. Ask for a one-way quote if you are not returning." },
    { question: "How long does a Delhi to Kota cab take?", answer: "Usually seven and a half to nine hours for about 500 km, depending on route, traffic and fog." },
    { question: "Is Garadia Mahadev open all year?", answer: "Access is controlled by the forest department and can change with weather, so check before you go." },
    { question: "Which car is best for a family?", answer: "An Innova Crysta suits families of up to six on long drives. A sedan is enough for two people with light luggage." },
    { question: "Are tolls and parking included?", answer: "Your written quote states what is included and what is extra. Confirm tolls, parking, driver allowance and state tax before paying." },
    { question: "Can I book a one-way cab from Kota?", answer: "Yes, one-way drops to Jaipur, Udaipur, Delhi and other cities are available on request with a written fare." },
    { question: "How early should I book a cab in Kota?", answer: "A day ahead is usually enough, but book earlier for admission season, exam dates, Dussehra and weddings." },
  ],
}
