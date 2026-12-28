import { p, h3, ol, table, type Block, type Section } from "@/src/data/enUsCluster/types"
import { TEMPO, inr } from "@/src/data/delhiCluster/rates"

// Content for /26-seater-tempo-traveller-in-delhi. Fares are worked out from delhiCluster/rates.ts.
export const TWENTYSIX = TEMPO[5]
const RATE = TWENTYSIX.perKm
const ALLOWANCE = 500
const MIN_KM = 250
const GROUP = 23

/** Return trip: the real distance or 250 km a day, whichever is more, plus the driver's allowance. */
const total = (km: number, days: number, rate = RATE) => Math.max(km, days * MIN_KM) * rate + days * ALLOWANCE
const each = (sum: number, n = GROUP) => inr(Math.round(sum / n / 10) * 10)
const trip = (place: string, km: number, days: number) => [
  place, String(days), Math.max(km, days * MIN_KM).toLocaleString("en-IN"), inr(total(km, days)), each(total(km, days)),
]

const S = (heading: string, ...blocks: (string | Block)[]): Section => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})

export const twentySixFacts = [
  { k: "Outstation", v: `₹${RATE} per km` },
  { k: "Daily minimum", v: `${MIN_KM} km` },
  { k: "Driver allowance", v: "₹500 a day" },
  { k: "Agra, same day", v: inr(total(470, 1)) },
]

export const twentySixQuick = `The **26 seater Tempo Traveller price** for hire in Delhi is ₹${RATE} per km, with driver, fuel and AC. An outstation day counts as ${MIN_KM} km or more, so one day starts at ${inr(MIN_KM * RATE + ALLOWANCE)} including the ₹500 driver allowance. City use is quoted by programme. Toll, parking, state tax and GST come on top.`

