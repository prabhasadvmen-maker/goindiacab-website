// Content for /haridwar-to-char-dham-yatra-taxi.
// Rates are the site's approved per-km rates; {{...}} tokens add the live Char Dham fare-zone surcharge.
// Distances are approximate road figures and are written as ranges.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"

const [LO, HI] = KM.haridwarCircuit
const range = (rate: number) => fareRange(LO, HI, rate)
const perKm = (rate: number) => `₹${T.rate(rate)}/km`

export const fleetFor = (lo: number, hi: number) => {
  const range = (rate: number) => fareRange(lo, hi, rate)
  return [
  { name: "Sedan (Dzire / Etios)", seats: "4", best: "2–3 pilgrims, light bags", rate: perKm(RATE.sedan), trip: range(RATE.sedan), photo: "/vehicles/sedan.png" },
  { name: "Ertiga / Carens", seats: "6", best: "Family of 4–5", rate: perKm(RATE.ertiga), trip: range(RATE.ertiga), photo: "/vehicles/ertiga.png" },
  { name: "Innova Crysta", seats: "6–7", best: "Elders and comfort", rate: perKm(RATE.crysta), trip: range(RATE.crysta), photo: "/vehicles/innova-crysta-cab.png" },
  { name: "Tempo Traveller 9 seater", seats: "9", best: "Two small families", rate: perKm(RATE.tempo9), trip: range(RATE.tempo9) },
  { name: "Tempo Traveller 12 seater", seats: "12", best: "Group of 8–11", rate: perKm(RATE.tempo12), trip: range(RATE.tempo12) },
  { name: "Tempo Traveller 16 seater", seats: "16", best: "Group of 12–15", rate: perKm(RATE.tempo16), trip: range(RATE.tempo16) },
  { name: "Tempo Traveller 20 seater", seats: "20", best: "Group of 16–18", rate: perKm(RATE.tempo20), trip: range(RATE.tempo20) },
  { name: "Tempo Traveller 26 seater", seats: "26", best: "Large family group", rate: perKm(34), trip: range(34) },
  { name: "Force Urbania", seats: "12–17", best: "Premium group travel", rate: "On quote", trip: "On quote", photo: "/vehicles/force-urbania-group-van-crop.jpg" },
  { name: "27 seater Mini Coach", seats: "27", best: "Temple committees, big groups", rate: "On quote", trip: "On quote" },
  ]
}
export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Haridwar", to: "Barkot", km: "175–230 km", time: "6–8 h", night: "Barkot", text: "Leave Haridwar early, after a morning dip at Har Ki Pauri if you wish. The usual road runs through Dehradun and Mussoorie with a halt near Kempty Falls; the other goes by Rishikesh and Chamba. The driver chooses on the morning from road reports. Reach Barkot by afternoon and rest, because the next day has a climb." },
  { day: "Day 2", from: "Barkot", to: "Yamunotri and back", km: "about 90 km by road, plus trek", time: "full day", night: "Barkot", text: "Drive to Janki Chatti before sunrise traffic builds. From there the path to the Yamunotri temple is about 6 km each way, on foot, pony or palki. Bathe or wash at the hot spring, offer prasad cooked in Surya Kund if you like, and return to the car the same day." },
  { day: "Day 3", from: "Barkot", to: "Uttarkashi", km: "about 80–100 km", time: "4 h", night: "Uttarkashi", text: "A shorter day that lets tired legs recover. The road crosses from the Yamuna valley to the Bhagirathi valley. Visit the Kashi Vishwanath temple in Uttarkashi in the evening and keep warm clothes handy for tomorrow." },
  { day: "Day 4", from: "Uttarkashi", to: "Gangotri and back", km: "about 200 km", time: "full day", night: "Uttarkashi", text: "The road follows the Bhagirathi through Gangnani and the Harsil valley, one of the prettiest stretches of the yatra. The temple is a short walk from the parking. Collect Gangajal at the ghat and start back after darshan to avoid driving the hill road late." },
  { day: "Day 5", from: "Uttarkashi", to: "Guptkashi / Sitapur", km: "about 200–220 km", time: "8–10 h", night: "Guptkashi or Sitapur", text: "The longest transfer of the circuit. Start by 6 AM. The route passes Tehri side roads and follows the Mandakini valley. Stay as close to Sonprayag as your hotel booking allows, so the next morning starts gently." },
  { day: "Day 6", from: "Sonprayag", to: "Kedarnath", km: "5 km shuttle + about 16 km trek", time: "7–10 h trek", night: "Kedarnath", text: "Your cab drops you towards Sonprayag, where local shuttles run to Gaurikund. The trek is long and steep. Walk at your own pace, carry rain cover and warm layers, and hand heavy bags to the driver. Helicopter riders go from Phata, Sersi or Guptkashi instead." },
  { day: "Day 7", from: "Kedarnath", to: "Guptkashi", km: "trek down + about 30 km", time: "6–8 h", night: "Guptkashi", text: "Attend the early darshan if you can, then walk down. The driver waits at the agreed point near Sonprayag. A hot meal and an early night matter more than sightseeing today." },
  { day: "Day 8", from: "Guptkashi", to: "Badrinath", km: "about 190–200 km", time: "8–9 h", night: "Badrinath", text: "Drive by the Chopta road or through Rudraprayag, then on past Joshimath and Govindghat along the Alaknanda. The Narasimha temple at Joshimath is a meaningful halt. Evening darshan at Badrinath is often possible after arrival." },
  { day: "Day 9", from: "Badrinath", to: "Rudraprayag / Srinagar", km: "about 160–190 km", time: "7 h", night: "Rudraprayag or Srinagar", text: "Take a dip at Tapt Kund, have morning darshan and visit Mana, the village near the border with Vyas Gufa and Bhim Pul. Then begin the way down past the river confluences." },
  { day: "Day 10", from: "Rudraprayag", to: "Haridwar", km: "about 160 km", time: "5–6 h", night: "Home", text: "Stop at Devprayag, where the Alaknanda and Bhagirathi meet and the river takes the name Ganga. The drop is at Haridwar Junction, the bus stand, your hotel or, if asked in advance, Rishikesh or Dehradun airport." },
]

