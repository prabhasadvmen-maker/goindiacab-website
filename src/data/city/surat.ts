import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."
const HEAD = ["Trip", "Sedan", "SUV", "Innova Crysta"]

export const SURAT: CityPageData = {
  path: "/cab-service-in-surat",
  name: "Surat",
  state: "Gujarat",
  metaTitle: "Surat Taxi Service: Mumbai Innova ₹20/km",
  metaDescription:
    "Surat taxi with Innova Crysta at ₹20/km for Mumbai and airport runs. Sedan and SUV cabs, station pickup, local hire. Call 9792-000-555.",
  keywords: [
    "taxi service in surat",
    "surat to mumbai cab",
    "surat to mumbai taxi",
    "mumbai to surat cab",
    "mumbai to surat taxi",
    "mumbai airport to surat taxi",
    "surat to mumbai airport cab",
    "surat to mumbai airport taxi",
    "surat to ahmedabad cab",
    "one way cab surat",
    "cab booking in surat",
  ],
  heroHeading: "Taxi Service in Surat: Mumbai Cab & Airport Taxi",
  h1: "Surat Taxi Service for Mumbai and Airport Trips",
  h1Tagline: "Local, Airport, Mumbai and Outstation Cab Booking",
  intro:
    "Surat runs on schedules. Diamond offices open early, textile markets load through the day, Hazira plants change shifts and families travel to Mumbai for flights at any hour. This page explains taxi service in Surat in full: per-km rates, the vehicle list, airport and station transfers, the Surat to Mumbai cab in both directions, local hire, day trips, outstation fares and the questions people ask before booking.",
  quick: {
    q: "How much does a taxi service in Surat cost?",
    a: "Surat taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Local and airport trips carry a minimum fare, and tolls, parking, driver allowance and state charges are written in your quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.arrivalSign,
  photos: { 2: CUST.welcomeSign, 8: CP.innova, 15: CUST.innovaGuests, 22: CP.tempoLed, 29: CUST.besideCar },
  layout: "route",
  route: {
    badge: "Go India Cab – Surat",
    cover: { src: CUST.arrivalSign.src, alt: CUST.arrivalSign.alt, position: "50% 45%" },
    newFleet: true,
    moreHref: "/cab-service-in-ahmedabad",
    moreLabel: "Ahmedabad cab service",
    ctaLabel: "Get Surat Cab Fare",
  },
  offers: ["Surat to Mumbai cab", "Surat airport and station taxi", "Local 4 hour and 8 hour hire", "Outstation and one-way cab"],
  related: [
    { label: "Cab service in Navsari", href: "/cab-service-in-navsari", note: "Dandi memorial and the old Parsi town" },
    { label: "Cab service in Valsad", href: "/cab-service-in-valsad", note: "Tithal beach, Dharampur and Saputara" },
    { label: "Cab service in Vapi", href: "/cab-service-in-vapi", note: "for Daman, Silvassa and Mumbai" },
    { label: "Cab service in Bharuch", href: "/cab-service-in-bharuch", note: "Ankleshwar, Dahej and Narmada side" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 265 km away" },
    { label: "Cab service in Mumbai", href: "/cab-service-in-mumbai", note: "airport and city taxi" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "Dwarka and Somnath cabs" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "Baroda taxi" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "lakes and palaces" },
    { label: "Cab service in Mount Abu", href: "/cab-service-in-mount-abu", note: "the hill station" },
    { label: "Statue of Unity cab, Ekta Nagar", href: "/cab-service-in-ekta-nagar", note: "155 km, Statue of Unity" },
  ],
  sections: [
    {
      heading: "Taxi service in Surat: the bookings people make",
      blocks: [
        p("A car with a driver solves different problems for different people in Surat. A trader needs a full day between Varachha, the Ring Road markets and a factory. A family needs a drop to Mumbai airport at midnight. Visitors need a pickup from the station with bags. Pick the type of hire that matches your plan."),
        ol(
          "**Airport transfer.** Surat airport, or the airports at Mumbai and Ahmedabad.",
          "**Station transfer.** Surat railway station or Udhna.",
          "**Local hire.** Set hours and kilometres inside the city.",
          "**One-way cab.** A single drop to another town.",
          "**Round trip.** The same vehicle there and back.",
          "**Group travel.** A Tempo Traveller for weddings, staff and pilgrimages."
        ),
        p("Go India Cab provides the vehicle and driver. Entry tickets, temple passes and hotels are booked separately."),
      ],
    },
    {
      heading: "Surat cab rates and vehicle list",
      blocks: [
        p("These indicative per-km rates match our other India city pages. The written quote for your date and route is what you pay."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Business trips, airport drops"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with suitcases"],
            ["Innova Crysta", "6 to 7", "₹20", "Mumbai runs, elders, long days"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Wedding and staff groups"],
          ],
          "Indicative rates. Extras are listed in the quote."
        ),
        h3("Which vehicle to choose"),
        p("A sedan is the economical choice for one to three people with modest luggage. International travel usually means large suitcases, so an SUV is safer for a Mumbai airport run. The Innova Crysta gives the best seats for a five hour highway day."),
        h3("Groups"),
        p("Nine or more people move better together. A [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) avoids splitting a family across cars and arriving at different times."),
      ],
    },
    {
      heading: "Surat airport taxi: pickup and drop",
      blocks: [
        p("Surat airport is on the Dumas road, to the south west of the city centre. Give your flight number at booking so that the driver follows the real arrival time, and agree the pickup point once you have your bags."),
        p("For a departure, the drive from Adajan, Vesu or Piplod is usually short, while Varachha, Katargam or Kamrej need more time, especially across the river bridges at peak hours. Leave a margin beyond the airline's reporting time. Parking or entry charges are stated in the quote or paid at actual."),
      ],
    },
    {
      heading: "Surat to Mumbai cab",
      blocks: [
        p("This is the most important outstation route from the city. Mumbai is about 285 km away, usually five to six hours by road, and longer if you reach the Mumbai suburbs at rush hour. Travellers go for business meetings, medical appointments, visa interviews and family visits."),
        p("A one-way Surat to Mumbai taxi drops you at your door. A same day return suits a single appointment but makes a very long day, so start before dawn. Give the exact Mumbai area, since Borivali and Colaba are far apart in time."),
        table(HEAD, [["Mumbai return, about 570 km", "₹6,270", "₹9,120", "₹11,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Surat to Mumbai airport taxi",
      blocks: [
        p("Flying out of Mumbai from Surat needs careful timing. Allow about five to six hours on the road, then add a generous buffer for traffic entering the city, on top of the airline's reporting time of around three to four hours for international flights."),
        p("Tell us the terminal and flight time and we will suggest a pickup hour. Night travel is usually quicker on the roads, but sleep on the back seat only after confirming the plan with your driver. During heavy monsoon rain, leave even earlier."),
      ],
    },
    {
      heading: "Mumbai airport to Surat taxi",
      blocks: [
        p("After a long flight, a car waiting outside the terminal is a relief. Share the flight number and terminal so the driver can follow delays. Immigration and baggage can take an hour or more, so meet at the agreed point once you are out."),
        p("Keep a local phone connection or airport WiFi to reach the driver. The fare for a one-way pickup includes some cost for the car's run to the airport, so compare the total amount."),
      ],
    },
    {
      heading: "Mumbai to Surat cab for business and family",
      blocks: [
        p("Buyers from Mumbai visit Surat's diamond units and textile markets through the week, and families come for weddings. A round trip keeps the car with you between meetings. Share the market name or office address, as parking can be tight around the Ring Road."),
        p("Stops at Vapi or Navsari can be added if mentioned while booking, so that the extra distance and time appear in the quote."),
      ],
    },
    {
      heading: "Local cab hire in Surat",
      blocks: [
        p("A local package keeps one car with you for several hours. It suits shopping for a wedding, hospital visits, bank work or showing guests the city. Common shapes are four hours with 40 kilometres and eight hours with 80 kilometres."),
        p("Ask for the current package price and the rate for each extra hour and kilometre before you start. Waiting is part of the hire, so there is no rebooking between stops."),
      ],
    },
    {
      heading: "Areas we cover in Surat",
      blocks: [
        p("Pickups are arranged across the city, including Adajan, Pal, Rander, Vesu, Piplod, City Light, Athwa, Udhna, Varachha, Katargam and Kamrej, as well as Sachin, Hazira and Navsari."),
        p("Send the society name, gate and a landmark. Several areas look alike after dark, and a shared live location saves time."),
      ],
    },
    {
      heading: "Surat railway station and Udhna pickup",
      blocks: [
        p("Surat station is one of the busiest on the line between Mumbai, Ahmedabad and Delhi. Trains halt briefly, so keep luggage ready near the door. Send your train and coach number, and agree which side you will exit."),
        p("Some trains use Udhna instead. Check your ticket carefully and tell us the station name exactly, because a mistake costs half an hour in traffic."),
      ],
    },
    {
      heading: "Surat to Ahmedabad cab",
      blocks: [
        p("Ahmedabad is about 265 km north, usually four and a half to five hours. People travel for government work, flights, exhibitions and family events. A return in one day is possible with an early start."),
        p("For city sights and airport details at the other end, see our [cab service in Ahmedabad](/cab-service-in-ahmedabad) page."),
        table(HEAD, [["Ahmedabad return, about 530 km", "₹5,830", "₹8,480", "₹10,600"]], KM_NOTE),
      ],
    },
    {
      heading: "Surat to Vadodara and Bharuch",
      blocks: [
        p("Vadodara is about 155 km away and Bharuch about 70 km. Both are steady routes for industry, education and relatives. A half day or full day round trip is comfortable."),
        p("Highway works and the river crossings near Bharuch can slow traffic, so build a little slack into meeting times."),
        table(
          HEAD,
          [
            ["Bharuch return, about 140 km", "₹1,540", "₹2,240", "₹2,800"],
            ["Vadodara return, about 310 km", "₹3,410", "₹4,960", "₹6,200"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "One-way cab from Surat",
      blocks: [
        p("Choose a one-way booking when you will not return in the same vehicle, for example when flying onward from another city or moving with household bags. It is priced on the route, not as half of a round trip, because the car has to come back."),
        p("If you might return within a day or two, ask for both figures and compare them. Availability is better with a day's notice."),
      ],
    },
    {
      heading: "Dumas, Suvali and Dandi day trips",
      blocks: [
        p("Dumas beach, about 20 km from the centre, is the quick evening outing, with snack stalls along the front. Suvali, beyond Hazira, is quieter. Dandi, where the Salt March ended, has a memorial that rewards an unhurried visit."),
        p("Tides and currents on this coast can be dangerous. Follow posted warnings, keep children close and do not drive onto the sand."),
        table(
          HEAD,
          [
            ["Dumas return, about 40 km", "₹440", "₹640", "₹800"],
            ["Dandi return, about 100 km", "₹1,100", "₹1,600", "₹2,000"],
          ],
          "Distance figures only. The local minimum and waiting time raise the amount payable."
        ),
      ],
    },
    {
      heading: "Surat city sightseeing by cab",
      blocks: [
        p("Surat is better known for work than for monuments, yet a pleasant day can be put together."),
        ol(
          "**Surat Castle** by the Tapi, restored as a heritage site.",
          "**The old Dutch and English cemeteries**, reminders of the trading port.",
          "**Science centre** or a museum for families.",
          "**Sarthana Nature Park** with children.",
          "**Gopi Talav** and the riverfront towards evening."
        ),
        p("Opening days and timings differ, so check before setting out."),
      ],
    },
    {
      heading: "Statue of Unity from Surat",
      blocks: [
        p("The Statue of Unity at Ekta Nagar, about 155 km away, is a popular long day. Book entry and gallery tickets in advance, and remember that the main site is usually closed on Mondays."),
        p("Visitors move inside the area by the authority's shuttle from the parking, so fix a meeting time with your driver."),
        table(HEAD, [["Statue of Unity return, about 310 km", "₹3,410", "₹4,960", "₹6,200"]], KM_NOTE),
      ],
    },
    {
      heading: "Daman and Saputara weekend trips",
      blocks: [
        p("Daman, about 115 km south, offers sea forts and beaches for a short break. Saputara, about 160 km inland, is Gujarat's hill station, green and cool during and after the monsoon."),
        p("Hill bends on the Saputara road call for daylight driving. Liquor laws differ between Daman and Gujarat: carrying alcohol back into Gujarat is an offence, and no driver will allow it in the car."),
        table(
          HEAD,
          [
            ["Daman return, about 230 km", "₹2,530", "₹3,680", "₹4,600"],
            ["Saputara return, about 320 km", "₹3,520", "₹5,120", "₹6,400"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Shirdi and Nashik pilgrimage by cab",
      blocks: [
        p("Devotees from Surat often drive to Shirdi, about 300 km, and to Nashik and Trimbakeshwar, about 240 km. The route crosses hilly country into Maharashtra."),
        p("Darshan passes and queue times decide the day, so a night halt is kinder for elders. State tax for the vehicle applies and belongs in your quote."),
        table(
          HEAD,
          [
            ["Nashik return, about 480 km", "₹5,280", "₹7,680", "₹9,600"],
            ["Shirdi return, about 600 km", "₹6,600", "₹9,600", "₹12,000"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Distances from Surat at a glance",
      blocks: [
        table(
          ["From Surat to", "One-way distance", "Usual time"],
          [
            ["Navsari", "about 35 km", "1 hour"],
            ["Bharuch", "about 70 km", "1.5 hours"],
            ["Daman", "about 115 km", "2.5 hours"],
            ["Vadodara", "about 155 km", "3 hours"],
            ["Saputara", "about 160 km", "3.5 to 4 hours"],
            ["Nashik", "about 240 km", "5 to 6 hours"],
            ["Ahmedabad", "about 265 km", "4.5 to 5 hours"],
            ["Mumbai", "about 285 km", "5 to 6 hours"],
            ["Shirdi", "about 300 km", "6 to 7 hours"],
          ],
          "Approximate road distances. Traffic, rain and route choice change the time."
        ),
      ],
    },
    {
      heading: "Diamond and textile business travel",
      blocks: [
        p("Visiting buyers, auditors and designers often need to cover several addresses in a day. One car saves the hunt for transport between Mahidharpura, Varachha, the Ring Road markets and the factory belts."),
        p("Send the meeting list in order, with contact numbers. If you carry samples or valuables, do not leave them in the car, and follow your company's own security rules. A taxi is not a secured transport service."),
      ],
    },
    {
      heading: "Hazira and industrial transfers",
      blocks: [
        p("Plants and ports at Hazira, along with units at Sachin and Kamrej, bring engineers and contractors who land at odd hours. A pre-booked car takes them from the airport or station to the gate."),
        p("Share the gate pass rules, contact person and billing details. Regular schedules can be sent weekly so that vehicles are kept ready."),
      ],
    },
    {
      heading: "Wedding and event transport",
      blocks: [
        p("Surat weddings are large and busy, with guests arriving from Mumbai, Ahmedabad and abroad. Venues are often outside the centre."),
        p("Make one sheet of arrivals and function timings and name a coordinator. Sedans can handle single arrivals, Innova Crystas the close family and Tempo Travellers the groups. Confirm cars as soon as the date is fixed."),
      ],
    },
    {
      heading: "Navratri, Diwali and Uttarayan travel",
      blocks: [
        p("Festival weeks change everything. Navratri nights end late, Diwali sends many families out of town and Uttarayan fills the air with kite strings. Cars are booked early and roads near venues are slow."),
        p("Book well ahead for these dates and keep pickup points a little away from crowds."),
      ],
    },
    {
      heading: "Monsoon driving around Surat",
      blocks: [
        p("From June to September heavy showers can flood underpasses and slow the highway to Mumbai, especially through the hilly stretch near the state border. Visibility drops and trucks move slowly."),
        p("Add an hour or more to airport runs in heavy rain, and trust the driver when a route change or a pause is advised."),
      ],
    },
    {
      heading: "Best time to travel",
      blocks: [
        p("October to February is pleasant for road trips and sightseeing. March to June is hot and humid, so begin early. The monsoon turns Saputara and the southern hills lush, at the price of slower roads."),
        p("Weekend and holiday departures towards Daman and Saputara fill quickly."),
      ],
    },
    {
      heading: "Food on the way",
      blocks: [
        p("Surat is famous for its food: locho, undhiyu in winter, sev khamani and ghari during the autumn festival. Ask your driver for a clean, busy counter."),
        p("On the Mumbai highway there are many vegetarian restaurants. Agree the length of a meal stop if a flight is waiting."),
      ],
    },
    {
      heading: "Families and senior citizens",
      blocks: [
        p("Plan breaks every two to three hours on long runs, keep medicines and water within reach and choose a larger car if someone needs to stretch. Mention a child seat or folding wheelchair while booking."),
        p("A patient who must lie down needs an ambulance, not a taxi. Call emergency services for anything urgent."),
      ],
    },
    {
      heading: "Safety on night and highway rides",
      blocks: [
        p("Match the number plate with your booking message before you sit, and share the driver's details with family. Ask to stop for tea whenever you need, and never push a driver to overtake or speed."),
        p("For very long days, a night halt is safer than a tired return."),
      ],
    },
    {
      heading: "What your written quote should include",
      blocks: [
        p("Check the vehicle type, pickup and drop, dates, included kilometres and hours, and the rate beyond them. It should say whether tolls, parking, state tax and driver allowance are inside the figure."),
        p("Keep the message. If the plan changes, ask for the new amount in writing before agreeing."),
      ],
    },
    {
      heading: "Payments, changes and cancellations",
      blocks: [
        p("The booking is confirmed once the 15% advance is received and driver details are shared. Pay the balance as your quote states, by cash, UPI or card where offered."),
        p("Tell us early about a delayed flight or a new stop. Extra distance or waiting is priced and agreed first. Cancellation terms are explained at booking."),
      ],
    },
    {
      heading: "How to choose a taxi operator in Surat",
      blocks: [
        ol(
          "Is the full fare written down?",
          "Is it one way or return, with what daily minimum?",
          "Are tolls, parking and state tax included?",
          "Will you get the driver's name, number and car plate in advance?",
          "Is the car registered for commercial use?",
          "What are the cancellation terms?"
        ),
        p("A low headline rate means little if the total grows at the end of the trip."),
      ],
    },
    {
      heading: "Two day trips from Surat with one car",
      blocks: [
        p("Two days are enough for a satisfying break without long leave. One pairing is Saputara with an early return on the second afternoon, giving a cool evening by the lake and a quiet morning. Another joins the Statue of Unity with Vadodara, with one night near Ekta Nagar so that nothing is rushed. Pilgrim families often combine Nashik and Shirdi, taking darshan at one on each day."),
        p("Tell us the night halt while booking. The quote can then show total kilometres, the daily minimum and the driver's night allowance together. Choose the hotel before leaving in the festival season, and share its address so the driver can plan the morning start."),
        p("For three days or more, a coast road run to Daman and onward, or a circuit through southern Rajasthan to Udaipur, can be quoted as one round trip."),
      ],
    },
    {
      heading: "Cab service near me in Surat",
      blocks: [
        p("A search for a cab near me usually comes from someone who needs a car soon: a train has arrived early, a relative must reach a hospital or a meeting has moved across town. Call with your exact location and the time you want to leave, and ask what is realistically available. It helps to name the nearest bridge, circle or market, because drivers find those faster than a house number."),
        p("Short notice works on ordinary weekdays more often than on festival or wedding dates. If you already know tomorrow's plan, book it tonight. You get a wider choice of vehicle, time to check the written fare and the driver's details before you step out of the door."),
      ],
    },
    {
      heading: "Visitors coming to Surat for the first time",
      blocks: [
        p("Many people arrive in the city for one job: to meet a supplier, buy wedding textiles, attend an exhibition or visit family. A car with a local driver removes most of the guesswork. Share the list of addresses before you land, along with the order you would like, and leave room for traffic between the market areas and the industrial belts on the far side of the Tapi."),
        p("Wholesale markets have their own holidays and opening hours, so confirm appointments before fixing the hire. If your visit ends with a flight from Mumbai or Ahmedabad, keep the luggage in the vehicle only while the driver is with it, and tell us the flight time so the last leg is planned around it rather than around the last meeting."),
      ],
    },
    {
      heading: "Choosing between train, flight and cab to Mumbai",
      blocks: [
        p("The train is frequent and usually the cheaper choice for a single traveller with light bags who is going to a place close to a station. A cab makes more sense when three or four people share the fare, when you carry heavy suitcases, when elders would struggle on a crowded platform or when your destination is a long way from any stop."),
        p("A car also leaves at the hour you pick and goes door to door, which matters for hospital appointments and late night flights. It does face road traffic, rain and highway works, so it is not automatically faster. Compare the total cost and the total door to door time for your group before deciding."),
      ],
    },
    {
      heading: "Trip planning checklist before you book",
      blocks: [
        p("Note the pickup address, the drop address and every stop in between. Count passengers and bags honestly, including folded wheelchairs and cartons of samples or gifts. Decide whether you need the car to wait, to return the same day or to stay overnight, because each of these changes the fare. Keep an identity document with you for airports, hotels and any permit that a route may require."),
        p("Finally, name one person whom the driver can call. On group and wedding trips, several people giving different instructions is the most common cause of delay. One contact, one written plan and one agreed fare keep the day simple for everyone."),
      ],
    },
    {
      heading: "How to book a cab in Surat",
      blocks: [
        p("For cab booking in Surat, call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup, drop, date and time.",
          "Add your flight or train number where it applies.",
          "Choose sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Read the written fare and what it includes.",
          "Pay the advance and receive the driver and car details."
        ),
      ],
    },
  ],
  faqs: [
    { question: "What is the per km rate of a taxi in Surat?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. The written quote is final." },
    { question: "What is the Surat to Mumbai cab fare?", answer: "For a return of about 570 km the kilometre charge is roughly ₹6,270 by sedan, ₹9,120 by SUV and ₹11,400 by Innova Crysta, before tolls and other charges. Ask for a one-way quote if you are not returning." },
    { question: "How long does Surat to Mumbai take by taxi?", answer: "About five to six hours for roughly 285 km, longer in Mumbai rush hour or heavy rain." },
    { question: "Can I book a Surat to Mumbai airport taxi at night?", answer: "Yes, book in advance with the terminal and flight time." },
    { question: "Do you provide Mumbai airport to Surat pickup?", answer: "Yes, send your flight number so the driver can follow delays." },
    { question: "How far is Ahmedabad from Surat?", answer: "About 265 km, usually four and a half to five hours." },
    { question: "Can I book a one-way cab from Surat?", answer: "Yes, one-way drops are available on many routes with a written fare." },
    { question: "Can I hire a cab for 8 hours in Surat?", answer: "Yes, local packages by hours and kilometres are available. Ask for the current price and extra rates." },
    { question: "Do you pick up from Surat railway station?", answer: "Yes, share your train and coach number, and say if your train stops at Udhna instead." },
    { question: "Which car is best for a Mumbai airport trip?", answer: "An SUV or Innova Crysta when you have large international suitcases, or a sedan for one or two people travelling light." },
    { question: "Are tolls and state tax included?", answer: "Your quote states what is included. Confirm tolls, parking, tax and driver allowance before paying." },
    { question: "Is there a taxi from Surat to Statue of Unity?", answer: "Yes, about 155 km each way. Book tickets separately and avoid Mondays." },
    { question: "How can I book a cab in Surat?", answer: "Call or WhatsApp +91-9792-000-555 with your route, date and passenger count." },
    { question: "How early should I book?", answer: "A day ahead for local and airport trips, and earlier for festivals and wedding dates." },
  ],
}
