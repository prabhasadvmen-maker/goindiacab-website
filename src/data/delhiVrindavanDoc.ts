// Delhi → Vrindavan, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiVrindavanDoc: RouteDocContent = {
  destination: "Vrindavan",
  state: "Uttar Pradesh",
  h1: "Banke Bihari Calling? Ride from Delhi to the Temple Town with Your Own Driver",
  tagline: "Door Pickup, Darshan Stops and Return the Same Night",
  metaTitle: "Delhi to Vrindavan Taxi Fare | Sedan from ₹3,717 One Way",
  metaDescription: "Book a Delhi to Vrindavan taxi: 180 km, about 3 hours. Sedan ₹3,717 one way, ₹5,229 round trip. Ertiga, Innova Crysta, temple order, weekend tips and FAQs.",
  metaKeywords: [
    "delhi to vrindavan cab", "delhi to vrindavan taxi", "delhi to vrindavan cab service", "delhi to vrindavan taxi fare", "delhi to vrindavan one way taxi",
    "delhi to vrindavan round trip cab", "delhi to vrindavan same day taxi", "delhi to vrindavan distance", "delhi to vrindavan by road",
    "delhi airport to vrindavan cab", "noida to vrindavan cab", "gurgaon to vrindavan taxi", "faridabad to vrindavan cab",
    "ghaziabad to vrindavan taxi", "delhi to vrindavan innova", "banke bihari darshan taxi from delhi", "prem mandir cab from delhi",
  ],
  updated: "2026-12-25",
  heroImage: { src: "/vrindavan-prem-mandir-at-sunset.jpg", alt: "Prem Mandir in Vrindavan at sunset with visitors in the courtyard", position: "50% 60%" },
  distance: "About 180 km",
  travelTime: "3 to 3.5 hours",
  roads: ["Delhi → Noida → Yamuna Expressway → Vrindavan", "Delhi → Faridabad → Palwal → Chhatikara → Vrindavan"],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹3,717", roundTrip: "₹5,229", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹4,095", roundTrip: "₹6,363", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹4,851", roundTrip: "₹8,253", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Vrindavan taxi** travels about **180 km** and normally needs **3 to 3.5 hours** on the road. A sedan costs **₹3,717** for a one way drop and **₹5,229** to go and come back the same day. Both figures already include GST and the driver's allowance; tolls, parking and entry tax are paid separately.

Vrindavan is a small town with an enormous number of temples, narrow lanes and crowds that change completely between a Tuesday and a Sunday. The drive is the easy part. What decides how your day feels is the order in which you visit, where the car waits and how long you stand in line. This page deals with exactly that, along with the price list, both roads, choice of vehicle and the practical details of booking.`,
  sections: [
    h2("Vrindavan Trip Summary", `• **By road:** about 180 km from central Delhi.
• **Time in the car:** 3 to 3.5 hours each way on a normal day.
• **Cheapest car here:** sedan, ₹3,717 one way.
• **Return same day:** ₹5,229 in a sedan.
• **Advance:** 15% of the fare confirms your booking.
• **Reservations:** call or WhatsApp +91-9792-000-555.
• **Good starting hour:** 5 to 6 am for morning darshan, or about noon for an evening visit.`),

    h2("Price List for the Delhi Vrindavan Run", `These are the amounts our booking system showed on 25 December 2026 for a Delhi pickup and a Vrindavan drop. Your address, date and extra stops can change the total, so treat the figure on your booking screen as final.`),
    { title: "One way and return fares by car", level: 3, content: "", fareTable: true },
    h3("Reading the fare correctly", `The round trip price is for a car that goes out and returns on the same day, with the driver waiting while you do darshan. It is not double the one way fare: in a sedan the return journey adds ₹1,512 to the one way figure.

The extra kilometre rate matters only when you go beyond the booked distance, for instance if you add Govardhan or Barsana without telling us in advance. The one way and return rates differ, which is why the table shows a range.`),
    h3("Costs that sit outside the fare", `• Expressway and highway toll.
