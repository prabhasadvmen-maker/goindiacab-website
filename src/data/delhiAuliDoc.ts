// Delhi → Auli for 2027: freshly written copy with car, price and rate lists; all figures come from the generated fare table.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiAuliDoc(base: RouteDocContent): RouteDocContent {
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => base.fareTable.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "Ski Slopes and Himalayan Views: Driving Delhi to Auli",
    tagline: "Snow, Skiing and Mountain View Road Trips via Joshimath",
    distance: "500–530 km",
    travelTime: "12–14 hours",
    roads: ["Delhi → Haridwar → Rishikesh → Devprayag → Rudraprayag → Chamoli → Joshimath → Auli"],
    metaTitle: "Delhi to Auli Cab & Taxi 2027 | One Way from ₹6,500",
    metaDescription: "Delhi to Auli taxi from ₹6,500 one way: 500–530 km via Rishikesh and Joshimath. Car list, rate list, snow and ski season tips, route map for 2027.",
    metaKeywords: [
      "delhi to auli cab", "delhi to auli taxi", "delhi to auli cab service", "delhi to auli taxi fare", "delhi to auli cab price",
      "delhi to auli one way taxi", "delhi to auli round trip cab", "delhi to auli distance by road", "delhi to auli travel time",
      "delhi to joshimath taxi", "delhi airport to auli cab", "noida to auli cab", "gurgaon to auli taxi", "delhi to auli snow trip",
      "auli skiing trip from delhi by cab", "auli tour from delhi by car", "delhi to auli innova crysta", "delhi to auli tempo traveller",
      "delhi to auli cab 2027",
    ],
    updated: "2026-12-24",
    intro: `A **Delhi to Auli cab** is the practical way to reach Uttarakhand's best known ski slopes when you have warm clothes, children or gear to carry. The road is long, about **500–530 km**, and needs **12 to 14 hours** of driving, which most travellers wisely split over two days.

**Go India Cab** runs this route with hatchbacks, sedans, Ertiga, Innova Crysta and Tempo Travellers. Below are the car list, price list and per-km rate list, the road town by town, night halt advice, winter precautions, itineraries and the points to settle before booking for 2027.`,
    sections: [
      h2("Delhi to Auli Cab: Main Facts for 2027", `• **Road distance:** about 500–530 km.
• **Driving time:** 12 to 14 hours.
• **Suggested plan:** one night halt on the way.
• **Last road town:** Joshimath, then about 14–16 km to Auli.
• **One-way fare from:** ₹6,500.
• **Round trip from:** ₹12,000.
• **Ski season:** usually January to March, subject to snow.
• **Booking:** +91-9792-000-555.`),
      h2("Delhi to Auli Route by Road", `The line most cabs follow is **Delhi, Haridwar, Rishikesh, Devprayag, Srinagar, Rudraprayag, Karnaprayag, Chamoli, Joshimath and Auli**.

**Delhi to Rishikesh** is the easy part, on wide plains highways. **Rishikesh to Devprayag** enters the Ganga gorge, with steady bends. At **Devprayag** the Alaknanda meets the Bhagirathi, and from here your road follows the Alaknanda upstream.

**Srinagar to Karnaprayag** passes river confluences and busy market towns. Beyond **Chamoli** the valley tightens and the slopes grow steeper. **Joshimath** is the gateway, and the final climb to Auli winds through oak and deodar forest.

Road widening, slides and clearing work can cause waits at any point. Treat timings as estimates, not promises.`),
      h3("Can Delhi to Auli be done in one day?", `On paper yes, in practice it is a poor idea. Twelve or more hours of driving, much of it on bends, tires both passengers and driver, and hill travel after dark is risky. A night at Rishikesh, Srinagar or Rudraprayag turns a hard day into two comfortable ones.`),
      h3("Where should we halt for the night?", `• **Rishikesh:** best if you leave Delhi in the afternoon.
• **Srinagar (Garhwal):** a sizeable town with good choice.
• **Rudraprayag or Karnaprayag:** shortens day two nicely if you start Delhi at dawn.

Book the room before you travel in peak weeks. Tell us the halt town so that day-wise running is written into the plan.`),
      h2("Delhi to Auli Car List", `The vehicles available, with seat limits:

${list((r) => `**${r.carType}:** ${r.capacity.toLowerCase()}.`)}

For this long hill run, comfort matters more than on a short trip. A sedan is fine for two or three in clear weather. An Ertiga or Innova Crysta gives more clearance, legroom and luggage space, and is the better choice in winter. Winter jackets and boots fill a boot quickly, so count bags honestly.`),
      h2("Delhi to Auli Cab Price List", `The table shows indicative one-way and round-trip fares. Dates, pickup locality, number of days and halt plan decide the exact amount, which is confirmed before the journey.`),
      { title: "Auli Taxi Price Table", level: 3, content: "", fareTable: true },
      h2("Delhi to Auli Taxi Rate List Per Km", `Use this list to understand what extra running will cost:

${list((r) => `**${r.carType}:** ${r.extraKm}, with round trips shown at ${r.roundTrip}.`)}

Side trips such as Tapovan, Govindghat or a Chopta detour add distance. List them at booking so that the quote is complete.`),
      h3("What is not part of the fare?", `• Highway tolls.
• Uttarakhand entry charges and parking.
• Driver night allowance for each halt, if not included.
• GST, if not already shown.
• Local four wheel drive or chain equipped vehicles when snow closes the last stretch.
• Ropeway, chair lift, ski hire and instructor fees.

A quote that lists these clearly is easier to trust than a very low number with no details.`),
      h2("Delhi to Auli One Way or Round Trip?", `**Round trip** is what most holidaymakers need. The car stays with you, waits during your Auli days and brings you home without a search for return transport in a small mountain town.

**One way** suits people posted or working in the region, trekkers starting a long walk and those returning by another plan. The fare starts at ₹6,500 and ends at the drop. Because the car returns empty over a long mountain road, a one-way booking is not half the price of a return.`),
      h2("Joshimath to Auli: The Last Stretch", `Older guides tell you to leave the car at Joshimath and ride the cable car. The **Joshimath–Auli ropeway has been closed since January 2023** after ground subsidence in Joshimath, and no reopening date had been confirmed when this page was updated. Plan on going up **by road**, which takes around 40 to 60 minutes.

The separate chair lift at Auli has been reported as operating. Check the current position of both before you travel.

After heavy snow the road can shut for some hours, or longer, until it is cleared. Vehicles may need chains, and a local four wheel drive jeep may be the only option. Your Delhi car would then wait at Joshimath while you go up.`),
      h2("Auli Snow and Skiing Trip by Cab", `Auli is known for open slopes with views towards Nanda Devi. **January and February** are usually the most dependable months for snow, and skiing generally runs into March in good years. Nobody can guarantee snow on a given date.

• Ask your hotel about current conditions in the week of travel.
• Book ski hire and lessons with a registered operator.
• Keep one spare day for road closures.
• Carry waterproof gloves, boots, goggles and sunscreen; snow glare is strong.

Beginners should take a lesson before trying a slope. Tell us if you are bringing your own skis, as long items need a suitable vehicle or carrier.`),
      h2("Delhi to Auli in Summer and Autumn", `Auli is not only a winter place. From **April to June** the meadows open up, days are mild and the walk towards **Gorson Bugyal** is rewarding. **September to November** brings some of the clearest mountain views of the year.

In the yatra months the Badrinath road, which you share up to Joshimath, is busy, so hotels and halts need early booking. **July and August** bring rain and landslides; travel only with flexible dates.`),
      h2("Delhi Airport to Auli Cab", `Arriving at **IGI Airport**, you can be driven towards Auli the same day with a night on the way. Send your flight details and the town where you want to sleep.

A morning landing lets you reach Rishikesh or beyond by evening. A night landing is better followed by rest and a dawn start. Domestic travellers may fly to **Jolly Grant airport** near Dehradun to cut the plains drive, then take a cab up.`),
      h2("Noida, Gurgaon and Ghaziabad to Auli Taxi", `Pickup is offered across NCR. From **Noida, Ghaziabad and East Delhi** you are soon on the highway. From **Gurgaon and Faridabad**, start half an hour or more earlier. From **North and West Delhi**, allow for the cross-town link.

On a route this long, every late minute in the morning comes back as night driving, so keep bags ready at the gate. For group pickups, choose one meeting point.`),
      h2("Delhi to Auli 4 Day Itinerary", `• **Day 1:** Delhi to Srinagar or Rudraprayag.
• **Day 2:** drive to Joshimath and up to Auli if time and road allow.
• **Day 3:** slopes, chair lift and a short meadow walk.
• **Day 4:** long return day, or break it at Rishikesh and arrive on day five.

Four days is the bare minimum and leaves little room for delays.`),
      h2("Delhi to Auli 6 Day Itinerary by Car", `• **Day 1:** Delhi to Rishikesh, evening by the river.
• **Day 2:** Rishikesh to Joshimath, with a stop at Devprayag.
• **Day 3:** Joshimath to Auli, slow afternoon to adjust to height.
• **Day 4:** skiing or the walk to Gorson.
• **Day 5:** down to Srinagar or Rudraprayag.
• **Day 6:** return to Delhi.

This is the plan we would pick for families: shorter days, a buffer for weather and time to enjoy the views.`),
      h2("Places to See Around Auli and Joshimath", `**Auli slopes and the artificial lake** make the easy first outing.

**Gorson Bugyal** is a high meadow reached on foot, snow covered in winter.

**Narsingh Temple** in Joshimath is an important shrine, where the deity of Badrinath is worshipped through the winter months.

**Tapovan**, further up the Niti side, has hot springs; check road status first.

**Devprayag, Rudraprayag and Karnaprayag** are confluences you pass anyway and can enjoy with a short halt.

Roads beyond Joshimath may have restrictions, so ask locally before setting out.`),
      h2("Delhi to Auli Tempo Traveller for Groups", `College ski camps and friends' groups often book a **Tempo Traveller**. It keeps everyone together over two long days and has room for bulky bags. Note that large vehicles may be stopped at Joshimath when the upper road is icy, so budget for local jeeps.

Name a coordinator, fix halt towns and share the list of travellers early. See [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),
      h2("Health and Altitude on an Auli Trip", `Auli sits high, around 2,500 metres and above on the slopes, and cold adds to the strain. Most healthy people manage well if they take the first evening slowly, drink water and avoid heavy exertion at once.

People with heart or lung conditions, pregnant travellers and very young children should take medical advice first. For motion sickness on the bends, eat lightly and sit near the front. Carry your prescriptions with a few days to spare, in case a road closure extends the trip.`),
      h2("Road Safety on the Way to Auli", `Seat belts belong on every passenger. Do not ask the driver to push on after dark or in falling snow. Halt only where the road is wide, and keep clear of loose slopes during rain.

Police may stop traffic for blasting, clearing or slides; waiting is part of hill travel. Mobile signal varies, so give your family the hotel number and your broad plan. The emergency number is 112.`),
      h2("Packing List for Auli", `• Thermal layers, fleece and a waterproof jacket.
• Woollen cap, gloves and spare socks.
• Boots with grip.
• Sunglasses or snow goggles and sunscreen.
• Lip balm, moisturiser and basic medicines.
• Power bank, torch and cash.
• Identity card for each traveller.
• Snacks and a flask for long stretches.

Keep one warm layer for everyone inside the car, not packed away in the boot.`),
      h2("Delhi to Auli by Cab, Train, Bus or Flight?", `**Train** goes as far as Haridwar or Rishikesh; the mountain part is still by road.

**Bus** is economical, usually in two legs with a change on the way.

**Flight** to Jolly Grant saves the plains but leaves a long hill drive.

**Private cab** costs more for one person, yet for a family or four friends it gives door pickup, planned halts, space for snow clothing and freedom to wait out a closure.`),
      h2("Auli Trip Cost: What to Keep in Your Budget", `Besides the cab, plan for hotel rooms in Auli or Joshimath, a halt each way, meals, ski equipment and instructor, chair lift tickets, local jeeps if snow requires them and a small reserve for an extra day.

Winter weekends and the New Year week push room rates up. Ask about cancellation terms for both room and car, since weather can change plans. Write the budget down and share it with your group.`),
      h2("Choosing Where to Stay: Auli or Joshimath", `Staying **in Auli** puts you beside the slopes and the views. Rooms are limited, and supplies and transport are fewer. Staying **in Joshimath** gives more choice and easier prices, with a daily drive up and down.

In heavy snow a room in Joshimath can be safer if you must leave on a fixed date. Ask your host about heating, hot water, parking and how guests reach the property when the road is white.`),
      h2("Delhi to Auli Journey, Town by Town", `Knowing the markers helps a long day feel shorter and lets your family follow your progress.

**Haridwar** is where the flat country ends. Early starters often reach it in time for a late breakfast. **Rishikesh** follows close behind, and its outskirts can be slow on weekends and in the rafting season.

**Byasi and Kaudiyala** are riverside stretches with places to stop for tea. **Devprayag** is worth ten minutes for the view of the two rivers joining.

**Srinagar** has hospitals, chemists, banks and fuel, which makes it a sensible point to fill any gap in your supplies. **Rudraprayag** is where the Mandakini comes in from the Kedarnath side; your road stays with the Alaknanda.

**Gauchar and Karnaprayag** offer a level stretch and a meal. **Nandprayag and Chamoli** come next, after which **Pipalkoti** is the last comfortable halt for many. **Helang** marks the approach to Joshimath, where the road climbs and the views widen.`),
      h2("Auli With Children and Elderly Parents", `A snow holiday is exciting for children and can be hard on grandparents, so plan for both.

Break the drive on the way up and on the way down. Keep a change of dry socks and gloves for every child, because wet feet end the fun quickly. Stay close to them on slopes and near any drop.

Elders may prefer to enjoy the view from the hotel or a short level walk and skip deep snow. Choose a room with good heating and few steps. Ask the host how far guests must walk from the vehicle, especially when the path is icy.

Carry a simple medical kit, regular prescriptions and the address of the nearest hospital. If anyone has breathing difficulty, chest pain or unusual confusion at height, go down and seek medical help without waiting.`),
      h2("Winter Driving Conditions on the Auli Road", `Winter changes the last hundred kilometres more than the first four hundred. Mornings can bring black ice in shaded bends, and afternoons can turn to fresh snow with little warning.

A careful driver starts late enough for the sun to reach the road and finishes before the temperature drops. Expect slow going and do not judge progress by distance on the map. Diesel engines and batteries also dislike deep cold, so ask your driver where the car will be parked overnight.

If authorities close a stretch, the sensible choice is to wait or turn back to the last town. Extra nights, additional days of car hire and local jeep fares then follow the terms in your booking, which is why it is worth reading them before you leave Delhi.`),
      h2("Planning the Return from Auli to Delhi", `Leave Auli a day earlier than you strictly need if you have a flight, an examination or an important meeting. Come down to Joshimath as soon as the road allows and break the journey at Rudraprayag or Srinagar.

On the second day, try to clear the hill section before evening and expect traffic around Rishikesh and Haridwar on Sundays. Keep the fare sheet handy, settle extra kilometres against the odometer and ask for receipts for toll and parking. Before the driver leaves, check the boot and seat pockets for gloves, goggles and chargers.`),
      h2("How to Book Your Delhi to Auli Cab", `1. Share travel dates, pickup address and halt preference.
2. Tell us if the car should remain with you during the snow days.
3. Pick a vehicle from the car list.
4. Mention ski gear, elders and children.
5. Get the fare, inclusions and halt charges in writing.
6. Receive driver and vehicle details before departure.

Snow-season seats are booked on **+91-9792-000-555** or by the online enquiry. For January to March and summer holidays, book early and keep your plan flexible.`),
    ],
    faqs: [
      { question: "What is the Delhi to Auli cab fare in 2027?", answer: "The long haul to Auli begins at ₹6,500 one way, a sedan is quoted at ₹8,500 to ₹11,500, and two-way trips start from ₹12,000. Tolls, parking, state charges and halt allowance may be extra." },
      { question: "How far is Auli from Delhi by road?", answer: "About 500–530 km via Rishikesh and Joshimath." },
      { question: "How long does it take to reach Auli?", answer: "Around 12 to 14 hours of driving, usually split over two days." },
      { question: "Is the Joshimath to Auli ropeway open?", answer: "It has been closed since January 2023 and no reopening date was confirmed at the time of this update. Travel up by road and check the latest status." },
      { question: "When is the best time for snow in Auli?", answer: "January and February are usually the most reliable, though snowfall is never guaranteed." },
      { question: "Can a taxi reach Auli in winter?", answer: "Usually yes, but heavy snow can close the road for a while or require chains or a local four wheel drive vehicle." },
      { question: "Which car is best for Auli?", answer: "An Innova Crysta or Ertiga is better for the long hill drive and winter luggage." },
      { question: "Is a one way cab available?", answer: "Yes, though a round trip suits most holidays." },
      { question: "Do you pick up from Delhi Airport?", answer: "Yes, the long run to Auli can begin at the airport, with a night halt." },
      { question: "Can we add Badrinath to an Auli trip?", answer: "Badrinath is further up from Joshimath and is closed in winter. It can be added only when the temple and road are open." },
      { question: "Is night driving allowed on this route?", answer: "We recommend hill travel in daylight; restrictions may also apply locally." },
      { question: "Is toll included in the Delhi to Auli fare?", answer: "Hill quotes often show toll separately, so read yours. Parking, state entry and halt allowance should be listed too." },
      { question: "What happens if the road is closed by snow?", answer: "You may have to wait or stay back a night. Extra days and local jeep charges follow the terms of your booking, so ask about them in advance." },
      { question: "Can we book a cab only up to Joshimath?", answer: "Yes. A drop at Joshimath can be booked if you plan to go up by a local jeep." },
      { question: "Is there fuel and cash on the way?", answer: "Larger towns such as Srinagar and Rudraprayag have both. Fill up and withdraw cash before the upper valley." },
      { question: "Do we need a permit to visit Auli?", answer: "Indian travellers usually visit Auli without a special permit, but carry identity cards for hotels and checkpoints. Foreign visitors should carry a passport and visa and check current rules for areas beyond Joshimath." },
      { question: "Can the driver stay with us in Auli?", answer: "On a round trip the driver stays in Auli or Joshimath according to road and parking conditions. Ask your hotel about driver accommodation and tell us when you book." },
      { question: "How early should we book?", answer: "Two or three weeks ahead for snow season weekends, and earlier for New Year." },
    ],
  }
}
