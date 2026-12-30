import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { S, Q, HUB, WA, img, type AePage } from "./shared"

// Fares: 250 km per day at the approved rate per km plus ₹500 driver allowance per day. ₹25.30 per AED.
// Taj Mahal tickets: tajmahal.gov.in. Delhi pass: Time Out Delhi, 7 Dec 2026. Jaipur tickets: Pinkcity Post, rates from 1 Jan 2026.
// Keywords: Google Keyword Planner, United Arab Emirates, December 2026.
export const goldenTriangle: AePage = {
  slug: "golden-triangle-tour-from-dubai",
  navTitle: "Golden Triangle tour from Dubai",
  navNote: "Delhi, Agra and Jaipur in 3, 4 or 5 days, with car prices in dirhams",
  metaTitle: "Golden Triangle India Tour from Dubai: 3 to 5 Day Routes",
  metaDescription:
    "Golden Triangle India tour from Dubai: Delhi, Agra and Jaipur by private car. 4 days from ₹13,000 (AED 514) per car, day plans, tickets and FAQs.",
  h1: "Golden Triangle Tour India",
  h1Tagline: "from Dubai: 3 to 5 Days",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "golden triangle india",
  ctaHeading: "Get a price for your Golden Triangle car",
  intro: "A **Golden Triangle tour in India** links **Delhi, Agra and Jaipur** by road, without a domestic flight, and it fits between two weekends in the UAE. Below are routes for three, four and five days, the real price of the car in dirhams, tickets, hotels and the small timing mistakes that catch travellers from the Gulf.",
  quick: {
    q: "What is the Golden Triangle in India, and how many days do you need?",
    a: "The Golden Triangle is a road loop of about **750 km** between **Delhi, Agra and Jaipur**. From Dubai, plan **four to five days** including flights. A private sedan with a driver costs about **₹13,000 for four days (AED 514) per car**, before tolls, taxes, hotels and tickets. Avoid Agra on a **Friday**, when the Taj Mahal is closed.",
  },
  hero: img("friends-group-taj-mahal-lawn-agra", 1400, 1050, "Eight friends in the gardens of the Taj Mahal, Agra", "Group of eight friends standing in front of the lawn and the Taj Mahal in Agra on a clear day"),
  sections: [
    S("Golden Triangle India map: the route in plain words",
      "Imagine a triangle lying on its side. **Delhi** is at the top, **Agra** is to the south-east and **Jaipur** is to the south-west. You drive down one side, across the bottom and back up the other. Nobody has to return on the same road.",
      table(
        ["Side of the triangle", "Distance", "Driving time", "What breaks up the drive"],
        [
          ["Delhi to Agra", "about 230 km", "3.5–4.5 hours", "Food plazas on the Yamuna Expressway"],
          ["Agra to Jaipur", "about 240 km", "5–6 hours", "Fatehpur Sikri and Abhaneri stepwell"],
          ["Jaipur to Delhi", "about 280 km", "5–6 hours", "Highway restaurants near Neemrana"],
        ],
        "Approximate values. City traffic, fog and festivals add time."
      ),
      "You can also start in Jaipur, because there are flights to Jaipur from the UAE. In that case the car comes to Jaipur, or you fly into Jaipur and home from Delhi. We compare both ideas further down."
    ),
    S("Delhi Agra Jaipur tour: three, four or five days?",
      table(
        ["Length", "Nights", "Who it suits", "What you give up"],
        [
          ["3 days", "Agra 1, Jaipur 1", "A long weekend, fit travellers", "Slow mornings and most of Delhi"],
          ["4 days", "Agra 1, Jaipur 2", "Most couples and friends", "A second day in Delhi"],
          ["5 days", "Delhi 1, Agra 1, Jaipur 2", "Families and first visits", "Almost nothing"],
          ["6 days or more", "Add one stop", "People who dislike hurry", "One more hotel change"],
        ]
      ),
      "Many sellers offer the loop in two days. It can be driven, but you will remember the car seat better than the monuments. If you only have a weekend, visit one place well. Our page about a [Taj Mahal tour from Dubai](/en-ae/taj-mahal-tour-from-dubai) shows how to do that.",
      "Detailed English route pages for each length are here: [3 days](/golden-triangle-3-days), [4 days](/golden-triangle-4-days), [5 days](/golden-triangle-5-days) and [6 days](/golden-triangle-6-days)."
    ),
    S("Golden Triangle tour price: what the car costs",
      table(
        ["Car", "3 days", "4 days", "5 days"],
        [
          ["Sedan, up to 4 people", "₹9,750 (AED 385)", "₹13,000 (AED 514)", "₹16,250 (AED 642)"],
          ["Ertiga, up to 6 people", "₹12,000 (AED 474)", "₹16,000 (AED 632)", "₹20,000 (AED 791)"],
          ["Innova Crysta, 6–7 people", "₹13,500 (AED 534)", "₹18,000 (AED 711)", "₹22,500 (AED 889)"],
          ["Tempo Traveller, 12 seats", "₹18,000 (AED 711)", "₹24,000 (AED 949)", "₹30,000 (AED 1,186)"],
        ],
        "250 km per day at ₹11, ₹14, ₹16 or ₹22 per km, plus ₹500 driver allowance per day. Tolls, parking, state tax, GST, hotels and tickets are extra. Dirhams at about ₹25.30."
      ),
      "The price is **for the car, not per person**. Four friends in a sedan for four days share ₹13,000, so each pays ₹3,250, or about AED 128. Six people in an Ertiga pay about ₹2,667 each.",
      "Why 250 km per day? An outstation car leaves its home city and cannot take other work while you are sightseeing. The daily minimum covers that. For this loop, the real distance and the minimum are close to each other over three days, so you are not paying for thin air."
    ),
    { photo: img("friends-itimad-ud-daulah-agra", 1400, 933, "Friends at Itimad-ud-Daulah, the \"Baby Taj\", Agra", "Four friends on the stone path in front of the white marble tomb of Itimad-ud-Daulah in Agra"), ...S("Four-day Golden Triangle itinerary from Dubai",
      ol(
        "**Night 0:** evening flight from Dubai, Sharjah or Abu Dhabi. You land after midnight. Sleep near the airport.",
        "**Day 1, Delhi to Agra:** leave at 8 am. See Agra Fort in the afternoon and watch the sunset from Mehtab Bagh, across the river from the Taj Mahal.",
        "**Day 2, Agra to Jaipur:** be at the Taj Mahal gate before sunrise. Have breakfast, drive to Fatehpur Sikri and reach Jaipur in the evening.",
        "**Day 3, Jaipur:** Amber Fort early, the City Palace and Hawa Mahal before lunch, bazaars later.",
        "**Day 4, back to Delhi:** leave at 9 am, stop for lunch, and be at the airport for an evening flight."
      ),
      "The trick is the **night in Agra**. It gives you two chances to see the Taj Mahal: once from the river in the evening and once from the garden at dawn. If fog hides the building in the morning, you still have the view from the day before.",
      "Do you have half an hour left in Agra? Use it for **Itimad-ud-Daulah**. This small marble tomb is quiet, richly decorated and older than the Taj Mahal. People call it the Baby Taj."
    ) },
    S("Five-day Golden Triangle tour: best for a first visit",
      "The extra day goes to **Delhi**, not to a fourth city. You land, sleep properly and see the capital before the road begins. That single change makes the whole week calmer, especially with parents or small children.",
      ol(
        "**Day 1:** Old Delhi, Humayun's Tomb and India Gate. Use our list of [places to visit in Delhi](/en-ae/places-to-visit-in-delhi).",
        "**Day 2:** Delhi to Agra, Agra Fort, sunset by the river.",
        "**Day 3:** Taj Mahal at sunrise, Fatehpur Sikri, arrival in Jaipur.",
        "**Day 4:** Amber Fort, City Palace, Hawa Mahal and shopping.",
        "**Day 5:** a last breakfast in Jaipur and the drive to Delhi Airport."
      ),
      "Would you rather finish without the last drive? Book a flight home from Jaipur. Then the car ends its work there, and the return of the empty car is part of the quote."
    ),
    S("Which weekday should you start?",
      "This question matters more for the UAE than for any other country, because your weekend touches a Friday. Use this simple check before you buy a flight:",
      table(
        ["You fly on", "Taj Mahal day on the four-day plan", "Result"],
        [
          ["Wednesday night", "Friday", "Closed. Change the order"],
          ["Thursday night", "Saturday", "Open, busy"],
          ["Friday night", "Sunday", "Open, busy"],
          ["Saturday night", "Monday", "Open, usually calmer"],
        ]
      ),
      "If you can only leave on Wednesday, turn the triangle around: Delhi, **Jaipur first**, then Agra. You reach the Taj Mahal on Sunday morning. The distance stays the same and so does the fare.",
      "Mondays need care in Delhi. The Lotus Temple and Akshardham are closed on that day. In Jaipur, the City Palace says it is open all week and closes only on Dhulandi, the day after Holi."
    ),
    S("Flying into Delhi or straight to Jaipur",
      "**Delhi** has the larger number of flights from the UAE, at all hours. **Jaipur** has some direct flights from Dubai and Sharjah, with a flying time of a little over three hours. Timetables change every season, so look at the airline's own website before you fix hotels.",
      ol(
        "**In and out of Delhi:** the simplest plan, the most choice, and the loop closes where it began.",
        "**Into Jaipur, home from Delhi:** saves the last long drive. Good for three or four days.",
        "**Into Delhi, home from Jaipur:** ends the holiday among the bazaars. Leave room in your suitcase."
      ),
      "With an open-jaw route, the car has to drive back empty. We show this in the quote, and you can compare it with the price of a full loop. If Jaipur is your main interest, read our page on a [Jaipur trip from Dubai](/en-ae/jaipur-trip-from-dubai)."
    ),
    { photo: img("travellers-group-agra-fort-gate", 1032, 688, "Travellers in front of Agra Fort", "Group of travellers standing in front of the red sandstone gate of Agra Fort"), ...S("Agra in one afternoon and one sunrise",
      "**Agra Fort** comes first, because it explains the city. Mughal emperors ruled from behind these red walls. Shah Jahan, who built the Taj Mahal, spent his last years here, looking at it from a balcony. Allow 90 minutes.",
      "The next morning belongs to the **Taj Mahal**. Foreign visitors pay ₹1,100, plus ₹200 for the main mausoleum, and children under 15 enter free. The gates open 30 minutes before sunrise. Bring your passport and leave food, tripods and power banks at the hotel.",
      "After the Taj Mahal ticket, other Agra monuments cost a little less on the same day for foreign visitors: Agra Fort drops from ₹650 to ₹600. Keep the Taj Mahal ticket in your pocket.",
      "Agra is also the right place for a slow breakfast. Your car waits at the parking area, so nobody has to stand in the sun and negotiate."
    ) },
    S("Agra to Jaipur: do not sleep through this road",
      "The drive west is more than a transfer. **Fatehpur Sikri**, about 37 km from Agra, was built as a capital by Emperor Akbar and left after only a few years. The palaces are still sharp and red. The white marble dargah of **Salim Chishti** stands in the courtyard of the mosque, and people of many faiths tie a thread there.",
      "Further on, a short detour leads to **Chand Baori** in Abhaneri, a stepwell with thousands of narrow steps in a perfect pattern. It takes about 40 minutes and gives the day a surprise. Tell your driver in the morning if you want to include it.",
      "Stop for lunch before Bharatpur or near Dausa. The road is a normal highway with tractors, camels and trucks, so arriving before dark is worth an early start."
    ),
    { photo: img("tour-group-hawa-mahal-jaipur", 720, 480, "A travel group in front of the Hawa Mahal, Jaipur", "Group of travellers posing in front of the pink facade of the Hawa Mahal in Jaipur"), ...S("Jaipur: the best use of one full day",
      "Start at **Amber Fort** before 9 am. It stands on a hill about 11 km from the centre, and the light on the lake is best early. Then return to the old city for the **City Palace** and the observatory **Jantar Mantar**, which are next to each other.",
      "Photograph the **Hawa Mahal** from the opposite side of the street, ideally in the morning when the sun shines on the front. The building is a screen of small windows from which royal women could watch the street unseen.",
      "Ticket prices in Jaipur went up in January 2026. A foreign adult now pays about ₹1,000 at Amber Fort and ₹600 at the Hawa Mahal, according to local press. Choose two or three monuments instead of collecting them all.",
      "Leave the late afternoon for **Johari Bazaar and Bapu Bazaar**: cotton, quilts, sandals and silver."
    ) },
    S("Delhi before or after the loop?",
      "Put Delhi **first** if you arrive rested, and **last** if you land in the middle of the night. A tired family sees very little in a big capital.",
      "One current detail affects your budget. From 4 December 2026 to 21 March 2027, eleven Delhi monuments, among them the Red Fort, Qutub Minar and Humayun's Tomb, are entered with an **India Biennale pass** instead of single tickets. Time Out Delhi reports ₹100 for one day and ₹200 for three days. Please check the official counter before you go, because such rules can change."
    ),
    { photo: img("large-tour-group-taj-mahal-agra", 841, 561, "A large travel group at the Taj Mahal", "Large group of friends sitting and standing on a platform in front of the Taj Mahal in Agra"), ...S("Golden Triangle with friends or a company group",
      "A group of ten to twelve is happier in one **Tempo Traveller** than in three cars. Everyone hears the same stories, nobody gets lost at a toll plaza, and the seats recline. Bags travel in the back, so count them in advance.",
      "For sixteen to twenty-six people, ask for a larger vehicle. Our overview of [tempo travellers in Delhi](/tempo-traveller-on-rent-in-delhi) lists the sizes. Send us the number of adults, children and suitcases, not only the number of heads.",
      "Two habits keep a group on time: one person speaks with the driver, and the departure time is written in the group chat the evening before. It sounds simple. It saves about an hour a day."
    ) },
    S("Golden Triangle hotels: where to sleep",
      "We do not sell hotel rooms, so this advice is neutral. In **Delhi**, Aerocity is convenient after a night flight, while South Delhi is greener and closer to Humayun's Tomb. In **Agra**, stay near the East Gate of the Taj Mahal if you want to be early.",
      "**Jaipur** offers the most character. Old family mansions, called havelis, have been turned into hotels with courtyards and painted ceilings. Some of the most searched palace hotels in the UAE are here as well. Book those early for November to February.",
      "Before you pay, ask three things: can a car reach the door, is breakfast served before 7 am, and is there a room for families of five? Drivers arrange their own accommodation."
    ),
    S("Halal food, prayer and comfort on the way",
      "Vegetarian food is everywhere on this route. **Halal** meat is easy to find in Old Delhi, in Agra and in the old city of Jaipur. On the highway, choose vegetarian dishes or ask first. Many highway kitchens are fully vegetarian.",
      "If you want to stop for prayer, tell the driver at the start of the day. Large mosques are in all three cities, and there is time for a stop on every leg. During Ramadan, we suggest an early start, a rest in the afternoon and sightseeing after iftar.",
      "Keep tissues, water and a light jacket in the car. Restaurants and malls have clean washrooms; small petrol stations may not."
    ),
    S("Golden Triangle tour packages or only a car?",
      "Searches for **golden triangle tour packages** bring up offers that bundle hotel, guide, car and tickets. A package is comfortable if you do not want to decide anything. It is less good if you want your own hotel, travel with children or like to change your mind.",
      table(
        ["", "Full package", "Private car, own hotels"],
        [
          ["Price", "One sum per person", "One sum per car"],
          ["Hotels", "Chosen by the seller", "Chosen by you"],
          ["Timetable", "Fixed", "You decide every morning"],
          ["Shopping stops", "Sometimes part of the plan", "Only if you ask"],
          ["Changes", "Difficult", "Easy, a new distance changes the fare"],
        ]
      ),
      "Go India Cab provides the second option: **a car and a driver**. You book the rooms where you like, and we take care of the road."
    ),
    S("Add a fourth stop without breaking the plan",
      ol(
        "**Ranthambore:** one night for a jeep safari between Agra and Jaipur. Tigers cannot be promised. See [Golden Triangle with Ranthambore](/golden-triangle-with-ranthambore-cab).",
        "**Ajmer and Pushkar:** about 135 km from Jaipur. Read our page for [Ajmer Sharif from Dubai](/en-ae/ajmer-sharif-from-dubai).",
        "**Amritsar:** a longer addition for the Golden Temple. See [Golden Triangle with Amritsar](/golden-triangle-with-amritsar-cab).",
        "**The hills:** in May and June, exchange Jaipur for cooler air. Our [Shimla and Manali page](/en-ae/shimla-manali-tour-from-dubai) explains how."
      ),
      "Each addition needs at least one more night. If you want to see more of the country, start with the wider guide to an [India trip from Dubai](/en-ae/india-trip-from-dubai)."
    ),
    S("Best time to visit India's Golden Triangle",
      table(
        ["Months", "Weather", "Our view"],
        [
          ["October and November", "Dry, warm days", "Excellent"],
          ["December and January", "Cold mornings, fog in Delhi and Agra", "Good, but keep plans flexible"],
          ["February and March", "Mild and clear", "Excellent"],
          ["April to June", "Very hot, often above 40°C", "Early mornings only"],
          ["July to September", "Humid, short heavy showers", "Green, fewer visitors"],
        ]
      ),
      "People from the UAE know heat, but the difference is walking. In Dubai you move between cooled buildings. In Agra and Jaipur you climb open forts. During Eid holidays in the hot season, see monuments from 6 to 10 am and rest until late afternoon."
    ),
    S("A realistic day on the road, hour by hour",
      "People who fly in from the Gulf often ask how a driving day really feels. Here is the third day of a normal loop, from Agra to Jaipur.",
      ol(
        "**8.00 am:** breakfast is over, bags are in the boot, water bottles are full.",
        "**9.00 am:** arrival at Fatehpur Sikri. You walk for about 90 minutes.",
        "**11.00 am:** back on the road. The children sleep, the adults look at brick kilns and mustard fields.",
        "**1.00 pm:** lunch at a highway restaurant with clean washrooms.",
        "**2.15 pm:** a short stop at the Abhaneri stepwell, if everyone still has energy.",
        "**4.30 pm:** first hills, first forts, first camels at the roadside.",
        "**5.30 pm:** hotel in Jaipur, tea, shower, nothing else."
      ),
      "The day contains about five and a half hours of driving, but never more than two and a half in one piece. That is the difference between a tour and a transfer.",
      "Your driver sleeps in his own accommodation and pays for his own meals from the daily allowance. You do not need to invite him to every lunch, although a cup of tea together is always a good idea."
    ),
    S("Which triangle fits your family? Four sample plans",
      h3("Two friends with one long weekend"),
      "Skip Delhi. Drive from the airport to Agra, then to Jaipur, and fly home from there. Three nights, one sedan and a lot of energy. The final price depends on the drop in Jaipur, so ask for a written quote.",
      h3("Parents with two children under ten"),
      "Five days in an Ertiga: ₹20,000, about AED 791. Choose hotels with a pool in Agra and Jaipur. One monument in the morning, water in the afternoon. Nobody will miss the third fort.",
      h3("Three generations, seven people"),
      "Six days and a Tempo Traveller: ₹36,000, about AED 1,423. Grandparents get the front seats, the bags get the last row, and everybody hears the same stories. Reserve ground-floor rooms where you can.",
      h3("A couple on a first anniversary"),
      "Four days in a sedan: ₹13,000, about AED 514. Spend what you save on one night in a small palace hotel. Visit the Taj Mahal at sunrise and leave the phone in your pocket for the first ten minutes.",
      "All prices are for the car with 250 km per day and the driver allowance. Tolls, parking, state tax and GST come on top."
    ),
    S("Golden Triangle or another route? A short comparison",
      table(
        ["Route", "Days", "Driving", "Choose it if you want"],
        [
          ["Golden Triangle", "4–5", "Easy", "The famous sights on a first visit"],
          ["Only Delhi and Agra", "2–3", "Very easy", "A weekend and the Taj Mahal"],
          ["Shimla and Manali", "6–7", "Demanding", "Cool air, mountains and perhaps snow"],
          ["Ajmer and Pushkar", "3–4", "Medium", "A ziyarat and a small town by a lake"],
          ["Punjab", "3–5", "Medium", "Family, food and the Golden Temple"],
        ]
      ),
      "Some guests hesitate between forts and mountains until the last week. Let the calendar decide. From November to February, the **Golden Triangle** has the better weather. In May and June, the hills win clearly.",
      "Each route has its own guide: [Taj Mahal from Dubai](/en-ae/taj-mahal-tour-from-dubai), [Shimla and Manali](/en-ae/shimla-manali-tour-from-dubai), [Ajmer Sharif](/en-ae/ajmer-sharif-from-dubai) and the [Punjab taxi](/en-ae/delhi-airport-to-punjab-taxi)."
    ),
    S("What we would do differently from the brochures",
      "Printed itineraries all look alike. After you have read five of them, you know the names and still not what matters. These are our quiet corrections.",
      ol(
        "**Leave out the elephant ride** at Amber. A jeep or a walk is kinder and often faster.",
        "**See Agra Fort before the Taj Mahal**, in the afternoon. You look across the river to the dome, and the next morning makes sense.",
        "**Put the shopping at the end.** You know the prices by then, and you do not carry a marble table through three hotels.",
        "**Book one dinner outside the hotel** in each city. That is where you meet the place.",
        "**Keep two hours empty** on the last day. India likes to fill them."
      ),
      "One more point: tell your driver on the first day if you do not want shops with a commission. Say it once, clearly and with a smile. You decide where the car stops."
    ),
    S("Packing list for a week between marble and desert",
      ol(
        "Shoes that you can take off quickly, plus a pair of socks for hot stone floors.",
        "A light scarf for sun, dust, mosques and temples.",
        "A warm layer from November to February. The mornings in Agra can feel like a European spring.",
        "Sunglasses, sunscreen and a cap for Amber.",
        "A small day bag. Large backpacks are a problem at the Taj Mahal.",
        "Wet wipes, tissues and a small bottle of hand gel.",
        "Copies of passports and visas on paper and on the phone.",
        "A foldable extra bag for the way home. You will need it."
      ),
      "Leave drones, heavy tripods and your best jewellery at home. The first is not allowed at the monuments, the second causes discussions, and the third only makes you worry."
    ),
    S("Three questions guests ask on the last evening",
      h3("Should we have stayed longer in Agra?"),
      "Usually not. One night is right for the Taj Mahal, the fort and a quiet garden. The extra night is better spent in Jaipur, where there is more to do in the evening.",
      h3("Was the car the right size?"),
      "People regret small cars and never large ones. On day four, there are new blankets, boxes of sweets and tired legs. If you are between two sizes, take the bigger one.",
      h3("What should we see next time?"),
      "After the triangle, most couples think of Udaipur, families think of the hills, and food lovers think of Amritsar. Write down your answer on the way to the airport. By the time you land in Dubai, the next trip has already begun."
    ),
    S("Before you book: documents, money and one message",
      "Check the visa first. It depends on your passport, not on your residence permit. Our [India visa guide for UAE residents](/en-ae/india-visa-for-uae-residents) lists fees and steps.",
      "Take a card for hotels and cash rupees for parking, small meals and tips. Exchange a little at the airport and the rest in the city.",
      "Then send one [WhatsApp message](" + WA + ") with your flight numbers, dates, number of people, suitcases and the three hotels. You receive a written fare that shows kilometres, driver allowance, tolls and taxes separately. A **15% advance** confirms the car. General rates and other routes are on the main page for [car rental in Delhi](" + HUB + "), and the arrival itself is explained on our [Delhi airport taxi](/en-ae/delhi-airport-taxi-from-dubai) page."
    ),
  ],
  faqs: [
    Q("How long does a Delhi Agra Jaipur tour take?", "Four days are comfortable and five are better. Three days work only if you skip most of Delhi."),
    Q("What is the Golden Triangle in India?", "A road loop between Delhi, Agra and Jaipur, about 750 km long. The name comes from the shape on the map."),
    Q("How much does a Golden Triangle tour cost by car?", "A sedan costs about ₹13,000 for four days, or AED 514 per car. An Innova Crysta costs about ₹18,000. Tolls, taxes, hotels and tickets are extra."),
    Q("Is four days enough for Delhi, Agra and Jaipur?", "Yes, if Delhi is mainly your arrival point. For real sightseeing in all three cities, take five days."),
    Q("Can I do the Golden Triangle in three days from Dubai?", "Yes, with one night in Agra and one in Jaipur. The days are long, and you will see little of Delhi."),
    Q("Which city should come first?", "Agra first is common. If that puts the Taj Mahal on a Friday, drive to Jaipur first and finish in Agra."),
    Q("Are there direct flights from Dubai to Jaipur?", "There are direct flights from the UAE to Jaipur, but fewer than to Delhi. Check the current timetable with the airline."),
    Q("Is the price per person or per car?", "Per car. More passengers in the same car make the trip cheaper for each person."),
    Q("Does the driver stay with us for the whole tour?", "Yes, the same car and driver normally stay from the first pickup to the last drop. The driver arranges his own room and food."),
    Q("Is the driver also a guide?", "No. He drives and helps with the route. For history, hire a licensed guide at the monument."),
    Q("Can we start in Abu Dhabi or Sharjah?", "Yes. Your departure city in the UAE makes no difference to us. We only need the arrival airport and flight number."),
    Q("How long is the drive from Agra to Jaipur?", "Five to six hours without long stops. Add two hours for Fatehpur Sikri and about one hour for Chand Baori."),
    Q("Is the Golden Triangle safe for families?", "It is the most travelled route in North India. Use normal care: early starts, no night driving, bottled water and seat belts."),
    Q("Which car is best for a family of five?", "An Ertiga if you travel light, an Innova Crysta if you have large suitcases."),
    Q("Can we change the route during the tour?", "Usually yes. Extra kilometres or days change the fare, and we confirm the new amount before you decide."),
    Q("Do you book hotels and flights?", "No. We provide the car and driver. You keep full control of flights and rooms."),
    Q("What should I pack for the Golden Triangle?", "Shoes that slip off easily, a scarf, sunscreen, a light jacket for winter mornings and a power adapter."),
    Q("Is there one ticket for all monuments?", "No single ticket covers all three cities. Agra, Delhi and Jaipur each have their own tickets or passes."),
    Q("How early should we book the car?", "Two to three weeks ahead is comfortable. For Eid, Diwali and the New Year period, book earlier."),
  ],
}
