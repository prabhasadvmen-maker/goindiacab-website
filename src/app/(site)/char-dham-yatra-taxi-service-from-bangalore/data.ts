// Content for /char-dham-yatra-taxi-service-from-bangalore.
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
  { day: "Day 1", from: "Bangalore", to: "Dehradun, then Rishikesh", km: "flight plus about 20–30 km", time: "2.5–3 h flight", night: "Rishikesh", text: "Take a morning flight from Kempegowda airport to Jolly Grant. Your driver waits at arrivals. Rest in Rishikesh, see the Ganga aarti if you have energy and sleep early." },
  { day: "Day 2", from: "Rishikesh", to: "Barkot", km: "about 170–200 km", time: "7–8 h", night: "Barkot", text: "Climb through Dehradun hills and Mussoorie side roads to Barkot. Evenings here are far colder than anything in Bengaluru, so keep a jacket in the cabin." },
  { day: "Day 3", from: "Barkot", to: "Yamunotri and back", km: "about 90 km plus trek", time: "full day", night: "Barkot", text: "Road to Janki Chatti, then about 6 km on foot, pony or palki to Yamunotri. Carry a light rain layer and dry fruit." },
  { day: "Day 4", from: "Barkot", to: "Uttarkashi", km: "about 80–100 km", time: "4 h", night: "Uttarkashi", text: "A short transfer that lets your body settle. Kashi Vishwanath temple in the evening." },
  { day: "Day 5", from: "Uttarkashi", to: "Gangotri and back", km: "about 200 km", time: "full day", night: "Uttarkashi", text: "Harsil valley on the way, darshan at Gangotri, Gangajal and return." },
  { day: "Day 6", from: "Uttarkashi", to: "Guptkashi", km: "about 200–220 km", time: "8–10 h", night: "Guptkashi or Sitapur", text: "Leave at dawn. This is the longest drive; keep snacks handy and stretch at tea stops." },
  { day: "Day 7", from: "Sonprayag", to: "Kedarnath", km: "shuttle plus about 16 km trek", time: "7–10 h", night: "Kedarnath", text: "Shuttle to Gaurikund, then trek, pony or palki. Helicopter ticket holders fly from Phata, Sersi or Guptkashi." },
  { day: "Day 8", from: "Kedarnath", to: "Guptkashi", km: "trek down plus about 30 km", time: "6–8 h", night: "Guptkashi", text: "Morning darshan, descend and meet your car at Sonprayag." },
  { day: "Day 9", from: "Guptkashi", to: "Badrinath", km: "about 190–200 km", time: "8–9 h", night: "Badrinath", text: "Via Joshimath along the Alaknanda. Badrinath is especially dear to many Kannadiga and South Indian pilgrims." },
  { day: "Day 10", from: "Badrinath", to: "Rudraprayag", km: "about 160 km", time: "7 h", night: "Rudraprayag or Srinagar", text: "Tapt Kund, darshan, pinda daan at Brahma Kapal if planned, Mana village, then start down." },
  { day: "Day 11", from: "Rudraprayag", to: "Rishikesh / Haridwar", km: "about 140–165 km", time: "5–6 h", night: "Rishikesh or Haridwar", text: "Devprayag sangam on the way. A buffer night before the flight protects your ticket." },
  { day: "Day 12", from: "Rishikesh", to: "Dehradun airport, then Bangalore", km: "about 20–55 km", time: "1–1.5 h plus flight", night: "Home", text: "Drop at Jolly Grant for your flight back to Bengaluru." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "from-bangalore",
    h2: "Char Dham Yatra from Bangalore 2027: The Complete Plan",
    blocks: [
      p("A **Char Dham Yatra from Bangalore** is one of the longest pilgrimages a Karnataka family can make inside India. Bengaluru and the four shrines of Uttarakhand are well over two thousand kilometres apart, so the trip is really two journeys: the long one from home to the foothills, and the mountain circuit by road."),
      p("Go India Cab handles the second journey. You fly or take a train north, and our driver meets you with a private vehicle for Yamunotri, Gangotri, Kedarnath and Badrinath. The car stays with your family for the whole circuit, so bags remain inside and you stop when your elders need to."),
      h3("What makes the Bengaluru trip different"),
      ul("**Distance:** flying saves three or more days compared with trains.", "**Climate:** Bengaluru is mild, but the temple towns drop close to freezing on some nights.", "**Food:** South Indian meals are not available everywhere in the hills.", "**Language:** Hindi and basic English work; Kannada speaking help is rare.", "**Leave:** plan about two weeks, including one buffer day."),
      h3("Who travels with us from Bengaluru"),
      p("Families from Jayanagar, Basavanagudi, Malleswaram, Rajajinagar, Indiranagar, Whitefield, HSR Layout, Electronic City and Yelahanka, along with pilgrims from Mysuru, Tumakuru, Mangaluru and Hubballi who fly out of Bengaluru. IT professionals often book for parents and join them for part of the route."),
    ],
  },
  {
    id: "how-to-reach",
    h2: "How to Reach Char Dham from Bangalore: Flight or Train",
    blocks: [
      table(["Route from Bengaluru", "Approx. time", "Cab pickup", "Best for"], [["Direct flight to Dehradun", "About 2.5 to 3 hours", "Jolly Grant airport", "Seniors and working people"], ["Flight to Delhi, then road", "About 3 hours flight plus 6–7 hours drive", "Delhi airport", "More flight options"], ["Flight to Delhi, then train", "Flight plus 4–6 hours rail", "Haridwar station", "Those who like a train break"], ["Train all the way", "About two days or more", "Haridwar station", "Budget travellers with time"]], "Approximate. Confirm schedules with the airline or IRCTC."),
      h3("Bangalore to Dehradun flight"),
      p("Direct flights run from Kempegowda International Airport to Jolly Grant airport. Schedules change by season, so check the airline before planning around a particular timing. Choose a morning departure and you can reach Rishikesh by afternoon."),
      h3("Flying through Delhi"),
      p("Delhi has many more flights from Bengaluru, often at different fares. From there the road to Haridwar takes six to seven hours. Our [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi) starts at the airport and covers this stretch with the same car."),
      h3("Train from Bengaluru"),
      p("Rail travel takes much longer, and many pilgrims change at Delhi. Check IRCTC for current through trains and seat availability, and book as early as the reservation window allows for May and June."),
    ],
  },
  {
    id: "cost",
    h2: "Char Dham Yatra Cost from Bangalore",
    blocks: [
      p("Your total has four parts: travel from Bengaluru, the hill taxi, rooms and meals, and temple side costs such as pony or helicopter. Only the taxi part is quoted by us."),
      table(["Vehicle", "Rate per km", "Km charge from Dehradun"], [["Sedan", `₹${T.rate(RATE.sedan)}`, range(RATE.sedan)], ["Ertiga", `₹${T.rate(RATE.ertiga)}`, range(RATE.ertiga)], ["Innova Crysta", `₹${T.rate(RATE.crysta)}`, range(RATE.crysta)], ["Tempo Traveller 12 seater", `₹${T.rate(RATE.tempo12)}`, range(RATE.tempo12)], ["Tempo Traveller 16 seater", `₹${T.rate(RATE.tempo16)}`, range(RATE.tempo16)]], `Based on about ${LO.toLocaleString("en-IN")} to ${HI.toLocaleString("en-IN")} km, including the hill surcharge. Flights not included.`),
      h3("Extra costs to budget"),
      ul("Driver allowance, tolls, parking, state tax and GST", "Hotels for about ten or eleven nights", "Meals for the family", "Pony, palki or porter at Yamunotri and Kedarnath", "Kedarnath helicopter, if chosen", "Return flight or train tickets from Bengaluru"),
      h3("Cost by family size"),
      p("Two people usually take a sedan. Four or five share an Ertiga or Innova Crysta, which lowers the road cost per head. A group of ten or more should compare a Tempo Traveller. Flights are charged per person, so they often become the biggest item for a large family."),
    ],
  },
  {
    id: "vehicles",
    h2: "Cab Options for Bengaluru Families",
    blocks: [
      h3("Sedan"),
      p("For a couple or two parents with light bags. Economical, but less comfortable on broken stretches."),
      h3("Ertiga or Carens"),
      p("Four to five travellers. Ask for a roof carrier if everyone has a suitcase."),
      h3("Innova Crysta"),
      p("Recommended for senior citizens: easy entry, supportive seats and steady ride. See [Innova Crysta for Char Dham](/char-dham-yatra-innova-crysta-taxi)."),
      h3("Tempo Traveller, Urbania and mini coach"),
      p("For temple groups, apartment associations and extended families. Tempo Travellers seat 9 to 26, with driver allowance of ₹500 per day. Force Urbania and a 27 seater mini coach are quoted on request. See [Char Dham Tempo Traveller](/char-dham-yatra-tempo-traveller)."),
    ],
  },
  {
    id: "south-indian",
    h2: "Tips for South Indian Pilgrims on the Char Dham Route",
    blocks: [
      h3("Food"),
      p("Idli, dosa and filter coffee appear in a few places but cannot be relied on. Meals are mostly roti, dal, rice and vegetables. Carry chutney powder, ready mixes or dry snacks, and tell us if you want to stop only at vegetarian places."),
      h3("Language"),
      p("Drivers speak Hindi, and many understand simple English. Say so while booking if your elders speak only Kannada, Tamil or Telugu, and keep one family member as the point of contact."),
      h3("Temple connections"),
      p("The Char Dham has long ties with the south. Adi Shankaracharya, born in Kerala, is associated with Badrinath and Kedarnath, the Badrinath chief priest is traditionally a Namboodiri from Kerala, and the Kedarnath priests traditionally come from the Veerashaiva community of Karnataka. Many Karnataka pilgrims treasure this link."),
      h3("Rituals"),
      p("If you plan pinda daan at Brahma Kapal in Badrinath or a special puja at any temple, keep extra time and carry what your family tradition requires."),
    ],
  },
  {
    id: "dhams",
    h2: "The Four Dhams: Yamunotri, Gangotri, Kedarnath, Badrinath",
    blocks: [
      p("The yatra is traditionally done from west to east."),
      table(["Dham", "Deity", "How you reach the temple", "Time to keep"], [["[Yamunotri](/yamunotri-yatra-taxi-service)", "Goddess Yamuna", "Road to Janki Chatti, about 6 km trek", "Full day"], ["[Gangotri](/gangotri-yatra-taxi-service)", "Goddess Ganga", "Road almost to the temple", "Full day from Uttarkashi"], ["[Kedarnath](/kedarnath-yatra-taxi-service)", "Lord Shiva", "Shuttle and about 16 km trek, or helicopter", "Two days"], ["[Badrinath](/badrinath-yatra-taxi-service)", "Lord Vishnu", "Road to the town", "Evening and morning"]]),
      h3("Do Dham from Bangalore"),
      p("With one week of leave, choose Kedarnath and Badrinath. Flying to Dehradun, the trip takes about seven to eight days. Badrinath alone is possible in about five days and needs no trek."),
    ],
  },
  {
    id: "opening",
    h2: "Char Dham 2027 Opening Date and Best Month to Travel",
    blocks: [
      p("The official 2027 opening dates are still awaited. By tradition Yamunotri and Gangotri open on Akshaya Tritiya, around early May, and the Kedarnath and Badrinath dates are announced separately. Buy refundable or changeable tickets until the dates are confirmed."),
      h3("May and June"),
      p("School holidays make this the popular window for Bengaluru families. Expect crowds, higher airfares and full hotels. Book early."),
      h3("July and August"),
      p("Monsoon brings landslides. It is not a good choice for people travelling this far on fixed tickets."),
      h3("September and October"),
      p("Clear skies and lighter crowds. Dasara falls in this season, so check your family's festival dates. It gets cold at night, especially in late October. Read [best time for Char Dham Yatra](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "registration",
    h2: "Registration and Documents for Karnataka Pilgrims",
    blocks: [
      p(`Every pilgrim has to register, whichever state they come from. Use **${FACT.registration}** or the Tourist Care Uttarakhand app. The 2027 registration opening date has not been announced. Yatra helpline: ${FACT.helpline}.`),
      p(`Commercial vehicles need a trip card from **${FACT.greencard}**. Send us your group registration ID so it can be linked. Buy Kedarnath helicopter tickets only on **${FACT.heli}**.`),
      ul("Original photo ID used at registration", "Printed registration and a copy on your phone", "Prescriptions and a short medical summary for elders", "Flight tickets and hotel bookings", "Emergency numbers of family in Bengaluru"),
    ],
  },
  {
    id: "packing",
    h2: "What to Pack When Travelling from Bengaluru",
    blocks: [
      p("A Bengaluru sweater is not enough for Kedarnath. Dress in layers and keep the airline baggage limit in mind."),
      h3("Clothing"),
      ul("Thermals, fleece and a padded or windproof jacket", "Raincoat or poncho", "Woollen cap, gloves and two pairs of warm socks", "Comfortable walking shoes already worn in"),
      h3("Personal"),
      ul("Medicines for the full trip plus a few spare days", "Sunscreen and lip balm", "Power bank and torch; power cuts happen", "Cash, since network for UPI is weak in places", "A small backpack for the Kedarnath night"),
    ],
  },
  {
    id: "health",
    h2: "Health, Altitude and Senior Citizens",
    blocks: [
      p("Bengaluru sits at about 900 metres, while Kedarnath and Badrinath are above 3,000 metres. That is a big jump, and it matters most for elders and people with heart, lung, sugar or blood pressure conditions. Meet a doctor before booking."),
      ul("Start with a night at Rishikesh or Haridwar.", "Sip water through the day and avoid heavy meals before driving.", "Walk slowly and rest often on treks.", "Choose pony, palki or helicopter without guilt.", "Descend and seek help for chest pain, breathlessness at rest or confusion.", "Keep a spare day; never force the schedule."),
    ],
  },
  {
    id: "planning",
    h2: "Booking Timeline for Char Dham Yatra 2027 from Bangalore",
    blocks: [
      table(["When", "Action"], [["As early as possible", "Fix travellers, leave dates and budget"], ["Before the announcement", "Compare flights, but avoid non-refundable fares"], ["Once dates are out", "Book flights, taxi and Kedarnath area rooms"], ["When registration opens", "Register everyone under one group"], ["A month before", "Medical check and warm clothing"], ["A week before", "Share flight number; receive driver details"]]),
      p("Arriving on a different flight from your parents? Tell us both timings. One pickup is simplest, so try to land within an hour or two of each other."),
    ],
  },
  {
    id: "compare",
    h2: "Cab Booking vs Char Dham Tour Package from Bangalore",
    blocks: [
      p("Tour operators sell a **Char Dham package from Bangalore** with fixed departures that may include flights, hotels and South Indian meals. We offer the private vehicle and driver."),
      table(["Point", "Private cab", "Group tour package"], [["Schedule", "Your pace", "Fixed"], ["Food", "Where you choose", "Often arranged"], ["Company", "Only your family", "Other pilgrims"], ["Flights and hotels", "You book", "Usually bundled"]]),
      p("Pick a package if your elders need fixed meals and an escort. Pick a private cab if you want privacy, your own hotels and the freedom to rest."),
    ],
  },
  {
    id: "parents",
    h2: "Booking for Parents from Bengaluru: What to Arrange",
    blocks: [
      p("Many bookings are made by a son or daughter in Bengaluru for parents who will travel without them. A little preparation makes that trip much easier for everyone."),
      h3("Before they leave"),
      ul("Put one phone number that your parents can use easily, with the driver's number saved on it.", "Pack medicines in two bags, with a written list of names and timings.", "Print tickets, registration and hotel addresses in large text.", "Book hotels a car can reach, with as few stairs as possible.", "Ask the airline for wheelchair help at both airports if needed."),
      h3("While they travel"),
      p("Network is patchy in the hills, so a missed call is not always a worry. Agree on a simple routine, such as one message from each night halt. Keep the driver's number and the hotel numbers with you in Bengaluru."),
      h3("Who should not travel alone"),
      p("If a parent has had recent heart trouble, breathing difficulty or a surgery, or cannot manage basic walking, speak to their doctor first and send a family member along, or postpone."),
    ],
  },
  {
    id: "mistakes",
    h2: "Common Planning Mistakes from Bangalore",
    blocks: [
      ul("Buying the cheapest fixed fare before the opening dates are declared", "Landing at night and starting the hill drive the next dawn without rest", "Exceeding airline baggage limits with heavy woollens and food", "Booking a return flight on the same day as the Badrinath drive", "Expecting South Indian meals at every halt", "Leaving Kedarnath stay and helicopter to the last moment"),
    ],
  },
  {
    id: "book",
    h2: "How to Book Your Cab from Bangalore",
    blocks: [
      { t: "ol", items: ["Send travel month, number of people and ages on WhatsApp.", "Tell us your arrival point: Dehradun, Haridwar or Delhi.", "Receive a written quote with vehicle, rate, estimated km and extras.", "Confirm flights after the yatra dates are known.", "Pay the advance in the quote and register all pilgrims.", "Share your flight number for pickup."] },
      p("Go India Cab is run from WZ-69, First Floor, Todapur, New Delhi 110012. See the [Terms & Conditions](/terms-conditions) for cancellation and road closures, and the main [Char Dham Yatra taxi service](/char-dham-yatra-taxi-service) guide for the full circuit."),
    ],
  },
]

export const FAQS = [
  { question: "How do I plan Char Dham Yatra from Bangalore?", answer: "Fly to Dehradun, then travel the four Dhams by private cab: Yamunotri, Gangotri, Kedarnath and Badrinath. Keep about 12 days." },
  { question: "How many days are needed from Bangalore?", answer: "About 12 to 13 days by flight, including a buffer. Train travel adds several days." },
  { question: "Is there a direct flight from Bangalore to Dehradun?", answer: "Yes, direct flights take about two and a half to three hours. Check current schedules." },
  { question: "What is the Char Dham taxi fare for Bangalore pilgrims?", answer: `From Dehradun the km charge is about ${range(RATE.sedan)} in a sedan and ${range(RATE.crysta)} in an Innova Crysta, before extras.` },
  { question: "Does your taxi start from Bangalore?", answer: "No. It starts at Dehradun, Haridwar, Rishikesh or Delhi, where you arrive." },
  { question: "When does Char Dham Yatra 2027 begin?", answer: "Official dates are awaited. It usually starts around Akshaya Tritiya in early May." },
  { question: "Is South Indian food available on the route?", answer: "Only in some places. Carry familiar snacks or mixes." },
  { question: "Will the driver speak Kannada?", answer: "Please do not expect it. Drivers speak Hindi and often basic English." },
  { question: "Is registration required for Karnataka residents?", answer: "Yes, for every pilgrim." },
  { question: "Which month is best from Bengaluru?", answer: "September is a calm choice. May and June match school holidays but are crowded." },
  { question: "Can senior citizens do the yatra?", answer: "Yes with medical clearance, a relaxed plan and pony, palki or helicopter where needed." },
  { question: "Can we do only Kedarnath and Badrinath?", answer: "Yes, in about seven to eight days including flights." },
  { question: "Is Badrinath possible without trekking?", answer: "Yes, the road reaches Badrinath town." },
  { question: "Is a helicopter available for Kedarnath?", answer: `Yes, from Phata, Sersi or Guptkashi. Book only on ${FACT.heli}.` },
  { question: "Are flights and hotels included in the fare?", answer: "No. The fare covers the vehicle and driver for the hill circuit." },
  { question: "Can a group of 15 travel together?", answer: "Yes, in a Tempo Traveller. Larger groups can ask for a mini coach." },
]
