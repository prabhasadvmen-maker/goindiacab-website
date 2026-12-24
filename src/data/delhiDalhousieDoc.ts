// Delhi → Dalhousie for 2027: written from scratch around the five-hill town, Khajjiar and Chamba. Fares come from the generated table.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiDalhousieDoc(base: RouteDocContent): RouteDocContent {
  const t = base.fareTable
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => t.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "560 km, One Car, No Changes: Delhi–Dalhousie Travel Made Easy",
    tagline: "Chauffeur Driven Holidays to Dalhousie, Khajjiar and Chamba",
    distance: "560–580 km",
    travelTime: "10–12 hours",
    roads: ["Delhi → Panipat → Ambala → Ludhiana → Jalandhar → Pathankot → Banikhet → Dalhousie"],
    metaTitle: "Delhi to Dalhousie Taxi Fare 2027 | From ₹8,500",
    metaDescription: "Delhi to Dalhousie taxi from ₹8,500 one way: 560–580 km, 10–12 hours via Pathankot. Price list, car list, per km rates, Khajjiar tips and map, 2027.",
    metaKeywords: [
      "delhi to dalhousie cab", "delhi to dalhousie taxi", "delhi to dalhousie taxi fare", "delhi to dalhousie cab price",
      "delhi to dalhousie by road", "delhi to dalhousie distance by car", "delhi to dalhousie one way cab", "delhi to dalhousie round trip taxi",
      "delhi to dalhousie khajjiar tour by car", "delhi airport to dalhousie taxi", "gurgaon to dalhousie cab", "noida to dalhousie taxi",
      "delhi to chamba cab", "delhi to dalhousie innova", "delhi dalhousie honeymoon package by car", "delhi to dalhousie cab 2027",
    ],
    updated: "2026-12-24",
    intro: `Old stone churches, long level walks cut into the hillside and a line of snow peaks across the valley: Dalhousie rewards people who are willing to travel a little farther. A **Delhi to Dalhousie cab** carries you the whole way in one seat, so nobody drags suitcases across a railway platform or waits for a hill bus at Pathankot.

The town lies about **560–580 km** from the capital, commonly **10 to 12 hours** of travel. **Go India Cab** provides hatchbacks, sedans, Ertiga and Innova cars for drops and return holidays. Read on for the price list, the cars, the road stage by stage, what to see around the five hills, how many nights to keep and what to confirm before paying.`,
    sections: [
      h2("Dalhousie Trip Essentials at a Glance", `• **Road length:** 560–580 km.
• **Time in the car:** 10–12 hours.
• **Last big town on the plains:** Pathankot, roughly 80–85 km short.
• **Entry level one way price:** hatchback, ${t[0]?.oneWay}.
• **Sensible holiday length:** three to four nights.
• **To reserve:** +91-9792-000-555.`),
      h2("The Route, Stage by Stage", `**Stage one, out of Delhi.** The car heads north through Sonipat and Panipat. A start before five avoids the worst of the city.

**Stage two, Haryana into Punjab.** Karnal, Kurukshetra and Ambala pass quickly, with plenty of fuel and food.

**Stage three, the Punjab run.** Ludhiana and Jalandhar can be slow around flyover works and office hours.

**Stage four, Pathankot.** The plains end here. Most travellers take a proper meal and a stretch.

**Stage five, the climb.** The road rises through wooded slopes past Dunera and Banikhet. Bends come one after another and speeds drop.

**Stage six, arrival.** Dalhousie spreads over several hills, so keep your hotel pin ready for the final turns.`),
      h3("Is it better to break the journey?", `Fit adults can manage it in one day. With infants, grandparents or a late start, a night at Pathankot or around Jalandhar is wiser and puts the whole hill section in morning light. Tell us while booking, since a halt changes the number of days on the quote.`),
      h2("Dalhousie Taxi Price List", `Ranges below are indicative. The exact amount follows your dates, pickup point, nights of halt and the sightseeing you want.`),
      { title: "Dalhousie Fare Table", level: 3, content: "", fareTable: true },
      h3("Per car rate list", `${list((r) => `**${r.carType}**, ${r.capacity}: drop ${r.oneWay}, return ${r.roundTrip}, each extra kilometre ${r.extraKm}.`)}

The Khajjiar or Chamba outing adds distance. Name these places at the time of enquiry so they sit inside the quoted figure instead of appearing as extra running at the end.`),
      h3("Charges to clarify in advance", `Toll, state entry fee, parking and late night driving, usually between 10 pm and 6 am, are commonly billed over the basic fare. GST may apply. Ask about the driver's daily allowance and whether it is already counted. A two line message listing included and excluded items prevents most disputes.`),
      h2("Which Car Should You Take to Dalhousie?", `Weigh three things: how many travel, how much they carry and how well they sit for half a day.`),
      h3("Small hatchback", `The thrifty option for two. It parks easily in tight corners of the town but offers little boot room and tires tall passengers.`),
      h3("Sedan class", `Good legroom and a separate luggage boot for two or three adults. A favourite with couples on a first hill holiday together.`),
      h3("Ertiga or similar", `Seats a family of five with soft bags. Raised seating helps children look out, which keeps them settled on the bends.`),
      h3("Innova", `The strongest all rounder for this distance. Elders climb in without stooping, the ride stays composed on broken patches and there is space for woollens.`),
      h2("Five Hills, One Town: Getting Your Bearings", `Dalhousie was laid out in British days across Kathlog, Potreys, Tehra, Bakrota and Balun. Two chowks, **Gandhi Chowk** and **Subhash Chowk**, act as its centres, linked by level roads that are a pleasure on foot.

The two churches, **St. John's** and **St. Francis**, stand near these squares. The **Thandi Sarak** and **Garam Sarak** walks take their names from how much sun they receive. **Subhash Baoli** is a quiet spring linked with Netaji's stay in the town.`),
      h2("Khajjiar Day Trip", `A broad meadow ringed by deodar, with a small pond and an old temple, **Khajjiar** lies a little over twenty kilometres from Dalhousie. The narrow forest road takes longer than the distance suggests. Go early, before the ground fills. Pony rides and adventure stalls are run by local people, so agree the price first. After heavy rain or snow the direct road may close and a longer way is used.`),
      h2("Dainkund, Kalatop and Panchpula", `**Dainkund peak** is reached by a walk along the ridge from the road head, with open views and a shrine to Pholani Devi. It is windy, so carry a layer.

**Kalatop** is a forest sanctuary with a rest house and shaded trails. Vehicle entry is subject to forest rules and a fee.

**Panchpula** is a short outing to streams and a memorial to Sardar Ajit Singh. It is liveliest during and just after the rains.`),
      h2("Chamera Lake and the Old Town of Chamba", `The reservoir at **Chamera** offers boating when operators are running. Further on, **Chamba** sits above the Ravi with the Lakshmi Narayan temples, a large open ground called the Chaugan and a museum of hill painting. It makes a full day from Dalhousie. For a longer stay, see the [Delhi to Chamba cab](/delhi-to-chamba-cab-service) page.`),
      h2("Three Night Holiday Plan", `• **Day one:** drive up, settle in, stroll at Gandhi Chowk.
• **Day two:** Panchpula and Subhash Baoli in the morning, churches and the mall walk later.
• **Day three:** Dainkund, Kalatop and Khajjiar in one loop, if the road is open.
• **Day four:** leave early for Delhi.

Add a fourth night for Chamba. Trying to fit it into day three makes everyone irritable.`),
      h2("Dalhousie for Honeymoon Couples", `Couples choose this town for its unhurried pace. Ask for a room facing the Pir Panjal, check that the heater works and find out how close the car can come to the door. Keep one day entirely free of plans.

With a return booking the driver waits for your call, so a late breakfast does not cost you the outing. Tell us about a surprise you have in mind and we will let you know whether the timing is possible.`),
      h2("Families, Elders and School Holidays", `June fills Dalhousie with families. Book rooms with parking, keep outings short and carry snacks for the climb. Older relatives can enjoy the level walks between the two squares without much climbing, while the younger ones take on the Dainkund ridge. Note your hotel's number and a meeting point in case the group splits.`),
      h2("When to Go: Season Guide", `**April to June** is warm in the day and cool at night, the most popular window.

**July to September** turns everything green and also brings fog, leeches and slips on the road.

**October and November** give the sharpest views of the snow line.

**December to February** is cold, with snow on many days in some winters and almost none in others. Check the road to Khajjiar and Dainkund before promising anyone a visit.`),
      h2("Winter and Snow Precautions", `Ice forms first on shaded bends. Travel in daylight, leave a spare day and do not press the driver to push past a police advisory. Rooms in older buildings lose heat fast, so ask about heating before you book. Gloves, caps and waterproof shoes matter more than one very heavy coat.`),
      h2("Coming by Train to Pathankot", `Some travellers take an overnight train and meet a car at Pathankot or Chakki Bank. It can be a comfortable split, though it depends on confirmed berths and punctual arrival. Share the train number and we will quote from the station. A direct car from Delhi avoids the change and waits for nobody's timetable but yours.`),
      h2("Pickup Across Delhi NCR and the Airport", `We collect from homes, hotels and offices in Delhi, Noida, Ghaziabad, Gurugram and Faridabad, and from IGI Airport arrivals. For flights, send the number and expected luggage. Gurugram and Faridabad riders should add city crossing time before reaching the northern highway.`),
      h2("Adding Dharamshala or Amritsar", `Travellers with a week often pair hill towns. [Dharamshala](/delhi-to-dharamshala-cab-service) is a long half day away through the Kangra side. [Amritsar](/delhi-to-amritsar-cab-service) is an easy stop on the way down via Pathankot, with the Golden Temple and a famous food trail. One combined quote keeps the same car throughout.`),
      h2("Food, Shopping and Cash", `The squares have Punjabi, Tibetan and Himachali plates, along with bakeries that open early. Chamba is known for leather slippers and fine embroidered rumal work; Dalhousie shops sell shawls and woollens. Keep cash for parking, ponies and small vendors, and draw it before heading to forest areas.`),
      h2("Staying Well on the Bends", `Motion sickness is the common complaint on the last stretch. Eat lightly at Pathankot, sit the sufferer in front, keep a window slightly open and avoid reading. Ask for a short halt when needed; the driver will find a safe lay-by. Regular medicines belong in the cabin bag, not the boot.`),
      h2("Where to Stay in Dalhousie", `**Around Gandhi Chowk** suits first timers who want food, shops and the level walks outside the door. Parking is tight in season.

**Near Subhash Chowk** is similar in convenience and a little quieter in the evenings.

**Bakrota and the upper roads** offer long views and old cottages, with fewer eating places nearby.

**Banikhet**, a few kilometres below, has easier parking and lower tariffs, useful for groups passing through to Chamba.

Before paying an advance, ask how many steps lead to the room, whether dinner is served, how hot water is supplied and where the car will stand overnight. Send us the answers with a map pin so the driver arrives at the right gate.`),
      h2("Dalhousie Trip Budget, Line by Line", `A holiday costs more than the fare, so list everything before you leave.

• Car hire as quoted, one way or return.
• Toll, entry fee and parking.
• Driver allowance for every halt day.
• Room tariff and any heater charge.
• Meals on the highway and in town.
• Forest entry, ponies and boating.
• A reserve for one unplanned night.

Three or four people sharing one car often find the per head travel cost reasonable. Two people paying for an Innova are buying space, which is worth it for long legs or a bad back and unnecessary otherwise. Agree in advance who holds the common money.`),
      h2("Photography Spots and Quiet Corners", `Morning light falls well on the snow line from the upper Bakrota road. The church windows look their best when the sun is high. Khajjiar rewards an early visitor with mist on the grass and very few people in the frame. Dainkund gives the widest horizon on a clear autumn day.

Ask before photographing residents, avoid defence areas and do not fly a drone without checking the rules. If you want the car to halt for pictures, tell the driver ahead so a safe shoulder can be chosen.`),
      h2("Long Weekend Versus Weekday Travel", `Holiday weekends send a stream of cars up from Punjab and Delhi. The squares jam, parking disappears and a short outing eats half a day. Tariffs for rooms rise as well.

A Sunday to Wednesday trip feels like a different town. You walk without horns behind you, hosts have time to talk and the road up is quick. If your leave is flexible, move the dates by two days; it is the cheapest upgrade available.`),
      h2("What to Pack for Dalhousie", `Walking shoes with firm soles come first, since even the level roads are long. Add a light jacket in summer and proper woollens from November. A foldable umbrella helps through the wet months. Sunscreen is useful on open ridges, where the air is cool but the sun is strong.

Keep identity cards for every adult, chargers, a power bank and basic medicines in one bag. Soft luggage stacks better than rigid cases, especially in a smaller boot.`),
      h2("Working Remotely from the Hills", `A few weeks among the deodars appeals to many who can work from anywhere. Test the arrangement before committing. Ask the host which mobile network reaches the desk, whether broadband is installed and how long the backup lasts in a power cut.

For such stays, hire a drop and arrange the ride back later, as an idle vehicle adds cost each day. Give us a week's notice before you wish to return, more if the date sits beside a public holiday.`),
      h2("Checking the Vehicle and Driver Details", `Before departure you should know the car model, its number and the driver's name and phone. Match the plate at your door. Glance at the tyres, ask about the spare wheel and confirm that the heater or air conditioner works.

Settle small things early: music, smoking, windows and how often you want to stop. Note the starting kilometre reading together. On a long hill journey a driver who knows your plan can suggest where to eat and when to leave.`),
      h2("Cancellations and Change of Plans", `Weather, illness or work can upset a hill holiday. Ask at the time of booking what happens to an advance if you move or cancel the trip, and how much notice is needed. Keep the answer in writing.

If a road closes while you are away, stay where you are and speak to your host and driver before choosing another route. Extra days and diverted kilometres change the bill, so agree the figure before setting off again.`),
      h2("A Note for NRI and Overseas Visitors", `Visitors flying in from abroad should keep passports and visas in hand luggage, as hotels record them at check in. Flights often land in Delhi at night, so a few hours of sleep before the road is kinder than leaving straight from the terminal.

A relative in India can book on your behalf; share one local phone number that will be answered during the drive. Carry rupees for tolls, tips and tea, since foreign cards are not accepted at small counters. If you prefer a driver who can manage simple English, say so early and we will tell you whether it can be arranged.`),
      h2("Booking Your Dalhousie Cab", `1. Send travel dates and the pickup address.
2. Mention your hotel and which chowk it is near.
3. List the outings you hope to make.
4. Settle on a car from the choices above.
5. Read the written quote and cancellation terms.
6. Save the driver's number once it is shared.

Ring **+91-9792-000-555** or use the enquiry form. Summer weekends and the Christmas week go first.`),
      h2("Mistakes First Time Visitors Make", `Planning Khajjiar, Chamba and Chamera for one day. Booking the cheapest room without asking about the climb to it. Leaving Delhi at noon and meeting the hill road at night. Carrying only sandals. Assuming the town has a cash machine on every corner. Each takes a minute to prevent and hours to undo.`),
      h2("Heading Back to the Plains", `Pay the hotel the evening before and set a leaving time. Morning light makes the descent easier and reaches Pathankot before lunch. Leave a day's cushion ahead of any flight or examination in the monsoon. Check drawers and the boot, then collect toll and parking slips from the driver.`),
      h2("Travelling in a Larger Group", `College batches, office teams and extended families can ask for a Tempo Traveller, priced on request by seats and days. A long vehicle cannot turn into every hotel lane, so ask your property where it can halt and how bags will be carried up. Appoint one person to share the passenger list, collect the driver's details and settle the bill. See [Tempo Traveller hire in Delhi](/tempo-traveller-on-rent-in-delhi) for seating choices.`),
      h2("Road Manners in the Forest Stretches", `Much of the district's travel runs under tall deodar where the road is only just wide enough for two cars. Uphill traffic is generally given way, horns are used before blind turns and parking on a curve is never safe. Resist asking the driver to stop for photographs where there is no shoulder. Carry your wrappers back to a bin, and keep your voice and music down near villages and shrines.`),
    ],
    faqs: [
      { question: "What does a Delhi to Dalhousie taxi cost?", answer: `A one way hatchback begins at ${t[0]?.oneWay} and a sedan at ${t[1]?.oneWay}. Return trips begin at ${t[0]?.roundTrip}, with tolls and parking usually extra.` },
      { question: "How many km is Dalhousie from Delhi?", answer: "Dalhousie is roughly 560 to 580 km from Delhi by the Pathankot road. Map apps may show a little more on some alternatives." },
      { question: "How long will the drive to Dalhousie take?", answer: "Allow 10 to 12 hours including meals. Fog, rain or holiday traffic can make it longer." },
      { question: "Can we reach Dalhousie in one day?", answer: "Yes, with a pre-dawn start. Families with infants or elders may prefer a night halt near Pathankot." },
      { question: "Is Khajjiar included in the fare?", answer: "Only if your quote says so. Mention it while enquiring so the extra distance is counted." },
      { question: "What should five relatives travelling together hire?", answer: "An Ertiga seats five comfortably with soft bags. An Innova is better for elders or heavy luggage." },
      { question: "Do you offer a drop without a return leg?", answer: "Yes, a one way booking ends when you reach your stay. A return can be arranged separately." },
      { question: "Will there be snow in December?", answer: "It is possible but not certain. Snow is more usual from late December into February." },
      { question: "Can a cab pick us up at Pathankot station?", answer: "Yes, a transfer from Pathankot or Chakki Bank can be quoted. Send your train number and arrival time." },
      { question: "Is airport pickup available in Delhi?", answer: "Yes, the driver meets you at IGI arrivals. Share your flight details in advance." },
      { question: "Should we drive up to Dalhousie after dark?", answer: "Daylight is better for the hill section. Night running may also carry an added charge." },
      { question: "What is the best month for Dalhousie?", answer: "April to June for pleasant weather, October and November for clear views." },
      { question: "How many nights are ideal?", answer: "Three nights covers the town and Khajjiar. Keep a fourth for Chamba." },
      { question: "Are tolls part of the price?", answer: "Usually not. They are paid as actual unless the written quote states otherwise." },
      { question: "Can the same car take us around Dalhousie?", answer: "Yes on a return booking, for outings agreed in your quote. Some lanes are walking only, and forest roads follow local rules." },
      { question: "Is Dalhousie comfortable for older travellers?", answer: "Yes, the level walks between the squares are gentle. Choose a room with few steps and travel up by daylight." },
      { question: "What is the road like after Pathankot?", answer: "It is a winding hill road through wooded slopes. It is scenic but slow, so take it gently if anyone feels sick." },
      { question: "Can relatives abroad book the cab for family in India?", answer: "Yes. Share the traveller's name, a reachable Indian phone number, the pickup address and the travel date." },
      { question: "Can we carry a pet in the cab?", answer: "Ask before booking. It depends on the vehicle and driver, and your hotel must also allow pets." },
      { question: "How should we plan if the hill road is closed?", answer: "Wait at a safe stop, speak to your driver and hotel, and agree any extra cost before taking a longer route." },
      { question: "Where do travellers usually halt for lunch?", answer: "Many stop around Jalandhar or Pathankot, before the climb begins. A lighter meal there helps anyone who feels unwell on winding roads." },
      { question: "Is Khajjiar worth an overnight stay?", answer: "Yes for people who want quiet mornings on the meadow. Choices are limited, so book the room early and tell us about the change in plan." },
      { question: "What should we check before leaving the hotel?", answer: "Settle the bill, confirm the leaving time with the driver and look through drawers, chargers and the car boot." },
      { question: "How early should we reserve?", answer: "Book a week or two ahead normally, and earlier for June and the year end holidays." },
    ],
  }
}
