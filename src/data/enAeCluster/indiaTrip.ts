import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type AePage } from "./shared"

// Fares: 250 km per day at the approved rate per km plus ₹500 driver allowance per day. ₹25.30 per AED.
// Keywords: Google Keyword Planner, United Arab Emirates, December 2026.
export const indiaTrip: AePage = {
  slug: "india-trip-from-dubai",
  navTitle: "India trip from Dubai",
  navNote: "Best places, routes for 3 to 14 days, budget in dirhams and the right season",
  metaTitle: "India Trip from Dubai 2027: Routes, Budget, Taxi Rates",
  metaDescription: "India trip from Dubai in 2027: best places, 3 to 14-day routes, budget in AED and a taxi rate list with driver for sedan, SUV and Tempo Traveller.",
  h1: "India Trip from Dubai 2027",
  h1Tagline: "Routes, Cost and Cab Rates",
  h1Stacked: true,
  guide: true,
  primaryKeyword: "india trip",
  ctaHeading: "Turn your idea into a route",
  intro: "Planning an **India trip from Dubai**? Start with the number of days you have, choose one region, then look at the season and the budget. This guide covers the **best places to visit in India** for a first journey, routes for 3 to 14 days, a budget in dirhams and an honest comparison of **India tour packages** and a trip you build yourself.",
  quick: {
    q: "What is the best way to plan an India trip from Dubai?",
    a: "Choose **one region per trip**. With **3 days**, see Delhi and the Taj Mahal. With **5 days**, take the Golden Triangle of Delhi, Agra and Jaipur. With **7 to 10 days**, add the hills or Rajasthan. The best months are **October, November, February and March**. A private sedan with a driver costs about **₹3,250 (AED 128) per day**, before tolls and taxes.",
  },
  hero: img("student-group-namaste-taj-mahal-agra", 1400, 1000, "A travel group saying namaste at the Taj Mahal", "Large group of young travellers with hands folded in a namaste greeting in the garden of the Taj Mahal"),
  sections: [
    S("How many days do you need for an India trip?",
      "Most people begin with a list of dreams: Taj Mahal, Kashmir, Goa, Kerala, tigers. Then they try to press it into one week. Do it the other way round.",
      table(
        ["Your free days", "A trip that works", "Leave for later"],
        [
          ["2–3", "Delhi and Agra", "Everything else"],
          ["4–5", "Golden Triangle, or Jaipur alone at an easy pace", "Hills and coast"],
          ["6–7", "Shimla and Manali, or Golden Triangle with one extra stop", "South India"],
          ["8–10", "Golden Triangle plus Rishikesh, Amritsar or Udaipur", "A second long flight"],
          ["12–14", "North India in a wide loop, or north and south with a flight", "Nothing you will miss"],
        ]
      ),
      "Take away half a day at each end for flights, airport queues and sleep. Five days of leave with a weekend on both sides makes nine calendar days, and about seven real travel days."
    ),
    S("Your India trip by private taxi: 2027 car and price list",
      "One taxi with one driver can carry your whole plan, from the airport to the last hotel. Choose the car by people and suitcases, then multiply the day rate.",
      fleetTable("ae", [7, 14], "2027 rates per car with 250 km a day and ₹500 a day for the driver. AED 1 is about ₹25.30. Tolls, parking, state tax and GST are extra."),
      "For a budget check: seven days in a sedan come to about AED 450 per person for two, before tolls and taxes. Four friends pay half of that each."
    ),
    S("Best places to visit in India, sorted by what you like",
      "A ranking of the **best places to visit in India** is of little help, because your grandmother and your gym partner want different things. This list starts with the wish.",
      ol(
        "**I want the icon:** the Taj Mahal in Agra.",
        "**I want palaces and shopping:** Jaipur, then Udaipur.",
        "**I want cool air:** Shimla, Manali, Mussoorie or Kashmir.",
        "**I want faith and calm:** Ajmer Sharif, Amritsar, Varanasi or Rishikesh.",
        "**I want nature:** Ranthambore for tigers, Corbett for forest.",
        "**I want sea and slow days:** Goa, Kerala or the Andaman Islands.",
        "**I want food:** Delhi, Lucknow and Amritsar.",
        "**I want family roots:** Punjab, and wherever the aunts live."
      ),
      "We drive in **North India**, starting from Delhi. For Goa, Kerala or the Andamans, take a flight and a local company. We say this openly, because a good plan for you is better than a bad route for us."
    ),
    S("3-day India trip: Delhi and the Taj Mahal",
      ol(
        "**Night 0:** fly to Delhi after work.",
        "**Day 1:** a relaxed Delhi day with two or three sights.",
        "**Day 2:** Agra by car, Taj Mahal and Agra Fort, back at night.",
        "**Day 3:** shopping, lunch and an evening flight."
      ),
      "Three days in a sedan cost about ₹9,750, or AED 385. If Delhi is only a base and the car is needed for one day, a same-day return to Agra is ₹6,048.",
      "The Taj Mahal is **closed on Fridays**, so put Agra on Saturday or Sunday. All details are in the [Taj Mahal tour from Dubai](/en-ae/taj-mahal-tour-from-dubai), and the capital is covered in [places to visit in Delhi](/en-ae/places-to-visit-in-delhi)."
    ),
    S("5-day India trip: the Golden Triangle",
      "Delhi, Agra and Jaipur in one loop. It is the most popular first route for good reasons: short drives, many hotels and three very different cities. In one week you see Mughal marble, a royal desert city and a capital that never stops.",
      "Five days in a sedan cost about ₹16,250, or AED 642, for up to four people. An Innova Crysta for a bigger family is about ₹22,500, or AED 889.",
      "Read the [Golden Triangle tour from Dubai](/en-ae/golden-triangle-tour-from-dubai) for the weekday check, the day plans and hotel areas. If Jaipur is your main goal, the [Jaipur trip guide](/en-ae/jaipur-trip-from-dubai) goes deeper."
    ),
    S("7-day India trip: hills, lakes or a holy river",
      h3("The hills"),
      "Shimla and Manali in six or seven days are the classic answer to a UAE summer, and to children who have never seen snow. The [Shimla Manali guide](/en-ae/shimla-manali-tour-from-dubai) explains seasons, permits and the long last drive.",
      h3("The river"),
      "Rishikesh and Haridwar lie about five to six hours from Delhi. You can raft, walk across long bridges over the Ganges and watch the evening lamps. It combines well with the Taj Mahal in one week.",
      h3("Punjab"),
      "Amritsar, the Golden Temple and good food. Many families add a home visit. The [Delhi Airport to Punjab taxi](/en-ae/delhi-airport-to-punjab-taxi) page lists distances and fares."
    ),
    { photo: img("travellers-we-love-rishikesh-wall", 1040, 694, "Two visitors at a painted wall in Rishikesh", "Two women in sunglasses in front of a wall painting with butterfly wings and the words We Love Rishikesh"), ...S("Rishikesh: the surprise of many first trips",
      "Ask people after a trip to North India what they did not expect to love, and many will say **Rishikesh**. The town sits where the Ganges leaves the mountains. The water is cold and green, the streets smell of incense and coffee, and nobody hurries.",
      "Mornings are for yoga or a walk to a waterfall. In the season, usually from late September to June with a pause during heavy rain, you can go rafting with a licensed operator. Late afternoon belongs to the riverbank, where lamps are lit and songs are sung.",
      "Rishikesh is a vegetarian and alcohol-free town, which many families from the Gulf find comfortable. Rooms range from simple guest houses to quiet resorts in the forest.",
      "Two nights are enough to slow down. A one-way sedan from Delhi costs ₹5,000 to ₹6,500, about AED 198 to 257. See [Delhi to Rishikesh](/delhi-to-rishikesh-cab) for the route.",
      "In summer, start early. The foothills are warmer than Manali, and the river is the best air conditioner."
    ) },
    S("Ten to fourteen days: a wide loop through the north",
      table(
        ["Route", "Days", "Sedan, car and allowance", "Innova Crysta"],
        [
          ["Golden Triangle and Rishikesh", "8", "₹26,000 (AED 1,028)", "₹36,000 (AED 1,423)"],
          ["Delhi, Agra, Jaipur, Jodhpur, Udaipur", "10", "₹32,500 (AED 1,285)", "₹45,000 (AED 1,779)"],
          ["Golden Triangle and Himachal", "12", "₹39,000 (AED 1,542)", "₹54,000 (AED 2,134)"],
        ],
        "250 km per day plus ₹500 driver allowance per day. A route that is longer than the included kilometres costs more. Tolls, parking, state tax and GST are extra."
      ),
      "On a long trip, plan one **empty day** in each week. No monument, no alarm clock. People who do this come home happy. People who do not come home with 2,000 photos and a cold.",
      "The same driver for the whole route is a quiet luxury. By the third day he knows who gets carsick, who wants tea at four and which bag goes in last."
    ),
    { photo: img("couple-blue-painted-house-rajasthan", 1290, 860, "At a blue-painted house in an old city of Rajasthan", "Man sitting on the steps and a woman in a blue dress standing at the entrance of a bright blue old house"), ...S("Rajasthan for people who already know the desert",
      "Travellers from the UAE sometimes skip **Rajasthan** because they expect more sand. That is a pity. The landscape is only the stage. The cities are the show.",
      "**Jodhpur** has lanes painted in every shade of blue and a fort that grows out of the rock. **Udaipur** floats between lakes and hills. **Jaisalmer** is a golden sandstone town that is still lived in. Each has its own colour, food and music.",
      "The distances are real. Jaipur to Jodhpur takes about six hours, Jodhpur to Udaipur about five to six with a stop. For Jaipur, Jodhpur and Udaipur together, take ten days, or fly home from Udaipur or Jodhpur through Delhi or Mumbai.",
      "What to skip? A desert camp may feel familiar if you have done three in Dubai. A stay in an old mansion, a cooking lesson or a village walk will be new to you.",
      "Go between October and early March. In May, even people from Abu Dhabi look for shade here."
    ) },
    S("Best time to visit India from the UAE",
      table(
        ["UAE calendar", "Weather in North India", "Where to go"],
        [
          ["Late December and January", "Cold mornings, fog, snow in the hills", "Rajasthan, or snow in Manali"],
          ["February and March", "Mild, clear, flowers", "Everywhere in the north"],
          ["April to June", "Very hot plains, pleasant hills", "Himachal, Kashmir"],
          ["July and August", "Monsoon, humid", "Short city trips, early starts, spare days"],
          ["September", "Rain ends slowly", "Rajasthan from the end of the month"],
          ["October and November", "Dry and warm", "The best time for almost all routes"],
        ]
      ),
      "The **best time to visit India** depends on the region. While Agra bakes in May, Manali has spring. While Delhi shivers in January, Kerala is perfect.",
      "Eid moves through the year by about eleven days, so look at the season and not at last year's experience. Diwali falls in October or November. It is beautiful to see, and trains, planes and hotels are full."
    ),
    S("India trip cost from Dubai: a sample budget",
      "Here is a five-day Golden Triangle for **two adults** with medium hotels. The car price is ours. The other lines are our estimates to help you plan, not offers.",
      table(
        ["Item", "Rupees", "Dirhams"],
        [
          ["Sedan with driver, 5 days", "₹16,250", "AED 642"],
          ["Tolls, parking and state tax", "about ₹3,000", "AED 119"],
          ["Four hotel nights at ₹5,000", "₹20,000", "AED 791"],
          ["Monuments", "about ₹7,500", "AED 296"],
          ["Food for two", "about ₹10,000", "AED 395"],
          ["Total without flights and visa", "about ₹56,750", "about AED 2,243"],
        ],
        "Estimate for foreign passport holders at about ₹25.30 per AED. Prices rise in peak season."
      ),
      "Hotels are the line you control. The same trip works with rooms at ₹2,500 or at ₹25,000. The car, the road and the Taj Mahal stay the same.",
      "Flights change most of all. Leave on a weekday, avoid the first and last weekend of school holidays, and compare Sharjah and Abu Dhabi with Dubai."
    ),
    S("India tour and holiday packages or your own plan?",
      "**India tour packages** are practical if you have little time to plan. Read the fine print with a calm mind:",
      ol(
        "Which hotels exactly, and in which part of the city?",
        "Is the car private or shared?",
        "Are tickets and guides for foreigners included, or only the Indian price?",
        "How many hours are spent in shops?",
        "What does a change of plan cost?"
      ),
      "The other way is to book flights and hotels yourself and add a **private car with a driver**. You see where the money goes, and you can stay longer when a place is good. That is the part we do. We do not sell packages, flights or rooms."
    ),
    { photo: img("travellers-group-boat-ride-river-ghats", 1400, 934, "A group on a boat with river steps in the background", "Cheerful group of young travellers in a wooden boat on a wide river with old houses and stone steps behind them"), ...S("Travelling as a group from Dubai",
      "Offices, sports clubs, university friends: groups from the UAE are common, and they need a different plan. A place that is easy for two people becomes slow for twenty.",
      "Use one large vehicle instead of five cars. A **Tempo Traveller** with 12 seats costs ₹22 per km, so ₹5,500 plus ₹500 driver allowance per day with 250 km. Shared by twelve, that is ₹500 each, or about AED 20 a day. Larger vehicles are listed on the page for [tempo travellers](/tempo-traveller-on-rent-in-delhi).",
      "Give the group one shared highlight every day and leave the evening free. A boat ride, a cooking class or a cricket match in a park does more for the mood than another museum.",
      "Collect passports and visa copies in one folder. Hotels ask for each guest's document at check-in, and with twenty people this can take an hour. Send the list to the hotel on the day before.",
      "Finally, choose one person to make decisions. Democracy is wonderful, but not at a highway exit."
    ) },
    { photo: img("friends-rooftop-cafe-old-city-rajasthan", 1230, 820, "A break on a rooftop in an old city of Rajasthan", "Two friends relaxing on cushioned seats of a rooftop cafe among old sandstone houses in the sun"), ...S("Small luxuries that cost little in India",
      "Coming from Dubai, you may measure comfort in marble and size. India offers another kind, often for the price of a mall lunch.",
      "Have breakfast on a **rooftop** while the old city wakes up below you. Let a tailor copy your favourite shirt in two days. Book a private guide for a morning instead of an audio set. Take a slow head massage after a long drive. Sleep in a mansion that belonged to a merchant with too many daughters and excellent taste.",
      "The driver is part of this. You do not look for parking, you do not count drinks of water in the back seat, and you can leave your shopping in the car. In the UAE this would be a luxury service. In India it is the normal way to travel.",
      "Spend less on the number of places and more on such hours. They are what you will tell your friends about."
    ) },
    S("Visa, health and safety in short",
      ol(
        "**Visa:** depends on your passport. Indian citizens need none, many others use the e-Visa. Read the [India visa guide for UAE residents](/en-ae/india-visa-for-uae-residents).",
        "**e-Arrival Card:** free and online for foreign passport and OCI holders. See our [e-Arrival Card guide](/blog/india-e-arrival-card).",
        "**Health:** ask your doctor about vaccinations. Drink sealed water, eat hot food and peel your fruit.",
        "**Insurance:** choose a policy that includes hospital care and flight changes.",
        "**Women:** dress for the place, use booked cars after dark and trust your feeling.",
        "**Road:** wear the seat belt, also in the back, and avoid night drives between cities."
      ),
      "Most trips pass without any trouble. The usual problems are a tired stomach, a sunburn and too many bags."
    ),
    S("Culture notes for visitors from the Gulf",
      "You will find much that feels familiar: hospitality, family life, prayer calls in many cities and excellent tea. A few things are different.",
      ol(
        "**Sunday** is the weekly holiday. Offices and many schools close, and parks are full.",
        "Many Hindus do not eat beef, and most states restrict it. Restaurants offer chicken, mutton, fish and a world of vegetables.",
        "**Halal** food is common in cities. In small towns, ask.",
        "Shoes come off in homes, mosques, temples and gurdwaras.",
        "People may ask about your job, salary and children within five minutes. It is interest, not rudeness.",
        "Traffic uses the horn as a greeting."
      )
    ),
    S("Faith and family journeys",
      "Not every India trip is a holiday. Some are a promise.",
      "For **Ajmer Sharif**, take three or four days and visit the dargah more than once. The [Ajmer Sharif from Dubai](/en-ae/ajmer-sharif-from-dubai) page explains the way through Jaipur or Delhi.",
      "For the **Golden Temple**, go to Amritsar and stay one night, so that you can see it after dark. For **Haridwar and Varanasi**, plan early mornings and leave the camera in the bag when families are praying.",
      "With elderly parents, reduce the plan by one third. Fewer hotels, longer lunches and a car with easy access are worth more than another famous name."
    ),
    S("Seven mistakes we see in first plans",
      ol(
        "Too many cities. Three hotel changes in a week are enough.",
        "Agra on a Friday.",
        "A flight home on the same day as a mountain road.",
        "No sleep after a 3 am landing.",
        "Only monuments, no market, no kitchen, no park.",
        "Two medium cars for one family. A larger one is cheaper and more fun.",
        "Checking the children's visas last."
      ),
      "If your plan contains two or more of these, send it to us anyway. We mark the weak points and suggest a lighter version."
    ),
    S("First India trip with children who grew up in the UAE",
      "Children from Dubai are experienced travellers. They know airports, malls and water parks. India is different, and that is the reason to take them.",
      ol(
        "Give each child one job: photographer, map reader, or tester of mango drinks.",
        "Plan one thing with hands or feet every day, such as kite flying, block printing or riding in a rickshaw.",
        "Choose hotels with a pool or garden in the hot months.",
        "Explain poverty before you see it. Children ask direct questions and deserve honest answers.",
        "Carry familiar snacks for the first two days.",
        "Keep car stages under three hours, with a stop in between."
      ),
      "For children under six, choose two cities and a hill town with a garden. Between seven and twelve, the Golden Triangle is ideal, because forts are castles and castles are always interesting. Teenagers like **Rishikesh**, street food and any place where they can take a good photo.",
      "What do they talk about at home? Hardly ever the famous building. It is the monkey, the rooftop and the driver who let them choose the music."
    ),
    S("Honeymoon and couple trips to North India",
      "Couples have an advantage: two people and two bags fit into any car and any small hotel. Use it.",
      table(
        ["Your style", "Route", "Days"],
        [
          ["Romantic and classic", "Agra, Jaipur, Udaipur", "7–8"],
          ["Mountains and fireplaces", "Shimla, Manali", "6–7"],
          ["Active and healthy", "Rishikesh with rafting and yoga", "4–5"],
          ["Food and city life", "Delhi, Amritsar", "4–5"],
        ]
      ),
      "Do not stay in the same type of hotel everywhere. One old mansion, one modern hotel and one place with a wide view give the trip its own story. Put the best room at the end.",
      "Public affection is more private in India than in many countries, although less strict than some people think. Holding hands is fine in cities. For the rest, there is the roof terrace.",
      "A sedan for seven days costs about ₹22,750, or AED 899, before tolls and taxes. You can stop at any tea stall that looks nice, and this is where the good photos happen."
    ),
    S("What to pack for India: weather and clothes by region",
      ol(
        "**Delhi, Agra and Jaipur, winter:** jacket, closed shoes, layers. Hotel rooms may feel cool at night.",
        "**The same cities, summer:** loose cotton, hat, sunscreen and electrolyte powder.",
        "**Hills, summer:** pullover for the evening and a light rain jacket.",
        "**Hills, winter:** thermal layers, gloves and boots with grip.",
        "**Monsoon:** sandals that can get wet and a dry bag for phones and passports.",
        "**Religious places:** long trousers or skirt, scarf and easy shoes."
      ),
      "Pack for **one week**, even if you stay for two. Hotels and small laundries wash clothes quickly and cheaply. The free space in your suitcase will be full of scarves by the end anyway.",
      "Plugs are of types C, D and M. UAE plugs with three square pins do not fit in most sockets, so bring an adapter. Voltage is 230 volts, and your chargers will work."
    ),
    S("Flights from Dubai, Sharjah and Abu Dhabi: which airport in India?",
      table(
        ["Arrive in", "Good for", "Less good for"],
        [
          ["Delhi", "Agra, Jaipur, hills, Punjab, most flights", "South India"],
          ["Jaipur", "Rajasthan, Ajmer", "The hills"],
          ["Amritsar", "Golden Temple, western Punjab", "Agra and Jaipur"],
          ["Mumbai", "Goa, Maharashtra, city life", "Taj Mahal"],
          ["Kochi", "Kerala", "Everything in the north"],
        ],
        "Routes and timetables change. Check the airline for your dates."
      ),
      "An **open-jaw ticket** can save a whole day: fly into Delhi and home from Jaipur, or the other way round. Compare the price with a normal return and add the cost of the road back to Delhi, about AED 138 to 198 in a sedan. Often the difference is small.",
      "Look at the arrival time, too. A cheap flight that lands at 4 am costs you a hotel night or half a day of sleep. For the way through the terminal, read the [Delhi airport taxi guide](/en-ae/delhi-airport-taxi-from-dubai)."
    ),
    S("Your India plan on one page",
      "Copy these lines and fill them in. If you can answer all of them, the hard part is over.",
      ol(
        "Dates: from ... to ..., with ... full travel days.",
        "People: adults, children with ages, anyone who walks slowly.",
        "Three wishes, one from each person who has a strong opinion.",
        "One region: classic triangle, hills, Rajasthan, Punjab or a ziyarat.",
        "Hotel budget per night, in dirhams.",
        "One thing you do **not** want, such as long drives or cold rooms.",
        "Passports and visas checked for every traveller."
      ),
      "Read the list aloud at dinner. If someone looks unhappy at point four, change the plan now and not on the highway.",
      "Then compare it with the season table on this page. When the region and the month fit together, almost everything else can be arranged. When they do not, choose another region and keep the date. India will not run away."
    ),
    S("Travelling alone from the UAE",
      "A solo trip to India is easier than its reputation, as long as you decide a few things in advance. Choose fewer cities and stay longer in each. After two days, the man at the tea stall knows your order, and the place feels safe.",
      ol(
        "Pick hotels with many recent reviews from solo guests.",
        "Arrive in a new city **by daylight** whenever you can.",
        "Share your live location with one person at home.",
        "Join a small group for food walks or cooking lessons.",
        "Use one trusted driver for the longer roads."
      ),
      "The car costs the same for one person as for three, so a private tour is relatively expensive when you are alone. A sensible mix is a car for the roads between cities and local rides or walking inside them. For Delhi, Agra and Jaipur, that keeps the budget low and the freedom high.",
      "Women who travel alone can sit in the back and keep the conversation short. That is completely normal. Tell the driver what you prefer, or let us tell him. A clear word at the start makes the whole day comfortable."
    ),
    S("From idea to booking in one evening",
      ol(
        "Choose your dates and check the season table.",
        "Pick **one** route from this page.",
        "Compare flights to Delhi, and to Jaipur or Amritsar if they fit.",
        "Reserve hotels that you can still cancel.",
        "Send us the plan on [WhatsApp](" + WA + ") for a written car fare.",
        "Apply for the visa, then pay for what cannot be refunded."
      ),
      "The car is confirmed with a **15% advance**. Rates, cars and routes are on the main page for [car rental in Delhi](" + HUB + "), and the arrival is explained in the [Delhi airport taxi guide](/en-ae/delhi-airport-taxi-from-dubai)."
    ),
  ],
  faqs: [
    Q("Which India holiday package should a family from Dubai choose?", "Look at driving hours per day first, then at the hotel. A package with more than five hours in the car every day is not a holiday for children."),
    Q("Are India holiday packages from Dubai worth it?", "They suit people who want flights and hotels in one bill. If you like to choose hotels and stops yourself, book them separately and add a car with driver."),
    Q("How many days do I need for an India trip from Dubai?", "Three days for Delhi and Agra, five for the Golden Triangle, seven to ten for a route with hills or Rajasthan."),
    Q("What does an India trip from Dubai cost?", "For two adults, a five-day trip with medium hotels is roughly AED 2,200 without flights and visa. This is our estimate, and season and hotel choice change it."),
    Q("What are the best places to visit in India for a first trip?", "Delhi, Agra and Jaipur. They are close together and show very different sides of the country."),
    Q("Which month is best to visit India?", "October, November, February and March for the north. May and June are good for the hills."),
    Q("Is India cheaper than the UAE for a holiday?", "Food, transport and medium hotels usually cost less. Palace hotels and peak-season flights can be expensive."),
    Q("Do I need a visa for India as a UAE resident?", "It depends on your nationality. An Emirates ID alone does not give visa-free entry."),
    Q("Is it better to fly or drive inside India?", "Up to about 300 km, a car from door to door is usually easier. For longer distances, compare a flight."),
    Q("How much does a car with driver cost per day?", "About ₹3,250 for a sedan, ₹4,000 for an Ertiga and ₹4,500 for an Innova Crysta with 250 km, before tolls and taxes."),
    Q("Can I see snow on an India trip?", "Yes, in Himachal or Kashmir from late December to February. No date is guaranteed."),
    Q("Is India safe for families from Dubai?", "Millions of families travel there each year. Use booked cars, avoid night drives and take normal care with food and valuables."),
    Q("Can I plan Kashmir or Goa with you?", "Our cars start in Delhi and serve North India. For Goa and other distant regions, a flight and a local company are better."),
    Q("What should I wear in India?", "Light clothes that cover shoulders and knees, comfortable shoes and a scarf. In winter, add a warm jacket."),
    Q("Can I use my UAE phone and cards?", "Roaming and most international cards work. Keep some cash for small shops, and tell your bank about the trip."),
    Q("Is the trip suitable for a couple with a baby?", "Yes, with short drives and one or two hotels. Bring your own car seat and familiar baby food."),
    Q("Should I book everything before I fly?", "Book flights, visa, the first two hotel nights and the car. Leave some evenings open."),
    Q("Can the route change during the trip?", "Yes. We tell you the new fare if the distance or number of days changes, and you decide."),
    Q("What is the easiest India trip for a weekend?", "Delhi with a day trip to the Taj Mahal, flying on Friday evening and returning on Sunday night."),
  ],
}
