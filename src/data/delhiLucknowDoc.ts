// Delhi → Lucknow, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiLucknowDoc: RouteDocContent = {
  destination: "Lucknow",
  state: "Uttar Pradesh",
  h1: "Delhi to Lucknow Cab Service | Get ₹500 Off on Outstation Taxi",
  tagline: "One Way Drops, Office Trips, Weddings and Weekend Breaks",
  metaTitle: "Delhi to Lucknow Cab Service | Get ₹500 Off on Outstation Taxi",
  metaDescription: "Delhi to Lucknow cab with ₹500 off on outstation booking. Sedan ₹10,143 one way, 520 km, 7 to 9 hours. Ertiga and Innova Crysta. Offer conditions apply.",
  metaKeywords: [
    "delhi to lucknow cab", "delhi to lucknow taxi", "delhi to lucknow cab service", "delhi to lucknow taxi fare", "delhi to lucknow one way cab",
    "delhi to lucknow round trip taxi", "delhi to lucknow distance by road", "delhi to lucknow travel time", "delhi to lucknow by expressway",
    "delhi airport to lucknow cab", "noida to lucknow taxi", "gurgaon to lucknow cab", "ghaziabad to lucknow taxi", "faridabad to lucknow cab",
    "delhi to lucknow innova", "delhi to lucknow tempo traveller", "delhi to lucknow one way drop",
  ],
  updated: "2026-12-25",
  distance: "About 520 km",
  travelTime: "7 to 9 hours",
  roads: [
    "Delhi → Noida → Yamuna Expressway → Agra → Agra–Lucknow Expressway → Lucknow",
    "Delhi → Hapur → Moradabad → Bareilly → Sitapur → Lucknow",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹10,143", roundTrip: "₹14,826", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹11,235", roundTrip: "₹18,102", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹13,419", roundTrip: "₹23,562", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Lucknow taxi** runs about **520 km** and usually takes **7 to 9 hours** with a meal break. A one way sedan is **₹10,143**. A two day return in the same car is **₹14,826**. Both include driver allowance and GST, with tolls, parking and entry tax payable in addition.

This is one of the easier long drives from the capital, because most of it is on two access controlled expressways. It still needs a plan: when to leave so that you do not sit in city traffic at both ends, whether to return the same week, which car to take for a wedding party and where to pause. This page covers the price list, the road, timings, the kind of trips people make, what to do in Lucknow and how to book.`,
  sections: [
    h2("Lucknow Run in Brief", `• **Distance:** about 520 km.
• **Drive time:** 7 to 9 hours.
• **Sedan, one way:** ₹10,143.
• **Sedan, two day return:** ₹14,826.
• **Road type:** mostly expressway.
• **Advance to confirm:** 15%.
• **Call or WhatsApp:** +91-9792-000-555.`),

    h2("What a Delhi Lucknow Cab Costs", `These figures come from our booking system on 25 December 2026. The return column covers two days. Your exact address, date, number of days and additions can change the price, so rely on the amount shown when you book.`),
    { title: "Fares by car type", level: 3, content: "", fareTable: true },
    h3("One way or return", `A one way drop suits people relocating, attending a longer family function or flying onward. A return suits a meeting, a court date or a weekend visit where you want the car at your disposal.

Two separate sedan drops would be ₹20,286. The two day return at ₹14,826 is much lower, so book a return if you already know you are coming back the next day.`),
    h3("Extra charges to expect", `• Expressway tolls, which are a noticeable amount on this route.
• Parking at hotels, venues and the airport.
• State entry tax where it applies to the vehicle.
• Night charge for travel in night hours.
• Kilometres or days beyond what you booked.

Request a toll estimate with your quote so that the full cost is clear.`),
    h3("Splitting the fare", `On a two day return, four in a sedan pay about ₹3,707 each before tolls. Six in an Ertiga pay about ₹3,017, and six in an Innova Crysta about ₹3,927.`),

    h2("The Route, Stage by Stage", `Knowing the road helps you decide where to stop.`),
    h3("Delhi to Agra side", `You leave through Noida and join the Yamuna Expressway. It is divided and fast, with food and fuel plazas. Near Agra the car links across to the second expressway without needing to enter the city centre.`),
    h3("Agra to Lucknow Expressway", `This stretch crosses open farmland past Firozabad, Etawah, Kannauj and Unnao districts. It is smooth and quick. Facilities are spaced out, so use a break when you find a clean one.`),
    h3("Entering Lucknow", `The expressway ends on the western edge of the city. Time to your final address depends on where it is: Gomti Nagar is across town, while Alambagh and the airport side are closer. Evening office traffic can add well over half an hour.`),
    h3("The older northern road", `The route through Moradabad, Bareilly and Sitapur is useful when you have work in those towns or are starting from the far north east of Delhi. It passes more settlements and needs more patience.`),

    h2("When to Leave", `A start between 5 and 6 am gets you clear of the capital early and into Lucknow by early afternoon. A mid morning start works for a one way drop with no appointment.

For a meeting the same day, leave by 5 am and keep a two hour margin. For an important examination, hearing or wedding ritual, travel the previous day. In December and January fog can turn an eight hour drive into a much longer one, and no schedule is worth driving fast blind.`),
    h3("Night travel", `The expressway looks inviting at night, but long straight roads make drivers sleepy, and halted vehicles are hard to see in fog. We prefer day travel. If a night journey is unavoidable, tell us in advance so the driver is rested before starting.`),

    h2("Same Day Return: Should You Try It?", `It is about 1,040 km in one day. We do not recommend it. A driver should not be at the wheel for that long, and passengers arrive drained. Plan one night in Lucknow, or travel one way by car and the other by train or flight. We would rather suggest that than accept a schedule that puts people at risk.`),

    h2("Trips People Make on This Route", `Different journeys need different things.`),
    h3("Office and government work", `Lucknow is the state capital, so many travellers have appointments at the Secretariat, departments, the High Court bench or company offices in Gomti Nagar. Share the reporting time and address. A sedan is usually enough, and the car can wait between appointments on a return booking.`),
    h3("Weddings and family functions", `Guests carry suitcases, outfits and gifts. Count bags as carefully as people. An Innova Crysta or two cars is better than one crowded vehicle. Hang garments flat or in covers and keep valuables with you.`),
    h3("Medical visits", `Patients travelling to or from a hospital need a gentle, direct journey. Tell us about mobility needs, oxygen or the need to recline. A taxi is not an ambulance: anyone who needs monitoring on the way should travel in one.`),
    h3("Students moving in or out", `A drop with luggage, bedding and books fits better in an Ertiga or Innova than in a sedan. Label boxes and keep documents in your own bag.`),

    h2("Seeing Lucknow", `If you have a free day, the old city and the newer centre are both rewarding.`),
    h3("Imambaras and Rumi Darwaza", `The Bara Imambara with its maze like passages, the Chota Imambara and the great Rumi gateway sit close together and make a good morning. Dress modestly and check the closing days before going.`),
    h3("The British Residency", `The preserved ruins recall the events of 1857 and are set in quiet lawns. Allow an hour or two.`),
    h3("Hazratganj and Aminabad", `Hazratganj is the elegant central street for strolling and coffee. Aminabad is the crowded traditional market, known for chikankari embroidery. Compare quality before paying, and ask the driver where he can wait.`),
    h3("Parks and riverfront", `The Ambedkar Memorial Park and the Gomti riverfront are open and spacious, pleasant in the evening.`),
    h3("Food", `Lucknow is famous for kebabs, biryani, basket chaat and winter sweets such as makhan malai. Vegetarians have plenty of choice too. Popular old shops can be crowded and hard to reach by car, so walk the last bit.`),

    h2("Going Beyond Lucknow", `The city is a useful base. Ayodhya is a few hours to the east, and Prayagraj and Varanasi are longer drives. See [Delhi to Ayodhya cab](/delhi-to-ayodhya-cab-service), [Delhi to Prayagraj cab](/delhi-to-prayagraj-cab-service) and [Delhi to Varanasi cab](/delhi-to-varanasi-cab-service). If you only need a car within the city after arriving, use our [cab service in Lucknow](/cab-service-in-lucknow) instead.`),

    h2("Which Car to Book", `Think of eight hours in the seat.`),
    h3("Sedan", `Ideal for one to three adults with one bag each. It is quiet and economical.`),
    h3("Ertiga or Carens", `For families of five or six travelling light.`),
    h3("Innova Crysta", `The best choice for elders, business guests and heavy luggage.`),
    h3("Tempo Traveller", `For wedding parties and teams. See [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),

    h2("Pickup and Drop Points", `We start from any address in Delhi NCR and drop at any address in Lucknow that a car can reach.`),
    h3("In Delhi NCR", `Noida and Greater Noida sit almost on the route. Ghaziabad is a short hop. Gurgaon and Faridabad need to cross towards the expressway, so allow more time and expect the fare to reflect the distance.`),
    h3("From the airport", `For IGI Airport pickups, give the flight number and terminal, and allow for baggage. After a long international flight, consider resting before an eight hour drive. Flying home from Riyadh, Jeddah or Dammam? See [Delhi Airport to Punjab and Lucknow taxi fares in riyals](/en-sa/delhi-airport-to-punjab-lucknow-taxi). Visitors may find our page for [NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists) useful.`),
    h3("In Lucknow", `Common drops are Gomti Nagar, Hazratganj, Aliganj, Indira Nagar, Alambagh, Charbagh station and Chaudhary Charan Singh airport. If you must catch a flight from Lucknow, leave Delhi the day before or keep a very generous margin.`),

    h2("Comfort on the Way", `• Stop every two to three hours and stretch.
• Keep water and light food in the cabin.
• Carry a neck cushion and a light layer.
• Ask for the air conditioning you prefer; it is your journey.
• Charge the phone before starting.
• Keep medicines and documents in a hand bag, not the boot.
• Wear a seat belt, in the back seat too.

Children tire of expressways quickly. Plan a real break, not only a fuel stop.`),

    h2("Cab, Train or Flight", `There are fast trains and several daily flights between the two cities. For a single traveller going from one centre to another, they are often quicker and cheaper, and you should compare them.

A car makes sense when three or four share the cost, when there is heavy luggage, when your start or end point is far from a station or airport, when you want to stop on the way, or when the car is needed for several appointments on arrival.`),

    h2("A One Day Lucknow Plan for Visitors", `If you have travelled down for pleasure and have a single full day, keep it compact. Begin at the Bara Imambara soon after it opens, before the sun is strong. The passages involve stairs and uneven floors, so anyone who finds climbing hard can enjoy the courtyard and wait below.

Walk or take a short ride past Rumi Darwaza to the Chota Imambara. By late morning move to the Residency, where the lawns offer shade and quiet. Lunch in the old city or in Hazratganj, then rest for an hour.

The late afternoon is good for chikankari shopping, and the evening for a park or the riverfront before dinner. That is enough. Adding more turns a relaxed day into a race between traffic signals. Check opening days and ticket timings locally, since they can change.`),

    h2("Buying Chikankari Without Regret", `Embroidered kurtas, sarees and dupattas are the usual souvenir. Hand work looks slightly irregular on the reverse side, while machine work is very uniform. Fabric matters as much as stitching, so feel it and ask what it is.

Decide your budget before entering a lane of similar shops. Ask for a bill, confirm the exchange policy and inspect each piece for loose threads and stains before it is packed. A driver can tell you where to get down and where to meet, but choose the shop yourself and be cautious if a stranger offers to take you to one.`),

    h2("Appointments and Courts: Timing Advice", `When something important depends on your arrival, plan backwards. Note the reporting time, subtract an hour for parking and security, then allow the longest realistic drive and not the shortest. In winter add a further cushion for fog, or travel the previous afternoon and sleep in the city.

Keep papers in a flat folder inside the cabin. Change into formal clothes near the destination if you prefer to travel comfortably. If the hearing or meeting may run late, book two days, so that nobody is pressing the driver to leave in the evening.

Tell us the exact gate or building. Large campuses have several entrances and parking is not allowed at all of them.`),

    h2("Travelling with Elderly Parents", `Eight hours is long for older knees and backs. Choose the Crysta, seat them in the middle row and stop every two hours even if they say they are fine. Keep a small cushion, a shawl and medicines beside them.

Ask for meals that suit them and do not wait until everyone is very hungry. Watch for swollen feet, dizziness or unusual silence. A doctor should be consulted beforehand if there is recent surgery or a heart condition. At the destination, confirm that the house or hotel has a lift or a ground floor room.`),

    h2("Travelling with Children", `Children manage better when the day has shape. Tell them where lunch will be and what they will see from the window. Carry familiar snacks, wipes and a change of clothes. Offer a proper stop where they can walk, away from moving vehicles.

Mention child seats when booking if you need one, so that we can say whether it can be arranged or whether you should bring your own. Never let a child stand or lean out on the expressway.`),

    h2("Luggage: What Fits", `Boot space differs more than people expect. A sedan takes two medium suitcases and soft bags comfortably, less if the car carries its own fuel cylinder in the boot, so ask which fuel the car uses when luggage is heavy. An Ertiga with every seat in use has little room behind the last row. A Crysta handles a family's bags far better.

Send a photo of unusual items such as a wheelchair, a musical instrument or a large carton. It is better to change the car at booking time than at the doorstep at five in the morning.`),

    h2("Understanding Your Quote", `A clear quote names the car class, the trip type, the number of days, the pickup and drop, and what is included. It lists tolls, parking, tax and night charges separately. It states the advance and the balance.

Compare two quotes line by line. A lower headline figure may leave out the driver allowance or charge the empty return kilometres differently. Ask plainly and keep the reply in writing.`),

    h2("Your First Hour After Reaching Lucknow", `After eight hours on the road, do not plan anything sharp for the first hour. Check in or greet the family, wash and drink something. Unload every bag and count them before the car leaves on a one way drop.

On a return booking, fix the next day's reporting time and place while everyone is still together. Note where the car will be parked overnight. If you have an evening function, set the departure from your hotel with the city's traffic in mind, which is heaviest around the central markets and crossings.

Look once under the seats and in the door pockets. Spectacles, chargers and earphones are the things most often left behind.`),

    h2("Booking for Someone Else", `Many people arrange this trip for parents, relatives or guests. Send us the traveller's name and number along with yours, say who can change the plan and share the exact drop location. Tell the traveller the car number and driver contact when they arrive on your phone.

Ask them to message you at the lunch stop and on reaching. If payment of the balance is to come from you and not from the passenger, mention it at the time of booking so that there is no confusion at the door.`),

    h2("Why the Route Is Easy but the Ends Are Not", `The expressways in the middle are predictable. The uncertainty sits in the first hour out of the capital and the last half hour into Lucknow. School hours, office hours, a rally, a wedding procession or rain can each change those parts.

So judge your arrival by the ends and not by the middle. If your pickup is deep inside a crowded colony or your drop is across town in Lucknow, allow more. A driver who knows the appointment time can choose a better exit, which is one more reason to share it when you book.`),

    h2("How to Book", `1. Call or WhatsApp **+91-9792-000-555**, or use the search box on this page.
2. Give pickup and drop addresses, date and time.
3. Say one way or return, and the number of days.
4. State passengers and bags.
5. Mention any fixed appointment time.
6. Read the written fare and pay the 15% advance.
7. Check the car number and driver details before departure.`),
    h3("A sample message", `Pickup: sector and city. Drop: area in Lucknow. Date and time. One way or two day return. Three adults, four bags. Car: Innova Crysta. Need to reach by 3 pm.`),
    h3("Cancellation", `Cancellations made 24 hours before pickup are refunded apart from payment gateway charges; later ones carry a fee. See the [terms and conditions](/terms-conditions).`),

    h2("Checks Before You Get In", `• The car number matches the details sent to you.
• Seat belts work at every seat.
• The air conditioning or heater runs properly.
• Luggage is loaded and counted.
• The drop address is confirmed with a map pin.
• You know which tolls and charges are extra.
• Someone at home has the driver's number.

Two minutes at the gate is easier than a problem two hundred kilometres away.`),

    h2("Company and Guest Travel", `Businesses often book this route for staff or visiting guests. Send the traveller's name and number, the billing name and address, and the person who can approve changes. Ask what documents will be provided for your accounts before you confirm. For guests from outside India, include the hotel and flight details so the pickup is smooth.

If several employees travel on different days, share a simple list with dates and times. One clear message prevents a car going to the wrong address.`),

    h2("Seasons on the Lucknow Road", `October, November, February and March are the easiest months. December and January bring cold mornings and fog, especially past Agra, so start after the light improves. April to June is hot; check that the air conditioning is strong and carry extra water. In the monsoon, heavy showers reduce speed and some city roads in both places collect water.

Around Diwali, Holi and the busy wedding dates, cars are booked early and traffic leaving Delhi is heavy. Reserve ahead and leave earlier than usual.`),

    h2("If Plans Change on the Road", `Meetings run late and functions stretch. Tell the driver as soon as you know, and call us if the change adds a day or a long detour, so that the new charge is agreed before it is incurred.

If you feel the driver is tired, ask him to stop. If anyone is unwell, leave the expressway at the next town and find medical help. If you leave something in the car, ring at once with your booking details and a description of the item. A calm message early solves more than an argument at the end of the day.`),

    h2("Planning the Return Leg", `On a two day booking, settle the departure time the previous evening. Leaving Lucknow after breakfast brings you to the Delhi side before dark in normal conditions. A late afternoon departure means arriving near midnight.

If you want to buy sweets or chikankari for home, do it the day before. Keep the parcels dry and upright, and note how many you have. Ask the driver to take the drop list in a sensible order if several people live in different parts of NCR, and tell us about extra drops when booking.`),

    h2("Is the Road Trip Right for You?", `Choose it for company, comfort and control: your own start time, your own halts and nobody else's luggage. Choose the train if you are alone and want to work or sleep on the way. Either is a sensible answer. What matters is that the day is planned around people and not only around the clock.`),
  ],
  faqs: [
    { question: "What is the taxi fare from Delhi to Lucknow?", answer: "A one way sedan is ₹10,143, an Ertiga ₹11,235 and an Innova Crysta ₹13,419, with GST and driver allowance. Toll, parking and entry tax are extra." },
    { question: "How much is a two day return to Lucknow?", answer: "₹14,826 by sedan, ₹18,102 by Ertiga and ₹23,562 by Innova Crysta, excluding toll, parking and entry tax." },
    { question: "What is the distance from Delhi to Lucknow by road?", answer: "About 520 km." },
    { question: "How long does a cab take?", answer: "Usually 7 to 9 hours with a meal break. Fog and city traffic can add time." },
    { question: "Which route is used?", answer: "Mostly the Yamuna Expressway and the Agra to Lucknow Expressway." },
    { question: "Are tolls included?", answer: "No, tolls are extra." },
    { question: "Can I return to Delhi the same day?", answer: "We do not advise it. The round distance is about 1,040 km." },
    { question: "Is one way drop available?", answer: "Yes, from ₹10,143 in a sedan." },
    { question: "Can the cab drop me at Lucknow airport?", answer: "Yes. Keep a generous margin and share your flight time." },
    { question: "Which car is best for a family wedding?", answer: "An Innova Crysta for comfort and luggage, or a Tempo Traveller for a larger party." },
    { question: "Can the car be used for meetings in Lucknow?", answer: "On a return booking the car can wait between agreed appointments. Extra running is charged." },
    { question: "Is pickup available from Gurgaon and Noida?", answer: "Yes, from anywhere in Delhi NCR. The fare can vary with distance." },
    { question: "How much advance is required?", answer: "15% of the fare." },
    { question: "Is night travel available?", answer: "Bookings can be discussed, but we recommend day travel, especially in fog." },
    { question: "Can I add Ayodhya to a Lucknow trip?", answer: "Yes. Ask for it in the quote with the extra day and distance." },
    { question: "How early should I book?", answer: "A few days ahead for ordinary dates, and earlier for festivals and wedding season." },
  ],
}
