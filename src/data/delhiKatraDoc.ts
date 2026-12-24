// Delhi → Katra: yatra-focused copy. Only the ₹9,000 starting fare is published, so other prices stay "On request".
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiKatraDoc(): RouteDocContent {
  const onRequest = (carType: string, capacity: string) => ({ carType, capacity, oneWay: "On request", roundTrip: "On request", extraKm: "On request" })

  return {
    destination: "Katra",
    state: "Jammu & Kashmir",
    region: "Jammu and Kashmir",
    h1: "Jai Mata Di! Your Vaishno Devi Yatra Begins with a Car at Your Delhi Gate",
    tagline: "Pilgrimage Taxi to the Base of the Trikuta Hills",
    distance: "630 km",
    travelTime: "11–13 hours",
    roads: ["Delhi → Karnal → Ambala → Ludhiana → Jalandhar → Pathankot → Samba → Katra"],
    metaTitle: "Delhi to Katra Taxi Fare 2027 | Vaishno Devi Cab",
    metaDescription: "Delhi to Katra cab for Vaishno Devi from ₹9,000 one way: about 630 km, 11–13 hours. Yatra card rules, vehicle list, quote guide and route map, 2027.",
    metaKeywords: [
      "delhi to katra cab", "delhi to katra taxi", "delhi to katra taxi fare", "delhi to katra cab price",
      "delhi to vaishno devi taxi", "delhi to vaishno devi cab", "delhi to katra by road", "delhi to katra distance by car",
      "delhi to katra one way taxi", "delhi to katra round trip cab", "delhi airport to katra taxi", "gurgaon to katra cab",
      "noida to katra taxi", "delhi to katra innova", "delhi to vaishno devi tempo traveller", "vaishno devi yatra by car from delhi 2027",
    ],
    updated: "2026-12-24",
    intro: `For lakhs of families the year has one fixed wish: darshan of Mata Vaishno Devi. The walk up the Trikuta hills is the sacred part; the journey to the foot of them need not be a struggle. A **Delhi to Katra cab** picks up your whole group at home and drops you at your lodge, a short distance from where the climb starts.

Katra is about **630 km** from Delhi, roughly **11 to 13 hours** by road. **Go India Cab** publishes a starting one way fare of **₹9,000**; other vehicles and return yatras are quoted for your dates. This guide covers the cars, the road, the yatra card, the track and its stages, ways up for those who cannot walk, what to carry and how to plan the days so that devotion is not spoiled by exhaustion.`,
    sections: [
      h2("Delhi to Katra Yatra at a Glance", `• **Kilometres by road:** about 630.
• **Hours on the move:** 11 to 13 with breaks.
• **Published one way start:** ₹9,000.
• **Walk from Katra to the Bhawan:** about 12 to 13 km one way.
• **Essential before climbing:** an RFID yatra card for every pilgrim.
• **Cab bookings:** +91-9792-000-555.`),
      h2("Delhi to Katra Cab Price List", `Only the starting fare below is a published figure. Everything marked on request is priced for your date, pickup point and number of days, then given to you in writing.`),
      { title: "Katra Fare Table", level: 3, content: "", fareTable: true },
      h3("What decides your yatra fare?", `1. The size and model of the car.
2. A drop only, or a return with waiting days.
3. How many nights the driver stays near Katra.
4. Extra visits such as Shiv Khori, Patnitop or Jammu temples.
5. Your area of pickup in Delhi NCR.
6. Demand around Navratri, holidays and the New Year.

Mention all six when you enquire, so the number you hear is the number you pay.`),
      h3("Costs to ask about", `Highway toll, entry or permit charges for the states crossed, parking at Katra, the driver's daily allowance, late night running and GST. Ask which are inside the fare. Pony, porter, battery car, ropeway and helicopter charges are never part of a cab fare.`),
      h2("Which Vehicle for a Family Yatra?", `Choose for the return journey, when legs are sore and everyone wants to stretch out.`),
      h3("Sedan", `Suits two or three devotees with modest bags. Economical and steady on the highway.`),
      h3("Ertiga", `A good family car for four or five, with flexible space behind for bags and offerings.`),
      h3("Innova Crysta", `The most forgiving after the climb. Elders can step in easily and recline a little on the long ride home.`),
      h3("Tempo Traveller", `For joint families, mandals and neighbourhood groups. Agree the seat count, luggage arrangement and parking point in Katra before booking. Seating options are on our [group van hire](/tempo-traveller-on-rent-in-delhi) page.`),
      h2("The Route to the Trikuta Foothills", `The car leaves Delhi northwards past Sonipat and Panipat to Karnal and Ambala, crosses Punjab by Ludhiana and Jalandhar, and reaches Pathankot. After entering Jammu and Kashmir it runs by Kathua and Samba, then turns towards Katra, often bypassing the crowded centre of Jammu.

Expressway sections toward Katra are being built and opened in stages, so the exact path on your date may differ. The driver chooses what is open and sensible.`),
      h3("When should you leave Delhi?", `A four o'clock start usually brings you to Katra by late afternoon, with time to collect your card, eat and sleep. An overnight run is common among pilgrims, but walking thirteen kilometres after a sleepless night is hard on anyone. If you travel by night, book a room and rest first.`),
      h2("The RFID Yatra Card: Rules to Know", `Registration is free and is issued only by the Shri Mata Vaishno Devi Shrine Board. Every pilgrim, including children, needs an individual card. You can register on the official portal and collect the RFID card at Katra, or register at the counters there, carrying a government photo identity card.

There are time limits for starting the walk after the card is issued and for returning, and the Board may pause registration when crowds are heavy. These limits have been revised at times, so read the current notice on the official website. Do not pay any agent who claims to sell the card.`),
      h2("The Walk from Katra to the Bhawan", `The yatra starts near **Ban Ganga**, passes **Charan Paduka** and reaches **Ardhkuwari** around the middle, where many devotees rest or visit the cave shrine after waiting their turn. From there the climb continues by Sanjichhat towards the **Bhawan**, where darshan of the three sacred pindies takes place.

The **Tarakote Marg** is a newer alternative over part of the lower climb, with a gentler feel. Which gate and track is open can depend on arrangements of the day, so follow Shrine Board staff and signs.`),
      h3("Bhairon Temple", `Tradition holds that the yatra is complete after darshan at **Bhairon Nath**, above the Bhawan. The stretch is short but steep. A passenger ropeway operates between the two when conditions allow, which spares tired knees.`),
      h2("Helicopter, Battery Car, Pony and Porter", `**Helicopter** seats run between Katra and Sanjichhat. They are limited, booked through the Shrine Board's official channel and cancelled in poor weather. From Sanjichhat there is still a walk.

**Battery vehicles** serve part of the upper route, mainly for elderly and disabled pilgrims, subject to availability.

**Ponies, palanquins and porters** are available at registered rates. Check the person's registration and agree the charge at the official rate before starting.`),
      h2("What to Carry and What to Leave", `Wear broken in shoes with grip. Carry a light jacket even in summer, woollens in winter, a raincoat in the monsoon, personal medicines and your identity card. Keep the bag small, because you will feel every extra kilo after the first hour.

Some items are restricted near the Bhawan and lockers are used for belongings. Leave valuables, large bags and anything prohibited at your lodge or in the locked car by agreement with the driver.`),
      h2("A Three Day Vaishno Devi Plan", `• **Day one:** drive from Delhi, collect the card if permitted, sleep early.
• **Day two:** climb, darshan, Bhairon and descent, or halt on the hill where rules allow.
• **Day three:** rest in the morning and drive back.

This is tight. A fourth day lets the body recover and adds room for queues and rain.`),
      h2("A Four or Five Day Plan with More Darshan", `After the main yatra you might visit **Shiv Khori**, the cave shrine of Shiva, or spend a day in the cooler air at **Patnitop**. In Jammu city, **Raghunath Temple** and **Bahu Fort** fit on the way back. Each needs to be in the quote. Our [Delhi to Jammu cab](/delhi-to-jammu-cab-service) page describes the city.`),
      h2("Navratri, New Year and Summer Crowds", `Chaitra and Sharad Navratri, the days around New Year and the school holidays draw immense numbers. Rooms, helicopter seats and even registration can run short. Plan these trips well ahead, keep an extra day and be patient in queues.

Late winter weekdays are comparatively calm, though the cold on the hill is real.`),
      h2("Season by Season on the Hill", `**March to June:** warm in Katra, pleasant higher up, busy in holidays.

**July and August:** rain brings slippery paths and the risk of slides; the yatra can be halted.

**September to November:** clear weather and the autumn festival rush.

**December to February:** cold nights, occasional snow near the top and fog on the highway from Delhi.`),
      h2("Senior Citizens and Children on the Yatra", `Get a doctor's opinion for heart, lung, blood pressure or knee trouble. Let elders use the helicopter, battery car or pony without feeling it lessens the pilgrimage. Keep children's hands held in crowds, write a phone number inside their clothing and fix a meeting point. Rest often and drink water in small amounts.`),
      h2("Staying in Katra", `Lodges range from simple dharamshalas to full hotels, many within reach of the bus stand and registration counter. Ask whether the car can reach the door, where it will be parked, whether hot water is available and how check in works for early or late arrivals. The Shrine Board also runs accommodation that must be booked officially.`),
      h2("Phones and Identity in Jammu and Kashmir", `A prepaid connection bought in another state will usually not work here, so bring a postpaid number if someone in the family has one. Save your lodge address and the driver's number on paper too. Carry original photo identity for every adult; highway security checks and hotel registration ask for it.`),
      h2("Pickup Across Delhi NCR", `The yatra car can start from any home or hotel in Delhi, Noida, Ghaziabad, Gurugram or Faridabad, from IGI Airport or a railway station. Where several households travel together, one meeting point saves an hour of city driving. For flights, send the number and arrival time in advance.`),
      h2("The Story Pilgrims Carry Up the Hill", `The shrine sits in a cave on the Trikuta mountain, where the Goddess is worshipped as three natural rock forms called pindies, understood as Maha Kali, Maha Lakshmi and Maha Saraswati. Popular tradition tells of Vaishnavi, pursued by Bhairon Nath, resting at places along the way that pilgrims still honour: Ban Ganga, Charan Paduka and Ardhkuwari.

At the end of the pursuit Bhairon was granted forgiveness, which is why many visit his temple after the main darshan. Telling children this story on the drive up turns a long day in the car into preparation, and the names along the track then mean something when they appear.`),
      h2("How to Prepare Your Body Before the Trip", `Thirteen kilometres uphill is a serious walk for someone who sits at a desk. Two or three weeks before leaving, walk a little further each evening and climb stairs where you can. Break in the shoes you plan to wear. Check blood pressure and sugar if you have a history, and ask your doctor about your regular doses on a long walking day.

On the climb, set a slow steady pace and rest before you are exhausted. Coming down is harder on the knees than going up, so keep some strength in reserve.`),
      h2("Darshan Etiquette and Queues", `At the Bhawan, pilgrims are guided in queues and groups. Follow the instructions of the staff, keep your card and group together and do not push. Time inside the cave area is short, so settle your mind while waiting.

Offerings are accepted as the Board permits, and some items cannot be carried in. Photography and phones are restricted in sensitive areas. Use the lockers and cloak rooms provided, and note the locker number so nobody searches for it in the dark. Patience is part of the offering on a crowded day.`),
      h2("Planning for a Large Joint Family", `Three generations on one yatra need a coordinator. Keep a list with each person's name, age, card status, phone and medicines. Split into pairs on the track so nobody walks alone, and agree where to regroup at Ardhkuwari and the Bhawan.

For the road, compare one group van against two cars. A van keeps everyone together and singing; two cars give flexibility if part of the family wants to return early. Ask for both quotes and decide at home, not on the pavement on the morning of departure.`),
      h2("Budget for the Whole Pilgrimage", `Write down the cab fare as quoted, toll, state charges, parking, driver allowance, lodging, food, and then the hill services: pony, porter, battery car, ropeway or helicopter. These last items can exceed what families expect, especially for several elders.

Keep some cash, divided between two adults. Fix a sum for prasad and shopping before you reach the bazaar. Katra is known for walnuts, dry fruit and chunni offerings, so keep a corner of the boot free for the way home.`),
      h2("If the Weather Stops the Yatra", `Heavy rain, landslides or crowd limits can pause movement on the track, and helicopter services stop readily in cloud. Treat this as part of hill travel. Wait at a safe shelter or your lodge, follow Shrine Board announcements and do not take unofficial shortcuts.

Tell the driver early if you need an extra night. Halt days are charged as agreed, so ask for that rate at booking time and nothing will surprise you. A flexible return is worth more than a cheap fixed plan.`),
      h2("One Way by Road, Return by Train or Air", `Some devotees drive up so elders travel in comfort and come back by train from the Katra railway station, or fly from Jammu. Others do the reverse. Both work, provided you book the confirmed seat first and then the car for the other leg.

A drop fare is not half of a return, since the car has to travel back. Compare the drop plus tickets for everyone against a return cab, and include station transfers in the sum.`),
      h2("Before the Climb: A Night Checklist", `Charge phones and a power bank. Lay out cards, identity, shoes and socks. Pack one small bag per adult with water, medicine, a light layer and a dry pair of socks. Tell the lodge when you expect to return and ask the driver to keep the phone on.

Eat a light dinner and sleep early. Many pilgrims set out before dawn or in the evening to avoid heat; choose the hour that suits the weakest walker in your group.`),
      h2("Devotees Travelling from Abroad", `Many overseas families time their India visit around this darshan. Foreign nationals and NRIs need passport and visa details for registration and hotel check in, and should read the current rules for visitors on the official website before travelling. A local phone number helps, as international roaming and foreign numbers may behave differently in the region.

Allow a full day to recover from a long flight before the road journey, and another before the climb. A relative in India can request the cab on your behalf with your flight and lodge details.`),
      h2("Accessibility and Special Needs", `Pilgrims with limited mobility can ask about battery vehicles, palanquins, helicopter seats and any priority arrangements the Shrine Board offers. Availability differs by day, so confirm on arrival instead of assuming. Carry medical papers and a folding stick.

In the car, ask for an Innova for its easier entry and mention a wheelchair while booking, so space is kept for it. Plan longer halts on the highway and a ground floor room in Katra. A companion who stays at the lodge with anyone not climbing is a kind arrangement.`),
      h2("Keeping the Hills Clean", `The track passes through a living forest and lakhs of feet. Use the bins and drinking water points, avoid throwing wrappers or wet wipes down the slope and refill a bottle instead of buying many. Do not feed monkeys. Walk on the marked side for ponies and pedestrians. Leaving the path as you would leave a temple courtyard is a quiet form of seva.`),
      h2("Staying in Touch with Family", `Before climbing, give one relative at home your lodge name, card group details and the time you expect to be down. Decide what to do if the group separates: wait at the next marked point, not turn back alone. Announcement and help centres exist on the route. Keep a written list of numbers, because a flat battery takes the contact list with it.`),
      h2("Questions to Settle With the Cab Desk", `Before any advance, ask which car model will come, whether the fare is for a drop or a return, how many waiting days it includes and what an extra halt costs. Ask where the car will park in Katra, how you will reach the driver if your phone does not work and what happens if the yatra is paused by weather.

Also ask how cancellation and date changes are treated, since leave and health can change at short notice. Put the answers in a single message. A yatra is a family vow, and clear terms keep money worries out of it.`),
      h2("Booking Your Yatra Cab", `1. Share the travel date and pickup address.
2. Say how many adults, children and elders are going.
3. Choose a drop, or a return with waiting days.
4. List any extra darshan stops.
5. Read the written fare with its exclusions.
6. Keep your yatra driver's name and car plate handy.

Yatra bookings are taken on **+91-9792-000-555** and on the enquiry form. For Navratri, book several weeks ahead.`),
      h2("On the Way Home", `Do not set off the minute you come down. Sleep first; tired pilgrims and a tired driver make a poor start. Keep prasad packed where it stays clean, check that nothing is left in lockers or rooms and leave after a proper meal. Break the drive every few hours so stiff legs can move. If someone must reach work the next morning, add a day now and not at the last moment.`),
      h2("Food and Fasting on the Yatra", `Vegetarian food is served in Katra and at points along the track. Those keeping a fast should still take water and should not fast through a climb if they have diabetes or blood pressure trouble. On the highway, dhabas between Karnal and Pathankot offer satvik plates if you ask.`),
      h2("Mistakes First Time Pilgrims Make", `Wearing new shoes. Starting the climb without sleep. Assuming the card can be bought from a tout. Counting on a helicopter seat without a booking. Leaving no spare day. Carrying a heavy bag uphill. Accepting a fare on the phone without written inclusions. Every one of these is easy to avoid.`),
    ],
    faqs: [
      { question: "How much does a taxi from Delhi to Katra cost?", answer: "A drop to Katra is published from ₹9,000. Larger cars and return yatras are quoted for your dates." },
      { question: "How far is Katra from Delhi by road?", answer: "About 630 km, through Ambala, Ludhiana, Jalandhar, Pathankot and Samba." },
      { question: "How many hours does it take to reach Katra by cab?", answer: "Around 11 to 13 hours with meal breaks. Fog and festival traffic can extend it." },
      { question: "Can a cab take us up to Vaishno Devi temple?", answer: "No. Vehicles stop at Katra; the shrine is reached on foot, by pony or palanquin, or partly by helicopter." },
      { question: "Is the yatra card compulsory?", answer: "Yes, every pilgrim needs an RFID card. Registration is free through the Shrine Board." },
      { question: "How long is the walk from Katra to the Bhawan?", answer: "About 12 to 13 km one way. Most people take several hours each way." },
      { question: "Can elderly parents do the yatra?", answer: "Many do, using helicopter, battery car or pony services. A doctor's advice is sensible first." },
      { question: "Is a return cab better than a one way drop?", answer: "A return keeps your car and driver for the journey home. A drop suits those going back by train or air." },
      { question: "Will prepaid mobile numbers work at Katra?", answer: "Generally not if issued outside Jammu and Kashmir. Carry a postpaid connection if possible." },
      { question: "Can we add Shiv Khori to the trip?", answer: "Yes, include it while booking. It needs most of a day and adds kilometres." },
      { question: "When is the yatra least crowded?", answer: "Weekdays outside Navratri, New Year and school holidays are usually calmer." },
      { question: "Do you pick up pilgrims from Delhi Airport?", answer: "Yes, share the flight number and the driver meets you at arrivals." },
      { question: "Is the yatra open at night?", answer: "Pilgrims walk at all hours on most days, but the Shrine Board can restrict movement. Check the current notice." },
      { question: "Where does the driver wait during darshan?", answer: "At or near Katra, as agreed. The waiting days and allowance appear in your quote." },
      { question: "How early should a Navratri cab be booked?", answer: "Several weeks ahead, along with rooms and helicopter seats." },
      { question: "What is Ardhkuwari?", answer: "It is the halfway point of the climb, with a sacred cave. Many pilgrims rest there and wait for their darshan turn." },
      { question: "Is it necessary to visit Bhairon temple?", answer: "Tradition holds that darshan there completes the yatra. A ropeway from the Bhawan helps when it is operating." },
      { question: "How fit should one be for the walk?", answer: "An average healthy person can do it at a slow pace. Practise walking beforehand and consult a doctor for any condition." },
      { question: "How many days should we take off for the yatra?", answer: "Three days is the minimum from Delhi, and four is more comfortable." },
      { question: "What if the yatra is stopped due to weather?", answer: "Wait safely and follow Shrine Board announcements. Inform your driver so an extra day can be arranged at the agreed halt rate." },
      { question: "Can NRIs and foreign visitors do the yatra?", answer: "Yes, subject to the current rules. Carry passport and visa details for registration and hotel check in." },
      { question: "Where do we collect the yatra card in Katra?", answer: "At the Shrine Board's registration counters in Katra. Carry your registration slip and a photo identity card." },
      { question: "Can we book only the return from Katra to Delhi?", answer: "Ask for it as a separate quote with your pickup time and lodge address." },
    ],
    fareTable: [
      { carType: "Starting fare (entry car)", capacity: "4 Seater", oneWay: "₹9,000", roundTrip: "On request", extraKm: "On request" },
      onRequest("Sedan (Dzire/Etios)", "4 Seater"),
      onRequest("SUV (Ertiga)", "6 Seater"),
      onRequest("Innova Crysta", "6 Seater"),
      onRequest("Tempo Traveller", "12 Seater"),
    ],
  }
}
