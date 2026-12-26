// Delhi → Pushkar, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiPushkarDoc: RouteDocContent = {
  destination: "Pushkar",
  state: "Rajasthan",
  h1: "Delhi to Pushkar Taxi for Brahma Temple Darshan",
  tagline: "Sacred Lake, Camel Fair and Weekend Trips with Your Own Driver",
  metaTitle: "Delhi to Pushkar Cab Service | Taxi Fare from ₹9,387",
  metaDescription: "Delhi to Pushkar cab: 480 km, 7 to 9 hours. One way sedan ₹9,387, two day round trip ₹13,734. Brahma Temple, Pushkar Lake, Camel Fair plan and FAQs.",
  metaKeywords: [
    "delhi to pushkar cab", "delhi to pushkar taxi", "delhi to pushkar cab service", "delhi to pushkar taxi fare", "delhi to pushkar one way cab",
    "delhi to pushkar round trip taxi", "delhi to pushkar distance by road", "delhi to pushkar travel time", "delhi to pushkar by car",
    "pushkar camel fair taxi from delhi", "delhi to pushkar ajmer tour cab", "delhi to pushkar innova crysta", "delhi to pushkar tempo traveller",
    "delhi airport to pushkar taxi", "gurgaon to pushkar cab", "noida to pushkar taxi", "faridabad to pushkar cab", "ghaziabad to pushkar taxi",
  ],
  updated: "2026-12-25",
  distance: "About 480 km",
  travelTime: "7 to 9 hours",
  roads: [
    "Delhi → Gurugram → Jaipur → Kishangarh → Ajmer → Pushkar",
    "Delhi → Gurugram → Sohna → Dausa → Jaipur → Kishangarh → Pushkar",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹9,387", roundTrip: "₹13,734", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹10,395", roundTrip: "₹16,758", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹12,411", roundTrip: "₹21,798", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Pushkar cab** travels about **480 km** and needs **7 to 9 hours** with halts. The **Delhi to Pushkar taxi fare** is **₹9,387** one way by sedan and **₹13,734** for a two day round trip. Driver allowance and GST are included; toll, parking and Rajasthan entry tax are extra.

Pushkar is a small town built around a lake. People come to bathe at the ghats, to see the Brahma temple, to perform family rites, to wander a long bazaar and, once a year, to watch the camel fair. Because the town is compact and many lanes are closed to cars, the trip works best with a little planning. Here you will find the price list, the road, a two day plan, fair season advice, vehicle choices and booking steps.`,
  sections: [
    h2("Pushkar Road Trip Summary", `• **From Delhi:** about 480 km.
• **Time on road:** 7 to 9 hours.
• **Sedan drop:** ₹9,387.
• **Sedan two day return:** ₹13,734.
• **Ajmer:** about 15 km from Pushkar.
• **Advance:** 15% of the fare.
• **Reservations:** +91-9792-000-555 by call or WhatsApp.`),

    h2("Price List: Delhi to Pushkar Taxi", `Our booking system showed these amounts on 25 December 2026. The return figure covers two days. Fair dates, pickup point, extra days and added towns can change the total, so your confirmation shows the final figure.`),
    { title: "Rates by vehicle for one way and return", level: 3, content: "", fareTable: true },
    h3("Which booking to choose", `A one way taxi is right for a longer stay, a yoga or music retreat, or onward travel to Jodhpur or Udaipur. A round trip suits families who want the same car to bring them home.

Two one way sedan bookings would total ₹18,774, so the two day return at ₹13,734 is much the better value when you know your dates.`),
    h3("Costs outside the fare", `• Toll along the highway.
• Parking at Pushkar and on the way.
• Rajasthan vehicle entry tax.
• Night charge where it applies.
• Camel cart, ropeway and guide charges.
• Priest's fee, hotel and food.`),
    h3("Per head on a return", `Four in a sedan pay about ₹3,434 each before tolls. Six in an Ertiga pay about ₹2,793 and six in a Crysta about ₹3,633.`),

    h2("The Road from Delhi to Pushkar", `You travel south west through Haryana into Rajasthan, pass Jaipur and finish over the Aravalli slopes.`),
    h3("By Gurugram, Jaipur and Kishangarh", `NH-48 carries you through Gurugram, Neemrana and Kotputli to Jaipur. From there the highway runs to Kishangarh, and the last part goes by Ajmer or a bypass to Pushkar. Your driver picks the final approach according to restrictions on the day.`),
    h3("Using the expressway to Dausa", `Some trips take the Delhi to Mumbai Expressway from the Sohna side as far as Dausa before turning to Jaipur. It can be smoother, especially for South Delhi and Faridabad pickups.`),
    h3("Where to stop", `Neemrana or Kotputli for breakfast and a point near Jaipur for lunch work well. Carry water, and ask for extra breaks if children or elders are with you.`),
    h3("Start time", `Set out between 5 and 6 am to reach Pushkar in the early afternoon, check in and still see the lake at sunset. Winter fog near the capital can delay the first hours.`),

    h2("Brahma Temple Darshan", `The temple dedicated to Brahma is the reason many people first hear of Pushkar, since shrines to the creator are very rare. It is reached on foot through the bazaar. Steps lead up to a marble courtyard.

Footwear is removed outside, and bags, phones or cameras may have to be left at a counter. Timings change with the season and close for a period in the day, so check locally. Weekday mornings are generally the calmest.`),

    h2("Pushkar Lake and the Ghats", `The lake is considered one of the holiest bodies of water in India, with many ghats around it.`),
    h3("Bathing and prayers", `Carry a change of clothes. Remove shoes well before the steps, do not use soap in the water and keep your distance from others who are praying. If a priest offers a ritual, agree what it includes and what you will give before it begins.`),
    h3("Sunset on the water", `Evening light on the white buildings is the sight most visitors remember. Sit quietly on a ghat or a rooftop café, and ask before photographing anyone.`),

    h2("Other Things to See and Do", `The town is small enough to explore on foot, with the car useful for places at its edge.`),
    h3("Savitri Temple", `A hilltop temple with a wide view of the lake and desert edge. A ropeway saves the climb; check that it is running on your day.`),
    h3("Pap Mochani Temple", `Another hill shrine, reached by a shorter climb, quiet at sunrise.`),
    h3("Varaha and Rangji Temples", `Varaha is one of the old temples of the town. Rangji is noted for its southern style tower.`),
    h3("Bazaar, desert rides and food", `The main street sells embroidered bags, skirts, silver jewellery and incense. Camel carts and rides operate towards the sand. Pushkar is a vegetarian town, known for malpua and rose products such as gulkand. Alcohol and meat are not permitted.`),

    h2("Pushkar Camel Fair from Delhi", `Around Kartik Purnima, in October or November, the town hosts its famous fair. Traders bring camels and horses to the sands, and there are competitions, music, stalls and a great bathing day on the lake.`),
    h3("Planning a fair visit", `• Check the official dates for the year.
• Book room and taxi weeks or months ahead.
• Arrive before the last days if you want the livestock.
• Expect cars to be stopped outside the centre.
• Carry a scarf for dust and a cap for the sun.
• Keep valuables close in crowds.`),
    h3("Photography trips", `Early morning and dusk give the best light on the fairground. Tell us your preferred hours so that the driver can plan parking and pickup.`),

    h2("Two Day Itinerary", `A comfortable plan for most families.`),
    h3("Day one", `• **5 am:** leave Delhi.
• **1 to 2 pm:** reach Pushkar and check in.
• **4 pm:** Brahma temple and bazaar.
• **Sunset:** lake and ghats.`),
    h3("Day two", `• **Dawn:** prayers at the lake or the Savitri ropeway.
• **9 am:** breakfast and check out.
• **10 am:** short visit to Ajmer if you wish.
• **Afternoon:** drive to Delhi.`),
    h3("Three days", `Add a full morning in Ajmer and a stop in Jaipur on the way back, or simply rest in Pushkar, which rewards a slow pace.`),

    h2("Ajmer and Other Rajasthan Routes", `Pushkar fits easily into a longer circuit.`),
    h3("Ajmer Sharif", `Ajmer is a short drive over the hill. For the Dargah visit and city sights read [Delhi to Ajmer cab](/delhi-to-ajmer-cab-service).`),
    h3("Jaipur and Khatu Shyam", `Both can be joined on the way: [Delhi to Jaipur cab](/delhi-to-jaipur-cab) and [Delhi to Khatu Shyam cab](/delhi-to-khatu-shyam-cab-service).`),
    h3("Jodhpur, Jaisalmer and Bikaner", `For forts and the desert, see [Delhi to Jodhpur cab](/delhi-to-jodhpur-cab-service), [Delhi to Jaisalmer cab](/delhi-to-jaisalmer-cab-service) and [Delhi to Bikaner cab](/delhi-to-bikaner-cab-service).`),
    h3("Udaipur, Chittorgarh and Mount Abu", `Southward options are [Delhi to Udaipur cab](/delhi-to-udaipur-cab-service), [Delhi to Chittorgarh cab](/delhi-to-chittorgarh-cab-service) and [Delhi to Mount Abu cab](/delhi-to-mount-abu-cab-service). The full list is on the [Rajasthan taxi service from Delhi](/taxi/rajasthan-taxi-service-from-delhi) page.`),

    h2("Choosing Your Car", `Think about the length of the drive and what you will bring back.`),
    h3("Sedan", `For couples and three adults, economical and comfortable.`),
    h3("Ertiga or Carens", `For five or six with small bags.`),
    h3("Innova Crysta", `For parents, grandparents, photographers with gear and anyone who values space.`),
    h3("Tempo Traveller", `For friends, wedding guests or a tour group. See [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),

    h2("Destination Weddings and Group Stays", `Pushkar and its surroundings host many weddings in the cooler months. Guests arrive with outfits, gifts and odd shaped bags, often at different times. Share the venue pin, the function schedule and a list of travellers with pickup addresses.

A resort may lie some distance outside town, which changes the drop point and sometimes the fare. Confirm whether cars can stay at the venue and whether airport or station pickups for late guests are needed.`),

    h2("Where to Stay", `Lakeside guest houses give the finest views but may be inside lanes where a car cannot go, so you will carry bags for a stretch. Resorts on the outskirts have parking, gardens and pools and suit families. Camps and tents appear during the fair. Before paying, ask about car access, parking, hot water, check in time and the noise level near festival grounds.`),

    h2("Weather and Best Time to Visit", `October to March is pleasant, with cold nights in December and January. April to June is very hot, so sightseeing is best at dawn and dusk. July to September brings occasional rain, a fuller lake and green hills, with fewer visitors.`),

    h2("Town Etiquette", `Cover shoulders and knees near temples and ghats. Public affection is frowned upon. Ask before taking photographs. Do not feed cattle in narrow lanes. If someone presses a flower into your hand and then asks for money, decline politely and keep walking. Fix prices for rides and services before you accept them.`),

    h2("Pickup Across Delhi NCR", `We collect from any home, hotel, station or airport terminal. Gurugram addresses lie on the way. Noida, Ghaziabad and Faridabad pickups cross the city first, which adds time and may alter the fare. Send a map pin, a landmark and a second number. Overseas visitors can read our page on [cabs for NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),

    h2("Cab, Train or Bus to Pushkar", `There is no convenient mainline station in Pushkar itself for most travellers, so rail passengers usually get down at Ajmer Junction and continue by taxi or bus. Fast trains serve Ajmer from Delhi, which suits solo travellers.

A direct taxi avoids changing at Ajmer with luggage, lets a family stop when it wishes and keeps the car available for Ajmer or Jaipur.`),

    h2("Travelling with Seniors and Children", `• Choose a car with easy entry.
• Stop every two to three hours.
• Keep medicines and water at hand.
• Pick a hotel that the car can reach.
• Use the ropeway instead of climbing.
• Avoid the peak fair days.
• Keep children away from animals on the sand unless the handler is with them.

The walk through the bazaar is level in most places but crowded. Take it slowly and sit whenever needed.`),

    h2("Packing for Pushkar", `Comfortable slippers, modest light clothes, a shawl for winter evenings, sunscreen, a cap, small notes, identity proof and basic medicines cover most needs. Add a cloth bag for shopping and a towel if you plan to bathe. During the fair, a dust mask or scarf helps.`),

    h2("Shopping Without Hurry", `Set a budget before walking the bazaar. Compare a few shops, check stitching and zips on bags, and ask what metal a piece of jewellery is made of. Heavy purchases are best collected on the way out so they can go straight into the car. Keep receipts for costlier items.`),

    h2("Your First Evening in Pushkar", `After a long drive, start gently. Check in, wash and have something light. Then walk down to the nearest ghat and simply sit for a while. The bells, the pigeons and the changing colour of the water set the mood better than any list of sights.

As the light fades, stroll through part of the bazaar without buying much. Notice which shops you would like to return to. Eat early, especially with children, and ask the guest house how far the temple is on foot.

Before sleeping, tell your driver the next morning's plan. Charge phones, keep temple clothes ready and put small notes in one pocket, so that the dawn starts without a search through suitcases.`),

    h2("A Morning Walk Through the Town", `Pushkar is at its gentlest just after sunrise. Shopkeepers are sweeping, tea is boiling and the ghats have room. Begin at the lake, move to the Brahma temple before the crowd builds and return by a different lane for breakfast.

Wear slippers that come off easily, since you will remove them often. Stay alert for cows, scooters and monkeys near the hills. If you want to climb to a hill temple, go before the sun is high and carry water.

A walk of two or three hours is enough for most families. Leave the middle of the day for rest, a long lunch or a short drive to Ajmer.`),

    h2("Performing Family Rites at the Lake", `Many visitors come to offer prayers for ancestors. Ask your family priest or elder about the day, the items and the order of the ritual before you leave home. In Pushkar, agree the whole fee with the local priest in front of the family before you sit.

Carry dry clothes and a towel. Ask one person to look after footwear, bags and phones. Children should stay well back from the water unless an adult holds them. If the ritual matters more than sightseeing, reach the previous evening so nobody is hurried.`),

    h2("Retreats, Yoga and Longer Stays", `Some travellers come for a week or more of music lessons, yoga or quiet. For them a one way taxi is usually the sensible booking. Send the exact address of the retreat, since several lie outside the centre on narrow approach roads.

Tell us about instruments, mats and large bags. When your stay ends, book the return a few days ahead. If your dates are flexible, avoid the fair week, when traffic is heavy and rooms are costly.`),

    h2("What the Drive Feels Like", `The first stretch is the city and its suburbs, with signals and trucks. Past Manesar the road opens and the colours change from grey to brown and gold. Around Behror and Kotputli there are busy highway eateries, and low rocky ridges begin to appear.

After Jaipur the traffic thins. Near Kishangarh you see marble yards, and then the Aravalli hills gather around Ajmer and Pushkar. The final climb and descent is short and scenic. Anyone who feels sick on bends should sit in front for that part.

Ask the driver to keep a steady pace. Arriving an hour later and relaxed is better than arriving early and shaken.`),

    h2("Returning to Delhi", `Settle the bill and pack the night before. A departure soon after breakfast usually brings you home by evening. Leaving after lunch means reaching at night, with heavy traffic on the last stretch.

Count shopping bags before the car moves. If you want to stop at Ajmer or Jaipur, say so at booking, as the city detour takes time. On reaching home, check the seats, door pockets and boot for spectacles, chargers and parcels.`),

    h2("Mistakes First Time Visitors Make", `• Trying a same day return.
• Booking a lakeside room without asking about the walk.
• Expecting the car to enter every lane.
• Accepting a flower or thread without knowing the price.
• Arriving for the fair without a reservation.
• Forgetting modest clothes for the ghats.
• Leaving no time to rest after the drive.

Each is avoided with a short conversation before you book.`),

    h2("Is a Private Cab Right for This Trip?", `A solo traveller on a tight budget may prefer a train to Ajmer and a local ride. A couple who like their own timing, a family with grandparents or a group of friends with bags will usually find a single car from door to door far easier. Weigh comfort, time and money, and give the journey at least one night.`),

    h2("Pushkar for Photographers and Painters", `Blue and white walls, the curve of the ghats, turbans, camels and hill light draw many people with cameras and sketchbooks. Plan the day around the two soft hours after sunrise and before sunset, and keep the harsh middle for food and rest.

Ask before taking a portrait and respect a refusal. Photography near bathers and inside temples is often restricted. Carry spare batteries and protect lenses from dust. A car with space for tripods and bags, and a driver who knows your timing, makes early starts much easier.`),

    h2("Choosing Between a Weekend and a Weekday", `Weekends bring day visitors from Jaipur and families from the capital, so parking fills and the bazaar is busy by noon. A Tuesday to Thursday visit gives quieter ghats, easier temple darshan and often a better choice of rooms.

If only a weekend is possible, leave Delhi very early, see the lake and temple in the morning of the second day and start back before the afternoon rush. Tell us your leave timings so that the pickup hour suits your office and school schedule.`),

    h2("How to Book", `1. Call or WhatsApp **+91-9792-000-555**, or search on this page.
2. Give pickup address, date and number of days.
3. State adults, elders, children and bags.
4. Mention Ajmer, Jaipur, a wedding venue or fair dates.
5. Read the written fare and pay the 15% advance.
6. Note the car number and driver contact.`),
    h3("Cancellation and changes", `A cancellation 24 hours before pickup is refunded apart from payment gateway charges; later ones carry a fee. Extra days and distance are charged at agreed rates. See the [terms and conditions](/terms-conditions).`),

    h2("Making the Most of One Night", `With a single night, do less and enjoy it more. Choose the temple, one long sit by the lake and a walk through the bazaar. Leave the hill temple for the morning only if the group wakes early and feels rested.

Eat near the lake, avoid a late night and settle the departure time with your driver. A calm second morning is the difference between a short holiday and a long drive with a stop in the middle.`),

    h2("Meeting Your Driver in Town", `Cars wait in parking areas outside the busiest lanes. Before walking in, note the parking name, take the driver's number on paper and agree when you will call. If you are delayed, say so. If the group separates, gather at one known landmark and wait there.

Mobile signal can weaken during the fair, so a fixed time and place are more reliable than a last minute call.`),

    h2("Questions to Ask Before You Pay", `• How many days does the fare cover?
• Is driver allowance included?
• What are the expected tolls and entry tax?
• Which car class will come?
• Where will the car park in Pushkar?
• What changes during fair days?
• How much is due later, and when?

A written answer to each protects both sides and keeps the holiday friendly.`),

    h2("Booking for Parents or Guests", `If you are arranging the trip for someone else, share both numbers, the hotel address and the person who can approve changes. Ask travellers to message at lunch and on arrival. Choose an easy first evening, a comfortable car and a hotel without many stairs.`),
  ],
  faqs: [
    { question: "What is the cab fare from Delhi to Pushkar?", answer: "A one way sedan is ₹9,387, an Ertiga ₹10,395 and an Innova Crysta ₹12,411, with GST and driver allowance. Toll, parking and entry tax are extra." },
    { question: "How much is a two day round trip to Pushkar?", answer: "₹13,734 by sedan, ₹16,758 by Ertiga and ₹21,798 by Innova Crysta, excluding toll, parking and entry tax." },
    { question: "How far is Pushkar from Delhi by road?", answer: "About 480 km." },
    { question: "How long is the drive?", answer: "Usually 7 to 9 hours including breaks." },
    { question: "How far is Ajmer from Pushkar?", answer: "About 15 km." },
    { question: "Can the taxi reach the Brahma temple?", answer: "No. The car stops at parking outside the busy lanes and you walk through the bazaar." },
    { question: "When is the Pushkar Camel Fair?", answer: "Around Kartik Purnima in October or November. Check official dates each year." },
    { question: "Is one night enough in Pushkar?", answer: "Yes for the temple, lake and bazaar. Take two nights to add Ajmer comfortably." },
    { question: "Can I visit Pushkar as a day trip from Delhi?", answer: "No. The round distance is close to 1,000 km, so plan at least one night." },
    { question: "Is one way booking available?", answer: "Yes, from ₹9,387 in a sedan." },
    { question: "Which car is best for a family with elders?", answer: "An Innova Crysta." },
    { question: "Is non vegetarian food available in Pushkar?", answer: "No. Pushkar is a vegetarian town and alcohol is not permitted." },
    { question: "Is there a ropeway to Savitri temple?", answer: "Yes. Check that it is operating on the day you visit." },
    { question: "How much advance confirms the cab?", answer: "15% of the fare." },
    { question: "Can Jaipur be added to the trip?", answer: "Yes. It falls on the route; add time or a day for sightseeing." },
    { question: "Can I book from Gurgaon or IGI Airport?", answer: "Yes. Share your address or flight details." },
  ],
}
