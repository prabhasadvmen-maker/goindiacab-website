// Content for /char-dham-yatra-taxi-service-from-mumbai.
// Rates are the site's approved per-km rates; {{...}} tokens add the live Char Dham fare-zone surcharge.
// Distances, flight and train times are approximate.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

const [LO, HI] = KM.haridwarCircuit
const range = (rate: number, km: readonly number[] = KM.haridwarCircuit) => fareRange(km[0], km[1], rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Mumbai", to: "Dehradun / Haridwar", km: "flight plus short drive", time: "about 2.5 h flight", night: "Haridwar", text: "Take a morning or afternoon flight from Mumbai to Jolly Grant airport in Dehradun. Your driver meets you at arrivals and drives to Haridwar, where you can attend the evening Ganga aarti and sleep early. Train travellers reach Haridwar directly and are picked up at the station." },
  { day: "Day 2", from: "Haridwar", to: "Barkot", km: "175–230 km", time: "6–8 h", night: "Barkot", text: "The first hill drive. Sit comfortably, keep motion sickness medicine at hand and expect cooler air by afternoon, a big change from Mumbai." },
  { day: "Day 3", from: "Barkot", to: "Yamunotri and back", km: "about 90 km plus trek", time: "full day", night: "Barkot", text: "Drive to Janki Chatti and walk, ride or take a palki for about 6 km to the Yamunotri temple. This is the first test of stamina, so go at your own pace." },
  { day: "Day 4", from: "Barkot", to: "Uttarkashi", km: "about 80–100 km", time: "4 h", night: "Uttarkashi", text: "A light day to adjust to the altitude. Visit the Kashi Vishwanath temple and buy anything you forgot to pack." },
  { day: "Day 5", from: "Uttarkashi", to: "Gangotri and back", km: "about 200 km", time: "full day", night: "Uttarkashi", text: "Drive past Harsil to Gangotri for darshan and Gangajal, then return the same day." },
  { day: "Day 6", from: "Uttarkashi", to: "Guptkashi", km: "about 200–220 km", time: "8–10 h", night: "Guptkashi or Sitapur", text: "The longest transfer. Start early and rest well, because the Kedarnath day follows." },
  { day: "Day 7", from: "Sonprayag", to: "Kedarnath", km: "shuttle plus about 16 km trek", time: "7–10 h", night: "Kedarnath", text: "Shuttle to Gaurikund and then trek, pony or palki. Those with helicopter tickets fly from Phata, Sersi or Guptkashi." },
  { day: "Day 8", from: "Kedarnath", to: "Guptkashi", km: "trek down plus about 30 km", time: "6–8 h", night: "Guptkashi", text: "Early darshan, then the descent to the waiting car." },
  { day: "Day 9", from: "Guptkashi", to: "Badrinath", km: "about 190–200 km", time: "8–9 h", night: "Badrinath", text: "Travel along the Alaknanda via Joshimath to Badrinath, with evening darshan if time permits." },
  { day: "Day 10", from: "Badrinath", to: "Rudraprayag", km: "about 160 km", time: "7 h", night: "Rudraprayag or Srinagar", text: "Tapt Kund, morning darshan, Mana village and the start of the descent." },
  { day: "Day 11", from: "Rudraprayag", to: "Dehradun airport, then Mumbai", km: "about 160–190 km", time: "6–7 h plus flight", night: "Home", text: "Pass Devprayag and Rishikesh to the airport. Book an evening flight, or add a night in Rishikesh so a road delay cannot cost you the ticket." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "from-mumbai",
    h2: "Char Dham Yatra from Mumbai 2027: How to Plan It",
    blocks: [
      p("A **Char Dham Yatra from Mumbai** has two parts. First you travel to Uttarakhand, or to Delhi, by flight or train. Then a private taxi takes you around Yamunotri, Gangotri, Kedarnath and Badrinath. Planning both together saves money and, more importantly, saves tired legs."),
      p("Mumbai is at sea level and humid. The four shrines are above 3,000 metres and cold even in summer. A pilgrim who lands and rushes uphill feels it quickly, so the plan on this page gives you a first night low down and a light day in Uttarkashi before the harder stretches."),
      h3("The plan in four steps"),
      ul("**Choose your dates** after the official 2027 opening dates are announced.", "**Book travel** from Mumbai to Dehradun, Haridwar or Delhi.", "**Book the taxi** for the hill circuit with pickup at your arrival point.", "**Register every pilgrim** and reserve rooms, especially near Kedarnath."),
      h3("Who this page is for"),
      p("Families from South Mumbai, the western and central suburbs, Thane, Navi Mumbai, Mira-Bhayandar, Kalyan and Vasai-Virar, and pilgrim groups travelling together from Pune or Nashik through Mumbai. Our cab does not need to start in Maharashtra: it waits for you where your flight or train ends."),
    ],
  },
  {
    id: "flight-train",
    h2: "Mumbai to Char Dham: Flight, Train or Road?",
    blocks: [
      table(["Way from Mumbai", "Approx. time", "Taxi pickup point", "Good for"], [["Direct flight to Dehradun", "About 2.5 hours", "Jolly Grant airport", "Elders and tight leave"], ["Flight to Delhi, then road", "About 2 hours flight plus 6–7 hours road", "Delhi airport", "More flight choices"], ["Train to Haridwar", "About 1 to 1.5 days", "Haridwar Junction", "Budget and large groups"], ["Own vehicle or full road trip", "Roughly 1,600–1,700 km to Haridwar", "Not needed", "Experienced drivers with spare days"]], "Times are approximate. Check current schedules with the airline or IRCTC."),
      h3("Mumbai to Dehradun flight"),
      p("Nonstop flights link Mumbai with Dehradun's Jolly Grant airport in about two and a half hours. Seats for May and June fill early and fares climb, so book as soon as the yatra dates are known. Choose a changeable fare if you book before that."),
      h3("Mumbai to Haridwar by train"),
      p("Several trains connect the Mumbai region with Haridwar and Dehradun, including services from Bandra Terminus side. Journey time differs a lot between trains. Check the timetable on IRCTC, book early for the yatra months, and keep a night's rest in Haridwar before driving into the hills."),
      h3("Returning home"),
      p("Never book a return flight or train tight against the last yatra day. A landslide or a traffic hold can add hours. A night in Rishikesh or Haridwar before departure is the cheapest insurance you can buy."),
    ],
  },
  {
    id: "pickup-choice",
    h2: "Which Pickup Should Mumbai Pilgrims Choose: Dehradun, Haridwar or Delhi?",
    blocks: [
      table(["Pickup", "Circuit km", "Sedan km charge", "Innova Crysta km charge"], [["[Dehradun](/dehradun-to-char-dham-yatra-taxi)", "1,300–1,550", range(RATE.sedan, KM.dehradunCircuit), range(RATE.crysta, KM.dehradunCircuit)], ["[Haridwar](/haridwar-to-char-dham-yatra-taxi)", "1,350–1,600", range(RATE.sedan), range(RATE.crysta)], ["[Delhi](/delhi-to-char-dham-yatra-taxi)", "1,800–2,100", range(RATE.sedan, KM.delhiCircuit), range(RATE.crysta, KM.delhiCircuit)]], "Km charge only, including the Char Dham hill surcharge."),
      ul("**Dehradun** suits flyers: the road to Yamunotri via Mussoorie is the shortest start.", "**Haridwar** suits train travellers and anyone who wants to begin with a Ganga dip.", "**Delhi** suits families who find better fares to Delhi or want to visit relatives there."),
      p("Flying into Dehradun and taking the cab from the airport usually saves a full day compared with starting from Delhi."),
    ],
  },
  {
    id: "vehicle",
    h2: "Which Cab Should a Mumbai Family Book for Char Dham?",
    blocks: [
      p("Count passengers, then suitcases. Flyers from Mumbai usually arrive with check-in bags, which take more boot space than soft duffels."),
      h3("Sedan and Ertiga"),
      p("A sedan suits two or three adults with two suitcases. An Ertiga or Carens takes four or five, but with all rows in use the boot is small, so ask for a roof carrier."),
      h3("Innova Crysta"),
      p("The first choice for parents and grandparents. Higher seats make entry easy and the ride stays calmer on rough patches. See [Char Dham Innova Crysta taxi](/char-dham-yatra-innova-crysta-taxi)."),
      h3("Tempo Traveller, Urbania and mini coach"),
      p("Mumbai groups, housing societies and mandals often travel together. A Tempo Traveller of 9 to 26 seats keeps the group on one schedule; driver allowance is ₹500 per day. Force Urbania and a 27 seater mini coach are quoted for your dates. See [Char Dham Tempo Traveller](/char-dham-yatra-tempo-traveller)."),
    ],
  },
  {
    id: "fare",
    h2: "Char Dham Taxi Fare for Mumbai Travellers",
    blocks: [
      p(`The estimates below use the circuit from Haridwar, about ${LO.toLocaleString("en-IN")} to ${HI.toLocaleString("en-IN")} km, at the per-km rate with the hill surcharge. The final bill follows actual km.`),
      table(["Vehicle", "Rate per km", "Circuit km charge"], [["Sedan", `₹${T.rate(RATE.sedan)}`, range(RATE.sedan)], ["Ertiga", `₹${T.rate(RATE.ertiga)}`, range(RATE.ertiga)], ["Innova Crysta", `₹${T.rate(RATE.crysta)}`, range(RATE.crysta)], ["Tempo Traveller 12 seater", `₹${T.rate(RATE.tempo12)}`, range(RATE.tempo12)], ["Tempo Traveller 16 seater", `₹${T.rate(RATE.tempo16)}`, range(RATE.tempo16)]], "Flights and trains from Mumbai are not included."),
      h3("Not included in the per-km charge"),
      ul("Driver allowance for every day", "Tolls, parking and entry fees", "State tax for a vehicle registered outside Uttarakhand", "GST as applicable", "Hotels, meals, pony, palki, helicopter and darshan tickets", "Your Mumbai flight or train tickets"),
      h3("Check before paying an advance"),
      ul("Written quote with vehicle, rate and estimated km", "Airport or station pickup and drop counted", "Minimum km per day, if any", "Refund terms if the road closes or your flight is cancelled", "Commercial taxi that can get a trip card"),
    ],
  },
  {
    id: "package",
    h2: "Char Dham Package from Mumbai or Cab Only?",
    blocks: [
      p("Many search for a **Char Dham Yatra package from Mumbai**. A package normally bundles hotels, meals and transport, sometimes with flights. We supply the vehicle with driver, so you choose your own flights and rooms."),
      table(["", "Cab only (what we offer)", "Full package from a tour operator"], [["Flights", "You book", "Sometimes included"], ["Hotels and meals", "You book", "Included"], ["Plan", "Flexible", "Fixed group schedule"], ["Cost clarity", "Per km, extras listed", "Per person"]]),
      p("A cab-only booking suits families who want their own pace. If it is your first trip and you want one person to arrange everything, compare a full package too, and ask exactly what it includes."),
    ],
  },
  {
    id: "four-dhams",
    h2: "Yamunotri, Gangotri, Kedarnath and Badrinath: What Mumbai Pilgrims Should Know",
    blocks: [
      h3("Yamunotri"),
      p("The first Dham, reached by road to Janki Chatti and then about 6 km on foot. The warm kund near the temple and Divya Shila are part of the darshan. [Yamunotri taxi details](/yamunotri-yatra-taxi-service)."),
      h3("Gangotri"),
      p("The temple of Goddess Ganga beside the Bhagirathi. Vehicles reach close to the temple, so elders manage it well. [Gangotri taxi details](/gangotri-yatra-taxi-service)."),
      h3("Kedarnath"),
      p("One of the twelve Jyotirlingas and the hardest of the four because of the trek of about 16 km from Gaurikund. Decide early whether you will walk, ride or fly. [Kedarnath taxi details](/kedarnath-yatra-taxi-service)."),
      h3("Badrinath"),
      p("The temple of Lord Vishnu, reached by road. Tapt Kund, Brahma Kapal and nearby Mana village are the usual visits. [Badrinath taxi details](/badrinath-yatra-taxi-service)."),
    ],
  },
  {
    id: "do-dham",
    h2: "Do Dham Yatra from Mumbai in Less Time",
    blocks: [
      p("Working people with a week of leave often choose two shrines. Flying to Dehradun and doing Kedarnath and Badrinath takes about six to seven days including the flights."),
      table(["Trip from Mumbai", "Days needed", "Treks"], [["Kedarnath only", "About 5", "One"], ["Badrinath only", "About 5", "None"], ["Kedarnath + Badrinath", "6–8", "One"], ["Yamunotri + Gangotri", "6–7", "One"], ["All four Dhams", "11–13", "Two"]], "Day counts are approximate and include travel from Mumbai."),
    ],
  },
  {
    id: "best-time",
    h2: "Char Dham Yatra 2027 Opening Date and Best Time from Mumbai",
    blocks: [
      p("The official 2027 opening dates have not been announced at the time of writing. Yamunotri and Gangotri traditionally open on Akshaya Tritiya in early May, while the Kedarnath and Badrinath dates are declared separately. Wait for the announcement before buying non-refundable tickets."),
      table(["Month", "In the hills", "For Mumbai travellers"], [["May", "Opening rush, cool", "School holidays; book flights early"], ["June", "Very busy", "Leave before the Mumbai monsoon disrupts flights"], ["July–August", "Heavy rain, landslides", "Avoid unless fully flexible"], ["September", "Clear after monsoon", "Excellent; fewer crowds"], ["October", "Cold, crisp", "Good before closing"]]),
      p("Ganeshotsav, Navratri and Diwali dates matter to many Mumbai families. Check them against the yatra calendar when you pick September or October. See [best time for Char Dham Yatra](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "registration",
    h2: "Char Dham Registration for Maharashtra Pilgrims",
    blocks: [
      p(`Pilgrims from every state must register. Do it online at **${FACT.registration}** or on the Tourist Care Uttarakhand app before leaving Mumbai. The 2027 registration date has not been announced. The yatra helpline is ${FACT.helpline}.`),
      p(`The taxi needs a trip card from **${FACT.greencard}**, so send us your registration group ID. For Kedarnath helicopter tickets use only **${FACT.heli}**.`),
      h3("Carry from Mumbai"),
      ul("Aadhaar or the ID used to register, in original", "Registration letter or QR code, printed and on phone", "Medical papers for seniors", "Flight and train tickets, hotel confirmations", "Emergency contact list"),
    ],
  },
  {
    id: "packing",
    h2: "Packing List from Mumbai for Cold Himalayan Weather",
    blocks: [
      p("Most Mumbai wardrobes have no real winter clothes, so plan this a few weeks ahead."),
      ul("Thermal top and bottom, fleece or sweater and a windproof jacket", "Waterproof jacket or poncho; a city umbrella is not enough", "Walking shoes with grip, already broken in, and warm socks", "Woollen cap and gloves", "Sunscreen, sunglasses and lip balm", "Prescription medicines for at least fifteen days", "Torch, power bank and some cash", "A soft bag for the Kedarnath night"),
      h3("Food and language"),
      p("Vegetarian food is the norm at temple towns and dhabas. Familiar Maharashtrian dishes are not always available, so carry dry snacks. Hindi is understood everywhere. Tell us while booking if you prefer a driver who can stop at simple vegetarian eating places."),
    ],
  },
  {
    id: "health",
    h2: "Health and Senior Citizen Tips for Sea-Level Travellers",
    blocks: [
      p("Coming from sea level, give your body two or three days to adjust. A medical check before booking is sensible for anyone with heart, lung, sugar or blood pressure problems."),
      ul("Sleep the first night at Haridwar or Dehradun.", "Drink water often and eat light on driving days.", "Use pony, palki or helicopter without hesitation.", "Stop walking for chest pain, breathlessness at rest, confusion or severe headache.", "Keep one spare day in the plan.", "Carry health insurance details that work outside Maharashtra."),
    ],
  },
  {
    id: "mistakes",
    h2: "Mistakes Mumbai Pilgrims Make While Planning",
    blocks: [
      ul("Buying non-refundable flights before the dates are official", "Booking the return flight for the evening of the last hill day", "Planning all four Dhams in a week of leave", "Packing hard suitcases that do not fit the boot", "Leaving Kedarnath rooms to the last month", "Expecting mobile signal and UPI everywhere", "Paying helicopter money to unknown numbers"),
    ],
  },
  {
    id: "night-halts",
    h2: "Where to Stay: Night Halts on the Char Dham Route",
    blocks: [
      p("Rooms decide how comfortable the yatra feels. The cab covers the road, but you book the stays, so it helps to know what each halt is for and what to ask before paying."),
      table(["Halt", "Nights", "Why here", "Booking note"], [["Haridwar", "1", "Recovery after the flight or train", "Ask for a hotel a car can reach"], ["Barkot", "2", "Base for Yamunotri", "Rooms closer to Janki Chatti save time"], ["Uttarkashi", "2", "Base for Gangotri", "Good town for medicines and cash"], ["Guptkashi or Sitapur", "2", "Base for Kedarnath", "Sitapur is nearer to Sonprayag"], ["Kedarnath", "1", "Night after the trek", "Very limited; book early"], ["Badrinath", "1", "Evening and morning darshan", "Cold nights; ask about hot water"], ["Rudraprayag or Srinagar", "1", "Breaks the long descent", "Easy to find"]], "Nights are a suggestion for an 11 day plan."),
      h3("Questions to ask a hotel"),
      ul("Is parking available for the cab and is there a place for the driver nearby?", "Is hot water available in the morning?", "How many steps are there to the room, if elders are travelling?", "Is the advance refundable if the road closes?", "Is vegetarian food served early enough for a 6 AM start?"),
    ],
  },
  {
    id: "around-arrival",
    h2: "Haridwar and Rishikesh: Before or After the Yatra",
    blocks: [
      p("Since you are travelling all the way from Mumbai, one extra day near the Ganga is worth planning. It also protects your return ticket if the hills delay you."),
      h3("Haridwar"),
      ul("Evening Ganga aarti at Har Ki Pauri", "Mansa Devi and Chandi Devi temples, reached by ropeway or on foot", "Shopping for rain covers and walking sticks before the hills"),
      h3("Rishikesh"),
      ul("Ram Jhula and Laxman Jhula area beside the river", "Triveni Ghat evening aarti", "A quiet night close to Jolly Grant airport before the flight home"),
      p("Tell us in advance if you want local sightseeing on the arrival or departure day, so the extra kilometres and timing are in your quote."),
    ],
  },
  {
    id: "group-travel",
    h2: "Group Char Dham Yatra from Mumbai and Pune",
    blocks: [
      p("Many Maharashtra pilgrims travel as a group of relatives, neighbours or a mandal. Groups can lower the cost per person on the road, but they need one person to keep the plan together."),
      h3("Organiser checklist"),
      { t: "ol", items: ["Fix a final list of travellers with ages and health notes.", "Book everyone on the same flight or train so one pickup is enough.", "Choose a vehicle with two or three spare seats for luggage.", "Collect every registration ID into one group ID.", "Agree how driver allowance, tolls and parking will be shared.", "Keep one emergency contact in Mumbai who has the full itinerary."] },
      h3("Splitting between two vehicles"),
      p("If elders want a slower pace, an Innova Crysta for them and a Tempo Traveller for the rest can work. Both drivers follow the same night halts. Compare that with one larger vehicle before deciding, since two vehicles mean two driver allowances and two sets of parking."),
    ],
  },
  {
    id: "timeline",
    h2: "Char Dham Yatra 2027 Planning Timeline for Mumbai Pilgrims",
    blocks: [
      p("Booking from Mumbai involves more moving parts than a road trip from north India, so start early and do things in the right order."),
      table(["When", "What to do"], [["Now", "Decide who is travelling, how many days of leave you have and whether you want four Dhams or two"], ["January to March 2027", "Watch for the official opening dates and speak to a doctor about elders"], ["After dates are announced", "Book flights or trains, then the taxi, then Kedarnath area rooms"], ["When registration opens", "Register every pilgrim and share the group ID"], ["Two weeks before", "Buy warm clothes, fill prescriptions and confirm pickup details"], ["Day of travel", "Keep medicines, ID and one warm layer in your cabin bag"]], "A suggested order; official dates for 2027 are still awaited."),
      p("If you are reading this late in the season, ask us first about vehicle availability before you buy tickets. September and October often leave more room for late planners than May and June."),
    ],
  },
  {
    id: "book",
    h2: "How to Book Your Char Dham Cab from Mumbai",
    blocks: [
      { t: "ol", items: ["WhatsApp or call with travel month, number of pilgrims and ages.", "Tell us whether you will fly to Dehradun or Delhi, or take a train to Haridwar.", "Get a written quote with vehicle, per-km rate, estimated km and extras.", "Book flights or trains once the dates are confirmed.", "Pay the advance shown in the quote and register all pilgrims.", "Share your flight or train number; receive driver and vehicle details."] },
      p("Go India Cab is run from WZ-69, First Floor, Todapur, New Delhi 110012. Cancellation and road-closure terms are in our [Terms & Conditions](/terms-conditions). The complete circuit guide is on our [Char Dham Yatra taxi service](/char-dham-yatra-taxi-service) page."),
    ],
  },
]

export const FAQS = [
  { question: "How can I do the Char Dham Yatra from Mumbai?", answer: "Fly to Dehradun or Delhi, or take a train to Haridwar, then travel the four Dhams by private cab in the order Yamunotri, Gangotri, Kedarnath and Badrinath." },
  { question: "How many days are needed for Char Dham Yatra from Mumbai?", answer: "About 11 to 13 days if you fly, and 13 to 15 days if you travel by train." },
  { question: "What is the Char Dham taxi fare for Mumbai travellers?", answer: `From Haridwar the km charge is roughly ${range(RATE.sedan)} in a sedan and ${range(RATE.crysta)} in an Innova Crysta, before extras and your travel from Mumbai.` },
  { question: "Is there a direct flight from Mumbai to Dehradun?", answer: "Yes, nonstop flights take about two and a half hours. Check current schedules with airlines." },
  { question: "Which is the nearest airport for Char Dham?", answer: "Jolly Grant airport in Dehradun is the usual choice." },
  { question: "Can the cab pick us up from Jolly Grant airport?", answer: "Yes. Share your flight number while booking." },
  { question: "Does your cab come to Mumbai?", answer: "No. The taxi for the yatra starts at Dehradun, Haridwar, Rishikesh or Delhi, where your flight or train arrives." },
  { question: "When will Char Dham Yatra 2027 start?", answer: "The official dates are not announced yet. It normally begins around Akshaya Tritiya in early May." },
  { question: "When should I book flights for the 2027 yatra?", answer: "After the official dates, or earlier only with a changeable fare." },
  { question: "Is registration needed for Maharashtra pilgrims?", answer: "Yes. Every pilgrim must register before the yatra." },
  { question: "Is Char Dham Yatra suitable for senior citizens from Mumbai?", answer: "Yes with a medical check, a slower plan and pony, palki or helicopter where needed." },
  { question: "Can a group of 20 from Mumbai travel together?", answer: "Yes, in a 20 or 26 seater Tempo Traveller. Larger groups can ask for a mini coach." },
  { question: "Are hotels and flights included?", answer: "No. Our fare covers the vehicle with driver for the hill circuit." },
  { question: "Can we do only Kedarnath and Badrinath from Mumbai?", answer: "Yes, in about six to eight days including flights." },
  { question: "Is a helicopter available for Kedarnath?", answer: `Yes, from Phata, Sersi or Guptkashi. Book only on ${FACT.heli}.` },
  { question: "What is the best month from Mumbai?", answer: "September is calm and clear. May and June are popular but crowded." },
]
