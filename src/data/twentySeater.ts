import { p, h3, ol, table, type Block, type Section } from "@/src/data/enUsCluster/types"
import { TEMPO, inr } from "@/src/data/delhiCluster/rates"

// Content for /20-seater-tempo-traveller-in-delhi. Fares are worked out from delhiCluster/rates.ts.
export const TWENTY = TEMPO[3]
const RATE = TWENTY.perKm
const ALLOWANCE = 500
const MIN_KM = 250
const GROUP = 17

/** Return trip: the real distance or 250 km a day, whichever is more, plus the driver's allowance. */
const total = (km: number, days: number, rate = RATE) => Math.max(km, days * MIN_KM) * rate + days * ALLOWANCE
const each = (sum: number, n = GROUP) => inr(Math.round(sum / n / 10) * 10)
const trip = (place: string, km: number, days: number) => [place, String(days), inr(total(km, days)), each(total(km, days)), each(total(km, days), 20)]

const S = (heading: string, ...blocks: (string | Block)[]): Section => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})

export const twentyPills = [`₹${RATE} per km`, `${MIN_KM} km a day minimum`, `Local day ${TWENTY.local}`, "20 passengers + driver", "AC, pushback seats"]

export const twentyQuick = `A **20 seater Tempo Traveller in Delhi** costs ₹${RATE} per km on outstation trips. With the minimum of ${MIN_KM} km, one day comes to ${inr(MIN_KM * RATE)}, plus ₹500 for the driver. A local day of 8 hours and 80 km costs ${TWENTY.local}. Toll, parking, state tax and GST are charged on top.`

