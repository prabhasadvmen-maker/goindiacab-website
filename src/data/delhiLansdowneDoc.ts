// Delhi → Lansdowne for 2027: freshly written copy with car, price and rate lists; all figures come from the generated fare table.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiLansdowneDoc(base: RouteDocContent): RouteDocContent {
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => base.fareTable.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "Need a Quiet Weekend? Head to Lansdowne by Cab",
    tagline: "Weekend Getaway Taxi to the Oak Woods of Garhwal",
    distance: "250–270 km",
    travelTime: "6–7 hours",
    roads: ["Delhi → Meerut → Bijnor → Najibabad → Kotdwar → Dugadda → Lansdowne"],
    metaTitle: "Delhi to Lansdowne Cab & Taxi 2027 | From ₹3,500",
    metaDescription: "Delhi to Lansdowne taxi from ₹3,500 one way: 250–270 km, 6–7 hours via Kotdwar. Weekend plan, car list, rate list, Tarkeshwar tips and route map 2027.",
    metaKeywords: [
      "delhi to lansdowne cab", "delhi to lansdowne taxi", "delhi to lansdowne cab service", "delhi to lansdowne taxi fare", "delhi to lansdowne cab price",
      "delhi to lansdowne one way taxi", "delhi to lansdowne round trip cab", "delhi to lansdowne distance by road", "delhi to lansdowne travel time",
      "lansdowne weekend trip from delhi", "weekend getaway from delhi to lansdowne", "noida to lansdowne cab", "gurgaon to lansdowne taxi",
      "delhi airport to lansdowne taxi", "kotdwar to lansdowne taxi", "delhi to tarkeshwar mahadev taxi", "delhi to lansdowne innova crysta",
      "delhi to lansdowne tempo traveller", "delhi to lansdowne cab 2027",
    ],
    updated: "2026-12-24",
    intro: `Some hill trips are about ticking off sights; this one is about doing very little, well. A **Delhi to Lansdowne cab** delivers you to a small garrison town wrapped in oak and pine, close enough for a two night escape. The road measures about **250–270 km** and normally takes **6 to 7 hours**.

**Go India Cab** serves the route with hatchbacks, sedans, Ertiga, Innova Crysta and Tempo Travellers. You will find our car, price and rate lists below, followed by the drive through Kotdwar, weekend and longer plans, local places, practical warnings and the booking steps for 2027.`,
    sections: [
      h2("Lansdowne Trip from Delhi: Quick Answers", `• **How far is it?** Roughly 250–270 km.
• **How long?** Six to seven hours of road.
• **Which way?** Meerut, Bijnor, Najibabad and Kotdwar.
• **Cheapest one way:** ₹3,500.
• **Return journey packages start at:** ₹7,000.
• **How many nights?** Two is the sweet spot.
• **Who to call:** +91-9792-000-555.`),
      h2("The Road from Delhi to Lansdowne", `The drive has a long flat opening and a short, curling finish.

You leave the capital towards **Meerut**, then turn east through cane country to **Bijnor** and **Najibabad**. These stretches carry tractors, trolleys and town traffic, so progress is uneven. **Kotdwar** sits where the plain stops and the Shivaliks begin. From there the road follows a stream past **Dugadda** and climbs about 40 km to Lansdowne.

Some drivers prefer going by Haridwar when the Bijnor side is congested or under repair. It is decided on the day, and you are welcome to ask for it if you wish to pause by the Ganga.`),
      h3("Is the Delhi to Lansdowne road good?", `Much of the plains section is comfortable highway, with patches through towns that are narrower. The hill part is paved and short, though rain can leave debris and rough spots. A normal car manages it in ordinary weather with a sensible driver.`),
      h3("When should the car leave Delhi?", `Aim for **5 or 6 am**. You reach Kotdwar before noon and are on the veranda by early afternoon. Friday night starts are tempting but mean climbing in the dark to a town where everything shuts early.`),
      h2("Lansdowne Taxi: Our Car Line Up", `The options, with seating:

${list((r) => `**${r.carType}:** ${r.capacity.toLowerCase()}.`)}

Lansdowne's lanes are narrow and parking is tight, which favours compact cars for couples. Families are better off in an Ertiga or Innova Crysta. For offsites and get-togethers, the Tempo Traveller moves everyone at once.`),
      h2("What Does a Delhi to Lansdowne Cab Cost?", `Here are the indicative figures for each vehicle. Your boarding point, travel dates, nights in the hills and extra running settle the final amount, which you see before you confirm.`),
      { title: "Lansdowne Fare Chart 2027", level: 3, content: "", fareTable: true },
      h2("Per Kilometre Rate List for Lansdowne Trips", `Running beyond your plan is billed like this:

${list((r) => `**${r.carType}** runs at ${r.extraKm}, against a one-way band of ${r.oneWay}.`)}

The common add-ons are Tarkeshwar, Kalagarh side drives and a return through Haridwar. Mention them early.`),
      h3("Extras that are billed separately", `Expect toll on the way, the Uttarakhand entry charge, any cantonment or local entry fee, parking, the driver's daily allowance and night charges where they apply, plus GST if it is not already counted. A short written list of inclusions prevents most disputes.`),
      h2("One Way Drop or Return Taxi?", `A **one way drop** fits people with family in the villages around, those reporting to the regimental centre and guests staying on for a long spell. Remember that the little town has few cabs waiting, so fix the ride home early.

A **return taxi** is what most weekend visitors want. The same driver takes you to the lake or out to Tarkeshwar, and nobody spends Sunday morning searching for transport down the hill.`),
      h2("Two Night Weekend Plan from Delhi", `**Friday or Saturday morning:** set off at dawn, breakfast past Meerut, lunch at your stay, then a slow walk to Bhulla Tal before dusk.

**Middle day:** sunrise at Tip-in-Top, a long breakfast, the war memorial and museum, an old church, and an evening doing nothing on a bench under the oaks.

**Departure day:** start by ten, pause at Kotdwar for cash or snacks and reach Delhi by early evening, traffic permitting.

With a single night the same ground feels rushed, and you spend more hours in the car than in the hills.`),
      h2("Longer Stay: Four Days Around Lansdowne", `• **Day 1:** arrive and settle.
• **Day 2:** town sights at walking pace.
• **Day 3:** Tarkeshwar Mahadev and the villages on the way.
• **Day 4:** return through Haridwar with time for the river.

Travellers working remotely often extend further. Check network strength with your host before relying on it for calls.`),
      h2("What to See in Lansdowne", `**Bhulla Tal** is a small lake looked after by the army, with paddle boats at set hours.

**Tip-in-Top** is the favourite ridge for morning light and, on clear days, distant snow.

**The Garhwal Rifles War Memorial and museum** honour the regiment whose home this is. Opening days and hours are fixed, so ask on arrival and dress respectfully.

**St. Mary's Church and St. John's Church** are colonial-era buildings on quiet roads.

**Bhim Pakora** is a balanced rock that draws curious visitors on a short outing.

The town is compact. Leave the car parked and walk when you can.`),
      h2("Delhi to Tarkeshwar Mahadev Taxi", `About an hour or more beyond Lansdowne, **Tarkeshwar Mahadev** stands in a grove of very tall deodars. Devotees come for the temple, others for the hush of the forest.

The last bit is on foot down a path, and the steps back up can tire elders. Start after breakfast, keep shoes easy to remove, speak quietly and take your litter out. Roads here are narrow, so the driver may park at a distance in busy weeks.`),
      h2("Getting There from IGI Airport", `If you are flying in, the car can meet your flight at **IGI**. Tell us the terminal and arrival time. A landing before late morning allows a same day arrival. Otherwise rest overnight and leave early, because checking in after dark on an unfamiliar hill road is unpleasant.

Jolly Grant near Dehradun is another airport option, with a shorter road link than Delhi if flights suit you.`),
      h2("Pickup from Noida, Gurugram and Ghaziabad", `The Meerut side of the city has the easiest exit, so Ghaziabad, Indirapuram and Noida pickups lose little time. Gurugram and Faridabad travellers should add an hour to reach the highway. North and west Delhi fall somewhere between.

Office colleagues sharing a car can pick one metro station as the meeting point. It is quicker than four doorsteps and easier on the driver.`),
      h2("Lansdowne with Children", `Little ones enjoy the lake, the open slopes and spotting birds. There is not much indoor entertainment, so carry books and games. Watch them near unfenced edges and keep a fleece handy even in June. Break the drive up once or twice so that the last bends do not end in tears.`),
      h2("Lansdowne for Couples", `This is a place for slow mornings. Choose a stay away from the bazaar, ask whether rooms face the valley and whether dinner is served in house, because outside options close early. A hatchback or sedan is all you need. If you are marking an occasion, tell us and your host ahead of time.`),
      h2("Lansdowne for Senior Citizens", `Short drives and clean air make it a kind destination, but slopes are everywhere. Ask for a ground floor room that a car can reach, keep outings brief and visit viewpoints in the warmer part of the day. Carry prescriptions and remember that bigger hospitals are down at Kotdwar or farther.`),
      h2("Office Offsites and Group Trips", `A **Tempo Traveller** suits teams of nine to sixteen. Confirm parking at the resort, since large vehicles cannot wait just anywhere in town. Agree the departure time in writing, name one coordinator and keep meals booked ahead, as small kitchens cannot feed a busload at short notice.

For vehicle sizes, see [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),
      h2("Month by Month: When to Go", `**March to June** gives relief from the plains and rhododendron colour early on.

**July to September** is deep green and foggy. Leeches appear on trails and slips can block the climb.

**October and November** are crisp, with the best chance of long views.

**December to February** is cold and hushed, with frost and the odd snowy day. Fog on the highway may slow your morning.

Holiday weekends fill rooms quickly in any season.`),
      h2("Cash, Network and Supplies", `Do your banking before the climb. Cash machines up the hill are very limited, so withdraw at **Kotdwar**. Card and phone payments work in some places and fail in others.

Mobile coverage depends on your operator and the fold of the hill. Buy medicines, batteries and special snacks on the way. Shops in the bazaar keep early hours.`),
      h2("Army Town Etiquette", `Lansdowne is run with cantonment discipline, which is why it stays calm. Obey signboards and sentries, do not photograph defence buildings or soldiers, avoid loud speakers and do not wander into marked areas. Fires in the pine woods are dangerous and forbidden.`),
      h2("Train, Bus or Private Cab to Lansdowne?", `Trains run to **Kotdwar**, from where shared jeeps and buses go up. It is economical for light packers. Buses from Delhi also reach Kotdwar, with the same final change.

A private cab removes the change, leaves on your schedule and stays for sightseeing on a return booking. For a family with a weekend to spend, the hours saved are the real gain.`),
      h2("Safe Driving on the Climb", `Belts on, music low and no pushing the driver to overtake. Sound the horn on blind bends is the local habit; patience is the better one. In heavy rain, wait at Kotdwar or Dugadda. Do not stop the car on curves for pictures. Keep 112 in mind for emergencies.`),
      h2("Bag Check Before You Leave", `• Warm layer, whatever the month.
• Walking shoes and spare socks.
• Umbrella in the rains.
• Torch, since lanes are dim.
• Cash and identity cards.
• Medicines and a refillable bottle.
• Phone charger and offline maps.`),
      h2("Choosing Where to Sleep", `Town guest houses put you near the sights. Forest resorts on the approach, some around Dugadda or out towards Jaiharikhal, offer quiet and space but need the car for every outing.

Ask three things before paying: how far from the main bazaar, whether vehicles reach the reception and whether the driver can be accommodated. Send us the pin so the drop is right.`),
      h2("The Sunday Drive Home", `Settle the bill the night before and load up after breakfast. Kotdwar market and the Meerut approach are the two places where Sunday traffic bites, more so after a long weekend. An early start buys you an easy evening.

Before stepping out at home, match the running with your quote, collect toll slips and look under the seats for stray caps and chargers.`),
      h2("Delhi to Lansdowne, Marker by Marker", `**Mawana side and Meerut outskirts.** Your first proper pause is usually around here, while the roadside kitchens are still quiet.

**The Ganga crossing.** Wide sandy banks tell you that eastern Delhi's sprawl is well behind.

**Bijnor.** A district town with sugar mills all around. In the crushing months, expect laden trolleys that are slow to pass.

**Najibabad.** The turn towards the hills. Fuel here or at Kotdwar.

**Kotdwar.** The busy foot of the climb, with the Siddhbali temple by the river, a favourite short stop for blessings.

**Dugadda.** A small riverside settlement where the gradient begins to tell.

**The last bends.** Sal gives way to oak and pine, the air cools noticeably and the first cantonment signboards appear.`),
      h2("Slow Things to Do Between the Oaks", `Visitors who enjoy Lansdowne most tend to plan little. Walk the upper road before breakfast and listen to the birds. Take a book to a bench facing the valley. Watch the evening parade ground from a respectful distance. Talk to the shopkeeper about how the town has changed.

Bird watching is rewarding in the cooler months, and a pair of binoculars earns its place in your bag. Photographers will find soft morning mist and old tin roofs as appealing as the distant peaks. At night, step outside for a sky with far more stars than the city allows, but stay close to lit paths, since wild animals move about after dark.`),
      h2("Food and Evenings in a Quiet Town", `Expect home style north Indian cooking, momos and noodles in the bazaar, and Garhwali items such as mandua roti or gahat dal where a host is willing to prepare them with notice. Choice is modest, which is part of the charm.

Kitchens at small stays often want dinner orders by late afternoon. Vegetarians are well served. Carry any baby food or special diet items from home. Evenings are silent; if your group wants music and late nights, this is the wrong hill and your neighbours will not thank you.`),
      h2("Lansdowne by Car: Common Planning Errors", `**Trying to fit it into one day.** Twelve to fourteen hours in a seat leaves nothing for the town.

**Arriving without cash.** Small vendors and drivers' lunches may not accept phone payments on a weak signal.

**Booking by star rating alone.** A highly rated resort can be an hour of hill road from the bazaar.

**Starting home late on Sunday.** The queue through Meerut eats the evening.

**Assuming snow or a boat ride.** Weather and opening hours decide both, so treat them as a bonus.

Avoiding these five makes a short break feel twice as long.`),
      h2("Lansdowne or Another Weekend Hill Town?", `Choose Lansdowne if you want quiet, woods and a shorter drive than the higher Kumaon towns. Choose [Mussoorie](/delhi-to-mussoorie-cab-service) if you like a lively promenade and many cafés. Choose [Rishikesh](/delhi-to-rishikesh-cab) for the river and adventure sport, and [Nainital](/delhi-to-nainital-cab-service) if a large lake with boating matters most.

There is no wrong answer; match the place to the mood of the people travelling. We can quote any of them, or a two centre trip over four or five days, on the same call.`),
      h2("Remote Work and Long Weekend Stays", `Some guests stretch a weekend into a week, working from a veranda. Before doing that, ask your host for a speed test screenshot, find out about power backup and check which mobile network works inside the room, not just at the gate.

For such a stay a one way drop and a separately booked return usually make more sense than keeping the car idle. Fix the return date early and give yourself a buffer in the monsoon, when a slip can delay the descent by several hours.`),
      h2("Monsoon and Winter Care on the Lansdowne Climb", `Rain changes the short hill section quickly. Streams can spill across the road below Dugadda, loose stones collect on the inside of bends and fog may sit on the ridge for hours. Ask the driver to check conditions at Kotdwar, travel up in daylight and keep the return flexible by half a day.

Winter brings a different set of habits. Start a little later if the plains are foggy, carry a warm layer inside the car and expect frost in shaded corners during early mornings. Rooms in old buildings can be very cold at night, so confirm heating and hot water before you book. A blanket in the back seat is welcome on the drive home after sunset.`),
      h2("How to Reserve Your Lansdowne Cab", `1. Message us the date, address and hotel.
2. Pick a drop or a return.
3. Choose a vehicle from the line up.
4. List Tarkeshwar or any detour.
5. Check the written fare and inclusions.
6. Note the driver and car number we send.

Phone **+91-9792-000-555** or use this page's form. Long weekends disappear fast, so book those first.`),
    ],
    faqs: [
      { question: "What is the Delhi to Lansdowne cab price in 2027?", answer: "A hatchback drop starts at ₹3,500, sedans sit around ₹4,500 to ₹6,500 and return trips begin at ₹7,000. Toll, parking and state charges may be extra." },
      { question: "How far is Lansdowne from Delhi by car?", answer: "Around 250–270 km through Kotdwar." },
      { question: "Is Lansdowne good for a weekend?", answer: "Yes. Two nights give a full day in the hills without rushing." },
      { question: "Which is the nearest railway station?", answer: "Kotdwar, roughly 40 km below the town." },
      { question: "Are there ATMs in Lansdowne?", answer: "Options are very limited, so carry cash from Kotdwar." },
      { question: "Can a sedan reach Lansdowne?", answer: "Yes, in normal weather." },
      { question: "Does Lansdowne get snow?", answer: "Now and then in mid winter. Do not plan on it." },
      { question: "Can the taxi take us to Tarkeshwar?", answer: "Yes on a return booking, with the extra distance added to the plan." },
      { question: "Is toll part of the fare?", answer: "Only if your written quote says so." },
      { question: "Can we go back through Haridwar?", answer: "Yes. Ask while booking so the added kilometres are quoted." },
      { question: "Do you collect from the airport?", answer: "Yes, from either Delhi terminal you name." },
      { question: "What time do shops close in Lansdowne?", answer: "Early by city standards, so finish shopping before evening." },
      { question: "Is Lansdowne suitable for elderly parents?", answer: "Yes, with a stay that has car access and short, unhurried outings." },
      { question: "Can we take a pet?", answer: "Only if agreed in advance for the chosen vehicle and stay." },
      { question: "Where will the driver stay on a two night trip?", answer: "In driver lodging at your property or in town. Check with your host." },
      { question: "What is Lansdowne famous for?", answer: "Its oak and pine woods, the Garhwal Rifles regimental centre and war memorial, Bhulla Tal lake, the Tip-in-Top viewpoint and an unusually peaceful bazaar." },
      { question: "Can we visit Siddhbali temple on the way?", answer: "Yes. It is at Kotdwar by the river, so a short halt fits easily into the journey. Mention it to the driver at pickup." },
      { question: "Is Lansdowne crowded in summer?", answer: "Weekends from April to June fill up, though it stays calmer than the larger hill stations. A weekday visit is noticeably quieter." },
      { question: "Can we hire the car for only one day in the hills?", answer: "A same day return from Delhi is not sensible. If you are already at Kotdwar or nearby, a shorter local booking can be discussed, with the vehicle and timing agreed beforehand." },
      { question: "What should we tell the operator while booking?", answer: "Your travel dates, pickup address, hotel name with map pin, number of travellers and bags, and any side visits such as Siddhbali or Tarkeshwar." },
      { question: "How early should we book?", answer: "Several days ahead normally, and a few weeks before long weekends." },
    ],
  }
}
