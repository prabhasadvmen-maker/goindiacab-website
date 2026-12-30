// Delhi → Manali for 2027: keeps the hand-written sections, updates the drive time for the Kiratpur four-lane,
// turns headings into search questions and adds more.
import type { RouteDocContent } from "@/src/types"

const RENAME: Record<string, string> = {
  "Delhi to Manali Distance, Route and Travel Time": "How Far Is Manali from Delhi by Road?",
  "Delhi to Manali Taxi Fare": "Delhi to Manali Taxi Fare 2027: One Way and Round Trip",
  "Which Car Is Best for Delhi to Manali?": "Which Cab Is Best for Delhi to Manali?",
  "Best Time to Visit Manali": "What Is the Best Time to Visit Manali in 2027?",
  "Places to Visit in and Around Manali": "Manali Sightseeing by Taxi: Places to Visit",
  "Suggested 5-Day Delhi–Manali Itinerary": "Delhi to Manali 5 Day Tour Itinerary by Cab",
  "Travel Tips for the Delhi–Manali Road Trip": "Delhi to Manali Road Trip Tips",
  "Cab, Volvo Bus or Self-Drive to Manali?": "Delhi to Manali Cab vs Volvo Bus vs Self Drive",
  "Road Conditions on the Way to Manali": "Delhi to Manali Road Condition in 2027",
  "Group Travel to Manali by Tempo Traveller": "Delhi to Manali Tempo Traveller for Groups",
}

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const newTime = (t: string) => t.replace(/11–13 hours/g, "10–12 hours").replace(/11 to 13 hours/g, "10 to 12 hours")