• Parking near temple areas.
• Uttar Pradesh entry tax when the vehicle attracts it.
• Night charge and long waiting beyond the agreed plan.
• E-rickshaw rides, shoe counters and donations, which you pay locally.`),
    h3("What one seat costs on a return trip", `Four sharing a sedan pay about ₹1,307 each before tolls. Six in an Ertiga pay about ₹1,061, and six in a Crysta about ₹1,376. A full car is what makes road travel economical for a satsang group or a family.`),

    h2("Choosing Your Road Out of Delhi", `Both roads are used every day. Your pickup point usually settles the question.`),
    h3("The expressway way", `From Noida and the eastern side of Delhi, the car runs through Greater Noida to the Yamuna Expressway and leaves it at the Vrindavan side exit. You get a fast, divided road with food plazas and very little town traffic until the end. The expressway charges toll.`),
    h3("The Faridabad and Chhatikara way", `From South Delhi, Faridabad and parts of Gurgaon, the highway through Palwal, Hodal and Kosi Kalan leads to the Chhatikara turning, where the road to Vrindavan branches off. It passes several towns and market crossings, so the hour of travel matters. Prem Mandir and ISKCON are reached fairly early when you enter from this side.`),
    h3("Inside Vrindavan", `The last two or three kilometres can take longer than you expect. Police often restrict cars near Banke Bihari, especially on weekends, and the driver must use the parking that is open that day. From there you walk or take an e-rickshaw. Neither we nor any other operator can promise a drop at the temple gate.`),

    h2("Banke Bihari Darshan: Plan It First", `For most travellers this is the heart of the visit, so build the day around it. The temple opens in two sessions, morning and evening, with a long break between them. Hours change between summer and winter and on festivals, and crowd rules are revised from time to time, so check the current position a day or two before you travel.`),
    h3("Moving through the crowd", `The approach lanes are tight and the hall fills quickly. Keep the group together, hold children's hands and let elders walk in the middle. The curtain before the deity is drawn and closed repeatedly, which is a tradition of this temple, so wait a moment instead of pushing forward.`),
    h3("What to leave in the car", `Carry little. Bags slow you down and spectacles are a favourite target of monkeys. Hand the extra phone, shopping and footwear you do not need to the locked car. Wear slippers that are easy to remove and easy to replace.`),
    h3("Weekdays against weekends", `Tuesday to Thursday is usually calmer. Saturdays, Sundays, Ekadashi and public holidays bring heavy numbers. If anyone in your family finds crowds difficult, choose a weekday, or see Banke Bihari from the plan's first hour and keep the rest of the day open.`),

    h2("Temples Worth Your Time Beyond Banke Bihari", `You cannot see everything in one day, and trying to is the surest way to enjoy none of it. Pick a few.`),
    h3("Prem Mandir", `A broad white marble temple set in gardens, with tableaux from the life of Krishna. There is room to sit and breathe here, which children appreciate. After sunset the building is lit in changing colours and there is usually a fountain display, so it works well as the final stop.`),
    h3("ISKCON Krishna Balaram Mandir", `Known for continuous kirtan and an orderly hall. Visitors who speak only English find it easy to follow. Vegetarian food is available close by.`),
    h3("Radha Raman and Radha Vallabh", `Two old and deeply loved temples in the inner town. Radha Raman worships a small self-manifested form of Krishna, and Radha Vallabh is known for its singing. Both reward people who like an unhurried, traditional atmosphere.`),
    h3("Nidhivan and Seva Kunj", `These groves of low, twisted trees are tied to the stories of Krishna's raas. Visiting stops before dusk. Monkeys are bold here, so remove glasses before you go in.`),
    h3("Rangji Temple and Govind Dev Ji", `Rangji is built in a South Indian style with tall gateways, a striking change from the rest of the town. Govind Dev Ji nearby is a red sandstone temple from the late sixteenth century, admired for its architecture.`),
    h3("Keshi Ghat on the Yamuna", `A quiet place to end an afternoon. The evening aarti is small and gentle. Settle the price of a boat ride before boarding.`),

    h2("A Sensible Order for One Day", `Temple doors decide the timetable, so this plan leaves the closed hours for food and rest.`),
    h3("Early start plan", `• **5:00 am:** leave Delhi.
• **8:15 am:** reach Vrindavan and go to Banke Bihari first.
• **10:00 am:** Radha Raman or Radha Vallabh on foot.
• **11:30 am:** Rangji or Govind Dev Ji if still open.
• **12:30 pm:** lunch and rest.
• **4:30 pm:** ISKCON.
• **5:45 pm:** Prem Mandir with the lights.
• **7:30 pm:** start back; reach Delhi around 11 pm.`),
    h3("Noon start plan", `Families who dislike early alarms can leave Delhi around noon, reach by 3:30 pm, visit Banke Bihari in the evening session and then Prem Mandir. You see fewer places but nobody is exhausted. The return will be late, so tell us the expected finishing time.`),
    h3("Staying the night", `One night changes everything. You can attend an early aarti, walk in the lanes before the day visitors arrive and return to Delhi after lunch. A one way drop followed by a one way pickup on the next day is often worth comparing with holding the car overnight.`),

    h2("Parikrama and Places Nearby", `Some travellers come for more than temple darshan.`),
    h3("Vrindavan parikrama", `The path around the town is roughly 10 km and many devotees walk it barefoot, often in the early morning. It takes three to four hours at an easy pace. The car can drop you at a starting point and wait at a place you agree on.`),
    h3("Mathura", `The birthplace city is about 12 to 15 km away. If Krishna Janmabhoomi and Dwarkadhish are on your list, read the [Delhi to Mathura cab](/delhi-to-mathura-cab-service) page, and include both towns in your booking.`),
    h3("Govardhan and Barsana", `Govardhan and Barsana lie further out and need extra hours. Attempting them with all of Vrindavan in one day rarely works, so plan a second day.`),
    h3("Continuing to Agra", `Agra is around 75 km onward. Pair it with Vrindavan over two days if you can, and remember that the Taj Mahal is shut on Fridays. See [Delhi to Agra cab](/delhi-to-agra-cab-service).`),

    h2("The Right Vehicle for Your Group", `Think about knees, bags and the length of the day, not only the number of seats.`),
    h3("Sedan", `Good for a couple, or three adults. It is easy to park and the lowest priced choice.`),
    h3("Ertiga or Carens", `Useful for a family of five or six with little luggage. The third row is best kept for children or shorter adults.`),
    h3("Innova Crysta", `The comfortable option when parents or grandparents travel. Higher seating makes getting in and out easier after hours of standing.`),
    h3("Tempo Traveller and larger", `A satsang mandali or a big family travels better together. See [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi). Large vehicles are stopped further from the old town, so budget time for e-rickshaws.`),

    h2("Where We Pick You Up", `Pickup can be arranged from any part of Delhi NCR.`),
    h3("Homes and hotels in Delhi", `Send a location pin and name a landmark. In colonies with shut gates or tight lanes, agree on the meeting corner the previous evening.`),
    h3("NCR towns", `Noida and Ghaziabad travellers usually go by the expressway. Faridabad is already on the highway route. Gurgaon pickups may use Sohna or Faridabad depending on traffic that morning. The distance, and so the fare, can differ from the central Delhi figure.`),
    h3("Airport and stations", `Coming straight from IGI Airport, share your flight number and terminal. From New Delhi or Hazrat Nizamuddin station, share the train and coach. After an overnight international flight, a few hours of sleep before darshan is wiser than going directly into a queue.`),

    h2("Senior Citizens and Small Children", `Vrindavan asks for more walking than people imagine.

• Choose a weekday.
• Keep the list to three temples.
• Use e-rickshaws without hesitation.
• Carry medicines, water and something to eat.
• Sit down during the afternoon closure in a restaurant or guest house.
• Put a slip with your phone number in each child's pocket.
• Agree a meeting point outside every temple.

If a wheelchair is essential, tell us before booking so that we can be honest about which places are practical. Steps, crowds and uneven lanes make some temples very hard.`),

    h2("Visitors from Abroad", `Cover shoulders and knees, remove shoes where asked and ask before photographing anyone. Many temples do not allow photos of the deity. Carry small rupee notes. Devotees greet each other with "Radhe Radhe", and returning it is always welcome. Travellers arranging the trip from overseas can read [cabs for NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),

    h2("The Calendar: When Vrindavan Fills Up", `Check your date against these before you choose it.`),
    h3("Holi season", `Celebrations run over many days. Banke Bihari's flower Holi and the colour that follows draw huge numbers. Wear old clothes, protect eyes and phone, and expect cars to be stopped well outside.`),
    h3("Janmashtami and Radhashtami", `Both bring night celebrations, barricades and full guest houses. Reserve the car and a room early and accept long walks.`),
    h3("Sawan and summer", `Jhulan swing festivals in Sawan and the flower bungalows of summer are lovely to see. Heat and humidity are the price, so carry water.`),
    h3("Winter", `November to February is pleasant for walking. Fog can slow the road in late December and January. Do not press the driver for speed on such mornings.`),

    h2("Vrindavan in Your First Hour", `The first hour sets the mood, so keep it simple. When the car stops, note the name of the parking place and take the driver's number. Visit a washroom before joining any queue. Decide as a group whether you are walking or taking an e-rickshaw, and agree the fare before sitting down.

Do not buy offerings from the very first person who approaches. Walk a little, see what others are paying and choose a counter with prices you understand. If you have come for Banke Bihari, go there first while legs are fresh. Everything else in the town feels easier afterwards.

Look down as well as ahead. Lanes can be wet, uneven and shared with cycles, scooters and cows. Stand to one side when you need to check a map or count your group.`),

    h2("Questions to Settle Within the Family", `A short talk the night before prevents most disagreements on the road.

• **Which one temple matters most?** Put it first, so that a delay elsewhere cannot spoil it.
• **Is anyone fasting?** Plan water, rest and a chance to sit.
• **How long can the eldest person stand?** Build the list around that answer.
• **Do you want shopping?** Allow a fixed time for sweets, clothes and puja items.
• **What is the latest return hour?** School or office the next morning changes the plan.

Share the answers with us when you book. A driver who knows that grandmother tires easily, or that the family must be home by ten, can park and time the day with that in mind.`),

    h2("Shopping and Offerings", `Visitors usually bring back tulsi bead malas, small dresses and ornaments for Laddu Gopal, incense, devotional books and sweets. Markets near the main temples are lively, and prices vary from shop to shop. Compare before buying and check the finish on brass items.

Flowers and sweets offered at a temple are best bought close to it and carried only for a short distance, because crowds crush them and monkeys notice them. Keep bigger purchases for the end of the visit and leave them in the car. For donations, use the official office or box and keep the receipt.`),

    h2("Weather and Clothing Through the Year", `Vrindavan lies in the plains, so it follows much the same weather as Delhi. In May and June the stone floors become very hot around noon; carry socks and stay indoors during the closure. In July and August sudden showers leave the lanes slippery, so wear slippers with grip.

October, November, February and March are the easiest months for long walks. In late December and January mornings are cold and foggy, and bare feet on marble can be uncomfortable for elders. A shawl, thick socks and a flexible departure time help.`),

    h2("Group Yatra, Satsang and Office Trips", `Larger parties need one person in charge. Give that person the list of names and phone numbers, the meeting point and the departure time. Ask everyone to stay with a partner, since counting pairs is quicker than counting heads.

Tell us early if the group needs a vehicle with more seats, if there is luggage for a night's stay or if a meal stop has to suit many people together. Two smaller cars can sometimes reach closer to the temples than one large vehicle, while one large vehicle keeps everyone together. Ask for both options and choose what suits your people.

Organisations that need billing in a company or trust name should ask about the paperwork before confirming.`),

    h2("If Something Does Not Go to Plan", `Darshan days seldom run exactly to the timetable. If a road is closed, the driver will use another parking area. If the queue is too long, visit a quieter temple and return in the evening session. If someone feels faint or unwell, leave the crowd, sit, drink water and seek medical help without delay; no temple visit is worth a risk to health.

If you are running late for the return, call the driver rather than letting them wonder. If you wish to add a place on the spot, ask for the extra charge first and agree it before the car moves. If something is left behind, ring the driver as soon as you notice, and give the seat where you were sitting and a description of the item.`),

    h2("Is Vrindavan a Good Short Break from Delhi?", `For a devotee it is one of the most rewarding journeys within a few hours of the capital. For a traveller curious about living tradition, it offers music, ritual and street life that a museum cannot. It is not a quiet hill holiday: expect noise, queues and walking. Go with patience, a short list and a flexible clock, and the day usually gives back more than it takes.`),

    h2("Booking in Five Steps", `1. Ring or message **+91-9792-000-555**, or search on this page.
2. State pickup point, date, time and one way or return.
3. Tell us the number of adults, elders, children and bags.
4. Name any stop beyond Vrindavan.
5. Check the written fare, pay the 15% advance and save the driver details when they reach you.`),
    h3("If your plan changes", `Tell us as early as possible. A cancellation 24 hours before pickup is refunded apart from payment gateway charges, and a later one carries a fee. See the [terms and conditions](/terms-conditions).`),

    h2("Cab, Train or Shared Bus", `Vrindavan has no convenient main line station of its own for most trains, so rail travellers normally get down at Mathura Junction and continue by auto or taxi. A bus is cheap but leaves you to manage each local ride.

Your own cab costs more for a single person and makes sense for a family: it starts from your door, keeps your things, waits while you queue and brings you home at whatever hour darshan ends. A solo pilgrim with plenty of time may prefer the train.`),

    h2("Looking After Your Belongings and Money", `Monkeys are the best known hazard of Vrindavan. They go for spectacles, phones, food bags and caps, and they are quick. Put glasses in a pocket, hold the phone only when you use it and never open a packet of sweets in the street. If something is taken, do not chase or strike the animal; a local will usually know how to trade a fruit drink for your item.

Keep cash in two places. Give at official counters and take a receipt. If someone insists on guiding you, applying a tilak or arranging quick entry, agree the price first or decline politely. Our driver can tell you where the parking and walking route are, but cannot arrange special entry.`),

    h2("Eating and Resting", `Food in the temple area is vegetarian, and many places cook without onion and garlic. Lassi, kachori and peda are popular. Choose a busy, clean counter and drink sealed water. Restaurants near Chhatikara and around ISKCON and Prem Mandir generally have better seating and washrooms than the inner lanes, which makes them a good choice during the closed hours.`),

    h2("Before You Leave Home", `• Confirm the temple hours for your date.
• Charge the phone and note the driver's number on paper.
• Keep identity proof with you.
• Wear comfortable, modest clothes and simple footwear.
• Pack medicines, water and a shawl in winter.
• Tell us about any train or flight you must catch afterwards.
• Keep the evening free, because the drive back into Delhi on a Sunday can be slow.`),
  ],
  faqs: [
    { question: "How much is a taxi from Delhi to Vrindavan?", answer: "A one way sedan is ₹3,717, an Ertiga ₹4,095 and an Innova Crysta ₹4,851, with GST and driver allowance. Toll, parking and entry tax are extra." },
    { question: "What does a same day Delhi Vrindavan round trip cost?", answer: "₹5,229 by sedan, ₹6,363 by Ertiga and ₹8,253 by Innova Crysta, excluding toll, parking and entry tax." },
    { question: "What is the distance between Delhi and Vrindavan?", answer: "About 180 km by road from central Delhi." },
    { question: "How many hours does the drive take?", answer: "Usually 3 to 3.5 hours one way. Weekends, festivals and fog add time." },
    { question: "Can the taxi drop us at Banke Bihari temple gate?", answer: "Usually not. Cars are stopped at the permitted parking, and you walk or take an e-rickshaw from there." },
    { question: "Which day is best to avoid crowds in Vrindavan?", answer: "Tuesday to Thursday, away from Ekadashi, festivals and public holidays." },
    { question: "Is one day enough for Vrindavan from Delhi?", answer: "Yes, for Banke Bihari, one or two old town temples, ISKCON and Prem Mandir. Stay a night if you want the parikrama as well." },
    { question: "What time should I leave Delhi?", answer: "About 5 am for morning darshan, or around noon if you only want the evening session." },
    { question: "Is Mathura included in the Vrindavan fare?", answer: "Mention Mathura while booking. The added sightseeing and kilometres are then shown in your quote." },
    { question: "Will the driver wait while we do darshan?", answer: "Yes, on a round trip booking the car waits at the agreed parking and brings you back." },
    { question: "Is there a cab from Delhi airport to Vrindavan?", answer: "Yes. Share your flight number, terminal and landing time." },
    { question: "Should I be careful of monkeys?", answer: "Yes. Keep spectacles, phones and food out of sight in the lanes and groves." },
    { question: "Can I book only a drop to Vrindavan?", answer: "Yes. A one way booking is available from ₹3,717." },
    { question: "How is the booking confirmed?", answer: "By paying 15% of the fare in advance." },
    { question: "Is the trip suitable for elderly parents?", answer: "Yes with a weekday visit, a short temple list and e-rickshaws. An Innova Crysta is the most comfortable car for them." },
    { question: "Where is Prem Mandir in the day plan?", answer: "Keep it for the evening, when the lighting is on, and start back afterwards." },
  ],
}
