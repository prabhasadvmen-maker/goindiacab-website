// Content for /char-dham-yatra-taxi-service-from-surat. Written separately from the other city pages:
// business-owner leave, South Gujarat catchment, rail or air choices and a 13 day programme.
// {{...}} tokens add the live Char Dham fare-zone surcharge. Distances and times are approximate.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

const [LO, HI] = KM.haridwarCircuit
const amount = (rate: number, km: readonly number[] = KM.haridwarCircuit) => fareRange(km[0], km[1], rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Surat", to: "On the northbound train", km: "rail", time: "a day or so", night: "Train", text: "Shut the shop, hand over the keys and board with the family. Flyers skip this day and land at Dehradun on Day 2." },
  { day: "Day 2", from: "Train or flight", to: "Haridwar", km: "station or airport transfer", time: "as per arrival", night: "Haridwar", text: "Meet your driver, settle into the hotel and give the whole evening to the Ganga." },
  { day: "Day 3", from: "Haridwar", to: "Barkot", km: "about 210 km", time: "7–8 h", night: "Barkot", text: "The road leaves the heat behind. Buy dry fruit and a walking stick before the climb if you have not already." },
  { day: "Day 4", from: "Barkot", to: "Yamunotri, then Barkot", km: "around 90 km driving with a 6 km climb", time: "dawn to evening", night: "Barkot", text: "The first test of legs and lungs. Travel light and let the slowest person set the speed." },
  { day: "Day 5", from: "Barkot", to: "Uttarkashi", km: "80–100 km", time: "4 h", night: "Uttarkashi", text: "Deliberately short, so aches can settle. Stroll to the river before dinner." },
  { day: "Day 6", from: "Uttarkashi", to: "Gangotri, then Uttarkashi", km: "about 200 km", time: "9 h", night: "Uttarkashi", text: "Bhagirathi gorge, Gangnani springs, the Harsil orchards and the temple of Ganga." },
  { day: "Day 7", from: "Uttarkashi", to: "Guptkashi", km: "200–220 km", time: "9 h", night: "Guptkashi", text: "Pack breakfast the night before; this is the day with the most hours in the seat." },
  { day: "Day 8", from: "Guptkashi", to: "Kedarnath", km: "30 km by road, then shuttle and 16 km climb", time: "most of the day", night: "Kedarnath", text: "A pre-dawn exit matters more today than any other." },
  { day: "Day 9", from: "Kedarnath", to: "Guptkashi", km: "walk down and 30 km", time: "7 h", night: "Guptkashi", text: "Back to a bathroom with hot water, which will feel like a blessing of its own." },
  { day: "Day 10", from: "Guptkashi", to: "Badrinath", km: "about 195 km", time: "9 h", night: "Badrinath", text: "Joshimath and the last steep rise. Darshan in the evening if the line is moving." },
  { day: "Day 11", from: "Badrinath", to: "Rudraprayag", km: "about 160 km", time: "7 h", night: "Rudraprayag", text: "Snan, offerings and Mana in the morning, then downhill." },
  { day: "Day 12", from: "Rudraprayag", to: "Rishikesh or Haridwar", km: "140–165 km", time: "5–6 h", night: "Haridwar", text: "An easy finish with time for prasad shopping." },
  { day: "Day 13", from: "Haridwar", to: "Surat", km: "station or airport drop", time: "onward by rail or air", night: "Home", text: "Board for home with Gangajal packed upright." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "tapi",
    h2: "From the Banks of the Tapi to the Roof of Garhwal",
    blocks: [
      p("Surat is a city that works hard and rarely stops. Textile markets, diamond polishing units and family shops run on long hours, and a fortnight away needs real planning. That is exactly why a **Char Dham Yatra from Surat** is often talked about for several seasons before it finally happens, usually when the next generation is ready to hold the business."),
      p("When the time comes, the yatra is a change of world: from a warm, humid river city to snow above temple spires at Yamunotri, Gangotri, Kedarnath and Badrinath. You handle the long journey north by train or flight. We look after the hills, with a car and driver who remain with your family from the first climb to the last."),
      h3("What Surti families usually want to know"),
      ul("How few days can the yatra be done in without strain?", "Is there a train that goes straight to Haridwar?", "Will elders manage the climbs?", "What does the car cost, and what is extra?", "When should tickets be booked for 2027?"),
      h3("Where enquiries come from"),
      p("Adajan, Vesu, Varachha, Katargam, Piplod, Althan, Udhna, Rander, Pal and Mota Varachha, along with Navsari, Bardoli, Vyara, Bharuch, Ankleshwar, Valsad and Vapi."),
    ],
  },
  {
    id: "straight-train",
    h2: "Direct Trains from Surat to Haridwar",
    blocks: [
      p("Surat sits on the busy western line to north India, and a handful of trains go through to Haridwar without a change. Listed journey times range from about twenty one to twenty eight hours, depending on the service."),
      p("Not all of them run daily, and travel sites do not agree on departure times. Open IRCTC, search Surat to Haridwar for your exact date and choose from what is shown there."),
      h3("Choosing between trains"),
      ul("A morning arrival at Haridwar gives a full day to rest.", "Fewer halts matter less than a confirmed berth.", "AC coaches are worth it for anyone past sixty.", "Check the boarding station; some services may use Udhna or another nearby halt.", "Book the return train in the same sitting."),
      h3("If direct berths are gone"),
      p("Travel to Delhi, where trains from Surat are plentiful, and continue by rail or road to Haridwar. Our [Delhi pickup service](/delhi-to-char-dham-yatra-taxi) can take over right at the station."),
    ],
  },
  {
    id: "by-air",
    h2: "Flying from Surat",
    blocks: [
      p("For owners who can only spare ten days, flying is the answer. Plan on a connecting flight from Surat to Dehradun; with the transfer, about six hours is typical of current listings, though schedules move often. Ahmedabad and Mumbai airports widen the choice for those willing to drive or take a train to reach them."),
      table(["Route", "Rough duration", "Good for"], [["Direct train to Haridwar", "21–28 hours", "Value and comfort in AC berths"], ["Flight with a connection to Dehradun", "About 6 hours", "Short leave"], ["Train or flight to Delhi, then car", "Varies", "When other seats are sold out"], ["Own vehicle from South Gujarat", "Three days or more each way", "Rarely worth the fatigue"]], "Indicative only."),
      p("From Jolly Grant airport, Haridwar is about forty kilometres. Flyers join the programme at Day 2 and can shorten the whole trip by two or three days."),
    ],
  },
  {
    id: "reception",
    h2: "Arrival and First Evening in Haridwar",
    blocks: [
      p("Before you leave Surat you will have the driver's name, phone number and vehicle details. Send your train number or flight number so timing can be followed."),
      { t: "ol", items: ["Count heads and bags before leaving the platform.", "Meet at the agreed gate.", "Tell the driver about any medical concern straight away.", "Check in, bathe and eat something light.", "Attend the aarti at Har Ki Pauri if everyone is up to it.", "Sleep early and keep the next morning's bag ready."] },
      p("Do not be tempted to drive into the hills on arrival. A tired family on a winding road at night has a poor start."),
    ],
  },
  {
    id: "programme",
    h2: "What Shapes the Thirteen Day Programme",
    blocks: [
      p("The programme follows the traditional west to east order and places a lighter day after the first climb. It aims to reach each shrine in the cooler, quieter hours."),
      h3("The two heavy days"),
      p("The Uttarkashi to Guptkashi transfer and the Kedarnath ascent sit close together. Plan them honestly: eat early, carry snacks and do not add sightseeing to either."),
      h3("The soft days"),
      p("Barkot to Uttarkashi and Rudraprayag to Haridwar are gentle. They are the right days for laundry, phone calls home and anyone who needs to recover."),
      h3("Can it be done faster?"),
      p("Ten or eleven days is possible with a flight and a fit group. We would not suggest it where there are children or grandparents, because a single road closure then upsets everything."),
    ],
  },
  {
    id: "money",
    h2: "Working Out the Yatra Cost from Surat",
    blocks: [
      p("Surtis like the numbers clear before agreeing, and rightly so. Here is the car portion, calculated on kilometres."),
      table(["Vehicle", "Rate", "From Haridwar", "From Delhi"], [["Sedan", `₹${T.rate(RATE.sedan)}/km`, amount(RATE.sedan), amount(RATE.sedan, KM.delhiCircuit)], ["Ertiga", `₹${T.rate(RATE.ertiga)}/km`, amount(RATE.ertiga), amount(RATE.ertiga, KM.delhiCircuit)], ["Innova Crysta", `₹${T.rate(RATE.crysta)}/km`, amount(RATE.crysta), amount(RATE.crysta, KM.delhiCircuit)], ["Traveller, 12", `₹${T.rate(RATE.tempo12)}/km`, amount(RATE.tempo12), amount(RATE.tempo12, KM.delhiCircuit)], ["Traveller, 16", `₹${T.rate(RATE.tempo16)}/km`, amount(RATE.tempo16), amount(RATE.tempo16, KM.delhiCircuit)]], "Kilometre charges with the Char Dham surcharge; an estimate, not a final bill."),
      h3("Add these to your sheet"),
      ul("Rail or air tickets for every traveller, both ways", "Driver's daily allowance", "Tolls, parking, state tax and GST", "Twelve nights of rooms, or eleven if the last night is on the train", "Meals and bottled water", "Pony, doli, porter or helicopter", "Temple offerings and a reserve for delays"),
      h3("Per head thinking"),
      p("A couple in a sedan pays the most per person. Six adults in a Crysta, or twelve in a Traveller, bring the road cost per head down sharply. Many Surat families therefore travel with a brother's or partner's household."),
    ],
  },
  {
    id: "car-types",
    h2: "Which Car Suits Your Household?",
    blocks: [
      h3("Sedan"),
      p("For two or three adults with modest bags. Economical and easy on the mountain bends, but low seated."),
      h3("Ertiga or Carens"),
      p("A sensible choice for a family of four or five. Put soft bags on the carrier and keep the last row for the young."),
      h3("Innova Crysta"),
      p("The favourite for parents, thanks to the higher seat and better support over long hours. Read about the [Crysta for this yatra](/char-dham-yatra-innova-crysta-taxi)."),
      h3("Tempo Traveller and larger"),
      p("Joint families, caste samaj groups and friends from the same market often book a [Tempo Traveller](/char-dham-yatra-tempo-traveller), which ranges from 9 to 26 seats. Force Urbania and a 27 seat mini coach are quoted when required and should be reserved well ahead."),
    ],
  },
  {
    id: "vacation",
    h2: "Summer Holiday or Diwali Vacation?",
    blocks: [
      p("This is the single most important point for Surat. The city's long break comes at **Diwali**, when units close for weeks. Unfortunately the Char Dham temples also close around then, and by the time the holiday begins the season is ending or over."),
      table(["When Surat is free", "State of the yatra", "Verdict"], [["Summer school vacation, May", "Open and crowded", "Very suitable if booked early"], ["Early June", "Peak rush", "Workable"], ["Shravan and monsoon", "Landslide risk", "Avoid"], ["Just before Diwali", "Cold, some shrines closing", "Check closing dates carefully"], ["After Diwali", "Temples shut", "Not possible"]]),
      p("So plan for May, or take separate leave in September. Our page on the [right time for the yatra](/best-time-for-char-dham-yatra) compares the months."),
    ],
  },
  {
    id: "opening-2027",
    h2: "Char Dham 2027: Dates Still to Come",
    blocks: [
      p("No official opening date for 2027 has been declared yet. By long custom, Yamunotri and Gangotri open on Akshaya Tritiya, while the dates for Kedarnath and Badrinath are announced separately in the months before."),
      p("Akshaya Tritiya is also a big buying day for gold and a popular wedding date. Jewellers and families with functions may prefer a departure from the third week of May."),
      ul("Block leave provisionally for late May or September.", "Watch the official announcements from February.", "Open the IRCTC booking calendar for your week.", "Pay non-refundable amounts only after dates are public."),
    ],
  },
  {
    id: "yamuna-first",
    h2: "Yamunotri: Begin Gently",
    blocks: [
      p("Surtis honour Tapi Mata at home; on this yatra the first mother river is Yamuna. Her temple is reached by a climb of around six kilometres from Janki Chatti."),
      p("Wear gripped shoes, not market chappals. Carry a thin raincoat and a small bottle. The warm kund near the shrine is a welcome sight, and prasad cooked in it is carried home. See the [route to Yamunotri](/yamunotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "ganga-second",
    h2: "Gangotri: The Easiest Darshan",
    blocks: [
      p("No climb is required here. The car parks a short walk from the white temple, and even a hesitant walker can reach it."),
      p("Fill Gangajal in a container that seals tightly, since it will travel more than a thousand kilometres home. More about [the drive to Gangotri](/gangotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "kedar-third",
    h2: "Kedarnath: Prepare Before You Leave Surat",
    blocks: [
      p("A city on a flat plain gives the legs little practice. Start preparing two or three months before departure."),
      { t: "ol", items: ["Get a doctor's opinion first.", "Walk daily, lengthening the distance week by week.", "Use stairs in your building instead of the lift.", "Practise in the shoes you will wear.", "Decide in advance who will take a pony or doli."] },
      p(`The road ends at Sonprayag, a shuttle continues to Gaurikund and the climb is about sixteen kilometres. Helicopter seats are sold only on ${FACT.heli}. Read [the Kedarnath approach](/kedarnath-yatra-taxi-service).`),
    ],
  },
  {
    id: "badri-fourth",
    h2: "Badrinath: A Fitting Close",
    blocks: [
      p("The road runs right into Badrinath. Bathe at Tapt Kund, join the darshan line and look up at Neelkanth when the clouds clear."),
      p("Families performing shraddh do so at Brahma Kapal. Discuss the details with your own maharaj before leaving so you are not negotiating them on the spot. Mana village and Vyas Gufa lie a few minutes further. See [travel to Badrinath](/badrinath-yatra-taxi-service)."),
    ],
  },
  {
    id: "surti-food",
    h2: "A Surti Stomach in the Mountains",
    blocks: [
      p("There will be no locho for breakfast and no undhiyu at dinner. The hills offer roti, rice, dal, potato and seasonal greens, which is wholesome if unexciting."),
      ul("Pack khari biscuits, sev, chevdo and dry mithai that will keep.", "Carry your own tea masala.", "A small stock of khakhra covers a missed meal.", "Ask for less chilli when ordering.", "Jain meals need advance requests and cannot be guaranteed."),
      p("Avoid carrying perishable sweets on the train in May; the heat spoils them before you reach the hills."),
    ],
  },
  {
    id: "weather-wear",
    h2: "Dressing for a Climate Surat Never Has",
    blocks: [
      p("Surat is warm and sticky most of the year. Kedarnath can be near freezing at night in the middle of May. Do not judge what to pack from the weather at your window."),
      table(["Layer", "Suggestion"], [["Base", "Thermal top and bottom"], ["Middle", "Fleece or thick sweater"], ["Outer", "Windproof and water resistant jacket"], ["Head and hands", "Woollen cap and gloves"], ["Feet", "Wool socks with firm shoes"], ["Rain", "Poncho that covers the bag too"]]),
      p("Borrowing from relatives who have done the yatra is a perfectly good plan."),
    ],
  },
  {
    id: "wellbeing",
    h2: "Staying Well from Sea Level to High Altitude",
    blocks: [
      p("Surat is practically at sea level. The body needs time to cope with thin air, and some people feel it sharply at Kedarnath and Badrinath."),
      ul("Long hours of sitting at work make a health check important, even for the middle aged.", "Carry medicines for pressure, sugar, thyroid or asthma in hand luggage.", "Drink warm water regularly.", "Do not climb on a heavy stomach or after a sleepless night.", "Report chest pain, giddiness or unusual breathlessness at once."),
    ],
  },
  {
    id: "seniors-surat",
    h2: "Sending or Taking the Elders",
    blocks: [
      p("Often the business cannot spare both generations together, so parents travel with relatives while the children manage from home."),
      ul("Choose travel companions they are comfortable with.", "Give the driver one contact number in Surat.", "Book rooms near parking with few steps.", "Keep a doli or pony budget they can use without asking.", "Expect patchy signal and agree on one message a day."),
      p("A parent with recent hospital treatment should not go without written medical advice."),
    ],
  },
  {
    id: "register-surat",
    h2: "Yatra Registration from South Gujarat",
    blocks: [
      p(`Registration is compulsory and is done per pilgrim on **${FACT.registration}** or the Tourist Care Uttarakhand app. The window for 2027 has not been announced. The yatra helpline is ${FACT.helpline}.`),
      { t: "ol", items: ["Gather ID copies for the whole group.", "Use a mobile number that travels with you.", "Enter the dates from your own programme.", "Print the confirmations and keep a set per family.", "Send us the group ID."] },
      p(`A separate trip card for the car is issued on **${FACT.greencard}**.`),
    ],
  },
  {
    id: "samaj",
    h2: "Organising a Samaj or Market Friends Group",
    blocks: [
      p("Surat's community bonds are strong, and group yatras come together quickly. They stay happy when the rules are agreed early."),
      ul("Appoint one treasurer and one timekeeper.", "Collect advances before booking train tickets.", "Match vehicle size to people plus luggage, not people alone.", "Agree the daily start time and respect it.", "Decide what happens if someone cancels.", "Keep medical details of every member in one folder."),
      p("A group of more than twenty six will need two vehicles or a coach. Both drivers should follow the same halts."),
    ],
  },
  {
    id: "operator",
    h2: "Tour Operator Package or Private Car?",
    blocks: [
      p("Plenty of organisers in Surat run Char Dham batches with a Gujarati cook. Operator listings for 2026 have shown per person prices in the region of forty thousand rupees and above, though what is included differs widely and 2027 prices are not yet known."),
      table(["Question to ask", "Why it matters"], [["Are train or air tickets included?", "Often they are not"], ["How many share a room?", "Changes comfort and price"], ["Which vehicle and how full?", "A packed coach tires elders"], ["Is Kedarnath pony or helicopter included?", "Usually extra"], ["What happens if a road closes?", "Extra nights can be charged"]]),
      p("Our offer is narrower: the car and driver. You keep control of rooms, meals and tickets."),
    ],
  },
  {
    id: "carry",
    h2: "Documents, Cash and Digital Payments",
    blocks: [
      p("A city that runs on UPI should remember that the mountains often do not. Network fails in gorges and during power cuts."),
      ul("Carry adequate cash in smaller notes.", "Split money and cards between two adults.", "Keep printed tickets and hotel addresses.", "Save the driver's number on every phone.", "Carry a power bank for each couple."),
    ],
  },
  {
    id: "setbacks",
    h2: "Weather, Queues and Missed Trains",
    blocks: [
      p("Rain, landslides and police holds are part of hill travel. A driver who refuses to push on after dark is protecting your family."),
      p("Keep at least a few spare hours, ideally a spare day, before the return train. Ask about cancellation and date change terms before you pay, and check the railway refund rules when you book."),
    ],
  },
  {
    id: "home-again",
    h2: "After the Yatra: Prasad and Thanksgiving",
    blocks: [
      p("Many Surti families finish with a Satyanarayan katha or a meal for relatives. Buy dry prasad that will survive the train, pack Gangajal upright and label what came from each shrine. A short list of the dates of each darshan, written on the train home, becomes a treasured family record."),
    ],
  },
  {
    id: "handover-business",
    h2: "Leaving the Business for Two Weeks",
    blocks: [
      p("Owners who travel should settle work before boarding. Name one person who can sign, pay and decide while you are away, finish large payments in advance and tell regular customers the dates. In the hills you may be out of network for hours at a time, so nothing urgent should depend on reaching you."),
      ul("Share your itinerary with the manager and one relative.", "Agree a fixed evening window for calls.", "Keep bank approvals that need your phone to a minimum.", "Return to Surat a day before the shop needs you, not on the same morning."),
    ],
  },
  {
    id: "book-surat",
    h2: "Booking Your Car from Surat",
    blocks: [
      { t: "ol", items: ["WhatsApp the month, number of people, ages and whether you travel by train or air.", "Receive a written quote with vehicle, rate, expected kilometres and extras.", "Reserve tickets once temple dates are declared.", "Pay the advance mentioned in the quote.", "Register all pilgrims.", "Receive the driver and vehicle details before you leave."] },
      p("Go India Cab operates from WZ-69, First Floor, Todapur, New Delhi 110012. See the [Terms & Conditions](/terms-conditions) and the [overview of the whole yatra](/char-dham-yatra-taxi-service)."),
    ],
  },
]

export const FAQS = [
  { question: "Is there a direct train from Surat to Haridwar?", answer: "Yes, a few trains run through, taking roughly 21 to 28 hours. Check days and seats on IRCTC." },
  { question: "How many days should a Surat family keep?", answer: "About 13 days by train, or around 10 to 11 with flights." },
  { question: "What would a Crysta cost from Haridwar?", answer: `The kilometre charge is about ${amount(RATE.crysta)}, with allowance, tolls, parking and taxes extra.` },
  { question: "Can we go during Diwali vacation?", answer: "Usually not, because the temples close around that time. Plan for May or September." },
  { question: "Is there a direct flight to Dehradun?", answer: "Plan on a connection unless your booking site shows a direct service." },
  { question: "Do you provide the car in Surat?", answer: "No. It meets you at Haridwar, Dehradun or Delhi." },
  { question: "Can families from Navsari, Bharuch or Valsad book?", answer: "Yes. Board where your train halts and give us the arrival time." },
  { question: "When will 2027 opening dates be known?", answer: "They are announced in the months before the season; none are official yet." },
  { question: "Are Gujarati meals available?", answer: "Only occasionally. Carry dry food." },
  { question: "Is Kedarnath manageable for someone with a desk job?", answer: "Often yes with preparation and medical clearance, and ponies or dolis are available." },
  { question: "Are rooms included in your fare?", answer: "No, the fare is for vehicle and driver." },
  { question: "Is registration needed for everyone?", answer: "Yes, each pilgrim registers." },
  { question: "Can two families share one Traveller?", answer: "Yes, and it usually lowers the cost per person." },
  { question: "What if the return train is missed?", answer: "Rebook from Haridwar or travel through Delhi. A spare day avoids this." },
]
