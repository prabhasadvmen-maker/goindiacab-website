// Delhi → Varanasi, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiVaranasiDoc: RouteDocContent = {
  destination: "Varanasi",
  state: "Uttar Pradesh",
  h1: "Kashi Is Calling: Travel from Delhi to the Ghats in a Private Car",
  tagline: "One Way Drop and Multi Day Yatra with Stops at Prayagraj or Lucknow",
  metaTitle: "Delhi to Varanasi Taxi Fare | Sedan ₹15,605 One Way",
  metaDescription: "Delhi to Varanasi taxi: about 809 km, 12 to 14 hours. Sedan ₹15,605 one way, ₹23,031 three day return. Routes, halts, Kashi Vishwanath and ghat plan, FAQs.",
  metaKeywords: [
    "delhi to varanasi cab", "delhi to varanasi taxi", "delhi to varanasi cab service", "delhi to varanasi taxi fare", "delhi to varanasi one way cab",
    "delhi to varanasi round trip taxi", "delhi to varanasi distance by road", "delhi to varanasi travel time", "delhi to kashi taxi",
    "delhi to banaras cab", "delhi airport to varanasi cab", "noida to varanasi taxi", "gurgaon to varanasi cab", "ghaziabad to varanasi taxi",
    "delhi to varanasi via prayagraj", "delhi to varanasi innova", "delhi to varanasi tempo traveller",
  ],
  updated: "2026-12-25",
  distance: "About 809 km",
  travelTime: "12 to 14 hours",
  roads: [
    "Delhi → Noida → Agra → Agra–Lucknow Expressway → Lucknow → Sultanpur → Varanasi",
    "Delhi → Agra → Kanpur → Prayagraj → Varanasi",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹15,605", roundTrip: "₹23,031", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹17,304", roundTrip: "₹28,127", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹20,702", roundTrip: "₹36,622", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Varanasi taxi** travels about **809 km** and takes **12 to 14 hours** with sensible breaks. A sedan is **₹15,605** for a one way drop, and **₹23,031** for a three day return. GST and driver allowance are included; tolls, parking and entry tax are not.

This is one of the longest road journeys we are asked about, and it deserves honest planning. It suits families who want their own timetable, pilgrims who wish to stop at Prayagraj or Ayodhya, elders who cannot manage crowded stations and visitors who want to see the country between the two cities. Below you will find the fare chart, both roads, where to break the journey, how the old city works for cars, what to see in Kashi and Sarnath, and the steps to book.`,
  sections: [
    h2("Delhi to Kashi by Car: Key Numbers", `• **Distance:** about 809 km one way.
• **Road time:** 12 to 14 hours, more in fog.
• **Sedan drop:** ₹15,605.
• **Sedan three day return:** ₹23,031.
• **Better length for a return:** four days.
• **Booking advance:** 15%.
• **Phone and WhatsApp:** +91-9792-000-555.`),

    h2("Taxi Rates from Delhi to Varanasi", `Our booking system showed the following on 25 December 2026. The return figure covers three days. Your pickup address, travel date, number of days and extra sightseeing can move the price, so the amount on your confirmation is final.`),
    { title: "One way and three day return by vehicle", level: 3, content: "", fareTable: true },
    h3("How to read the two columns", `One way means we drop you in Varanasi and the booking ends there. It suits people who are staying on, flying home or continuing to Bihar. Return means the same car and driver remain with you for three days and bring you back to Delhi.

Buying two separate sedan drops would cost more than ₹31,000, so a return at ₹23,031 is clearly better when your dates are fixed.`),
    h3("Longer stays and side trips", `A fourth day adds driver allowance and any extra distance. Prayagraj, Ayodhya, Bodh Gaya or Vindhyachal each add kilometres. Send the full list before you book and ask for one quote that names every town.`),
    h3("Charges not inside the fare", `• Expressway and highway tolls.
• Parking at halts, hotels and ghats' parking areas.
• State entry tax where it applies.
• Night charges when the journey runs into night hours.
• Hotels, meals, boats and guides.`),
    h3("Sharing the cost", `On a three day return, four people in a sedan pay about ₹5,758 each before tolls. Six in an Ertiga pay about ₹4,688 each, and six in an Innova Crysta about ₹6,104 each.`),

    h2("Which Road to Take", `There is no single right road. It depends on what you want to see and on conditions that week.`),
    h3("Through Lucknow", `The usual fast choice goes from Delhi to Agra on the expressway, then along the Agra to Lucknow Expressway, and onward by Sultanpur to Varanasi. The first two thirds are divided, high speed road. Lucknow also makes a comfortable night halt.`),
    h3("Through Kanpur and Prayagraj", `The older trunk line passes Agra, Kanpur and Prayagraj. Pilgrims like it because the Sangam at Prayagraj falls on the way. Town traffic and trucks make it slower in places. Choose it when a holy dip matters more than saving an hour.`),
    h3("One road out, another back", `On a return booking you can go by Prayagraj and come home by Lucknow, or add Ayodhya on one leg. Decide before departure so that distance and days are quoted correctly. See [Delhi to Ayodhya cab](/delhi-to-ayodhya-cab-service) and [Delhi to Prayagraj cab](/delhi-to-prayagraj-cab-service).`),

    h2("Where to Break an 800 Kilometre Journey", `Driving this in one stretch is possible on a clear day with an early start, but it is tiring for everyone. We prefer a plan with a halt for elders and children.

• **Lucknow** is past the halfway mark, with plenty of hotels. See [cab service in Lucknow](/cab-service-in-lucknow).
• **Agra** suits a late afternoon start from Delhi, though most of the distance then remains. See [Delhi to Agra cab](/delhi-to-agra-cab-service).
• **Prayagraj** leaves only a short run for the last morning.

Tell us where you wish to sleep, and whether you want us to suggest areas with easy parking.`),
    h3("Start time", `Leave Delhi by 4 or 5 am if you intend to reach the same day. A later start pushes the last and busiest part of the road into the night.`),
    h3("Safety at night and in fog", `A driver who has been on duty since dawn should not continue through the night. In December and January dense fog is common across this whole belt and speeds fall sharply. Treat a delay as normal, keep the evening of arrival empty and never ask the driver to hurry.`),

    h2("Which Car for This Distance", `On a trip of this length, space is not a luxury.`),
    h3("Sedan", `Sensible for two or three adults with soft luggage. With four, the rear middle seat becomes tiring well before Lucknow.`),
    h3("Ertiga or Carens", `Carries a family of five or six if bags are small. Use the third row for children.`),
    h3("Innova Crysta", `Our recommendation for senior citizens and for four day yatras. Seats are higher and more supportive, and there is room to shift position.`),
    h3("Tempo Traveller", `A satsang group or extended family can stay together in one vehicle. See [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi). It cannot enter the narrow old city, so plan a parking point and local transfers.`),

    h2("How the Old City Works for Cars", `Many first time visitors expect the taxi to reach the ghat or the hotel door. In the heart of Varanasi it usually cannot. The lanes are too narrow, and police restrict vehicles around Godowlia and Dashashwamedh, especially in the evening and on festival days.

The car will take you to the nearest permitted point. From there you walk, take an e-rickshaw or travel by boat along the river. Before booking a hotel near the ghats, ask it exactly where a car can stop, how far the walk is and whether someone can help with bags. Travellers with elders often prefer a hotel on a motorable road and short rides into the old city.`),

    h2("Kashi Vishwanath Darshan", `The Kashi Vishwanath temple is why most pilgrims come, and the corridor opened in December 2021 links it with the river. Darshan timings, ticketed slots and security rules change, so read the temple trust's current instructions before you travel.

Phones, bags and many other items are not allowed inside; use a locker or leave them at the hotel. Go early on a weekday for a shorter wait. Sawan, particularly Mondays, and Maha Shivratri bring queues that can last many hours. Deal with official counters for tickets and be wary of anyone promising a shortcut.`),
    h3("Other temples", `Annapurna temple stands close by. Kaal Bhairav is visited by those who follow the tradition of seeking the guardian of Kashi. Sankat Mochan Hanuman temple and Durga Kund are towards the southern side, and the new Vishwanath temple inside Banaras Hindu University has open grounds that children enjoy.`),

    h2("The Ghats and the Ganga", `The river is the part of the journey people remember longest.`),
    h3("Evening aarti at Dashashwamedh", `Lamps, bells and chanting fill the steps soon after sunset. Arrive well before it starts to find a place, or watch from a boat. Keep a firm hold on children.`),
    h3("Morning on the river", `A dawn boat ride shows the ghats waking up, with bathers, priests and soft light on old buildings. Assi Ghat has its own morning programme of music and prayer. Agree the boat fare and the route before you sit, and wear the life jacket.`),
    h3("Manikarnika and Harishchandra", `These are cremation ghats. Visit only with quiet respect, do not take photographs and politely refuse people who ask for money for wood or blessings.`),
    h3("When boats may not run", `In the monsoon the river rises high and boating can be suspended. If a boat ride is important to you, travel between October and June and still check the position locally.`),

    h2("Sarnath and Ramnagar", `Sarnath, about 10 km from the city, is where the Buddha gave his first sermon. See the Dhamek Stupa, the ruins and the archaeological museum, which is normally closed on Fridays. Half a day is comfortable.

Across the river, Ramnagar Fort is an old royal residence with a small museum. It can be combined with a quiet late afternoon. Both places are easier by car than the old city, so keep them for the day your driver is with you.`),

    h2("A Four Day Plan That Works", `Use this as a base and shift it to your own pace.`),
    h3("Day one", `Leave Delhi early, stop for breakfast and lunch on the way, and reach Varanasi by evening, or halt at Lucknow if the party is tired.`),
    h3("Day two", `Dawn boat ride, Kashi Vishwanath and Annapurna in the morning, rest through the hot hours and the Ganga aarti after sunset.`),
    h3("Day three", `Sarnath in the morning, Sankat Mochan and the university temple in the afternoon, and time for Banarasi silk or sweets.`),
    h3("Day four", `An early departure for Delhi, so that most of the road is covered in daylight.`),
    h3("If you only have three days", `Keep one full day in Kashi: river at dawn, temple in the morning and aarti at night. Leave Sarnath out if the queues are long.`),

    h2("Pickup from Delhi and NCR", `We collect you from home, hotel, railway station or any terminal at IGI Airport. Noida and Ghaziabad addresses are close to the usual exits. Gurgaon and Faridabad pickups cross the region first, which adds time and may change the fare.

Send a map pin, a landmark and a second contact number. For airport pickups add the flight number and terminal.`),
    h3("Overseas and NRI travellers", `Varanasi is on the list of many visitors from abroad. After an international flight, sleep in Delhi before starting. Carry your passport for hotel check in and read about [cabs for NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),

    h2("Elders, Children and Health", `• Halt overnight instead of pushing through.
• Stop every two or three hours to stretch.
• Keep medicines and a prescription within reach.
• Carry water, fruit and simple snacks.
• Book a hotel reachable by car, with a lift.
• Put an identity slip with a phone number in every child's pocket.
• Speak to a doctor first if someone has heart or breathing trouble.

The old city involves steps and uneven lanes. A wheelchair is difficult in many places, so tell us about mobility needs before booking.`),

    h2("Seasons and Festivals", `October to March is the pleasant season, with fog as the main difficulty in mid winter. April to June is very hot, so use early mornings and evenings. July to September brings rain, a high river and, in Sawan, heavy crowds of devotees.

Dev Deepawali, on the full moon of Kartik after Diwali, fills the ghats with lamps and visitors. Maha Shivratri is just as busy. Come then only if the festival is your purpose, and reserve car and hotel well ahead.`),

    h2("Food, Shopping and Common Scams", `Kashi is known for kachori breakfasts, lassi, chaat and seasonal sweets. Eat where food is freshly made and drink sealed water. Banarasi sarees are the famous purchase: buy from an established shop, ask for a bill and do not let a stranger lead you to a showroom.

Be calm but firm with anyone who offers free guidance, special darshan or a boat at a very low price with conditions attached. Fix every price in advance.`),

    h2("Road, Rail or Flight", `Varanasi has frequent trains from Delhi, including fast services, and an airport with regular flights. For one or two people in a hurry these are usually quicker and often cheaper than a car, and we would rather tell you so.

Choose the road when a family travels together, when elders find stations hard, when you want Prayagraj or Ayodhya on the way, when tickets are sold out, or when you want one vehicle waiting for you in the city's outer areas.`),

    h2("Planning Around Your Arrival Time", `The hour you reach Varanasi changes the first day. Arriving in the afternoon leaves time to check in, wash and walk to the river for the evening aarti, provided your hotel is not far from it. Arriving after dark is different: the lanes are confusing, shops are closing and a tired family with bags is easy to overcharge. In that case go straight to the hotel and begin fresh the next morning.

Send the hotel a message from Lucknow or Prayagraj with your expected time, and ask them to stay reachable. Tell the driver the name of the nearest motorable landmark, not only the hotel name, since many small guest houses sit inside lanes that do not appear clearly on a map.`),

    h2("What a Day Inside the City Feels Like", `Kashi rewards early risers. By six the river is busy, by ten the sun and crowds build, and the middle of the day is for rest. The city wakes again towards evening.

Do not fill every hour. A queue at Vishwanath can take the whole morning, and a lane that looks short on the map can take twenty minutes with processions, cows and scooters. Choose one main visit for each half day and treat anything extra as a bonus.

Wear footwear that slips off easily and that you would not mind losing. Keep a small cloth bag, a handkerchief and some small notes. Step aside quietly when a funeral procession passes, and lower your voice near the burning ghats.`),

    h2("Travelling for Family Rites", `Many families come to Kashi or Prayagraj to perform rites for parents and ancestors. Such a journey has its own pace. Ask your family priest which place, day and items are needed, and arrange the priest and the fee before you travel rather than on the steps of a ghat.

Tell us the date of the ceremony when you book, so that the car reaches a day earlier and nobody performs rites after a night on the road. If Prayagraj and Varanasi are both part of it, name both, along with any overnight stay between them. Carry a change of clothes where a bath in the river is involved, and keep a towel and a dry bag in the car.`),

    h2("Combining Kashi with Bodh Gaya and Vindhyachal", `Vindhyachal, on the river between Prayagraj and Varanasi, is visited for the Vindhyavasini Devi temple and fits neatly into the Prayagraj route. Bodh Gaya, where the Buddha attained enlightenment, lies several hours further east in Bihar and needs at least one more day, along with the permits and taxes that apply to a vehicle entering another state.

Neither should be squeezed into a three day return. If they matter to you, plan five or six days, settle the night halts in advance and ask for a written quote for the whole circuit.`),

    h2("Money, Phones and Staying Connected", `Digital payment is widely accepted, but carry cash for boats, rickshaws, lockers and small offerings. Keep it in two places. Save the hotel address in your phone and also write it on paper, since phones go into lockers at the main temple.

Mobile signal can be weak in packed lanes. Agree a meeting point with your family before entering any queue, and decide what a person should do if separated: go to that point and wait there, without wandering to search for others.`),

    h2("What Visitors Often Get Wrong", `• Planning to arrive and see the aarti on the same evening without allowing for fog or traffic.
• Booking a ghat side room without asking about the walk and stairs.
• Expecting the taxi to drive into the old city.
• Allowing only one day for a journey that took one day to make.
• Accepting a boat or guide before agreeing the price.
• Photographing cremation ghats.
• Choosing a small car for elders to save money on an 800 kilometre road.

Avoiding these costs nothing and makes a large difference to how the yatra is remembered.`),

    h2("Is a Private Car Right for Your Yatra?", `Be honest about your group. If everyone is fit, travelling light and short of time, take the train or fly and hire a local car in Varanasi. If you are moving parents, young children and luggage together, or want to pause at holy places along the way, your own car with one driver removes a great deal of strain.

The long road is part of the pilgrimage for many families: talk, songs, roadside tea and the first sight of the river at the end of it. Give it enough days and it is a comfortable memory rather than an endurance test.`),

    h2("How to Reserve Your Car", `1. Call or WhatsApp **+91-9792-000-555**, or use the search box on this page.
2. Share pickup address, date and number of days.
3. State adults, seniors, children and bags.
4. List every town and your preferred night halt.
5. Read the written fare and the exclusions.
6. Pay the 15% advance.
7. Confirm car number and driver contact before departure.`),
    h3("Cancellation and changes", `A cancellation made 24 hours before pickup is refunded apart from payment gateway charges; later cancellations carry a fee. Added days or distance are charged at the agreed rates. Read the [terms and conditions](/terms-conditions).`),

    h2("Before You Confirm: A Short Checklist", `• Number of days written on the quote.
• Driver allowance shown as included for those days.
• Toll, parking and tax estimate.
• Car class you will receive.
• Route and night halt.
• Hotel that a car can actually reach.
• Balance amount and when it is due.
• Who the driver should call if plans change.

Ten minutes spent on this list saves arguments nearly a thousand kilometres from home.`),

    h2("After You Arrive: Meeting Your Driver", `On a return booking the driver rests while you explore, so agree the next meeting every evening. Fix the time and a motorable landmark, not a ghat that the car cannot reach. Allow for the walk and the e-rickshaw ride from your hotel.

If you finish early or run late, call instead of waiting in silence. Keep luggage you do not need in the hotel, not in a parked car, and check the seats for glasses, chargers and prasad whenever you step out.`),

    h2("Booking for Parents on Their Own", `Children often arrange this yatra for parents. Give us your number as well as theirs, share the hotel address and say who approves changes. Ask your parents to speak up about breaks, food and tiredness. Choose four days, a halt on the way and a car with comfortable seats. A message from them at lunch and on arrival keeps everyone at home relaxed.`),
  ],
  faqs: [
    { question: "What is the taxi fare from Delhi to Varanasi?", answer: "A one way sedan is ₹15,605, an Ertiga ₹17,304 and an Innova Crysta ₹20,702, with GST and driver allowance. Toll, parking and entry tax are extra." },
    { question: "How much is a three day return to Varanasi?", answer: "₹23,031 by sedan, ₹28,127 by Ertiga and ₹36,622 by Innova Crysta, excluding toll, parking and entry tax." },
    { question: "What is the distance from Delhi to Varanasi by road?", answer: "About 809 km." },
    { question: "How long does the drive take?", answer: "Usually 12 to 14 hours including breaks, and longer in fog." },
    { question: "Should we halt on the way?", answer: "Yes for families with elders or children. Lucknow and Prayagraj are the usual choices." },
    { question: "Which route is better?", answer: "Through Lucknow is usually faster. Through Kanpur and Prayagraj suits pilgrims who want to visit the Sangam." },
    { question: "Can the taxi go to Dashashwamedh Ghat?", answer: "No. It stops at the nearest permitted point and you walk or take an e-rickshaw." },
    { question: "Are phones allowed in Kashi Vishwanath temple?", answer: "No. Use a locker or leave the phone at your hotel, and check current rules." },
    { question: "How many days are enough?", answer: "Four days including travel is comfortable. Three is the practical minimum for a return." },
    { question: "Can Ayodhya and Prayagraj be added?", answer: "Yes. Ask for a single multi day quote that names each town." },
    { question: "Is Sarnath included?", answer: "Mention it while booking so that local running is shown in your quote." },
    { question: "Is one way booking available?", answer: "Yes, from ₹15,605 in a sedan." },
    { question: "Which car suits senior citizens?", answer: "An Innova Crysta is the most comfortable of the three listed." },
    { question: "How much advance is needed?", answer: "15% of the fare." },
    { question: "Is train better than taxi for this route?", answer: "For one or two travellers, often yes. A car suits families, elders and multi town journeys." },
    { question: "When do boats stop on the Ganga?", answer: "Boating can be suspended when the river is high in the monsoon." },
  ],
}
