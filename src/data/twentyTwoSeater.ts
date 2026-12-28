import { p, h3, ol, table, type Block, type Section } from "@/src/data/enUsCluster/types"
import { TEMPO, inr } from "@/src/data/delhiCluster/rates"

// Content for /22-seater-tempo-traveller-in-delhi. Fares are worked out from delhiCluster/rates.ts.
export const TWENTYTWO = TEMPO[4]
const RATE = TWENTYTWO.perKm
const ALLOWANCE = 500
const MIN_KM = 250
const GROUP = 19

/** Return trip: the real distance or 250 km a day, whichever is more, plus the driver's allowance. */
const total = (km: number, days: number, rate = RATE) => Math.max(km, days * MIN_KM) * rate + days * ALLOWANCE
const each = (sum: number, n = GROUP) => inr(Math.round(sum / n / 10) * 10)
const trip = (place: string, km: number, days: number) => [
  place, days === 1 ? "Same day" : `${days} days`, `${Math.max(km, days * MIN_KM).toLocaleString("en-IN")} km`, inr(total(km, days)), each(total(km, days)),
]

const S = (heading: string, ...blocks: (string | Block)[]): Section => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})

export const twentyTwoTicket = [
  { k: "Per km", v: `₹${RATE}` },
  { k: "One outstation day", v: inr(MIN_KM * RATE) },
  { k: "Driver, per day", v: "₹500" },
  { k: "Delhi to Agra and back", v: inr(total(470, 1)) },
]

export const twentyTwoQuick = `The **22 seater Tempo Traveller price** in Delhi is ₹${RATE} per km for a standard AC vehicle with driver and fuel. Each outstation day is billed with at least ${MIN_KM} km, which is ${inr(MIN_KM * RATE)}, plus ₹500 for the driver. Local hire within Delhi is priced on request. Toll, parking, state tax and GST are extra.`

