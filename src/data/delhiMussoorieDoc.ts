// Delhi → Mussoorie for 2027: freshly written copy with vehicle and price lists; the fare table comes from the generated doc.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiMussoorieDoc(base: RouteDocContent): RouteDocContent {
  return {
    ...base,
    h1: "Delhi to Mussoorie Taxi & Cab Service",
    heroImage: { src: "/guest-photos/friends-with-snack-basket-innova-crysta-hill-trip.jpg", alt: "Six Go India Cab guests with a snack basket beside a white Innova Crysta on a hill trip", position: "50% 60%" },
    tagline: "One Way & Round Trip Car for Weekends and Family Trips",
    distance: "250–290 km",
    travelTime: "5–7 hours",
    roads: ["Delhi → Baghpat → Saharanpur → Dehradun → Mussoorie"],
    metaTitle: "Delhi to Mussoorie Cab & Taxi 2027 | One Way from ₹4,500",
    metaDescription: "Delhi to Mussoorie taxi from ₹4,500 one way: 250–290 km, 5–7 hours via the Dehradun expressway. Car list, price list, route map and 2027 trip tips.",
    metaKeywords: [
      "delhi to mussoorie cab", "delhi to mussoorie taxi", "delhi to mussoorie cab service", "delhi to mussoorie taxi fare", "delhi to mussoorie cab price",
      "delhi to mussoorie one way taxi", "delhi to mussoorie round trip cab", "delhi to mussoorie distance by road", "delhi to mussoorie travel time",
      "delhi airport to mussoorie taxi", "noida to mussoorie cab", "gurgaon to mussoorie taxi", "delhi to mussoorie weekend trip",
      "delhi mussoorie honeymoon cab", "delhi to mussoorie innova crysta", "delhi to mussoorie tempo traveller", "delhi to mussoorie dhanaulti tour by cab",
      "delhi to mussoorie snow trip", "delhi to mussoorie cab 2027",
    ],
    updated: "2026-12-24",
    intro: `A **Delhi to Mussoorie cab** carries you from your doorstep to the hills above Dehradun in a single morning or afternoon. The road is about **250–290 km**. With the Delhi–Dehradun Expressway, plan on **5 to 7 hours**, most of it easy and the last part a steady climb.

**Go India Cab** offers hatchbacks, sedans, Ertiga, Innova Crysta and Tempo Travellers for this route. This page gives the car list and price list, the road in stages, parking realities on the hill, sightseeing, itineraries for two to five days and a booking checklist for 2027.`,
    sections: [
      h2("Delhi to Mussoorie Taxi: Key Information", `• **Distance by road:** around 250–290 km.
• **Drive time:** 5 to 7 hours, longer on busy weekends.
• **Starting one-way fare:** ₹4,500.
• **Starting round trip:** ₹8,500.
• **Cars:** hatchback to 16 seater traveller.
• **Gateway city:** Dehradun, about 35 km below Mussoorie.
• **Booking number:** +91-9792-000-555.`),
      h2("Delhi to Mussoorie Route by Road", `Think of the journey as a fast run followed by a climb.

**The plains.** The car takes the **Delhi–Dehradun Expressway** by way of Baghpat and Saharanpur. It has cut the run to Dehradun sharply compared with the old road. From some localities a driver may still choose the Meerut and Roorkee side, depending on traffic and where you board.

**Dehradun.** The city is where expressway speed ends. Timing matters: school and office hours can slow the cross-town stretch towards Rajpur Road.

**The climb.** The final 35 km or so twists upward through forest. It takes about an hour in open traffic and far more when the hill is jammed. This is where motion sickness shows up, and where an unhurried driver earns their fee.`),
      h3("How long does Delhi to Mussoorie take by car?", `Allow **six hours** as a fair middle figure, including one halt. A pre-dawn start on a weekday can be quicker. Summer Saturdays, long weekends and the Christmas to New Year week can add several hours, mostly in the last few kilometres.`),
      h3("What time should we leave Delhi?", `**5 am** suits most travellers. You clear the city early, cross Dehradun before the worst rush and reach your hotel around lunch. Leaving after office on Friday means climbing the hill at night, which we would rather you avoid. If it cannot be helped, consider sleeping in Dehradun and going up at breakfast time.`),
      h2("Delhi to Mussoorie Car List", `Here is what you can book, and who each one suits.

1. **Hatchback (WagonR or similar):** 4 seats. Best for one or two people with cabin-size bags. Lowest fare.
2. **Sedan (Dzire, Etios or similar):** 4 seats with a separate boot. The standard choice for a couple or three adults.
3. **SUV (Ertiga or similar):** 6 seats. Good for a family of five with bags.
4. **Innova Crysta:** 6 to 7 seats. The most comfortable option for parents, long stays and heavy luggage.
5. **Tempo Traveller:** 9 to 16 seats. For office groups, friends and wedding parties.

Seat numbers are maximums. With full suitcases, book one size up so no bag travels on a lap.`),
      h2("Delhi to Mussoorie Cab Price List 2027", `The table shows indicative one-way fares, round-trip fares and the rate for extra kilometres for each vehicle. Your pickup address, dates, number of days and local sightseeing settle the exact amount, which is confirmed before travel.`),
      { title: "Price Table by Vehicle", level: 3, content: "", fareTable: true },
      h3("Extra charges to budget for", `• Highway and expressway tolls, paid by FASTag. A published estimate for the full Delhi–Dehradun corridor is about ₹670–675 for a car one way.
• Parking at the hotel approach, viewpoints and market.
• Entry or municipal fees charged on the hill.
• Driver allowance and night charges where applicable.
• GST, if not already included.

Ask which of these your quote covers. Rates charged by authorities can change at any time.`),
      h3("Why one-way fares look close to round trip", `On a one-way drop the car has to come back to base empty, and a hill climb uses more fuel than flat road. That is why a drop is not half of a return. If you are coming back within a few days, ask for both prices and compare.`),
      h2("Delhi to Mussoorie One Way Taxi", `A **one way taxi** suits residents going home to the hills, guests at a destination wedding, people on a long stay and travellers who will return by train from Dehradun.

For the return leg, a Mussoorie to Delhi drop can be booked separately. Give the hotel name and say whether a car can reach the gate. Many properties near the Mall need a porter to a pickup point, and it is better to know this the day before than at departure time.`),
      h2("Delhi to Mussoorie Round Trip Cab", `With a **round trip**, the car and driver stay for your whole visit. You can go to Kempty in the morning, rest at noon and drive to Landour later without hunting for a local taxi. It also protects you on a holiday Sunday, when finding a ride down can be hard.

Local unions or police may require a local vehicle for certain spots or dates. Where that applies, we tell you, so you are not surprised at a barrier.`),
      h2("Delhi Airport to Mussoorie Taxi", `From **IGI Airport** you can head straight to the hills. Give your Mussoorie hotel's name along with the arriving flight. The driver tracks your arrival time and waits at the agreed pickup spot.

Landing before noon gives a daylight climb. With an evening flight, choose between an overnight halt near Delhi or Dehradun and a late arrival; confirm that your hotel will keep its reception open. Those flying domestic can also land at **Jolly Grant airport** near Dehradun, much closer to Mussoorie, and take a local transfer.`),
      h2("Noida, Gurgaon, Ghaziabad and Faridabad to Mussoorie", `We collect from all of NCR.

From **East Delhi, Noida and Ghaziabad**, the expressway entry is close, so you lose little time. From **Gurgaon and Faridabad**, begin half an hour or more earlier than you think you need. From **North Delhi**, the Baghpat direction is usually straightforward.

Send a live location and a landmark. With friends spread across areas, agree on one meeting point. If two or three pickups are unavoidable, list them when you book.`),
      h2("Delhi to Mussoorie Weekend Trip Plan", `**Day 1**
• Leave Delhi by 5 am.
• Check in by early afternoon.
• Stroll the Mall Road from Library towards Kulri.
• Sunset from a viewpoint near your stay.

**Day 2**
• Early drive to Landour for breakfast and a quiet walk.
• Check out by noon.
• Start down before the afternoon queue.
• Reach Delhi by night.

Two days give a taste only. Do not add Dhanaulti or Kempty on top of this.`),
      h2("3 to 5 Day Mussoorie Itinerary by Cab", `• **Day 1:** Delhi to Mussoorie, evening on the Mall.
• **Day 2:** Landour, Lal Tibba and Char Dukan in the morning; Company Garden later.
• **Day 3:** Day trip to Dhanaulti and Surkanda Devi.
• **Day 4:** Kempty Falls early, George Everest's house in the afternoon.
• **Day 5:** Return through Dehradun, with time for Robber's Cave or Sahastradhara.

For a shorter version, drop day four. Season and road conditions can change the order.`),
      h2("Mussoorie Sightseeing by Taxi", `**Mall Road** is the town's promenade, best explored on foot. Vehicle entry is restricted at set hours and seasons.

**Gun Hill** is reached by ropeway or a steep walk, with wide views on clear days.

**Kempty Falls** lies about 15 km out and is crowded in summer. Go early.

**Company Garden** is an easy family stop.

**Camel's Back Road** offers a gentle walk with sunset views.

**George Everest's house**, in Hathipaon, has the old survey link and open ridges; the last part may involve walking or local transport.

**Cloud's End** sits at the far western side amid forest.

The driver drops you at permitted parking. Ask on arrival which spots your car may visit that day.`),
      h2("Landour and Lal Tibba by Cab", `**Landour**, just above the main town, is known for deodar lanes, old cottages and a slower mood. **Lal Tibba** is its well-loved viewpoint, and **Char Dukan** is where people stop for tea and pancakes.

The lanes are very narrow. Large vehicles may not be allowed, and even small cars can be turned back at busy times. Walking part of the way is often the pleasantest choice. Keep noise low, as this is a residential area.`),
      h2("Mussoorie to Dhanaulti Day Trip", `Dhanaulti is a quieter spot about two hours or less from Mussoorie, depending on traffic, with deodar parks and apple country nearby. The **Surkanda Devi** temple above it needs a short, steep climb or a ropeway ride where running.

Leave by 9 am and be back before dusk. In winter the road can ice over, and the driver may advise against going. Count these kilometres in your round-trip quote.`),
      h2("Delhi to Mussoorie Honeymoon Cab", `For couples, a private car means privacy, stops for photographs and no fixed group timetable. Two people travel easily in a sedan up this hill.

Quiet stays towards Landour or away from the main bazaar feel more relaxed than the busy centre. A good plan is three nights: one day for the town, one for Landour and one for Dhanaulti. Check parking and walking distance before booking a room. If you want the car decorated or a surprise stop, ask early so availability and cost can be confirmed.`),
      h2("Travelling to Mussoorie with Family and Senior Citizens", `Mussoorie is manageable for all ages when the walking is planned. Choose a hotel with a lift and a driveway, since many buildings are stepped into the slope.

For motion sickness, give a light breakfast, seat the person in front and stop at Dehradun before the climb. Carry regular medicines in the cabin. With elders, an Innova Crysta makes boarding easier. With small children, hold hands near railings and at the falls, and keep a spare warm layer for each.`),
      h2("Delhi to Mussoorie Tempo Traveller for Groups", `A **Tempo Traveller** keeps a group of 9 to 16 in one vehicle. It works for reunions, college outings and company offsites, and costs less per head when seats are filled.

On the hill, large vehicles face more limits than cars. Book a hotel that confirms coach parking or a nearby drop point, and allow for a short walk. Explore [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi) for seating choices.`),
      h2("Mussoorie Snow Trip by Cab", `Snow is possible in some winters, usually between late December and February, but it cannot be promised. Higher points such as Lal Tibba and the Dhanaulti side see it more often than the lower bazaar.

After snowfall, roads can close or police may stop vehicles. Prefer an Innova Crysta or SUV, travel by daylight, keep a spare day if you can and never insist on driving over ice. Pack waterproof shoes, gloves and a heavy jacket.`),
      h2("Best Time to Visit Mussoorie in 2027", `**March to June** is pleasant and the most popular. Book early and expect queues.

**July to September** brings mist, waterfalls and also landslips. Travel with flexibility.

**October and November** offer clear skies and long views, a lovely window.

**December to February** is cold, with a chance of snow and fog on the plains.

Weekdays are calmer than weekends in every season.`),
      h2("Add Dehradun, Rishikesh or Haridwar", `Many travellers combine the hills with the river towns. A common loop is Delhi, Haridwar, Rishikesh, Mussoorie and back over five days.

See [Delhi to Dehradun cab](/delhi-to-dehradun-cab-service), [Delhi to Rishikesh cab](/delhi-to-rishikesh-cab) and [Delhi to Haridwar cab](/delhi-to-haridwar-cab-service). A single multi-stop quote is usually simpler than several separate bookings.`),
      h2("Delhi to Mussoorie by Cab, Train, Bus or Flight?", `**Train** reaches Dehradun comfortably; you then need a taxi for the climb.

**Bus** is inexpensive, with a change at Dehradun for many services.

**Flight** to Jolly Grant is quick but adds airport time and a road transfer.

**Cab** goes door to hill in one vehicle, with stops when you like. For a family of four with luggage, compare the total of all legs before deciding.`),
      h2("Safety Tips for the Hill Road", `Wear belts in the front and back. Do not press the driver to overtake on bends. In rain or fog, a slower trip is the correct trip. Never stop on a blind curve for photographs.

Watch for monkeys at viewpoints, keep food inside bags and do not feed them. Carry identity cards, a charged phone and some cash. The national emergency number is 112.`),
      h2("Where to Halt on the Way", `One halt is enough for most cars. On the expressway, use marked service areas. Around Saharanpur side and on the approach to Dehradun there are places for tea and a meal.

In Dehradun, pick up medicines, cash and snacks before the climb, and use a washroom. On the hill, stop only where there is space off the road. Kingcraig is a familiar point where vehicles are often directed towards different parts of town.`),
      h2("Parking and Hotel Drop in Mussoorie", `Parking is the part visitors most often underestimate. The town is built along a ridge, and space is scarce.

Before you book a room, ask three things: can a car reach the door, where does it park overnight and are there hours when vehicles cannot pass. Share the answers with us along with a map pin. If your hotel is inside a restricted stretch, arrange a porter or plan a short walk, and keep luggage in pieces one person can carry.`),
      h2("Which Vehicle for Which Trip?", `The right car depends on the plan as much as on the head count.

**A two night couple's break** needs nothing larger than a sedan. It is easy to park and comfortable on the expressway.

**A family holiday with sightseeing** benefits from an Ertiga. Children get space, and the extra bags of woollens fit.

**A visit with grandparents** is best in an Innova Crysta. Wider seats matter on the bends, and getting in and out is less of a strain.

**A destination wedding** often calls for a mix: a sedan or Innova for close family and a Tempo Traveller for guests arriving on the same train or flight. Share the guest list and arrival times so vehicles can be staggered.

**A long work or study stay** usually needs only a one way drop. Mention the number of cartons and suitcases, since a heavy load may need a larger car than the passenger count suggests.

Tell us about wheelchairs, prams, musical instruments or a pet before booking. Some of these change which vehicle can be sent, and it is far easier to arrange in advance than at the door.`),
      h2("What to Pack for Mussoorie", `Hill weather turns quickly, so dress in layers even when Delhi is very hot. Carry a light rain jacket from June to September and proper woollens, a cap and gloves in winter.

Shoes with good grip matter more than style, because lanes are sloped and can be slippery after rain. Bring regular medicines, a small first aid pouch, sunscreen and a refillable bottle. Keep a phone charger and a power bank within reach in the car.

Prefer two medium bags to one huge suitcase if your hotel needs a porter or a short walk. Keep one small bag with a warm layer and medicines inside the cabin, so you do not have to open the boot on the roadside.`),
      h2("Planning the Return to Delhi", `Fix the departure time the previous evening and ask your hotel how long it takes to get bags to the car. On Sundays and the last day of a long weekend, leave the hill early in the morning; queues going down can be as slow as those going up.

If you have a train at Dehradun or a flight from Delhi, keep a generous margin and tell us the timing. A late change of drop point, a shopping halt in Dehradun or a detour to meet relatives may add kilometres or waiting charges, so mention it before the day. Check the car for chargers, glasses and jackets before the driver leaves you at home.`),
      h2("How to Book a Delhi to Mussoorie Cab", `1. Tell us your date, pickup point and hotel.
2. Say if the car should drop you or stay for the return.
3. Pick a car from the list above.
4. Mention sightseeing and any extra days.
5. Look over the Mussoorie fare sheet we send.
6. Note your hill driver's name and registration number.

Mussoorie enquiries go to **+91-9792-000-555** or the form beside this guide. For May, June, long weekends and the year-end week, reserve your room and car early.`),
    ],
    faqs: [
      { question: "What is the Delhi to Mussoorie cab price in 2027?", answer: "One-way fares start at ₹4,500 for a hatchback and a sedan is about ₹6,000 to ₹8,000. Round trips start at ₹8,500. Tolls, parking and local fees are extra unless your quote includes them." },
      { question: "How far is Mussoorie from Delhi?", answer: "About 250–290 km by road, depending on the pickup point and route." },
      { question: "How long does the drive take now?", answer: "Usually 5 to 7 hours with the Delhi–Dehradun Expressway, more on crowded weekends." },
      { question: "Which cars are available for Mussoorie?", answer: "Hatchback, sedan, Ertiga, Innova Crysta and Tempo Traveller." },
      { question: "Can the cab drop us on Mall Road?", answer: "Vehicle access is restricted in parts and at certain hours. The driver goes to the nearest permitted point." },
      { question: "Can I book only a drop to Mussoorie?", answer: "Yes, from Delhi to Mussoorie and from Mussoorie to Delhi." },
      { question: "Do you provide pickup from IGI Airport?", answer: "Yes, airport to Mussoorie transfers are booked against your landing time." },
      { question: "Is a sedan good enough for the hill road?", answer: "Yes in normal weather. For heavy luggage, elders or snow, choose an SUV or Innova Crysta." },
      { question: "Can we visit Dhanaulti in the same trip?", answer: "Yes, on a round trip. The extra kilometres are included in the quote." },
      { question: "Is night driving to Mussoorie safe?", answer: "Daytime is better for the climb. Ask about night charges if you must travel late." },
      { question: "When does it snow in Mussoorie?", answer: "In some winters between late December and February. It is never guaranteed." },
      { question: "Is toll included in the Delhi to Mussoorie fare?", answer: "Treat it as extra unless your written quote says it is included, along with parking and any fee charged on the hill." },
      { question: "Can we stop in Dehradun on the way?", answer: "Yes. A meal or shopping halt is fine; long waiting or detours should be mentioned while booking." },
      { question: "Which is the cheapest cab to Mussoorie?", answer: "A hatchback has the lowest fare and suits one or two people with light bags." },
      { question: "How early should we book?", answer: "A week or two ahead for peak season, and earlier for New Year." },
    ],
  }
}
