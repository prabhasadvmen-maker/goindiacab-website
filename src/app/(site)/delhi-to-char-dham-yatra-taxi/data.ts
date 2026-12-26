// Content for /delhi-to-char-dham-yatra-taxi.
// Rates are the site's approved per-km rates; {{...}} tokens add the live Char Dham fare-zone surcharge.
// Distances and driving times are approximate road figures.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

const [LO, HI] = KM.delhiCircuit
const range = (rate: number) => fareRange(LO, HI, rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Delhi", to: "Haridwar", km: "about 220–240 km", time: "5–7 h", night: "Haridwar", text: "Pickup from your home, hotel, station or airport anywhere in Delhi NCR. Leave by mid-morning, stop for lunch on the highway and reach Haridwar with time for the evening Ganga aarti at Har Ki Pauri. Sleep early, because hill driving starts tomorrow." },
  { day: "Day 2", from: "Haridwar", to: "Barkot", km: "175–230 km", time: "6–8 h", night: "Barkot", text: "The first mountain day. The driver chooses between the Mussoorie road and the Rishikesh–Chamba road after checking traffic and weather. Carry motion sickness medicine within reach, not in the boot." },
  { day: "Day 3", from: "Barkot", to: "Yamunotri and back", km: "about 90 km by road, plus trek", time: "full day", night: "Barkot", text: "Set out before sunrise for Janki Chatti. The temple is about 6 km further on foot, by pony or by palki. Surya Kund and the Divya Shila are the two places pilgrims visit before darshan. Return to Barkot by evening." },
  { day: "Day 4", from: "Barkot", to: "Uttarkashi", km: "about 80–100 km", time: "4 h", night: "Uttarkashi", text: "An easy transfer to the Bhagirathi valley. Use the afternoon for the Kashi Vishwanath temple, a slow walk in the market and checking tomorrow's warm clothes." },
  { day: "Day 5", from: "Uttarkashi", to: "Gangotri and back", km: "about 200 km", time: "full day", night: "Uttarkashi", text: "Drive through Gangnani and Harsil to Gangotri. The temple is a short walk from parking. After darshan and collecting Gangajal, start back in good light." },
  { day: "Day 6", from: "Uttarkashi", to: "Guptkashi / Sitapur", km: "about 200–220 km", time: "8–10 h", night: "Guptkashi or Sitapur", text: "The longest day on the hill circuit. An early start, two or three short breaks and a packed snack make it manageable. Charge phones and power banks tonight." },
  { day: "Day 7", from: "Sonprayag", to: "Kedarnath", km: "5 km shuttle + about 16 km trek", time: "7–10 h trek", night: "Kedarnath", text: "The cab goes towards Sonprayag and local shuttles take pilgrims to Gaurikund. Trek with a small bag, rain cover and warm layers. If you have a helicopter ticket, you board at Phata, Sersi or Guptkashi instead." },
  { day: "Day 8", from: "Kedarnath", to: "Guptkashi", km: "trek down + about 30 km", time: "6–8 h", night: "Guptkashi", text: "Morning darshan, then the walk down. The driver meets you at the agreed point. Keep the evening free; knees and backs need the rest." },
  { day: "Day 9", from: "Guptkashi", to: "Badrinath", km: "about 190–200 km", time: "8–9 h", night: "Badrinath", text: "Via Chopta or Rudraprayag to Joshimath and then up the Alaknanda valley. Halt at the Narasimha temple in Joshimath if time allows, and reach Badrinath for evening darshan." },
  { day: "Day 10", from: "Badrinath", to: "Rudraprayag / Srinagar", km: "about 160–190 km", time: "7 h", night: "Rudraprayag or Srinagar", text: "Tapt Kund, morning darshan and a visit to Mana village with Vyas Gufa and Bhim Pul. Start the descent before the afternoon traffic." },
  { day: "Day 11", from: "Rudraprayag", to: "Haridwar / Rishikesh", km: "about 140–160 km", time: "5–6 h", night: "Haridwar or Rishikesh", text: "Pass Devprayag, where the Bhagirathi and Alaknanda join to become the Ganga. An easy evening by the river closes the hill part of the yatra." },
  { day: "Day 12", from: "Haridwar", to: "Delhi", km: "about 220–240 km", time: "5–7 h", night: "Home", text: "Drive back and drop at the same address in Delhi NCR. If you have a flight or train, keep a gap of several hours, or better, travel the next day." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "pickup",
    h2: "Delhi to Char Dham Cab: Pickup Anywhere in Delhi NCR",
    blocks: [
      p("The point of booking from Delhi is that nobody has to drag bags between a train and a taxi. The same car and driver collect the family at the gate, stay through all four Dhams and bring you back to the same gate."),
      h3("Areas we pick up from"),
      ul("South, West, East, North and Central Delhi, including Dwarka, Rohini, Laxmi Nagar, Karol Bagh and Paharganj", "Noida, Greater Noida and Ghaziabad", "Gurgaon (Gurugram) and Faridabad", "IGI Airport Terminals 1, 2 and 3", "New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar railway stations, and Anand Vihar ISBT"),
      p("Relatives flying in can be collected at the airport first and the rest of the family picked up on the way out of the city. Share every address while booking, so the order of pickups and the extra km are in the quote and not a surprise on the day."),
    ],
  },
  {
    id: "day-one-routes",
    h2: "Delhi to Char Dham Route: Haridwar or Dehradun on Day One?",
    blocks: [
      p("All roads from Delhi reach the hills through Haridwar, Rishikesh or Dehradun. Which one suits you depends on the hour you leave and who is travelling."),
      table(["Day one plan", "Approx. time", "Good for", "Trade-off"], [["Delhi to Haridwar", "5–7 h", "Families who want the Ganga aarti", "Meerut side traffic in holidays"], ["Delhi to Rishikesh", "6–7 h", "Quiet riverside night", "Slightly longer than Haridwar"], ["Delhi to Dehradun by expressway", "2.5–3 h", "Late starters and elders", "No Ganga ghat evening"], ["Delhi straight to Barkot", "9–11 h", "Fit travellers on short leave", "A very long day ending on a hill road"]], "Times are for normal traffic; festivals, weekends and rain add hours."),
      h3("How the Delhi–Dehradun Expressway helps"),
      p("Opened in April 2026, the expressway cuts Delhi to Dehradun to about two and a half to three hours. From Dehradun, Barkot is roughly 135 km via Mussoorie, which makes a one-day run to Barkot more practical than before, though it is still tiring. FASTag is needed on the expressway."),
      h3("Kanwar Yatra and long weekends"),
      p("During Sawan, usually July or August, the Meerut–Haridwar side sees diversions for Kanwariyas. On summer long weekends the same road jams for hours. The driver picks the route on the morning, so keep the first day's plan flexible."),
    ],
  },
  {
    id: "choose-vehicle",
    h2: "Which Car Is Best for Char Dham Yatra from Delhi?",
    blocks: [
      p("Twelve days is a long time to sit. From Delhi you also have two highway legs, so comfort and boot space count more than on a short trip."),
      h3("Sedan or Ertiga from Delhi"),
      p("A Dzire or Etios suits a couple or three adults with two medium bags. An Ertiga or Carens takes a family of four or five and still has room for jackets and medicines. Ask about a roof carrier if everyone has a suitcase."),
      h3("Char Dham Yatra by Innova Crysta from Delhi"),
      p("The Innova Crysta is the usual pick for parents and grandparents. Captain or bench seats sit higher, getting in and out is easier and it holds its comfort on broken stretches after Uttarkashi and Guptkashi."),
      h3("Delhi to Char Dham by Tempo Traveller"),
      p("For 8 to 26 pilgrims, a Tempo Traveller from Delhi keeps everyone on one schedule. Choose a size with a few spare seats for luggage. Driver allowance for a Tempo Traveller is ₹500 per day. More on seating is in [Char Dham Yatra Tempo Traveller](/char-dham-yatra-tempo-traveller)."),
      h3("Force Urbania and 27 seater mini coach from Delhi"),
      p("The Urbania gives individual seats and a quieter cabin for groups that want comfort. A 27 seater mini coach suits temple committees and large families, with a lower cost per head, but hill parking and some narrow sections are harder for bigger vehicles. Both are quoted for your dates."),
    ],
  },
  {
    id: "fare",
    h2: "Delhi to Char Dham Taxi Fare: How the Bill Is Worked Out",
    blocks: [
      p(`The estimates on this page take the approximate circuit of ${LO.toLocaleString("en-IN")} to ${HI.toLocaleString("en-IN")} km and multiply it by the per-km rate, with the Char Dham hill surcharge applied. Your final bill follows the actual kilometres driven.`),
      table(["Trip from Delhi", "Days", "Approx. km", "Sedan km charge", "Innova Crysta km charge"], [["Full Char Dham", "10–12", "1,800–2,100", range(RATE.sedan), range(RATE.crysta)], ["Do Dham (Kedarnath + Badrinath)", "7–8", "1,200–1,300", fareRange(KM.delhiDoDham[0], KM.delhiDoDham[1], RATE.sedan), fareRange(KM.delhiDoDham[0], KM.delhiDoDham[1], RATE.crysta)]], "Km charge only. Driver allowance, tolls, parking, state tax and GST are extra."),
      h3("Charges beyond the per-km rate"),
      ul("Driver allowance for each day, including halt days", "Expressway and highway toll, parking at Sonprayag and temple towns", "Uttarakhand state entry tax for a Delhi-registered vehicle", "GST as applicable", "Hotels, food, pony, palki, helicopter and darshan tickets"),
      h3("Hidden charges to check before you pay"),
      ul("A minimum number of km per day that is billed even if the car stands", "Night charges for late arrival or early start", "Separate charge for the hill section or for air conditioning", "Refund rules if a landslide or government order stops the yatra", "Whether the quoted vehicle is a commercial taxi that can get a trip card"),
      p("Compare the method, not only the headline figure. A low per-day price with many extras can cost more than a clear per-km quote. See our [Char Dham taxi fare](/char-dham-yatra-taxi-fare) guide."),
    ],
  },
  {
    id: "package",
    h2: "Char Dham Package from Delhi by Taxi or Only the Cab?",
    blocks: [
      p("A package usually bundles the vehicle with hotels and sometimes meals. A cab-only booking gives you the car and driver and leaves stays to you."),
      table(["", "Cab only", "Package with stays"], [["Price", "Per km plus extras", "Per person or per group"], ["Hotels", "You choose and book", "Arranged by operator"], ["Flexibility", "Change halts easily", "Fixed plan"], ["Best for", "Travellers with dharamshala or family contacts", "First-timers who want one booking"]]),
      p("In May and June, rooms near Guptkashi, Sonprayag and Badrinath run out well before cars do. If you take only the cab, book those three nights first."),
    ],
  },
  {
    id: "do-dham",
    h2: "Do Dham and Single Dham Trips from Delhi",
    blocks: [
      p("Not everyone can take twelve days. Kedarnath and Badrinath together need about seven to eight days from Delhi, and Yamunotri with Gangotri can be done in about the same time."),
      ul("**Delhi to Kedarnath and Badrinath:** the most requested short plan; [Delhi to Kedarnath taxi](/delhi-to-kedarnath-taxi) and [Delhi to Badrinath taxi](/delhi-to-badrinath-taxi).", "**Delhi to Yamunotri:** [Yamunotri taxi from Delhi](/delhi-to-yamunotri-taxi).", "**Delhi to Gangotri:** [Gangotri taxi from Delhi](/delhi-to-gangotri-taxi)."),
      p("If you would rather skip the highway days, take a morning train to Haridwar and start there with our [Haridwar to Char Dham taxi](/haridwar-to-char-dham-yatra-taxi)."),
    ],
  },
  {
    id: "best-time",
    h2: "Best Time for Char Dham Yatra from Delhi and the 2027 Season",
    blocks: [
      p("The temples are closed in winter. The official 2027 opening dates have not been announced at the time of writing. Yamunotri and Gangotri traditionally open on Akshaya Tritiya, in early May 2027, while Kedarnath and Badrinath dates are declared separately. Confirm them before fixing leave."),
      table(["Month", "Conditions", "Advice from Delhi"], [["May", "Opening rush, cool hills, hot plains", "Book early; leave Delhi before the heat"], ["June", "Peak school-holiday crowd", "Keep one buffer day"], ["July–August", "Monsoon, landslides, Kanwar traffic", "Travel only with flexible dates"], ["September", "Clear and calm", "Good choice for elders"], ["October", "Cold nights, shorter days", "Carry heavy woollens"]]),
      h3("How to plan a Char Dham Yatra 2027 booking from Delhi"),
      ul("**Now:** decide all four Dhams or Do Dham, group size and vehicle.", "**When dates are announced:** fix your travel week and leave Delhi a day or two after the opening date so the first-day rush at Yamunotri has eased.", "**When registration opens:** register every pilgrim for Char Dham Yatra 2027 and keep the group ID ready.", "**Before May and June:** book rooms near Guptkashi, Sonprayag and Badrinath, and confirm the taxi with a written quote.", "**Prefer fewer crowds?** Plan for September or October 2027."),
      p("More detail: [best time for Char Dham Yatra](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "registration",
    h2: "Registration, Trip Card and What to Carry from Delhi",
    blocks: [
      p(`Register every pilgrim before leaving Delhi at **${FACT.registration}** or on the Tourist Care Uttarakhand app. Offline counters open during the season in Uttarakhand, but queues in May and June are long.`),
      p(`The taxi needs a trip card from the Green Card portal (**${FACT.greencard}**), which asks for your registration details, so send us the group ID. For Kedarnath helicopter tickets use only **${FACT.heli}**. The yatra helpline is ${FACT.helpline}.`),
      h3("Packing list for a Delhi departure"),
      ul("Cotton clothes for the plains and thermals, fleece and a jacket for the hills", "Waterproof jacket, poncho and shoes with good grip", "Prescription medicines for at least fourteen days", "Printed registration letters and original photo ID", "Power bank, torch, cash and a small daypack"),
    ],
  },
  {
    id: "health",
    h2: "Char Dham Yatra from Delhi for Senior Citizens",
    blocks: [
      p("Delhi sits at about 200 metres and all four shrines are above 3,000 metres. Going up too fast causes trouble, which is why a gentle first two days matter."),
      ul("**See a doctor first** if anyone has heart, lung, sugar or blood pressure problems.", "**Prefer the 12 day plan** over a squeezed 10 day one.", "**Use pony, palki or helicopter** without feeling shy about it.", "**Stop the trek** for chest pain, breathlessness at rest, confusion or severe headache.", "**Keep medicines in the cabin,** with water and light snacks."),
    ],
  },
  {
    id: "mistakes",
    h2: "Common Mistakes Delhi Pilgrims Make",
    blocks: [
      ul("Planning to reach Barkot after leaving Delhi late in the morning", "Booking a return flight or important work for the evening of the last day", "Fixing the taxi before checking Kedarnath helicopter availability", "Packing big hard suitcases that do not fit the boot", "Forgetting that mobile signal and ATMs are unreliable in the hills", "Paying an advance without a written quote"),
    ],
  },
  {
    id: "book",
    h2: "How to Book a Char Dham Taxi from Delhi",
    blocks: [
      { t: "ol", items: ["Send travel dates, pickup address, number of pilgrims, ages and bags.", "Choose all four Dhams, Do Dham or a single shrine.", "Receive a written quote with vehicle, per-km rate, estimated km and all extras.", "Pay the advance shown in the quote.", "Register all pilgrims and share the group ID.", "Get driver and vehicle details before departure."] },
      p("Go India Cab works from WZ-69, First Floor, Todapur, New Delhi 110012, so Delhi travellers can speak to us about pickup timing and vehicle choice. Read the [Terms & Conditions](/terms-conditions), including cancellation and road-closure rules, before paying."),
    ],
  },
]

export const FAQS = [
  { question: "Can I book a Delhi to Char Dham taxi for 2027 now?", answer: "You can send an enquiry with tentative dates. The dates are confirmed after the official 2027 opening dates are announced." },
  { question: "What is the best time for Char Dham Yatra 2027?", answer: "May to mid-June is the busiest and popular season. September to October is calmer with clear skies. July and August carry monsoon and landslide risk." },
  { question: "When will Char Dham Yatra 2027 registration open?", answer: "The date has not been announced yet. Watch the official Uttarakhand Tourism portal and register before you travel." },
  { question: "What is the Delhi to Char Dham taxi fare?", answer: `For about ${LO.toLocaleString("en-IN")}–${HI.toLocaleString("en-IN")} km, the km charge is roughly ${range(RATE.sedan)} in a sedan, ${range(RATE.ertiga)} in an Ertiga and ${range(RATE.crysta)} in an Innova Crysta. Driver allowance, tolls, parking, state tax and GST are extra.` },
  { question: "How many days does the Char Dham Yatra take from Delhi by car?", answer: "Plan 12 days for a comfortable trip. Ten days is possible for fit travellers but leaves little room for weather." },
  { question: "How far is Char Dham from Delhi by road?", answer: "A full Delhi to Char Dham and back circuit is about 1,800–2,100 km of driving, not counting the treks to Yamunotri and Kedarnath." },
  { question: "What time should we leave Delhi?", answer: "For a night halt in Haridwar, Rishikesh or Dehradun, leaving by 8–9 am is fine. To reach Barkot on day one, leave by 4–5 am." },
  { question: "Can you pick us up from Noida, Gurgaon or Ghaziabad?", answer: "Yes. We pick up and drop anywhere in Delhi NCR, and the km from your address are included in the quote." },
  { question: "Is the Delhi–Dehradun Expressway useful for the Char Dham Yatra?", answer: "Yes, especially for Yamunotri. It cuts Delhi to Dehradun to about 2.5–3 hours, and Barkot is about 135 km further via Mussoorie." },
  { question: "Which vehicle is best for senior citizens?", answer: "An Innova Crysta for up to six, or a Tempo Traveller or Urbania for a larger group, with a relaxed 12 day plan." },
  { question: "Can I book a Tempo Traveller or Urbania from Delhi?", answer: "Yes. Tempo Travellers from 9 to 26 seats have per-km estimates on this page; Urbania is quoted for your dates." },
  { question: "Is a 27 seater mini bus available from Delhi?", answer: "You can request a 27 seater mini coach for a large group. Availability and fare are confirmed for your dates." },
  { question: "Does the taxi go to Kedarnath temple?", answer: "No. It goes towards Sonprayag, followed by a shuttle to Gaurikund and a trek of about 16 km, or a helicopter from Phata, Sersi or Guptkashi." },
  { question: "Is registration needed for Delhi pilgrims?", answer: "Yes. Every pilgrim from any state must register before the yatra." },
  { question: "When will the Char Dham Yatra 2027 start?", answer: "Official dates have not been announced yet. It normally begins around Akshaya Tritiya, in early May." },
  { question: "Are hotels included in the Delhi to Char Dham cab fare?", answer: "No. The per-km fare covers the vehicle with driver. Ask us about stays separately." },
  { question: "Can we drop some family members at Haridwar on the way back?", answer: "Yes, tell us while booking so the driver plans it and the quote reflects the km." },
  { question: "Can we go from Delhi to Haridwar by train and take the taxi from there?", answer: "Yes. It saves highway time and per-km charges for the Delhi legs. Use our Haridwar to Char Dham taxi option." },
  { question: "What happens if the road is closed?", answer: "The driver follows police and district instructions and waits or reroutes. Extra days and km are billed as per your written terms, so read them first." },
]
