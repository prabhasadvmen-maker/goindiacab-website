import { p, h3, ol, table, type Block, type Section } from "@/src/data/enUsCluster/types"
import { TEMPO, inr } from "@/src/data/delhiCluster/rates"

// Content for /16-seater-tempo-traveller-in-delhi. Fares are worked out from delhiCluster/rates.ts.
export const SIXTEEN = TEMPO[2]
const RATE = SIXTEEN.perKm
const LUX = [30, 35] // Luxury and Maharaja range, as listed on this page before
const ALLOWANCE = 500
const MIN_KM = 250
const GROUP = 14

/** Return trip: the real distance or 250 km a day, whichever is more, plus the driver's allowance. */
const total = (km: number, days: number, rate = RATE) => Math.max(km, days * MIN_KM) * rate + days * ALLOWANCE
const each = (sum: number, n = GROUP) => inr(Math.round(sum / n / 10) * 10)
const trip = (place: string, km: number, days: number) => [
  place, String(days), `${Math.max(km, days * MIN_KM).toLocaleString("en-IN")} km`, inr(total(km, days)), each(total(km, days)),
]

const S = (heading: string, ...blocks: (string | Block)[]): Section => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})

export const sixteenBoard = [
  ["Outstation, standard AC", `₹${RATE} per km`],
  ["Outstation, luxury or Maharaja", `₹${LUX[0]} – ₹${LUX[1]} per km`],
  ["Minimum on outstation trips", `${MIN_KM} km a day (${inr(MIN_KM * RATE)})`],
  ["Local Delhi, 8 hours / 80 km", SIXTEEN.local],
  ["Driver allowance", "₹500 per day"],
]

export const sixteenQuick = `The **16 seater Tempo Traveller in Delhi price** is ₹${RATE} per km for a standard AC vehicle. At least ${MIN_KM} km are billed for each day, so an outstation day costs ${inr(MIN_KM * RATE)} plus ₹500 for the driver. A local day of 8 hours and 80 km is ${SIXTEEN.local}. Toll, parking, state tax and GST come on top.`

