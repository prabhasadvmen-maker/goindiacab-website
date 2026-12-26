// Content for /char-dham-yatra-taxi-service-from-ahmedabad. Written separately from the other city pages:
// Yoga Express first, Sitapur and Joshimath halts, and advice for Gujarati yatris.
// {{...}} tokens add the live Char Dham fare-zone surcharge. Distances and times are approximate.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

const [LO, HI] = KM.haridwarCircuit
const est = (rate: number) => fareRange(LO, HI, rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Ahmedabad", to: "Yoga Express", km: "rail", time: "about a day", night: "Train", text: "Set off from Sabarmati side with a tiffin of thepla and pickle. Confirm the boarding station printed on your ticket the evening before." },
  { day: "Day 2", from: "On the train", to: "Haridwar", km: "rail", time: "arrival as per timetable", night: "Haridwar", text: "Our driver receives the family at Haridwar Junction. Freshen up, take a holy dip and keep bedtime early." },
  { day: "Day 3", from: "Haridwar", to: "Barkot", km: "roughly 210 km", time: "7–8 h", night: "Barkot", text: "The plains end quickly. Lunch on the way and reach Barkot with daylight to spare." },
  { day: "Day 4", from: "Barkot", to: "Yamunotri, return", km: "90 km of road and a 6 km climb each way", time: "a long day", night: "Barkot", text: "Leave before sunrise for Janki Chatti. Yamuna darshan, prasad cooked at the hot kund and back before evening." },
  { day: "Day 5", from: "Barkot", to: "Uttarkashi", km: "about 90 km", time: "4 h", night: "Uttarkashi", text: "A breathing day. Attend evening aarti and sort the warm clothes for Gangotri." },
  { day: "Day 6", from: "Uttarkashi", to: "Gangotri, return", km: "about 200 km round", time: "9 h", night: "Uttarkashi", text: "Snan is optional in the icy river; darshan, Gangajal and Surya Kund are not to be missed." },
  { day: "Day 7", from: "Uttarkashi", to: "Sitapur", km: "about 240 km", time: "10 h", night: "Sitapur", text: "A full day on the road to the foot of the Kedarnath route. Carry dinner-light snacks and settle in early." },
  { day: "Day 8", from: "Sitapur", to: "Kedarnath", km: "3 km by road, shuttle and 16 km climb", time: "whole day", night: "Kedarnath", text: "Sonprayag is minutes away, so the queue for the shuttle can be joined before the rush." },
  { day: "Day 9", from: "Kedarnath", to: "Sitapur", km: "climb down", time: "6–7 h", night: "Sitapur", text: "Take abhishek or darshan in the morning if slots permit, then walk down to hot food and a soft bed." },
  { day: "Day 10", from: "Sitapur", to: "Joshimath", km: "about 170 km", time: "7 h", night: "Joshimath", text: "Cross towards the Alaknanda. Visit the Narsingh temple in the evening." },
  { day: "Day 11", from: "Joshimath", to: "Badrinath", km: "about 45 km", time: "2 h", night: "Badrinath", text: "A short climb, so there is time for Tapt Kund, unhurried darshan, Brahma Kapal and Mana." },
  { day: "Day 12", from: "Badrinath", to: "Rudraprayag", km: "about 160 km", time: "7 h", night: "Rudraprayag", text: "Early mangala darshan for those who wish, then down past Vishnuprayag, Nandprayag and Karnaprayag." },
  { day: "Day 13", from: "Rudraprayag", to: "Haridwar", km: "about 165 km", time: "6 h", night: "Haridwar", text: "See Devprayag, reach Haridwar and shop for prasad and gifts." },
  { day: "Day 14", from: "Haridwar", to: "Ahmedabad by train", km: "rail", time: "about a day", night: "Train", text: "Station drop for the homeward Yoga Express." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "gujarat",
    h2: "Ahmedabad's Pilgrims and the Call of Badri-Kedar",
    blocks: [
      p("Gujarat is a land of yatris. Dwarka and Somnath are within a night's journey, Ambaji and Pavagadh fill every Navratri, and Narmada parikrama stories are told in many homes. Yet a **Char Dham Yatra from Ahmedabad** to the Himalayan shrines still stands apart, often planned as the great journey of a parent's life."),
      p("Uttarakhand's circuit of Yamunotri, Gangotri, Kedarnath and Badrinath asks for two weeks, warm clothes and some patience. Reaching north India is easy from Ahmedabad; what decides the comfort of the trip is the vehicle that takes over once you arrive. We provide that vehicle with a hill-experienced driver, reserved for your party alone."),
      h3("Chota Char Dham or Bada Char Dham?"),
      p("The two are often confused. The **Chota Char Dham** is the Uttarakhand set described on this page. The **Bada Char Dham** consists of Badrinath, Dwarka, Puri and Rameswaram, spread across the four corners of India. Gujarat is already home to Dwarka, and Badrinath belongs to both lists, so this yatra completes two of the larger four for many families."),
      h3("Where our Gujarati enquiries come from"),
      p("Maninagar, Satellite, Bopal, Naranpura, Navrangpura, Ghatlodia, Chandkheda, Nikol, Vastral and Gandhinagar, as well as Vadodara, Surat, Rajkot, Bhavnagar, Mehsana, Anand and Nadiad."),
    ],
  },
  {
    id: "yoga-express",
    h2: "Yoga Express: Ahmedabad to Haridwar Without Changing Trains",
    blocks: [
      p("Ahmedabad has a real advantage. The **Yoga Express**, train 19031, runs daily to Haridwar and its partner 19032 brings you home. Older travellers may remember it as the Haridwar Mail. The ride takes close to a day, so you board once and get down at the start of your yatra."),
      h3("Check these before you travel"),
      ul("Boarding point: the train has been starting from the Sabarmati side rather than the main Kalupur station, so read your ticket carefully.", "Current timing and fare on IRCTC, since travel websites do not match each other.", "Berth status for both directions before paying anyone for hotels.", "Lower berths for senior passengers."),
      p("In the May rush and after the monsoon, seats on this train go fast. Book on the day reservations open. If nothing is available, a Delhi train followed by rail or road to Haridwar is the usual fallback."),
    ],
  },
  {
    id: "flying",
    h2: "Ahmedabad to Dehradun by Air",
    blocks: [
      p("Those who cannot spare two days on the rails can fly. IndiGo has operated a nonstop service from Ahmedabad to Dehradun that takes under two hours. Timings and frequency have been revised from season to season, so verify the flight for your own date."),
      p("Jolly Grant airport is about forty kilometres from Haridwar. Flyers join the plan below at Day 2 and drive home-bound on Day 13 or 14, which trims the trip by around two days. Connections through Delhi or Mumbai are another option."),
      table(["Choice", "Travel time", "Best when"], [["Yoga Express", "About a day", "Seniors comfortable in AC coaches; budget matters"], ["Nonstop flight", "Under two hours", "Leave is short"], ["Flight to Delhi, then road", "Flight plus 6–7 hours", "Better fares are on the Delhi sector"], ["Own car from Gujarat", "Three days or so each way", "Seasoned long distance drivers only"]], "Approximate."),
      p("If you choose Delhi, our [pickup from Delhi](/delhi-to-char-dham-yatra-taxi) covers the hills and the plains leg in one car."),
    ],
  },
  {
    id: "station",
    h2: "Meeting Your Car at Haridwar Junction",
    blocks: [
      p("A day before boarding you receive the driver's name, mobile number and vehicle registration. When the train passes Delhi side, send a short message so the driver knows you are on schedule."),
      { t: "ol", items: ["Gather the whole group on the platform before walking out.", "Meet at the agreed gate and tally the bags.", "Keep one small bag with medicines and documents on your lap.", "Drive to the hotel; do not attempt the hills the same day.", "Agree the breakfast and departure time with the driver."] },
      p("If the train runs late by several hours, inform us; the night halt can be adjusted rather than the whole plan."),
    ],
  },
  {
    id: "design",
    h2: "The Thinking Behind Sitapur and Joshimath",
    blocks: [
      p("Night halts decide whether a yatra feels peaceful or breathless. This plan uses two bases that serve elders well."),
      h3("Two nights at Sitapur"),
      p("Sitapur lies a few minutes short of Sonprayag, where the Kedarnath shuttle begins. You leave the car and most luggage there, climb with a light bag and return to the same area. Fewer packing changes mean less confusion."),
      h3("One night at Joshimath"),
      p("Joshimath is the winter seat associated with Badri Vishal and has the old Narsingh temple. Stopping there leaves only a short run to Badrinath next morning, before traffic builds. Local restrictions can change, so the halt is moved if the authorities advise."),
      h3("Is a shorter plan possible?"),
      p("Yes, strong travellers can compress the road portion to ten days. We would rather you did not do so with parents in their seventies."),
    ],
  },
  {
    id: "budget",
    h2: "Yatra Budget for a Gujarati Family",
    blocks: [
      p("Set aside money under four heads: rail or air fare, the vehicle, rooms with meals, and temple-side services. The second is what we quote, and here are the working figures."),
      table(["Vehicle", "Rate per km", "Road circuit estimate"], [["Sedan (4 seats)", `₹${T.rate(RATE.sedan)}`, est(RATE.sedan)], ["Ertiga (6 seats)", `₹${T.rate(RATE.ertiga)}`, est(RATE.ertiga)], ["Innova Crysta", `₹${T.rate(RATE.crysta)}`, est(RATE.crysta)], ["12 seat Traveller", `₹${T.rate(RATE.tempo12)}`, est(RATE.tempo12)], ["16 seat Traveller", `₹${T.rate(RATE.tempo16)}`, est(RATE.tempo16)]], `Haridwar to Haridwar, taken as ${LO.toLocaleString("en-IN")}–${HI.toLocaleString("en-IN")} km, with the hill surcharge.`),
      h3("Keep separate cash for"),
      ul("The driver's daily allowance", "Highway tolls, parking slips and state tax", "GST where it applies", "Ponies, palkis, porters or a helicopter seat", "Puja, donation and prasad", "A cushion for an extra night if a road shuts"),
      h3("Splitting the bill"),
      p("Friends from the same society often travel together. Twelve people in one Traveller generally pay less per head than three small cars, and the bhajans are better. Agree in writing how shared costs will be divided."),
    ],
  },
  {
    id: "choose",
    h2: "From Dzire to Urbania: Picking the Right Size",
    blocks: [
      p("Gujarati families rarely travel light: snack boxes, blankets and medicines add up. Count the bags honestly when you enquire."),
      h3("Up to three travellers"),
      p("A sedan is enough if everyone manages with one soft bag."),
      h3("Four to six"),
      p("An Ertiga is the economical family option. For more legroom and an easier step for grandparents, take the [Crysta](/char-dham-yatra-innova-crysta-taxi)."),
      h3("Seven to twenty six"),
      p("A [Traveller](/char-dham-yatra-tempo-traveller) keeps the whole sangh together. Force Urbania and a 27 seat mini coach are quoted on request; reserve them early because few are permitted and parking at shrines is tight."),
    ],
  },
  {
    id: "rasoi",
    h2: "Gujarati Food on a Himalayan Road",
    blocks: [
      p("The route is vegetarian friendly, which suits most Gujarati pilgrims, but the taste differs. Dal is not sweet, shaak is spicier and kadhi is rare. Some towns have dhabas advertising Gujarati thali; do not plan your day around finding one."),
      h3("Pack from home"),
      ul("Thepla, khakhra, sev and dry chivda", "Sukhdi or ladoo for energy on the climb", "Masala chai powder or your own tea bags", "A small jar of chundo or pickle"),
      h3("Jain travellers"),
      p("Food without onion, garlic and root vegetables is not assured. Speak to the hotel and the driver in advance, carry your own dry provisions and ask the cook to prepare plain dal and rice."),
    ],
  },
  {
    id: "navratri",
    h2: "Choosing Dates Around Vacation, Navratri and Diwali",
    blocks: [
      p("School summer holidays make May the favourite month in Gujarat. Traders and shop owners often prefer the quiet weeks after the rains, before Diwali accounts and Bestu Varas."),
      table(["Time of year", "Road and weather", "Family calendar"], [["Early season, May", "Snow peaks, heavy crowd", "Vacation time"], ["June", "Peak rush, rain nearing", "Schools reopen mid-month"], ["Monsoon", "Slides likely", "Not recommended"], ["Mid September to early October", "Clean air, green slopes", "Navratri dates vary"], ["Late October", "Very cold, shrines closing", "Diwali at home for most"]]),
      p("Many prefer to return before the first day of Navratri so nobody misses garba. See also our [season guide](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "akhatrij",
    h2: "2027 Opening Dates: What Is Known So Far",
    blocks: [
      p("As of now no official date has been released for the 2027 yatra. Gujaratis have a handy marker: Gangotri and Yamunotri customarily open on Akhatrij, the same day new ventures begin. Kedarnath and Badrinath follow their own announcements, made earlier in the year."),
      { t: "ol", items: ["In winter, settle who is travelling and renew any expired ID.", "Around January and February, watch for the temple announcements.", "Once dates are published, reserve train or flight.", "Then confirm the vehicle and the harder rooms at Sitapur, Kedarnath and Badrinath.", "Register when the official window opens."] },
    ],
  },
  {
    id: "yamunaji",
    h2: "Yamunotri for Devotees of Yamunaji",
    blocks: [
      p("Followers of Pushtimarg hold Shri Yamunaji especially dear, and many recite the Yamunashtak at home. Standing beside her young stream in the mountains is a moving moment for them."),
      p("Reaching it takes effort: a steep walk of roughly six kilometres from Janki Chatti. Elders can engage a palki at the official counter. Start early, because afternoon rain is common. More on the [Yamunotri taxi page](/yamunotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "gangaji",
    h2: "Gangotri: Lotaji, Darshan and Silence",
    blocks: [
      p("Bringing home a sealed lota of Gangajal for a future puja or for the last rites of an elder is a custom in many Gujarati houses. Gangotri is where most fill it."),
      p("No trek is needed; the temple is a level walk from the parking area. That makes this the Dham where grandparents can linger while the younger ones explore. Read about [travelling to Gangotri](/gangotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "bholenath",
    h2: "Kedarnath After Somnath: The Northern Jyotirlinga",
    blocks: [
      p("Gujarat begins the list of twelve Jyotirlingas with Somnath and Nageshwar. Kedarnath, high above the Mandakini, is the one that tests the body."),
      table(["Way up", "Effort", "Remember"], [["Own feet", "High", "Practise walking for two months"], ["Pony", "Moderate", "Hold firmly; knees may ache"], ["Palki", "Low", "Costs more; book at the counter"], ["Helicopter", "Least", `Only via ${FACT.heli}`]], "Weather can stop any of these."),
      p("Nobody should buy a helicopter seat from a WhatsApp forward or a caller offering confirmed tickets. Details of the approach are on our [Kedarnath page](/kedarnath-yatra-taxi-service)."),
    ],
  },
  {
    id: "vishal",
    h2: "Badri Vishal, Pitru Tarpan and Bhagwat Katha",
    blocks: [
      p("Badrinath is the closing darshan and, for many, the emotional peak. Vehicles reach the town, Tapt Kund warms tired limbs and Brahma Kapal receives offerings for ancestors."),
      p("Gujarati groups sometimes organise a Bhagwat katha week here. If you are joining one, tell us the katha dates so the car plan is built around them, with extra halt days quoted openly. Our [Badrinath page](/badrinath-yatra-taxi-service) covers the road."),
    ],
  },
  {
    id: "ba-dada",
    h2: "Taking Ba and Dada on the Yatra",
    blocks: [
      p("Senior pilgrims are the reason behind many Ahmedabad bookings. Plan for their speed from the first conversation."),
      ul("A doctor's clearance comes before any ticket.", "Medicines go in two separate bags, with a written chart.", "Ask hotels for western toilets and hot water.", "A stick, muffler and woollen socks help more than expected.", "One younger relative should always stay beside them in queues.", "Skipping a climb and having darshan by palki is perfectly respectable."),
      p("For children living in the US, Canada or the UK who book on behalf of parents: give us an Indian contact number as well, so the driver is never dependent on an international call."),
    ],
  },
  {
    id: "altitude",
    h2: "From 50 Metres to 3,500: Altitude Care",
    blocks: [
      p("Ahmedabad is barely above fifty metres. The two higher shrines are beyond three thousand, where the air is thin and cold. Diabetes, blood pressure, asthma and heart trouble need particular care."),
      { t: "ol", items: ["See your physician six to eight weeks ahead.", "Build stamina with morning walks along the riverfront or your society lanes.", "In the hills, rise slowly and drink warm water often.", "Avoid heavy fried food on climbing days, however tempting the farsan.", "Report dizziness, chest tightness or unusual breathlessness at once."] },
    ],
  },
  {
    id: "thandi",
    h2: "Dressing for Cold After a Gujarat Summer",
    blocks: [
      p("You may board in forty degree heat and shiver two days later. Keep the woollens reachable and not at the bottom of the trunk."),
      table(["Carry", "For"], [["Body warmers", "Kedarnath night and Badrinath dawn"], ["Sweater with a windcheater over it", "Layers you can remove in the car"], ["Plastic poncho", "Sudden showers"], ["Cap, gloves, two sock pairs", "Ears and fingers"], ["Canvas or sports shoes with grip", "Wet steps"], ["Cold cream", "Cracked skin"]]),
    ],
  },
  {
    id: "noondhni",
    h2: "Registration for Yatris from Gujarat",
    blocks: [
      p(`Registration (noondhni) is mandatory for each pilgrim. The portal is **${FACT.registration}**, and the Tourist Care Uttarakhand app works too. The opening of 2027 registration has not been notified. Questions can go to the helpline, ${FACT.helpline}.`),
      ul("Use one family mobile number that will travel with you.", "Spell names exactly as on the ID.", "Print the slips; phone batteries die.", "Forward the group ID to us for the vehicle paperwork."),
      p(`The car's trip card is a separate item issued on **${FACT.greencard}**.`),
    ],
  },
  {
    id: "operators",
    h2: "Sangh Tour with Maharaj, or an Independent Car?",
    blocks: [
      p("Ahmedabad has many tour organisers who travel with a cook and serve Gujarati meals. That is a genuine comfort. An independent car gives a different one."),
      table(["Matter", "Organised sangh", "Own car with us"], [["Meals", "Gujarati, on schedule", "Local food of your choosing"], ["Wake-up time", "Set for everyone", "Decided with your driver"], ["Stops for a tired elder", "Limited", "Whenever it is safe"], ["Rooms", "Allotted", "Booked by you"]]),
      p("We do not sell hotel packages or include rail tickets. Our quotation is for the vehicle and driver."),
    ],
  },
  {
    id: "delays",
    h2: "Weather Holds and Refunds",
    blocks: [
      p("A hill road can close without warning. Police may park vehicles for the night when rain is heavy. Treat the schedule as a plan, not a promise from the mountains."),
      p("Choose a return ticket that leaves some slack, carry extra medicines and ask us for cancellation and date-change terms in writing before the advance goes out."),
    ],
  },
  {
    id: "cities",
    h2: "Starting from Surat, Vadodara, Rajkot or Saurashtra",
    blocks: [
      p("Not every Gujarati yatri begins at Ahmedabad. The best plan depends on which station or airport is easiest for your elders."),
      table(["Home town", "Sensible way north", "Point to note"], [["Vadodara and Anand", "Come to Ahmedabad for the daily Haridwar train, or take a Delhi train", "Delhi trains are plentiful on the main line"], ["Surat and Navsari", "Delhi train or a flight", "Changing at Delhi is often simpler than doubling back"], ["Rajkot, Jamnagar, Junagadh", "Overnight to Ahmedabad, then onward", "Keep a few hours between connections"], ["Bhavnagar", "Road or rail to Ahmedabad", "Arrive the previous evening if elders tire easily"], ["Mehsana and Palanpur", "Board a northbound train en route if it halts there", "Check the boarding point while booking"]], "Verify trains and halts on IRCTC."),
      p("Whichever way you travel, give us one meeting place and one expected time. Two family branches arriving on separate trains can meet at a Haridwar hotel and start together the next morning."),
    ],
  },
  {
    id: "one-day",
    h2: "What a Typical Day on the Road Looks Like",
    blocks: [
      p("First time pilgrims often ask how the hours pass between temples. Hill days have a simple shape, and knowing it helps grandparents prepare."),
      { t: "ol", items: ["Wake early, often before six, and have tea in the room.", "Load bags while the driver checks the vehicle.", "Drive two or three hours before a proper breakfast halt.", "Stop briefly every few hours to stretch and use a washroom.", "Reach the night halt by evening, before the hill road turns dark.", "Eat lightly, charge phones, lay out the next day's clothes and sleep."] },
      h3("Passing the time"),
      p("Many families sing bhajans, listen to a recorded katha or simply watch the river. Download what you want before leaving Haridwar, because the signal comes and goes. If anyone suffers from motion sickness, seat them near the front and open a window on the bends."),
      h3("Courtesy to the driver"),
      p("A hill driver needs rest and concentration. Agree the next start time each evening, avoid pressing for extra distance late in the day and raise any concern with us early, while something can still be done about it."),
    ],
  },
  {
    id: "rishikesh-pause",
    h2: "An Extra Day in Haridwar or Rishikesh",
    blocks: [
      p("Having travelled a thousand kilometres, many yatris like one unhurried day beside the Ganga before going home. In Haridwar that can mean Mansa Devi by ropeway and the evening aarti; in Rishikesh, the riverside ashrams and the suspension bridge area. It also works as a safety margin if rain slows the last hill days. Mention it when you enquire so the extra day appears in the quotation."),
    ],
  },
  {
    id: "sankalp",
    h2: "How to Confirm Your Booking from Ahmedabad",
    blocks: [
      { t: "ol", items: ["Send a WhatsApp with month, headcount, ages and train or flight preference.", "Receive an itemised quotation for the right vehicle.", "Lock travel tickets after the temple dates are public.", "Transfer the advance named in the quotation.", "Get driver particulars before you board."] },
      p("Go India Cab operates from WZ-69, First Floor, Todapur, New Delhi 110012. Read the [Terms & Conditions](/terms-conditions) and browse the [overall Char Dham guide](/char-dham-yatra-taxi-service)."),
    ],
  },
]

export const FAQS = [
  { question: "Is there a direct train from Ahmedabad to Haridwar?", answer: "Yes. The Yoga Express, 19031, runs daily and takes about a day. Verify the boarding station and timing on IRCTC." },
  { question: "What is the difference between Chota and Bada Char Dham?", answer: "Chota Char Dham is Yamunotri, Gangotri, Kedarnath and Badrinath. Bada Char Dham is Badrinath, Dwarka, Puri and Rameswaram." },
  { question: "How long is the yatra from Ahmedabad by train?", answer: "About 14 days including both rail legs. Flying shortens it by around two days." },
  { question: "What will an Innova Crysta cost for the circuit?", answer: `Roughly ${est(RATE.crysta)} in kilometre charges from Haridwar, with allowance, tolls, parking and taxes extra.` },
  { question: "Can a Gujarati group of twelve share one vehicle?", answer: `Yes, a 12 seat Traveller, estimated at ${est(RATE.tempo12)} in kilometre charges. Take a larger one if luggage is heavy.` },
  { question: "Will we get Jain food?", answer: "Not reliably. Carry dry food and speak to each hotel in advance." },
  { question: "Is there a nonstop flight to Dehradun from Ahmedabad?", answer: "IndiGo has flown this route nonstop. Schedules change, so check your date." },
  { question: "When do the temples open in 2027?", answer: "Official dates are awaited. Gangotri and Yamunotri usually open on Akhatrij." },
  { question: "Can my parents travel without us?", answer: "Many do. Make sure they are medically fit, share contacts and book comfortable rooms." },
  { question: "Which halt is used for Kedarnath?", answer: "Sitapur, close to Sonprayag, for two nights." },
  { question: "Can the trip fit around Navratri?", answer: "Yes, plan to travel in September and return before it begins, after checking that year's calendar." },
  { question: "Does the taxi come to Ahmedabad?", answer: "No. It waits for you at Haridwar, Dehradun or Delhi." },
  { question: "Do we pay the full amount at booking?", answer: "You pay the advance stated in your quotation; the rest follows the written terms." },
  { question: "Can we add Rishikesh sightseeing?", answer: "Yes, mention it while enquiring so the distance and timing are included." },
]
