// Delhi → Rishikesh for 2027: freshly written copy; the fare table comes from the generated doc.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiRishikeshDoc(base: RouteDocContent): RouteDocContent {
  return {
    ...base,
    h1: "Delhi to Rishikesh Taxi Service & Cab Fare",
    heroImage: { src: "/tour-photos/laxman-jhula-rishikesh-bridge-over-the-ganga.jpg", alt: "Laxman Jhula bridge over the green Ganga in Rishikesh with temples and hills behind", position: "55% 50%" },
    tagline: "Private Car for Rafting, Yoga, Neelkanth and Ganga Aarti",
    distance: "240–250 km",
    travelTime: "5–6 hours",
    metaTitle: "Delhi to Rishikesh Cab & Taxi 2027 | One Way from ₹3,800",
    metaDescription: "Delhi to Rishikesh taxi from ₹3,800 one way: 240–250 km, 5–6 hours. Rafting weekend, Neelkanth and airport cab, Ardh Kumbh 2027 tips and route map.",
    metaKeywords: [
      "delhi to rishikesh cab", "delhi to rishikesh taxi", "delhi to rishikesh cab service", "delhi to rishikesh taxi fare", "delhi to rishikesh one way taxi",
      "delhi to rishikesh one way cab", "delhi to rishikesh round trip cab", "delhi to rishikesh distance by road", "delhi to rishikesh travel time",
      "delhi airport to rishikesh taxi", "noida to rishikesh cab", "gurgaon to rishikesh taxi", "delhi to rishikesh weekend trip",
      "delhi to rishikesh rafting trip by cab", "delhi to rishikesh tempo traveller", "delhi to rishikesh innova crysta",
      "delhi to neelkanth mahadev taxi", "delhi to rishikesh haridwar tour by cab", "rishikesh ardh kumbh 2027 cab",
    ],
    updated: "2026-12-24",
    intro: `Rafting on Saturday, the aarti by evening, a yoga class before breakfast: a **Delhi to Rishikesh cab** makes that kind of short break workable, because nothing depends on a train timing or a bus stand. The journey is about **240–250 km** and usually takes **5 to 6 hours**.

**Go India Cab** offers this route in hatchbacks, sedans, Ertiga, Innova Crysta and Tempo Travellers. Read on for the 2027 fare list, road choices, pickup from across NCR, weekend and longer itineraries, what to expect at the river and how to book without surprises.`,
    sections: [
      h2("Delhi to Rishikesh Taxi: The Short Answer", `• **How far:** about 240–250 km.
• **How long:** 5 to 6 hours in normal traffic.
• **Lowest one-way fare:** ₹3,800.
• **Round trip from:** ₹7,000.
• **Vehicles:** 4 seaters up to a 16 seater traveller.
• **To book:** +91-9792-000-555, call at any hour.`),
      h2("Which Route Does a Delhi to Rishikesh Cab Take?", `There are two practical choices, and the better one depends on your pickup point and the day.

**Via Meerut.** The car takes the Delhi–Meerut Expressway, continues by Muzaffarnagar and Roorkee to Haridwar and then runs up beside the hills to Rishikesh. It is familiar, well supplied with food stops and good for anyone who also wants a short halt at Haridwar.

**Via the Delhi–Dehradun Expressway.** This runs through Baghpat and Saharanpur towards Dehradun, from where a link leads to Rishikesh. It can be quick from East and North East Delhi.

Ask for your preference while booking, or leave it to the driver, who can check traffic on the morning. Either way, the last few kilometres into town are the slowest, particularly near Tapovan and the bridges on a busy weekend.`),
      h3("Delhi to Rishikesh travel time: what changes it?", `A clear weekday morning gives the shortest run. Add time for Friday evening departures, long weekends, the summer rafting rush, the Kanwar season and major bathing days at Haridwar, which affect this road as well. For a fixed activity slot, such as a 2 pm rafting start, leave a full hour of margin.`),
      h3("When should you leave Delhi?", `Leave between **4.30 and 6 am** to arrive before lunch and use the first day properly. Office goers often start on Friday night instead. That works if your stay accepts late check-in and you do not mind traffic in the first hour. Tell us the plan in advance so the driver is rested.`),
      h2("Delhi to Rishikesh Cab Fare 2027", `Rates depend on the car and trip type. The ranges here are indicative; your date, pickup locality, number of days and local running decide the final figure, which you receive before the journey.`),
      { title: "Delhi to Rishikesh Taxi Price List", level: 3, content: "", fareTable: true },
      h3("What may be charged on top?", `Unless the quote says they are included, budget for highway tolls, parking, state entry charges, night driving, driver allowance and GST. Published car toll estimates for the Meerut side are roughly ₹300–₹340 one way, but plazas and rates change, and they accept FASTag. The expressway toll differs.`),
      h3("Why do online Rishikesh fares vary so much?", `Some advertised prices are for a bare drop with tolls and taxes added later, some are for a shared or small car and some change with demand. When comparing, ask each company for the total for your own date, the car model and the list of extras. A clear total is worth more than a low first number.`),
      h2("Delhi to Rishikesh One Way Cab", `Book **one way** when you are joining a yoga teacher training, spending a week at an ashram, working from a café for a while, starting a trek or moving on to the hills with someone else. You pay for the drop and the booking is complete on arrival.

The return can be arranged separately as a Rishikesh to Delhi one way ride. Send the exact pickup place. Cars cannot reach many lanes on the far side of the Ganga, so you may need to walk with your bags or take a local ride to the meeting point.`),
      h2("Delhi to Rishikesh Round Trip and Same Day Visit", `A **round trip** keeps one car with you for the whole plan, which is useful for Neelkanth, rafting drop points and a stop at Haridwar on the way home. Extra days and kilometres are agreed at the start.

A **same day return** means close to 500 km and ten to twelve hours of road. It suits a single purpose, such as a short rafting stretch or a visit to family, with a 4 am start. It does not suit a day that includes sightseeing and the evening aarti. If you can spare a night, spend it.`),
      h2("Delhi to Rishikesh Weekend Trip by Cab", `**Saturday**
• 5 am pickup and breakfast on the highway.
• Check in near Tapovan or your camp by noon.
• Rest, then walk the riverside.
• Evening aarti at Triveni Ghat or Parmarth Niketan.

**Sunday**
• Early rafting or a visit to Neelkanth.
• Quick lunch and check out.
• Leave by 2 pm to reach Delhi at night.

Do not try to fit rafting, bungee and Neelkanth into one morning. Pick one and enjoy it.`),
      h2("3 to 4 Day Rishikesh Itinerary from Delhi", `• **Day 1:** drive up, settle in, sunset by the river.
• **Day 2:** yoga at dawn, Beatles Ashram, cafés and the aarti.
• **Day 3:** Neelkanth Mahadev in the morning and Vashishta Cave or rafting later.
• **Day 4:** breakfast, a halt at Haridwar and back to Delhi.

With a fifth day you can continue to Devprayag, where the Alaknanda and Bhagirathi join, or towards Dehradun and Mussoorie. See our [Delhi to Dehradun cab](/delhi-to-dehradun-cab-service) page for that leg.`),
      h2("Rafting Trip from Delhi to Rishikesh by Cab", `Rafting is run by registered local operators, not by the cab company. Popular stretches start from places such as **Brahmpuri**, **Shivpuri** and **Marine Drive** and finish near town. Longer stretches take more of the day.

The season usually pauses from around July to mid September because of the monsoon, and can stop at short notice if the water rises. Before paying, check the operator's licence, wear the helmet and life jacket properly and tell the guide if you cannot swim or have a heart, back or pregnancy concern.

Ask your driver where the rafting vehicle will collect you. Keep a full change of clothes in the car and leave phones and jewellery locked away.`),
      h2("Camping, Bungee and Trekking Near Rishikesh", `Camps sit mostly upstream towards Shivpuri and in the side valleys. Confirm that the site is permitted and check whether a car can reach it or you must walk down.

The fixed bungee platform at Mohan Chatti has age, weight and health limits and usually needs a booked slot. Allow time for the drive and the queue.

Short walks lead to **Neer Garh** waterfall and other streams. Wear shoes with grip and return before dark. If an activity is the reason for your trip, book it first and then fix the cab timing around it.`),
      h2("Rishikesh Sightseeing by Taxi", `**Triveni Ghat** is the main bathing ghat in town, with a well attended evening aarti. **Parmarth Niketan**, across the river, holds a calmer ceremony with chanting.

**Ram Jhula** and the newer crossings link the two banks on foot. The old **Lakshman Jhula** was closed to crossing some years ago, so ask locally which bridge is open and do not rely on old blog directions.

**Chaurasi Kutia**, known as the Beatles Ashram, has painted walls and quiet forest paths. There is an entry ticket and fixed timing.

**Vashishta Cave**, upstream on the Badrinath road, is a peaceful meditation spot by the river.

Traffic police restrict cars in some lanes, so the driver may drop you at a parking area and wait there.`),
      h2("Delhi to Neelkanth Mahadev Taxi", `Neelkanth Mahadev is a much visited Shiva temple in the hills, around an hour or more from Rishikesh by a winding road. Devotees include it on the second morning of a weekend.

Start early, since queues and parking build up through the day, and during Shravan the wait can be very long. If anyone suffers from motion sickness, keep breakfast light and sit them in front. Confirm whether your Delhi vehicle will go up or a local taxi is required on that date, as restrictions are sometimes applied on peak days.`),
      h2("Delhi Airport to Rishikesh Taxi", `Travellers landing at **IGI Airport**, including yoga students from abroad, can be driven straight to their ashram. We need your arrival details and the name of your Rishikesh ashram or hotel.

A morning landing is ideal. If you arrive at night, decide whether to travel at once and sleep in the car, or rest in Delhi and start at dawn; check that your ashram opens its gate at the hour you expect to arrive. Keep your passport handy for check-in. Domestic flyers may prefer **Jolly Grant airport**, which is under an hour from Rishikesh.`),
      h2("Noida, Gurgaon, Ghaziabad and Faridabad to Rishikesh", `Doorstep pickup covers the whole region. **Noida, Ghaziabad and East Delhi** are well placed for both expressways. **Gurgaon and Faridabad** should start earlier, since crossing the city takes time. In **West and North Delhi**, the Baghpat side is often convenient.

For a friends' trip with scattered homes, choose one meeting point to save the first hour. If separate pickups are needed, list each address so that the sequence is planned.`),
      h2("Best Cab for Delhi to Rishikesh", `• **Hatchback:** a solo traveller or a couple with light bags.
• **Sedan:** up to three adults who want comfort and a boot.
• **Ertiga:** friends with rucksacks or a family of five.
• **Innova Crysta:** parents, long stays and heavy luggage.

The highway is flat, but side trips climb, so avoid overloading a small car if Neelkanth is on your list. Yoga students with large suitcases and mats should say so while booking.`),
      h2("Delhi to Rishikesh Tempo Traveller for Groups", `Office offsites, college rafting trips and satsang groups travel more easily in one **Tempo Traveller**. Everyone arrives together and the activity operator deals with a single arrival time. It is priced by seats and days, as the table shows.

Appoint one coordinator, collect payments before the trip and check that the camp or hotel has space where the vehicle can stop. See [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi) for sizes.`),
      h2("Rishikesh and Haridwar in the Ardh Kumbh Season 2027", `The **Haridwar Ardh Kumbh** is widely listed from **14 January to 20 April 2027**. Rishikesh is close enough to feel it: heavier traffic, busy hotels and possible diversions on big bathing days such as those around Mahashivratri in March and Mesh Sankranti in April.

Verify dates and road notices on official Uttarakhand channels. In that period, start a day early, book the room before the car and do not plan a tight return on a snan day. If you want to bathe at Haridwar too, read our [Delhi to Haridwar cab](/delhi-to-haridwar-cab-service) guide.`),
      h2("Best Time to Visit Rishikesh", `**October and November** bring clear water, mild days and a lively rafting season.

**December to February** is cool, with cold mornings and fog on the plains that can slow the drive. The town is calm and good for yoga.

**March to June** is warm to hot and the busiest, with rafting in full swing and the Char Dham rush passing through.

**July to September** is rainy and green. Rafting mostly stops, and the river should be treated with great caution.`),
      h2("Rules, Safety and Local Customs", `Rishikesh is a holy town. Meat and alcohol are prohibited, and modest dress is expected at ghats and ashrams.

The Ganga here is cold and fast. Bathe only at marked ghats, hold the chains and never swim out from a beach to impress friends. Keep your litter with you.

On the road, belts on in every seat, no loud distraction for the driver and no pressure to overtake. Carry identity cards, and note the number 112 for emergencies.`),
      h2("Packing List for a Rishikesh Road Trip", `• Quick drying clothes and a towel for the river.
• Sandals with a strap and shoes with grip.
• A light jacket, and warm layers in winter.
• Sunscreen, cap and water bottle.
• Regular medicines and motion sickness tablets if advised.
• A waterproof pouch, charger and some cash.

Pack wet gear in a separate bag for the ride home.`),
      h2("Delhi to Rishikesh by Cab, Train, Bus or Flight?", `**Train:** direct options to Rishikesh are limited; many travellers get down at Haridwar and take a taxi onwards.

**Bus:** inexpensive and frequent, but you arrive at a bus stand with your luggage and still need a ride.

**Flight:** quick to Jolly Grant, though airport time at both ends reduces the gain.

**Cab:** door to door, leaves when you want and stops when you ask. Split among four, it is often reasonable for a weekend.`),
      h2("Where to Stay and Where the Cab Drops You", `**Tapovan** is popular with rafters and café lovers. **Ram Jhula** and Swarg Ashram suit those who want ashrams and quiet lanes. The **town centre** near Triveni Ghat is easiest by car and handy for elders. Riverside camps upstream suit groups.

Before booking, ask your host whether a car reaches the door. Share the map pin with us; where the lane is closed to cars, the driver stops at the nearest permitted spot.`),
      h2("Travelling to Rishikesh with Family, as a Couple or Solo", `**Families** do well with a central hotel, one main outing a day and a gentle aarti evening. Children have age limits for rafting, so ask before promising it to them.

**Couples** often choose a quieter stay above the river. A sedan is plenty, and a slow second day with a café breakfast and a walk is better than a packed schedule.

**Senior citizens** should ask for a ground floor room, a hotel with car access and an Innova Crysta. Ghat steps can be slippery, so hold the rail and go before the evening crowd builds.

**Solo travellers**, including women travelling alone, can share the driver name, car number and arrival time with someone at home. Ask for a daytime journey if you prefer it.`),
      h2("Char Dham Yatra Starting from Rishikesh", `Rishikesh is a long established starting point for the Char Dham. Pilgrims drive up from Delhi, rest one night and set off for Yamunotri, Gangotri, Kedarnath and Badrinath with a fresh start.

The yatra is a separate journey of many days, governed by temple opening dates, registration and weather. Book it as its own trip and do not add a single Dham casually to a weekend. Our [Rishikesh to Char Dham Yatra taxi](/rishikesh-to-char-dham-yatra-taxi) page explains the plan.`),
      h2("Yoga and Ashram Stays: Planning Your Arrival", `Many visitors come for a course that lasts a week or a month, and their needs differ from a weekend group. Ask your school or ashram for its **check-in hours**, gate closing time and the nearest point a vehicle can reach, and pass all three to us.

Aim to arrive in daylight, preferably a day before classes begin, so you can rest after the road and buy what you have forgotten. Courses often start very early in the morning. Carry a modest set of clothes, any personal medicine and a small torch.

At the end of the course, book the return ride a few days ahead. Give the hour you will be free, not the hour you hope to be free, and keep some margin if you have a flight from Delhi the same evening.`),
      h2("Where to Halt on the Delhi to Rishikesh Highway", `Most cars need one full meal stop. On the Meerut side, the stretch around **Khatauli and Muzaffarnagar** has family restaurants with parking and washrooms. **Roorkee** is handy for a last tea before the hills come into view. On the expressway, stop only at marked service areas.

Eat lightly if rafting or a hill drive follows the same day. Passengers who feel unwell should say so early, as it is easier to pull over at a proper place than on a busy bypass. Keep the car's rear seat free of loose items that slide about when braking.`),
      h2("How to Book Your Delhi to Rishikesh Cab", `1. Give the date, pickup address and drop point.
2. Decide whether you need the car only up to Rishikesh or back too.
3. State passengers and bags.
4. List rafting, Neelkanth or Haridwar if wanted.
5. Read through the written Rishikesh fare and what it covers.
6. Your Rishikesh driver is introduced by name and car number beforehand.

Phone **+91-9792-000-555** or use the form here. Weekends from March to June and the Ardh Kumbh period fill early.`),
    ],
    faqs: [
      { question: "What is the Delhi to Rishikesh cab fare in 2027?", answer: "One-way fares start at ₹3,800 in a hatchback and a sedan is about ₹5,000 to ₹6,500. Round trips start at ₹7,000. Toll, parking and other charges are extra unless the quote includes them." },
      { question: "What is the distance from Delhi to Rishikesh by road?", answer: "About 240–250 km, depending on route and pickup point." },
      { question: "How many hours is it to Rishikesh by taxi?", answer: "Usually 5 to 6 hours. Weekends and bathing days can add time." },
      { question: "Is a one way cab to Rishikesh available?", answer: "Yes, in both directions." },
      { question: "Can we go to Rishikesh and return the same day?", answer: "It is possible with a very early start, but it means about 500 km in one day. An overnight stay is better." },
      { question: "Is rafting included in the cab fare?", answer: "No. Rafting is booked with a registered local operator. The cab takes you to Rishikesh and to agreed points." },
      { question: "Can the taxi go to Neelkanth Mahadev?", answer: "Usually yes. On peak days local rules may require a different vehicle, so confirm beforehand." },
      { question: "Do you pick up from Delhi Airport?", answer: "Yes. Airport to Rishikesh is a common request; just state when you land." },
      { question: "Which car is best for a group of friends?", answer: "An Ertiga for up to five with rucksacks, or a Tempo Traveller for larger groups." },
      { question: "Can we stop at Haridwar on the way?", answer: "Yes. Mention it while booking so waiting time can be planned." },
      { question: "Will the cab drop us at our ashram across the river?", answer: "It goes as far as cars are allowed. The last part may be on foot." },
      { question: "Is toll included in the Delhi to Rishikesh fare?", answer: "Rishikesh fares are usually quoted before toll, so check your quote. Keep receipts where they are issued and check the parking and night charge lines as well." },
      { question: "Can the driver wait while we raft?", answer: "On a round trip the car stays with you, so the driver can wait at an agreed point. On a one way booking, waiting is not part of the fare and must be arranged in advance." },
      { question: "Is Rishikesh a good trip for elders?", answer: "Yes, with a hotel a car can reach, short outings and an early ghat visit. Choose a roomy vehicle and plan a meal halt on the way." },
      { question: "How early should we book?", answer: "A few days ahead is fine in quiet weeks; book earlier for long weekends, May and June and the Ardh Kumbh season." },
    ],
  }
}