export const twentySections: Section[] = [
  S("Tempo Traveller 20 seater per km rate",
    `The **Tempo Traveller 20 seater rent per km** is ₹${RATE} for a standard AC vehicle with driver and fuel. Here is what is added and what is not.`,
    table(["Position", "Amount"], [
      ["Outstation rate", `₹${RATE} per km`],
      ["Smallest bill for one outstation day", `${inr(MIN_KM * RATE)} (${MIN_KM} km)`],
      ["Driver allowance, outstation", "₹500 per day"],
      ["Local Delhi, 8 hours / 80 km", TWENTY.local],
      ["Extra hours and kilometres, local", "As written in your quote"],
      ["Toll, parking, state tax", "Actual cost"],
      ["GST", "Extra, unless your quote includes it"],
    ], "Luxury cabins are quoted separately."),
    "Kilometres run from your pickup until the vehicle is back in Delhi. The trip to the restaurant counts, and so does the trip back for the sunglasses."),

  S("Tempo Traveller 20 seater price in Delhi for return trips",
    "These fares contain the rate, the daily minimum and the driver. You see the share for seventeen people, a comfortable load, and for a full vehicle of twenty.",
    table(["Delhi to and back", "Days", "Vehicle fare", "17 people, each", "20 people, each"], [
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
    `A trip to Agra for ${each(total(470, 1))} per person is less than many people spend on lunch and souvenirs there.`),

  S("20 seater mini bus or Tempo Traveller?",
    "Most people who look for a **20 seater mini bus on rent** or a **20 seater bus on rent** need exactly this vehicle. The words are used freely in India, so it helps to know what stands behind them.",
    table(["Name", "What it is"], [
      ["20 seater Tempo Traveller", "High roof van with 20 passenger seats; our standard for this size"],
      ["20 seater mini bus", "In daily speech the same vehicle"],
      ["Tata mini bus, 20 seats", "A small bus with a separate engine front; ask us for your date"],
      ["Force Urbania", "Modern van, usually with fewer seats"],
      ["Coaster", "Imported small bus, rare and quoted separately"],
      ["Coach", "Starts at about 27 seats, see [bus rental in Delhi](/bus-rental-in-delhi)"],
    ]),
    "Tell us the number of travellers and the route. We will say which body suits you, and you will not have to become an expert on engines."),

  S("20 seater bus rate per km and price",
    `If a company offers you a **20 seater bus rate per km**, compare it with ₹${RATE}. Check the minimum distance, too. A small difference there changes the bill more than the rate does.`,
    table(["Offer", "Billed for 2 days, 460 km", "Cost without driver"], [
      [`₹${RATE}, minimum 250 km a day`, "500 km", inr(500 * RATE)],
      ["₹28, minimum 300 km a day", "600 km", inr(600 * 28)],
      ["₹27, minimum 350 km a day", "700 km", inr(700 * 27)],
    ], "The second and third lines are invented to show the effect."),
    "Some visitors look for the **Tata mini bus 20 seater price** because they want to buy one. We only rent. A dealer can tell you the current price for your state, and an honest neighbour who owns one can tell you about the costs afterwards."),

  S("Seating plan for twenty",
    "Expect pairs on one side, single seats or pairs on the other, and a long bench at the back. The more seats a cabin has, the less space there is between the rows. That is simple geometry, and it matters after the third hour.",
    ol("Tall people near the aisle or on single seats.", "Elders in the first two rows, close to the door.", "Children in the middle, between adults.", "Travellers with weak stomachs in front, facing the road.", "The noisy ones on the back bench, where they are happiest."),
    "Ask for a photo of the cabin before booking. Count the headrests. If you find fewer than twenty, it is a different layout. The blog on [Tempo Traveller capacity and interior](/blog/tempo-traveller-seating-capacity) shows typical arrangements."),

  S("Features of the 20 seater",
    "The following equipment is typical. Variants differ, so mark the points you cannot do without and have them confirmed.",
    ol("20 passengers and 1 driver", "Full air conditioning", "AC vents at the seats", "Pushback seats", "Charging points", "Reading lights", "Music system", "LED cabin lighting", "LED TV, in some variants", "Sliding curtains", "Icebox", "Luggage storage"),
    "Air conditioning for twenty people needs a lot of power. On steep hill roads the driver may switch it off for a short time. Open a window, look at the valley, and it will be back soon."),

  S("Is a 20 seater the right size for you?",
    table(["Your number", "Best choice", "Reason"], [
      ["12 to 14", "[16 seater](/16-seater-tempo-traveller-in-delhi)", "Shorter, ₹2 less per km"],
      ["15 to 18 with bags", "20 seater", "Two or three seats stay free"],
      ["19 or 20, day trip", "20 seater", "No suitcases to store"],
      ["19 or 20, long tour", "[22 seater](/22-seater-tempo-traveller-in-delhi)", "Ask about the space for luggage"],
      ["21 to 24", "[26 seater](/26-seater-tempo-traveller-in-delhi)", "Everyone has a legal seat"],
    ]),
    "Decide by the number of people who have paid, not by the number who said \"maybe\". Yet leave one place free. Someone always finds a cousin."),

  S("One 20 seater or two smaller vehicles?",
    `Two 9 seaters cost ₹${TEMPO[0].perKm * 2} per km together. One 20 seater costs ₹${RATE}. Over 500 km the difference is ${inr(500 * (TEMPO[0].perKm * 2 - RATE))}, before the second driver and the second toll.`,
    table(["One large vehicle", "Two small vehicles"], [
      ["Everybody travels together", "Two groups, two speeds"],
      ["One bill, one driver, one toll", "Everything twice"],
      ["Needs a wide road and a large parking place", "Reach narrow lanes more easily"],
      ["The plan must suit all", "Half the group can turn back earlier"],
    ]),
    "Two vehicles make sense for delegations with different meetings, or for hill villages with narrow roads. For all other trips, stay together. The best stories are told on the way."),

  S("Local 20 seater hire in Delhi NCR",
    `The local package of ${TWENTY.local} includes 8 hours and 80 km. Here is how a group can use it.`,
    table(["Time", "Programme"], [
      ["8.00 am", "Pickup, everyone on board by 8.15"],
      ["9.00 am", "Humayun's Tomb, before the crowds"],
      ["11.00 am", "India Gate and a walk on Kartavya Path"],
      ["12.30 pm", "Lunch, table reserved for the group"],
      ["2.00 pm", "Qutub Minar"],
      ["4.00 pm", "Drop"],
    ], "A sample day. Please check opening times for your date."),
    "Twenty people move slowly. Each stop takes ten minutes more than you think, just for getting off and on. Three sights in a day are a good number, and five are a punishment."),

  S("Force Urbania as an alternative",
    "Guests who care about looks sometimes prefer the Force Urbania. It is a newer van from the same maker as the Tempo Traveller, with large windows and a car like front. Most versions have fewer than twenty seats.",
    `So for a group of eighteen, the Urbania may mean two vehicles. We quote it for your date. If your budget is fixed, the classic Tempo Traveller at ₹${RATE} per km remains the better value.`),

  S("Delhi to Manali and Shimla with a large group",
    `Manali in five days costs ${inr(total(1120, 5))}, and Shimla in three days ${inr(total(720, 3))}. The road to both begins easily and becomes narrow later.`,
    ol("Start at four or five in the morning. The first 200 km then pass quickly.", "Have a proper breakfast, but nothing oily.", "Give tablets for travel sickness before the bends, not after.", "Arrive in daylight.", "Use local taxis for Kufri, Solang or the high passes."),
    "Phone your hotel and ask about the last kilometre. A 20 seater needs space to turn. If the lane is too steep, the vehicle stops at the main road and small taxis bring you up."),

  S("Haridwar, Rishikesh and Mussoorie",
    `For two days to Haridwar or Rishikesh you pay ${inr(total(500, 2))}. Mussoorie takes three days and costs ${inr(total(600, 3))}.`,
    "In Haridwar large vehicles stay in the official parking areas. Walk or take an e-rickshaw to the ghat, and choose a meeting point that a tired uncle can find in the dark. In Rishikesh, book rafting for the whole group in advance; twenty people need three rafts.",
    "On big bathing days and during the Kanwar Yatra the police divert heavy traffic. Ask us or your hotel about the current plan one day before you leave."),

  S("Agra, Jaipur and the Golden Triangle",
    `Agra in one day is ${inr(total(470, 1))}, Jaipur in two days ${inr(total(580, 2))}. The [Golden Triangle](/golden-triangle-taxi) in four days is billed at 1,000 km and comes to ${inr(total(1000, 4))}.`,
    "Buy monument tickets online for the whole group, and note that the Taj Mahal is closed on Fridays. In Jaipur the vehicle cannot enter most lanes of the walled city. Plan a walk from the gate, with one person at the front and one at the end."),

  S("Pilgrimages with your community",
    "Satsang groups, housing societies and extended families fill a 20 seater without difficulty. One vehicle, one kirtan, one lunch.",
    table(["Place", "What to know"], [
      ["Vrindavan", "Many temples close from noon until about four"],
      ["Khatu Shyam", "Ekadashi brings enormous crowds"],
      ["Amritsar", "Langar feeds everyone; cover your head"],
      ["Vaishno Devi, Katra", "A long drive, plan a night on the way"],
      ["Char Dham", "Special rules, see our [Char Dham page](/char-dham-yatra-tempo-traveller)"],
    ]),
    "Nobody can promise the time of a darshan. Leave the evening of the last day empty, and the return will be peaceful."),

  S("Family tours: grandparents, parents, children",
    "Seventeen relatives are not a group, they are a small republic. It needs a few laws.",
    ol("One leader, chosen before the trip.", "One purse for toll, tea and tips.", "Fixed departure times, told fifteen minutes too early.", "A seat change after every long stop.", "A small bag for each child with water, a snack and a toy."),
    "Children under five also need a seat of their own. If you use a child seat, bring it and tell us, because not every bench has the right belt. More advice is on our [family trip page](/delhi/tempo-traveller-for-family-trips)."),

  S("Welcoming guests and delegations",
    "When visitors arrive, the first five minutes decide the mood. A clean vehicle, a driver who knows the name of the group and a small bouquet do more than a long speech.",
    table(["Prepare", "Detail"], [
      ["Name board", "Group name in large letters"],
      ["Contact", "One phone number on each side"],
      ["Water", "One bottle for every guest"],
      ["Route", "Hotel address with a landmark"],
      ["Second vehicle", "If the luggage is heavy"],
    ]),
    "Bring the flowers and the board with you, or ask us beforehand whether we can help on your date."),

  S("Airport and railway transfers for twenty",
    "Twenty travellers with twenty large cases will not fit into a 20 seater. Seats and luggage compete for the same space. Please send us both numbers.",
    table(["Group", "Suggestion"], [
      ["20 people, hand luggage", "20 seater"],
      ["15 people, one case each", "20 seater"],
      ["20 people, one case each", "26 seater, or 20 seater and a vehicle for bags"],
      ["20 people, two cases each", "[Bus](/bus-rental-in-delhi)"],
    ]),
    "The driver waits in the parking area and comes on call. Count heads before you leave the terminal. It is easier to find the missing person inside than from the highway."),

  S("Office trips, conferences and factory visits",
    "For a department of fifteen to eighteen people, a **20 seater Tempo Traveller hire in Delhi** is simple to approve: one vehicle, one invoice.",
    ol("Send the GSTIN and billing address with your request.", "List all stops, also the one for coffee.", "Name one person who may extend the hours.", "Ask the factory about gate passes for the driver.", "Keep the parking slips for the accounts team."),
    "For regular staff transport we make a monthly offer. The page on [corporate Tempo Travellers](/delhi/tempo-traveller-for-corporate-trips) explains the difference."),

  S("School and college excursions",
    "A class seldom fits into one 20 seater, but a debating team, a science club or a sports squad does.",
    table(["Responsibility", "Who"], [
      ["List of names and emergency numbers", "Teacher"],
      ["Medicine and allergies", "Parents, in writing"],
      ["Vehicle papers and driver's licence", "Shown to the school on request"],
      ["Head count after each stop", "Teacher and one student"],
      ["Belts, doors and emergency exit", "Driver, before departure"],
    ]),
    "Do not plan a return after ten at night. Young people sleep anywhere, but parents do not."),

  S("Food and drinks on board",
    "A box of snacks between the front seats can save the peace of a whole journey. It costs little and prevents three unplanned stops.",
    table(["Good on the road", "Better at home"], [
      ["Roasted snacks, biscuits, bananas", "Anything with curry or oil"],
      ["Water and coconut water", "Open cups"],
      ["Dry fruit, small sandwiches", "Melting chocolate"],
      ["Paper bags for waste", "Glass bottles"],
    ]),
    "Snacks are not part of the fare unless your quote mentions them. If you would like an icebox, ask in advance. And please leave the cabin as you found it, since another family starts tomorrow."),

  S("Luggage plan for seventeen people",
    "Space behind the last row is limited. Some vehicles carry bags on the roof, tied under a cover.",
    ol("One medium soft bag per person.", "One small backpack under the seat.", "Food and first aid within reach.", "Hard cases at the bottom, soft bags on top.", "A list of all bags, checked at every hotel."),
    "Bags on the roof should not hold laptops, medicine or anything that dislikes rain."),

  S("Standard or luxury?",
    `The price of ₹${RATE} is for the standard cabin. A [luxury Tempo Traveller](/delhi/luxury-tempo-traveller-on-rent) has softer seats, more legroom and more light, but often fewer places. The widest chairs, known as [Maharaja](/delhi/maharaja-tempo-traveller-on-rent), are normally found in vehicles with 9 to 16 seats.`,
    "So if you need twenty seats and maximum comfort, compare two answers: one standard 20 seater, or two smaller luxury vehicles. We will gladly send both prices, and your group can vote."),

  S("How the bill is made: two examples",
    h3("Haridwar, 2 days, 460 km"),
    table(["Step", "Amount"], [
      [`Minimum 500 km × ₹${RATE}`, inr(500 * RATE)],
      ["Driver, 2 days × ₹500", inr(1000)],
      ["Vehicle fare", inr(total(460, 2))],
    ]),
    h3("Amritsar, 3 days, 940 km"),
    table(["Step", "Amount"], [
      [`940 km × ₹${RATE}`, inr(940 * RATE)],
      ["Driver, 3 days × ₹500", inr(1500)],
      ["Vehicle fare", inr(total(940, 3))],
    ], "Toll, parking, state tax and GST are added to both."),
    "In the first case the minimum decides, in the second the real distance. A day counts by the calendar, so a departure at eleven at night can add a whole day to the bill."),

  S("One way, return or several days?",
    "The vehicle has to come home, even if you do not. For this reason a drop costs more than half of a return trip.",
    table(["Plan", "Usually better"], [
      ["Two nights in one place", "Keep the vehicle"],
      ["A full week in one resort", "Two single trips, compare the price"],
      ["Tour with a new city each day", "One booking for all days"],
      ["Flight home from another airport", "One way"],
    ]),
    "Ask for both prices before you decide. With a kept vehicle you can also visit nearby places without hiring local taxis for seventeen people, and that often settles the question."),

  S("Pickup points that work for a big vehicle",
    "A 20 seater cannot wait in a narrow lane while seventeen people look for their shoes. Choose a place where it can stand for ten minutes.",
    table(["Area", "Practical meeting point"], [
      ["Rohini, Dwarka, Janakpuri", "Main road beside a metro station"],
      ["Karol Bagh, Paharganj, Chandni Chowk", "The nearest wide road, outside the market"],
      ["South Delhi colonies", "Outer gate, tell the guard the evening before"],
      ["Gurgaon and Noida", "Visitor gate of the society or office"],
      ["Railway stations", "Parking side, with the coach number sent by phone"],
    ]),
    "If your group lives all over the city, meet at one metro station. The train brings everybody there faster than one vehicle could collect them, and you pay for fewer kilometres."),

  S("Mistakes large groups make",
    ol(
      "**Booking before counting.** Five people drop out, and the rest pay more than planned.",
      "**Planning seven sights a day.** Twenty people need time to get off, take photos and come back.",
      "**Choosing a hotel without parking.** The vehicle then stands far away, and so do your bags.",
      "**Collecting money after the trip.** Ask for the share before departure.",
      "**Forgetting the driver.** A tired and hungry driver is nobody's idea of safety. Plan meal breaks for all.",
      "**Comparing prices without taxes.** Put toll, state tax and GST next to each offer, then decide."
    ),
    "None of these mistakes is terrible. Together they can turn a cheerful group into three silent ones."),

  S("When should you reserve?",
    table(["Time of year", "How early"], [
      ["May and June", "3 to 4 weeks"],
      ["October and November", "3 weeks"],
      ["Christmas and New Year", "4 weeks"],
      ["Holi and long weekends", "2 weeks"],
      ["Other weeks", "4 to 7 days"],
    ], "Our suggestion, based on usual travel seasons."),
    "There are fewer 20 seaters on the road than 12 seaters. If all are booked, a 22 seater costs ₹2 more per km and is a good second choice."),

  S("Safety with a full vehicle",
    ol("No more than twenty passengers, whatever the reason.", "Aisle and emergency exit stay free of bags.", "Belts on, where fitted.", "Nobody stands or dances while the vehicle moves.", "Eight to ten hours of driving are the limit for one driver.", "No mountain roads after dark.", "Emergency number: 112."),
    "A full vehicle needs a longer distance to stop. If the driver keeps a gap to the car in front, it is not slowness, it is experience."),

  S("Book a 20 seater in six steps",
    ol("Fix the date and the number of people.", "Count the bags.", "Write the route with all stops.", "Send everything by WhatsApp or tell us on the phone.", "Read the quote line by line: rate, minimum, driver, extras, cancellation.", "Confirm, and share the driver's number with your group."),
    p("Copy this message: \"20 seater Tempo Traveller on rent in Delhi, Janakpuri to Nainital, 20 to 22 March, 17 people, 15 bags, 4 elders.\""),
    "Change of plan? Write to us as early as you can. The terms for changes and cancellation are in your quote, so read them before you pay the advance."),
]

export const twentyFaqs = [
  { question: "What is the 20 seater Tempo Traveller price in Delhi?", answer: `₹${RATE} per km for outstation trips with a minimum of ${MIN_KM} km a day, or ${TWENTY.local} for a local day of 8 hours and 80 km.` },
  { question: "What is the 20 seater mini bus price per day?", answer: `For an outstation day, plan at least ${inr(MIN_KM * RATE + ALLOWANCE)}: ${inr(MIN_KM * RATE)} for 250 km and ₹500 for the driver. Toll, parking and taxes are extra.` },
  { question: "Is a 20 seater mini bus the same as a Tempo Traveller?", answer: "In daily speech, yes. If you want a Tata mini bus or another model, tell us when you ask for a quote." },
  { question: "How many people can travel in a 20 seater?", answer: "Twenty passengers and the driver. For tours with luggage, 15 to 18 people are more comfortable." },
  { question: "What does a 20 seater cost from Delhi to Agra?", answer: `About ${inr(total(470, 1))} for a same day return trip, before toll, parking and taxes.` },
  { question: "What does a 20 seater cost from Delhi to Manali?", answer: `About ${inr(total(1120, 5))} for five days with return, before toll, parking and taxes.` },
  { question: "What does a 20 seater cost from Delhi to Haridwar?", answer: `About ${inr(total(460, 2))} for two days with return, before toll, parking and taxes.` },
  { question: "Is the 20 seater air conditioned?", answer: "Yes. On steep hill roads the cooling may be switched off for a short time." },
  { question: "Can I rent a 20 seater mini bus without a driver?", answer: "No, every vehicle comes with a driver. Fuel is included in the rate." },
  { question: "Do you sell 20 seater buses?", answer: "No, we only rent vehicles. For the purchase price of a Tata mini bus, please contact a dealer." },
  { question: "How much luggage can we bring?", answer: "About one medium bag for each of 15 to 17 people. With large suitcases, ask for a bigger vehicle." },
  { question: "Is there a 20 seater near me in Delhi NCR?", answer: "We pick up groups in Delhi, Gurgaon, Noida, Ghaziabad and Faridabad. Send your address for an exact quote." },
  { question: "Can we use the 20 seater for a school trip?", answer: "Yes. Share the route, the number of students and teachers and the timing. Ask to see the vehicle papers beforehand." },
  { question: "What is the next bigger size?", answer: `The 22 seater at ₹${TEMPO[4].perKm} per km, followed by the 26 seater at ₹${TEMPO[5].perKm} per km.` },
  { question: "How do I book?", answer: "Call or WhatsApp +91-9792-000-555 with date, route, people and bags. You receive a written quote before you confirm." },
]