export const twentySixSections: Section[] = [
  S("Tempo Traveller 26 seater rate per km",
    `You pay ₹${RATE} for each kilometre, whether twelve or twenty six people are on board. The **Tempo Traveller 26 seater rent per km** therefore becomes interesting when the vehicle is well filled.`,
    table(["What you pay for", "Amount"], [
      ["1 km", `₹${RATE}`],
      [`Minimum day, ${MIN_KM} km`, inr(MIN_KM * RATE)],
      ["Driver allowance for a day", "₹500"],
      ["100 km more than planned", inr(100 * RATE)],
      ["Per person and km with 26 people", `₹${(RATE / 26).toFixed(2)}`],
    ], "Standard AC vehicle. Toll, parking, state tax and GST are extra."),
    "The minimum is an average over the whole tour. If you drive 400 km on the first day and 100 km on the second, the bill shows 500 km for two days, and nobody has lost anything."),

  S("26 seater Tempo Traveller on rent in Delhi: fares by destination",
    `These are complete fares for a **26 seater Tempo Traveller on rent in Delhi**, out and back, with the driver's allowance. For the last column we divided by ${GROUP} travellers, because a few seats usually stay free for bags.`,
    table(["Trip", "Days", "Km billed", "Vehicle", "Per head"], [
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
    ], "Distances are approximate. Toll, parking, state tax, GST and added sightseeing are not included."),
    "Do you have a different plan? Multiply the kilometres by the rate, check the daily minimum and add the driver. That is the whole secret of our price list."),

  S("Force Traveller 26 seater price: to buy or to hire?",
    "Thousands of people search every month for the **Force Traveller 26 seater price**. Some want to own the vehicle, others want it for a weekend. The two answers have little in common.",
    table(["Your question", "Where to find the answer"], [
      ["On-road price, AC or non AC", "Force Motors dealer in your state"],
      ["Down payment and loan", "Dealer or your bank"],
      ["Mileage and specifications", "Maker's brochure for the current model"],
      ["Rent for a trip from Delhi", `This page: ₹${RATE} per km`],
      ["A driver for the trip", "Included in the hire"],
    ]),
    "We are a hire company and do not sell vehicles, so we give no purchase price here. One hint for buyers: the price on the road also contains registration, tax and insurance, and these differ from state to state. Old lists of the **26 seater Traveller price** on the internet rarely mention it."),

  S("26 seater seating arrangement and capacity",
    "The usual **26 seater Tempo Traveller seating arrangement** has pairs of seats on both sides of a centre aisle, and a bench across the back. The driver has a separate seat and is not counted among the 26.",
    ol(
      "Put the tour leader in the first row, close to the driver.",
      "Keep couples and parents with children in the pairs.",
      "Give the back bench to a group of friends who like each other.",
      "Leave single seats, if there are any, to those who want to sleep.",
      "Write the names on a plan before departure. It ends the discussion at the door."
    ),
    "Layouts differ between body builders. If the arrangement matters to you, ask for a photo taken from the front of the cabin towards the back. It shows more than any drawing. For the other sizes, see [seating capacity from 9 to 26 seats](/blog/tempo-traveller-seating-capacity)."),

  S("26 seater Tempo Traveller luggage space",
    "Every seat that is used for a person cannot be used for a bag. In a full vehicle there is space for hand luggage on the racks and under the seats, plus a small area at the back.",
    table(["Travellers", "What fits"], [
      ["26", "One small backpack each, day trips only"],
      ["22 to 24", "One soft weekend bag each"],
      ["18 to 20", "One medium suitcase each, part of it on seats or roof"],
      ["26 with large suitcases", "Second vehicle or [bus](/bus-rental-in-delhi)"],
    ], "A guide. The space depends on the variant."),
    "Hard suitcases waste space, soft bags fill corners. Medicines, passports and warm jackets belong in the cabin, everything else can travel at the back."),

  S("Lights, cooling and other cabin features",
    "A long cabin needs good air and good light in the last row as well. That is why larger vehicles have vents and lamps along the ceiling. Common features are:",
    ol("26 passenger seats and driver's seat", "Pushback seats", "Air conditioning with vents along the cabin", "Reading lights", "Charging points", "Music system", "Large side windows", "High roof, so that most people can walk to their seat", "Emergency exits", "GPS tracking in many vehicles"),
    "The photo shows a cabin with premium ceiling lights. Not every vehicle looks like this. Tell us which three features you cannot do without, and we will check these three for your date."),

  S("Luxury seats: more comfort, fewer places",
    "Wide recliners, cushions and carpets look wonderful in photos. They also need space. A cabin with armchairs like these has far fewer than 26 seats, and this is the point many offers forget to mention.",
    table(["Priority", "Better choice"], [
      ["Everybody in one vehicle", "Standard 26 seater"],
      ["Comfort for 9 to 15 guests", "[Luxury Tempo Traveller](/delhi/luxury-tempo-traveller-on-rent)"],
      ["Royal style for special guests", "[Maharaja Tempo Traveller](/delhi/maharaja-tempo-traveller-on-rent)"],
      ["Both", "One luxury vehicle for elders, one standard for the rest"],
    ]),
    "If someone promises you 26 armchairs in one Tempo Traveller, ask for a video of the cabin. We would like to see it too."),

  S("White recliners for elders and VIP guests",
    "Two people in a group of twenty five often need more than the others: a grandmother with a bad back, or the chairperson who has a speech to give on arrival. For them, a smaller vehicle with recliners can follow the 26 seater.",
    "The costs are easy to estimate. The standard rate of a 9 seater is ₹" + TEMPO[0].perKm + " per km, and luxury variants cost more and are quoted separately. On a one day tour with two vehicles, agree on common stops, so that the group eats together and only travels apart."),

  S("Tempo Traveller, Urbania, Winger or mini bus?",
    "In the search box, people write **26 seater bus**, **minibus**, **Winger** or simply **Force 26 seater**. This is what the names usually mean.",
    table(["Name", "Meaning", "Suitable for 26 people?"], [
      ["Force Tempo Traveller", "High roof van, long body", `Yes, ₹${RATE} per km`],
      ["Force Urbania", "Modern van with panorama windows", "Usually no, it has fewer seats"],
      ["Tata Winger", "Lower van", "Normally smaller; check the seats"],
      ["26 seater mini bus", "Small bus body, more headroom", "Yes, price on request"],
      ["Coach", "Large tourist bus", "Yes, with much space for bags"],
    ]),
    "An Urbania is a good companion vehicle for guests with higher expectations. For the main group, the classic Traveller remains the cheapest seat per person."),

  S("Is 26 the right size for your group?",
    table(["Group", "Our suggestion", "Reason"], [
      ["Up to 18", "[20 seater](/20-seater-tempo-traveller-in-delhi)", "Cheaper, easier in towns"],
      ["18 to 21", "[22 seater](/22-seater-tempo-traveller-in-delhi)", "Good balance"],
      ["22 to 24", "26 seater", "Some room for bags"],
      ["25 to 26", "26 seater for day trips", "Every seat is taken"],
      ["27 and more", "[Bus](/bus-rental-in-delhi)", "Legal limit reached"],
    ]),
    "Count children as full passengers. A child on somebody's lap is not a saving, it is a risk. And count yourself. Organisers forget themselves surprisingly often."),

  S("City programmes in Delhi",
    "Within Delhi we quote a 26 seater for the programme, normally based on 8 hours and 80 km. Size matters here: parking a long vehicle near a monument can take longer than seeing the monument.",
    table(["Morning", "Midday", "Afternoon"], [
      ["Qutub Minar", "Lunch in South Delhi", "Lotus Temple, closed on Mondays"],
      ["Humayun's Tomb", "Lunch near India Gate", "Museum or shopping"],
      ["Red Fort, closed on Mondays", "Old Delhi by rickshaw", "Raj Ghat"],
    ], "Three ideas for one day each."),
    "Book the first entry of the day. Until ten o'clock the queues are short, and your group still walks in the same direction."),

  S("Conferences, exhibitions and staff shuttles",
    "One full 26 seater replaces a long line of taxis in front of a hotel. For events, a simple timetable works better than calls on demand.",
    table(["Trip", "Example time", "Who confirms"], [
      ["Hotel to venue, first round", "8.00 am", "Hotel desk"],
      ["Hotel to venue, second round", "8.45 am", "Event team"],
      ["Venue to dinner", "6.30 pm", "Event team"],
      ["Dinner to hotel", "10.00 pm", "Tour leader"],
    ]),
    "Put your logo on a sheet behind the windscreen, so that guests find the right vehicle. Companies receive a GST invoice if the GSTIN is given with the booking. More about this on our page for [corporate trips](/delhi/tempo-traveller-for-corporate-trips)."),

  S("Housing societies and senior citizen clubs",
    "Societies are among the most punctual groups and the most demanding ones. The recipe is short: easy destination, few steps, clean toilets, lunch at one.",
    ol("Collect names and payment on one list at the gate office.", "Ask about medicines, walking sticks and diets.", "Plan a stop every two hours.", "Choose sights with benches and shade.", "Return before dinner."),
    `Vrindavan is a favourite. The vehicle costs ${inr(total(360, 1))} for the day, or ${each(total(360, 1))} for each of ${GROUP} people before toll and parking. Bring a stool for the first step, knees will be grateful.`),

  S("School and college excursions",
    "For classes, the seat count is a strict rule and not a recommendation. Twenty four students and two teachers fill the vehicle.",
    table(["Before", "During", "After"], [
      ["Consent forms", "Head count at every stop", "Message to parents on return"],
      ["Copy of licence and permit", "One teacher at the back", "Lost property check"],
      ["Emergency numbers", "Nobody leaves the vehicle alone", "Short feedback"],
    ]),
    "Ask your school board or transport office about its own rules for hired vehicles. Some schools need a female attendant or special equipment. Tell us this when you enquire, not on the morning of the trip."),

  S("Agra with a large group",
    `A same day return costs ${inr(total(470, 1))} for the vehicle. That is ${each(total(470, 1))} for each of ${GROUP} travellers. Friday is the wrong day, since the Taj Mahal is closed.`,
    ol("Leave Delhi between four and five in the morning.", "Eat breakfast from boxes on board, it saves forty minutes.", "Visit the Taj first and Agra Fort afterwards.", "Fix a meeting point outside the gate, phones get lost in crowds.", "Start home before five in the afternoon."),
    "Large groups should buy the tickets online and carry identity cards. If you want sunrise at the Taj, spend the night in Agra. The rest of the group will thank you for the longer sleep."),

  S("Jaipur and the Rajasthan circuit",
    table(["Route", "Days", "Fare"], [
      ["Delhi, Jaipur, Delhi, 580 km", "2", inr(total(580, 2))],
      ["Delhi, Agra, Jaipur, Delhi, about 800 km", "3", inr(total(800, 3))],
      ["Jaipur, Pushkar, Udaipur, about 1,500 km", "6", inr(total(1500, 6))],
      ["Large circuit with Jaisalmer, about 2,200 km", "8", inr(total(2200, 8))],
    ], "Vehicle with driver allowance, before toll, parking, state tax and GST."),
    "In the old towns, streets were built for camels. Expect to leave the vehicle at a parking area and continue by e-rickshaw. Hotels outside the walls are often the better choice for twenty five people and their bags. See also our [Golden Triangle](/golden-triangle-taxi) page."),

  S("Shimla, Manali and other mountain roads",
    `A 26 seater reaches Shimla (${inr(total(720, 3))}, 3 days) and Manali (${inr(total(1120, 5))}, 5 days) on the main roads. It does not reach every hotel, and it is slow in tight bends.`,
    table(["Situation", "Solution"], [
      ["Hotel on a narrow side road", "Local taxi for the last part"],
      ["Rohtang or Atal Tunnel side trips", "Local vehicles with permit"],
      ["Snow or landslide warning", "Wait one day, keep the budget flexible"],
      ["Travel sickness", "Front seats, light food, short stops"],
    ]),
    "For winding routes with many small villages, two shorter vehicles are the better idea. We will tell you so, even though one long vehicle would be easier for us to plan."),

  S("Haridwar, Rishikesh and other pilgrimages",
    `Haridwar and Rishikesh together make a good two day trip for ${inr(total(500, 2))}. Khatu Shyam costs ${inr(total(600, 2))} for two days and Amritsar ${inr(total(940, 3))} for three.`,
    "On festival days, police stop large vehicles far from the ghats and temples. Then you walk, sometimes for two kilometres. Elders should carry water and a phone with the driver's number, and nobody should wear new shoes.",
    "For Kedarnath, Badrinath or all four dhams, a vehicle with 26 seats is not our first advice. Smaller sizes handle the upper roads better. The [Char Dham page](/char-dham-yatra-tempo-traveller) explains the options and permits."),

  S("Airport and station transfers",
    "A group flight lands, and within minutes two dozen people stand on the kerb with trolleys. Order helps.",
    ol("One person stays with the bags, one looks for the driver.", "Call the vehicle only when the last suitcase has arrived.", "Load large bags first and people afterwards.", "Count both before the door closes."),
    "With check-in luggage, up to about eighteen passengers fit well. For a full group of 26 with suitcases, combine the vehicle with a second one for bags. At New Delhi railway station, tell everybody the side: Paharganj and Ajmeri Gate are different worlds."),

  S("A calculation you can copy",
    h3("Jaipur, 2 days, 24 people, 580 km"),
    ol(
      `Minimum: 2 days × ${MIN_KM} km = 500 km.`,
      "Real distance: 580 km, which is higher, so 580 km are billed.",
      `580 × ₹${RATE} = ${inr(580 * RATE)}.`,
      "Driver: 2 × ₹500 = ₹1,000.",
      `Vehicle: ${inr(total(580, 2))}, or ${each(total(580, 2), 24)} for each of 24 people.`,
      "Then add toll, parking, state tax and GST."
    ),
    "Collect about fifteen percent more than the result from each traveller. What remains at the end pays for ice cream, and no one has to chase small amounts."),

  S("One 26 seater compared with two smaller vehicles",
    table(["Trip of 600 km, 2 days", "Fare", "Drivers"], [
      ["One 26 seater", inr(total(600, 2)), "1"],
      ["Two 12 seaters", inr(2 * total(600, 2, TEMPO[1].perKm)), "2"],
      ["Two 16 seaters", inr(2 * total(600, 2, TEMPO[2].perKm)), "2"],
    ], "Before toll, parking and taxes."),
    `The single vehicle is ${inr(2 * total(600, 2, TEMPO[1].perKm) - total(600, 2))} cheaper than two 12 seaters. Two vehicles give you flexibility, more bag space and a reserve if one has a problem. For a day trip we would take one, for a week in the mountains two.`),

  S("Costs that are not in the rate",
    table(["Item", "When it applies", "Who can tell you more"], [
      ["Toll", "On highways and expressways", "Toll receipt or FASTag record"],
      ["State tax and permit", "When you leave Delhi NCR", "Our booking team, before travel"],
      ["Parking", "At sights, hotels, stations", "Parking slip"],
      ["GST", "On the hire", "Your invoice"],
      ["Local taxis or jeeps", "Where large vehicles may not go", "Hotel or guide"],
    ]),
    "Ask for an estimate of these items together with the quote. A price without them looks nice, but it is only half the truth."),

  S("Food stops for more than twenty people",
    "A restaurant that serves four people in fifteen minutes needs an hour for twenty five. Call ahead, order two or three dishes for everybody and ask for one bill.",
    ol("Pick a place with parking for buses.", "Send the number of vegetarians and Jain meals.", "Let the driver eat at the same time.", "Carry fruit, water and biscuits for the long stretch in between."),
    "Breakfast from home is the cheapest upgrade of any tour. It also keeps the group together at the hour when everyone is hungry and nobody admits it."),

  S("Safety rules that everybody accepts",
    ol("Passengers never exceed the registered number of seats.", "The aisle stays free of bags.", "Doors open only when the vehicle has stopped.", "Seat belts are used wherever fitted.", "The driver gets a proper break every few hours and a proper sleep every night.", "The emergency number 112 is saved in all phones."),
    "A fully loaded vehicle needs a longer way to stop and more care in bends. If the driver goes slowly, this is experience and not laziness."),

  S("When to travel, when to book",
    table(["Season", "Good for", "Book ahead"], [
      ["October to November", "Rajasthan, Agra, temples", "3 to 4 weeks"],
      ["December to January", "Snow trips, but expect fog", "3 to 4 weeks"],
      ["February to March", "City tours, school trips", "2 weeks"],
      ["April to June", "Hills and lakes", "4 weeks"],
      ["July to September", "Short trips between showers", "1 week"],
    ], "Our suggestion, not a fixed rule."),
    "There are fewer 26 seaters than small ones, and on long weekends all societies have the same idea at the same time. A flexible date is worth more than hard bargaining."),

  S("Where the vehicle can pick you up",
    "We serve Delhi, Noida, Greater Noida, Ghaziabad, Faridabad and Gurgaon. The vehicle needs a road where it can stop without blocking a bus lane, for example a service road, a society gate, a hotel drive or a metro car park.",
    "For groups from several districts, one central meeting point is fair. Rajiv Chowk is central on the map and hopeless for parking, so look at stations near the ring roads instead. If you are unsure, send us two suggestions with a map link and we ask the driver."),

  S("All Tempo Traveller sizes with rates",
    table(["Vehicle", "Per km", "Local 8 hrs / 80 km", "Per seat and 100 km"],
      TEMPO.map((t) => [t.seats === 26 ? "**26 seater**" : `[${t.seats} seater](${t.href})`, `₹${t.perKm}`, t.local, inr(Math.round((100 * t.perKm) / t.seats))]),
      "Standard AC vehicles. Driver allowance, toll, parking and taxes are extra."),
    "The last column shows why large groups like large vehicles. A seat in the 26 seater costs less than half as much as one in the 9 seater, provided that somebody sits on it."),

  S("Before you confirm the booking",
    ol(
      "Read the quote and look for the words minimum, extra and excluded.",
      "Check the seat number: 26 passengers plus driver.",
      "Ask for recent photos of the vehicle planned for you.",
      "Make sure all places on your route are listed.",
      "Know until when you can cancel, and what it costs.",
      "Save the contact of the office as well as the driver."
    ),
    p("You can send this message: \"26 seater from Dwarka to Haridwar and Rishikesh, 13 to 14 March, 24 people, small bags, hotel in Tapovan.\" Five facts, one line, and we can calculate."),
    "The person who answers will ask you one or two more questions. After that you get the price in writing, and you decide in peace."),
]

