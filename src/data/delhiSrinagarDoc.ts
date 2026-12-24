// Delhi → Srinagar: two-day road journey copy. Only the ₹14,000 starting fare is published, so other prices stay "On request".
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiSrinagarDoc(): RouteDocContent {
  const onRequest = (carType: string, capacity: string) => ({ carType, capacity, oneWay: "On request", roundTrip: "On request", extraKm: "On request" })

  return {
    destination: "Srinagar",
    state: "Jammu & Kashmir",
    region: "Jammu and Kashmir",
    h1: "When the Chinars Turn Gold, Let Srinagar Be Your Long Drive from Delhi",
    tagline: "Overland to the Kashmir Valley with a Driver and a Night Halt",
    distance: "800 km",
    travelTime: "About 18 hours",
    roads: ["Delhi → Ambala → Ludhiana → Pathankot → Jammu → Udhampur → Ramban → Banihal → Qazigund → Srinagar"],
    metaTitle: "Delhi to Srinagar Taxi Fare 2027 | From ₹14,000",
    metaDescription: "Delhi to Srinagar cab from ₹14,000 one way: about 800 km, two days by road. Night halt plan, vehicle list, local taxi rules and route map, 2027.",
    metaKeywords: [
      "delhi to srinagar cab", "delhi to srinagar taxi", "delhi to srinagar taxi fare", "delhi to srinagar cab price",
      "delhi to srinagar by road", "delhi to srinagar distance by car", "delhi to kashmir taxi", "delhi to kashmir by car",
      "delhi to srinagar one way taxi", "delhi to srinagar round trip cab", "delhi airport to srinagar taxi", "gurgaon to srinagar cab",
      "delhi to srinagar innova", "delhi to srinagar tempo traveller", "kashmir road trip from delhi", "delhi to srinagar cab 2027",
    ],
    updated: "2026-12-24",
    intro: `A shikara gliding past floating gardens, the smell of kahwa on a cold morning and mountains on every side. Most visitors fly into Kashmir; those who drive see it arrive slowly, plains turning to ridges and ridges to snow. A **Delhi to Srinagar taxi** is for travellers who want that road, their own pace and all their luggage with them.

It is a serious journey of about **800 km** and **18 hours** of travel, best split over **two days**. **Go India Cab** publishes a starting one way fare of **₹14,000**, with bigger vehicles and tours quoted for your dates. Read on for the vehicle list, the road in stages, where to sleep, what outside cars may and may not do in Kashmir, season warnings and clear answers before you decide.`,
    sections: [
      h2("Kashmir by Road: The Short Version", `• **Total distance:** roughly 800 km.
• **Driving effort:** about 18 hours, not counting sleep.
• **Recommended split:** two days with one night halt.
• **Published entry price:** ₹14,000 one way.
• **Main caution:** the hill stretch between Ramban and Banihal.
• **Reservations:** +91-9792-000-555.`),
      h2("Delhi to Srinagar Price Table", `We print a number only where we have published one. The rest depends heavily on days, halts, season and permits, so it is calculated for your plan and sent in writing.`),
      { title: "Srinagar Fare Table", level: 3, content: "", fareTable: true },
      h3("Building an honest Kashmir quote", `1. Vehicle model and number of seats needed.
2. One direction or both, and the dates of each.
3. Night halts on the way up and down.
4. Days the car is expected to wait in the valley.
5. Where exactly you are picked up and dropped.
6. Any side places, such as Katra or Patnitop.

With these six answers, two operators can be compared fairly.`),
      h3("Extras that change the total", `Toll plazas, state entry and permit fees, parking, driver allowance, night charges and GST may sit on top of the fare. Local union taxis, ponies, sledges and shikara rides are paid separately in the valley. Ask what a day lost to a road closure would cost, because on this route it can happen.`),
      h2("Choosing a Vehicle for Two Long Days", `Comfort on the second day matters as much as on the first.`),
      h3("Sedan", `Workable for two or three people with careful packing. Low seating can feel tiring over broken patches in the hills.`),
      h3("Ertiga", `More height and flexible boot space for a family of four, and a fair middle choice on cost.`),
      h3("Innova Crysta", `The vehicle most people should pick for Kashmir: stable, roomy and kind to backs over many hours.`),
      h3("Tempo Traveller", `For groups that want to travel together. Confirm luggage room, halt arrangements and hotel parking before committing. See [van rental options in Delhi](/tempo-traveller-on-rent-in-delhi).`),
      h2("Day One: Delhi to Jammu Side", `The first day is highway. Sonipat, Panipat, Ambala, Ludhiana and Jalandhar pass in turn, then Pathankot and the entry into Jammu and Kashmir. Start by four or five in the morning.

Stop for the night around **Jammu**, or push a little to **Udhampur or Patnitop** if the light and the driver allow. Jammu has the widest choice of rooms; Patnitop offers pine air and a shorter second day. Sights in the city are covered on our [Delhi to Jammu cab](/delhi-to-jammu-cab-service) page.`),
      h2("Day Two: Into the Valley", `The second day is the mountain day. The road passes Udhampur and the long Chenani to Nashri tunnel, then follows the Chenab country through Ramban to Banihal. A further tunnel takes you under the Pir Panjal to Qazigund, where the valley opens with rice fields and poplars.

From there it is an easier run past Pampore, known for saffron fields, into Srinagar. Leave your halt early so the whole hill section is done in daylight.`),
      h3("The Ramban to Banihal stretch", `This is the part that decides your day. Slides, falling stones, repair work and one way traffic can hold vehicles for hours, and the police may stop movement altogether. Check the Jammu and Kashmir Traffic Police advisory the evening before and again in the morning. Night travel here is best avoided.`),
      h3("Carry for a delay", `Water, dry food, warm layers, essential medicines, a charged power bank and patience. A queue can form where there is no shop. Tell your Srinagar hotel that arrival time is uncertain.`),
      h2("What Can a Delhi Taxi Do in Kashmir?", `This surprises many families. Commercial vehicles registered outside Jammu and Kashmir can generally bring you to your hotel and take you home, but local sightseeing in Srinagar, Gulmarg, Sonamarg and Pahalgam is commonly reserved for locally registered taxis. At certain points even private visitors must change to local vehicles.

Rules are enforced by local bodies and can change, so ask us and your hotel before fixing the plan. Budget for a local taxi for sightseeing days instead of assuming the Delhi car will take you everywhere.`),
      h2("Is a Drop Better Than Keeping the Car?", `Since sightseeing may need a local taxi, a waiting outstation car can sit idle while you pay for its days. For many families the sensible plan is a **one way drop** to Srinagar, local transport in the valley and a flight or a separately booked car home. A **return booking** makes sense for short stays, for those halting at Katra or Jammu on the way back and for groups with much luggage. Ask for both figures.`),
      h2("Srinagar: Where the Days Go", `**Dal Lake** and **Nigeen Lake** for shikara rides and houseboat stays. The **Mughal gardens** of Nishat and Shalimar for chinar shade and terraces. **Shankaracharya hill** for a view over the city. The old town for wooden shrines, copper work and bakeries. In spring, the tulip garden draws large crowds for a few weeks.

Respect dress and photography customs at religious places and follow security instructions.`),
      h2("Gulmarg, Pahalgam and Sonamarg", `**Gulmarg** is known for its meadow, gondola and winter snow sports. **Pahalgam** sits by the Lidder river with pine slopes. **Sonamarg** lies on the road toward Zojila, with glacier views in season. Each is a full day from Srinagar. Gondola tickets and pony rides are booked separately, and access can be restricted, so confirm before setting out.`),
      h2("A Seven Day Road Plan", `• **Day one:** Delhi to Jammu side.
• **Day two:** on to Srinagar, evening on the lake.
• **Day three:** gardens and old city.
• **Day four:** Gulmarg by local taxi.
• **Day five:** Pahalgam by local taxi.
• **Day six:** start back, halt at Jammu.
• **Day seven:** reach Delhi.

Add a spare day in winter or monsoon.`),
      h2("Season by Season in the Valley", `**March to May:** blossom and tulips, cool days.

**June to August:** green and pleasant in the valley, while monsoon rain disturbs the highway lower down.

**September to November:** harvest, crisp air and the chinar colours in autumn.

**December to February:** deep cold, snow and frequent closures. Drive only with flexible dates.`),
      h2("Winter on the Highway", `Fog slows the plains and snow or ice affects the higher road. Carry heavy woollens, gloves and waterproof shoes. Ask about room heating and hot water. Do not fix a flight, exam or office morning right after a winter road return. If the police close the road, wait; there is no safe shortcut.`),
      h2("Phones, Identity and Safety", `Prepaid SIM cards from other states generally stop working on entering Jammu and Kashmir, so keep a postpaid number in the group. Every adult should carry original photo identity. Expect checkpoints and cooperate calmly.

Read current official advisories before you travel, since conditions in the region can change. Share your hotel address and route with family at home.`),
      h2("Staying in Srinagar", `Houseboats give a memorable night or two; ask how you reach them from the road and whether meals and heating are included. Hotels near the Boulevard are convenient for the lake, while city centre stays suit budget travellers. Confirm parking if the car is staying.`),
      h2("Altitude and Health", `Srinagar itself is moderately high and rarely causes trouble, though higher excursions can leave some people breathless. Move gently on the first day, drink water and speak to a doctor beforehand if you have heart or lung conditions. Motion sickness is common on the hill day, so eat lightly and sit forward.`),
      h2("Food Worth the Journey", `Try kahwa with almonds, fresh bread from a neighbourhood baker, haak greens, rajma and, for those who eat meat, the dishes of a wazwan meal. Buy saffron, walnuts and dry fruit from trusted shops and ask for a bill.`),
      h2("Buying Kashmiri Craft Wisely", `Shawls, carpets, papier mache and carved walnut wood are famous, and so are imitations. Ask whether an item is hand made, what the material is and whether a certificate or label comes with it. Do not feel hurried by a commission driven stop; you can ask your driver to skip it.`),
      h2("Pickup from Delhi NCR and IGI Airport", `We can begin in Delhi, Noida, Ghaziabad, Gurugram or Faridabad, at a station or at the airport. Visitors landing late should sleep first. A long flight followed by a dawn departure into an eighteen hour road journey is not kind to anyone.`),
      h2("Drive, Fly or Take the Train?", `A flight reaches Srinagar in under two hours and is the right choice when leave is short. Rail services toward the valley have been developing, so check current trains and connections. The road suits families with heavy bags, those who want to include Katra or Jammu, travellers who dislike flying and groups for whom a shared vehicle is good value.`),
      h2("Stage by Stage: What You See Out of the Window", `**Haryana** offers wide fields and long flyovers. **Punjab** brings wheat or paddy according to the season, canal bridges and lively dhaba fronts.

**Beyond Pathankot** the land begins to fold, with river beds of round stones and low wooded hills.

**Past Udhampur** the road is properly mountainous, with viaducts, tunnels and drops to the Chenab.

**After the last tunnel** the change is sudden: a flat, wide valley, tin roofs that shine, willows and poplars in lines and snow on the far rim. Many travellers ask the driver to pause here. Choose a proper parking spot and keep away from the traffic.`),
      h2("Halting at Patnitop or Jammu: A Comparison", `Jammu has many hotels in every price band, easy food and a railway station, but in summer it is hot and leaves a long hill day ahead.

Patnitop is cool and quiet among pines, and it shortens the second day, though rooms are fewer and it may be dark by the time you arrive. Udhampur and the towns around it sit between the two.

Pick according to your departure time. A family leaving at four can usually think of going higher; one leaving at nine should plan to sleep in Jammu. Tell the driver your choice in the morning, and keep the hotel booking changeable if possible.`),
      h2("Working With Local Kashmiri Drivers", `Your valley days are likely to involve a local taxi. Ask your hotel to arrange one, or use the official stands where rates are displayed. Agree the places, the waiting time and the total before getting in. Carry small notes.

A good local driver knows which roads are open and when a place is crowded. Treat their advice with respect. Keep your outstation driver informed if the Delhi car is waiting, so nobody is left guessing about the departure time.`),
      h2("Accessibility and Senior Travellers", `Ask for rooms on the ground floor and check the steps at a houseboat before booking. Gardens have terraces, shikaras need a careful step aboard and hill meadows involve uneven ground. A folding stick helps.

For those who tire easily, fly one way and drive the other, or fly both ways and use a local car in the valley. We would rather you made a comfortable choice than a heroic one. A doctor's advice is wise for anyone with a heart or breathing condition.`),
      h2("Photography Along the Way", `Morning mist on Dal Lake, chinar leaves underfoot and the first view of the valley are the pictures most people bring home. Do not photograph security installations, checkpoints, bridges or tunnels where notices forbid it, and ask before pointing a camera at people.

Drones are restricted and should not be carried without permission. Keep spare batteries warm inside your jacket in winter, since cold drains them quickly.`),
      h2("Money and Connectivity in the Valley", `Cash machines are available in the city and main towns but may be scarce at meadows and road halts. Carry enough for local taxis, ponies and small cafés. Digital payments work in many shops, subject to network.

Without a postpaid number you may be out of contact, so save hotel and driver details on paper. Hotel wifi helps in the evening. Tell relatives at home that silence for some hours on the mountain road is normal.`),
      h2("Common Planning Errors on This Route", `Treating 800 km like a plains distance. Booking a non refundable houseboat for the first evening, then getting held at Ramban. Assuming the Delhi car will go up to every meadow. Arriving with prepaid phones only. Packing light clothes in March. Fixing the return for the day before an important appointment. A short talk at booking time removes each of these.`),
      h2("For NRI and Overseas Travellers", `Visitors from abroad should carry passport and visa, since hotels and houseboats record them, and should read their own government's guidance along with current local notices. A foreign number may not roam normally in the region, so arrange a working Indian postpaid contact.

Do not step off an international flight straight into the overland drive. Sleep a night in Delhi first. A relative in India can request the car for you with your arrival details and hotel names. If you prefer a driver comfortable with simple English, mention it early.`),
      h2("Students, Trunks and Home Visits", `Not every passenger is a tourist. Students returning from college and families shifting homes use this road with boxes, bedding and books. Tell us the true volume of luggage, preferably with a photograph, so that the right vehicle arrives.

Restricted goods cannot travel, and checkpoints may open bags. Keep bills for new electronics and keep documents and jewellery with you. For a one way move, ask for a drop quote and confirm the exact lane in Srinagar, because narrow old city streets may need a short transfer.`),
      h2("If Plans Change on the Road", `A closure can turn a two day trip into three. Stay calm, move to a town with rooms and food and speak to the driver and the booking desk. Call your Srinagar host so the room is not released. If someone has a flight from the valley, check options early.

Agree any added cost before continuing, and keep receipts. Turning back is sometimes the right answer; a holiday can be moved, and no booking is worth a risk on a sliding hillside.`),
      h2("A Shorter Alternative: Five Days One Way", `If seven days feels long, drive up over two days, spend two full days in Srinagar and fly home on the fifth. You see the changing landscape once, which is when it is most exciting, and avoid repeating the long hill road.

Book the flight with a day's cushion after your planned arrival. Ask for a drop fare to your hotel and arrange valley sightseeing locally. This plan often suits couples and office goers better than a full return.`),
      h2("Booking Steps for Kashmir", `1. Give travel dates and the Delhi pickup point.
2. Name your Srinagar stay.
3. Say drop or return, and where you wish to halt.
4. Pick a vehicle.
5. Read the written fare, including closure and halt terms.
6. Collect driver details before departure.

Call **+91-9792-000-555** or send the enquiry form. Spring, summer and autumn colour weeks fill early.`),
      h2("Honeymoon Couples Driving to Kashmir", `For newly married couples the road can be part of the holiday if it is paced kindly. Break the journey at Patnitop, keep the first Srinagar evening free and choose one houseboat night rather than moving every day. Tell us about anniversaries or surprises early enough to check whether the timing works.

Be realistic: two days up and two days back use most of a week. Couples with five days of leave usually enjoy flying one way more than driving both.`),
      h2("Families with Children and Grandparents", `Children manage better with a halt every two or three hours and a familiar snack. Grandparents need the front or middle seat, their medicines within reach and a ground floor room at the halt. Choose an Innova over squeezing five into a sedan.

Agree a meeting point at crowded gardens and lakefronts, note the hotel number on a slip in each child's pocket and do not plan a high excursion on the day after arrival.`),
      h2("Packing for the Overland Trip", `Layers beat one heavy coat. Include a fleece, a windproof jacket, caps, socks and shoes that grip. In summer add sunscreen; in winter add gloves and thermals. Keep one overnight bag separate, so the whole boot need not be emptied at the halt. Soft cases stack better than rigid ones.`),
      h2("Budgeting the Whole Holiday", `List the fare, road fees, driver allowance, rooms both ways, houseboat, local taxis, gondola and pony charges, meals and shopping. The local taxi and activity lines are the ones first time visitors forget. Keep a reserve for one unplanned night on the highway.`),
      h2("Before You Pay an Advance", `Ask which model will arrive, what happens if the road is shut for a day, how extra halts are priced, how to cancel and who to call during the trip. Keep every answer in writing. On a route where weather has a vote, fair terms matter more than the lowest number.`),
    ],
    faqs: [
      { question: "What is the taxi fare from Delhi to Srinagar?", answer: "A one way journey is published from ₹14,000. Other vehicles, returns and halt days are quoted for your plan." },
      { question: "What is the road distance from Delhi to Srinagar?", answer: "Roughly 800 km, through Ambala, Pathankot, Jammu, Ramban and Banihal." },
      { question: "Can we drive from Delhi to Srinagar in one day?", answer: "It is not advisable. Split it into two days with a night around Jammu or Patnitop." },
      { question: "Can the Delhi taxi take us to Gulmarg?", answer: "Local sightseeing is commonly reserved for Jammu and Kashmir registered taxis, so plan on a local vehicle." },
      { question: "Is the Jammu to Srinagar road open all year?", answer: "It is meant to be, but snow, rain and slides can close it. Check the traffic police advisory on the day." },
      { question: "Which is the best month for a Kashmir road trip?", answer: "April to June and September to early November are generally the most comfortable." },
      { question: "Do prepaid SIM cards work in Srinagar?", answer: "Prepaid SIMs from other states generally do not. Carry a postpaid connection." },
      { question: "Which car is most comfortable for Kashmir?", answer: "An Innova Crysta, thanks to its space and steady ride on long hill sections." },
      { question: "Do you take one direction bookings to Kashmir?", answer: "Yes, and it is often the practical option. The return can be by air or a separate booking." },
      { question: "Where should we stop overnight?", answer: "Jammu for choice of hotels, or Udhampur and Patnitop for a shorter second day." },
      { question: "Are tolls and permits part of the price?", answer: "Do not assume so. Your written quote should list each as included or payable." },
      { question: "Can we add Vaishno Devi on the way?", answer: "Yes, with at least one or two extra days for Katra and the climb." },
      { question: "Is it safe to travel to Kashmir by road?", answer: "Many travel without difficulty, but check current official advisories and road status, and travel by day." },
      { question: "What happens if the highway closes?", answer: "Wait at a safe halt and follow police instructions. Extra days are charged as your quote states." },
      { question: "Can you pick up from Delhi Airport?", answer: "Yes. Rest before the long road is recommended for late arrivals." },
      { question: "How long should a Delhi to Kashmir road holiday be?", answer: "Seven days is a practical minimum: two days each way and three in the valley." },
      { question: "Is Patnitop a good night halt?", answer: "Yes if you start early. It is cool and shortens the second day, though hotel choice is smaller than in Jammu." },
      { question: "Can we keep the same car for Srinagar sightseeing?", answer: "Usually not for local tourist spots, which are served by locally registered taxis. Ask for current rules when booking." },
      { question: "Is a Tempo Traveller suitable for Kashmir?", answer: "It suits groups, but check luggage space, halt hotels with parking and where local vehicles must take over." },
      { question: "Can we drive one way and fly back from Srinagar?", answer: "Yes. It is a popular plan that saves two days; keep a spare day between arrival and your flight." },
      { question: "Is the car journey suitable for senior citizens?", answer: "It can be with a night halt, a roomy car and frequent breaks. Seek medical advice where health is a concern." },
      { question: "How early should we book?", answer: "Two to four weeks ahead for spring, summer and autumn travel." },
    ],
    fareTable: [
      { carType: "Starting fare (entry car)", capacity: "4 Seater", oneWay: "₹14,000", roundTrip: "On request", extraKm: "On request" },
      onRequest("Sedan (Dzire/Etios)", "4 Seater"),
      onRequest("SUV (Ertiga)", "6 Seater"),
      onRequest("Innova Crysta", "6 Seater"),
      onRequest("Tempo Traveller", "12 Seater"),
    ],
  }
}