export const sixteenSections: Section[] = [
  S("Tempo Traveller 16 seater rent per km in Delhi",
    `The **16 seater Tempo Traveller per km rate** looks high beside a car, until you divide it. At ₹${RATE} per km, a group of fourteen pays ₹${RATE / GROUP} each for every kilometre. That is hard to beat with any private vehicle.`,
    table(["People on board", "Each pays per km", "Each pays for 500 km"],
      [10, 12, 14, 16].map((n) => [String(n), `₹${(RATE / n).toFixed(2)}`, inr(Math.round((500 * RATE) / n))]),
      `Standard rate of ₹${RATE} per km, without allowance, toll, parking and taxes.`),
    "The distance begins at your pickup address and ends when the vehicle has returned to Delhi. Detours for lunch, a viewpoint or a forgotten phone count as well, so keep an eye on the odometer. Take a photo of it in the morning and in the evening, and there will be nothing to discuss."),

  S("Tempo Traveller 16 seater price in Delhi, trip by trip",
    "These totals use the standard rate, the daily minimum and the driver's allowance. The share is worked out for fourteen people.",
    table(["Return trip", "Days", "Billed", "Total fare", "Each of 14"], [
      trip("[Vrindavan and Mathura](/delhi-to-vrindavan-cab-service)", 360, 1),
      trip("[Agra](/delhi-to-agra-tempo-traveller)", 470, 1),
      trip("[Haridwar](/delhi-to-haridwar-cab-service)", 460, 2),
      trip("[Rishikesh](/delhi-to-rishikesh-cab)", 500, 2),
      trip("[Jaipur](/delhi-to-jaipur-cab)", 580, 2),
      trip("[Khatu Shyam](/delhi-to-khatu-shyam-cab-service)", 600, 2),
      trip("[Mussoorie](/delhi-to-mussoorie-cab-service)", 600, 3),
      trip("[Nainital](/delhi-to-nainital-cab-service)", 640, 3),
      trip("[Shimla](/delhi-to-shimla-cab)", 720, 3),
      trip("[Amritsar](/delhi-to-amritsar-cab-service)", 940, 3),
      trip("[Manali](/delhi-to-manali-cab)", 1120, 5),
    ], "Approximate distances. Toll, parking, state tax, GST and extra sightseeing are not included."),
    `For a luxury cabin, replace ₹${RATE} by a figure between ₹${LUX[0]} and ₹${LUX[1]}. On the Jaipur trip that means ${inr(total(580, 2, LUX[0]))} to ${inr(total(580, 2, LUX[1]))}.`),

  S("How many people really fit?",
    "Sixteen passengers may travel, plus the driver. Whether they should depends on the bags and on the number of days.",
    table(["Group", "Trip", "Our honest answer"], [
      ["11 or 12", "Any", "Try the [12 seater](/12-seater-tempo-traveller-in-delhi) first, it costs ₹2 less a km"],
      ["13 to 14", "Several days", "The best use of a 16 seater"],
      ["15 to 16", "One day, small bags", "Works well"],
      ["15 to 16", "A week, suitcases", "Take the [20 seater](/20-seater-tempo-traveller-in-delhi)"],
      ["17", "Any", "Not allowed in this vehicle"],
    ]),
    "Uncles who announce on the last evening that they would like to come along are a law of nature. Keep one seat free for them."),

  S("Seat layout and who sits where",
    "The usual plan has pairs on one side, singles on the other and a wide bench at the end. In some vehicles there are pairs on both sides and a narrower aisle. Ask for a picture, because the same number of seats can feel very different.",
    ol("Give the first row to elders and to anyone who gets sick on bends.", "Put parents beside their children, not in front of them.", "Send the card players to the back bench.", "Leave the aisle seats to people with long legs.", "Change places after lunch, so that everybody gets a window once."),
    "Print the seating list or send it to the group chat the day before. It takes five minutes and saves fifteen. Looking for a 14 or 17 seater? Our article on [Tempo Traveller seats and sizes](/blog/tempo-traveller-seating-capacity) shows what to ask for."),

  S("What is inside: feature list",
    "A standard 16 seater normally has the following. Items marked with \"ask\" are not found in every vehicle.",
    ol("16 passengers and 1 driver", "Full air conditioning", "Pushback seats", "Music system", "Luggage space", "First aid kit", "Professional driver", "Charging points (ask)", "Reading lights and curtains (ask)", "Screen or LCD (ask)", "Icebox (ask)", "Roof carrier (ask)"),
    "Get the \"ask\" items confirmed in writing. A promise on the phone does not charge a battery. In steep hills the cooling may be switched off for a while, which is normal for a vehicle of this weight."),

  S("16 seater Urbania on rent in Delhi",
    "The Force Urbania has become a favourite for groups who want a modern look. If you search for a **16 seater Urbania on rent**, tell us so at the start, since it is not the same vehicle as the classic Tempo Traveller.",
    table(["Compare", "Classic Tempo Traveller", "Urbania"], [
      ["First impression", "Tall and practical", "Low nose, wide windows"],
      ["Rate", `From ₹${RATE} per km`, "Quoted for your date"],
      ["How many are available", "Many", "Fewer"],
      ["Good for", "Families, temple tours, value", "Clients, guests from abroad"],
    ]),
    "Seat numbers differ between Urbania versions, and so does the space for luggage. Before you confirm, ask for three things: the number of passenger seats on the registration, a photo of the cabin, and the full price with taxes."),

  S("16 seater bus, mini bus or Tempo Traveller?",
    "Many people ask for a **16 seater bus on rent** and mean exactly this vehicle. A real bus in Delhi begins at about 27 seats and is a different size on the road.",
    table(["What you search", "What we send"], [
      ["16 seater mini bus hire", "16 seater Tempo Traveller with driver"],
      ["16 seater minibus hire with driver", "The same; a driver is always included"],
      ["16 seater minibus for self drive", "Not offered"],
      ["16 seater bus rent price", `The rates on this page, from ₹${RATE} per km`],
      ["Bus for 30 people and more", "See [bus rental in Delhi](/bus-rental-in-delhi)"],
    ]),
    "The smaller body has advantages. It enters many hotel yards, climbs hill roads with less trouble and needs one parking place, not two."),

  S("All sizes and their rates",
    table(["Vehicle", "Per km", "Compared with 16 seater", "Local, 8 hrs / 80 km"],
      TEMPO.map((t) => [t.seats === 16 ? "**16 seater**" : `[${t.seats} seater](${t.href})`, `₹${t.perKm}`, t.perKm === RATE ? "–" : `${t.perKm > RATE ? "+" : "−"} ₹${Math.abs(t.perKm - RATE)} per km`, t.local]),
      "Standard AC vehicles, minimum 250 km a day outstation."),
    `Is one 16 seater better than two smaller vehicles? Two 9 seaters cost ₹${TEMPO[0].perKm * 2} per km together, against ₹${RATE} here. You would also pay two drivers and every toll twice. Choose two vehicles only when the group wants to split up on the way.`),

  S("Delhi to Manali in a 16 seater Tempo Traveller",
    `The **16 seater Tempo Traveller from Delhi to Manali** costs about ${inr(total(1120, 5))} for five days, or ${each(total(1120, 5))} for each of fourteen people. The drive takes most of a day, so plan it as part of the holiday and not as an obstacle.`,
    table(["Stage", "Advice"], [
      ["Delhi to Chandigarh", "Leave by 5 am, breakfast after Karnal"],
      ["Chandigarh to Mandi", "Lunch early, before the bends begin"],
      ["Mandi to Kullu", "Stay awake, this is the pretty part"],
      ["Kullu to Manali", "Expect slow traffic in the evening"],
    ]),
    "A vehicle of this length cannot go everywhere. The lanes of Old Manali are for walking. For snow points and high passes, local taxis with permits take over. Budget for them separately."),

  S("Shimla and Nainital with a big group",
    `Shimla for three days is ${inr(total(720, 3))}, and Nainital is ${inr(total(640, 3))}. In both towns the hard part is parking and not driving.`,
    "Ask your hotel one question before you pay the deposit: \"Can a 16 seater Tempo Traveller reach your gate and stay there overnight?\" If the answer is slow, it is a no. Then the vehicle waits in a public parking area, and you need porters or a small local taxi for the bags.",
    "In summer the police may stop large vehicles outside the centre at weekends. Travel from Tuesday to Thursday if your group can. Rooms are cheaper too."),

  S("Rishikesh, Haridwar and Mussoorie",
    `Two days to Rishikesh cost ${inr(total(500, 2))}. Haridwar has the same fare, because the two day minimum of 500 km covers both. Mussoorie needs three days and comes to ${inr(total(600, 3))}.`,
    ol("Reach Haridwar by four, park, and walk to Har Ki Pauri.", "Hold hands in the crowd and agree on a meeting point.", "Sleep in Rishikesh, where evenings are calmer.", "Go to the river in the morning and start back after lunch."),
    "Between July and early August the Kanwar Yatra changes traffic on this road completely. Ask for the current diversions before choosing your date."),

  S("Agra, Jaipur and Rajasthan",
    `A day in Agra costs ${inr(total(470, 1))} for the vehicle. With fourteen people that is ${each(total(470, 1))} each, before toll and tickets. The Taj Mahal is closed on Fridays.`,
    `The [Golden Triangle](/golden-triangle-taxi) in four days is billed at 1,000 km and costs ${inr(total(1000, 4))}. For a week with Udaipur or Jodhpur, count 1,750 km as the minimum: ${inr(total(1750, 7))}.`,
    "In Rajasthan the old cities have gates that were built for elephants, not for Tempo Travellers. You get down outside and take a rickshaw. Pay the guide and the rickshaw yourself, and refuse shops you did not ask for."),

  S("Pilgrimage groups and temple committees",
    "A 16 seater is popular with temple groups because one vehicle can carry the people, the prasad and a harmonium.",
    table(["Place", "Plan for"], [
      ["Vrindavan", "Midday closing of many temples"],
      ["Khatu Shyam", "Long queues on Ekadashi and Sundays"],
      ["Amritsar", "A head cover for each person"],
      ["Char Dham", "Registration, spare days and local rules on vehicle size"],
    ]),
    "For the four Himalayan shrines, please read our [Char Dham Tempo Traveller guide](/char-dham-yatra-tempo-traveller) before fixing dates. Mountain roads may be closed for hours after rain, and a tight programme turns devotion into stress."),

  S("Family holidays: three generations in one vehicle",
    "Grandfather wants to leave at four, the teenagers at ten. With one vehicle you will meet at six, and nobody is left behind.",
    "Keep one bag within reach with water, fruit, wet wipes, a towel, medicine and plastic bags. Plan a halt every two hours for children and elders. Bring a small cushion for the neck; it is worth more than any extra on the feature list.",
    "Play one film or one playlist each in turn. The driver, however, has a veto on the volume. More ideas are on the page about [family trips by Tempo Traveller](/delhi/tempo-traveller-for-family-trips)."),

  S("Office outings, training groups and events",
    "Sixteen seats match the size of a department. For an off-site near Delhi, one vehicle replaces four taxis and four separate bills.",
    table(["Before the day", "On the day"], [
      ["Send company name and GSTIN", "One coordinator calls the driver"],
      ["Name every stop with its address", "Ten minutes of buffer at each stop"],
      ["Decide who approves extra hours", "Note start and end time on paper"],
      ["Ask for the invoice format you need", "Keep parking receipts together"],
    ]),
    "Do you need the vehicle each day for staff? Then a monthly contract is the right form. Read about [corporate Tempo Travellers](/delhi/tempo-traveller-for-corporate-trips) and ask for an offer."),

  S("School, college and sports groups",
    "Teachers carry the responsibility, so their questions are the best ones. Ask for the vehicle papers, the driver's licence and the emergency exits in advance. A serious operator will not mind.",
    ol("One adult in front, one at the back.", "A list of names with parents' phone numbers.", "A head count after every stop, without exception.", "Bats, balls and kit bags in the luggage space, never in the aisle.", "No arms or heads out of the windows."),
    "A cricket team of eleven with coach and kit fits well. Fifteen players with full equipment do not."),

  S("Airport and railway pickups for 14 to 16 people",
    "Large groups seldom come out of the terminal together. One is at the money counter, two are looking for a trolley and somebody has lost a case. Wait inside until all are there, then call the driver.",
    table(["Send us", "Example"], [
      ["Flight or train number", "AI 302, or 12952"],
      ["Terminal or station", "Terminal 3, or Hazrat Nizamuddin"],
      ["People and bags", "14 people, 16 cases"],
      ["Drop address", "Hotel name and area"],
    ]),
    "With one large case each, fourteen people already fill the luggage space. For guests with two cases, book the next size or a separate vehicle for the bags."),

  S("Local hire: how far do 80 km take you?",
    `The day package of ${SIXTEEN.local} includes 8 hours and 80 km. That is generous for the centre of Delhi and short for a tour around the whole NCR.`,
    table(["Day plan", "Fits into 80 km?"], [
      ["Red Fort, India Gate, Qutub Minar", "Yes"],
      ["Hotel, conference centre, dinner, hotel", "Usually"],
      ["Akshardham, Lotus Temple, Dilli Haat", "Yes"],
      ["Gurgaon and Noida on the same day", "Hardly, ask for a longer package"],
    ]),
    "Red Fort and Akshardham are closed on Mondays. Big vehicles are not allowed to stop everywhere, so be ready at the kerb when the driver arrives, and board quickly."),

  S("Standard, luxury or Maharaja cabin",
    `The standard vehicle costs ₹${RATE} per km. For [luxury](/delhi/luxury-tempo-traveller-on-rent) and [Maharaja](/delhi/maharaja-tempo-traveller-on-rent) cabins the range is ₹${LUX[0]} to ₹${LUX[1]}.`,
    table(["You value", "Choose"], [
      ["The lowest price", "Standard"],
      ["Sleep on a night journey", "Luxury, with deep recline"],
      ["Space for elders or VIP guests", "Maharaja, with wide armchairs"],
      ["Sixteen seats for sixteen people", "Standard; wide chairs reduce the number"],
    ]),
    "The last line is important. When the chairs become wider, fewer of them fit into the same cabin. So check the number of seats before you fall in love with the photos."),

  S("Luggage: do the maths first",
    "Three rows of thoughts help: what must be with you, what may lie at the back, and what can stay at home.",
    ol("Medium soft bags: about one per person.", "Hard cases: count each as one and a half.", "Food boxes: place them last, you need them first.", "Pram or wheelchair: tell us before booking.", "Valuables and passports: on your body, not in the vehicle."),
    "If the roof is used, ask for ropes and a waterproof cover. Rain finds every zip."),

  S("Two sample bills",
    h3("A weekend in Jaipur, 580 km"),
    table(["Item", "Amount"], [
      [`580 km × ₹${RATE}`, inr(580 * RATE)],
      ["Driver, 2 days", inr(1000)],
      ["Sum", inr(total(580, 2))],
      ["Each of 14", each(total(580, 2))],
    ]),
    h3("Shimla in three days, 720 km"),
    table(["Item", "Amount"], [
      [`750 km minimum × ₹${RATE}`, inr(750 * RATE)],
      ["Driver, 3 days", inr(1500)],
      ["Sum", inr(total(720, 3))],
      ["Each of 14", each(total(720, 3))],
    ], "Add toll, parking, state tax and GST to both examples."),
    "Collect a little more than the share from everyone at the start. It is easier to return ₹200 than to ask for it."),

  S("One way drop or return trip?",
    "Groups often ask for a drop only, for example to Manali or Amritsar. The vehicle has to drive back to Delhi afterwards, with or without you. That is why a drop is not half the return price.",
    table(["Situation", "What usually makes sense"], [
      ["You stay one or two nights", "Keep the vehicle, use it for sightseeing"],
      ["You stay a week in one hotel", "Ask for two separate drops and compare"],
      ["You fly home from another city", "One way drop"],
      ["Half the group returns earlier", "Return trip, plus train tickets for the others"],
    ]),
    "Ask for both prices in the same message. Then you compare two numbers from the same day, and not a guess with a memory."),

  S("Five questions to ask any operator",
    "A **16 seater Tempo Traveller hire in Delhi** is offered by many companies, and the prices differ. These questions show you quickly whether two offers are really the same.",
    ol(
      "**How many kilometres are billed per day?** With us it is 250. A minimum of 300 at a lower rate can cost more.",
      "**Is fuel included?** It should be. Some cheap offers leave it out.",
      "**Which taxes are missing?** Ask about state tax, toll, parking and GST one by one.",
      "**How many passenger seats are registered?** The number on the paper counts, not the number of cushions.",
      "**What happens if the vehicle breaks down?** You want a clear answer about a replacement."
    ),
    `Here is the first question in numbers. Two days and 480 km at ₹26 with a 300 km minimum are billed as 600 km, or ${inr(600 * 26)}. The same trip at ₹${RATE} with 250 km a day is 500 km, or ${inr(500 * RATE)}. The lower rate loses by ${inr(600 * 26 - 500 * RATE)}.`),

  S("Pickup in Delhi, Noida, Gurgaon and Ghaziabad",
    "We collect groups all over the capital region. A vehicle for sixteen people needs a wide road and a little patience.",
    table(["Where", "Better meeting point"], [
      ["Housing societies", "Main gate; many inner roads have height bars"],
      ["Old Delhi and Paharganj", "The nearest main road or metro station"],
      ["Office parks in Gurgaon and Noida", "The named gate, with visitor entry arranged"],
      ["Ghaziabad and Faridabad", "A point on the highway side, if you travel that way"],
    ]),
    "State the direction of your trip when you give the address. A group from Noida going to Agra should not first drive into Delhi. One good meeting point can save an hour and several litres of tea."),

  S("Comfort on a ten hour drive",
    "Long distances are easier when somebody has thought about small things.",
    ol("Wear shoes that come off easily and take warm socks.", "Eat lightly before mountain roads.", "Drink water, even if it means one more stop.", "Stand up and stretch at each halt.", "Keep the last hour quiet; the driver needs it most."),
    "Eight to ten hours at the wheel are enough for one driver on one day. If your plan needs more, add a night on the way or ask about a second driver."),

  S("When is the 16 seater hard to get?",
    table(["Season", "Demand", "Reserve"], [
      ["May and June", "Hill holidays, very high", "3 weeks ahead"],
      ["Dussehra to Diwali", "Very high", "3 weeks ahead"],
      ["Christmas and New Year", "Very high", "3 to 4 weeks ahead"],
      ["Long weekends", "High", "10 days ahead"],
      ["Monsoon and normal weekdays", "Relaxed", "3 to 4 days ahead"],
    ], "Our suggestion, based on usual travel seasons."),
    "If the size is sold out, ask for a 20 seater before you change your date. It costs only ₹2 more per km."),

  S("How to hire a 16 seater Tempo Traveller in Delhi",
    ol("Appoint one organiser. Two organisers are none.", "Send date, pickup, route and number of days.", "Add people, children and bags.", "Say whether you want standard, luxury, Maharaja or Urbania.", "Compare the written quote with the rate board above.", "Confirm, and note driver, phone and number plate."),
    p("For WhatsApp: \"16 seater, standard AC, Rohini to Manali, 10 to 14 April, 14 people, 14 bags, 3 children.\""),
    "Look for the cancellation terms in the quote. Plans of large groups change, and it is good to know the cost of a change before it happens. Dial 112 in an emergency on the road."),
]

