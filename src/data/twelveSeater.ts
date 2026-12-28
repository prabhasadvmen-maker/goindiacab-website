import { p, h3, ol, table, type Block, type Section } from "@/src/data/enUsCluster/types"
import { TEMPO, inr } from "@/src/data/delhiCluster/rates"

// Content for /12-seater-tempo-traveller-in-delhi. Fares are worked out from delhiCluster/rates.ts.
export const TWELVE = TEMPO[1]
const RATE = TWELVE.perKm
const LUX = [27, 33] // Luxury and Maharaja range, as listed on the site before
const ALLOWANCE = 500
const MIN_KM = 250

/** Return trip: the real distance or 250 km a day, whichever is more, plus the driver's allowance. */
const total = (km: number, days: number, rate = RATE) => Math.max(km, days * MIN_KM) * rate + days * ALLOWANCE
const trip = (place: string, km: number, days: number) => [
  place,
  days === 1 ? "1 day" : `${days} days`,
  inr(total(km, days)),
  `${inr(total(km, days, LUX[0]))} – ${inr(total(km, days, LUX[1]))}`,
  inr(Math.round(total(km, days) / 11 / 10) * 10),
]

const S = (heading: string, ...blocks: (string | Block)[]): Section => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})

export const twelveFacts = [
  { label: "Outstation", value: `₹${RATE}/km`, note: `Minimum ${MIN_KM} km a day` },
  { label: "Local day", value: TWELVE.local, note: "8 hours / 80 km" },
  { label: "Driver allowance", value: "₹500", note: "Per day, outstation" },
  { label: "Seats", value: "12 + driver", note: "Ideal for 9 to 11 with bags" },
]

export const twelveQuick = `A **12 seater Tempo Traveller in Delhi** costs ₹${RATE} per km for a standard AC vehicle, with at least ${MIN_KM} km billed a day. One outstation day therefore starts at ${inr(MIN_KM * RATE)} plus ₹500 for the driver. Local hire is ${TWELVE.local} for 8 hours and 80 km. Luxury and Maharaja vehicles run at ₹${LUX[0]} to ₹${LUX[1]} per km. Toll, parking, state tax and GST are extra.`

