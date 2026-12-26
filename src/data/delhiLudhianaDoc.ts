// Delhi → Ludhiana, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiLudhianaDoc: RouteDocContent = {
  destination: "Ludhiana",
  state: "Punjab",
  h1: "Delhi to Ludhiana Taxi for Business and Family",
  tagline: "Factory Visits, Same Day Meetings, Airport Drops and Wedding Travel",
  metaTitle: "Delhi to Ludhiana Cab Service | Taxi Fare from ₹5,928",
  metaDescription: "Delhi to Ludhiana cab: 297 km, 5 to 6 hours. One way sedan ₹5,928, round trip ₹8,738. Business travel, IGI Airport pickup, Innova Crysta, FAQs.",
  metaKeywords: [
    "delhi to ludhiana cab", "delhi to ludhiana taxi", "delhi to ludhiana cab service", "delhi to ludhiana taxi fare", "delhi to ludhiana one way cab",
    "delhi to ludhiana round trip taxi", "delhi to ludhiana distance by road", "delhi to ludhiana travel time", "delhi to ludhiana by car",
    "delhi airport to ludhiana taxi", "delhi to ludhiana innova crysta", "delhi to ludhiana tempo traveller", "delhi ludhiana same day return taxi",
    "corporate cab delhi to ludhiana", "gurgaon to ludhiana cab", "noida to ludhiana taxi", "faridabad to ludhiana cab", "ghaziabad to ludhiana taxi",
    "ludhiana to delhi airport taxi",
  ],
  updated: "2026-12-25",
  distance: "About 297 km",
  travelTime: "5 to 6 hours",
  roads: [
    "Delhi → Sonipat → Panipat → Karnal → Ambala → Sirhind → Khanna → Ludhiana",
    "Delhi → Kurukshetra → Ambala → Rajpura → Mandi Gobindgarh → Khanna → Ludhiana",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹5,928", roundTrip: "₹8,738", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹6,552", roundTrip: "₹10,609", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹7,799", roundTrip: "₹13,728", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Ludhiana cab** travels about **297 km** in **5 to 6 hours**. The **Delhi to Ludhiana taxi fare** is **₹5,928** one way in a sedan and **₹8,738** for a two day round trip, including driver allowance and GST. Toll, parking and Punjab entry charges are extra.

Ludhiana is Punjab's largest industrial city, known for hosiery, woollen garments, bicycles, auto parts and machine tools. Buyers, suppliers and engineers travel here all year, while families come for weddings, studies and hospital visits. This page sets out the price list, road, same day planning, airport transfers, places worth seeing, car choices and how to book.`,
  sections: [
    h2("What Does a Delhi to Ludhiana Taxi Cost?", `• **Road distance:** about 297 km.
• **Travel time:** 5 to 6 hours.
• **Sedan drop:** ₹5,928.
• **Sedan two day return:** ₹8,738.
• **Same day return:** possible with an early start; ask for a quote.
• **Advance:** 15%.
• **Call or WhatsApp:** +91-9792-000-555.`),

    h2("Ludhiana Cab Fare List from Delhi", `Our booking system gave these figures on 25 December 2026. The return rate is for two days with one car and driver. A different pickup point, more stops, waiting days or extra distance change the total, so go by your written confirmation.`),
    { title: "Rates for sedan, Ertiga and Innova Crysta", level: 3, content: "", fareTable: true },
    h3("Which booking type fits your visit?", `Take a one way cab if you will stay several days or return by train. Take the round trip when meetings are spread over two days, or when the car must go from one factory area to another.

Two one way sedan fares would add up to ₹11,856, so the two day return at ₹8,738 is noticeably cheaper.`),
    h3("What is extra?", `• Toll.
• Parking.
• State entry charges.
• Night charges if due.
• Extra kilometres or days.
• Meals and hotel.`),
    h3("Cost per traveller", `On the two day return, four in a sedan pay about ₹2,185 each before tolls. Six in an Ertiga pay about ₹1,768 and six in a Crysta about ₹2,288.`),

    h2("Route from Delhi to Ludhiana", `The drive is almost entirely on NH-44.`),
    h3("Towns on the way", `You leave through Sonipat, Panipat and Karnal, pass Kurukshetra and Ambala, enter Punjab and continue by Rajpura, Sirhind, Mandi Gobindgarh and Khanna into Ludhiana.`),
    h3("Breaks", `Murthal and Karnal are the usual halts. On a business day one short stop keeps the schedule intact; families often prefer two.`),
    h3("Traffic to expect", `Outer Delhi in peak hours and Ludhiana's own flyovers and markets are the slow parts. Allow extra time if your address is deep inside an industrial area.`),
    h3("Departure time", `Leave by 5 or 6 am to reach before noon. Winter fog can delay the morning considerably, so build in a margin for timed meetings.`),

    h2("Is a Same Day Delhi to Ludhiana Return Practical?", `It can be. The round distance is about 600 km, or ten to twelve hours of driving. With a 5 am start you may have four or five working hours in the city and be back at night.

It suits one meeting or a single inspection. With several appointments, or in the fog season, stay overnight. Tell us the plan truthfully so that the driver's hours stay safe.`),

    h2("Business and Factory Visits", `Much of the traffic on this road is work related.`),
    h3("Planning your appointments", `Group meetings by area. Focal Point, the industrial areas and the old city markets are apart from one another, and crossing the city takes time. Send addresses in the order you plan to visit.`),
    h3("Carrying samples", `Garment rolls, cycle parts and tool samples need boot space. Say what you will bring back. A larger car is worthwhile when samples travel with three or four people.`),
    h3("Foreign buyers", `Visitors from overseas can be met at IGI Airport and driven to the city. Read about [cabs for NRIs and international travellers](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),
    h3("Accounts and billing", `Companies should ask before confirming which documents they will receive and share the billing name and contact of the person approving changes.`),

    h2("Delhi Airport to Ludhiana Transfer", `Send your flight number, terminal, passenger count and bags. The driver shares a meeting point after you land. A direct car avoids a transfer to the city station. For a late night arrival you may rest near the airport and set out at dawn, especially in winter.

For the return to the airport, keep a wide margin, since traffic into the capital varies from day to day.`),

    h2("Wedding and Family Travel", `Winter weddings bring many guests. One coordinator should share names, pickup points and the venue. Ludhiana's banquet venues are often on the city's edges, so give the exact location. For groups, see [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi). Gift boxes and outfits take space, so count them.`),

    h2("Things to See in and Around Ludhiana", `If work leaves you a few hours, try these.`),
    h3("Punjab Agricultural University campus", `Green grounds and a museum of rural life, a calm break from the busy city. Check opening days.`),
    h3("Lodhi Fort", `The old fort remains near the river side of the city recall the period that gave the city its name.`),
    h3("Maharaja Ranjit Singh War Museum", `A museum on the Jalandhar road side with displays on the armed forces.`),
    h3("Gurdwaras and temples", `Gurdwara Alamgir Sahib near the city and Fatehgarh Sahib on the Delhi side are much visited. Cover your head and dress modestly.`),
    h3("Markets", `Chaura Bazaar is the old trading heart. Woollens are a popular buy in season; check factory outlets for range and compare quality.`),

    h2("Food Along the Way and in the City", `Parathas at Murthal, lassi on the highway and rich Punjabi food in Ludhiana are part of the trip. Before a long return, eat moderately. Vegetarian travellers will find plenty of choice.`),

    h2("Onward to Jalandhar, Amritsar and the Hills", `Ludhiana links easily with other places.`),
    h3("Punjab", `Continue to [Jalandhar](/delhi-to-jalandhar-cab-service) or [Amritsar](/delhi-to-amritsar-cab-service), or plan a [Chandigarh](/delhi-to-chandigarh-cab) stop. All routes are on [Punjab taxi service from Delhi](/taxi/punjab-taxi-service-from-delhi).`),
    h3("Himachal and Jammu", `Hill and pilgrimage trips include [Dharamshala](/delhi-to-dharamshala-cab-service), [Dalhousie](/delhi-to-dalhousie-cab-service), [Katra](/delhi-to-katra-cab-service) and [Jammu](/delhi-to-jammu-cab-service).`),

    h2("Choosing a Car for Ludhiana", `• **Sedan:** solo executives, couples and up to three.
• **Ertiga or Carens:** small teams or families with light bags.
• **Innova Crysta:** senior managers, overseas guests, elders and heavy luggage.
• **Tempo Traveller:** exhibition teams and wedding groups.`),

    h2("Pickup Areas in Delhi NCR", `We collect from homes, offices, hotels, stations and IGI Airport in Delhi, Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad. North Delhi is closest to the highway. Pickups elsewhere add time and may affect the fare. A map pin avoids confusion.`),

    h2("Cab or Train to Ludhiana?", `Fast trains connect the two cities well, and a single traveller going to one address near the station will often save money by rail. A cab is better for several addresses, a team sharing the cost, samples and luggage, odd hours and door to door comfort.`),

    h2("A Sample One Day Schedule for a Buyer", `Here is how a single working day can run when it is planned well. Leave Delhi at 5 am, take a short breakfast halt near Panipat or Karnal and reach the edge of Ludhiana before 11.

Hold the first meeting at the unit furthest from the highway, then work back. Keep lunch short, ideally at or near a supplier. Finish the last visit by half past three and leave immediately, with tea at a dhaba once you are clear of city traffic.

You should be in the capital late in the evening. If any appointment is uncertain, or the weather looks poor, book a room instead. A rushed deal and a tired drive help nobody.`),

    h2("A Two Day Sourcing Trip", `With two days you can compare properly. On the first, visit fabric and yarn suppliers or parts makers in one cluster and note prices. In the evening review samples at the hotel.

On the second morning return to the best two, settle quantities and collect pieces to carry. After an early lunch, start home. Sharing the cluster plan with the driver lets them suggest a sensible order and warn you about crowded stretches.`),

    h2("Buying Woollens in Season", `From early autumn, traders and families visit for sweaters, shawls and jackets. Wholesale markets sell in quantity, while outlets suit personal shopping. Ask about minimum order, sizes, exchange terms and fibre content before paying.

Bulky bundles fill a boot quickly. If you expect to carry stock, tell us beforehand, and check whether goods bought for resale need invoices and transport documents.`),

    h2("Bicycles, Parts and Machine Tools", `Engineers and dealers travel to inspect parts, machines and finished goods. Carry safety shoes if you will walk a shop floor, and ask the unit about visitor timing.

Heavy items should go by goods transport, not in a passenger car. Small gauges and samples are fine when packed so that they cannot slide or injure anyone.`),

    h2("Visiting Family Around the District", `Many journeys end not in the city centre but in Jagraon, Khanna, Samrala, Raikot, Doraha or a village off the highway. Give the village, a nearby gurdwara or school and a live location. Distances beyond the city can change the fare.

If you will be going from house to house, book the car for the day so that waiting and extra running are agreed in advance.`),

    h2("What to Tell Us for an Accurate Quote", `The more precise the request, the steadier the price. Send the pickup point, travel date and hour, whether you return and when, the number of passengers, the size of the bags and every address in Ludhiana.

Add anything unusual, such as samples, a wheelchair, a child seat or a late airport drop. We will tell you frankly what can be arranged.`),

    h2("Good Habits on a Work Journey", `Charge devices overnight, keep printed copies of key papers and carry water. Put laptops and cash bags where you can see them, and never leave them in a parked car at a halt.

Agree with the driver where the car will wait at each unit. Save both numbers, and message if a meeting overruns. Small courtesies keep a long day calm.`),

    h2("Why Companies Prefer a Booked Car", `A booked vehicle gives a fixed pickup, one point of contact and a clear written fare. Guests are not left looking for transport outside an industrial estate after dark, and a team can talk on the way.

For regular travel, tell us your pattern. We can quote each journey in advance so that the approver knows the cost before anyone sets out.`),

    h2("Seniors and Children", `Choose a car that is easy to enter and allow two halts. Keep medicines, a shawl and snacks in the cabin. Children should sit at the back with belts on. Ask for a child seat at booking time, and we will say whether one is available.

For elders travelling alone, share a relative's number at both ends and ask them to call when they set out and arrive.`),

    h2("If Plans Change on the Day", `Meetings move and orders take longer than expected. Tell the driver straight away and call our booking number if you need an extra night or a detour. We will confirm whether the car is free and what it will cost before you decide.

If the vehicle has a problem on the road, wait in a safe place away from traffic and call us.`),

    h2("Reaching Ludhiana from Gurugram and Noida", `Travellers from the southern and eastern sides of the capital region should remember that the first leg is across the city. From Gurugram, an expressway loop can help skirt the centre depending on traffic. From Noida and Ghaziabad, the peripheral roads are often used to join the highway further north.

Your driver chooses according to the hour. Starting before the office rush makes the biggest difference.`),

    h2("Is the Fare Worth It for One Person?", `For a solo trip to one address, the train is usually cheaper, and we would rather say so. The car earns its price when there are two or more travellers, several stops, goods to carry or a timetable the railway does not suit.`),

    h2("Checking the Car Before You Set Out", `Match the number plate with your confirmation, confirm the drop address and see that the air conditioning or heater works. Count bags as they go in. Ask the driver roughly when the first halt will be. Two minutes at the door prevents trouble on the highway.`),

    h2("After You Arrive", `Note the time for the return, or settle the balance if it was a drop. Look once more inside the car and boot. If something is left behind, call us quickly with the car number and a description, and we will ask the driver to check.`),

    h2("Engineers on Service Visits", `Technicians often travel to repair or commission machines and cannot say exactly when the job will end. Book for two days when the fault is uncertain, or agree in advance how an extra night will be charged.

Tool boxes are heavy and sometimes sharp, so place them securely in the boot. Share the factory contact person with the driver, since large units can have several gates and entry may need a pass.`),

    h2("Planning Around Sundays and Holidays", `Many units and wholesale markets keep a weekly closing day, and it is not the same everywhere. Confirm with each supplier before fixing your date. Around Diwali, Lohri and major Gurpurabs, people are busy with family and roads can be crowded.

A quick round of calls the previous week saves a wasted journey of several hundred kilometres.`),

    h2("Making the Drive Comfortable", `Wear loose clothes, keep a small pillow for the return and ask for the music or temperature you prefer. Drink water steadily instead of all at once, and step out for a few minutes at each halt.

Passengers prone to motion sickness should sit in front and avoid reading for long. Tell the driver if you need to stop, without waiting for the next town.`),

    h2("A Final Checklist for the Night Before", `Confirm the pickup hour, save the driver's number, gather visiting cards, order copies and identity papers in one folder and check the weather. Pack chargers and medicines. Send the address list once more in the order you want to travel, so that the day starts without discussion at the door.`),

    h2("Visiting for a Single Family Occasion", `Some trips last only a few hours: a blessing for a newborn, a condolence visit or a short function. For these, a same day return saves a hotel night but makes a long day. Choose an early start, fix a firm departure time with your hosts and let elders rest in the car on the way back. If anyone is frail, stay overnight and travel home in daylight.`),

    h2("Why Share the Exact Address Early", `Ludhiana has spread quickly, and many localities have similar names. A complete address with pin code, a landmark and a map location lets the driver plan the right exit from the highway, which can save a good half hour of turning back through busy roads at the end of a long drive.`),

    h2("How to Book a Delhi to Ludhiana Cab", `1. Call or WhatsApp **+91-9792-000-555**, or search on this page.
2. Give pickup address, date and time.
3. State passengers, bags and samples.
4. List every stop in Ludhiana.
5. Read the written fare and pay the 15% advance.
6. Note the car number and driver contact.`),
    h3("Cancellation", `Cancellations 24 hours before pickup are refunded apart from payment gateway charges; later ones carry a fee. See the [terms and conditions](/terms-conditions).`),

    h2("Working While You Travel", `A private car gives five quiet hours that a crowded journey does not. Passengers often review files, take calls or simply rest before a meeting. Carry a power bank and download large documents before leaving, as signal can dip.

If a call is confidential, remember the driver can hear it. Ask for music off when you need to concentrate, and for a halt when you need to step out.`),

    h2("Exhibitions and Trade Fairs", `Teams heading to a fair or a sourcing event should share the venue, entry times and material they are carrying. Banners and display stands may not fit a sedan.

Agree whether the car waits at the venue or returns at a fixed hour. Parking at busy events can be a walk away, so set a meeting point.`),

    h2("Hospital and Study Visits", `Ludhiana has well known hospitals and colleges. For a patient, choose an easy to enter car, carry reports in the cabin and plan gentle halts. A taxi is not an ambulance, so anyone needing monitoring or lying flat needs a medical vehicle.

Parents visiting students should note reporting times and hostel rules before travelling.`),

    h2("The Return to Delhi", `Fix a departure time that suits your last appointment and tell the driver by lunch. Leaving by 3 pm usually brings you in during the evening; a later start means a night arrival.

Check the boot for samples and the seats for phones and files. Do not plan an important flight immediately after the drive.`),

    h2("Fog and Winter Planning", `In late December and January the highway can be blanketed in fog. Vehicles slow down sharply. Shift fixed meetings to late morning or travel the previous day, and never press the driver to make up lost time.`),

    h2("Summer and Monsoon", `From April to June carry water and ask for the car to be cooled before boarding. In the rains, some city roads collect water, so keep extra time for the last few kilometres and check the venue approach with your host.`),

    h2("Questions to Ask Before Confirming", `• Is this a one way, same day or two day fare?
• Is driver allowance included?
• How is waiting treated between meetings?
• Which charges are extra?
• Will my samples fit?
• When is the balance due?

Written replies keep business travel predictable.`),

    h2("Booking for Staff and Clients", `When an assistant books, give the traveller's number, the approver's name and the order of addresses. Ask the traveller to confirm arrival and departure by message. A car ready ten minutes early is a small courtesy that guests notice.`),

    h2("Mistakes to Avoid", `• Fitting too many meetings into a same day trip.
• Leaving industrial addresses vague.
• Forgetting to mention samples.
• Ignoring fog forecasts.
• Assuming toll is included.

Each is easy to prevent at the time of booking.`),

    h2("Is Ludhiana Worth a Night's Stay?", `If you have more than one appointment, yes. A night lets you meet calmly, eat well and start home rested. Choose a hotel near your main area of work, confirm parking and share the address so the driver can plan the morning.`),

    h2("What Will You See on the Drive?", `Leaving the capital, the road passes warehouses and new townships. Around Panipat you see textile units, around Karnal rice mills and paddy fields, and at Ambala a busy junction of routes to the hills.

After Sirhind the steel town of Mandi Gobindgarh announces itself with rolling mills, and Khanna is known for its large grain market. By then you are on the edge of Ludhiana's industrial belt. For a visitor who has never travelled this way, the hours explain a lot about how north India makes and grows things.`),
  ],
  faqs: [
    { question: "What is the taxi fare from Delhi to Ludhiana?", answer: "A one way sedan is ₹5,928, an Ertiga ₹6,552 and an Innova Crysta ₹7,799, including GST and driver allowance. Toll, parking and entry charges are extra." },
    { question: "How much is a two day round trip?", answer: "₹8,738 by sedan, ₹10,609 by Ertiga and ₹13,728 by Innova Crysta, excluding toll, parking and entry charges." },
    { question: "How far is Ludhiana from Delhi by road?", answer: "About 297 km." },
    { question: "How long does the drive take?", answer: "Usually 5 to 6 hours." },
    { question: "Can I return the same day?", answer: "Yes with an early start, for one short commitment. Ask for a same day quote." },
    { question: "Do you pick up from IGI Airport?", answer: "Yes, with your flight number and terminal." },
    { question: "Can the car visit several factories?", answer: "Yes. Send the addresses while booking so that distance and time are included." },
    { question: "Which car suits business guests?", answer: "An Innova Crysta, or a sedan for one or two people." },
    { question: "Is one way booking available?", answer: "Yes, from ₹5,928 in a sedan." },
    { question: "Is toll included?", answer: "No." },
    { question: "How much advance is needed?", answer: "15% of the fare." },
    { question: "Can I book from Gurgaon or Noida?", answer: "Yes, from anywhere in Delhi NCR." },
    { question: "Can we continue to Amritsar?", answer: "Yes. Ask for a revised fare and extra time." },
    { question: "Is night travel available?", answer: "Yes, though winter fog may make a daytime start wiser." },
    { question: "What should I send to book?", answer: "Pickup address, date, time, passengers, bags and the Ludhiana addresses." },
    { question: "Do you have larger vehicles for teams?", answer: "A Tempo Traveller can be arranged on request." },
  ],
}
