import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."
const HEAD = ["Trip", "Sedan", "SUV", "Innova Crysta"]

export const VADODARA: CityPageData = {
  path: "/cab-service-in-vadodara",
  name: "Vadodara",
  state: "Gujarat",
  metaTitle: "Taxi Service in Vadodara: SUV Cab ₹16/km",
  metaDescription:
    "Baroda taxi service with SUV at ₹16/km, sedan ₹11 and Innova Crysta ₹20. Statue of Unity, Ahmedabad airport, Pavagadh and Mumbai cabs. Call 9792-000-555.",
  keywords: [
    "taxi service in vadodara",
    "cab service in vadodara",
    "baroda taxi service",
    "one way cab vadodara",
    "cab booking vadodara",
    "vadodara to statue of unity taxi fare",
    "taxi from vadodara to statue of unity",
    "vadodara to mumbai cab",
    "vadodara to pavagadh taxi price",
    "vadodara to ahmedabad airport cab",
    "best taxi service in vadodara",
    "taxi in vadodara",
  ],
  heroHeading: "Taxi Service in Vadodara (Baroda): One Way Cab Booking",
  h1: "Vadodara Cab Service for the Statue of Unity",
  h1Tagline: "Local, Airport, One-Way and Outstation Taxi Booking",
  intro:
    "Vadodara, which most residents still call Baroda, sits in the middle of Gujarat with good roads in every direction. That makes it a natural starting point for the Statue of Unity, the hill shrine at Pavagadh, flights from Ahmedabad and long drives to Mumbai. This page covers taxi service in Vadodara from end to end: per-km rates, vehicles, local hire, airport and station transfers, sightseeing, outstation fares and answers to common booking questions.",
  quick: {
    q: "How much does a taxi service in Vadodara cost?",
    a: "Vadodara taxi rates are **₹16 per km for an SUV**, **₹11 for a sedan** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Local and airport trips carry a minimum fare, and tolls, parking, driver allowance and state charges are written in your quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.welcomeSign,
  photos: { 2: CUST.innovaGuests, 9: CP.innova, 16: CUST.carPark, 24: CP.tempoLed, 32: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Vadodara",
    cover: { src: CUST.welcomeSign.src, alt: CUST.welcomeSign.alt, position: "50% 45%" },
    newFleet: true,
    moreHref: "/cab-service-in-ahmedabad",
    moreLabel: "Ahmedabad cab service",
    ctaLabel: "Get Vadodara Cab Fare",
  },
  offers: ["Statue of Unity taxi", "Ahmedabad airport cab", "Local 4 hour and 8 hour hire", "One-way and outstation cab"],
  related: [
    { label: "Cab service in Nadiad", href: "/cab-service-in-nadiad", note: "Santram Mandir, Dakor and Vadtal side" },
    { label: "Cab service in Bharuch", href: "/cab-service-in-bharuch", note: "Ankleshwar, Dahej and Narmada side" },
    { label: "Cab service in Anand", href: "/cab-service-in-anand", note: "Amul, Vidyanagar and Dakor taxi" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 110 km away" },
    { label: "Cab service in Surat", href: "/cab-service-in-surat", note: "about 155 km away" },
    { label: "Cab service in Mumbai", href: "/cab-service-in-mumbai", note: "airport and city taxi" },
    { label: "Cab service in Gandhinagar", href: "/cab-service-in-gandhinagar", note: "GIFT City taxi" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "Dwarka and Somnath cabs" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "lakes and palaces" },
    { label: "Statue of Unity cab, Ekta Nagar", href: "/cab-service-in-ekta-nagar", note: "90 km, Statue of Unity" },
  ],
  sections: [
    {
      heading: "Cab service in Vadodara: choose the right hire",
      blocks: [
        p("People ask for a taxi in Baroda for very different reasons. An engineer needs a car from the station to a plant at Halol. A family wants a full day at the Statue of Unity. A student is moving luggage home at the end of term. Each needs a slightly different booking, and naming it correctly gets you an accurate fare the first time."),
        ol(
          "**Local hire** for errands and meetings inside the city.",
          "**Airport transfer** to Vadodara airport or Ahmedabad airport.",
          "**Station pickup and drop** at Vadodara Junction.",
          "**One-way cab** for a single journey to another town.",
          "**Round trip** for day visits and multi day tours.",
          "**Group transport** by Tempo Traveller."
        ),
        p("Go India Cab supplies the vehicle and driver. Tickets, darshan passes, ropeway fees and hotel rooms are not part of the cab fare."),
      ],
    },
    {
      heading: "Vadodara cab rates and vehicle options",
      blocks: [
        p("These indicative per-km rates give you a fair idea before you call. Your written quote, prepared for your date and route, is the figure that counts."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Suited to"],
          [
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families and day tours"],
            ["Sedan (Dzire / Etios)", "4", "₹11", "City work, couples"],
            ["Innova Crysta", "6 to 7", "₹20", "Long highway runs, elders"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Weddings, offices, pilgrims"],
          ],
          "Indicative rates. Extra charges are listed separately in the quote."
        ),
        h3("Why many families pick the SUV"),
        p("A day at the Statue of Unity or Pavagadh usually means children, grandparents, water bottles and bags. An SUV takes five or six people without squeezing and still handles narrow approach roads comfortably."),
        h3("When a sedan or Crysta is better"),
        p("A sedan is the sensible choice for one or two travellers heading to an airport or a meeting. For Mumbai or Udaipur, the Innova Crysta gives better seats and more boot space over long hours. Larger parties can take a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      heading: "Local taxi in Vadodara for half day and full day",
      blocks: [
        p("When you have several stops, one waiting car is easier than booking again after each. A local package keeps the driver with you while you visit offices, a hospital, the bank, a tailor or relatives."),
        p("Packages are generally set by hours and kilometres, for example four hours with 40 kilometres or eight hours with 80 kilometres. Ask for the current price of your package and the charge for each extra hour and kilometre before the day begins. Tell us if any stop lies outside city limits, such as Halol or Waghodia."),
      ],
    },
    {
      heading: "Pickup areas across the city",
      blocks: [
        p("Cabs are arranged from Alkapuri, Sayajigunj, Fatehgunj, Gotri, Vasna, Akota, Manjalpur, Karelibaug, Waghodia Road, Makarpura, Harni, Sama and the newer townships on the edges."),
        p("Send the society name, tower number and a landmark such as a circle or temple. A shared live location avoids long phone directions. In the old city, the driver may request that you walk a short way to a wider road."),
      ],
    },
    {
      heading: "Vadodara airport taxi",
      blocks: [
        p("The city airport is at Harni, only a short drive from most central neighbourhoods. Share your flight number so that the driver follows delays, and agree where to meet after you collect your bags."),
        p("For departures, a small buffer is still wise, because school hours, processions or rain can slow a short trip. Parking or entry charges are either included in the quote or paid at actual, as stated."),
      ],
    },
    {
      heading: "Vadodara to Ahmedabad airport cab",
      blocks: [
        p("Most international flights for Vadodara residents leave from Ahmedabad. The airport is about 120 km away, usually two to two and a half hours by the expressway and city roads."),
        p("Count backwards from the airline's reporting time, then add an hour of margin for the cross city stretch after the expressway ends. For arrivals, the car meets you at the terminal and drives you home without a change of vehicle. More about the airport is on our [Ahmedabad cab service](/cab-service-in-ahmedabad) page."),
      ],
    },
    {
      heading: "Vadodara to Ahmedabad by road",
      blocks: [
        p("Ahmedabad city is about 110 km north. Government offices, hospitals, exhibitions and family events keep this route busy all week."),
        p("A one-way drop suits a train or flight onward. A same day return is comfortable, provided the appointment does not run late. Say which part of Ahmedabad you need, as the western suburbs and the old city differ by nearly an hour in traffic."),
        table(HEAD, [["Ahmedabad return, about 220 km", "₹2,420", "₹3,520", "₹4,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Vadodara Junction railway station pickup",
      blocks: [
        p("Vadodara Junction is a major halt between Delhi, Mumbai and Ahmedabad. Send your train number and coach, and fix which exit you will use so the driver can wait at the right side."),
        p("Trains can arrive early in the morning or late at night. Book such pickups the day before and keep your phone reachable as you approach."),
      ],
    },
    {
      heading: "Vadodara to Statue of Unity taxi fare",
      blocks: [
        p("This is the trip visitors ask about most. The Statue of Unity at Ekta Nagar is roughly 90 km from the city, about two hours each way. It fits easily into one day with an early start."),
        p("Entry and viewing gallery tickets should be booked in advance, and the main site is normally closed on Mondays. Inside the area, visitors move by the authority's own shuttle from the parking, so agree a time and place to rejoin your driver."),
        table(HEAD, [["Statue of Unity return, about 180 km", "₹1,980", "₹2,880", "₹3,600"]], KM_NOTE),
      ],
    },
    {
      heading: "A one day Statue of Unity plan from Baroda",
      blocks: [
        h3("Early morning"),
        p("Leave soon after sunrise with breakfast packed or eaten on the way. Reaching early means shorter queues."),
        h3("Late morning to afternoon"),
        p("Visit the statue and gallery at your booked slot, then the dam viewpoint. Add the gardens or other attractions only if the group still has energy."),
        h3("Evening"),
        p("The evening light and sound show is worth staying for on the days it runs, though it brings you home late. Mention it at booking so the longer day is in the quote."),
      ],
    },
    {
      heading: "Vadodara to Pavagadh taxi price and tips",
      blocks: [
        p("Pavagadh, about 50 km away, is one of Gujarat's most visited hill shrines, with the Kalika Mata temple at the top. Pilgrims usually take the ropeway for part of the climb and walk the remaining steps."),
        p("Crowds are heavy during both Navratris and on holidays, when vehicles may be stopped lower down and shared transport used. Wear comfortable footwear and allow most of the day."),
        table(HEAD, [["Pavagadh return, about 100 km", "₹1,100", "₹1,600", "₹2,000"]], KM_NOTE),
      ],
    },
    {
      heading: "Champaner heritage park",
      blocks: [
        p("At the foot of Pavagadh lies Champaner, a UNESCO World Heritage site of mosques, gateways, stepwells and fort walls spread across open land. It is quieter than the shrine above and rewards a slow walk."),
        p("A car is useful because the monuments are apart from each other. Combine both in one day only if you start early and keep the group's fitness in mind."),
      ],
    },
    {
      heading: "Vadodara sightseeing by cab",
      blocks: [
        p("The city itself deserves a day, much of it shaped by the Gaekwad rulers."),
        ol(
          "**Laxmi Vilas Palace** and the museum in its grounds.",
          "**Sayaji Baug** with the Baroda Museum and Picture Gallery.",
          "**Kirti Mandir**, the royal memorial.",
          "**EME Temple** inside the army area, subject to entry rules.",
          "**Sursagar Lake** and Nyay Mandir in the old centre."
        ),
        p("Closing days and timings differ, and army or restricted premises may ask for identity documents. Check before you set out."),
      ],
    },
    {
      heading: "Vadodara to Mumbai cab",
      blocks: [
        p("Mumbai is about 420 km south, usually seven to eight hours with traffic and meal stops. Travellers choose a car for heavy luggage, visa appointments, medical visits and family groups."),
        p("A one-way fare is the usual choice. For a flight out of Mumbai, leave a very wide margin, especially in the monsoon, and share the terminal and departure time when booking. State charges for the vehicle apply in Maharashtra."),
        table(HEAD, [["Mumbai return, about 840 km", "₹9,240", "₹13,440", "₹16,800"]], KM_NOTE),
      ],
    },
    {
      heading: "Vadodara to Surat and Bharuch",
      blocks: [
        p("Surat is about 155 km away and Bharuch about 75 km, both on the busy southbound highway. Chemical and engineering units around Bharuch, Ankleshwar and Dahej draw daily business travel."),
        p("Bridge and roadwork delays near the Narmada crossing are possible, so keep some slack. See our [Surat taxi](/cab-service-in-surat) page for the other end."),
        table(
          HEAD,
          [
            ["Bharuch return, about 150 km", "₹1,650", "₹2,400", "₹3,000"],
            ["Surat return, about 310 km", "₹3,410", "₹4,960", "₹6,200"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Anand, Nadiad and Dakor trips",
      blocks: [
        p("Anand, the milk city, is about 40 km away, and Nadiad a little further. Dakor, home of the Ranchhodrai temple, is around 90 km and draws families on full moon days."),
        p("These make easy half day or one day outings. Temple queues on festival dates can double the waiting time, so avoid fixing another appointment straight after."),
        table(
          HEAD,
          [
            ["Anand return, about 80 km", "₹880", "₹1,280", "₹1,600"],
            ["Dakor return, about 180 km", "₹1,980", "₹2,880", "₹3,600"],
          ],
          "Distance figures only. The local minimum and waiting time raise the amount payable."
        ),
      ],
    },
    {
      heading: "Poicha, Zarwani and monsoon outings",
      blocks: [
        p("Poicha, about 65 km away on the Narmada, is known for its large temple campus with gardens and evening lights. Falls and forest spots around Zarwani turn lively after good rain and are often combined with the Statue of Unity area."),
        p("Water levels change quickly in the monsoon. Follow local closures and warnings, and never ask the driver to cross a flooded causeway."),
        table(HEAD, [["Poicha return, about 130 km", "₹1,430", "₹2,080", "₹2,600"]], KM_NOTE),
      ],
    },
    {
      heading: "Longer tours: Udaipur, Indore and Saurashtra",
      blocks: [
        p("Udaipur, about 350 km, is a favourite two or three day break, and the route enters Rajasthan where state tax applies. Indore, at a similar distance, opens the way to Ujjain and Omkareshwar in Madhya Pradesh."),
        p("Saurashtra circuits to Somnath and Dwarka take four days or so from Vadodara. Share every night halt so that the quote reflects total kilometres. Our [Udaipur cab service](/cab-service-in-udaipur) page describes the sights."),
        table(HEAD, [["Udaipur return, about 700 km", "₹7,700", "₹11,200", "₹14,000"]], KM_NOTE),
      ],
    },
    {
      heading: "Distances from Vadodara at a glance",
      blocks: [
        table(
          ["From Vadodara to", "One-way distance", "Usual time"],
          [
            ["Anand", "about 40 km", "1 hour"],
            ["Pavagadh", "about 50 km", "1 to 1.5 hours"],
            ["Poicha", "about 65 km", "1.5 hours"],
            ["Bharuch", "about 75 km", "1.5 hours"],
            ["Statue of Unity", "about 90 km", "2 hours"],
            ["Ahmedabad", "about 110 km", "2 hours"],
            ["Surat", "about 155 km", "3 hours"],
            ["Udaipur", "about 350 km", "6 to 7 hours"],
            ["Mumbai", "about 420 km", "7 to 8 hours"],
          ],
          "Approximate road distances. Traffic, weather and route choice change the time."
        ),
      ],
    },
    {
      heading: "One-way cab from Vadodara",
      blocks: [
        p("Book one way when you will not come back in the same car, for instance when catching a train or flight from another city, or shifting with suitcases and household items."),
        p("The fare is set by route and includes the fact that the vehicle must return, so it is more than half a round trip. If your return is within a day or two, ask for both prices and compare. A day's notice improves the choice of cars."),
      ],
    },
    {
      heading: "Industrial and corporate travel",
      blocks: [
        p("Makarpura, Savli, Halol, Waghodia and Dahej bring auditors, vendors and service engineers to the region. Companies often want an airport pickup, a day at the plant and a drop the same evening."),
        p("Send passenger names, contact numbers, the plant gate, reporting time and billing details in advance. Name one coordinator who can approve extra kilometres. For repeat visits, share the schedule weekly."),
      ],
    },
    {
      heading: "Wedding guest transport in Vadodara",
      blocks: [
        p("Destination style weddings at palace lawns and farmhouses bring guests by train and air at many different hours. Public transport to the venues is thin."),
        p("Put arrivals, hotels and function timings on one sheet. Use sedans for single arrivals, SUVs for families and a Tempo Traveller for the larger batches. Fix the vehicles as soon as the date is confirmed, as winter weekends fill early."),
      ],
    },
    {
      heading: "Navratri and festival travel",
      blocks: [
        p("Vadodara's garba is famous and draws visitors from far away. During the nine nights, roads near large grounds are crowded until very late, and drivers may have to stop some distance from the gate."),
        p("Book early, agree a clear pickup point away from the crowd and keep each other's numbers handy. Ganesh festival immersion days and Diwali week also need extra time."),
      ],
    },
    {
      heading: "Students, universities and parents",
      blocks: [
        p("The city's universities and institutes keep a steady flow of students and parents, particularly in admission and convocation months. A one day hire covers the campus, hostel hunting and shopping without repeated bookings."),
        p("At the end of term, mention the amount of luggage so that the boot is large enough. An SUV with the last row folded often does the job."),
      ],
    },
    {
      heading: "Hospital and medical visits",
      blocks: [
        p("Patients come to Vadodara from nearby towns for tests, treatment and check ups. A car that waits and drives them home is less tiring than changing buses."),
        p("Share the appointment time and hospital gate. A taxi cannot give medical care, so for anyone who must lie down or needs monitoring, call an ambulance."),
      ],
    },
    {
      heading: "Senior citizens and children",
      blocks: [
        p("Plan around the person who tires first. Take a break every two hours, carry medicines in the cabin and avoid the hottest part of the day at open sites."),
        p("Tell us about a child seat, walking frame or folding wheelchair while booking. For Pavagadh, think honestly about the steps before promising elders a darshan at the summit."),
      ],
    },
    {
      heading: "Best season for trips from Vadodara",
      blocks: [
        p("October to February is the most pleasant time for sightseeing and long drives. From March to June afternoons are very hot, so begin early and keep water in the car."),
        p("July to September turns the Narmada valley and Pavagadh green. It also brings waterlogging, slow highways and occasional closures, so keep a flexible hour in the plan."),
      ],
    },
    {
      heading: "Food stops and Baroda specialities",
      blocks: [
        p("Try sev usal, the local favourite, along with lilo chevdo, bhakharwadi and a simple Gujarati thali. Ask the driver for a busy, clean place rather than the first stall by the road."),
        p("Gujarat restricts alcohol. Do not carry it in the car on any route."),
      ],
    },
    {
      heading: "Safety on highway and night rides",
      blocks: [
        p("Match the number plate with your booking message before boarding and share the driver's details with someone at home. Ask for a tea stop whenever you feel the pace is too much."),
        p("Do not press a driver to overtake or to finish a very long day without rest. A night halt is safer than a tired return."),
      ],
    },
    {
      heading: "What to check in your written quote",
      blocks: [
        p("The quote should name the vehicle, pickup and drop, date, included kilometres and hours, and the rate beyond them. It should say clearly whether tolls, parking, state tax and driver allowance are inside or outside the figure."),
        p("Keep the message until the trip is over. Any change of plan should be priced and agreed in writing first."),
      ],
    },
    {
      heading: "Advance, balance and cancellations",
      blocks: [
        p("A booking is confirmed when the 15% advance is received and driver details are shared. The balance is paid as the quote describes, by cash, UPI or card where offered."),
        p("Let us know early if a train is late or a stop is added. Cancellation terms are explained when you book, so ask if anything is unclear."),
      ],
    },
    {
      heading: "Best taxi service in Vadodara: how to judge",
      blocks: [
        p("Before trusting any operator that calls itself the best, ask for proof in simple things."),
        ol(
          "A full fare in writing before payment.",
          "Clear inclusions and the per-km rate for extras.",
          "Driver name, number and car plate ahead of pickup.",
          "A commercially registered vehicle.",
          "A phone that is answered when plans change."
        ),
        p("A very low headline price is no bargain if the final bill grows with surprises."),
      ],
    },
    {
      heading: "Cab near me in Vadodara",
      blocks: [
        p("A near me search usually means the clock is running. Call with your exact spot and leaving time, and ask what is realistically available. Naming the nearest circle or bridge helps the driver reach you faster."),
        p("If tomorrow's plan is already known, book tonight. You get a better choice of car and time to read the fare calmly."),
      ],
    },
    {
      heading: "Planning checklist before booking",
      blocks: [
        p("Write down pickup, drop and every stop. Count passengers and bags honestly. Decide whether the car should wait, return the same day or stay overnight, since each changes the price."),
        p("Carry identity documents for airports, hotels and restricted premises, and name one person the driver can call. These small steps prevent most delays."),
      ],
    },
    {
      heading: "Two day trips from Vadodara with one driver",
      blocks: [
        p("A night away changes what is possible. Stay near Ekta Nagar and the evening show, the gardens and the dam can all be seen without hurry, with Poicha on the drive back. Another good pairing is Pavagadh and Champaner on the first day with a forest or waterfall stop on the second, after the rains."),
        p("Those who prefer a temple route can join Dakor with a night in Ahmedabad. Tell us the halt while booking, so that the daily minimum and the driver's night allowance are included from the start rather than discovered at the end."),
      ],
    },
    {
      heading: "NRI families and visitors from abroad",
      blocks: [
        p("Vadodara has many families with relatives overseas, and the winter months bring them home. A typical visit starts with a late night arrival in Ahmedabad or Mumbai, followed by weeks of shopping, temple visits, weddings and trips to ancestral villages. Planning the cars together is easier than arranging each outing on the day."),
        p("Share the arrival details, the number of large suitcases and the local address before the flight leaves. Mention if the traveller will not have an Indian mobile number at first, and give the driver a family contact who can be reached. For village visits, send a map location, since narrow or unpaved lanes may limit which vehicle can reach the door."),
      ],
    },
    {
      heading: "Cab or train for trips from Vadodara",
      blocks: [
        p("Vadodara is very well served by trains, and for one person with a light bag travelling between stations the train is often the economical answer. A cab earns its place when several people share the cost, when the destination is far from a station, as at the Statue of Unity area or a farm venue, or when elders would find platforms and footbridges difficult."),
        p("A car also lets you choose the departure hour and break the journey where you like. It remains subject to traffic and weather, so compare the total door to door time and the total cost for your whole group before deciding which suits the day."),
      ],
    },
    {
      heading: "Lost items, delays and changes on the day",
      blocks: [
        p("Check seats, door pockets and the boot before the car leaves. If something is left behind, call the booking number quickly with the date, route and a description. Valuables and documents should stay with you at every halt."),
        p("Plans change. A meeting overruns, a queue at the temple is longer than expected or a child falls asleep and the group wants to head back. Tell the driver and the booking desk early. Extra kilometres and hours are charged at the agreed rate, and knowing it beforehand avoids an argument at the door."),
      ],
    },
    {
      heading: "How to book a cab in Vadodara",
      blocks: [
        p("For cab booking in Vadodara, call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup, drop, date and time.",
          "Add flight or train number where needed.",
          "Choose SUV, sedan, Innova Crysta or Tempo Traveller.",
          "Read the written fare and inclusions.",
          "Pay the advance and receive driver and car details."
        ),
      ],
    },
  ],
  faqs: [
    { question: "What is the per km rate of a taxi in Vadodara?", answer: "Indicative rates are ₹16 for an SUV, ₹11 for a sedan and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. The written quote is final." },
    { question: "What is the Vadodara to Statue of Unity taxi fare?", answer: "For a return of about 180 km the kilometre charge is roughly ₹1,980 by sedan, ₹2,880 by SUV and ₹3,600 by Innova Crysta, before tolls, parking and other charges." },
    { question: "How far is the Statue of Unity from Vadodara?", answer: "About 90 km, usually two hours each way." },
    { question: "What is the Vadodara to Pavagadh taxi price?", answer: "For about 100 km return the kilometre charge is around ₹1,100 by sedan and ₹1,600 by SUV. Minimum fare and waiting time apply." },
    { question: "Can I book a cab from Vadodara to Ahmedabad airport?", answer: "Yes. The distance is about 120 km. Share your flight time so the pickup leaves enough margin." },
    { question: "How long is Vadodara to Mumbai by taxi?", answer: "About seven to eight hours for roughly 420 km, longer in heavy rain or city traffic." },
    { question: "Is one-way cab available from Vadodara?", answer: "Yes, on many routes, with a written fare for the single journey." },
    { question: "Can I hire a car for 8 hours in Baroda?", answer: "Yes, local packages by hours and kilometres are available. Ask for the current price and extra rates." },
    { question: "Do you pick up from Vadodara Junction at night?", answer: "Yes, when booked in advance with the train and coach number." },
    { question: "Which day is the Statue of Unity closed?", answer: "The main site is normally closed on Mondays. Check the official booking site before travelling." },
    { question: "Which car suits a family of six?", answer: "An SUV for day trips, or an Innova Crysta for longer highway journeys with more luggage." },
    { question: "Are tolls included in the fare?", answer: "Your quote states what is included. Confirm tolls, parking, tax and driver allowance before paying." },
    { question: "How early should I book?", answer: "A day ahead for local and airport trips, and much earlier for Navratri, weddings and holidays." },
    { question: "What is the Vadodara taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
  ],
}
