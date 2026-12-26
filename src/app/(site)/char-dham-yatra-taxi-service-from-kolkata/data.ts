// Content for /char-dham-yatra-taxi-service-from-kolkata. Written separately from the other city pages:
// train-first, its own night halts (Phata, Pipalkoti) and Bengali-traveller advice.
// {{...}} tokens add the live Char Dham fare-zone surcharge. Distances and times are approximate.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

const [LO, HI] = KM.haridwarCircuit
const fare = (rate: number) => fareRange(LO, HI, rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Howrah", to: "On board", km: "by rail", time: "overnight", night: "Train", text: "Board at Howrah with home food for the first evening. Keep tickets, ID and registration printouts in one folder." },
  { day: "Day 2", from: "On board", to: "Haridwar", km: "about 1,500 km in all by rail", time: "arrival by timetable", night: "Haridwar", text: "Step down at Haridwar Junction, where our driver waits. A bath, a proper meal and the lamps of Brahma Kund in the evening wash away the train tiredness." },
  { day: "Day 3", from: "Haridwar", to: "Barkot", km: "200 km or a little more", time: "a full morning and afternoon", night: "Barkot", text: "Out of the plains by way of Dehradun's edge and up beside the Yamuna. Stop for tea where the valley first opens." },
  { day: "Day 4", from: "Barkot", to: "Janki Chatti and Yamunotri", km: "45 km each way plus the climb", time: "dawn to dusk", night: "Barkot", text: "Six steep kilometres separate the roadhead from the Yamuna temple. Bengali families often let grandparents take a palki while others walk alongside." },
  { day: "Day 5", from: "Barkot", to: "Uttarkashi", km: "under 100 km", time: "half day", night: "Uttarkashi", text: "Wash clothes, recharge phones and visit the Vishwanath temple of the north." },
  { day: "Day 6", from: "Uttarkashi", to: "Gangotri and back", km: "about 100 km each way", time: "8–9 h with darshan", night: "Uttarkashi", text: "Deodar forests near Harsil, then the source region of the river Bengal knows as Ma Ganga." },
  { day: "Day 7", from: "Uttarkashi", to: "Phata", km: "about 230 km by Tehri", time: "9–10 h", night: "Phata", text: "Cross from the Bhagirathi valley to the Mandakini past the Tehri reservoir. Phata sits close to helipads and to Sonprayag." },
  { day: "Day 8", from: "Phata", to: "Kedarnath", km: "road to Sonprayag, then about 16 km", time: "most of the day", night: "Kedarnath", text: "Car to Sonprayag, shared jeep to Gaurikund, then the ascent. Evening aarti under the snow peaks." },
  { day: "Day 9", from: "Kedarnath", to: "Phata", km: "16 km down plus road", time: "7 h", night: "Phata or Guptkashi", text: "An unhurried descent after morning darshan. Soak tired feet and sleep early." },
  { day: "Day 10", from: "Phata", to: "Pipalkoti", km: "about 130–150 km", time: "6 h", night: "Pipalkoti", text: "Go over by Chopta or Rudraprayag, whichever road the police keep open. Halting short of Badrinath avoids a rushed arrival." },
  { day: "Day 11", from: "Pipalkoti", to: "Badrinath", km: "about 75 km", time: "3–4 h", night: "Badrinath", text: "Reach by late morning, bathe at Tapt Kund and take Badri Vishal darshan without watching the clock." },
  { day: "Day 12", from: "Badrinath", to: "Srinagar (Garhwal)", km: "about 190 km", time: "7–8 h", night: "Srinagar", text: "Morning at Brahma Kapal or Mana, then downhill along the Alaknanda." },
  { day: "Day 13", from: "Srinagar", to: "Haridwar", km: "about 130 km", time: "5 h", night: "Haridwar", text: "Watch the two rivers meet at Devprayag. Evening free for sweets and gifts." },
  { day: "Day 14", from: "Haridwar", to: "Howrah by rail", km: "return journey", time: "by timetable", night: "Train", text: "Drop at Haridwar Junction for the train home." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "bengal",
    h2: "From the Hooghly to the Source of the Ganga",
    blocks: [
      p("For many Bengali households, a **Char Dham Yatra from Kolkata** is spoken about for years before anyone buys a ticket. Someone's thakuma wanted to see Kedarnath; a retired father finally has leave that never ends; three sisters decide they will go together. The river that flows past Belur and Dakshineswar begins in these mountains, and reaching its upper valley has a meaning that needs no explanation at home."),
      p("The practical side is simple to describe. Kolkata is far from Uttarakhand, so you cover the long stretch by rail or air, and then you need a dependable vehicle for roughly two weeks of temple towns, river gorges and switchbacks. That second part is our work: one car, one driver, your own family, and halts decided by your comfort."),
      h3("What this page will settle for you"),
      ul("Which train or flight brings you closest, and where the car should wait.", "How a fourteen day rail-based trip can be laid out without exhausting elders.", "What the vehicle is likely to cost in each category.", "What to sort out before 2027: registration, dates, clothing and medicines."),
      h3("Neighbourhoods and districts we hear from"),
      p("Salt Lake, New Town, Dum Dum, Behala, Tollygunge, Garia, Ballygunge, Shyambazar and Howrah, along with pilgrims from Barrackpore, Kalyani, Chandannagar, Bardhaman, Durgapur, Asansol, Kharagpur and Siliguri."),
    ],
  },
  {
    id: "rail",
    h2: "Howrah to Haridwar by Rail: The Classic Bengali Route",
    blocks: [
      p("Trains such as the **Upasana Express** and the **Kumbha Express** have linked Howrah with Haridwar for pilgrims over many years. The journey usually takes somewhere between a day and a day and a half. Running days, departure times and train numbers change, and travel websites often disagree, so treat IRCTC as the only reliable source for your date."),
      h3("Getting a confirmed berth"),
      ul("Note the day reservations open for your travel date and book that morning.", "Ask for lower berths for anyone past sixty.", "A waiting list ticket is a risk in May, June and the Puja weeks.", "Book the return at the same time as the outward leg.", "Keep one alternative ready: a Delhi train followed by road or rail to Haridwar."),
      h3("Making two nights on wheels comfortable"),
      p("Carry muri, biscuits, fruit and drinking water, a light sheet and your medicines. Do not arrive and leave for the mountains the same day; a night at Haridwar is worth far more than the few hours it seems to cost."),
    ],
  },
  {
    id: "air",
    h2: "Flying from Netaji Subhas Airport",
    blocks: [
      p("Families short of leave prefer to fly from Kolkata to Dehradun or to Delhi. Direct and one-stop options on the Dehradun sector vary from season to season, so check what is actually operating on your dates. Delhi has many more departures."),
      p("From Jolly Grant airport Haridwar is around forty kilometres, so flyers can join the same plan at Day 2 and save two days. If Delhi is cheaper, the [Delhi departure service](/delhi-to-char-dham-yatra-taxi) collects you there, though it adds road hours at both ends."),
      table(["Mode", "Time from Kolkata", "Whom it suits"], [["Flight to Dehradun", "A few hours, more with a stop", "Short leave, frail parents"], ["Flight to Delhi and road", "Most of a day", "Better fares, relatives in Delhi"], ["Direct train to Haridwar", "Roughly 27–32 hours", "Budget travellers, rail lovers"], ["Train via Delhi", "Longer, with a change", "When direct berths are full"]], "Indicative; confirm with the operator."),
    ],
  },
  {
    id: "meeting",
    h2: "Where Your Driver Meets You",
    blocks: [
      p("Haridwar Junction is the usual meeting point for this route. The station area is crowded, so we share the driver's number beforehand and agree a landmark. If your train is late, the car waits according to the updated running status."),
      { t: "ol", items: ["Call the driver when the train passes the last big halt.", "Come out by the agreed exit and match the vehicle number.", "Count your bags before the car leaves the station.", "Reach the hotel, bathe and eat before discussing the next day.", "Fix the morning start time and share your hotel name."] },
      p("Flyers are received at the arrivals gate of Jolly Grant airport and can be taken to Haridwar or Rishikesh for the first night."),
    ],
  },
  {
    id: "rhythm",
    h2: "Why This Fourteen Day Plan Halts at Phata and Pipalkoti",
    blocks: [
      p("A tight plan looks attractive on paper and feels very different on the third consecutive long drive. This schedule breaks the hardest stretches in two places."),
      h3("Phata before Kedarnath"),
      p("Sleeping at Phata keeps you close to Sonprayag, so the trek morning starts without a long drive. It is also one of the helicopter boarding areas."),
      h3("Pipalkoti before Badrinath"),
      p("After coming down from Kedarnath, going all the way to Badrinath in one day is punishing. A night at Pipalkoti means a short, cheerful morning drive instead."),
      h3("Srinagar on the way down"),
      p("The Garhwal town of Srinagar has plenty of rooms and leaves only a gentle last day to Haridwar, so the return train is not a race."),
      p("Young and fit groups can shorten the trip by a day or two. Tell us your return ticket date and we will check whether the plan fits it."),
    ],
  },
  {
    id: "money",
    h2: "What the Vehicle Costs from Haridwar",
    blocks: [
      p("Bengali families usually plan the budget carefully, so here is the road component laid out on its own. Rail or air tickets, rooms and food are separate and depend on your choices."),
      table(["Category", "Seats", "Per km", "Estimate for the circuit"], [["Sedan", "4", `₹${T.rate(RATE.sedan)}`, fare(RATE.sedan)], ["Ertiga", "6", `₹${T.rate(RATE.ertiga)}`, fare(RATE.ertiga)], ["Innova Crysta", "6–7", `₹${T.rate(RATE.crysta)}`, fare(RATE.crysta)], ["Tempo Traveller", "12", `₹${T.rate(RATE.tempo12)}`, fare(RATE.tempo12)], ["Tempo Traveller", "16", `₹${T.rate(RATE.tempo16)}`, fare(RATE.tempo16)]], `Circuit taken as ${LO.toLocaleString("en-IN")}–${HI.toLocaleString("en-IN")} km with the hill surcharge applied.`),
      h3("Outside the per kilometre figure"),
      p("Daily driver allowance, parking, tolls, any state tax, GST, pony or palki, porter, helicopter seats and temple offerings are extra. Ask for every one of these to be written into your quotation."),
      h3("Sharing the expense"),
      p("Two couples travelling together usually find an Innova Crysta better value than two sedans. A party of nine or more should look at a Tempo Traveller, where the cost per person falls noticeably."),
    ],
  },
  {
    id: "fleet",
    h2: "Matching the Car to Your Party",
    blocks: [
      p("Think about the oldest traveller first and the luggage second. A car that is easy to climb into matters after a long temple queue."),
      h3("Small family"),
      p("A sedan carries a couple and one parent. Pack in duffels, because the boot is modest."),
      h3("Parents with children"),
      p("The Ertiga seats everyone, but with the last row in use bags may need a carrier. The [Innova Crysta](/char-dham-yatra-innova-crysta-taxi) gives more shoulder room and a steadier ride."),
      h3("Para or club groups"),
      p("Neighbourhood groups often travel as one. The [Tempo Traveller](/char-dham-yatra-tempo-traveller) comes in sizes up to 26 seats; a Force Urbania or a 27 seat mini coach can be quoted for your dates."),
    ],
  },
  {
    id: "puja",
    h2: "Durga Puja Holidays or Summer: When Bengalis Should Go",
    blocks: [
      p("Two windows suit Kolkata families. School summer holidays fall in May and June, when the shrines have just opened and the crowds are at their largest. The autumn holidays around **Durga Puja and Lakshmi Puja** fall in late September or October, when the sky is usually clear after the rains."),
      table(["Window", "Good points", "Cautions"], [["May", "Fresh opening, snow views", "Queues, scarce berths"], ["June", "School vacation", "Very crowded; monsoon approaches"], ["July to August", "Few pilgrims", "Slides and closures; not advised"], ["September", "Washed, green hills", "Early weeks may still see rain"], ["October", "Crisp air, clear peaks", "Cold nights; shrines near closing"]]),
      p("Puja week trains out of Howrah fill very early. If you plan an autumn yatra, book rail tickets the moment reservation opens. Our note on the [right season for the yatra](/best-time-for-char-dham-yatra) has more."),
    ],
  },
  {
    id: "calendar2027",
    h2: "Kedarnath, Badrinath and the 2027 Season Dates",
    blocks: [
      p("Nothing official has been declared yet for 2027. By custom the Gangotri and Yamunotri doors open around Akshaya Tritiya, a day every Bengali trader knows from hal khata season. Kedarnath's date is fixed around Shivratri and Badrinath's around Saraswati Puja."),
      h3("What to do until the dates arrive"),
      ul("Decide who is going and collect ID copies.", "Speak to the family doctor about elders.", "Watch for the temple committee announcements in February.", "Note the rail booking opening day for your preferred week.", "Avoid paying non-refundable amounts to anyone."),
    ],
  },
  {
    id: "yamuna",
    h2: "Yamunotri: The First Climb",
    blocks: [
      p("The yatra begins with Yamuna Devi. From Janki Chatti the path rises sharply beside the young river. Pilgrims cook rice in the hot spring, tie it in cloth and carry it as prasad, a custom that delights first-time visitors."),
      p("Carry a stick, wear shoes with firm soles and keep a plastic cover for the rain. Ponies and palkis have official rates; settle the arrangement at the counter. Read about [the Yamunotri road and trek](/yamunotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "ganga",
    h2: "Gangotri: Meeting Ma Ganga Upstream",
    blocks: [
      p("At Gangotri the river is small, fast and icy, nothing like the broad brown water under Howrah Bridge. The white temple stands near the bank and the road brings you close, so elders who skipped the Yamunotri walk can manage this darshan comfortably."),
      p("Many families offer tarpan for their ancestors here. Bring a well sealed container for Gangajal, which will be asked for at home at every puja. Details of [the Gangotri visit](/gangotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "kedar",
    h2: "Kedarnath: Preparing for the Hardest Day",
    blocks: [
      p("Kedarnath is the Jyotirlinga that Bengali devotees of Shiva speak of with awe. The motor road ends at Sonprayag; a local jeep covers the short hop to Gaurikund, and the rest is a long uphill path of about sixteen kilometres."),
      h3("Choosing how to go up"),
      ul("**Walking:** only for those who already walk long distances at home.", "**Pony:** saves energy but is jolting on the knees and back.", "**Palki or kandi:** bearers carry you; helpful for the very old.", `**Helicopter:** tickets only through ${FACT.heli}; anything offered over social media is likely to be fraud.`),
      p("Send heavy luggage nowhere: leave it locked in the car or at the Phata hotel and carry one small bag. More on [reaching Kedarnath](/kedarnath-yatra-taxi-service)."),
    ],
  },
  {
    id: "badri",
    h2: "Badrinath and Brahma Kapal",
    blocks: [
      p("The painted facade of Badrinath appears across the Alaknanda, and the car brings you right into the town. Bathe in the steaming Tapt Kund before joining the queue."),
      p("Pinda daan at Brahma Kapal is a reason many Bengali families make this journey, particularly after a bereavement. Speak to your family priest about what is required, keep cash ready and allow a whole morning. Mana village and Vyas Gufa lie a short drive beyond. See [the Badrinath page](/badrinath-yatra-taxi-service)."),
    ],
  },
  {
    id: "maach",
    h2: "Food Without Maach: Eating Well in the Hills",
    blocks: [
      p("Expect a fully vegetarian fortnight in the temple towns. Rice, dal, seasonal sabzi, curd, roti and khichdi are the staples, and the cooking leans towards onion, garlic and spice unless you ask otherwise."),
      h3("Small things that help"),
      ul("Carry muri, chanachur, sandesh that keeps well, and tea bags if you are particular.", "Ask for plain rice and boiled potato when stomachs are upset.", "Tell the cook early if a widow or elder in the group follows food restrictions.", "Drink sealed or boiled water only."),
    ],
  },
  {
    id: "language",
    h2: "Language, Network and Money",
    blocks: [
      p("Bengali is rarely heard from drivers or shopkeepers. Simple Hindi is enough, and most younger family members manage easily. If everyone travelling is elderly, write the hotel names and driver's number in Bangla and English on a card."),
      p("Mobile coverage drops in gorges and UPI payments fail when it does. Withdraw cash in Haridwar or Uttarkashi, divide it between two people and keep small notes for porters and offerings."),
    ],
  },
  {
    id: "clothes",
    h2: "Warm Clothing for People from the Delta",
    blocks: [
      p("A Kolkata winter calls for a shawl; a Kedarnath night calls for much more. Buy or borrow proper layers before leaving, since choice on the route is limited."),
      table(["Item", "Why"], [["Thermal inners", "Night halts and early darshan"], ["Fleece and windproof jacket", "Gusts at Kedarnath and Gangotri"], ["Raincoat or poncho", "Showers arrive without warning"], ["Monkey cap, gloves, wool socks", "Heat escapes from head, hands and feet"], ["Gripped shoes", "Wet stone steps and paths"], ["Lip balm and moisturiser", "The air is very dry after Bengal's humidity"]]),
    ],
  },
  {
    id: "body",
    h2: "Breathing, Blood Pressure and Altitude",
    blocks: [
      p("Kolkata sits barely above the sea. Kedarnath is higher than 3,500 metres, where each breath delivers noticeably less oxygen. Treat this seriously for anyone with a heart condition, asthma, diabetes or high pressure."),
      { t: "ol", items: ["Book a full check-up a couple of months ahead.", "Ask the doctor which medicines to carry and what to do if a dose is missed.", "Start short daily walks and a few flights of stairs, if cleared.", "Climb slowly in the hills and stop before you are breathless.", "Turn back and get help for chest pain, blue lips, confusion or a pounding headache."] },
      p("Health screening points operate along the route. Answer them honestly; they exist to protect you."),
    ],
  },
  {
    id: "elderly",
    h2: "Travelling with Thakuma and Dadu",
    blocks: [
      p("A yatra with grandparents is slower and often the most memorable. Plan the pace around them and nobody will regret it."),
      ul("Ask for ground floor rooms and western toilets when booking hotels.", "Keep a folding stick and knee supports in the car.", "Let them rest in the hotel on a day when others sightsee.", "Never pressure an unwell elder to finish a Dham.", "Keep one adult free to look after them during queues."),
    ],
  },
  {
    id: "papers",
    h2: "Registration for Pilgrims from West Bengal",
    blocks: [
      p(`No pilgrim may skip registration, wherever they live. It can be completed at home on **${FACT.registration}** or the Tourist Care Uttarakhand app. Dates for the 2027 process are not out. For help, the yatra helpline is ${FACT.helpline}.`),
      h3("Your document folder"),
      ul("ID originals matching the registration", "Printed registration slips for every person", "Train or air tickets, both directions", "Hotel confirmations", "Prescriptions and a doctor's summary", "Two emergency contacts in Kolkata"),
      p(`Separately, the vehicle needs its own pass from **${FACT.greencard}**. Send us your group ID once you have it.`),
    ],
  },
  {
    id: "shorter",
    h2: "When Fourteen Days Is Too Long",
    blocks: [
      p("Office leave in the private sector rarely stretches to two weeks. Flying and visiting two shrines is a sensible alternative, and the other two can wait for another year."),
      table(["Short plan", "Days including travel by air", "Walking involved"], [["Badrinath alone", "Around 5", "Very little"], ["Kedarnath alone", "Around 5", "A long trek or helicopter"], ["Kedarnath with Badrinath", "7 or 8", "One trek"], ["Gangotri with Badrinath", "7 or 8", "Very little"]]),
      p("The last pairing is worth considering for very old parents, as both temples can be reached with hardly any walking."),
    ],
  },
  {
    id: "packaged",
    h2: "Conducted Tour or Your Own Car?",
    blocks: [
      p("Bengal has a long tradition of conducted tours with a cook travelling along. If fish-free Bengali meals and a manager who handles everything matter most, such a tour is worth comparing."),
      table(["What you care about", "Conducted tour", "Private car"], [["Bengali cooking", "Often provided", "Not provided"], ["Fixed company of pilgrims", "Yes", "Only your own people"], ["Changing the day's plan", "Difficult", "Possible within road rules"], ["Choosing hotels", "Operator decides", "You decide"]]),
      p("We supply the car and driver only. Hotels, meals and rail or air tickets remain in your hands."),
    ],
  },
  {
    id: "hold-ups",
    h2: "If the Road Closes",
    blocks: [
      p("Rain can bring stones onto the road, and officials may stop traffic for hours. This is normal in Garhwal and is for your safety. Your driver waits or takes a permitted alternative."),
      p("Keep the return train at least a day after your planned arrival in Haridwar if your leave allows. Before paying an advance, read what happens to your money if a closure or a cancelled train changes the dates."),
    ],
  },
  {
    id: "reserve",
    h2: "Reserving Your Car from Kolkata",
    blocks: [
      { t: "ol", items: ["Message us the month, the number of travellers and their ages.", "Mention your train or flight and where it ends.", "We reply with a written quotation: category, rate, expected distance and extras.", "Confirm rail tickets and rooms once temple dates are known.", "Pay the advance stated in the quotation.", "Before departure, receive the driver's name, number and vehicle details."] },
      p("Go India Cab works from WZ-69, First Floor, Todapur, New Delhi 110012. Cancellation rules are set out in the [Terms & Conditions](/terms-conditions), and the whole circuit is described on our [main Char Dham page](/char-dham-yatra-taxi-service)."),
    ],
  },
]

export const FAQS = [
  { question: "Which train should a Kolkata family take for Char Dham?", answer: "Trains such as the Upasana Express and Kumbha Express connect Howrah with Haridwar. Check running days and seats on IRCTC." },
  { question: "Is fourteen days enough for all four Dhams by train?", answer: "Yes, it allows two days of rail travel out, the road circuit with rest halts and the journey home." },
  { question: "How much is the car from Haridwar for a Bengali family of four?", answer: `An Ertiga or Innova Crysta works well. The estimate is ${fare(RATE.ertiga)} and ${fare(RATE.crysta)} respectively, before allowance, tolls and taxes.` },
  { question: "Do you send a car to Howrah or the Kolkata airport?", answer: "No. Our service begins in north India, usually at Haridwar Junction or Dehradun airport." },
  { question: "Can we travel during the Durga Puja holidays?", answer: "Yes, autumn is a pleasant season, but rail berths and rooms fill early and nights are cold." },
  { question: "Will we get Bengali food on the way?", answer: "Generally not. Meals are simple north Indian vegetarian food, so pack some familiar snacks." },
  { question: "Have the 2027 temple opening dates been announced?", answer: "Not yet. Follow the temple committee announcements in early 2027." },
  { question: "Can my grandmother visit Kedarnath without walking?", answer: "A helicopter or palki can reduce the walking, but a doctor should clear her first because of the altitude." },
  { question: "Which two Dhams are easiest for elderly parents?", answer: "Gangotri and Badrinath, since the road reaches close to both temples." },
  { question: "Where can pinda daan be performed?", answer: "Brahma Kapal at Badrinath is the place most families choose." },
  { question: "Is UPI reliable on the route?", answer: "Not everywhere. Carry cash." },
  { question: "Why does the plan stop at Pipalkoti?", answer: "It splits the long drive from the Kedarnath side so you reach Badrinath fresh." },
]
