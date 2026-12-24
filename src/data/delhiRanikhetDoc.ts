// Delhi → Ranikhet for 2027: freshly written copy with car, price and rate lists; all figures come from the generated fare table.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiRanikhetDoc(base: RouteDocContent): RouteDocContent {
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => base.fareTable.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "Pine Cantonment Escape — Private Taxi for Ranikhet",
    tagline: "Private Taxi to the Cantonment Hill Town of Kumaon",
    distance: "350–390 km",
    travelTime: "8–10 hours",
    roads: ["Delhi → Ghaziabad → Hapur → Moradabad → Rampur → Haldwani → Kathgodam → Bhowali → Ranikhet"],
    metaTitle: "Delhi to Ranikhet Cab & Taxi 2027 | One Way from ₹5,500",
    metaDescription: "Delhi to Ranikhet taxi from ₹5,500 one way: 350–390 km, 8–10 hours via Haldwani. Car list, rate list, Chaubatia and Jhula Devi tips, 2027 route map.",
    metaKeywords: [
      "delhi to ranikhet cab", "delhi to ranikhet taxi", "delhi to ranikhet cab service", "delhi to ranikhet taxi fare", "delhi to ranikhet cab price",
      "delhi to ranikhet one way taxi", "delhi to ranikhet round trip cab", "delhi to ranikhet distance by road", "delhi to ranikhet travel time",
      "delhi airport to ranikhet taxi", "noida to ranikhet cab", "gurgaon to ranikhet taxi", "ranikhet tour from delhi by car",
      "delhi ranikhet weekend trip", "delhi ranikhet honeymoon cab", "delhi nainital ranikhet tour by cab", "delhi to ranikhet innova crysta",
      "delhi to ranikhet tempo traveller", "delhi to ranikhet cab 2027",
    ],
    updated: "2026-12-24",
    intro: `A **Delhi to Ranikhet cab** takes you to a hill town that has kept its calm: a cantonment of deodar avenues, old stone churches, orchards and long Himalayan horizons. No train or flight goes to Ranikhet itself, so a private taxi from your door is the most direct way. The road is about **350–390 km** and usually takes **8 to 10 hours**.

**Go India Cab** drives the route with hatchbacks, sedans, Ertiga, Innova Crysta and Tempo Travellers. This page covers the car list, price list, per-km rate list, the road, halts, sightseeing, itineraries from a long weekend to a week and everything to confirm before you book for 2027.`,
    sections: [
      h2("Delhi to Ranikhet Cab: Facts at a Glance", `• **Distance:** about 350–390 km.
• **Drive time:** 8 to 10 hours.
• **Gateway:** Haldwani and Kathgodam, where the climb begins.
• **One-way fare from:** ₹5,500.
• **Round trip from:** ₹10,000.
• **Ideal stay:** two or three nights.
• **Call to book:** +91-9792-000-555.`),
      h2("Which Road Goes from Delhi to Ranikhet?", `The familiar line is **Delhi, Ghaziabad, Hapur, Moradabad, Rampur, Haldwani, Kathgodam, Bhowali and Ranikhet**.

Out of Delhi the car runs across western Uttar Pradesh on the highway. Crossing **Moradabad and Rampur** is where town traffic can hold you. **Haldwani** is the last big market on the plains side, and **Kathgodam** marks the start of the hills.

Above that, the road winds by **Bhimtal or Bhowali**, follows a river valley and climbs through pine to Ranikhet. Another approach goes by **Ramnagar** beside the Corbett forest. It is scenic and sometimes chosen for variety or to avoid congestion. Your driver picks according to the season and road reports.`),
      h3("Delhi to Ranikhet travel time", `**Nine hours** is a reasonable expectation with two breaks. A clear weekday may be quicker. Summer weekends, rain, repairs and fair days can stretch it beyond ten. The hill section is short on the map and slow on the ground.`),
      h3("Best departure time", `A **5 am** pickup is ideal: you cross the plains before heat and crowds and climb in good light. Night departures are popular to save leave, but they put a tired traveller on bends at dawn. If you must go at night, tell us so that the driver's rest and halts are planned.`),
      h3("Where to halt if you are not in a hurry", `**Bhimtal** is a pleasant lakeside night, and **Ramnagar** works if you take the forest side. With small children or elderly parents, a halt turns the journey into part of the holiday.`),
      h2("Delhi to Ranikhet Car List", `Pick from these:

${list((r) => `**${r.carType}:** ${r.capacity.toLowerCase()}.`)}

Think about bags as much as seats. Woollens, shoes and children's things fill a boot quickly. A sedan is right for a couple, an Ertiga for a family of five, an Innova Crysta when elders travel and a Tempo Traveller when the whole clan is going.`),
      h2("Delhi to Ranikhet Cab Price List 2027", `The table lists indicative one-way and round-trip prices. The final figure reflects your pickup point, travel dates, trip length and any extra places, and is confirmed before departure.`),
      { title: "Ranikhet Taxi Price Table", level: 3, content: "", fareTable: true },
      h2("Delhi to Ranikhet Taxi Rate List Per Km", `Kilometres beyond the agreed plan are billed as follows:

${list((r) => `**${r.carType}:** ${r.extraKm}; round trip range ${r.roundTrip}.`)}

Outings towards Kausani, Almora, Binsar or Nainital count here. Mentioning them at the start gives you a complete figure.`),
      h3("Charges outside the fare", `• Toll on highways and bridges.
• State entry charge at the Uttarakhand border.
• Parking and cantonment or local fees.
• Driver allowance for each day, and night charges, if not included.
• GST where not already shown.

Ask for a written list. If a price seems far lower than others, check which of these it leaves out.`),
      h2("Delhi to Ranikhet One Way Cab", `Book **one way** if you are posted in the cantonment, visiting family in a nearby village, attending a regimental function or staying for weeks. You pay for the drop and the car goes back.

For the journey home, reserve a Ranikhet to Delhi ride in advance. The town is small and suitable vehicles are not always available the same day. Give a landmark, since some homes and stays are down narrow lanes.`),
      h2("Delhi to Ranikhet Round Trip Taxi", `A **round trip** keeps your car in the hills with you. Sightseeing spots are spread out along quiet roads where finding a local ride can mean waiting, so having your own driver helps.

A typical three day round trip covers the drive both ways plus local running. Extra days and distance follow the terms in your quote. Start the return early, and do not add a detour on the last day without telling the driver in the morning.`),
      h2("Delhi Airport to Ranikhet Cab", `Passengers landing at **IGI Airport** can be met at arrivals. Pass on your arrival details for the Ranikhet pickup. If you land early in the day, you can reach Ranikhet by evening. If you land late, rest first and leave at dawn.

Flyers may also use **Pantnagar** airport, which has limited services and is much nearer to the foothills.`),
      h2("Noida, Gurgaon, Ghaziabad and Faridabad to Ranikhet", `We pick up from anywhere in NCR.

From **Ghaziabad and Noida**, the Hapur highway is minutes away. From **East Delhi** the start is just as easy. From **Gurgaon and Faridabad**, plan to leave earlier. From **Rohini, Dwarka or West Delhi**, allow for the run across the city.

Share a map location and keep luggage ready. With multiple pickups, list every address so the route is planned once.`),
      h2("Delhi to Ranikhet Journey, Step by Step", `**First leg, to Gajraula.** Quick highway running; most travellers stop here for breakfast.

**Second leg, to Rampur.** Watch for farm traffic and town crossings.

**Third leg, to Haldwani.** The hills rise ahead. Refuel and buy medicines.

**Fourth leg, to Bhowali.** Bends begin. Eat lightly and keep water handy.

**Final leg, to Ranikhet.** Pine slopes, small temples and tea stalls, then the deodar roads of the cantonment.`),
      h2("Places to Visit in Ranikhet by Taxi", `**Chaubatia Gardens**, about 10 km from town, are government orchards known for apples and apricots, with mountain views.

**Jhula Devi Temple**, near Chaubatia, is a Durga shrine hung with thousands of bells offered by devotees.

**KRC Museum** records the history of the Kumaon Regiment. Check opening days and carry identification.

**The golf course** near Kalika is a wide green meadow ringed by forest; access to playing areas is controlled.

**Haidakhan Babaji Temple** is a quiet hilltop spot.

**Mankameshwar Temple and the woollen centre** near town make an easy morning.

Timings change with the season, and cantonment rules apply in places.`),
      h2("Ranikhet Cantonment Rules and Etiquette", `Much of Ranikhet is an army area. Follow signs, do not photograph military buildings, gates or personnel and stop when asked at any checkpoint.

The same order makes the town pleasant: the roads are clean, the forest is protected and noise is discouraged. Carry litter back, do not light fires in pine woods, especially in summer, and keep to marked paths.`),
      h2("Ranikhet Weekend Trip from Delhi", `Three days is the least that works.

• **Day 1:** dawn start, arrive by afternoon, evening walk on the Mall.
• **Day 2:** Chaubatia and Jhula Devi in the morning, museum and golf course later.
• **Day 3:** early breakfast and the drive home.

It is a long drive for one full day in the hills, so a long weekend is far better.`),
      h2("5 Day Delhi Nainital Ranikhet Tour by Cab", `• **Day 1:** Delhi to Nainital.
• **Day 2:** lake, viewpoints and the Mall Road.
• **Day 3:** to Ranikhet through Bhowali.
• **Day 4:** local sightseeing, or a day trip towards Almora.
• **Day 5:** back to Delhi.

Add a sixth day for Kausani. See our [Delhi to Kausani cab](/delhi-to-kausani-cab-service) and [Delhi to Nainital cab](/delhi-to-nainital-cab-service) guides for those legs.`),
      h2("Delhi to Ranikhet Honeymoon Cab", `Couples who prefer woodland walks to crowded markets do well here. A sedan gives privacy and comfort on the way.

Choose a heritage style or forest edge stay, ask for a valley facing room and leave mornings free. A plan of three nights with one outing a day feels unhurried. Tell us of any special request early.`),
      h2("Ranikhet with Children and Senior Citizens", `The town is kinder than busier hill stations: fewer crowds, shaded roads and short drives between sights. Still, slopes and steps are common, so pick a stay with car access.

For motion sickness, seat the person in front and break the climb once. Carry regular medicines with a spare supply. Major hospitals are some distance away in larger towns, so consult a doctor before travel if anyone has a serious condition.`),
      h2("Delhi to Ranikhet Tempo Traveller", `For regimental reunions, school groups or a large family function, a **Tempo Traveller** carries everyone and the bags together. Confirm that your stay has turning and parking space, fix one coordinator and collect contact numbers.

Sizes and seating are described on [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),
      h2("Best Time to Visit Ranikhet in 2027", `**March to June** is cool relief from the plains, with blossom and fruit. It is the busy season.

**July to September** is lush and misty, with slide risk on approach roads.

**October and November** bring clear views and festival weekends.

**December to February** is cold and peaceful; frost is common and snow falls now and then.

For mountain views choose late autumn or a bright winter morning.`),
      h2("Ranikhet by Cab, Train or Bus?", `**Train** to Kathgodam is restful, then a hill taxi is needed for the last few hours.

**Bus** is economical but changes may be involved and luggage space is limited.

**Cab** is door to door, flexible on halts and available for sightseeing. Split across a family, the difference is often smaller than it looks.`),
      h2("Road Safety in the Kumaon Hills", `Keep belts fastened. Ask the driver to slow down, never to speed up. Avoid travel during heavy rain or after dark on the climb. Do not walk on the road side of the car at bends.

Signal can fade in valleys, so keep family informed of your plan. Carry identity cards. In an emergency call 112.`),
      h2("What to Pack for Ranikhet", `• Layers for cool evenings in every season.
• Heavy jacket, gloves and cap for winter.
• Umbrella or raincoat for monsoon.
• Comfortable walking shoes.
• Camera and binoculars.
• Medicines and sunscreen.
• Some cash and a charged power bank.

Keep one warm layer per person inside the car.`),
      h2("Where to Stay and How the Drop Works", `Stays range from old bungalows and heritage houses to forest resorts and homestays. Some sit well outside town towards Majkhali or Chaubatia.

Before paying, ask how far the property is from the bazaar, whether a car reaches the door, where the driver can sleep and whether meals are served. Send us the map pin so the drop is exact and the distance is counted correctly.`),
      h2("Ranikhet Food, Shopping and Cash", `Hotels and market eateries serve north Indian meals, with Kumaoni dishes where offered. Fruit preserves, juices, woollen shawls from local centres and bal mithai from the Almora side are popular to take home.

Machines for cash exist in town but can run short in busy weeks. Withdraw some at Haldwani. Shops close earlier than in Delhi, so buy what you need by early evening.`),
      h2("Planning the Return to Delhi", `Leave after an early breakfast so the bends are behind you by late morning. Sunday traffic near Haldwani and on the approach to Ghaziabad builds from the afternoon.

If you have a train or flight, keep a wide margin. Check the running against the odometer, collect toll and parking receipts and look through seat pockets before the car leaves.`),
      h2("Ranikhet's Story in Brief", `The name is usually read as "the queen's field", tied in local telling to a Kumaoni queen who was charmed by this ridge and stayed. The British set up a military station here in the nineteenth century, and the town became the home of the Kumaon Regiment's centre, which it still is.

That history explains what visitors notice today: stone barracks and churches with sloping roofs, long avenues of deodar and oak, and a bazaar that stayed modest while other hill stations grew crowded. Knowing this helps set expectations. Ranikhet is for walking, reading, looking at peaks and sleeping well, not for a packed amusement schedule.`),
      h2("Himalayan Views and Forest Walks Around Ranikhet", `On a clear morning a broad line of snow summits stands to the north, with Nanda Devi and Trishul among the peaks people look for. The best chances come after rain and in the colder half of the year, soon after sunrise.

Short walks start from several points near the Mall and Majkhali. Choose daylight hours, walk with at least one companion and ask at your stay which paths are open, since parts of the forest and army land are restricted. Leopards and other wild animals live in these woods, so do not wander after dusk.

Your driver can drop you at the start of a walk and collect you at an agreed point. Fix a time rather than depending on a phone call, because signal is patchy among the trees.`),
      h2("Day Trips from Ranikhet by Taxi", `If you have three or more nights, one longer outing adds variety.

**Dwarahat** has a cluster of old stone temples and pairs with the hill shrine of **Dunagiri** for those who do not mind a climb. **Almora** offers a traditional bazaar, craft shops and sweet counters. **Binsar** is known for forest and wide views, with sanctuary entry rules. **Majkhali**, close to town, is an easy half day for a picnic and mountain gazing.

Choose only one of the longer places in a day. Hill kilometres take time, and returning before dark keeps everyone comfortable. Ask for the expected running and charge before setting out.`),
      h2("Budgeting a Ranikhet Holiday", `Start with the cab, then add the rest so that nothing surprises you.

Count your nights and room type, meals that are not included, garden or museum entry where charged, parking, toll, state entry and a night halt on the way if planned. Keep a reserve for one extra day in case rain delays the return.

Families can lower the cost per person by sharing one larger vehicle and a family room. Off season weekdays usually bring easier room rates. Whatever the season, ask what happens to your payment if you must change dates, both for the room and for the car.`),
      h2("Ranikhet Through the Seasons by Car", `The same road feels different month by month, and it helps to plan the drive around that.

In **spring**, rhododendrons colour the slopes and the climb is a pleasure with windows down. In **summer**, the plains leg is very hot, so start early, carry extra water and expect company on the hill road. In the **monsoon**, ask the driver to check for slides each morning and keep the day's plan light. In **autumn**, the air is washed clean and halts for photographs become frequent, so allow a little extra time. In **winter**, fog can slow the first hours out of Delhi and frost can lie on shaded bends near the town.

Whatever the month, a short pause every couple of hours keeps both passengers and driver fresh.`),
      h2("How to Book Your Delhi to Ranikhet Cab", `1. Share your travel date, pickup and stay.
2. Tell us if you are staying on or coming back with the same car.
3. Choose from the car list.
4. Add sightseeing or other towns.
5. Confirm only after seeing the Ranikhet fare on paper or message.
6. Receive driver and car details before the trip.

Our Ranikhet line is **+91-9792-000-555**; the enquiry form works too. Reserve early for May, June, October and long weekends.`),
    ],
    faqs: [
      { question: "What is the Delhi to Ranikhet cab price in 2027?", answer: "Expect ₹5,500 upwards for a small-car drop to Ranikhet, ₹7,000 to ₹9,500 by sedan and from ₹10,000 if you return in the same cab. Tolls, parking and state charges may be extra." },
      { question: "What is the distance from Delhi to Ranikhet?", answer: "About 350–390 km by road, depending on the route." },
      { question: "How long does the journey take?", answer: "Usually 8 to 10 hours." },
      { question: "Is there a railway station at Ranikhet?", answer: "No. Kathgodam is the usual railhead, followed by a road journey." },
      { question: "Which car is best for Ranikhet?", answer: "A sedan for two or three, and an Ertiga or Innova Crysta for families with luggage." },
      { question: "Is a drop to Ranikhet without return possible?", answer: "Yes, in both directions." },
      { question: "Do you pick up from Delhi Airport?", answer: "Yes, we can receive you at the terminal and head to the cantonment town." },
      { question: "Can we add Kausani or Almora?", answer: "Yes. Mention it at booking so the distance is included." },
      { question: "Is toll included?", answer: "Treat the Ranikhet toll as a separate item if the quote is silent on it." },
      { question: "Does it snow in Ranikhet?", answer: "Occasionally in winter. It cannot be promised for a particular date." },
      { question: "Is photography allowed everywhere?", answer: "No. Do not photograph army establishments or personnel." },
      { question: "Does the taxi stay with us in Ranikhet?", answer: "It does on a return package, while a drop fare closes on arrival." },
      { question: "How many days should we plan?", answer: "At least three days from Delhi; four or five is more relaxed." },
      { question: "Is night travel advisable?", answer: "Daytime is better for the hill section." },
      { question: "What is Ranikhet famous for?", answer: "Its cantonment and Kumaon Regimental Centre, deodar forests, Chaubatia orchards, Jhula Devi Temple, the golf course and Himalayan views." },
      { question: "Can we reach Ranikhet through Ramnagar?", answer: "Yes. It is a scenic alternative beside the Corbett forest, chosen according to season and road conditions." },
      { question: "Where does the driver stay on a multi day trip?", answer: "Usually in driver accommodation at or near your stay. Ask your host and mention the answer when you book." },
      { question: "Are pets allowed in the cab?", answer: "Ask before booking. Whether a pet can travel depends on the vehicle and must be agreed in advance, along with any cleaning charge." },
      { question: "Can we visit Ranikhet and Corbett together?", answer: "Yes. A route through Ramnagar makes it easy to add a night near the forest. Safari permits are booked separately and the extra days are included in the cab quote." },
      { question: "How early should we book?", answer: "A week or two ahead, and earlier for peak weekends." },
    ],
  }
}
