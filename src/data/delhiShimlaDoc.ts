// Delhi → Shimla for 2027: keeps the hand-written sections, turns headings into search questions and adds more.
import type { RouteDocContent } from "@/src/types"

const RENAME: Record<string, string> = {
  "Delhi to Shimla Distance, Route and Travel Time": "How Far Is Shimla from Delhi by Road?",
  "Recommended Departure Times": "What Is the Best Time to Leave Delhi for Shimla?",
  "Delhi to Shimla Taxi Fare": "Delhi to Shimla Taxi Fare 2027: One Way and Round Trip",
  "Price Table – Delhi to Shimla Cab Fare": "Delhi to Shimla Cab Price List",
  "How the Round-Trip Fare Is Worked Out": "How Is the Shimla Round Trip Fare Calculated?",
  "Choosing a Car for Shimla": "Which Cab Is Best for Delhi to Shimla?",
  "Parking and the Mall Road in Shimla": "Can a Taxi Go to Mall Road in Shimla?",
  "Best Time to Visit Shimla": "What Is the Best Time to Visit Shimla in 2027?",
  "Places to Visit in and Around Shimla": "Shimla Sightseeing by Taxi: Places to Visit",
  "Suggested 3-Day Delhi–Shimla Itinerary": "Delhi to Shimla 3 Day Itinerary by Cab",
  "Road Conditions Stretch by Stretch": "Delhi to Shimla Route via Kalka, Stage by Stage",
  "Group Trips to Shimla in a Tempo Traveller": "Delhi to Shimla Tempo Traveller for Groups",
  "Winter Driving to Shimla, Kufri and Narkanda": "Shimla Snow Trip by Cab: Winter Driving",
}

const h2 = (title: string, content: string) => ({ title, level: 2, content })

