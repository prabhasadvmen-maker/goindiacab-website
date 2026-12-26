// Delhi → Mathura, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiMathuraDoc: RouteDocContent = {
  destination: "Mathura",
  state: "Uttar Pradesh",
  h1: "Krishna Janmabhoomi by Road: Book a Car from Delhi for Mathura Darshan",
  tagline: "One Way and Same Day Round Trip Taxi to the Land of Braj",
  metaTitle: "Delhi to Mathura Cab & Taxi | One Way Sedan ₹3,774",
  metaDescription: "Delhi to Mathura cab: about 183 km, 3 to 4 hours. One way sedan ₹3,774, round trip ₹5,311, Ertiga and Innova Crysta fares, temple plan, route map and FAQs.",
  metaKeywords: [
    "delhi to mathura cab", "delhi to mathura taxi", "delhi to mathura cab service", "delhi to mathura taxi fare", "delhi to mathura one way cab",
    "delhi to mathura round trip taxi", "delhi to mathura same day cab", "delhi to mathura distance by road", "delhi to mathura travel time",
    "delhi to mathura vrindavan cab", "delhi airport to mathura taxi", "noida to mathura cab", "gurgaon to mathura taxi", "faridabad to mathura cab",
    "ghaziabad to mathura taxi", "delhi to mathura innova crysta", "delhi to mathura ertiga", "mathura janmabhoomi darshan taxi",
  ],
  updated: "2026-12-25",
  distance: "About 183 km",
  travelTime: "3 to 4 hours",
  roads: ["Delhi → Noida → Yamuna Expressway → Mathura", "Delhi → Faridabad → Palwal → Kosi Kalan → Mathura"],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹3,774", roundTrip: "₹5,311", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹4,158", roundTrip: "₹6,464", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹4,927", roundTrip: "₹8,385", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Mathura cab** covers about **183 km** and usually takes **3 to 4 hours**. A one way sedan is **₹3,774** and a same day round trip is **₹5,311**, with driver allowance and GST included and tolls, parking and state entry tax extra.

Mathura is a short drive on the map and a full day in practice. Temples close for hours in the middle of the day, lanes near the shrines do not allow cars, and the walk from the parking place can matter as much as the highway. This guide is written around those facts. It covers the fare for each car, the two roads, when to leave, how to plan darshan in Mathura and Vrindavan, the longer Braj circuit, pickups across Delhi NCR, and the questions families ask before they book.`,
  sections: [
    h2("Delhi to Mathura Cab: Fast Facts", `• **Road distance:** about 183 km from central Delhi, more or less by your address.
• **Usual drive:** 3 to 4 hours, longer in winter fog and on festival days.
• **One way sedan:** ₹3,774.
• **Same day round trip sedan:** ₹5,311.
• **Largest car in this table:** Innova Crysta for 6 to 7 people; Tempo Travellers for bigger groups.
• **To confirm a booking:** 15% advance, the rest as agreed on your confirmation.
• **Booking number:** +91-9792-000-555.`),

    h2("Delhi to Mathura Taxi Fare and Price List", `The fares below come from our booking system for a Delhi pickup and a Mathura drop, checked on 25 December 2026. They include the driver allowance and GST. Tolls, parking, state entry tax and any night charge are added as actually applicable. Fares can change, and the figure shown when you book is the one that counts.

Choose one way when you are staying in Mathura or travelling onwards. Choose round trip when the same car has to bring you home.`),
    { title: "Car wise fare for one way and round trip", level: 3, content: "", fareTable: true },
    h3("What the fare includes", `• The car with fuel and a driver for the booked trip.
• Driver allowance and GST in the figures shown above.
• Pickup from your home, hotel, office, railway station or airport terminal in Delhi.
• Drop at the address you give in Mathura, or as close as a car is permitted to go.`),
    h3("What is charged separately", `• Highway and expressway tolls.
• Parking at temples, stations and airports.
• Uttar Pradesh entry tax where it applies to the vehicle.
• Extra kilometres beyond the booked trip.
• Night charges, long waiting and unplanned detours.