export const sixteenFaqs = [
  { question: "What is the 16 seater Tempo Traveller price per km?", answer: `₹${RATE} per km for a standard AC vehicle from Delhi, and ₹${LUX[0]} to ₹${LUX[1]} for luxury and Maharaja cabins. The minimum is ${MIN_KM} km a day.` },
  { question: "What is the one day rent of a 16 seater in Delhi?", answer: `${SIXTEEN.local} for 8 hours and 80 km in the city. For an outstation day, plan at least ${inr(MIN_KM * RATE + ALLOWANCE)} including the driver allowance.` },
  { question: "How much is a 16 seater from Delhi to Manali?", answer: `About ${inr(total(1120, 5))} for five days with return, before toll, parking and taxes.` },
  { question: "Can I get a 16 seater Urbania on rent?", answer: "Send us your date and we will check. The Urbania is quoted separately from the standard Tempo Traveller." },
  { question: "What is the 16 seater bus rent price in Delhi?", answer: `The vehicle for this group size is the 16 seater Tempo Traveller, from ₹${RATE} per km or ${SIXTEEN.local} for a local day.` },
  { question: "Is a driver included?", answer: "Yes, always. We do not offer a 16 seater minibus for self drive." },
  { question: "How many passengers are allowed?", answer: "Sixteen, plus the driver. Children are counted as passengers." },
  { question: "How many bags can we bring?", answer: "About one medium bag per person. If everyone has a large suitcase, travel with fewer people or take a 20 seater." },
  { question: "Is the price for the vehicle or per person?", answer: "For the whole vehicle. You divide it among your group." },
  { question: "Are toll and parking included?", answer: "No. Toll, parking and state tax are charged at actual cost, and GST is extra unless your quote includes it." },
  { question: "What does a 16 seater cost from Delhi to Agra?", answer: `About ${inr(total(470, 1))} for a same day return trip, before toll, parking and taxes.` },
  { question: "Can a 16 seater drive to Shimla and Nainital?", answer: "Yes, but parking inside both towns is limited. Choose a hotel that has space for a large vehicle." },
  { question: "Which is cheaper, one 16 seater or two 9 seaters?", answer: `One 16 seater: ₹${RATE} per km against ₹${TEMPO[0].perKm * 2} for two 9 seaters, with one driver and one toll.` },
  { question: "Can you pick us up from several places?", answer: "Usually yes, if the addresses lie on the way. Every extra kilometre and hour is counted." },
  { question: "How early should we book?", answer: "A few days before in quiet months, and about three weeks before for summer, festivals and New Year." },
]
