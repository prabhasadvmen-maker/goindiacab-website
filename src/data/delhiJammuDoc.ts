// Delhi → Jammu: the site publishes only a ₹8,000 starting fare for this route, so every other price stays "On request".
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiJammuDoc(): RouteDocContent {
  const onRequest = (carType: string, capacity: string) => ({ carType, capacity, oneWay: "On request", roundTrip: "On request", extraKm: "On request" })

  return {
    destination: "Jammu",
    state: "Jammu & Kashmir",
    region: "Jammu and Kashmir",
    h1: "Jammu, the City of Temples, Is One Highway Drive from Your Delhi Doorstep",
    tagline: "Car with Driver for Darshan, Family Visits and Onward Kashmir Travel",
    distance: "590 km",
    travelTime: "10–12 hours",
    roads: ["Delhi → Panipat → Ambala → Ludhiana → Jalandhar → Pathankot → Samba → Jammu"],
    metaTitle: "Delhi to Jammu Taxi Fare 2027 | From ₹8,000",
    metaDescription: "Delhi to Jammu taxi from ₹8,000 one way: about 590 km, 10–12 hours. Vehicle list, quote guide, Katra and Vaishno Devi tips, route map for 2027.",
    metaKeywords: [
      "delhi to jammu cab", "delhi to jammu taxi", "delhi to jammu taxi fare", "delhi to jammu cab price",
      "delhi to jammu by road", "delhi to jammu distance by car", "delhi to jammu one way taxi", "delhi to jammu round trip cab",
      "delhi to jammu tawi cab", "delhi airport to jammu taxi", "gurgaon to jammu cab", "noida to jammu taxi",
      "delhi to jammu innova", "delhi to jammu tempo traveller", "delhi to jammu vaishno devi taxi", "delhi to jammu cab 2027",
    ],
    updated: "2026-12-24",
    intro: `Temple bells by the Tawi, a fort on the ridge and the road onward to Katra and the Kashmir hills: Jammu is where many northern journeys begin. A **Delhi to Jammu taxi** collects your family at home and sets you down at your hotel, relative's house or the next stage of your pilgrimage.

The city is about **590 km** from Delhi, usually **10 to 12 hours** by road. **Go India Cab** publishes a starting one way fare of **₹8,000**, with larger cars and return trips quoted for your dates. Below are the vehicle choices, what a proper quote should list, the road, halts, places to see, the Vaishno Devi connection, documents and phone rules, and answers to common questions.`,
    sections: [
      h2("Delhi to Jammu at a Glance", `• **Road distance:** about 590 km.
• **Time in the car:** 10 to 12 hours, meals included.
• **Road type:** mostly wide highway through Haryana and Punjab.
• **Published starting fare:** ₹8,000 one way.
• **Onward to Katra:** roughly 45 to 50 km beyond Jammu.
• **Booking number:** +91-9792-000-555.`),
      h2("Delhi to Jammu Price List", `We show only figures we have published. The starting fare applies to the basic one way journey; other cars and return plans depend on date, days and pickup point, so they are quoted individually and confirmed in writing.`),
      { title: "Jammu Fare Table", level: 3, content: "", fareTable: true },
      h3("How is your Jammu quote worked out?", `1. **Vehicle chosen,** from a sedan up to a group van.
2. **Trip shape:** drop, return or a longer tour.
3. **Days and night halts** the car is with you.
4. **Kilometres,** including Katra or other side runs.
5. **Pickup locality** in Delhi NCR.
6. **Season,** since Navratri and summer are busy.

Send these six details and the figure comes back far more accurately than a guess over the phone.`),
      h3("Which charges should be listed separately?", `Ask about highway toll, state entry or permit charges for Punjab and Jammu and Kashmir, parking, driver allowance, late night running and GST. Each should be marked included or payable. Request the per kilometre rate for extra distance too, so a detour does not turn into a dispute.`),
      h2("Vehicle List for the Jammu Highway", `The road is good, so the choice is mainly about people, bags and how rested you want to feel.`),
      h3("Sedan (Dzire, Etios class)", `The usual pick for two or three adults travelling with suitcases. Comfortable at highway speed, with a separate boot.`),
      h3("Ertiga class", `Seats a family of five sensibly. Fold the rear row when fewer travel and the extra bags fit easily.`),
      h3("Innova Crysta", `Wider seats and an easier step in for parents and grandparents. A sound choice when the trip continues into hill roads.`),
      h3("Tempo Traveller", `For yatra groups and wedding parties. Confirm the seat count, luggage space and where the van can park in Jammu or Katra. Group options are listed under [Tempo Traveller hire from Delhi](/tempo-traveller-on-rent-in-delhi).`),
      h2("The Road from Delhi to Jammu", `**Out of the capital.** The car goes north through Sonipat and Panipat. Leaving early saves an hour of city crawl.

**Haryana.** Karnal, Kurukshetra and Ambala follow, with frequent fuel stations and food courts.

**Punjab.** Ludhiana and Jalandhar are the busy points; flyover works or office traffic can slow them.

**Pathankot.** The gateway to the north, a good place for a last long break.

**Into Jammu and Kashmir.** After the state boundary at Lakhanpur the highway runs past Kathua and Samba to the city.`),
      h3("What about the new expressway?", `The Delhi–Amritsar–Katra Expressway is being built in stages and is not something to plan your whole day around yet. Your driver uses whichever open sections and existing highways make sense on the date of travel. Ask about current status when you book rather than trusting an old headline.`),
      h3("Halts and timing", `A start before dawn usually reaches Jammu by evening. Breakfast near Karnal, lunch around Jalandhar and tea at Pathankot make a comfortable rhythm. In winter, fog on the plains can add hours, so a later start is often safer.`),
      h2("Night Drive or Day Drive?", `Many pilgrims like to leave in the evening, reach by morning and begin the walk at once. It saves leave but asks a great deal of the body, both yours and the driver's. If you choose it, confirm night charges, insist on rest halts and plan a few hours of sleep before climbing.

Daytime travel is calmer for elders and children and lets you eat properly on the way.`),
      h2("Katra and Vaishno Devi from Delhi", `Most devotees pass Jammu on the way to **Katra**, the base for the shrine of Mata Vaishno Devi. A registration card for the yatra is required, and ponies, battery vehicles and helicopter seats are managed by the shrine board and its operators, not by the cab. Check the board's official channels for rules and closures.

If Katra is your real destination, book the drop straight there on our [Delhi to Katra cab](/delhi-to-katra-cab-service) page instead of changing vehicles at Jammu.`),
      h2("Temples and Sights in Jammu City", `**Raghunath Temple** stands in the old city, a large complex with several shrines dedicated mainly to Lord Rama. Security checks apply.

**Bahu Fort** on the far bank of the Tawi holds a revered Kali shrine, with the **Bagh-e-Bahu** gardens giving a broad view of the city.

**Mubarak Mandi**, the old royal palace group, shows Dogra era architecture; parts may be closed for conservation.

**Amar Mahal** is a palace museum above the river, and **Ranbireshwar Temple** is a well known Shiva shrine. Confirm opening hours on the day.`),
      h2("Day Trips Around Jammu", `The twin lake areas of **Surinsar and Mansar** make a quiet half day. **Patnitop**, further into the hills, offers pine slopes and cooler air. **Shiv Khori**, a cave shrine reached with a walk, is popular with devotees. Each adds distance and time, so include it when you ask for the quote.`),
      h2("Two or Three Day Plans", `• **Two days:** drive up, darshan in the city the next morning, start back.
• **Three days:** add Katra and the Vaishno Devi walk, which needs a full day and sometimes a night.
• **Four days:** include Shiv Khori or Patnitop before returning.

Do not plan a long walk immediately followed by a twelve hour ride home. Keep a rest night between them.`),
      h2("Going On to Srinagar and Kashmir", `The highway continues from Jammu toward the valley. Weather and traffic rules can halt movement, especially in winter and during heavy rain, and local union rules may apply to sightseeing in some areas. Read our [Delhi to Srinagar cab](/delhi-to-srinagar-cab-service) page and ask us what is possible on your dates before fixing hotels.`),
      h2("Mobile Phones, ID and Permits", `Prepaid SIM cards issued outside Jammu and Kashmir generally do not work inside it. Postpaid connections usually do, so carry one in the group if you can, and save addresses before crossing the boundary.

Every adult should carry government photo identity. Foreign visitors need passport and visa and should check current registration requirements. Security checks on the highway are routine; keep documents within reach and cooperate calmly.`),
      h2("Best Months to Travel", `**March to June** is warm to very hot in Jammu city and busy with holiday traffic.

**July to September** brings monsoon rain and occasional slips on hill routes beyond the city.

**October and November** are pleasant, and the autumn Navratri draws large crowds to Katra.

**December to February** is cool, with dense fog on the plains in many weeks.`),
      h2("Travelling with Parents and Children", `Stop every two to three hours, even when nobody asks. Keep medicines, water and a light shawl in the cabin. Seat anyone prone to nausea in front. For the yatra, ask a doctor about heart, knee or breathing problems well before the trip, and do not let enthusiasm set the pace.`),
      h2("Pickup from Delhi NCR, Airport and Stations", `The journey can start in Delhi, Noida, Ghaziabad, Gurugram or Faridabad, at IGI Airport or at a railway station. We follow your arrival better when we have the train or flight details. After a late night landing, a few hours of rest before the road is wise.`),
      h2("Car or Train to Jammu Tawi?", `Trains to Jammu Tawi are popular and usually cheaper for a single traveller with a confirmed berth. A car wins when four or five people travel together, carry much luggage, want to halt at Kurukshetra or Amritsar, or cannot get seats in festival weeks. It also removes the station transfer at both ends.`),
      h2("Stopping at Amritsar or Kurukshetra", `A short detour adds meaning to the drive. Kurukshetra sits close to the highway and suits a morning halt. Amritsar needs a larger diversion and ideally a night, but the Golden Temple rewards it. Mention either at booking so the route, days and fare reflect it. Our [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service) page explains that city.`),
      h2("Food on the Way and in Jammu", `The highway through Haryana and Punjab is lined with dhabas serving parathas, curd and dal. In Jammu, try rajma with rice, kalari cheese and local sweets. Pilgrim areas often serve vegetarian food only. Eat lightly on the day of a climb and drink water steadily.`),
      h2("Who Takes a Taxi from Delhi to Jammu?", `**Pilgrim families** heading for Katra, who want one vehicle for children, grandparents and bags.

**Armed forces families** moving on leave or posting, often with trunks and household items that are awkward on a train.

**Students and employees** going home for festivals when berths are sold out.

**Holidaymakers** on the way to Patnitop or the Kashmir valley who prefer to break the journey in Jammu.

**Wedding guests** carrying gifts and formal clothes.

Each needs something slightly different, so say which you are. A boot full of trunks changes the car we suggest, and a pilgrim's timetable changes the departure hour we recommend.`),
      h2("Navratri and Peak Season Planning", `The spring and autumn Navratri periods bring very large numbers to the Vaishno Devi shrine. Roads near Katra slow down, rooms fill and helicopter seats go quickly. Summer school holidays are similar.

Fix the yatra registration and rooms first, then confirm the car. Build one spare day into the plan so that a crowded track or a rain stoppage does not force a rushed drive home. If your dates are flexible, a weekday outside the festival is markedly calmer and more comfortable for older devotees.`),
      h2("Luggage, Trunks and Extra Bags", `Measure your baggage honestly. Two large suitcases and two small bags fit a sedan well. Four large cases need an Ertiga with the last row folded or an Innova. Steel trunks and cartons take more room than soft duffels.

Keep jewellery, documents and medicines with you inside the cabin. Label bags if several families share one van. Restricted items must not be carried, as the highway has security checks, and licensed articles need their papers. Tell us about anything unusual before the day of travel rather than at the kerb.`),
      h2("Budgeting the Trip Beyond the Cab", `List the car fare as quoted, toll, state charges, parking, the driver allowance for halt nights, hotel rooms, meals, shrine related services and a small reserve. Ponies, porters, battery vehicles and helicopter seats are paid to their own operators.

Divide the car cost by the number travelling before comparing it with rail. For a family of five it can be closer than it first appears once station taxis and meals on board are added. Keep cash for small vendors, since digital payments can fail where networks are restricted or weak.`),
      h2("Winter Driving on This Route", `The difficulty in December and January is rarely snow on this stretch. It is fog across Haryana and Punjab. Visibility can drop to a few metres in the early hours. Start after it thins, keep the headlamps low and accept a later arrival.

Carry woollens, a flask and a blanket. If you continue into higher areas, ask about closures the previous evening. A driver who suggests waiting is protecting you, so do not argue for speed.`),
      h2("Summer Comfort in the Plains and Jammu", `May and June can be fiercely hot. Leave at dawn, keep drinking water, park in shade for halts and never leave a child or a pet in a closed car. Light cotton clothes and a cap help. Check that the air conditioner is working before you move off, and pause if anyone has a headache or feels faint.`),
      h2("Jammu as an Overnight Base", `Many travellers sleep in Jammu to break a long journey. Hotels cluster near the railway station, around the old city and along the highway. Station side rooms suit early trains, old city rooms put temples and bazaars within reach and highway stays make for a quick exit next morning.

Ask about parking, late check in and hot water. If you arrive after dark, share the hotel phone number so the driver can get directions without circling narrow lanes.`),
      h2("Shopping Before You Leave Jammu", `The old bazaars are known for dry fruit, walnuts, rajma from the hill districts, basmati rice and woollen shawls. Buy from established shops, check the packing date and ask for a bill. Keep food purchases sealed and away from shoes used on the trek. Leave a little boot space free on the way up if you plan to bring things home.`),
      h2("Mistakes to Avoid on a Jammu Road Trip", `Arriving with only a prepaid phone. Leaving the yatra registration to the last minute. Planning to drive all night and walk all day. Assuming the car goes right up to the shrine. Forgetting identity cards. Trusting a low phone quote without the exclusions in writing. Fixing a train or flight too tightly after the return. Each is easy to prevent when raised at booking.`),
      h2("Kathua, Samba and Village Drops", `Not every traveller is bound for the city centre. Many get down at Kathua or Samba, or in villages off the highway, all of which come before Jammu when arriving from Delhi. Name the exact place while booking, since the distance and the final turn differ for each.

Send a map pin, a nearby landmark and a local contact number. Village lanes can be narrow or unlit, so ask your family where a car of your size can safely stop. If several relatives are to be dropped at different points, list them in order, because every side run adds time and kilometres that should appear in the quote.`),
      h2("A Sample Darshan Timeline", `Here is one comfortable pattern, which you can adjust to your health and the season.

**Day one:** leave Delhi before dawn, reach Katra by evening and sleep.

**Day two:** begin the walk early, have darshan and return at your own pace, or stay the night on the route as rules allow.

**Day three:** rest in the morning, then see Raghunath Temple and Bahu Fort in Jammu.

**Day four:** set off for Delhi after breakfast or earlier.

Queues and weather can change these hours, so treat them as a guide and keep the driver informed by phone where your connection works.`),
      h2("Good Habits for a Shared Journey", `A long day in one car goes better with a few simple agreements. Decide who sits where and swap at the lunch halt. Keep the floor clear of loose bottles. Take turns choosing music and keep the volume low enough for the driver to hear horns. Ask before opening strong smelling food.

Give the driver a proper meal break and do not press for speed to make up lost time. Courtesy costs nothing and a rested driver is the best safety feature in any vehicle.`),
      h2("Changing or Cancelling Your Plan", `Leave is withdrawn, a relative falls ill or weather turns. Ask when you book how much notice a cancellation needs, what happens to any advance and whether the date can be moved. Keep the reply as a message you can show later.

If the change happens during the trip, speak to the driver and the booking desk before altering the route. An extra night or a longer road changes the bill, and agreeing the amount first keeps the journey friendly.`),
      h2("How to Book Your Jammu Cab", `1. Give the travel date and pickup address.
2. Name your drop in Jammu, or say if you continue to Katra.
3. Count travellers and bags.
4. Ask for a drop or a return with halt days.
5. Read the written fare and exclusions.
6. Receive the driver's name, phone and car number.

Call **+91-9792-000-555** or use the form. Navratri, summer holidays and long weekends should be booked well ahead.`),
      h2("Checks Before the Car Leaves", `Match the number plate with your confirmation. Glance at the tyres, ask about the spare wheel and check that the air conditioner or heater works. Note the odometer reading together. Agree on rest stops, music and smoking. Share your hotel's phone number with the driver and your live location with someone at home.`),
      h2("Coming Home to Delhi", `Settle the hotel bill the previous evening and set a leaving time. Allow a generous margin if a flight or office day follows, as traffic near Ambala and Delhi can build on Sunday evenings. After a yatra, sleep in the car is welcome but an extra night in Katra or Jammu is better for tired legs. Collect toll and parking slips and check under the seats.`),
    ],
    faqs: [
      { question: "What is the starting taxi fare from Delhi to Jammu?", answer: "The published one way fare starts at ₹8,000. Other vehicles and return trips are quoted for your dates and pickup point." },
      { question: "How many kilometres is Jammu from Delhi by road?", answer: "About 590 km, by way of Ambala, Ludhiana, Jalandhar and Pathankot." },
      { question: "How long does a Delhi to Jammu cab take?", answer: "Usually 10 to 12 hours including halts. Fog, rain and festival traffic can add more." },
      { question: "Can the same taxi go on to Katra?", answer: "Yes. Katra is about 45 to 50 km beyond Jammu, so mention it while booking." },
      { question: "Will my prepaid SIM work in Jammu?", answer: "Prepaid SIMs from other states generally do not work there. A postpaid connection is advisable." },
      { question: "Is a one way drop to Jammu available?", answer: "Yes, a drop can be booked. The return can be arranged later or included from the start." },
      { question: "Which car suits a family going for darshan?", answer: "An Ertiga suits four or five people. An Innova Crysta is better with elders or heavy luggage." },
      { question: "Are toll and permit charges included?", answer: "Check your written quote. Toll, entry charges and parking are often payable separately." },
      { question: "Is it better to travel to Jammu by night?", answer: "Night travel saves time but is more tiring. Day travel is safer and easier for children and elders." },
      { question: "Do we need ID for this journey?", answer: "Yes, every adult should carry government photo identity for checks and hotel registration." },
      { question: "Can we add Amritsar to the trip?", answer: "Yes. It needs extra distance and preferably a night, which will be reflected in the quote." },
      { question: "Is Delhi Airport pickup possible?", answer: "Yes, send your flight number and arrival time and the driver meets you at arrivals." },
      { question: "When should a yatra group book?", answer: "Book several weeks ahead for Navratri and summer holidays, and at least one week ahead otherwise." },
      { question: "Is the Delhi to Katra expressway open fully?", answer: "It has been under construction in stages. Confirm the current status before you travel." },
      { question: "Does the car go up to the Vaishno Devi shrine?", answer: "No. The road journey ends at Katra, and the way to the shrine is by foot or the shrine area's own services." },
      { question: "Where can we halt overnight on the way?", answer: "Pathankot, Jalandhar or Kurukshetra are practical halts, depending on your start time and plans." },
      { question: "Is the highway to Jammu good?", answer: "It is mostly a wide highway through Haryana and Punjab, with slower patches near busy towns and works." },
      { question: "Can relatives book the cab for someone travelling?", answer: "Yes. Share the traveller's name, a reachable number, the pickup address and the date." },
      { question: "Will the driver wait while we do the yatra?", answer: "On a return booking the car waits for the agreed days. Halt charges are stated in your quote." },
      { question: "Can you drop us at Kathua or Samba instead of Jammu?", answer: "Yes. Both fall on the way, so share the exact address and it will be quoted as your drop point." },
      { question: "How many days are needed for a Vaishno Devi trip from Delhi?", answer: "Three to four days is comfortable, including travel, the walk and a rest night." },
      { question: "Should we pay an advance for the Jammu cab?", answer: "Follow the terms in your written quote, and ask how the advance is treated if your dates change." },
      { question: "Can we change the travel date after booking?", answer: "Ask the booking desk as early as possible. Availability and any charge depend on the terms in your quote." },
      { question: "Can we carry offerings and extra bags?", answer: "Yes, mention the amount of luggage so a car with enough space is sent." },
    ],
    fareTable: [
      { carType: "Starting fare (entry car)", capacity: "4 Seater", oneWay: "₹8,000", roundTrip: "On request", extraKm: "On request" },
      onRequest("Sedan (Dzire/Etios)", "4 Seater"),
      onRequest("SUV (Ertiga)", "6 Seater"),
      onRequest("Innova Crysta", "6 Seater"),
      onRequest("Tempo Traveller", "12 Seater"),
    ],
  }
}
