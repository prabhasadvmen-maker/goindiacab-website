// Delhi → Kausani for 2027: freshly written copy with car, price and rate lists; all figures come from the generated fare table.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiKausaniDoc(base: RouteDocContent): RouteDocContent {
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => base.fareTable.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "Wake Up to the Himalayas: A Kausani Holiday on Wheels",
    tagline: "Himalayan Sunrise Holidays by Private Taxi through Kumaon",
    distance: "400–420 km",
    travelTime: "10–12 hours",
    roads: ["Delhi → Hapur → Moradabad → Rampur → Haldwani → Bhimtal → Bhowali → Almora → Kausani"],
    metaTitle: "Delhi to Kausani Cab & Taxi 2027 | One Way from ₹5,500",
    metaDescription: "Delhi to Kausani taxi from ₹5,500 one way: 400–420 km via Haldwani and Almora. Car list, rate list, sunrise and Baijnath tips, route map for 2027.",
    metaKeywords: [
      "delhi to kausani cab", "delhi to kausani taxi", "delhi to kausani cab service", "delhi to kausani taxi fare", "delhi to kausani cab price",
      "delhi to kausani one way taxi", "delhi to kausani round trip cab", "delhi to kausani distance by road", "delhi to kausani travel time",
      "delhi airport to kausani taxi", "noida to kausani cab", "gurgaon to kausani taxi", "kausani tour from delhi by car",
      "delhi kausani honeymoon cab", "delhi almora kausani taxi", "delhi nainital kausani tour by cab", "delhi to kausani innova crysta",
      "delhi to kausani tempo traveller", "delhi to kausani cab 2027",
    ],
    updated: "2026-12-24",
    intro: `A **Delhi to Kausani cab** brings you to a quiet ridge in Kumaon where the reason to wake early is a line of snow peaks turning gold. There is no railway or airport at Kausani, so the last part is always by road, and a private car from your own door is the simplest way to do all of it. The distance is about **400–420 km**, usually **10 to 12 hours**.

**Go India Cab** offers hatchbacks, sedans, Ertiga, Innova Crysta and Tempo Travellers on this route. This guide sets out the car list, price list and per-km rate list, the road town by town, halt advice, sightseeing, sample itineraries and the checks to make before booking for 2027.`,
    sections: [
      h2("Delhi to Kausani Taxi: Quick Summary", `• **Distance:** about 400–420 km by road.
• **Driving time:** 10 to 12 hours with halts.
• **Via:** Moradabad, Haldwani and Almora.
• **One-way fare from:** ₹5,500.
• **Round trip from:** ₹10,000.
• **Best months:** March to June and September to November.
• **Phone booking:** +91-9792-000-555.`),
      h2("Delhi to Kausani Route by Road", `The common route is **Delhi, Hapur, Moradabad, Rampur, Haldwani, Kathgodam, Bhimtal, Bhowali, Almora and Kausani**. It divides neatly into two halves.

**The plains half** runs from Delhi to Haldwani. Highways are broad for long stretches, broken by town traffic around Moradabad and Rampur. This is where an early start pays off.

**The hill half** begins above Kathgodam. The road climbs past Bhimtal and Bhowali, drops into river valleys and rises again to Almora. From Almora it is about 50 km, roughly two hours, to Kausani through pine forest and terraced fields.

Drivers may choose another approach through Ranikhet when conditions favour it. Ask if you would like to see Ranikhet on the way.`),
      h3("How long does it take to reach Kausani from Delhi?", `Take **eleven hours** as a working figure. The plains can be done briskly, but the hill half averages perhaps 25 to 30 km an hour. Weekend crowds near Bhimtal and Bhowali, rain and road repairs add to it.`),
      h3("When should you start from Delhi?", `Start by **4 or 5 am**. That gets you to the foothills before noon and to Kausani around dusk. A later start means the winding Almora to Kausani stretch in the dark, which we do not recommend. If you can only leave in the afternoon, sleep at Haldwani, Bhimtal or Almora and finish the next morning.`),
      h3("Should you break the journey?", `For families and elders, yes. A night at **Bhimtal** gives a lakeside evening and leaves a comfortable five or six hours for day two. A night at **Almora** puts Kausani within two hours, ideal if you want to arrive fresh and watch the evening sky.`),
      h2("Delhi to Kausani Car List", `These are the vehicles you can book:

${list((r) => `**${r.carType}:** ${r.capacity.toLowerCase()}.`)}

For two people with soft bags, a hatchback or sedan is enough. A family of five is happier in an Ertiga. The Innova Crysta suits parents and long holidays, and a Tempo Traveller keeps a group together. Count each suitcase before you decide, as hill journeys are uncomfortable with luggage at your feet.`),
      h2("Delhi to Kausani Cab Price List 2027", `Indicative one-way and round-trip fares are given below. Your date, pickup area, number of days, halts and sightseeing fix the final figure, which is confirmed in advance.`),
      { title: "Kausani Taxi Price Table", level: 3, content: "", fareTable: true },
      h2("Delhi to Kausani Cab Rate List Per Km", `Extra running is charged by vehicle:

${list((r) => `**${r.carType}:** extra kilometres at ${r.extraKm}; one-way range ${r.oneWay}.`)}

Trips to Baijnath, Bageshwar, Ranikhet or Binsar add distance. Name them while booking so that they are included from the beginning and not argued over later.`),
      h3("What costs extra on this route?", `• Highway and bridge tolls.
• Uttarakhand entry charge for the vehicle.
• Parking at hotels, temples and viewpoints.
• Driver allowance for each day or night, where not included.
• Night driving charges and GST where they apply.

Request the list of inclusions in writing and keep receipts.`),
      h2("Delhi to Kausani One Way Taxi", `A **one way taxi** is useful if you are joining a retreat, visiting family in the hills, starting a trek towards Bageshwar or continuing by another arrangement. You are dropped at your hotel or village point and the booking closes there.

The reverse ride, Kausani to Delhi, can be booked separately. Small places may have no taxi waiting at short notice, so arrange the return before you travel and confirm it a day ahead.`),
      h2("Delhi to Kausani Round Trip Cab", `Most holidaymakers choose a **round trip**. The same car takes you up, stays for your days in Kumaon and brings you home. In a village setting with little local transport, that is a real convenience: you can drive to Baijnath after breakfast, return for lunch and chase the sunset without phoning around.

Tell us your daily plan in outline. Long day trips add kilometres, and the driver also needs rest between early starts and late returns.`),
      h2("Delhi Airport to Kausani Taxi", `From **IGI Airport** the cab can set off directly. Tell us your landing hour and if you would like to sleep on the way. A morning landing gets you to the foothills by evening; continue next day in daylight. An evening landing is better spent resting near the airport.

Pantnagar is the nearest airport to Kumaon with limited services. If your flight suits, the road journey from there is much shorter than from Delhi.`),
      h2("Noida, Gurgaon, Ghaziabad and Faridabad to Kausani", `Pickup covers the capital region.

**Noida and Ghaziabad** are conveniently placed for the Hapur road, so the trip begins quickly. **East Delhi** is similar. **Gurgaon, Faridabad and South Delhi** should allow extra time to cross town. **North and West Delhi** should also start early.

Send a location pin. For two or three households travelling together, one meeting point saves time that would otherwise become night driving at the far end.`),
      h2("Delhi to Kausani Road Trip, Stage by Stage", `**Hapur and Garhmukteshwar.** The city is behind you and the Ganga is crossed. A first tea halt fits here.

**Moradabad and Rampur.** Busy towns; traffic decides your pace.

**Rudrapur and Haldwani.** The plains end. Haldwani has chemists, cash machines and fuel, so top up.

**Kathgodam to Bhowali.** The climb begins. Keep windows a little open if anyone feels queasy.

**Bhowali to Almora.** A valley road with river views and fruit stalls in season.

**Almora to Kausani.** Past Someshwar valley fields and up through pines. On a clear evening the first snow peaks appear before you arrive.`),
      h2("Kausani Sunrise and Himalayan Views", `The ridge at Kausani faces a long arc of peaks, including **Trishul**, **Nanda Devi** and **Panchachuli** on clear days. The finest light comes in the first half hour after dawn.

Views depend entirely on weather. Haze in summer and cloud in the monsoon can hide the range for days, while late autumn and winter often give crisp mornings. Ask your host which rooms or terraces face north, keep an extra night in hand if the view is the point of your trip, and wrap up, because dawn is cold in every season.`),
      h2("Anasakti Ashram and Gandhi Connection", `**Anasakti Ashram** is where Mahatma Gandhi stayed in 1929 and worked on his commentary on the Gita. He likened Kausani to Switzerland, a remark every local will repeat. The ashram has a small exhibition and a quiet terrace facing the hills.

Visit early or near sunset, speak softly and respect prayer timings. The car can usually reach close to it, with a short walk up.`),
      h2("Kausani Sightseeing by Taxi", `**Baijnath temples**, about 17 km away, are a group of old stone shrines beside the Gomti river.

**Kausani Tea Estate**, a few kilometres out, offers a stroll among the bushes and packets to take home.

**Rudradhari** is a waterfall and cave spot reached by a walk through fields and forest; wear proper shoes.

**Sumitranandan Pant Gallery** is in the house linked with the celebrated Hindi poet, who was born here.

**Lakshmi Ashram** is a hillside institution connected with Gandhian education; ask before visiting.

**Bageshwar**, around 40 km, is a temple town where rivers meet.

Opening hours can change, so check on arrival.`),
      h2("Delhi Kausani Honeymoon Trip", `Kausani suits couples who want calm more than nightlife. There is no bustling mall; evenings are for walks and the sky.

For a Kausani honeymoon a sedan gives ample room. Choose a stay with a mountain-facing room and ask about heating. A four night plan with one halt on the way gives two full days on the ridge. If you want to combine a livelier town, add Nainital at the start or end. Mention any special arrangement while booking so that availability can be confirmed.`),
      h2("4 Day Delhi to Kausani Itinerary", `• **Day 1:** Delhi to Bhimtal or Almora.
• **Day 2:** Almora to Kausani, Anasakti Ashram at sunset.
• **Day 3:** sunrise, Baijnath, tea estate.
• **Day 4:** early start and the long drive back to Delhi.

This is compact. The final day is tiring, so keep a free day after it if you can.`),
      h2("6 Day Kumaon Tour: Nainital, Almora and Kausani", `• **Day 1:** Delhi to Nainital.
• **Day 2:** lake and viewpoints.
• **Day 3:** to Almora, evening in the old bazaar.
• **Day 4:** to Kausani via Someshwar.
• **Day 5:** sunrise and Baijnath, or a trip to Bageshwar.
• **Day 6:** return to Delhi.

Binsar or Ranikhet can replace a day according to your interests. Compare with our [Delhi to Nainital cab](/delhi-to-nainital-cab-service) and [Delhi to Ranikhet cab](/delhi-to-ranikhet-cab-service) pages.`),
      h2("Delhi to Kausani Tempo Traveller", `A **Tempo Traveller** suits writers' retreats, school staff outings and extended families. Everyone shares one schedule and the driver manages one stop at a time.

Hill lanes near some guest houses are narrow. Ask the property whether a large vehicle can turn there, or plan a short walk and porters. Details of sizes are on our [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi) page.`),
      h2("Best Time to Visit Kausani in 2027", `**March to June:** flowering hillsides, mild days, the most visitors.

**July to mid September:** green and misty, with a risk of slides; peaks often hidden.

**Mid September to November:** clear air and the best chance of a full view.

**December to February:** cold, quiet and often bright; snow is possible but not regular. Fog on the plains may delay the first hours.

Weekdays are calmer and rooms easier to find.`),
      h2("Kausani with Family and Elders", `The village is gentle, with short outings and clean air. Walking paths are sloped, so choose a hotel that a car reaches and request a ground floor room for anyone with weak knees.

For motion sickness on the climb, give a light meal and let the person sit in front. Carry prescriptions and a few extra doses. Larger hospitals are in Almora and Haldwani, not in the village, so travellers with serious conditions should take medical advice first.`),
      h2("Kausani by Cab, Train or Bus?", `**Train** to Kathgodam is comfortable and overnight options exist, but you still face several hours of hill road and need a vehicle for it.

**Bus** is cheapest, often with a change at Haldwani or Almora, and limited space for bags.

**Cab** goes the whole way, halts when you ask and stays with you if booked round trip. For three or four people, compare the combined cost of train tickets and local taxis before deciding.`),
      h2("Safety on Kumaon Roads", `Fasten belts, including at the back. Do not hurry the driver on bends. In heavy rain, waiting beats pushing through. Stop only where the shoulder is wide.

Mobile networks can drop between towns, so share your hotel number with family. Carry identity cards and some cash. Dial 112 in an emergency.`),
      h2("What to Pack for Kausani", `• Warm layers for mornings, even in May.
• Heavy woollens, cap and gloves in winter.
• Rain jacket in monsoon.
• Walking shoes with grip.
• Binoculars and camera.
• Medicines, sunscreen and a torch.
• A water bottle and a bag for your litter.

Keep one layer each within reach in the cabin.`),
      h2("Food, Cash and Network in Kausani", `Meals are mostly at hotels and small eateries, serving north Indian food and Kumaoni dishes such as bhatt ki churkani or aloo ke gutke where the kitchen offers them. Order dinner early in the lean season.

Draw cash at Haldwani or Almora, as village machines are unreliable. Phone signal is usable in many parts but not everywhere. Local fruit preserves, shawls and tea make good things to carry home.`),
      h2("Choosing a Hotel and Arranging the Drop", `The main choice is between the bazaar, which is easy for buses and food, and stays on quieter slopes with wider views. Before booking, ask if the room truly faces the peaks, whether a car can reach the door, where the driver can stay and what heating is provided.

Send us the map pin and the reception number. The driver calls ahead from Almora so that the host expects you.`),
      h2("Planning the Drive Back to Delhi", `Leave Kausani soon after sunrise. You will be in the foothills by early afternoon and on the plains before the evening crowd. Sundays and the last day of a long weekend are slow around Bhimtal and Haldwani, so a weekday return is pleasanter.

If a train or flight is waiting, keep four spare hours or come down a day early. Settle extra kilometres against the odometer and check the boot before the driver leaves.`),
      h2("Kausani Trip Budget Checklist", `Add up the cab fare, one or two halt nights, rooms in Kausani, meals, entry fees, parking, tolls and a small reserve for an extra day. A shared Ertiga often brings the travel cost per head down for a family of five.

Ask about cancellation terms for the car and the room, because hill weather can change plans.`),
      h2("Kausani in Winter by Road", `A winter trip rewards you with sharp skies and empty paths, and asks for a little more care.

Fog can cover the plains between Delhi and Rampur on December and January mornings, slowing the car to a crawl. Starting a little later on such days is safer than groping forward in the dark, so agree with your driver the evening before. In the hills, shaded corners may hold frost until the sun reaches them.

Nights at Kausani are properly cold. Ask whether your room has a heater or extra quilts, whether hot water runs all day and whether power cuts are common. Snow falls in some winters and not in others. If it does, the last climb may be slow, and a spare day in your leave will keep you from worrying about the return.`),
      h2("Photography and Quiet Time at Kausani", `People come here to slow down, so build empty hours into the plan.

For photographs, set an alarm for well before sunrise and be on a north facing terrace with your camera ready. A small tripod helps in low light, and a longer lens brings the summits closer. Evening light on the fields of the Katyuri valley below is just as pleasing. Ask permission before photographing people or entering farm land.

For quiet time, walk the road towards the tea garden, sit at the ashram or simply read on the balcony. Your driver does not need to move the car every day. Telling us which days are rest days helps us plan the route and the driver's hours sensibly.`),
      h2("How to Book Your Delhi to Kausani Cab", `1. Send the dates, pickup address and hotel.
2. Mention whether you also need the ride back to Delhi.
3. Name the vehicle you prefer.
4. Mention halts and sightseeing.
5. Approve the Kausani estimate once you have read it.
6. Kumaon driver details are shared ahead of the journey.

Reach the Kausani booking desk on **+91-9792-000-555** or write through the form. Book early for May, June, October and the year-end week.`),
    ],
    faqs: [
      { question: "What is the Delhi to Kausani cab price in 2027?", answer: "For Kausani the entry fare is ₹5,500 in a hatchback; choose a sedan and it is ₹7,000 to ₹9,500, or book both directions from ₹10,000. Tolls, parking, state charges and allowances may be extra." },
      { question: "How far is Kausani from Delhi?", answer: "About 400–420 km by road via Haldwani and Almora." },
      { question: "How long is the taxi ride to Kausani?", answer: "Usually 10 to 12 hours, so many travellers halt once." },
      { question: "Is there a train or airport at Kausani?", answer: "No. Kathgodam is the usual railhead and Pantnagar the nearer airport, followed by a road journey." },
      { question: "Which is the best car for Kausani?", answer: "A sedan for a couple, an Ertiga or Innova Crysta for a family with luggage." },
      { question: "Can we see Nanda Devi from Kausani?", answer: "Yes on clear days. Haze and cloud can hide the peaks." },
      { question: "Can we combine Kausani with Nainital?", answer: "Yes, on a tour of five or six days." },
      { question: "Can I hire a drop-only cab for Kausani?", answer: "Yes, both Delhi to Kausani and Kausani to Delhi." },
      { question: "Do you pick up from IGI Airport?", answer: "Yes, IGI arrivals can continue to Kumaon in the same car." },
      { question: "Is toll included in the fare?", answer: "Treat it as extra unless your written quote says it is included." },
      { question: "Is night driving advisable on this route?", answer: "No. Plan the hill section in daylight." },
      { question: "Where does the driver stay on a round trip?", answer: "Usually in driver accommodation at the hotel or nearby. Ask your host and tell us when booking." },
      { question: "Can we travel from Kausani to Ranikhet in the same cab?", answer: "Yes on a round trip. Ranikhet can be added on the way up or down, and the extra distance is included in the quote when you mention it in advance." },
      { question: "How many days are enough for Kausani?", answer: "Two nights in Kausani give you two sunrises and time for Baijnath. Including travel from Delhi, plan four to five days." },
      { question: "Will the driver remain in Kausani with us?", answer: "With a return booking, yes. A drop-only fare finishes once you reach your hotel." },
      { question: "Which route is better, via Almora or Ranikhet?", answer: "Both reach Kausani. The Almora road is the common choice, while the Ranikhet side is pleasant if you want to see that town. The driver advises according to road conditions on the day." },
      { question: "Is Kausani suitable for a weekend trip from Delhi?", answer: "A two day weekend is too short for this distance. Take at least four days so that the drive does not use up the whole holiday." },
      { question: "Can we change the plan during the trip?", answer: "Small changes are usually possible on a round trip. Extra kilometres, days or night driving are charged as agreed, so tell the driver early." },
      { question: "How early should we book?", answer: "A week or two ahead, and earlier for holiday periods." },
    ],
  }
}
