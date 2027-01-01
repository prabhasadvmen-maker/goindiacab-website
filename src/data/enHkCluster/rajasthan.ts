import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, hkd, img, type HkPage } from "./shared"

// Checked 1 January 2027. Plans = day rate x days (sedan 3,250, Ertiga 4,000, Crysta 4,500). One-way and round-trip fares: src/data/delhi{Udaipur,Jodhpur,Jaisalmer,Pushkar}Doc.ts.
// Jaipur fees for foreign visitors from 1 January 2026 (Amber 1,000; Hawa Mahal, Jantar Mantar, Nahargarh, Albert Hall 600): press report of 29 December 2025. Some sites show older prices.
// Keyword Planner, Hong Kong, a month. 100 to 1k: rajasthan, jaipur, udaipur, udaipur india, jodhpur, jodhpur india, jaisalmer, hawa mahal, blue city india.
// 10 to 100: rajasthan india, rajasthan tour, rajasthan tour package, rajasthan itinerary, rajasthan weather, jaipur india, jaipur things to do, jaipur hotels, delhi to jaipur, pink city india, city palace jaipur, rambagh palace, palace hotel india, udaipur hotels, taj lake palace, mehrangarh fort,
// jaisalmer fort, jaisalmer desert camp, thar desert, india desert, pushkar, pushkar camel fair, bikaner, ranthambore national park, tiger safari india, palace on wheels, luxury train india, jaipur literature festival.
export const rajasthan: HkPage = {
  slug: "rajasthan-trip-by-cab",
  navTitle: "Rajasthan trip by private cab",
  navNote: "Jaipur, Udaipur, Jodhpur and Jaisalmer in 4, 8 or 11 days, with cab fares in HK$",
  metaTitle: "Rajasthan Tour by Cab: Jaipur, Udaipur & Jodhpur in HK$",
  metaDescription: "Rajasthan tour from Hong Kong by private cab: 4, 8 and 11-day itinerary with Jaipur, Udaipur, Jodhpur and Jaisalmer, HK$ fares, desert camp and weather.",
  h1: "Rajasthan Trip by Private Cab",
  h1Tagline: "Jaipur, Udaipur and Jodhpur with driver",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "rajasthan tour",
  ctaHeading: "Plan your Rajasthan trip by cab",
  intro: "**Rajasthan** is the India of forts, palaces, camels and coloured cities. Jaipur, the first stop, is five to six hours from Delhi, and the best way to see it is with one **private cab** and one driver from the first day to the last. Here are three routes for travellers from Hong Kong, of **4, 8 and 11 days**, with the fare for every cab and the truth about distances, desert camps and weather.",
  quick: {
    q: "How much does a Rajasthan trip by cab cost?",
    a: `A private sedan with driver costs **${fare(13000)} for 4 days** (Jaipur and Pushkar), **${fare(26000)} for 8 days** (Jaipur, Jodhpur, Udaipur) and **${fare(35750)} for 11 days** with Jaisalmer. This is the price of the whole cab from Delhi. The best months are **October to March**.`,
  },
  hero: img("/tour-photos/jodhpur-mehrangarh-and-umaid-bhawan-at-dusk.jpg", 1161, 775, "Jodhpur in the evening", "Lit fort on a high rock above a white marble monument in Jodhpur at dusk"),
  sections: [
    S("Rajasthan tour by cab: fares for 4, 8 and 11 days",
      table(
        ["Route from Delhi", "Days", "Sedan", "Ertiga", "Innova Crysta"],
        [
          ["Jaipur and Pushkar", "4", fare(13000), fare(16000), fare(18000)],
          ["Jaipur, Jodhpur, Udaipur", "8", fare(26000), fare(32000), fare(36000)],
          ["The same with Jaisalmer", "11", fare(35750), fare(44000), fare(49500)],
        ],
        "Whole vehicle, with driver, fuel, driver allowance and an average of 250 km a day. Tolls, parking, state tax and GST are extra."
      ),
      `Four friends in a Crysta for eight days pay about ${hkd(9000)} each. For comparison, one night in a good Hong Kong hotel can cost the same.`,
      "The kilometres are counted as an average over the trip. A long drive on one day is balanced by a quiet city day on the next. You do not have to worry about one day of 330 km."
    ),
    {
      ...S("4-day Rajasthan itinerary: Jaipur and Pushkar",
        "A good choice when you have one week in India and also want to see Delhi.",
        table(
          ["Day", "Route", "Highlights", "Night"],
          [
            ["1", "Delhi to Jaipur, 280 km", "Neemrana on the way, evening bazaar", "Jaipur"],
            ["2", "Jaipur", "Amber Fort, City Palace, Hawa Mahal", "Jaipur"],
            ["3", "Jaipur to Pushkar, 150 km", "Holy lake, desert edge, sunset", "Pushkar"],
            ["4", "Pushkar to Delhi, about 400 km", "Breakfast at the lake, highway", "Delhi"],
          ]
        ),
        "Day 4 is long, about seven to eight hours with breaks. If this is too much, sleep in Jaipur for three nights and see Pushkar as a day trip, or add a fifth day.",
        "**Want the Taj Mahal too?** Drive Delhi, Agra, Jaipur and back to Delhi in the same four days, and keep Pushkar for next time. That plan is on our [Taj Mahal tour by cab](" + L.taj + ") page."
      ),
      photo: img("/tour-photos/pushkar-decorated-camel-and-guest.jpg", 1100, 800, "A decorated camel near Pushkar", "Man in sunglasses and a white shirt next to a camel with colourful decoration in Pushkar"),
    },
    S("8-day Rajasthan itinerary: Jaipur, Jodhpur and Udaipur",
      "This is our favourite **Rajasthan itinerary** for Hong Kong visitors. It has three great cities, no day is boring, and there is time to rest.",
      table(
        ["Day", "Route", "Highlights"],
        [
          ["1", "Delhi to Jaipur", "Arrive for tea, walk in the pink city"],
          ["2", "Jaipur", "Amber Fort early, City Palace, block printing"],
          ["3", "Jaipur to Jodhpur, 340 km", "Long drive, evening near the clock tower"],
          ["4", "Jodhpur", "Mehrangarh Fort, blue lanes, spice market"],
          ["5", "Jodhpur to Udaipur, 250 km", "Marble temple of Ranakpur on the way"],
          ["6", "Udaipur", "City Palace, boat on Lake Pichola"],
          ["7", "Udaipur to Ajmer or Pushkar, 280 km", "Chittorgarh Fort if you start early"],
          ["8", "Back to Delhi, 400 km", "Arrive in the evening"],
        ]
      ),
      "**A smart change:** finish in Udaipur and fly to Delhi or Mumbai. You save two long days on the road. Ask us for the fare of this one-way version, because the empty cab must still go home.",
      "If you have only six days, leave out Jodhpur or Udaipur. Three cities in six days means that you mostly see the back of the driver's seat."
    ),
    {
      ...S("11-day Rajasthan trip with Jaisalmer and the desert",
        table(
          ["Day", "Route", "Highlights"],
          [
            ["1", "Delhi to Mandawa, 260 km", "Painted merchant houses"],
            ["2", "Mandawa to Bikaner, 190 km", "Junagarh Fort, sweets and snacks"],
            ["3", "Bikaner to Jaisalmer, 330 km", "Straight desert road"],
            ["4", "Jaisalmer", "Living fort, carved houses, lake"],
            ["5", "Sam dunes, 45 km", "Camel ride, sunset, night in a tent"],
            ["6", "Dunes to Jodhpur, 320 km", "Blue city in the evening"],
            ["7", "Jodhpur", "Mehrangarh Fort"],
            ["8", "Jodhpur to Udaipur", "Ranakpur temple"],
            ["9", "Udaipur", "Lake and palace"],
            ["10", "Udaipur to Jaipur, 400 km", "Long day, early start"],
            ["11", "Jaipur to Delhi", "Amber Fort in the morning, evening in Delhi"],
          ]
        ),
        "Eleven days is the shortest time for the whole circle. With thirteen or fourteen, you can give Jaipur a full day and sleep two nights in the desert region.",
        "Jaisalmer is far: 754 km from Delhi on the direct road. Some travellers fly one way in the winter season and meet the cab there. Ask us for a split plan before you buy the ticket."
      ),
      photo: img("/tour-photos/jaisalmer-sandstone-rooftops-and-guests.jpg", 1230, 820, "Rooftops of Jaisalmer", "Two visitors on a terrace among the yellow sandstone houses of Jaisalmer"),
    },
    S("Jaipur India: things to do in the pink city",
      "**Jaipur** was painted pink in 1876 to welcome a British prince, and the old town has kept the colour. It is the easiest city in Rajasthan for a first visit.",
      table(
        ["Sight", "Foreign ticket", "Tip"],
        [
          ["Amber Fort", fare(1000), "Be there at 8 am"],
          ["Hawa Mahal", fare(600), "Best photo is from the café across the road"],
          ["Jantar Mantar", fare(600), "Giant sun clocks, go when the sun shines"],
          ["Nahargarh Fort", fare(600), "Sunset over the whole city"],
          ["Albert Hall Museum", fare(600), "Beautiful from outside at night"],
          ["City Palace", "Ask at the gate", "Museum, royal family still lives here"],
        ],
        "State monument prices reported from 1 January 2026. Some websites still show the old, lower prices. Check at the gate."
      ),
      "**Things to do in Jaipur besides forts:** learn block printing in Bagru, taste onion kachori for breakfast, look for blue pottery, and drink lassi from a clay cup.",
      "At Amber Fort you can go up on foot, by jeep or by cab to the upper car park. We suggest not to ride the elephants. The climb on hot stone is hard for them."
    ),
    S("Jodhpur India: the blue city and Mehrangarh Fort",
      "People search for the **blue city of India**, and this is it. Around the foot of a huge rock, hundreds of houses are painted in light blue. The colour was once a sign of Brahmin homes, and it keeps rooms cool.",
      "**Mehrangarh Fort** stands on the rock, about 120 metres above the streets. Take the audio guide. It is one of the best in Asia, and a former prince tells part of the story. Plan two and a half hours, and do not miss the cannon terrace with the view down on the blue roofs.",
      ol(
        "**Jaswant Thada:** white marble monument with a small lake, five minutes from the fort.",
        "**Navchokiya:** the quiet blue lanes. Go on foot with a local guide.",
        "**Clock tower market:** spices, bangles and the famous omelette men.",
        "**Toorji stepwell:** old stone steps down to the water, cafés around it.",
        "**Bishnoi villages:** people who have protected deer and trees for five hundred years."
      ),
      "The cab cannot enter the old lanes. It drops you at the clock tower or at the fort, and a small three-wheeler does the rest."
    ),
    {
      ...S("Udaipur India: lakes, palaces and slow evenings",
        "After the dust of the desert, **Udaipur** feels like another country. It has water, hills and white palaces. Many travellers call it the most beautiful city in India.",
        table(
          ["Time", "What to do"],
          [
            ["Morning", "City Palace, before the groups arrive"],
            ["Late morning", "Jagdish Temple and the lanes around it"],
            ["Afternoon", "Rest, or the garden of the royal ladies"],
            ["Before sunset", "Boat on Lake Pichola"],
            ["Evening", "Folk dance at Bagore Ki Haveli, dinner on a roof"],
          ]
        ),
        "The white building in the middle of the lake is the **Taj Lake Palace**, a luxury hotel. Normally only its guests may visit. But from a roof on the other side, you get the view for the price of a dinner.",
        "**Day trips by cab:** Kumbhalgarh Fort with its very long wall, or the temples of Eklingji and Nagda. Each takes half a day to a full day. From Delhi straight to Udaipur is 729 km, so we do not advise doing it in one day. Fares for that route are on [Delhi to Udaipur cab](/delhi-to-udaipur-cab-service)."
      ),
      photo: img("/tour-photos/udaipur-lakeside-palace-pool-and-domes.jpg", 1100, 800, "A palace hotel beside the lake in Udaipur", "Palace hotel with domes, pink flowers and a long pool next to a lake in Udaipur"),
    },
    S("Jaisalmer Fort and a desert camp in the Thar Desert",
      "**Jaisalmer Fort** is not a museum. People live inside the walls, with shops, temples and laundry on the roofs. In the evening the yellow stone shines like honey, which is why it is called the golden city.",
      h3("Jaisalmer desert camp: what you really get"),
      "Most camps stand near the **Sam dunes**, about 45 km from the city. A normal evening has tea, a camel ride, sunset, folk music and dinner around a fire.",
      table(
        ["Type of camp", "Good", "Less good"],
        [
          ["Simple tent at Sam", "Low price, lively music", "Loud, close to other camps"],
          ["Comfort tent with bathroom", "Warm water, good bed", "Costs like a city hotel"],
          ["Small camp near Khuri", "Quiet, more stars", "Fewer services"],
        ]
      ),
      "The **Thar Desert** is not the Sahara. There are bushes, villages and wind turbines, and the large dunes are only in some places. Go for the sky and the silence, and you will be happy.",
      "Winter nights fall to 5°C or less. Bring the jacket that you wore on the plane. From April to August, most camps close or are too hot."
    ),
    S("Pushkar, the holy lake and the camel fair",
      "**Pushkar** is a small town around a lake, with one of the very few temples for Brahma in the world. It is also a place for travellers who want cafés, music and cheap silver.",
      ol(
        "Walk around the lake at sunrise. Take off your shoes near the steps.",
        "No photos of people who are bathing.",
        "If a man gives you a flower and wants to say a prayer with you, he will ask for a donation. A small sum is enough, or say no before it starts.",
        "Meat, eggs and alcohol are not sold in the town.",
        "For sunset, climb up to Savitri Temple or take the cable car."
      ),
      "The **Pushkar Camel Fair** happens once a year around the full moon of the month Kartik, in **November**. In 2027 that full moon is close to 14 November. Official dates come from the Rajasthan tourism office, so check them before you book. Hotels cost several times more in that week, and the cab should be booked at least two months ahead."
    ),
    S("Ranthambore National Park: a tiger safari in India",
      "**Ranthambore** is the best-known place for a **tiger safari** near Delhi. It fits between Agra and Jaipur, or as an extra two days at the end.",
      table(
        ["Question", "Answer"],
        [
          ["When is the park open?", "October to June for the main zones"],
          ["How do I enter?", "Only in an official jeep or open truck, not in your cab"],
          ["How long is one safari?", "About three to three and a half hours"],
          ["Will I see a tiger?", "Maybe. Book two safaris for a better chance"],
          ["When should I book?", "As early as you can, with the passport details"],
        ]
      ),
      "Wear brown or green, bring a scarf for the dust, and a warm layer from November to February, because the jeep is open and the morning is icy. The cab takes you to the hotel, and the jeep picks you up there.",
      `One more day with the sedan is ${fare(3250)}. The full route is on [Golden Triangle with Ranthambore](/golden-triangle-with-ranthambore-cab).`
    ),
    S("Rajasthan weather month by month",
      table(
        ["Months", "Day and night", "Our view"],
        [
          ["October", "35°C and 20°C", "Season starts, hills still green"],
          ["November", "30°C and 14°C", "Excellent, camel fair"],
          ["December and January", "23°C and 7°C", "Sunny days, cold nights, high prices"],
          ["February", "26°C and 11°C", "Perfect for Lunar New Year"],
          ["March", "32°C and 17°C", "Good, Holi on 22 March 2027"],
          ["April to June", "38 to 45°C", "Only for people who love heat"],
          ["July to September", "33°C and 25°C", "Some rain, green, half the price"],
        ],
        "Typical values for the region. Jaisalmer is hotter by day and colder by night."
      ),
      "Hong Kong people often forget the **dry air**. Take lip balm, hand cream and eye drops. At 23°C and bright sun you feel fine in a T-shirt, and after sunset you need a down jacket.",
      "If you can only come in August, choose Udaipur. The lakes are full, and the hills around it are green."
    ),
    S("Road times in Rajasthan: the honest table",
      table(
        ["Drive", "Distance", "Time with a break"],
        [
          ["Delhi to Jaipur", "280 km", "5 to 6 hours"],
          ["Jaipur to Jodhpur", "340 km", "6 to 7 hours"],
          ["Jodhpur to Jaisalmer", "285 km", "5 hours"],
          ["Jodhpur to Udaipur", "250 km", "5 to 6 hours with Ranakpur"],
          ["Udaipur to Jaipur", "400 km", "7 to 8 hours"],
          ["Jaipur to Agra", "240 km", "4½ to 5 hours"],
          ["Jaipur to Pushkar", "150 km", "3 hours"],
        ],
        "Rounded distances on normal days."
      ),
      "The highways are good. What slows you down are cows, tractors, tolls and tea. A plan with more than seven hours on two days in a row is not a holiday, and we will tell you that.",
      "Start at 8 am, stop after two hours, have lunch around 1 pm, and arrive while it is light. This simple rhythm works on every route."
    ),
    S("Jaipur hotels, palace hotels and havelis",
      "Sleeping in a palace is part of the trip, and it does not have to be expensive. Many old family houses, called **havelis**, have turned into small hotels.",
      table(
        ["Type", "Examples people ask for", "Good to know"],
        [
          ["Famous palace hotel", "Rambagh Palace in Jaipur, Taj Lake Palace in Udaipur", "Very expensive, tea or dinner may be possible by booking"],
          ["Heritage hotel", "Small forts and family palaces", "Lots of stairs, seldom a lift"],
          ["Haveli guesthouse", "Old towns of Jodhpur, Udaipur, Jaisalmer", "Roof terrace, kind hosts, narrow access"],
          ["Modern hotel", "Outside the old walls", "Lift, pool, parking at the door"],
        ]
      ),
      "**With heavy bags or old knees,** ask the hotel two questions: is there a lift, and can a car reach the door? In Jaisalmer, we suggest sleeping outside the fort. The old drains under the walls suffer from too much water.",
      "One special night is enough. Spend it in Udaipur, and save in the other towns."
    ),
    S("Palace on Wheels or a private cab?",
      "**Palace on Wheels** is a luxury train that travels through Rajasthan in about a week. Hong Kong readers often ask whether it is better than a cab.",
      table(
        ["", "Luxury train", "Private cab"],
        [
          ["Price", "Several thousand US dollars per person", "From " + hkd(3250) + " a day for the whole cab"],
          ["Packing", "Once", "At each hotel"],
          ["Freedom", "Fixed stops with a group", "Stop where you like"],
          ["Villages and small roads", "From the window", "You walk in them"],
          ["Season", "About September to April", "All year"],
          ["Good for", "A special birthday, older couples", "Families, friends, photographers"],
        ]
      ),
      "The train shows you the famous sights in comfort. The cab shows you the country between them. If your budget is normal and you like to choose your own lunch, the answer is easy."
    ),
    S("Cabs for Rajasthan: sizes and day rates",
      fleetTable("hk", [4, 8], "Price per vehicle at the day rate, with 250 km a day on average. HK$1 is about ₹11.93. Tolls, parking, state tax and GST are extra."),
      "For more than five days, take one size bigger than you think. Bags grow in Rajasthan, because everyone buys a blanket or a puppet.",
      "**Sedan:** fine for two people. **Innova Crysta:** the best car for long days, with separate seats in the middle row. **Tempo Traveller:** for two or three families together. It is slower, so add 15% to the road times."
    ),
    S("Food in Rajasthan for Hong Kong tastes",
      table(
        ["Dish", "What it is", "For whom"],
        [
          ["Dal baati churma", "Lentils with baked bread balls and sweet crumbs", "Hungry travellers"],
          ["Laal maas", "Red goat curry, very hot", "Brave people"],
          ["Gatte ki sabzi", "Chickpea dumplings in yogurt sauce", "Vegetarians"],
          ["Pyaaz kachori", "Fried pastry with onion", "Breakfast in Jaipur or Jodhpur"],
          ["Ghevar", "Honeycomb cake with syrup", "Sweet tooth"],
          ["Makhaniya lassi", "Thick yellow yogurt drink", "Jodhpur, after the fort"],
        ]
      ),
      "After five days of curry, many guests dream of noodles. Indian-Chinese food exists everywhere. It is not Cantonese, but hot fried rice on a cold evening is comforting. Bring a few instant noodle cups, as hotels give you hot water without a question.",
      "Peel fruit, drink sealed water, and eat salad only in good hotels."
    ),
    S("Festivals: Diwali, Holi and the book festival",
      ol(
        "**Jaipur Literature Festival,** usually in the second half of January. Writers from all over the world, and full hotels.",
        "**Jaisalmer Desert Festival,** usually in February around the full moon. Turban contests and camel games.",
        "**Holi,** 22 March 2027. Coloured powder in the streets. Wear old clothes, and keep the cab for the afternoon.",
        "**Pushkar Camel Fair,** in November.",
        "**Diwali,** 29 October 2027. Lights in every window. Jaipur decorates whole streets."
      ),
      "Festival days are wonderful and slow. Roads close, drivers want to call their families, and some shops shut. Plan two nights in one town and no long drive.",
      "Dates with the word \"usually\" change each year. Look at the organiser's website before you buy flights."
    ),
    S("Shopping in Rajasthan: what is worth bringing home",
      table(
        ["Town", "Buy", "Be careful with"],
        [
          ["Jaipur", "Block-print cloth, blue pottery", "Gem stones \"for export\""],
          ["Jodhpur", "Spices, wooden boxes", "\"Antique\" furniture"],
          ["Udaipur", "Small paintings", "Claims about very old paper"],
          ["Jaisalmer", "Camel leather, patchwork", "Strong smell in new leather"],
          ["Pushkar", "Cotton clothes, silver rings", "Weight and purity of silver"],
        ]
      ),
      "**One serious warning:** if a friendly man asks you to carry jewels to Hong Kong for him and promises a profit, walk away. This is an old fraud in Jaipur, and the stones are glass.",
      "Our drivers should not take you to a shop that you did not ask for. If it ever happens, send us a message, and we will speak to the driver the same hour."
    ),
    S("Is Rajasthan good for parents, children and solo women?",
      "**Older parents:** yes, with two nights in each town and a lift in the hotel. Forts have ramps and steps. Ask about the small lift at Mehrangarh.",
      "**Children:** they love forts, camels and puppets. Three hours in the cab is a good limit, and then they need to run.",
      "**Solo women:** Rajasthan is used to visitors. Wear loose clothes, sit in the back, share your location, and choose a hotel with good reviews from other women.",
      table(
        ["Worry", "What helps"],
        [
          ["Toilets on the road", "The driver knows clean stops. Carry tissues"],
          ["Curvy road to Udaipur", "Front seat and a light breakfast"],
          ["Language", "Hotels speak English. Save a few words in your app"],
          ["Cash", "Banks in every city, few in the desert"],
          ["Phone signal", "Good on highways, weak near the dunes"],
        ]
      )
    ),
    S("How to get from Hong Kong to Rajasthan",
      "There is no need to change planes three times. Fly non-stop to Delhi in about six hours, and start from there.",
      ol(
        "**Visa first.** HKSAR passport holders need a paper visa. Steps are on [India visa for Hong Kong](" + L.visa + ").",
        "**Flight to Delhi.** Choose one that lands before 1 pm if you want to reach Jaipur on the same day.",
        "**Cab at Terminal 3.** How the pickup works is on [Delhi airport cab for Hong Kong flights](" + L.airport + ").",
        "**Or sleep in Delhi** and start fresh at 8 am. We like this better."
      ),
      `A **Delhi to Jaipur** cab alone is also possible. Details are on [Delhi to Jaipur cab](/delhi-to-jaipur-cab). For far cities, compare one way with a return: Delhi to Jodhpur costs ${fare(12959)} one way in a sedan, and ${fare(19209)} for a three-day round trip.`
    ),
    S("Which Rajasthan route is right for you?",
      "Do not start with the map. Start with the people who travel, and with the thing you want to remember in ten years.",
      table(
        ["You are", "Choose", "Because"],
        [
          ["First time in India, one week", "4 days plus Delhi or Agra", "Big sights, short roads"],
          ["Couple who like slow evenings", "8 days, finish in Udaipur", "Lakes, rooftop dinners, palaces"],
          ["Photographer", "11 days in November or February", "Blue, gold and pink city, clear light"],
          ["Family with children under 10", "4 or 5 days with Ranthambore", "Animals and less driving"],
          ["Retired parents", "8 days with one extra rest day", "Two nights in each place"],
          ["Group of friends with one van", "8 days", "Cost is shared, evenings are fun"],
        ]
      ),
      "If you cannot agree at home, choose the eight-day plan. In our view it has the best balance between what you see and how long you sit."
    ),
    S("Small stops between the big cities",
      "The nicest hour of a Rajasthan trip is often not in any guidebook. These places are beside the routes on this page:",
      table(
        ["Stop", "Between", "What is there"],
        [
          ["Neemrana", "Delhi and Jaipur", "A fort hotel on a hill, lunch with a view"],
          ["Abhaneri", "Agra and Jaipur", "Step well with thousands of stairs"],
          ["Sambhar", "Jaipur and Ajmer", "White salt lake, flamingos in winter"],
          ["Ranakpur", "Jodhpur and Udaipur", "Jain temple with more than 1,400 marble columns"],
          ["Chittorgarh", "Udaipur and Ajmer", "One of the largest forts in India"],
          ["Kumbhalgarh", "Near Udaipur", "Wall of about 36 km on the hills"],
          ["Karni Mata, Deshnok", "Bikaner and Jodhpur", "Temple where rats are holy and run free"],
        ]
      ),
      "Ranakpur opens for visitors around noon, and leather belts and bags are not allowed inside. Leave them in the cab. For Kumbhalgarh, start early from Udaipur, because the hill road is slow.",
      "Tell us which two stops you like most. With more than two on one day, you arrive in the dark."
    ),
    S("Bikaner and Mandawa: the quiet side of Rajasthan",
      "Few visitors from Hong Kong go to the north of the state, and that is the charm of it. **Mandawa** is a small town where rich traders painted the walls of their houses with gods, trains and early motor cars. You can walk through it in two hours.",
      "**Bikaner** has the strong Junagarh Fort, which was almost never taken, and the best snacks in India. The thin, spicy noodles called bhujia come from here. There is a camel research farm outside the city, where you can try ice cream made from camel milk.",
      "On the way to Jaisalmer the road is empty for hours. Take water, a full phone and good music. This is the day on which many guests understand how large India is."
    ),
    S("Budget for eight days in Rajasthan from Hong Kong",
      "The cab is only one part. This example is for **two people in one sedan and one double room**, without flights and visa:",
      table(
        ["Item", "Rupees for two", "Hong Kong dollars for two"],
        [
          ["Cab, 8 days", "₹26,000", hkd(26000)],
          ["Hotels, 7 nights at ₹4,000", "₹28,000", hkd(28000)],
          ["Meals, ₹2,000 a day", "₹16,000", hkd(16000)],
          ["Tickets and boat", "₹14,000", hkd(14000)],
          ["Local guides and small rides", "₹6,000", hkd(6000)],
          ["Sum", "₹90,000", hkd(90000)],
        ],
        "Our planning example, except the cab fare. Tolls, parking, state tax and GST come on top. Hotels vary a lot by season."
      ),
      `That is about ${hkd(45000)} for each person. If four friends share one Crysta and two rooms, the price for each of them goes down clearly, because the cab is divided by four.`,
      "**Where to save:** simple havelis, lunch at local places, and travel in early March or October. **Where not to save:** the size of the cab, the first hotel night and travel insurance."
    ),
    S("What to ask before you book any Rajasthan tour package",
      "A **Rajasthan tour package** can look cheap and grow later. Ask these questions, to us and to everyone else:",
      ol(
        "How many kilometres are included, and what does one more cost?",
        "Is the driver's food and bed included?",
        "Are tolls, parking, state tax and GST in the price, or on top?",
        "Which car exactly, and how old is it?",
        "Does the same driver stay for the whole trip?",
        "Are shops part of the plan?",
        "What happens if we change a city on the way?"
      ),
      "Our answer in short: the cab, fuel, driver and his allowance are in the day rate. Tolls, parking, state tax and GST are shown separately. Hotels, tickets and guides are your choice, and you pay for them directly.",
      "Keep the written answers. They are worth more than a pretty brochure."
    ),
    S("Book your Rajasthan cab: what to send us",
      ol(
        "Flight times, or your hotel in Delhi.",
        "Number of days and people, with ages of children and parents.",
        "Your three favourite places from this page.",
        "Budget for hotels: simple, middle or palace.",
        "How many suitcases."
      ),
      "Send it on [WhatsApp](" + WA + "). You get a day-by-day route with kilometres and one fare for the cab. Pay 15% to confirm, and ask for changes before that, as often as you like.",
      "Other trips from Delhi, such as the Himalaya, Amritsar or the Ganges, are on the main page: [cab in India from Hong Kong](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("How many days do I need for Rajasthan?", "Four days for Jaipur and Pushkar, eight for Jaipur, Jodhpur and Udaipur, and eleven or more if you want Jaisalmer and the desert."),
    Q("How much is a private cab in Rajasthan per day?", `${fare(3250)} for a sedan, ${fare(4000)} for an Ertiga and ${fare(4500)} for an Innova Crysta, with 250 km and the driver allowance.`),
    Q("What is the best time to visit Rajasthan?", "October to March. February is excellent and fits Lunar New Year. From April to June it is very hot."),
    Q("Which city is the blue city of India?", "Jodhpur. The blue houses are in the old town below Mehrangarh Fort."),
    Q("Which city is the pink city of India?", "Jaipur, the capital of Rajasthan, about 280 km from Delhi."),
    Q("Is Udaipur or Jaipur better?", "Jaipur has more forts and is near Delhi. Udaipur is calmer, with lakes and hills. With eight days you can see both."),
    Q("How far is Jaipur from Delhi by cab?", "About 280 km, or five to six hours with a break."),
    Q("Can I stay in a desert camp near Jaisalmer?", "Yes, near the Sam dunes, about 45 km from the city. The season is October to March, and nights are cold."),
    Q("How much is the ticket for Amber Fort?", `₹1,000 (${hkd(1000)}) for foreign visitors, as reported from January 2026. Check the price at the gate.`),
    Q("When is the Pushkar Camel Fair in 2027?", "In November, around the full moon near 14 November. Wait for the official dates from Rajasthan tourism before you book."),
    Q("Can I see tigers in Rajasthan?", "Yes, with luck, in Ranthambore National Park. The main zones are open from October to June, and entry is by official jeep only."),
    Q("Where does the driver sleep?", "He arranges his own bed. The driver allowance in your day rate covers his food and stay."),
    Q("Can we see the Taj Mahal and Rajasthan in one trip?", "Yes. Go from Delhi to Agra, then Jaipur, and continue west. Add one or two days to the routes on this page."),
    Q("Can I finish the trip in Udaipur?", "Yes. Many guests fly from Udaipur to Delhi or Mumbai. The fare includes the way home for the cab, so ask for a quote."),
    Q("Is a sedan enough for eight days?", "For two people, yes. For three or four with suitcases, take an Innova Crysta."),
    Q("Does the driver speak English?", "Our drivers speak simple English for the road. For history, we can arrange a local guide if you ask in advance."),
  ],
}
