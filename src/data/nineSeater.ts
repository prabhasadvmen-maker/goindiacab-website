import { p, h3, ol, table, type Block, type Section } from "@/src/data/enUsCluster/types"
import { TEMPO, inr } from "@/src/data/delhiCluster/rates"

// Content for /9-seater-tempo-traveller-in-delhi. Every fare is worked out from delhiCluster/rates.ts,
// so a change of rate there updates this page as well.
export const NINE = TEMPO[0]
const RATE = NINE.perKm
const ALLOWANCE = 500
const MIN_KM = 250

/** Return trip: billed km is the real distance or 250 km a day, whichever is more. */
const total = (km: number, days: number, rate = RATE) => Math.max(km, days * MIN_KM) * rate + days * ALLOWANCE
const trip = (place: string, km: number, days: number) => {
  const sum = total(km, days)
  return [place, String(days), `${Math.max(km, days * MIN_KM).toLocaleString("en-IN")} km`, inr(sum), inr(Math.round(sum / 8 / 10) * 10)]
}

const S = (heading: string, ...blocks: (string | Block)[]): Section => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})

export const nineQuick = {
  q: "What is the 9 seater Tempo Traveller price in Delhi?",
  a: `A 9 seater Tempo Traveller in Delhi costs **₹${RATE} per km** for outstation trips, with a minimum of ${MIN_KM} km a day, which makes **${inr(MIN_KM * RATE)} per day**. The driver allowance is ₹500 a day. Local hire for 8 hours and 80 km is **${NINE.local}**. Toll, parking, state tax and GST are extra.`,
}

/** Sample photo, best group size and use for each Tempo Traveller; the rates come from TEMPO. */
const CARD: Record<number, { photo: string; alt: string; group: string; use: string; top?: boolean }> = {
  9: { photo: "/tempo/grey-group-van-side-view-parked.jpg", alt: "Side view of a grey group van parked under trees, for a 9 seater Tempo Traveller booking in Delhi", group: "6 to 8 with luggage", use: "Families, airport trips" },
  12: { photo: "/tempo/beige-recliner-seats-cabin-blue-light.jpg", alt: "Beige reclining seats with armrests and blue ceiling light in a Tempo Traveller cabin, for a 12 seater booking", group: "9 to 11 with luggage", use: "Two families, short tours" },
  16: { photo: "/vehicles/force-urbania-group-van-crop.jpg", alt: "White group van at sunset, for a 16 seater Tempo Traveller booking", group: "12 to 15 people", use: "Office teams, temple tours" },
  20: { photo: "/tempo/tempo-traveller-pushback-seats-interior.jpg", alt: "Rows of pushback seats and a red aisle inside a Tempo Traveller, for a 20 seater booking", group: "16 to 18 people", use: "College groups, sightseeing" },
  22: { photo: "/hyderabad-photos/force-urbania-tourist-van-white-front-view.jpg", alt: "White tourist van in front of a pink building, for a 22 seater Tempo Traveller booking", group: "18 to 20 people", use: "Large family tours", top: true },
  26: { photo: "/guest-photos/force-urbania-tourist-van-front-view.jpg", alt: "Front view of a white tourist van, for a 26 seater Tempo Traveller booking", group: "22 to 24 people", use: "Societies and institutions" },
}

/** Cards in the vehicle list: every Tempo Traveller size with photo and rate. */
export const nineFleet = TEMPO.map((t) => ({ ...t, ...CARD[t.seats], day: inr(t.perKm * MIN_KM) }))