export function delhiManaliDoc(base: RouteDocContent): RouteDocContent {
  return {
    ...base,
    h1: "Delhi to Manali Cab: Fare, Route & Booking",
    heroImage: { src: "/tour-photos/manali-snow-valley-with-visitors-and-mountains.jpg", alt: "Visitors playing in a snow-covered valley near Manali with mountains behind", position: "40% 50%" },
    metaTitle: "Delhi to Manali Cab & Taxi 2027 | One Way from ₹6,500",
    metaDescription: "Delhi to Manali taxi: 530–540 km, 10–12 hours via Kiratpur four-lane. One way cab from ₹6,500, IGI pickup, Atal Tunnel tips, route map and 2027 fare.",
    metaKeywords: [
      "delhi to manali cab", "delhi to manali taxi", "delhi to manali cab service", "delhi to manali taxi fare", "delhi to manali one way taxi",
      "delhi to manali one way cab", "delhi to manali round trip cab", "delhi to manali cab package", "delhi to manali distance by road",
      "delhi to manali travel time", "delhi airport to manali taxi", "noida to manali cab", "gurgaon to manali taxi", "delhi to manali innova crysta",
      "delhi to manali tempo traveller", "delhi manali honeymoon cab", "delhi to manali atal tunnel trip", "delhi to manali snow trip by cab",
      "delhi to manali cab 2027",
    ],
    intro: newTime(base.intro),
    travelTime: "10–12 hours",
    updated: "2026-12-24",
    sections: [
      h2("Delhi to Manali Cab: Key Facts for 2027", `• **Road length:** Manali is some 530–540 km away.
• **Drive time:** 10–12 hours with meal halts, using the Kiratpur–Nerchowk four-lane.
• **One-way sedan fare:** from ₹6,500.
• **Return journey:** begins around ₹11,900, with taxes on top.
• **Cars:** sedan, Ertiga or Carens, Innova Crysta and Tempo Traveller, with driver.
• **Pickup:** anywhere in Delhi NCR, railway stations and IGI Airport.
• **Who drives you:** Go India Cab, based in New Delhi, +91-9792-000-555.`),
      ...base.sections.map((s) => ({ ...s, title: RENAME[s.title] ?? s.title, content: newTime(s.content) })),
      h2("What Changed on the Delhi–Manali Road", `For years the drive was quoted at thirteen or fourteen hours. The **Kiratpur–Nerchowk four-lane** with its tunnels now takes traffic past the slowest bends around Bilaspur and Sundernagar, and recent operator guides put non-stop driving at roughly nine to ten hours.

Add breakfast, lunch and two short breaks and most travellers should plan **ten to twelve hours**. It can still be much longer on a holiday weekend, during heavy rain or when a slide closes part of the Beas valley. Beyond Mandi the road follows the river, and repair work after monsoon damage may slow it. Check road status a day before you start.

The practical result: a 5 am start from Delhi can put you in Manali by late afternoon, so the first evening is usable instead of lost.`),
      h2("Delhi to Manali Route: Stage by Stage", `**Delhi to Ambala.** A wide highway through Sonipat, Panipat and Karnal. Murthal is the usual breakfast halt.

**Ambala to Kiratpur.** Past the Chandigarh side into Punjab's plains, with the hills appearing ahead. Fuel and restrooms are easy to find.

**Kiratpur to Nerchowk.** The new four-lane with tunnels and views over the Gobind Sagar side. Stop only at permitted places.

**Mandi to Aut.** The valley narrows and the Beas runs beside you. Pandoh is the landmark.

**Aut to Kullu.** Through or past the Aut tunnel into the wider Kullu valley, with orchards and handloom shops.

**Kullu to Manali.** The last 40 km, slow in season. You can take the right bank or ask for the quieter left bank road by Naggar.`),
      h2("Delhi to Manali One Way Taxi or Round Trip Cab?", `**One way cab** suits travellers who will stay long, continue to Leh, Spiti or Kasol, or fly or ride a bus back. The one-way sedan fare starts at ₹6,500; other cars are quoted on request.

**Round trip cab** suits holidays. The car and driver stay with you for Solang, the Atal Tunnel side, Kullu and local temples, so you do not hunt for taxis in season. Charges follow kilometres driven with a daily allowance.

A five day trip with local sightseeing usually runs about 1,300 km. At the published per-km rates that is about **₹14,300 in a sedan, ₹18,200 in an SUV and ₹20,800 in an Innova Crysta** for kilometres, before allowance, tolls, parking and taxes. Ask whether any local activity needs a separate local vehicle.`),
      h2("Delhi to Manali Cab Package: What to Ask For", `Many travellers search for a package when they mean a car for several days. Be clear which you want.

• **Car only:** vehicle and driver for your dates; you book hotels yourself.
• **Fixed itinerary quote:** the same car with named sightseeing days and a km estimate.

For a fair comparison, ask every operator for the same list: car model, number of days, kilometres included, driver allowance, toll, Himachal entry and green tax, parking, night charges and what happens if a road is closed. A low headline fare often omits several of these.`),
      h2("Atal Tunnel, Solang and Rohtang by Cab", `**Solang Valley** is the easy half day from Manali for snow activities in winter and ropeway rides at other times.

**Atal Tunnel** leads from the Solang side towards Sissu in Lahaul. It is a popular day trip, with queues on snowy weekends. Police may restrict vehicles after fresh snow.

**Rohtang Pass** needs a permit for vehicles in season and is closed in heavy winter. Rules on which vehicles may go, and how many permits are issued, change, so confirm before you promise it to the children. Sometimes a locally registered taxi is required for the permit or a particular stretch.

Tell us which of these matter most. We plan the day, and say plainly if a local vehicle is needed.`),
      h2("Delhi Airport (IGI) to Manali Taxi", `Flying into Delhi and heading straight for the hills is common. Send us your Manali travel date along with the arriving flight. A morning arrival lets you reach Manali the same night, though an arrival after noon means driving the valley in darkness, so a halt at Chandigarh or Mandi is wiser.

International visitors should allow for immigration, baggage and jet lag. Keep a jacket in hand luggage. If you would rather fly part of the way, Bhuntar airport near Kullu has limited flights that are often affected by weather; check availability before relying on it.`),
      h2("Noida, Gurgaon, Ghaziabad and Faridabad to Manali", `We pick up from across Delhi NCR. Where you live changes the start time.

• **Rohini, Pitampura and North Delhi:** closest to NH-44, the quickest exit.
• **South and West Delhi:** leave by 4 or 5 am.
• **Noida and Ghaziabad:** the driver may use an eastern approach to reach the highway.
• **Gurgaon and Faridabad:** allow an extra hour or more to cross the city.

Give a map pin and list every pickup point, so the order is settled before the day. Luggage should be ready at the gate; a late first hour is hard to recover on a long drive.`),
      h2("Delhi to Manali Honeymoon Trip by Cab", `Couples like the freedom of a private car: stop for a river view, sleep on the back seat on the way home and skip the shared van. A sedan is enough for two.

Quieter bases than the Mall Road area include Old Manali, the Naggar side and riverside stays before Manali. A relaxed plan is one day to drive up, a day for Solang or the tunnel side, a slow day in town with Hadimba temple and Vashisht, a day towards Kullu or Manikaran and one to return. Mention if you want the car decorated; availability and charges are confirmed in advance.`),
      h2("Delhi to Manali Snow Trip in Winter", `December to February brings the best chance of snow and the most uncertain roads. Nobody can promise snowfall on a date.

• Prefer an Innova Crysta or SUV.
• Drive the valley in daylight.
• Keep one spare day in your leave.
• Expect police limits towards Solang and the tunnel after fresh snow.
• Local four-wheel drive vehicles or chains may be needed on the last stretch; this is outside the outstation fare.

Carry heavy woollens, waterproof shoes and basic medicines. Book rooms with heating.`),
      h2("Add Kasol, Manikaran or Shimla to the Trip", `**Kasol and Manikaran** branch off at Bhuntar, before Manali, and suit a night on the way up or down. The Parvati valley road is narrow and slow.

**Shimla with Manali** makes a longer loop of seven to eight days: up through [Shimla](/delhi-to-shimla-cab), across to Manali and back by the four-lane. The per-km charge follows the full distance.

**Chandigarh** is an easy night halt for families who do not want to sit for twelve hours. See [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab).`),
      h2("Where to Eat and Halt on the Way", `• **Murthal:** parathas and an early break.
• **Ambala side:** fuel and washrooms.
• **Before Kiratpur:** a proper meal before the tunnels and hills.
• **Mandi or Pandoh:** tea and a stretch by the river.
• **Kullu:** shawl shops and a last pause.

Eat light on the hill half. Drink water even if you want fewer stops. Ask the driver to halt at places with parking off the road, never on a bend.`),
      h2("Motion Sickness, Children and Elders", `A twelve hour ride is long for the very young and very old. Seat anyone prone to sickness in front or in the middle row, keep a window slightly open and avoid heavy fried food. Ask a doctor about medicine before travel if it has been a problem before.

For elders, choose an Innova Crysta, break the journey if possible and book a hotel the car can reach. Carry prescriptions and a day's extra medicines in case a road holds you up. Manali is around 2,000 metres, comfortable for most people, but trips beyond the tunnel go higher.`),
      h2("Safety on a Long Hill Drive", `A professional driver makes the difference on this route. Do not press for speed, do not ask for late night hill driving to save a hotel and wear seat belts in all rows. In heavy rain, waiting an hour is better than testing a slide-prone stretch.

Before the climb, look at the tyres and the spare. Share your halt and driver details with family. Emergency number 112 works across India, and local police post advisories during snow and monsoon.`),
      h2("Your Delhi to Manali Booking Checklist", `1. Travel dates and pickup address.
2. One way or round trip, and number of days.
3. Passengers, children and elders.
4. Number and size of bags.
5. Sightseeing you must not miss.
6. Flight or train timings, if any.

You receive the car type, fare, inclusions and extra charges in writing, then the driver's name, number and vehicle number before pickup. To reserve a Manali taxi, ring +91-9792-000-555 or fill in the enquiry box.

For 2027, book early for May and June, the Christmas and New Year week and long weekends. Monsoon dates should be flexible.`),
    ],
    faqs: [
      { question: "What is the Delhi to Manali taxi fare in 2027?", answer: "A Manali sedan drop begins at ₹6,500, while a return booking begins at ₹11,900. Allowance, toll, parking and state charges are extra unless your quote includes them." },
      { question: "How long does Delhi to Manali take now?", answer: "Usually 10–12 hours with breaks by the Kiratpur four-lane, longer in holiday traffic, rain or snow." },
      { question: "Can a Delhi cab go to Rohtang Pass?", answer: "Rohtang needs a permit and rules change. A local vehicle may be required; confirm before the trip." },
      { question: "Is the Atal Tunnel trip included?", answer: "It can be planned into a round trip. The extra kilometres are charged, and snow restrictions may apply." },
      { question: "Is night travel to Manali advisable?", answer: "We recommend a morning start so the mountain section is driven in daylight." },
      { question: "Which is better for Manali, sedan or Innova?", answer: "A sedan is fine for two or three people in normal weather. An Innova Crysta suits families, elders, heavy luggage and winter." },
      { question: "Can I book a Delhi Airport to Manali taxi?", answer: "Yes. The Manali car can start from the airport once we know when you land." },
      ...base.faqs.map((f) => ({ question: f.question, answer: newTime(f.answer) })),
    ],
  }
}
