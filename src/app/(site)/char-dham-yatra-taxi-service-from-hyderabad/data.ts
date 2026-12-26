// Content for /char-dham-yatra-taxi-service-from-hyderabad.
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
  { day: "Day 1", from: "Hyderabad", to: "Dehradun, then Haridwar", km: "flight plus about 40 km", time: "flight plus 1–1.5 h", night: "Haridwar", text: "Fly from Shamshabad airport to Jolly Grant. Our driver meets you at arrivals. Check in at Haridwar, rest and attend the Ganga aarti at Har Ki Pauri." },
  { day: "Day 2", from: "Haridwar", to: "Barkot", km: "about 200–230 km", time: "7–8 h", night: "Barkot", text: "Start after an early breakfast and climb into the Yamuna valley. The weather turns cool long before Barkot." },
  { day: "Day 3", from: "Barkot", to: "Yamunotri and back", km: "about 90 km plus trek", time: "full day", night: "Barkot", text: "Drive to Janki Chatti, then walk or take a pony or palki for about 6 km. Darshan of Yamuna Devi and return." },
  { day: "Day 4", from: "Barkot", to: "Uttarkashi", km: "about 80–100 km", time: "4 h", night: "Uttarkashi", text: "An easy day. Visit Kashi Vishwanath temple and keep the evening free." },
  { day: "Day 5", from: "Uttarkashi", to: "Gangotri and back", km: "about 200 km", time: "full day", night: "Uttarkashi", text: "Pass Harsil, take darshan of Ganga Mata, collect Gangajal and come back." },
  { day: "Day 6", from: "Uttarkashi", to: "Guptkashi", km: "about 200–220 km", time: "8–10 h", night: "Guptkashi or Sitapur", text: "A long transfer to the Mandakini valley. Leave early and eat light." },
  { day: "Day 7", from: "Sonprayag", to: "Kedarnath", km: "shuttle plus about 16 km trek", time: "7–10 h", night: "Kedarnath", text: "Take the shuttle to Gaurikund and go on by foot, pony, palki or helicopter from the helipads." },
  { day: "Day 8", from: "Kedarnath", to: "Guptkashi", km: "trek down plus about 30 km", time: "6–8 h", night: "Guptkashi", text: "Early darshan, descent and reunion with your car." },
  { day: "Day 9", from: "Guptkashi", to: "Badrinath", km: "about 190–200 km", time: "8–9 h", night: "Badrinath", text: "Drive through Joshimath to Badrinath. Evening darshan if the queue allows." },
  { day: "Day 10", from: "Badrinath", to: "Rudraprayag", km: "about 160 km", time: "7 h", night: "Rudraprayag or Srinagar", text: "Tapt Kund, Badri Vishal darshan, Brahma Kapal if planned, Mana village and descent." },
  { day: "Day 11", from: "Rudraprayag", to: "Rishikesh", km: "about 140 km", time: "5–6 h", night: "Rishikesh", text: "See the Devprayag sangam on the way. Rest by the Ganga." },
  { day: "Day 12", from: "Rishikesh", to: "Dehradun airport, then Hyderabad", km: "about 20 km", time: "45 min plus flight", night: "Home", text: "Short drop to Jolly Grant for the flight home." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "from-hyderabad",
    h2: "Char Dham Yatra from Hyderabad 2027: Where to Start",
    blocks: [
      p("A **Char Dham Yatra from Hyderabad** takes a Telugu family from the Deccan plateau to the high Himalaya, to the temples of Yamunotri, Gangotri, Kedarnath and Badrinath. It is a trip many parents plan for years, and it goes best when the travel from home and the road in Uttarakhand are arranged as two separate, well timed bookings."),
      p("Go India Cab looks after the road. You arrive by flight or train, and a private vehicle with driver stays with your family for the whole circuit. You do not have to shift luggage between buses or wait for a group of strangers."),
      h3("The short version"),
      ul("**Fly** from Hyderabad to Dehradun, or to Delhi.", "**Keep** about 12 days for all four Dhams.", "**Book** the taxi once your flight timing is known.", "**Register** every pilgrim before leaving home.", "**Carry** warm clothes; Hyderabad weather is no guide to the hills."),
      h3("Who books from the Telugu states"),
      p("Families from Kukatpally, Miyapur, Gachibowli, Kondapur, Ameerpet, Dilsukhnagar, Uppal and Secunderabad, and pilgrims from Warangal, Karimnagar, Nizamabad, Vijayawada and Guntur who travel through Hyderabad airport."),
    ],
  },
  {
    id: "travel-options",
    h2: "Hyderabad to Char Dham by Flight and Train",
    blocks: [
      table(["Route from Hyderabad", "Approx. time", "Taxi pickup", "Suits"], [["Direct flight to Dehradun", "About 2 to 2.5 hours", "Jolly Grant airport", "Parents and short leave"], ["Flight to Delhi, then road", "About 2 hours flight plus 6–7 hours drive", "Delhi airport", "Wider flight choice"], ["Flight to Delhi, then train", "Flight plus 4–6 hours rail", "Haridwar station", "Those who want a rail break"], ["Train from Secunderabad or Hyderabad", "Around two days with a change", "Haridwar station", "Budget and leisurely travel"]], "Approximate. Flight and train schedules change, so check before booking."),
      h3("Hyderabad to Dehradun flight"),
      p("A nonstop service has connected Rajiv Gandhi International Airport at Shamshabad with Jolly Grant airport. Frequency is limited and can change with the season, so confirm that it runs on your dates. If it does not, a one-stop flight through Delhi works just as well."),
      h3("Via Delhi"),
      p("Delhi gives many more departures. From the airport our [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi) can take you up to the hills in the same vehicle."),
      h3("By train"),
      p("Most rail travellers go to Delhi first and then take a train to Haridwar. Reserve early for the yatra months and check IRCTC for current trains."),
    ],
  },
  {
    id: "pickup",
    h2: "Dehradun, Haridwar or Delhi Pickup: Which One?",
    blocks: [
      table(["Pickup point", "Circuit km", "Sedan km charge", "Innova Crysta km charge"], [["[Dehradun](/dehradun-to-char-dham-yatra-taxi)", "1,300–1,550", range(RATE.sedan), range(RATE.crysta)], ["[Haridwar](/haridwar-to-char-dham-yatra-taxi)", "1,350–1,600", range(RATE.sedan, KM.haridwarCircuit), range(RATE.crysta, KM.haridwarCircuit)], ["[Delhi](/delhi-to-char-dham-yatra-taxi)", "1,800–2,100", range(RATE.sedan, KM.delhiCircuit), range(RATE.crysta, KM.delhiCircuit)]], "Km charge only, hill surcharge included."),
      p("For most Hyderabad flyers Dehradun gives the shortest road. Haridwar is only about an hour from the airport, so starting your first night there adds little distance and lets you take a Ganga dip before the climb."),
    ],
  },
  {
    id: "rates",
    h2: "Char Dham Yatra Cost from Hyderabad",
    blocks: [
      p("Think of the budget in four parts: the journey from Hyderabad, the hill taxi, stay and food, and temple expenses. We quote the taxi; the other three you control."),
      table(["Vehicle", "Rate per km", "Km charge for the circuit"], [["Sedan", `₹${T.rate(RATE.sedan)}`, range(RATE.sedan)], ["Ertiga", `₹${T.rate(RATE.ertiga)}`, range(RATE.ertiga)], ["Innova Crysta", `₹${T.rate(RATE.crysta)}`, range(RATE.crysta)], ["Tempo Traveller 12 seater", `₹${T.rate(RATE.tempo12)}`, range(RATE.tempo12)], ["Tempo Traveller 16 seater", `₹${T.rate(RATE.tempo16)}`, range(RATE.tempo16)]], `Based on about ${LO.toLocaleString("en-IN")} to ${HI.toLocaleString("en-IN")} km from Dehradun.`),
      h3("Charged separately"),
      ul("Driver allowance for each day", "Tolls, parking and entry fees", "State tax where applicable and GST", "Hotels and meals", "Pony, palki, porter or helicopter", "Flight or train tickets"),
      h3("How to keep the cost sensible"),
      p("Book flights soon after the dates are announced, share one larger vehicle between two related families, and reserve Kedarnath area rooms before prices climb. Do not save money by cutting the rest days; a sick pilgrim costs far more."),
    ],
  },
  {
    id: "vehicles",
    h2: "Which Cab to Choose for Your Family",
    blocks: [
      h3("Sedan"),
      p("Up to three or four with little luggage. Suitable for a couple with one parent."),
      h3("Ertiga"),
      p("A budget family car for four or five, with limited boot space."),
      h3("Innova Crysta"),
      p("The comfortable choice for elders, with higher seats and better space. Details on [Char Dham Innova Crysta taxi](/char-dham-yatra-innova-crysta-taxi)."),
      h3("Tempo Traveller, Urbania and 27 seater"),
      p("For joint families and temple groups. Tempo Travellers come in 9 to 26 seats, with driver allowance of ₹500 per day. Force Urbania and the 27 seater mini coach are priced for your dates. See [Char Dham Tempo Traveller](/char-dham-yatra-tempo-traveller)."),
    ],
  },
  {
    id: "telugu",
    h2: "Practical Tips for Telugu Pilgrims",
    blocks: [
      h3("Food"),
      p("Andhra and Telangana meals are rare on the mountain route. Expect roti, dal, rice, curry and curd. Many families carry pickle, podi and dry snacks in sealed packs. Rice is widely available, but tell the cook if you want less spice or no onion and garlic."),
      h3("Language"),
      p("Drivers and hotel staff speak Hindi, and some manage basic English. Do not expect Telugu. Hyderabad travellers who know Hindi or Urdu will find it easy; for elders from Andhra, keep one Hindi or English speaker in the group."),
      h3("Rituals"),
      p("If your family performs pinda pradanam at Brahma Kapal in Badrinath, keep a morning free for it and ask your own purohit what to carry. Devotees who want Gangajal from Gangotri should bring a leak proof container."),
    ],
  },
  {
    id: "temples",
    h2: "Yamunotri, Gangotri, Kedarnath and Badrinath at a Glance",
    blocks: [
      h3("Yamunotri"),
      p("Goddess Yamuna's temple, the first stop. A trek of about 6 km from Janki Chatti, with a warm water kund near the shrine. See [Yamunotri taxi](/yamunotri-yatra-taxi-service)."),
      h3("Gangotri"),
      p("Goddess Ganga's temple on the bank of the Bhagirathi. The road reaches close, making it the gentlest climb for elders. See [Gangotri taxi](/gangotri-yatra-taxi-service)."),
      h3("Kedarnath"),
      p("Lord Shiva's Jyotirlinga and the most demanding day, with about 16 km from Gaurikund. See [Kedarnath taxi](/kedarnath-yatra-taxi-service)."),
      h3("Badrinath"),
      p("Lord Vishnu as Badri Vishal, reached by motor road. Many Vaishnava families treat it as the heart of the journey. See [Badrinath taxi](/badrinath-yatra-taxi-service)."),
    ],
  },
  {
    id: "shorter",
    h2: "Short of Leave? Do Dham and Ek Dham from Hyderabad",
    blocks: [
      table(["Plan", "Days from Hyderabad", "Trek"], [["Badrinath only", "About 5", "None"], ["Kedarnath only", "About 5", "Yes"], ["Kedarnath and Badrinath", "7–8", "One"], ["Yamunotri and Gangotri", "6–7", "One"], ["All four Dhams", "12–13", "Two"]], "Approximate, including the flights."),
      p("A working son or daughter can join for the Do Dham part while parents do the full yatra, or the reverse. Tell us the meeting point and dates so the plan and quote match."),
    ],
  },
  {
    id: "dates",
    h2: "Char Dham 2027 Opening Date and Best Time to Visit",
    blocks: [
      p("The government has not yet announced the official 2027 opening dates. Traditionally Yamunotri and Gangotri open on Akshaya Tritiya in early May, and dates for Kedarnath and Badrinath are declared separately. Hold off on non-refundable tickets until then."),
      table(["Period", "Conditions", "Advice for Hyderabad travellers"], [["May", "Cool, very busy", "Escape the Hyderabad summer; book early"], ["June", "Peak crowd", "Finish before monsoon sets in"], ["July–August", "Rain and landslides", "Best avoided"], ["September", "Clear, calmer", "A very good choice"], ["October", "Cold, quiet", "Carry heavy woollens"]]),
      p("Check the yatra calendar against Bathukamma, Dasara, school exams and family functions before fixing dates. More on the [best time for Char Dham Yatra](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "registration",
    h2: "Char Dham Registration from Telangana and Andhra Pradesh",
    blocks: [
      p(`Registration is required for every pilgrim. It can be done from Hyderabad on **${FACT.registration}** or the Tourist Care Uttarakhand app. The opening date for 2027 registration is not yet announced. The yatra helpline is ${FACT.helpline}.`),
      p(`The vehicle also needs a trip card from **${FACT.greencard}**, linked to your group registration ID. Helicopter tickets for Kedarnath should be bought only on **${FACT.heli}**.`),
      h3("Keep these ready"),
      ul("Aadhaar or other ID used for registration", "Registration slips or QR codes", "Doctor's note and prescriptions for elders", "Flight and hotel confirmations", "A list of emergency contacts"),
    ],
  },
  {
    id: "packing",
    h2: "Packing for the Himalaya from a Warm City",
    blocks: [
      p("In May Hyderabad is very hot while Kedarnath nights can be near freezing. Buy warm clothing in advance rather than at the last halt."),
      ul("Thermal wear, sweater and a windproof jacket", "Raincoat or poncho", "Monkey cap, gloves and woollen socks", "Shoes with good grip, used before the trip", "Regular medicines with a few extra days", "Moisturiser, lip balm and sunscreen", "Power bank, torch and cash", "A small bag for the night at Kedarnath"),
    ],
  },
  {
    id: "health",
    h2: "Altitude and Health Advice for Pilgrims",
    blocks: [
      p("Hyderabad is a few hundred metres above sea level. Kedarnath and Badrinath are above 3,000 metres. Elders, and anyone with diabetes, blood pressure, heart or breathing problems, should see a doctor well before travel."),
      ul("Rest the first night in Haridwar.", "Drink water through the day, even when it feels cold.", "Climb slowly and use a pony or palki if tired.", "Do not ignore chest pain, severe headache or breathlessness at rest.", "Keep travel insurance and emergency money.", "Allow one spare day if your leave permits."),
    ],
  },
  {
    id: "elders",
    h2: "Sending Parents on the Yatra from Hyderabad",
    blocks: [
      p("Plenty of bookings come from children working in Hitech City or abroad who want their parents to travel in comfort."),
      ul("Save the driver's number on your parent's phone and on yours.", "Book ground floor rooms or hotels with few stairs.", "Request wheelchair help from the airline if walking in airports is hard.", "Agree on one call or message every evening.", "Remember that hill network drops often; silence for a few hours is normal."),
      p("A parent who cannot walk short distances or has had a recent illness should travel only after medical clearance and with a companion."),
    ],
  },
  {
    id: "timeline",
    h2: "Planning Calendar for Char Dham Yatra 2027",
    blocks: [
      table(["Stage", "What to do"], [["Now", "List travellers, budget and leave"], ["Before dates are declared", "Watch flight fares; avoid non-refundable ones"], ["Dates announced", "Book flights, taxi and key hotels"], ["Registration opens", "Register the whole family as a group"], ["One month before", "Health check and shopping"], ["One week before", "Send flight number and get driver details"]]),
    ],
  },
  {
    id: "package",
    h2: "Private Taxi or Char Dham Package from Hyderabad?",
    blocks: [
      p("A **Char Dham Yatra package from Hyderabad** from a tour operator usually has a fixed departure and may include hotels, meals and sometimes flights. Our service is the private vehicle only."),
      table(["Question", "Private taxi", "Package tour"], [["Who decides the pace?", "Your family", "The operator"], ["Telugu food", "Depends on where you stop", "Some operators arrange it"], ["Hotels", "You choose", "Pre-selected"], ["Companions", "Only your people", "A mixed group"]]),
      p("If your elders must have Telugu food and a guide throughout, compare packages carefully. If you value privacy and flexibility, book a taxi and your own rooms."),
    ],
  },
  {
    id: "arrival",
    h2: "Arriving at Dehradun: What Happens Next",
    blocks: [
      p("Jolly Grant is a small airport, which makes meeting your driver simple. Share your flight number in advance so a delay can be tracked, and keep your phone switched on after landing."),
      { t: "ol", items: ["Collect your bags and call the driver from the arrivals area.", "Check the vehicle number against the details we sent.", "Load luggage and confirm the night halt and hotel address.", "Stop for a meal on the way to Haridwar if you flew early.", "Confirm the next morning's start time with the driver."] },
      h3("Luggage advice"),
      p("Soft bags fit the boot much better than hard suitcases. Keep medicines, documents and one warm layer in a hand bag that stays with you inside the car. You can leave summer clothes packed at the bottom until you are back in the plains."),
    ],
  },
  {
    id: "mistakes",
    h2: "Mistakes to Avoid When Planning from Hyderabad",
    blocks: [
      ul("Assuming the direct flight runs every day without checking", "Buying fixed fares before the 2027 opening dates are announced", "Packing only light cottons because Hyderabad is hot", "Planning the flight home for the same day as the Badrinath drive", "Depending on finding Andhra meals at every stop", "Booking Kedarnath rooms and helicopter at the last minute", "Sharing advance payment with unverified helicopter agents"),
    ],
  },
  {
    id: "book",
    h2: "How to Book Your Char Dham Cab from Hyderabad",
    blocks: [
      { t: "ol", items: ["Message us your travel month, group size and ages.", "Say whether you land at Dehradun or Delhi, or arrive by train at Haridwar.", "Get a written quote with vehicle, rate, expected km and extra charges.", "Confirm flights after the official dates.", "Pay the advance in the quote and complete registration.", "Share your flight number; we send driver and vehicle details."] },
      p("Go India Cab is run from WZ-69, First Floor, Todapur, New Delhi 110012. Cancellation and road closure terms are in our [Terms & Conditions](/terms-conditions). For the full route guide, read [Char Dham Yatra taxi service](/char-dham-yatra-taxi-service)."),
    ],
  },
]

export const FAQS = [
  { question: "How can I go to Char Dham from Hyderabad?", answer: "Fly to Dehradun or Delhi, then travel Yamunotri, Gangotri, Kedarnath and Badrinath by private cab." },
  { question: "How many days does Char Dham Yatra from Hyderabad take?", answer: "About 12 to 13 days by air. Train travel adds three to four days." },
  { question: "Is there a direct flight from Hyderabad to Dehradun?", answer: "A nonstop service of about two to two and a half hours has operated. Confirm it runs on your dates, or fly through Delhi." },
  { question: "What is the taxi fare for Hyderabad pilgrims?", answer: `From Dehradun the km charge is about ${range(RATE.sedan)} for a sedan and ${range(RATE.crysta)} for an Innova Crysta, before extras.` },
  { question: "Will the cab pick us up in Hyderabad?", answer: "No. Pickup is at Dehradun, Haridwar, Rishikesh or Delhi." },
  { question: "When will Char Dham Yatra 2027 open?", answer: "Official dates are awaited, usually around Akshaya Tritiya in early May." },
  { question: "Do drivers speak Telugu?", answer: "Please do not expect it. Drivers speak Hindi and often basic English." },
  { question: "Is Andhra food available?", answer: "Only rarely. Carry podi, pickle and dry snacks." },
  { question: "Do Telangana and AP residents need registration?", answer: "Yes, every pilgrim must register." },
  { question: "Which month is best from Hyderabad?", answer: "September is calm and clear. May and June are popular and crowded." },
  { question: "Is the yatra safe for senior citizens?", answer: "With medical clearance, a relaxed plan and help on treks, many seniors complete it." },
  { question: "Can we do only Badrinath and Kedarnath?", answer: "Yes, in about seven to eight days including flights." },
  { question: "Can Badrinath be visited without trekking?", answer: "Yes, vehicles reach Badrinath town." },
  { question: "Is a helicopter available for Kedarnath?", answer: `Yes, from Phata, Sersi or Guptkashi. Book only on ${FACT.heli}.` },
  { question: "Does the fare include hotels and flights?", answer: "No, it covers the vehicle with driver." },
  { question: "Can a large family travel in one vehicle?", answer: "Yes, a Tempo Traveller seats 9 to 26." },
]
