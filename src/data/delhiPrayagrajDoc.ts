// Delhi → Prayagraj, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiPrayagrajDoc: RouteDocContent = {
  destination: "Prayagraj",
  state: "Uttar Pradesh",
  h1: "A Holy Dip at the Sangam: Hire a Car and Driver from Delhi",
  tagline: "Magh Mela Trips, Family Rites and One Way Drops",
  metaTitle: "Delhi to Prayagraj Taxi Fare | Sedan ₹13,432 One Way",
  metaDescription: "Delhi to Prayagraj taxi: about 694 km, 11 to 13 hours. Sedan ₹13,432 one way, ₹19,891 three day return. Sangam snan plan, Magh Mela tips, route and FAQs.",
  metaKeywords: [
    "delhi to prayagraj cab", "delhi to prayagraj taxi", "delhi to prayagraj cab service", "delhi to prayagraj taxi fare", "delhi to prayagraj one way cab",
    "delhi to prayagraj round trip taxi", "delhi to prayagraj distance by road", "delhi to prayagraj travel time", "delhi to allahabad taxi",
    "delhi to sangam cab", "delhi airport to prayagraj cab", "noida to prayagraj taxi", "gurgaon to prayagraj cab", "ghaziabad to prayagraj taxi",
    "magh mela 2027 taxi from delhi", "delhi to prayagraj innova", "delhi to prayagraj tempo traveller",
  ],
  updated: "2026-12-25",
  distance: "About 694 km",
  travelTime: "11 to 13 hours",
  roads: [
    "Delhi → Noida → Agra → Kanpur → Fatehpur → Prayagraj",
    "Delhi → Agra → Agra–Lucknow Expressway → Lucknow → Raebareli → Prayagraj",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹13,432", roundTrip: "₹19,891", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹14,889", roundTrip: "₹24,263", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹17,804", roundTrip: "₹31,550", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Prayagraj taxi** covers about **694 km** and needs roughly **11 to 13 hours** including halts. The one way fare is **₹13,432** in a sedan, and a three day return is **₹19,891**. Driver allowance and GST are part of these figures. Tolls, parking and entry tax come on top.

Most people who make this road journey do it for the Sangam: a snan, an offering, a rite for someone in the family or a few days at the Magh Mela. Each of these needs slightly different planning. Below you will find the fare list, both routes, halts, how to reach the water, what else to see in the city, the mela season, and how to book a car that suits elders and luggage.`,
  sections: [
    h2("Prayagraj by Road: The Short Version", `• **Distance from Delhi:** about 694 km.
• **Time on the road:** 11 to 13 hours.
• **One way sedan:** ₹13,432.
• **Three day return sedan:** ₹19,891.
• **Shortest return we advise:** two nights away.
• **Booking advance:** 15% of the fare.
• **Phone and WhatsApp:** +91-9792-000-555.`),

    h2("Delhi to Prayagraj Cab Charges", `The table shows what our booking system quoted on 25 December 2026. The return column is a three day booking with the same car and driver. Dates, pickup point, number of days and added places can change the amount, so go by the figure on your confirmation.`),
    { title: "Vehicle wise charges", level: 3, content: "", fareTable: true },
    h3("One way or return", `Choose a one way drop if you are staying for a long mela visit, returning by train or continuing to Varanasi. Choose the return if your family will travel back together on a known date.

Two separate sedan drops would come to ₹26,864. A three day return at ₹19,891 costs considerably less and keeps a car available in the city.`),
    h3("Not included in the price", `• Toll on expressways and highways.
• Parking, including mela parking.
• State entry tax where applicable.
• Night charge for travel in night hours.
• Boat ride, priest's fee, offerings, hotel and meals.

Ask for a toll estimate with your quote, since on a round journey of about 1,400 km it adds up.`),
    h3("What each person pays", `On the three day return, four travellers in a sedan pay about ₹4,973 each before tolls. Six in an Ertiga pay about ₹4,044, and six in an Innova Crysta about ₹5,258.`),

    h2("Two Ways to Drive There", `Your driver picks between them according to traffic, fog and roadworks, and your own plans for halts.`),
    h3("Through Agra and Kanpur", `This is the direct line. You leave on the expressway to Agra and follow the highway through Etawah, Kanpur and Fatehpur into Prayagraj. It is shorter, but Kanpur and the busy stretches around it can slow you down, and trucks are frequent after dark. A halt in Kanpur is possible; see [cab service in Kanpur](/cab-service-in-kanpur).`),
    h3("Through Lucknow", `You stay on fast divided road for longer by taking the Agra to Lucknow Expressway, then drive south through Raebareli. It is longer in distance but often relaxed. It suits families who want a comfortable night in the state capital; see [cab service in Lucknow](/cab-service-in-lucknow).`),
    h3("Choosing where to sleep", `If you start early and everyone is fit, one long day is possible. With grandparents or small children, break the journey at Agra, Kanpur or Lucknow. Reaching the Sangam rested matters more than saving a night's room rent.`),
    h3("Departure hour", `Leave between 4 and 6 am. You clear the capital before office traffic and use daylight for the longest stretch. In fog, start a little later and accept a later arrival.`),

    h2("Reaching the Triveni Sangam", `The Sangam is where the Ganga meets the Yamuna, and tradition holds that the unseen Saraswati joins them. A car takes you to the permitted parking on the river bank. From there you walk across sandy ground to the ghats or the boat points.`),
    h3("Boats to the confluence", `Boats carry pilgrims to the meeting point, where the two rivers can often be told apart by colour. Ask the rate before stepping in, check whether it is per person or per boat and how long you may stay, and wear a life jacket. Boating may stop when the river is high or in bad weather.`),
    h3("Preparing for the snan", `Carry a full change of clothes, a towel, a plastic bag for wet items and slippers. Keep one adult on the bank to mind belongings. Children and elders should be held firmly in the water. Anyone unwell should not feel obliged to take a full dip; sprinkling water is accepted by many.`),
    h3("Best time of day", `Early morning is calm and beautiful, and the light is soft. On ordinary weekdays you may wait very little. On auspicious bathing dates the whole area fills before dawn.`),

    h2("Rites for Family Members", `Many visits are for asthi visarjan, pind daan or other ancestral ceremonies. Speak to your family priest first about the date, the place and the materials. If you need a local priest, agree the full fee before the ceremony begins, including what it covers.

Tell us the ceremony date so that the car arrives the previous evening. Performing rites straight after a night drive is exhausting and unnecessary. Travel with only the essentials, and keep the items needed for the ritual together in one bag within reach.`),

    h2("Magh Mela 2027 and Kumbh", `Every year, in the cold months, the Magh Mela sets up on the river sands. The bathing days around Makar Sankranti, Mauni Amavasya, Basant Panchami, Maghi Purnima and Maha Shivratri draw the largest numbers. Confirm the exact dates from the official calendar for the year you travel.

The Maha Kumbh was held here in early 2025 and brought extraordinary crowds. An ordinary Magh Mela is smaller, but main snan days can still mean closed roads, distant parking and long walks.`),
    h3("If you travel on a bathing day", `• Arrive at least a day early.
• Stay somewhere you can walk from, or accept a long walk from parking.
• Do not expect the car to reach the ghat.
• Fix a meeting landmark with the driver.
• Keep warm clothes for the dawn bath.
• Leave jewellery and extra cash at home.`),
    h3("If you prefer quiet", `Choose a weekday away from the named dates, or visit in October, November, February end or March.`),

    h2("Temples and Old Places near the River", `Several stops lie close to the confluence.`),
    h3("Bade Hanuman Temple", `Famous for its reclining figure of Hanuman near the fort. Many pilgrims visit after the snan. In the monsoon the floodwater can reach the shrine.`),
    h3("Akshayavat and Patalpuri", `The sacred banyan and the underground shrine lie within the area of the old Mughal fort on the Yamuna. Access arrangements vary, so ask locally on the day.`),
    h3("Alopi Devi and Mankameshwar", `Alopi Devi is visited for its unusual form of worship without an idol, and Mankameshwar is a well loved Shiva temple by the Yamuna.`),

    h2("Seeing the City Beyond the Sangam", `If you have a second day, Prayagraj has more than its ghats.`),
    h3("Anand Bhavan and Swaraj Bhavan", `The Nehru family homes, now museums connected with the freedom movement. Anand Bhavan is usually closed on Mondays.`),
    h3("Khusro Bagh", `A walled Mughal garden with handsome tombs, peaceful in the morning.`),
    h3("Chandrashekhar Azad Park and Allahabad Museum", `A large green park remembering the revolutionary, with the museum inside it. Good for children who need space after a day of rituals.`),
    h3("All Saints Cathedral and the New Yamuna Bridge", `The cathedral is a striking stone church from the British period. The cable stayed bridge over the Yamuna is pleasant to cross in the evening when lit.`),

    h2("A Three Day Itinerary", `A balanced plan for a family.`),
    h3("Day one", `Early start from Delhi, lunch on the road, evening arrival and rest.`),
    h3("Day two", `Morning boat to the Sangam and snan, then Bade Hanuman. Rest through midday. Anand Bhavan or Khusro Bagh in the afternoon.`),
    h3("Day three", `A short morning prayer if you wish, breakfast and departure for Delhi in good daylight.`),
    h3("Four days with Varanasi or Ayodhya", `Add a night in Kashi or Ayodhya and return through Lucknow. Have the extra distance written into the quote. Read [Delhi to Varanasi cab](/delhi-to-varanasi-cab-service) and [Delhi to Ayodhya cab](/delhi-to-ayodhya-cab-service).`),

    h2("Picking a Vehicle", `Judge by the age of your passengers and the amount of luggage, including bedding if you are camping at the mela.`),
    h3("Sedan", `Comfortable for two or three adults with ordinary bags.`),
    h3("Ertiga or Carens", `Five or six people with light bags. Less suitable if you carry bedding and utensils.`),
    h3("Innova Crysta", `The most restful of the three for elders over two long days, with room for more luggage.`),
    h3("Tempo Traveller", `For a village group, a satsang or a large family going together. See [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),

    h2("Pickup Points in Delhi NCR", `We collect from homes, hotels, stations and airport terminals. Noida and Ghaziabad sit near the usual exits. Gurgaon and Faridabad addresses cross to the expressway first, so allow more time. The fare can differ from the central Delhi figure with distance.

Share a map pin, a nearby landmark and two phone numbers. For an airport pickup add the flight number. Travellers from overseas should rest a night before starting and may like our page on [cabs for NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),

    h2("Comfort and Safety for Elders", `• Halt overnight if anyone is over seventy or unwell.
• Stop every two or three hours.
• Pack medicines in a hand bag, with a list of doses.
• Carry drinking water and light home food.
• Ask about the walking distance from parking to the ghat.
• Choose a ground floor room.
• Put an emergency number in every pocket.
• Consult a doctor before a cold water bath if there is heart or blood pressure trouble.`),

    h2("Where to Stay", `Hotels around Civil Lines are on wide roads that a car reaches easily. Lodges and dharamshalas nearer the river save walking but may be affected by mela restrictions. Mela camps and tents offer closeness and atmosphere, with simpler facilities and cold nights. Whatever you choose, confirm parking, hot water, check in time and the route for a car before paying.`),

    h2("Weather Month by Month", `December and January are cold, with thick morning fog across the route and at the river. February and March are mild and pleasant. April to June is very hot, when the sand burns bare feet by late morning. July to September is the rainy season, with a swollen river and restricted boating. October and November are clear and comfortable.`),

    h2("Food and Small Purchases", `Simple vegetarian meals are easy to find. The city is known for its guava, kachori and sweets. Eat hot, freshly cooked food during the mela and drink sealed or boiled water. Buy ritual items from shops with stated prices, and keep small notes for donations and boat charges.`),

    h2("Car, Train or Flight", `Prayagraj is well served by trains from Delhi and has an airport. A single traveller or a couple with little luggage will often find the train easier and cheaper.

A car helps when several generations travel, when you carry ritual items or bedding, when you want to stop at Kanpur, Lucknow or Varanasi, when tickets are unavailable on bathing dates, or when an elder cannot manage station platforms and footbridges.`),

    h2("Understanding the Journey Before You Set Out", `Seven hundred kilometres is easy to underestimate on a map. You will pass through the industrial edge of the capital, open farm country of the Doab, several large towns and finally the river plain. Toll plazas come at intervals, fuel stations cluster near towns and the good washrooms are not always where you want them.

Think of the day in three parts. The first, out of Delhi, is about patience with traffic. The second is the long steady run where most of the distance disappears. The third is the slowest to feel, because everyone is tired and the last town crossings test the mood. Keep the lightest snacks and a fresh bottle of water for that final part.

Sit elders where they get in and out most easily, and let children have the window in turns. A small cushion and a light shawl make more difference than any gadget.`),

    h2("Your First Evening in Prayagraj", `Most cars from Delhi arrive in the late afternoon or evening. Resist the urge to rush to the river at once. Check in, wash, eat a light dinner and ask the hotel how long it takes to reach the parking point for the Sangam at dawn.

Agree the morning departure time with your driver before he leaves, and keep the snan bag ready by the door. If your priest is meeting you, send a short message confirming the place and hour. A quiet evening is what makes the next morning feel like a pilgrimage and not a race.

If you have energy left, a short drive across the Yamuna bridge after sunset is an easy outing that needs no walking.`),

    h2("How to Spend the Hours After the Bath", `Once you have bathed and changed, everyone is hungry and a little tired. Eat first. After that, families usually visit the Hanuman temple near the fort, then return to the room to rest and dry clothes.

Wet garments should not be shut into a closed boot for two days. Spread them at the hotel, or keep them in a separate bag and air them at the first chance. If you are bringing home water from the confluence, use a tightly closed container, wrap it and keep it upright.

In the afternoon pick only one sight. A museum or garden is a gentle contrast to the crowds on the sand. Save shopping for the end, when you can leave parcels in the car.`),

    h2("Travelling During a Crowded Mela", `Plans must bend during the busiest days. Police change routes at short notice, bridges may become one way and parking may be several kilometres from the water. Your driver will follow the directions in force, even when the map shows a shorter line.

Allow spare hours on both arrival and departure days. Charge phones, but do not rely on them, as networks struggle in large gatherings. Dress children in bright colours and write a contact number inside their pocket. Walk on the side of the flow you are moving with and never stop in the middle of a narrow passage.

If anyone finds crowds frightening, there is no shame in bathing on a quieter day. The river is the same, and the experience is often deeper when you can sit and watch it.`),

    h2("Questions to Ask Your Hotel", `• Can a car reach the door on my dates?
• Where will the car stand overnight?
• Is there a lift or a ground floor room?
• What time is hot water available?
• Can breakfast or tea be arranged before dawn?
• How far is the Sangam parking?
• What are the check out time and late check out charge?

Send us the answers along with the address. They help the driver plan the morning, and they protect you from discovering at midnight that your room is inside a closed zone.`),

    h2("Planning the Drive Home", `The return needs its own plan. Settle the hotel bill the night before, pack wet and dry clothes separately and agree a departure hour that everyone can keep. A morning start puts most of the distance in daylight and gives you room for a slow toll queue or a long lunch.

If you wish to bathe once more before leaving, do it early and set a firm time to be back at the car. An extra two hours at the river becomes a midnight arrival in Delhi. Do not fix office, school or an early train for the next morning.

Before the driver leaves you at home, look under the seats and in the boot for spectacles, chargers, prayer items and the bottle of Sangam water.`),

    h2("Is This Yatra Right to Do by Road?", `Ask three things. Can everyone sit comfortably for most of a day? Do you have at least two nights to give it? Does the group need to stay together with its luggage and ritual items? If the answer to all three is yes, a private car is a sound choice.

If only one person is travelling, or the dates allow no margin, take the train and hire a local car on arrival. We would rather you reach the river calm than book a long drive that does not suit you.`),

    h2("Booking Steps", `1. Call or message **+91-9792-000-555**, or search on this page.
2. Give pickup address, date and number of days.
3. Say how many adults, elders, children and bags.
4. Mention ceremonies, mela dates and extra towns.
5. Read the written fare and exclusions.
6. Pay the 15% advance.
7. Save the car number and driver contact.`),
    h3("Changes and cancellation", `Cancel 24 hours before pickup for a refund less payment gateway charges; a fee applies later than that. Extra days and kilometres are charged at the agreed rates. See our [terms and conditions](/terms-conditions).`),

    h2("Meeting the Driver After the Snan", `The river bank is wide and many landmarks look alike. Before leaving the car, note the parking name, photograph a pole or board if phones are with you and take the driver's number on paper. Tell the driver roughly how long the boat and prayers will take.

If someone gets separated, the rest of the group should wait at one agreed place. Announcement booths and police posts at the mela help missing people, so show children and elders where the nearest one is.`),

    h2("A Packing List for the Sangam", `• One set of dry clothes per person, plus a spare for children.
• Towel and a bag for wet garments.
• Slippers that can get sandy.
• Woollens in winter, cap and water in summer.
• Identity proof.
• Ritual items advised by your priest.
• Basic medicines.
• Small notes in a waterproof pouch.

Pack the snan bag separately from the hotel luggage, so you are not opening suitcases on the roadside at six in the morning.`),

    h2("Booking the Yatra for Your Parents", `If you are arranging the journey from another city or country, send us both your number and theirs. Share the hotel details and ceremony timing. Choose a plan with a halt, a comfortable car and an unhurried second day. Ask them to message you at lunch and on arrival, and to tell the driver openly when they need a break or feel tired.`),

    h2("Mistakes That Spoil the Trip", `• Driving through the night and bathing at dawn without sleep.
• Arriving on a major snan day without a room.
• Assuming the taxi can reach the water.
• Agreeing a boat ride without fixing the price.
• Leaving bags unattended while everyone bathes.
• Allowing no spare day for fog on the way home.

A little margin in the plan is worth more than any saving from a rushed booking.`),
  ],
  faqs: [
    { question: "What is the cab fare from Delhi to Prayagraj?", answer: "A one way sedan is ₹13,432, an Ertiga ₹14,889 and an Innova Crysta ₹17,804, with GST and driver allowance. Toll, parking and entry tax are extra." },
    { question: "How much is a three day return taxi to Prayagraj?", answer: "₹19,891 by sedan, ₹24,263 by Ertiga and ₹31,550 by Innova Crysta, excluding toll, parking and entry tax." },
    { question: "How far is Prayagraj from Delhi by road?", answer: "About 694 km." },
    { question: "How long does the journey take?", answer: "Around 11 to 13 hours with halts. Fog and crowds can add time." },
    { question: "Can the car drop us at the Sangam ghat?", answer: "It goes to the permitted parking. From there you walk and, for the confluence, take a boat." },
    { question: "Which route is better, Kanpur or Lucknow?", answer: "Kanpur is shorter. Lucknow gives more fast road and a comfortable halt." },
    { question: "Is Allahabad the same as Prayagraj?", answer: "Yes. Allahabad was renamed Prayagraj in 2018." },
    { question: "When is the Magh Mela?", answer: "In the winter months each year, with main bathing days from Makar Sankranti to Maha Shivratri. Check the official dates." },
    { question: "Can I do a day trip from Delhi?", answer: "No. Plan at least two nights away for a return journey." },
    { question: "Is one way booking available?", answer: "Yes, from ₹13,432 in a sedan." },
    { question: "Can Varanasi or Ayodhya be added?", answer: "Yes, with extra days and distance written into one quote." },
    { question: "Which car is best for elderly pilgrims?", answer: "The Innova Crysta, for its seating and legroom." },
    { question: "What advance confirms the booking?", answer: "15% of the fare." },
    { question: "Are boat charges included?", answer: "No. Boats, priests and offerings are paid locally." },
    { question: "What should I carry for the holy dip?", answer: "Dry clothes, a towel, a bag for wet items, slippers and warm layers in winter." },
    { question: "How early should I book for bathing days?", answer: "As soon as the date is decided, for both car and room." },
  ],
}
