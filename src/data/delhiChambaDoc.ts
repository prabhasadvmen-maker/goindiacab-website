// Delhi → Chamba for 2027: written from scratch around the old Ravi valley town. Fares come from the generated table.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiChambaDoc(base: RouteDocContent): RouteDocContent {
  const t = base.fareTable
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => t.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "Skip the Bus Changes and Ride Straight into Old Chamba",
    tagline: "One Car from Delhi to the Temple Town on the Ravi",
    distance: "580–650 km",
    travelTime: "11–14 hours",
    metaTitle: "Delhi to Chamba Taxi Fare 2027 | From ₹9,000",
    metaDescription: "Delhi to Chamba taxi from ₹9,000 one way: 580–650 km, 11–14 hours. Price list, car list, per km rates, temple and Minjar fair tips and map, 2027.",
    metaKeywords: [
      "delhi to chamba cab", "delhi to chamba taxi", "delhi to chamba taxi fare", "delhi to chamba cab price",
      "delhi to chamba himachal by road", "delhi to chamba distance by car", "delhi to chamba one way cab", "delhi to chamba round trip taxi",
      "delhi to chamba via dalhousie", "delhi to bharmour taxi", "delhi airport to chamba taxi", "gurgaon to chamba cab",
      "noida to chamba taxi", "delhi to chamba innova", "chamba minjar fair taxi from delhi", "delhi to chamba cab 2027",
    ],
    updated: "2026-12-24",
    intro: `Stone temple spires, a wide green ground in the middle of town and the Ravi rushing below: Chamba is one of the old hill capitals of the Himalaya and still feels lived in rather than staged. Getting there by public transport means a train or bus to Pathankot and another long ride after it. A **Delhi to Chamba taxi** removes those changes.

The distance is about **580–650 km** and the day takes **11 to 14 hours**. **Go India Cab** arranges hatchbacks, sedans, Ertiga and Innova cars for drops and return trips. Here you will find the price list, the vehicle choices, the road, what to see in and around town, itineraries, seasonal cautions and the things to settle before booking.`,
    sections: [
      h2("Chamba Journey Snapshot", `• **Kilometres from Delhi:** 580–650.
• **Hours to allow:** 11–14.
• **Rail head on the way:** Pathankot.
• **Lowest one way figure:** hatchback, ${t[0]?.oneWay}.
• **Nights to plan:** three or more.
• **Bookings:** +91-9792-000-555.`),
      h2("The Road to Chamba in Four Parts", `**The highway run.** Delhi to Ambala through Panipat and Karnal is quick in the early hours.

**Across Punjab.** The car continues to Pathankot, where most travellers eat and stretch.

**Into the hills.** The road climbs toward the Dalhousie side, with sharp bends and forest.

**Down to the river.** The last part drops to the Ravi valley and follows it into town. Depending on conditions, the driver may go through Dalhousie or take a turn that passes below it.`),
      h3("Should you halt overnight?", `For most families the answer is yes, either near Pathankot or in Dalhousie. It splits a very long day, keeps the hill section in daylight and leaves you fresh for the town. Young, fit groups who start before dawn can finish in one go, but should not expect to sightsee that evening.`),
      h3("Departure hour and breaks", `Leave between four and five in the morning. Take a short stop every two to three hours and one unhurried meal. The driver is working the whole day, so never ask for the rest break to be skipped.`),
      h2("Chamba Cab Price List", `The ranges are indicative. Dates, pickup locality, number of halt days and side trips decide the final sum.`),
      { title: "Chamba Fare Table", level: 3, content: "", fareTable: true },
      h3("Vehicle wise rate list", `${list((r) => `**${r.carType}** (${r.capacity}) costs ${r.oneWay} for a drop, ${r.roundTrip} for a return and ${r.extraKm} for added distance.`)}

Outings to Khajjiar, Bharmour or a high pass are not small detours. Mention them at enquiry so they are priced from the start.`),
      h3("What sits outside the basic price", `Toll, state entry tax, parking, extra kilometres and late night charges are usually billed in addition. The driver's allowance and fuel are covered as your quote describes. Ask about GST, cancellation and how halt days are counted, and keep the reply.`),
      h2("Vehicle List: Matching Car to Journey", `This is one of the longer hill runs from Delhi, so space and seat comfort count for a lot.`),
      h3("Hatchback", `The lowest fare. Workable for two light travellers, tiring for tall people over this many hours.`),
      h3("Sedan", `A comfortable highway companion with a proper boot. Best for two or three adults with medium luggage.`),
      h3("Ertiga", `A family car that manages five people and soft bags, with better all round views than a sedan.`),
      h3("Innova", `Our usual suggestion for Chamba. It takes the long hours and uneven patches well and lets older passengers sit without cramping.`),
      h2("Temples of Chamba", `The **Lakshmi Narayan** group near the old palace is the heart of the town, a line of stone shikhara temples dedicated to Vishnu and Shiva, several of them many centuries old. Go in the morning when priests are at their rituals and the stone is cool.

The **Champavati** temple remembers the daughter of Raja Sahil Varman, who is linked with the founding of the town. The **Chamunda Devi** shrine sits on a spur above, with a fine view over roofs and river. **Sui Mata** honours a queen of local legend. Dress modestly and leave shoes where asked.`),
      h2("Chaugan, Museum and Old Bazaars", `The **Chaugan** is the long open lawn around which daily life turns. Families sit out in the evening and fairs gather here. Access to parts of it may be limited in some months to protect the grass.

The **Bhuri Singh Museum** displays miniature paintings of the hill schools, carved stones and old copper plate records. Check the weekly holiday before going. In the lanes nearby, look for Chamba rumal embroidery, finished so that both faces match, and leather slippers made by local craftsmen.`),
      h2("Minjar Fair and Other Occasions", `The **Minjar** fair in the monsoon, usually late July or early August, fills the town for about a week with processions, music and stalls, ending with the offering of minjar tassels to the river. It is colourful and crowded, and it coincides with heavy rain.

Confirm the 2027 dates from an official notice. Book room and car early, keep a spare day for road delays and expect diversions near the Chaugan.`),
      h2("Day Trips: Khajjiar, Dalhousie and Saho", `**Khajjiar**, the meadow among deodars, is a short mountain drive and pairs well with a slow lunch. **Dalhousie** offers churches and level walks; see the [Delhi to Dalhousie cab](/delhi-to-dalhousie-cab-service) page. **Saho**, up a side valley, has an old Shiva temple and village scenery. Choose one outing per day.`),
      h2("Bharmour and the Manimahesh Country", `**Bharmour**, an earlier capital, lies deeper in the mountains with its Chaurasi temple complex. The road is narrow and can be blocked by slides. It is the base side for the **Manimahesh** pilgrimage, which takes place in a limited season around late summer under administrative rules, with registration and a trek.

Do not treat it as a casual add on. Tell us your dates, check official advisories and keep at least two extra days.`),
      h2("High Passes: A Word of Caution", `Travellers ask about the Sach Pass toward Pangi. It opens only for a short window in the warmer months, the surface is rough and an ordinary outstation car may not be permitted or suitable. A local four wheel drive vehicle is usually the right answer. Our outstation fare does not assume such roads.`),
      h2("Three Days Based in Chamba", `• **Day one:** arrive, walk the Chaugan at dusk.
• **Day two:** temples and museum in the morning, bazaar and Chamunda view later.
• **Day three:** Khajjiar outing.
• **Day four:** start the return early.

With a fifth day, add Saho or a night in Dalhousie on the way down.`),
      h2("Choosing Your Month", `**March to June** is warm in the valley, warmer than most people expect, with cooler hills around.

**July to September** brings rain, fairs and road risk.

**October and November** are clear and comfortable.

**December to February** is cold, with snow on the higher routes toward Dalhousie on some days.`),
      h2("Where to Stay", `Rooms near the Chaugan let you walk everywhere. Riverside and hillside homestays are quieter but may involve steps. Dalhousie makes an alternative base for those who like cooler air, at the price of a daily drive. Ask about parking, hot water and dinner before paying.`),
      h2("Pickup Across Delhi NCR", `The journey can begin at your home in Delhi, Noida, Ghaziabad, Gurugram or Faridabad, at IGI Airport or at a main railway station. Send a pin or your arrival details. Night arrivals should rest and set off at dawn.`),
      h2("Meeting the Car at Pathankot", `If you prefer a train for the plains, we can quote from Pathankot or Chakki Bank. Share the train number and coach. Allow for delay, especially in foggy winter weeks. Compare that with a direct car, which needs no connection and carries your luggage all the way.`),
      h2("Health and Comfort on the Long Climb", `Eat light before the bends, keep water handy and sit anyone prone to sickness in front. Fresh air helps. Older travellers should carry prescriptions and get medical advice before a long hill journey. Stop whenever someone needs it; arriving twenty minutes later matters little.`),
      h2("A Short History Before You Arrive", `Chamba was a princely hill state for many centuries. Tradition holds that Raja Sahil Varman moved the capital from Bharmour down to this shelf above the Ravi around the tenth century and named it after a daughter, Champavati. Because the mountains shielded it, many temples, records and crafts survived that were lost elsewhere.

Knowing this changes how the town looks. The old palace, the copper plate grants kept in the museum and the carved temple walls are chapters of one long story. Half an hour of reading before the trip makes the walk through the lanes far richer, and local guides can add family tales that no book holds.`),
      h2("A Half Day Walking Route in Town", `Begin at the Chaugan in the cool of the morning. Climb to the Lakshmi Narayan temples and spend time looking at the carvings. Walk on to the museum once it opens. Break for tea near the market, then browse for embroidery and slippers.

Keep the steeper climb to Chamunda for late afternoon, or let the car take you part of the way. The centre is compact, so most of this is done on foot. Wear shoes that slip off easily for temples and still grip on stone steps.`),
      h2("Buying Chamba Rumal and Crafts", `A true hand embroidered rumal takes many days of work, and the price reflects it. Ask whether a piece is done by hand, turn it over to see that both sides match and enquire about women's cooperatives or training centres. Machine copies are cheaper and should be sold as such.

Metal work, painted items and leather footwear are other choices. Pack textiles flat in a dry bag. Buying directly from a maker keeps the skill alive and usually gives you a story to take home with the object.`),
      h2("Riverside Time and Chamera Reservoir", `The Ravi is strong and cold, and its level can change when dams release water, so enjoy it from marked places only. Downstream, the Chamera reservoir offers boating when operators are running. It can be taken as a halt on the way in or out if your route passes that side. Check timing with the driver, because a detour adds kilometres and daylight is precious on hill roads.`),
      h2("Travelling with Children", `Long rides test young patience. Carry story audio, a small game and a familiar blanket. Stop where there is open space to run. In town, the Chaugan gives children room, while steps near temples and river edges need a firm hand.

Keep the child's usual medicines, a thermometer and rehydration salts in the cabin bag. Ask your hotel about warm water and simple food. A night halt on the way up is worth its cost with a toddler on board.`),
      h2("Office Teams and Larger Parties", `Groups can request a Tempo Traveller, priced on demand by seats and number of days. Large vehicles cannot enter every lane, so confirm where it may halt near your stay and arrange help with luggage. One coordinator should hold the passenger list, share pickup points and settle the final bill. See [Tempo Traveller on hire](/tempo-traveller-on-rent-in-delhi) for seating choices.`),
      h2("Network, Cash and Power", `Mobile service works in the town and fades in side valleys. Save an offline map and your host's number. Digital payments are common near the market, but carry notes for parking, small eateries and village shops. During storms the power can fail, so keep a charged power bank and a torch. Those who must work online should ask the property about backup before booking.`),
      h2("Driver Etiquette That Makes Trips Smoother", `Share the plan each morning. Give a clear reporting time and keep to it. Offer a proper meal break and do not ask for extra speed on bends. If weather looks doubtful, listen to the driver's judgement and a local advisory over your own schedule.

A return booking means the same person is with you for several days, so small courtesies pay back many times. Settle disagreements about kilometres with the odometer readings noted at the start, not from memory at the end.`),
      h2("Mistakes That Cost a Day", `Assuming Chamba is just beyond Pathankot. Planning Bharmour without spare days. Arriving in fair week with no room booked. Leaving Delhi late and reaching the hills after dark. Relying only on card payments. Carrying hard suitcases into a small boot. Each has a simple cure if raised while booking.`),
      h2("Winter Travel Notes for the Valley", `The town itself sits low enough to stay milder than Dalhousie, yet mornings are sharp and old houses hold the cold. Snow is more likely on the higher road between the two, and a frosty stretch can shut it for some hours. The driver may then choose the lower turn.

Travel with woollens, a flask and a blanket in the cabin. Start after the fog lifts on the plains, or halt short of the hills and climb in sunshine. Ask your hotel about heaters and hot water, and keep one spare day before anything fixed in Delhi. Quiet lanes and clear light are the reward for those who come in this season.`),
      h2("Returning Through Amritsar or Dharamshala", `A week's leave lets you come home a different way. [Amritsar](/delhi-to-amritsar-cab-service) lies on the plains side of Pathankot and offers the Golden Temple and a lively food scene. [Dharamshala](/delhi-to-dharamshala-cab-service) adds monasteries and tea slopes, though the hill road between takes most of a day.

Ask for the full loop as one quotation, listing every night halt. It is easier to price kilometres once than to add them one by one on the road, and the same driver will know your luggage and your pace.`),
      h2("Questions to Ask Before Paying an Advance", `Which vehicle model is promised, and will a similar one be substituted? Is the fare for a drop or a return? How many days and kilometres does it cover? Are toll, tax, parking and night running included? What happens if a landslide forces a longer road? How much notice is needed to cancel?

Put these in one message and keep the answers. A clear written reply is worth more than a low figure given over the phone.`),
      h2("How to Reserve the Chamba Taxi", `1. Give your travel dates and pickup point.
2. Name your stay or the village you want.
3. Count passengers and bags.
4. Pick a drop or a return with halt days.
5. Check the written fare and its exclusions.
6. Save the driver and vehicle details.

Phone **+91-9792-000-555** or use the form. Minjar week and summer holidays call for early booking.`),
      h2("Travelling Home to a Chamba Village", `Many riders on this route are going back to family. For them the last few kilometres matter most. Give the village name, the nearest market and a relative's number. Village roads can be steep or unfinished, so ask at home how far a car of your size can go.

Boxes of gifts, appliances or wedding shopping need boot space, so mention them. If relatives travel on different days, two separate drops may suit better than one large vehicle.`),
      h2("Food of the Chamba Valley", `Look for madra, a rich curd based dish with rajma or chickpeas, served at feasts and in some eateries. Chamba is also known for chukh, a sharp chilli relish that travels well in sealed jars. Dhabas near the bus stand serve simple plates from morning. Carry snacks for the hill stretch, where choices are few.`),
      h2("Planning a Budget", `Put down the fare, toll and tax, parking, driver allowance, rooms including any halt, meals, outings and shopping. Share car costs per head and keep a reserve for one extra night in the rains. A family of five in one Ertiga often spends less each than a couple in a sedan.`),
      h2("Leaving Chamba", `Set the departure time the previous evening and pay your bill then. An early start gets you through the hills before trucks and buses crowd them and reaches the plains by midday. In the monsoon, never plan a flight or exam for the very next morning. Check drawers and the boot, and collect toll slips.`),
      h2("Photographs, Pilgrims and Local Courtesy", `Temple towns are homes as well as sights. Ask before photographing priests, women at work or private courtyards. Some shrines do not allow cameras inside. Keep music low near places of worship, carry litter back to a bin and give way to processions. On the hill road, ask the driver to stop for pictures only where the shoulder is wide and visible from both directions.`),
    ],
    faqs: [
      { question: "What is the taxi charge from Delhi to Chamba?", answer: `A hatchback drop begins at ${t[0]?.oneWay}, a sedan at ${t[1]?.oneWay}, and return journeys from ${t[0]?.roundTrip}. Toll and tax are usually extra.` },
      { question: "How far from Delhi is Chamba town?", answer: "It is about 580 to 650 km by road, depending on the route through Pathankot and the hills." },
      { question: "How long does it take to reach Chamba by car?", answer: "Allow 11 to 14 hours. A night halt makes the journey much easier." },
      { question: "Is there a railway station in Chamba?", answer: "No. Pathankot is the usual rail point, followed by a road journey into the hills." },
      { question: "Which car do you suggest for Chamba?", answer: "An Innova for families and elders. A sedan works for two or three adults." },
      { question: "Can I hire a car for the onward journey only?", answer: "Yes, a single drop can be booked and the return arranged when you are ready." },
      { question: "Can we go to Khajjiar from Chamba?", answer: "Yes, it is a comfortable day outing when the road is open. Include it in your quote." },
      { question: "When is the Minjar fair held?", answer: "Usually in late July or early August for about a week. Verify the 2027 dates officially." },
      { question: "Does the fare cover Bharmour?", answer: "No, unless it is written in your quote. The road is difficult and needs separate planning." },
      { question: "Can the outstation car cross Sach Pass?", answer: "Generally it is not advised. A local four wheel drive is usually needed during the short open season." },
      { question: "Is night driving on this route safe?", answer: "Daytime travel is better on the hill section. Night running may also be charged extra." },
      { question: "Can you pick us up at Pathankot?", answer: "Yes, a station transfer can be quoted. Tell us which train you are on and when it is due." },
      { question: "What is Chamba famous for?", answer: "Its ancient temples, the Chaugan, miniature paintings, rumal embroidery and leather slippers." },
      { question: "How many days should we keep for Chamba?", answer: "Four to five days including travel. Add more for Bharmour." },
      { question: "Can senior citizens make this trip?", answer: "Yes with planning, a roomy car and an overnight halt. A doctor's advice helps where health is a concern." },
      { question: "What is the best time of day to start from Delhi?", answer: "Start between four and five in the morning. It avoids city traffic and keeps more of the hill road in daylight." },
      { question: "Is there an airport close to Chamba?", answer: "Kangra airport at Gaggal and Pathankot airport are the nearer options, both with limited service and a road journey after landing." },
      { question: "Will the car remain with us in Chamba?", answer: "Yes on a return booking, for the days and outings written in your quote." },
      { question: "Can we book for a village in Chamba district?", answer: "Yes. Send the village name, nearest market and a local phone number so the last stretch can be checked." },
      { question: "What should we wear at Chamba temples?", answer: "Wear modest clothing that covers shoulders and knees, and footwear that comes off easily." },
      { question: "Are card payments accepted everywhere?", answer: "No. Carry some cash for parking, small eateries and village shops." },
      { question: "Does it snow in Chamba town?", answer: "Heavy snow in the town is uncommon, though winters are cold. Higher roads towards Dalhousie can get snow." },
      { question: "Can we return by a different route?", answer: "Yes, you can plan the return through Amritsar or Dharamshala. Ask for one combined quote with all halts listed." },
      { question: "What happens if a landslide blocks the road?", answer: "Wait at a safe place and speak to your driver. Any longer diversion and extra cost should be agreed before you proceed." },
      { question: "How far ahead should the cab be booked?", answer: "Two weeks is comfortable for most dates, more for fair week and summer." },
    ],
  }
}
