import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const FOOT = "Return kilometres at ₹11, ₹16 and ₹20. Expressway toll, parking, driver allowance and any minimum billing are quoted on top."
const cash = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** "₹880 / ₹1,280 / ₹1,600" for sedan, SUV and Innova Crysta over a return distance. */
const trio = (km: number) => [cash(km * 11), cash(km * 16), cash(km * 20)]

const IMG: Record<"family" | "seats" | "urbania", GuestPhoto> = {
  family: {
    src: "/guest-photos/family-with-marigold-garlands-go-india-cab-guests.jpg", width: 721, height: 901,
    caption: "Two couples and four children, welcomed with marigolds",
    alt: "Family group of four adults and four children wearing marigold garlands, guests of Go India Cab",
  },
  seats: {
    src: "/guest-photos/group-van-interior-tan-pushback-seats.jpg", width: 1200, height: 1600,
    caption: "Inside a group van: wide seats, belts and cup holders",
    alt: "Interior of a group tour van with tan quilted seats, headrests, seat belts, cup holders and overhead racks",
  },
  urbania: {
    src: "/guest-photos/force-urbania-tourist-van-front-view.jpg", width: 960, height: 1280,
    caption: "Force Urbania with a yellow commercial plate",
    alt: "White Force Urbania tourist van with a yellow commercial number plate parked under trees, front view",
  },
}

