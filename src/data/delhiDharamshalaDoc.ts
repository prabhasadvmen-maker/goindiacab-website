// Delhi → Dharamshala for 2027: the hand-written sections stay, new sections are added, fares are untouched.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiDharamshalaDoc(base: RouteDocContent): RouteDocContent {
  const rename: Record<string, string> = {
    "Delhi to Dharamshala Distance, Route and Travel Time": "How Far Is Dharamshala from Delhi and Which Way Do Cabs Go?",
    "Delhi to Dharamshala Taxi Fare": "What Does a Delhi to Dharamshala Taxi Cost in 2027?",
    "Which Vehicle Suits the Dharamshala Trip?": "Vehicle List: Which Car Suits the Kangra Hills?",
    "Best Time to Visit Dharamshala": "When Should You Visit Dharamshala?",
  }
  const old = base.sections.map((s) => ({ ...s, title: rename[s.title] ?? s.title }))
  const t = base.fareTable
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => t.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "Road Trip to Dharamshala and McLeodganj: Cab Hire from Delhi",
    metaTitle: "Delhi to Dharamshala Taxi Fare 2027 | From ₹6,500",
    metaDescription: "Delhi to Dharamshala cab from ₹6,500 one way: 470–480 km, 9–11 hours. McLeodganj drop, price list, car list, per km rates and route map for 2027.",
    metaKeywords: [
      "delhi to dharamshala cab", "delhi to dharamshala taxi", "delhi to dharamshala taxi fare", "delhi to dharamshala cab price",
      "delhi to mcleodganj cab", "delhi to mcleodganj taxi fare", "delhi to dharamshala one way taxi", "delhi to dharamshala round trip cab",
      "delhi to dharamshala distance by road", "delhi airport to dharamshala taxi", "delhi to kangra cab", "noida to dharamshala taxi",
      "gurgaon to dharamshala cab", "delhi to dharamshala innova crysta", "delhi to dharamshala tempo traveller", "delhi to dharamshala cab 2027",
    ],
    updated: "2026-12-24",
    sections: [
      h2("Dharamshala Trip Snapshot", `• **Kilometres from Delhi:** 470–480.
• **Hours behind the wheel:** 9 to 11.
• **Entry level drop fare:** sedan, ${t[0]?.oneWay}.
• **Stay that works for most:** two or three nights.
• **Upper town:** McLeodganj, about 10 km further.
• **Reservations:** +91-9792-000-555.`),
      ...old,
      h2("Dharamshala Price List and Per Kilometre Rates", `${list((r) => `**${r.carType}**, ${r.capacity.toLowerCase()}: drop ${r.oneWay}, return ${r.roundTrip}, extra running ${r.extraKm}.`)}

"On request" means the drop fare for that vehicle is priced against your date. Ask for it on the call and have it written into the quote.`),
      h3("Reading your quote line by line", `Look for the vehicle model, the number of days, the kilometres covered, the driver allowance per day, toll, Himachal entry charge, parking and any night charge. Each should say either included or payable. If a line is missing, ask before you pay an advance, and keep the message as your record.`),
      h2("Temples, Lakes and Viewpoints Beyond the Main Town", `**Dal Lake near Naddi** is a small tarn ringed by deodar, at its prettiest after the rains have filled it.

**Naddi viewpoint** faces the Dhauladhar wall and is popular late in the afternoon.

**St. John in the Wilderness**, the stone church below McLeodganj, sits quietly among tall trees.

**Masroor rock cut temples** are a longer excursion, carved from a single outcrop, and reward those who like old stonework.

**War memorial and tea gardens** in the lower town make an easy first evening.

Group nearby places into one outing. Each extra detour adds kilometres and hill time, so tell us your wishlist while booking.`),
      h2("Flying into Gaggal or Riding from Delhi?", `Kangra airport at Gaggal is close to Dharamshala, and flights save most of a day. They are limited in number and weather can disrupt them in the hills. A cab from Delhi takes longer but starts at your door, carries all your luggage and stays useful once you arrive.

Families with several bags and groups of four or more often find the road better value. Solo travellers short of leave may prefer to fly one way and ride the other, which you can book as a single drop.`),
      h2("Overnight or Daylight Departure?", `A dawn start gives you highway comfort in daylight and puts you in the hills before evening. An overnight run saves a day but asks much of the driver and leaves you arriving before most check in times.

If you choose the night, confirm night charges, ask your hotel about early arrival and plan proper breaks. Never press a sleepy driver to carry on.`),
      h2("Pickup Points Across Delhi NCR", `Collection can be arranged from homes and hotels in Delhi, from IGI Airport and the main railway stations, and from Noida, Ghaziabad, Gurugram and Faridabad. Send a map pin and a landmark. Those coming from the southern side of the region should allow extra time to cross the city before reaching the northern highway.

Where two or three families are sharing a Tempo Traveller, agree one gathering spot. Every additional doorstep in city traffic can cost half an hour.`),
      h2("Where to Stay: Four Areas Compared", `**McLeodganj centre** is lively, walkable and short of parking.

**Dharamkot and Bhagsu** draw long stay visitors and walkers, with steep lanes that a car may not enter.

**Lower Dharamshala** is convenient for match days and officials.

**Sidhbari and the outskirts** offer space and garden stays, best with a car at hand.

Ask the property where the vehicle can halt and how far you must carry bags. This one question saves much trouble at the end of a long drive.`),
      h2("Kangra Valley in Two Extra Days", `With more leave, spend one day on the eastern side among tea estates and the Palampur temples, and another around Kangra town with its fort and the Jawalamukhi shrine further on. The pace stays gentle and you avoid squeezing everything into the McLeodganj day.

For devotees, Chamunda Devi and Jawalamukhi combine well. Temple timings and festival crowds vary, so check before setting out. Our [Delhi to Palampur cab](/delhi-to-palampur-cab-service) page covers the tea country in detail.`),
      h2("Healthy and Comfortable on a Long Drive", `Eat lightly, drink water through the day and step out every few hours. Those prone to motion sickness should sit forward and keep their eyes on the road once the climbing starts. Older passengers need their medicines within reach and a room without a long stair climb. McLeodganj involves plenty of walking on slopes, so pack shoes that grip.`),
      h2("Packing the Boot for a Hill Holiday", `Soft bags fit better than hard cases, especially in a sedan. Put the things you need during the drive, such as jackets, chargers, medicines and snacks, in one small bag that stays in the cabin. Trekking poles, cricket kit or a child's stroller should be mentioned while booking, so the driver brings a car with room or a roof carrier where permitted.

Pack in layers whatever the month. Delhi may be sweltering when you leave, while a rainy evening above Dharamshala calls for a fleece. Keep one dry pair of socks and shoes within reach in the wet season.`),
      h2("Travelling with Parents on a Pilgrimage Circuit", `Many families combine the Kangra temples with a few restful days. Plan no more than two darshan stops in a day, since queues and steps tire older people quickly. Ask the driver to drop them as near the entrance as parking rules allow and to agree a meeting spot with a landmark.

Carry identity cards, a cushion for the back and a light shawl. A mid-week visit is usually calmer than a Sunday or a Navratri day. If anyone has a heart or breathing condition, check with a doctor before travelling to hill areas and keep the prescription handy.`),
      h2("Corporate Offsites and College Groups", `Teams choose this valley for its cafes, walking trails and quiet meeting spaces. Fix the headcount early, because one extra person can change the vehicle. Nominate a single coordinator who shares pickup points, collects the driver's details and settles the final bill.

Build a buffer into the first day instead of scheduling a session on arrival. After a long ride people want a shower and a meal. On the return, finish activities by the previous evening and leave after breakfast or before dawn.`),
      h2("What Slows the Trip and How to Plan Around It", `Festival weekends crowd the highway exits from Delhi. Harvest season brings tractors on the Punjab side. Road widening in the Kangra district can mean single lane waiting, and fog on the plains delays winter departures.

None of these can be controlled, so plan slack. Keep your hotel informed of a late arrival, avoid fixing a flight soon after you return and let the driver choose a diversion when local advice suggests one. A trip with a spare hour or two feels far easier than one timed to the minute.`),
      h2("Heading Home from the Dhauladhar", `Settle the hotel bill the night before and agree a leaving time with the driver. A start soon after sunrise clears the upper town before its lanes fill and reaches the plains by midday. Buy tea, shawls or prayer flags the previous evening, since many shops open late.

If you are returning through Pathankot with a train to catch, keep a generous margin for hill traffic. Before stepping out in Delhi, check the seat pockets and boot, match the kilometres with your quote and collect receipts for toll and parking.`),
      h2("Booking Steps and Cancellation Questions", `1. Share travel date, pickup pin and group size.
2. Say which part of Dharamshala you are staying in.
3. Choose the model that fits your people and bags.
4. Decide on a drop or a return with halt days.
5. Read the written fare and ask how cancellation and date changes work.
6. Save the driver details sent before departure.

Call **+91-9792-000-555** or leave a request through the enquiry form. Match weeks, long weekends and May and June deserve early action.`),
    ],
    faqs: [
      { question: "How much does a cab from Delhi to Dharamshala cost?", answer: `A sedan drop from Delhi to Dharamshala starts at ${t[0]?.oneWay}, and a sedan return starts at ${t[0]?.roundTrip}. Toll, Himachal entry tax, parking and driver allowance are extra.` },
      { question: "How many kilometres is Dharamshala from Delhi?", answer: "It is about 470 to 480 km by road. Cabs go either through Pathankot or through Chandigarh and Una." },
      { question: "How many hours does the Dharamshala drive take?", answer: "The drive takes about 9 to 11 hours with stops. Monsoon rain and holiday traffic can add to it." },
      { question: "Can the same cab drop us in McLeodganj?", answer: "Yes, McLeodganj is about 10 km above Dharamshala and the drop can be included. Narrow lanes may mean stopping near the main square." },
      { question: "Which is the most comfortable car for this route?", answer: "The Innova Crysta is the most comfortable choice for elders and families. A sedan suits two or three adults." },
      { question: "Should we stay in Dharamshala or McLeodganj?", answer: "Stay in McLeodganj for monasteries, cafes and walks. Stay in lower Dharamshala for the stadium and easier parking." },
      { question: "Which months are best for Dharamshala?", answer: "March to June and October to November are best. July to September is very wet." },
      { question: "Is a one way drop to Dharamshala possible?", answer: `Yes, a sedan drop starts at ${t[0]?.oneWay}. Other vehicles are quoted when you enquire.` },
      { question: "Can we book from IGI Airport straight to Dharamshala?", answer: "Yes, the driver can meet you at arrivals. Send your flight number and landing time while booking." },
      { question: "Is there an airport near Dharamshala?", answer: "Yes, Kangra airport at Gaggal is the nearest. Flights are limited and depend on the weather." },
      { question: "Can we reach the Triund trail by cab?", answer: "A cab goes as far toward Galu Devi as the road permits. The rest is on foot." },
      { question: "How much is a Tempo Traveller to Dharamshala?", answer: "The listed 12 seater rate is ₹26 per km, with a return figure of ₹24,700 for the basic distance. Toll, taxes and allowance are added." },
      { question: "Can Bir Billing be covered in the same trip?", answer: "Yes, Bir Billing is about 70 km from Dharamshala. The extra kilometres are billed at your car's per km rate." },
      { question: "Can we carry trekking gear or extra luggage?", answer: "Yes, mention it while booking. The operator can suggest a larger car so bags and passengers both fit comfortably." },
      { question: "Is the Dharamshala road suitable for senior citizens?", answer: "Yes for most, with breaks every few hours and a comfortable car. Anyone with a health condition should ask a doctor first." },
      { question: "How early should we book the Dharamshala cab?", answer: "Book about a week ahead for ordinary dates. For cricket matches, long weekends and May or June, book as soon as your plan is fixed." },
      { question: "What should we do on a cricket match day?", answer: "Reach the town a day early and fix a pickup spot away from the stadium gate. Traffic takes a while to clear after play." },
    ],
  }
}