export const twentySixFaqs = [
  { question: "What is the 26 seater Tempo Traveller price in Delhi?", answer: `₹${RATE} per km for hire with driver, fuel and AC. The minimum is ${MIN_KM} km a day, and the driver allowance is ₹500 a day.` },
  { question: "What is the Force Traveller 26 seater price to buy?", answer: "A Force Motors dealer can give you the current on-road price for your state. We offer the vehicle for hire only." },
  { question: "How many people can sit in a Traveller bus?", answer: "A Tempo Traveller carries 9 to 26 passengers, depending on the size, plus the driver. The registration certificate shows the exact number." },
  { question: "What is the seating arrangement in a 26 seater?", answer: "Usually pairs of seats on both sides of the aisle and a bench at the back. The layout depends on the variant." },
  { question: "How much luggage space does a 26 seater have?", answer: "With all seats taken, one small bag per person. With medium suitcases, plan for 18 to 20 travellers." },
  { question: "How much is a 26 seater from Delhi to Agra?", answer: `About ${inr(total(470, 1))} for a same day return trip, before toll, parking and taxes.` },
  { question: "How much is a 26 seater from Delhi to Jaipur?", answer: `About ${inr(total(580, 2))} for two days with return, before toll, parking and taxes.` },
  { question: "How much is a 26 seater from Delhi to Haridwar?", answer: `About ${inr(total(460, 2))} for two days with return, before toll, parking and taxes.` },
  { question: "Can a 26 seater go to Manali or Shimla?", answer: "Yes, on the main roads. For narrow hotel roads and high passes you may need local vehicles." },
  { question: "Is a 26 seater bus on rent the same as a Tempo Traveller?", answer: `Often yes. If you prefer a real mini bus body, tell us, because it is quoted separately from the ₹${RATE} per km rate.` },
  { question: "Is there a luxury 26 seater?", answer: "Cabins with wide recliners have fewer seats. For a large group, combine a luxury vehicle with a standard 26 seater." },
  { question: "Are toll and state taxes included?", answer: "No. Toll, parking and state tax are charged at actual cost, and GST is added." },
  { question: "Can I hire a 26 seater for one day in Delhi?", answer: "Yes. Local hire is usually based on 8 hours and 80 km, and the price is quoted for your programme." },
  { question: "How early should I book?", answer: "Reserve a 26 seater Tempo Traveller in Delhi two weeks ahead on normal dates, and three to four weeks ahead for holidays and long weekends." },
  { question: "How can I book?", answer: "Call or WhatsApp +91-9792-000-555 with date, route, number of people and bags. You get a written quote first." },
]