export const nineSections: Section[] = [
  S("9 seater Tempo Traveller rate list in Delhi",
    `Here is the complete rate card. The **Tempo Traveller 9 seater per km rate** is ₹${RATE} for a standard AC vehicle, and it is the same for a family, an office or a group of friends.`,
    table(["Item", "Rate", "What it means"], [
      ["Outstation, per km", `₹${RATE}`, "Counted from pickup until the vehicle is back"],
      ["Minimum per day", `${MIN_KM} km, or ${inr(MIN_KM * RATE)}`, "Applies on every calendar day of the trip"],
      ["Driver allowance", "₹500 per day", "Outstation trips"],
      ["Local Delhi, 8 hours / 80 km", NINE.local, "Sightseeing, meetings, family visits"],
      ["Extra hour or extra km, local", "Written in your quote", "Ask before the day begins"],
      ["Toll, parking, state tax", "At actual cost", "Keep the receipts"],
      ["GST", "Extra", "Unless your quote says it is included"],
    ], "Standard 9 seater. Luxury and Maharaja vehicles cost more."),
    "Holiday weeks can change availability and sometimes the price as well. The amount in your written quote is the one that counts, so please keep that message."),

  S("9 seater price for popular trips from Delhi",
    "Before asking for the **Tempo Traveller 9 seater price in Delhi**, most people want one number for the whole trip. This table multiplies the distance by the rate, applies the daily minimum and adds the driver's allowance. The last column shares the cost among eight travellers.",
    table(["Return trip from Delhi", "Days", "Billed distance", "9 seater fare", "Each of 8"], [
      trip("[Mathura and Vrindavan](/delhi-to-vrindavan-cab-service)", 360, 1),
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
    ], "Approximate distances. Toll, parking, state tax, GST and local sightseeing are not included."),
    "Look at Haridwar and Rishikesh. The two fares are equal, although one town is further away. Both trips fall within the two day minimum of 500 km, so a visit to Rishikesh costs you nothing more in distance."),

  S("Tempo Traveller rate list: 9 to 26 seater",
    "A 9 seater is right for some groups and too small for others. This list puts all six sizes side by side, so you can compare at a glance.",
    table(["Tempo Traveller", "Best group size", "Outstation", "Minimum per day", "Local, 8 hrs / 80 km"],
      TEMPO.map((t) => [t.seats === 9 ? "**9 seater**" : `[${t.seats} seater](${t.href})`, CARD[t.seats].group, `₹${t.perKm}/km`, inr(t.perKm * MIN_KM), t.local]),
      "Standard AC vehicles. Seats do not include the driver. Minimum per day is 250 km."),
    "Each step up costs only ₹2 more per kilometre. For a trip of 500 km that is ₹1,000 for the whole group. If you are in doubt between two sizes, the larger one is usually worth it.",
    "Ten people do not fit in a nine seater, not even for a short ride, because a commercial vehicle may carry only the number printed on its registration. For more than 26 people, see [bus rental in Delhi](/bus-rental-in-delhi)."),

  S("9 seater cab, taxi or Tempo Traveller: is it the same thing?",
    "In everyday speech, yes. Someone who asks for a **9 seater cab**, a **nine seater taxi**, a maxi cab or a small minibus normally wants one vehicle for nine people with a driver. In Delhi that vehicle is a Tempo Traveller with nine passenger seats.",
    table(["What people search", "What they get"], [
      ["9 seater cab or taxi", "9 seater Tempo Traveller with driver"],
      ["9 seater car on rent in Delhi", "The same vehicle; it is not offered for self drive here"],
      ["9 seater minibus or maxi cab", "The same vehicle"],
      ["Tata Winger 9 seater", "A different model, not on our regular list; ask us"],
    ]),
    "So if you are looking for a **9 seater taxi in Delhi**, you are on the right page. Tell us the number of people first, and the model after that."),

  S("9 seater or 12 seater: which one should you take?",
    "This is the question we hear most often. Count heads first, then bags, then days.",
    table(["Your group", "Our advice"], [
      ["6 or 7 people with big suitcases", "9 seater"],
      ["8 people for a day trip", "9 seater"],
      ["9 people without luggage", "9 seater"],
      ["9 people for a week in the hills", "12 seater"],
      ["10 or 11 people", "12 seater"],
      ["8 people coming home from abroad", "12 seater, because of the bags"],
    ]),
    `On the Jaipur trip, the 9 seater costs about ${inr(total(580, 2))} and the 12 seater about ${inr(total(580, 2, TEMPO[1].perKm))}. The difference of ${inr(total(580, 2, TEMPO[1].perKm) - total(580, 2))}, divided by nine, is less than the price of a coffee and a sandwich each. On the other hand, the shorter vehicle is easier to park and turns more easily in a hotel yard.`),

  S("Seating: how nine passengers sit",
    "A common layout has single seats on one side, a pair on the other, an aisle between them and a row at the back. Floor plans differ from vehicle to vehicle. When the arrangement matters to you, ask for a photo of the cabin that will actually come. Our blog explains [how many seats a Tempo Traveller has](/blog/tempo-traveller-seating-capacity) in every size.",
    table(["Passenger", "Best place"], [
      ["Elder with knee pain", "First row, near the door"],
      ["Someone who gets travel sick", "Front half, by a window"],
      ["Mother with a baby", "A pair, away from the door"],
      ["Tall passenger", "Aisle side"],
      ["Children", "Middle rows, where adults can see them"],
      ["Group leader", "Front, to talk to the driver"],
    ]),
    "With eight passengers, one seat is free for handbags, jackets and food. On long journeys that empty seat is worth more than people expect."),

  S("Luggage: will all the bags fit?",
    "Plan for about eight medium bags. Space depends on the seat layout: when the last row is placed far back, less room is left behind it. Some vehicles have a roof carrier as well.",
    ol("Count large suitcases, cabin bags and odd items separately.", "Prefer soft bags; they fill corners which hard cases cannot.", "Keep medicine, papers and chargers with you.", "Ask for a rain cover if anything travels on the roof.", "Tell us about a wheelchair, a pram or a musical instrument in advance."),
    "Nine people coming home from abroad with two big cases each will not fit. In that situation we suggest a [12 seater](/12-seater-tempo-traveller-in-delhi)."),

  S("What you find inside the vehicle",
    "These are the features usually found in a 9 seater. Equipment varies, so confirm the ones that matter to you.",
    ol("9 passengers and 1 driver", "Pushback seats", "Air conditioning", "AC vents above the seats", "Charging points", "Music system", "Reading lights", "Curtains", "Luggage space", "Icebox, in some vehicles", "First aid kit", "Professional driver"),
    table(["Feature", "Standard vehicle", "Ask before booking"], [
      ["Air conditioning", "Yes", "Separate vents above each seat"],
      ["Pushback seats", "Yes", "How far they recline"],
      ["Music system", "Usually", "Bluetooth or USB"],
      ["Charging points", "Often", "Number and type"],
      ["Curtains, reading lights", "Often", "If you travel at night"],
      ["Screen, icebox", "Sometimes", "Always"],
      ["First aid kit", "Yes", "Any medicine you need yourself"],
    ], "Features depend on the vehicle that is assigned to you."),
    "On steep climbs the driver may switch the cooling off for a while. This protects the engine and is normal in the mountains."),

  S("Standard, luxury or Maharaja 9 seater",
    "The word 9 seater describes the number of seats, not their quality. Three levels are common.",
    table(["Type", "Seats", "Good for"], [
      ["Standard", "Pushback, fabric or leatherette", "Day trips, temple tours, airport runs"],
      ["[Luxury](/delhi/luxury-tempo-traveller-on-rent)", "Softer seats, better cabin", "Several days on the road"],
      ["[Maharaja](/delhi/maharaja-tempo-traveller-on-rent)", "Wide single chairs with armrests", "Elders, VIP guests, long journeys"],
    ]),
    `The rate of ₹${RATE} is for the standard vehicle. A **9 seater Maharaja Tempo Traveller in Delhi** is quoted separately, since only a few are available and each one is fitted differently.`),

  S("9 seater airport taxi: Delhi Airport pickup and drop",
    "A **9 seater airport taxi** makes sense when a large family lands together. Everyone leaves in the same vehicle, nobody waits for another vehicle, and the driver has one address to find.",
    ol("Send the flight number, not only the time.", "Mention the terminal: T1, T2 or T3.", "Count trolleys, not just people.", "Choose one person who will answer the phone after landing.", "Walk to the pickup point together once all the bags have arrived."),
    "A Tempo Traveller cannot wait at the kerb. It stands in the parking area, and the driver guides you there by phone. Parking is charged at the airport's rate. For a departure, plan to reach the terminal three hours before an international flight and two hours before a domestic one."),

  S("Local hire: one day in Delhi with nine people",
    `The local package covers 8 hours and 80 km for ${NINE.local}. That is enough for a full day of sightseeing within the city.`,
    table(["Time", "Stop"], [
      ["9.00 am", "Pickup from hotel or home"],
      ["9.45 am", "Qutub Minar"],
      ["11.30 am", "Lotus Temple"],
      ["1.00 pm", "Lunch"],
      ["2.15 pm", "Humayun's Tomb"],
      ["4.00 pm", "India Gate and Kartavya Path"],
      ["5.00 pm", "Drop"],
    ], "A sample day. The Lotus Temple and some monuments close on Mondays."),
    "For Chandni Chowk, use a cycle rickshaw or the metro. Large vehicles face entry limits and there is almost nowhere to park. The meter of hours starts at the reporting time, so be ready when the driver arrives."),

  S("Delhi to Manali by 9 seater Tempo Traveller",
    `The **Delhi to Manali 9 seater Tempo Traveller price** for five days is about ${inr(total(1120, 5))}. The road distance is less than the five day minimum of 1,250 km, so the minimum decides the bill. Sightseeing up to that limit is already paid for.`,
    table(["Day", "Plan"], [
      ["1", "Delhi to Manali, with an early start or a night halt on the way"],
      ["2", "Hadimba Temple, Old Manali, Mall Road"],
      ["3", "Solang Valley or Atal Tunnel, as local rules allow"],
      ["4", "Rest, Naggar or Kullu"],
      ["5", "Return to Delhi"],
    ]),
    "In the hills, some places may be visited only by local taxi or with a permit. That cost is separate. In winter, snow can close the upper road at short notice, so keep one flexible day before your train or flight."),

  S("Delhi to Rishikesh and Haridwar by 9 seater",
    `A **9 seater Tempo Traveller from Delhi to Rishikesh** costs about ${inr(total(500, 2))} for two days. You can attend the evening aarti in Haridwar on the first day and cross the river at Rishikesh on the second.`,
    "Vehicles of this size stop at the public parking areas. From there you walk or take an e-rickshaw to the ghats. On festival dates and during the Kanwar Yatra, the police close several roads, and the last two kilometres can take longer than the first fifty.",
    "Going on to the Char Dham needs another kind of planning, with registration, permits and spare days. Our [Char Dham Tempo Traveller](/char-dham-yatra-tempo-traveller) page explains it."),

  S("Delhi to Agra and Jaipur by 9 seater",
    `Agra in one day comes to about ${inr(total(470, 1))}. Shared by eight, that is ${inr(Math.round(total(470, 1) / 8 / 10) * 10)} each before toll. Leave at five in the morning and go to the Taj Mahal first. It is closed on Fridays.`,
    `Jaipur needs two days and costs about ${inr(total(580, 2))}. The vehicle stays outside the lanes of the old city, and you walk to Hawa Mahal. For Amber Fort, change to a local jeep at the foot of the hill.`,
    `Both cities together make the [Golden Triangle](/golden-triangle-taxi). Four days are billed as at least 1,000 km, or ${inr(total(1000, 4))} with the driver's allowance.`),

  S("Pilgrim groups: Vrindavan, Khatu Shyam and Amritsar",
    "Families often travel with three generations, and a single vehicle keeps grandmother, the food basket and the grandchildren in one place.",
    table(["Place", "Useful to know"], [
      ["Vrindavan and Mathura", "Temples close around midday; go early or after four"],
      ["Khatu Shyam", "Avoid Ekadashi weekends unless you go for the crowd"],
      ["Amritsar", "Reach the border ceremony well before sunset"],
      ["Haridwar", "Park first, then walk to Har Ki Pauri"],
    ]),
    "Read more in our [Delhi to Khatu Shyam road trip guide](/blog/delhi-to-khatu-shyam-road-trip-by-cab). Darshan time cannot be promised by anyone, therefore do not plan a tight return."),

  S("Office teams and small delegations",
    "Nine seats suit a project team, visiting clients or a training batch. People can talk on the way, and one bill is easier to pass than three.",
    ol("Give the company name and GSTIN at the time of booking.", "Send a schedule with addresses and contact persons.", "Say clearly whether the vehicle waits or returns later.", "Ask for extra hours to be approved by one named person."),
    "For Gurgaon and Noida, state the exact office gate. Entry between states can carry a tax, and it should be shown in the quote. See also [Tempo Traveller for corporate trips](/delhi/tempo-traveller-for-corporate-trips)."),

  S("Family holidays with children and elders",
    "Small children need a stop every two hours. Elders need a clean washroom, a proper step and a seat that does not shake. These wishes agree quite well, if you plan stops for both.",
    "Pack one bag that stays inside: water, biscuits, wet wipes, a sheet, tablets and a light shawl. The air conditioning feels colder in the first row. Bring your own child seat if you use one, and ask us beforehand whether it can be fixed.",
    "For the first night, choose a hotel with parking for a large vehicle. Many hill hotels do not have it, and you find out in the dark. More ideas are on our [family trip](/delhi/tempo-traveller-for-family-trips) page."),

  S("One way or return?",
    "A Tempo Traveller that drops you in Manali must come back to Delhi. So a one-way fare is less than a return, but seldom half of it. When you stay for two or three days, keeping the vehicle is often the better value, because you also have it for sightseeing.",
    table(["Your plan", "Better choice"], [
      ["Drop at a hotel, flight home", "One way, ask for a price"],
      ["Two or three days, with sightseeing", "Return, vehicle stays"],
      ["A week in one place", "Two one-way trips, compare both"],
      ["Airport or station only", "Transfer price"],
    ])),

  S("How your bill is worked out: two examples",
    h3("Example 1: Jaipur, 2 days, 580 km"),
    table(["Step", "Amount"], [
      [`580 km × ₹${RATE}`, inr(580 * RATE)],
      ["Driver, 2 days × ₹500", inr(1000)],
      ["Before toll, tax and parking", inr(total(580, 2))],
    ]),
    h3("Example 2: Haridwar, 2 days, 460 km"),
    table(["Step", "Amount"], [
      [`500 km minimum × ₹${RATE}`, inr(500 * RATE)],
      ["Driver, 2 days × ₹500", inr(1000)],
      ["Before toll, tax and parking", inr(total(460, 2))],
    ], "The trip is shorter than 500 km, so the minimum applies."),
    "A day counts from midnight to midnight. If you leave Delhi at ten at night, that evening may be billed as a full day. Starting at four in the morning instead can save you the minimum for one day."),

  S("When to book, and when prices rise",
    table(["Period", "Demand", "Book ahead"], [
      ["January and February", "Medium, fog in the morning", "4 to 5 days"],
      ["March, Holi", "High", "10 days"],
      ["May and June", "Very high for the hills", "2 to 3 weeks"],
      ["July to September", "Lower, rain", "3 to 4 days"],
      ["October and November", "Very high, festivals", "2 to 3 weeks"],
      ["Christmas and New Year", "The highest", "3 weeks or more"],
    ], "Our suggestion, based on usual travel seasons."),
    "Nine seaters are fewer than 12 seaters. If none is free on your date, we may offer you a 12 seater. Ask for both prices; the difference is only ₹2 per kilometre."),

  S("Pickup points across Delhi NCR",
    "We pick you up from home, a hotel, a station or the airport. A Tempo Traveller is longer and taller than a car, so the exact spot needs a little thought.",
    table(["Area", "Good to know"], [
      ["Dwarka, Janakpuri, Rohini", "Society gates may have a height bar; meet outside"],
      ["Karol Bagh, Paharganj", "Lanes are narrow; walk to the main road"],
      ["South Delhi colonies", "Night gates close; tell the guard beforehand"],
      ["New Delhi and Nizamuddin stations", "Name the exit side and the coach number"],
      ["Gurgaon, Noida, Ghaziabad, Faridabad", "Border traffic and state tax; start early"],
    ]),
    "Two pickups are usually possible when they lie in the same direction. Four pickups in four corners of the city will cost you an hour and a half before the journey has even begun. Ask the relatives to gather in one place, serve them tea and leave on time."),

  S("Mistakes that make a 9 seater trip expensive",
    ol(
      "**Counting eight and arriving as eleven.** The vehicle cannot take the extra two, and a larger vehicle at the last minute is hard to find.",
      "**Comparing only the rate per km.** A lower rate with a 300 km minimum can be dearer than ₹24 with 250 km.",
      "**Leaving late in the evening.** You may pay a full day for two hours of driving.",
      "**Hiding a stop.** Tell us about the temple on the way now, not at the toll plaza.",
      "**Forgetting the return traffic.** On Sunday evening every road into Delhi is slow.",
      "**Paying without a written quote.** Memory is a poor receipt."
    ),
    `Take the second point with numbers. For a two day trip of 480 km, a rate of ₹22 with a 300 km daily minimum gives 600 km and ${inr(600 * 22)}. Our ₹${RATE} with a ${MIN_KM} km minimum gives 500 km and ${inr(500 * RATE)}. The cheaper looking rate is the dearer trip.`),

  S("Safety on the road",
    "Do not ask one driver to cover Delhi to Manali and start back the same night. Fatigue is a bigger danger than any road. Eight to ten hours at the wheel is a full day.",
    ol("Wear the seat belt wherever one is fitted.", "Nobody stands while the vehicle is moving.", "Keep the aisle free of bags.", "Avoid mountain roads after dark.", "In fog, let the driver slow down or stop.", "For an emergency, dial 112.")),

  S("How to book a 9 seater cab in Delhi",
    ol("Send the date, pickup address and destination.", "Add the number of adults, children and bags.", "Tell us the number of days and the places you want to see.", "Receive a written fare with rate, minimum, allowance and extras.", "Confirm with the advance mentioned in your quote.", "Get the driver's name, phone number and vehicle number before you travel."),
    p("A message you can copy: \"9 seater, Dwarka to Rishikesh, 16 to 17 January, 8 people, 7 bags, evening aarti in Haridwar on the way.\""),
    "Before paying, check that the quote mentions nine passenger seats, air conditioning, the daily minimum and the cancellation terms. A price without these four points is only half a price."),
]