Ask for the expected toll and tax along with your quote. It takes one message and removes the most common surprise at the end of a trip.`),
    h3("One way or round trip: which costs less for you", `Take a sedan as the example. One way out costs ₹3,774. Booking two separate one way trips on the same day would cost about ₹7,548, while a same day round trip is ₹5,311. If you are coming back the same day, the round trip is clearly the better choice.

The picture changes for an overnight stay. A round trip then holds the car for two days, with allowance for both. Compare that quote with two one way bookings before you decide. Send us your dates and we will write out both.`),

    h2("Delhi to Mathura Distance by Road and Route Options", `There are two sensible roads. The better one for you depends mostly on where you start, not on which looks shorter on a map.`),
    h3("Route through the Yamuna Expressway", `From South East Delhi and Noida, drivers cross into Noida, follow the Noida and Greater Noida Expressway and join the **Yamuna Expressway**. You leave it at the Mathura exit and drive the last stretch on the link road into the city. The surface is smooth, there are no town crossings on the main run and rest stops are spaced along the way.

The expressway is tolled. In dense winter fog it can become slow, and speed limits are enforced strictly.`),
    h3("Route through Faridabad, Palwal and Kosi Kalan", `The older highway, **NH-19**, leaves Delhi through Badarpur and passes Faridabad, Ballabgarh, Palwal, Hodal and Kosi Kalan. For pickups in South Delhi, Faridabad and often Gurgaon it can be the more direct line. It runs through busy towns, so market hours and crossings decide how quick it feels.`),
    h3("How long does Delhi to Mathura take?", `On an ordinary day allow **3 to 4 hours** including a short break. A start before 6 am usually clears the city quickly. Friday evenings, long weekends, Janmashtami, Holi and Govardhan Puja can add hours, and much of that delay is inside Mathura and Vrindavan, not on the highway.`),
    h3("Best time to leave Delhi", `For a same day darshan, leave between **5 and 6 am**. You arrive while morning darshan is open, see two places before the afternoon closure, rest and eat while temples are shut, and use the evening for Vrindavan. A 9 am start often means reaching just as doors close.`),
    h3("Breakfast and rest stops", `Early travellers usually stop once. The expressway has plazas with food and toilets, and NH-19 has many family dhabas between Palwal and Kosi Kalan. Tell the driver if you want pure vegetarian food, a clean washroom for elders, or no stop at all because you are keeping a fast.`),

    h2("Choosing the Right Car for Mathura", `The right car is the one that leaves everyone comfortable after four or more hours of sitting and several rounds of getting in and out.`),
    h3("Sedan for one to four people", `A Dzire or Etios suits a couple or a small family with light bags. It is the lowest priced option here and easy to take through narrower roads. Three adults are more comfortable than four on a long day.`),
    h3("Ertiga or Carens for five or six", `The extra row helps a family with children and grandparents. When all seats are used, luggage space becomes small, so mention bags if you are staying overnight.`),
    h3("Innova Crysta for elders and longer days", `The Crysta gives higher seats, more legroom and a calmer ride on broken stretches. Families travelling with senior citizens often prefer it even when a smaller car would hold everyone.`),
    h3("Tempo Traveller for larger groups", `Kirtan groups, extended families and office parties do better together in one vehicle than split across cars. See [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi). Large vehicles cannot go as close to the temples as small cars, so plan for e-rickshaws for the last part.`),

    h2("Planning Darshan in Mathura", `Temple timings change between summer and winter and on festival days. Check the current hours before you travel and treat any timetable you read online as a guide only. Most major temples close for a few hours from around noon.`),
    h3("Shri Krishna Janmabhoomi", `This is the reason many people make the trip. The complex marks the place honoured as Lord Krishna's birthplace. Security is strict: mobile phones, cameras, bags and many other items are not allowed inside. There are cloakroom counters, but queues form on busy days. The easiest plan is to leave phones and bags locked in the car with the driver and carry only what you need.`),
    h3("Dwarkadhish Temple", `In the old city, Dwarkadhish is known for its painted interiors and for darshan that opens in set slots during the day. Cars stop some distance away. Expect a walk through market lanes or a short e-rickshaw ride.`),
    h3("Vishram Ghat and the Yamuna", `Vishram Ghat is close to Dwarkadhish and is the best known of Mathura's ghats. The evening aarti on the Yamuna is a quiet, lovely end to a visit. Boatmen offer short rides; agree the price before you step in.`),
    h3("Other places if you have time", `The Government Museum in Mathura holds an important collection of sculpture from the Mathura school. Check its weekly holiday before planning around it. Gita Mandir on the Mathura to Vrindavan road is an easy stop on the way across.`),

    h2("Adding Vrindavan to Your Mathura Trip", `Vrindavan is only about 12 to 15 km from Mathura, and most families see both in one day. If Vrindavan is your main destination, look at the [Delhi to Vrindavan cab](/delhi-to-vrindavan-cab-service) page as well.`),
    h3("Banke Bihari Temple", `The most visited temple in Vrindavan sits in a dense neighbourhood. Cars are kept at a distance, the lanes are crowded and weekends can be intense. Elders and small children need an arm to hold. Leave valuables behind, and hold your spectacles and bags, because monkeys take them quickly.`),
    h3("Prem Mandir", `Prem Mandir is a large white marble temple with gardens and scenes from Krishna's life. It is especially popular after dark, when it is lit in changing colours. Many day trips keep it for last and then start back to Delhi.`),
    h3("ISKCON Vrindavan", `The Krishna Balaram Mandir run by ISKCON is known for its kirtan and orderly darshan. It is a comfortable stop for first time and foreign visitors, and there is vegetarian food nearby.`),

    h2("The Wider Braj Circuit", `With two days, or a very early start and a focused plan, you can go beyond the two main towns. Extra places add kilometres and hours, so include them in your booking instead of deciding on the road.`),
    h3("Govardhan and the parikrama", `Govardhan is roughly 22 km from Mathura. The full parikrama of the hill is about 21 km and takes most walkers many hours. Some families walk part of it, others use an e-rickshaw. The driver can drop you at the starting point and collect you at an agreed place.`),
    h3("Barsana and Nandgaon", `Barsana, linked with Radha Rani, is about 45 to 50 km from Mathura, and Nandgaon is close to it. The Radha Rani temple stands on a hill with steps. Lathmar Holi here draws very large crowds and needs early planning.`),
    h3("Gokul and Mahavan", `Gokul, across the Yamuna and about 15 km away, is associated with Krishna's childhood. It suits a slower morning when you want a calmer place than the big temples.`),

    h2("Sample Plans for Your Trip", `Use these as a starting point and shift them to match temple timings on your date.`),
    h3("Same day Mathura and Vrindavan", `• **5:30 am:** pickup in Delhi.
• **9:00 am:** reach Mathura, visit Krishna Janmabhoomi.
• **10:45 am:** Dwarkadhish and Vishram Ghat.
• **12:30 pm:** lunch and rest while temples are closed.
• **4:30 pm:** drive to Vrindavan for Banke Bihari.
• **6:30 pm:** Prem Mandir and ISKCON.
• **8:00 pm:** start back, reaching Delhi around midnight.

It is a long day. With elders, drop one temple and leave Vrindavan by 7 pm.`),
    h3("Two days with Govardhan", `• **Day 1:** Delhi to Mathura, Janmabhoomi and Dwarkadhish, evening aarti at Vishram Ghat, night in Mathura or Vrindavan.
• **Day 2:** early darshan in Vrindavan, Govardhan in the late morning, return to Delhi by evening.`),
    h3("Mathura on the way to Agra", `Agra lies about 60 km beyond Mathura, so some travellers combine them. Seeing the Taj Mahal and doing full darshan on one day is tiring; two days are far better. Note that the Taj Mahal is closed to visitors on Fridays. For the Agra leg see [Delhi to Agra cab](/delhi-to-agra-cab-service).`),

    h2("Pickup Across Delhi NCR", `The same trip can start from anywhere in the region. Your fare may differ from the central Delhi figure because the distance differs.`),
    h3("Delhi neighbourhoods", `We pick up from South, East, West, North and Central Delhi. For lanes a car cannot enter, choose a corner or gate nearby and send a map pin. A clear pin saves more time than a long address.`),
    h3("Noida, Ghaziabad, Gurgaon and Faridabad", `Noida and Greater Noida are well placed for the Yamuna Expressway. Faridabad sits directly on the NH-19 route. From Gurgaon the driver chooses between Sohna and Palwal or Faridabad according to traffic. Ghaziabad pickups usually cross through Noida.`),
    h3("Delhi airport and railway stations", `Visitors landing at IGI Airport can go straight to Mathura. Send your flight number and terminal, and allow for immigration and baggage on international arrivals. From New Delhi or Nizamuddin station, give the train number and coach so the meeting point is clear. After a night flight, consider sleeping first; reaching a temple queue exhausted is no pleasure.`),

    h2("Travelling with Elders, Children and Foreign Guests", `A little preparation changes the whole day.`),
    h3("Senior citizens", `Ask the driver to stop at the closest permitted point and arrange an e-rickshaw for the rest. Carry regular medicines, water and a light snack. Choose weekdays, and prefer morning darshan in summer. Footwear has to be removed at temples, so socks help on hot or cold floors.`),
    h3("Families with children", `Write a phone number on a slip in each child's pocket. Agree a meeting spot before entering a crowded temple. Keep small children away from monkeys and do not carry food openly.`),
    h3("Foreign and NRI visitors", `Dress modestly, remove shoes where asked and follow the security staff. Photography is restricted at several places. Keep some rupees in small notes. Visitors booking from abroad can read our page on [cabs for NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),

    h2("Seasons and Festivals in Mathura", `The month you travel changes the day more than the car does.`),
    h3("October to March", `This is the most comfortable stretch for walking. December and January mornings can bring thick fog on the highway, so avoid a very early start on foggy days and let the driver set a safe speed.`),
    h3("April to June", `Afternoons are very hot. Start early, rest through the middle of the day in a cool place and drink water often.`),
    h3("Monsoon and Janmashtami", `Rain makes the lanes slippery. Janmashtami is the biggest occasion in Mathura, with road closures, long queues and full hotels. Book the car and room well ahead, and accept that you may walk much further than usual.`),
    h3("Holi and Govardhan Puja", `Braj celebrates Holi over several days, with Barsana, Nandgaon, Mathura and Vrindavan each having their own occasions. Colour is thrown freely, so wear old clothes and protect phones. Govardhan Puja after Diwali fills the Govardhan road with pilgrims.`),

    h2("How to Book Your Delhi to Mathura Cab", `1. Call or WhatsApp **+91-9792-000-555**, or use the search box on this page.
2. Give your pickup address, date, time and whether it is one way or round trip.
3. Say how many people and bags, and name any extra places such as Vrindavan or Govardhan.
4. Read the written fare and what it includes.
5. Pay the 15% advance to confirm.
6. Check the car number and driver details before you start.`),
    h3("A message you can copy", `Name; pickup address; travel date and time; one way or round trip; Mathura drop or places to visit; adults, children and seniors; bags; preferred car.`),
    h3("Changes and cancellation", `If your plan changes, tell us as early as you can. Cancellations made 24 hours before pickup are refunded in full apart from payment gateway charges; later cancellations carry a fee. The full wording is on our [terms and conditions](/terms-conditions) page.`),

    h2("Fare Per Person: Sharing the Car", `Families often want to know what the trip costs each traveller. Using the same day round trip figures and counting only the fare, before tolls, parking and tax:

• **Sedan with 4 people:** ₹5,311 works out to about ₹1,330 each.
• **Ertiga with 6 people:** ₹6,464 is about ₹1,080 each.
• **Innova Crysta with 6 people:** ₹8,385 is about ₹1,400 each.

A full Ertiga gives the lowest cost per head, but only if everyone travels light. The Crysta costs a little more per person and buys space, which matters to older knees at the end of a long day.`),

    h2("What to Pack for a Darshan Day", `Pack light, because much of what you carry will have to stay in the car.

• A cloth bag that folds into a pocket.
• Small notes for offerings, e-rickshaws and shoe counters.
• Water, regular medicines and a few dry snacks.
• Socks for hot or cold marble floors.
• A shawl or light layer in winter, and a cap or scarf in summer.
• Wet wipes and tissues.
• A photocopy or phone photo of your identity document, kept safely.
• The car number and driver's phone number written on paper.

The last item sounds old fashioned, but it is the one people miss most when phones have been left behind at a security gate.`),

    h2("Meeting Your Driver Again After Darshan", `Because cars wait away from the temples, the return is where families lose time. Before you walk off, agree three things: the exact spot, a landmark beside it and an approximate time. Take a photo of the parking sign if your phone is with you. If it is not, ask the driver to write the parking name on your slip.

If the crowd pushes you out of a different gate, do not wander looking for the car. Borrow a phone or ask at a shop, call the driver and stay in one place. Elders and children should always remain with an adult who knows the meeting point.`),

    h2("Food, Water and Toilets on the Way", `Braj is a vegetarian region in its temple areas, and many visitors also avoid onion and garlic on darshan days. Sweets, especially peda, are the best known thing to bring home from Mathura. Buy from a shop that looks busy and clean, and check the packing date.

Drink sealed water. Toilets are easiest to find at expressway plazas, larger dhabas and some restaurants, and harder to find in old city lanes. Ask your driver for a stop before entering the temple area, not after. If someone in the group has diabetes, never rely on finding food at a fixed hour, since darshan queues do not follow meal times.`),

    h2("Avoiding Touts and Extra Charges", `Most people around the temples are helpful, but busy pilgrim towns also attract persistent guides.

• Agree any guide fee before you start walking, or say no clearly.
• Do not hand money to someone who offers to jump the queue.
• Give donations at official counters and ask for a receipt.
• Count change after buying offerings.
• Keep your footwear at a proper counter rather than with a stranger.
• Do not accept a tilak or thread if you are not willing to be asked for money afterwards.

Your driver can point you to the usual parking and walking route, but is not a temple guide and cannot promise entry or a particular darshan time.`),

    h2("Where to Stay if You Make It Two Days", `Mathura is convenient for Janmabhoomi, Dwarkadhish and the railway junction. Vrindavan is better if you want early morning and late evening darshan there. Govardhan suits those beginning the parikrama at dawn.

Before paying for a room, ask whether a car can reach the door, where it can be parked, whether there is a lift and how hot water works in winter. Dharamshalas and ashrams often have entry timings at night, so confirm them if you expect to arrive late. Send us the hotel name and a map pin, and tell us whether the car should stay overnight with you.`),

    h2("Planning the Drive Back to Delhi", `The return needs as much thought as the morning. Temple areas empty in waves after evening darshan, and the first half hour is usually the slowest. Eat something light, use a toilet before you set off and let the driver choose the road according to traffic.

On Sundays and holiday evenings, entering Delhi can take longer than the whole highway run. If someone has a train or a flight afterwards, say so at booking and keep a wide margin. After a long day of walking, people fall asleep quickly, so fasten seat belts before that happens.`),

    h2("Driving in Winter Fog", `Fog on the expressway and the highway can cut visibility to a few metres on some December and January mornings. A careful driver slows down or delays the start, and that is the right choice even if a darshan slot is missed.

Do not ask the driver to make up time in fog. If your dates allow, start a little later, after the light improves, or travel the previous afternoon and sleep in Mathura. Keep one extra layer of clothing inside the car, not in the boot.`),

    h2("What a Clear Quote Should Show", `Before paying the advance, look for these lines in writing:

• Car class and number of seats.
• Pickup address, date and time.
• One way or round trip, and the number of days.
• Places included, such as Vrindavan, Govardhan or Gokul.
• Fare, and whether driver allowance and GST are inside it.
• Tolls, parking, entry tax and night charge, shown as extra where they apply.
• Advance paid and the balance.

If a place you care about is missing from the list, add it before the trip. A change agreed in advance is simple; a detour argued at a parking lot is not.`),

    h2("Car, Train or Bus: What Suits Your Group", `Trains from Delhi to Mathura Junction are frequent and can be quicker than the road, and buses are the cheapest. Both leave you to arrange autos and e-rickshaws for every move after arrival.

A car costs more for one person. For three or four sharing a sedan it often works out reasonably, and it gives a doorstep start, a locked place for phones and bags, stops when elders need them and one driver for Mathura, Vrindavan and the way home. A solo traveller with a light bag may be happier on the train.`),

    h2("Common Mistakes to Avoid", `• Arriving at noon and finding temples closed.
• Planning five temples and Govardhan in one day.
• Carrying phones and large bags to Janmabhoomi.
• Paying strangers who promise a special darshan.
• Leaving spectacles, caps or food within reach of monkeys.
• Not asking about tolls and entry tax before the trip.
• Booking on Janmashtami or Holi at the last moment.`),
  ],
  faqs: [
    { question: "What is the cab fare from Delhi to Mathura?", answer: "A one way sedan is ₹3,774, an Ertiga ₹4,158 and an Innova Crysta ₹4,927, including driver allowance and GST. Tolls, parking and entry tax are extra." },
    { question: "What is the round trip taxi fare from Delhi to Mathura?", answer: "A same day round trip is ₹5,311 in a sedan, ₹6,464 in an Ertiga and ₹8,385 in an Innova Crysta, plus tolls, parking and entry tax." },
    { question: "How far is Mathura from Delhi by road?", answer: "About 183 km from central Delhi. The exact distance depends on your pickup address and the road taken." },
    { question: "How long does a cab take from Delhi to Mathura?", answer: "Usually 3 to 4 hours. Fog, weekends and festivals can make it longer." },
    { question: "Which is the best route from Delhi to Mathura?", answer: "The Yamuna Expressway suits Noida and East or South East Delhi pickups. NH-19 through Faridabad and Palwal often suits South Delhi and Faridabad." },
    { question: "Can I visit Mathura and Vrindavan in one day from Delhi?", answer: "Yes. Leave by 5 or 6 am, visit Mathura in the morning, rest while temples are closed and see Vrindavan in the evening." },
    { question: "Are toll charges included in the Delhi Mathura fare?", answer: "No. Tolls are charged extra, along with parking and any state entry tax." },
    { question: "Can the cab go up to Krishna Janmabhoomi?", answer: "The car stops at the nearest permitted parking or drop point, and you walk or take an e-rickshaw for the rest." },
    { question: "Are mobile phones allowed inside Krishna Janmabhoomi?", answer: "No. Phones, cameras and bags are not allowed inside. Lock them in the car or use the cloakroom." },
    { question: "Do temples in Mathura close in the afternoon?", answer: "Most major temples close for some hours from around noon. Timings differ by season, so check before you travel." },
    { question: "Which car is best for senior citizens going to Mathura?", answer: "An Innova Crysta, for its higher seats and extra legroom. An Ertiga is a lower priced choice for five or six people." },
    { question: "Can I book a taxi from Delhi airport to Mathura?", answer: "Yes. Share your flight number, terminal and landing time when you book." },
    { question: "Is one way cab available from Delhi to Mathura?", answer: "Yes. A one way drop is charged as a one way fare, starting at ₹3,774 for a sedan." },
    { question: "Can I add Govardhan or Barsana to the trip?", answer: "Yes. Tell us before the trip so the extra distance and time are included in your quote." },
    { question: "Is it safe to travel to Mathura at night?", answer: "The highways are used at night, but fog and fatigue are real risks in winter. An evening return is better than a very late one." },
    { question: "How much advance is needed to book?", answer: "A 15% advance confirms the booking." },
    { question: "What happens if I cancel my Mathura cab?", answer: "Cancel 24 hours before pickup for a refund less payment gateway charges. A fee applies to later cancellations." },
    { question: "How early should I book for Janmashtami or Holi?", answer: "Book as soon as your date is fixed, ideally several weeks ahead, especially for an Innova Crysta or Tempo Traveller." },
  ],
}