export const twelveSections: Section[] = [
  S("12 seater Tempo Traveller rate per km",
    `The **Tempo Traveller 12 seater rent per km** depends on the cabin you choose, not on who is travelling. These are our rates for a vehicle with driver.`,
    table(["Cabin", "Outstation per km", "Minimum bill per day", "Seats like"], [
      ["Standard AC", `₹${RATE}`, inr(MIN_KM * RATE), "Pushback chairs"],
      ["Luxury and Maharaja", `₹${LUX[0]} – ₹${LUX[1]}`, `${inr(MIN_KM * LUX[0])} – ${inr(MIN_KM * LUX[1])}`, "Wide recliners with armrests"],
    ], "Driver allowance of ₹500 a day, toll, parking, state tax and GST are added."),
    `For a day inside the city you pay a package instead: ${TWELVE.local} for 8 hours and 80 km. Extra hours and kilometres are charged, so ask for both figures in writing before the day starts.`,
    "Kilometres are counted from your pickup until the vehicle is back in Delhi. We do not offer unlimited kilometres. If somebody does, read the small print about fuel and hill roads."),

  S("Tempo Traveller 12 seater price in Delhi for popular trips",
    "Here is the whole amount for a return trip, already including the daily minimum and the driver. The last column divides the standard fare among eleven people.",
    table(["From Delhi and back", "Time", "Standard", "Luxury / Maharaja", "Each of 11"], [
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
    ], "Approximate road distances. Toll, parking, state tax, GST and extra sightseeing are not included."),
    `Notice how little the cabin changes the price for one person. For Jaipur, the most expensive Maharaja costs ${inr(total(580, 2, LUX[1]) - total(580, 2))} more than the standard vehicle. Among eleven travellers that is about ${inr(Math.round((total(580, 2, LUX[1]) - total(580, 2)) / 11 / 10) * 10)} each.`),

  S("Who should take a 12 seater?",
    "Twelve seats sound like a vehicle for twelve people. In practice it is at its best with ten or eleven, because luggage and tired legs need a place too.",
    table(["Your party", "Verdict", "Why"], [
      ["7 or 8 people", "Too big", "The [9 seater](/9-seater-tempo-traveller-in-delhi) saves ₹2 a km"],
      ["9 people with large cases", "Good", "Three free seats take the hand luggage"],
      ["10 or 11 people", "Just right", "Everyone sits well, bags fit"],
      ["12 people, day trip", "Good", "No suitcases, no problem"],
      ["12 people, one week", "Tight", "Look at the [16 seater](/16-seater-tempo-traveller-in-delhi)"],
      ["13 people", "Not possible", "Each traveller needs a registered seat"],
    ]),
    "Count babies as well. A child on the lap for ten minutes is one thing, and a child on the lap from Delhi to Shimla is another."),

  S("Inside the cabin: seating plan",
    "Most 12 seaters have a pair of seats on one side, single seats on the other and a bench across the back. The aisle between them lets people move without climbing over each other.",
    table(["Row", "Best for", "Remember"], [
      ["First row", "Grandparents, travel sickness", "Nearest to the door and the steps"],
      ["Middle rows", "Parents with children", "The smoothest part of the ride"],
      ["Single seats", "Readers, sleepers, solo guests", "Window and aisle at once"],
      ["Back bench", "Teenagers and friends", "It bounces most on broken roads"],
    ]),
    "Layouts are not identical. Some cabins have a bench for three, others for four. Ask for a photo of your vehicle and give everybody a seat before the trip. It prevents the small war at the door. To compare it with other cabins, see the [Tempo Traveller seating capacity guide](/blog/tempo-traveller-seating-capacity)."),

  S("Features you can expect",
    "This is the usual equipment of a 12 seater. Number four and everything after it can differ from one vehicle to the next, so check what matters to you.",
    ol("12 passengers and 1 driver", "Air conditioning", "Pushback seats", "Music system", "Charging points", "Reading lights", "Curtains", "Overhead shelf for small bags", "Luggage space at the back", "Icebox or screen, in some vehicles", "First aid kit", "Professional driver"),
    "The **AC Tempo Traveller 12 seater price** is the rate shown above; cooling is not a surcharge. On long climbs the driver may turn it off for some minutes to spare the engine."),

  S("Standard, luxury or Maharaja?",
    "Choose the cabin by the length of the journey, not by the photos.",
    table(["Hours on the road per day", "Our advice"], [
      ["Up to 3", "Standard is enough"],
      ["4 to 6", "Standard, or luxury for elders"],
      ["7 and more", "[Luxury](/delhi/luxury-tempo-traveller-on-rent) pays for itself in sleep"],
      ["Several days with VIP guests", "[Maharaja](/delhi/maharaja-tempo-traveller-on-rent)"],
    ]),
    `The **luxury 12 seater Tempo Traveller price** begins at ₹${LUX[0]} per km and reaches ₹${LUX[1]} for the best Maharaja interiors. The label alone tells you little, because no rule defines what a Maharaja must contain. Ask three questions: how far does the seat recline, is there a legrest, and how old is the interior?`),

  S("12 seater van, minibus, taxi or Tempo Traveller?",
    "Travellers from different countries use different words for the same wish. All of them bring you to this page.",
    table(["You may call it", "In Delhi it means"], [
      ["12 seater van or 12 passenger van", "Tempo Traveller or Force Urbania, with driver"],
      ["12 seater taxi, cab or maxi taxi", "The same, booked by the day or by the trip"],
      ["12 seater minibus", "The same; a real minibus starts above 20 seats"],
      ["12 seater car for hire", "No ordinary car has 12 seats, so again this vehicle"],
      ["Force Cruiser 12 seater", "An older jeep style model, not on our list"],
    ]),
    "Visitors from abroad often ask for self drive. We do not rent these vehicles without a driver. City traffic, state permits and mountain roads are the driver's daily work, and your group can look out of the window."),

  S("Force Traveller 12 seater price: buying or renting?",
    "Many people who search for the **Force Traveller 12 seater price** want to buy one. We rent vehicles and do not sell them. The on-road price depends on the model, the state and the insurance, and a Force Motors dealer can give you the current figure.",
    table(["Question", "Rent", "Buy"], [
      ["You travel", "A few times a year", "Nearly every day"],
      ["Driver", "Included in the hire", "You employ one"],
      ["Repairs, insurance, permits", "Not your concern", "Your cost, every year"],
      ["Empty days", "Cost nothing", "Cost money"],
    ]),
    `A small calculation helps. Three family tours a year of 1,000 km and four days each cost about ${inr(3 * total(1000, 4))} on rent. Compare that with one year of loan, driver and insurance.`),

  S("Tempo Traveller sizes, side by side",
    "If your guest list keeps growing, move one line down. Every size has its own page.",
    table(["Size", "Outstation", "100 km cost", "Local, 8 hrs / 80 km"],
      TEMPO.map((t) => [t.seats === 12 ? "**12 seater**" : `[${t.seats} seater](${t.href})`, `₹${t.perKm}/km`, inr(t.perKm * 100), t.local]),
      "Standard AC vehicles. Minimum 250 km a day on outstation trips."),
    "For a very large group, two 12 seaters are sometimes better than one bus. They reach hotel gates which a bus cannot, and half the party may leave earlier. Above 26 people, compare with [bus rental in Delhi](/bus-rental-in-delhi)."),

  S("12 seater airport transfer in Delhi",
    "Eleven people after a night flight need one thing: a driver who is there. For a **12 seater airport transfer**, send us these details.",
    ol("Flight number and date of landing.", "Terminal 1, 2 or 3.", "Number of travellers and number of suitcases.", "Hotel or home address with a landmark.", "One phone number that works in India."),
    "International guests often carry two large cases each. Eleven people with twenty two cases do not fit into a 12 seater. Then book a 16 seater, or ask about a vehicle with a roof carrier.",
    "The vehicle waits in the parking area and not in front of the exit. Collect all bags first, call the driver, and walk over together."),

  S("One day in Delhi with a 12 seater",
    `The local package of 80 km is enough for Old and New Delhi in one day. Here is a plan which avoids driving in circles.`,
    table(["Hour", "Where", "Tip"], [
      ["8.30 am", "Pickup", "Breakfast before you start"],
      ["9.30 am", "Red Fort", "Closed on Mondays"],
      ["11.30 am", "Raj Ghat", "Short and quiet"],
      ["12.30 pm", "India Gate", "The vehicle parks a little away"],
      ["1.30 pm", "Lunch", "Reserve for the whole group"],
      ["3.00 pm", "Qutub Minar", "Allow one hour"],
      ["4.30 pm", "Drop", "The eighth hour ends here"],
    ], "A sample plan. Check opening times for your date."),
    "Would you like Akshardham too? It is also closed on Mondays and needs three hours by itself. Take it on another day, or choose the longer package."),

  S("Delhi to Rishikesh and Haridwar with twelve seats",
    `A **12 seater Tempo Traveller on rent from Delhi to Rishikesh** comes to ${inr(total(500, 2))} for two days. Haridwar costs the same, because both journeys stay within the minimum of 500 km.`,
    "Yoga groups and rafting groups ask for this route most. Rafting usually stops during the monsoon. Wet clothes travel home with you, so bring a few strong plastic bags. The driver will be grateful, and so will the seats.",
    "Large vehicles stay in the parking areas outside the narrow lanes. From there a shared rickshaw takes you to the bridges and the ghats."),

  S("Delhi to Manali with a 12 seater",
    `The **Delhi to Manali 12 seater Tempo Traveller price** is about ${inr(total(1120, 5))} for five days in the standard cabin. That covers up to 1,250 km, so local sightseeing within this limit is included in the figure.`,
    ol("Day 1: leave at five in the morning and reach Manali in the evening.", "Day 2: Hadimba Temple, Vashisht and the Mall Road, on foot where possible.", "Day 3: Solang Valley. Snow activities are run and priced locally.", "Day 4: Naggar Castle and the villages around it.", "Day 5: drive back to Delhi."),
    "Rohtang Pass has its own permits and rules, and the vehicle from Delhi may not be allowed to go up. Plan a local taxi for that day."),

  S("Delhi to Amritsar, Shimla and Nainital",
    `The **Delhi to Amritsar Tempo Traveller price** in a 12 seater is around ${inr(total(940, 3))} for three days. Spend the first evening at the Golden Temple, when the lights are on the water, and the second at the border ceremony.`,
    `Shimla costs about ${inr(total(720, 3))} for three days. The Mall Road is closed to vehicles, so choose a hotel near the lift or the parking area. Nainital comes to ${inr(total(640, 3))}. In May and June the town limits traffic, and groups may have to change to a shuttle outside.`,
    "For all three, avoid returning on Sunday evening. The last fifty kilometres into Delhi can take two hours."),

  S("Agra, Jaipur and the Golden Triangle",
    `Agra and back in a day is ${inr(total(470, 1))} for the group. The Taj Mahal is closed on Fridays, and its car parks are some distance from the gate; battery vehicles cover the rest.`,
    `Add Jaipur and you have the [Golden Triangle](/golden-triangle-taxi). Four days are billed with 1,000 km, which makes ${inr(total(1000, 4))}. Your bags can stay in the vehicle while you visit Fatehpur Sikri on the way, but take passports and cameras with you.`),

  S("Temple tours with parents and grandparents",
    "For a pilgrimage the vehicle is also the resting room. Somebody always stays behind with aching knees, and a pushback seat is a kind place to wait.",
    table(["Journey", "Good to know"], [
      ["Vrindavan", "Temples shut for some hours around noon"],
      ["Khatu Shyam and Salasar", "Very crowded on Ekadashi and in the Phalgun fair"],
      ["Haridwar", "Be at the ghat an hour before the aarti"],
      ["Char Dham", "Register first, then book; see our [Char Dham vehicle guide](/char-dham-yatra-tempo-traveller)"],
    ]),
    "Tell us if a traveller uses a wheelchair or cannot climb a high step. We will ask for a vehicle with a lower footboard, although this cannot be promised for every date."),

  S("Two families, one vehicle: how to share the cost",
    "Two or three families travelling together is the most common 12 seater booking. The journey is fun. The accounts are not, unless you agree on them at the beginning.",
    ol("Share by seat and not by family, so that five people pay for five.", "Decide whether small children pay half or nothing.", "Collect toll and parking money in one purse.", "Let one person speak to the driver.", "Fix the stops on the evening before, not at the junction."),
    `An example: Nainital for three days costs ${inr(total(640, 3))}. A family of six and a family of five pay ${inr(Math.round(total(640, 3) * 6 / 11))} and ${inr(total(640, 3) - Math.round(total(640, 3) * 6 / 11))}. Nobody has to feel generous.`),

  S("Company trips and staff transport",
    "A sales team, a film crew or a group of trainees fits well into twelve seats. The meeting can begin on the road, and everyone arrives at the same minute.",
    table(["Send us", "So that"], [
      ["Company name and GSTIN", "The bill is correct the first time"],
      ["Addresses in order", "The driver plans the route"],
      ["Reporting time and closing time", "Extra hours do not surprise you"],
      ["A contact on site", "Nobody waits at the wrong gate"],
    ]),
    "For daily staff transport the calculation is different, with a monthly price instead of a rate per km. Ask for a separate offer. More on [corporate trips](/delhi/tempo-traveller-for-corporate-trips)."),

  S("Tempo Traveller or Force Urbania?",
    "Some of the photos on this page show a Force Urbania. It comes from the same maker as the classic Tempo Traveller but is a newer design, with a lower nose and larger windows. Both are offered with different numbers of seats.",
    table(["Point", "Tempo Traveller", "Force Urbania"], [
      ["Shape", "Upright, high roof", "Rounded, more like a European van"],
      ["Choice of cabins", "Large: standard to Maharaja", "Mostly better equipped"],
      ["Availability", "Easier to find on short notice", "Fewer vehicles, book early"],
      ["Price", `From ₹${RATE} per km`, "Separate quote"],
    ]),
    "If the model matters to you, write it in your message. Otherwise we understand a request for a **12 seater Tempo Traveller on rent in Delhi** as the standard Tempo Traveller."),

  S("Four short breaks for a group of eleven",
    "You have a free weekend and eleven people who cannot agree. These ideas usually win the vote.",
    table(["If your group loves", "Go to", "Days", "Standard fare"], [
      ["History and good food", "Jaipur", "2", inr(total(580, 2))],
      ["River, yoga, cafes", "Rishikesh", "2", inr(total(500, 2))],
      ["Cool air and a lake", "Nainital", "3", inr(total(640, 3))],
      ["Faith and a full plate", "Amritsar", "3", inr(total(940, 3))],
    ], "Return from Delhi with driver allowance; toll, parking and taxes extra."),
    "Leave on Friday before sunrise and not after office hours. You escape the evening jam at the border, and the first day becomes a real holiday. If your people need more than two votes to decide, take Rishikesh: it is the shortest drive of the four, and there is something for the brave as well as for the lazy."),

  S("Luggage for eleven people",
    "Bags are the reason why a good plan fails at the hotel door. In a 12 seater, count on one medium bag per person and a little hand luggage.",
    table(["Item", "Where it goes"], [
      ["Medium suitcase or travel bag", "Behind the last row"],
      ["Rucksack, camera, medicine", "Overhead shelf or under the seat"],
      ["Pram, folding wheelchair", "Tell us before; it takes the room of two bags"],
      ["Cricket kit, instruments", "Roof carrier, if the vehicle has one"],
    ]),
    "Put a coloured ribbon on every bag. With eleven black suitcases, it saves you ten minutes at each stop."),

  S("What is included and what is extra?",
    table(["Included in the rate", "Paid separately"], [
      ["Vehicle with driver", "Toll and parking"],
      ["Fuel", "State entry tax and permits"],
      ["Kilometres as per the quote", "Kilometres above that"],
      ["Air conditioning", "Driver allowance, ₹500 a day"],
      ["Pickup from one address", "GST, unless mentioned"],
    ], "Your written quote decides. Ask if a line is missing."),
    h3("A complete example"),
    `Shimla, three days, 720 km. The minimum of 750 km applies. 750 km at ₹${RATE} makes ${inr(750 * RATE)}. The driver receives ${inr(1500)} for three days. The total is ${inr(total(720, 3))} before toll, tax and parking.`),

  S("Best months and how early to book",
    table(["When", "What to expect", "Book before"], [
      ["January", "Fog around Delhi, late starts", "4 days"],
      ["February and March", "Pleasant; busy at Holi", "1 week"],
      ["April to June", "School holidays, hills are full", "3 weeks"],
      ["July to September", "Rain, landslides possible in the hills", "4 days"],
      ["October to December", "Festivals, Rajasthan season, New Year", "3 weeks"],
    ], "Our suggestion, based on usual travel seasons."),
    "The 12 seater is a popular size, and luxury cabins go first. If your date is fixed but your guest list is not, book the vehicle and tell us the final number later."),

  S("Before the wheels turn: a safety check",
    ol("Compare the number plate with the one in your message.", "Look at the tyres and test one seat belt.", "Ask the driver about the last rest.", "Keep the aisle and the emergency exit free.", "Agree on a break every two or three hours.", "Save 112, the emergency number, in one phone."),
    "Do not press for a night drive in the mountains to save a hotel bill. No view is lost by arriving after breakfast."),

  S("How to book your 12 seater",
    "You need five minutes and one person who decides.",
    ol("Write down the date, the pickup point and the destination.", "Count people and suitcases honestly.", "Choose standard, luxury or Maharaja.", "Send it by WhatsApp or call us.", "Read the quote: rate, minimum, allowance, extras, cancellation.", "Confirm, and keep the driver's number for the day."),
    p("Ready to copy: \"12 seater, standard AC, Noida to Nainital, 5 to 7 March, 11 people, 9 bags, two elders.\""),
    "If the group changes, tell us at once. One extra guest on the last evening can mean another vehicle, and that is easier to solve on Tuesday than on Friday night."),
]