export const nineFaqs = [
  { question: "What is the 9 seater Tempo Traveller price per km in Delhi?", answer: `₹${RATE} per km for a standard AC vehicle, with a minimum of ${MIN_KM} km a day and a driver allowance of ₹500 a day. Toll, parking, state tax and GST are extra.` },
  { question: "What is the rent of a 9 seater Tempo Traveller for one day?", answer: `Local hire for 8 hours and 80 km is ${NINE.local}. An outstation day costs at least ${inr(MIN_KM * RATE + ALLOWANCE)}: ${inr(MIN_KM * RATE)} for 250 km and ₹500 for the driver.` },
  { question: "Is there a 9 seater cab or car in Delhi?", answer: "Yes. The vehicle used for nine passengers is the 9 seater Tempo Traveller, which comes with a driver." },
  { question: "How many people can sit in a 9 seater?", answer: "Nine passengers and the driver. Children need a seat too, so count them." },
  { question: "How many bags fit in a 9 seater Tempo Traveller?", answer: "About eight medium bags. Large suitcases reduce that number, so tell us the exact count." },
  { question: "What is the Delhi to Manali 9 seater Tempo Traveller price?", answer: `About ${inr(total(1120, 5))} for five days, including the driver allowance. Toll, parking, taxes and local permits are extra.` },
  { question: "How much is a 9 seater from Delhi to Rishikesh?", answer: `Around ${inr(total(500, 2))} for a two day return trip, before toll, parking and taxes.` },
  { question: "How much is a 9 seater from Delhi to Agra?", answer: `About ${inr(total(470, 1))} for a same day return trip, before toll, parking and taxes.` },
  { question: "Can I book a 9 seater airport taxi?", answer: "Yes, for all terminals of Delhi Airport. Send the flight number, terminal, number of people and number of bags." },
  { question: "Can I rent a 9 seater without a driver?", answer: "No. Our Tempo Travellers are hired with a driver." },
  { question: "What are the rates of the other Tempo Travellers?", answer: `Outstation per km: ${TEMPO.slice(1).map((v) => `${v.seats} seater ₹${v.perKm}`).join(", ")}. The minimum is ${MIN_KM} km a day for every size.` },
  { question: "Do you have a Tata Winger 9 seater on rent?", answer: "It is not on our regular vehicle list. Ask for your date, or take the 9 seater Tempo Traveller, which serves the same group size." },
  { question: "Is the vehicle air conditioned?", answer: "Yes. The driver may switch the cooling off for a short time on steep hill roads." },
  { question: "What if we are ten people?", answer: `Book the 12 seater at ₹${TEMPO[1].perKm} per km. Carrying more passengers than the registered number is not allowed.` },
  { question: "How do I book a 9 seater taxi in Delhi?", answer: "Call or WhatsApp +91-9792-000-555 with date, route, people and bags. You receive a written fare before you confirm." },
]
