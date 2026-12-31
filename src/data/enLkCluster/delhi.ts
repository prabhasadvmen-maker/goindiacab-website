import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, img, type LkPage } from "./shared"

// City fares: published local packages. ₹1 = LKR 3.576 (29 December 2026). Weekly closing days are the usual ones and can change on holidays.
// Flight time: airline pages, December 2026. Keywords: Google Keyword Planner, Sri Lanka, December 2026.
export const delhi: LkPage = {
  slug: "delhi-trip-from-sri-lanka",
  navTitle: "Delhi trip from Sri Lanka",
  navNote: "Colombo to Delhi flight, a 3-day plan, Sarojini Nagar and Chandni Chowk shopping, food and hotels",
  metaTitle: "Delhi Trip from Sri Lanka 2027: Taxi, 3-Day Plan, Shops",
  metaDescription: "Delhi trip from Sri Lanka in 2027: 3-day plan with a taxi and driver, shopping markets, Colombo flights and a car rate list in rupees and LKR.",
  h1: "Delhi Trip from Sri Lanka",
  h1Tagline: "Taxi, Sights and Shopping",
  h1Stacked: true,
  primaryKeyword: "delhi trip",
  ctaHeading: "Book a car for your Delhi days",
  intro: "A **Delhi trip from Sri Lanka** starts with a flight of about three and a half hours from Colombo. Three days are enough for the famous **places to visit in Delhi**, a proper round of **Delhi shopping** and good food. This guide gives you the day plans, **Chandni Chowk** and **Sarojini Nagar** tips, hotel areas, weather and the price of a car with driver.",
  quick: {
    q: "How many days do I need for a Delhi trip from Colombo?",
    a: "**Three days** are ideal: one for **Old Delhi**, one for **New Delhi** and one for **shopping**. The non-stop **Colombo to Delhi flight takes about three and a half hours**, and there is no time difference. A private sedan with driver costs **₹2,000 (LKR 7,150) for 8 hours and 80 km**, a six-seat Ertiga ₹2,500 (LKR 8,940). Many monuments close on **Mondays**, and so do several markets.",
  },
  hero: img("uae/couple-red-fort-delhi", 1400, 788, "In front of the Red Fort in Old Delhi", "Couple in light blue shirts and hats standing before the long red sandstone wall of the Red Fort under a blue sky"),
  sections: [
    S("Colombo to Delhi flight: time, bags and the first hour",
      "**SriLankan Airlines** and **Air India** have flown the route without a stop, and other airlines connect through Chennai, Bengaluru or Mumbai. The connecting ticket may be cheaper, but remember that you pass immigration at the first Indian airport, collect your bags and check in again.",
      table(
        ["", "Non-stop", "With one stop"],
        [
          ["Time in the air and waiting", "About 3.5 hours", "Often 7 to 12 hours"],
          ["Immigration", "Delhi", "First Indian airport"],
          ["Good for", "Families, elders, short trips", "Low fares, a stop in the south"],
        ],
        "Timetables change by season. Check the airline's own website."
      ),
      "Compare the **baggage allowance** as carefully as the fare. For a shopping trip, ten extra kilos are worth more than a small discount. Fill in your free e-Arrival Card in the three days before you land, and have the visa printed. Our [India visa guide for Sri Lankans](" + L.visa + ") covers both.",
      "At the airport, change about ₹2,000 for tea, tips and toilets, and exchange the rest in the city."
    ),
    S("Delhi and one trip outside: taxi rates 2027 in LKR",
      "Shopping days run on a city package. Add Agra, Haridwar or Jaipur, and your taxi moves to the day rate below.",
      fleetTable("lk", [2, 4], "2027 rates per vehicle with 250 km a day and ₹500 a day for the driver. ₹1 is about LKR 3.576. Tolls, parking, state tax and GST are extra."),
      "Shoppers, a word of warning: the bags grow every evening. If you plan to buy sarees for the whole village, start with an Ertiga."
    ),
    { photo: img("jp/delhi-airport-traveller-name-sign", 960, 1280, "A guest meets our greeter at Delhi Airport", "Man with a grey suitcase holding a white welcome board next to a greeter with flowers in the arrivals hall"), ...S("Delhi Airport to your hotel: pickup and transfer",
      "The arrivals gate in Delhi is a small theatre. A man says your hotel has burned down. Another says the road is closed because of a festival. A third has a \"government office\" where you must register. None of it is true.",
      ol(
        "Book the pickup before you fly, and save the driver's number.",
        "Switch on the airport Wi-Fi or your roaming, and send a message when you have your bags.",
        "Go to the meeting point in the message, and compare the vehicle's number plate.",
        "Do not follow anyone who calls out \"taxi\" or offers to carry your bags.",
        "If someone claims your hotel is closed, call the hotel yourself."
      ),
      "The ride to Connaught Place takes about 45 minutes on a normal evening and up to 90 minutes at rush hour. For a landing after 11 pm, consider Aerocity, a group of hotels beside the airport.",
      "A driver who already knows your name is the most valuable souvenir you can buy on day one. Our cars are reserved for you alone, so nobody else shares the ride.") },
    S("Day 1: Old Delhi, Humayun's Tomb and India Gate",
      "Begin at **8:30** at **Jama Masjid**, before the heat and the tour groups. The courtyard is enormous, the steps are steep, and shoes stay at the gate. Visitors cannot enter at prayer time.",
      "The **Red Fort** is five minutes away. Behind the long wall are audience halls, gardens and small museums. It is normally closed on Mondays. Give it ninety minutes.",
      "Then take a cycle rickshaw through **Chandni Chowk**. Agree on the price for the whole group and the whole hour. You will pass Dariba Kalan with its silver, Kinari Bazaar with its borders and tassels, and Khari Baoli, where sacks of chilli make every visitor sneeze.",
      "After lunch, drive to **Humayun's Tomb**. It is the building that showed the way to the Taj Mahal, and its gardens are a gift after the bazaar. Finish at **India Gate** when the lights come on, with children, balloons and ice cream sellers all around.",
      "This is a full day. If your parents are with you, leave out the rickshaw or the fort, never the rest after lunch."
    ),
    { photo: img("my/friends-fountain-humayuns-tomb-delhi", 1400, 788, "Friends at the fountain of Humayun's Tomb", "Six friends in summer clothes standing by a round pond in front of the domed red and white tomb of Humayun"), ...S("Day 2: Qutub Minar, Lotus Temple and Akshardham",
      "Start in the south at the **Qutub Minar**, a tower more than 70 metres high with carved bands of script. In the same park stands an iron pillar that has hardly rusted in some sixteen hundred years. Engineers can stay here for an hour.",
      "Next comes the **Lotus Temple**, the Bahai House of Worship. People of every religion sit there in silence. It is a rare thing in this city: thousands of visitors, and you can hear a sandal fall. It is usually closed on Mondays.",
      "In the afternoon choose one of two very different places:",
      ol(
        "**Akshardham** is a giant modern Hindu temple with stone elephants and an evening water show. Phones and bags stay outside, and the queue for security is long. Closed on Mondays.",
        "**The National Museum** shows Indus Valley seals, bronzes and Buddhist sculpture, along with relics that many Sri Lankans come to honour. It is quiet, cool and usually closed on Mondays too."
      ),
      "For an hour of peace, go to the **Ladakh Buddh Vihar** by the river near Kashmere Gate. It is a small monastery with prayer flags, a golden image and a row of simple food stalls outside that serve steamed momos.",
      "If this day makes you want more, the great pilgrimage begins from here. See our [Dambadiva tour guide](" + L.dambadiva + ").") },
    S("Day 3: Delhi shopping, market by market",
      "Give shopping its own day. If you squeeze it between monuments, you will pay too much and forget your aunt's present.",
      table(
        ["Market", "Known for", "Usual closing day"],
        [
          ["Sarojini Nagar", "Very cheap clothes, export surplus", "Monday"],
          ["Lajpat Nagar", "Salwar sets, bags, household linen", "Monday"],
          ["Karol Bagh", "Clothes, shoes, watches, big choice", "Monday"],
          ["Chandni Chowk", "Saris, silver, spices, lace", "Sunday"],
          ["Janpath and Connaught Place", "Gifts, shawls, books", "Many shops on Sunday"],
          ["Dilli Haat", "Crafts sold by the makers, food from every state", "Open daily; entry fee"],
          ["Khan Market", "Books, tea, good cafes", "Sunday"],
        ],
        "Closing days shift before festivals. Ask your driver in the morning."
      ),
      "**Tuesday, Wednesday and Thursday** are the best days. On Saturday afternoon, Sarojini Nagar is so full that you move with the crowd and not with your feet.",
      "Most small shops open around 11 am. Use the early hours for a monument or a long breakfast."
    ),
    S("Sarojini Nagar Market: how locals shop there",
      "Fashion students and office workers love **Sarojini Nagar** because a top can cost less than a coffee. Many pieces are export leftovers with a cut label or a tiny fault. Nobody hides it, and nobody takes it back.",
      ol(
        "Wear a T-shirt under your clothes. There are no fitting rooms in the lanes.",
        "Hold the fabric against the light and check seams, zips and armpits.",
        "Stalls with a sign \"fixed price\" mean it. Elsewhere, offer about half and meet in the middle.",
        "Pay in small notes and count your change.",
        "Keep your phone in a front pocket or a zipped bag.",
        "Fix a meeting point, because the signal is weak when it is crowded."
      ),
      "Two hours are enough for most people. When your arms are full, your driver can come to a side road and lock everything in the boot. Then you continue with empty hands, which is dangerous for your budget but very pleasant."
    ),
    { photo: img("uae/friends-cycle-rickshaw-old-delhi-street", 960, 640, "A cycle rickshaw ride in Old Delhi", "Four women squeezed onto a cycle rickshaw, two in front and two behind, laughing in a busy Old Delhi street"), ...S("Chandni Chowk shopping: saris and silver",
      "Sri Lankan families often travel to Delhi with one page of a notebook: three saris for the aunts, one for a daughter's graduation, material for blouses. **Chandni Chowk** is made for such a list.",
      "Sit down in a proper shop with a white cloth on the floor. The salesman throws open twenty saris in five minutes. You are not obliged to buy because he has unfolded them. Say your budget first, in rupees, and point at the kind you like.",
      h3("How to judge what you see"),
      ol(
        "**Banarasi silk:** turn it over. Handwoven pieces show loose threads on the back; machine-made ones look clean and flat.",
        "**Zari:** real metal thread is expensive. Most of what you see is tested or plastic zari, and that is fine at the right price.",
        "**Length:** ask whether the blouse piece is attached or separate.",
        "**Silver:** look for the 925 mark, and ask for the weight and the rate on the bill.",
        "**Spices:** smell before you buy, and choose whole spices over powder."
      ),
      "Our own Kandyan sari needs a certain fall, so bring a photo of the drape you want. Heavy silk stands away from the body; georgette and soft crepe behave better.") },
    S("What to eat in Delhi: from parathas to a taste of home",
      "Delhi food is generous with butter, onions and cream. Start gently on the first day and grow braver.",
      table(
        ["Dish", "What it is", "Heat for a Sri Lankan"],
        [
          ["Chole bhature", "Chickpeas with puffed fried bread", "Mild"],
          ["Paratha with curd", "Stuffed flatbread, eaten in Old Delhi", "Mild"],
          ["Butter chicken", "Tandoor chicken in tomato cream", "Sweet and mild"],
          ["Nihari", "Slow-cooked meat, a breakfast near Jama Masjid", "Medium"],
          ["Golgappa", "Crisp shells with spicy water", "Medium; choose a clean shop"],
          ["Rajma chawal", "Red beans and rice", "Mild, very comforting"],
        ],
        "You may find Delhi food less hot than your mother's cooking. Ask for green chillies on the side."
      ),
      "Missing rice and curry? South Indian restaurants in Connaught Place and Karol Bagh serve dosa, sambar and coconut chutney, and they are the closest relatives of our own kitchen. For **fish**, look for Bengali restaurants in Chittaranjan Park.",
      "Vegetarians have an easy life here. Restaurants marked \"pure veg\" cook no meat, fish or eggs. Buddhist families who avoid beef need not worry, since it is not normally on the menu."
    ),
    S("Where to stay: five areas compared",
      table(
        ["Area", "Feeling", "Choose it if"],
        [
          ["Aerocity", "Modern, beside the airport", "you land late or leave early"],
          ["Connaught Place", "Central, colonnades, metro", "you want to walk in the evening"],
          ["Karol Bagh", "Busy, many mid-price hotels", "shopping is the plan"],
          ["South Delhi", "Green, restaurants, calmer", "you travel with children or elders"],
          ["Paharganj", "Cheap, noisy, next to the station", "you are an experienced backpacker"],
        ],
        "Two hotels in the same street can be very different. Read the newest reviews."
      ),
      "Ask three things before you pay: Is there a **lift**? Is the window a real window? Can a car stop at the door? In Karol Bagh and Paharganj, many small hotels fail on the last point, and you do not wish to pull three suitcases down a lane at midnight.",
      "Foreign guests must show the passport and visa at check-in. Some very small hotels are not registered for foreign visitors, so confirm this by message."
    ),
    S("Getting around: private car, metro, auto or app?",
      "All four have their place, and most guests mix them.",
      ol(
        "**The metro** is clean, cheap and fast. It is excellent for one couple with a small bag, and unpleasant with elders at 6 pm.",
        "**Auto-rickshaws** are fun for short hops. Ask for the meter or settle the price first.",
        "**App taxis** work, but they may need an Indian number, and you must find a new car after each stop.",
        "**A private car for the day** makes sense when you see several places, carry shopping or travel with children."
      ),
      table(
        ["Car", "8 hours, 80 km", "10 hours, 100 km"],
        [
          ["Sedan, 4", "₹2,000 (LKR 7,150)", "₹2,400 (LKR 8,580)"],
          ["Ertiga, 6", "₹2,500 (LKR 8,940)", "₹3,000 (LKR 10,730)"],
          ["Innova Crysta, 6", "₹3,500 (LKR 12,520)", "₹4,000 (LKR 14,300)"],
          ["Tempo Traveller, 12", "₹5,500 (LKR 19,670)", "₹6,000 (LKR 21,460)"],
        ],
        "Per vehicle with driver and fuel. Parking, tolls, night charges and GST are extra."
      ),
      "Six cousins in an Ertiga pay about LKR 1,490 each for the whole day. See [cab service in Delhi](/cab-service-in-delhi) for all local packages."
    ),
    S("If you have only one day in Delhi",
      "Some guests stop here for a single day before Bodh Gaya or Agra. Do not try to see everything. Choose one of these three days and enjoy it fully.",
      h3("The monument day"),
      "Humayun's Tomb at eight, Qutub Minar at eleven, a slow lunch in Mehrauli, then India Gate and its wide lawns before sunset. No markets, no rickshaws, very little walking in traffic.",
      h3("The old city day"),
      "Jama Masjid, the Red Fort, a rickshaw through the lanes, silver and saris, and grilled food in the evening. It is noisy and glorious, and it suits people under sixty with good shoes.",
      h3("The quiet day"),
      "The National Museum when it opens, lunch at a proper table, the Lotus Temple, and an hour at Bangla Sahib beside the water. We suggest this one for monks, for elders and for anyone who landed after midnight.",
      "All three fit into the eight-hour car package. The monument day covers the most kilometres, and even that normally stays under 80."
    ),
    S("Money, SIM cards and other small things",
      ol(
        "**Cash:** bring US dollars in clean notes, or draw rupees from a bank machine inside a branch. Indian rupees are hard to buy in quantity in Sri Lanka.",
        "**Cards:** hotels and malls take Visa and Mastercard. Stalls want cash or an Indian phone payment.",
        "**Phone:** the easiest answer is a roaming pack from Dialog, Mobitel, Hutch or Airtel bought before the flight. An airport SIM needs a passport copy, a photo and some patience.",
        "**Plugs:** India mostly uses round pins. Our square British-style plugs need an adaptor.",
        "**Tips:** ₹20 to 50 for a porter, about 7 to 10 percent in a restaurant without a service charge.",
        "**Language:** English works in hotels and shops. A friendly \"namaste\" works everywhere."
      ),
      "Indian and Sri Lankan rupees share a name and nothing else. **₹100 is about LKR 358.** When a shopkeeper says \"only two thousand\", multiply before you smile."
    ),
    S("Tickets: carry the passport and ask for the SAARC rate",
      "At monuments run by the Archaeological Survey of India, citizens of **SAARC and BIMSTEC** countries have long been charged far less than other foreign visitors. Sri Lanka belongs to both groups. The counter staff may see a foreign face and sell you the expensive ticket, so say \"SAARC, Sri Lanka\" and show your **passport**.",
      "Online booking pages sometimes offer a SAARC category as well. Choose it only if everyone in the group holds such a passport, and carry the passports to the gate. The rate board at the counter is the final word, because prices are revised from time to time.",
      "Temples, mosques and the Lotus Temple have no entrance fee. Shoe keepers are happy with ten rupees. The biggest saving is waiting in Agra: with a Sri Lankan passport, the Taj Mahal costs less than half the full price. The exact figures are in our [Taj Mahal guide](" + L.taj + ")."
    ),
    S("Delhi weather and what to pack from Colombo",
      table(
        ["Month", "Feels like", "Pack"],
        [
          ["October, November", "Nuwara Eliya evenings, sunny days", "Cardigan, mask for smog"],
          ["December, January", "A refrigerator with fog", "Thick jacket, socks, scarf, lip balm"],
          ["February, March", "The best weather of the year", "Light layers"],
          ["April to June", "Anuradhapura in August, then hotter", "Hat, cotton, rehydration salts"],
          ["July to September", "Sticky with sudden rain", "Umbrella, sandals that dry"],
        ],
        "Night temperatures in January can fall to about 5°C."
      ),
      "Two things surprise our guests. The first is the **cold inside** hotels in January, because many have no heating. Ask for a room heater before you book. The second is **air pollution** from late October to January. People with asthma should carry an inhaler and an N95 mask, and consider February instead.",
      "Jackets are cheap in Delhi. If you own nothing warm, buy one on the first evening in Karol Bagh and leave space for it in the bag."
    ),
    { photo: img("uae/couple-lotus-temple-delhi", 1400, 1050, "Visitors at the Lotus Temple in New Delhi", "Smiling woman in a flowered dress and man in a cap and sunglasses in the gardens of the white Lotus Temple"), ...S("Delhi with children and with grandparents",
      "Three generations in one city need a plan with gaps in it. The secret is one big thing before lunch and one soft thing after.",
      h3("Children enjoy"),
      ol(
        "the National Rail Museum with its small train,",
        "the lawns at India Gate, with room to run,",
        "the dolls and puppets at Dilli Haat, and",
        "a rickshaw ride, which beats every museum."
      ),
      h3("Grandparents enjoy"),
      ol(
        "the Lotus Temple gardens, flat and peaceful,",
        "Gurdwara Bangla Sahib, with its pool and soft music,",
        "the Buddhist gallery in the National Museum, and",
        "a slow lunch in a restaurant with proper chairs."
      ),
      "Wheelchairs are available at several large monuments; ask at the ticket counter. Public toilets vary. The ones in malls, museums and hotels are the safest choice, and small coins and tissues help everywhere else.",
      "Write your phone number on the inside of each child's wrist with a pen. In a Delhi crowd, that is the best insurance money cannot buy.") },
    S("Is Delhi safe? Simple rules for visitors",
      "Millions of people visit Delhi and go home with nothing worse than sore feet. A few habits keep you among them.",
      ol(
        "Buy tours and tickets only at official counters or websites. \"Tourist offices\" around Connaught Place are often private shops.",
        "Do not accept drinks or sweets from new friends, even charming ones.",
        "Women should use a booked car after dark and sit in the back seat.",
        "Photograph your passport and visa, and leave the originals in the hotel safe when you go to the markets.",
        "Look both ways twice. Vehicles come from directions you do not expect, although we drive on the same side.",
        "Call **112** for police, fire or ambulance."
      ),
      "Drivers and guides sometimes suggest an \"emporium\". With us, you may say \"no shopping stops\" on the first morning, and that is the end of the subject."
    ),
    S("Delhi trip cost: three days for two people",
      table(
        ["Item", "Rupees", "LKR"],
        [
          ["Airport pickup and drop", "Ask for the fare to your hotel", "–"],
          ["Sedan, 3 days of 8 hours", "₹6,000", "LKR 21,460"],
          ["Hotel, 3 nights at about ₹4,000", "₹12,000", "LKR 42,910"],
          ["Food and tea", "about ₹5,000", "LKR 17,880"],
          ["Tickets, rickshaw, tips", "about ₹2,500", "LKR 8,940"],
          ["Total without flights and shopping", "about ₹25,500", "about LKR 91,190"],
        ],
        "Our estimate for a mid-range trip. Parking, tolls and GST for the car come on top."
      ),
      "A cheaper version with metro rides and a simple hotel can cost half. For the bigger picture, including longer routes, see [India tour packages and costs from Sri Lanka](" + L.cost + ")."
    ),
    S("Short trips from Delhi by car",
      ol(
        "**Agra, 230 km:** the Taj Mahal in a day or, better, with one night.",
        "**Mathura and Vrindavan, about 180 km:** temples of Krishna's childhood, on the way to Agra.",
        "**Haridwar and Rishikesh, about 240 km:** evening lamps on the Ganga and cleaner air.",
        "**Jaipur, 280 km:** palaces, block prints and jewellery.",
        "**Shimla, 350 km:** needs three days at least. Read the [Shimla and Manali guide](" + L.hills + ") first."
      ),
      "Leave the city before 6:30 am. An hour of sleep lost in the morning is two hours of traffic saved. Fares are on the route pages, for example [Delhi to Agra](/delhi-to-agra-cab-service) and [Delhi to Jaipur](/delhi-to-jaipur-cab)."
    ),
    S("Delhi in the evening: safe and easy ideas",
      "The city changes after sunset. The heat drops, the monuments are lit, and families come out for ice cream. With a car waiting nearby, you can enjoy it without worrying about the way back.",
      ol(
        "**India Gate** after seven, with the wide avenue glowing in both directions.",
        "**Dilli Haat** for dinner: choose a state, eat its food, then buy a small gift from the person who made it.",
        "**Connaught Place** for a walk under the white columns, bookshops and South Indian filter coffee.",
        "**Bangla Sahib** at night, when the golden dome is reflected in the pool and hymns float over the water.",
        "**A sound and light show** at one of the monuments. Ask your hotel for the current programme and language."
      ),
      "Plan one evening thing and not three. After ten hours of sightseeing, the best view in Delhi is often a clean pillow. If you need the car late, tell us beforehand, because night charges may apply."
    ),
    S("Delhi tour package or your own car?",
      "A **Delhi tour package** usually puts you on a coach that stops at six or seven sights in one day. It is cheap, and it is fine if you travel alone and only want photographs. The weak point is shopping: a coach will not wait while you choose a sari.",
      "With a private car the **Delhi tour** follows your list. A sedan with driver for 8 hours and 80 km costs **₹2,000, about LKR 7,150**, for the whole car. Two couples can share an Ertiga or an Innova. Put the forts and tombs in the cool morning, the markets in the afternoon, and leave the bags in the boot.",
      "If you have only one free day between two flights, tell us both flight numbers. We will say honestly how many places fit."
    ),
    S("Places to visit in Delhi near Buddhist sites and museums",
      "Many guests from Sri Lanka ask for a quieter side of the city. Three stops go well together on one morning:",
      ol("**The National Museum**, where relics from Piprahwa are kept. Opening days and gallery closures change, so check its website the day before.", "**The Ashokan pillar at Feroz Shah Kotla**, a stone column brought to Delhi in the 14th century. Its inscription is more than 2,200 years old.", "**Buddha Jayanti Park** on the green Ridge, a good place for a slow walk under trees."),
      "After lunch, continue with Humayun's Tomb or go shopping at **Sarojini Nagar Market**. A plan with one calm half-day and one busy half-day suits families with grandparents better than six monuments in a row.",
      "If you want to meet a monk or bring dana to a vihara in Delhi, telephone first and ask which hour is convenient. The driver can wait outside."
    ),
    S("Reserve your car for Delhi",
      "Tell us on [WhatsApp](" + WA + ") when you land, how many people and bags you have, and the places you want to see. If you only know that you \"want saris and the Red Fort\", that is a fine beginning.",
      "We answer with a suitable car and a written price. A 15% advance confirms it. Longer routes, group vehicles and payment questions are explained on our main page for [Sri Lankan travellers](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Is a Delhi tour possible with only one free day?", "Yes. Choose Humayun's Tomb, India Gate and one market, and keep the car for 8 hours so that you do not lose time finding taxis."),
    Q("What are the best places to visit in Delhi?", "Red Fort, Jama Masjid, Chandni Chowk, Humayun's Tomb, India Gate, Qutub Minar, Lotus Temple and Akshardham."),
    Q("How long is the flight from Colombo to Delhi?", "About three and a half hours without a stop. Flights with a connection usually need seven hours or more."),
    Q("Is there a time difference between Colombo and Delhi?", "No, both cities use UTC+5:30."),
    Q("Which day is Sarojini Nagar market closed?", "Monday. Weekday mornings after 11 am are the calmest time to shop."),
    Q("Is Chandni Chowk open on Sunday?", "Most shops are closed on Sunday. The street and the food stalls are still busy."),
    Q("Which monuments in Delhi are closed on Mondays?", "The Red Fort, the Lotus Temple, Akshardham and the National Museum are usually closed. Qutub Minar and Humayun's Tomb normally stay open."),
    Q("How much is a car with driver in Delhi for a day?", "₹2,000 (LKR 7,150) for a sedan for 8 hours and 80 km. Parking, tolls and GST are extra."),
    Q("Is Delhi safe for Sri Lankan women travelling together?", "Yes, with normal care. Use booked transport after dark, stay in a well-reviewed area and avoid offers from strangers near stations."),
    Q("What is the best month for a Delhi trip?", "February and early March. October and November are also pleasant, but the air can be polluted."),
    Q("Can I drink tap water in Delhi?", "No. Drink sealed bottled water or filtered water in good restaurants."),
    Q("Where can I exchange Sri Lankan rupees in Delhi?", "Few counters accept them. Bring US dollars or use a card at a bank machine, and keep the exchange receipt."),
    Q("Can we see Delhi during a long transit?", "Only with a valid Indian visa and at least eight hours between flights. India Gate, Humayun's Tomb and a quick lunch are realistic."),
    Q("Which area is best for a first stay in Delhi?", "Connaught Place for sightseeing, South Delhi for families and Aerocity for late flights."),
    Q("Is there a Buddhist temple in Delhi?", "Yes. The Ladakh Buddh Vihar near Kashmere Gate is easy to visit, and the National Museum has a Buddhist collection."),
    Q("How much should I bargain in Delhi markets?", "In street markets, start at about half and expect to finish at 60 to 70 percent. Do not bargain in fixed-price shops."),
    Q("Can the driver carry our shopping while we visit places?", "Yes, bags stay in the locked boot. Keep passports, cash and jewellery with you."),
  ],
}
