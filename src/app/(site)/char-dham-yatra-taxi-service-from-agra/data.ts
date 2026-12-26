// Content for /char-dham-yatra-taxi-service-from-agra. Written separately from the other city pages:
// Yamuna and Braj angle, Kharadi, Harsil, Govindghat and Devprayag halts.
// Fares are per-km estimates; {{...}} tokens add the live Char Dham fare-zone surcharge.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

// Approximate round trip from Agra by road: the Haridwar circuit plus both Agra–Haridwar legs.
const LO = 2150
const HI = 2450
const agra = (rate: number) => fareRange(LO, HI, rate)
const ghat = (rate: number) => fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Agra", to: "Haridwar", km: "about 360–410 km", time: "7–9 h", night: "Haridwar", text: "Leave the Taj city at dawn and reach the Ganga with the afternoon still open. A short rest, then the evening lamps." },
  { day: "Day 2", from: "Haridwar", to: "Kharadi", km: "about 230 km", time: "8 h", night: "Kharadi", text: "Kharadi is a riverside stretch beyond Barkot that shaves time off the next morning." },
  { day: "Day 3", from: "Kharadi", to: "Yamunotri and back", km: "short drive and 6 km climb each way", time: "full day", night: "Kharadi", text: "Meet Yamuna Ji near her source, a very different river from the one behind the Taj Mahal." },
  { day: "Day 4", from: "Kharadi", to: "Harsil", km: "about 210 km", time: "8 h", night: "Harsil", text: "By way of Uttarkashi into the deodar valley, known for its apple orchards." },
  { day: "Day 5", from: "Harsil", to: "Gangotri, then Uttarkashi", km: "25 km up and about 100 km down", time: "8 h", night: "Uttarkashi", text: "Gangotri is under an hour from Harsil, so darshan comes early and the afternoon is spent descending." },
  { day: "Day 6", from: "Uttarkashi", to: "Guptkashi", km: "about 210 km", time: "9 h", night: "Guptkashi", text: "A long, winding transfer. Keep lemon, ginger and medicine for nausea within reach." },
  { day: "Day 7", from: "Guptkashi", to: "Kedarnath", km: "30 km road, shuttle and 16 km climb", time: "whole day", night: "Kedarnath", text: "Set out in the dark for Sonprayag and be on the path by sunrise." },
  { day: "Day 8", from: "Kedarnath", to: "Sitapur", km: "descent", time: "6–7 h", night: "Sitapur", text: "Walk down after darshan and stop at the first comfortable bed beyond Sonprayag." },
  { day: "Day 9", from: "Sitapur", to: "Govindghat", km: "about 210 km", time: "8–9 h", night: "Govindghat", text: "Cross to the Alaknanda valley and stay where the Valley of Flowers and Hemkund path begins." },
  { day: "Day 10", from: "Govindghat", to: "Badrinath", km: "about 25 km", time: "1–1.5 h", night: "Badrinath", text: "A very short morning drive, then the whole day for darshan, Tapt Kund and Mana." },
  { day: "Day 11", from: "Badrinath", to: "Devprayag", km: "about 225 km", time: "9 h", night: "Devprayag", text: "Down the gorge to the confluence where the Alaknanda and Bhagirathi take the name Ganga." },
  { day: "Day 12", from: "Devprayag", to: "Agra", km: "about 450–500 km", time: "11–12 h", night: "Home", text: "The final long run. Break it at Haridwar with an extra night if anyone is tired." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "yamuna-thread",
    h2: "Follow the Yamuna Home to Her Source",
    blocks: [
      p("Agra lives beside the Yamuna. Children grow up seeing her from the Fort, from the Strand Road bridges and behind the white dome of the Taj. A **Char Dham Yatra from Agra** begins, quite naturally, by travelling up that very river to the mountains where she first appears."),
      p("The journey then turns to Ganga at Gangotri, to Shiva at Kedarnath and to Vishnu at Badrinath. From Agra it can be done entirely by road, without an airport or a long rail journey, which makes it one of the more convenient starting points for the yatra."),
      h3("The essentials in five lines"),
      ul("**Length:** around twelve days by road.", "**First day:** Agra to Haridwar.", "**Order:** Yamunotri, Gangotri, Kedarnath, Badrinath.", "**Walking:** two serious climbs, at Yamunotri and Kedarnath.", "**Booking:** ask early for May, June and late September."),
      h3("Parts of the region we hear from"),
      p("Sikandra, Kamla Nagar, Dayalbagh, Tajganj, Shahganj, Sadar, Fatehabad Road and Khandari, plus families from Mathura, Vrindavan, Firozabad, Hathras, Aligarh, Bharatpur, Dholpur and Gwalior."),
    ],
  },
  {
    id: "agra-haridwar",
    h2: "Agra to Haridwar: Choosing the First Leg",
    blocks: [
      p("Map services and travel sites give different figures for Agra to Haridwar by road, mostly between about 350 and 410 km. The difference comes from the route taken, whether by the Yamuna Expressway and Delhi NCR side or through Aligarh and western Uttar Pradesh. Your driver chooses on the day according to traffic and roadworks."),
      h3("A sensible first day"),
      { t: "ol", items: ["Start around five in the morning from your doorstep.", "Breakfast on the highway once the city is behind you.", "Keep one long halt for lunch and two short ones.", "Reach Haridwar in daylight and check in.", "Visit Har Ki Pauri only if the family has energy left."] },
      p("Anyone who wishes to break the day can halt for darshan at Mathura or Vrindavan. Ask for it while booking so the distance is included."),
    ],
  },
  {
    id: "rail-option",
    h2: "Going to Haridwar by Train Instead",
    blocks: [
      p("Trains such as the **Utkal Express** run from Agra Cantt towards Haridwar, taking roughly eleven hours, and other services pass through Tundla. Running days and times should be confirmed on IRCTC, as websites do not agree on every detail."),
      p("The train suits small groups with light bags who are happy to hire a vehicle in Haridwar. A car from home suits larger families, elders who find platforms difficult and anyone carrying bedding or provisions."),
      table(["Point", "Car from Agra", "Train and then car"], [["Door pickup", "Yes", "No, you reach the station"], ["Luggage", "Stays in one boot", "Carried on platforms"], ["Elders", "Halts when needed", "Depends on berth"], ["Cost", "Higher kilometres", "Fewer car kilometres plus tickets"]]),
      p("Both can be quoted. See the [Haridwar start option](/haridwar-to-char-dham-yatra-taxi) if you choose the train."),
    ],
  },
  {
    id: "agra-pickup",
    h2: "Pickup in Agra and Mathura",
    blocks: [
      p("We already operate [taxis in Agra](/popular-routes/cab-service-in-agra), and a full yatra car from your home can be quoted on request. A Himalayan circuit is not an ordinary outstation trip, so confirm these points in writing."),
      ul("The vehicle is a commercial taxi able to obtain the Uttarakhand trip card.", "The driver has hill experience and stays for the whole yatra.", "State taxes, permits and tolls are listed.", "The billing for plains and hill kilometres is explained.", "Minimum kilometres per day, if applied, are stated.", "A replacement arrangement exists if the vehicle breaks down."),
      p("Pickup can be from your house, a dharamshala or Agra Cantt station for relatives arriving from elsewhere."),
    ],
  },
  {
    id: "route-logic",
    h2: "Why This Plan Sleeps at Harsil, Govindghat and Devprayag",
    blocks: [
      p("Most plans repeat the same big towns. This one picks a few halts that change the feel of the journey."),
      h3("Harsil instead of a round trip"),
      p("Sleeping at Harsil means Gangotri is a short hop away. The crowd from lower down has not yet arrived when you reach the temple."),
      h3("Govindghat before Badrinath"),
      p("Only a small distance separates Govindghat from Badrinath, so the darshan day is relaxed. In peak pilgrimage weeks rooms here may be taken by Hemkund Sahib travellers, in which case the halt shifts to Joshimath."),
      h3("Devprayag on the way down"),
      p("A night at Devprayag lets you see the sangam without hurry and leaves the final highway day for the plains."),
      p("Halts depend on room availability and road orders, and any change is discussed with you first."),
    ],
  },
  {
    id: "cost-compare",
    h2: "Taxi Cost: Round Trip from Agra Versus from Haridwar",
    blocks: [
      p("The table places both options next to each other so that you can see what the two Agra legs add. Figures cover kilometres only, at our hill rates."),
      table(["Car", "Per km", "Agra and back", "Haridwar circuit"], [["Dzire or Etios", `₹${T.rate(RATE.sedan)}`, agra(RATE.sedan), ghat(RATE.sedan)], ["Ertiga", `₹${T.rate(RATE.ertiga)}`, agra(RATE.ertiga), ghat(RATE.ertiga)], ["Innova Crysta", `₹${T.rate(RATE.crysta)}`, agra(RATE.crysta), ghat(RATE.crysta)], ["Traveller 12", `₹${T.rate(RATE.tempo12)}`, agra(RATE.tempo12), ghat(RATE.tempo12)], ["Traveller 16", `₹${T.rate(RATE.tempo16)}`, agra(RATE.tempo16), ghat(RATE.tempo16)]], `Agra round trip assumed at ${LO.toLocaleString("en-IN")}–${HI.toLocaleString("en-IN")} km. A written quote may price the highway section differently.`),
      h3("Heads not covered"),
      p("The driver's daily allowance, tolls, parking, state levies, GST, rooms, food, ponies or palkis, helicopter fares and temple offerings are all additional."),
    ],
  },
  {
    id: "vehicle-pick",
    h2: "Selecting a Vehicle for the Climb",
    blocks: [
      p("The right car is the one in which the least fit traveller can sit for nine hours."),
      table(["Travellers", "Suggested car", "Comment"], [["2 to 3", "Sedan", "Light bags only"], ["4 to 5", "Ertiga", "Carrier advised"], ["4 to 6 with elders", "Innova Crysta", "Best balance of comfort"], ["8 to 16", "Tempo Traveller", "Good for relatives travelling together"], ["17 to 27", "Larger Traveller or mini coach", "Reserve well ahead"]]),
      p("Details are on the [Crysta page](/char-dham-yatra-innova-crysta-taxi) and the [Traveller page](/char-dham-yatra-tempo-traveller). A Force Urbania can be quoted if you want a roomier cabin."),
    ],
  },
  {
    id: "braj",
    h2: "Braj Yatris and the Story of Yamuna Ji",
    blocks: [
      p("For devotees from Mathura and Vrindavan, Yamuna is not only a river but a beloved of Shri Krishna. Vishram Ghat in Mathura and the Yamunotri temple are two ends of the same devotion."),
      p("On Yam Dwitiya, the Bhai Dooj day after Diwali, brothers and sisters bathe together at Vishram Ghat. It is also the day on which the Yamunotri temple traditionally closes for winter. Families who want to stand at the source should therefore plan their visit well before that date."),
      p("Many Braj households also carry a little Gangotri water home for Thakur Ji's seva or for a family anushthan. Pack a clean, tightly sealed vessel."),
    ],
  },
  {
    id: "first-dham",
    h2: "First Darshan: Yamunotri",
    blocks: [
      p("The road ends at Janki Chatti. From there a stone path climbs about six kilometres, steep in several places and shared with ponies and palkis. Allow the whole day, carry a light raincoat and do not race the person ahead."),
      p("Pilgrims bathe or sprinkle water at the warm spring, worship the Divya Shila and then enter the temple. The [Yamunotri taxi guide](/yamunotri-yatra-taxi-service) has more on the approach."),
    ],
  },
  {
    id: "second-dham",
    h2: "Second Darshan: Gangotri",
    blocks: [
      p("The temple stands on the bank of the Bhagirathi, ringed by high ridges. Vehicles come close, so this is the gentlest of the four for those with weak knees."),
      p("Sit for a few minutes by the river before leaving; after two weeks of hurried city life it is often the quietest moment of the journey. Read [about reaching Gangotri](/gangotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "third-dham",
    h2: "Third Darshan: Kedarnath",
    blocks: [
      p("Kedarnath lies beneath snow peaks at the head of the Mandakini valley. No private car goes beyond Sonprayag; a shared vehicle takes pilgrims to Gaurikund and the climb of about sixteen kilometres starts there."),
      table(["How to climb", "Suitable for", "Caution"], [["Walking", "Regular walkers", "Start before sunrise"], ["Pony", "Those who can sit firmly", "Jolts on the way down"], ["Palki", "Elders and the infirm", "Book at the counter"], ["Helicopter", "Those with confirmed tickets", `Only on ${FACT.heli}`]]),
      p("Keep a night bag with a warm layer, medicines, torch and dry food. See [the Kedarnath journey](/kedarnath-yatra-taxi-service)."),
    ],
  },
  {
    id: "fourth-dham",
    h2: "Fourth Darshan: Badrinath",
    blocks: [
      p("Badrinath is reached by motor road. The bright gateway, the hot water of Tapt Kund and the peak of Neelkanth behind the town make a fitting end."),
      p("Offerings to ancestors are made at Brahma Kapal. In Mana you can see Vyas Gufa, linked by tradition to the composing of the Mahabharata. Our [Badrinath route page](/badrinath-yatra-taxi-service) describes the drive."),
    ],
  },
  {
    id: "hemkund",
    h2: "Govindghat, Hemkund Sahib and the Valley of Flowers",
    blocks: [
      p("Since this plan halts at Govindghat, some families ask whether they can add Hemkund Sahib or the Valley of Flowers. Both require trekking from the Govindghat side and need two or three extra days, and both have their own opening season, which generally begins later than Badrinath."),
      p("Sikh families from Agra who wish to combine Hemkund Sahib with the Char Dham should say so at the first enquiry. The vehicle stays at Govindghat during the trek and the added days are shown separately in the quote."),
    ],
  },
  {
    id: "weather",
    h2: "Leaving Agra's Heat for Himalayan Cold",
    blocks: [
      p("May in Agra is punishing, with dry hot winds. Two days later you may need a jacket at breakfast. The sudden change catches people who pack for one climate only."),
      h3("For the highway day"),
      ul("Loose cotton clothes, a gamchha and sunglasses", "Electrolyte sachets and plenty of water", "Fruit rather than fried snacks"),
      h3("For the hills"),
      ul("Thermals, a woollen layer and a windproof jacket", "Cap, gloves and thick socks", "Poncho and footwear with grip", "Cream for dry skin and lips"),
    ],
  },
  {
    id: "petha",
    h2: "Food for the Road from an Agra Kitchen",
    blocks: [
      p("A box of petha and some dalmoth are almost compulsory, and both travel well. On the route expect plain vegetarian meals: roti, rice, dal, seasonal vegetables and curd, with bedai and jalebi left behind in the plains."),
      ul("Carry mathri, roasted makhana and jaggery for the climbs.", "Avoid very oily food on hill days.", "Tell cooks if your family avoids onion and garlic.", "Fill bottles with safe water at every chance."),
    ],
  },
  {
    id: "months",
    h2: "Which Month Suits an Agra Family?",
    blocks: [
      table(["Month", "Advantage", "Difficulty"], [["May", "Temples newly opened", "Crowds and heat on day one"], ["June", "School holidays", "Longest queues"], ["July, August", "Very quiet", "Rain damage to roads"], ["September", "Clear skies", "Early showers possible"], ["October", "Calm and beautiful", "Severe night cold"]]),
      p("Families in shoe, handicraft and tourism trades often find the post-monsoon weeks easier to take off than the winter tourist season, which begins soon after. Consider the [season notes](/best-time-for-char-dham-yatra) before fixing leave."),
    ],
  },
  {
    id: "next-season",
    h2: "Planning for the 2027 Season Now",
    blocks: [
      p("The official 2027 opening dates were not available at the time of writing. Gangotri and Yamunotri traditionally open on Akshaya Tritiya. The Kedarnath date is normally declared on Maha Shivratri, and Badrinath's around Vasant Panchami."),
      p("Akshaya Tritiya is also a heavy wedding day in Braj and Agra. If there are marriages in the family around then, choose the last week of May or September instead."),
      ul("Settle the list of travellers this winter.", "Get elders examined early.", "Note the announcement days and decide your week after them.", "Ask for a quotation before the summer rush."),
    ],
  },
  {
    id: "register",
    h2: "How Pilgrims from Uttar Pradesh Register",
    blocks: [
      p(`All pilgrims must hold a yatra registration before entering the circuit. Apply on **${FACT.registration}** or through the Tourist Care Uttarakhand app. The date on which 2027 registration opens is yet to be announced. The helpline is ${FACT.helpline}.`),
      { t: "ol", items: ["Keep Aadhaar or another accepted ID for every traveller.", "Register the family under one mobile number.", "Enter realistic dates for each dham.", "Save and print the confirmation.", "Share the group ID with us for the vehicle card."] },
      p(`The driver's vehicle card is obtained on **${FACT.greencard}**.`),
    ],
  },
  {
    id: "fitness",
    h2: "Fitness and Medical Sense",
    blocks: [
      p("Agra is less than two hundred metres above the sea. Kedarnath is roughly twenty times that height. Breathlessness, poor sleep and headache are common, and for some they become serious."),
      ul("Consult a doctor before booking if there is any heart, lung, sugar or pressure history.", "Practise walking for several weeks, ideally with some stairs.", "Carry prescriptions and more medicine than you need.", "Do not sleep off chest pain or confusion; seek help at once.", "Use the health screening points honestly."),
    ],
  },
  {
    id: "with-elders",
    h2: "Yatra with Babuji and Amma",
    blocks: [
      p("In many Agra bookings a son or daughter arranges the yatra for parents. The comfort of the trip rests on a few practical details."),
      ul("Choose a Crysta over a smaller car.", "Ask hotels for rooms without long staircases.", "Keep the parents' medicines with them, not in the boot.", "Write the driver's number and hotel names on a card in Hindi.", "Agree on a fixed time for the daily call home.", "Do not insist on a climb that a parent is unsure about."),
      p("If both parents are very frail, visit Haridwar, Gangotri and Badrinath, where long walking can be avoided."),
    ],
  },
  {
    id: "short-rounds",
    h2: "Do Dham and Shorter Rounds from Agra",
    blocks: [
      p("Shopkeepers and employees cannot always be away for twelve days. These shorter rounds are common."),
      table(["Round from Agra by road", "Days, approximately"], [["Haridwar and Rishikesh", "3"], ["Badrinath", "5"], ["Kedarnath", "5–6"], ["Kedarnath and Badrinath", "7–8"], ["Yamunotri and Gangotri", "6–7"]], "Depends on roads and crowds."),
      p("Completing the remaining shrines in a later season is entirely acceptable."),
    ],
  },
  {
    id: "package-or-car",
    h2: "Bus Package, Full Package or Your Own Car?",
    blocks: [
      p("Agra has travel agents who sell seats on group buses and complete packages with rooms and meals. Those can be economical and convenient. We offer something narrower: a private vehicle with driver."),
      table(["Question", "Group bus", "Private car"], [["Lowest cost per person", "Usually", "Rarely for two people"], ["Your own timing", "No", "Yes, within road rules"], ["Halt for an unwell member", "Difficult", "Possible"], ["Rooms and meals", "Often included", "You arrange"]]),
      p("Ask any seller what exactly is excluded before comparing prices."),
    ],
  },
  {
    id: "closures",
    h2: "Landslides, Queues and Patience",
    blocks: [
      p("Road closures and darshan queues can upset the neatest schedule. Police may hold vehicles at certain points, and night driving is restricted on many hill roads."),
      p("Keep a day in hand before any wedding, exam or business commitment. Read the cancellation and date change terms before paying, and trust the driver's judgement when a road looks doubtful."),
    ],
  },
  {
    id: "neighbours",
    h2: "Coming from Gwalior, Bharatpur, Aligarh or Firozabad",
    blocks: [
      p("Agra is the natural meeting city for relatives spread across western Uttar Pradesh, eastern Rajasthan and northern Madhya Pradesh. The question is whether they should travel to Agra or meet the car further north."),
      table(["Coming from", "Usual choice", "Why"], [["Gwalior and Morena", "Train or road to Agra the previous evening", "A rested start next morning"], ["Bharatpur and Dholpur", "Early drive to Agra", "Short distance"], ["Firozabad and Shikohabad", "Join at Agra, or at Tundla for a train", "Tundla is a rail junction"], ["Aligarh and Hathras", "Pickup on the way, if the route passes", "Saves them a journey south"], ["Etawah and Mainpuri", "Come to Agra or meet at Haridwar", "Depends on group size"]], "Pickups outside Agra are quoted case by case."),
      p("Decide one lead traveller who keeps everyone's arrival time and ID copies. A yatra that starts with half the party still on the way loses its first day."),
    ],
  },
  {
    id: "daily",
    h2: "A Hill Day, Hour by Hour",
    blocks: [
      p("Flat country drivers measure a journey in kilometres. In Garhwal the better measure is hours, because two hundred kilometres can fill the whole day."),
      { t: "ol", items: ["Around five: tea, medicines and a last check of the room.", "By six: bags loaded and wheels rolling.", "Mid morning: breakfast at a place the driver knows.", "Early afternoon: a light lunch, since heavy food and bends do not mix.", "Late afternoon: reach the halt, wash and rest.", "Evening: aarti if there is one nearby, an early dinner and sleep."] },
      h3("If someone feels sick on the road"),
      p("Ask the driver to pull over at a safe spot, get fresh air and sip water. Sit the person in front, avoid reading on the phone and speak to a doctor before the trip about a suitable remedy."),
    ],
  },
  {
    id: "cash-phone",
    h2: "Cash, Phones and Staying in Touch",
    blocks: [
      p("Signals are strong in Haridwar and fade in the gorges. Some networks work better than others above Guptkashi and Joshimath, so two different SIMs within the family are useful. Power cuts happen, and a charged power bank is worth its weight."),
      p("Withdraw enough cash before the climb. Cash machines are fewer higher up and may run dry in busy weeks. Keep money for ponies, porters and offerings separate from hotel money, and share it between two adults so that one lost bag is not a crisis."),
    ],
  },
  {
    id: "return",
    h2: "Completing the Yatra After You Return",
    blocks: [
      p("Many Agra and Braj families close the pilgrimage at home with a small puja, distribution of prasad and, for some, a bhandara. Carry dry prasad in sealed packets and label what came from which dham. If Gangajal is meant for a particular ceremony, store it upright in the boot wrapped in cloth, and keep it away from luggage that might crush the container."),
    ],
  },
  {
    id: "agra-booking",
    h2: "Booking the Car from Agra",
    blocks: [
      { t: "ol", items: ["Tell us your dates, number of travellers, ages and pickup address.", "Say whether you prefer a car from Agra or from Haridwar.", "Receive a written quotation with all heads.", "Confirm after the temple dates are announced.", "Pay the advance stated and complete registration.", "Get the driver's details before departure."] },
      p("Our office is at WZ-69, First Floor, Todapur, New Delhi 110012. The [Terms & Conditions](/terms-conditions) and the [main Char Dham guide](/char-dham-yatra-taxi-service) are worth reading before you decide."),
    ],
  },
]

export const FAQS = [
  { question: "How far is Haridwar from Agra?", answer: "Sources give roughly 350 to 410 km by road, depending on the route." },
  { question: "How many days does the yatra take from Agra by road?", answer: "About twelve days for all four dhams, assuming roads remain open." },
  { question: "What is the estimated Ertiga charge from Agra and back?", answer: `About ${agra(RATE.ertiga)} in kilometre charges, before allowance, tolls, taxes and permits.` },
  { question: "Can the car pick us up from Mathura or Vrindavan?", answer: "A pickup there can be quoted on request, with the extra distance shown." },
  { question: "Is there a train from Agra to Haridwar?", answer: "Trains such as the Utkal Express are listed from Agra Cantt. Check IRCTC for current days and times." },
  { question: "Is there a flight option from Agra?", answer: "Road or rail is usually simpler. Families flying from another city generally fly to Delhi or Dehradun." },
  { question: "When does Yamunotri close?", answer: "Traditionally on Bhai Dooj, after Diwali. The exact date is announced for each season." },
  { question: "When will the temples open in 2027?", answer: "Official dates are awaited. Akshaya Tritiya is the customary opening for Gangotri and Yamunotri." },
  { question: "Can we add Hemkund Sahib?", answer: "Yes, with two or three extra days from Govindghat, within its season." },
  { question: "Which dham needs the least walking?", answer: "Badrinath and Gangotri." },
  { question: "Why halt at Devprayag?", answer: "It gives time at the sangam and shortens the last hill stretch." },
  { question: "Are hotels included in the fare?", answer: "No, only the vehicle and driver are quoted." },
  { question: "Is registration compulsory for UP residents?", answer: "Yes, as for every pilgrim." },
  { question: "What if we want to stop at Vrindavan on the way back?", answer: "Mention it at booking; the route and quote can include it." },
  { question: "Can young children come?", answer: "Take a doctor's advice first, as altitude affects children too, and register them as the portal requires." },
]
