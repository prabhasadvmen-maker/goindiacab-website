// Content for the Char Dham main page, /char-dham-yatra-taxi-service.
// Rates are the site's approved per-km rates; {{...}} tokens add the live Char Dham fare-zone surcharge.
// Distances and driving times are approximate road figures.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

const [LO, HI] = KM.delhiCircuit
const range = (rate: number, km: readonly number[] = KM.delhiCircuit) => fareRange(km[0], km[1], rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Delhi", to: "Haridwar", km: "about 220–240 km", time: "5–7 h", night: "Haridwar", text: "The yatra opens at the Ganga. Travellers who fly or come by train can skip this day and join the plan in Haridwar, Rishikesh or Dehradun. Evening aarti at Har Ki Pauri is a traditional way to begin." },
  { day: "Day 2", from: "Haridwar", to: "Barkot", km: "175–230 km", time: "6–8 h", night: "Barkot", text: "Enter the Garhwal hills towards the Yamuna valley. The Mussoorie road and the Chamba road are both used; road conditions decide." },
  { day: "Day 3", from: "Barkot", to: "Yamunotri Dham and back", km: "about 90 km + trek", time: "full day", night: "Barkot", text: "First darshan of the yatra. Drive to Janki Chatti, walk or ride about 6 km, bathe at the warm kund and return." },
  { day: "Day 4", from: "Barkot", to: "Uttarkashi", km: "about 80–100 km", time: "4 h", night: "Uttarkashi", text: "Move from the Yamuna to the Bhagirathi and visit the Kashi Vishwanath temple of Uttarkashi." },
  { day: "Day 5", from: "Uttarkashi", to: "Gangotri Dham and back", km: "about 200 km", time: "full day", night: "Uttarkashi", text: "Second darshan, by road almost to the temple. Harsil is the scenic halt on the way." },
  { day: "Day 6", from: "Uttarkashi", to: "Guptkashi", km: "about 200–220 km", time: "8–10 h", night: "Guptkashi or Sitapur", text: "The long crossing to the Mandakini valley and the base for Kedarnath." },
  { day: "Day 7", from: "Sonprayag", to: "Kedarnath Dham", km: "shuttle + about 16 km trek", time: "7–10 h", night: "Kedarnath", text: "Third darshan. Trek from Gaurikund, ride a pony or take the helicopter from a valley helipad." },
  { day: "Day 8", from: "Kedarnath", to: "Guptkashi", km: "trek down + about 30 km", time: "6–8 h", night: "Guptkashi", text: "Morning darshan, descend and recover." },
  { day: "Day 9", from: "Guptkashi", to: "Badrinath Dham", km: "about 190–200 km", time: "8–9 h", night: "Badrinath", text: "Fourth Dham, by road via Joshimath along the Alaknanda." },
  { day: "Day 10", from: "Badrinath", to: "Rudraprayag", km: "about 160 km", time: "7 h", night: "Rudraprayag or Srinagar", text: "Tapt Kund, Brahma Kapal and Mana village before the descent." },
  { day: "Day 11", from: "Rudraprayag", to: "Haridwar / Rishikesh", km: "about 140–160 km", time: "5–6 h", night: "Haridwar or Rishikesh", text: "Halt at Devprayag, where the Alaknanda and Bhagirathi form the Ganga." },
  { day: "Day 12", from: "Haridwar", to: "Delhi", km: "about 220–240 km", time: "5–7 h", night: "Home", text: "Return drive with drop at your address, station or airport." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "what-is-char-dham",
    h2: "What Is the Char Dham Yatra of Uttarakhand?",
    blocks: [
      p("The Char Dham Yatra of Uttarakhand, often called the Chota Char Dham, is a pilgrimage to four Himalayan shrines: **Yamunotri, Gangotri, Kedarnath and Badrinath**. Each stands near the source region of a sacred river, and together they are among the most travelled pilgrimage routes in India."),
      p("Pilgrims move from west to east: the Yamuna first, then the Ganga, then Shiva at Kedarnath and finally Vishnu at Badrinath. A taxi makes this order easy to follow, because the car and driver stay with you from the first halt to the last."),
      table(["Dham", "Deity", "River", "Winter seat"], [["Yamunotri", "Goddess Yamuna", "Yamuna", "Kharsali"], ["Gangotri", "Goddess Ganga", "Bhagirathi", "Mukhba"], ["Kedarnath", "Lord Shiva", "Mandakini", "Ukhimath"], ["Badrinath", "Lord Vishnu", "Alaknanda", "Joshimath and Pandukeshwar"]], "Winter seats are where worship continues while the high temples are closed."),
      p("The bigger Char Dham of India, with Badrinath, Dwarka, Puri and Rameswaram, is a different pilgrimage. This page is about the Uttarakhand circuit."),
    ],
  },
  {
    id: "yamunotri",
    h2: "Yamunotri Dham Yatra 2027: Darshan, Trek and Taxi",
    blocks: [
      p("Yamunotri is the first stop and the home of Goddess Yamuna, sister of Yama. Bathing here is believed to remove the fear of an untimely death. The temple stands in a narrow valley below the Bandarpunch range."),
      h3("Reaching Yamunotri by cab"),
      p("The taxi goes through Barkot to Janki Chatti, where the road ends. The walk of about 6 km is steep and narrow in places, with ponies, palkis and porters available."),
      h3("What to do at the temple"),
      ul("Take a dip or wash at the warm spring near the temple.", "Offer rice or potatoes tied in cloth, cooked in the hot water of Surya Kund, as prasad.", "Worship at Divya Shila before entering the temple.", "Start the walk down by early afternoon."),
      p("More: [Yamunotri Yatra taxi service](/yamunotri-yatra-taxi-service) and [Delhi to Yamunotri taxi](/delhi-to-yamunotri-taxi)."),
    ],
  },
  {
    id: "gangotri",
    h2: "Gangotri Dham Yatra 2027: Where the Ganga Is Worshipped",
    blocks: [
      p("Tradition says King Bhagirath meditated here until the Ganga agreed to come down to earth, and Lord Shiva caught her in his hair. The white temple beside the Bhagirathi is the centre of that story."),
      h3("Reaching Gangotri by road"),
      p("From Uttarkashi the road runs about 100 km through Gangnani and Harsil. Cars reach the town, so it suits elders well. The altitude is about 3,415 m, so walk slowly."),
      h3("Around the temple"),
      ul("Bhagirath Shila, the rock linked with the king's penance", "The ghat, where pilgrims collect Gangajal", "Surya Kund waterfall near the temple", "Gaumukh, the glacier source, is a separate trek of nearly 19 km that needs a permit and extra days"),
      p("More: [Gangotri Yatra taxi service](/gangotri-yatra-taxi-service) and [Delhi to Gangotri taxi](/delhi-to-gangotri-taxi)."),
    ],
  },
  {
    id: "kedarnath",
    h2: "Kedarnath Yatra 2027: Trek, Helicopter and Cab from Sonprayag",
    blocks: [
      p("Kedarnath is one of the twelve Jyotirlingas of Shiva. The stone temple is linked in tradition with the Pandavas, and Adi Shankaracharya's samadhi stands behind it. It is the most demanding Dham and the one that needs the most planning."),
      h3("Three ways to reach the temple"),
      table(["Way", "From", "Keep in mind"], [["On foot", "Gaurikund", "About 16 km; most of a day"], ["Pony or palki", "Gaurikund", "Book at official counters"], ["Helicopter", "Phata, Sersi or Guptkashi", `Book only on ${FACT.heli}`]]),
      p("Cabs from outside stop at Sonprayag. A local shuttle covers the short stretch to Gaurikund. Your driver waits at Sonprayag or your Guptkashi hotel. Visit the Bhairavnath temple above Kedarnath if your strength and the weather allow."),
      p("More: [Kedarnath Yatra taxi service](/kedarnath-yatra-taxi-service) and [Delhi to Kedarnath taxi](/delhi-to-kedarnath-taxi)."),
    ],
  },
  {
    id: "badrinath",
    h2: "Badrinath Yatra 2027: The Last Dham by Road",
    blocks: [
      p("Badrinath is dedicated to Lord Vishnu as Badri Narayan and is also part of the all-India Char Dham. It sits between the Nar and Narayan mountains with Neelkanth rising behind."),
      h3("Reaching Badrinath"),
      p("The road goes through Joshimath and Govindghat, and cars drive into the town. Traffic is controlled on some stretches, so follow the gate timings the driver reports."),
      h3("Darshan and nearby places"),
      ul("Tapt Kund, the hot spring for a bath before darshan", "Brahma Kapal, where pilgrims offer pind daan for ancestors", "Mana village, about 3 km away", "Vyas Gufa and Bhim Pul near Mana"),
      p("More: [Badrinath Yatra taxi service](/badrinath-yatra-taxi-service) and [Delhi to Badrinath taxi](/delhi-to-badrinath-taxi)."),
    ],
  },
  {
    id: "starting-city",
    h2: "Char Dham Yatra Taxi from Delhi, Haridwar, Rishikesh or Dehradun",
    blocks: [
      p("Where you start changes the days, the kilometres and the fare. All four departure pages have their own day wise plan and map."),
      table(["Start", "Days", "Approx. km", "Sedan km charge", "Innova Crysta km charge"], [["[Delhi](/delhi-to-char-dham-yatra-taxi)", "10–12", "1,800–2,100", range(RATE.sedan), range(RATE.crysta)], ["[Haridwar](/haridwar-to-char-dham-yatra-taxi)", "8–10", "1,350–1,600", range(RATE.sedan, KM.haridwarCircuit), range(RATE.crysta, KM.haridwarCircuit)], ["[Rishikesh](/rishikesh-to-char-dham-yatra-taxi)", "8–10", "1,300–1,550", range(RATE.sedan, KM.rishikeshCircuit), range(RATE.crysta, KM.rishikeshCircuit)], ["[Dehradun](/dehradun-to-char-dham-yatra-taxi)", "8–10", "1,300–1,550", range(RATE.sedan, KM.dehradunCircuit), range(RATE.crysta, KM.dehradunCircuit)]], "Km charge only, with the Char Dham hill surcharge."),
      ul("**Delhi:** home pickup, no train or flight to arrange.", "**Haridwar:** best for train travellers.", "**Rishikesh:** a calm start for ashram and yoga visitors.", "**Dehradun:** best for flyers landing at Jolly Grant."),
    ],
  },
  {
    id: "package",
    h2: "Char Dham Taxi Package 2027: What Is Included",
    blocks: [
      p("A Char Dham taxi package from us is a vehicle with driver, billed per km, with every extra written down. It is not a hotel bundle, so you keep control of where you stay."),
      h3("In the per-km fare"),
      ul("The private vehicle and driver", "Fuel for the agreed route", "Halts for darshan"),
      h3("Extra, shown separately"),
      ul("Driver allowance per day", "Toll, parking and entry fees", "Uttarakhand state tax for outside vehicles", "GST", "Hotels, meals, pony, palki, helicopter and darshan tickets"),
      h3("Cab booking checklist"),
      ul("Written quote with estimated km", "Commercial taxi eligible for a trip card", "Clear refund terms for road closures", "Driver and vehicle details before departure"),
      p(`Per-km rates today: sedan ₹${T.rate(RATE.sedan)}, Ertiga ₹${T.rate(RATE.ertiga)}, Innova Crysta ₹${T.rate(RATE.crysta)} and 12 seater Tempo Traveller ₹${T.rate(RATE.tempo12)}. See [Char Dham taxi fare](/char-dham-yatra-taxi-fare).`),
    ],
  },
  {
    id: "vehicle",
    h2: "Char Dham Car Rental: Sedan, Innova, Tempo Traveller and Urbania",
    blocks: [
      p("Choose by people first, then bags, then the age of the oldest traveller."),
      table(["Group", "Vehicle", "Read more"], [["2–3", "Sedan", "[Sedan taxi](/char-dham-yatra-sedan-taxi)"], ["4–5", "Ertiga or Carens", "[Ertiga taxi](/char-dham-yatra-ertiga-taxi)"], ["4–7 with elders", "Innova Crysta", "[Innova Crysta taxi](/char-dham-yatra-innova-crysta-taxi)"], ["8–26", "Tempo Traveller", "[Tempo Traveller](/char-dham-yatra-tempo-traveller)"], ["Premium group", "Force Urbania", "On quote"], ["27 and more", "Mini coach", "On quote"]]),
      p("Big vehicles face more limits in parking and on narrow stretches, so tell us your dates early for Urbania and mini coach requests."),
    ],
  },
  {
    id: "do-dham",
    h2: "Do Dham Yatra and Single Dham Taxi",
    blocks: [
      p("Short of time? The most common shorter trip is Kedarnath and Badrinath. Yamunotri and Gangotri make another pair."),
      table(["Trip", "Days from Haridwar", "Treks"], [["Kedarnath only", "About 4", "One"], ["Badrinath only", "About 4", "None"], ["Kedarnath + Badrinath", "5–7", "One"], ["Yamunotri + Gangotri", "5–6", "One"]]),
      p(`From Delhi a Do Dham loop is about 1,200–1,300 km, roughly ${range(RATE.sedan, KM.delhiDoDham)} in a sedan.`),
    ],
  },
  {
    id: "best-time",
    h2: "Char Dham Yatra 2027 Opening Date and Best Time",
    blocks: [
      p("The official 2027 opening dates have not been announced at the time of writing. Yamunotri and Gangotri traditionally open on Akshaya Tritiya, which falls in early May 2027. Kedarnath and Badrinath dates are declared separately, usually months ahead. Do not rely on any date until it is officially announced."),
      table(["Period", "Roads and weather", "Crowd", "Advice"], [["May to mid-June", "Cool, clear", "Very high", "Book early"], ["Late June to August", "Monsoon, landslides", "Low", "Keep spare days"], ["September to October", "Clear and crisp", "Moderate", "Good for elders"], ["November", "Cold, closing", "Low", "Check closing dates"]]),
      h3("Char Dham Yatra 2027 planning timeline"),
      ul("**Now:** decide Dhams, group size, starting city and vehicle.", "**When dates are announced:** fix leave and train or flight tickets.", "**When registration opens:** register every pilgrim.", "**Before May:** reserve rooms near Guptkashi, Sonprayag and Badrinath and confirm the taxi."),
      p("More: [best time for Char Dham Yatra](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "registration",
    h2: "Char Dham Yatra 2027 Registration and Documents",
    blocks: [
      p(`Registration is compulsory for every pilgrim. Use **${FACT.registration}**, the Tourist Care Uttarakhand app, or the offline counters opened in season. The 2027 registration date has not been announced. The yatra helpline is ${FACT.helpline}.`),
      p(`The vehicle needs a Green Card and trip card (**${FACT.greencard}**), generated with your registration group ID.`),
      h3("Documents to carry"),
      ul("Registration letter or QR code", "The photo ID used to register", "Medical papers for seniors and anyone with a health condition", "Booking confirmations and emergency contacts"),
    ],
  },
  {
    id: "safety",
    h2: "Health, Packing and Road Safety for Pilgrims",
    blocks: [
      p("All four shrines are above 3,000 m. Kedarnath and Gangotri are above 3,400 m. Preparation matters more than speed."),
      h3("Health"),
      ul("See a doctor before the yatra if you are over 55 or have heart, lung, sugar or pressure problems.", "Walk slowly and drink water often.", "Turn back for chest pain, breathlessness at rest, confusion or severe headache."),
      h3("Packing"),
      ul("Thermals, fleece, waterproof jacket", "Shoes with good grip", "Medicines for extra days", "Cash, torch and power bank"),
      h3("On the road"),
      ul("Daylight driving on hill sections", "Follow police holds during bad weather", "Emergency numbers: police 112, ambulance 108"),
    ],
  },
  {
    id: "places-on-the-way",
    h2: "Places to See on the Char Dham Yatra Route",
    blocks: [
      p("The road between the Dhams is part of the pilgrimage. A private taxi lets you stop where you like, as long as the day still ends in daylight. These are the halts pilgrims value most."),
      h3("Panch Prayag: the five river confluences"),
      p("On the Badrinath side the Alaknanda meets other rivers at five sacred points. Most lie directly on the road, so they cost only a short stop."),
      table(["Prayag", "Rivers that meet", "Note"], [["Devprayag", "Alaknanda and Bhagirathi", "The river is called Ganga from here"], ["Rudraprayag", "Alaknanda and Mandakini", "Road junction for Kedarnath"], ["Karnaprayag", "Alaknanda and Pindar", "Linked with the story of Karna"], ["Nandaprayag", "Alaknanda and Nandakini", "Quiet riverside halt"], ["Vishnuprayag", "Alaknanda and Dhauliganga", "Between Joshimath and Govindghat"]]),
      h3("Temples and towns worth a halt"),
      ul("**Uttarkashi:** Kashi Vishwanath temple in the middle of town.", "**Harsil:** apple orchards and river views on the way to Gangotri.", "**Gangnani:** hot spring on the Gangotri road.", "**Guptkashi:** old Vishwanath temple near the Kedarnath base.", "**Ukhimath:** the winter seat of Kedarnath.", "**Joshimath:** Narasimha temple, the winter seat linked with Badrinath.", "**Srinagar (Garhwal):** Dhari Devi temple on the river nearby."),
    ],
  },
  {
    id: "rituals",
    h2: "Char Dham Temple Opening, Closing and Daily Darshan",
    blocks: [
      p("Each temple follows its own calendar. The doors, called kapat, open in summer with a ceremony and close before the snow. The deity's symbolic image then travels to the winter seat, where worship goes on."),
      h3("How the dates are decided"),
      ul("Yamunotri and Gangotri traditionally open on Akshaya Tritiya.", "The Kedarnath date is declared around Maha Shivaratri.", "The Badrinath date is declared around Basant Panchami.", "Gangotri traditionally closes around Diwali, and Yamunotri and Kedarnath around Bhai Dooj; Badrinath closes later on a date announced near Vijayadashami."),
      h3("Darshan tips"),
      ul("Reach early; queues grow through the morning.", "Follow the token or slot system if it is in force that season.", "Dress warmly and modestly, and keep footwear where the temple asks.", "Check rules on phones and photography at the gate.", "Buy prasad from nearby shops and avoid anyone promising paid shortcuts to darshan."),
      p("Timings can change for weather, crowd or special puja, so treat any fixed time you read online as a guide only."),
    ],
  },
  {
    id: "budget",
    h2: "Char Dham Yatra Budget: What a Family Should Plan For",
    blocks: [
      p("The taxi is usually the largest single cost after stays, but it is not the whole budget. Planning each head separately avoids running short in the hills."),
      table(["Cost head", "What drives it", "How to control it"], [["Vehicle", "Kilometres and vehicle size", "Fill the seats; start from the nearest city"], ["Stays", "Season and distance from the shrine", "Book early, especially near Kedarnath"], ["Food", "Number of people", "Simple meals at dhabas and dharamshalas"], ["Treks", "Pony, palki or porter", "Use official counters and printed rates"], ["Helicopter", "Sector and demand", "Official IRCTC booking only"], ["Buffer", "Road closures", "Keep money for one or two extra days"]]),
      h3("How to lower the cost per person"),
      ul("Travel as a group of 8 or more in one Tempo Traveller.", "Take a train to Haridwar instead of paying the highway kilometres from Delhi.", "Choose September, when rooms are easier to find.", "Carry rain gear and warm clothes from home."),
    ],
  },
  {
    id: "mistakes",
    h2: "10 Common Char Dham Yatra Mistakes to Avoid",
    blocks: [
      p("Most problems on the yatra start weeks before it. Check this list before you pay for anything."),
      { t: "ol", items: ["Booking transport before reading the official opening dates.", "Planning all four Dhams in seven days.", "Leaving Kedarnath rooms and tickets to the last week.", "Ignoring a medical check for elders.", "Carrying heavy hard suitcases.", "Depending only on mobile payments.", "Paying helicopter money to unknown numbers or social media sellers.", "Accepting a taxi quote without estimated km and extras.", "Fixing a flight or train on the evening of the last day.", "Pushing the driver to travel at night or in heavy rain."] },
      p("A written plan with one spare day solves most of these. Tell us who is travelling and we will suggest the vehicle and the pace that suits them."),
    ],
  },
  {
    id: "book",
    h2: "Char Dham Cab Booking with Go India Cab",
    blocks: [
      { t: "ol", items: ["Share dates, starting city, number of pilgrims, ages and bags.", "Choose four Dhams, Do Dham or one shrine.", "Get a written quote with vehicle, per-km rate, estimated km and extras.", "Pay the advance shown in the quote.", "Register the pilgrims and send the group ID.", "Receive driver and vehicle details before pickup."] },
      p("Go India Cab is run from WZ-69, First Floor, Todapur, New Delhi 110012. Cancellation and road-closure terms are in our [Terms & Conditions](/terms-conditions). Day by day plans are also available as [10 day](/char-dham-yatra-itinerary-10-days), [12 day](/char-dham-yatra-itinerary-12-days) and [15 day](/char-dham-yatra-itinerary-15-days) itineraries."),
    ],
  },
]

export const FAQS = [
  { question: "What is the Char Dham Yatra taxi fare in 2027?", answer: `From Delhi (about ${LO.toLocaleString("en-IN")}–${HI.toLocaleString("en-IN")} km) the km charge at current rates is roughly ${range(RATE.sedan)} in a sedan and ${range(RATE.crysta)} in an Innova Crysta, before extras. Rates can change; your written quote is final.` },
  { question: "When will Char Dham Yatra 2027 start?", answer: "The official dates are not announced yet. The season traditionally begins around Akshaya Tritiya in early May." },
  { question: "When will Char Dham Yatra 2027 registration open?", answer: "The date has not been announced. Watch the official Uttarakhand Tourism portal." },
  { question: "What is the correct order of the Char Dham?", answer: "Yamunotri, Gangotri, Kedarnath and then Badrinath." },
  { question: "How many days are needed for the Char Dham Yatra?", answer: "About 10 to 12 days from Delhi, and 8 to 10 days from Haridwar, Rishikesh or Dehradun." },
  { question: "Can we do the Char Dham Yatra by private car?", answer: "Yes. The car reaches Janki Chatti, Gangotri, Sonprayag and Badrinath. Yamunotri and Kedarnath have treks." },
  { question: "Which vehicle is best for Char Dham?", answer: "An Innova Crysta for families with elders, a sedan for two or three, and a Tempo Traveller for groups." },
  { question: "Which Dham is the hardest?", answer: "Kedarnath, because of the trek of about 16 km and the altitude." },
  { question: "Which Dham is easiest for senior citizens?", answer: "Gangotri and Badrinath, since vehicles reach close to the temples." },
  { question: "Is registration mandatory?", answer: "Yes, for every pilgrim." },
  { question: "Does the driver wait during the treks?", answer: "Yes. The car and driver stay with your booking and wait at the road head or your hotel." },
  { question: "Are hotels included in the taxi package?", answer: "No. The package here is the vehicle with driver." },
  { question: "Can we book a Tempo Traveller or Urbania?", answer: "Yes. Tempo Travellers have per-km estimates and Urbania is quoted for your dates." },
  { question: "Is a helicopter available for Kedarnath?", answer: `Yes, from Phata, Sersi or Guptkashi. Book only on ${FACT.heli}.` },
  { question: "Is the Char Dham Yatra possible in the monsoon?", answer: "It is possible, but landslides and closures are common. Keep buffer days." },
  { question: "Can we do only Do Dham?", answer: "Yes. Kedarnath and Badrinath is the most common pair." },
  { question: "What should we carry?", answer: "Warm layers, rain protection, good shoes, medicines, ID, registration and cash." },
  { question: "How do I book a Char Dham cab?", answer: "Send dates, pickup city and group size by WhatsApp or phone and ask for a written quote." },
]
