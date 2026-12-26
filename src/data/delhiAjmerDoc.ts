// Delhi → Ajmer, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiAjmerDoc: RouteDocContent = {
  destination: "Ajmer",
  state: "Rajasthan",
  h1: "Delhi to Ajmer Taxi for Ajmer Sharif Ziyarat",
  tagline: "One Way Drop, Two Day Round Trip and Ajmer Pushkar Tour Cab",
  metaTitle: "Delhi to Ajmer Cab Service | Ajmer Sharif Taxi from ₹9,217",
  metaDescription: "Delhi to Ajmer cab: 471 km, 7 to 9 hours. One way sedan ₹9,217, two day round trip ₹13,488. Ajmer Sharif Dargah and Pushkar taxi, Innova Crysta, FAQs.",
  metaKeywords: [
    "delhi to ajmer cab", "delhi to ajmer taxi", "delhi to ajmer cab service", "delhi to ajmer taxi fare", "delhi to ajmer one way cab",
    "delhi to ajmer round trip taxi", "delhi to ajmer sharif cab", "delhi to ajmer dargah taxi", "delhi to ajmer pushkar cab",
    "ajmer pushkar tour from delhi by car", "delhi to ajmer innova crysta", "delhi to ajmer tempo traveller", "delhi to ajmer distance by road",
    "delhi to ajmer travel time", "delhi airport to ajmer taxi", "gurgaon to ajmer cab", "noida to ajmer taxi", "faridabad to ajmer cab",
    "ghaziabad to ajmer taxi", "urs ajmer sharif taxi from delhi",
  ],
  updated: "2026-12-25",
  distance: "About 471 km",
  travelTime: "7 to 9 hours",
  roads: [
    "Delhi → Gurugram → Jaipur → Kishangarh → Ajmer",
    "Delhi → Gurugram → Sohna → Dausa → Jaipur → Kishangarh → Ajmer",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹9,217", roundTrip: "₹13,488", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹10,206", roundTrip: "₹16,456", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹12,184", roundTrip: "₹21,401", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Ajmer cab** covers about **471 km** and takes **7 to 9 hours** with breaks. The **Delhi to Ajmer taxi fare** is **₹9,217** one way in a sedan and **₹13,488** for a two day round trip, including driver allowance and GST. Toll, parking and Rajasthan entry tax are charged separately.

Most travellers come for the Dargah of Khwaja Moinuddin Chishti, and many add Pushkar, only about 15 km further. Others are going to a school, a family function, a business meeting or onward into Rajasthan. This guide gives the fare list, the road, a plan for Ajmer Sharif and Pushkar, the right car for your group, pickup points across Delhi NCR and answers to the questions people ask before booking.`,
  sections: [
    h2("Delhi to Ajmer Taxi: Quick Facts", `• **Road distance:** about 471 km.
• **Drive time:** 7 to 9 hours.
• **One way cab, sedan:** ₹9,217.
• **Two day round trip, sedan:** ₹13,488.
• **Largest car in the table:** Innova Crysta.
• **Nearby:** Pushkar, about 15 km from Ajmer.
• **Advance to book:** 15%.
• **Phone and WhatsApp:** +91-9792-000-555.`),

    h2("Delhi to Ajmer Cab Fare and Price List", `The amounts below are from our booking system on 25 December 2026. The round trip column is for two days with the same car and driver. Pickup address, date, days and extra places can change the price, so go by your booking confirmation.`),
    { title: "Sedan, Ertiga and Innova Crysta rates", level: 3, content: "", fareTable: true },
    h3("One way cab or round trip", `Book a **one way cab from Delhi to Ajmer** if you are staying on, taking a train back or continuing to another city. Book a **round trip taxi** if you want the same driver to take you to the Dargah, to Pushkar and home again.

Two separate sedan drops would cost ₹18,434. The two day round trip at ₹13,488 is clearly lower when your return date is fixed.`),
    h3("What is extra", `• Highway and expressway toll.
• Parking near the Dargah, Pushkar and hotels.
• Rajasthan entry tax for the vehicle.
• Night charge for night running.
• Extra kilometres or days.
• Hotel, meals and offerings.`),
    h3("Cost per person", `On the two day round trip, four in a sedan pay about ₹3,372 each before tolls. Six in an Ertiga pay about ₹2,743, and six in an Innova Crysta about ₹3,567.`),

    h2("Delhi to Ajmer Distance and Route", `The journey is simple to follow: south west out of the capital, across to Jaipur and on to Ajmer.`),
    h3("Route through Gurugram and Jaipur", `The familiar line is NH-48 through Gurugram, Manesar, Neemrana and Kotputli to Jaipur, then the highway past Dudu and Kishangarh into Ajmer. Gurugram and the exits from the capital can be slow in office hours.`),
    h3("Route by the Delhi to Mumbai Expressway", `Many drivers now join the expressway from the Sohna side, leave it near Dausa and continue to Jaipur before heading to Ajmer. It can be a calmer drive. The driver chooses according to your pickup point and the day's traffic.`),
    h3("Halts on the way", `Plan a tea stop near Neemrana or Kotputli and a meal before or after Jaipur. The Kishangarh stretch, known for its marble trade, is close to the end of the journey. Ask for a halt whenever an elder or child needs one.`),
    h3("Best time to start", `Leave between 4 and 6 am to reach Ajmer by early afternoon. In December and January, fog on the first part of the road may slow you, so build in extra time.`),

    h2("Ajmer Sharif Dargah Visit by Taxi", `The shrine of Khwaja Moinuddin Chishti, often called Gharib Nawaz, welcomes people of every faith. It sits in the old city, where lanes are narrow and crowded.`),
    h3("Where the cab stops", `A car cannot normally reach the gate. The driver leaves you at the permitted parking or drop point, and you walk through the bazaar or take an auto or e-rickshaw. Agree the meeting place before you leave the car.`),
    h3("Manners and preparation", `Cover your head, dress modestly and leave footwear at a proper counter. Carry little. Chadar and flowers can be bought near the shrine; ask the price first. Make donations where you can get a receipt, and politely refuse pressure from anyone demanding money.`),
    h3("Quieter and busier times", `Weekday mornings are usually easier. Thursdays, Fridays and holidays draw more visitors. During the annual Urs, held in the Islamic month of Rajab, the city is extremely full. Check the date for your year and book car and room well ahead.`),

    h2("Delhi to Ajmer Pushkar Cab", `Pushkar is one of the best known Hindu pilgrim towns and is just over a low hill from Ajmer, so an **Ajmer Pushkar tour by car** is very popular.`),
    h3("Brahma Temple and Pushkar Lake", `The Brahma temple is among the very few dedicated to the creator. The lake is ringed with ghats where pilgrims bathe and pray. Remove footwear near the water and agree any priest's fee before a ritual begins.`),
    h3("Savitri temple and the bazaar", `The Savitri temple stands on a hill with wide views and has a ropeway. The long bazaar below sells textiles, silver and souvenirs and is best explored on foot.`),
    h3("Pushkar Camel Fair", `The fair is held around Kartik Purnima, usually in October or November. Rooms fill early and roads are diverted. For that season see the [Delhi to Pushkar cab](/delhi-to-pushkar-cab-service) page and book in advance.`),

    h2("Places to See in Ajmer", `With a free half day, the city itself is worth a look.`),
    h3("Adhai Din Ka Jhonpra", `An early monument near the Dargah, admired for its arches and carved pillars.`),
    h3("Ana Sagar Lake", `A large lake with gardens and pavilions, pleasant in the evening.`),
    h3("Soniji Ki Nasiyan", `A Jain temple known for its golden model hall depicting Jain cosmology.`),
    h3("Taragarh Fort", `A hill fort above the city with wide views. The approach is steep, so ask your driver whether the car can go on the day.`),

    h2("Sample Itineraries", `Choose the plan that suits your time.`),
    h3("One night, two days", `• **Day 1:** leave Delhi early, reach Ajmer by afternoon, Dargah in the evening, stay in Ajmer or Pushkar.
• **Day 2:** Pushkar temple and lake in the morning, then drive back to Delhi.`),
    h3("Two nights, three days", `• **Day 1:** Delhi to Ajmer and rest.
• **Day 2:** morning at the Dargah, Ana Sagar and Adhai Din Ka Jhonpra, evening in Pushkar.
• **Day 3:** return through Jaipur.`),
    h3("Same day return", `It is more than 900 km of driving. We do not recommend it. Please plan at least one night.`),

    h2("Rajasthan Routes You Can Combine with Ajmer", `Ajmer sits near the centre of the state, which makes it a natural starting point for a wider tour. See the [Rajasthan taxi service from Delhi](/taxi/rajasthan-taxi-service-from-delhi) page for the full list.`),
    h3("Jaipur and Khatu Shyam", `Jaipur falls on the way, so many families stop for a day; read [Delhi to Jaipur cab](/delhi-to-jaipur-cab). Devotees of Shyam Baba often add [Delhi to Khatu Shyam cab](/delhi-to-khatu-shyam-cab-service) on one leg.`),
    h3("Jodhpur and Jaisalmer", `Travelling west takes you to the blue city and then the desert. See [Delhi to Jodhpur cab](/delhi-to-jodhpur-cab-service) and [Delhi to Jaisalmer cab](/delhi-to-jaisalmer-cab-service).`),
    h3("Udaipur, Chittorgarh and Mount Abu", `To the south lie lake palaces, a great fort and the state's hill station: [Delhi to Udaipur cab](/delhi-to-udaipur-cab-service), [Delhi to Chittorgarh cab](/delhi-to-chittorgarh-cab-service) and [Delhi to Mount Abu cab](/delhi-to-mount-abu-cab-service).`),
    h3("Bikaner", `For forts, havelis and the northern desert, see [Delhi to Bikaner cab](/delhi-to-bikaner-cab-service). Each added city needs extra days, so ask for one quote covering the whole circuit.`),

    h2("Best Car for Delhi to Ajmer", `Match the car to people, luggage and age.`),
    h3("Sedan taxi", `A good budget choice for up to three adults with normal bags.`),
    h3("Ertiga taxi", `Suited to a family of five or six travelling light.`),
    h3("Innova Crysta", `The most comfortable for elders and for a long return, with better seats and more room.`),
    h3("Tempo Traveller", `For a group going to the Urs or a wedding, see [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),

    h2("Pickup from Delhi NCR and Airport", `We pick up from homes, hotels, stations and IGI Airport terminals. Gurugram pickups are on the way, so they are convenient. Noida, Ghaziabad and Faridabad addresses first cross towards the exit, which takes extra time and may change the fare.

Share a map pin, a landmark and two phone numbers. For airport pickups add the flight number and terminal. Visitors arriving from abroad can read about [cabs for NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),

    h2("Travelling with Elders and Children", `• Stop every two or three hours.
• Keep medicines in a hand bag.
• Carry water and light snacks.
• Choose a hotel a car can reach, with a lift.
• Use an e-rickshaw for the walk to the Dargah.
• Avoid the busiest days.
• Put a phone number slip in each child's pocket.

The bazaar lanes are tight and uneven. Ask about mobility before going in, and do not rush an older relative through the crowd.`),

    h2("Weather in Ajmer", `October to March is the comfortable season, with cool nights in mid winter. April to June is very hot, so visit in the morning and evening. July to September brings some rain, fuller lakes and greener hills. Carry a shawl in winter and a cap in summer.`),

    h2("Food and Shopping", `Ajmer offers vegetarian and non vegetarian food, and sohan halwa is its well known sweet. Pushkar town is vegetarian and known for malpua. Eat at busy places, drink sealed water and pack sweets only for the last day so they travel fresh.`),

    h2("Car, Train or Bus", `Fast trains run between Delhi and Ajmer and are a good choice for one or two people. Buses are cheapest. Kishangarh has a small airport near Ajmer with limited flights.

A **private taxi from Delhi to Ajmer** makes sense when a family travels together, when elders find stations difficult, when you want Pushkar or Jaipur without changing vehicles, or when you prefer your own timing.`),

    h2("What the Road to Ajmer Is Like", `The first hour out of the capital is city driving: flyovers, signals and the busy approach to Gurugram. Past Manesar the road opens, with factory belts giving way to fields and low rocky hills as you enter Rajasthan. Neemrana and Behror have many places to eat, and the fort hotel at Neemrana is visible from the area.

Beyond Jaipur the landscape turns drier. Camel carts, roadside stalls and marble yards appear around Kishangarh, and then the Aravalli hills close in as Ajmer comes into view. Sit on the left or right as you please, but let anyone who feels sick in a car take a seat that looks straight ahead.

Fuel stations and washrooms are regular on the main highway. If you use the expressway section, take your break when you see a service area rather than waiting for the next town.`),

    h2("A Half Day Plan for First Time Visitors", `If you have only an afternoon, keep it simple. Check in, rest for an hour and set out for the Dargah when the heat has eased. Allow time for the walk through the bazaar, the visit itself and a quiet moment afterwards.

On the way back, stop by Ana Sagar for the evening air. Have dinner early and settle the next morning's departure with your driver. Pushkar is best in the early hours, when the ghats are calm and the shops are only just opening.

This order keeps walking to a sensible amount and leaves no one hungry or hurried. Add more sights only if the whole group still has energy.`),

    h2("Performing Puja at Pushkar", `Many families come to Pushkar to offer prayers for ancestors or to bathe in the lake on an auspicious day. Speak to your family priest before travelling about the rite, the items and the day. At the ghats, agree the fee and what it covers before you sit down.

Carry a change of clothes and a towel, keep one adult with the bags and footwear, and do not leave phones unattended on the steps. Photography near bathers is impolite. If the rite is the main purpose of your trip, tell us, so that the car reaches the previous evening and the morning is not rushed.`),

    h2("Coming from Delhi for the Urs", `The Urs draws pilgrims from across India and abroad. Roads near the old city are restricted, parking moves further out and queues lengthen. Your driver will follow police directions even when a shorter route appears on the map.

Book the car and the room together and early. Travel in a group that can stay in touch, choose a fixed meeting point and keep cash divided between two people. Elders who cannot stand for long may prefer to visit before or after the peak days, when the same shrine is far calmer.`),

    h2("Return Journey Planning", `Fix the departure time the previous night. A start soon after breakfast normally brings you to Delhi by late afternoon, before the worst evening traffic. A departure after lunch usually means reaching at night.

If you wish to stop in Jaipur for shopping or a meal, say so early, because entering the city can add more than an hour. Keep parcels together, count bags at each halt and settle the balance as agreed on your confirmation.`),

    h2("Common Mistakes to Avoid", `• Planning a same day return.
• Expecting the car to reach the Dargah gate.
• Visiting on a peak day with someone who cannot walk far.
• Carrying large bags into the bazaar.
• Accepting services without asking the price.
• Forgetting that the Urs date changes every year.
• Choosing a small car when elders and luggage travel together.

Each of these is easy to prevent with one question at the time of booking.`),

    h2("Meeting Your Driver in a Crowded Town", `On a round trip the driver waits while you pray and shop. Before leaving the car, write the parking name and his number on paper, and agree an approximate time. If you will be late, call rather than leave him guessing.

Should the group separate in the bazaar, return to the agreed landmark and stay there. Keep children beside an adult at every step. A calm meeting plan takes one minute to make and saves a long search at the end of the visit.`),

    h2("Is a Private Taxi Right for Your Visit?", `Think about who is travelling. A fit solo traveller with one bag will usually be served well by a fast train and an auto. A family with parents, children, suitcases and a wish to see Pushkar will find one car and one driver far easier. Choose according to comfort, time and budget, and give the journey at least one night so that the visit itself is never rushed.`),

    h2("Why Book with Go India Cab", `• A written fare before you pay.
• Car and driver details sent before the trip.
• One way and round trip bookings.
• Booking by phone, WhatsApp or website.
• A 15% advance to confirm, not the full amount.`),

    h2("How to Book Your Delhi to Ajmer Cab", `1. Call or WhatsApp **+91-9792-000-555**, or search on this page.
2. Give pickup address, date, time and number of days.
3. Say how many adults, elders, children and bags.
4. Mention Pushkar, Jaipur or any other stop.
5. Check the written fare and pay the 15% advance.
6. Note the car number and driver contact.`),
    h3("Cancellation", `Cancel 24 hours before pickup for a refund less payment gateway charges; a fee applies after that. See the [terms and conditions](/terms-conditions).`),

    h2("Planning Your Time Around the Dargah", `Give the shrine the unhurried part of your day. Reach Ajmer, check in and freshen up before you go; arriving straight from seven hours on the road makes the crowd feel heavier. An evening visit is atmospheric, and qawwali is often heard in the courtyard. A morning visit is calmer for those who prefer quiet.

Decide in advance whether your group will stay together or split between prayer and shopping. Fix one meeting point outside and a time. Keep spare money separate from what you plan to offer. If you have made a vow and are returning to fulfil it, allow extra time so that nobody is watching the clock.`),

    h2("Choosing a Hotel: Ajmer or Pushkar", `Staying in Ajmer puts you close to the Dargah and the railway station, and suits a short religious visit. Staying in Pushkar gives a quieter evening, lake views and heritage style stays, with a short drive back to Ajmer.

Before paying, ask whether a car can reach the entrance, where it will be parked, what time check in begins and whether hot water is available in winter. Send us the address so the driver can plan the next morning. During the Urs and the camel fair, both towns fill and prices rise.`),

    h2("Luggage, Offerings and What to Carry", `Pack light for the old city. A small bag with identity proof, a scarf for covering the head, tissues, water and small notes is enough. Leave suitcases at the hotel or locked in the car.

For the journey, keep a phone charger, medicines and a light jacket within reach. If you plan to carry home sweets or a tabarruk, keep it in a clean bag away from shoes. Before getting out at home, check the seats and boot for spectacles, chargers and parcels.`),

    h2("Trips for Schools, Weddings and Work", `Ajmer is known for its schools, and parents often travel down for admissions, events or to bring children home with their trunks. Choose a car with boot space and tell us the reporting time at the campus gate.

Wedding parties heading to Pushkar should count outfits and gift boxes as well as guests. For work travel, share the address, the time you must arrive and whether the car is needed between appointments. A clear brief lets us suggest the right vehicle and number of days.`),

    h2("Road Safety and Comfort", `Wear seat belts in every row. Ask the driver to slow down if you feel uneasy; no appointment is worth speed. Avoid starting late at night after a full working day, since both passengers and driver are tired. In heat, drink water regularly and keep children out of direct sun at halts. In fog, expect a later arrival and tell your hotel.

If anyone becomes unwell, stop at the next town and seek medical help. Plans can be rearranged; health cannot wait.`),

    h2("Understanding the Quote Before You Pay", `A good quote lists the car class, pickup and drop, travel dates, number of days, the fare and what it includes. Toll, parking, entry tax and night charge should be named separately, along with the advance and balance.

If you want Pushkar, Jaipur or Khatu Shyam, see that each is written down. A place added in advance is easy; one added at the roadside can lead to disagreement about kilometres and time.`),

    h2("Booking for Family Members", `Many people book this journey for parents who want to offer prayers. Give us your number as well as theirs, share the hotel details and tell us who may change the plan. Ask them to message you at the lunch halt and on arrival. Choose a two or three day booking with an easy first evening rather than a tight schedule.

Ask your parents to tell the driver openly when they need a break, and to keep the meeting point written on paper in case the phone battery runs out in the crowd.`),
  ],
  faqs: [
    { question: "What is the taxi fare from Delhi to Ajmer?", answer: "A one way sedan is ₹9,217, an Ertiga ₹10,206 and an Innova Crysta ₹12,184, with GST and driver allowance. Toll, parking and entry tax are extra." },
    { question: "How much is a Delhi Ajmer round trip cab?", answer: "For two days it is ₹13,488 by sedan, ₹16,456 by Ertiga and ₹21,401 by Innova Crysta, excluding toll, parking and entry tax." },
    { question: "What is the distance from Delhi to Ajmer by road?", answer: "About 471 km." },
    { question: "How many hours does it take to reach Ajmer from Delhi by car?", answer: "Usually 7 to 9 hours including breaks." },
    { question: "Can the cab go to the Ajmer Sharif Dargah gate?", answer: "Normally not. It stops at the permitted point and you walk or take an e-rickshaw." },
    { question: "Can I visit Pushkar on the same trip?", answer: "Yes. Pushkar is about 15 km from Ajmer. Mention it while booking." },
    { question: "Is a same day return from Delhi possible?", answer: "We do not advise it, as the round distance is more than 900 km." },
    { question: "Which route is used from Delhi to Ajmer?", answer: "Usually through Gurugram and Jaipur, sometimes using the Delhi to Mumbai Expressway as far as Dausa." },
    { question: "When is the Urs at Ajmer Sharif?", answer: "It falls in the Islamic month of Rajab, so the date changes each year. Check before booking." },
    { question: "Which day is less crowded at the Dargah?", answer: "Weekday mornings are usually easier than Thursdays, Fridays and holidays." },
    { question: "Which car is best for a family?", answer: "An Ertiga for a budget family trip and an Innova Crysta for comfort and elders." },
    { question: "Is one way taxi available to Ajmer?", answer: "Yes, from ₹9,217 in a sedan." },
    { question: "Are toll charges included?", answer: "No, toll is extra." },
    { question: "Can I book from Gurgaon or the airport?", answer: "Yes. Share the address or flight details when booking." },
    { question: "How much advance is required?", answer: "15% of the fare." },
    { question: "Can Jaipur be added?", answer: "Yes. Jaipur is on the route; add a day if you want to see it properly." },
  ],
}
