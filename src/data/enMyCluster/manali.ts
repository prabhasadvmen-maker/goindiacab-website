import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { S, Q, HUB, WA, img, type MyPage } from "./shared"

// Travel advisory: High Commission of Malaysia, New Delhi, 26 December 2026. UPDATE when it is withdrawn or replaced.
// Rohtang rules: rohtangpermits.hp.gov.in, read 29 December 2026. Fares: 250 km per day at the approved rate + ₹500 driver allowance per day. ₹22.40 per ringgit.
// Keywords: Google Keyword Planner, Malaysia, December 2026.
export const manali: MyPage = {
  slug: "manali-shimla-tour-from-malaysia",
  navTitle: "Manali and Shimla tour from Malaysia",
  navNote: "Snow months, the winter advisory, a 7-day route, permits and costs in RM",
  metaTitle: "Manali Shimla Tour from Malaysia: Snow, 7-Day Route & Cost",
  metaDescription:
    "Manali and Shimla tour from Malaysia: when to see snow, the December 2026 travel advisory, a 7-day route from Delhi, car cost from ₹22,750 (RM1,016) and FAQs.",
  h1: "Manali & Shimla Tour",
  h1Tagline: "from Malaysia: Snow & Cost",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "manali india",
  ctaHeading: "Ask about roads, dates and your car",
  intro: "Planning a **Manali trip from Malaysia**? **Manali, India** and **Shimla** are the hill towns closest to Delhi where a Malaysian family can touch snow, mostly in **January and February**. They are also real mountains with real weather. This guide covers the current travel advisory, **Manali weather** and snow months, a 7-day route, halal food, permits and costs in ringgit.",
  quick: {
    q: "Is Manali a good trip from Malaysia, and when?",
    a: "Yes, with enough days. Fly to **Delhi**, then drive **about 540 km to Manali** or **350 km to Shimla**. Plan **seven days** for both. A private car costs about **₹22,750 (RM1,016) for a sedan** or **₹31,500 (RM1,406) for an Innova Crysta**. Snow is most likely in **January and February**, but the Malaysian High Commission asked travellers on **26 December 2026** to consider postponing mountain trips until winter ends. **April to mid-June and October** are the easier months.",
  },
  hero: { src: "/tour-photos/manali-snow-valley-with-visitors-and-mountains.jpg", width: 738, height: 414, caption: "A snow field near Manali, India", alt: "People walking and playing on a broad snow field under forested slopes and white peaks near Manali" },
  sections: [
    S("Read this first: the Malaysian travel advisory",
      "On **26 December 2026**, the [High Commission of Malaysia in New Delhi](https://www.kln.gov.my/web/ind_new-delhi/post/consular-notice-travel-advisory-for-malaysians-visiting-mountainous-regions-in-india) published a notice for people who travel to the mountains of Jammu, Kashmir, Ladakh, **Himachal Pradesh** and Uttarakhand. Landslides and avalanches had happened, and some Malaysians were stranded in Kashmir and missed their flights.",
      "In short, the notice asks you to:",
      ol(
        "Follow weather forecasts, road reports and the orders of local authorities.",
        "**Consider postponing** the trip until winter has ended.",
        "Carry extra money for more hotel nights and new flight tickets.",
        "Buy insurance that covers medical care, cancellation and delays, and read the exclusions.",
        "Check the operator before you pay, and be careful with individuals who sell tours alone.",
        "**Avoid these mountains in the monsoon**, from late June to September."
      ),
      "Manali and Shimla are both in Himachal Pradesh, so this concerns you. We earn money with these trips, and we still say it clearly: if your dates are fixed and tight, do not choose the hills in January. Read the latest version of the notice before you book and again before you leave Delhi."
    ),
    S("Manali or Shimla? A quick comparison",
      table(
        ["", "Shimla", "Manali"],
        [
          ["Height", "about 2,200 m", "about 2,050 m"],
          ["Road from Delhi", "350 km, 8 to 9 hours", "540 km, 12 to 14 hours"],
          ["Feeling", "Old hill town on a ridge", "River valley under white peaks"],
          ["Similar to", "Cameron Highlands with history", "Nothing in Malaysia"],
          ["Best for", "Walks, cafes, older parents", "Snow, adventure, big views"],
          ["Minimum", "2 nights", "3 nights"],
        ]
      ),
      "Four days? Take **Shimla** only. Five or six days and a strong wish for snow? Take **Manali** only. Seven days or more? Do both and enjoy the road between them.",
      "Kinabalu is higher than both towns, but you climb it for a day and come down. Here people live, go to school and sell noodles between the peaks."
    ),
    S("Manali snow: when does it snow in Manali and Shimla?",
      table(
        ["Month", "Snow", "Road situation"],
        [
          ["December", "Possible in town, likely at Solang", "Ice in the morning, first closures"],
          ["January", "Most likely", "Closures and delays are common"],
          ["February", "Very likely", "Still winter, longer days"],
          ["March", "Higher places only", "Better, some landslides after rain"],
          ["April to mid-June", "Only near high passes", "Mostly good, busy in May and June"],
          ["Late June to September", "None", "Monsoon: avoid"],
          ["October, November", "Rare until late November", "Usually the clearest weeks"],
        ],
        "Based on typical years. Nobody can sell you snow on a fixed date."
      ),
      "Many people search for **snow in India** and book two nights. One cloudy day later they go home without it. Give the mountains three nights, and use the clearest morning.",
      "Would you like snow with less risk? Come in **late March or April**. Manali itself is green with apple blossom, and higher places can still have old snow, reached by local vehicles."
    ),
    S("7-day Manali and Shimla tour from Delhi",
      ol(
        "**Day 1, Delhi to Chandigarh:** about 250 km. Rock Garden, early dinner, sleep.",
        "**Day 2, Chandigarh to Shimla:** about 115 km of curves. Afternoon on the Ridge.",
        "**Day 3, Shimla:** Viceregal Lodge and Mall Road, or Kufri.",
        "**Day 4, Shimla to Manali:** about 250 km, seven to nine hours through the Kullu valley.",
        "**Day 5, Manali:** Hadimba temple, Old Manali, hot springs at Vashisht.",
        "**Day 6, Solang Valley:** snow or cable car. In the afternoon drive down to Mandi or Bilaspur.",
        "**Day 7, back to Delhi:** arrive in the evening."
      ),
      "Most packages from KL squeeze this into five or six days. The difference is one night in Chandigarh and one on the way down. It costs less than a dinner for four, and nobody arrives green in the face.",
      "Add **one free day in Delhi** before the flight home. From December to March that day is not a luxury. It is your insurance."
    ),
    S("Manali trip cost: car from Delhi in ringgit",
      table(
        ["Car", "Shimla, 4 days", "Manali, 5 days", "Both, 7 days"],
        [
          ["Sedan", "₹13,000 (RM580)", "₹16,250 (RM725)", "₹22,750 (RM1,016)"],
          ["Ertiga", "₹16,000 (RM714)", "₹20,000 (RM893)", "₹28,000 (RM1,250)"],
          ["Innova Crysta", "₹18,000 (RM804)", "₹22,500 (RM1,004)", "₹31,500 (RM1,406)"],
          ["Tempo Traveller, 12 seats", "₹24,000 (RM1,071)", "₹30,000 (RM1,339)", "₹42,000 (RM1,875)"],
        ],
        "250 km per day at ₹11, ₹14, ₹16 or ₹22 per km plus ₹500 driver allowance per day. Tolls, parking, state tax, GST, permits and local 4x4 taxis are extra."
      ),
      "One-way sedan fares start at **₹4,500 to Shimla**, about RM201, and **₹6,500 to Manali**, about RM290. Route details are on the pages [Delhi to Shimla](/delhi-to-shimla-cab) and [Delhi to Manali](/delhi-to-manali-cab).",
      "If snow closes a road and you stay longer, each extra day is charged like a normal day: ₹3,250 for a sedan or ₹4,500 for an Innova Crysta. Ask for this in writing, so that a storm does not end in a discussion."
    ),
    { photo: img("two-guests-driver-innova-crysta", 1340, 1340, "Guests with their driver and an Innova Crysta", "Woman in a striped dress and man in a striped shirt on either side of a driver in white, in front of a white Innova Crysta"), ...S("Why we prefer an Innova Crysta in the hills",
      "A sedan reaches both towns on a normal day. Still, for four people with winter bags we recommend the **Innova Crysta**. It stands higher above the ground, pulls easily on steep roads and has space for jackets, boots and a sleepy child.",
      "More important than the car is the person at the wheel. Mountain driving is patience: slow before a blind curve, a short horn, a hand signal to the truck. We send drivers who know these roads.",
      ol(
        "We drive in **daylight** in the hills. If it gets late, we stop.",
        "The driver decides when a road is not safe. Please do not argue about ten more kilometres.",
        "Seat belts are for all rows.",
        "The driver needs a rest of at least eight hours at night."
      ),
      "After fresh snow, ordinary cars may be stopped below Solang or before the Atal Tunnel. Local 4x4 taxis then take over for an extra fee. This is a rule of the authorities, not a trick. Keep some cash for it."
    ) },
    S("Places to visit in Manali, India",
      ol(
        "**Solang Valley, 13 km:** snow play in winter, cable car and paragliding in the dry season.",
        "**Hadimba temple:** a wooden temple from the 16th century in a cedar forest.",
        "**Old Manali:** cafes, music and bakeries above the river.",
        "**Vashisht:** a village with hot springs and a walk to a waterfall.",
        "**Naggar, 20 km:** a castle of wood and stone with a view over the valley.",
        "**Atal Tunnel and Sissu:** nine kilometres under the mountain into a dry, wide valley, when it is open."
      ),
      "Two places a day are enough. In May and December, the road to Solang turns into a car park by 10 am. Leave at 8 am, and you will meet the crowd on your way home.",
      "**Mall Road** is the evening walk, with shawls, dried apricots and hot corn. Beanies and gloves are cheap here, so do not buy a full winter set in KL."
    ),
    S("Rohtang Pass and permits",
      "**Rohtang Pass** is almost 4,000 metres high. A guide dated 5 December 2026 reported that heavy snow had closed the road from Manali. In most years it opens again around May.",
      table(
        ["Rule on the official permit site", "Detail"],
        [
          ["Vehicles per day", "800 petrol and 400 diesel"],
          ["Fee for a car", "₹500 permit and ₹50 congestion charge"],
          ["Validity", "One day, up and down"],
          ["Booking window", "Up to two days ahead, at 10 am and 4 pm"],
          ["Vehicle", "Not older than ten years, with a pollution certificate"],
        ],
        "From rohtangpermits.hp.gov.in, read on 29 December 2026."
      ),
      "Most guests use a Manali taxi for this trip, because local drivers know the system. If the pass is closed, nobody can take you there, even if a man on Mall Road says he can. See the [official permit site](https://rohtangpermits.hp.gov.in/) for the current status."
    ),
    S("Shimla: trains, tea and steep streets",
      "British officials ruled India from **Shimla** during the summer months, and the town still has a church, a theatre and houses with wooden balconies. The centre is closed to normal cars. You take a public lift or walk up.",
      ol(
        "**The Ridge and Christ Church:** the main square with mountain views.",
        "**Mall Road:** bakeries, bookshops and woollens.",
        "**Viceregal Lodge:** a grand house where the future of India was discussed in 1945.",
        "**Jakhu Hill:** a tall Hanuman statue and many cheeky monkeys. Hide your glasses.",
        "**Kalka to Shimla railway:** a narrow mountain line on the UNESCO list, with more than a hundred tunnels."
      ),
      "Ride one part of the toy train and let the car wait at the next station. Children love it, and the driver has tea.",
      "Families with a stroller should ask the hotel one question: can a car drive to the door? In Shimla, \"five minutes from the Mall\" may mean two hundred steps."
    ),
    { photo: img("couple-colourful-indian-market", 900, 600, "A colourful market lane in India", "Man in a red T-shirt and woman in a blue top smiling between stalls full of bangles, necklaces and small souvenirs"), ...S("Shopping in the hills: wool, apples and patience",
      "Himachal is wool country. A **Kullu shawl** has a plain body and bright patterned borders. It is thin enough for an office with cold air conditioning in KL, and it lasts for years. Look for a label from a weavers' society and ask for a bill.",
      "Real pashmina is expensive everywhere. If a seller shows you \"pure pashmina\" for the price of a pizza, it is a nice scarf made of something else. Buy it if you like it, at the price of a nice scarf.",
      "Good presents for the office are dried apple rings, walnuts, honey and rhododendron juice. Check that bottles and jars are closed well, and put them in the checked bag.",
      "In the bazaar you may bargain with a smile. In government emporiums the prices are fixed, and that is relaxing too. Remember that you still have a flight with a weight limit, and that a wet snow jacket is heavy."
    ) },
    S("Halal food and warm meals in Himachal",
      "Muslims are a small minority in Himachal, so halal restaurants are fewer than in Delhi. Both towns have some, mostly near the main bazaar and the mosques. Ask your hotel on the first evening.",
      "Many Malaysian guests simply eat vegetarian in the hills, and it is not a sacrifice. After a morning in the snow, hot food tastes better than any menu promises.",
      ol(
        "**Siddu:** a steamed bread with a filling of poppy seeds or walnuts.",
        "**Rajma chawal:** red beans with rice, the comfort food of the north.",
        "**Vegetable momos and thukpa:** dumplings and noodle soup from the Tibetan kitchen.",
        "**Trout:** fresh from the cold rivers of Kullu.",
        "**Hot ginger tea:** at every second corner."
      ),
      "Bring a few sachets of your favourite sambal and instant noodles for late arrivals. Kitchens close early in winter. For prayers, ask for a clean sheet and the direction of the qibla, or use an app. Water for wudu can be ice cold in the morning, so ask for a hot bucket."
    ),
    { photo: img("four-guests-suitcases-beside-car-delhi", 960, 1200, "Four guests with suitcases beside their car", "Two women and two men with several suitcases standing behind a white car under a blue sky"), ...S("What to pack for Malaysians who do not own a winter coat",
      "Nobody needs to buy a mountain wardrobe for one week. The trick is **layers**: thin, dry and easy to remove in a warm car.",
      ol(
        "**April to June:** T-shirts, one fleece, a light rain jacket and a cap.",
        "**October and November:** fleece, windproof jacket, long trousers and closed shoes.",
        "**December to March:** thermal underwear, a thick jacket, gloves, a beanie, wool socks and waterproof shoes with grip."
      ),
      "Snow suits and rubber boots can be rented on the road to Solang. Inspect them, agree on the price and wear your own thick socks inside.",
      "Take lip balm, sunscreen and sunglasses, because snow reflects light like a mirror. Moisturiser matters too. After three days in dry air, tropical skin begins to complain.",
      "A soft bag is easier to load than a hard case. Put one set of warm clothes in your hand luggage, because between Delhi and Shimla the temperature can fall by fifteen degrees in one afternoon.",
      "Electricity sometimes fails in a snowstorm. A power bank and a small torch turn that into an adventure instead of a problem."
    ) },
    S("Health: curves, height and cold",
      "At about 2,000 metres, most people feel nothing except a faster heartbeat on stairs. Higher up, near Rohtang, a headache is possible. Drink water, walk slowly and go down if you feel ill.",
      ol(
        "**Travel sickness:** sit in front, look at the road and eat lightly. Ask a pharmacist about tablets before you leave Malaysia.",
        "**Asthma:** cold, dry air can trigger it. Keep the inhaler on your body.",
        "**Small children:** change wet gloves and socks at once.",
        "**Older parents:** choose hotels without stairs, and keep the first day free.",
        "**Pregnant travellers:** speak with your doctor about long, winding roads."
      ),
      "Shimla and Manali have hospitals and pharmacies, but serious cases go to Chandigarh. This is one more reason for good insurance. Check that snow activities are not excluded in the small print."
    ),
    S("Snow activities: fair prices and safe choices",
      "At Solang you can ride a tube, a snow scooter or a short zip line, and try skis for half an hour. In the dry months, paragliding and **river rafting near Kullu** take over.",
      ol(
        "Ask the price **per person, with duration**, before you put on the helmet.",
        "Choose operators with a visible licence, and check straps and life jacket yourself.",
        "Do not fly or raft in strong wind, rain or high water, even if the seller says \"no problem\".",
        "Photos and videos are usually extra.",
        "Never walk on frozen rivers or snow bridges for a picture."
      ),
      "In winter the rivers are cold and low, so rafting is mostly a spring and autumn pleasure. A family with small children has just as much fun with a plastic sledge and a thermos of hot chocolate."
    ),
    { photo: img("couple-hotel-dinner-india", 1400, 1000, "Dinner at a hotel restaurant in India", "Older couple smiling at a dark wooden table with a small decorated cake and cups in a hotel restaurant"), ...S("Hotels: the questions that decide your nights",
      "A photo of a mountain view does not show the missing heater. Write to the hotel before you pay, and keep the answers.",
      ol(
        "Is there a **heater in the room**, and is it included in the price?",
        "Is hot water available in the morning and in the evening?",
        "Can a car reach the entrance after snowfall?",
        "Is dinner served in the hotel, and until what time?",
        "What happens to my payment if the road is closed?"
      ),
      "Old Manali has charm and steep lanes. The area along the river is flatter and better for families. In Shimla, hotels outside the centre, for example around Mashobra, offer forest and silence, and the car reaches the door.",
      "In May, June and around New Year, rooms are sold out weeks before. In the first half of November and in March you often get a better room for less.",
      "Is there a birthday or an anniversary on the trip? Tell the kitchen in the morning. A simple cake on a cold evening makes a warm memory."
    ) },
    S("Kullu valley: slow down between Shimla and Manali",
      "Between Shimla and Manali, the road follows the river **Beas** through the **Kullu valley**. Most people sleep in the car and miss it. In April the apple trees are white, and in September the branches bend under red fruit.",
      ol(
        "Visit a weavers' society and watch how a border pattern grows thread by thread.",
        "Stop for tea at a place above the river, not beside the traffic.",
        "See **Naggar Castle** on the quieter eastern bank.",
        "In October, ask about **Kullu Dussehra**, a week of processions with village gods."
      ),
      "One extra night in Naggar makes the whole trip softer. You arrive in Manali rested, and the famous places are still less than an hour away."
    ),
    S("Budget for a family of four, seven days",
      table(
        ["Item", "Rupees", "Ringgit"],
        [
          ["Innova Crysta with driver", "₹31,500", "RM1,406"],
          ["Tolls, parking, state tax", "about ₹4,500", "RM201"],
          ["Six nights, two rooms at ₹4,000", "₹48,000", "RM2,143"],
          ["Food", "about ₹21,000", "RM938"],
          ["Snow activities, local taxis", "about ₹8,000", "RM357"],
          ["Total without flights", "about ₹1,13,000", "about RM5,045"],
        ],
        "Our estimate for a normal month. Keep at least 15% in reserve for delays."
      ),
      "A **Manali tour package** can be cheaper per person because the group shares a bus. Ask if the car is private on all days, whether heaters and Solang are included, and what the plan is for a closed road. The last question shows you quickly how serious the seller is."
    ),
    S("Kashmir trip, Ladakh or Manali?",
      "**Kashmir** is a dream for many Malaysians, and agencies in KL sell it with direct words and tulip photos. It is a different trip: most visitors fly from Delhi to Srinagar and use local vehicles there. The High Commission's notice of December 2026 names Kashmir first, because Malaysians were stranded.",
      "**Ladakh** lies above 3,500 metres. You need days to adapt, and the road from Manali is open only in summer.",
      "**Himachal** can be reached by road all the way from Delhi, and if the weather turns, you can drive down to the plain instead of waiting for a plane. For a first mountain trip, that is a strong argument.",
      "If a relaxed pine forest is enough, look at **Kasauli** or **Mussoorie**, each about 290 km from Delhi. They are lower, closer and simpler."
    ),
    S("Add the plains: Taj Mahal, Delhi or temples",
      "Put the hills in the middle or at the end of the trip, never on the last day.",
      ol(
        "**Before the hills:** the [Taj Mahal from Malaysia](/en-my/taj-mahal-tour-from-malaysia), as a day trip from Delhi.",
        "**After the hills:** food and shopping with our [Delhi guide](/en-my/delhi-trip-from-malaysia).",
        "**In winter instead of the hills:** the [Golden Triangle](/en-my/golden-triangle-tour-from-malaysia) is dry, sunny and safe from snow.",
        "**With grandparents:** [Varanasi, Ayodhya and Rishikesh](/en-my/varanasi-ayodhya-tour-from-malaysia)."
      ),
      "And check your documents early. Our [India visa guide for Malaysians](/en-my/india-visa-for-malaysians) explains the fee and the end date of the free offer."
    ),
    S("Manali weather in India: what a Malaysian should expect",
      "**Manali weather** has four seasons, which is the big difference from home. In winter the ground can freeze at night, and the sun sets early. From April to June, days are mild and evenings still need a jacket. From late June to September the monsoon brings landslides, so avoid those weeks. October and early November are usually clear and dry.",
      "Look at the forecast for Manali itself, not for Delhi, which lies on the plains. Check it again one week and one day before you drive up."
    ),
    S("Shimla Manali tour package from Malaysia: what to check",
      "A **Shimla Manali tour package** can be good value for a group. Before you pay, ask four things: How many hours are we on the road each day? Is the hotel room heated? What happens if the road closes? Does the price include Solang and permits? Clear written answers matter more than a photo of deep snow."
    ),
    S("Manali snow: what a snow day really costs",
      "The car takes you to **Manali**. On the snow itself, you pay local people directly. We do not list their prices here, because they change with the season and with the crowd. Use this method instead:",
      ol("Ask your hotel for today's usual price for suit, boots and ride.", "Ask two sellers and compare what is included.", "Agree on the total for the family, the time and the return point.", "Pay at the end, not at the start.", "Keep cash in small notes, because phone signals can fail in the valley."),
      "Snow scooters and paragliding are popular, but they carry real risk. Look at the equipment, ask about insurance and check whether your travel policy covers them. A sledge and a snowman cost little and make most children happier."
    ),
    S("Kashmir trip from Malaysia: is it a good alternative?",
      "A **Kashmir trip** is on many wish lists, with houseboats on Dal Lake and the slopes of Gulmarg. You fly from Delhi to Srinagar and use local drivers there. The scenery is wonderful, but the travel advice of the Malaysian government can be stricter than for Himachal. Read it before you compare any **Kashmir tour package**.",
      "Manali and Shimla need more hours on the road, but you can turn around, stop or change the plan at any time. For grandparents, Shimla alone is usually the kindest choice of the three."
    ),
    S("Manali trip plan if the road closes",
      "Winter plans need a second page. Decide these points before you leave Delhi:",
      ol("**A spare day** before the flight to KL, spent in Chandigarh or Delhi.", "**Hotels with free cancellation** for the last two nights in the hills.", "**A flight ticket that can be changed**, at least against a fee.", "**A second route:** Shimla only, Rishikesh, or the Golden Triangle.", "**One contact person at home** who knows your hotel list."),
      "When police or local authorities stop traffic, the driver follows their instruction. Extra nights and extra kilometres are charged as written in the quote, so ask about this in advance."
    ),
    S("Manali India trip: how to divide seven days",
      "Give two days to the road up, three to **Manali** and two to the way back. If snow is your main wish, do not add a second big destination. If you travel for apple blossom or fresh air, one night in Shimla on the way makes the journey nicer."
    ),
    S("How we plan a mountain trip with you",
      "Write to us on [WhatsApp](" + WA + ") with your month, your flight times and the ages in your group. We tell you honestly if the dates are good, and we suggest the plains if they are not.",
      ol(
        "You receive a route with realistic hours.",
        "The quote shows the car, the kilometres, driver allowance and extras.",
        "A 15% advance confirms the booking.",
        "Two days before departure, we look at road and weather reports together."
      ),
      "Our general rates and city packages are on the main page, [private car with driver for Malaysian travellers](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Is Manali in India good for a first trip from Malaysia?", "Yes, if you have seven days and like mountains. With less time, start with Delhi, Agra and Jaipur instead."),
    Q("What is the best month for a Manali trip?", "January and February for snow, March to June for mild days, October for clear views. Avoid the monsoon."),
    Q("Is it safe to go to Manali now?", "On 26 December 2026 the Malaysian High Commission reported landslides and avalanches in the mountain states and asked travellers to consider waiting until winter ends. Read the latest notice before you decide."),
    Q("When can I see snow in Manali?", "January and February have the best chance. Late December and March are possible, mostly at Solang and higher."),
    Q("How many days do I need for Manali and Shimla from Malaysia?", "Seven days from Delhi plus flights. Add one spare day in winter."),
    Q("How far is Manali from Delhi?", "About 540 km, or 12 to 14 hours by car. We suggest one night on the way."),
    Q("Can I fly from Kuala Lumpur to Manali?", "No. Fly to Delhi first. Small domestic flights to Bhuntar near Kullu depend strongly on the weather."),
    Q("How much does a car for Manali and Shimla cost?", "About ₹22,750 for a sedan and ₹31,500 for an Innova Crysta for seven days, before tolls, taxes and permits."),
    Q("Is Shimla or Manali better for elderly parents?", "Shimla, because the drive is shorter. Choose a hotel that a car can reach."),
    Q("Is there halal food in Manali?", "Some restaurants serve halal meat. The choice is small, so many guests eat vegetarian."),
    Q("Do Malaysians need a permit for Manali?", "Not for the town. A vehicle needs a permit for Rohtang Pass. Some border areas need extra permits for foreigners."),
    Q("Is Rohtang Pass open in January?", "Normally not. Snow closes it for much of the winter and spring."),
    Q("Should I avoid Himachal in July and August?", "Yes. The High Commission advises against these mountains during the monsoon because of floods and landslides."),
    Q("What clothes do I need for Manali in December?", "Thermal layers, a thick jacket, gloves, a beanie and waterproof shoes. Snow suits can be rented near Solang."),
    Q("Can children under five go to Manali?", "Yes, in the mild months with short driving days. In deep winter, roads and cold make it hard."),
    Q("What if the road is closed on the way back?", "You wait in a safe place. The extra days are charged at the daily rate, so keep a spare day before your flight."),
    Q("Can we visit the Taj Mahal on the same trip?", "Yes. Add one day for Agra from Delhi, but not on a Friday."),
  ],
}
