import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { S, Q, HUB, WA, img, type MyPage } from "./shared"

// Car prices: 250 km per day at the approved rate per km plus ₹500 driver allowance per day. Ajmer fares as published. ₹22.40 per ringgit.
// Agra ticket prices: tajmahal.gov.in, 29 December 2026. Keywords: Google Keyword Planner, Malaysia, December 2026.
export const goldenTriangle: MyPage = {
  slug: "golden-triangle-tour-from-malaysia",
  navTitle: "Golden Triangle tour from Malaysia",
  navNote: "Delhi, Agra, Jaipur and Ajmer: 4 to 7 day routes, halal food and prices",
  metaTitle: "Golden Triangle India Tour from Malaysia: 5-Day Car Plan",
  metaDescription:
    "Golden Triangle India tour from Malaysia: Delhi, Agra, Jaipur and Ajmer by private car. 5 days from ₹16,250 (RM725) per car, with halal food tips and FAQs.",
  h1: "Golden Triangle India",
  h1Tagline: "Tour from Malaysia by Car",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "golden triangle india tour",
  ctaHeading: "Plan your Golden Triangle from Malaysia",
  intro: "The **Golden Triangle in India** joins **Delhi, Agra and Jaipur**, and it is the easiest first tour from Malaysia. Five days are ideal; a sixth lets you add **Ajmer Sharif**. This page helps you choose the number of days, shows the **Golden Triangle tour** price in ringgit, and covers halal food, prayer stops, hotels and the best season.",
  quick: {
    q: "How many days do I need for the Golden Triangle from Malaysia?",
    a: "**Five days on the ground** are ideal, or six to seven days with flights from Kuala Lumpur. The loop Delhi, Agra, Jaipur and back is about **750 km**. A private car with driver for five days costs about **₹16,250 (RM725) for a sedan**, ₹20,000 (RM893) for an Ertiga or ₹22,500 (RM1,004) for an Innova Crysta, per car and before tolls and taxes. Add one or two days for **Ajmer**.",
  },
  hero: img("two-friends-amber-fort-maota-lake-jaipur", 1400, 788, "Two friends at Maota Lake below Amber Fort, Jaipur", "Two smiling women in sunglasses at a pink stone railing with the lake and Amber Fort on the hill behind them"),
  sections: [
    S("Delhi, Agra, Jaipur: the Golden Triangle route",
      table(
        ["Leg", "Distance", "Drive", "Worth a stop"],
        [
          ["Delhi to Agra", "about 230 km", "3.5 to 4.5 hours", "Food plaza on the Yamuna Expressway"],
          ["Agra to Jaipur", "about 240 km", "5 to 6 hours", "Fatehpur Sikri, Abhaneri stepwell"],
          ["Jaipur to Delhi", "about 280 km", "5 to 6 hours", "Lunch near Neemrana"],
          ["Extra: Jaipur to Ajmer", "about 135 km", "2.5 to 3 hours", "Pushkar, 15 km beyond Ajmer"],
        ],
        "Approximate. Fog, festivals and city traffic add time."
      ),
      "For comparison: Delhi to Agra is a little further than KL to Ipoh, but plan more time, because leaving Delhi is slow. No single day has more than six hours of driving, which makes this loop comfortable even for grandparents.",
      "You do not repeat a road. That is why a **round trip with one car** is cheaper and simpler than three separate transfers."
    ),
    S("Four, five or seven days: which plan fits your leave?",
      table(
        ["Days in India", "Cities", "Who it suits"],
        [
          ["4", "Agra 1 night, Jaipur 2 nights", "Couples and friends with little leave"],
          ["5", "Delhi 1, Agra 1, Jaipur 2", "First visit, families"],
          ["6", "Delhi 1, Agra 1, Jaipur 2, Ajmer 1", "Ziyarat and sightseeing together"],
          ["7", "As above plus one free day in Delhi", "Older parents, shopping fans"],
        ]
      ),
      "The flight from KL takes most of a day, once you count the airport. So a five-day route needs a week off work, or five leave days with a weekend.",
      "You will see offers for the loop in three days. It can be done, but breakfast, photos and prayers all become a race. If you only have three days, see Delhi and Agra properly and keep Jaipur for next time.",
      "Route pages with more detail: [4 days](/golden-triangle-4-days), [5 days](/golden-triangle-5-days) and [6 days](/golden-triangle-6-days)."
    ),
    S("Golden Triangle tour price: car and driver in ringgit",
      table(
        ["Car", "4 days", "5 days", "6 days"],
        [
          ["Sedan, up to 4", "₹13,000 (RM580)", "₹16,250 (RM725)", "₹19,500 (RM871)"],
          ["Ertiga, up to 6", "₹16,000 (RM714)", "₹20,000 (RM893)", "₹24,000 (RM1,071)"],
          ["Innova Crysta, 6 to 7", "₹18,000 (RM804)", "₹22,500 (RM1,004)", "₹27,000 (RM1,205)"],
          ["Tempo Traveller, 12 seats", "₹24,000 (RM1,071)", "₹30,000 (RM1,339)", "₹36,000 (RM1,607)"],
        ],
        "250 km per day at ₹11, ₹14, ₹16 or ₹22 per km plus ₹500 driver allowance per day. Tolls, parking, state tax, GST, hotels and tickets are extra. RM1 = ₹22.40."
      ),
      "These prices are for the **car, not per person**. Six people in an Ertiga for five days pay about RM149 each. Twelve people in a tempo traveller pay about RM112 each.",
      "Why a daily minimum of 250 km? The car stays with you even on the day you only visit Jaipur. With the minimum you know the base price before you leave home. The driver pays for his own food and room.",
      "Compare every offer with the same question: does it include tolls, parking, Rajasthan entry tax and driver allowance? A cheap number without these is not a price yet."
    ),
    S("5-day Golden Triangle itinerary from KL",
      ol(
        "**Arrival evening:** land in Delhi, meet your driver, sleep near the airport or in the south of the city.",
        "**Day 1, Delhi:** Humayun's Tomb, India Gate, lunch near Jama Masjid, a rickshaw through the old lanes.",
        "**Day 2, Delhi to Agra:** leave at 7 am. Agra Fort in the afternoon, sunset at Mehtab Bagh.",
        "**Day 3, Agra to Jaipur:** the Taj Mahal at sunrise, breakfast, Fatehpur Sikri, evening in Jaipur.",
        "**Day 4, Jaipur:** Amber Fort at 8 am, City Palace, Hawa Mahal, bazaars.",
        "**Day 5, back to Delhi:** start at 9 am, late lunch on the road, night flight home."
      ),
      "Two rules keep this plan healthy. First, the **Taj Mahal is closed on Friday**, so shift the start if day 3 falls on one. Second, never book a flight that leaves Delhi before 9 pm on day 5.",
      "Ticket prices and gate hours are in our [Taj Mahal guide for Malaysians](/en-my/taj-mahal-tour-from-malaysia). Ideas for day 1 are in the [Delhi trip guide](/en-my/delhi-trip-from-malaysia)."
    ),
    { photo: img("travellers-salim-chishti-tomb-fatehpur-sikri", 1024, 768, "Beside the tomb of Salim Chishti in Fatehpur Sikri", "Seven people standing on red sandstone paving with the white marble tomb of Salim Chishti behind them in Fatehpur Sikri"), ...S("Fatehpur Sikri: a white tomb in a red city",
      "About 40 km after Agra, a hill rises from the plain. On it stands **Fatehpur Sikri**, the capital that emperor Akbar built in the 16th century and left again after about fifteen years. Nobody burned it or tore it down, so you walk through empty courts that look as if the court moved out last month.",
      "The heart for Muslim visitors is the **Jama Masjid** with the dargah of Sheikh **Salim Chishti**. Akbar came here to ask for a son, and the prayer was answered. The tomb is a small building of white marble with screens as fine as lace. People tie a thread to the screen and make a quiet wish.",
      "At the southern side, the **Buland Darwaza** rises over a steep staircase. It is one of the highest gateways in the world. In the sun the steps are hot, and shoes must stay outside, so bring socks.",
      "The mosque area has no ticket, while the palace part has one: ₹610 for foreign adults, or ₹600 with a Taj Mahal ticket. Cars stop at a parking area, and a shuttle bus takes you up. Boys will offer to guide you for almost nothing. Choose a licensed guide or walk alone."
    ) },
    { photo: img("travellers-carved-pavilion-amber-fort", 1400, 1000, "Travellers in a carved pavilion at Amber Fort, Jaipur", "Five travellers standing under a domed pavilion with scalloped arches and an iron railing above a hazy valley"), ...S("Amber Fort: go early and look up",
      "Eleven kilometres from the centre of Jaipur, **Amber Fort** climbs a hillside above a small lake. From below it looks like a wall of honey. Inside are courtyards, a garden and the **Sheesh Mahal**, a hall covered with thousands of tiny mirrors.",
      "Be at the gate at 8 am. You get cool air, soft light and forty minutes before the big buses. The walk up takes about fifteen minutes on uneven stone. Licensed jeeps also go up, and your driver shows you where they stand. We suggest them instead of an elephant ride, for the sake of the animals.",
      "Take two hours. Look up often, because the ceilings are painted, and find a window over the valley where the wind comes through. The guards of the fort once enjoyed the same breeze.",
      "On the way back, stop for five minutes at **Jal Mahal**, the palace that seems to float in a lake. You cannot enter it, but it is a lovely photo before lunch."
    ) },
    { photo: img("five-friends-hawa-mahal-jaipur", 528, 580, "Five friends in front of Hawa Mahal, Jaipur", "Five young women standing side by side before the pink honeycomb facade of Hawa Mahal in Jaipur"), ...S("Places to visit in Jaipur: pink walls and shopping",
      "**Hawa Mahal**, the palace of winds, has 953 small windows. The women of the court could watch the street from there without being seen. The best photo is from the pavement across the road, before 9 am, when the sun hits the front.",
      "The **City Palace** is five minutes away. Part of it is still the home of the royal family. Next door, **Jantar Mantar** looks like a playground of stone. It is an observatory from the 18th century, and its giant sundial is still accurate.",
      "Then come the bazaars. **Johari Bazaar** is for jewellery, **Bapu Bazaar** for textiles, leather shoes and block-printed cotton. Malaysian guests often carry home bed covers and dress fabric, so leave space in the suitcase. Start with half of the first price, smile, and walk away once.",
      "A tip about gemstones: buy because you like the piece, never because somebody tells you that you can sell it at home with profit. That is an old trick.",
      "The driver cannot park in the old city lanes. Agree on a pickup point, for example near the Albert Hall Museum, and go on foot or by rickshaw."
    ) },
    { photo: img("couple-peacock-gate-jaipur-city-palace", 1290, 860, "The Peacock Gate in Jaipur's City Palace", "Couple standing in a doorway decorated with painted peacocks and flowers at the City Palace in Jaipur"), ...S("City Palace, Jaipur: four doors, four seasons",
      "In an inner court of the City Palace, called Pritam Niwas Chowk, four small gates stand for the seasons. The famous one shows **peacocks** for the monsoon. The others carry a lotus for summer, waves of green for spring and roses for winter.",
      "Many visitors take one picture of the peacocks and leave. Compare all four. The painters used the same frame and told four different stories, and children love to guess which season belongs to which door.",
      "The courtyard fills up between 11 am and 2 pm. Come right after opening or in the last hour. Guards with red turbans will pose with you and expect a small tip. Ten or twenty rupees each are fine.",
      "Tickets for the palace are sold in several levels, and the price for special rooms is much higher. For a first visit, the normal ticket is enough. Prices change, so read the board at the counter."
    ) },
    S("Adding Ajmer Sharif: ziyarat from Jaipur",
      "For many Malaysian Muslims, **Ajmer** is the reason for the trip. The dargah of **Khwaja Moinuddin Chishti** lies about 135 km from Jaipur, on a good highway.",
      ol(
        "**Leave Jaipur at 6.30 am** and arrive before 10 am.",
        "**Last part on foot or by e-rickshaw.** Cars cannot enter the narrow lanes around the shrine.",
        "**Dress modestly** and cover your head. Shoes stay outside; keep the token.",
        "**Give what you want.** People will ask for donations for flowers, a chadar or food. You decide the amount, and a friendly no is acceptable.",
        "**Afternoon:** Ana Sagar lake or Pushkar, then back to Jaipur, or stay the night."
      ),
      "Thursdays and Fridays are full, and during the **Urs** in the Islamic month of Rajab the city overflows. If you want calm, choose a Monday or Tuesday morning.",
      table(
        ["Car", "Delhi to Ajmer, one way", "Two-day return from Delhi"],
        [
          ["Sedan", "₹9,217 (RM411)", "₹13,488 (RM602)"],
          ["Ertiga", "₹10,206 (RM456)", "₹16,456 (RM735)"],
          ["Innova Crysta", "₹12,184 (RM544)", "₹21,401 (RM955)"],
        ],
        "For a direct trip without the Golden Triangle. Driver allowance and GST included; tolls, parking and entry tax extra."
      ),
      "See also our page for the [Delhi to Ajmer cab](/delhi-to-ajmer-cab-service)."
    ),
    S("Halal food and prayer on the Golden Triangle",
      "Nobody has to live on instant noodles here, although many Malaysians still pack a few cups of Maggi. North Indian cooking and Malaysian taste understand each other quickly.",
      table(
        ["Place", "Where to look", "What to try"],
        [
          ["Delhi", "Around Jama Masjid and Nizamuddin", "Nihari, kebabs, biryani"],
          ["Agra", "Tajganj and the old city", "Mughlai curries, petha for dessert"],
          ["Jaipur", "Old city near the main mosque", "Laal maas, kebabs, lassi"],
          ["Ajmer", "Streets around the dargah", "Simple biryani, sohan halwa"],
        ],
        "Ask each restaurant about halal meat. Many have no printed certificate."
      ),
      "Pure vegetarian restaurants are everywhere and solve every doubt. A thali with rice, dal, vegetables and bread costs little and fills you completely.",
      "For prayer, tell the driver in the morning which times matter to you. There are mosques in all four cities and in many towns along the road. A travel mat and a bottle for wudu make you independent."
    ),
    S("What to eat if you do not like it spicy",
      "Indian food is not always hot, but the word \"mild\" means different things here. Say **\"kam mirchi\"**, less chilli, and repeat it with a smile.",
      ol(
        "**Butter chicken or malai kebab:** creamy and gentle.",
        "**Dal makhani:** black lentils with butter, good with naan.",
        "**Jeera rice and curd:** the emergency meal for tired stomachs.",
        "**Paratha with yoghurt:** breakfast on the highway.",
        "**Masala chai:** sweeter than teh tarik, smaller and stronger."
      ),
      "Drink bottled or filtered water and avoid ice from street stalls. Eat fruit that you peel yourself. If someone gets a stomach upset, oral rehydration salts from any pharmacy help quickly. See a doctor if there is fever."
    ),
    S("Best time to go: seasons and Malaysian holidays",
      table(
        ["Period", "On the loop", "Advice"],
        [
          ["October to mid-December", "Dry and pleasant", "Best overall, book early"],
          ["Mid-December to January", "Cold mornings, fog", "Start drives after 9 am"],
          ["February to March", "Sunny, flowers", "Ideal; Raya falls around 10 March in 2027"],
          ["April to June", "38 to 45°C", "Short mornings, pool in the afternoon"],
          ["July to September", "Rain and heat", "Green forts, slower traffic"],
        ]
      ),
      "The Malaysian mid-year school break around the end of May and early June is the hottest time in Rajasthan. If you can only travel then, go to the [hills of Manali and Shimla](/en-my/manali-shimla-tour-from-malaysia) and visit just the Taj Mahal at dawn.",
      "The late August break is wet but possible. The year-end break is popular and cool, with fog as the only enemy."
    ),
    S("India tour package from Malaysia or a plan of your own?",
      "Agencies in KL, Penang and Johor sell an **India tour package from Malaysia** with flights, hotels, a guide and halal meals. It is a sound choice if you like company and do not want to decide anything.",
      "A private car suits you if you travel with your own people and want to wake up when you like.",
      table(
        ["", "Group package", "Own car with driver"],
        [
          ["Timetable", "Fixed", "Yours"],
          ["Hotels", "Chosen by the agency", "Chosen by you"],
          ["Shopping stops", "Often on the list", "Only if you ask"],
          ["Guide", "Usually included", "Hire one per city"],
          ["Price", "Per person", "Per car"],
        ]
      ),
      "Before you pay an agency, check its MOTAC licence number and ask who runs the tour in India. Before you pay us, check our phone number, reviews and the written quote. Good companies are happy about such questions."
    ),
    S("Golden Triangle hotels: where to sleep in each city",
      ol(
        "**Delhi, two or three star:** Karol Bagh or Paharganj are cheap and noisy. South Delhi is calmer. Aerocity is best for late flights.",
        "**Agra:** near the East Gate if you want the sunrise, or on Fatehabad Road for larger family hotels.",
        "**Jaipur:** a small heritage hotel in Bani Park or near the old city gives you the palace feeling for a normal price.",
        "**Ajmer:** choose a hotel with its own parking outside the lanes. Pushkar next door is quieter but has no alcohol and no meat."
      ),
      "Read reviews from the last three months and look for the words \"hot water\", \"quiet\" and \"parking\". Families should ask for two connecting rooms, because triple rooms are often a double with a thin mattress.",
      "We do not sell hotels and do not earn from them. Send us the names, and we tell you if a large car can reach the door."
    ),
    S("Budget for the ground part: an example for four",
      table(
        ["Item, five days, four adults", "Rupees"],
        [
          ["Ertiga with driver", "₹20,000"],
          ["Tolls, parking, state tax", "about ₹3,500"],
          ["Four nights, two rooms at ₹3,500", "₹28,000"],
          ["Taj Mahal with mausoleum, four adults", "₹5,200"],
          ["Other monuments", "about ₹10,000"],
          ["Food", "about ₹16,000"],
          ["Total", "about ₹82,700, or RM3,692"],
        ],
        "Our estimate, without flights, visa, guides and shopping. About RM923 per person."
      ),
      "The biggest lever is the hotel, not the car. The second is the number of monuments. Three well-chosen places give more joy than six in a hurry.",
      "Tip your driver if you were happy with the service. There is no fixed rule, and nobody should pressure you."
    ),
    S("Travelling as a bigger family or a group of friends",
      "Malaysian groups like to travel together, and the car should not split them. Eight people with luggage do not fit in one Innova, so choose a [tempo traveller](/tempo-traveller-on-rent-in-delhi) from 9 seats.",
      ol(
        "**One leader:** one person talks to the driver about times.",
        "**One wallet:** collect a small amount from everybody each morning for tickets and water.",
        "**Seats rotate:** the back row changes after every long stop.",
        "**Luggage rule:** one large suitcase each on the way out leaves space for shopping."
      ),
      "Tell us about knee problems, wheelchairs and children under four before the trip. Child seats are not standard in India, so bring your own if you need one."
    ),
    S("Abhaneri, Neemrana and other stops between the cities",
      "The road is part of the trip. One good stop per leg breaks the drive and costs little time.",
      ol(
        "**Chand Baori at Abhaneri:** a stepwell with about 3,500 steps in a perfect pattern, a short detour between Agra and Jaipur. Plan 40 minutes.",
        "**Bharatpur:** a bird sanctuary near Fatehpur Sikri, best from November to February. You explore by bicycle or rickshaw.",
        "**Neemrana:** an old fort on a hillside between Jaipur and Delhi, now a hotel. Visitors can often have lunch there with a reservation.",
        "**Mathura:** a temple town between Delhi and Agra for families who follow Lord Krishna."
      ),
      "Choose the stop the evening before and tell the driver. If you decide on the road, the exit may already be behind you.",
      "And leave some stops out. A child who has seen five forts will thank you for a swimming pool."
    ),
    S("Small phrases and big smiles",
      "English works in hotels and at monuments. A few Hindi or Urdu words open other doors.",
      table(
        ["You want to say", "Say it like this"],
        [
          ["Hello", "Namaste, or assalamualaikum among Muslims"],
          ["Thank you", "Shukriya or dhanyavaad"],
          ["How much?", "Kitna?"],
          ["Too expensive", "Bahut mehnga"],
          ["Less chilli, please", "Kam mirchi"],
          ["Stop here", "Yahan rokiye"],
          ["Let's go", "Chalo"]
        ]
      ),
      "Malaysian ears catch some words at once: roti, dunia, waktu and kursi have relatives in Hindi or Urdu. Use them. A shopkeeper who laughs with you gives a better price."
    ),
    S("Muslim tour package to India or a private car?",
      "A **Muslim tour package to India** from a Malaysian agency normally arranges halal meals, prayer stops and a group leader. For a first journey with older parents that can be worth the price.",
      "With a private car you keep the same freedom without a group. Tell the driver your prayer times in the morning, and he can plan a mosque or a quiet stop on the way. We provide car and driver only. For a **Delhi Agra Jaipur** trip with hotels and flights in one bill, an agency is the right address."
    ),
    S("Golden Triangle tour in India: what each city gives you",
      "People often ask which city they could leave out. It helps to know what is special about each one.",
      table(["City","Known for","Time you need","Best hour"], [["Delhi","Old bazaars, Mughal tombs, wide avenues","1.5 to 2 days","Early morning in the old city"],["Agra","Taj Mahal and Agra Fort","Half a day to 1 day","Sunrise, not on Friday"],["Jaipur","Hill forts, palaces, block-printed cotton","1.5 to 2 days","Amber Fort at opening time"]], "Times are for visiting, without the drives between the cities."),
      "If you truly have only three days, shorten Delhi and not Jaipur. You will pass through Delhi again on the way home."
    ),
    S("Delhi Agra Jaipur itinerary for four days",
      "A shorter version of the loop for people with few leave days:",
      ol("**Day 1:** arrive in Delhi, see Humayun's Tomb and India Gate, sleep early.", "**Day 2:** drive to Agra in the morning. Agra Fort after lunch, the Taj Mahal in the late afternoon. Avoid a Friday.", "**Day 3:** Fatehpur Sikri on the way to Jaipur. Evening walk past Hawa Mahal.", "**Day 4:** Amber Fort at opening time, lunch, then about five to six hours back to Delhi for a night flight."),
      "At the 250 km minimum, a sedan for four days costs **₹13,000, about RM580**, and an Innova Crysta **₹18,000, about RM804**, including the driver's allowance. Tolls, parking and state taxes are added at cost."
    ),
    S("Golden Triangle India: small decisions that save hours",
      "The distances on this route are modest. Time is lost at gates, at breakfast and in shops.",
      ol("**Start before 7:30.** Leaving a city early saves more time than any fast road.", "**Ask for a packed breakfast.** Hotels often prepare one if you ask the evening before.", "**Buy tickets online.** Use the official monument websites, and keep the passport details ready.", "**Say no to shop visits.** If you do not want a carpet factory, tell the driver on the first day.", "**Keep one bag for the night.** The large suitcases can then stay locked in the car.", "**Plan one free evening.** Jaipur is the best place for it."),
      "One more thing: a map may show five hours, but count six with tea and toilets. When you arrive early, it feels like a gift."
    ),
    S("Golden Triangle with parents: a softer pace",
      "Older travellers enjoy this route when the days are short. Sleep two nights in each city, so that suitcases stay closed every second morning. Ask for rooms near the lift. At Amber Fort, find out which entrance needs the fewest steps before you walk up.",
      "Plan the monuments before eleven and the car journey after lunch, when parents can nap in their seats. Keep one full afternoon free in Jaipur. Six or seven days instead of five make the biggest difference, and the extra cost for the car is easy to calculate: **₹3,250 a day for a sedan, about RM145**, before tolls and parking."
    ),
    S("What to buy on a Golden Triangle trip",
      "Each city has something worth carrying home. In **Delhi**, look for spices, tea and books. **Agra** is known for marble inlay and leather goods. **Jaipur** has block-printed cotton, blue pottery and light quilts.",
      "Compare two shops before you pay, ask for a written receipt for expensive items, and carry fragile pieces in your hand luggage. If a seller promises to post a parcel to Malaysia, take a photo of the item, the bill and the address."
    ),
    S("Before you leave Malaysia",
      ol(
        "Check the fee and the end date of the free offer in our [India visa guide](/en-my/india-visa-for-malaysians).",
        "Reserve the Taj Mahal ticket for a day that is not Friday.",
        "Switch on overseas card use and tell your bank.",
        "Buy an eSIM or roaming pass for WhatsApp and maps.",
        "Save the hotel names in one chat and share it with us."
      ),
      "If your parents dream of temples more than forts, look at the [Varanasi and Ayodhya yatra](/en-my/varanasi-ayodhya-tour-from-malaysia). It can follow directly after Agra.",
      "Car details, city packages and all rates for visitors from Malaysia are on the main page, [private car with driver in India](" + HUB + "). Send your dates on [WhatsApp](" + WA + "), and we prepare a written quote for your route."
    ),
  ],
  faqs: [
    Q("What is the Golden Triangle in India?", "A round trip between Delhi, Agra and Jaipur. On a map the three cities form a triangle of about 750 km."),
    Q("How much does a Golden Triangle tour cost from Malaysia?", "The car for five days starts at ₹16,250, about RM725 per sedan. Flights, hotels, tickets, tolls and taxes are extra."),
    Q("Can I include Ajmer Sharif in a Golden Triangle tour?", "Yes. Ajmer is 135 km from Jaipur. Add one day, or two if you want to stay the night."),
    Q("Is five days enough for Delhi, Agra and Jaipur?", "Yes. Five days on the ground are comfortable. With flights from KL, plan a week."),
    Q("Is halal food easy to find on the Golden Triangle?", "Yes in Delhi, Agra, Jaipur and Ajmer. Ask about the meat, because printed certificates are rare, or choose vegetarian food."),
    Q("Which direction is better, Agra first or Jaipur first?", "Both work. Choose the order that keeps the Taj Mahal away from Friday."),
    Q("Can we start in Jaipur instead of Delhi?", "Yes, if your flight goes there, usually with a stop. The car's approach from Delhi is then part of the quote."),
    Q("Is the Golden Triangle suitable for elderly parents?", "Yes. Drives are under six hours. Amber Fort and Fatehpur Sikri have steps, so plan rest breaks."),
    Q("Which car is best for six Malaysians with luggage?", "An Innova Crysta for comfort, or a 9 to 12 seat tempo traveller if everybody brings a large suitcase."),
    Q("Do we need a guide in every city?", "No. A guide helps most at the Taj Mahal and Amber Fort. Hire licensed guides by the half day."),
    Q("Is the driver able to speak English?", "Drivers for foreign guests speak basic English for the road. For detailed explanations, book a guide."),
    Q("Can we stop for prayers on the way?", "Yes. Tell the driver your preferred times in the morning, and the stops are planned around them."),
    Q("What is the best month for a Golden Triangle trip?", "October, November, February and March have the best weather."),
    Q("Can we see tigers on the same trip?", "Yes, with two more days in Ranthambore between Agra and Jaipur. Safari seats must be booked early."),
    Q("How do we pay for the car?", "A 15% advance confirms the booking. The rest is paid in rupees as written in your quote."),
  ],
}
