// Content for /char-dham-yatra-taxi-service-from-rajkot. Written separately from the other city pages
// (including Ahmedabad): Uttaranchal Express, Saurashtra angle, Naugaon, Janki Chatti, Agastyamuni,
// Ukhimath, Chamoli and Nandprayag halts.
// {{...}} tokens add the live Char Dham fare-zone surcharge. Distances and times are approximate.
import { RATE, KM, FACT, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"

const [LO, HI] = KM.haridwarCircuit
const kmCharge = (rate: number) => fareRange(LO, HI, rate)

export const FLEET = fleetFor(LO, HI)

export const LEGS: { day: string; from: string; to: string; km: string; time: string; night: string; text: string }[] = [
  { day: "Day 1", from: "Rajkot", to: "Uttaranchal Express", km: "about 1,500 km by rail in all", time: "overnight", night: "Train", text: "Board at Rajkot Junction with gathiya, thepla and drinking water. Count bags and seniors once everyone is seated." },
  { day: "Day 2", from: "On the train", to: "Haridwar", km: "rail", time: "reached per timetable", night: "Haridwar", text: "The car is waiting when you step down. Check in, bathe in the Ganga and sleep early after the long ride." },
  { day: "Day 3", from: "Haridwar", to: "Naugaon", km: "about 200 km", time: "7 h", night: "Naugaon", text: "A green farming town short of Barkot, a calm first night in the hills." },
  { day: "Day 4", from: "Naugaon", to: "Janki Chatti", km: "about 60–70 km, then the climb to Yamunotri", time: "full day", night: "Janki Chatti", text: "Drive to the roadhead, climb for darshan and sleep right there, so tired legs need no further travel." },
  { day: "Day 5", from: "Janki Chatti", to: "Uttarkashi", km: "about 130 km", time: "5–6 h", night: "Uttarkashi", text: "Cross into the Bhagirathi valley and rest." },
  { day: "Day 6", from: "Uttarkashi", to: "Gangotri and back", km: "about 200 km", time: "9 h", night: "Uttarkashi", text: "Darshan of Gangotri, Gangajal for home and return through Harsil." },
  { day: "Day 7", from: "Uttarkashi", to: "Agastyamuni", km: "about 190–210 km", time: "8–9 h", night: "Agastyamuni", text: "A long day ending in the Mandakini valley, at a town named after the sage Agastya." },
  { day: "Day 8", from: "Agastyamuni", to: "Kedarnath", km: "about 55 km road, shuttle and 16 km climb", time: "whole day", night: "Kedarnath", text: "Leave very early for Sonprayag. Helicopter passengers follow their ticket timing instead." },
  { day: "Day 9", from: "Kedarnath", to: "Ukhimath", km: "descent and about 45 km", time: "7–8 h", night: "Ukhimath", text: "Come down, meet the car and rest where the Kedar deity is worshipped in winter." },
  { day: "Day 10", from: "Ukhimath", to: "Chamoli", km: "about 85 km", time: "4 h", night: "Chamoli", text: "An easy crossing through forest to the Alaknanda side. Wash clothes and recover." },
  { day: "Day 11", from: "Chamoli", to: "Badrinath", km: "about 95 km", time: "4 h", night: "Badrinath", text: "Arrive by midday, take Tapt Kund snan and evening darshan." },
  { day: "Day 12", from: "Badrinath", to: "Nandprayag", km: "about 110 km", time: "4–5 h", night: "Nandprayag", text: "Morning pitru tarpan or Mana visit, then an unhurried descent to the sangam town." },
  { day: "Day 13", from: "Nandprayag", to: "Haridwar", km: "about 190 km", time: "7 h", night: "Haridwar", text: "Karnaprayag, Rudraprayag and Devprayag, one confluence after another." },
  { day: "Day 14", from: "Haridwar", to: "Rajkot by train", km: "rail", time: "about a day and a half", night: "Train", text: "Board the homeward train on its running day, or connect through Delhi or Ahmedabad." },
]

const p = (text: string): Block => ({ t: "p", text })
const h3 = (text: string): Block => ({ t: "h3", text })
const ul = (...items: string[]): Block => ({ t: "ul", items })
const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

export const GUIDE: Section[] = [
  {
    id: "saurashtra",
    h2: "Saurashtra to Garhwal: A Yatra Kathiawad Dreams Of",
    blocks: [
      p("Saurashtra is rich in tirths. Dwarkadhish on one coast, Somnath on the other, Girnar rising over Junagadh. A pilgrim from this land knows how to walk for darshan, and many who have completed the Girnar steps look north for the next test: Kedarnath."),
      p("A **Char Dham Yatra from Rajkot** takes you from the flat, dry plains of Kathiawad to the deep valleys of Uttarakhand, where the shrines of Yamunotri, Gangotri, Kedarnath and Badrinath lie. The long haul north is by rail or air; the mountain part is by road, in a car kept for your family with a driver who knows the hills."),
      h3("Why this page is separate from the Ahmedabad one"),
      p("Rajkot travellers have a different train, different connections and different questions. Pretending everyone from Gujarat starts at Ahmedabad costs a family an extra night of travel. Here the plan begins at Rajkot Junction."),
      h3("Towns we hear from"),
      p("Rajkot city, including Kalawad Road, University Road, Raiya Road, Mavdi and Kothariya, along with Morbi, Jamnagar, Gondal, Jetpur, Junagadh, Surendranagar, Wankaner, Amreli, Porbandar and Dwarka."),
    ],
  },
  {
    id: "uttaranchal",
    h2: "Uttaranchal Express: Your Train from Kathiawad",
    blocks: [
      p("The **Uttaranchal Express** (19565, with 19566 for the return) links Okha with Dehradun by way of Dwarka, Jamnagar and Rajkot, and it serves Haridwar. It is the most convenient rail link this region has for the yatra. The journey to the foothills takes roughly a day and a half."),
      p("It does not run every day. Most timetables show it as weekly, though travel websites disagree on the days, so confirm on IRCTC before you fix anything else. Your whole departure date may hang on it."),
      h3("Booking sense"),
      ul("Find the running day first, then count the fourteen days.", "Reserve both directions on the day booking opens.", "Request lower berths for elders.", "Do not rely on a waiting list in the May rush.", "Keep a backup through Ahmedabad or Delhi."),
      h3("Life on board"),
      p("Carry enough home food for the first day, a light cover, slippers and medicines within reach. Pantry food may not suit everyone. Sleep well, because the hill days begin early."),
    ],
  },
  {
    id: "other-routes",
    h2: "If the Weekly Train Does Not Suit",
    blocks: [
      p("Running only on certain days is a real limitation. Here are the usual alternatives."),
      table(["Alternative", "How it works", "Trade-off"], [["Via Ahmedabad by train", "Reach Ahmedabad and take a daily Haridwar train", "One change, more departure days"], ["Via Delhi by train or air", "Reach Delhi, then rail or road to Haridwar", "Most choices, one more leg"], ["Fly from Rajkot", "Connect through Delhi, Mumbai or Ahmedabad to Dehradun", "Fastest, costs more"], ["Road all the way", "Three days or so each way", "Very tiring; few families prefer it"]], "Check current schedules; they change."),
      p("We have not relied on any direct Rajkot to Dehradun flight while writing this; plan on a connection unless your booking site shows otherwise. Families who go via Ahmedabad can read our [Ahmedabad departure page](/char-dham-yatra-taxi-service-from-ahmedabad), and those landing in Delhi the [Delhi departure page](/delhi-to-char-dham-yatra-taxi)."),
    ],
  },
  {
    id: "handover",
    h2: "From Platform to Car at Haridwar",
    blocks: [
      p("We share the driver's name, number and car registration before you leave Rajkot. A message from the train a few hours before arrival helps the driver time the pickup."),
      { t: "ol", items: ["Stay together on the platform.", "Hire a porter for heavy bags if elders are with you.", "Meet the driver at the agreed exit.", "Confirm the vehicle number before loading.", "Go to the hotel, not to the hills.", "Fix the next morning's start time."] },
      p("A delayed train simply means a later dinner. The hill plan starts the following morning, which gives a useful cushion."),
    ],
  },
  {
    id: "halts",
    h2: "Smaller Halts, Easier Days",
    blocks: [
      p("This fourteen day plan uses quiet towns close to where the next day's effort begins. Rooms are simpler than in the big halts, but mornings are kinder."),
      h3("Naugaon and Janki Chatti"),
      p("Sleeping at Janki Chatti after the Yamunotri climb spares a tired group another drive that evening. Rooms are limited, so this halt may move down the valley if nothing suitable is free."),
      h3("Agastyamuni and Ukhimath"),
      p("Agastyamuni gives a long transfer a comfortable end. Ukhimath, after Kedarnath, offers darshan at the Omkareshwar temple and a quiet evening."),
      h3("Chamoli and Nandprayag"),
      p("These two break up the Badrinath leg on both sides, so nobody faces a ten hour day late in the yatra, when stamina is lowest."),
    ],
  },
  {
    id: "estimate",
    h2: "Car Cost from Haridwar for a Rajkot Family",
    blocks: [
      p("Rail or air fare from home is separate. Below is the kilometre charge for the road circuit, so you can do the family arithmetic."),
      table(["Vehicle", "Per km", "Circuit charge", "Comfortable for"], [["Sedan", `₹${T.rate(RATE.sedan)}`, kmCharge(RATE.sedan), "Couple and one more"], ["Ertiga", `₹${T.rate(RATE.ertiga)}`, kmCharge(RATE.ertiga), "Four or five"], ["Innova Crysta", `₹${T.rate(RATE.crysta)}`, kmCharge(RATE.crysta), "Parents and grandparents"], ["Traveller 12", `₹${T.rate(RATE.tempo12)}`, kmCharge(RATE.tempo12), "Two families"], ["Traveller 16", `₹${T.rate(RATE.tempo16)}`, kmCharge(RATE.tempo16), "A mandal"]], `Taken as ${LO.toLocaleString("en-IN")}–${HI.toLocaleString("en-IN")} km from Haridwar with hill surcharge.`),
      h3("What sits outside"),
      ul("Allowance for the driver, per day", "Toll, parking and state tax", "GST as applicable", "Lodging and meals", "Pony, doli, porter or helicopter", "Seva, puja and dakshina"),
      p("Ask for the estimated total kilometres on your quote, and ask how extra sightseeing is charged. Clear answers now avoid an argument on the last day."),
    ],
  },
  {
    id: "gaadi-size",
    h2: "Choosing for Big Bags and Big Families",
    blocks: [
      p("A fortnight's luggage from a Kathiawadi household can fill a car before anyone sits down. Pack soft bags and count honestly."),
      h3("Small groups"),
      p("A sedan or Ertiga is economical. With rail luggage for four, the Ertiga will want a roof carrier."),
      h3("Elders on board"),
      p("The [Innova Crysta](/char-dham-yatra-innova-crysta-taxi) is easier to step into and steadier on broken patches."),
      h3("Sangh and mandal"),
      p("A [Tempo Traveller](/char-dham-yatra-tempo-traveller) keeps everyone in one vehicle from nine up to twenty six seats. Urbania or a 27 seat coach is quoted on request, subject to permits and availability."),
    ],
  },
  {
    id: "girnar",
    h2: "From Girnar Steps to the Kedar Trail",
    blocks: [
      p("Many people here measure fitness by Girnar. It is a fair comparison for effort, but not for air. Girnar's summit is around a thousand metres; Kedarnath is more than three times that."),
      table(["Point", "Girnar climb", "Kedarnath trek"], [["Surface", "Stone steps", "Paved and rough path"], ["Air", "Normal", "Thin"], ["Weather", "Warm", "Cold, sudden rain"], ["Return", "Same day", "Usually an overnight stay"]], "A general comparison only."),
      p("So a person who climbs Girnar comfortably may still struggle higher up. Go slowly and listen to your breathing."),
    ],
  },
  {
    id: "yamunotri-r",
    h2: "Yamunotri, the Opening Darshan",
    blocks: [
      p("The yatra opens with Yamuna Maharani, dear to the many Vaishnav households of Saurashtra. The path from Janki Chatti is about six kilometres and steep in parts."),
      p("A doli can be arranged for those who cannot walk. Take prasad cooked in the hot spring, offer prayers at Divya Shila and keep warm after bathing. Our [Yamunotri transport page](/yamunotri-yatra-taxi-service) explains the roadhead."),
    ],
  },
  {
    id: "gangotri-r",
    h2: "Gangotri, Water for a Lifetime",
    blocks: [
      p("The white shrine beside the Bhagirathi needs hardly any walking. Families fill vessels to be opened years later at a vastu puja, a wedding or a last rite."),
      p("Use a strong sealed container and wrap it so that it cannot crack in the train. The morning light at Harsil on the way is worth a short stop. See [Gangotri by road](/gangotri-yatra-taxi-service)."),
    ],
  },
  {
    id: "kedarnath-r",
    h2: "Kedarnath, Mahadev in the Snows",
    blocks: [
      p("From Somnath by the sea to Kedar among glaciers, this darshan joins two ends of a Shiva devotee's map."),
      ul("The car goes only to Sonprayag; a local jeep runs to Gaurikund.", "The walk is about sixteen kilometres.", "Ponies and dolis are booked at official points.", `Helicopter tickets are sold only through ${FACT.heli}.`, "Carry one small bag with warm clothes and medicines."),
      p("Bad weather can halt both walkers and helicopters. Accept it calmly. More on [getting to Kedarnath](/kedarnath-yatra-taxi-service)."),
    ],
  },
  {
    id: "badrinath-r",
    h2: "Badrinath, the Return to Dwarkadhish's Other Form",
    blocks: [
      p("A yatri who has bowed at Dwarka finds Narayan again at Badrinath. Both appear in the Bada Char Dham, so this darshan is precious to families from the western coast."),
      p("Vehicles reach the town. After Tapt Kund comes the queue, then Brahma Kapal for those offering pinda to ancestors. Mana village makes a gentle outing. See [Badrinath by road](/badrinath-yatra-taxi-service)."),
    ],
  },
  {
    id: "janmashtami",
    h2: "Fitting the Yatra Around Saurashtra's Calendar",
    blocks: [
      p("Rajkot slows down for Janmashtami and its great fair, and many businesses take leave then. It falls in the monsoon, however, which is a poor time for Garhwal roads."),
      table(["Period", "In Saurashtra", "In the mountains"], [["May", "Vacation, severe heat", "Temples newly open, crowded"], ["June", "Rains approaching", "Peak rush"], ["Janmashtami break", "Fair and holidays", "Monsoon; risky"], ["After Shraddh", "Before Navratri", "Clear and pleasant"], ["Diwali vacation", "Long traders' holiday", "Shrines closing; very cold"]]),
      p("The last point catches many: the popular Diwali break comes as the temples shut. Check closing dates before planning a Diwali yatra, or choose September. See [the best season](/best-time-for-char-dham-yatra)."),
    ],
  },
  {
    id: "announce",
    h2: "2027 Temple Dates and What to Do Meanwhile",
    blocks: [
      p("The 2027 opening dates are still to be declared. Custom places the opening of Gangotri and Yamunotri on Akha Trij. Kedarnath's date is usually given out at Shivratri, and Badrinath's around Vasant Panchami."),
      { t: "ol", items: ["List the yatris and their ages.", "Get the elders' health checked in winter.", "Watch for the two temple announcements.", "Match them with the train's running day.", "Reserve rail, then the car, then rooms."] },
    ],
  },
  {
    id: "kathiawadi",
    h2: "A Kathiawadi Palate on a Pahadi Menu",
    blocks: [
      p("Do not expect sev tameta, bajra rotla or a glass of chaas as thick as at home. Hill kitchens serve simple vegetarian food, and it can be quite spicy or quite bland by turns."),
      ul("Pack gathiya, chevdo, sukhdi and roasted peanuts.", "A packet of thepla masala or garlic chutney powder helps.", "Ask for curd and plain rice on long road days.", "Jain and no-onion meals need advance notice and are not certain.", "Keep fasting light on climbing days."),
    ],
  },
  {
    id: "climate",
    h2: "Wardrobe for People Who Rarely Need a Sweater",
    blocks: [
      p("Rajkot winters are mild. A monsoon night in Saurashtra is warmer than a June night at Kedarnath. Borrow from friends who have been, or buy before boarding."),
      table(["Item", "Quantity per person"], [["Thermal set", "Two"], ["Heavy sweater or fleece", "One"], ["Windproof jacket", "One"], ["Rain poncho", "One"], ["Woollen socks", "Three pairs"], ["Cap and gloves", "One each"], ["Walking shoes", "One broken-in pair, plus sandals"]]),
    ],
  },
  {
    id: "health-r",
    h2: "Heart, Sugar and Breathing: Precautions",
    blocks: [
      p("Rajkot stands at little more than a hundred metres. The climb to the high shrines is a serious change for the lungs."),
      { t: "ol", items: ["Visit your doctor before buying tickets, not after.", "Ask about altitude and your current medicines.", "Walk daily at Race Course or near home for two months.", "Drink water through the day and go easy on fried snacks.", "Stop and seek help for chest pressure, confusion or severe breathlessness."] },
      p("Register honestly at health check points. Nobody loses merit by turning back when a body says no."),
    ],
  },
  {
    id: "motabapa",
    h2: "Bringing Motabapa and Motiba",
    blocks: [
      p("The oldest members are often the keenest. Build the yatra around them."),
      ul("Berths below, rooms on the ground floor.", "A folding stick and knee caps.", "Medicines labelled for morning and night.", "A doli booked without debate if the climb is doubtful.", "One family member assigned to them each day."),
      p("Children settled in Africa, the Gulf, the UK or America often arrange this yatra for parents from afar. Name a relative in India as the local contact."),
    ],
  },
  {
    id: "panji",
    h2: "Registration from Rajkot District",
    blocks: [
      p(`Each yatri must register before travelling. Use **${FACT.registration}** or the Tourist Care Uttarakhand app. When 2027 registration opens has not been notified. The helpline is ${FACT.helpline}.`),
      p("Fill in dham dates that match your train, keep the ID you used and print the slips. Senior relatives without a smartphone can be added by a family member."),
      p(`Your car needs a separate trip card, applied for on **${FACT.greencard}**. Send us the group ID in good time.`),
    ],
  },
  {
    id: "network",
    h2: "Phone, Money and Gujarati Speakers",
    blocks: [
      p("Drivers speak Hindi. Most Kathiawadi yatris follow it well, though very old relatives may prefer to have someone translate. Mobile signal weakens in gorges, and UPI fails with it."),
      ul("Carry cash, split between two people.", "Save offline maps and hotel numbers.", "Keep two SIM networks in the group if possible.", "Agree one daily call to relatives at home."),
    ],
  },
  {
    id: "quick-trips",
    h2: "Shorter Options for Traders and Factory Owners",
    blocks: [
      p("Rajkot's workshops and markets do not like a two week absence. A flight plan with fewer shrines is a fair answer."),
      table(["Plan by air from Rajkot", "Approximate days"], [["Badrinath", "5–6"], ["Kedarnath", "5–6"], ["Kedarnath with Badrinath", "8"], ["Gangotri with Badrinath", "8"]], "With connections; verify flight timings."),
    ],
  },
  {
    id: "tour-or-car",
    h2: "Group Tour with Rasoiya, or a Car of Your Own",
    blocks: [
      p("Saurashtra has well loved yatra organisers who travel with a cook and take a whole train coach. If home style food and company matter most, compare them."),
      table(["What matters", "Organised tour", "Own car"], [["Gujarati meals", "Usually", "No"], ["Own pace", "Little", "Much"], ["Elder needs a rest", "Group moves on", "Plan adjusts"], ["Price per person for a couple", "Often lower", "Higher"]]),
      p("We provide the vehicle and driver only, not rooms, meals or rail tickets."),
    ],
  },
  {
    id: "disruption",
    h2: "When Hills or Trains Change the Plan",
    blocks: [
      p("A weekly train makes slack especially valuable. If a landslide costs a day on the circuit and you miss that departure, the next one may be a week away."),
      p("Protect yourself: keep the homeward ticket flexible, or book a return through Delhi or Ahmedabad as a fallback. Read the car's cancellation and date change terms before paying."),
    ],
  },
  {
    id: "districts",
    h2: "Jamnagar, Dwarka, Junagadh and Porbandar: Where to Board",
    blocks: [
      p("Relatives often live in different corners of the peninsula. Settling one boarding point early saves confusion on the day."),
      table(["Home", "Practical choice", "Remember"], [["Dwarka and Okha", "Board at the starting end of the weekly train", "Longest ride, best berth choice"], ["Jamnagar", "Board at Jamnagar", "Check the halt time; load quickly"], ["Junagadh and Keshod", "Reach Rajkot, or go to Ahmedabad", "Allow spare hours for the connection"], ["Porbandar", "Come to Jamnagar or Rajkot the same morning", "Do not cut the timing fine"], ["Morbi and Surendranagar", "Join at Rajkot or connect via Ahmedabad", "Compare both on IRCTC"]], "Halts and timings must be verified for your date."),
      p("If the family splits across boarding stations, book all berths in the same coach class and share the coach numbers, so elders are not left alone."),
    ],
  },
  {
    id: "packing-train",
    h2: "Packing Once for Both the Train and the Hills",
    blocks: [
      p("The same bags travel on the platform, in the berth and in the car boot, so think of all three while packing."),
      { t: "ol", items: ["One soft duffel per person that a porter can lift with another.", "A shoulder bag each with a day's clothes, medicines and ID.", "A separate food bag that can be refilled in Haridwar.", "Warm layers on top of the duffel, not at the bottom.", "A folded empty bag for prasad and Gangajal on the return."] },
      p("Avoid large hard cases and steel trunks. They do not stack in a vehicle and are difficult to carry up hotel steps."),
    ],
  },
  {
    id: "morning",
    h2: "Darshan Queues and Temple Etiquette",
    blocks: [
      p("At all four shrines the busiest weeks bring long lines. Carry patience, a light snack and any medicine due during the wait. Keep footwear together where the temple asks you to leave it, and dress warmly enough to stand still in cold air."),
      p("Photography rules differ and are posted at the temples, so follow the signs. Give offerings at recognised counters, and be wary of anyone who promises to jump the queue for a fee. Elders can ask temple staff about any assistance available on that day."),
    ],
  },
  {
    id: "haridwar-day",
    h2: "Using a Spare Day in Haridwar",
    blocks: [
      p("Because the homeward train runs on a fixed day, you may have some hours or a full day in Haridwar. Mansa Devi and Chandi Devi can be reached by ropeway, the evening aarti at Har Ki Pauri is worth seeing twice, and Rishikesh is close enough for a half day. Ask for local sightseeing in your quote if you want the car for it."),
    ],
  },
  {
    id: "questions",
    h2: "Questions to Settle at the Family Meeting",
    blocks: [
      p("Before anyone books, sit together for half an hour. Who is definitely coming? Who cannot climb? How much will each household pay? Who keeps the tickets and IDs? What happens if one person must return early? Writing down the answers prevents most quarrels on the road, and gives the organiser confidence to confirm."),
    ],
  },
  {
    id: "rj-book",
    h2: "Reserving from Rajkot",
    blocks: [
      { t: "ol", items: ["Message the month, number of yatris, ages and your train or flight idea.", "Receive an itemised quotation.", "Fix tickets after temple dates are out.", "Send the advance written in the quotation.", "Share your arrival details and collect the driver's particulars."] },
      p("Go India Cab is run from WZ-69, First Floor, Todapur, New Delhi 110012. Read the [Terms & Conditions](/terms-conditions) and the [complete Char Dham guide](/char-dham-yatra-taxi-service)."),
    ],
  },
]

export const FAQS = [
  { question: "Which train goes from Rajkot to Haridwar for the yatra?", answer: "The Uttaranchal Express (19565) from Okha passes through Rajkot and serves Haridwar. It does not run daily, so check the day on IRCTC." },
  { question: "How long is the yatra from Rajkot?", answer: "About 14 days or a little more, counting both rail journeys." },
  { question: "What is the sedan estimate for the circuit?", answer: `About ${kmCharge(RATE.sedan)} in kilometre charges from Haridwar, plus allowance, tolls, parking and taxes.` },
  { question: "Can families from Jamnagar or Morbi book?", answer: "Yes. Jamnagar is on the Uttaranchal Express route, and Morbi families usually board at Rajkot or connect through Ahmedabad." },
  { question: "Is there a flight option from Hirasar airport?", answer: "Plan on a connecting flight to Dehradun unless your booking site shows a direct one." },
  { question: "Will the car come to Rajkot?", answer: "No, it meets you at Haridwar, Dehradun or Delhi." },
  { question: "Is Diwali vacation a good time?", answer: "Usually not. The temples close around then and nights are very cold." },
  { question: "Is climbing Girnar good practice for Kedarnath?", answer: "It helps the legs, but Kedarnath is far higher, so take medical advice as well." },
  { question: "What if we miss the weekly return train?", answer: "Travel through Ahmedabad or Delhi instead. Keeping a fallback is wise." },
  { question: "Can we get Gujarati food on the route?", answer: "Only now and then. Carry dry snacks." },
  { question: "Have the 2027 dates been released?", answer: "Not yet. Watch for announcements early in 2027." },
  { question: "Is registration needed for every child and elder?", answer: "Yes, register each traveller as the official portal requires." },
  { question: "Do you book hotels too?", answer: "No, our service is the vehicle with driver." },
  { question: "Can twenty relatives travel together?", answer: "Yes, in a larger Traveller or mini coach, booked early." },
]