export const twentyTwoSections: Section[] = [
  S("Tempo Traveller 22 seater rent per km",
    `The **Tempo Traveller 22 seater per km rate** is ₹${RATE}. It is a rate for the whole vehicle, so every additional passenger makes the journey cheaper for the others.`,
    table(["Passengers", "Share per km", "Share for a 250 km day with driver"],
      [16, 18, 20, 22].map((n) => [String(n), `₹${(RATE / n).toFixed(2)}`, inr(Math.round((MIN_KM * RATE + ALLOWANCE) / n))]),
      "Toll, parking, state tax and GST are not included."),
    "Fuel and driver are part of the hire. The kilometre count starts at your pickup and stops when the vehicle is back in Delhi. If you want to follow it yourself, write down the odometer reading each morning and evening."),

  S("22 seater Tempo Traveller price for tours from Delhi",
    "Below is the fare for the complete vehicle, there and back. The driver's allowance and the daily minimum are already in it. The last column divides it by nineteen.",
    table(["Destination", "Duration", "Billed km", "Fare", "Each of 19"], [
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
    "The table is a guide for planning. Your written quote is the price that counts, because dates, detours and waiting time can change the sum."),

  S("22 seater bus on rent: which vehicle will come?",
    "If you ask for a **22 seater bus on rent** in Delhi, different companies think of different vehicles. Clear this up on the first call.",
    table(["Vehicle", "In short"], [
      ["Tempo Traveller, 22 seats", `Our regular choice, ₹${RATE} per km`],
      ["Swaraj Mazda, 22 seats", "A real small bus, higher and wider; ask for your date"],
      ["Coaster, 22 seats", "Imported tourist bus, few in number, separate quote"],
      ["22 seater van", "Everyday name for the Tempo Traveller"],
      ["Large coach", "For 27 people and more, see [bus rental in Delhi](/bus-rental-in-delhi)"],
    ]),
    "A small bus offers more headroom and more space for bags. The Tempo Traveller is easier to park and costs less. For a day in Agra choose the Tempo Traveller. For twenty two people with suitcases on a week long tour, ask for both prices."),

  S("Force Traveller 22 seater price: rent, not purchase",
    "Some readers come here to learn the **Force Traveller 22 seater price** on the road. We are a rental company, so we cannot sell you one. A Force Motors dealer will give you the price for your state, including registration and insurance.",
    ol("Buy if the vehicle will earn money on most days of the year.", "Rent if you need it for a few tours.", "Before buying, add driver, insurance, permit, tyres and parking to the monthly instalment.", "Before renting, ask only for the total with taxes."),
    `To compare: four tours of three days and 750 km each cost ${inr(4 * total(750, 3))} on rent in a year, and the vehicle stands in somebody else's parking place for the rest of the time.`),

  S("Seats and comfort for twenty two people",
    "A 22 seater uses its length well. That also means that the rows are closer together than in a 12 or 16 seater. For a day trip nobody notices. For Manali, everybody does.",
    table(["Seat", "Give it to"], [
      ["First two rows", "Elders, pregnant women, anyone with travel sickness"],
      ["Aisle seats", "Long legs"],
      ["Window seats in the middle", "Children, with a parent beside them"],
      ["Last row", "Young people with strong backs"],
      ["Seat beside the driver, if allowed", "The person who knows the way and stays awake"],
    ]),
    "Rotate after each long stop. It is fair, and people get to know each other. If you are still choosing, read [which Tempo Traveller size fits your group](/blog/tempo-traveller-seating-capacity)."),

  S("What is on board",
    "A 22 seater usually offers these features. Some depend on the variant, so have your favourites confirmed in the quote.",
    ol("22 passengers and 1 driver", "Full air conditioning", "AC vents at the seats", "Pushback seats", "Mobile charging points", "Reading lights", "Music system", "LED ambient lighting", "LED TV, in some variants", "Sliding curtains", "Icebox", "Luggage space"),
    "In hot weather, ask the driver to start the cooling ten minutes before the group gets in. On steep climbs it may be off for a while, since the engine needs its strength for the road."),

  S("20, 22 or 26 seats: how to decide",
    table(["People", "With hand luggage", "With suitcases"], [
      ["15 to 17", "[20 seater](/20-seater-tempo-traveller-in-delhi)", "20 seater"],
      ["18 to 20", "20 or 22 seater", "22 seater"],
      ["21 to 22", "22 seater", "[26 seater](/26-seater-tempo-traveller-in-delhi)"],
      ["23 to 26", "26 seater", "[Bus](/bus-rental-in-delhi)"],
    ]),
    `The steps between the sizes are small: ₹${TEMPO[3].perKm}, ₹${RATE} and ₹${TEMPO[5].perKm} per km. On a trip of 600 km, moving one size up costs ${inr(600 * 2)} for the whole group. That is cheaper than twenty two people with their bags on their knees.`,
    "More passengers than registered seats are not allowed, even for the last few kilometres. Police checks happen, and insurance questions are worse."),

  S("22 seater hire within Delhi",
    "Local days are priced on request for this size, because parking, entry times and route make a real difference. The usual package is 8 hours and 80 km. Tell us your programme, and you receive one figure for the day.",
    table(["Programme", "Remember"], [
      ["Sightseeing with guests", "Three places are enough"],
      ["Conference shuttle", "Give the first and last trip time"],
      ["Temple visit with a society", "Akshardham is closed on Mondays"],
      ["Shopping trip", "Large vehicles cannot wait at the market"],
      ["School event", "Send the gate and the bell time"],
    ]),
    "Heavy and long vehicles face restrictions on some roads and at certain hours. Leave the choice of route to the driver, and give a time, not a shortcut."),

  S("Airport pickup for groups of up to 22",
    "International groups arrive tired, with many bags and one question: where is our driver? Give them the answer before they board.",
    ol("Send us the flight number, terminal and number of guests.", "Tell us the name that should be on the welcome board.", "Share the driver's phone number with the tour leader.", "Collect all bags before calling the vehicle.", "Count people and cases at the door of the vehicle."),
    "The space for luggage is the limit, not the seats. Up to fifteen guests with one case each is realistic. For more, book a second vehicle for bags or a coach. The vehicle waits in the parking area and comes when the group is complete."),

  S("Guests from abroad: a good first impression",
    "Many of our groups visit India for the first time. They remember the first hour better than the third monument.",
    table(["Small thing", "Large effect"], [
      ["A bouquet or a garland", "The first photo of the trip"],
      ["Cold water", "Welcome after a long flight"],
      ["A short word about traffic", "Fewer worried faces"],
      ["A coach or van with air conditioning", "Time to rest on the way"],
      ["The plan for tomorrow, on paper", "Everybody sleeps better"],
    ]),
    "Tell us what your guests expect. Larger groups often travel by coach, smaller ones by Tempo Traveller. Our [Golden Triangle](/golden-triangle-taxi) page shows a classic first route."),

  S("Delhi to Agra in one day",
    `Agra is the most common day trip for this size. The fare is ${inr(total(470, 1))}, or ${each(total(470, 1))} for each of nineteen people, before toll and tickets.`,
    table(["Time", "Stage"], [
      ["5.00 am", "Departure from Delhi"],
      ["7.00 am", "Tea on the expressway"],
      ["9.00 am", "Taj Mahal, closed on Fridays"],
      ["12.30 pm", "Lunch"],
      ["2.00 pm", "Agra Fort"],
      ["4.00 pm", "Start back"],
      ["8.00 pm", "Delhi, depending on traffic"],
    ], "A sample plan."),
    "Buy tickets online for all in one order. The last part of the way to the Taj is done by battery vehicle or on foot. With a large group, allow twenty minutes for it."),

  S("Rajasthan with 22 seats",
    `Jaipur for a weekend costs ${inr(total(580, 2))}. The Golden Triangle with four days comes to ${inr(total(1000, 4))}, and a week of 1,750 km through Rajasthan to ${inr(total(1750, 7))}.`,
    "Distances in Rajasthan are long and the roads are mostly good. Two nights in each city are better than one, because a group of this size needs an hour just to pack. For the forts, take local jeeps. The vehicle waits below and the driver has time for lunch."),

  S("Hill trips: Shimla, Manali, Nainital, Mussoorie",
    `The fares are ${inr(total(720, 3))} for Shimla in three days, ${inr(total(1120, 5))} for Manali in five, ${inr(total(640, 3))} for Nainital and ${inr(total(600, 3))} for Mussoorie, both in three days.`,
    ol("Ask the hotel if a long vehicle can turn in front of the gate.", "Carry a small bag for the first night, in case the big ones come later.", "Travel by day; fog and rain make bends longer.", "Expect to change to local taxis for high points and passes.", "Keep half a day free for landslides or snow."),
    "With twenty two people, someone is always slower. Start with the slowest person in mind. The mountains will wait."),

  S("Haridwar and Rishikesh with a community group",
    `Both towns cost ${inr(total(500, 2))} for two days. Religious groups like to take part in the evening aarti in Haridwar and to stay in an ashram in Rishikesh.`,
    "Book the ashram for the whole group well in advance, and ask when the gate closes. Many close at nine or ten. Vehicles stay outside in the parking area, therefore let everyone carry a small bag only. In the Kanwar season and on bathing days, choose another week if you can."),

  S("Pilgrimages: from Vrindavan to Amritsar",
    table(["Journey", "Fare", "One good tip"], [
      ["Vrindavan and Mathura, 1 day", inr(total(360, 1)), "Be there before ten, temples pause at noon"],
      ["Khatu Shyam, 2 days", inr(total(600, 2)), "Avoid Ekadashi if elders are with you"],
      ["Amritsar, 3 days", inr(total(940, 3)), "Visit the Golden Temple early and late"],
    ], "Vehicle fare with driver, before toll, parking and taxes."),
    "Planning the Char Dham? Vehicle size matters there, and smaller groups have it easier. Read the [Char Dham Tempo Traveller page](/char-dham-yatra-tempo-traveller) first."),

  S("Friends and college groups",
    "Twenty friends in one vehicle need little: music, snacks and a plan that begins after breakfast. Still, two or three rules keep friendships alive.",
    ol("Pay before you travel. Money is easier to collect from people who still want to come.", "Agree on the playlist or on headphones.", "One person per day is responsible for the time.", "No alcohol in the vehicle.", "Leave no rubbish behind, neither in the cabin nor at the viewpoint."),
    `A weekend in Rishikesh costs about ${each(total(500, 2), 20)} for each of twenty people, plus toll and taxes. A film with popcorn is hardly cheaper, and it lasts only three hours.`),

  S("Family reunions and birthdays on the road",
    "Cousins from three cities, one grandmother, four children in fancy shoes: a reunion is a logistic masterpiece. A 22 seater keeps the pieces together.",
    table(["Task", "When"], [
      ["Fix date and destination", "One month before"],
      ["Collect names and money", "Three weeks before"],
      ["Book vehicle and rooms", "Three weeks before"],
      ["Send the seating list", "Two days before"],
      ["Pack food and medicine", "The evening before"],
      ["Take the group photo", "Before departure, while clothes are clean"],
    ]),
    "Children need a seat each and a stop every two hours. More hints are in our guide to [family trips by Tempo Traveller](/delhi/tempo-traveller-for-family-trips)."),

  S("Company outings and staff travel",
    "For a team of twenty, one vehicle costs less than five taxis, and nobody can claim to have been stuck in traffic.",
    table(["Question from accounts", "Our answer"], [
      ["Is there a GST invoice?", "Yes, send the GSTIN when booking"],
      ["Who confirms extra hours?", "One person named by you"],
      ["Are toll and parking documented?", "Ask for the receipts"],
      ["Can we book every month?", "Yes, with a separate monthly offer"],
    ]),
    "Give each stop with its exact address and contact. Further ideas: [Tempo Traveller for corporate trips](/delhi/tempo-traveller-for-corporate-trips)."),

  S("School trips: checklist for teachers",
    ol("Written consent from the parents.", "A list with names, blood groups and phone numbers.", "At least two adults, one of them near the door.", "Vehicle papers and driver's licence, seen before departure.", "First aid kit and drinking water.", "Head count before every start.", "Return before dark for younger classes."),
    "A 22 seater holds about twenty students and two teachers. If you have two classes, a [bus](/bus-rental-in-delhi) is the better solution. Do not divide one class into two vehicles without a teacher in each."),

  S("Luggage: the honest answer",
    "With all seats occupied, there is room for small bags, not for twenty two suitcases. This sentence saves more trouble than any other on this page.",
    table(["Trip", "Allowance that works"], [
      ["Day trip", "One small backpack each"],
      ["Weekend", "One soft bag each"],
      ["A week, 18 people", "One medium bag each, some on the roof"],
      ["A week, 22 people", "Choose a bigger vehicle"],
    ]),
    "If the vehicle has a roof carrier, ask for a cover and ropes. Mark every bag with a name and phone number."),

  S("Price example, step by step",
    h3("Nainital, 3 days, 19 people"),
    table(["Step", "Calculation", "Result"], [
      ["Real distance", "Delhi, Nainital, Delhi", "640 km"],
      ["Minimum", `3 × ${MIN_KM} km`, "750 km"],
      ["Billed", "The higher of the two", "750 km"],
      ["Kilometres", `750 × ₹${RATE}`, inr(750 * RATE)],
      ["Driver", "3 × ₹500", inr(1500)],
      ["Vehicle fare", "Sum", inr(total(640, 3))],
      ["Per person", "Divided by 19", each(total(640, 3))],
    ], "Add toll, parking, state tax and GST."),
    "The difference of 110 km between the real and the billed distance belongs to you. Use it for the lakes around Nainital instead of leaving it on the table."),

  S("What can make the final bill higher?",
    table(["Reason", "How to avoid it"], [
      ["Departure late at night", "Start in the early morning; days count by the calendar"],
      ["Detours that were not mentioned", "Send all stops in advance"],
      ["Extra hours on a local day", "Fix the end time"],
      ["Another state on the route", "Ask for the state tax first"],
      ["Parking at busy places", "Drop off, and call the driver later"],
    ]),
    "A cheap offer without these points is not cheap, it is incomplete. Ask each company for the total with everything, and compare only then."),

  S("One 22 seater or two smaller vehicles?",
    "The **22 seater traveller price** looks high until you compare it with two vehicles. Here is a two day trip of 500 km for twenty people.",
    table(["Choice", "Fare with driver allowance", "Good for"], [
      ["One 22 seater", inr(total(500, 2)), "Groups that want to stay together"],
      ["Two 12 seaters", inr(2 * total(500, 2, TEMPO[1].perKm)), "Much luggage, or two different programmes"],
    ], "Before toll, parking, state tax and GST."),
    `One vehicle saves ${inr(2 * total(500, 2, TEMPO[1].perKm) - total(500, 2))} here. You also pay toll and parking once. Two vehicles make sense if half of the group wants to return earlier, or if narrow hill roads are on the route.`),

  S("Questions to ask before a 22 seater bus rental",
    "Whether you choose us or somebody else for a **22 seater bus rental**, these questions show quickly how serious an offer is.",
    ol(
      "How many passenger seats are written in the registration certificate?",
      "Can I see photos of this vehicle, inside and outside?",
      "Is the permit valid for all states on my route?",
      "What do I pay if we drive more than planned?",
      "What happens if the vehicle breaks down on the way?",
      "How much do I get back if I cancel?"
    ),
    "Ask for the answers in writing. A good company needs five minutes for them. A bad one changes the subject."),

  S("Best time to travel and to book",
    "October to March is comfortable almost everywhere in the north, although fog can delay mornings in December and January. April to June is the time for the hills. From July to September it rains, prices are friendlier and mountain roads are less reliable.",
    table(["Travel date", "Contact us"], [
      ["Summer holidays", "4 weeks before"],
      ["Dussehra, Diwali", "3 to 4 weeks before"],
      ["Christmas, New Year", "4 weeks before"],
      ["Holi, long weekends", "2 weeks before"],
      ["Quiet weeks", "5 to 7 days before"],
    ], "Our suggestion, based on usual travel seasons."),
    "There are fewer vehicles with 22 seats than with 12. Flexible groups should give us two possible dates."),

  S("Pickup places in Delhi NCR",
    "We start from Delhi, Gurgaon, Noida, Ghaziabad and Faridabad. A vehicle of this length needs a wide street. Metro stations, society main gates and hotel forecourts work well. Lanes in Paharganj, Karol Bagh and Old Delhi do not.",
    "If several pickups are necessary, put them in one line towards the destination. Two are fine, three are possible, and with the fourth the first passengers begin to regret getting up early."),

  S("Safety for a full vehicle",
    ol("Everyone sits while the vehicle is moving.", "Belts are worn where they are fitted.", "Emergency exit and aisle stay clear.", "One driver drives eight to ten hours a day at most.", "No overtaking wishes from the back row.", "In case of an accident or illness, call 112."),
    "A heavy vehicle brakes later and turns more slowly. Give the driver time, and you will get there."),

  S("Other Tempo Travellers with their rates",
    table(["Size", "Outstation", "Local, 8 hrs / 80 km", "A 500 km trip"],
      TEMPO.map((t) => [t.seats === 22 ? "**22 seater**" : `[${t.seats} seater](${t.href})`, `₹${t.perKm}/km`, t.local, inr(500 * t.perKm)]),
      "Standard AC vehicles. Driver allowance, toll, parking and taxes are extra."),
    "Would you like more comfort instead of more seats? Then see the [luxury](/delhi/luxury-tempo-traveller-on-rent) and [Maharaja](/delhi/maharaja-tempo-traveller-on-rent) cabins, which are made for smaller groups."),

  S("How to book a 22 seater Tempo Traveller in Delhi",
    ol("Send date, pickup point and destination.", "Tell us the number of adults, children and bags.", "Mention all stops and the number of days.", "Say if you prefer a Tempo Traveller or a small bus.", "Check the quote for rate, minimum, driver, taxes and cancellation.", "Confirm, and save the driver's number."),
    p("Message to copy: \"22 seater, Gurgaon to Jaipur, 6 to 7 February, 19 people, 19 small bags, hotel near Amber Road.\""),
    "If your number of guests changes, tell us at once. Up to a certain point we can change the size of the vehicle, and later we can only wish you luck."),
]

export const twentyTwoFaqs = [
  { question: "What is the 22 seater Tempo Traveller price in Delhi?", answer: `₹${RATE} per km for a standard AC vehicle, with a minimum of ${MIN_KM} km a day and ₹500 a day for the driver.` },
  { question: "What is the 22 seater rent for one day?", answer: `At least ${inr(MIN_KM * RATE + ALLOWANCE)} for an outstation day with driver allowance. Local days in Delhi are quoted according to your programme.` },
  { question: "Can I get a 22 seater bus on rent?", answer: `Yes. The usual vehicle is the 22 seater Tempo Traveller at ₹${RATE} per km. For a Swaraj Mazda or Coaster, ask for a separate quote.` },
  { question: "What is the Force Traveller 22 seater on-road price?", answer: "We rent vehicles and do not sell them. A Force Motors dealer can give you the current price for your state." },
  { question: "How many people can sit in a 22 seater?", answer: "Twenty two passengers and the driver. With suitcases, 18 to 20 people travel better." },
  { question: "How much is a 22 seater from Delhi to Agra?", answer: `About ${inr(total(470, 1))} for a same day return trip, before toll, parking and taxes.` },
  { question: "How much is a 22 seater from Delhi to Jaipur?", answer: `About ${inr(total(580, 2))} for two days with return, before toll, parking and taxes.` },
  { question: "How much is a 22 seater from Delhi to Manali?", answer: `About ${inr(total(1120, 5))} for five days with return, before toll, parking and taxes.` },
  { question: "Is the 22 seater Tempo Traveller air conditioned?", answer: "Yes. The cooling may be switched off for a short time on steep hill roads." },
  { question: "Does it have pushback seats and charging points?", answer: "Pushback seats are usual, and charging points are common. Have both confirmed for your vehicle." },
  { question: "Is the driver included?", answer: "Yes. The hire includes driver and fuel. The driver allowance of ₹500 a day is added on outstation trips." },
  { question: "Can a 22 seater be booked for airport transfers?", answer: "Yes, for all terminals of Delhi Airport. Send the flight number, the number of guests and the number of bags." },
  { question: "Are toll, parking and state tax included?", answer: "No. They are charged at actual cost. GST is extra unless your quote includes it." },
  { question: "What if we are more than 22 people?", answer: `Take the 26 seater at ₹${TEMPO[5].perKm} per km, or a bus for larger groups.` },
  { question: "How do I book?", answer: "Call or WhatsApp +91-9792-000-555 with date, route, people and bags. You receive a written quote before you confirm." },
]
