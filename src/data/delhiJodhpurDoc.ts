// Delhi → Jodhpur, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiJodhpurDoc: RouteDocContent = {
  destination: "Jodhpur",
  state: "Rajasthan",
  h1: "Delhi to Jodhpur Taxi for the Blue City",
  tagline: "Mehrangarh Fort, Desert Circuits and One Way Drops by Private Car",
  metaTitle: "Delhi to Jodhpur Cab Service | Taxi Fare from ₹12,959",
  metaDescription: "Delhi to Jodhpur cab: 669 km, 10 to 12 hours. One way sedan ₹12,959, three day round trip ₹19,209. Mehrangarh Fort plan, Innova Crysta, FAQs.",
  metaKeywords: [
    "delhi to jodhpur cab", "delhi to jodhpur taxi", "delhi to jodhpur cab service", "delhi to jodhpur taxi fare", "delhi to jodhpur one way cab",
    "delhi to jodhpur round trip taxi", "delhi to jodhpur distance by road", "delhi to jodhpur travel time", "delhi to jodhpur by car",
    "delhi to jodhpur innova crysta", "delhi to jodhpur tempo traveller", "jodhpur tour package from delhi by car", "delhi jodhpur jaisalmer taxi",
    "delhi airport to jodhpur taxi", "gurgaon to jodhpur cab", "noida to jodhpur taxi", "faridabad to jodhpur cab", "ghaziabad to jodhpur taxi",
  ],
  updated: "2026-12-25",
  distance: "About 669 km",
  travelTime: "10 to 12 hours",
  roads: [
    "Delhi → Gurugram → Jaipur → Kishangarh → Beawar → Jodhpur",
    "Delhi → Gurugram → Narnaul → Sikar → Nagaur → Jodhpur",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹12,959", roundTrip: "₹19,209", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹14,364", roundTrip: "₹23,423", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹17,174", roundTrip: "₹30,448", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Jodhpur cab** runs about **669 km** and needs **10 to 12 hours** including halts. The **Delhi to Jodhpur taxi fare** is **₹12,959** one way in a sedan and **₹19,209** for a three day round trip, with GST and driver allowance included. Toll, parking and Rajasthan entry tax are paid extra.

Jodhpur is the old capital of Marwar, known for a fort that rises straight out of a rock, indigo painted lanes, spicy snacks and its place as the doorway to the Thar desert. Travellers come for holidays, weddings, the armed forces cantonment, universities, medical study and business in handicrafts. This guide covers the fare list, routes, halts, sightseeing, desert add-ons, cars, pickup areas and booking.`,
  sections: [
    h2("How Much Is a Delhi to Jodhpur Taxi and How Far Is It?", `• **Road distance:** about 669 km.
• **Driving time:** 10 to 12 hours.
• **Sedan one way:** ₹12,959.
• **Sedan three day return:** ₹19,209.
• **Suggested holiday:** four days.
• **Advance to confirm:** 15%.
• **Reservations:** +91-9792-000-555.`),

    h2("Jodhpur Cab Rate List from Delhi", `These amounts were taken from our booking system on 25 December 2026. The return rate covers three days with one car and driver. Pickup point, dates, extra days and side trips can change the total, so the confirmed quote applies.`),
    { title: "One way and round trip charges by car", level: 3, content: "", fareTable: true },
    h3("Is one way or round trip cheaper for you?", `Choose a one way drop when you will fly back, take a train or carry on to Jaisalmer by other means. Choose the return when you want a car at your disposal for the city and the ride home.

Two separate one way sedan bookings would cost ₹25,918. A three day return at ₹19,209 is far better value.`),
    h3("What is not included?", `• Toll on highways.
• Parking charges.
• Rajasthan vehicle entry tax.
• Night charge where applicable.
• Kilometres or days beyond the booking.
• Monument tickets, guides, rides, hotel and food.`),
    h3("Sharing the cost", `On the three day return, four people in a sedan pay about ₹4,803 each before tolls. Six in an Ertiga pay about ₹3,904 and six in a Crysta about ₹5,075.`),

    h2("Which Road Should You Take to Jodhpur?", `There is more than one good way, and the driver chooses with you.`),
    h3("Through Jaipur, Kishangarh and Beawar", `This is the familiar route. NH-48 takes you past Gurugram, Neemrana and Kotputli to Jaipur. You continue by Kishangarh, turn towards Beawar and cross into Marwar through Bilara side roads to Jodhpur. Food and fuel are easy to find.`),
    h3("Through Sikar and Nagaur", `A western option leaves towards Narnaul and Sikar and reaches Jodhpur by Nagaur. It avoids Jaipur city traffic. Facilities are thinner on some stretches, so plan the meal stop.`),
    h3("Best places for a night halt", `Jaipur is a natural halt, though less than half way. Ajmer or Pushkar side halts suit pilgrims and leave a shorter second day. Families with elders should consider breaking the journey.`),
    h3("When should you start?", `Leave by 5 am to arrive in the afternoon or evening. Winter fog can slow the first hours, and summer afternoons on the western plains are very hot.`),

    h2("Mehrangarh Fort and City Sights", `Keep at least one full day for the city itself.`),
    h3("Mehrangarh Fort", `The great fort looks down on the whole city. Its gates, palaces, museum rooms and ramparts need two to three hours. A lift and audio guide are usually available for an extra fee; ask at the counter.`),
    h3("Jaswant Thada", `A white marble memorial near the fort beside a small water body, calm and very photogenic.`),
    h3("Clock Tower and Sardar Market", `The old market around the clock tower is where you find spices, textiles, lac bangles and local snacks. The car waits nearby while you walk.`),
    h3("Toorji Ka Jhalra stepwell", `A restored stepwell in the old town with cafés around it.`),
    h3("Umaid Bhawan Palace", `Part royal residence, part heritage hotel and part museum. Visitors see the museum section; check timings on the day.`),
    h3("Mandore Gardens and Kaylana Lake", `Mandore, the earlier capital, has royal memorials set in gardens. Kaylana Lake is a pleasant evening drive.`),

    h2("The Blue Lanes of the Old City", `The blue houses around Navchokiya and the fort's foot are best seen on foot in the morning. Lanes are narrow and lived in. Walk quietly, ask before photographing people or doorways and take a local guide if you do not want to lose your way. Your driver will drop you at a point where the car can stop and collect you from another.`),

    h2("Desert and Village Trips from Jodhpur", `Jodhpur opens the way to sand and village life.`),
    h3("Osian", `A desert town with old temples and dunes, commonly done as a half day or evening outing.`),
    h3("Bishnoi village drive", `The Bishnoi community is known for protecting trees and wildlife. Jeep visits show village crafts and sometimes blackbuck. These are arranged locally.`),
    h3("Jaisalmer", `The golden city lies about five hours further west. Add at least two nights. Read [Delhi to Jaisalmer cab](/delhi-to-jaisalmer-cab-service).`),
    h3("Bikaner", `North of Jodhpur, known for its fort and food: [Delhi to Bikaner cab](/delhi-to-bikaner-cab-service).`),

    h2("Rajasthan Tour Links from Delhi", `Build a circuit by joining Jodhpur with other cities.`),
    h3("Jaipur and Khatu Shyam", `See [Delhi to Jaipur cab](/delhi-to-jaipur-cab) and [Delhi to Khatu Shyam cab](/delhi-to-khatu-shyam-cab-service).`),
    h3("Ajmer and Pushkar", `Both fit on the Jaipur route: [Delhi to Ajmer cab](/delhi-to-ajmer-cab-service) and [Delhi to Pushkar cab](/delhi-to-pushkar-cab-service).`),
    h3("Udaipur, Chittorgarh and Mount Abu", `Head south with [Delhi to Udaipur cab](/delhi-to-udaipur-cab-service), [Delhi to Chittorgarh cab](/delhi-to-chittorgarh-cab-service) or [Delhi to Mount Abu cab](/delhi-to-mount-abu-cab-service). All options are listed on [Rajasthan taxi service from Delhi](/taxi/rajasthan-taxi-service-from-delhi).`),

    h2("How Many Days Do You Need for Jodhpur?", `Three days is the shortest sensible road trip. Four gives a full city day and an outing. Six or seven allow Jaisalmer too.`),
    h3("Four day plan", `• **Day 1:** Delhi to Jodhpur, evening at the clock tower.
• **Day 2:** Mehrangarh Fort, Jaswant Thada, blue lanes, stepwell.
• **Day 3:** Umaid Bhawan museum, Mandore, Osian at sunset.
• **Day 4:** drive back to Delhi.`),
    h3("Seven day desert circuit", `• **Day 1:** Delhi to Bikaner.
• **Day 2:** Bikaner to Jaisalmer.
• **Day 3:** Jaisalmer fort and dunes.
• **Day 4:** Jaisalmer to Jodhpur.
• **Day 5:** Jodhpur sights.
• **Day 6:** Pushkar or Jaipur.
• **Day 7:** Delhi.`),

    h2("Choosing the Right Car", `Long highway hours and luggage decide it.`),
    h3("Sedan", `Good for one to three adults with two medium bags.`),
    h3("Ertiga or Carens", `For a family of five or six travelling light.`),
    h3("Innova Crysta", `The comfortable choice for elders, desert circuits and foreign guests.`),
    h3("Tempo Traveller", `For wedding parties and groups; see [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),

    h2("Pickup from Delhi NCR and Airport", `Pickup is available from homes, hotels, offices, stations and IGI Airport in Delhi, Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad. Gurugram lies on the way, while pickups on the far side of Delhi may add time and distance. Send a map location and a landmark. International visitors may like our page for [NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),

    h2("Weather and Best Season", `October to March is the comfortable season, with warm days and cool desert nights. April to June is severe, so keep sightseeing to mornings and evenings and carry plenty of water. The monsoon brings limited rain and greener surroundings. The autumn folk festival held around the full moon draws music lovers; confirm dates each year.`),

    h2("Food to Try", `Jodhpur is famous for mirchi bada, mawa kachori, pyaz kachori and thick makhaniya lassi. Taste in small amounts if you have a long drive ahead, choose busy shops and keep bottled water with you.`),

    h2("Shopping in Marwar", `Popular buys include bandhani cloth, leather footwear, wooden furniture, spices and antiques style décor. Ask for a bill, confirm delivery terms for large pieces and check whether spices are packed well. Do not leave purchases visible in a parked car.`),

    h2("Jodhpur Weddings and Palace Stays", `The city hosts many grand weddings. Guests often need airport, station and Delhi pickups on different days. Share the venue, schedule, traveller list and luggage. Arrange cars or a Tempo Traveller early for the winter season.`),

    h2("Work, Study and Family Visits", `Students joining institutes, families visiting defence personnel, doctors, exporters and buyers travel this route regularly. A one way cab carries trunks and boxes without the trouble of changing trains. Mention heavy items while booking and keep identity papers in the cabin.`),

    h2("Cab, Train or Flight?", `Jodhpur has an airport and overnight trains from Delhi. For one person in a hurry, those are usually quicker and often cheaper. A private car suits a family of four or more, a circuit through several cities, heavy luggage, early or late timings and anyone who wants the vehicle to remain with them.`),

    h2("Comfort on a Long Drive", `Stop every two to three hours, eat lightly and let the driver rest at meals. Carry a shawl in winter and a cap and electrolytes in summer. Keep medicines, chargers and documents inside the cabin. If anyone is unwell, say so early so that the plan can change.`),

    h2("Seniors and Children on This Route", `Plan an overnight break, book a car with comfortable entry and pick a hotel with a lift. At the fort, use the lift if available and avoid the midday sun. Keep children close on ramparts and near stepwells. Two sights a day is enough for most mixed age groups.`),

    h2("What to Pack", `Cotton clothes, a warm layer for winter nights, closed comfortable shoes for the fort, sunglasses, sunscreen, a cap, small notes, identity proof and basic medicines. Add a soft bag for shopping and a cover for wedding clothes.`),

    h2("The Story of Marwar in Brief", `Jodhpur takes its name from Rao Jodha, the Rathore ruler who founded the city in the fifteenth century and began the fort on the hill. From here his successors governed Marwar, a wide dry kingdom that traded along desert routes.

Knowing this makes the sights easier to follow. The gates of Mehrangarh were added by different rulers, often to mark an event. The old city wall wraps the lanes that grew around the fort, and later palaces and gardens moved outward.

A guide at the fort can tell these stories well. Ten minutes of history before you walk in turns a row of rooms into something that stays in memory.`),

    h2("Visiting Mehrangarh Without Tiring", `The climb inside is gradual but long, with cobbled slopes. Wear shoes that grip. Ask at the entrance about the lift, take it up and walk down where possible.

Carry water, keep tickets handy and agree a meeting point, since groups spread out in the galleries. Cafés inside allow a rest. Photography rules differ between areas, so look for signs.

Children like the cannon on the ramparts and the view of the blue roofs. Hold their hands near walls and steps.`),

    h2("An Evening in the Old Market", `As the heat drops, the area around the clock tower fills with shoppers, carts and the smell of frying. Walk slowly and keep to the side, because scooters pass closely.

Spice shops will offer samples; buy only what you know you will use. For cloth, unfold the piece and check the dye. Keep your wallet in a front pocket.

Arrange a pickup spot with the driver outside the busiest lanes and note a landmark in your phone.`),

    h2("Osian as a Half Day Outing", `Set out after lunch so that you see the temples in softer light and reach the sand before sunset. Dress modestly for the temples and remove footwear where asked.

Camel or jeep rides are sold by local operators. Fix the price, duration and drop point first, and check that the vehicle looks safe. Skip the ride if anyone has a back problem.

The return is in the dark, so carry a warm layer in winter. Tell us about this outing when you book, because it adds distance.`),

    h2("Planning the Jaisalmer Extension", `Many travellers decide in Jodhpur that they also want the golden city. It is better to decide before leaving Delhi, so that the car, driver and days are arranged properly.

The road west is long and open. Start after breakfast, carry water and stop at a known eatery, since shops are far apart. One night in the city and one at a desert camp makes a satisfying pair.

Coming back, you can return through Jodhpur or go by Bikaner, which avoids repeating the same road.`),

    h2("Summer Travel Advice", `If school holidays bring you in May or June, plan around the sun. Leave Delhi before dawn, see monuments as they open, rest in a cool room from noon and go out again in the evening.

Drink water before you feel thirsty and add electrolytes. Do not leave children, pets, medicines or electronics in a parked car. Ask that the air conditioning be checked before departure.

A summer trip can still be rewarding, with fewer crowds and lower room rates, provided the day is paced sensibly.`),

    h2("Winter Fog and Early Starts", `In December and January the plains around the capital can be wrapped in mist at dawn. The driver will slow down, and arrival may move back by an hour or more. Please do not press for speed.

Keep a flexible plan for the first evening, carry a blanket for older passengers and ask your hotel about late check in.`),

    h2("Travelling Solo or as a Woman", `Share the car number and driver details with family before you start, and send your location at halts. Sit where you are comfortable, ask for stops in busy places and choose a hotel reachable by car.

If anything makes you uneasy, call our booking number. Clear information shared early is the best safety habit on any long journey.`),

    h2("Overseas Visitors in Jodhpur", `Carry your passport for hotel registration and keep a copy separately. Cards work in larger hotels, but small shops prefer cash or local digital payment. Tipping is customary but your choice.

Tell us if you want an English speaking driver, and we will say honestly whether one is free for your dates. A licensed guide at the fort will add far more than any driver can.`),

    h2("Common Planning Mistakes", `• Fitting Jodhpur and Jaisalmer into three days.
• Booking a room in a lane without asking how to reach it.
• Visiting the fort at noon in summer.
• Keeping a train or flight from Delhi on the night of return.
• Forgetting to mention wedding luggage.
• Assuming toll is inside the fare.

Each of these is easy to avoid at the time of booking.`),

    h2("Why One Car Makes the Tour Easier", `With the same vehicle throughout, bags stay loaded between towns, elders have a familiar seat and nobody has to search for a taxi outside a monument at midday. The driver learns your pace and halts.

For a family or a small group, that steadiness is often what turns a long distance into a relaxed holiday.`),

    h2("Handicrafts and Business Buying Trips", `Jodhpur is a well known centre for wooden furniture and décor, and many buyers visit workshops on the city's edge. If that is your purpose, send the workshop addresses, the number of days and whether samples will travel back with you.

A car cannot carry large furniture, so arrange freight with the seller and collect written terms. Small samples fit in the boot when the passenger count is modest. Ask us for a larger vehicle if your samples are bulky.`),

    h2("What If Plans Change on the Road?", `Meetings run late and children fall ill. Tell the driver at once and ring us if the change means an extra day or a longer distance. We will state the new charge before you agree. If someone is seriously unwell, head to the nearest doctor first and rearrange the schedule later.`),

    h2("How Do You Book a Delhi to Jodhpur Cab?", `1. Call or WhatsApp **+91-9792-000-555**, or search on this page.
2. Give pickup address, date and number of days.
3. Tell us passengers, seniors, children and bags.
4. Add halts, Jaisalmer or other towns now.
5. Read the written fare and pay the 15% advance.
6. Note the car number and driver contact.`),
    h3("Cancellation policy", `A cancellation made 24 hours before pickup is refunded apart from payment gateway charges; later ones carry a fee. See the [terms and conditions](/terms-conditions).`),

    h2("What You See Along the Highway", `The journey is a slow change of landscape. City blocks give way to mustard fields in winter, then to rocky ridges near Kotputli and Jaipur. Past Kishangarh the land becomes drier, with marble yards and long straight stretches. Around Beawar the hills return for a while.

Beyond them lies Marwar: open sandy soil, thorny trees, bright turbans at tea stalls and camel carts near villages. As Jodhpur approaches, the fort can be picked out on its rock. Watching for these changes helps the hours pass, especially for children.`),

    h2("Arriving in Jodhpur in the Evening", `Keep the first evening simple. Check in, wash and choose a rooftop dinner with a view of the lit fort, or take a short walk near the clock tower if your hotel is close. Do not try a monument after a full day on the road.

Ask the reception how long it takes to reach the fort gate and whether autos are needed inside the old city. Tell your driver the start time for the morning.`),

    h2("A One Day City Plan", `Reach Mehrangarh when it opens, before heat and groups arrive. Visit the galleries and ramparts, then drive the short way to Jaswant Thada. Come down for lunch in the old town.

After a rest, explore the clock tower market and the stepwell. Finish with sunset at a high point or at Kaylana Lake. Those who prefer history to shopping can swap the market for the Mandore Gardens.`),

    h2("Where Should You Stay?", `Old city guest houses give fort views and atmosphere but may be reached only on foot or by auto. Hotels near Ratanada and the station side roads offer easier parking. Heritage properties outside town suit weddings and quiet holidays. Check car access, parking, lift, hot water in winter and cooling in summer before paying.`),

    h2("Photography Tips", `The blue lanes look best in soft morning light, and the fort glows before sunset. Ask permission before photographing residents. Drone use is restricted around forts and defence areas, so do not fly one without checking the rules. Let the driver know if you want a stop for a viewpoint.`),

    h2("Returning to Delhi", `Settle the hotel bill the night before and leave soon after breakfast. Without a night halt you should expect to reach late evening. If you have a flight or train from Delhi, do not plan it for the same night. Count bags and parcels before leaving, and check the car fully on arrival.`),

    h2("Questions to Ask Before Confirming", `• How many days does the fare cover?
• Is driver allowance included?
• Which charges are extra?
• Is the car class confirmed?
• Where is the night halt?
• Are Osian or Jaisalmer included?
• When is the balance payable?

Clear written answers keep a long tour free of arguments.`),

    h2("Booking for Parents, Guests or Staff", `When booking for someone else, give both contact numbers, the hotel address and the name of the person allowed to approve changes. Companies should ask about billing documents in advance. Request travellers to send a short message at lunch and on arrival.`),

    h2("Is a Road Trip to Jodhpur Worth It?", `For those in a rush, no. For those who like to see the country change, stop where they please and keep one driver through forts and dunes, very much so. Give it enough days and do not squeeze the drive into the night.`),
  ],
  faqs: [
    { question: "What is the taxi fare from Delhi to Jodhpur?", answer: "A one way sedan is ₹12,959, an Ertiga ₹14,364 and an Innova Crysta ₹17,174, including GST and driver allowance. Toll, parking and entry tax are extra." },
    { question: "How much is a three day round trip to Jodhpur?", answer: "₹19,209 by sedan, ₹23,423 by Ertiga and ₹30,448 by Innova Crysta, excluding toll, parking and entry tax." },
    { question: "How far is Jodhpur from Delhi by road?", answer: "About 669 km." },
    { question: "How many hours does the drive take?", answer: "Usually 10 to 12 hours with breaks." },
    { question: "Can we reach in a single day?", answer: "Yes with an early start, though families may prefer a night halt." },
    { question: "Which is the common route?", answer: "Delhi, Gurugram, Jaipur, Kishangarh, Beawar, Jodhpur." },
    { question: "How many days are enough?", answer: "Four days including travel." },
    { question: "How much time does Mehrangarh Fort need?", answer: "Two to three hours." },
    { question: "Can Jaisalmer be added?", answer: "Yes. Add at least two nights and ask for a revised fare." },
    { question: "Is one way booking available?", answer: "Yes, from ₹12,959 in a sedan." },
    { question: "Which car is best for a desert circuit?", answer: "An Innova Crysta." },
    { question: "Can I book from Gurgaon, Noida or IGI Airport?", answer: "Yes, from anywhere in Delhi NCR." },
    { question: "Is toll part of the fare?", answer: "No." },
    { question: "How much advance is needed?", answer: "15% of the fare." },
    { question: "What is the best time to visit Jodhpur?", answer: "October to March." },
    { question: "Why is Jodhpur called the Blue City?", answer: "Many houses in the old quarter below the fort are painted in shades of blue." },
  ],
}
