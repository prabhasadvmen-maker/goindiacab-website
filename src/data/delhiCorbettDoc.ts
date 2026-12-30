// Delhi → Jim Corbett for 2027: freshly written copy with car, price and rate lists; all figures come from the generated fare table.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiCorbettDoc(base: RouteDocContent): RouteDocContent {
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => base.fareTable.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "Delhi to Jim Corbett Cab & Ramnagar Taxi",
    heroImage: { src: "/guest-photos/family-with-white-innova-crysta-in-pine-forest.jpg", alt: "Family of four with a white Innova Crysta taxi among tall pine trees", position: "50% 65%" },
    tagline: "One Way & Weekend Car for Safari Trips and Family Holidays",
    distance: "240–260 km",
    travelTime: "5–6 hours",
    roads: ["Delhi → Ghaziabad → Hapur → Moradabad → Kashipur → Ramnagar"],
    metaTitle: "Delhi to Jim Corbett Cab & Taxi 2027 | From ₹4,500",
    metaDescription: "Delhi to Jim Corbett taxi from ₹4,500 one way: 240–260 km, 5–6 hours to Ramnagar. Car list, rate list, safari zone tips, route map and 2027 guide.",
    metaKeywords: [
      "delhi to jim corbett cab", "delhi to jim corbett taxi", "delhi to jim corbett cab service", "delhi to jim corbett taxi fare",
      "delhi to jim corbett cab price", "delhi to jim corbett one way taxi", "delhi to jim corbett round trip cab", "delhi to corbett distance by road",
      "delhi to ramnagar taxi", "delhi to ramnagar cab", "delhi airport to jim corbett taxi", "noida to jim corbett cab", "gurgaon to jim corbett taxi",
      "jim corbett weekend trip from delhi", "jim corbett safari trip by cab", "delhi to corbett innova crysta", "delhi to corbett tempo traveller",
      "delhi to jim corbett nainital cab", "delhi to jim corbett cab 2027",
    ],
    updated: "2026-12-24",
    intro: `A **Delhi to Jim Corbett cab** takes you from your gate to your resort in the forest belt around **Ramnagar**, without a train to Ramnagar station and a second vehicle afterwards. The distance is roughly **240–260 km** and the drive is usually **5 to 6 hours**.

**Go India Cab** covers the route with hatchbacks, sedans, Ertiga, Innova Crysta and Tempo Travellers. Here you will find the car list, price list and rate list, the road in order, how safari timing should shape your departure, zone and season basics, sample plans and a booking checklist for 2027.`,
    sections: [
      h2("Delhi to Jim Corbett Taxi at a Look", `• **Road distance:** about 240–260 km.
• **Usual drive:** 5 to 6 hours.
• **Arrival town:** Ramnagar, the base for most safari gates.
• **One-way fare from:** ₹4,500.
• **Round trip from:** ₹8,500.
• **Vehicles:** 4 seats to 16 seats.
• **Reservations:** +91-9792-000-555.`),
      h2("Delhi to Jim Corbett Route by Road", `The usual way is **Delhi, Ghaziabad, Hapur, Moradabad, Kashipur and Ramnagar**. It is level country almost all the way, so motion sickness is rarely a concern until you head into forest lanes or continue to the hills.

**Delhi to Hapur** is mostly wide expressway and highway. **Hapur to Moradabad** is a fast run past Garhmukteshwar, where the road crosses the Ganga. After **Moradabad** the route turns north on narrower roads through towns, markets and fields. This final part is slower than the map suggests, with tractors, cattle and speed breakers.

Some resorts lie beyond Ramnagar along the river, towards Dhikuli, Garjiya or Marchula. Add that distance and time to your plan and send the resort's location in advance.`),
      h3("How long does Delhi to Corbett take?", `Plan for **five and a half hours** with one meal halt. Holiday mornings leaving Delhi, sugarcane season traffic and a crowded Moradabad bypass can push it past six. A resort deep on the forest side may add another half hour or more.`),
      h3("What time should the cab start?", `If you have an **afternoon safari**, leave by **5 am** so that you can reach, check in, eat and report at the gate. If your safari is the next morning, a relaxed 8 am start is fine. Try to reach the forest area before dark: village roads are poorly lit and some resort tracks cross streams.`),
      h2("Delhi to Jim Corbett Car List", `Choose by seats and luggage:

${list((r) => `**${r.carType}:** ${r.capacity.toLowerCase()}.`)}

A hatchback suits light travel for two. A sedan adds a proper boot. The Ertiga fits a family of five. The Innova Crysta is the comfortable choice for elders. A Tempo Traveller keeps office and college groups together. Seat counts are upper limits, so book a size up if every passenger has a large bag.`),
      h2("Delhi to Jim Corbett Cab Price List 2027", `The price list shows indicative one-way and round-trip fares for each vehicle. The exact amount depends on your pickup locality, travel date, number of days and how far your resort lies from Ramnagar.`),
      { title: "Price Table for Delhi to Corbett", level: 3, content: "", fareTable: true },
      h2("Delhi to Jim Corbett Cab Rate List Per Km", `For running beyond the agreed distance, these per-km rates apply:

${list((r) => `**${r.carType}:** ${r.extraKm}; one way ${r.oneWay}; round trip ${r.roundTrip}.`)}

Extra kilometres usually arise from a side trip to Nainital, a second resort transfer or a detour to relatives. Tell us about them at booking so that they are included from the start.`),
      h3("Which charges are extra?", `• Toll on the highway.
• Parking at the resort or temple.
• Uttarakhand entry charges for the vehicle.
• Driver allowance and night charges where they apply.
• GST if not already shown.
• Safari permit, jeep, guide and forest fees, which are not part of the cab fare.

Ask for the inclusions in writing. Toll and government charges can be revised.`),
      h2("Delhi to Jim Corbett One Way Cab", `Take a **one way cab** if you are attending a resort wedding and returning with relatives, staying longer than planned, or continuing to Nainital or Kumaon by separate arrangement. The booking ends at your drop.

You can book Corbett to Delhi as its own one-way ride. Give the resort name, the checkout hour and any afternoon plan. Mobile signal can be weak at remote properties, so confirm the pickup the previous day.`),
      h2("Delhi to Jim Corbett Round Trip Taxi", `A **round trip** keeps the same car for your stay. The driver can take you to Garjiya temple, the Corbett Museum at Kaladhungi or the Corbett Falls between safaris. It also removes the worry of finding a ride back on a Sunday.

Note one important point: **your cab does not go on safari.** Forest drives are made only in authorised safari vehicles with a registered driver and, where required, a guide. The taxi waits at the resort or drops you where the safari vehicle picks up.`),
      h2("Jim Corbett Safari Zones and Seasons", `Corbett has several tourism zones, each with its own gate and season. Current guides describe the pattern like this:

• **Jhirna, Dhela and Garjiya:** generally open round the year, including monsoon, subject to weather.
• **Bijrani:** usually 15 October to 30 June.
• **Dhikala and Durgadevi:** closed in the monsoon months, roughly mid June to mid November. Check the exact dates.
• **Day visits to Dhikala** are by canter; jeep safaris there go with a night stay in the forest.

Dates for 2027 should be confirmed on the official Uttarakhand forest booking portal, which also shows availability. Do not rely on an old blog, and be wary of anyone promising a guaranteed tiger sighting.`),
      h3("Which zone should you pick?", `First-time visitors often look at Bijrani or Dhikala for their landscapes, while Jhirna and Dhela are handy in the rains. What matters most is which gate has a permit for your date and how far it is from your resort. Ask the resort that question before paying for either.`),
      h2("How to Time the Cab with Your Safari", `Safari slots run in the early morning and afternoon, with reporting times that shift through the year.

• **Morning safari:** you must be at Ramnagar the previous night.
• **Afternoon safari:** an early Delhi start can work, but leaves little margin.
• **Return day:** finish the morning drive, shower, check out and leave by noon to reach Delhi in the evening.

Carry the same photo identity card that was used for the permit. Without it, entry can be refused, and no cab booking can change that.`),
      h2("Delhi Airport to Jim Corbett Taxi", `Visitors landing at **IGI Airport** can travel straight to the forest. Let us know your flight and resort before landing. A morning arrival gets you to the resort by afternoon. After a late flight, stay near the airport and start at sunrise, since reaching a forest resort at midnight is awkward and gates may be shut.

Pantnagar is the nearest airport with limited flights, a shorter drive from Ramnagar if the schedule suits you.`),
      h2("Noida, Gurgaon, Ghaziabad and Faridabad to Corbett", `We pick up throughout NCR.

**Noida and Ghaziabad** are on the right side of the city for this route, so the start is quick. **East Delhi** is similar. From **Gurgaon, Faridabad or South Delhi**, leave earlier to clear the city. **North and West Delhi** residents should allow for the cross-city run to the Hapur side.

Send a location pin and landmark. For a group, fix one meeting point near the highway and save an hour.`),
      h2("Jim Corbett Weekend Trip from Delhi", `**Saturday**
• 5 am start, breakfast near Gajraula.
• Reach the resort by late morning.
• Afternoon safari if permitted and booked.
• Quiet dinner; no loud music near the forest.

**Sunday**
• Morning walk by the Kosi or a second safari.
• Garjiya temple on the way out.
• Leave by noon and reach Delhi by evening.

A weekend is enough for one or two safaris, not for a hill station as well.`),
      h2("3 Day Delhi to Corbett Itinerary by Cab", `• **Day 1:** drive to Ramnagar, settle in, riverside evening.
• **Day 2:** morning safari, rest, then Corbett Falls and the museum at Kaladhungi.
• **Day 3:** Garjiya Devi temple and return to Delhi.

With a fourth or fifth day, add Nainital and its lake, a climb of a couple of hours from the Kaladhungi side. See [Delhi to Nainital cab](/delhi-to-nainital-cab-service) to compare.`),
      h2("Places to See Around Corbett by Taxi", `**Garjiya Devi Temple** stands on a rock in the Kosi, a short drive from Ramnagar, with crowds on festival days.

**Corbett Museum, Kaladhungi**, is set in the old home of Jim Corbett and tells of the hunter who turned conservationist.

**Corbett Falls** is a pleasant forest stop with an entry fee.

**Sitabani** is a buffer forest area popular for birds; ask your resort about access rules.

**Kosi riverside** is good for a calm walk. Keep away from deep water and never wander into the forest on foot.`),
      h2("Jim Corbett Resort Drop and Parking", `Resorts are scattered over a wide area. Two properties with "Corbett" in the name can be far apart, and one may be across a seasonal stream. Share the exact map location, the reception number and the gate you will use.

Ask the resort whether cars can reach the entrance in the rains and whether driver accommodation or parking is offered. If a resort jeep meets guests at a transfer point, tell us so the driver stops there.`),
      h2("Corbett by Cab for Families, Couples and Groups", `**Families** should check the resort's child safety near pools and riverbanks. Young children may find a long safari tiring.

**Couples** usually prefer a smaller property away from the highway, and a sedan is ample.

**Groups** for offsites or reunions travel well in a Tempo Traveller, but remember that safari jeeps seat only a few each, so permits must cover everyone.

**Elders** will be happier in an Innova Crysta and a ground floor room.`),
      h2("Delhi to Corbett Tempo Traveller", `For 9 to 16 people, one **Tempo Traveller** means a single arrival time and one bill. It is priced as shown in the list above. Confirm that the resort approach is wide enough, collect identity details early for permits and name one coordinator. Read about [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),
      h2("Best Time to Visit Jim Corbett in 2027", `**November to February** is cool and misty, lovely for birds and comfortable for drives, though fog on the plains can delay early starts.

**March to June** is warmer and hotter, with animals often seen near water. Carry sun protection.

**July to September** is green and quiet, with fewer zones open and streams that can cut off tracks.

**October** is a shoulder month as more areas reopen. Weekends and year-end dates sell out first.`),
      h2("Delhi to Corbett by Cab, Train or Bus?", `**Train** to Ramnagar is inexpensive and can be overnight; you still need local transport to the resort.

**Bus** is cheap but arrives at the town stand, with luggage in hand.

**Cab** drops you at the resort door, leaves at your hour and stops when you ask. For three or four sharing, the difference per head is often modest against the time saved.`),
      h2("Forest Rules and Road Safety", `Stay inside the safari vehicle in the forest, keep voices low and never offer food to animals. Plastic litter is a serious hazard. Follow the guide's instructions without argument.

On the road, belts for everyone, no rushing to make a slot and no night driving on forest edge roads if it can be avoided. Animals cross without warning. The emergency number is 112.`),
      h2("What to Pack for a Corbett Trip", `• Muted colours such as khaki, green or brown.
• A warm jacket and cap for winter morning drives.
• Hat, sunscreen and water for summer.
• Closed shoes.
• The identity card used for the permit.
• Binoculars and charged camera batteries.
• Regular medicines and insect repellent.

Keep the safari bag separate from the suitcase so it is easy to reach on arrival.`),
      h2("Meal Halts Between Delhi and Ramnagar", `The **Garhmukteshwar and Gajraula** stretch is the favourite place to stop, with many family restaurants. **Moradabad** is known for its brasswork and food, though entering the city takes extra time. **Kashipur** is a last chance for supplies before Ramnagar.

Choose places with parking off the carriageway and clean washrooms. Buy any special snacks or medicines before the forest belt, where shops thin out.`),
      h2("Planning the Return from Corbett to Delhi", `Decide the leaving hour before your last evening. After a morning safari, allow time to bathe, eat and settle the resort bill. Sunday afternoon traffic builds towards Ghaziabad, so an early lunch and departure is worth it.

If you have a train or flight from Delhi, keep at least three spare hours. Tell the driver about shopping at Moradabad or a family visit on the way, since extra kilometres and waiting are charged as agreed.`),
      h2("Corbett Trip Budget: What Else You Will Pay For", `The taxi is only one line in a forest holiday, and knowing the others avoids an unpleasant surprise.

**Stay.** Rates vary widely between simple guest houses in Ramnagar and river facing resorts. Ask whether meals are included, since there are few places to eat once you are out on the forest road.

**Safari.** A jeep is usually hired as a whole vehicle and shared by your own group, while the permit, guide and vehicle charges are set by different parties. Foreign visitors generally pay a higher permit fee. Check current amounts on the official portal rather than relying on a quoted package.

**Travel.** Besides the cab fare, keep aside money for toll, parking, state entry and any extra kilometres.

**Small items.** Tips for the guide and driver are a personal choice. Corbett Falls, the museum and some viewpoints have their own entry charges, and ATMs beyond Ramnagar are not dependable.

Write these down with your group before you book, so everyone agrees on who pays for what.`),
      h2("Booking Mistakes to Avoid on a Corbett Trip", `Most spoiled weekends trace back to a few simple errors.

The first is booking a resort before checking which gates have permits for your date. A lovely room far from your gate means a long drive in the dark before dawn. The second is giving names on the permit that do not match the identity cards people carry. The third is planning an afternoon safari on the day of travel with a late Delhi start; one jam at the city exit and the slot is gone.

Another is assuming that the cab can carry you into the forest, or that the resort will arrange a jeep on arrival without notice. Confirm both in advance. Finally, do not leave the return pickup vague. Fix the time and place in writing, keep the resort's landline handy and tell the driver the evening before if the plan has changed.`),
      h2("How to Book a Delhi to Jim Corbett Cab", `1. Send the travel date, pickup point and resort location.
2. State whether the car waits through your safari days.
3. Match your group to a vehicle shown earlier.
4. Mention safari timings and side trips.
5. Go through the Corbett quotation line by line.
6. Save the forest-trip driver's number to your phone.

Call **+91-9792-000-555** or fill the form on this page. Book safari permits first, then the resort, then the cab, and reserve early for winter weekends and New Year.`),
    ],
    faqs: [
      { question: "What is the Delhi to Jim Corbett taxi fare in 2027?", answer: "A Corbett drop costs from ₹4,500 in the smallest car, sedans fall between ₹6,000 and ₹8,000, and a return booking opens at ₹8,500. Tolls, parking and state charges are extra unless your quote includes them." },
      { question: "How far is Jim Corbett from Delhi?", answer: "About 240–260 km to Ramnagar by road; some resorts are further." },
      { question: "How long does the drive take?", answer: "Usually 5 to 6 hours with one halt." },
      { question: "Will the taxi take us on safari?", answer: "No. Safaris are only in authorised forest vehicles with a permit. The cab drops you at your resort or the meeting point." },
      { question: "Is the safari permit included in the cab fare?", answer: "No. Permits, jeep and guide fees are booked and paid separately." },
      { question: "Which zones are open in the monsoon?", answer: "Jhirna, Dhela and Garjiya are generally open, subject to weather. Confirm on the official portal." },
      { question: "Can we do Corbett and Nainital together?", answer: "Yes, on a round trip of four days or more. The extra distance is quoted in advance." },
      { question: "Do you pick up from IGI Airport?", answer: "Yes, Ramnagar resorts can be reached straight from IGI arrivals." },
      { question: "Which car is best for a family?", answer: "An Ertiga for up to five with bags, or an Innova Crysta for elders and more comfort." },
      { question: "Is a one way cab available from Corbett to Delhi?", answer: "Yes. Book it with your resort location and checkout time." },
      { question: "Can we travel at night?", answer: "Daytime is better, especially on the last village and forest stretch." },
      { question: "Is toll included in the Delhi to Corbett fare?", answer: "Assume it is extra unless your written quote says otherwise. Parking, state entry and night charges should be listed as well." },
      { question: "Can the driver drop us at a resort beyond Ramnagar?", answer: "Yes, where the road allows cars. Share the map location so the added distance and time are known." },
      { question: "Can we book only Delhi to Ramnagar?", answer: "Yes. A one way drop to Ramnagar town or station can be booked if you have a resort transfer from there." },
      { question: "Where does the driver stay during our safari holiday?", answer: "On a round trip the driver usually uses the resort's driver room or stays in Ramnagar. Ask your resort whether it offers driver accommodation and meals, and mention the answer when you book the cab." },
      { question: "Can children go on a Corbett safari?", answer: "Families do take children, but long rides on rough tracks can tire the very young. Check the current age and permit rules on the official portal, and carry water, warm layers and a snack." },
      { question: "What if our safari is cancelled because of weather?", answer: "Refunds for permits follow the rules of the booking portal. The cab booking is separate, so ask about date changes and cancellation terms when you receive the quote." },
      { question: "How early should we book?", answer: "A week ahead is comfortable, and much earlier for winter weekends, as safari permits fill first." },
    ],
  }
}
