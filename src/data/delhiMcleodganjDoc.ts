// Delhi → McLeodganj for 2027: fresh copy focused on the upper town, deliberately unlike the Dharamshala page. Fares come from the generated table.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiMcleodganjDoc(base: RouteDocContent): RouteDocContent {
  const t = base.fareTable
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => t.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "Little Lhasa Awaits: Ride Up to McLeodganj from the Capital",
    tagline: "Private Car to the Tibetan Hill Town above Dharamshala",
    distance: "480–500 km",
    travelTime: "9–11 hours",
    metaTitle: "Delhi to McLeodganj Taxi Price 2027 | From ₹7,500",
    metaDescription: "Delhi to McLeodganj taxi from ₹7,500 one way: 480–500 km, 9–11 hours. Car list, price and per km rate list, parking tips and route map for 2027.",
    metaKeywords: [
      "delhi to mcleodganj cab", "delhi to mcleodganj taxi", "delhi to mcleodganj taxi price", "delhi to mcleodganj cab fare",
      "delhi to mcleodganj by road", "delhi to mcleodganj distance by car", "delhi to mcleodganj one way cab", "delhi to mcleodganj round trip taxi",
      "delhi airport to mcleodganj taxi", "gurgaon to mcleodganj cab", "noida to mcleodganj taxi", "delhi to dharamkot taxi",
      "delhi to bhagsu cab", "delhi to triund trip by car", "mcleodganj weekend trip from delhi", "delhi to mcleodganj cab 2027",
    ],
    updated: "2026-12-24",
    intro: `Prayer flags over narrow lanes, the smell of thukpa from a tiny kitchen and monks in maroon robes on their morning round: McLeodganj feels unlike any other hill town within a day's drive of Delhi. A **Delhi to McLeodganj taxi** saves you the change of bus and the uphill scramble with luggage at the end of a night's travel.

Expect roughly **480–500 km** and **9 to 11 hours**. **Go India Cab** arranges hatchbacks, sedans, Ertiga and Innova cars for one way and return journeys. This guide concentrates on the upper town itself: where a car can and cannot go, what each vehicle costs, how to spend your days and what to settle before you book.`,
    sections: [
      h2("McLeodganj Quick Facts Before You Book", `• **Distance by road:** 480–500 km from Delhi.
• **Usual driving time:** 9–11 hours.
• **Height above the lower town:** a steep climb of several hundred metres.
• **Cheapest one way figure:** hatchback, ${t[0]?.oneWay}.
• **Comfortable trip length:** three days at the least.
• **Phone for booking:** +91-9792-000-555.`),
      h2("Which Way Does the Taxi Go?", `The common line runs from Delhi through Murthal, Karnal, Ambala and Ludhiana to Pathankot, then east into the Kangra hills and up through Dharamshala. Another option turns at Chandigarh and climbs by way of Una. Your driver weighs roadworks, weather and traffic on the morning of travel.

For most of the day you are on wide highway with fuel stations and eating places at short intervals. The character changes only in the last few hours, when the road bends through small towns and terraced fields and the snow ridge appears ahead.`),
      h3("The final climb", `From Dharamshala two roads lead up. The shorter one is very steep and tight, the longer one passes through the cantonment side and is gentler. Local rules on one way traffic change in busy months, so the car may be sent one way up and another way down. Allow half an hour or more for this last piece on a summer weekend.`),
      h2("Delhi to McLeodganj Price List", `The table gives indicative ranges by class of vehicle. Where in the range you land depends on travel dates, pickup area, the number of halt days and local sightseeing.`),
      { title: "McLeodganj Fare Table", level: 3, content: "", fareTable: true },
      h3("Rate list at a glance", `${list((r) => `**${r.carType}** (${r.capacity}): one way ${r.oneWay}; both ways ${r.roundTrip}; added distance ${r.extraKm}.`)}

The added distance rate applies when you go beyond what was quoted, for instance an outing to Palampur or Kangra that was not discussed in advance.`),
      h3("What is inside the price and what is not", `Fuel, the basic hire of the car and the driver's allowance are covered as listed on your quote. Toll, state entry tax, parking and night running between about 10 pm and 6 am are usually charged on top, along with GST where it applies. Parking deserves special mention here, because spaces near the main square are scarce and paid. Ask for each item to be written down.`),
      h2("Choosing a Car for Steep and Narrow Lanes", `Size helps on the highway and hinders in the upper town. Match the vehicle to both halves of the journey.`),
      h3("Hatchback", `Easy to turn in tight spots and kindest on the budget. Best for two people with rucksacks. Long hours in a small seat are tiring, and boot space is slim.`),
      h3("Sedan", `A calm highway car with a proper boot. Two or three adults ride well in it. Long and low, it needs a careful driver on the sharp turns above Dharamshala.`),
      h3("Ertiga", `A sensible middle path for four or five travellers. The higher seating gives better views and the third row folds for luggage.`),
      h3("Innova", `The most restful option for older passengers and for anyone with a bad back. Strong on gradients and roomy for winter jackets and bags. On the tightest lanes it may stop short of the door.`),
      h2("Where the Car Stops and Where You Walk", `This is the detail most first time visitors miss. McLeodganj grew as a walking town. Jogiwara Road and Temple Road are narrow, vehicle entry is restricted at times and many guest houses sit down flights of steps.

Before you pay for a room, ask the host for the nearest point a car can reach, the walk from there and whether a porter is available. Share that answer and a map pin with us. A drop at the right corner can spare you fifteen minutes of dragging a suitcase uphill in the rain.`),
      h3("Parking during a stay", `On a return booking the vehicle waits at a paid lot, often a little below the centre. Plan outings the evening before and give the driver an hour's notice so the car can be brought up without haste.`),
      h2("The Tibetan Heart of the Town", `The **Tsuglagkhang** complex is the reason many people make the journey. It holds the main temple, a museum on Tibetan history and a walking path around the hill where the devout turn prayer wheels. Visit early, carry an identity document and leave large bags behind. Rules on phones and cameras are stricter during public teachings.

**Namgyal Monastery** within the complex is where young monks debate with loud claps, often in the afternoon. Watch quietly from the side. If His Holiness the Dalai Lama is giving teachings, the town fills quickly, so check the official schedule before fixing dates.`),
      h2("Walks Starting from the Square", `**To Bhagsu** is a gentle stroll to an old temple and on to the waterfall, fuller after rain.

**To Dharamkot** climbs through trees to a quieter village liked by long stay travellers.

**To Naddi** takes longer on foot and can also be done by car, with a wide view of the Dhauladhar at sunset.

**To Triund** is a proper trek of several hours from near Galu Devi. Start in the morning, check the forest rules on camping and turn back if cloud closes in.`),
      h2("Cafés, Kitchens and Markets", `Breakfast here tends to be long and lazy: fresh bread, porridge, strong coffee. For lunch try thenthuk, a hand pulled noodle soup, or a plate of steamed momos. Small co-operative shops sell incense, hand knitted socks and painted scrolls. Buying from workshops run by the community helps local families, and a fair price asked politely usually needs no hard bargaining.

Many places close one day a week or take a break in deep winter, so keep a second choice in mind.`),
      h2("Courses, Retreats and Long Stays", `People come for cooking classes, yoga, meditation and language study that run from a morning to several weeks. Admissions, fees and silence rules belong to each centre, so write to them first and book the cab around the confirmed date.

For a long stay, a single drop is the practical choice. When you are ready to leave, message us a few days ahead with your pickup point. Carry enough of any regular medicine for the whole period and keep some cash, since machines can run dry on holidays.`),
      h2("A Weekend from Delhi: Is It Enough?", `Two nights is tight but possible. Leave before dawn on Friday, reach by late afternoon and walk the market. Give Saturday to the temple complex, Bhagsu and a long dinner. Start home early on Sunday.

You will spend about as many waking hours in the car as in the town. If you can, add a third night. That single extra day allows Triund or Naddi without rushing.`),
      h2("A Four Day Plan That Leaves Room to Breathe", `• **Day one:** drive up and rest.
• **Day two:** temple complex in the morning, lanes and shops after lunch.
• **Day three:** Dharamkot and Bhagsu on foot, sunset at Naddi.
• **Day four:** return, leaving soon after breakfast or earlier.

For the lower town, the cricket ground and the Kangra side, see our [Delhi to Dharamshala cab](/delhi-to-dharamshala-cab-service) guide rather than cramming everything into one short visit.`),
      h2("Going On to Dalhousie or Amritsar", `Travellers with a week often add a second stop. [Dalhousie](/delhi-to-dalhousie-cab-service) offers old bungalows and pine walks. [Amritsar](/delhi-to-amritsar-cab-service) sits conveniently on the way home through Pathankot and gives a very different day, with the Golden Temple and a famous food trail. Ask for one combined quote so the car and driver stay with you throughout.`),
      h2("Weather Through the Year", `**Spring and early summer** are bright and mild, and also the most crowded.

**The monsoon** is heavy in this corner of Himachal. Clouds sit in the lanes for days, leeches appear on trails and slides can delay the road.

**Autumn** brings the sharpest mountain views and comfortable walking.

**Winter** is cold, with occasional snow. Old rooms can be freezing, so confirm heating and hot water.`),
      h2("Packing for the Upper Town", `Shoes with grip come first, because you will walk on wet slopes and stone steps. Carry a compact umbrella in the rainy months, a warm jacket from autumn, a refillable bottle and a torch for unlit paths. A small daypack is more useful than a second suitcase. Modest clothing avoids awkwardness at religious places.`),
      h2("Responsible Travel in a Small Hill Town", `Water is precious and waste is hard to carry away from the hills. Refill bottles at filter stations, keep wrappers until you find a bin and skip honking in the lanes. Ask before photographing people, especially monks and elders. Do not feed monkeys; they grow bold and may snatch food or spectacles.`),
      h2("Airport, Station and NCR Pickups", `The car can meet you at IGI Airport, at any of the main Delhi stations or at your door in Noida, Gurugram, Ghaziabad or Faridabad. Send the flight or train number so delays are noticed. If you land late at night, discuss whether to leave at once or at first light; the second is easier on everyone and avoids reaching the hills in the dark.`),
      h2("Who Takes This Ride and What They Should Plan", `**Couples** usually want a quiet room with a view and a short walk to dinner. Choose a stay just outside the centre and ask whether the lane is lit at night.

**Families with children** do better near the square, where food and a chemist are close. Plan one outing a day and leave the afternoon free.

**Solo travellers** often come for a course or a retreat. Send your live location to someone at home during the drive and keep the driver's number saved.

**Friends heading for a trek** should carry one rucksack each, keep the evening before Triund light and book a car with enough space for gear.`),
      h2("Visitors from Abroad and NRI Guests", `A large share of the people walking these streets have flown in from other countries. If you are one of them, keep your passport and visa within reach, because hotels record these details at check in. Ask your family or host in India to share a local contact number for the booking.

International flights often reach Delhi at night. Sleeping near the airport and starting after sunrise is gentler than climbing into a car straight from a long flight. Carry some rupees for tolls, tips and tea halts, and tell us if anyone needs the driver to speak simple English so it can be requested.`),
      h2("Where to Halt on the Way Up", `Murthal is the classic breakfast stop, an easy first pause if you leave early. Karnal and Kurukshetra have plenty of clean places for tea. After Ambala, choose dhabas where families and truck drivers both stop, a fair sign of fresh food.

Beyond Pathankot the choice thins and the road narrows, so eat before the hills if anyone is prone to sickness. A light meal and a short walk help more than a heavy lunch. Ask the driver to pause when the view opens towards the snow ridge; it is a fine moment to stretch.`),
      h2("Money, Network and Power", `Phone payments work in most shops near the centre, yet small stalls and porters often prefer cash. Draw some in Dharamshala or earlier. Mobile signal is usually fine in the town and patchy on trails and in thick walled rooms.

Power cuts happen during storms and snow. A charged power bank, a torch and a downloaded map are cheap insurance. If you must join video meetings, ask your stay about backup before you confirm.`),
      h2("Health on the Hill", `The height here is modest, so altitude illness is not the usual worry. Tired knees, wet feet, stomach upsets and chills are. Drink treated or filtered water, warm up after rain and pace yourself on steps. Anyone with heart or breathing trouble should ask a doctor before planning long climbs. Carry your own basic medicines, since a particular brand may not be on the local shelf.`),
      h2("Festivals, Teachings and Busy Dates", `Tibetan New Year, usually in February or March, brings prayers and quiet closures in some shops. The birthday of the Dalai Lama on 6 July draws celebrations despite the rain. Public teachings are announced on the official website and can fill every room for days.

Indian long weekends add their own crowd, with cars queuing below the town. If your dates fall on any of these, reserve the room first, then the vehicle, and plan to arrive before the afternoon rush.`),
      h2("Small Errors That Spoil a Good Trip", `Booking a room without asking about steps is the most common. Others include arriving in sandals during the monsoon, planning Triund on the morning after an overnight drive, leaving the return to the last possible hour and assuming every café takes cards.

Another is squeezing Dalhousie, Amritsar and McLeodganj into three days. The map makes them look close, but hill roads are slow. Pick two places and enjoy them.`),
      h2("Comparing Road, Rail and Air", `A night train to Pathankot followed by a hill taxi is one way; it needs a confirmed berth and an early change with luggage. A flight to Kangra airport at Gaggal is fastest, though seats are limited and bad weather can cancel it. A direct car from Delhi takes the whole journey in one seat, with halts when you want them.

For one person on a tight budget, bus or rail may win. For three or four people with bags, a private car divided between them is often good value and far less effort.`),
      h2("Questions to Put to Your Host", `Where does the car stop? How many steps to the room? Is there a heater, and is it charged extra? When is hot water available? Is dinner served? Is there a lift for older guests, or a room on the road level?

Five minutes on the phone settles these. Share the answers with us so the driver reaches the right spot first time and nobody is left calling from a dark lane with three suitcases.`),
      h2("Checking the Car Before You Set Off", `When the vehicle arrives, take two minutes at the kerb. Match the number plate with the message you received. See that the tyres look sound, the wipers and air conditioner work and there is a spare wheel. In winter, ask about the heater.

Agree on music, window and smoking preferences early, and tell the driver if anyone needs frequent breaks. Note the odometer reading with the driver, which settles any later doubt about distance. A friendly start makes a long day pleasanter for everyone, and a driver who knows your plan can suggest better halts.`),
      h2("Reserving Your McLeodganj Ride", `1. Tell us the date and where to collect you.
2. Send the name and map pin of your stay.
3. State the group size and number of bags.
4. Decide between a drop and a return.
5. Check the written price and the items left out.
6. Note the driver's details when they arrive.

Reach us on **+91-9792-000-555** or through the form. Teaching weeks, summer weekends and the New Year period fill early.`),
      h2("Night Departures and Early Arrivals", `Leaving Delhi late in the evening is popular because it saves a day of leave. It also means reaching the hill foot while shops are shut and guest rooms still occupied. If you choose it, ask your host about early check in or a place to leave bags, tell us the night running charge will apply and expect the driver to stop for tea and rest.

Daylight travel costs one day but lets you see the fields change to forest and arrive with time for a first walk. Families with children generally find it the calmer choice.`),
      h2("Coming Down the Hill", `Agree the leaving time the previous night, since the car needs to come up from the parking lot. An early start beats the queue in the lanes and reaches the Punjab plains before the afternoon heat. Keep passports or identity cards handy, check the drawers of your room and carry water for the road. If a flight follows, leave a full day in hand during the rains.`),
    ],
    faqs: [
      { question: "What is the price of a taxi from Delhi to McLeodganj?", answer: `It starts at ${t[0]?.oneWay} one way in a hatchback, and a sedan is ${t[1]?.oneWay}. Return journeys start from ${t[0]?.roundTrip}.` },
      { question: "What is the driving distance to McLeodganj from Delhi?", answer: "McLeodganj is about 480 to 500 km from Delhi by car. The usual road goes through Karnal, Ambala, Ludhiana and Pathankot." },
      { question: "How long is the drive to McLeodganj?", answer: "The drive is about 9 to 11 hours. The last climb above Dharamshala is slow on busy days." },
      { question: "Can a taxi go right up to my hotel?", answer: "Not always. Several lanes restrict vehicles and some stays are reached only by steps, so confirm the nearest drop point with your host." },
      { question: "Which vehicle should a family choose?", answer: "An Innova gives the most comfort, and an Ertiga suits four or five people on a tighter budget." },
      { question: "Is a drop only booking available?", answer: "Yes, you can book a one way ride. It suits long stays, courses and retreats." },
      { question: "Are toll and parking part of the fare?", answer: "Usually they are not. Toll, entry tax and parking are paid as actual unless your quote says otherwise." },
      { question: "Is there a night charge?", answer: "Night running between about 10 pm and 6 am may carry an extra charge. Ask for it to be shown in the quote." },
      { question: "Is a two or three night McLeodganj trip better?", answer: "Three nights is comfortable. Two nights works for the temple complex and Bhagsu but leaves little spare time." },
      { question: "Will we see snowfall in McLeodganj?", answer: "Snow is most likely from late December to February, though it does not fall every week or every year." },
      { question: "Can the cab take us to Dharamkot?", answer: "A car can usually go part or all of the way depending on local rules that day. The rest is a short walk." },
      { question: "Can I be picked up from Delhi Airport?", answer: "Yes, airport pickup is arranged against your landing time. Share the flight number when you book." },
      { question: "Is McLeodganj different from Dharamshala?", answer: "Yes. McLeodganj is the upper town with monasteries and cafés, while Dharamshala below has the offices, main bazaar and cricket stadium." },
      { question: "Can we keep the same car for local sightseeing?", answer: "Yes, on a return booking the car can take you to places agreed in the quote. Lanes in the centre are still best covered on foot." },
      { question: "Is McLeodganj suitable for elderly travellers?", answer: "Yes with planning. Pick a stay with road access and few steps, and travel by day with regular breaks." },
      { question: "How should the driver be paid?", answer: "Payment terms are stated at booking. Keep the written quote and ask for a receipt for any amount paid on the road." },
      { question: "What should we wear for the temple complex?", answer: "Wear modest clothes that cover shoulders and knees, with shoes that are easy to remove. Carry an identity document and keep your voice low during prayers." },
      { question: "Can we combine McLeodganj with Amritsar?", answer: "Yes, Amritsar fits well on the way home through Pathankot. Add at least one extra day and ask for a combined quote." },
      { question: "How early should the McLeodganj cab be booked?", answer: "A week ahead is enough for quiet dates. Book earlier for teachings, summer weekends and year end." },
    ],
  }
}
