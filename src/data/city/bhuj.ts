import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { CityPageData } from "./types"

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, permit fees and any daily or local minimum are confirmed in your written quote."
const HEAD = ["Trip", "Sedan", "SUV", "Innova Crysta"]

export const BHUJ: CityPageData = {
  path: "/cab-service-in-bhuj",
  name: "Bhuj",
  state: "Gujarat",
  metaTitle: "Taxi Service in Bhuj: White Rann Cab ₹16/km",
  metaDescription:
    "Cab service in Bhuj with SUV at ₹16/km, sedan ₹11 and Innova Crysta ₹20. White Rann, Kalo Dungar, Mandvi, Dholavira and station pickup. Call 9792-000-555.",
  keywords: [
    "taxi service in bhuj",
    "cab service in bhuj",
    "bhuj taxi",
    "bhuj cab service",
    "cab in bhuj",
    "taxi in bhuj",
    "bhuj taxi rates",
    "bhuj to white rann taxi",
    "bhuj to mandvi taxi",
    "bhuj to dholavira cab",
  ],
  heroHeading: "Cab Service in Bhuj: White Rann, Mandvi & Dholavira",
  h1: "Taxi Service in Bhuj for the White Rann",
  h1Tagline: "Local, Kutch Sightseeing, Station and Airport Cab Booking",
  intro:
    "Bhuj is where almost every journey into Kutch begins. Trains and flights arrive here, and from the city the roads fan out to salt desert, sea beaches, craft villages and ancient ruins that sit far apart from one another. This page explains taxi service in Bhuj in detail: per-km rates, vehicles, airport and station pickups, the White Rann at Dhordo, Mandvi, Dholavira, temple routes, outstation fares and the questions visitors ask before booking.",
  quick: {
    q: "How much does a taxi service in Bhuj cost?",
    a: "Bhuj taxi rates are **₹16 per km for an SUV**, **₹11 for a sedan** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Local rides carry a minimum fare and multi day tours a daily minimum. Tolls, parking, permits and driver allowance are written in your quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.arrivalSign,
  photos: { 2: CUST.innovaGuests, 9: CP.innova, 17: CUST.besideCar, 25: CP.tempoLed, 33: CUST.welcomeSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Bhuj",
    cover: { src: CUST.arrivalSign.src, alt: CUST.arrivalSign.alt, position: "50% 45%" },
    newFleet: true,
    moreHref: "/cab-service-in-rajkot",
    moreLabel: "Rajkot cab service",
    ctaLabel: "Get Bhuj Cab Fare",
  },
  offers: ["Bhuj to White Rann taxi", "Kutch sightseeing tour cab", "Airport and station pickup", "Mandvi and Dholavira day trips"],
  related: [
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "about 230 km away" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 330 km away" },
    { label: "Cab service in Gandhinagar", href: "/cab-service-in-gandhinagar", note: "GIFT City taxi" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "Baroda taxi" },
    { label: "Cab service in Dwarka", href: "/cab-service-in-dwarka", note: "Gujarat temple taxi" },
    { label: "Cab service in Somnath", href: "/cab-service-in-somnath", note: "temple and Gir taxi" },
  ],
  sections: [
    {
      heading: "Cab service in Bhuj: what you can book",
      blocks: [
        p("Kutch is the largest district in India by area, and the places visitors want to see are spread across it. A hired car with a local driver is the practical way to join them. These are the usual bookings."),
        ol(
          "**Airport and station transfers** to your hotel or resort.",
          "**Local hire** for Bhuj city and nearby craft villages.",
          "**Day trips** to the White Rann, Mandvi or Mata no Madh.",
          "**Multi day Kutch tours** with night halts.",
          "**One-way drops** to Gandhidham, Rajkot or Ahmedabad.",
          "**Group travel** by Tempo Traveller."
        ),
        p("Go India Cab supplies the vehicle and driver. Rann permits, resort tents, entry tickets and camel rides are arranged separately."),
      ],
    },
    {
      heading: "Bhuj taxi rates and vehicle list",
      blocks: [
        p("The indicative per-km rates below help you estimate a trip. The written quote for your dates and route is the amount that applies."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Suited to"],
          [
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families on Kutch day trips"],
            ["Sedan (Dzire / Etios)", "4", "₹11", "Transfers and city work"],
            ["Innova Crysta", "6 to 7", "₹20", "Elders and multi day tours"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Tour groups and yatras"],
          ],
          "Indicative rates. Season and availability can affect the final quote."
        ),
        h3("Choosing a vehicle for Kutch"),
        p("Highways to Dhordo and Mandvi are good, so a sedan serves a couple well. Families with winter luggage are more comfortable in an SUV. For three or more days, the Innova Crysta's seats earn their rate, while nine or more people should look at a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      heading: "Bhuj airport taxi",
      blocks: [
        p("Bhuj airport is a small domestic airport close to the city, with a limited number of flights. Because timings change through the year, share your flight number and confirm the schedule a day before travel."),
        p("Your driver meets you outside the terminal. If you are going straight to a Rann resort, keep your booking voucher and identity card handy, since the permit check is on the way. Some travellers also fly into Kandla near Gandhidham, so name the airport exactly."),
      ],
    },
    {
      heading: "Bhuj railway station pickup",
      blocks: [
        p("Many visitors arrive on overnight trains from Mumbai and Ahmedabad. Send the train and coach number, and the driver will be there when you step out."),
        p("Early arrivals often want to freshen up before sightseeing. Tell us if your hotel check in is late, so the day can start with breakfast and a city sight rather than a long drive with luggage."),
      ],
    },
    {
      heading: "Bhuj to White Rann taxi",
      blocks: [
        p("The White Rann near Dhordo is about 85 km north of the city, around an hour and a half to two hours by road. It is the sight that brings most winter visitors to Kutch, and is at its finest around sunset and under a bright moon."),
        p("Entry to the area needs a permit, obtained online or at the checkpost on the way, with identity documents for every passenger. Plan to leave Bhuj after lunch for a sunset visit, and expect a dark drive back."),
        table(HEAD, [["White Rann return, about 170 km", "₹1,870", "₹2,720", "₹3,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Rann Utsav season travel",
      blocks: [
        p("The Rann Utsav usually runs from late autumn to late winter, with a tent city, craft stalls and cultural evenings at Dhordo. Full moon nights and holiday weeks are the busiest of all."),
        p("Book your stay first, then the car, and do both early. Share the tent city or resort voucher, since parking and drop points can differ for guests and day visitors. Carry warm clothes, because desert nights turn cold quickly."),
      ],
    },
    {
      heading: "Kalo Dungar, the Black Hill",
      blocks: [
        p("Kalo Dungar is the highest point in Kutch and looks out over the Great Rann. It lies roughly 100 km from Bhuj by the usual road, with a Dattatreya temple at the top."),
        p("It combines well with the White Rann on a long day: hill first, salt desert at sunset. Food and fuel are limited, so fill up and carry water."),
        table(HEAD, [["Kalo Dungar return, about 200 km", "₹2,200", "₹3,200", "₹4,000"]], KM_NOTE),
      ],
    },
    {
      heading: "Bhuj to Mandvi taxi",
      blocks: [
        p("Mandvi, about 60 km south, offers the sea after the desert. Visitors come for the beach, the Vijay Vilas Palace and the yards where wooden ships are still built by hand."),
        p("It is a comfortable half to full day. The sea can be rough, so follow the warnings and keep children close. Agree a return time if you want to see the sunset."),
        table(HEAD, [["Mandvi return, about 120 km", "₹1,320", "₹1,920", "₹2,400"]], KM_NOTE),
      ],
    },
    {
      heading: "Bhuj to Dholavira cab",
      blocks: [
        p("Dholavira, a UNESCO World Heritage site, preserves a city of the Harappan age with reservoirs and stone walls of great skill. It sits on an island in the Rann, far from Bhuj, so it needs a full day or a night halt."),
        p("The distance depends on the road taken, and the causeway route across the salt flats is a journey to remember when it is open. Confirm current road conditions, leave before dawn and carry lunch."),
        table(HEAD, [["Dholavira return, about 440 km", "₹4,840", "₹7,040", "₹8,800"]], "Kilometre charge for an approximate distance; the route on the day can change it."),
      ],
    },
    {
      heading: "Bhuj city sightseeing",
      blocks: [
        p("The city has borne earthquakes and rebuilt, and its sights tell that story."),
        ol(
          "**Aina Mahal** and **Prag Mahal** in the old palace complex.",
          "**Kutch Museum**, among the oldest in Gujarat.",
          "**Swaminarayan Temple** with its white marble.",
          "**Hamirsar Lake** for an evening walk.",
          "**Smritivan** earthquake memorial and museum on Bhujia hill."
        ),
        p("Closing days differ from place to place, so check before setting out. The old lanes near the palaces are narrow, and the driver may drop you a short walk away."),
      ],
    },
    {
      heading: "Craft villages of Kutch by cab",
      blocks: [
        p("Kutch is famous for embroidery, weaving, block printing, bell making and lacquer work, much of it done in family homes. Bhujodi, close to the city, is known for weaving, and Ajrakhpur for ajrakh block prints."),
        p("Nirona, further out, is known for rogan art and copper bells. A car lets you visit several in a day. Ask before photographing people, and buy directly from the artisans where you can."),
      ],
    },
    {
      heading: "Mata no Madh temple trip",
      blocks: [
        p("The temple of Ashapura Mata at Mata no Madh, about 90 km from Bhuj, is the most revered shrine in Kutch. Crowds are very large during Navratri, when many devotees walk to it."),
        p("Start early and drive gently past walking pilgrims. The visit can be joined with Narayan Sarovar if you leave at dawn."),
        table(HEAD, [["Mata no Madh return, about 180 km", "₹1,980", "₹2,880", "₹3,600"]], KM_NOTE),
      ],
    },
    {
      heading: "Narayan Sarovar, Koteshwar and Lakhpat",
      blocks: [
        p("At the western edge of India lie Narayan Sarovar, a sacred lake, and the Koteshwar Shiva temple by the sea, about 150 km from Bhuj. The walled town of Lakhpat is nearby."),
        p("This is a long, quiet day with few facilities. Carry identity documents, as the area is close to the border, and check for any restrictions before going."),
        table(HEAD, [["Narayan Sarovar return, about 300 km", "₹3,300", "₹4,800", "₹6,000"]], KM_NOTE),
      ],
    },
    {
      heading: "Gandhidham, Kandla, Anjar and Mundra",
      blocks: [
        p("Business travellers move between Bhuj and the port towns every day. Gandhidham is about 55 km away, Kandla a little further, Mundra about 55 km and Anjar about 45 km."),
        p("Share the gate or terminal, the contact person and any entry pass rules. A waiting car suits a day of meetings better than two one-way rides."),
        table(HEAD, [["Gandhidham return, about 110 km", "₹1,210", "₹1,760", "₹2,200"]], KM_NOTE),
      ],
    },
    {
      heading: "A two day Kutch plan from Bhuj",
      blocks: [
        h3("Day one"),
        p("Palaces and museum in the morning, Bhujodi after lunch and Smritivan towards evening."),
        h3("Day two"),
        p("Kalo Dungar by late morning, lunch near Dhordo and the White Rann at sunset before returning to Bhuj or staying at a resort."),
        p("This keeps each drive reasonable and leaves time to stop, which is half the pleasure in Kutch."),
      ],
    },
    {
      heading: "A four day Kutch circuit",
      blocks: [
        p("With more time, add Mandvi on the third day and either Dholavira or Mata no Madh with Narayan Sarovar on the fourth. Choose one of the two, as both are long."),
        p("Share your night halts while booking. The quote then shows total kilometres, the daily minimum and the driver's night allowance together."),
      ],
    },
    {
      heading: "Bhuj to Rajkot and Ahmedabad",
      blocks: [
        p("Rajkot is about 230 km and Ahmedabad about 330 km from Bhuj. Travellers use the road for flights, hospital visits and onward tours to Saurashtra."),
        p("A one-way fare is priced by route and includes the car's return, so ask for it by name. Read more on our [Rajkot cab service](/cab-service-in-rajkot) and [Ahmedabad cab service](/cab-service-in-ahmedabad) pages."),
        table(
          HEAD,
          [
            ["Rajkot return, about 460 km", "₹5,060", "₹7,360", "₹9,200"],
            ["Ahmedabad return, about 660 km", "₹7,260", "₹10,560", "₹13,200"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Distances from Bhuj at a glance",
      blocks: [
        table(
          ["From Bhuj to", "One-way distance", "Usual time"],
          [
            ["Bhujodi", "about 8 km", "20 minutes"],
            ["Anjar", "about 45 km", "1 hour"],
            ["Gandhidham", "about 55 km", "1 hour"],
            ["Mandvi", "about 60 km", "1.5 hours"],
            ["White Rann (Dhordo)", "about 85 km", "1.5 to 2 hours"],
            ["Mata no Madh", "about 90 km", "2 hours"],
            ["Kalo Dungar", "about 100 km", "2 to 2.5 hours"],
            ["Narayan Sarovar", "about 150 km", "3 hours"],
            ["Ahmedabad", "about 330 km", "6 to 7 hours"],
          ],
          "Approximate road distances. Weather, road work and route choice change the time."
        ),
      ],
    },
    {
      heading: "Permits and documents for the Rann",
      blocks: [
        p("Visitors to the White Rann area need an entry permit, and the fee and method can change from season to season. Carry an original photo identity card for each person, and passport details for foreign nationals."),
        p("Parts of Kutch near the border have further restrictions. Follow the instructions at checkposts, avoid photographing security installations and do not ask the driver to take unmarked tracks."),
      ],
    },
    {
      heading: "Best time to visit Kutch",
      blocks: [
        p("November to February is the season. Days are pleasant and the salt flats are dry and bright. October and March are quieter shoulders, though the Rann may be wet early on."),
        p("In the monsoon much of the Rann lies under water, and in summer the heat is severe. Trips are still possible to the city, Mandvi and temples with sensible timing."),
      ],
    },
    {
      heading: "Desert driving, safety and comfort",
      blocks: [
        p("Long straight roads can make anyone drowsy, and cattle or camels may cross without warning. Do not press the driver to speed, and break the journey for tea."),
        p("Never drive onto the salt surface, which can hide soft mud. Keep water, sun protection and a light jacket in the car, and tell someone at home your plan for remote routes where mobile signal is weak."),
      ],
    },
    {
      heading: "Families, children and senior citizens",
      blocks: [
        p("Kutch distances tire young and old alike. Plan one major sight a day where possible, with rest after lunch. At the White Rann, walking and camel carts involve some effort, so bring comfortable shoes."),
        p("Carry medicines, as pharmacies are sparse outside towns. Mention a child seat or folding wheelchair while booking."),
      ],
    },
    {
      heading: "Photographers and birdwatchers",
      blocks: [
        p("Sunrise and sunset drives, moonlit salt and winter birds bring photographers to Kutch. These need flexible timings and a driver who is willing to wait."),
        p("Say so while booking, so that early starts, late returns and waiting are agreed in the fare. Check whether drones are permitted before carrying one, since restrictions apply near the border."),
      ],
    },
    {
      heading: "Wedding and group travel in Kutch",
      blocks: [
        p("Destination weddings and family gatherings bring guests from across India and abroad. Arrivals at Bhuj, Gandhidham and by road rarely match."),
        p("Prepare one list of names, arrival times and stays, with a single coordinator. Mix sedans, Innova Crystas and Tempo Travellers according to the size of each party."),
      ],
    },
    {
      heading: "Food and halts on Kutch roads",
      blocks: [
        p("Try dabeli, which comes from this region, along with bajra rotla, ringna nu shaak, buttermilk and Bhuj's sweets. Highway choices thin out beyond the towns."),
        p("Ask the driver where the last good halt lies before a remote stretch. Gujarat restricts alcohol and none should be carried in the car."),
      ],
    },
    {
      heading: "Cab or bus for Kutch sightseeing",
      blocks: [
        p("State buses link Bhuj with the larger towns and temples at modest cost, and suit a traveller with plenty of time. Their timings seldom fit a sunset at the Rann or a circuit of craft villages."),
        p("A cab lets you set the hours, halt on the way and carry luggage between stays. Shared between four or six people, the cost per head becomes reasonable."),
      ],
    },
    {
      heading: "Bhuj taxi rates: what changes the total",
      blocks: [
        p("The kilometre rate is only the start. The total depends on the vehicle, the distance from pickup back to pickup, the number of days, the daily minimum, night allowance, tolls, parking and permit related charges."),
        p("Season matters too, since demand is high during the Rann Utsav. Ask for one written figure with inclusions listed, and compare operators on that."),
      ],
    },
    {
      heading: "Local taxi in Bhuj by the hour",
      blocks: [
        p("A local package keeps the car with you for city errands, hospital visits or a round of palaces and nearby villages. It is usually set by hours and kilometres, such as eight hours with 80 kilometres."),
        p("Ask for the current package price and the extra hour and kilometre rates before you start. Mention any stop outside the city."),
      ],
    },
    {
      heading: "Taxi near me in Bhuj",
      blocks: [
        p("If you need a car at once, call with your location and time and ask what can reach you. In peak winter weeks, few vehicles are free at short notice."),
        p("Book a day or more ahead for the Rann and Dholavira. You get a suitable car and a driver prepared for the distance."),
      ],
    },
    {
      heading: "What your written quote should include",
      blocks: [
        p("Vehicle type, pickup and drop, dates, included kilometres, extra rate and what is excluded. For tours, the daily minimum and night charge should be stated."),
        p("Keep the message until the trip ends. Price any change in writing before agreeing."),
      ],
    },
    {
      heading: "Advance, balance and cancellation",
      blocks: [
        p("The booking is confirmed once the 15% advance is received and driver details are shared. The balance is paid as the quote states, by cash, UPI or card where offered."),
        p("Carry some cash for remote places where digital payment may fail. Cancellation terms are explained at booking, and matter in the festival season."),
      ],
    },
    {
      heading: "NRI and overseas visitors to Kutch",
      blocks: [
        p("Many families from Kutch live in Africa, the Gulf and Europe, and return each winter. Their visits join an airport arrival, village temples, relatives' homes and a few days of sightseeing."),
        p("Arrange the car for the whole stay if possible. Send arrival details, suitcase count, village names with map locations and a local family contact."),
      ],
    },
    {
      heading: "Sunset and full moon visits: timing the drive",
      blocks: [
        p("The White Rann changes with the hour. In the middle of the day the glare off the salt is harsh, while late afternoon light is soft and the horizon turns pink. To catch it, leave Bhuj early enough to clear the permit check, park, and reach the viewing area before the sun goes down. Allow for queues on weekends and holidays."),
        p("A full moon visit is a different experience, with the salt glowing under the night sky. It also draws the largest crowds, so vehicles and rooms fill first on those dates. Tell us the date you have in mind, agree the latest departure from Dhordo and bring a warm layer. The drive back is dark and long enough for children to fall asleep, which is another reason to choose a car with comfortable seats."),
      ],
    },
    {
      heading: "Where to stay and how it affects your cab",
      blocks: [
        p("Travellers in Kutch usually choose between a hotel in Bhuj, a resort or bhunga stay near Dhordo and a beach stay at Mandvi. Each changes the driving plan. A base in Bhuj keeps every road open but adds a return leg each evening. A night near the Rann lets you see sunset and sunrise without hurry, with Kalo Dungar on the way in or out."),
        p("Share the name and location of every stay while booking. Some properties lie on kachha approach roads, and some have their own pickup arrangements. The quote can then include the right kilometres and the driver's night allowance. It also avoids the common problem of a plan made for Bhuj when the room is actually fifty kilometres away."),
      ],
    },
    {
      heading: "Shopping trips and carrying purchases home",
      blocks: [
        p("Embroidered shawls, block printed fabric, leather work, bell sets and painted pieces are hard to resist. A car makes it easy to keep purchases together instead of carrying them through bus stands. Leave a little boot space when choosing the vehicle if your party likes to shop, particularly before a flight or train."),
        p("Check prices calmly, ask how a fabric should be washed and request a bill for larger purchases. Fragile items travel better on a seat or between soft bags than under heavy suitcases. Your driver can tell you roughly how long each village takes to reach, though the choice of shop should be your own."),
      ],
    },
    {
      heading: "Planning for weak mobile signal",
      blocks: [
        p("On the roads to Dholavira, Lakhpat and parts of the Rann, the network can drop for long stretches. Save hotel addresses, permit copies and the booking message offline before you leave the city. Give a family member your route and the driver's number."),
        p("Agree meeting points and times in words rather than relying on a call. At the Rann parking areas, note where the car stands before walking out, since many white vehicles look alike after dark. These small habits spare a lot of worry in open country."),
      ],
    },
    {
      heading: "Day trips when you have only one day in Bhuj",
      blocks: [
        p("Some visitors pass through between trains or before a flight. With a single day, choose one direction and enjoy it. The White Rann suits an afternoon and evening in season. Mandvi suits a relaxed day with the sea, and the city with Bhujodi suits anyone who prefers culture to long drives."),
        p("Tell us the departure time of your train or flight first. We can then suggest what fits with a safe margin, and keep your luggage in the car while the driver stays with it. Trying to cover the Rann and Mandvi on the same day leaves most of it spent on the road."),
      ],
    },
    {
      heading: "Changes on the day of travel",
      blocks: [
        p("A permit queue runs long, the weather turns or the group decides to skip a stop. Tell your driver and the booking desk as early as you can. Extra kilometres or hours are charged at the agreed rate, and a shorter day may still carry the minimum written in your quote. Knowing this in advance lets you decide calmly whether to add a village, stay for the moon or head back to Bhuj while the light lasts."),
      ],
    },
    {
      heading: "How to book a cab in Bhuj",
      blocks: [
        p("For cab booking in Bhuj, call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup, drop, dates and time.",
          "Add your train or flight number where needed.",
          "List the places you want to see.",
          "Choose the vehicle and read the written fare.",
          "Pay the advance and receive driver and car details."
        ),
      ],
    },
  ],
  faqs: [
    { question: "What is the per km rate of a taxi in Bhuj?", answer: "Indicative rates are ₹16 for an SUV, ₹11 for a sedan and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. The written quote is final." },
    { question: "What is the Bhuj to White Rann taxi fare?", answer: "For a return of about 170 km the kilometre charge is roughly ₹1,870 by sedan, ₹2,720 by SUV and ₹3,400 by Innova Crysta, before parking, permits and other charges." },
    { question: "How far is the White Rann from Bhuj?", answer: "Dhordo is about 85 km away, usually one and a half to two hours by road." },
    { question: "Do I need a permit for the White Rann?", answer: "Yes. Obtain it online or at the checkpost on the way and carry photo identity for each passenger." },
    { question: "What is the best month to visit Kutch?", answer: "November to February, when the weather is pleasant and the salt flats are dry." },
    { question: "How far is Mandvi beach from Bhuj?", answer: "About 60 km, a comfortable half or full day trip." },
    { question: "Can Dholavira be visited from Bhuj in one day?", answer: "Yes with a very early start, though a night halt makes it far more relaxed." },
    { question: "Is one-way cab available from Bhuj to Ahmedabad?", answer: "Yes, ask for a written one-way fare for your date." },
    { question: "Do you pick up from Bhuj railway station and airport?", answer: "Yes, share your train or flight number when booking." },
    { question: "Which car is best for a Kutch tour?", answer: "An SUV or Innova Crysta for families, and a Tempo Traveller for groups." },
    { question: "How many days are enough for Kutch?", answer: "Two days cover Bhuj and the White Rann; four days add Mandvi and one far destination." },
    { question: "Are tolls and parking included?", answer: "Your quote states what is included. Confirm tolls, parking, permits and driver allowance before paying." },
    { question: "How early should I book?", answer: "As early as you can for Rann Utsav and full moon dates, and a day ahead at other times." },
    { question: "What is the Bhuj taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
  ],
}