export const DHAMS = [
  { id: "yamunotri", name: "Yamunotri", deity: "Goddess Yamuna", height: FACT.altitude.yamunotri, access: "Road to Janki Chatti, then about 6 km on foot", tip: "Start early; the narrow path gets crowded by late morning.", href: "/yamunotri-yatra-taxi-service" },
  { id: "gangotri", name: "Gangotri", deity: "Goddess Ganga", height: FACT.altitude.gangotri, access: "Motorable almost to the temple", tip: "The easiest of the four for elders, though the altitude still needs care.", href: "/gangotri-yatra-taxi-service" },
  { id: "kedarnath", name: "Kedarnath", deity: "Lord Shiva", height: FACT.altitude.kedarnath, access: "Cab to Sonprayag, shuttle to Gaurikund, about 16 km trek", tip: "The hardest day. Get a health check first and keep a buffer day.", href: "/kedarnath-yatra-taxi-service" },
  { id: "badrinath", name: "Badrinath", deity: "Lord Vishnu", height: FACT.altitude.badrinath, access: "Motorable to the town", tip: "Cold mornings even in June; carry a jacket for the darshan queue.", href: "/badrinath-yatra-taxi-service" },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "choose-vehicle",
    h2: "Which Vehicle Is Best for Char Dham Yatra from Haridwar?",
    blocks: [
      p("Choose by the number of people, the age of the oldest traveller and the bags you carry, in that order. Hill days are long, so an empty seat or two is worth more here than on a plain highway."),
      h3("Char Dham yatra by car: sedan, Ertiga or Innova Crysta"),
      p("A sedan is the budget choice for two or three adults with small bags. An Ertiga or Carens gives a family of five room to breathe. The Innova Crysta is the most requested car for parents and grandparents because the seats are higher, the suspension is calmer on broken patches and there is space for blankets and medicines."),
      h3("Tempo Traveller from Haridwar for Char Dham: 9 to 26 seats"),
      p("A Tempo Traveller keeps a joint family or a group of friends in one vehicle, with one driver and one plan. It has pushback seats and more headroom than a car. Book a size with two or three spare seats, because luggage for ten days takes real space. See [Char Dham Yatra Tempo Traveller](/char-dham-yatra-tempo-traveller) for seating details."),
      h3("Force Urbania for Char Dham Yatra"),
      p("The Urbania is the premium van option, with individual seats and a quieter cabin. It suits travellers who want comfort on the long Uttarkashi to Guptkashi and Guptkashi to Badrinath days. Seat layouts differ between vehicles, so we confirm the exact layout and fare in your written quote."),
      h3("27 seater mini coach for large groups"),
      p("For temple committees, society groups and wedding-size families, a 27 seater mini coach costs less per head than several cars and keeps everyone together. Mini coaches face more restrictions on some hill sections and parking areas than small vehicles. Availability and fare are confirmed for your exact dates."),
      table(["Your group", "Book this", "Why"], [["1–3", "Sedan", "Lowest total"], ["4–5", "Ertiga or Innova Crysta", "Luggage and legroom"], ["6–7", "Innova Crysta or 9 seater", "Elders sit comfortably"], ["8–15", "12 or 16 seater Tempo Traveller, or Urbania", "One vehicle, one schedule"], ["16–26", "20 or 26 seater", "Cheaper per head"], ["27 or more", "Mini coach, or a coach plus a car", "Keeps the group together"]]),
    ],
  },
  {
    id: "fare-explained",
    h2: "Haridwar to Char Dham Taxi Fare: What Is Included",
    blocks: [
      p(`The car and Tempo Traveller estimates on this page are the approximate circuit of ${LO.toLocaleString("en-IN")} to ${HI.toLocaleString("en-IN")} km multiplied by the per-km rate, with the Char Dham hill surcharge already applied. Your final bill follows the actual kilometres.`),
      h3("Usually inside the per-km fare"),
      ul("The vehicle with driver", "Fuel for the agreed route", "Normal halts for darshan at each Dham"),
      h3("Charged separately and shown in the quote"),
      ul("Driver allowance for every day of the trip (₹500 per day for a Tempo Traveller)", "Toll, parking and entry charges", "Uttarakhand state tax if the vehicle is from another state", "GST", "Hotels, meals, pony, palki, helicopter and darshan tickets"),
      h3("Five questions to ask any operator before you pay"),
      ul("Is the fare per km, per day or a fixed package, and what is the minimum billing?", "Is the night halt charge for the driver included?", "Is the vehicle a commercial (yellow plate) taxi that can get a trip card?", "What happens to the money if the road closes or the yatra is stopped?", "Which extra charges are not in the written quote?"),
      p("For a wider comparison of per-km pricing, read our [Char Dham Yatra taxi fare](/char-dham-yatra-taxi-fare) guide. If you only need two shrines, ask for a Do Dham quote for Kedarnath and Badrinath, which is a much shorter run from Haridwar."),
    ],
  },
  {
    id: "best-time",
    h2: "Best Time for Char Dham Yatra and the 2027 Season",
    blocks: [
      p("The temples close for winter and reopen in summer. The official opening dates for 2027 have not been announced at the time of writing. Yamunotri and Gangotri traditionally open on Akshaya Tritiya, which falls in early May 2027; Kedarnath and Badrinath dates are declared separately by the temple authorities. Check the official announcement before you book trains."),
      table(["Period", "Weather and roads", "Crowd", "Who it suits"], [["May to mid-June", "Clear, cool; snow possible near Kedarnath early on", "Very heavy", "Families tied to school holidays"], ["Late June to August", "Monsoon; landslides and delays are likely", "Light", "Only flexible travellers"], ["September to October", "Clear skies, crisp mornings", "Moderate", "Elders and anyone who dislikes queues"], ["Late October to early November", "Cold; temples begin closing", "Low", "Well-prepared pilgrims"]]),
      p("September is often the calmest good month. If you must travel in May or June, book the vehicle and rooms well ahead. More detail is in [best time for Char Dham Yatra](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "registration",
    h2: "Char Dham Yatra Registration, Trip Card and Documents",
    blocks: [
      p(`Every pilgrim must register with Uttarakhand Tourism before the yatra, online at **${FACT.registration}**, on the Tourist Care Uttarakhand app, or at offline counters the state opens during the season. In 2026 Haridwar's counters were at the Rishikul ground. Registration is checked on the route.`),
      p(`The vehicle also needs paperwork. A commercial taxi generates a trip card on the Green Card portal (**${FACT.greencard}**), which asks for the passengers' registration details. Send us your registration group ID once you have it.`),
      h3("Carry these with you"),
      ul("Registration letter or QR code for every traveller", "Government photo ID, the same one used to register", "Medicines with prescriptions for at least two extra days", "Health papers if you have a heart, lung, sugar or blood pressure condition", "Cash, because card machines and UPI fail where the network drops"),
      p(`The state yatra helpline is ${FACT.helpline}. For helicopter tickets to Kedarnath use only **${FACT.heli}**, and ignore sellers on social media.`),
    ],
  },
  {
    id: "senior-citizens",
    h2: "Char Dham Yatra for Senior Citizens, Children and First-Timers",
    blocks: [
      p("All four shrines sit above 3,000 metres, where the air is thinner. People over 55, pregnant women and anyone with heart or breathing trouble should see a doctor before booking. Turn back from a trek if there is chest pain, breathlessness at rest, confusion or a severe headache."),
      ul("**Add a buffer day.** A road block or a tired parent should not break the whole plan.", "**Use pony, palki or helicopter** at Yamunotri and Kedarnath without hesitation.", "**Sleep before you climb.** Two late nights in a row are harder than the trek.", "**Drink water and eat light** on driving days to reduce motion sickness.", "**Sit children and elders in the middle row**, where the ride is steadier than at the back.", "**Keep one small bag inside the cabin** with jackets, medicines, snacks and wet wipes."),
      h3("Packing list for ten days"),
      ul("Thermals, fleece and a waterproof jacket", "Broken-in walking shoes with grip, plus spare socks", "Rain poncho, torch and power bank", "Walking stick, sunscreen and sunglasses", "A thin towel and slippers for temple kunds"),
    ],
  },
  {
    id: "why-haridwar",
    h2: "Why Start the Char Dham Yatra from Haridwar?",
    blocks: [
      p("Haridwar means the gateway to Hari, and pilgrims have begun the hill journey here for centuries. A dip at Har Ki Pauri and the evening Ganga aarti make a natural first step. Practically, it has a major railway junction with trains from across India, many dharamshalas and hotels, and shops for last-minute rain gear."),
      table(["Start point", "Good for", "Note"], [["Haridwar", "Train travellers from most of India", "Station pickup and ghats close by"], ["Rishikesh", "Yoga travellers already there", "A little closer to the hills"], ["Dehradun", "Flyers landing at Jolly Grant airport", "Fewer train choices"], ["Delhi", "Door-to-door travel from NCR", "Adds about a day of highway driving"]]),
      p("See also [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi), [Rishikesh to Char Dham taxi](/rishikesh-to-char-dham-yatra-taxi) and [Dehradun to Char Dham taxi](/dehradun-to-char-dham-yatra-taxi)."),
      h3("Two roads from Haridwar to Barkot"),
      table(["Route", "Via", "Approx. distance", "Driving time"], [["Mussoorie route", "Dehradun, Mussoorie, Kempty Falls, Naugaon", "175–180 km", "6–7 hours"], ["Chamba route", "Rishikesh, Chamba, Dharasu", "220–230 km", "7–8 hours"]], "Distances from published route charts; actual km depend on your pickup point and diversions on the day."),
      p("The Mussoorie road is shorter and is the usual choice. The Chamba road is used when traffic or weather on the Mussoorie side is bad, and it links neatly with Rishikesh."),
      h3("Arriving in Haridwar: pickup and first night"),
      p("Reach a day early. A missed train on the morning of departure can cost a hotel night higher up. We pick up from Haridwar Junction, the bus stand, your hotel or an agreed point on the main road near Har Ki Pauri, where vehicles cannot go into the lanes. Share your train number and arrival time; if the train is late at night, the driver is ready for the early departure next morning. Haridwar is also the easiest place to buy rain covers, walking sticks and warm clothes before the hills."),
    ],
  },
  {
    id: "road-safety",
    h2: "Hill Driving, Timings and Road Safety",
    blocks: [
      p("Mountain roads set their own pace. A hundred kilometres can take four hours. Traffic gates, one-way convoys near the shrines and police holds during bad weather are normal, and a good plan leaves room for them."),
      ul("Start by 6 AM on transfer days and aim to stop before dark.", "Night driving on hill sections is restricted by the authorities; do not ask the driver to push on.", "In heavy rain, waiting is safer than looking for a shortcut.", "Expect the air conditioner to be switched off on steep climbs.", "Ask the driver for a ten minute break every two or three hours."),
      p("Check the route with our [Char Dham Yatra route map](/char-dham-yatra-route-map) and leg lengths with the [distance guide](/char-dham-yatra-distance-guide)."),
    ],
  },
  {
    id: "book",
    h2: "How to Book Your Haridwar to Char Dham Cab Service",
    blocks: [
      { t: "ol", items: ["Send your travel date, number of pilgrims, ages of the eldest and youngest, bags and train timing.", "Tell us whether you want all four Dhams, Do Dham or a single shrine.", "Get a written quote with the vehicle, per-km rate, estimated km and every extra.", "Confirm with the advance shown in the quote.", "Register every pilgrim and share the group ID.", "Receive the driver and vehicle details before pickup."] },
      p("Go India Cab is run from WZ-69, First Floor, Todapur, New Delhi 110012. Cancellation and refund terms are in our [Terms & Conditions](/terms-conditions). Read them before paying, especially the part about road closures."),
    ],
  },
]

export const FAQS = [
  { question: "Can the taxi pick us up from Haridwar railway station?", answer: "Yes. Share your train number and arrival time; the driver meets you at Haridwar Junction. For hotels near Har Ki Pauri, where cars cannot enter, we agree a pickup point on the main road." },
  { question: "Where can we register for the yatra in Haridwar?", answer: "Online registration is open to everyone before travel. During the 2026 season, offline counters in Haridwar ran at the Rishikul ground. Check the Tourist Care Uttarakhand portal for the current season." },
  { question: "How much does a Haridwar to Char Dham cab cost?", answer: `For the approximate ${LO.toLocaleString("en-IN")}–${HI.toLocaleString("en-IN")} km circuit, the km charge is about ${range(RATE.sedan)} in a sedan, ${range(RATE.ertiga)} in an Ertiga and ${range(RATE.crysta)} in an Innova Crysta. Driver allowance, tolls, parking, state tax and GST are extra.` },
  { question: "How many days are needed for Char Dham Yatra from Haridwar?", answer: "Ten days and nine nights is comfortable. Eight or nine days is possible for fit travellers but leaves no room for weather delays." },
  { question: "What is the total distance of Char Dham Yatra from Haridwar?", answer: `About ${LO.toLocaleString("en-IN")} to ${HI.toLocaleString("en-IN")} km by road from Haridwar and back, depending on the roads used.` },
  { question: "Which Dham is visited first from Haridwar?", answer: `The traditional order is ${FACT.order.split(" → ").join(", ")}, which moves from west to east.` },
  { question: "Which is better, a Tempo Traveller or two Innova cars?", answer: "A Tempo Traveller keeps the group together and needs one driver. Two cars give more flexibility if some members want a different pace. Compare both quotes for your group size." },
  { question: "Is the Force Urbania available for Char Dham Yatra?", answer: "Yes, on request. Availability, seat layout and fare are confirmed for your dates." },
  { question: "Can I book a 27 seater mini bus from Haridwar?", answer: "Yes, you can request a 27 seater mini coach for a large group. It is quoted on your dates and itinerary." },
  { question: "Does the cab go up to Kedarnath temple?", answer: "No. Vehicles stop at Sonprayag. A local shuttle goes to Gaurikund, followed by a trek of about 16 km, or you can take a helicopter." },
  { question: "Is Char Dham registration compulsory?", answer: "Yes. Every pilgrim must register before travelling, online, on the Tourist Care Uttarakhand app or at offline counters." },
  { question: "Will the same driver stay for the whole yatra?", answer: "The plan is one vehicle and one driver from pickup in Haridwar to the final drop." },
  { question: "Can I do only Kedarnath and Badrinath from Haridwar?", answer: "Yes. A Do Dham trip usually takes five to seven days. Ask for a quote with your dates." },
  { question: "Are hotels and meals included in the cab fare?", answer: "No. The fare on this page is for the vehicle with driver. Book stays separately or ask what can be arranged." },
  { question: "When should I book the vehicle?", answer: "For May and June, book several weeks ahead. September and October usually have more choice." },
  { question: "Can we end the yatra in Rishikesh or at Dehradun airport?", answer: "Yes. Rishikesh is on the way back from Badrinath, before Haridwar, so the drop can be in Rishikesh, Haridwar or at Dehradun airport. Tell us at booking and the quote is adjusted for the km." },
]
