// Content for /char-dham-yatra-taxi-service-from-pune.
// Rates are the site's approved per-km rates; {{...}} tokens add the live Char Dham fare-zone surcharge.
// Distances and travel times are approximate.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

const [LO, HI] = KM.dehradunCircuit
const range = (rate: number, km: readonly number[] = KM.dehradunCircuit) => fareRange(km[0], km[1], rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Pune", to: "Dehradun, then Rishikesh", km: "flight plus about 20–30 km", time: "about 2.5 h flight", night: "Rishikesh", text: "Fly from Pune to Jolly Grant airport. Your driver meets you outside arrivals and takes you to Rishikesh. Keep the afternoon for rest and the evening for the Ganga aarti." },
  { day: "Day 2", from: "Rishikesh", to: "Barkot", km: "about 170–200 km", time: "7–8 h", night: "Barkot", text: "The first mountain road. The bends are sharper and longer than any Pune ghat, so sit ahead of the rear axle if you get motion sickness." },
  { day: "Day 3", from: "Barkot", to: "Yamunotri and back", km: "about 90 km plus trek", time: "full day", night: "Barkot", text: "Drive to Janki Chatti and cover about 6 km on foot, pony or palki. Darshan of Yamuna Devi, then return by evening." },
  { day: "Day 4", from: "Barkot", to: "Uttarkashi", km: "about 80–100 km", time: "4 h", night: "Uttarkashi", text: "A deliberately short day. Visit Kashi Vishwanath temple and let elders recover from the Yamunotri climb." },
  { day: "Day 5", from: "Uttarkashi", to: "Gangotri and back", km: "about 200 km", time: "full day", night: "Uttarkashi", text: "Harsil valley, the Bhagirathi and Gangotri darshan. Carry a bottle for Gangajal." },
  { day: "Day 6", from: "Uttarkashi", to: "Guptkashi", km: "about 200–220 km", time: "8–10 h", night: "Guptkashi or Sitapur", text: "The longest transfer of the yatra. Start at dawn with breakfast packed." },
  { day: "Day 7", from: "Sonprayag", to: "Kedarnath", km: "shuttle plus about 16 km trek", time: "7–10 h", night: "Kedarnath", text: "Shuttle to Gaurikund and then trek, pony or palki. Helicopter passengers fly from Phata, Sersi or Guptkashi." },
  { day: "Day 8", from: "Kedarnath", to: "Guptkashi", km: "trek down plus about 30 km", time: "6–8 h", night: "Guptkashi", text: "Morning darshan and the walk down to your waiting car." },
  { day: "Day 9", from: "Guptkashi", to: "Badrinath", km: "about 190–200 km", time: "8–9 h", night: "Badrinath", text: "Drive by Joshimath along the Alaknanda. Evening darshan and aarti if time allows." },
  { day: "Day 10", from: "Badrinath", to: "Rudraprayag", km: "about 160 km", time: "7 h", night: "Rudraprayag or Srinagar", text: "Tapt Kund, darshan, Brahma Kapal if planned, Mana village and the road down." },
  { day: "Day 11", from: "Rudraprayag", to: "Haridwar", km: "about 165 km", time: "6 h", night: "Haridwar", text: "Devprayag sangam on the way. Har Ki Pauri aarti closes the yatra for many families." },
  { day: "Day 12", from: "Haridwar", to: "Dehradun airport, then Pune", km: "about 40 km", time: "1–1.5 h plus flight", night: "Home", text: "Drop at Jolly Grant for the flight to Pune." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "from-pune",
    h2: "Char Dham Yatra from Pune 2027: Complete Planning Guide",
    blocks: [
      p("A **Char Dham Yatra from Pune** is a journey from the Sahyadri to the Garhwal Himalaya, to the four shrines of Yamunotri, Gangotri, Kedarnath and Badrinath. Punekars often plan it for parents after retirement, as a family event, or together with a group from their society or mandal. Whatever the reason, it needs more preparation than a trip to Ashtavinayak or Shirdi."),
      p("The journey has two halves. The first takes you north by flight or train. The second is the road circuit in Uttarakhand, which is where Go India Cab comes in: a private vehicle with driver that meets you on arrival and stays with you until you return to the airport or station."),
      h3("Five decisions to make first"),
      ul("**All four Dhams or two?** Four need about 12 days; two need about a week.", "**Flight or train?** Flights save days; trains save money.", "**Where to meet the cab?** Dehradun, Haridwar or Delhi.", "**Which vehicle?** Count people and suitcases.", "**Which month?** May and June are busy; September is calm."),
      h3("Areas we hear from"),
      p("Families from Kothrud, Karve Nagar, Sinhagad Road, Deccan, Shivajinagar, Aundh, Baner, Wakad, Hinjawadi, Pimpri, Chinchwad, Nigdi, Hadapsar, Kharadi, Viman Nagar and Kalyani Nagar, and pilgrims from Satara, Kolhapur, Sangli, Solapur, Ahilyanagar and Nashik who travel through Pune."),
    ],
  },
  {
    id: "flight",
    h2: "Pune to Dehradun Flight for Char Dham",
    blocks: [
      p("IndiGo has operated a nonstop flight between Pune and Jolly Grant airport in Dehradun, taking a little over two hours. It has not run every day of the week, and airline schedules change each season. Check the days of operation before you fix your itinerary."),
      h3("If the direct flight does not suit your date"),
      p("Fly one-stop through Delhi or Mumbai, or fly to Delhi and drive up. Delhi has the widest choice of flights from Pune. Our [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi) starts from the airport."),
      h3("Booking advice"),
      ul("Choose a morning arrival so you reach Rishikesh by daylight.", "Check the baggage allowance; woollens add weight.", "Prefer a changeable fare until the 2027 opening dates are announced.", "Ask for wheelchair assistance in advance for elders.", "Keep the return flight one day after you expect to come down."),
    ],
  },
  {
    id: "train",
    h2: "Pune to Haridwar by Train",
    blocks: [
      p("Rail is the traditional way for many Maharashtra pilgrims. Some routes go straight north from Pune Junction, while others are easier with a change at Kalyan, Mumbai or Delhi. Journey times are often well over a day. Check IRCTC for current trains, running days and availability, since third party sites do not always agree."),
      h3("Train tips"),
      ul("Book as soon as reservations open for your date; yatra season berths go quickly.", "Choose lower berths for senior citizens where possible.", "Break the journey in Haridwar with a full night's rest before the hills.", "Keep medicines and documents in the hand bag.", "Tell us the train number so pickup can follow delays."),
      h3("Delhi break"),
      p("If your train ends at Delhi, you can either take the cab from the station or continue by another train to Haridwar. The road from Delhi to Haridwar takes about six to seven hours."),
    ],
  },
  {
    id: "compare-travel",
    h2: "Which Is Better from Pune: Flight, Train or Road?",
    blocks: [
      table(["Way", "Time one way", "Cost level", "Comfort for elders"], [["Direct flight", "About 2 hours", "Higher", "Best"], ["Connecting flight", "4–8 hours", "Medium to high", "Good"], ["Train", "1 to 2 days", "Lower", "Manageable with AC berths"], ["Own car", "Three to four days, roughly 1,600–1,800 km to Haridwar", "Fuel, tolls and stays", "Tiring"]], "Indicative only."),
      p("Driving your own car from Pune sounds attractive, but it adds a week to the round trip and leaves the driver exhausted before the mountains even begin. Hill driving in Garhwal is also very different from the Pune–Mumbai Expressway. Most families are better off flying or taking a train and hiring a local vehicle."),
    ],
  },
  {
    id: "pickup",
    h2: "Choosing Your Pickup Point: Dehradun, Haridwar or Delhi",
    blocks: [
      table(["Pickup", "Circuit km", "Sedan km charge", "Innova Crysta km charge"], [["[Dehradun](/dehradun-to-char-dham-yatra-taxi)", "1,300–1,550", range(RATE.sedan), range(RATE.crysta)], ["[Haridwar](/haridwar-to-char-dham-yatra-taxi)", "1,350–1,600", range(RATE.sedan, KM.haridwarCircuit), range(RATE.crysta, KM.haridwarCircuit)], ["[Delhi](/delhi-to-char-dham-yatra-taxi)", "1,800–2,100", range(RATE.sedan, KM.delhiCircuit), range(RATE.crysta, KM.delhiCircuit)]], "Km charge only, including the Char Dham hill surcharge."),
      p("Dehradun is the natural choice for flyers and Haridwar for train travellers. Delhi costs more in kilometres but can make sense if the fare difference on flights is large for a big family."),
      h3("Different arrival times"),
      p("If some members fly and others take the train, pick one meeting city and a time when everyone will have arrived. A night in Haridwar is an easy way to bring both together."),
    ],
  },
  {
    id: "cost",
    h2: "Char Dham Yatra Cost from Pune",
    blocks: [
      p("The total cost of a Pune pilgrim's yatra depends more on flights, season and hotel choice than on the taxi. Here is the road part, worked out per vehicle."),
      table(["Vehicle", "Rate per km", "Circuit km charge"], [["Sedan", `₹${T.rate(RATE.sedan)}`, range(RATE.sedan)], ["Ertiga", `₹${T.rate(RATE.ertiga)}`, range(RATE.ertiga)], ["Innova Crysta", `₹${T.rate(RATE.crysta)}`, range(RATE.crysta)], ["Tempo Traveller 12 seater", `₹${T.rate(RATE.tempo12)}`, range(RATE.tempo12)], ["Tempo Traveller 16 seater", `₹${T.rate(RATE.tempo16)}`, range(RATE.tempo16)]], `Based on about ${LO.toLocaleString("en-IN")} to ${HI.toLocaleString("en-IN")} km from Dehradun. Travel from Pune is not included.`),
      h3("Also budget for"),
      ul("Driver allowance per day, tolls, parking and state tax", "GST as applicable", "Hotel rooms for eleven nights", "Breakfast, lunch and dinner", "Pony, palki, porter or helicopter", "Puja and offerings", "An emergency reserve for road delays"),
      h3("Ways to save without cutting safety"),
      p("Travel in September rather than the May rush, share a larger vehicle with relatives, and book rooms early. Do not save by removing rest days or choosing a private car without a commercial permit; such a car can be stopped at checkposts."),
    ],
  },
  {
    id: "vehicles",
    h2: "Vehicle Options for Pune Families and Groups",
    blocks: [
      h3("Sedan (Dzire, Etios or similar)"),
      p("Fine for two or three adults with light luggage. Economical on the plains and adequate on the hills, though elders may find the low seat harder to get out of."),
      h3("Ertiga or Carens"),
      p("Four to five passengers at a moderate rate. Luggage is the limit, so request a carrier."),
      h3("Innova Crysta"),
      p("The most requested vehicle for parents. Comfortable seats, good ground clearance and enough room for bags. See [Innova Crysta for Char Dham](/char-dham-yatra-innova-crysta-taxi)."),
      h3("Tempo Traveller"),
      p("Seats from 9 to 26, ideal for joint families and society groups. Driver allowance is ₹500 per day. See [Char Dham Tempo Traveller](/char-dham-yatra-tempo-traveller)."),
      h3("Force Urbania and 27 seater mini coach"),
      p("A more premium cabin or a larger group. Availability and price are confirmed for your dates. Very narrow stretches and parking limits mean the largest vehicles should be booked well ahead."),
    ],
  },
  {
    id: "yamunotri",
    h2: "Yamunotri Darshan for Pune Pilgrims",
    blocks: [
      p("Yamunotri is the first Dham in the traditional order. The road ends at Janki Chatti, and the temple lies about 6 km further by a steep path. Ponies, palkis and porters are available. Rain can make the path slippery, so wear shoes with grip."),
      p("Devotees bathe or wash at the warm kund and offer prayers at Divya Shila before darshan. Start early from Barkot to avoid the midday crowd and be back before dark. See [Yamunotri taxi service](/yamunotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "gangotri",
    h2: "Gangotri Darshan and the Harsil Valley",
    blocks: [
      p("Gangotri is the seat of Goddess Ganga. The vehicle reaches close to the temple, which makes this the easiest Dham for elders. The river is very cold, so take care on the ghat."),
      p("The day from Uttarkashi is long but scenic, passing Gangnani and Harsil. Many pilgrims carry Gangajal home for family functions. See [Gangotri taxi service](/gangotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "kedarnath",
    h2: "Kedarnath: Trek, Pony, Palki or Helicopter",
    blocks: [
      p("Kedarnath is one of the twelve Jyotirlingas, and for Maharashtra devotees who have visited Bhimashankar, Grishneshwar or Trimbakeshwar it holds a special place. It is also the hardest day. Private vehicles stop at Sonprayag, a shared shuttle goes to Gaurikund, and about 16 km remain."),
      table(["Option", "What to expect", "Note"], [["On foot", "6–10 hours up", "Only if fit; start very early"], ["Pony or mule", "4–6 hours", "Book at official counters"], ["Palki or porter", "Carried by bearers", "Helpful for elders"], ["Helicopter", "A few minutes' flight", `Book only on ${FACT.heli}`]], "Times vary with weather and crowd."),
      p("Keep a warm layer, rain cover, torch and medicines in a small bag for the night. More on [Kedarnath taxi service](/kedarnath-yatra-taxi-service)."),
    ],
  },
  {
    id: "badrinath",
    h2: "Badrinath: The Final Dham",
    blocks: [
      p("Badrinath, the abode of Lord Vishnu, is reached by road. Bathe at Tapt Kund, take darshan and, if it is your family's custom, perform shraddha or pind daan at Brahma Kapal. Mana village, a few kilometres ahead, has Vyas Gufa and the Saraswati river."),
      p("The drive from Guptkashi is long, and traffic near Joshimath can be controlled during the day. Your driver plans the start around it. See [Badrinath taxi service](/badrinath-yatra-taxi-service)."),
    ],
  },
  {
    id: "do-dham",
    h2: "Do Dham and Short Yatra Plans from Pune",
    blocks: [
      table(["Plan", "Days from Pune by flight", "Suited to"], [["Badrinath only", "About 5", "Those who cannot trek"], ["Kedarnath only", "About 5", "Fit devotees with little leave"], ["Kedarnath and Badrinath", "7–8", "Working professionals"], ["Yamunotri and Gangotri", "6–7", "A gentler first visit"], ["All four Dhams", "12–13", "The complete yatra"]], "Approximate."),
      p("IT and manufacturing professionals in Pune often find it hard to get two weeks off. A Do Dham plan now and the other two in another year is a perfectly good way to complete the yatra."),
    ],
  },
  {
    id: "dates",
    h2: "Char Dham Yatra 2027 Opening Date",
    blocks: [
      p("The official 2027 dates have not been declared at the time of writing. Yamunotri and Gangotri traditionally open on Akshaya Tritiya, around early May. The Kedarnath date is usually announced around Maha Shivratri and the Badrinath date around Vasant Panchami, so watch for those announcements early in 2027."),
      p("Temples close after Diwali season in order, with each closing date announced during the year. Do not rely on last year's dates for this year's booking."),
    ],
  },
  {
    id: "best-time",
    h2: "Best Month to Travel from Pune",
    blocks: [
      table(["Month", "Weather in the hills", "What it means for Punekars"], [["May", "Cool days, cold nights", "Summer vacation; heavy demand"], ["June", "Mild, very crowded", "Return before monsoon disruption"], ["July–August", "Heavy rain and landslides", "Avoid on fixed tickets"], ["September", "Clear and pleasant", "Good choice after Ganeshotsav"], ["October", "Cold and quiet", "Fits Navratri leave; pack warm"]]),
      p("Many Pune families wait for Ganpati visarjan before travelling. September after Anant Chaturdashi is often ideal. Read [best time for Char Dham Yatra](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "registration",
    h2: "Char Dham Yatra Registration from Maharashtra",
    blocks: [
      p(`Every pilgrim must register before the yatra, from any state. Use **${FACT.registration}** or the Tourist Care Uttarakhand app. The 2027 opening date for registration is not yet announced. The yatra helpline is ${FACT.helpline}.`),
      { t: "ol", items: ["Create a login with a mobile number that will be with you on the trip.", "Add each traveller with ID details; a family or group can be added together.", "Enter the travel plan with dates for each Dham.", "Download the registration letter or QR code and print a copy.", "Send us the group ID so the vehicle trip card can be linked."] },
      p(`The taxi's trip card is issued through **${FACT.greencard}**. Carry original ID; checkposts verify it.`),
    ],
  },
  {
    id: "packing",
    h2: "Packing List for Pune Pilgrims",
    blocks: [
      p("Pune has pleasant winters, but nights at Kedarnath are far colder than a January morning in Kothrud. Layering works better than one heavy coat."),
      h3("Clothes and footwear"),
      ul("Two sets of thermals", "Sweater or fleece and a windproof jacket", "Raincoat or poncho", "Woollen cap, muffler, gloves and socks", "Broken-in walking shoes and a spare pair of footwear"),
      h3("Health and essentials"),
      ul("Prescription medicines for at least fifteen days", "Motion sickness and basic fever medicine as advised by your doctor", "ORS, cold cream, lip balm and sunscreen", "Power bank, torch and extra phone cable", "Cash in small notes", "Dry snacks such as chivda, ladoo or chikki"),
    ],
  },
  {
    id: "food",
    h2: "Food, Language and Comfort on the Route",
    blocks: [
      p("Vegetarian food is served throughout the temple towns. Poha and sabudana may not appear often, but roti, rice, dal, khichdi and curd are common. Tell the cook if you want food without onion and garlic, or if you observe a fast on a particular day."),
      p("Hindi is spoken everywhere, so Marathi speakers manage comfortably. Toilets on the road are basic; keep tissues and sanitiser. Ask the driver to stop at cleaner halts when elders are travelling."),
    ],
  },
  {
    id: "health",
    h2: "Health and Altitude: Preparing in Pune",
    blocks: [
      p("Pune is about 560 metres above sea level, while Kedarnath and Badrinath are above 3,000 metres. Start preparing a month or two ahead."),
      ul("Walk daily; a gentle climb on Vetal Tekdi or Parvati steps is useful practice if your doctor agrees.", "Get a medical check, especially for heart, lungs, sugar and blood pressure.", "Carry a short medical summary and insurance details.", "Sleep well on the first night and drink water often.", "Never ignore chest pain, breathlessness at rest, confusion or severe headache."),
    ],
  },
  {
    id: "seniors",
    h2: "Char Dham Yatra for Senior Citizens from Pune",
    blocks: [
      p("Pune has many retired couples who make this yatra, often while children book from home or from abroad. A comfortable yatra for seniors is mostly about pace."),
      ul("Add one or two extra days to the plan.", "Choose an Innova Crysta for easier entry and exit.", "Book hotels with car access and few stairs.", "Keep pony, palki or helicopter money ready.", "Save the driver's number on both parents' and children's phones.", "Send a companion if a parent needs help with daily activities."),
      p("Hill network is patchy. Agree that one message from each night halt is enough, so a missed call does not cause worry at home."),
    ],
  },
  {
    id: "groups",
    h2: "Society, Mandal and Family Group Yatra from Pune",
    blocks: [
      p("Group yatras are common from housing societies, senior citizen clubs and bhajani mandals. One organiser should keep the list and the money clear."),
      { t: "ol", items: ["Fix names, ages and health notes early.", "Travel north on the same flight or train.", "Choose a vehicle with spare seats for bags.", "Put everyone in one registration group.", "Agree on a daily start time and stick to it.", "Decide how extras like driver allowance and parking are shared.", "Keep one contact person in Pune with the full itinerary."] },
    ],
  },
  {
    id: "package",
    h2: "Cab Booking or Char Dham Package from Pune?",
    blocks: [
      p("Pune has many travel companies that run a **Char Dham Yatra package** with a tour leader, Maharashtrian meals and fixed departures. That suits pilgrims who want everything handled. Go India Cab offers only the private vehicle with driver."),
      table(["Point", "Private cab", "Group package"], [["Departure", "Any date you choose", "Fixed batches"], ["Meals", "Where you stop", "Often arranged"], ["Tour leader", "No", "Usually yes"], ["Privacy", "Only your group", "Shared bus"], ["Hotels", "Your choice", "Operator's choice"]]),
      p("Ask any package seller what is excluded, whether flights or trains are included, and what happens if a road closes."),
    ],
  },
  {
    id: "safety",
    h2: "Road Safety and Delays in the Hills",
    blocks: [
      p("Landslides, rain and police traffic control can all hold vehicles for hours. Night driving is restricted on many hill stretches, so the day has to start early. A good driver will not rush a closed or risky road, and neither should you."),
      ul("Keep snacks and water in the car.", "Follow administration advisories before each leg.", "Do not insist on reaching the next halt after dark.", "Keep a buffer day before the flight or train home.", "Check refund and date change terms before paying."),
    ],
  },
  {
    id: "timeline",
    h2: "Booking Timeline for Char Dham Yatra 2027 from Pune",
    blocks: [
      table(["When", "What to do"], [["Now", "Decide travellers, leave and budget"], ["January–February 2027", "Watch for temple opening date announcements and see a doctor"], ["After dates", "Book flights or train, then taxi and Kedarnath rooms"], ["Registration opens", "Register the whole group"], ["One month before", "Shop for warm clothes and refill medicines"], ["Week of travel", "Share flight or train number and confirm pickup"]], "Suggested order."),
    ],
  },
  {
    id: "mistakes",
    h2: "Common Mistakes to Avoid",
    blocks: [
      ul("Assuming the direct Pune–Dehradun flight runs daily", "Paying non-refundable fares before official dates", "Trying all four Dhams in eight days", "Carrying large hard suitcases", "Ignoring registration until reaching Uttarakhand", "Buying helicopter tickets from unknown agents", "Depending only on UPI"),
    ],
  },
  {
    id: "book",
    h2: "How to Book Your Char Dham Cab from Pune",
    blocks: [
      { t: "ol", items: ["WhatsApp us your month of travel, number of people and ages.", "Tell us your arrival point and whether you come by flight or train.", "Receive a written quote with vehicle, rate, estimated km and extras.", "Confirm your tickets once the yatra dates are known.", "Pay the advance mentioned in the quote and register all pilgrims.", "Share flight or train details and receive driver and vehicle information."] },
      p("Go India Cab is run from WZ-69, First Floor, Todapur, New Delhi 110012. Cancellation and road closure terms are in our [Terms & Conditions](/terms-conditions). The full circuit guide is on [Char Dham Yatra taxi service](/char-dham-yatra-taxi-service)."),
    ],
  },
]

export const FAQS = [
  { question: "How can I do Char Dham Yatra from Pune?", answer: "Fly to Dehradun or take a train to Haridwar or Delhi, then visit Yamunotri, Gangotri, Kedarnath and Badrinath by private cab." },
  { question: "How many days are needed from Pune?", answer: "About 12 to 13 days by flight and 15 or more by train." },
  { question: "Is there a direct flight from Pune to Dehradun?", answer: "IndiGo has run a nonstop service of a little over two hours, not every day. Check the current schedule." },
  { question: "What is the Char Dham taxi fare for Pune pilgrims?", answer: `From Dehradun the km charge is about ${range(RATE.sedan)} in a sedan and ${range(RATE.crysta)} in an Innova Crysta, before extras.` },
  { question: "Does the cab start from Pune?", answer: "No. It starts at Dehradun, Haridwar, Rishikesh or Delhi, where you arrive." },
  { question: "When will Char Dham Yatra 2027 start?", answer: "Official dates are awaited. Yamunotri and Gangotri traditionally open around Akshaya Tritiya." },
  { question: "Is registration compulsory for Maharashtra pilgrims?", answer: "Yes, for every pilgrim." },
  { question: "Which month is best from Pune?", answer: "September, after Ganeshotsav, is calm and clear. May and June are popular and crowded." },
  { question: "Is Maharashtrian food available?", answer: "Not reliably. Simple vegetarian food is easy to find, and you can carry dry snacks." },
  { question: "Can senior citizens do the yatra?", answer: "Yes with medical clearance, extra days and help on the treks." },
  { question: "Can we do only Kedarnath and Badrinath from Pune?", answer: "Yes, in about seven to eight days including flights." },
  { question: "Which Dham needs no trek?", answer: "Badrinath is reached by road, and Gangotri is very close to the road." },
  { question: "Is a helicopter available for Kedarnath?", answer: `Yes, from Phata, Sersi or Guptkashi. Book only on ${FACT.heli}.` },
  { question: "Are flights and hotels included?", answer: "No, the fare covers the vehicle and driver for the road circuit." },
  { question: "Can a group of 25 travel together?", answer: "Yes, in a 26 seater Tempo Traveller or a mini coach on request." },
  { question: "Should I drive my own car from Pune?", answer: "It is possible but long and tiring. Most families travel by air or rail and hire a local vehicle." },
]
