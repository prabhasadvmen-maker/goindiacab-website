// Content for /rishikesh-to-char-dham-yatra-taxi.
// Rates are the site's approved per-km rates; {{...}} tokens add the live Char Dham fare-zone surcharge.
// Distances and driving times are approximate road figures.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

const [LO, HI] = KM.rishikeshCircuit
const range = (rate: number) => fareRange(LO, HI, rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Rishikesh", to: "Barkot", km: "about 200 km", time: "7–8 h", night: "Barkot", text: "Pickup from Tapovan, Muni Ki Reti, the station or your ashram. The road climbs through Chamba and Dharasu before turning into the Yamuna valley. Eat a light breakfast and leave early, since this is a full day of bends." },
  { day: "Day 2", from: "Barkot", to: "Yamunotri and back", km: "about 90 km by road, plus trek", time: "full day", night: "Barkot", text: "Drive to Janki Chatti and walk about 6 km to Yamunotri, or take a pony or palki. Pilgrims bathe at the warm kund and offer prayers at Divya Shila before darshan. Return to Barkot by evening." },
  { day: "Day 3", from: "Barkot", to: "Uttarkashi", km: "about 80–100 km", time: "4 h", night: "Uttarkashi", text: "A short transfer to the Bhagirathi valley. Rest, visit the Kashi Vishwanath temple and pack a small bag for tomorrow's early start." },
  { day: "Day 4", from: "Uttarkashi", to: "Gangotri and back", km: "about 200 km", time: "full day", night: "Uttarkashi", text: "Follow the river past Gangnani and Harsil to Gangotri, where the car stops close to the temple. Collect Gangajal and return before dark." },
  { day: "Day 5", from: "Uttarkashi", to: "Guptkashi / Sitapur", km: "about 190–210 km", time: "8–10 h", night: "Guptkashi or Sitapur", text: "The longest hill day of the circuit, crossing to the Mandakini valley. Take short breaks and keep water, snacks and medicines in the cabin." },
  { day: "Day 6", from: "Sonprayag", to: "Kedarnath", km: "5 km shuttle + about 16 km trek", time: "7–10 h trek", night: "Kedarnath", text: "A shuttle from Sonprayag reaches Gaurikund, where the trek begins. Helicopter passengers board at Phata, Sersi or Guptkashi. Leave heavy luggage in the car." },
  { day: "Day 7", from: "Kedarnath", to: "Guptkashi", km: "trek down + about 30 km", time: "6–8 h", night: "Guptkashi", text: "After morning darshan, walk down slowly. Meet the driver at the agreed point and rest for the evening." },
  { day: "Day 8", from: "Guptkashi", to: "Badrinath", km: "about 185–195 km", time: "8–9 h", night: "Badrinath", text: "Through Chopta or Rudraprayag to Joshimath and on beside the Alaknanda. Evening darshan is often possible." },
  { day: "Day 9", from: "Badrinath", to: "Rudraprayag / Srinagar", km: "about 160–190 km", time: "7 h", night: "Rudraprayag or Srinagar", text: "Tapt Kund, darshan and Mana village in the morning, then start the descent towards the river confluences." },
  { day: "Day 10", from: "Rudraprayag", to: "Rishikesh", km: "about 140 km", time: "5 h", night: "Rishikesh", text: "Stop at Devprayag to see the Alaknanda and Bhagirathi join to form the Ganga. The drop is at your hotel, the station or Jolly Grant airport." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "pickup",
    h2: "Rishikesh to Char Dham Cab: Pickup Points",
    blocks: [
      p("Rishikesh is spread along both banks of the Ganga and many lanes are too narrow for a car. Telling us your exact stay saves a confused first morning."),
      h3("Where we pick you up"),
      ul("**Tapovan, Laxman Jhula and Ram Jhula side:** at the nearest point the car can reach", "**Muni Ki Reti and the ashram belt:** at the ashram gate on the main road", "**Yog Nagari Rishikesh railway station and ISBT:** share your train or bus timing", "**Jolly Grant airport:** about 20 km from Rishikesh, with your flight number", "**Hotels in Shyampur, Raiwala and the bypass side**"),
      h3("Night before departure"),
      p("Stay where the car can reach the door if you are travelling with elders or heavy bags. Keep a small cabin bag ready with jackets, medicines, registration letters and water, and put the rest in the boot."),
    ],
  },
  {
    id: "why-rishikesh",
    h2: "Why Start the Char Dham Yatra from Rishikesh?",
    blocks: [
      p("Rishikesh is the last large town before the mountains. Pilgrims who come for yoga or a few quiet days by the river often continue straight into the yatra."),
      table(["Start point", "Best for", "First drive"], [["Rishikesh", "Ashram and yoga visitors, calm start", "To Barkot via Chamba"], ["Haridwar", "Train travellers from across India", "Via Mussoorie or Chamba"], ["Dehradun", "Flyers into Jolly Grant", "Shortest, via Mussoorie"], ["Delhi", "Door-to-door from NCR", "Highway day first"]]),
      p("Compare the other departures: [Haridwar to Char Dham taxi](/haridwar-to-char-dham-yatra-taxi), [Dehradun to Char Dham taxi](/dehradun-to-char-dham-yatra-taxi) and [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi). Coming from the capital just to reach Rishikesh? See [Delhi to Rishikesh cab](/delhi-to-rishikesh-cab)."),
    ],
  },
  {
    id: "choose-vehicle",
    h2: "Rishikesh Char Dham Car Rental: Which Vehicle to Take",
    blocks: [
      p("The Rishikesh road to Barkot is winding from the first hour, so pick a vehicle by comfort as much as by price."),
      h3("Sedan, Ertiga and Innova Crysta"),
      p("A sedan suits two or three people travelling light. An Ertiga or Carens carries a family of four or five. The Innova Crysta is the steady favourite for elders, with higher seats, easier entry and better comfort on broken patches."),
      h3("Tempo Traveller from Rishikesh"),
      p("Yoga groups, friends and joint families often share one Tempo Traveller of 9 to 26 seats. Driver allowance is ₹500 per day. Leave two or three seats spare for bags. See [Char Dham Tempo Traveller](/char-dham-yatra-tempo-traveller)."),
      h3("Force Urbania and 27 seater mini coach"),
      p("The Urbania gives individual seats and a quieter cabin. A 27 seater mini coach keeps a large group together, though bigger vehicles face more parking limits in the hills. Both are quoted for your dates."),
    ],
  },
  {
    id: "fare",
    h2: "Rishikesh to Char Dham Taxi Fare",
    blocks: [
      p(`Estimates use a circuit of about ${LO.toLocaleString("en-IN")} to ${HI.toLocaleString("en-IN")} km from Rishikesh at the per-km rate with the Char Dham hill surcharge. The final bill follows actual km.`),
      table(["Vehicle", "Rate per km", "Full circuit km charge"], [["Sedan", `₹${T.rate(RATE.sedan)}`, range(RATE.sedan)], ["Ertiga", `₹${T.rate(RATE.ertiga)}`, range(RATE.ertiga)], ["Innova Crysta", `₹${T.rate(RATE.crysta)}`, range(RATE.crysta)], ["Tempo Traveller 12 seater", `₹${T.rate(RATE.tempo12)}`, range(RATE.tempo12)]], "Km charge only."),
      h3("Not included in the per-km charge"),
      ul("Driver allowance for each day, including days the car waits", "Toll, parking and entry fees", "GST as applicable", "State tax for vehicles registered outside Uttarakhand", "Stays, meals, pony, palki, helicopter and darshan tickets"),
      h3("Before you pay an advance"),
      ul("Get the estimated km and per-km rate in writing", "Ask about any daily minimum km", "Check that the taxi is a commercial vehicle that can get a trip card", "Read the refund terms for road closures", "Confirm where the trip ends and whether the airport drop is counted"),
      p("Read [Char Dham taxi fare](/char-dham-yatra-taxi-fare) for how the numbers are built."),
    ],
  },
  {
    id: "route",
    h2: "Rishikesh to Char Dham Route and Distances",
    blocks: [
      table(["Leg", "Approx. km", "Notes"], [["Rishikesh to Barkot", "about 200", "Via Chamba and Dharasu"], ["Barkot to Janki Chatti and back", "about 90", "Then trek to Yamunotri"], ["Barkot to Uttarkashi", "80–100", "Over to the Bhagirathi valley"], ["Uttarkashi to Gangotri and back", "about 200", "Road to the temple town"], ["Uttarkashi to Guptkashi", "190–210", "Longest day"], ["Guptkashi to Sonprayag and back", "about 60", "Kedarnath trek in between"], ["Guptkashi to Badrinath", "185–195", "Via Chopta or Rudraprayag"], ["Badrinath to Rishikesh", "about 300", "Via Joshimath and Devprayag"]], "Figures are approximate and change with diversions."),
      p("Mountain kilometres are slow. Plan by hours, not distance, and aim to reach each halt before dark. See the [Char Dham route map](/char-dham-yatra-route-map) and [distance guide](/char-dham-yatra-distance-guide)."),
    ],
  },
  {
    id: "short-trips",
    h2: "Do Dham and Kedarnath Only Trips from Rishikesh",
    blocks: [
      p("With less time you can visit two shrines, or only Kedarnath, and still travel with a private cab."),
      ul("**Kedarnath only:** Rishikesh to Guptkashi is about 180 km, with Sonprayag a little further; usually four days including the trek.", "**Kedarnath and Badrinath:** about five to seven days, the most common short plan.", "**Yamunotri and Gangotri:** about five to six days, with only one trek."),
      p("Details for each shrine: [Kedarnath](/kedarnath-yatra-taxi-service), [Badrinath](/badrinath-yatra-taxi-service), [Gangotri](/gangotri-yatra-taxi-service) and [Yamunotri](/yamunotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "best-time",
    h2: "Best Time for Char Dham Yatra from Rishikesh and the 2027 Season",
    blocks: [
      p("The official 2027 opening dates have not been announced at the time of writing. The yatra traditionally begins around Akshaya Tritiya in early May, with Kedarnath and Badrinath dates declared separately. Confirm them before booking leave."),
      table(["When", "Conditions", "Suggestion"], [["May to mid-June", "Cool hills, very crowded", "Book rooms and taxi early"], ["July to August", "Monsoon, landslides", "Only with spare days"], ["September to October", "Clear and calm", "Good for elders"], ["Early November", "Cold, temples closing", "Check closing dates"]]),
      h3("How to plan a Char Dham Yatra 2027 booking from Rishikesh"),
      ul("**Now:** choose all four Dhams or Do Dham, group size and vehicle.", "**When dates are announced:** fix your travel week, ideally a few days after opening.", "**When registration opens:** register every pilgrim for Char Dham Yatra 2027.", "**Before May and June:** book rooms near Guptkashi, Sonprayag and Badrinath.", "**For a quieter yatra:** choose September or October 2027."),
      p("More detail: [best time for Char Dham Yatra](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "registration",
    h2: "Char Dham Registration in Rishikesh and Documents",
    blocks: [
      p(`Register online at **${FACT.registration}** or on the Tourist Care Uttarakhand app. In the 2026 season the state ran offline registration counters and health screening at the Rishikesh transit camp and ISBT; check what is announced for 2027. The yatra helpline is ${FACT.helpline}.`),
      p(`The taxi needs a trip card from **${FACT.greencard}** with your registration details. Kedarnath helicopter tickets should be booked only on **${FACT.heli}**.`),
      h3("Carry with you"),
      ul("Registration letter or QR code and original photo ID", "Medicines with prescriptions for extra days", "Thermals, fleece, rain jacket and shoes with grip", "Cash, power bank and torch", "Slippers and a small towel for temple kunds"),
    ],
  },
  {
    id: "health",
    h2: "Yatra Tips for Senior Citizens and First-Timers",
    blocks: [
      p("All four shrines are above 3,000 metres, far higher than Rishikesh. A doctor's advice before booking is sensible for anyone with heart, lung, sugar or blood pressure problems."),
      ul("Keep a buffer day in the plan.", "Use pony, palki or helicopter without hesitation.", "Stop walking for chest pain, breathlessness at rest, confusion or severe headache.", "Sleep early before trek days and drink water regularly.", "Seat motion-sick travellers in the front or middle rows."),
    ],
  },
  {
    id: "road-safety",
    h2: "Hill Driving Tips and Common Mistakes on the Rishikesh Route",
    blocks: [
      p("The yatra is a mountain journey first. A plan that looks easy on a map can fail if it ignores slow roads, traffic gates and weather. These habits keep the ten days calm."),
      h3("Good habits on the road"),
      ul("Start by 6 AM on long transfer days so you reach the halt in daylight.", "Do not ask the driver to drive at night on hill sections; restrictions apply and tiredness is real.", "In heavy rain, wait at a safe place instead of taking an unknown shortcut.", "Take a short break every two or three hours, especially with children and elders.", "Expect the air conditioner to be switched off on steep climbs.", "Keep the driver informed if anyone feels unwell, so a halt or a doctor can be arranged."),
      h3("Mistakes pilgrims often make"),
      ul("Booking the taxi but leaving Kedarnath night rooms for later", "Planning an important train or flight for the evening of the last day", "Carrying large hard suitcases that do not fit the boot", "Depending only on UPI where the mobile network drops", "Skipping registration until reaching the hills", "Paying an advance on a phone promise without a written quote"),
      p("A buffer day costs less than a missed darshan. If the road closes, follow police and district instructions and let the driver choose the safe option."),
    ],
  },
  {
    id: "book",
    h2: "How to Book a Char Dham Taxi from Rishikesh",
    blocks: [
      { t: "ol", items: ["Send dates, pickup spot, number of pilgrims, ages and bags.", "Choose all four Dhams or a shorter trip.", "Get a written quote with vehicle, per-km rate, estimated km and extras.", "Pay the advance shown in the quote.", "Register all pilgrims and share the group ID.", "Receive driver and vehicle details before pickup."] },
      p("Go India Cab is run from WZ-69, First Floor, Todapur, New Delhi 110012. Cancellation and road-closure terms are in our [Terms & Conditions](/terms-conditions)."),
    ],
  },
]

export const FAQS = [
  { question: "Can I book a Rishikesh to Char Dham taxi for 2027 now?", answer: "You can send an enquiry with tentative dates. They are confirmed after the official 2027 opening dates are announced." },
  { question: "What is the best time for Char Dham Yatra 2027?", answer: "May to mid-June is the popular season. September to October is calmer. July and August carry monsoon and landslide risk." },
  { question: "When will Char Dham Yatra 2027 registration open?", answer: "The date has not been announced yet. Watch the official Uttarakhand Tourism portal." },
  { question: "What is the Rishikesh to Char Dham taxi fare?", answer: `For about ${LO.toLocaleString("en-IN")}–${HI.toLocaleString("en-IN")} km, the km charge is roughly ${range(RATE.sedan)} in a sedan, ${range(RATE.ertiga)} in an Ertiga and ${range(RATE.crysta)} in an Innova Crysta, before extras.` },
  { question: "How many days does the yatra take from Rishikesh?", answer: "Plan 10 days with one night at each base. Add a day or two in the monsoon or with elders." },
  { question: "How far is Char Dham from Rishikesh?", answer: "The full circuit from Rishikesh and back is about 1,300–1,550 km." },
  { question: "Can you pick us up from Jolly Grant airport?", answer: "Yes. The airport is about 20 km from Rishikesh. Share your flight number." },
  { question: "Can you pick us up from Tapovan or an ashram?", answer: "Yes. Where the lane is too narrow, the driver meets you at the nearest road the car can reach." },
  { question: "Is Rishikesh better than Haridwar as a starting point?", answer: "Both work. Rishikesh is closer to the hills and quieter; Haridwar has more trains." },
  { question: "Can we do only Kedarnath from Rishikesh?", answer: "Yes. It usually takes about four days including the trek." },
  { question: "Which car is best for senior citizens?", answer: "An Innova Crysta for up to six, or a Tempo Traveller or Urbania for a larger group." },
  { question: "Is Urbania or a 27 seater mini coach available?", answer: "Both can be requested and are quoted for your dates." },
  { question: "Does the taxi go to Kedarnath temple?", answer: "No. It goes towards Sonprayag, followed by a shuttle and a trek of about 16 km, or a helicopter." },
  { question: "Are hotels included in the cab fare?", answer: "No. The per-km fare is for the vehicle with driver." },
  { question: "Where can we register in Rishikesh?", answer: "Online is easiest. In 2026 there were offline counters at the transit camp and ISBT." },
]