export const ANAND: CityPageData = {
  path: "/cab-service-in-anand",
  name: "Anand",
  state: "Gujarat",
  metaTitle: "Anand Taxi & Cab Service: Airport, Vadodara, Dakor ₹11/km",
  metaDescription:
    "Taxi service in Anand, Gujarat: Ahmedabad airport 80 km, Vadodara 40 km, Dakor, Vidyanagar and Amul. Sedan ₹11, SUV ₹16, Crysta ₹20/km. 9792-000-555.",
  keywords: [
    "cab service in anand",
    "anand taxi service",
    "taxi service in anand gujarat",
    "anand taxi",
    "taxi in anand",
    "one way cab anand",
    "anand to ahmedabad airport taxi",
    "anand to vadodara taxi",
    "taxi from vadodara to anand",
    "vadodara to anand cab",
    "vadodara to anand taxi fare",
  ],
  heroHeading: "Cab Service in Anand: Ahmedabad Airport & Vadodara Taxi",
  h1: "Anand Taxi Service, from Amul Dairy to the Airport",
  h1Tagline: "For students, families from abroad, patients and pilgrims",
  intro:
    "Nobody books a cab in Anand for the same reason. A father is dropping his daughter at a hostel in Vidyanagar. A couple from New Jersey lands at Ahmedabad at two in the morning. A dairy manager from Punjab has a meeting at Amul at ten. A grandmother wants to be in Dakor for the full moon. So this guide is arranged by traveller. Find yourself below, and you will find your fare, your timing and the one mistake to avoid.",
  quick: {
    q: "How much is a cab from Anand to Ahmedabad airport?",
    a: "The airport is about 80 km from Anand. If the car takes you there and back, the 160 km come to roughly **₹1,760 in a sedan**, **₹2,560 in an SUV** or **₹3,200 in an Innova Crysta**, plus toll, parking and any driver allowance. A single drop or pickup gets its own fixed quote. Allow two hours on the road. To book an Anand taxi, call or WhatsApp **+91-9792-000-555**.",
  },
  hero: IMG.family,
  photos: { 7: IMG.urbania, 23: IMG.seats },
  layout: "route",
  route: {
    badge: "Charotar region – Anand",
    cover: { src: IMG.family.src, alt: IMG.family.alt },
    newFleet: true,
    moreHref: "/cab-service-in-vadodara",
    moreLabel: "Vadodara cab service",
    ctaLabel: "Plan My Anand Ride",
  },
  vehiclesTitle: "Which car fits your people and your bags?",
  faqTitle: "Quick replies on Anand cabs",
  offers: ["Anand to Ahmedabad airport taxi", "Anand to Vadodara taxi", "Vallabh Vidyanagar student transfers", "Dakor darshan cab", "Statue of Unity day trip"],
  related: [
    { label: "Cab service in Nadiad", href: "/cab-service-in-nadiad", note: "Santram Mandir, Dakor and Vadtal side" },
    { label: "Cab service in Bharuch", href: "/cab-service-in-bharuch", note: "Ankleshwar, Dahej and Narmada side" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "40 km south of Anand" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "70 km north of Anand" },
    { label: "Cab service in Gandhinagar", href: "/cab-service-in-gandhinagar", note: "for ministries and GIFT City" },
    { label: "Cab service in Surat", href: "/cab-service-in-surat", note: "185 km down the highway" },
    { label: "Cab service in Bhavnagar", href: "/cab-service-in-bhavnagar", note: "across the Gulf side, for Palitana" },
    { label: "Statue of Unity cab, Ekta Nagar", href: "/cab-service-in-ekta-nagar", note: "135 km, Statue of Unity" },
  ],
  sections: [
    {
      heading: "The whole price list, once",
      blocks: [
        p("Before the stories, the numbers. Everything else on this page refers back to these two tables."),
        table(
          ["Car", "Price per km", "Adults with luggage"],
          [
            ["Sedan (Dzire, Etios)", "₹11", "up to 3"],
            ["SUV (Ertiga, Carens)", "₹16", "up to 5"],
            ["Innova Crysta", "₹20", "up to 6"],
            ["Tempo Traveller", "₹24 upwards", "9 to 16"],
          ],
          "Starting prices. Your written quote is final."
        ),
        table(
          ["There and back from Anand", "Km", "Sedan", "SUV", "Crysta"],
          [
            ["Vadodara city", "80", ...trio(80)],
            ["Vadodara airport", "95", ...trio(95)],
            ["Ahmedabad city", "140", ...trio(140)],
            ["Ahmedabad airport", "160", ...trio(160)],
            ["Gandhinagar", "190", ...trio(190)],
            ["Dakor", "65", ...trio(65)],
            ["Khambhat", "110", ...trio(110)],
            ["Pavagadh", "175", ...trio(175)],
            ["Statue of Unity", "270", ...trio(270)],
            ["Surat", "370", ...trio(370)],
          ],
          FOOT
        ),
        p("One warning about the shorter trips. Dakor at ₹715 looks wonderful on paper, but a car that waits three hours while you have darshan is held for half a day. A local or daily minimum will usually apply, and we state it before you book."),
      ],
    },
    {
      heading: "You have a flight from Ahmedabad",
      blocks: [
        p("This is the most common long ride out of Anand. The expressway makes it quick, and that is exactly why people leave too late: they plan for the fast part and forget the slow parts at each end."),
        table(
          ["Stretch", "Normal time", "On a bad day"],
          [
            ["Home to the expressway", "15 to 25 min", "40 min"],
            ["Expressway to Ahmedabad", "45 min", "1 hour"],
            ["City edge to the terminal", "30 to 40 min", "1 hour 15 min"],
          ],
          "Planning figures for an Anand to Ahmedabad airport taxi."
        ),
        p("So budget two hours, or three at the evening peak. Then add your airline's reporting time. A 6 am international departure with reporting at 3 am means leaving home at 1 am, or at half past twelve if you are the worrying kind."),
        p("**The mistake to avoid:** not checking the terminal. Domestic and international flights use different buildings, and the driver needs to know which one before he reaches the approach road."),
      ],
    },
    {
      heading: "You are being picked up after a long flight",
      blocks: [
        p("Give us the flight number and a phone number that will actually work when you land. If your foreign SIM may not, give the number of a relative too. The driver follows the arrival time, allows for immigration and bags, and meets you at the agreed point with your name."),
        p("Coming home at three in the morning, you will want to talk to family, not negotiate. The complete amount, including any night charge, is in your message before the plane takes off. Children fall asleep within ten minutes of the expressway, so keep a light blanket in your hand luggage."),
        p("**The mistake to avoid:** booking a sedan for two people with four large suitcases. Two people fit. Four suitcases do not."),
      ],
    },
    {
      heading: "Vadodara airport or Ahmedabad airport?",
      blocks: [
        p("Anand sits between the two, so you have a real choice."),
        table(
          ["", "Vadodara", "Ahmedabad"],
          [
            ["Distance", "about 47 km", "about 80 km"],
            ["Drive", "1 to 1.25 hours", "about 2 hours"],
            ["Flights", "Fewer, chiefly domestic", "Many domestic and international"],
            ["Terminal walk", "Short", "Longer, with bigger queues"],
            ["If a flight is cancelled", "Fewer alternatives that day", "More alternatives"],
          ],
          "Compare fares and timings on the airline's site before deciding."
        ),
        p("If the ticket price is similar, Vadodara saves you an hour and some toll. For a connection abroad, one direct drive to Ahmedabad is often simpler than a short hop with a change of planes. You may also land at one and leave from the other; we can quote both legs together."),
      ],
    },
    {
      heading: "You work or study between Anand and Vadodara",
      blocks: [
        p("Forty kilometres separate the two cities, and thousands cross that gap every day by train, bus and car. A cab earns its place when you have samples to carry, a patient with you or three meetings in different corners of Baroda."),
        p("An **Anand to Vadodara taxi** takes about an hour to the city centre. Add twenty minutes for Makarpura or the southern industrial areas. For a return, the distance charge starts at ₹880 by sedan. If you will be in Vadodara all day, ask for an eight hour package with the kilometres included, as that is usually the fairer comparison."),
        p("**The mistake to avoid:** saying only \"Vadodara\". Alkapuri, Waghodia and the refinery side are a long way from each other."),
      ],
    },
    {
      heading: "Taxi from Vadodara to Anand",
      blocks: [
        p("Arriving at Vadodara Junction or its airport and heading north? The Vadodara to Anand taxi fare for a one-way ride depends on the pickup point, the hour and whether the driver has work waiting on the other side. That is why we quote it by name and time, not from a chart."),
        p("Three details get you an accurate figure in one reply: the exact pickup gate, the exact drop in Anand, Vidyanagar or Karamsad, and the number of bags. A Vadodara to Anand cab can also stop at a hospital or a factory on the way if you mention it at the start."),
        p("Rides inside Baroda itself are covered on our [Vadodara cab page](/cab-service-in-vadodara)."),
      ],
    },
    {
      heading: "You are visiting family in Charotar from abroad",
      blocks: [
        p("Few districts in India have sent as many people to Britain, America, Canada and East Africa as Anand and Kheda. Every winter they come back, and for three weeks the calendar is full: bank work, a new pair of glasses, a dentist, six aunts in five villages and a day at Vadtal."),
        p("A car for the full day is made for this. Villages such as Dharmaj, Sojitra, Bhadran, Nar, Karamsad and Bakrol are close together but poorly linked by public transport. You choose the order, the driver waits while tea is served, and nobody has to borrow a cousin's car."),
        h3("How to set it up"),
        ol(
          "Write a list of places for each day, even a rough one.",
          "Group them by direction: Borsad side, Petlad side, Nadiad side.",
          "Keep one day entirely free, because one more invitation always arrives.",
          "Ask for the same driver on all days, if he is available.",
          "Fix the daily hours and kilometres in writing before the first morning."
        ),
        p("**The mistake to avoid:** waiting until you land. December and January cars are taken early, so reserve when you buy the air tickets."),
      ],
    },
    {
      heading: "Eight or more of you: Urbania or Tempo Traveller",
      blocks: [
        p("Two families in two cars spend half the day on the phone asking where the other one is. From eight people upwards, one van is usually simpler, and everybody hears the same jokes."),
        p("A **Force Urbania** is the more comfortable choice, with a smoother ride and large windows. A **Tempo Traveller** is the economical one. Seat layouts differ from van to van, so ask for the seat count and photos of the vehicle offered to you before you pay the advance."),
        p("Tempo Travellers start at ₹24 per km. The Urbania is priced separately for each trip. Leave one or two seats empty if you carry airport luggage, because the bags need somewhere to go. In narrow village lanes, the van may wait at the main road."),
      ],
    },
    {
      heading: "You have a meeting at Amul, NDDB or IRMA",
      blocks: [
        p("The cooperative that became Amul was formed here in 1946, and Anand has been India's milk capital ever since. The National Dairy Development Board, the Institute of Rural Management and the agricultural university all stand within a few minutes of each other."),
        p("Visitors usually arrive at Ahmedabad or Vadodara in the morning, attend a meeting and leave the same evening. One car for the day covers it all. Share your meeting address and expected finish, and the evening airport run is planned around it."),
        p("Company travellers can give the billing name and tax number when they book. If a colleague joins from another flight, one car may be able to collect both, provided the landings are less than an hour apart."),
      ],
    },
    {
      heading: "You want to see how the milk becomes butter",
      blocks: [
        p("Yes, the public can visit. Amul runs a plant visit programme with a film, a guided look at the production lines and a museum about the cooperative movement. Register through Amul's visit portal or at the site, and confirm the day's hours first, since published timings differ. Gujarat Tourism lists an afternoon window from two to four."),
        p("Groups of school or college students need an advance arrangement. Closed shoes are sensible, photography may be restricted on the production floor and small children tire quickly on the walkway."),
        p("Combine it well: Karamsad in the morning, a thali at one, Amul at two and Vidyanagar for an evening walk. That fits into one eight hour local hire."),
      ],
    },
    {
      heading: "You are a student, or the parent of one",
      blocks: [
        p("Vallabh Vidyanagar was planned as a university town, and its hostels, colleges and food stalls run on student time. New Vidyanagar, Changa and the medical college at Karamsad add thousands more."),
        h3("Moving in"),
        p("Mattress, bucket, books, a table fan. Take an SUV with the rear seats folded, and carry the hostel allotment letter in your hand for the gate."),
        h3("Exams"),
        p("Many centres have similar names. Match the full address on the admit card, not the college name alone, and reach forty minutes early."),
        h3("Going home"),
        p("Three or four friends can share one cab to Ahmedabad airport or Vadodara station. Pick a single meeting point, because four hostel pickups can take longer than the highway."),
        p("**The mistake to avoid:** booking on the last day of term, at the same hour as everybody else. A day before or a few hours later is far easier."),
      ],
    },
    {
      heading: "You are going to Dakor for darshan",
      blocks: [
        p("Ranchhodraiji's temple at Dakor is about 32 km from Anand, close to fifty minutes by way of Umreth. On ordinary weekdays this is a peaceful half day."),
        p("On **Purnima** it is another world. Lakhs of devotees arrive, many on foot, roads are turned one way and cars are parked far from the temple. Timings on full moon days are also different and are announced by the temple beforehand. If you go then, leave before dawn, wear shoes you can walk in and set a pickup point outside the crowded zone."),
        p("The temple closes for part of the afternoon, so aim to arrive by nine. Buy the famous Dakor gota on the way out, and stop at Galteshwar, an old Shiva temple above the Mahi river, some 16 km further on."),
        p("**The mistake to avoid:** bathing in the river at Galteshwar. The current is deceptive."),
      ],
    },
    {
      heading: "You follow the Swaminarayan or Santram tradition",
      blocks: [
        p("**Vadtal**, 13 km from Anand, has one of the earliest Swaminarayan temples, consecrated in 1824. Its lotus shaped plan and painted interior are worth a slow visit. On festival days the village fills completely."),
        p("**Santram Mandir** in Nadiad, 23 km away, is known for its lamps, its quiet and its service to the sick. **Bochasan**, towards Borsad, is where the first BAPS temple was built."),
        p("All three fit into one day by car, with lunch at a temple dining hall. Dress modestly, carry a scarf and keep phones silent. If you intend to attend an evening aarti, tell us, because the hire will then run past the usual eight hours."),
      ],
    },
    {
      heading: "You have come for Sardar Patel",
      blocks: [
        p("Vallabhbhai Patel was born in Nadiad and grew up in **Karamsad**, 9 km from Anand. The family house is preserved there, and a memorial to him and his brother Vithalbhai stands nearby in a large garden, with letters, photographs and a film."),
        p("Visitors often link Karamsad with the **Statue of Unity**, and it makes a moving day: the small house first, then the tallest statue in the world. Call the memorial trust to check its hours before you set out."),
        table(
          ["Time", "Plan for Karamsad and the statue"],
          [
            ["7.00 am", "Leave Anand; see the Karamsad house from outside if it is still closed"],
            ["10.00 am", "Reach Ekta Nagar, about 135 km from Anand"],
            ["10.30 am to 4.30 pm", "Viewing gallery, Valley of Flowers and lunch"],
            ["7.30 pm", "Back in Anand"],
          ],
          "A full day. The statue complex is normally closed on Mondays."
        ),
        p("Book the viewing gallery slot online before the car. Weekend slots sell out, and without one you will see the statue only from the ground."),
      ],
    },
    {
      heading: "You are travelling for treatment",
      blocks: [
        p("Two names bring patients here from across the state: the medical college hospital at Karamsad, and the kidney and urology hospital in Nadiad. Others go from Anand to Ahmedabad for heart or cancer care."),
        p("For a first consultation, book a car that waits. For regular visits such as dialysis, a fixed weekly arrangement works better: same time, same driver where possible, one bill a month. The patient should have the front seat if they need to stretch their legs, and a plastic sheet and towel are worth packing."),
        p("**The mistake to avoid:** using a taxi as an ambulance. Our drivers cannot give medical help. For chest pain, heavy bleeding or breathing trouble, dial 108."),
      ],
    },
    {
      heading: "You have one free Sunday",
      blocks: [
        p("Four ideas, from short to long."),
        h3("Khambhat, 55 km"),
        p("Once a great port, now a quiet town of old wooden houses, agate polishers and kite makers. Taste halwasan and sutarfeni. Before Uttarayan in January, the kite workshops are at their busiest."),
        h3("Lothal, 93 km"),
        p("A Harappan town with a brick basin that many archaeologists identify as a dockyard, over four thousand years old. Go early, for there is hardly any shade."),
        h3("Pavagadh and Champaner, 87 km"),
        p("A hill temple with a ropeway, and a deserted medieval capital at its foot. Avoid Navratri unless you enjoy queues."),
        h3("Balasinor and Raiyoli, about 80 km"),
        p("A dinosaur museum beside a real fossil site, and a sure success with children. It is closed on Mondays."),
      ],
    },
    {
      heading: "One way cab from Anand: who should take it",
      blocks: [
        p("Choose one way if your journey ends somewhere else: a flight, a train from Vadodara, a new job in Surat. Choose return if you will be back within a day or so."),
        p("Here is an honest way to decide. Ask for both prices. If the one-way fare is less than two thirds of the return, take it. If it is more, the return car is better value even if you only half need it, because you gain a vehicle that waits."),
        p("Shared seats are a different product altogether. Some operators sell single seats to the airport with several pickups on the way. We provide the whole car, so you leave when you want and stop where you like."),
      ],
    },
    {
      heading: "App cab, train or booked taxi?",
      blocks: [
        table(
          ["Situation", "What we would do ourselves"],
          [
            ["Station to a hotel at noon", "Auto or app cab, if one is showing nearby"],
            ["Alone to Vadodara with a laptop bag", "Local train"],
            ["Three people with bags to the airport", "Booked cab"],
            ["Any flight before 9 am", "Booked cab, confirmed the night before"],
            ["Village visits for a whole day", "Booked cab with a daily package"],
            ["To Mumbai, 440 km, alone", "Train"],
            ["To Mumbai with parents and luggage", "Train if seats are available; otherwise a car with a long halt"],
          ],
          "We would rather you chose well than regretted a booking."
        ),
        p("Cabs on phone apps can be thin on the ground in smaller cities at night, and a driver may cancel a long trip at the last minute. A confirmed booking with a name and a number plate removes that doubt."),
      ],
    },
    {
      heading: "The expressway: rules worth knowing",
      blocks: [
        p("The Ahmedabad to Vadodara expressway passes close to Anand, and most airport cabs use it. It has speed limits, camera checks and few exits. Two-wheelers are not allowed on it."),
        p("Ask for a toilet stop before you enter, not after. In December and January, dense fog can cover the Mahi river stretch around dawn. The driver will slow down or stop when he cannot see, and you should let him. Leave thirty minutes earlier in those weeks."),
        p("The old national highway runs parallel. It is slower but has food, fuel and shops, and it suits anyone who gets uneasy at high speed. Tell us which you prefer; the toll differs."),
      ],
    },
    {
      heading: "Where we pick you up",
      blocks: [
        p("Cabs come to your door in Anand town, Vallabh Vidyanagar, New Vidyanagar, Karamsad, Bakrol, Vitthal Udyognagar, Mogri, Jitodia, Chikhodra and Lambhvel, and to Borsad, Petlad, Umreth and Nadiad with a little more notice."),
        p("Good landmarks help more than long addresses. Amul Dairy Road, Town Hall, Ganesh Crossing, Bhaikaka Statue and the station's east or west side are known to every driver. For a farm or a lane without a name, share a live location and stand where the headlights will find you."),
      ],
    },
    {
      heading: "Anand railway station and the early trains",
      blocks: [
        p("Anand Junction lies on the busy main line between Mumbai and Ahmedabad, with branches to Godhra, Khambhat and Vadtal. Many trains stop for only two or three minutes. Be on the platform, not in the car, when yours is due."),
        p("Your ticket shows the coach. Your driver needs the train number and which side of the station you will use. If a fast train does not halt here, boarding at Vadodara or Nadiad is common, and we can take you there at any hour with advance booking."),
      ],
    },
    {
      heading: "Navratri, Uttarayan and Patel weather",
      blocks: [
        p("**Navratri** nights in Vidyanagar are famous and very late. Roads near the garba grounds close by nine. Set your return pickup for a side street and a fixed time, since you will not hear the phone over the music."),
        p("**Uttarayan**, on 14 January, fills the sky with kites and the roads with loose string. Keep windows up in town and arms inside. Motorcyclists suffer most, but nobody should walk in traffic looking upwards."),
        p("**Weather:** November to February is mild, and it is when everyone visits. April to June goes above forty degrees, so start before seven. In the monsoon, green tobacco and banana fields make the villages beautiful, though underpasses flood. Your driver may take a longer way round, for good reason."),
      ],
    },
    {
      heading: "You run a factory or a farm business",
      blocks: [
        p("Vitthal Udyognagar has hundreds of engineering and equipment units, and the villages around it send bananas, potatoes and tobacco across the country. Buyers and auditors visit all year, and few of them know the area."),
        p("Send us the guest's name, flight and the gate number of your plant. If the visitor will see two or three sites, list them in order, so the driver does not cross town twice. Overseas guests are usually happiest with an Innova Crysta, a bottle of water and a driver who is already waiting at arrivals."),
        p("For staff who travel every week, ask for one monthly bill with a line for each trip. It is easier for your accounts team than a pile of loose slips."),
        p("**The mistake to avoid:** giving the registered office address when the meeting is at the plant. They are often in different places."),
      ],
    },
    {
      heading: "You are planning a longer Gujarat tour from Anand",
      blocks: [
        p("Anand is a sensible starting point, because roads leave it in every direction. Three routes work particularly well."),
        table(
          ["Tour", "Nights", "Route"],
          [
            ["Heritage", "2", "Anand, Lothal, Ahmedabad, Modhera, Patan, Anand"],
            ["Saurashtra coast", "5", "Anand, Rajkot, Dwarka, Somnath, Gir, Bhavnagar, Anand"],
            ["Hills and statue", "2", "Anand, Pavagadh, Ekta Nagar, Vadodara, Anand"],
          ],
          "Outlines only. Nights and order can be changed to suit you."
        ),
        p("On tours, billing usually has a minimum distance for each day and an allowance for the driver's night. Ask for both figures at the start. Then a quiet day at the beach will not surprise you on the final bill."),
        p("Keep the first day short if someone has just flown in. Jet lag and a six hour drive do not mix, least of all with children."),
      ],
    },
    {
      heading: "Food worth a short stop",
      blocks: [
        p("Charotar eats well. Look for undhiyu in winter, sev usal and dabeli near the colleges in the evening, and fresh ice cream or flavoured milk at an Amul parlour at any time of the year."),
        p("Relatives abroad always ask for the papad and mathiya made in Uttarsanda, a village beside Nadiad. The shops there will pack for air travel. It is a fifteen minute detour on the road to Ahmedabad, so ask for it when you book your airport ride and it will be in the plan, not an argument."),
      ],
    },
    {
      heading: "What we promise, and what we cannot",
      blocks: [
        h3("We promise"),
        p("A total in writing before you pay. The driver's name, phone and car number before pickup. A commercially registered car with working air conditioning and seat belts. A quick, honest no when we have nothing suitable."),
        h3("We cannot"),
        p("Control fog, strikes or festival diversions. Hold a flight. Book your statue ticket or factory visit. Promise one particular driver for every day, though we will try."),
        h3("Paying"),
        p("A 15% advance confirms the car. The balance is due as your quote states, and cash, UPI and cards are accepted where offered. If plans change, tell us early. The cancellation terms are part of the quote, so read them then and not later."),
      ],
    },
    {
      heading: "Tell us who you are, and we will do the rest",
      blocks: [
        p("Call or WhatsApp **+91-9792-000-555**. There is no script to follow. Just say something like this:"),
        p("**\"Two adults, one child, four big bags. Landing at Ahmedabad on the 14th at 2.10 am, flight number to follow. Drop at Karamsad. Return on 3 February.\"**"),
        p("From that alone, we can suggest a car, give both fares and flag anything that looks tight. You can also use the booking form on this page. For a taxi in Anand needed within a couple of hours, please phone, so that we can check at once whether a car is close enough."),
      ],
    },
  ],
  faqs: [
    { question: "Which is the best way to book a taxi service in Anand, Gujarat?", answer: "Call or WhatsApp +91-9792-000-555 with your pickup, drop, date and bags, and compare the written fare before paying. Book at least a day ahead for airport and early morning rides." },
    { question: "What is the Anand to Ahmedabad airport taxi fare?", answer: "For a 160 km return, the distance charge is about ₹1,760 by sedan, ₹2,560 by SUV and ₹3,200 by Innova Crysta. One-way drops are quoted separately, and toll and parking are extra." },
    { question: "How early should I leave Anand for a flight at Ahmedabad?", answer: "Leave about two hours before your airline's reporting time, or three hours before it during evening traffic or winter fog." },
    { question: "How much does a taxi from Anand to Vadodara cost?", answer: "A return of about 80 km starts at ₹880 by sedan, ₹1,280 by SUV and ₹1,600 by Innova Crysta for distance. Waiting time and minimum billing may be added." },
    { question: "Can I book a one-way cab from Vadodara to Anand?", answer: "Yes, from the railway station, airport or any address in Vadodara. The ride takes about an hour." },
    { question: "Which airport is closer to Anand?", answer: "Vadodara airport, at about 47 km. Ahmedabad airport is about 80 km away but has far more flights, including international ones." },
    { question: "Can tourists visit the Amul plant in Anand?", answer: "Yes. Register through Amul's visit portal or at the site, and check the hours for that day before going." },
    { question: "How far is Dakor from Anand?", answer: "Dakor is about 32 km from Anand, close to fifty minutes by car. Expect heavy crowds and diversions on full moon days." },
    { question: "Is a day trip from Anand to the Statue of Unity possible?", answer: "Yes. It is about 135 km each way, or two and a half to three hours. Avoid Mondays, when the complex is normally closed." },
    { question: "Do you pick up from Vallabh Vidyanagar and Karamsad?", answer: "Yes, along with New Vidyanagar, Bakrol and nearby towns such as Borsad, Petlad and Nadiad." },
    { question: "Can I hire a car with driver for several days in Anand?", answer: "Yes. Multi-day hire is popular with families visiting from abroad. The daily hours, kilometres and driver allowance are fixed in writing." },
    { question: "Which car should four people with airport luggage choose?", answer: "An SUV for normal bags, or an Innova Crysta if each person has a large check-in suitcase." },
    { question: "Is there a night taxi in Anand?", answer: "Yes, with advance booking. Any night charge appears in the quote." },
    { question: "Do you offer shared taxis from Anand to the airport?", answer: "No. The entire car is reserved for you, with no other passengers." },
  ],
}
