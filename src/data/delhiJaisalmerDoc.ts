// Delhi → Jaisalmer, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiJaisalmerDoc: RouteDocContent = {
  destination: "Jaisalmer",
  state: "Rajasthan",
  h1: "Delhi to Jaisalmer Taxi for Sam Desert",
  tagline: "Golden Fort, Sam Sand Dunes and Rajasthan Circuits with One Car",
  metaTitle: "Delhi to Jaisalmer Cab Service | Taxi Fare from ₹14,566",
  metaDescription: "Delhi to Jaisalmer cab: 754 km, 13 to 15 hours. One way sedan ₹14,566, four day round trip ₹21,844. Fort, Sam dunes plan, Innova Crysta, FAQs.",
  metaKeywords: [
    "delhi to jaisalmer cab", "delhi to jaisalmer taxi", "delhi to jaisalmer cab service", "delhi to jaisalmer taxi fare", "delhi to jaisalmer one way cab",
    "delhi to jaisalmer round trip taxi", "delhi to jaisalmer distance by road", "delhi to jaisalmer travel time", "delhi to jaisalmer by car",
    "delhi to jaisalmer road trip", "delhi to jaisalmer innova crysta", "delhi to jaisalmer tempo traveller", "jaisalmer tour package from delhi by car",
    "delhi bikaner jaisalmer taxi", "sam sand dunes taxi from delhi", "gurgaon to jaisalmer cab", "noida to jaisalmer taxi", "delhi airport to jaisalmer taxi",
  ],
  updated: "2026-12-25",
  distance: "About 754 km",
  travelTime: "13 to 15 hours",
  roads: [
    "Delhi → Gurugram → Narnaul → Sikar → Bikaner → Phalodi → Jaisalmer",
    "Delhi → Gurugram → Jaipur → Kishangarh → Jodhpur → Pokhran → Jaisalmer",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹14,566", roundTrip: "₹21,844", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹16,149", roundTrip: "₹26,594", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹19,316", roundTrip: "₹34,511", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Jaisalmer cab** covers about **754 km** and takes **13 to 15 hours** of travel. The **Delhi to Jaisalmer taxi fare** is **₹14,566** one way by sedan and **₹21,844** for a four day round trip, with driver allowance and GST. Toll, parking and Rajasthan entry tax are extra.

Jaisalmer sits far out in the Thar. Its sandstone fort turns gold in the evening, its merchant mansions are carved like lace and the dunes outside town draw travellers through the cool months. Because the distance is large, this is best treated as a journey with halts and not as a dash. Below are the fares, routes, halts, sightseeing, desert camp advice, safety points, cars and booking steps.`,
  sections: [
    h2("What Is the Fare and Distance from Delhi to Jaisalmer?", `• **Distance:** about 754 km.
• **Travel time:** 13 to 15 hours.
• **One way sedan:** ₹14,566.
• **Four day return sedan:** ₹21,844.
• **Comfortable holiday:** five to seven days.
• **Advance:** 15%.
• **Call or WhatsApp:** +91-9792-000-555.`),

    h2("Jaisalmer Taxi Price List from Delhi", `Our booking system showed these figures on 25 December 2026. The round trip column covers four days with the same car and driver. Dates, pickup address, extra days and desert outings can change the total.`),
    { title: "Car wise one way and four day return fares", level: 3, content: "", fareTable: true },
    h3("One way or round trip?", `A one way drop suits travellers who will fly or take a train back, or who are moving on to Gujarat. A return booking suits a circuit, because the car stays with you through every town.

Two one way sedan fares would add up to ₹29,132, so the four day return at ₹21,844 is considerably cheaper.`),
    h3("Costs that are extra", `• Highway toll.
• Parking.
• Rajasthan entry tax.
• Night charges where due.
• Extra kilometres or days.
• Monument tickets, desert camp, camel and jeep rides, guide, hotel and food.`),
    h3("What each person pays on a return", `Four in a sedan pay about ₹5,461 each before tolls. Six in an Ertiga pay about ₹4,432 and six in a Crysta about ₹5,752.`),

    h2("Which Route Is Better for Jaisalmer?", `Two roads make sense, and combining them in a circuit is better still.`),
    h3("Through Sikar and Bikaner", `The western route leaves Haryana towards Sikar, reaches Bikaner and continues through Phalodi. It is generally the more direct line into the desert. Bikaner is a good night stop.`),
    h3("Through Jaipur and Jodhpur", `This goes by the familiar highway to Jaipur, then Jodhpur and Pokhran. It is longer in places but passes two great cities with plenty of hotels.`),
    h3("Do not drive it in one go", `More than twelve hours on the road tires everyone, the driver most of all. We advise one night at Bikaner, Jodhpur or Jaipur. It is safer and you see more.`),
    h3("Timing the day", `Start at first light. Aim to finish before dark, since village stretches may have animals on the road. In winter, allow for morning mist near the capital.`),

    h2("Jaisalmer Fort", `Unlike most forts, this one is still lived in, with homes, temples, guest houses and shops inside its walls. Cars stop below and you walk up through the gates.

Give it two to three hours. See the Jain temples with their fine carving, climb to a viewpoint and wander the lanes. Footwear and leather items are restricted in some temples. Use water sparingly and stay on the public lanes, because the old structure needs care.`),

    h2("Havelis and the Town", `The merchants of Jaisalmer built mansions with balconies and screens cut from yellow stone.`),
    h3("Patwon Ki Haveli", `A cluster of linked mansions, the best known of them all. Parts have museum displays.`),
    h3("Salim Singh and Nathmal Havelis", `Each has its own carved front and story. Both are short stops.`),
    h3("Gadisar Lake", `An old reservoir with shrines at the water's edge, calm at sunrise and evening.`),
    h3("Bada Bagh", `Royal cenotaphs on a low hill outside town, lovely in the late light.`),
    h3("Kuldhara", `An abandoned village often visited on the way to the dunes. Go in daylight and do not climb on walls.`),

    h2("Sam Sand Dunes and Desert Camps", `For many visitors the night in the desert is the heart of the trip.`),
    h3("What happens at a camp", `Camps usually offer tents, dinner and folk music and dance, with camel or jeep rides arranged nearby. Quality differs a lot, so read recent reviews and confirm in writing what is included.`),
    h3("Sunset on the sand", `Reach the dunes well before sunset. Agree the price and length of a ride before you sit. Skip fast dune bashing if you have back trouble, are pregnant or travel with very small children.`),
    h3("Quieter options", `Some operators take guests to less crowded sands. These may need a local vehicle for the last stretch, since a taxi should not be driven onto loose sand.`),

    h2("Tanot and Longewala", `Devotees and history lovers travel towards the border to Tanot Mata temple and the Longewala war site. It is a long day trip on remote roads. Carry identity proof, water and food, check whether any entry restrictions apply and tell us while booking so that distance and time are included.`),

    h2("How Many Days Do You Need?", `Five days is a fair minimum from Delhi. Seven allows Jodhpur or Bikaner properly.`),
    h3("Five day plan", `• **Day 1:** Delhi to Bikaner.
• **Day 2:** Bikaner to Jaisalmer.
• **Day 3:** fort, havelis, lake, evening at a desert camp.
• **Day 4:** Jaisalmer to Jodhpur.
• **Day 5:** Jodhpur to Delhi, a long day.`),
    h3("Seven day plan", `• **Day 1:** Delhi to Bikaner.
• **Day 2:** Bikaner to Jaisalmer.
• **Day 3:** town sights.
• **Day 4:** dunes and camp.
• **Day 5:** to Jodhpur.
• **Day 6:** fort, then to Pushkar or Jaipur.
• **Day 7:** Delhi.

A plan longer than the four days in the table is quoted accordingly.`),

    h2("Rajasthan Routes You Can Combine", `These pages help you plan each leg.`),
    h3("Jodhpur and Bikaner", `The closest partners for Jaisalmer: [Delhi to Jodhpur cab](/delhi-to-jodhpur-cab-service) and [Delhi to Bikaner cab](/delhi-to-bikaner-cab-service).`),
    h3("Jaipur, Ajmer and Pushkar", `On the eastern road see [Delhi to Jaipur cab](/delhi-to-jaipur-cab), [Delhi to Ajmer cab](/delhi-to-ajmer-cab-service) and [Delhi to Pushkar cab](/delhi-to-pushkar-cab-service).`),
    h3("Udaipur, Mount Abu and Chittorgarh", `For a grand tour add [Delhi to Udaipur cab](/delhi-to-udaipur-cab-service), [Delhi to Mount Abu cab](/delhi-to-mount-abu-cab-service) or [Delhi to Chittorgarh cab](/delhi-to-chittorgarh-cab-service).`),
    h3("Khatu Shyam and all routes", `Pilgrims can include [Delhi to Khatu Shyam cab](/delhi-to-khatu-shyam-cab-service). Every option is on [Rajasthan taxi service from Delhi](/taxi/rajasthan-taxi-service-from-delhi).`),

    h2("Which Car Suits a Desert Road Trip?", `Think about hours in the seat and bags in the boot.`),
    h3("Sedan", `Two or three adults with moderate luggage.`),
    h3("Ertiga or Carens", `Families of five or six packing light.`),
    h3("Innova Crysta", `The most comfortable for long days, elders and foreign guests.`),
    h3("Tempo Traveller", `Groups and college or office tours: [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),

    h2("Safety on Remote Stretches", `Fuel up when the driver suggests it. Carry extra drinking water, snacks, a basic medicine kit and a charged power bank. Keep our booking number and the driver's number saved and written down. Do not ask for night driving across empty stretches. In summer, watch for signs of heat exhaustion and rest at once if anyone feels faint.`),

    h2("Best Time to Visit Jaisalmer", `November to February is the favoured season, with mild days and cold nights. A desert festival is usually held in the late winter; confirm dates. October and March are warmer but workable. April to June is extremely hot and many camps reduce operations. The monsoon is brief and light.`),

    h2("Where to Stay", `Inside the fort, guest houses give atmosphere but involve carrying bags uphill, and water use there is a concern. Hotels below the fort have parking and easier access. Heritage hotels on the edge of town suit families. A desert camp is best for one night. Always confirm parking and how the car can reach the gate.`),

    h2("What to Pack for the Desert", `Layers for warm days and cold nights, closed shoes, sandals for camps, sunglasses, sunscreen, lip balm, a scarf against sand, a cap, moisturiser, identity proof and cash for small places. Protect cameras and phones in zip bags.`),

    h2("Food to Taste", `Look for ker sangri, gatte, bajra roti, ghotua laddoo and masala chai. Camps serve buffet dinners. On long road days eat light and choose busy, clean stops.`),

    h2("Shopping in the Golden City", `Embroidered and mirror work textiles, camel leather goods, stone carvings and silver are popular. Bargain politely, check stitching and ask for a bill. Do not buy items made from wildlife.`),

    h2("Pickup Across Delhi NCR", `We pick up from any address in Delhi, Gurugram, Noida, Ghaziabad and Faridabad, and from IGI Airport and railway stations. Share a map pin and a second phone number. Overseas travellers can read about [cabs for NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),

    h2("Cab, Train or Flight to Jaisalmer?", `An overnight train is a sensible, economical way for solo travellers and couples, and flights operate in season. A private car is chosen for the circuit itself, for stopping at Bikaner or Jodhpur, for families who want one driver throughout and for groups who can share the cost.`),

    h2("What the Journey Looks Like", `You leave the dense capital, cross farming country and watch the fields thin out. Beyond Sikar the soil turns sandy and camels appear beside the road. Bikaner brings walls and sweet shops. After it, the horizon widens, villages are far apart and wind turbines rise from the plain.

The last hour is memorable: the fort appears as a long golden shape above flat ground. Wake the sleepers for it.`),

    h2("Arriving and the First Evening", `After two days of travel, keep it gentle. Check in, rest and take tea on a rooftop facing the fort. A short visit to Gadisar Lake is enough if energy remains. Save the fort and the dunes for a fresh day.`),

    h2("Seniors and Children", `Halt overnight both ways, keep sightseeing to morning and evening and choose a hotel without long climbs. Inside the fort, walk slowly on the slopes. At camps, ask for a tent with an attached bath and carry warm clothes. Keep children close near rides and dune edges.`),

    h2("Photography in Jaisalmer", `Morning light suits the havelis and evening light the fort and dunes. Ask before photographing people, and pay only what you agree if a performer poses. Drone flying is heavily restricted near the border, so do not carry one without checking the law.`),

    h2("A Short Story of the Golden City", `Rawal Jaisal, a Bhati Rajput ruler, founded the town in the twelfth century and raised a fort on a triangular hill. For centuries caravans carrying spices, cloth and opium crossed this desert, and the traders who prospered built the mansions you see today.

When sea routes and new borders changed the flow of trade, the town grew quiet. That long quiet is one reason so much of the old stonework survived. Later, roads, the army and tourism brought new life.

Knowing this story helps the sights make sense. A balcony is not only decoration: it shows the wealth of a family, and a narrow lane was designed to keep shade in a fierce climate.`),

    h2("Walking Through the Fort with Care", `Enter early, when the stone is cool and the lanes are calm. The gates turn sharply, a design meant to slow attackers, and the paving is smooth from long use, so wear shoes with grip.

Residents live behind many doors. Lower your voice, ask before stepping onto a private terrace and do not photograph people without consent. Scooters pass through, so keep to one side.

A local guide can point out details you would miss. Agree the time and fee at the start. If you wish to see the temples, check the visiting hours that day.`),

    h2("Planning One Perfect Desert Day", `Sleep in after the long drive, then see Gadisar Lake and one haveli before the sun is high. Lunch and rest in the hotel. In mid afternoon set out towards Sam, stopping at Kuldhara on the way if light allows.

Take your ride while the sun drops, then settle at the camp for music and dinner. Next morning watch the sunrise, have tea and drive back for checkout.

This single loop gives most visitors what they came for without rushing.`),

    h2("How to Judge a Desert Camp", `Ask where exactly the camp stands, how far it is from the sand, whether the bathroom is attached, what dinner includes and when the music stops. Ask about hot water and blankets in winter.

Be wary of prices far below others. Pay through a traceable method and keep the booking message. Share the camp's map pin with your driver a day ahead, since signboards in the area can be confusing.

Families who want silence should say so, because some camps are lively until late.`),

    h2("Honeymoon and Couple Trips", `The desert gives couples quiet evenings and wide skies. Choose a heritage hotel for two nights and a camp for one. Keep the schedule light and allow time for a rooftop dinner facing the lit fort.

A private sedan lets you stop for photographs and keep your own hours. Tell us if you want a surprise arranged at the hotel, and settle it directly with the hotel so that nothing is missed.`),

    h2("Overseas Travellers in the Thar", `Carry your passport for hotel registration and check whether any area near the border is restricted for foreign nationals before planning it. Keep cash for small shops and remote stops.

Request an English speaking driver early, and we will tell you honestly whether one is available for your dates. Drink bottled water, respect local dress customs in villages and temples and allow a buffer day before any international flight.`),

    h2("Visiting Bikaner on the Way", `Bikaner is more than a sleeping stop. Junagarh Fort is well preserved and easy to walk, the old city has handsome mansions and the sweet shops are famous. The Karni Mata temple at Deshnok lies a short way out, on the road towards Jodhpur.

Reach by early afternoon if you want to see any of these. Otherwise enjoy dinner, rest well and leave after breakfast for the final run west.`),

    h2("Using Jodhpur as the Return Halt", `Coming home through Jodhpur gives you a second landscape. Mehrangarh Fort deserves a morning, and the clock tower market is lively in the evening.

If time is short, sleep there and start early for Delhi. If you have two nights, add the blue lanes and a garden. Either way the return feels like part of the holiday.`),

    h2("How the Fare Is Built Up", `The base depends on car class and distance. Driver allowance is counted for each day and tax is applied. Toll, parking and entry tax are paid as they arise.

Dune visits, Tanot, Bikaner side trips and extra nights add kilometres or days. A short list of every place you want, sent before booking, produces a quote that holds.`),

    h2("Mistakes That Spoil a Desert Trip", `• Planning only three days.
• Driving through the night to save a hotel.
• Buying a camp package without reading what it includes.
• Forgetting warm clothes for desert nights.
• Visiting in peak summer with infants or frail elders.
• Keeping a flight from Delhi on the day of return.
• Assuming a taxi can drive onto the dunes.

All can be avoided with a little planning.`),

    h2("Network, Money and Power", `Mobile signal is good in towns and patchy on empty stretches. Download maps and tickets before leaving. Carry a power bank and a car charger.

Cash is useful at small stalls and in villages, while larger hotels take cards and digital payments. Keep some money apart from your main wallet.`),

    h2("What Your Driver Needs From You", `A long circuit goes well when everyone is considerate. Agree the start time each evening, allow proper meal breaks and do not ask for late night runs after a full day. Tell them early if you want to change the route.

Keep the car tidy, keep valuables with you and raise any concern at once, with us as well if needed.`),

    h2("Travelling During School Holidays", `Winter breaks are the busiest weeks in Jaisalmer. Camps fill, room rates climb and the fort lanes are crowded in late morning. Book the car and rooms well ahead, and confirm both again a few days before leaving.

Children handle long drives better with a halt, a few games and snacks they already know. Let them choose one activity in the desert, so the trip feels like theirs too. Summer holidays are cheaper but very hot, so keep outdoor time to early morning and evening.`),

    h2("Group and Office Tours", `For a group, appoint one coordinator who holds the traveller list, hotel bookings and payment record. Decide in advance who sits where, how much luggage each person may bring and what time the vehicle leaves.

Share the plan with everyone in writing. A larger vehicle moves more slowly and needs wider parking, so add time to each leg and keep the daily distance realistic.`),

    h2("What If Something Goes Wrong on the Way?", `If the car develops a fault, stay in a safe place and call us so that help or a replacement can be arranged; on remote stretches this can take time, which is another reason to travel in daylight. If someone is ill, go to the nearest town and see a doctor first.

For a delayed flight or a changed hotel, tell the driver and the booking team early. Any extra day or distance will be explained before you agree to it.`),

    h2("A Final Checklist Before You Leave Delhi", `The evening before, confirm the pickup time, save the driver's number, charge every device and place identity papers in one pouch. Keep medicines, water and a warm layer within reach. Check that hotel and camp bookings carry the right dates, and share the full plan with someone at home.`),

    h2("How to Book a Delhi to Jaisalmer Cab", `1. Call or WhatsApp **+91-9792-000-555**, or search on this page.
2. Give pickup address, date and total days.
3. State passengers, elders, children and bags.
4. List halts, camp night and border visits.
5. Read the written fare and pay the 15% advance.
6. Note the car number and driver contact.`),
    h3("Cancellation", `Cancellation 24 hours before pickup is refunded apart from payment gateway charges; later cancellations carry a fee. See the [terms and conditions](/terms-conditions).`),

    h2("Questions to Settle Before Paying", `• How many days does the quote cover?
• Where are the night halts?
• Is the dune visit included in the distance?
• What toll and tax should we expect?
• Which car class is confirmed?
• Is Tanot part of the plan?
• When is the balance due?

Get the answers in writing before a tour of this length.`),

    h2("Booking for Family or Overseas Guests", `Share two contact numbers, hotel names and the person who may approve changes. Ask travellers to send a message at each night halt. Build in a spare half day, since a long circuit rarely runs to the minute.`),

    h2("Is the Long Drive Worth It?", `If your aim is only to see the dunes for a day, take a train or flight. If you want to watch Rajasthan unfold, stop in Bikaner for sweets, in Jodhpur for the fort and reach the golden city by road, then a private car is a fine way to do it. The rule is simple: give it enough days.`),
  ],
  faqs: [
    { question: "What is the taxi fare from Delhi to Jaisalmer?", answer: "A one way sedan is ₹14,566, an Ertiga ₹16,149 and an Innova Crysta ₹19,316, including GST and driver allowance. Toll, parking and entry tax are extra." },
    { question: "How much is a four day round trip?", answer: "₹21,844 by sedan, ₹26,594 by Ertiga and ₹34,511 by Innova Crysta, excluding toll, parking and entry tax." },
    { question: "How far is Jaisalmer from Delhi?", answer: "About 754 km by road." },
    { question: "How long does the drive take?", answer: "Usually 13 to 15 hours, best split over two days." },
    { question: "Which route is shorter?", answer: "The route through Sikar and Bikaner is generally the more direct one." },
    { question: "Where should we halt?", answer: "Bikaner on the western route, or Jaipur or Jodhpur on the eastern one." },
    { question: "How many days are needed?", answer: "At least five, ideally seven." },
    { question: "Is Sam sand dunes included?", answer: "Mention it while booking so the distance is included. Camp and rides are paid separately." },
    { question: "Can cars go inside Jaisalmer Fort?", answer: "Visitors leave the car below and walk up." },
    { question: "Is one way taxi available?", answer: "Yes, from ₹14,566 in a sedan." },
    { question: "Which car is best?", answer: "An Innova Crysta for comfort on long days." },
    { question: "Can Tanot temple be visited?", answer: "Yes, as a long day trip, subject to local rules and a revised quote." },
    { question: "What is the best season?", answer: "November to February." },
    { question: "Is toll included?", answer: "No." },
    { question: "How much advance is required?", answer: "15% of the fare." },
    { question: "Can I book from Gurgaon, Noida or the airport?", answer: "Yes, from anywhere in Delhi NCR." },
  ],
}