export function delhiShimlaDoc(base: RouteDocContent): RouteDocContent {
  const old = base.sections.map((s) => ({
    ...s,
    title: RENAME[s.title] ?? s.title,
    content: s.title === "Toy Train or Cab: How to Combine Them"
      ? `**Check train status first.** A 2026 report said the Kalka end of the line was closed, with trains running only between Dharampur and Shimla until 31 December 2026. Confirm on the Indian Railways site what is running on your date.\n\n${s.content}`
      : s.content,
  }))
  return {
    ...base,
    h1: "Delhi to Shimla Taxi: Cab Fare & Booking",
    tagline: "Private Car with Driver for Mall Road, Kufri and Family Trips",
    heroImage: { src: "/tour-photos/shimla-snow-covered-hillside-houses-among-deodars.jpg", alt: "Snow-covered houses among tall deodar trees on a Shimla hillside", position: "45% 50%" },
    metaTitle: "Delhi to Shimla Cab & Taxi 2027 | One Way from ₹4,500",
    metaDescription: "Delhi to Shimla taxi: 340–350 km, 7–9 hours via Kalka. One way cab from ₹4,500, Delhi airport pickup, route map, Mall Road tips and 2027 fare guide.",
    metaKeywords: [
      "delhi to shimla cab", "delhi to shimla taxi", "delhi to shimla cab service", "delhi to shimla taxi fare", "delhi to shimla one way taxi",
      "delhi to shimla round trip cab", "delhi to shimla distance by road", "delhi to shimla travel time", "delhi airport to shimla taxi",
      "noida to shimla cab", "gurgaon to shimla taxi", "ghaziabad to shimla cab", "delhi to shimla innova crysta", "delhi to shimla tempo traveller",
      "delhi shimla kufri tour by cab", "shimla honeymoon cab from delhi", "delhi to shimla cab 2027",
    ],
    updated: "2026-12-24",
    sections: [
      h2("Delhi to Shimla Cab: Key Facts for 2027", `• **Road length:** Shimla lies roughly 340–350 km from Delhi.
• **Drive time:** 7–9 hours with meal stops.
• **Route:** Panipat, Ambala, Zirakpur, Kalka, Parwanoo and Solan.
• **One-way sedan fare:** from ₹4,500.
• **Return journey:** starts near ₹7,700 before tolls and entry fees.
• **Cars:** sedan, Ertiga or Carens, Innova Crysta and 12 seater Tempo Traveller, with driver.
• **Booked with:** Go India Cab of New Delhi, on +91-9792-000-555.`),
      ...old,
      h2("Delhi Airport (IGI) to Shimla Taxi", `Travellers landing at IGI Airport can go straight to the hills without entering the city for a train or bus. Mention which flight you are on and where you land when you reserve the taxi. The driver follows the arrival time and meets you at the agreed spot.

The time of landing decides the plan. A morning flight lets you reach Shimla by evening. After an evening flight, think about a night in Delhi, Ambala or Chandigarh, because the final climb is better done in daylight. Allow for immigration and baggage if you are coming from abroad, and keep a warm layer in your cabin bag rather than deep inside the suitcase.

Shimla also has a small airport at Jubbarhatti with limited services. Check current flights before counting on it; most visitors still arrive by road or through Chandigarh.`),
      h2("Noida, Gurgaon, Ghaziabad and Faridabad to Shimla", `We collect from any address in Delhi NCR. Where you start changes the first hour more than anything else.

• **North Delhi, Rohini and Pitampura:** quickest access to NH-44, so a 6 am start works well.
• **Central and South Delhi:** leave before the school and office traffic.
• **Noida and Ghaziabad:** the driver may choose an eastern approach that avoids the city centre.
• **Gurgaon:** allow extra time to get across to the northern highway; 5 am is a good start.
• **Faridabad:** similar to Gurgaon, with an early pickup advisable.

Send a map pin with your booking. For two or three pickups in different areas, list them all, so the order and the extra distance are agreed beforehand.`),
      h2("Delhi to Shimla One Way Taxi or Round Trip?", `**One way** suits people moving to Shimla for work or study, those continuing to Manali or Spiti by another plan and anyone returning by a different route.

**Round trip** suits holidays. The car stays with you, so Kufri, Mashobra and the drive home need no separate booking. Daily allowance and any minimum running are shown in the quote.

Compare the two honestly: two one-way fares booked separately are not always cheaper than one round trip once local sightseeing is counted. Ask for both figures for your dates.`),
      h2("Delhi to Shimla Toll and Himachal Entry Charges", `The km fare or one-way price is not the whole bill. Expect these on top, unless your quote says they are included.

• **FASTag tolls** on the highway and hill section. Published estimates for a car are in the region of ₹400–500 one way.
• **Himachal entry fee** at Parwanoo for vehicles from outside the state. The amount is revised periodically.
• **Parking** in Shimla and at sightseeing points.
• **Driver allowance** for each day, and night charges if stated.

Ask for receipts, and check the current rates before travel.`),
      h2("Where to Break the Journey", `The full run can be done in a day, but halts make it kinder.

• **Murthal:** the familiar breakfast stop on NH-44.
• **Ambala or Zirakpur:** fuel, washrooms and lunch before the hills.
• **Pinjore:** a garden walk if you have an hour.
• **Dharampur and Barog:** first cool air, tea and a view.
• **Solan:** a larger town with chemists and ATMs.

With children or elders, plan a ten minute stop about every two hours. Keep meals light after Kalka, where the bends begin.`),
      h2("Delhi to Shimla Weekend Trip Plan", `A two day break is possible but tight, so three days is better. If two is all you have:

**Day 1:** leave Delhi at 5 am, reach by early afternoon, rest, walk the Ridge and Mall Road in the evening.

**Day 2:** see Jakhu early, have breakfast, check out and start back by 11 am. You should be in Delhi at night.

Skip Kufri on a two day plan. It is better to see one part of Shimla properly than to spend the second morning in a traffic queue. On long weekends, book both the car and the room well ahead.`),
      h2("What to Pack and Keep in the Car", `• A warm layer even in summer, and heavy woollens from November to February.
• Shoes with grip for the sloping lanes.
• Medicines, including something your doctor advises for motion sickness.
• Water, a small snack and waste bags.
• Identity card for hotel check-in.
• A soft bag rather than a very large hard suitcase, if your hotel needs a walk or a porter.

Tell us about wheelchairs, strollers or unusual luggage when booking so the right car is sent.`),
      h2("Delhi to Shimla Trip for 2027: Planning Ahead", `Three periods fill first in a normal year: the summer school holidays, the Christmas and New Year week and long weekends. For these, book the car two or three weeks ahead and confirm your hotel parking.

For summer 2027, expect queues near Parwanoo and Shoghi on Fridays and Saturdays; a Tuesday or Wednesday start is calmer. For snow hopes, keep dates flexible, since no one can promise snowfall on a particular day. Watch local traffic advisories in the week you travel, and ring us if you wish to move the pickup time.`),
    ],
    faqs: [
      { question: "What is the Delhi to Shimla taxi fare in 2027?", answer: "For Shimla, a sedan drop begins at ₹4,500. A round trip for the basic distance is about ₹7,700 in a sedan, with allowance, tolls, parking and entry fee added. Your quote confirms the figure for your date." },
      { question: "Is toll included in the Delhi to Shimla cab fare?", answer: "Treat toll as extra unless your written quote says it is included." },
      { question: "Can I book a cab from Delhi Airport to Shimla?", answer: "Yes, an IGI pickup can be booked; the driver needs your landing details for Shimla." },
      { question: "Can the trip be done in one day, going and coming back?", answer: "It is about 700 km with a hill section, so we do not advise it. Stay at least one night." },
      ...base.faqs.filter((f) => f.question !== "What is the Delhi to Shimla cab fare?"),
    ],
  }
}
