import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type AePage } from "./shared"

// India Biennale pass: Time Out Delhi, 7 December 2026 (valid 4 Dec 2026 to 21 Mar 2027). Akshardham: akshardham.com, read 29 Dec 2026.
// Day packages: approved rates. ₹25.30 per AED. Keywords: Google Keyword Planner, United Arab Emirates, December 2026.
export const delhiPlaces: AePage = {
  slug: "places-to-visit-in-delhi",
  navTitle: "Places to visit in Delhi",
  navNote: "15 sights by area, two day plans, the 2026–27 monument pass and car prices",
  metaTitle: "15 Places to Visit in Delhi 2027: Day Cab Plan and Prices",
  metaDescription: "15 places to visit in Delhi in 2027 with a day cab: a 2-day plan for UAE visitors, opening days, tickets, and taxi rates for every group size in AED.",
  h1: "15 Places to Visit in Delhi",
  h1Tagline: "Sightseeing by Private Cab",
  h1Plain: true,
  h1Stacked: true,
  primaryKeyword: "places to visit in delhi",
  ctaHeading: "Book a car for your Delhi days",
  intro: "Looking for the best **places to visit in Delhi**? Here are **15 Delhi tourist places**, grouped by area so that you spend two days at the sights and not in traffic. You get closed days, the current **monument pass**, more **things to do in Delhi** after sunset and the price of a car for **Delhi sightseeing**, written for visitors who fly in from the UAE.",
  quick: {
    q: "What are the best places to visit in Delhi in two days?",
    a: "**Day one:** Red Fort, Jama Masjid, Chandni Chowk, India Gate and Humayun's Tomb. **Day two:** Qutub Minar, Lotus Temple, Lodhi Garden and a market. Avoid **Monday** for the Red Fort, Lotus Temple and Akshardham. Until **21 March 2027**, eleven monuments use an **India Biennale pass from ₹100 a day**. A sedan with a driver costs **₹2,000 (AED 79)** for 8 hours.",
  },
  hero: img("couple-red-fort-delhi", 1400, 788, "In front of the Red Fort, Delhi", "Couple in blue shirts and sun hats smiling in front of the long red sandstone walls of the Red Fort in Delhi"),
  sections: [
    S("Places to visit in Delhi at a glance",
      table(
        ["Place", "Area", "Time", "Closed"],
        [
          ["1. Red Fort", "Old Delhi", "90 min", "Monday"],
          ["2. Jama Masjid", "Old Delhi", "45 min", "No visits during prayers"],
          ["3. Chandni Chowk", "Old Delhi", "90 min", "Many shops on Sunday"],
          ["4. India Gate and Kartavya Path", "Centre", "30 min", "Open area"],
          ["5. Gurudwara Bangla Sahib", "Centre", "60 min", "Open daily"],
          ["6. Jantar Mantar", "Centre", "40 min", "Check locally"],
          ["7. Connaught Place", "Centre", "60 min", "Some shops on Sunday"],
          ["8. Humayun's Tomb", "South-east", "90 min", "Usually open daily"],
          ["9. Nizamuddin Dargah", "South-east", "45 min", "Open daily"],
          ["10. Lodhi Garden", "South", "60 min", "Open daily"],
          ["11. Lotus Temple", "South-east", "60 min", "Monday"],
          ["12. Qutub Minar", "Far south", "90 min", "Usually open daily"],
          ["13. Dilli Haat", "South", "60 min", "Check event days"],
          ["14. Akshardham", "East", "3 hours", "Monday"],
          ["15. Hauz Khas", "South", "60 min", "Check locally"],
        ],
        "Times are our suggestions. Special events can close a monument without much notice."
      ),
      "You do not need all fifteen. Choose eight for two days. The rest is a good reason to come back."
    ),
    S("Going beyond Delhi? Cab rates 2027 for the days after",
      "City sightseeing runs on an hourly package. As soon as you leave for Agra, Jaipur or the hills, the outstation rate counts instead.",
      fleetTable("ae", [2, 4], "2027 rates per car with 250 km a day and ₹500 a day for the driver. AED 1 is about ₹25.30. Tolls, parking, state tax and GST are extra."),
      "You can mix both. Two city days first, then the same driver takes you out of town on the third morning."
    ),
    S("New until March 2027: the India Biennale pass",
      "This is the detail most travel pages do not mention yet. During the **India Biennale**, from **4 December 2026 to 21 March 2027**, single tickets at eleven protected monuments in Delhi are suspended. You enter with a Biennale pass.",
      table(
        ["Pass", "Reported price", "About in AED"],
        [
          ["One day", "₹100", "AED 4"],
          ["Three days", "₹200", "AED 8"],
          ["One week", "₹400", "AED 16"],
          ["Whole season", "₹3,000", "AED 119"],
        ],
        "Source: Time Out Delhi, 7 December 2026. The report does not list a different price for foreign visitors. Please confirm."
      ),
      "The list includes the **Red Fort, Qutub Minar, Humayun's Tomb, Jantar Mantar, Purana Qila, Safdarjung's Tomb, Hauz Khas** and Tughlaqabad Fort. According to the report, passes are sold on the [official Biennale website](https://indiabiennale.culture.gov.in/) and at counters at the venues.",
      "For a visitor with two days in the city, the three-day pass is the simple choice. From 22 March 2027, the normal tickets are expected to return, unless the order is extended. The Taj Mahal in Agra is not on this list and keeps its own ticket."
    ),
    S("Delhi sightseeing by car: prices",
      table(
        ["Car", "8 hours and 80 km", "About in AED", "Per person when full"],
        [
          ["Sedan, 4 people", "₹2,000", "AED 79", "₹500"],
          ["Ertiga, 6 people", "₹2,500", "AED 99", "₹417"],
          ["Innova Crysta, 6 people", "₹3,500", "AED 138", "₹583"],
        ],
        "Local day package inside the city. Parking, tolls and extra hours or kilometres are charged as shown in your quote."
      ),
      "Two days of **Delhi sightseeing** in a sedan therefore cost ₹4,000, about AED 158, for the whole car. That is less than many people pay for a **Delhi tour** with a seat in a bus.",
      "The driver stays with you. Shopping bags, jackets and the stroller can remain in the car, and you always have a cool place to sit. See [cab service in Delhi](/cab-service-in-delhi) for longer packages."
    ),
    S("Day one: Old Delhi and the centre",
      ol(
        "**8.30 am, Jama Masjid:** quiet courtyard, soft light.",
        "**9.30 am, Red Fort:** go in soon after opening.",
        "**11.00 am, Chandni Chowk:** by cycle rickshaw through the spice and silver lanes.",
        "**1.00 pm, lunch:** kebabs near the mosque or a vegetarian thali.",
        "**2.30 pm, Humayun's Tomb:** garden, shade and space.",
        "**4.30 pm, Nizamuddin Dargah:** five minutes away.",
        "**6.00 pm, India Gate:** families, ice cream and evening light."
      ),
      "The order follows the traffic. Old Delhi is easiest before noon and nearly impossible at 5 pm. If you landed at night, start at 10.30 am with Humayun's Tomb and move Old Delhi to the second morning."
    ),
    { photo: img("friends-cycle-rickshaw-old-delhi-street", 960, 640, "Friends on a cycle rickshaw in a busy street", "Four smiling women around the handlebars of a cycle rickshaw in a busy city street with pedestrians and traffic"), ...S("Chandni Chowk by cycle rickshaw",
      "Cars cannot drive through the narrow heart of **Old Delhi**. Your driver drops you at the edge, and you change to a cycle rickshaw. It is slow, loud and wonderful, and children never forget it.",
      "Agree on three things before you sit down: the **total price**, the time and the number of people. Say the words \"total, not per person\" and repeat the sum. For a one-hour round, ask your driver or hotel what is normal at the moment.",
      "Ask for **Khari Baoli**, the spice market, where the air makes you cough and smile at once. Then see **Kinari Bazaar** for ribbons and gold trimmings, and Dariba Kalan for silver. The streets are full, so keep phones and purses in front of your body.",
      "Eat where you see a line of local people. Parathas, jalebi hot from the pan and lassi are good for a first visit. If your stomach is not used to it, share one portion and stay with cooked food.",
      "On Sundays many wholesale shops close. That means less shopping but more room to look at the old houses above the signs."
    ) },
    S("Red Fort and Jama Masjid: the heart of Shah Jahan's city",
      "The same emperor who built the Taj Mahal founded this city in the 17th century. The **Red Fort** was his palace. Behind the famous wall you find halls of white marble, gardens and museums. On every 15 August, the prime minister speaks from here.",
      "Security is strict. Leave power banks, tools and food in the car. The fort is **closed on Mondays**, and before national holidays parts of the area may be blocked.",
      "**Jama Masjid**, a short ride away, is one of India's largest mosques. Its courtyard has space for about 25,000 people. Tourists cannot enter during prayers, and Friday midday is not the time for photos. Visitors from the UAE who wish to pray are of course welcome in the mosque. Women without a covering can usually borrow a robe.",
      "Climbing a minaret is sometimes possible for a small fee. The stairs are narrow, so it is nothing for people with a fear of heights."
    ),
    S("Humayun's Tomb and Nizamuddin Dargah",
      "**Humayun's Tomb** was finished around 1572, long before the Taj Mahal, and you can see the family likeness. Four gardens, a high platform and a white dome over red stone. It is the most relaxing great monument in Delhi. A modern museum near the entrance explains the Mughal world.",
      "Five minutes away is a completely different place: the dargah of **Nizamuddin Auliya**. Narrow lanes with roses, attar and books lead to a small marble courtyard. On Thursday evening, qawwali singers perform there. Cover your head, take off your shoes and give only what you want to give.",
      "Many guests from the UAE put this visit together with a trip to Ajmer. If that is your plan, read [Ajmer Sharif from Dubai](/en-ae/ajmer-sharif-from-dubai)."
    ),
    S("Day two: green, modern and southern Delhi",
      ol(
        "**7.30 am, Lodhi Garden:** old tombs, joggers and parrots.",
        "**9.00 am, Lotus Temple:** be there when it opens.",
        "**11.00 am, Qutub Minar:** allow for the drive south.",
        "**1.30 pm, lunch:** Mehrauli or Hauz Khas.",
        "**3.30 pm, Dilli Haat or Sarojini Nagar:** crafts or bargains.",
        "**5.30 pm, Gurudwara Bangla Sahib:** the pool at sunset.",
        "**7.30 pm, Connaught Place:** dinner under the white columns."
      ),
      "If day two is a **Monday**, exchange the Lotus Temple for Safdarjung's Tomb. If you want **Akshardham**, drop the southern part, because both together are too much."
    ),
    { photo: img("couple-lotus-temple-delhi", 1400, 1050, "At the Lotus Temple, Delhi", "Smiling couple in sunglasses with the white petals of the Lotus Temple and its green gardens behind them"), ...S("Lotus Temple: silence in the middle of the city",
      "Twenty-seven marble petals open above a green garden. The **Lotus Temple** belongs to the Bahai faith and is open to people of every religion. There are no statues, no music and no sermon. You sit down, and for a few minutes a hall with hundreds of people is completely quiet.",
      "For photos, the garden path is better than the building itself, because the whole flower fits in the picture. Morning light falls softly on the white surface. In the afternoon, the sun behind the petals gives stronger contrast.",
      "The queue looks long but moves fast. You carry your shoes in a bag that you get at the entrance. Phones must be silent inside, and photography is not allowed in the prayer hall. Entry is free.",
      "The temple is **closed on Mondays**. The hours change between summer and winter, so check them on the day.",
      "Families with small children should explain the silence before they go in. Most children find it funny for a minute and impressive afterwards."
    ) },
    S("Qutub Minar: 73 metres of history",
      "The **Qutub Minar** was begun around the year 1200 and is among the tallest brick towers in the world. Bands of Arabic calligraphy run around the stone. For visitors who can read the script, it is a special pleasure to follow the lines with the eyes.",
      "Around the tower stand the ruins of an early mosque and an **iron pillar** that has hardly rusted in about 1,600 years. You cannot climb the tower.",
      "The sunset light is beautiful, and so is the evening illumination on some days. From Central Delhi, the drive takes 40 to 70 minutes. If your next flight or hotel is near the airport, put the Qutub Minar last, because it is on that side of the city."
    ),
    { photo: img("travellers-cycle-rickshaws-ride-india", 1400, 1000, "A travel group on cycle rickshaws", "Three red cycle rickshaws in a row, each with two smiling travellers, under trees beside a green and yellow auto rickshaw"), ...S("Delhi with a group or a big family",
      "Groups move more slowly than maps suggest. A visit that takes a couple one hour takes fifteen people two. Plan **four sights a day**, not seven.",
      "Rickshaws carry two passengers each. For a group, ask your driver to help you find several at one place, agree on one price for all and give everybody the name of the end point. Take a photo of the row before you start. It is fun, and it also helps if one of them takes a wrong lane.",
      "Choose restaurants with one long table and send the number of guests ahead. Set a meeting time and a meeting point at every sight, and let one adult walk at the end.",
      "For seven people or more, a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) is better than two cars. In Old Delhi it parks further away, so wear comfortable shoes.",
      "Grandparents often prefer half a day. The car can bring them back to the hotel after lunch and return for the rest of the group. Mention this when you book, because the extra kilometres count."
    ) },
    { photo: img("visitors-humayuns-tomb-delhi", 1400, 788, "Friends at Humayun's Tomb, Delhi", "Six friends standing in front of the fountain and the red and white facade of Humayun's Tomb in Delhi"), ...S("Best photo spots and the right hour",
      "Delhi rewards early risers. Before 8 am, the air is softer and the streets are nearly empty.",
      "**Humayun's Tomb** is best from the central path, with the water channel leading to the dome. Come at opening or in the last hour. **India Gate** looks good from Kartavya Path shortly after sunset, when the lights come on and the sky is still blue.",
      "At **Lodhi Garden**, the tombs are framed by palm trees. In **Hauz Khas**, use the arches above the lake. At the Red Fort, the best view is from the street side in the morning, before the buses arrive.",
      "Smog can hide the sky between November and January. Do not be disappointed. Pale light makes calm portraits, and red sandstone keeps its colour.",
      "Drones are forbidden in most of the city. Tripods often need permission, and soldiers, police posts and airports should not be photographed at all."
    ) },
    S("Akshardham and other places if you have a third day",
      "**Akshardham** is a huge temple complex on the eastern side of the river, with carved stone, gardens and an evening water show. The official website lists **Tuesday to Sunday, first entry 10 am, last entry 6.30 pm**, and it is closed on Mondays. Entry to the complex is free. The exhibition costs ₹260 and the water show ₹110 for adults.",
      "Phones and cameras are **not allowed** inside. Leave them with the driver or in the cloakroom, and agree on a meeting point and time before you go in. Shoulders and knees must be covered.",
      "Other ideas for a third day:",
      ol(
        "**National Museum** or the railway museum with small children.",
        "**Mehrauli Archaeological Park** for quiet walks among ruins.",
        "**Majnu ka Tilla** for Tibetan food and shops.",
        "**Agra** by car, if you have not seen the [Taj Mahal](/en-ae/taj-mahal-tour-from-dubai) yet. In that case, it wins."
      )
    ),
    S("Shopping in Delhi for visitors from Dubai",
      table(
        ["Market", "Buy here", "Style"],
        [
          ["Dilli Haat", "Crafts from all states", "Small entry fee, calm, food stalls"],
          ["Sarojini Nagar", "Clothes at very low prices", "Crowded, bargain hard, closed on Monday"],
          ["Khan Market", "Books, cosmetics, cafes", "Fixed prices, elegant"],
          ["Janpath", "Bags, scarves, souvenirs", "Bargain with a smile"],
          ["Chandni Chowk", "Fabrics, spices, silver", "Big choice, take a local friend"],
          ["Lajpat Nagar", "Family clothes, shoes, henna", "Busy evenings"],
        ]
      ),
      "Malls in Saket, Vasant Kunj and Gurgaon are fine, but you have malls at home. Spend the hour in a market instead.",
      "Spices are a great present. Buy them whole, sealed and with a label, and check what may be brought into the UAE."
    ),
    S("Where to eat, including halal food",
      "**Old Delhi** is the address for kebabs, korma and nihari. The lanes in front of Jama Masjid are full of Muslim-owned kitchens, some of them older than most countries. **Nizamuddin** has excellent kebab stalls too.",
      "For **butter chicken**, the city's great export, try a classic restaurant in Daryaganj or a modern version in South Delhi. Ask about halal meat, because not every famous place uses it.",
      "South Indian breakfasts, Tibetan momos, Punjabi chole bhature and Bengali sweets are all here. You can travel through the whole country without leaving town.",
      "Drink sealed water, avoid ice at small stalls and wash your hands before you eat with them. Families with children may like the food courts of Dilli Haat, where everyone can choose something different."
    ),
    S("Best time to visit Delhi: air and heat",
      table(
        ["Months", "What to expect", "Tip"],
        [
          ["February and March", "Flowers and mild days", "The best time for gardens"],
          ["April to June", "Up to 45°C", "Sights at 7 am, museum at noon"],
          ["July to September", "Humid with sudden rain", "Carry a spare shirt"],
          ["October", "Warm and festive", "Good, book early for Diwali"],
          ["November to January", "Cool, smog, morning fog", "Start later, bring a mask if you have asthma"],
        ]
      ),
      "On days with poor air, choose indoor sights and shorter walks. People with lung problems should ask their doctor and check the air-quality index before the trip."
    ),
    S("Getting there from the UAE and moving on",
      "The flight from Dubai takes a little over three hours. How to get from Terminal 3 to your car is described in our [Delhi airport taxi guide](/en-ae/delhi-airport-taxi-from-dubai).",
      h3("After Delhi"),
      ol(
        "**Agra and Jaipur:** the [Golden Triangle](/en-ae/golden-triangle-tour-from-dubai) takes four or five days.",
        "**Only Jaipur:** see the [Jaipur trip guide](/en-ae/jaipur-trip-from-dubai).",
        "**Mountains:** six days for [Shimla and Manali](/en-ae/shimla-manali-tour-from-dubai).",
        "**Family in the north:** the [Punjab taxi page](/en-ae/delhi-airport-to-punjab-taxi) has fares by city.",
        "**Not sure:** compare routes in [India trip from Dubai](/en-ae/india-trip-from-dubai)."
      ),
      "Visa questions are answered in the [India visa guide for UAE residents](/en-ae/india-visa-for-uae-residents)."
    ),
    S("One day in Delhi: the short version",
      "Only a single day between two flights or before Agra? Then choose five places and enjoy them.",
      ol(
        "**9.00 am, Humayun's Tomb:** gardens and the first great dome.",
        "**11.00 am, India Gate and Kartavya Path:** a drive with one stop.",
        "**12.00 noon, Gurudwara Bangla Sahib:** golden dome, pool and community kitchen.",
        "**1.30 pm, lunch** near Connaught Place.",
        "**3.00 pm, Lotus Temple**, or Lodhi Garden on a Monday.",
        "**5.00 pm, Qutub Minar:** late light on the red stone, and close to the airport road."
      ),
      "This route goes once through the city from the centre to the south and hardly ever turns back. It leaves out Old Delhi, which deserves time and patience. A sedan for the day costs ₹2,000, about AED 79, with 8 hours and 80 km. If you start or end at a hotel in Gurgaon or Noida, the extra kilometres are charged."
    ),
    S("Things to do in Delhi with children and with parents",
      h3("With children"),
      "Start with something that moves. The railway museum has old locomotives and a small train. The open lawns near India Gate are good for running. A rickshaw ride beats any lecture on history. The zoo lies next to the old fort, Purana Qila, but check the opening days first.",
      "Two sights are enough before lunch. Then comes the pool or a nap, and a market with ice cream in the evening. Bring wet wipes, hats and more water than you think.",
      h3("With elderly parents"),
      "Choose places with short walks and seats. **Humayun's Tomb** has a flat garden, although the platform itself has steep steps. The **Lotus Temple** offers benches and silence. **Lodhi Garden** is lovely for a slow hour. In the Red Fort, distances are long, so ask about wheelchairs at the entrance.",
      "Begin at nine, stop at one, and let the car do the waiting. A half-day of joy is worth more than a full day of endurance."
    ),
    S("Delhi tourist places by area",
      table(
        ["Group", "Places", "Time needed"],
        [
          ["Old Delhi", "Red Fort, Jama Masjid, Chandni Chowk", "4–5 hours"],
          ["Centre", "India Gate, Bangla Sahib, Jantar Mantar, Connaught Place", "3–4 hours"],
          ["South-east", "Humayun's Tomb, Nizamuddin, Lotus Temple", "4 hours"],
          ["South", "Lodhi Garden, Dilli Haat, Hauz Khas", "3 hours"],
          ["Far south", "Qutub Minar and Mehrauli", "2–3 hours"],
          ["East", "Akshardham", "3–4 hours"],
        ]
      ),
      "Take **two groups per day**. That is the whole secret of a good Delhi plan. The people who come home exhausted are those who had breakfast in the north, lunch in the south and the sunset in the east.",
      "Distances look harmless: 15 km from the Red Fort to the Qutub Minar. At 5 pm, this can take an hour and a half. Before 9 am, it takes 40 minutes. Your driver will suggest the order that matches the time of day, so trust him if he turns your list around."
    ),
    S("Things to do in Delhi in the evening",
      "When the monuments close, the city wakes up again. These ideas need no big plan.",
      ol(
        "**India Gate by night:** families, balloons, warm snacks and a lit arch.",
        "**Bangla Sahib after dark:** the dome is reflected in the water, and the singing continues.",
        "**Connaught Place:** walk one circle under the white columns and choose a restaurant.",
        "**Nizamuddin on Thursday:** qawwali at the dargah. Come early for a place to sit.",
        "**Akshardham water show:** beautiful, but it means a whole evening on the eastern side.",
        "**Dilli Haat:** dinner from a different Indian state at every stall."
      ),
      "The Red Fort often has a light and sound show in the evening. Times and tickets change, so ask on the day.",
      "Women who travel alone should use a booked car after dark and avoid empty streets, as in every large city. If you keep your day car for the evening, extra hours are charged as written in your quote. Say in the morning how late it may get, because the driver needs his rest as well."
    ),
    S("Tickets, guides and queues: how to save an hour",
      "Buy the **Biennale pass or monument ticket online** before you leave the hotel. The queue at the counter is often longer than the one at the gate. Keep a screenshot, since mobile internet is weak near some monuments.",
      ol(
        "Carry one passport per person or a clear copy.",
        "Bring a **small bag**. Lockers are not available everywhere.",
        "Security lines are often separate for women and men. Agree on a meeting point behind the gate.",
        "Take a licensed guide only after you have seen the card and agreed on the total price.",
        "Refuse \"special tickets\" from people on the street."
      ),
      "If you like to walk without a guide, listen to an audio tour on your own phone. Bring headphones, and download it on the hotel Wi-Fi.",
      "At mosques, temples and gurdwaras there is **no entry ticket** for normal visits. A donation box is an invitation, not a bill. Fees for shoes or cameras are small and usually written on a board."
    ),
    S("Delhi in the rain, on a Monday or on a holiday",
      "A good plan has a second version. Keep these three situations in mind.",
      h3("Monday"),
      "The Red Fort, Lotus Temple and Akshardham are closed. Choose Humayun's Tomb, Qutub Minar, Lodhi Garden and Gurudwara Bangla Sahib instead. It is a full and beautiful day.",
      h3("Heavy rain"),
      "Between July and September, streets can fill with water within half an hour. Go to a museum, have a long lunch and wait. The gardens smell wonderful afterwards. Leave leather shoes at the hotel.",
      h3("National holidays"),
      "Around **26 January** and **15 August**, roads in the centre are closed for rehearsals and parades, and security is tight. The Red Fort is closed to visitors for some days in August. If your trip falls on these dates, use them for the south of the city or for a day in Agra, unless it is a Friday."
    ),
    S("Things to do in Delhi if you have been there before",
      "Second visits are often the nicest. Walk in Lodhi Garden with the morning runners, look at the street art in Lodhi Colony, or spend an hour at the National Rail Museum with children. Food lovers can compare breakfast in Old Delhi with a slow lunch in Hauz Khas."
    ),
    S("Book the car for one or two days",
      "Tell us on [WhatsApp](" + WA + ") where you stay, how many people you are and which places from the list you like. We put them in a sensible order and say honestly if it is too much for one day.",
      "You get a written price. A **15% advance** confirms the car. All other rates for travellers from the Emirates are on the page for [car rental in Delhi](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("How many Delhi tourist places can I see in one day?", "Four or five, if they are in the same part of the city. Six or more means mostly sitting in the car."),
    Q("What is the best Delhi tour for one day?", "Red Fort or Jama Masjid in the morning, Humayun's Tomb at noon, Qutub Minar later and India Gate at sunset."),
    Q("What are the top places to visit in Delhi?", "The Red Fort, Jama Masjid, Humayun's Tomb, Qutub Minar, India Gate, the Lotus Temple and Chandni Chowk."),
    Q("Is one day enough for Delhi?", "One day covers four or five main sights. Two days are better and much less tiring."),
    Q("Which places in Delhi are closed on Monday?", "The Red Fort, the Lotus Temple and Akshardham. Sarojini Nagar market is also closed on that day."),
    Q("What is the India Biennale pass?", "A pass that replaces single tickets at eleven Delhi monuments from 4 December 2026 to 21 March 2027. Reported prices start at ₹100 for one day."),
    Q("Does the pass include the Taj Mahal?", "No. The Taj Mahal is in Agra and has its own ticket."),
    Q("How much does a car for Delhi sightseeing cost?", "₹2,000 for a sedan, ₹2,500 for an Ertiga and ₹3,500 for an Innova Crysta, for 8 hours and 80 km."),
    Q("Can I visit the Red Fort and Qutub Minar on the same day?", "Yes, but they are at opposite ends of the city. Start with the Red Fort and finish at the Qutub Minar."),
    Q("What can I see for free in Delhi?", "India Gate, Lodhi Garden, the Lotus Temple, Gurudwara Bangla Sahib and the markets."),
    Q("What should women wear for sightseeing?", "Clothes that cover shoulders and knees are practical. Carry a scarf for mosques, gurdwaras and dargahs."),
    Q("Is Old Delhi safe for tourists?", "By day, yes, with the usual care for phones and wallets. It is crowded, so hold children by the hand."),
    Q("Where can I find halal food in Delhi?", "Around Jama Masjid and Nizamuddin, and in many restaurants across the city. Ask if you are not sure."),
    Q("Can non-Muslims visit Jama Masjid?", "Yes, outside prayer times, in modest clothes and without shoes."),
    Q("Are phones allowed in Akshardham?", "No. Phones and cameras must stay outside."),
    Q("What are good places in Delhi for children?", "Lodhi Garden, the railway museum, a rickshaw ride in Chandni Chowk and the open space near India Gate."),
    Q("Can we see the Taj Mahal from Delhi in one day?", "Yes. It is about 230 km each way. A same-day sedan costs from ₹6,048. Do not go on a Friday."),
    Q("Do I need a guide in Delhi?", "Not for everything. A licensed guide is most useful at the Red Fort, Humayun's Tomb and in Old Delhi."),
    Q("Which area is best to stay in for two days?", "Central or South Delhi for sightseeing, Aerocity for late arrivals and early flights."),
  ],
}
