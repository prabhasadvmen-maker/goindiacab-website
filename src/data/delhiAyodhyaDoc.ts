// Delhi → Ayodhya, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiAyodhyaDoc: RouteDocContent = {
  destination: "Ayodhya",
  state: "Uttar Pradesh",
  h1: "Ram Lalla Darshan by Road: A Long Drive from Delhi Made Easy",
  tagline: "One Way Drop and Two or Three Day Yatra with One Driver",
  metaTitle: "Delhi to Ayodhya Taxi Fare | Sedan ₹13,167 One Way",
  metaDescription: "Delhi to Ayodhya taxi: about 680 km, 10 to 12 hours. Sedan ₹13,167 one way, ₹19,194 two day round trip. Route, halts, Ram Mandir darshan plan and FAQs.",
  metaKeywords: [
    "delhi to ayodhya cab", "delhi to ayodhya taxi", "delhi to ayodhya cab service", "delhi to ayodhya taxi fare", "delhi to ayodhya one way cab",
    "delhi to ayodhya round trip taxi", "delhi to ayodhya distance by road", "delhi to ayodhya travel time", "delhi to ayodhya by road route",
    "delhi airport to ayodhya cab", "noida to ayodhya taxi", "gurgaon to ayodhya cab", "ghaziabad to ayodhya taxi", "faridabad to ayodhya cab",
    "delhi to ayodhya innova", "delhi to ayodhya tempo traveller", "ram mandir yatra taxi from delhi",
  ],
  updated: "2026-12-25",
  distance: "About 680 km",
  travelTime: "10 to 12 hours",
  roads: [
    "Delhi → Noida → Yamuna Expressway → Agra → Agra–Lucknow Expressway → Lucknow → Ayodhya",
    "Delhi → Hapur → Moradabad → Bareilly → Sitapur → Lucknow → Ayodhya",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹13,167", roundTrip: "₹19,194", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹14,595", roundTrip: "₹23,478", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹17,451", roundTrip: "₹30,618", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Ayodhya taxi** covers about **680 km**, which means **10 to 12 hours** of travel including breaks. A sedan is **₹13,167** for a one way drop. A two day return in the same car is **₹19,194**. These figures include GST and driver allowance, while tolls, parking and entry tax are added separately.

This is not a day trip. It is a proper yatra that needs a sensible start time, a driver who is allowed to rest and at least one night at the other end. People who plan it that way arrive able to stand in a darshan queue. People who try to squeeze it into one day and a night of driving usually regret it. The guide below sets out the price list, the two road routes, halts, a two day and a three day plan, what to see in Ayodhya and how to book.`,
  sections: [
    h2("Ayodhya Road Trip at a Glance", `• **Road distance:** roughly 680 km each way.
• **Time on the road:** 10 to 12 hours with meals.
• **Sedan, one way:** ₹13,167.
• **Sedan, two day return:** ₹19,194.
• **Minimum sensible trip:** two days and one night, three days if you can.
• **To confirm:** 15% advance.
• **Talk to us:** +91-9792-000-555 by phone or WhatsApp.`),

    h2("Fare Chart for Delhi to Ayodhya", `The amounts below were shown by our booking system on 25 December 2026 for pickup in Delhi and drop in Ayodhya. The return column is for a two day trip. A different date, address or number of days changes the price, and the figure on your booking confirmation is the one that applies.`),
    { title: "Price by car: one way and two day return", level: 3, content: "", fareTable: true },
    h3("Adding a third day", `A three day return over the same distance showed ₹19,509 for a sedan, ₹23,793 for an Ertiga and ₹30,933 for an Innova Crysta. The extra day adds mainly the driver allowance of ₹300. That small difference is why we usually suggest three days: it buys a whole unhurried morning in Ayodhya.

Extra sightseeing that adds many kilometres, such as Varanasi or Prayagraj, is charged on top, so name those places when you ask for a quote.`),
    h3("Which booking suits you", `• **One way:** you are staying for several days, flying back or going onward to Varanasi or Gorakhpur.
• **Return:** the family travels together both ways and wants one car and one driver.

Two separate one way bookings for a sedan would add up to more than ₹26,000, so the two day return at ₹19,194 is the better value when your dates are fixed.`),
    h3("What you pay over and above", `• Tolls on the expressways and highways.
• Parking in Ayodhya and at halts.
• State entry tax if it applies.
• Night charge where the trip runs into night hours.
• Your hotel, meals and any guide or boat.

Over 1,300 km the tolls are a real amount, so ask us for an estimate along with the fare.`),
    h3("Cost per traveller on a return", `Four in a sedan share ₹19,194, about ₹4,800 each before tolls. Six in an Ertiga pay about ₹3,913 each. Six in a Crysta pay about ₹5,103 each and get noticeably more comfort over two long days.`),

    h2("The Road from Delhi to Ayodhya", `Two routes are in regular use. Your driver decides on the day according to fog, traffic and road work.`),
    h3("By the two expressways", `Most trips go through Noida to the **Yamuna Expressway**, continue near Agra onto the **Agra to Lucknow Expressway**, pass Lucknow and take the highway to Ayodhya. It is longer on the map than some alternatives but largely divided, fast and predictable. There are food and fuel stops, though they can be far apart, so do not wait until the last moment.`),
    h3("By Moradabad and Bareilly", `The other line runs through Hapur, Moradabad, Bareilly and Sitapur to Lucknow. It suits some Ghaziabad and East Delhi pickups. It passes more towns, with tractors and local traffic in places, so night driving needs more care here.`),
    h3("Where the hours go", `Leaving Delhi takes longer than people expect. The long expressway stretch is steady. The ring around Lucknow can be slow at office hours, and the final approach into Ayodhya fills up on auspicious days. Plan for the whole journey, not the best hour of it.`),
    h3("Sensible halts", `A break every three hours or so keeps everyone, including the driver, fresh. Typical choices are a tea stop after the first leg near Mathura, lunch on the Agra to Lucknow stretch and a short pause after Lucknow. Tell the driver early if someone needs frequent washroom stops.`),

    h2("Start Time and Night Driving", `We suggest leaving Delhi between **4 and 6 am**. You cover the open road in daylight and reach Ayodhya by late afternoon, with time for the evening aarti at the river.

Leaving late at night is tempting because the roads look empty. It also puts a tired driver on a fast road in the hours when sleep is strongest, and in winter fog can reduce visibility to very little. If you can only start in the afternoon, break the journey at Lucknow and finish the last stretch next morning. A halt costs a hotel room and saves a great deal of risk. See [cab service in Lucknow](/cab-service-in-lucknow) if you plan to stop there.`),
    h3("Rest for the driver", `A driver cannot drive all night and then be on duty all day. Build the plan so that the car stands still overnight. If your dates force a very quick turnaround, tell us honestly and let us say whether it can be done.`),

    h2("Choosing a Car for 1,300 Kilometres", `Comfort matters far more here than on a three hour run.`),
    h3("Sedan", `Right for two or three adults with soft bags. Four fit, but the middle of the back seat is tiring over ten hours.`),
    h3("Ertiga or Carens", `A practical choice for a family of five or six with modest luggage. With every seat filled, the boot is small.`),
    h3("Innova Crysta", `The car we would pick for parents and grandparents. Higher seats, better legroom and a steadier ride make the second day far easier.`),
    h3("Tempo Traveller for a yatra group", `A group of ten or more travels well in one vehicle, with everyone on the same timetable. See [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi) and ask for an outstation quote.`),

    h2("Ram Mandir Darshan: How to Prepare", `The temple at Shri Ram Janmabhoomi, where Ram Lalla was consecrated in January 2024, draws very large numbers. Arrangements for entry, timings and aarti passes are revised from time to time. Check the temple trust's latest instructions shortly before you travel.`),
    h3("Entry and security", `Expect security checks and a walk. Mobile phones and many personal items are not permitted inside, and there are locker counters with queues. The simplest way is to leave valuables in your hotel or locked in the car and carry identity proof and little else.`),
    h3("Choosing your hour", `Early morning on a weekday is generally the gentlest. Around major festivals and long weekends the wait can run to several hours. Elders should eat lightly beforehand and keep any essential medicine as security rules allow.`),
    h3("Where the car stops", `Vehicles are held at parking areas and some roads near the temple are closed to private traffic. From there you walk or use the local e-rickshaws and shuttles that are running. Agree a meeting point with your driver before you set off.`),

    h2("Other Places to See in Ayodhya", `Keep time for the town around the great temple.`),
    h3("Hanuman Garhi", `A hilltop temple reached by a flight of steps, traditionally visited by many devotees before Ram Lalla. The steps are crowded and monkeys are active, so hold on to your things.`),
    h3("Kanak Bhawan", `A graceful temple dedicated to Ram and Sita, known for its ornate images and calm courtyard.`),
    h3("Saryu Ghats and Ram Ki Paidi", `The river front is where the day slows down. Take the evening aarti, sit on the steps and let the children rest. Ram Ki Paidi is at the heart of the Deepotsav lamp displays at Diwali.`),
    h3("Nageshwarnath and Dashrath Mahal", `Nageshwarnath is an old Shiva temple near the ghats. Dashrath Mahal is remembered as King Dashrath's palace and is lively with bhajans.`),
    h3("Guptar Ghat", `A quieter ghat a short drive from the centre, linked in tradition with Ram's departure from the world. It is a good last stop when the main areas are full.`),

    h2("Two Day Plan", `The shortest version we are comfortable suggesting.`),
    h3("Day one", `• **4:30 am:** leave Delhi.
• **Breakfast and lunch:** on the expressway.
• **About 4 pm:** reach Ayodhya and check in.
• **Evening:** Saryu aarti and Ram Ki Paidi.`),
    h3("Day two", `• **Early morning:** Hanuman Garhi and Ram Mandir darshan.
• **Late morning:** Kanak Bhawan.
• **About noon:** leave for Delhi, arriving near midnight.

The second day is long. If the queue runs late, you will reach home very late, so keep the following day light.`),

    h2("Three Day Plan", `The version that lets you enjoy it.`),
    h3("Day one", `Travel from Delhi, settle in and see the river in the evening.`),
    h3("Day two", `Ram Mandir and Hanuman Garhi in the morning, rest after lunch, then Kanak Bhawan, Dashrath Mahal, Nageshwarnath and Guptar Ghat at an easy pace.`),
    h3("Day three", `A last short darshan if you wish, then a morning start so that most of the return is in daylight.`),

    h2("Combining Ayodhya with Other Pilgrim Towns", `Since you have travelled this far, you may want more. Varanasi and Prayagraj are each a further drive of several hours from Ayodhya, and Lucknow lies on your way. A circuit needs four to six days, not three. Our page on [Delhi to Varanasi cab](/delhi-to-varanasi-cab-service) and [Delhi to Prayagraj cab](/delhi-to-prayagraj-cab-service) give the basics. Ask for a single multi day quote with the route written out.

If you only need a car inside the town after arriving by train or air, that is a different service: see [cab service in Ayodhya](/popular-routes/cab-service-in-ayodhya).`),

    h2("Road, Rail or Air", `Ayodhya has an airport and railway stations, including Ayodhya Dham Junction, and for one or two travellers they are often quicker and cheaper than a car from Delhi. We would rather say so plainly.

Road travel makes sense when a family of four or more goes together, when elders prefer not to handle stations with luggage, when you want to stop on the way or continue to other towns, or when train seats are not available on your dates.`),

    h2("Pickup from Anywhere in Delhi NCR", `Your driver can start from a home, hotel, station or airport terminal.`),
    h3("Delhi and NCR", `Send a map pin and a landmark. Noida and Ghaziabad are well placed for the start. Gurgaon and Faridabad pickups cross to the expressway, which adds some time. The fare may differ from the central Delhi figure with the distance.`),
    h3("International and NRI pilgrims", `Land, sleep, then travel: a ten hour drive straight after a long flight is hard on anyone. Share your flight number and the hotel where you will rest. Our page on [cabs for NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists) explains payment and pickup.`),

    h2("Travelling with Elders and Children", `• Choose the Crysta if budget allows.
• Stop every two to three hours and stretch.
• Pack regular medicines where you can reach them, not in the boot.
• Carry water, fruit and light snacks.
• Book a ground floor room or a hotel with a lift.
• Ask about the walking distance before joining a queue.
• Keep a slip with your number in each child's pocket.

Anyone with heart, breathing or mobility trouble should speak to a doctor before a journey of this length.`),

    h2("Where to Stay in Ayodhya", `Rooms range from dharamshalas to newer hotels. Before paying, ask whether a car can reach the gate, where it will be parked, whether hot water is available in winter and what the check out time is. Hotels near the temple save walking but may be inside restricted road zones. A stay a little further out, with easy parking, is often less stressful. During festivals, rooms go early and prices rise, so reserve well ahead.`),

    h2("Weather and Festival Calendar", `Your month decides how the trip feels.`),
    h3("October to March", `The most comfortable season for walking. Mid December to January brings fog across the plains, so allow extra hours and avoid starting in the dark when visibility is poor.`),
    h3("April to June", `Very hot. Darshan in the early morning, rest at midday and keep drinking water.`),
    h3("Monsoon", `Green countryside and fewer crowds on ordinary days, with wet ghats and occasional slow stretches.`),
    h3("Ram Navami, Deepotsav and Kartik", `These are the great occasions. Ram Navami in spring, Deepotsav at Diwali and the Kartik parikrama season bring huge gatherings, diversions and full hotels. Go then only if the festival itself is your purpose, and book early.`),

    h2("Food Along the Way", `The expressways have food plazas with familiar north Indian and packaged options, and Lucknow offers wide choice if you stop there. In Ayodhya, simple vegetarian meals are easy to find near the temples and ghats. Many pilgrims avoid onion and garlic, and several places cook that way. On a long road day eat small amounts often, since a heavy meal and a moving car do not mix well.`),

    h2("What to Pack", `• Identity proof for every adult.
• Loose, modest clothes and slippers that come off easily.
• A shawl or jacket, since mornings on the road can be cold.
• Phone charger and a written list of important numbers.
• Medicines, tissues and a small first aid pouch.
• A cloth bag for offerings.
• Little cash in small notes for lockers, e-rickshaws and shoe counters.

Keep luggage modest. A packed boot leaves no space for the things you pick up on the way.`),

    h2("Booking Hotel and Car in the Right Order", `For this trip the order of booking matters. Fix your travel dates first, then confirm a room that you can actually reach by road, then book the car. A car is easier to adjust by a day than a hotel during a festival.

Send us the hotel name, its map pin and the check in time. If the property sits inside a restricted zone, ask the hotel how guests with luggage get in, because a taxi may have to stop at a parking point some distance away. Keep the hotel's phone number with the driver as well as with you.

If you have not chosen a room yet, tell us roughly where you mean to stay. It helps the driver decide where the car will stand overnight and when to meet you the next morning.`),

    h2("Using the Car Wisely Inside Ayodhya", `Your outstation car brings you to the town, but it is not always the best way to move within it. Lanes near the main temples are restricted, and the car may sit in a parking area while e-rickshaws do the short hops more easily.

Ask before the trip what local movement is included in your quote. Places close to the centre are simple to cover on foot or by e-rickshaw. Guptar Ghat and spots further out are more comfortable by car. Decide the next morning's meeting time the night before, so the driver rests well and nobody waits in the cold.`),

    h2("Health on a Long Road Journey", `Ten or more hours of sitting is work for the body. Wear loose clothing, move your ankles now and then and walk for a few minutes at every halt. Elderly travellers with swollen feet or back pain should carry their usual support cushion.

Those who feel sick in a car do better in the front or middle row, looking ahead, with light food and fresh air at breaks. Anyone on timed medication should set an alarm, because road days blur meal times. Note the nearest hospital near your hotel on arrival. If someone develops chest pain, breathlessness or confusion on the way, stop and seek medical help at once, whatever the plan says.`),

    h2("Coming Home Comfortably", `The return is usually harder than the journey out, because the excitement has passed and everyone is tired. Leave Ayodhya in the morning where possible. Pack the night before, settle the hotel bill and keep breakfast simple.

If you want one more darshan on the last day, set a firm latest departure time and keep to it. A queue that runs two hours over moves your arrival in Delhi into the small hours. Avoid booking an important meeting, school test or early train for the next morning. When you reach home, check the seats and boot for glasses, chargers and prasad before the car leaves.`),

    h2("Planning a Trip for Parents Who Travel Without You", `Many sons and daughters book this yatra for parents and stay behind. A few things make it smoother. Give us both your number and theirs, and tell us who decides if plans change. Share the hotel details in advance.

Ask your parents to keep the driver informed about breaks and food instead of staying silent to avoid trouble. Agree that they will send you a message at the lunch halt and on arrival. Pack medicines with a written list of doses, and put an identity card and an emergency contact in each person's pocket. Choose three days so that nothing has to be hurried.`),

    h2("Is the Long Drive Worth It?", `It depends on who is travelling. For a family that wants to make the yatra together, stop when they need to and carry an elder from door to door, the car earns its cost. For a single traveller in a hurry, a flight or train is the sensible choice. Decide on comfort, time and budget in that order, and do not let anyone talk you into a same day turnaround.`),

    h2("How to Book", `1. Call or WhatsApp **+91-9792-000-555**, or use the search box on this page.
2. Give pickup address, travel date and number of days.
3. State how many adults, seniors and children, and how many bags.
4. Name any extra towns and your preferred halt.
5. Read the written fare and what it leaves out.
6. Pay the 15% advance.
7. Check car number and driver details before departure.`),
    h3("Changes, delays and cancellation", `Tell us about changes as early as possible. A cancellation made 24 hours before pickup is refunded apart from payment gateway charges, and a later one carries a fee. Extra days or kilometres added during the trip are charged at the agreed rates. Full wording is in our [terms and conditions](/terms-conditions).`),

    h2("Questions to Ask Before Paying Anyone", `For a journey this long, get clear answers in writing.

• How many days does the fare cover?
• Is driver allowance included for all of them?
• Are tolls, parking and entry tax extra, and roughly how much?
• Which car class will arrive?
• What happens if darshan queues delay the return?
• Which route and overnight halt are planned?
• What is the balance, and when is it due?

A good operator answers these without hurry. A very low quote that avoids them often grows during the trip.`),
  ],
  faqs: [
    { question: "What is the taxi fare from Delhi to Ayodhya?", answer: "A one way sedan is ₹13,167, an Ertiga ₹14,595 and an Innova Crysta ₹17,451, with GST and driver allowance. Toll, parking and entry tax are extra." },
    { question: "How much is a two day round trip to Ayodhya?", answer: "₹19,194 by sedan, ₹23,478 by Ertiga and ₹30,618 by Innova Crysta, excluding toll, parking and entry tax." },
    { question: "How far is Ayodhya from Delhi by road?", answer: "About 680 km." },
    { question: "How long does the drive take?", answer: "Usually 10 to 12 hours with breaks. Fog, festivals and city traffic can add time." },
    { question: "Can I go to Ayodhya and return the same day by taxi?", answer: "No. The round distance is about 1,360 km. Plan at least two days with a night's rest." },
    { question: "Which route do drivers take?", answer: "Usually the Yamuna and Agra to Lucknow expressways, then the highway from Lucknow to Ayodhya." },
    { question: "Should we travel at night?", answer: "We advise against it, especially in winter fog. Start early morning or halt at Lucknow." },
    { question: "Are phones allowed inside Ram Mandir?", answer: "No. Leave your phone in the hotel or car, or use the locker counters. Check current rules before visiting." },
    { question: "Can the taxi go up to the temple gate?", answer: "No. It stops at permitted parking, and you walk or use local transport from there." },
    { question: "Which car is best for this distance?", answer: "An Innova Crysta for families with elders. A sedan is enough for two or three people." },
    { question: "Is a one way drop available?", answer: "Yes, from ₹13,167 in a sedan." },
    { question: "Can Varanasi and Prayagraj be added?", answer: "Yes, on a longer booking of four to six days with a separate quote." },
    { question: "How much advance is required?", answer: "15% of the fare confirms the booking." },
    { question: "Is driver allowance included?", answer: "It is included in the fares shown here for the stated number of days. Extra days add allowance." },
    { question: "When should I book for Ram Navami or Deepotsav?", answer: "As early as your dates are fixed, both for the car and the hotel." },
    { question: "Is train or flight better than a taxi?", answer: "For one or two people, often yes. A car suits families, elders and multi town trips." },
  ],
}
