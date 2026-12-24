// Delhi → Kasol for 2027: freshly written copy; only the fare table and basic route facts come from the generated doc.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiKasolDoc(base: RouteDocContent): RouteDocContent {
  return {
    ...base,
    h1: "Parvati Valley Calling: Taxis for Kasol Leaving Delhi",
    tagline: "Private Taxi to Parvati Valley, One Way or Round Trip",
    metaTitle: "Delhi to Kasol Cab & Taxi 2027 | One Way from ₹8,500",
    metaDescription: "Delhi to Kasol taxi: 500–520 km, 11–13 hours via Mandi and Bhuntar. One way cab from ₹8,500 with Manikaran and Tosh trip tips, route map, 2027 guide.",
    metaKeywords: [
      "delhi to kasol cab", "delhi to kasol taxi", "delhi to kasol cab service", "delhi to kasol taxi fare", "delhi to kasol one way taxi",
      "delhi to kasol round trip cab", "delhi to kasol distance by road", "delhi to kasol travel time", "delhi airport to kasol taxi",
      "noida to kasol cab", "gurgaon to kasol taxi", "delhi to kasol tempo traveller", "delhi to kasol innova", "delhi to manikaran taxi",
      "delhi to tosh cab", "kasol weekend trip from delhi", "kasol trip by car from delhi", "delhi to kasol cab 2027",
    ],
    updated: "2026-12-24",
    intro: `A **Delhi to Kasol cab** takes you from your own door to the banks of the Parvati without a midnight bus change at Bhuntar. The drive is long, about **500–520 km** and **11 to 13 hours**, so the car, the start time and the driver matter more here than on a short hill trip.

**Go India Cab** runs this route with sedans, Ertiga and Innova cars, and larger vehicles on request. This page explains the fare, the road, what a taxi can and cannot reach in Parvati Valley, sample plans for two to five days and the points to settle before you book.`,
    sections: [
      h2("Delhi to Kasol Cab: Quick Facts", `• **Distance:** about 500–520 km from Delhi.
• **Drive time:** 11 to 13 hours including meal halts.
• **Gateway:** Bhuntar, where the Parvati Valley road leaves the Manali highway.
• **Last stretch:** roughly 31 km from Bhuntar to Kasol, slow and narrow.
• **One-way fare:** from ₹8,500.
• **Booking:** +91-9792-000-555, any day of the week.`),
      h2("How Do You Reach Kasol from Delhi by Road?", `The usual line is **Delhi, Panipat, Karnal, Chandigarh, Bilaspur, Mandi, Aut, Bhuntar and Kasol**. Think of it as three very different drives joined together.

The first is flat and quick. NH-44 carries you across Haryana, and if you leave before the city wakes you can be near Chandigarh by breakfast or soon after.

The second begins around Kiratpur, where the road turns into hill country. New four-lane sections and tunnels have eased much of the climb towards Mandi, though work zones and slide repairs can still slow you.

The third starts at Bhuntar. The highway to Manali carries straight on, while your cab turns into the Parvati Valley. The road is only a little over thirty kilometres, but it is tight, with blind bends, buses coming the other way and villages built right up to the edge. Allow an hour in quiet weeks and much longer on a holiday.`),
      h3("What time should the cab leave Delhi?", `For a day drive, 4 to 5 am works well. You cross the plains in cool hours and enter the Parvati Valley before dark. A start after 9 am almost always means doing the last and hardest part at night.

Many groups prefer to leave in the evening and wake up in the hills. It saves a day of leave, but the driver then handles mountain bends while tired. If you choose a night departure, tell us while booking so that rest halts and driver duty hours are planned properly. Our own advice is to travel by day.`),
      h3("Where do we stop on the way?", `A sensible plan has three real halts: breakfast around Murthal or Karnal, lunch near or just after Chandigarh and tea somewhere past Mandi beside the river. Add short washroom breaks as needed. Fill any cash and medicine requirement at Mandi or Bhuntar, since choices thin out further up the valley and card or phone payments can fail when the network drops.`),
      h2("Delhi to Kasol Taxi Fare 2027", `The table below shows indicative one-way and round-trip ranges by car. The exact figure depends on your pickup point, travel dates, number of days and how much local running you want.

A range is printed instead of a single number because a Friday pickup from Noida with a Tosh side trip is not the same job as a mid-week drop from North Delhi.`),
      { title: "Delhi to Kasol Cab Price List", level: 3, content: "", fareTable: true },
      h3("What is inside the fare and what is extra?", `Your written quote is the final word, so read its inclusions. As a working guide:

• **Usually covered:** the car, fuel and the driver for the agreed trip.
• **Usually added:** highway and tunnel tolls, Himachal entry charges, parking and any valley barrier or local fee.
• **Check separately:** driver night allowance, night driving charges and GST.
• **Ask about:** what happens per km if you go beyond the agreed distance, and the charge for an extra day.

Keep some cash for parking attendants and barriers. Take receipts where they are issued.`),
      h3("How to compare two Kasol taxi quotes", `Online fares for this route differ a great deal. Before picking the lowest, put the quotes side by side and check five things: the car model and its age, whether it is one way or return, the number of days, which taxes are included and the cancellation terms. A very low headline price often leaves out tolls, state charges and the driver's return. Ask for everything in one message so there is no argument at the drop point.`),
      h2("Delhi to Kasol One Way Taxi or Round Trip?", `Choose **one way** if you are trekking onward, staying for a long or uncertain period, working remotely from the valley or going home by bus or flight. Fares start at ₹8,500 and the car leaves after dropping you.

Choose a **round trip** if your dates are fixed. The same driver and car remain available, which matters in Kasol, where finding a ride back in peak season can take time and effort. You can leave luggage sorted the night before and start when it suits you. Round trips start at ₹15,000, and halt days are charged as agreed.

A middle path is a one-way drop now and a separate return booked for a later date. Ask for both prices; the cheaper option changes with the gap between your dates.`),
      h2("Which Car Suits the Parvati Valley Road?", `The last thirty kilometres decide this more than the highway does.

• **Hatchback:** for one or two travellers with backpacks who want the lowest fare.
• **Sedan:** for two or three people with normal bags. Comfortable on the highway; in the valley it needs a patient approach on broken patches.
• **Ertiga:** for four or five friends, with higher seating and more room for rucksacks.
• **Innova:** for families, parents and anyone who wants the most comfort over twelve hours.

Narrow village lanes favour smaller cars for parking, while long hours favour bigger seats. For most groups of four the Ertiga is the sensible middle. Count bags honestly: tents, a guitar and four large packs will not fit in a sedan boot.`),
      h2("Delhi to Kasol Tempo Traveller for Groups", `College batches, office teams and large friend circles usually do better in one vehicle than three cars. A Tempo Traveller keeps everyone together, gives a single meeting point and avoids cars losing each other where the phone signal is weak.

The fare for a traveller is quoted on request, according to seat count, dates and the number of days. Check two practical points before you confirm. Large vehicles may not be able to reach every guest house, and parking in central Kasol is limited, so book a stay close to a proper road. Also collect the group's identity details early and agree on one person who speaks for everyone with the driver.

See our [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi) page for vehicle sizes.`),
      h2("Delhi Airport to Kasol Taxi", `If your flight lands at IGI, the cab can meet you at the terminal and head north. Tell us your flight and expected touchdown before the Kasol trip.

Think about the clock. A landing before 8 am lets you reach Kasol the same evening. A later arrival pushes the valley road into the night, so it is wiser to sleep near the airport or halt at Chandigarh or Mandi. Travellers from abroad should carry their passport and visa, which guest houses ask for at check-in, and keep a warm layer out of the checked bag.

Flying to Bhuntar is the other option, with a short taxi ride up to Kasol, but flights there are few and often depend on the weather.`),
      h2("Noida, Gurgaon and Ghaziabad to Kasol Cab", `Pickup can be from any part of Delhi NCR. From **Noida or Ghaziabad**, give your sector or locality and landmark so the driver can choose the quickest way to the northern highway. From **Gurgaon or Faridabad**, start a little earlier, as crossing Delhi can eat the first hour or two.

For groups scattered across the city, one common meeting point near the highway side of Delhi saves far more time than four separate pickups. If separate pickups are needed, list all of them when you book.`),
      h2("Kasol Sightseeing by Taxi: What a Cab Can Reach", `Kasol is small. The joy of it is in walking, and a car is mainly for the places spread along the valley.`),
      h3("Manikaran Sahib and the hot springs", `About 4 to 5 km beyond Kasol, Manikaran has a large Gurudwara, old temples and natural hot water. Langar is served at the Gurudwara; cover your head and behave as you would in any place of worship. The lane near the shrine is crowded, so expect to park and walk. The spring water is very hot in places, so keep children close.`),
      h3("Chalal", `A quiet village across the river from Kasol, reached on foot by the bridge and forest path in roughly half an hour. No taxi is needed. Go in daylight, carry a torch if you plan to linger and stay on the path near the water.`),
      h3("Barshaini, Tosh, Pulga and Kalga", `The road continues past Manikaran to Barshaini, the jumping-off point for these villages. It is rough in parts and can be closed after heavy rain or snow. Ask before the trip whether your vehicle will go up or whether a local taxi is the better choice. Tosh sits above Barshaini with wide views of the upper valley; Pulga and Kalga are reached on foot from the dam side.`),
      h3("Kheerganga", `The popular walk to Kheerganga starts from the Barshaini side and takes several hours each way. No car goes there. Rules on camping and overnight stay have changed over the years, so confirm the current position locally before setting out, take a registered guide if you are unsure and never start late in the day.`),
      h3("Jari and Malana", `Jari, on the way to Kasol, is where the side road for Malana turns off. Malana is a village with its own strict customs, and visitors are expected not to touch people, buildings or sacred objects. Restrictions on stay can apply. Follow local instructions and do not treat the village as a photo set.`),
      h2("Kasol Weekend Trip from Delhi: 3 Day Plan", `A two day weekend is not enough for this distance. Take at least three days, ideally with a Friday off.

• **Day 1:** early start from Delhi, reach Kasol by evening, short walk by the river and an early night.
• **Day 2:** Manikaran in the morning, lunch in Kasol, Chalal walk in the afternoon.
• **Day 3:** leave after an early breakfast and reach Delhi by night.

It is tiring but works for those short on leave. Skip Tosh and Kheerganga on this plan.`),
      h2("4 to 5 Day Delhi Kasol Itinerary by Cab", `With more time the valley opens up properly.

• **Day 1:** Delhi to Kasol.
• **Day 2:** Manikaran and Chalal at an easy pace.
• **Day 3:** drive towards Barshaini and visit Tosh; return to Kasol or stay in the village.
• **Day 4:** a slow morning, then start down with a halt near Kullu or Mandi.
• **Day 5:** return to Delhi.

Trekkers can swap day three for Kheerganga and add a night if the local rules and weather allow. Tell us your plan in advance, because the extra valley running is counted in the quote.`),
      h2("Best Time to Visit Kasol in 2027", `**March to June** is the easiest window, with mild days, cool nights and most trails open. It is also the busiest, so weekends bring queues on the valley road.

**July to mid September** is monsoon. The hills are deep green and the river is loud, but landslides can close the road, particularly between Bhuntar and Manikaran. Travel only with spare days and check advisories.

**Mid September to November** brings clear skies and thinner crowds. It is a fine season for a road trip.

**December to February** is cold. Snow is more likely higher up than in Kasol village itself, and some upper roads and walks may shut. Rooms need proper heating or extra quilts.

No month is guaranteed. Look at the forecast in the week you travel.`),
      h2("Delhi to Kasol Road Safety and Rules", `The Parvati river is beautiful and dangerous. The current is very fast and the water icy, even when the surface looks calm. Do not step onto wet rocks for a photograph.

On the road, wear seat belts, do not push the driver to overtake and accept a delay when a bus and a truck are trying to pass each other. Carry a government identity card for every traveller; foreign visitors need passports.

Drugs are illegal in Himachal as everywhere in India, and police check vehicles on valley roads. The driver will not carry any such item, and a booking does not protect a passenger who does.

Carry out your plastic waste. Small villages have little means to deal with it.`),
      h2("What to Pack for a Kasol Road Trip", `• Layers and a warm jacket, even in summer.
• Shoes with real grip for wet paths.
• Rain cover or poncho between June and September.
• Regular medicines and something for motion sickness if your doctor advises it.
• Torch, power bank and offline maps.
• Cash for places where payments by phone fail.
• A refillable water bottle and a small waste bag.

Keep one small bag within reach in the car with a layer, medicines and chargers, so nobody has to open the boot on a narrow stretch.`),
      h2("Kasol by Cab, Volvo Bus or Self Drive?", `**Overnight Volvo** is the low-cost choice for solo travellers. Most services drop at Bhuntar, so you still need a bus or taxi for the last stretch, often early in the morning with all your bags.

**Self drive** gives freedom but asks for a driver who is comfortable after ten hours at the wheel on a narrow, busy hill road, plus somewhere to park in Kasol.

**A private cab** costs more than bus seats but goes door to door, stops when you ask and leaves the hard driving to someone who does it for a living. Shared between four, the gap often looks smaller than expected. Work out the per-person figure before deciding.`),
      h2("Kasol Trip from Delhi for Friends, Couples and Families", `**Friends:** an Ertiga or a Tempo Traveller, one shared plan and a clear agreement on the start time save most quarrels.

**Couples:** a sedan is enough. Stays slightly away from the main market, on the Chalal side or further up, are quieter. Check how far you must walk with bags.

**Families with children or parents:** choose an Innova, break the journey at Mandi or Chandigarh if you can and stay in a hotel the car reaches. Keep walks short and remember that steps and river paths are uneven.

**Solo travellers:** a one-way cab is convenient but not the cheapest. Share your driver and vehicle details with someone at home.`),
      h2("Can You Add Kullu or Manali to a Kasol Trip?", `Yes. Bhuntar is just a short distance from Kullu town, so a temple visit or a halt there fits easily. Manali lies further up the main highway and needs at least one more day, preferably two. A common loop is Delhi, Kasol, Manali and back over six or seven days.

For those plans see our [Delhi to Kullu cab](/delhi-to-kullu-cab) and [Delhi to Manali cab](/delhi-to-manali-cab) pages, and ask us for one combined quote instead of three separate bookings.`),
      h2("Where to Stay and How the Drop Works", `Cabs can usually reach hotels along the main road. Many riverside cottages and village stays need a walk of a few minutes or more. Before booking a room, ask the owner one direct question: can a car come to the gate, and if not, how far is the walk?

Send us the property's name and map location. The driver will drop you at the nearest point where stopping is allowed. For the return, fix the pickup spot and time the evening before, as calls may not connect from every corner of the valley.`),
      h2("Delhi to Kasol Route Halts Worth Knowing", `The towns along the way are more than places to refuel, and knowing them helps you plan the day.

**Kurukshetra and Karnal** sit on the plains section, with plenty of roadside food and clean facilities at the larger outlets. **Ambala** is a useful marker: once you pass it early in the morning, you are usually ahead of the traffic.

**Bilaspur** overlooks the Gobind Sagar reservoir and is the point where the hills start to feel real. **Sundernagar** has a lake beside the road. **Mandi**, an old temple town on the Beas, is the last big market before the valleys and a practical night halt if you started late.

Past Mandi the road runs by **Pandoh**, its dam and green water below, and on to **Aut**. These are short photo pauses only. Ask the driver where it is safe and legal to stop, and never stand on the carriageway for a picture.`),
      h2("Money, Mobile Network and Food in Kasol", `A little preparation saves trouble once the city is behind you.

**Money:** cash machines exist in the wider area but can run dry or go offline in busy weeks. Withdraw what you need at Mandi, Kullu or Bhuntar.

**Phone:** coverage comes and goes in the Parvati Valley, and some networks do better than others. Download maps and hotel details, and give your family the property's number. Agree with your driver on a fixed place and time instead of relying on a call.

**Food:** Kasol's cafés serve Indian, Israeli and continental plates, and Manikaran offers simple vegetarian meals. Kitchens can be slow when crowded, so eat before you are starving, especially with children.

**Health:** there is limited medical help in the villages. Carry your own basics, drink safe water and take it easy on the first evening after a long ride.`),
      h2("How to Book Your Delhi to Kasol Cab", `1. Send travel date, pickup address and drop location in the valley.
2. Say whether you need one way or round trip, and for how many days.
3. Give the number of travellers and bags.
4. Mention side trips such as Manikaran or Tosh.
5. Ask for the fare with inclusions and extras in writing.
6. The valley driver's name and car number reach you ahead of time.

Kasol bookings are taken on **+91-9792-000-555** and through the enquiry form. For May, June, long weekends and the year-end week, book early and confirm your room before you confirm the car.`),
    ],
    faqs: [
      { question: "What is the Delhi to Kasol taxi fare?", answer: "One-way fares start at ₹8,500 in a hatchback, with a sedan in the ₹9,500 to ₹12,000 range. Round trips start at ₹15,000. Tolls, state charges and parking are extra unless your quote includes them." },
      { question: "How far is Kasol from Delhi by road?", answer: "About 500–520 km, via Chandigarh, Mandi and Bhuntar." },
      { question: "How many hours is the Kasol drive?", answer: "Usually 11 to 13 hours with halts. Holiday traffic, rain or slides can add more." },
      { question: "Can a taxi go all the way to Kasol?", answer: "Yes. Cars reach Kasol and Manikaran by road. Some guest houses need a short walk from the nearest stopping point." },
      { question: "Can the cab take us to Tosh?", answer: "Vehicles go up to the Barshaini side and, conditions permitting, towards Tosh. Ask in advance, as a local taxi is sometimes the better choice." },
      { question: "Is there a direct road to Kheerganga?", answer: "No. It is a trek from the Barshaini side. Check current stay and camping rules before going." },
      { question: "Which car is best for four friends?", answer: "An Ertiga gives four people and their rucksacks more room than a sedan." },
      { question: "Is night travel to Kasol a good idea?", answer: "Daytime is safer, especially on the Bhuntar to Kasol road." },
      { question: "Is a one-way cab available?", answer: "Yes. You can book only the drop to Kasol, or only the pickup back to Delhi." },
      { question: "Do you pick up from Delhi Airport?", answer: "Yes, IGI to Parvati Valley rides can be arranged around your landing." },
      { question: "Is Kasol open in winter?", answer: "Kasol is visited in winter, though snow can affect upper roads and walks. Check conditions before you leave." },
      { question: "How early should we book?", answer: "A week or two ahead is sensible, and earlier for May, June and holiday weekends." },
    ],
  }
}