export const twelveFaqs = [
  { question: "What is the 12 seater Tempo Traveller price per km in Delhi?", answer: `₹${RATE} per km for a standard AC vehicle and ₹${LUX[0]} to ₹${LUX[1]} for luxury and Maharaja cabins. At least ${MIN_KM} km are billed per day.` },
  { question: "What is the rent of a 12 seater for one day?", answer: `${TWELVE.local} for 8 hours and 80 km within Delhi. An outstation day starts at ${inr(MIN_KM * RATE + ALLOWANCE)} with the driver allowance.` },
  { question: "How many people can travel in a 12 seater?", answer: "Twelve passengers and the driver. With luggage for several days, ten or eleven people travel more comfortably." },
  { question: "Is there a 12 seater taxi or cab in Delhi?", answer: "Yes. A taxi for 12 passengers is a 12 seater Tempo Traveller with driver, booked for a transfer, a day or a tour." },
  { question: "Can I hire a 12 seater van for self drive?", answer: "No. All our vehicles come with a driver, and fuel is part of the rate." },
  { question: "What is the Force Traveller 12 seater on-road price?", answer: "We rent vehicles and do not sell them. The purchase price depends on model, state and insurance, so please ask a Force Motors dealer." },
  { question: "What does a 12 seater cost from Delhi to Manali?", answer: `About ${inr(total(1120, 5))} for five days in a standard vehicle, before toll, parking and taxes.` },
  { question: "What does a 12 seater cost from Delhi to Rishikesh?", answer: `About ${inr(total(500, 2))} for two days with return, before toll, parking and taxes.` },
  { question: "What does a 12 seater cost from Delhi to Amritsar?", answer: `About ${inr(total(940, 3))} for three days with return, before toll, parking and taxes.` },
  { question: "Is a 12 seater better than a 9 seater?", answer: `For nine people with big bags, or for ten and more, yes. It costs ₹${RATE - TEMPO[0].perKm} more per km than the 9 seater.` },
  { question: "Can I book a Force Urbania with 12 seats?", answer: "Ask us for your date. The Urbania is a newer van model and is quoted separately from the standard Tempo Traveller." },
  { question: "Is fuel included in the price?", answer: "Yes. Toll, parking, state tax, driver allowance and GST are extra." },
  { question: "Do you offer unlimited kilometres?", answer: `No. You pay for the distance, with a minimum of ${MIN_KM} km a day on outstation trips.` },
  { question: "Can the 12 seater pick up from Noida or Gurgaon?", answer: "Yes, also from Ghaziabad and Faridabad. State tax or toll may apply and should be shown in your quote." },
  { question: "How early should I book?", answer: "Four days are enough in quiet months. For summer holidays, festivals and New Year, book about three weeks ahead." },
]
