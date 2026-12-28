import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."
const HEAD = ["Trip", "Sedan", "SUV", "Innova Crysta"]

export const RAJKOT: CityPageData = {
  path: "/cab-service-in-rajkot",
  name: "Rajkot",
  state: "Gujarat",
  metaTitle: "Taxi Service in Rajkot: Dwarka Innova ₹20/km",
  metaDescription:
    "Rajkot taxi with Innova Crysta at ₹20/km, sedan ₹11 and SUV ₹16. Dwarka, Somnath, Gir, Hirasar airport and Ahmedabad cabs. Call 9792-000-555.",
  keywords: [
    "taxi service in rajkot",
    "rajkot taxi",
    "rajkot cab service",
    "taxi in rajkot",
    "rajkot to dwarka taxi",
    "rajkot to somnath taxi",
    "ahmedabad to rajkot taxi",
    "ahmedabad to rajkot cab",
    "ahmedabad to rajkot taxi fare",
    "ahmedabad to rajkot one way taxi",
    "ahmedabad airport to rajkot taxi",
    "one way cab ahmedabad to rajkot",
  ],
  heroHeading: "Rajkot Cab Service: Ahmedabad to Rajkot Taxi",
  h1: "Taxi Service in Rajkot for Dwarka and Somnath",
  h1Tagline: "Local, Airport, One-Way and Pilgrimage Taxi Booking",
  intro:
    "Rajkot is the working heart of Saurashtra and the place where many journeys across the peninsula begin. Pilgrims set out from here for Dwarka and Somnath, engineers head to the foundries at Metoda and Shapar, and families travel to Ahmedabad for flights. This page explains taxi service in Rajkot in full: per-km rates, vehicles, local hire, the airport at Hirasar, station pickups, temple routes, outstation fares and the questions travellers ask before booking.",
  quick: {
    q: "How much does a taxi service in Rajkot cost?",
    a: "Rajkot taxi rates are **₹20 per km for an Innova Crysta**, **₹16 for an SUV** and **₹11 for a sedan**, with Tempo Travellers from ₹24 per km. Local and airport trips carry a minimum fare, and tolls, parking, driver allowance and other charges are written in your quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.besideCar,
  photos: { 2: CUST.arrivalSign, 10: CP.innova, 19: CUST.innovaGuests, 28: CP.tempoLed, 38: CUST.welcomeSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Rajkot",
    cover: { src: CUST.besideCar.src, alt: CUST.besideCar.alt, position: "50% 45%" },
    newFleet: true,
    moreHref: "/cab-service-in-ahmedabad",
    moreLabel: "Ahmedabad cab service",
    ctaLabel: "Get Rajkot Cab Fare",
  },
  offers: ["Rajkot to Dwarka taxi", "Rajkot to Somnath taxi", "Hirasar airport cab", "Ahmedabad to Rajkot one-way cab"],
  related: [
    { label: "Cab service in Surendranagar", href: "/cab-service-in-surendranagar", note: "Chotila, Tarnetar and the Little Rann" },
    { label: "Cab service in Morbi", href: "/cab-service-in-morbi", note: "tile factories, Wankaner and Tankara" },
    { label: "Cab service in Junagadh", href: "/cab-service-in-junagadh", note: "Girnar and Gir taxi" },
    { label: "Cab service in Bhavnagar", href: "/cab-service-in-bhavnagar", note: "Palitana and Alang taxi" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 215 km away" },
    { label: "Cab service in Jamnagar", href: "/cab-service-in-jamnagar", note: "airport and refinery taxi" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "Baroda taxi" },
    { label: "Cab service in Dwarka", href: "/cab-service-in-dwarka", note: "Gujarat temple taxi" },
    { label: "Cab service in Somnath", href: "/cab-service-in-somnath", note: "temple and Gir taxi" },
    { label: "Cab service in Bhuj", href: "/cab-service-in-bhuj", note: "White Rann taxi" },
    { label: "Cab service in Surat", href: "/cab-service-in-surat", note: "Diamond City taxi" },
    { label: "Cab service in Mumbai", href: "/cab-service-in-mumbai", note: "airport and city taxi" },
    { label: "Cab service in Gandhinagar", href: "/cab-service-in-gandhinagar", note: "GIFT City taxi" },
  ],
  sections: [
    {
      heading: "Taxi service in Rajkot: what people book it for",
      blocks: [
        p("A Rajkot taxi booking can be a short ride from the station or a four day round of temples and coast. The right type of hire keeps the fare clear and stops arguments later, so it helps to know the names before you call."),
        ol(
          "**Local hire** for work, shopping, hospital visits and family calls.",
          "**Airport transfer** to and from Rajkot International Airport at Hirasar.",
          "**Station pickup and drop** at Rajkot Junction.",
          "**One-way cab** to Ahmedabad, Jamnagar, Junagadh and other towns.",
          "**Pilgrimage round trip** to Dwarka, Somnath, Chotila or Virpur.",
          "**Group travel** by Tempo Traveller for weddings and yatras."
        ),
        p("Go India Cab provides the vehicle and driver. Darshan passes, safari permits, boat rides and hotels are arranged separately."),
      ],
    },
    {
      heading: "Rajkot cab rates and vehicle list",
      blocks: [
        p("The indicative per-km rates below help you estimate a trip. The written quote for your date, vehicle and route is the amount that applies."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Good for"],
          [
            ["Innova Crysta", "6 to 7", "₹20", "Dwarka, Somnath, elders"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families and day trips"],
            ["Sedan (Dzire / Etios)", "4", "₹11", "City work and airport runs"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Yatras, weddings, staff"],
          ],
          "Indicative rates. Extras are listed in the quote."
        ),
        h3("Why the Innova Crysta suits Saurashtra circuits"),
        p("The temple towns are spread far apart and a day on the road can easily pass four hundred kilometres. Captain style seats, a steadier ride and room for bags matter most when grandparents are travelling."),
        h3("When a smaller car is enough"),
        p("For one or two people going to the airport or a meeting, a sedan does the job at the lowest rate. Five or six passengers with light luggage fit an SUV. Bigger parties are better together in a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      heading: "Local taxi in Rajkot by the hour",
      blocks: [
        p("A local package keeps one car and driver with you, which is simpler than finding a ride after every stop. It works for wedding shopping on Yagnik Road, visits to relatives, a day of client meetings or a round of hospital tests."),
        p("Packages are usually counted in hours and kilometres, such as four hours with 40 kilometres or eight hours with 80 kilometres. Ask for the current package price and the rate for extra time and distance before you start. Say in advance if a stop falls outside the city."),
      ],
    },
    {
      heading: "Areas we pick up from in Rajkot",
      blocks: [
        p("Cabs are arranged from Kalawad Road, 150 Feet Ring Road, University Road, Yagnik Road, Raiya Road, Mavdi, Gondal Road, Jamnagar Road, Kuvadva Road and the newer societies on the edges of the city."),
        p("Give your society name, block and a known landmark such as a circle or cinema. A live location pin saves time, particularly after dark. In the older lanes, the driver may ask you to meet at the nearest wide road."),
      ],
    },
    {
      heading: "Rajkot airport taxi at Hirasar",
      blocks: [
        p("Flights now use Rajkot International Airport at Hirasar, out along the Ahmedabad highway, roughly 30 to 35 km from the city centre. Many travellers still picture the old city airfield, so tell anyone meeting you where to go."),
        p("Plan on about an hour from most neighbourhoods, more from the far side of town. Share your flight number so the driver follows delays, and agree the meeting point after you collect your bags. Parking or entry charges are shown in the quote or paid at actual."),
      ],
    },
    {
      heading: "Rajkot Junction station pickup and drop",
      blocks: [
        p("Rajkot Junction receives trains from Ahmedabad, Mumbai, Delhi and the coast. Send the train and coach number, so the driver knows when to reach and where to wait."),
        p("Pilgrims often arrive by overnight train and continue straight to Dwarka or Somnath. Say so while booking and mention breakfast, so the driver can plan a clean halt soon after leaving."),
      ],
    },
    {
      heading: "Rajkot to Dwarka taxi",
      blocks: [
        p("Dwarka is about 225 km away, usually four and a half to five hours by road through Jamnagar and Khambhalia. The Dwarkadhish temple is the heart of the visit, and darshan closes for part of the afternoon."),
        p("A very early start makes a same day return possible, but it is a long day. One night in Dwarka allows an unhurried evening aarti, a visit to Bet Dwarka and Nageshwar, and a calmer drive home. Phones, leather items and bags face restrictions inside temples, so plan what stays in the car."),
        table(HEAD, [["Dwarka return, about 450 km", "₹4,950", "₹7,200", "₹9,000"]], KM_NOTE),
      ],
    },
    {
      heading: "Rajkot to Somnath taxi",
      blocks: [
        p("Somnath, the first of the twelve jyotirlingas, is about 195 km south, around four hours through Gondal, Junagadh side roads and the coast approach. The temple stands right by the sea and is at its most memorable during the evening aarti."),
        p("A day return is comfortable with a dawn departure. If you want to see the light and sound show on the days it runs, or add Bhalka Tirth without rushing, stay the night."),
        table(HEAD, [["Somnath return, about 390 km", "₹4,290", "₹6,240", "₹7,800"]], KM_NOTE),
      ],
    },
    {
      heading: "Dwarka and Somnath together in two or three days",
      blocks: [
        p("The classic Saurashtra yatra joins both shrines. From Rajkot you drive to Dwarka, stay the night, follow the coast through Porbandar to Somnath and come home the next day or the one after. The full loop is roughly 650 km."),
        h3("Day one"),
        p("Early departure, lunch near Jamnagar, evening darshan at Dwarka."),
        h3("Day two"),
        p("Morning at Bet Dwarka and Nageshwar, then the coastal drive with a stop at Porbandar, birthplace of Mahatma Gandhi, reaching Somnath by evening."),
        h3("Day three"),
        p("Morning darshan and a steady drive back to Rajkot, with Junagadh on the way if energy allows."),
        table(HEAD, [["Dwarka and Somnath loop, about 650 km", "₹7,150", "₹10,400", "₹13,000"]], "Kilometre charge for the loop distance. Daily minimum and driver night allowance apply to overnight trips."),
      ],
    },
    {
      heading: "Chotila and Virpur darshan trips",
      blocks: [
        p("Chotila, about 50 km toward Ahmedabad, has the Chamunda Mata temple on a hill reached by many steps. Virpur, about 55 km south, is known for the Jalaram Bapa temple and its long tradition of serving food to all."),
        p("Each fits into half a day. Full moon days and Navratri bring heavy crowds, so start early and allow for queues."),
        table(
          HEAD,
          [
            ["Chotila return, about 100 km", "₹1,100", "₹1,600", "₹2,000"],
            ["Virpur return, about 110 km", "₹1,210", "₹1,760", "₹2,200"],
          ],
          "Distance figures only. The local minimum and waiting time raise the amount payable."
        ),
      ],
    },
    {
      heading: "Junagadh and Girnar by cab",
      blocks: [
        p("Junagadh, about 100 km away, sits below Mount Girnar with its Jain and Hindu temples. The old Uparkot fort and the Mahabat Maqbara are worth an unhurried hour or two."),
        p("Girnar can be climbed on foot by thousands of steps, with a ropeway covering part of the way when it operates. Check its timings before you go, as wind can stop it."),
        table(HEAD, [["Junagadh return, about 200 km", "₹2,200", "₹3,200", "₹4,000"]], KM_NOTE),
      ],
    },
    {
      heading: "Sasan Gir lion safari trips",
      blocks: [
        p("Sasan Gir, the home of the Asiatic lion, is around 160 km from Rajkot. Your cab takes you to the park gate and your stay. Safaris run only in authorised vehicles with permits booked in advance."),
        p("The park closes to most safaris during the monsoon. Reserve your permit first and then fix the car around the safari slot, not the other way round."),
        table(HEAD, [["Sasan Gir return, about 320 km", "₹3,520", "₹5,120", "₹6,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Jamnagar and Morbi business runs",
      blocks: [
        p("Jamnagar, about 90 km west, draws travellers to its refinery belt, brass units and the bird sanctuary at Khijadiya. Morbi, about 65 km north, is the centre of the country's ceramic tile trade."),
        p("Buyers often visit several factories in a day. A car that waits between showrooms is worth far more than two one-way rides. Send the factory list and contact numbers beforehand."),
        table(
          HEAD,
          [
            ["Morbi return, about 130 km", "₹1,430", "₹2,080", "₹2,600"],
            ["Jamnagar return, about 180 km", "₹1,980", "₹2,880", "₹3,600"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Porbandar and Diu by road",
      blocks: [
        p("Porbandar, about 180 km away, offers Kirti Mandir and a quiet seafront. Diu, about 220 km, is a small island town with a Portuguese fort, churches and beaches, popular for two day breaks."),
        p("Liquor rules differ in Diu and Gujarat. Carrying alcohol back into Gujarat is an offence, and it is not allowed in the car."),
        table(
          HEAD,
          [
            ["Porbandar return, about 360 km", "₹3,960", "₹5,760", "₹7,200"],
            ["Diu return, about 440 km", "₹4,840", "₹7,040", "₹8,800"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Ahmedabad to Rajkot taxi and fare",
      blocks: [
        p("Ahmedabad is about 215 km from Rajkot, usually around four hours. This is one of the most travelled routes in Gujarat for work, exhibitions, medical visits and family functions."),
        p("The kilometre charge for a return journey is shown below. A one-way Ahmedabad to Rajkot taxi is priced separately, since the car has to travel back, so ask for that figure by name."),
        table(HEAD, [["Ahmedabad return, about 430 km", "₹4,730", "₹6,880", "₹8,600"]], KM_NOTE),
      ],
    },
    {
      heading: "Ahmedabad airport to Rajkot taxi",
      blocks: [
        p("Travellers landing from abroad often prefer a car straight home to Rajkot over a connecting flight or a late train. The driver meets you at the arrival terminal and you sleep on the way if you wish."),
        p("Share flight number, terminal, passenger count and the number of large suitcases. Immigration and baggage can take an hour or more, which the driver allows for when the flight is known. Read more on our [Ahmedabad cab service](/cab-service-in-ahmedabad) page."),
      ],
    },
    {
      heading: "One-way cab from Rajkot",
      blocks: [
        p("A one-way booking is right when you will not return in the same car, for example when catching a flight elsewhere or moving with household bags. It is not exactly half of a round trip."),
        p("Availability depends on the route and the date. A day's notice usually brings a better choice and a firmer quote. If you may come back within two days, compare both prices."),
      ],
    },
    {
      heading: "Rajkot to Bhuj and the Rann of Kutch",
      blocks: [
        p("Bhuj is about 230 km north west, and the white desert near Dhordo lies further still. Winter is the season, with the Rann festival drawing visitors from all over the country."),
        p("Some border areas need a permit, so carry identity documents. Two or three days make a far better trip than a rushed return."),
        table(HEAD, [["Bhuj return, about 460 km", "₹5,060", "₹7,360", "₹9,200"]], KM_NOTE),
      ],
    },
    {
      heading: "Rajkot city sightseeing",
      blocks: [
        p("The city has a pleasant day of sights for visitors waiting for a train or staying over after work."),
        ol(
          "**Kaba Gandhi No Delo**, the family home of Gandhi.",
          "**Mahatma Gandhi Museum** in the old Alfred High School.",
          "**Watson Museum** in Jubilee Garden.",
          "**Rotary Dolls Museum** for families.",
          "**Swaminarayan Temple** on Kalawad Road.",
          "**Aji Dam area and the zoo** for a relaxed evening."
        ),
        p("Museums close on certain days and holidays. Check the timing before setting out."),
      ],
    },
    {
      heading: "Distances from Rajkot at a glance",
      blocks: [
        table(
          ["From Rajkot to", "One-way distance", "Usual time"],
          [
            ["Chotila", "about 50 km", "1 hour"],
            ["Morbi", "about 65 km", "1.5 hours"],
            ["Jamnagar", "about 90 km", "2 hours"],
            ["Junagadh", "about 100 km", "2 hours"],
            ["Sasan Gir", "about 160 km", "3.5 hours"],
            ["Somnath", "about 195 km", "4 hours"],
            ["Ahmedabad", "about 215 km", "4 hours"],
            ["Dwarka", "about 225 km", "4.5 to 5 hours"],
            ["Bhuj", "about 230 km", "4.5 to 5 hours"],
          ],
          "Approximate road distances. Traffic, weather and route choice change the time."
        ),
      ],
    },
    {
      heading: "Foundry, engineering and corporate travel",
      blocks: [
        p("Metoda, Shapar-Veraval and Aji industrial areas bring vendors, inspectors and export buyers to Rajkot all year. A booked car takes them from the airport to the unit and back without time lost."),
        p("Send passenger names, gate address, reporting time and billing details ahead. One coordinator should approve any extension. Regular companies can share a weekly plan."),
      ],
    },
    {
      heading: "Wedding transport in Rajkot",
      blocks: [
        p("Saurashtra weddings gather relatives from Mumbai, Surat, Ahmedabad and overseas. Arrivals are scattered and venues are often outside the city."),
        p("Keep one sheet with names, arrival times, stays and function hours. Sedans can cover single arrivals, Innova Crystas the close family and Tempo Travellers the groups. Reserve early for winter dates."),
      ],
    },
    {
      heading: "Janmashtami fair, Navratri and festival days",
      blocks: [
        p("Rajkot's Janmashtami fair fills the Race Course area and nearby roads, and much of Saurashtra is on the move during that week. Navratri nights run late and Diwali sends families to their villages."),
        p("Cars are reserved early at these times. Book ahead, fix a pickup point away from the crowd and expect slower roads to the temple towns."),
      ],
    },
    {
      heading: "Village visits and family functions",
      blocks: [
        p("Many families travel from Rajkot to native villages for ceremonies and annual prayers at their kuldevi temple. These trips rarely follow highway routes all the way."),
        p("Send a map location and mention rough or narrow stretches. Say how long the car must wait, so that waiting time and distance are priced fairly in advance."),
      ],
    },
    {
      heading: "Hospital and medical travel",
      blocks: [
        p("Patients from surrounding towns come to Rajkot for specialists and tests. A car that waits at the hospital and takes them home is easier than changing buses with reports and bags."),
        p("Give the appointment time and gate. A taxi is not an ambulance, so for anyone who needs to lie flat or be monitored, call medical transport."),
      ],
    },
    {
      heading: "Senior citizens on yatra",
      blocks: [
        p("Plan each day around the oldest traveller. Break the drive every two hours, keep medicines and a light shawl within reach and accept that queues take time."),
        p("Choose an Innova Crysta for easier boarding and more space to stretch. Ask about wheelchair help at the temple before you go, and mention a folding chair or walker so it fits in the boot."),
      ],
    },
    {
      heading: "Travelling with children",
      blocks: [
        p("Long coastal drives can test young passengers. Pack water, snacks and a change of clothes, and stop where there is shade and a clean washroom."),
        p("Mention a child seat at booking if you need one, since it is not fitted as standard. Keep children away from the sea edge at Dwarka, Somnath and Diu, where waves and rocks can be rough."),
      ],
    },
    {
      heading: "Best season for Saurashtra trips",
      blocks: [
        p("October to February is the kindest time for temple tours, safaris and the Rann. From March to June the afternoons are hot, so drive early and rest at midday."),
        p("July to September brings heavy rain to parts of the peninsula. Low bridges can close, sea fronts turn rough and Gir safaris are largely suspended."),
      ],
    },
    {
      heading: "Food stops and Kathiawadi flavours",
      blocks: [
        p("Kathiawadi food is hearty: rotlo, ringan no olo, sev tameta, buttermilk and jaggery. Rajkot is also known for its ganthiya and chikki. Ask your driver for a busy, clean dhaba."),
        p("Keep meal stops realistic on temple days, so that you do not reach just as darshan closes. Gujarat prohibits alcohol, and none should be carried in the car."),
      ],
    },
    {
      heading: "Highway and night travel safety",
      blocks: [
        p("Check that the number plate matches your booking message and share driver details with family. Highways in Saurashtra carry trucks, cattle and two wheelers, especially after dark."),
        p("Do not ask the driver to speed or to push through exhaustion. A night halt after a long temple day is safer than a midnight return."),
      ],
    },
    {
      heading: "What your Rajkot taxi quote should show",
      blocks: [
        p("A clear quote names the vehicle, pickup and drop, dates, included kilometres and hours and the rate beyond them. It states whether tolls, parking, driver allowance and any taxes are inside the figure."),
        p("For multi day trips, check the daily minimum kilometres and the night charge. Keep the message, and ask for a revised written amount if the plan changes."),
      ],
    },
    {
      heading: "Advance, balance and cancellation",
      blocks: [
        p("Your booking is confirmed once the 15% advance is received and driver details are shared. The balance is paid as the quote states, by cash, UPI or card where offered."),
        p("Tell us quickly about a late train or an added halt. Cancellation terms are explained at the time of booking."),
      ],
    },
    {
      heading: "Choosing a Rajkot cab service",
      blocks: [
        p("Compare operators on what is written, not on a headline rate."),
        ol(
          "Total fare and what it includes.",
          "One way or return, with the daily minimum.",
          "Extra kilometre and extra hour charges.",
          "Driver name, number and car plate before pickup.",
          "Commercial registration of the vehicle.",
          "Cancellation terms."
        ),
        p("An operator who answers these plainly is usually the one who turns up on time."),
      ],
    },
    {
      heading: "Taxi near me in Rajkot",
      blocks: [
        p("When you search for a taxi nearby, time is normally short. Call with your exact location and departure time and ask what can actually reach you. Naming the closest circle helps more than a house number."),
        p("If you already know tomorrow's plan, book it today. You get a wider choice of cars and a calm look at the fare."),
      ],
    },
    {
      heading: "Planning checklist before you call",
      blocks: [
        p("List the pickup point, every halt and the final drop. Count passengers and bags honestly, including offerings, gifts and folding chairs. Decide whether the car waits, returns the same day or stays overnight."),
        p("Carry identity documents for hotels, the airport and permit areas. Name one person the driver can call. These few notes make the quote accurate and the journey smooth."),
      ],
    },
    {
      heading: "NRI visitors to Saurashtra",
      blocks: [
        p("Winter brings families home from Africa, the Gulf, Britain and America. Their visits combine airport transfers, village ceremonies, shopping and a round of temples."),
        p("Planning the cars for the whole stay is easier than booking each outing. Share arrival details, the local address and a family contact, since a visitor may not have an Indian number on the first day."),
      ],
    },
    {
      heading: "Students, exams and interviews",
      blocks: [
        p("Exam days bring candidates from across the district to centres in the city, often with a parent. A car booked the previous evening removes the worry of a missed bus."),
        p("Carry the admit card and check the centre address carefully, as some campuses lie well outside town. Ask the driver to reach early and wait."),
      ],
    },
    {
      heading: "Cab or train from Rajkot",
      blocks: [
        p("Trains connect Rajkot with Ahmedabad, Jamnagar, Dwarka and Somnath's station at Veraval, and they suit a single traveller with light bags. A car is stronger when a family shares the cost, when elders struggle on platforms or when the day includes several stops."),
        p("A cab also leaves when you do. It is still subject to road traffic and weather, so weigh the whole door to door time for your group."),
      ],
    },
    {
      heading: "Early morning and late night rides in Rajkot",
      blocks: [
        p("Many journeys from Rajkot begin before sunrise. Yatra groups want to reach Dwarka before the temple closes for the afternoon, safari visitors aim for a morning slot and flyers head out to Hirasar while the streets are empty. Book these rides the previous day at the latest, so that a driver is assigned and knows the address. Keep the gate unlocked or tell the security desk, and have luggage ready downstairs."),
        p("Late arrivals need the same care. Share the train or flight number, save the driver's contact and keep your phone charged. Any night charge that applies is written in the quote, so there is nothing to settle at the kerb. Before the car moves off, match the number plate with the message you received."),
      ],
    },
    {
      heading: "Temple etiquette and what to leave in the car",
      blocks: [
        p("Major temples in Saurashtra have security checks. Mobile phones, cameras, smart watches, leather belts and large bags are commonly restricted, though rules change and each shrine sets its own. Decide before you leave the vehicle what you will carry. Your driver can wait with the car, but valuables such as jewellery and large amounts of cash are safest with a family member rather than left on a seat."),
        p("Dress modestly, carry a small cloth bag for footwear and keep some loose change for lockers and offerings. Official counters are the right place for passes and donations. Be wary of anyone near the gate who promises a faster darshan for a fee. A driver can tell you where to get down and where to meet again, but cannot arrange entry."),
      ],
    },
    {
      heading: "How fares are worked out on a multi day tour",
      blocks: [
        p("A tour of two or more days is priced on the total distance driven, subject to a minimum number of kilometres for each day. If your circuit is short on one day and long on another, the daily minimum is applied as the quote describes. Tolls, parking, any permit charges and the driver's night allowance are added or included, and the quote should say which."),
        p("For example, the Dwarka and Somnath loop of about 650 km by Innova Crysta at ₹20 per km comes to roughly ₹13,000 in kilometre charges. A detour to Gir or Diu adds distance, so mention it at the start. Ask for the minimum kilometres per day in writing. With that one number, you can check any operator's total yourself and compare like with like."),
      ],
    },
    {
      heading: "Monsoon and heat: how plans change",
      blocks: [
        p("In a heavy monsoon spell, causeways near rivers can be closed and the coastal road slows. A driver may suggest the longer highway route or a delayed start, and that advice is worth taking. Keep a spare hour before darshan times and flights, and check local news on the morning of travel."),
        p("In summer the challenge is heat. Temple floors and stone courtyards become very hot by late morning, and queues in the open tire children and elders quickly. Start early, rest after lunch and visit again towards evening. Carry drinking water, a cap and oral rehydration sachets, and ask for the air conditioning to be checked at pickup if a long day lies ahead."),
      ],
    },
    {
      heading: "Rajkot as a base for visitors",
      blocks: [
        p("Visitors with business in the city often add a short trip before going home. A free afternoon is enough for Gondal, about 40 km away, with its Naulakha Palace and vintage car collection, or for the Khambhalida caves further along. A free day opens up Junagadh, Chotila with Morbi, or Jamnagar."),
        p("Tell us your meeting hours and the time of your train or flight, and we can suggest what fits without risking the departure. Check opening days for palaces and museums before fixing the plan, as several close for private functions or weekly holidays. Luggage can travel with you if the driver stays with the car."),
      ],
    },
    {
      heading: "How to book a cab in Rajkot",
      blocks: [
        p("For cab booking in Rajkot, call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup, drop, date and time.",
          "Add your flight or train number where needed.",
          "Choose Innova Crysta, SUV, sedan or Tempo Traveller.",
          "Read the written fare and inclusions.",
          "Pay the advance and receive driver and car details."
        ),
      ],
    },
  ],
  faqs: [
    { question: "What is the per km rate of a taxi in Rajkot?", answer: "Indicative rates are ₹20 for an Innova Crysta, ₹16 for an SUV and ₹11 for a sedan, with Tempo Travellers from ₹24. The written quote is final." },
    { question: "What is the Rajkot to Dwarka taxi fare?", answer: "For a return of about 450 km the kilometre charge is roughly ₹4,950 by sedan, ₹7,200 by SUV and ₹9,000 by Innova Crysta, before tolls and other charges." },
    { question: "How far is Dwarka from Rajkot?", answer: "About 225 km, usually four and a half to five hours by road." },
    { question: "What is the Rajkot to Somnath taxi fare?", answer: "For about 390 km return the kilometre charge is around ₹4,290 by sedan, ₹6,240 by SUV and ₹7,800 by Innova Crysta." },
    { question: "Can Dwarka and Somnath be done in two days?", answer: "Yes, with an early start and a night halt, though three days is more relaxed, especially with elders." },
    { question: "What is the Ahmedabad to Rajkot taxi fare?", answer: "The return kilometre charge for about 430 km starts near ₹4,730 by sedan. Ask for a separate one-way quote." },
    { question: "Is one-way cab available from Ahmedabad to Rajkot?", answer: "Yes, book with your date and pickup point for a written one-way fare." },
    { question: "Where is Rajkot airport?", answer: "Rajkot International Airport is at Hirasar, roughly 30 to 35 km from the city, on the Ahmedabad highway side." },
    { question: "Can I hire a cab for 8 hours in Rajkot?", answer: "Yes, local packages by hours and kilometres are available. Ask for the current price and extra rates." },
    { question: "How far is Sasan Gir from Rajkot?", answer: "About 160 km. Book safari permits separately before fixing the car." },
    { question: "Which car is best for a Saurashtra temple tour?", answer: "An Innova Crysta for a family of five or six, or a Tempo Traveller for larger groups." },
    { question: "Are tolls and parking included?", answer: "Your quote states what is included. Confirm tolls, parking and driver allowance before paying." },
    { question: "How early should I book?", answer: "A day ahead for local and airport trips, and much earlier for Janmashtami, Navratri, weddings and winter tours." },
    { question: "What is the Rajkot taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
  ],
}
