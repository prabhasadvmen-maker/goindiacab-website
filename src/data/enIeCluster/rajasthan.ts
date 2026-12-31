import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type IePage } from "./shared"

// Checked 31 December 2026. Day rates: 250 km x published rate + ₹500 (sedan 3,250 / Ertiga 4,000 / Crysta 4,500). €1 = ₹99.35 (src/lib/fx.tsx).
// Fees (Mehrangarh ₹800, Udaipur City Palace about ₹700, Amber ₹1,000) and Ranakpur hours come from travel guides. Festival dates 2027
// (Desert Festival 18 to 20 Feb, Pushkar fair 6 to 14 Nov) are listed by travel sites: RECHECK with Rajasthan Tourism.
export const rajasthan: IePage = {
  slug: "rajasthan-tour-with-driver",
  navTitle: "Rajasthan tour with driver",
  navNote: "7, 10 and 14-day routes by taxi: Jaipur, Jodhpur, Udaipur and Jaisalmer, 2027 rates in euro",
  metaTitle: "Rajasthan Tour with Driver 2027: Taxi Rates & Routes",
  metaDescription: "Rajasthan tour with driver from Ireland: private taxi for 7, 10 or 14 days to Jaipur, Jodhpur, Udaipur and Jaisalmer, 2027 rates in euro and best dates.",
  h1: "Rajasthan Tour by Private Taxi",
  h1Tagline: "Car and Driver for Irish Guests",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "rajasthan tour with driver",
  ctaHeading: "Tell us your Rajasthan dates",
  intro: "Rajasthan is the India of desert forts, painted houses and lake palaces. The towns lie far apart, and some have no handy train, so most visitors see it on a **Rajasthan tour with driver**: one taxi, one person at the wheel and your bags in the boot from the first day to the last. This guide gives Irish travellers the routes, the driving times, the 2027 taxi rates in euro and the honest pros and cons of each stop.",
  quick: {
    q: "What does a Rajasthan tour with a private driver cost?",
    a: "A sedan with driver costs **₹3,250 (€33) a day**, an Ertiga ₹4,000 (€40) and an Innova Crysta ₹4,500 (€45), each with 250 km a day. **Ten days** come to about ₹32,500 (€327) in a sedan and **two weeks** to about ₹45,500 (€458). That is for the car, shared by everyone in it. Tolls, parking, state tax, GST and hotels are extra.",
  },
  hero: img("/tour-photos/pushkar-decorated-camel-and-guest.jpg", 1100, 800, "Meeting a camel in Rajasthan", "Smiling man in a white shirt and sunglasses holding the rein of a camel with blue covers and colourful tassels"),
  sections: [
    S("Rajasthan taxi rates 2027 for 7, 10 and 14 days",
      table(
        ["Car", "7 days", "10 days", "14 days", "17 days"],
        [
          ["Sedan, 2 to 3 people", "₹22,750 (€229)", "₹32,500 (€327)", "₹45,500 (€458)", "₹55,250 (€556)"],
          ["Ertiga, 3 to 4 people", "₹28,000 (€282)", "₹40,000 (€403)", "₹56,000 (€564)", "₹68,000 (€684)"],
          ["Innova Crysta, 4 to 5 people", "₹31,500 (€317)", "₹45,000 (€453)", "₹63,000 (€634)", "₹76,500 (€770)"],
        ],
        "Daily average of 250 km, driver's allowance counted in. Not in the price: toll, parking, state tax, GST."
      ),
      "The kilometres are added up over the whole tour. A long day of 330 km and a rest day in Udaipur balance each other, so you do not pay a penalty for staying two nights somewhere.",
      "Two friends in a sedan pay about **€16 each per day** for the car. Compare that with four train tickets, eight station cabs and a day lost to a late connection."
    ),
    S("Where is Rajasthan, and how big is it?",
      "Rajasthan is the largest state of India, in the north-west, along the border with Pakistan. It is almost **five times the size of the Republic of Ireland**. The green Aravalli hills cut it in two: lakes and farmland to the east, the Thar desert to the west.",
      "Delhi is the usual gateway, and Jaipur, the capital of the state, is 270 km from there. Forget the idea of one base with day trips. The pleasure of this region is moving on every second day and seeing how the walls change colour: pink in Jaipur, blue in Jodhpur, gold in Jaisalmer, white in Udaipur."
    ),
    S("Rajasthan map in words: distances and driving times",
      table(
        ["Drive", "Distance", "Time with breaks", "Road"],
        [
          ["Delhi to Jaipur", "270 km", "5 to 6 hours", "Busy highway"],
          ["Delhi to Mandawa", "250 km", "5 to 6 hours", "Good, slower at the end"],
          ["Mandawa to Bikaner", "190 km", "4 hours", "Quiet"],
          ["Bikaner to Jaisalmer", "330 km", "6 hours", "Empty desert highway"],
          ["Jaisalmer to Jodhpur", "285 km", "5 hours", "Very good"],
          ["Jodhpur to Udaipur by Ranakpur", "270 km", "6 to 7 hours", "Hills and bends"],
          ["Udaipur to Pushkar", "280 km", "5 hours", "Wide highway"],
          ["Pushkar to Jaipur", "145 km", "3 hours", "Easy"],
          ["Jaipur to Jodhpur", "340 km", "6 to 7 hours", "Mixed"],
          ["Jaipur to Ranthambore", "180 km", "4 hours", "Country road"],
        ],
        "Rounded. Cows, tractors and tea stops are included in the times."
      ),
      "A good rule for planning: no more than one drive above five hours in any three days."
    ),
    S("Rajasthan itinerary for 7 days: three cities",
      table(
        ["Day", "Plan", "Night"],
        [
          ["1", "Delhi to Jaipur, evening in the bazaar", "Jaipur"],
          ["2", "Amber Fort, City Palace, Hawa Mahal", "Jaipur"],
          ["3", "Long drive to Jodhpur, dinner under the fort", "Jodhpur"],
          ["4", "Mehrangarh Fort and the blue lanes", "Jodhpur"],
          ["5", "Ranakpur temple, on to Udaipur", "Udaipur"],
          ["6", "City Palace, boat on Lake Pichola", "Udaipur"],
          ["7", "Fly to Delhi, or begin the road back", "Delhi"],
        ]
      ),
      "One week is enough for a first taste, as long as you leave the desert for another time. Jaisalmer adds nearly 600 km, and squeezing it in turns a holiday into a rally.",
      "If you fly from Udaipur to Delhi on day seven, the taxi still drives home without you. We put that return in the quote. For two people the flight is worth it, since it saves a day and a half on the highway."
    ),
    S("Rajasthan 10-day itinerary: the one we suggest most",
      table(
        ["Day", "Plan", "Night"],
        [
          ["1", "Delhi to Mandawa, painted houses", "Mandawa"],
          ["2", "Mandawa to Jaipur", "Jaipur"],
          ["3", "Forts and palaces of Jaipur", "Jaipur"],
          ["4", "Pushkar: lake, temples, sunset", "Pushkar"],
          ["5", "Pushkar to Jodhpur", "Jodhpur"],
          ["6", "Mehrangarh, stepwell, spice market", "Jodhpur"],
          ["7", "Ranakpur and the hills", "Udaipur"],
          ["8", "Udaipur without a plan", "Udaipur"],
          ["9", "Chittorgarh Fort on the way north", "Ajmer or Jaipur"],
          ["10", "Back to Delhi", "Flight home"],
        ]
      ),
      "It has short and long days in turn, one free day by the water and a small town at the start instead of a big city. It also fits a normal Irish fortnight of leave, with days left for Delhi and the Taj Mahal."
    ),
    S("Two weeks in Rajasthan by car: the full circle",
      ol(
        "**Days 1 and 2:** Delhi to Mandawa, then Bikaner with its red fort.",
        "**Days 3 to 5:** Jaisalmer. One night in the town, one in a desert camp, one spare.",
        "**Days 6 and 7:** Jodhpur, the blue city.",
        "**Days 8 to 10:** Udaipur by way of Ranakpur, with a day trip to Kumbhalgarh.",
        "**Day 11:** Pushkar.",
        "**Days 12 and 13:** Jaipur.",
        "**Day 14:** Delhi, or Agra if you add a night."
      ),
      "The loop is about 2,000 km long, well inside the 3,500 km that fourteen days include. So there is room for detours to a village, a lake with cranes or a potter's yard. Going clockwise or the other way round makes no difference to the price. We prefer to begin with Mandawa, because it is a gentle first step after Delhi.",
      "Short on days but keen on the Taj Mahal? Then the smaller loop is right for you: see our [Golden Triangle tour by taxi](/en-ie/golden-triangle-tour-from-ireland)."
    ),
    {
      ...S("Mandawa and Shekhawati: painted houses on the way",
        "Two hundred years ago, merchants in this dry corner became rich on the caravan trade. They built mansions, called **havelis**, and had them painted from floor to roof with gods, elephants, trains and even early motor cars. Many stand empty now, and a caretaker will unlock the door for a small tip.",
        "One evening is enough. Walk the main street at five, when the light is soft and the shops open again, and sleep in a restored haveli. Rooms there are full of character, with low doors and thick walls. Tall Irish visitors should mind their heads."
      ),
      photo: img("/tour-photos/mandawa-haveli-courtyard-with-marigold-decor.jpg", 480, 640, "Courtyard of a haveli", "Courtyard of a painted haveli in Mandawa with marigold flowers, candles and wooden chairs"),
    },
    S("Bikaner: camels, sweets and the temple of rats",
      "Bikaner gets fewer visitors than it deserves. **Junagarh Fort** was never taken by an enemy in a lasting way, and its rooms are among the richest in the state, with gold leaf and blue clouds on the ceilings. Around the market you can taste bhujia, a crunchy snack that is sold all over India.",
      "Thirty kilometres south, in **Deshnoke**, some thousands of rats live in a temple and are fed with milk. Shoes come off at the gate, so bring thick socks. It is not a joke or a show but a place of worship. If you cannot bear the thought, stay in the car: your driver has seen that reaction before."
    ),
    {
      ...S("Jaisalmer Fort: a golden city on the edge of the desert",
        "After hours of flat scrub, a sandcastle rises from the plain. **Jaisalmer Fort** was built in 1156 from yellow stone, and people still live inside it, with guest houses, temples and laundry on the lines. In the last hour before sunset the whole hill turns the colour of honey.",
        "Cars stop at the gate. An auto rickshaw brings you and your bags up. Many travellers now prefer to sleep **outside the walls**, because the water used in the old houses weakens the foundations. You also get the better view: the fort itself, from your roof terrace.",
        "Give the town one full day for the Jain temples, the merchants' houses and Gadisar Lake at dawn. In the evening, sit down with a glass of ginger tea on a roof and wait for the lights on the bastions. It costs less than a euro and is one of the best views in the country."
      ),
      photo: img("/tour-photos/jaisalmer-sandstone-rooftops-and-guests.jpg", 1230, 820, "Rooftops of Jaisalmer", "Two travellers relaxing on a yellow sofa on a terrace among the sandstone houses of Jaisalmer"),
    },
    {
      ...S("Thar desert: camel safari and a night in a camp",
        "The best-known dunes are at **Sam**, 40 km west of Jaisalmer. They are also the busiest, with jeeps, music and quad bikes. Khuri, to the south-west, is calmer. The **Thar desert** is not an ocean of sand like the Sahara. Most of it is dry land with thorn bushes, goats and small villages, and that is exactly what makes it interesting.",
        "A **camel safari** of one hour at sunset is enough for most backs. Look at the animal first: clear eyes, no wounds from the saddle, a calm handler. If you do not like what you see, walk up the dune instead.",
        "Camps range from a mattress under the stars to tents with a bathroom. Ask three things before you book: is there loud music, is dinner included and how far is the nearest neighbour? From December to February the night can fall to 5°C, so take a hat to bed."
      ),
      photo: img("/rajasthan-photos/rajasthan-camels-two-travellers.jpg", 499, 375, "Among the camels", "Two women standing in front of a herd of camels on sandy ground with hills behind"),
    },
    {
      ...S("Jodhpur, India's blue city, and Mehrangarh Fort",
        "**Mehrangarh Fort** was started in 1459, and it seems to grow out of the rock. If you see only one fort in Rajasthan, make it this one. The museum is well kept, the audio guide is good, and from the walls you look down on a sea of blue houses. Foreign visitors pay about ₹800 (€8). Allow three hours.",
        "Why blue? One story says that the colour marked the houses of priests, another that it keeps insects and heat away. Nobody knows for sure. The bluest lanes are in **Navchokiya**, behind the fort, and they are quiet in the morning.",
        "Down in the old town visit the **Toorji stepwell**, drink a thick saffron lassi near the clock tower and buy spices where locals buy them, not where the coach stops."
      ),
      photo: img("/tour-photos/jodhpur-blue-house-steps-guests.jpg", 1290, 860, "On the steps of a blue house, Jodhpur", "Man in a yellow T-shirt and woman in a long blue dress on the steps of a blue painted house in Jodhpur"),
    },
    S("Jodhpur to Udaipur: Ranakpur and the long wall",
      "This is the most scenic drive in the state. The desert ends, the road climbs into green hills, and monkeys sit on the crash barriers. Halfway stands the **Ranakpur Jain temple**, all white marble, with 1,444 carved pillars, and no two are said to be alike.",
      "Visitors who are not Jain are normally let in from about **noon to 5 pm**. So leave Jodhpur at 8:30 am, not at six. Cover arms and legs, and leave leather belts and bags in the car. If you forget, there are clothes to borrow at the entrance.",
      "With an early start on another day, add **Kumbhalgarh**, a fort with a wall of about 36 km. You can walk a stretch of it with hardly anybody around you. The fort is higher than Ireland's highest peak, Carrauntoohil, so the air is fresh even in October. Bring water, as there are few stalls once you leave the main gate, and turn back in time for the drive down in daylight."
    ),
    {
      ...S("Udaipur, city of lakes",
        "**Udaipur** is the town where people extend their stay. White palaces stand along **Lake Pichola**, and the evening boat ride goes past the famous Lake Palace, now a hotel. The **City Palace** is the largest in Rajasthan. Its ticket costs around ₹700 (€7) for foreign guests.",
        ol(
          "**Morning:** palace at opening time, then the lanes around Jagdish Temple.",
          "**Midday:** a miniature painting class, or a nap.",
          "**Late afternoon:** boat trip, or the Monsoon Palace on its hill for the sunset.",
          "**Evening:** folk dance in a courtyard at Bagore ki Haveli."
        ),
        "The old lanes are too narrow for our cars. The driver takes you to the nearest parking place, and hotels send somebody for the bags. Do you know the film **The Best Exotic Marigold Hotel**? The hotel in it is a real country house in Khempur, about an hour from here."
      ),
      photo: img("/tour-photos/udaipur-lakeside-palace-pool-and-domes.jpg", 1100, 800, "A palace hotel by the lake, Udaipur", "Long blue pool, yellow domes and pink bougainvillea with a lake and hills in the background in Udaipur"),
    },
    S("Pushkar: small, holy and without beer",
      "Pushkar is a white village around a lake with 52 bathing steps and one of the very few temples to the god Brahma. The centre is strictly vegetarian, without eggs, and dry as well. After noisy towns, many guests find that restful.",
      "Take your shoes off well before the water, and do not photograph people bathing. Young men may press a flower into your hand and lead you to a \"priest\" who names a large donation. A friendly \"no, thank you\" and closed hands end the matter.",
      "Climb to the **Savitri temple** at dawn, or take the cable car, for the best view over the lake and the desert beyond."
    ),
    S("Pushkar Camel Fair 2027 and other festival dates",
      table(
        ["Event", "Date in 2027", "What it means for your tour"],
        [
          ["Jaisalmer Desert Festival", "about 18 to 20 February", "Camel polo, music, full hotels"],
          ["Holi", "22 March", "Colour everywhere, no driving in the morning"],
          ["Diwali", "29 October", "Lights in every town, heavy traffic before it"],
          ["Pushkar Camel Fair", "about 6 to 14 November", "Livestock first, pilgrims at the end"],
        ],
        "Festival dates follow the moon and are listed by travel sites. Rajasthan Tourism confirms the programme later."
      ),
      "For the **camel fair**, come in the first three or four days. That is when the traders are there with their animals, and photographers get up at five. By the last weekend most camels have gone, and hundreds of thousands of pilgrims arrive to bathe under the full moon. Rooms cost several times the usual price, so book six months ahead or sleep in Ajmer."
    ),
    {
      ...S("Ranthambore tiger safari on a Rajasthan tour",
        "**Ranthambore National Park** lies between Jaipur and Agra, so it fits at the start or the end of the loop. Drives take place early in the morning and in the afternoon, in open jeeps for six or larger open trucks for twenty. The jeep is quieter and gets closer. It also sells out first.",
        "Our taxi brings you to the hotel, and the park vehicle collects you there. Private cars may not enter the core area. Bring a fleece for the morning drive even in March. From July to September the main zones are closed.",
        "How likely is a sighting? Better in the hot, dry months from March to May, when animals come to the water, and never certain. If you go home with owls, bears or a sleeping crocodile, it was still a good day. Details are on our [cab service in Ranthambore](/cab-service-in-ranthambore) page."
      ),
      photo: img("/guest-photos/ranthambore-tiger-in-golden-grass.jpg", 1600, 999, "A tiger in dry grass", "Bengal tiger walking through tall golden grass"),
    },
    S("Best time to visit Rajasthan",
      table(
        ["Months", "Day and night", "Our verdict"],
        [
          ["October", "35°C and 20°C", "Good, still warm in the desert"],
          ["November to early December", "28°C and 12°C", "The best weeks of the year"],
          ["Mid-December to January", "22°C and 6°C", "Sunny days, cold tents, high prices at New Year"],
          ["February", "26°C and 11°C", "Excellent, and calmer than November"],
          ["March", "32°C and 17°C", "Fine until about the 20th"],
          ["April to June", "38 to 45°C", "Only for heat lovers and tiger fans"],
          ["July to September", "33°C and 25°C", "Showers, green hills, Udaipur at its prettiest"],
        ],
        "Typical values. The west is hotter by day and colder by night."
      ),
      "**Rajasthan in December** suits people who want to skip the Irish winter: blue sky, light like a Mediterranean April, and a fire in the evening. Morning fog is mainly a problem near Delhi, so plan the first and last drive with a late start.",
      "**Rajasthan in October** is a good match for the mid-term break. Begin in Udaipur and leave the desert to the end, when it has cooled down."
    ),
    S("What does your driver do on a Rajasthan tour?",
      "On a tour of two weeks, the driver matters more than the car. You spend five hours a day with this person. So what can you expect?",
      table(
        ["Yes", "No"],
        [
          ["Drives, parks, loads the bags", "Acts as a guide inside forts"],
          ["Knows clean rest stops and fuel stations", "Chooses your restaurants against your wish"],
          ["Speaks everyday English", "Speaks perfect English on every topic"],
          ["Waits while you visit", "Works around the clock"],
          ["Finds a chemist, a bank, a tailor", "Pays your tickets or lends money"],
        ]
      ),
      "Tell the driver early what suits you: many stops or few, music or silence, cool or mild air. Drivers are polite and will not ask. A normal day has eight to ten hours of duty, with a proper rest at night. Please do not plan a dinner far from the hotel after a long drive.",
      "**Tips** are your free choice at the end. Many guests give a few hundred rupees for each day of the tour when they were happy. If something bothers you, call our office on the same day, so that we can put it right while you are still travelling."
    ),
    S("Self-drive, train, plane or taxi in Rajasthan?",
      table(
        ["Way to travel", "Strong point", "Weak point here"],
        [
          ["Taxi with driver", "Door to door, stops anywhere", "Long hours on some days"],
          ["Train", "Cheap, an experience", "Awkward times, no line through the hills"],
          ["Plane", "Quick from Udaipur, Jodhpur, Jaisalmer", "You miss all that lies between"],
          ["Self-drive", "Freedom", "Animals, unlit lorries, stress, parking"],
          ["Coach tour", "Everything arranged", "Large hotels, fixed hours"],
        ]
      ),
      "**An India road trip with a driver** gives you the freedom of a rental without the bad parts. You can look out of the window, drink a beer at lunch and fall asleep after it. Driving yourself in India needs an international permit, strong nerves and an insurance policy that you have read to the last page."
    ),
    S("Rajasthan forts and palaces: how to avoid an overdose",
      "By day eight, even keen visitors mix up their maharajas. Six hill forts of the state are on the UNESCO list, and there are hundreds more. Pick by character:",
      table(
        ["If you like", "Choose"],
        [
          ["Drama and a great museum", "Mehrangarh, Jodhpur"],
          ["Mirrors and gardens", "Amber, Jaipur"],
          ["A fort with daily life inside", "Jaisalmer"],
          ["Ruins, legends and space", "Chittorgarh"],
          ["Walking on walls", "Kumbhalgarh"],
          ["Painted rooms", "Junagarh, Bikaner"],
        ]
      ),
      "Two or three are plenty. Fill the other days with a cooking class, a village walk or a morning on a terrace with a book."
    ),
    {
      ...S("Villages, crafts and people you meet on the way",
        "The strongest memories are rarely on the list of sights. It is the woman who shows you how to tie a scarf, the school class that wants to practise English, or the potter who lets you ruin a bowl.",
        ol(
          "**Bishnoi villages near Jodhpur:** a community that has protected trees and antelopes for five centuries.",
          "**Bagru and Sanganer near Jaipur:** cotton printed by hand with wooden blocks.",
          "**Molela near Udaipur:** clay tablets of gods, made by a few families.",
          "**Salawas:** flat rugs woven on the floor."
        ),
        "A portrait needs a question first, even if it is only a smile and a finger on the camera. Turn the screen around afterwards, and you usually get a laugh. Buy something small if you have used an artisan's time. Sweets and pens for children do more harm than good. If you want to help, ask a school what it needs."
      ),
      photo: img("/tour-photos/rajasthan-temple-doorway-guest-with-local-women.jpg", 1266, 844, "A chat at a temple door", "Smiling visitor in a red scarf between two local women in yellow and pink veils at a temple doorway"),
    },
    S("Palace hotels, havelis and simple guest houses",
      table(
        ["Type", "What you get", "Rough price per double room"],
        [
          ["Family guest house", "Clean room, home cooking, talks with the hosts", "€20 to €40"],
          ["Haveli or small heritage hotel", "Courtyard, painted walls, roof terrace", "€45 to €100"],
          ["Palace hotel", "Gardens, pool, staff in turbans", "€150 and far above"],
          ["Desert camp with bathroom", "Tent, dinner, music", "€50 to €120"],
        ],
        "Our estimate for planning. Prices double around Christmas and fall in summer."
      ),
      "Mix them. Three nights in guest houses pay for one in a palace. For a **luxury Rajasthan tour**, put the money into Udaipur and Jodhpur, where the view is part of the room. Book hotels yourself, and send us the list so that we can check the order of the stops."
    ),
    S("Rajasthan food: what to order and what to be careful with",
      "The desert had little water and few vegetables, so cooks made much from lentils, millet, yoghurt and chilli. Order **dal baati churma** (lentils with baked dough balls and a sweet crumble), **gatte** (chickpea dumplings) and **laal maas**, a mutton curry that is as red as it is hot. Ask for it mild, and it is still hot.",
      "Lunch on the road is usually at a highway restaurant with a long menu. The simple dishes are the fresh ones. Buffet food that stands in the heat is the thing to avoid. Carry bananas, nuts and a few oatcakes from home for the long desert stretch, where there is nothing for an hour."
    ),
    S("Rajasthan for families, older guests and solo travellers",
      h3("With children"),
      "Forts are playgrounds with cannons. Keep to three bases, choose hotels with a garden, and put the camel ride early in the trip, because they will ask every day.",
      h3("In your sixties or seventies"),
      "Take the Innova Crysta, plan two nights everywhere, and ask for ground-floor rooms in havelis, which rarely have a lift. Mehrangarh has one, and at Amber a jeep drives up.",
      h3("On your own"),
      "A private car costs more for one, but it removes the tiring part of solo travel. You arrive at the right hotel in daylight, with a driver you already know."
    ),
    {
      ...S("Rajasthan tour for groups from Ireland",
        "Photography clubs, yoga groups and circles of friends can share one **Tempo Traveller**. The seats are higher than in a car, and everybody has a window for the desert. Planning tips for the organiser are on the [India group tour by minibus](/en-ie/india-group-tour-minibus-hire) page.",
        fleetTable("ie", [10, 14], "Vehicle hire for 2027 with 250 km a day. The driver's ₹500 a day is part of the sum. €1 is about ₹99.35. Toll, parking, state permit and GST are added."),
        "In Udaipur, Jaisalmer and the old part of Jodhpur a minibus cannot reach the hotel door. Plan small cars or rickshaws for the last kilometre, and choose hotels that offer this service."
      ),
      photo: img("/guest-photos/rajasthan-turban-garland-welcome.jpg", 1200, 900, "A welcome with turbans and garlands", "Seven visitors with colourful turbans and marigold garlands in a room with royal portraits"),
    },
    S("Budget for ten days in Rajasthan",
      table(
        ["Two people sharing", "Total for both", "Each"],
        [
          ["Sedan with driver", "€327", "€164"],
          ["Toll, parking, tax (allowance)", "€70 to €90", "€35 to €45"],
          ["Nine nights, good small hotels", "€450 to €700", "€225 to €350"],
          ["Entrance fees and boat", "€130 to €160", "€65 to €80"],
          ["Food and drink", "€200 to €300", "€100 to €150"],
          ["Guides, camel ride, tips", "€100 to €140", "€50 to €70"],
          ["**Sum**", "**€1,277 to €1,717**", "**€639 to €859**"],
        ],
        "Everything except the car is our own estimate. Flight, visa, insurance and shopping are not counted."
      ),
      "With four people in an Innova Crysta, the share for the car falls to about €113 each. The other costs hardly change."
    ),
    S("Packing for forts, desert and lakes",
      ol(
        "Scarf against sun, dust and cold wind, or buy one on the first day.",
        "Closed shoes with grip. Fort ramps are polished by centuries of feet.",
        "Swimwear for the hotel pool.",
        "Head torch for the camp and for power cuts.",
        "Refillable bottle, sun cream, lip balm and eye drops.",
        "Warm jacket from late November to mid-February.",
        "A soft bag instead of a hard case, if three or more people share a car.",
        "Your own medicines with the prescription, plus tablets for an upset stomach."
      ),
      "Leave drones at home. They need a permit, and forts near the border are strict about it."
    ),
    S("Common mistakes on a Rajasthan road trip",
      table(
        ["Mistake", "Better"],
        [
          ["A new town every night", "Two nights in at least three places"],
          ["Jaisalmer in a one-week tour", "Save it for ten days or more"],
          ["Arriving at Ranakpur at 9 am", "Plan it for the early afternoon"],
          ["Booking the cheapest offer online", "Compare kilometres, tax and return charges"],
          ["Travelling after dark", "Start at eight, arrive by five"],
          ["Every meal in the hotel", "One family dinner or thali place in each town"],
        ]
      ),
      "The first line is the most important one. You will never regret a second night. And if cool air and rivers tempt you more than sand, compare our [Himalayas tour from Delhi](/en-ie/delhi-to-himalayas-rishikesh-taxi) before you decide."
    ),
    S("Arriving from Ireland and starting the tour",
      "Land in Delhi, sleep one night and start fresh. If your plane arrives in the morning and you slept well, you can go directly to Mandawa or Jaipur. The [Delhi airport taxi from Ireland](/en-ie/delhi-airport-taxi-from-ireland) page tells you how the pickup works.",
      "It is also possible to meet the taxi in **Jaipur, Jodhpur or Udaipur** if you take a connecting flight. The car has to come to you first, and we add those kilometres to the quote. For most plans, Delhi is simpler.",
      "Apply for your entry papers about three to four weeks ahead. The [India visa from Ireland](/en-ie/india-visa-from-ireland) page has the fee and the photo rules. The Taj Mahal can be added on the first or last day with the [Delhi to Taj Mahal taxi](/en-ie/delhi-to-taj-mahal-taxi)."
    ),
    S("How to book a Rajasthan taxi with driver",
      ol(
        "Pick your length: 7, 10 or 14 days.",
        "Mark the places you cannot miss and the ones you can drop.",
        "Send dates, people and suitcases on [WhatsApp](" + WA + ").",
        "We check the order, the kilometres and the driving hours, and send a written price.",
        "Book your hotels, then confirm the taxi with 15%.",
        "Shortly before the start you receive the name and number of your driver."
      ),
      "Would you like to compare the cars and other parts of India first? Start with [private taxi in India for Irish visitors](" + HUB + "). It has all rates in one table."
    ),
  ],
  faqs: [
    Q("How many days do you need for Rajasthan?", "Seven for three cities, ten for a relaxed loop and fourteen if you want the desert at Jaisalmer too."),
    Q("Is the price per person or per car?", "Per car. The more people share it, the less each one pays."),
    Q("How many kilometres are included?", "250 for each day, added up over the tour. Ten days give you 2,500 km."),
    Q("Can we change the route on the way?", "Yes, as long as hotels and kilometres allow it. Our office confirms any extra cost first."),
    Q("Where does the driver sleep?", "In a driver's room at your hotel or in a simple lodge nearby. The daily allowance covers it."),
    Q("Does the driver speak English?", "Enough for the road, stops and daily needs. Tell us if good English is important to you, and we look for a suitable driver."),
    Q("Is Jaisalmer worth the long drive?", "Yes, if you have at least ten days. The fort and the desert are unlike anything else on the route."),
    Q("Which is better, Jodhpur or Udaipur?", "Jodhpur for the greatest fort and a real old town, Udaipur for water, romance and rest. Try to see both."),
    Q("Is Rajasthan safe for Irish tourists?", "It is one of the most visited states, and people are used to foreign guests. Follow the travel advice of the Department of Foreign Affairs, above all for places near the border."),
    Q("How much is a Delhi to Rajasthan taxi?", "Tours are charged by the day, from ₹3,250 (€33) for a sedan. For a single trip, such as Delhi to Jaipur, ask for a one-way fare."),
    Q("Can we start in Delhi and finish in Udaipur?", "Yes. The empty return of the car is then part of your quote."),
    Q("Can Rajasthan be combined with the Taj Mahal?", "Easily. Add one night in Agra at the start or the end."),
    Q("What is the best month for a Rajasthan tour?", "November and February. December is lovely too, but dearer around Christmas."),
    Q("Are the roads in Rajasthan good?", "Most highways are in good condition, and the desert roads are empty. The last part into old towns is slow."),
    Q("How long is the longest drive?", "About six to seven hours, for example from Jaipur to Jodhpur or through the hills to Udaipur."),
    Q("Is there mobile signal in the desert?", "In towns and on main roads yes, in the dunes not always. Tell people at home before you go to the camp."),
    Q("Can you book the hotels and safari for us?", "We provide the taxi and driver. You book rooms and safari directly, and we fit the driving times to them."),
    Q("Are camel rides ethical?", "It depends on the owner. Choose short rides, look at the condition of the animal, and say no if it looks tired or hurt."),
    Q("Is alcohol available?", "In licensed hotels and restaurants, yes. Not in the centre of Pushkar, and not on certain dry days."),
    Q("Can vegans travel in Rajasthan?", "Yes, but butter, ghee and yoghurt are common. Learn the phrase \"no milk, no ghee\", and the driver can explain it."),
    Q("Which car is best for two weeks?", "The Innova Crysta for three or more people, and for anyone with a sensitive back. For two people with soft bags, a sedan is fine."),
    Q("How early should we book?", "Two months ahead for November to February, and six months ahead for the camel fair."),
  ],
}
