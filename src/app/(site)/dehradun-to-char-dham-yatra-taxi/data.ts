// Content for /dehradun-to-char-dham-yatra-taxi.
// Rates are the site's approved per-km rates; {{...}} tokens add the live Char Dham fare-zone surcharge.
// Distances and driving times are approximate road figures.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

const [LO, HI] = KM.dehradunCircuit
const range = (rate: number) => fareRange(LO, HI, rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Dehradun", to: "Barkot", km: "about 135–140 km", time: "4.5–5 h", night: "Barkot", text: "Pickup at Jolly Grant airport, the railway station, ISBT or your hotel. The car climbs through Mussoorie, passes Kempty Falls and drops into the Yamuna valley by Naugaon. It is the shortest first day of any common starting city, so there is time for lunch on the way and an early night." },
  { day: "Day 2", from: "Barkot", to: "Yamunotri and back", km: "about 90 km by road, plus trek", time: "full day", night: "Barkot", text: "Leave before sunrise for Janki Chatti, where the road ends. Walk about 6 km to the temple, or hire a pony or palki at the fixed counters. Carry a light jacket and water, and agree a meeting time with the driver." },
  { day: "Day 3", from: "Barkot", to: "Uttarkashi", km: "about 80–100 km", time: "4 h", night: "Uttarkashi", text: "A relaxed drive across to the Bhagirathi valley. Reach by early afternoon, visit the Kashi Vishwanath temple and keep the evening for rest." },
  { day: "Day 4", from: "Uttarkashi", to: "Gangotri and back", km: "about 200 km", time: "full day", night: "Uttarkashi", text: "Past Gangnani and the apple country of Harsil to Gangotri. The temple is close to the parking. Start back after darshan so that most of the return is in daylight." },
  { day: "Day 5", from: "Uttarkashi", to: "Guptkashi / Sitapur", km: "about 200–220 km", time: "8–10 h", night: "Guptkashi or Sitapur", text: "The big transfer day to the Mandakini valley. Ask for an early breakfast, keep snacks in the cabin and expect slow stretches and traffic gates." },
  { day: "Day 6", from: "Sonprayag", to: "Kedarnath", km: "5 km shuttle + about 16 km trek", time: "7–10 h trek", night: "Kedarnath", text: "Shuttles take pilgrims from Sonprayag to Gaurikund, and the trek starts there. Pilgrims with helicopter tickets board at Phata, Sersi or Guptkashi. Carry only what you need for one night." },
  { day: "Day 7", from: "Kedarnath", to: "Guptkashi", km: "trek down + about 30 km", time: "6–8 h", night: "Guptkashi", text: "Darshan in the morning and then the descent. The driver waits at the agreed point near Sonprayag and takes you to your room." },
  { day: "Day 8", from: "Guptkashi", to: "Badrinath", km: "about 190–200 km", time: "8–9 h", night: "Badrinath", text: "Drive via Chopta or Rudraprayag to Joshimath and follow the Alaknanda up to Badrinath. Evening darshan is often possible after check-in." },
  { day: "Day 9", from: "Badrinath", to: "Rudraprayag / Srinagar", km: "about 160–190 km", time: "7 h", night: "Rudraprayag or Srinagar", text: "Morning darshan after a dip at Tapt Kund, a visit to Mana village and then the long way down past the confluences." },
  { day: "Day 10", from: "Rudraprayag", to: "Dehradun / Jolly Grant", km: "about 160–190 km", time: "6–7 h", night: "Home or Dehradun", text: "Pass Devprayag and Rishikesh to the airport, the station or your hotel. Choose an evening flight, or keep the next morning for travel so a road delay does not cost you a ticket." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "airport-pickup",
    h2: "Jolly Grant Airport to Char Dham Taxi: Pickup in Dehradun",
    blocks: [
      p("Dehradun is the closest big airport to the Char Dham. Flying in cuts out the long highway drive from the plains, which is why many pilgrims from Mumbai, Bengaluru, Hyderabad, Ahmedabad and abroad begin here. Jolly Grant airport is about 25 km from the city, on the Rishikesh side."),
      h3("Where the driver meets you"),
      ul("Jolly Grant airport arrivals, with your flight number shared in advance", "Dehradun railway station and ISBT", "Hotels around Rajpur Road, Clock Tower, Prem Nagar and the rest of the city", "Homes and guest houses anywhere in Dehradun or Mussoorie"),
      h3("Which flight should you book?"),
      p("Land by late morning and you can reach Barkot the same day. If you land in the afternoon, sleep in Dehradun or Mussoorie and start early next morning, because it is better not to drive the hill stretch after dark. Send us your ticket before booking the first hotel, so the night halts match your arrival."),
      h3("Delayed or cancelled flights"),
      p("Hill weather and fog in the plains can delay flights. Tell the driver as soon as the airline informs you. The first night can be moved to Dehradun and the plan adjusted, as long as later room bookings allow it."),
    ],
  },
  {
    id: "mussoorie-route",
    h2: "Dehradun to Barkot via Mussoorie: The Shortest Start to Yamunotri",
    blocks: [
      p("From Dehradun the road to the first Dham is direct. You skip the loop through the plains and are in the Yamuna valley by the first afternoon."),
      table(["Point", "Approx. km from Dehradun", "What to do"], [["Dehradun", "0", "Start early, fill the tank of your bag with water and snacks"], ["Mussoorie", "35", "Tea break; weekends can be crowded"], ["Kempty Falls", "50", "Short photo stop"], ["Naugaon", "125–130", "Last small town before Barkot"], ["Barkot", "135–140", "Night halt for Yamunotri"]], "Distances are approximate and depend on diversions."),
      p("If Mussoorie traffic is heavy, the driver may avoid the town centre. In heavy rain, another road can be chosen through Vikasnagar. Elders who get motion sickness should sit in front and take their medicine before the climb starts."),
    ],
  },
  {
    id: "choose-vehicle",
    h2: "Dehradun to Char Dham Cab: Choosing the Right Vehicle",
    blocks: [
      p("Pilgrims who fly in often carry airline suitcases that are harder to pack than soft bags. Count the suitcases before choosing the car."),
      h3("Sedan and Ertiga"),
      p("A sedan is enough for two or three people with two suitcases. An Ertiga or Carens seats a family of four or five, though the boot is small when all rows are used, so ask about a roof carrier."),
      h3("Innova Crysta from Dehradun"),
      p("For parents and grandparents the Innova Crysta is the comfortable choice. It is easy to get in and out of, handles rough patches well and has space for jackets, medicines and a folding walking stick."),
      h3("Tempo Traveller, Urbania and 27 seater"),
      p("Groups landing together can travel in one Tempo Traveller of 9 to 26 seats. Driver allowance for a Tempo Traveller is ₹500 per day. The Force Urbania offers individual seats and a quieter ride, and a 27 seater mini coach suits large families and temple groups. Urbania and mini coach are quoted for your dates."),
    ],
  },
  {
    id: "fare",
    h2: "Dehradun to Char Dham Taxi Fare and Charges",
    blocks: [
      p(`The estimates take a circuit of about ${LO.toLocaleString("en-IN")} to ${HI.toLocaleString("en-IN")} km from Dehradun and multiply it by the per-km rate with the Char Dham hill surcharge. The final bill follows the actual km.`),
      table(["Vehicle", "Rate per km", "Full circuit km charge"], [["Sedan", `₹${T.rate(RATE.sedan)}`, range(RATE.sedan)], ["Ertiga", `₹${T.rate(RATE.ertiga)}`, range(RATE.ertiga)], ["Innova Crysta", `₹${T.rate(RATE.crysta)}`, range(RATE.crysta)], ["Tempo Traveller 12 seater", `₹${T.rate(RATE.tempo12)}`, range(RATE.tempo12)]], "Km charge only."),
      h3("Extra charges to expect"),
      ul("Driver allowance for every day, including days the car waits during the Kedarnath trek", "Parking at Sonprayag, temple towns and the airport", "Tolls and entry fees", "GST as applicable", "State tax if the taxi is registered outside Uttarakhand", "Hotels, meals, pony, palki, helicopter and darshan tickets"),
      h3("How to compare two quotes"),
      ul("Check the estimated km, not only the rate", "Ask whether there is a minimum km per day", "See whether the airport drop is included", "Read what is refunded if a road is closed", "Make sure the vehicle is a commercial taxi that can get a trip card"),
      p("Our [Char Dham taxi fare](/char-dham-yatra-taxi-fare) guide explains the method in more detail."),
    ],
  },
  {
    id: "helicopter",
    h2: "Char Dham by Road or Helicopter from Dehradun?",
    blocks: [
      p("Helicopter packages for all four Dhams usually leave from the Sahastradhara helipad in Dehradun and take about five to six days. By road the same pilgrimage takes nine to ten days and costs far less."),
      table(["", "By road with taxi", "By helicopter package"], [["Days", "9–10", "About 5–6"], ["Walking", "Yamunotri and Kedarnath treks", "Much less"], ["Weather", "Delays on the road", "Flights can be held or cancelled"], ["Scenery", "Valleys and river confluences", "Aerial views"], ["Luggage", "Generous", "Strict weight limits"]]),
      p(`A middle path is to drive the yatra and fly only to Kedarnath from Phata, Sersi or Guptkashi. Book that ticket only on **${FACT.heli}**, and fix the taxi dates around it.`),
    ],
  },
  {
    id: "do-dham",
    h2: "Do Dham and Short Trips from Dehradun",
    blocks: [
      p("With five to seven days you can do Kedarnath and Badrinath, or Yamunotri and Gangotri, from Dehradun. The second pair suits people who prefer less trekking, since only Yamunotri needs a walk."),
      ul("**Kedarnath and Badrinath:** see [Kedarnath yatra taxi](/kedarnath-yatra-taxi-service) and [Badrinath yatra taxi](/badrinath-yatra-taxi-service).", "**Yamunotri and Gangotri:** see [Yamunotri yatra taxi](/yamunotri-yatra-taxi-service) and [Gangotri yatra taxi](/gangotri-yatra-taxi-service)."),
      p("Travellers coming by train may find Haridwar easier: compare our [Haridwar to Char Dham taxi](/haridwar-to-char-dham-yatra-taxi). Those driving from the capital can use the [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi); the expressway opened in April 2026 brings Delhi to Dehradun to about two and a half to three hours."),
    ],
  },
  {
    id: "best-time",
    h2: "Best Time for Char Dham Yatra from Dehradun and the 2027 Season",
    blocks: [
      p("The official 2027 opening dates have not been announced at the time of writing. The season traditionally starts around Akshaya Tritiya in early May and closes around Diwali and after. Check the official announcement before you buy flight tickets, or buy a fare you can change."),
      table(["When", "What to expect", "Flight tip"], [["May–June", "Busiest; cool in the hills", "Book flights and rooms early"], ["July–August", "Rain and landslides", "Keep two buffer days"], ["September–October", "Clear skies, fewer people", "Good value and calmer roads"], ["Early November", "Cold, temples closing", "Confirm each closing date"]]),
      h3("How to plan a Char Dham Yatra 2027 booking from Dehradun"),
      ul("**Now:** decide all four Dhams or Do Dham, group size and vehicle.", "**When dates are announced:** fix your travel week and buy flight tickets to Jolly Grant only after the dates are announced, or pick a changeable fare.", "**When registration opens:** register every pilgrim for Char Dham Yatra 2027 and keep the group ID ready.", "**Before May and June:** book rooms near Guptkashi, Sonprayag and Badrinath, and confirm the taxi with a written quote.", "**Prefer fewer crowds?** Plan for September or October 2027."),
      p("More detail: [best time for Char Dham Yatra](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "registration",
    h2: "Registration and Documents Before You Fly",
    blocks: [
      p(`Register every pilgrim online at **${FACT.registration}** or on the Tourist Care Uttarakhand app before you leave home. In 2026 the state also opened an offline counter at Vikasnagar in Dehradun district. The yatra helpline is ${FACT.helpline}.`),
      p(`The taxi needs a trip card from **${FACT.greencard}**, which uses your registration details. Send us the group ID in time.`),
      h3("What to pack in your flight bags"),
      ul("Thermals, fleece and a waterproof jacket; airport shops have little choice", "Shoes with grip that you have already walked in", "Medicines in cabin baggage, with prescriptions", "Original photo ID and printed registration letters", "Power bank in cabin baggage, torch and some cash"),
    ],
  },
  {
    id: "health",
    h2: "Tips for Senior Citizens and Families Flying to Dehradun",
    blocks: [
      p("A flight takes you from the plains to the hills in a couple of hours, and two days later you are above 3,000 metres. Give the body time."),
      ul("Get a medical check before booking if anyone has heart, lung, sugar or blood pressure trouble.", "Sleep the first night in Dehradun or Mussoorie if the flight was tiring.", "Use pony, palki or helicopter without hesitation.", "Stop walking for chest pain, breathlessness at rest, confusion or severe headache.", "Keep a buffer day between the last yatra day and the flight home."),
    ],
  },
  {
    id: "book",
    h2: "How to Book a Char Dham Taxi from Dehradun",
    blocks: [
      { t: "ol", items: ["Send travel dates, flight or train details, number of pilgrims, ages and bags.", "Choose all four Dhams or a shorter trip.", "Receive a written quote with vehicle, per-km rate, estimated km and extras.", "Pay the advance shown in the quote.", "Register all pilgrims and share the group ID.", "Get driver and vehicle details before you land."] },
      p("Go India Cab is run from WZ-69, First Floor, Todapur, New Delhi 110012. Cancellation and road-closure terms are in our [Terms & Conditions](/terms-conditions); read them before paying."),
    ],
  },
]

export const FAQS = [
  { question: "Can I book a Dehradun to Char Dham taxi for 2027 now?", answer: "You can send an enquiry with tentative dates. The dates are confirmed after the official 2027 opening dates are announced." },
  { question: "What is the best time for Char Dham Yatra 2027?", answer: "May to mid-June is the busiest and popular season. September to October is calmer with clear skies. July and August carry monsoon and landslide risk." },
  { question: "When will Char Dham Yatra 2027 registration open?", answer: "The date has not been announced yet. Watch the official Uttarakhand Tourism portal and register before you travel." },
  { question: "What is the Dehradun to Char Dham taxi fare?", answer: `For about ${LO.toLocaleString("en-IN")}–${HI.toLocaleString("en-IN")} km, the km charge is roughly ${range(RATE.sedan)} in a sedan, ${range(RATE.ertiga)} in an Ertiga and ${range(RATE.crysta)} in an Innova Crysta, before extras.` },
  { question: "How many days from Dehradun for all four Dhams?", answer: "Plan 10 days with one night at each base. Add a day or two in the monsoon or with elders." },
  { question: "What is the distance from Dehradun to Yamunotri?", answer: "Dehradun to Barkot via Mussoorie is about 135–140 km, Barkot to Janki Chatti about 45 km, followed by a walk of about 6 km." },
  { question: "Can we start straight from Jolly Grant airport?", answer: "Yes. If you land by late morning you can drive to Barkot the same day." },
  { question: "Can the trip end at Jolly Grant airport?", answer: "Yes. The airport is on the way back. Book an evening flight or keep a night in between." },
  { question: "Is the Mussoorie road safe for elders?", answer: "It is a well-used hill road with many bends. Travel in daylight, sit in front if prone to motion sickness and take short breaks." },
  { question: "Which car is best from Dehradun?", answer: "A sedan for up to three, an Innova Crysta for up to six with elders, and a Tempo Traveller or Urbania for larger groups." },
  { question: "Can I book a Tempo Traveller from Dehradun airport?", answer: "Yes, share the flight arrival time and number of bags while booking." },
  { question: "Is Urbania or a 27 seater mini coach available?", answer: "Both can be requested and are quoted for your dates." },
  { question: "Where does the Char Dham helicopter start in Dehradun?", answer: "Full circuit helicopter packages usually start from the Sahastradhara helipad." },
  { question: "Does the taxi go to Kedarnath?", answer: "No. It goes towards Sonprayag, then a shuttle runs to Gaurikund and the trek is about 16 km." },
  { question: "Do flyers from other states need registration?", answer: "Yes. Every pilgrim must register before the yatra." },
  { question: "When will Char Dham Yatra 2027 begin?", answer: "Official dates are not announced yet. It normally begins around Akshaya Tritiya in early May." },
  { question: "Are hotels included in the cab fare?", answer: "No. The per-km fare is for the vehicle with driver." },
  { question: "Should I pick Dehradun, Rishikesh or Haridwar?", answer: "Choose Dehradun if you are flying, Haridwar if you are coming by train, and Rishikesh if you are already staying there." },
]
