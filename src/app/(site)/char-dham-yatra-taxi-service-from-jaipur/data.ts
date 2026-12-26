// Content for /char-dham-yatra-taxi-service-from-jaipur. Written separately from the other city pages:
// road-trip first, Syana Chatti, Netala, Rampur and Chopta halts, and advice for Rajasthani yatris.
// Fares are per-km estimates; {{...}} tokens add the live Char Dham fare-zone surcharge.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

// Approximate round trip from Jaipur by road: the Haridwar circuit plus the Jaipur–Haridwar legs.
const LO = 2350
const HI = 2650
const door = (rate: number) => fareRange(LO, HI, rate)
const hill = (rate: number) => fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Jaipur", to: "Haridwar", km: "about 470–510 km", time: "8–10 h", night: "Haridwar", text: "Roll out before the city wakes, clear the Delhi stretch early and reach the Ganga by late afternoon." },
  { day: "Day 2", from: "Haridwar", to: "Syana Chatti", km: "about 220 km", time: "8 h", night: "Syana Chatti", text: "Past Barkot to a small riverside stop that sits closer to the Yamunotri roadhead." },
  { day: "Day 3", from: "Syana Chatti", to: "Yamunotri and back", km: "short road plus 6 km trek each way", time: "full day", night: "Syana Chatti", text: "Because the drive is short, the climb can begin early and finish without hurry." },
  { day: "Day 4", from: "Syana Chatti", to: "Netala", km: "about 120 km", time: "5–6 h", night: "Netala", text: "Netala, a little beyond Uttarkashi, trims the next morning's Gangotri drive." },
  { day: "Day 5", from: "Netala", to: "Gangotri and back", km: "about 180 km", time: "8 h", night: "Netala", text: "Apple country at Harsil, darshan at the temple of Ganga and return before dusk." },
  { day: "Day 6", from: "Netala", to: "Rampur", km: "about 230 km", time: "10 h", night: "Rampur", text: "The most tiring road day. Sleep near Sitapur and Sonprayag to be first in line tomorrow." },
  { day: "Day 7", from: "Rampur", to: "Kedarnath", km: "shuttle and about 16 km climb", time: "whole day", night: "Kedarnath", text: "Leave the car and heavy bags below. Climb steadily and attend the evening aarti if strength allows." },
  { day: "Day 8", from: "Kedarnath", to: "Rampur", km: "descent", time: "6–7 h", night: "Rampur", text: "Morning darshan, walk down and a long hot meal." },
  { day: "Day 9", from: "Rampur", to: "Chopta area", km: "about 70–80 km", time: "3–4 h", night: "Chopta", text: "A gentle day among meadows and oak forest. Ukhimath, the winter seat of Kedarnath, is on the way." },
  { day: "Day 10", from: "Chopta", to: "Badrinath", km: "about 150–160 km", time: "6–7 h", night: "Badrinath", text: "Over to the Alaknanda side and up through Joshimath for evening darshan." },
  { day: "Day 11", from: "Badrinath", to: "Karnaprayag", km: "about 125 km", time: "5–6 h", night: "Karnaprayag", text: "Tapt Kund and Brahma Kapal in the morning, then down to the meeting of the Pindar and Alaknanda." },
  { day: "Day 12", from: "Karnaprayag", to: "Rishikesh", km: "about 170 km", time: "6–7 h", night: "Rishikesh", text: "Rudraprayag and Devprayag pass by the window. Evening beside the river." },
  { day: "Day 13", from: "Rishikesh", to: "Jaipur", km: "about 500 km", time: "9–10 h", night: "Home", text: "One long highway day back to the Pink City. Add a night at Haridwar if elders are tired." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "pinkcity",
    h2: "Pink City to the Snow Line: Why Jaipur Is Well Placed",
    blocks: [
      p("Most distant cities must buy a flight or a long rail journey before the pilgrimage even begins. Jaipur is different. Haridwar is roughly a single day's drive away, which means a **Char Dham Yatra from Jaipur** can start at your own gate, with the bedding roll and the water cans already in the boot."),
      p("That choice brings freedom and also some duties: the trip is longer in kilometres, the first day is tiring and the vehicle must be fit for mountain permits. This page sets out both ways of doing it, the road way and the rail or air way, so that your family can decide with open eyes."),
      h3("Two ways to travel"),
      ul("**Door to door:** one car from Jaipur to the four shrines and back.", "**Join at Haridwar:** reach by train or flight and hire the car there."),
      h3("Localities we serve with enquiries"),
      p("Vaishali Nagar, Mansarovar, Malviya Nagar, Jagatpura, Vidhyadhar Nagar, C-Scheme, Sanganer and the walled city, together with yatris from Ajmer, Kishangarh, Sikar, Dausa, Alwar, Tonk and Kotputli."),
    ],
  },
  {
    id: "door",
    h2: "Door to Door Cab from Jaipur: What to Confirm",
    blocks: [
      p("Go India Cab runs [outstation taxis in Jaipur](/popular-routes/cab-service-in-jaipur), and a pickup from home for the full yatra can be quoted on request. Because a mountain pilgrimage has its own rules, ask these questions before you agree."),
      { t: "ol", items: ["Is the vehicle a commercial taxi that can obtain the Uttarakhand trip card?", "Which state taxes and permits are included, and which are extra?", "Will the same driver stay for all thirteen days, and has that driver driven in Garhwal before?", "How are the Jaipur to Haridwar kilometres charged compared with the hill kilometres?", "What is the minimum distance billed per day?"] },
      p("If any answer is unclear, it is often simpler to take a train to Haridwar and use a local hill vehicle from there. We will quote both so you can compare the two totals."),
    ],
  },
  {
    id: "highway",
    h2: "The Jaipur to Haridwar Highway Day",
    blocks: [
      p("The distance is about 470 to 510 km depending on the route taken, commonly toward Delhi NCR and then through Meerut and Roorkee. Good roads help, but city traffic around Delhi can stretch the day."),
      h3("Making day one easier"),
      ul("Start between four and five in the morning.", "Have breakfast after crossing a good part of the route, not at the first dhaba.", "Carry the home tiffin and plenty of water.", "Stop every two to three hours so knees and backs can stretch.", "Do not plan hill driving on the same day."),
      p("Those with time may halt at Mathura Vrindavan or elsewhere on the way; mention it early, since any detour changes the distance and the quote."),
    ],
  },
  {
    id: "railair",
    h2: "Prefer the Train or a Flight?",
    blocks: [
      p("Direct trains connect Jaipur with Haridwar, usually taking around eleven to twelve hours, so you can sleep on board and wake near the Ganga. Check IRCTC for the current trains, timings and berths."),
      p("Flights between Jaipur and Dehradun cover the distance in about an hour or a little more when a direct service operates. Schedules change, so confirm before planning. From Jolly Grant airport Haridwar is around forty kilometres."),
      table(["Option", "Time to reach the foothills", "Who should choose it"], [["Car from home", "8–10 hours", "Families with much luggage or elders who dislike stations"], ["Overnight train", "About 11–12 hours", "Value seekers who sleep well on trains"], ["Flight to Dehradun", "About 1–1.5 hours", "Those short of leave"]], "Approximate figures."),
      p("Passengers who join at Haridwar can read our [Haridwar departure page](/haridwar-to-char-dham-yatra-taxi) for that version of the circuit."),
    ],
  },
  {
    id: "plan",
    h2: "How This Thirteen Day Route Differs",
    blocks: [
      p("Instead of the usual big-town halts, this plan sleeps close to each shrine. It spreads effort more evenly and suits families who prefer quiet villages."),
      h3("Syana Chatti and Netala"),
      p("Syana Chatti cuts the morning drive before the Yamunotri climb. Netala does the same for Gangotri. Both are small, so rooms are basic and limited."),
      h3("Rampur and Chopta"),
      p("Rampur is a practical base near the Kedarnath roadhead. Chopta gives tired legs a soft day before Badrinath. If the Chopta road is closed or rooms are full, the halt moves to a nearby town."),
      p("Halts are suggestions. Your driver and hotel availability may lead to a small change, which we explain before it happens."),
    ],
  },
  {
    id: "fare",
    h2: "Fare Estimate: From Jaipur and From Haridwar",
    blocks: [
      p("Here are both versions side by side. These are kilometre charges only, worked out at our hill rates, and are meant for comparison before a written quote."),
      table(["Vehicle", "Rate per km", "Round trip from Jaipur", "Circuit from Haridwar"], [["Sedan", `₹${T.rate(RATE.sedan)}`, door(RATE.sedan), hill(RATE.sedan)], ["Ertiga", `₹${T.rate(RATE.ertiga)}`, door(RATE.ertiga), hill(RATE.ertiga)], ["Innova Crysta", `₹${T.rate(RATE.crysta)}`, door(RATE.crysta), hill(RATE.crysta)], ["Traveller, 12 seats", `₹${T.rate(RATE.tempo12)}`, door(RATE.tempo12), hill(RATE.tempo12)], ["Traveller, 16 seats", `₹${T.rate(RATE.tempo16)}`, door(RATE.tempo16), hill(RATE.tempo16)]], `Jaipur round trip taken as about ${LO.toLocaleString("en-IN")}–${HI.toLocaleString("en-IN")} km. Your quotation may price the plains section differently.`),
      h3("Added on top"),
      p("Driver's daily allowance, highway and parking tolls, state taxes and permits, GST, rooms, meals, ponies, helicopter and offerings. Compare the Jaipur figure with a Haridwar figure plus your train fares before choosing."),
    ],
  },
  {
    id: "gaadi",
    h2: "Which Gaadi for a Rajasthani Joint Family?",
    blocks: [
      p("Rajasthani families often travel as three generations together. The right size keeps the peace over thirteen days."),
      h3("Two or three people"),
      p("A sedan is light on the pocket but sits low and carries little. Better suited to the train and Haridwar version."),
      h3("Four to six people"),
      p("The Ertiga is workable with soft bags. The [Toyota Innova Crysta](/char-dham-yatra-innova-crysta-taxi) is worth the difference for a long highway leg followed by hills."),
      h3("A full kutumb or a mandli"),
      p("A [Tempo Traveller](/char-dham-yatra-tempo-traveller) takes nine to twenty six. Urbania or a 27 seater coach is priced on enquiry; large vehicles need early booking for permits and parking."),
    ],
  },
  {
    id: "heat",
    h2: "From Loo Winds to Freezing Nights",
    blocks: [
      p("In May the Jaipur afternoon can cross forty degrees, while the same week a Kedarnath night may sit near zero. The body feels this swing, so pack in two separate bags."),
      table(["Bag", "Contents", "Open it"], [["Plains bag", "Cotton kurtas, gamchha, ORS, sunglasses", "Day 1 and Day 13"], ["Hill bag", "Thermals, sweaters, jacket, cap, gloves, wool socks", "From Day 2"], ["Hand bag", "Medicines, ID, registration, torch, one warm layer", "Always with you"]]),
      p("Good walking shoes matter more than new clothes. Wear them at home for a few weeks first. Carry a raincoat; desert habits do not prepare anyone for a sudden hill shower."),
    ],
  },
  {
    id: "bhojan",
    h2: "Bhojan on the Way",
    blocks: [
      p("Pure vegetarian meals are the norm around the temples. Dal baati churma and ker sangri will not appear, but roti, chawal, dal, aloo and kadhi are easy to find."),
      ul("Carry mathri, khakhra, besan chakki and roasted chana.", "Pickle and green chilli achar lift a plain plate.", "Tell the cook in advance if you avoid onion and garlic.", "Keep a flask; hot water is welcome at altitude.", "Observe fasts with care on trek days, and speak to your doctor if you have sugar trouble."),
    ],
  },
  {
    id: "season",
    h2: "When to Go: Gangaur to Deepawali",
    blocks: [
      p("The yatra season sits between two points Rajasthan knows well: it opens a few weeks after Gangaur and closes around Deepawali and Bhai Dooj."),
      h3("Early summer"),
      p("May and June carry the biggest crowds, as families combine darshan with school holidays. It is also the hottest time to drive out of Jaipur."),
      h3("Rainy months"),
      p("Sawan is sacred to Shiva devotees, yet July and August bring landslides in Garhwal. Flexible travellers go; families with elders should wait."),
      h3("After the rains"),
      p("From mid September to early October the air is clear and queues are shorter. Navratri and Dussehra dates deserve a look before booking. More detail is in our [month by month guide](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "y2027",
    h2: "Char Dham 2027: Kapat Opening and Early Planning",
    blocks: [
      p("The kapat opening dates for 2027 had not been officially announced when this was written. Akha Teej, a favourite wedding day across Rajasthan, is traditionally when Gangotri and Yamunotri open. The Kedarnath and Badrinath dates are declared separately."),
      p("Because Akha Teej is also wedding season, families with a marriage at home should fix the yatra week early. Vehicles get busy at the same time for both purposes."),
      ul("Keep May and September as two candidate windows.", "Wait for official dates before paying non-refundable amounts.", "Renew IDs and collect medical papers during winter.", "Ask for a quote early; confirm it once dates are public."),
    ],
  },
  {
    id: "kaagaz",
    h2: "Panjikaran: Registration and Papers",
    blocks: [
      p(`Every traveller needs a yatra registration (panjikaran). Apply through **${FACT.registration}** or the Tourist Care Uttarakhand app once the 2027 window is opened; that date is not yet notified. For queries, call ${FACT.helpline}.`),
      table(["Paper", "Who needs it"], [["Registration slip", "Every pilgrim"], ["Original photo ID", "Every pilgrim"], ["Doctor's note", "Elders and anyone under treatment"], ["Vehicle trip card", "The taxi; applied on the green card portal"], ["Helicopter ticket", "Only those flying to Kedarnath"]]),
      p(`The vehicle paper comes from **${FACT.greencard}**. A helicopter seat is genuine only if bought on **${FACT.heli}**.`),
    ],
  },
  {
    id: "jamna",
    h2: "Jamnotri: Start With Patience",
    blocks: [
      p("Elders often call it Jamnotri. The temple of Yamuna Maiya sits high above the roadhead, and the path is narrow in places with ponies passing."),
      p("Walk on the hill side, rest without blocking others and agree a meeting spot near the temple in case the group separates. Bathe at the warm spring before darshan. The [Yamunotri cab page](/yamunotri-yatra-taxi-service) explains the approach."),
    ],
  },
  {
    id: "gangadwar",
    h2: "Gangotri and the Galtaji Connection",
    blocks: [
      p("Jaipur devotees know Galta Ji, whose kunds are treated with the reverence of a tirth. At Gangotri you stand in the high valley of Ganga herself, and many collect water to place in the home mandir."),
      p("The walk from parking to temple is short, so this is a restful darshan even for those using a stick. The water is bitterly cold; a few drops on the head are enough if health is delicate. See [the Gangotri journey](/gangotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "kedardham",
    h2: "Kedar Baba: Respect the Climb",
    blocks: [
      p("Nothing on the yatra asks more of the body than Kedarnath. People from flat country should not judge the sixteen kilometres by a morning walk in Central Park."),
      { t: "ol", items: ["Practise on stairs or a hill such as the Nahargarh path, with a doctor's consent.", "Set off at first light.", "Take small sips and small snacks often.", "Keep the group's slowest member in front.", "Turn around or take help if breathing becomes hard."] },
      p("Ponies, palkis and helicopters exist for good reason. Using them takes nothing away from the darshan. Routes are described on the [Kedarnath cab page](/kedarnath-yatra-taxi-service)."),
    ],
  },
  {
    id: "badrivishal",
    h2: "Badrinath: Govind's Devotees Meet Badri Narayan",
    blocks: [
      p("For a city that begins its day with darshan of Govind Dev Ji, the Narayan of Badrinath feels like a natural destination. The bright temple front, the steam of Tapt Kund and the sound of the Alaknanda stay with pilgrims for years."),
      p("Pitru tarpan at Brahma Kapal is performed by many Rajasthani families; ask your family purohit about the vidhi before leaving. Mana, a short distance ahead, is a pleasant final stop. Read [the Badrinath road guide](/badrinath-yatra-taxi-service)."),
    ],
  },
  {
    id: "swasthya",
    h2: "Health Checks Before Leaving Rajasthan",
    blocks: [
      p("Jaipur lies at a little over four hundred metres. Two of the shrines are more than seven times as high. Altitude does not care how fit someone feels at home."),
      ul("Heart, lung, sugar and pressure patients need medical advice first.", "Carry double the usual supply of regular medicines, split between bags.", "Avoid alcohol and heavy fried food during the climb days.", "Watch elders for headache, poor sleep, swelling or confusion.", "Keep insurance papers and a list of allergies handy."),
    ],
  },
  {
    id: "buzurg",
    h2: "Buzurg Yatris: Comfort Over Speed",
    blocks: [
      p("Grandparents are often the reason for this yatra. Small choices make a large difference to them."),
      table(["Concern", "What helps"], [["Back pain on long drives", "A cushion and a halt every two hours"], ["Climbing into the car", "A Crysta with its higher seat"], ["Stairs at hotels", "Ask for a ground floor room"], ["Cold at night", "Thermals and a hot water bottle"], ["Worry at home", "One agreed phone call each evening"]]),
      p("If walking across a room is already difficult, choose a shorter plan around Gangotri and Badrinath, where trekking can be avoided."),
    ],
  },
  {
    id: "chhota",
    h2: "Shorter Yatra for Busy Shop Owners and Employees",
    blocks: [
      p("Traders cannot always close for two weeks. These shorter rounds keep the darshan meaningful."),
      table(["Plan from Jaipur by road", "Approximate days"], [["Haridwar and Rishikesh only", "3"], ["Badrinath with Haridwar", "5–6"], ["Kedarnath with Haridwar", "6"], ["Kedarnath and Badrinath", "8–9"]], "Road versions; rail or air can save a day or so."),
      p("The remaining dhams can be completed in a later year. Many families do exactly that."),
    ],
  },
  {
    id: "raasta",
    h2: "Road Discipline in the Mountains",
    blocks: [
      p("Plains speed has no place on a ghat. Uphill vehicles get priority, overtaking is limited and police may hold traffic during rain or landslides. A driver who waits is doing the job well."),
      p("Night travel is restricted on many hill roads. Begin early, finish early and keep at least a little slack before any commitment back in Jaipur. Check the cancellation and date change terms in writing."),
    ],
  },
  {
    id: "mistakes",
    h2: "Seven Slips to Avoid",
    blocks: [
      { t: "ol", items: ["Driving hill roads in a private car without checking the rules and your own experience.", "Trying to reach Barkot from Jaipur in one day.", "Carrying steel trunks that will not fit.", "Leaving warm clothes to be bought on the way.", "Assuming rooms will be free near the shrines in May.", "Paying strangers for helicopter seats.", "Forgetting that mobile signal disappears in the gorges."] },
    ],
  },
  {
    id: "shekhawati",
    h2: "Joining from Ajmer, Sikar, Alwar, Kota or Jodhpur",
    blocks: [
      p("Rajasthan is wide, and the best starting point changes with your district. The aim is to avoid a long night of travel just before the yatra begins."),
      table(["Your town", "Practical approach", "Keep in mind"], [["Alwar", "Road toward Delhi and on to Haridwar, without coming to Jaipur", "Often the shortest way"], ["Sikar and Jhunjhunu", "Road through Haryana or join the family in Jaipur", "Fix one pickup point"], ["Ajmer and Kishangarh", "Early drive to Jaipur or a northbound train", "Check the boarding station"], ["Kota", "Train toward Delhi or Haridwar", "Hiring from Haridwar is usually easier"], ["Jodhpur, Bikaner and Udaipur", "Overnight train or flight, then join at Haridwar", "Rest a night before the hills"]], "Pickups outside Jaipur are quoted individually."),
      p("Where relatives come from different towns, one night together in Haridwar is the simplest way to gather everyone. Send us each arrival time so the car is ready for the whole party."),
    ],
  },
  {
    id: "home-prep",
    h2: "Preparing the Household Before a Thirteen Day Absence",
    blocks: [
      p("A yatra of this length needs a little arrangement at home, more so when grandparents and parents travel together and the shop or house is left with others."),
      { t: "ol", items: ["Hand the itinerary and hotel numbers to one relative who is staying back.", "Settle bills, society dues and medicine deliveries that fall in those weeks.", "Arrange care for pets, plants and the daily puja at the home mandir.", "Tell your bank if you expect unusual withdrawals.", "Back up important documents to a phone and also carry paper copies.", "Leave valuables and heavy jewellery at home."] },
      h3("The night before"),
      p("Load nothing fragile, charge every device, keep cash in two places and sleep early. A four o'clock start feels easy only when the bags were closed the previous afternoon."),
    ],
  },
  {
    id: "enroute",
    h2: "Prasad, Offerings and What to Bring Back",
    blocks: [
      p("Relatives will expect something from the dhams. Plan light: dry prasad, small brass lotas, rudraksha from a trusted shop and sealed Gangajal travel well. Buy bulky items on the last evening at Rishikesh or Haridwar so they do not ride in the car for two weeks."),
      p("Fix offerings and puja charges at official counters where they exist, ask for a receipt, and politely decline anyone who insists that a ritual is compulsory when your family has no such custom."),
    ],
  },
  {
    id: "confirm",
    h2: "Fix Your Jaipur Booking",
    blocks: [
      { t: "ol", items: ["Share your dates, group size, ages and whether you want the car from Jaipur or Haridwar.", "Receive an itemised quote for each option.", "Pick the vehicle after comparing totals.", "Confirm once the kapat dates are announced.", "Pay the stated advance and complete panjikaran.", "Collect driver and vehicle particulars before departure."] },
      p("Go India Cab's office is at WZ-69, First Floor, Todapur, New Delhi 110012. See the [Terms & Conditions](/terms-conditions), and the [complete Char Dham overview](/char-dham-yatra-taxi-service) for the wider route."),
    ],
  },
]

export const FAQS = [
  { question: "Can I go to Char Dham by car from Jaipur?", answer: "Yes. Reach Haridwar in one long day and continue to the four dhams. A door to door commercial cab can be quoted on request." },
  { question: "How far is Haridwar from Jaipur?", answer: "Roughly 470 to 510 km by road, depending on the route." },
  { question: "Is thirteen days enough from Jaipur?", answer: "Yes for all four dhams by road, provided the roads stay open. Keep a spare day if you can." },
  { question: "What is the estimated fare in a Crysta from Jaipur?", answer: `About ${door(RATE.crysta)} in kilometre charges for the round trip, with allowance, tolls, taxes and permits extra.` },
  { question: "Is it cheaper to take a train to Haridwar first?", answer: `Often worth checking. The Crysta circuit from Haridwar is about ${hill(RATE.crysta)} in kilometre charges, to which you add rail fares.` },
  { question: "Is there a direct train from Jaipur to Haridwar?", answer: "Yes, taking around eleven to twelve hours. Check IRCTC for your date." },
  { question: "When do the kapat open in 2027?", answer: "Not yet announced. Gangotri and Yamunotri traditionally open on Akha Teej." },
  { question: "Can Ajmer or Sikar families join from their town?", answer: "Ask for a quote with your pickup point; the extra distance is shown separately." },
  { question: "Do children need registration?", answer: "Register every traveller and follow the age rules shown on the official portal for that season." },
  { question: "Where do we sleep before Kedarnath?", answer: "This plan uses Rampur, close to Sonprayag." },
  { question: "Are meals included?", answer: "No. The quotation covers vehicle and driver." },
  { question: "What if the road is blocked?", answer: "The driver waits or takes a permitted route. Keep a flexible return and read the written terms." },
  { question: "Is Jamnotri or Kedarnath harder?", answer: "Kedarnath is much longer. Yamunotri is shorter but steep." },
  { question: "Should we book from Jaipur or from Haridwar?", answer: "Book from Jaipur if you carry much luggage or want to avoid stations. Book from Haridwar if you prefer a shorter drive and a hill vehicle hired locally." },
  { question: "Can we visit Mathura on the way?", answer: "Yes, if planned in advance, with the extra distance added to the quote." },
]
