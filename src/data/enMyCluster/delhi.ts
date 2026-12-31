import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type MyPage } from "./shared"

// City packages: published Go India Cab rates (8 h/80 km). ₹22.40 per ringgit. Monument hours can change; the page says so.
// Keywords: Google Keyword Planner, Malaysia, December 2026.
export const delhi: MyPage = {
  slug: "delhi-trip-from-malaysia",
  navTitle: "Delhi trip from Malaysia",
  navNote: "KL to Delhi flight, airport pickup, weather, places to visit, food and shopping",
  metaTitle: "Delhi Trip from Malaysia 2027: City Cab, Weather, Food",
  metaDescription: "Delhi trip from Malaysia in 2027: KL flights, weather by month, halal food, sights by city cab, and taxi rates in ringgit for couples and groups.",
  h1: "Delhi Trip from Malaysia",
  h1Tagline: "Places to Visit by City Cab",
  h1Stacked: true,
  primaryKeyword: "delhi india",
  ctaHeading: "Book a car for your days in Delhi",
  intro: "A **Delhi trip from Malaysia** begins with the **KL to Delhi flight** and works well in two or three days. This guide covers airport pickup, **Delhi weather** month by month, the best **places to visit in Delhi**, halal food near Jama Masjid, shopping, hotel areas in **New Delhi** and the price of a car with driver in ringgit.",
  quick: {
    q: "How do I plan a Delhi trip from Malaysia?",
    a: "The direct flight from **Kuala Lumpur to Delhi takes about 5.5 to 6 hours**, and Delhi is **2.5 hours behind** Malaysia. Plan **two full days** for the city. A private car with driver for **8 hours and 80 km costs ₹2,000 (RM89) for a sedan**, ₹2,500 (RM112) for an Ertiga or ₹3,500 (RM156) for an Innova Crysta. The best weather is from **October to November and February to March**.",
  },
  hero: img("tour-group-india-gate-new-delhi", 1200, 900, "Visitors at India Gate, New Delhi", "Seven travellers standing together on a wide avenue with India Gate behind them in New Delhi"),
  sections: [
    S("KL to Delhi flight: what to expect",
      "Several airlines fly **Kuala Lumpur to Delhi** without a stop. Route websites list Malaysia Airlines, AirAsia X, Batik Air and Air India. Schedules change with the season, so look at the airline's own page before you fix hotels and cars.",
      table(
        ["Question", "Answer"],
        [
          ["Flight time", "about 5.5 to 6 hours"],
          ["Distance", "about 3,900 km"],
          ["Time difference", "Delhi is 2 hours 30 minutes behind Malaysia"],
          ["Airport", "Indira Gandhi International, code DEL"],
          ["Terminal", "Most international flights use Terminal 3; check your ticket"],
          ["From Penang, Johor or Borneo", "Usually with a change in KL or Singapore"],
        ]
      ),
      "Many flights leave KL in the evening and land at night. You gain two and a half hours, so 10 pm in Delhi feels like half past midnight. Do not plan anything after landing except a shower and a bed."
    ),
    S("Leaving Delhi for a few days? Taxi rates 2027 in ringgit",
      "Inside the city you book a taxi for eight hours. For Agra, Jaipur or Rishikesh the driver stays with you overnight, and this list applies.",
      fleetTable("my", [2, 4], "2027 rates per car with 250 km a day and ₹500 a day for the driver. RM1 is about ₹22.40. Tolls, parking, state tax and GST are extra."),
      "Friends travelling as six or seven should compare two sedans with one nine-seat van. The van costs less and nobody gets lost in Delhi traffic."
    ),
    { photo: img("four-guests-goindiacab-sign-delhi-airport", 946, 946, "Four guests with our sign at Delhi Airport", "Four smiling women with bags holding a GoIndiaCab sign shaped like a car in front of a glass airport building"), ...S("Delhi airport pickup without stress",
      "**Delhi airport** is modern, clean and very long. From the plane to immigration you may walk for fifteen minutes. Carry a jacket, because the halls are as cold as a shopping mall in KL.",
      ol(
        "Show passport and visa at the e-Visa or foreign passport counter.",
        "Pick up your luggage and walk through customs.",
        "Change a small amount of money or use an ATM inside.",
        "Connect to WiFi, or switch on your eSIM, and message us.",
        "Meet the driver at the agreed point and compare the car number with our message."
      ),
      "We follow your flight number, so a delay is no problem. If somebody else in the hall says he is your driver, ask him for **your name**. A real driver knows it.",
      "In the car, check the hotel address together. Delhi has many hotels with nearly the same name, and a phone number of the reception saves twenty minutes at midnight.",
      "Going directly to Agra or Jaipur in the morning? Sleep in **Aerocity**, the hotel area next to the airport, and see the city on your way back."
    ) },
    S("Delhi weather month by month",
      table(
        ["Month", "Typical day", "What it means for you"],
        [
          ["January", "7 to 20°C, fog", "Real winter clothes, late starts"],
          ["February, March", "12 to 30°C", "Sunny and green, one of the best times"],
          ["April", "21 to 37°C", "Hot at noon, fine in the morning"],
          ["May, June", "27 to 42°C", "Dry heat, much stronger than in Malaysia"],
          ["July to September", "26 to 35°C", "Humid with showers, feels like home"],
          ["October, November", "13 to 32°C", "Pleasant, but air quality drops in November"],
          ["December", "9 to 23°C", "Cold evenings, fog from the middle of the month"],
        ],
        "Typical values, not a forecast."
      ),
      "Malaysians often search **Delhi weather** only in the week of travel. Look earlier, because it decides your suitcase. A person who has never been cold underestimates 8 degrees on an open rickshaw.",
      "From late October to January the **air** can be bad. Children with asthma and older people should carry their medicine and good masks, and spend smoggy mornings indoors in a museum."
    ),
    S("Places to visit in Delhi: a shortlist with reasons",
      table(
        ["Place", "Time", "Why it is worth it", "Usually closed"],
        [
          ["Humayun's Tomb", "90 min", "The elder cousin of the Taj Mahal", "Open daily"],
          ["Jama Masjid", "45 min", "Vast courtyard, red stone, old city view", "Limited for visitors at prayer times"],
          ["Qutub Minar", "60 min", "A tower of 73 metres from the 13th century", "Open daily"],
          ["Red Fort", "90 min", "Seat of the Mughal emperors", "Monday"],
          ["Lotus Temple", "45 min", "Silence inside a white flower", "Monday"],
          ["India Gate", "30 min", "Evening lights, families, ice cream", "Always open"],
          ["Bangla Sahib", "60 min", "Golden domes, free community meal", "Always open"],
          ["Akshardham", "3 hours", "Huge modern temple with rich carving", "Monday"],
        ],
        "Hours and rest days can change. Check the official page of each place."
      ),
      "Four places a day are plenty. The distances on the map look short, but ten kilometres can take fifty minutes at 6 pm. Group the sights by area and let the driver choose the order."
    ),
    S("Two days in Delhi, hour by hour",
      h3("Day one: the Mughal city"),
      ol(
        "**8.30 am:** Humayun's Tomb, while the garden is still cool.",
        "**10.30 am:** Nizamuddin area, or coffee and rest.",
        "**12 pm:** old Delhi, Jama Masjid and lunch in the lanes.",
        "**2.30 pm:** cycle rickshaw through **Chandni Chowk** and the spice market.",
        "**4.30 pm:** back to the hotel. Evening free."
      ),
      h3("Day two: wide roads and quiet places"),
      ol(
        "**9 am:** Qutub Minar.",
        "**11 am:** Lotus Temple.",
        "**1 pm:** lunch in Hauz Khas or Khan Market.",
        "**3 pm:** Bangla Sahib gurdwara, shopping at Janpath.",
        "**6 pm:** India Gate with the evening lights."
      ),
      "If one of these days is a Monday, exchange the Lotus Temple for a museum or a market. If it is a Friday, plan old Delhi around the noon prayer.",
      "With a third day, do not add more of Delhi. Drive to Agra and see the [Taj Mahal](/en-my/taj-mahal-tour-from-malaysia)."
    ),
    { photo: img("friends-fountain-humayuns-tomb-delhi", 1400, 788, "Friends at the fountain of Humayun's Tomb", "Six friends in summer clothes beside a pool with the red and white Humayun's Tomb in Delhi behind them"), ...S("Humayun's Tomb: where the Taj Mahal began",
      "In the 1560s, a widow named **Bega Begum** ordered a tomb for her husband, the emperor Humayun. The architect came from Persia and brought an idea that India had not seen at this size: a high dome on a platform in the middle of a garden cut by water.",
      "Seventy years later, the Taj Mahal used the same idea in white. So if you see this tomb first, you will understand Agra much better.",
      "The stone is red with lines of white marble. Climb the steep steps to the terrace and walk once around the building. More than a hundred members of the Mughal family are buried here, and the simple graves outside are as touching as the big hall.",
      "Mornings are calm, with green parrots in the trees and gardeners at work. The museum near the entrance explains the restoration and is a cool place in summer.",
      "From here, the dargah of **Nizamuddin Auliya** is only a few minutes away."
    ) },
    S("Jama Masjid, Nizamuddin and prayers in Delhi",
      "**Jama Masjid Delhi** was built by Shah Jahan, the same emperor who gave the world the Taj Mahal. Its courtyard can hold about 25,000 people. Visitors who come to pray enter freely, while tourists may have to pay for cameras and wait during prayer times.",
      ol(
        "Wear long clothes. Women should bring a scarf, although robes are lent at the gate.",
        "Carry your shoes in a bag instead of leaving them outside.",
        "On hot days, walk on the carpets, because the stone burns.",
        "For the noon prayer on Friday, come an hour early."
      ),
      "The dargah of **Nizamuddin Auliya** is reached through a narrow, busy lane with flower sellers. On Thursday evenings you can often hear **qawwali** in the courtyard. Sit on the side, listen, and give a little if the music moved you.",
      "Both areas are crowded. Leave jewellery at the hotel, keep the phone in a front pocket and hold children by the hand. If you wish to continue to **Ajmer Sharif**, the route is explained in our [Golden Triangle guide](/en-my/golden-triangle-tour-from-malaysia)."
    ),
    { photo: img("friends-cycle-rickshaw-old-delhi", 960, 640, "Friends on a cycle rickshaw in the old city", "Women laughing on and around a cycle rickshaw in a busy street with pedestrians and a white van"), ...S("Chandni Chowk: thirty minutes by rickshaw",
      "The lanes of **Chandni Chowk** are too narrow for cars, so your driver stops outside, and you change to a cycle rickshaw. Agree on the price for the whole group and the whole tour before you sit down.",
      "What passes by is a film: wires like spider webs, silver shops, boys with trays of tea, a goat on a balcony. **Khari Baoli** is the spice market, where the chilli in the air makes everybody sneeze. **Kinari Bazaar** glitters with ribbons and beads for tailors.",
      "Hold your bag on your lap and keep arms inside. If traffic stops, relax, because that is the moment to look up at the old wooden balconies.",
      "Hungry? Taste a fresh **jalebi** or a stuffed paratha from a busy stall. Choose food that comes straight from the hot pan, and skip cut fruit and water in open glasses.",
      "Most of the bazaar is closed on Sunday, although a street market takes its place. Late morning on a working day is the best time."
    ) },
    { photo: img("couple-lotus-temple-new-delhi", 1400, 1050, "In front of the Lotus Temple", "Smiling couple in sunglasses on a green lawn with the white petals of the Lotus Temple in Delhi behind them"), ...S("Lotus Temple and Bangla Sahib: two calm hours",
      "The **Lotus Temple** belongs to the Bahai faith and is open to everyone. Twenty-seven white marble petals form the roof. Inside there are no statues, no speeches and no photos, only silence. After two days of traffic, that silence is a gift.",
      "Shoes go into a bag, and volunteers guide you in groups. The line can look long, but it moves. The garden has little shade, so wear a hat.",
      "**Gurdwara Bangla Sahib** is the other face of peace. The golden domes of this Sikh temple reflect in a large pool, music plays all day, and in the kitchen hundreds of volunteers cook for whoever is hungry. The meal, called langar, is vegetarian and free. You sit on the floor next to strangers and eat the same dal.",
      "Cover your head at the gurdwara. Scarves are available at the entrance. If you want to help, ask to roll chapati for ten minutes. Children remember this longer than any monument."
    ) },
    S("Halal food in Delhi for Malaysian taste",
      "Finding **halal food in Delhi** is easy if you know the areas.",
      table(
        ["Area", "Known for", "Good to know"],
        [
          ["Lanes beside Jama Masjid", "Nihari, kebabs, korma", "Best at night, very busy"],
          ["Nizamuddin", "Biryani, kebab rolls", "Small places, quick service"],
          ["Zakir Nagar and Jamia area", "Barbecue and sweets", "Local crowd, open late"],
          ["Connaught Place", "Everything from pizza to thali", "Ask about halal meat"],
        ]
      ),
      "Restaurants run by Muslim families usually serve halal meat even without a certificate on the wall. Just ask. In hotels, the kitchen can tell you where the chicken comes from.",
      "Missing rice? North India eats more bread than rice, but every menu has **jeera rice** and biryani. Missing sambal? Ask for green chilli and chutney. Bring your own sachets if grandpa insists.",
      "During **Ramadan**, the streets near Jama Masjid come alive after sunset. In 2027 the fasting month runs from about 8 February to 9 March."
    ),
    S("Shopping in Delhi: from Sarojini Nagar to Dilli Haat",
      ol(
        "**Sarojini Nagar Market:** famous for cheap export clothes. Bring patience, cash and strong elbows. Closed on Monday.",
        "**Janpath:** bags, scarves and silver-coloured jewellery in the middle of the city.",
        "**Dilli Haat:** craft stalls from all parts of India with a small entry fee and clean toilets.",
        "**Chandni Chowk:** fabric, saris and spices.",
        "**Khan Market:** bookshops, tea and quiet cafes, with fixed prices.",
        "**Karol Bagh:** shoes, luggage and mobile accessories."
      ),
      "**Sarojini Nagar** is a real treasure for Malaysian students. Check seams and zips, because there is no exchange. A T-shirt can cost less than a plate of nasi lemak.",
      "For textiles, touch before you talk. Good cotton feels cool, and polyester feels warm. For spices, buy sealed packs with a date and put them in the checked bag.",
      "We never take you to a shop for commission. If you want time for shopping, tell the driver, and he waits at the nearest legal parking place."
    ),
    S("City car: packages for sightseeing",
      table(
        ["Car", "8 hours, 80 km", "In ringgit"],
        [
          ["Sedan, up to 4", "₹2,000", "RM89"],
          ["Ertiga, up to 6", "₹2,500", "RM112"],
          ["Innova Crysta, 6 to 7", "₹3,500", "RM156"],
        ],
        "Published Delhi city packages. Parking, extra kilometres and taxes are shown separately."
      ),
      "One car for the whole day means your bags, umbrellas and shopping stay in one place, and you do not explain your hotel six times. For a family of five, it often costs about the same as many short rides.",
      "The **metro** is excellent for one or two people with light bags. It is clean, cheap and avoids traffic, but it is packed between 8 and 10 am and between 5 and 8 pm. The first coach is reserved for women.",
      "Other packages are listed on the [cab service in Delhi](/cab-service-in-delhi) page."
    ),
    S("Where to stay in New Delhi",
      ol(
        "**Aerocity:** beside the airport, modern, perfect for one night after a late flight.",
        "**Connaught Place and Janpath:** central, near India Gate, higher prices.",
        "**South Delhi:** green and quieter, close to Qutub Minar and the Lotus Temple.",
        "**Karol Bagh:** many family hotels and shops, busy streets.",
        "**Near Jama Masjid or Nizamuddin:** good for prayers and food, simple rooms, narrow roads."
      ),
      "Ask for a room away from the street and check that a lift exists. Delhi hotels ask every foreign guest for a passport and visa copy at check-in, which is required by law.",
      "In winter, ask whether the room has a **heater**. In summer, ask about power backup for the air conditioner. These two questions separate good nights from bad ones."
    ),
    S("Is Delhi safe for Malaysian visitors?",
      "Most visits are free of problems, but Delhi asks for more attention than Putrajaya. Petty theft, pushy sellers and invented stories are the usual troubles.",
      ol(
        "Use a car that you booked, not one offered in the street.",
        "Women who travel alone should avoid empty places after dark and share their live location with a friend.",
        "If a man says that your hotel has burned down or your booking is cancelled, call the hotel yourself.",
        "Real tourist offices do not wait for you at the railway station.",
        "Keep a photo of your passport in your email.",
        "Emergency number in India: **112**. Malaysian High Commission after hours: **+91 85955 50594**."
      ),
      "Traffic is the bigger risk. Cars come from both sides and do not stop at every zebra crossing. Cross together with local people, in one steady line, and hold children's hands."
    ),
    S("Money, SIM card and power plugs",
      "One ringgit is worth about ₹22 at the end of December 2026. A quick trick: remove the last two zeros of a rupee price and multiply by four and a half. ₹1,000 is about RM45.",
      table(
        ["Topic", "What works"],
        [
          ["Cash", "ATMs in malls and banks; keep notes of ₹100 and ₹200"],
          ["Cards", "Hotels, malls and bigger restaurants"],
          ["Phone payment", "Indian apps need a local setup, so do not rely on them"],
          ["Internet", "eSIM bought at home, or a local SIM with passport and visa"],
          ["Plugs", "Types C, D and M. The three square pins from Malaysia do not fit, so bring an adapter"],
        ]
      ),
      "Small shops often have no change for ₹500. Break large notes at a petrol station or supermarket. Count the money slowly in front of the seller, and nobody will be offended."
    ),
    S("One-day trips and longer routes from Delhi",
      ol(
        "**Agra, one day or one night:** the most popular choice from Delhi.",
        "**Agra and Jaipur, four to six days:** the [Golden Triangle from Malaysia](/en-my/golden-triangle-tour-from-malaysia).",
        "**Rishikesh and Haridwar, two to three days:** the first hills and the Ganga, part of our [yatra guide](/en-my/varanasi-ayodhya-tour-from-malaysia).",
        "**Shimla and Manali, six days:** [mountain air and winter snow](/en-my/manali-shimla-tour-from-malaysia).",
        "**Amritsar, two to three days:** the Golden Temple, about 454 km away. See the [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service)."
      ),
      "Plan the long road first and the city second. It is better to end the holiday in Delhi, because a delay on a highway cannot make you miss a flight if you already sleep near the airport."
    ),
    S("Delhi with children: what works and what does not",
      "Children do not count monuments. They remember squirrels, ice cream and the monkey on the wall.",
      ol(
        "**National Rail Museum:** old engines and a small train ride. Normally closed on Monday.",
        "**India Gate lawns:** space to run in the evening, with balloon sellers and snacks.",
        "**Humayun's Tomb garden:** grass, water channels and green parrots.",
        "**Dilli Haat:** crafts, music and clean toilets in one place.",
        "**A short metro ride:** clean, cool and exciting for five stations."
      ),
      "What does not work: three tombs in a row, long lines at noon, and markets on a Saturday evening. Plan one big sight in the morning, a long lunch, a rest at the hotel and one small thing later.",
      "Bring wet tissues, a hat and a card with your phone number for each child's pocket. Diapers and baby milk are easy to buy in malls and pharmacies, but bring the brand that your baby knows for the first days."
    ),
    S("Delhi stopover: what to do in eight hours",
      "Some travellers from Malaysia only change planes here. With eight hours or more between flights and a valid visa, you can see a piece of the city.",
      ol(
        "Allow two hours to leave the airport and be back three hours before departure.",
        "That leaves about three hours: Qutub Minar and one good meal, or Humayun's Tomb and a drive past India Gate.",
        "Avoid 8 to 10 am and 5 to 8 pm, when roads are full.",
        "Ask your airline whether the bags are checked through."
      ),
      "The car waits with your hand luggage, and the driver watches the clock with you. If the first flight lands late, skip the tour and drink a coffee. The city has been there for a thousand years, and it will wait."
    ),
    S("Delhi travel tips: what two days teach you",
      "On the first morning everything is too much. On the second evening you notice that the chaos has rules. Drivers use the horn like we use a turn signal. A head that moves from side to side means yes, or perhaps, or \"I understand\". A price is a question and not an answer.",
      "Say **\"namaste\"** or \"salaam\", learn \"bas\" for enough, and accept the tea when somebody offers it. People ask where you are from. The answer \"Malaysia\" often brings a smile, and sometimes a story about a cousin in Klang.",
      "Leave one hour empty each day. Sit in Lodhi Garden, watch the families and drink something cold. That hour is when a city stops being a list."
    ),
    S("Things to do in Delhi, and when a Delhi tour package helps",
      "The best **things to do in Delhi** are not all monuments. Eat breakfast in an old lane, watch the fountain at Humayun's Tomb, share a free meal at Gurdwara Bangla Sahib, bargain at Dilli Haat and see India Gate with the lights on.",
      "A **Delhi tour package** from Malaysia often combines the city with Agra and Jaipur. Choose one if you want a Malaysian tour leader and set meals. If you travel as a couple or a family, a car for 8 hours and 80 km at **₹2,000, about RM89**, lets you follow your own list."
    ),
    S("Delhi, India in two days: a budget in ringgit",
      "For two travellers, the ground cost of a short stay in **Delhi, India** can be planned quite well. The car price is ours. The other lines are rough planning figures, so check them before you travel.",
      table(["Item","For two people","Note"], [["Car with driver, 2 city days","₹4,000 (about RM179)","Sedan, 8 hours and 80 km each day"],["Meals","₹3,000 to ₹6,000","Simple restaurants to mid-range"],["Monument tickets","₹3,000 to ₹4,500","Depends on the sights you choose"],["Rickshaw, tips, water","₹1,000 to ₹1,500","Carry small notes"]], "Hotel, flight, parking and extra kilometres are not included."),
      "The largest difference is always the hotel. A clean room near a metro station can be half the price of a similar room beside Connaught Place."
    ),
    S("Delhi weather: what to wear in each season",
      "People from Malaysia know heat, but not dry heat and not a cold morning at 7 degrees. **Delhi weather** changes more in one year than the weather in KL does in ten.",
      ol("**December to early February:** a warm jacket, closed shoes, socks and a scarf. Hotel rooms may be cool.", "**Late February to March:** a light sweater in the morning, a T-shirt at noon.", "**April to June:** loose cotton, a hat, sunglasses and plenty of water. Visit early, rest after lunch.", "**July to September:** quick-drying clothes, sandals and a small umbrella.", "**October and November:** normal light clothes, plus a mask for days with poor air."),
      "In mosques, temples and gurdwaras, cover your shoulders and knees. A tudung or a scarf solves the question of covered hair in a gurdwara, where men need a head cover too."
    ),
    S("Delhi trip with a group of friends",
      "For six people, two sedans sound practical until one of them gets lost in Old Delhi. An Ertiga or an Innova Crysta with little luggage, or a Tempo Traveller, keeps the group together.",
      "Agree on three fixed points each day: a start time, a lunch place and the last stop. Everything between them can stay open. If half of the group wants the market and the other half wants a museum, the car can drop both and meet everyone at one gate.",
      "A note about photos: the driver is happy to take a group picture, but he cannot leave the car where parking is forbidden. Ask a guard or another visitor at busy monuments."
    ),
    S("Delhi, India for food lovers: one tasty afternoon",
      "Start with kebab near Jama Masjid, share a plate instead of ordering for everyone, and leave space for the next stop. Continue with hot jalebi in Chandni Chowk, then sit down for masala tea away from the crowd. Eat where many families eat and where food is cooked in front of you. Ask before you order whether a kitchen is halal, because a Muslim name on the sign is not proof."
    ),
    S("Delhi trip checklist before you leave KL",
      ol(
        "Visa granted and printed? The [India visa guide for Malaysians](/en-my/india-visa-for-malaysians) has fees and steps.",
        "e-Arrival Card sent within three days before landing?",
        "Hotel address and driver's number saved offline?",
        "Jacket in the hand luggage between November and February?",
        "Medicine, adapter and a few ringgit for the way home?"
      ),
      "Rates for other cars and routes are on our main page for a [private car with driver from Malaysia](" + HUB + "). To reserve a pickup, send your flight number and hotel on [WhatsApp](" + WA + ")."
    ),
  ],
  faqs: [
    Q("Is a Delhi tour package better than a private car?", "A package suits people who want hotel, meals and guide in one bill. A private car is better if you want to choose the sights and leave when you like."),
    Q("What can I do in Delhi, India in two days?", "See Old Delhi, Humayun's Tomb and India Gate on day one. Visit Qutub Minar, the Lotus Temple and a market on day two."),
    Q("How long is the flight from Kuala Lumpur to Delhi?", "A direct flight takes about 5.5 to 6 hours. With a stop, plan nine hours or more."),
    Q("What is the time difference between Malaysia and Delhi?", "Delhi is 2 hours 30 minutes behind Malaysia."),
    Q("How many days are enough for Delhi?", "Two full days cover the main sights. Add a third day for Agra."),
    Q("What are the best places to visit in Delhi for a first trip?", "Humayun's Tomb, Jama Masjid, Chandni Chowk, Qutub Minar, the Lotus Temple and India Gate."),
    Q("What is the weather in Delhi in December?", "About 9 to 23 degrees, with cold evenings and possible fog. Bring a warm jacket."),
    Q("Is halal food available in Delhi?", "Yes. Look around Jama Masjid, Nizamuddin and Zakir Nagar, and ask about the meat elsewhere."),
    Q("How much does a car with driver cost for one day in Delhi?", "₹2,000 for a sedan, about RM89, for 8 hours and 80 km. Parking, extra kilometres and taxes are separate."),
    Q("Which terminal do flights from KL use in Delhi?", "Most international flights use Terminal 3. Confirm the terminal on your ticket before you travel."),
    Q("Is Delhi safe for a solo female traveller from Malaysia?", "With care, yes. Use a booked car, avoid lonely places at night and share your location with someone you trust."),
    Q("Can we pray at Jama Masjid?", "Yes. Worshippers are welcome. Come early on Friday and dress modestly."),
    Q("Is Sarojini Nagar Market open every day?", "It is normally closed on Monday. Other days it is busiest in the afternoon."),
    Q("Can I use my Malaysian plug in India?", "Not directly. India uses types C, D and M, so bring an adapter."),
    Q("Should I tip the driver in Delhi?", "It is a friendly gesture and not a duty. Give what you feel is fair for good service."),
    Q("Can you pick us up from Delhi Airport at 2 am?", "Yes. We work around the clock and follow your flight number."),
    Q("Can we go from Delhi Airport straight to Agra?", "Yes, about 3.5 to 4.5 hours. After a night flight, we advise some rest before the drive."),
  ],
}
