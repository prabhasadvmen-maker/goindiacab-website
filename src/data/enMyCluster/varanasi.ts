import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type MyPage } from "./shared"

// Fares: published Delhi to Varanasi and Delhi to Ayodhya fares; loop estimate = 1,800 km at the approved rate per km + ₹500 driver allowance x 6 days. ₹22.40 per ringgit.
// Haridwar Ardh Kumbh dates: press reports (Outlook Traveller, The Statesman), read 29 December 2026. Keywords: Google Keyword Planner, Malaysia, December 2026.
export const varanasi: MyPage = {
  slug: "varanasi-ayodhya-tour-from-malaysia",
  navTitle: "Varanasi and Ayodhya yatra from Malaysia",
  navNote: "Kashi, Ram Mandir, Haridwar and Rishikesh: routes, rites, days and car fares",
  metaTitle: "Varanasi Ayodhya Taxi 2027: Kashi Yatra from Malaysia",
  metaDescription: "Varanasi and Ayodhya by taxi in 2027: Kashi yatra plan from Malaysia, darshan tips, temple hours and cab fares in ringgit for families and groups.",
  h1: "Varanasi & Ayodhya Taxi",
  h1Tagline: "Kashi Yatra 2027, Malaysia",
  h1Stacked: true,
  primaryKeyword: "varanasi",
  ctaHeading: "Plan your family yatra with us",
  intro: "A **Varanasi tour from Malaysia** is often a promise to parents or to yourself. This **Kashi yatra** guide covers **Varanasi, India**, the **Kashi Vishwanath Temple**, the **Ayodhya temple** (Ram Mandir) and the river towns of Haridwar and Rishikesh. You will find an eight-day plan, travel times, darshan advice, rest for elders and car fares in ringgit.",
  quick: {
    q: "How do I travel from Malaysia to Varanasi and Ayodhya?",
    a: "Fly from **Kuala Lumpur to Delhi**, then continue by domestic flight, train or car. **Varanasi is about 809 km** from Delhi and **Ayodhya about 680 km**. The two are **about 220 km** apart, or 4 to 5 hours. A six-day loop from Delhi by private car costs roughly **₹22,800 (RM1,018) for a sedan** or **₹31,800 (RM1,420) for an Innova Crysta**. Plan **seven to nine days** with flights, and travel between **October and March**.",
  },
  hero: img("travellers-boat-ganges-varanasi", 1400, 935, "A shared boat on the Ganga in Varanasi", "Large group of young travellers sitting in a wooden boat on the Ganga with the ghats of Varanasi behind them"),
  sections: [
    S("Kashi yatra: which holy places fit into one trip?",
      "Do not try to see everything. A yatra with ten temples in five days leaves you with tired knees and mixed-up photos. Begin with the place that matters most to your family.",
      table(
        ["Place", "Why families go", "Days", "From Delhi"],
        [
          ["Varanasi (Kasi, Kashi)", "Lord Shiva, the Ganga, rites for ancestors", "2 to 3", "809 km"],
          ["Ayodhya", "Birthplace of Lord Rama, Ram Mandir", "1 to 2", "680 km"],
          ["Prayagraj", "Meeting of Ganga and Yamuna", "half to 1", "about 690 km"],
          ["Haridwar", "Ganga Aarti, sacred bath", "1", "220 to 250 km"],
          ["Rishikesh", "Ashrams, yoga, quiet river", "1 to 2", "240 to 250 km"],
          ["Mathura and Vrindavan", "Lord Krishna, on the way to Agra", "1", "about 180 km"],
        ],
        "Distances by road, approximate."
      ),
      "Two groups come out of this table. **East:** Ayodhya, Varanasi and Prayagraj. **North:** Haridwar and Rishikesh. With one week, choose one group. With ten days or more, do both."
    ),
    S("Kashi yatra by taxi: full 2027 vehicle list",
      "A yatra often means three generations in one vehicle. Choose by the number of knees that need space, not only by the number of seats.",
      fleetTable("my", [4, 6], "2027 rates per car with 250 km a day and ₹500 a day for the driver. RM1 is about ₹22.40. Tolls, parking, state tax and GST are extra."),
      "Temple groups from one taman or sangam usually take the 12 or 16-seat van. Everyone hears the same bhajan and arrives at the ghat together."
    ),
    S("Delhi to Varanasi: flight, train or car?",
      table(
        ["Option", "Time to Varanasi", "Good for"],
        [
          ["Domestic flight", "about 1.5 hours in the air", "Elders and short holidays"],
          ["Vande Bharat train", "about 8 hours", "People who like to watch the land"],
          ["Car with one or two stops", "12 to 14 hours in total", "Families with luggage who also visit Ayodhya or Agra"],
        ],
        "Check current timetables before you plan the day."
      ),
      "The road from Delhi runs over fast expressways via Agra and Lucknow. We do **not** recommend driving to Varanasi in one go after a flight from KL. Break the journey in Agra, Lucknow or Ayodhya.",
      "There is also a mixed way: fly from Delhi to Varanasi, visit Ayodhya by car, and fly back. It is more expensive, but kind to people over seventy. Ask us for the local part as a separate quote."
    ),
    S("Car fares for the yatra in rupees and ringgit",
      table(
        ["Car", "Varanasi, 3-day return", "Ayodhya, 2-day return", "Loop of 6 days"],
        [
          ["Sedan", "₹23,031 (RM1,028)", "₹19,194 (RM857)", "about ₹22,800 (RM1,018)"],
          ["Ertiga", "₹28,127 (RM1,256)", "₹23,478 (RM1,048)", "about ₹28,200 (RM1,259)"],
          ["Innova Crysta", "₹36,622 (RM1,635)", "₹30,618 (RM1,367)", "about ₹31,800 (RM1,420)"],
          ["Tempo Traveller, 12 seats", "On request", "On request", "about ₹42,600 (RM1,902)"],
        ],
        "The two return fares are published per car, with GST and driver allowance. The loop is our estimate for 1,800 km and six days with driver allowance, before GST. Tolls, parking and entry tax are always extra."
      ),
      "One-way drops are possible too: **Delhi to Varanasi ₹15,605** in a sedan, about RM697, and **Delhi to Ayodhya ₹13,167**, about RM588. This helps if you fly home from another city.",
      "Read more on the pages for [Delhi to Varanasi](/delhi-to-varanasi-cab-service) and [Delhi to Ayodhya](/delhi-to-ayodhya-cab-service)."
    ),
    S("8-day Varanasi and Ayodhya tour from Malaysia",
      ol(
        "**Day 1:** fly from KL to Delhi and sleep near the airport.",
        "**Day 2:** Delhi to Lucknow by expressway, about 8 hours with breaks. Early night.",
        "**Day 3:** Lucknow to Ayodhya, about 135 km. Darshan in the afternoon, evening at the Saryu river.",
        "**Day 4:** morning in Ayodhya, then 220 km to Varanasi. Rest.",
        "**Day 5:** boat at sunrise, Kashi Vishwanath, quiet afternoon, Ganga Aarti.",
        "**Day 6:** rites for ancestors or a visit to Sarnath.",
        "**Day 7:** long drive towards Agra or Kanpur with a night on the way.",
        "**Day 8:** back to Delhi and the night flight home."
      ),
      "If the group includes elders, replace days 7 and 8 with a flight from Varanasi to Delhi. The car then ends in Varanasi, and we quote it as a one-way tour.",
      "You can also stop in Agra on day 7 and see the Taj Mahal in the morning of day 8, as long as it is not a Friday. Our [Taj Mahal guide](/en-my/taj-mahal-tour-from-malaysia) has the opening hours."
    ),
    S("Varanasi, India: the river at dawn and at dusk",
      "**Varanasi**, also called Banaras or Kashi, has more than eighty **ghats**, the wide stone steps that lead to the Ganga. Life happens here in public. People bathe, pray, wash clothes, practise yoga and drink tea, all within a hundred metres.",
      "Take a **boat before sunrise**. Bells sound from the temples, and the houses turn from grey to gold. Agree on the price and the length of the tour before you step in, and ask for life jackets for everybody.",
      "In the evening, the **Ganga Aarti** begins at Dashashwamedh Ghat after sunset. Young priests in silk swing heavy brass lamps to the sound of conch shells. Be there an hour early for a seat on the steps, or watch from a boat.",
      "Between these two hours, rest. The old lanes are narrow, warm and full of scooters, and the afternoon is made for sleep.",
      h3("At the burning ghats"),
      "At Manikarnika and Harishchandra, families say goodbye to their dead day and night. Walk past in silence and **never take photos**. If someone asks for money for firewood, you may simply say no."
    ),
    { photo: img("traveller-with-holy-men-india", 1400, 1000, "A visitor greeting holy men with folded hands", "Young woman with folded hands sitting between three men in orange turbans and robes in front of a stone wall"), ...S("Priests, holy men and donations: how to behave",
      "You will meet many people in orange robes. Some have left family and home for a life of prayer. Others know that visitors pay for a photo. Both will answer a respectful **namaste** with folded hands.",
      ol(
        "Ask before you take a picture. If a small gift is expected, agree first.",
        "Accept a tilak on the forehead only if you want it. A donation is often expected afterwards.",
        "Give in a donation box if you wish to support a temple, and ask for a receipt.",
        "Do not hand over your passport or a large note \"to be blessed\".",
        "Say \"nahi, dhanyavaad\" for no, thank you, and keep walking."
      ),
      "Malaysians are often surprised by how directly people ask. It is not meant as an insult. A calm voice works better than an angry one.",
      "If a priest is important for your visit, find one through a temple office, a mutt or a family in Varanasi whom you trust. A person who speaks Tamil or Telugu can usually be arranged, because many pilgrims come from South India."
    ) },
    S("Kashi Vishwanath Temple darshan: what to prepare",
      "**Kashi Vishwanath** is one of the twelve Jyotirlinga shrines of Lord Shiva. Since 2021 a broad corridor has linked the temple with the river, and walking is easier than before. Lines can still take from thirty minutes to several hours.",
      table(
        ["Bring", "Leave at the hotel or locker"],
        [
          ["Passport", "Phone, camera, smartwatch"],
          ["Simple clothes that cover shoulders and knees", "Bags, belts and leather items"],
          ["Small cash for offerings", "Pens, cosmetics and lighters"],
          ["Patience and water before the line", "Expensive jewellery"],
        ],
        "Rules may change. Look at the notice at the gate or on the temple's official website."
      ),
      "Special darshan and aarti tickets are sold through the temple's own website and counters. Be careful with strangers who promise a \"VIP line\".",
      "Mondays, Maha Shivaratri and the month of Shravan bring huge crowds. In 2027, **Maha Shivaratri is on 6 March**. It is deeply moving, but not for people who fear tight spaces."
    ),
    S("Rites for ancestors in Kasi",
      "Many families come to Kasi for **pitru karma**, with pind daan and tarpanam for parents and grandparents. Some also carry ashes for immersion in the Ganga. A few steps make the day easier.",
      ol(
        "Speak with your priest in Malaysia first. He can tell you which rite is right and what you need.",
        "Write down names, the date of passing by the Tamil calendar, gotra and nakshatra, if you know them.",
        "Arrange the priest in Varanasi before you fly, and agree on language, duration and the total cost.",
        "Keep the morning completely free. Eat lightly and wear simple cotton clothes.",
        "Bring a towel and a second set of clothes for after the bath."
      ),
      "**Ashes on a plane:** airlines have their own rules. Usually they ask for the death certificate, the cremation certificate and a sealed container. Ask your airline and the High Commission of India in writing.",
      "Your driver knows this kind of day. The car waits at the nearest allowed point, and nobody looks at the watch."
    ),
    S("Ayodhya temple: visiting the Ram Mandir",
      "For everyone who grew up with the Ramayana, **Ayodhya** feels familiar. The new **Ram Mandir** of pink sandstone was opened in January 2024 and has changed the small town completely: new roads, an airport and wide paths for pilgrims.",
      "General darshan is free. Reports on the winter schedule from November 2026 speak of long opening hours from early morning until about 10 pm, with a break for the deity in between. The times have been changed several times, so check the website of the **Shri Ram Janmabhoomi Teerth Kshetra** trust.",
      ol(
        "Carry your **passport**. Aarti passes and special entry need an ID.",
        "Phones and bags usually go into a free locker.",
        "The walk from the drop point can be more than a kilometre. Wheelchairs are available for elders.",
        "Visit **Hanuman Garhi** first, as local custom suggests. It has 76 steps.",
        "End the day at the **Saryu** ghats, where lamps are lit after sunset."
      ),
      "Tuesday, Saturday, Ram Navami and Diwali are the busiest. A Wednesday or Thursday morning is gentler. For local trips, see [cab service in Ayodhya](/popular-routes/cab-service-in-ayodhya)."
    ),
    { photo: img("two-friends-clock-tower-haridwar", 899, 599, "Evening at the clock tower in Haridwar", "Two young women standing together in front of the golden base of the clock tower at Har Ki Pauri in Haridwar at dusk"), ...S("Haridwar: the first big stop of the Ganga",
      "In **Haridwar**, the river leaves the mountains and enters the plain. The centre is **Har Ki Pauri**, a ghat with a clock tower on an island in the stream. Every evening, thousands of people sing the aarti and send small leaf boats with a flame down the water.",
      "The current is fast and cold, even in May. Use the chains and bars when you bathe, and hold children firmly. Men and women bathe in clothes. Changing rooms exist but are simple.",
      "Come an hour before sunset. Volunteers in uniform may ask for a donation during the aarti and should give a printed receipt.",
      "**Important for 2027:** the **Ardh Kumbh Mela** in Haridwar is announced from about 14 January to 20 April, with the largest bathing days reported on 6 March, 8 March and 14 April. On such days roads are closed, cars stop far outside, and hotels multiply their prices. If you want the festival, book very early. If you want peace, choose another month.",
      "Fares and road details are on our [Delhi to Haridwar](/delhi-to-haridwar-cab-service) page."
    ) },
    { photo: img("travellers-painted-wall-rishikesh", 1040, 694, "At a painted wall in Rishikesh", "Two women with outstretched arms in front of an orange mural with butterfly wings and the words We love Rishikesh"), ...S("Rishikesh: yoga, ashrams and a softer rhythm",
      "Only 20 to 25 km after Haridwar, **Rishikesh** feels like a different world. The Ganga is green, forest covers the hills, and foot bridges connect the two banks. People come for a morning of yoga, a week in an ashram or simply for tea with a view.",
      "See the evening aarti at **Triveni Ghat** or at **Parmarth Niketan**, which is smaller and gentler than in Varanasi. The old **Beatles Ashram** with its painted halls is a favourite of younger visitors.",
      "The town is vegetarian and free of alcohol near the river. For Malaysians who keep a vegetarian fast during a yatra, it is the easiest place in India to eat.",
      "One-way cars from Delhi cost about ₹5,000 to ₹6,500 for a sedan, or RM223 to RM290. See [Delhi to Rishikesh](/delhi-to-rishikesh-cab). A three-day trip to both towns is about ₹9,750, or RM435, before tolls and taxes.",
      "The hills beyond Rishikesh are a different matter. Please read the next section before you add a mountain temple."
    ) },
    S("Kedarnath and Char Dham: only with a separate plan",
      "**Kedarnath** is one of the most searched holy places among Malaysians. It lies at about 3,580 metres and is reached by a trek of 16 km or more, by pony, or by helicopter in good weather. The temple is **closed in winter** and normally opens from late April or May until around Diwali.",
      "The High Commission of Malaysia warned on 26 December 2026 about landslides and avalanches in Uttarakhand and other mountain states, and it advises against visits during the **monsoon from late June to September**. That leaves May to mid-June and the weeks after the rains.",
      ol(
        "Plan at least six days from Delhi for Kedarnath alone.",
        "Registration for the yatra is required. Use the official Uttarakhand website.",
        "Elders and people with heart or lung problems should see a doctor first.",
        "Keep two spare days, because roads can close without notice."
      ),
      "If you feel called to go, start with our [Delhi to Kedarnath taxi](/delhi-to-kedarnath-taxi) page and do not combine it with Varanasi in the same week."
    ),
    S("Prayagraj, Sarnath and other short detours",
      h3("Prayagraj"),
      "About 120 km from Varanasi, the green Yamuna meets the brown Ganga at the **Triveni Sangam**. A boat takes you to the line where the colours touch, and many families bathe there. Agree on the boat price for the whole group.",
      h3("Sarnath"),
      "Ten kilometres from Varanasi, the Buddha gave his first teaching in the deer park of **Sarnath**. The site is green and quiet. Malaysian Buddhists often make it the main goal of their trip and continue to **Bodh Gaya**, about 250 km away.",
      h3("Mathura and Vrindavan"),
      "On the road between Delhi and Agra, these two towns belong to Lord Krishna. A stop of three hours is enough for the birthplace temple and one temple in Vrindavan. Watch out for monkeys, which steal glasses."
    ),
    S("Food, health and comfort for elders",
      "South Indian food is easier to find in Varanasi than you might expect. Near Hanuman Ghat and Kedar Ghat, small places serve idli, dosa and curd rice to pilgrims from Tamil Nadu.",
      ol(
        "Drink only bottled or filtered water. Use it for brushing teeth as well.",
        "**Do not swallow river water** during the bath, and keep small wounds dry.",
        "Carry all medicine for the full trip plus three days, with the prescription.",
        "Slippers with grip are safer on wet steps than bare feet or new sandals.",
        "A folding stool weighs little and saves many knees.",
        "Ask for a ground-floor room or a hotel with a lift."
      ),
      "Winter mornings in Varanasi can fall to 8 degrees, and fog delays trains and planes. Summer brings 42 degrees and more. Elders feel best in **November, February and early March**."
    ),
    S("Best time for Varanasi: festivals and quiet weeks",
      table(
        ["Time", "What happens", "For whom"],
        [
          ["October and November", "Clear air, Diwali season, Dev Deepawali with thousands of lamps", "Everyone; book early for the festival nights"],
          ["December and January", "Cold and foggy, Makar Sankranti in mid-January", "Fit travellers with flexible dates"],
          ["February and March", "Mild; Maha Shivaratri and Holi", "The best weather for elders"],
          ["April to June", "Very hot plains; Ram Navami in Ayodhya in April", "Early risers only"],
          ["July to September", "High river, boats often stopped", "Pilgrims who come for Shravan"],
        ]
      ),
      "Malaysian school holidays at the end of the year fall into the cold season. That is fine for temples, but leave space for fog: never plan a flight home on the same day as a long drive."
    ),
    S("A car for a yatra: what is different",
      "A temple trip has another rhythm. You start at 4.30 am, wait for hours and carry wet clothes. A good car and a patient driver matter more than speed.",
      ol(
        "**Early starts:** tell us the evening before, so that the driver can sleep.",
        "**Shoes and bags:** they stay in the locked car while you are inside.",
        "**Wet clothes:** bring two plastic bags. The seats will thank you.",
        "**Vegetarian stops:** say it once, and the driver chooses only such places.",
        "**Drop points:** old towns are closed to cars. An e-rickshaw covers the last kilometre."
      ),
      "For six people we suggest an Innova Crysta, and for ten or more a [tempo traveller](/tempo-traveller-on-rent-in-delhi). Temple committees and family groups from Malaysia often travel with 12 to 20 people, and one vehicle keeps the elders together."
    ),
    S("Silk, brass and holy water: what to bring home",
      "Varanasi has woven **Banarasi silk** for centuries. A real handwoven saree takes weeks and has a price to match. In simple shops you mostly find machine-made cloth, which can be lovely as well, if you pay the right amount for it.",
      ol(
        "Look at the back of the fabric. Handwork shows small irregular threads.",
        "Compare in at least three shops, and do not follow a boatman to \"his uncle's factory\".",
        "Brass lamps and bells are heavy. Weigh them before you fall in love.",
        "**Ganga water:** use a strong bottle with a tight lid, wrap it twice and put it in the checked bag. Ask your airline about the limit.",
        "Rudraksha beads and prasad are light and make good gifts for the family temple at home."
      ),
      "Malaysian customs may have rules for plants, seeds and food. Keep items sealed, and declare them if you are not sure."
    ),
    S("Combine the yatra with a few easy days",
      "After a week of temples, young people in the family may want something else. That is fair, and it keeps the peace.",
      ol(
        "**One day of city life:** see the [Delhi guide for Malaysians](/en-my/delhi-trip-from-malaysia) for markets and food.",
        "**Three more days:** forts and palaces on the [Golden Triangle](/en-my/golden-triangle-tour-from-malaysia).",
        "**Cooler air in summer:** the pine hills of [Manali and Shimla](/en-my/manali-shimla-tour-from-malaysia)."
      ),
      "Do the yatra first. The mind is quieter, and nobody arrives at the temple with ten shopping bags.",
      "Before you book flights, look at the [India visa rules for Malaysians](/en-my/india-visa-for-malaysians). A visit to temples is normally covered by the e-Tourist visa."
    ),
    S("Varanasi tour package from Malaysia or your own plan?",
      "A **Varanasi tour package from Malaysia** usually includes flights, vegetarian meals, a group leader and often a priest for the rites. Many families choose it for their first **Kasi yatra**, and with older parents it makes sense.",
      "Your own plan is better if you want to stay longer at one ghat, avoid a crowded bus or combine the temples with family matters. Fly to Varanasi, use a local car there, and take our car for the Delhi, Haridwar and Rishikesh part. We provide vehicles and drivers; flights, rooms and rites are booked by you."
    ),
    S("Varanasi, India: two days without hurry",
      "**Varanasi, India** is best seen slowly. This plan leaves time to sit down.",
      ol("**Day 1, afternoon:** arrive, rest, then walk to the river with someone from the hotel.", "**Day 1, evening:** watch the Ganga Aarti from the steps or from a boat. Come early for a place.", "**Day 2, 5:30:** boat ride at sunrise, then breakfast near the ghats.", "**Day 2, morning:** Kashi Vishwanath Temple. Leave phones and bags in the hotel.", "**Day 2, after lunch:** Sarnath, about 10 km away, where the Buddha gave his first sermon.", "**Day 2, evening:** silk shops, or a quiet hour at Assi Ghat."),
      "The old lanes are narrow and cars cannot enter them. Choose a hotel that explains how to reach it with luggage, and ask about stairs if you travel with parents."
    ),
    S("Ayodhya temple visit: a short checklist",
      "The **Ayodhya temple** for Sri Ram draws very large crowds, especially on festival days and weekends.",
      ol("Check darshan hours on the temple trust's official website before you travel.", "Carry your passport, because identity papers may be requested.", "Leave bags, phones and leather items in the hotel or the lockers.", "Wear shoes that are easy to take off.", "Ask about wheelchairs at the entrance area if your parents need one.", "Do not pay strangers who promise a faster queue."),
      "Hanuman Garhi and the river steps of the Sarayu are close by. With one night in Ayodhya, you can see the river in the evening and the temple early next morning."
    ),
    S("Kasi yatra for parents: how to keep it gentle",
      "A **Kasi yatra** can be tiring for people above seventy, and most of the difficulty can be planned away.",
      ol("Choose one place per half-day, never two.", "Book rooms on a low floor, or with a lift.", "Keep medicine for the whole trip in the hand luggage.", "Carry a small folding stool for long queues, if the temple allows it.", "Fix lunch at the same hour as at home.", "Give every elder a card with the hotel's name and your phone number."),
      "Speak about the rites before you leave Malaysia. If the family has a priest at home, ask what is needed and how long it takes. Then a morning on the ghats becomes peaceful and not a negotiation."
    ),
    S("Ayodhya and Varanasi by road: what the day looks like",
      "The two cities are a half-day apart by car. Leave after breakfast, stop once for tea and arrive in time for lunch. In the afternoon visit Hanuman Garhi, rest, and walk to the Sarayu river at sunset. Sleep there and go for darshan the next morning, when everyone is fresh. Doing both cities in a single day looks possible on a map, but elders pay for it with sore knees."
    ),
    S("How to book your Varanasi and Ayodhya car",
      ol(
        "Dates and flight numbers, or two possible weeks.",
        "Number of people, with the age of the oldest and the youngest.",
        "The one place that must not be missed.",
        "Rites you want to perform, and the preferred day.",
        "Walking problems, wheelchairs and diet."
      ),
      "We answer on [WhatsApp](" + WA + ") with a route, a car and a written fare. The booking is confirmed with a 15% advance. Go India Cab provides the car and driver, while priests, hotels and temple passes are arranged by you.",
      "All other rates for visitors from Malaysia are on the page [private car with driver in India](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Can older parents manage Varanasi, India?", "Yes, with a slow plan, a hotel without many stairs and a boat instead of long walks between the ghats."),
    Q("Is there a direct flight from Kuala Lumpur to Varanasi?", "Do not count on one. Most travellers fly via Delhi or another Indian city. Check current schedules before booking."),
    Q("How many days are needed for Varanasi and Ayodhya?", "At least four days on the ground: two or three in Varanasi and one or two in Ayodhya. With flights from Malaysia, plan seven to nine days."),
    Q("How far is Ayodhya from Varanasi?", "About 220 km, or four to five hours by car."),
    Q("How much is a car from Delhi to Varanasi?", "₹15,605 one way in a sedan, about RM697, and ₹23,031 for a three-day return, about RM1,028. Tolls and parking are extra."),
    Q("Can foreigners enter the Kashi Vishwanath temple?", "Yes, visitors are generally admitted with their passport. Phones and bags must stay outside. Follow the current rules at the gate."),
    Q("Is darshan at the Ram Mandir free?", "Yes, general darshan is free. Aarti passes are limited and issued by the temple trust."),
    Q("Can we perform rites for our ancestors in Varanasi?", "Yes. Arrange a priest before you travel and agree on the rite, the language and the full cost."),
    Q("Can I carry ashes from Malaysia to India?", "It is possible with documents such as the death and cremation certificates. Ask your airline and the High Commission of India for the exact rules."),
    Q("What is the best time to visit Varanasi?", "October to March. November and February are the most comfortable months for elders."),
    Q("Is it safe to bathe in the Ganga?", "It is a personal and religious choice. Hold on to the chains, do not swallow water and keep children close."),
    Q("Can we visit Kedarnath in December?", "No. The temple is closed in winter. It normally opens from late April or May until around Diwali."),
    Q("Is the Kumbh Mela in Haridwar in 2027?", "Yes, the Ardh Kumbh is announced from about 14 January to 20 April 2027. Expect road closures and full hotels on bathing days."),
    Q("Is vegetarian food easy to find?", "Yes. Most places near temples serve only vegetarian food, and Varanasi also has South Indian kitchens."),
    Q("Do you have drivers who speak Tamil?", "Our drivers usually speak Hindi and basic English. For Tamil, arrange a guide or priest in the city."),
    Q("Is an e-Tourist visa enough for a yatra?", "Normally yes, if you travel as a visitor. Religious work or preaching needs a different visa."),
  ],
}
