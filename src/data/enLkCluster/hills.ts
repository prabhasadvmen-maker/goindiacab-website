import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, img, type LkPage } from "./shared"

// Fares: 250 km a day at the published rate + ₹500 a day for the driver. ₹1 = LKR 3.576 (29 December 2026). Rohtang permit: rohtangpermits.hp.gov.in.
// Snow, road and pass information is typical, not a forecast. Keywords: Google Keyword Planner, Sri Lanka, December 2026.
export const hills: LkPage = {
  slug: "shimla-manali-tour-from-sri-lanka",
  navTitle: "Shimla and Manali tour from Sri Lanka",
  navNote: "Snow months, a 7-day route, clothes to pack, Atal Tunnel and Rohtang, Kashmir compared, fares",
  metaTitle: "Shimla Manali Taxi 2027 from Sri Lanka: Snow, 7-Day Plan",
  metaDescription: "Shimla Manali by taxi in 2027 from Sri Lanka: when snow is likely, a 7-day road plan from Delhi, what to pack and cab fares in LKR for each car.",
  h1: "Shimla Manali Tour by Taxi",
  h1Tagline: "Snow Trip from Sri Lanka",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "shimla manali tour package",
  ctaHeading: "Ask for a car to the hills",
  intro: "A **Shimla Manali tour from Sri Lanka** begins with a flight to Delhi and continues by road into the Himalaya. **January and February** give the best chance of **snow in Manali**. This guide shows the best months, a 7-day itinerary, places to visit in Shimla, **Kullu and Manali**, what to pack, what a **Shimla Manali tour package** should include and what the car costs.",
  quick: {
    q: "How do I plan a Shimla Manali trip from Sri Lanka?",
    a: "Fly from **Colombo to Delhi** and allow **seven days** by private car: Delhi, Shimla, Manali and back. Snow is most likely in **January and February**; for green valleys and mild days choose **April to June**. A sedan for seven days costs about **₹22,750 (LKR 81,350)**, an Innova Crysta about **₹31,500 (LKR 112,640)**, before tolls, state tax and GST. Shimla is **350 km** and Manali **540 km** from Delhi.",
  },
  hero: { src: "/tour-photos/shimla-snow-covered-hillside-houses-among-deodars.jpg", width: 1200, height: 628, caption: "Snow on a hillside in Shimla", alt: "Houses and tall deodar trees covered in snow on a steep hillside in Shimla at dusk" },
  sections: [
    S("Shimla or Manali: two very different hill towns",
      "Many visitors speak of \"Shimla-Manali\" as if it were one place with a hyphen. In truth there are 250 km of bends between them, and they have different souls.",
      table(
        ["", "Shimla", "Manali"],
        [
          ["Height", "About 2,200 m", "About 2,050 m"],
          ["From Delhi", "350 km, 8 to 9 hours", "540 km, 12 to 14 hours"],
          ["Character", "Old British hill station on a ridge", "Valley with a river, orchards and high peaks"],
          ["Feels like", "Nuwara Eliya with a longer view", "Nothing we have at home"],
          ["Good for", "Walking, architecture, elders", "Snow, adventure, children"],
          ["Shortest useful trip", "4 days", "5 days"],
        ],
        "Travel times by car in normal weather."
      ),
      "Remember that Pidurutalagala, our highest mountain, reaches 2,524 metres. In Manali you sleep almost that high, and the walls around you go up to twice as much. If you have only four days, take Shimla and enjoy it. If snow is the whole reason for the trip, give your time to Manali."
    ),
    S("Hill taxi rates 2027: Delhi to Shimla, Manali and back",
      "Shimla alone needs about four days, Manali five, and both together seven. The taxi and driver stay with you in the hills.",
      fleetTable("lk", [4, 5, 7], "2027 rates per vehicle with 250 km a day and ₹500 a day for the driver. ₹1 is about LKR 3.576. Tolls, parking, state tax and GST are extra."),
      "In January ask for the Innova Crysta. Snow points beyond Solang need a local 4x4, which you hire and pay for on the spot."
    ),
    S("Manali snow: when will I see it?",
      "Nobody can promise it, and you should be careful with anyone who does. Here is what a normal year looks like.",
      table(
        ["Months", "Shimla", "Manali and Solang"],
        [
          ["December", "Cold, perhaps some flakes", "Snow higher up, possible in town late in the month"],
          ["January, February", "Best chance, melts between storms", "Best chance, often deep in Solang"],
          ["March", "Fresh, clear", "Snow at the upper points, blossoms later in the valley"],
          ["April to June", "Mild, full of Indian families", "Green valley, snow near the high passes"],
          ["July to mid-September", "Rain and mist", "Rain, landslides possible"],
          ["Mid-September to November", "Clear views, quiet", "Golden trees, cold nights, few visitors"],
        ],
        "Typical pattern over the years, not a forecast."
      ),
      "The December school holiday is popular with Sri Lankan families, and it is a gamble: the town may be dry while the slopes above are white. If your dates are fixed, plan to drive to the snow line with a local car instead of waiting for snow at the hotel.",
      "Snow also closes roads. Winter visitors need one spare day and a relaxed heart."
    ),
    S("7-day Shimla Manali tour itinerary from Delhi",
      ol(
        "**Day 1, Delhi:** land from Colombo, buy gloves, sleep early.",
        "**Day 2, Delhi to Shimla:** leave at 5:30, lunch near Chandigarh, arrive before dark.",
        "**Day 3, Shimla:** Ridge, Christ Church, Jakhu hill, tea on the Mall.",
        "**Day 4, Shimla to Manali:** 250 km through Kullu, seven to nine hours.",
        "**Day 5, Manali:** Solang valley in the morning, hot springs at Vashisht in the afternoon.",
        "**Day 6, Manali to Chandigarh:** down through the valley, night in the plains.",
        "**Day 7, Chandigarh to Delhi:** 250 km, flight in the late evening."
      ),
      "This is a full week with three long drives. An eighth day in Manali changes everything: you can visit Naggar castle, sleep late and wait for better weather. If a flight fits your plan, some airlines let you enter India through Delhi and leave from Chandigarh by way of another city, but compare the fares first."
    ),
    S("Delhi to Shimla and Manali by road: what to expect",
      "From Delhi to Chandigarh the road is flat, fast and a little boring. There are wheat fields, truck stops and excellent parathas in **Murthal**, about an hour out of the city.",
      "After Kalka the hills begin. The highway to Shimla has been widened in many places, and long stretches are easy. Further on, towards **Kullu**, new tunnels have replaced some of the narrowest parts. The river Beas runs beside you for hours, brown in the rains and milky blue in spring.",
      h3("For passengers with weak stomachs"),
      ol(
        "Sit in front, look far ahead and leave the phone in the bag.",
        "Eat dry toast or plain rice, not oily bread, before the bends.",
        "Take a travel sickness tablet an hour earlier, if your doctor agrees. Ginger sweets also help.",
        "Ask the driver to stop. Five minutes of fresh air save an hour of misery."
      ),
      "Anyone who has survived the eighteen bends of Mahiyangana will manage. We do not drive mountain roads through the night, and we ask you not to request it. Details on each road are on [Delhi to Shimla cab](/delhi-to-shimla-cab) and [Delhi to Manali cab](/delhi-to-manali-cab)."
    ),
    S("Places to visit in Shimla: a walk along the Ridge",
      "The best thing in Shimla is free: **walking**. Cars are kept out of the centre, so children run and grandparents stroll. From the **Ridge** you see one line of hills behind another until the last one is white.",
      ol(
        "**Christ Church,** cream-coloured, with stained glass; it glows after dark.",
        "**Jakhu Temple,** on the highest point, with a giant statue of Hanuman. For those who grew up with the Ramayana trail in Sri Lanka, it is a fun link: legend says he rested here on the way to find the healing herb. A ropeway goes up.",
        "**Viceregal Lodge,** a grey stone palace where the end of British rule was discussed.",
        "**The toy train,** a narrow line from Kalka with more than a hundred tunnels. Ride one short section and let the car meet you."
      ),
      "Monkeys at Jakhu steal glasses, not only bananas. Put spectacles in your pocket, and rent a stick if one is offered.",
      "In the evening, try Himachali **siddu**, a steamed bread with ghee, and buy woollen socks on Lakkar Bazaar. Many hotels are on steep lanes far below the Mall, so ask how many steps there are."
    ),
    S("Kullu Manali: Naggar and the valley of apples",
      "Between the two towns lies the **Kullu valley**. People here weave shawls with bright geometric borders, and you can watch the looms in small workshops beside the road.",
      "**Naggar**, on the quieter bank of the river, has a wooden castle of the old rajas and the house of the Russian painter **Nicholas Roerich**. Buddhists may know his name: he painted the Himalaya, and many of his pictures show monks, stupas and bodhisattvas.",
      "In April the orchards flower in pink and white. In August and September the apples are ripe, and farmers sell them by the box. Do not pick any yourself; it is somebody's yearly income.",
      ol(
        "Rafting is offered on the Beas near Kullu outside the monsoon.",
        "Wear the life jacket and helmet, and refuse if the equipment looks old.",
        "Non-swimmers should choose the shortest and gentlest section."
      ),
      "Ask for a life jacket and a helmet that fit, and skip the ride if the water is high."
    ),
    S("Places to visit in Manali: temples, cafes and Solang",
      "**Old Manali** lies across a small bridge: wooden houses, bakeries, music and good coffee. **New Manali** is the busy centre with shops and hotels. For quiet nights, sleep outside both, on the road to Naggar or up in the apple gardens.",
      "The **Hadimba Temple** stands in a forest of giant cedars. It has a tower of three wooden roofs and no gold at all, and it feels older than its years. Go early, before the yaks and rabbits arrive for photographs.",
      "At **Vashisht**, hot sulphur water comes out of the hill into stone baths beside a temple. It reminds people of Kanniya, only here there may be snow on the wall. Men and women bathe separately.",
      h3("Solang valley"),
      "Solang is 13 km up the road. In winter there are sledges, tubes and beginners on skis. In summer you find a ropeway and paragliding. Prices are not printed anywhere useful, so agree on the activity, the minutes and the total **before** you put on the boots.",
      "A small Tibetan monastery in the town, with bright murals and turning prayer wheels, is a calm place to end the day."
    ),
    S("Atal Tunnel or Rohtang Pass?",
      "Behind Manali stands the main wall of the Pir Panjal range. There are two ways across, and they are often confused.",
      table(
        ["", "Atal Tunnel", "Rohtang Pass"],
        [
          ["Height", "About 3,100 m", "About 4,000 m"],
          ["Open", "Most of the year, subject to snow", "Usually from about May until the first heavy snow"],
          ["Permit", "Not for a normal visit", "Yes, online with a daily limit"],
          ["You see", "The dry Lahaul valley and Sissu waterfall", "Snow walls and wide views"],
        ],
        "Rules may change at short notice."
      ),
      "The **tunnel** is nine kilometres long. You drive in among pine trees and come out in another world, brown, wide and silent. In winter it is the shortest way to deep snow, if the police keep the road open.",
      "For **Rohtang**, the [official permit site](https://rohtangpermits.hp.gov.in/) lists a fee of ₹500 plus ₹50 per vehicle. A local taxi from Manali is usually the better choice, because its driver knows the slope and has the permit. At 4,000 metres, walk slowly, drink water and go down if you get a bad headache."
    ),
    S("What to pack for Manali snow from Sri Lanka",
      "You do not need to buy a polar suit in Colombo. You need **layers**, and you can get most of them cheaply in Delhi on the first evening.",
      table(
        ["Item", "Bring from home", "Buy in Delhi", "Rent in Manali"],
        [
          ["Thermal vest and leggings", "", "Yes, two sets", ""],
          ["Fleece or sweater", "If you own one", "Yes", ""],
          ["Thick waterproof jacket", "", "Yes", "Possible"],
          ["Snow boots and overall", "", "", "Yes"],
          ["Wool socks, gloves, cap", "", "Yes", ""],
          ["Walking shoes with grip", "Yes", "", ""],
          ["Sunglasses, sunscreen, lip balm", "Yes", "", ""],
        ],
        "Rented clothes near the snow points are used by many people, so wear your own layer below."
      ),
      ol(
        "Cotton T-shirts become wet and cold. Wear synthetic or wool next to the skin.",
        "Two pairs of thin socks are warmer than one thick, tight pair.",
        "Children need spare gloves. The first pair will be wet in four minutes.",
        "Keep phone batteries warm in an inside pocket."
      ),
      "Our [Delhi trip guide](" + L.delhi + ") tells you which markets sell jackets and on which day they are closed."
    ),
    S("Hotels in Shimla and Manali: heating and hot water",
      "A photo of a balcony tells you nothing about the temperature of the bed. Indian hill hotels are built for summer guests, and in January you will notice.",
      ol(
        "Ask in writing: is there a **room heater**, and does it cost extra?",
        "Ask for **electric blankets**. They are common and wonderful.",
        "Is hot water available all day, or for two hours in the morning?",
        "Can a car reach the door when there is snow, or do you carry bags uphill?",
        "Is there a generator for power cuts?"
      ),
      "Rooms are most expensive from Christmas to New Year and in May and June. In the first half of December and in October, the same room can cost far less.",
      "Homestays are a fine choice for families who like to talk. The host lights a small stove, dinner is dal, rice and greens, and somebody's grandmother tests how much you can eat. That part will feel exactly like home."
    ),
    { photo: img("uae/travellers-we-love-rishikesh-wall", 1040, 694, "The butterfly wall in Rishikesh", "Two women in sun hats standing between painted butterfly wings on a wall with the words We Love Rishikesh"), ...S("Want hills without the long drive? Look at Rishikesh and Mussoorie",
      "Some travellers have three days, a grandmother who hates bends, or a great wish to see the Ganga in the mountains. For them, **Rishikesh** is a better answer than Manali. It is about 240 km from Delhi and only at the foot of the hills, but the river is green and fast, and the evenings are soft with bells.",
      "You walk across high footbridges, listen to the evening aarti, drink ginger tea above the water and perhaps try a morning yoga class. Between October and June there is rafting with licensed operators. The town is vegetarian and alcohol is not served, which suits many pilgrims.",
      "**Mussoorie**, two to three hours higher, is an old hill station with waterfalls and a view of distant white peaks on clear winter days. Two nights there and one in Rishikesh make a gentle four-day circle.",
      "See the route page for a [cab from Delhi to Rishikesh](/delhi-to-rishikesh-cab), and read about the lamps at Har Ki Pauri on [Delhi to Haridwar](/delhi-to-haridwar-cab-service).") },
    S("Kashmir tour or Shimla Manali tour: compared",
      "Searches for **Kashmir** from Sri Lanka are as common as those for Manali, so here is an honest comparison.",
      table(
        ["", "Shimla and Manali", "Kashmir", "Dharamshala"],
        [
          ["How to go", "Car from Delhi", "Flight to Srinagar, then local car", "Car, about 480 km, or a flight"],
          ["Days", "7", "6 to 7", "5"],
          ["Highlight", "Snow play, pine valleys", "Dal Lake, houseboats, Gulmarg", "Tibetan temples, home of the Dalai Lama"],
          ["Best months", "January, February; April to June", "April to October; winter for skiing", "March to June, October"],
          ["Before you book", "Check snow and road news", "Check official travel advice", "Few special points"],
        ],
        "Our cars do not drive to Srinagar from Delhi as a normal tour. Fly there and hire a local driver."
      ),
      "Kashmir is beautiful, and its security situation can change. Read current advice from your own government and from the airline, and choose bookings that can be cancelled.",
      "**Dharamshala and McLeod Ganj** deserve special mention for Buddhist visitors. The main Tibetan temple is open to all, monks debate in the courtyard, and the mountains stand right behind. It is about [480 km from Delhi](/delhi-to-mcleodganj-cab), and you can combine it with Amritsar on the way back."
    ),
    { photo: img("jp/guests-guide-white-car", 900, 1200, "Two travellers with their local host beside a white car", "Man with a sweater tied at the waist and a woman with a backpack standing on each side of a man in a dark suit near a white car"), ...S("Shimla Manali tour price: which car, what cost",
      "We calculate hill trips by the day: 250 km per day at the published rate, plus ₹500 for the driver. Even on a day when you hardly move, the car and driver stay with you, and the minimum applies.",
      ol(
        "**Shimla, 4 days:** sedan about ₹13,000, or LKR 46,490.",
        "**Manali, 5 days:** sedan about ₹16,250, or LKR 58,110.",
        "**Shimla and Manali, 7 days, sedan:** about ₹22,750, or LKR 81,350.",
        "**The same week in an Ertiga:** about ₹28,000, or LKR 100,130.",
        "**In an Innova Crysta:** about ₹31,500, or LKR 112,640.",
        "**In a 12-seat Tempo Traveller:** about ₹42,000, or LKR 150,190."
      ),
      "These are prices for the whole vehicle, not per person. Six friends in a Crysta pay about LKR 18,770 each for a week. Tolls, parking, the Himachal entry tax and GST are added.",
      "For four adults with winter bags, a sedan is too tight. Thick jackets fill a boot faster than you think. Take the Ertiga for up to four people with luggage, and the **Crysta** for five or six, or when elders need a softer ride on the bends.",
      "Near the high snow points you may have to change to a **local taxi** with chains, because the local union or the police ask for it. Keep ₹2,000 to 4,000 aside for that and see it as part of the adventure.") },
    S("Shimla Manali tour package: what to check first",
      "A package at a very low price is not a miracle; something is missing. Go through these lines before you pay.",
      ol(
        "**Volvo or private car?** An overnight bus is cheap and hard on the back, and you see nothing of the road.",
        "**Which Manali?** \"Near Manali\" can mean 15 km below the town.",
        "**Rohtang included?** In January that is impossible, whatever the brochure says.",
        "**Heater included?** Often not.",
        "**Dinner included?** Usually a buffet at a fixed hour.",
        "**What if the road is closed?** Ask who pays for the extra night."
      ),
      "A private car and hotels that you choose yourself may cost a little more, but you decide when to stop. Our guide to [India tour packages from Sri Lanka](" + L.cost + ") adds up every item for a couple and a family."
    ),
    S("Health and safety in the mountains",
      "Shimla and Manali are not high enough to make most people ill, but the cold and dry air surprise lungs from the coast.",
      ol(
        "Drink warm water often, even if you are not thirsty.",
        "Asthma patients should carry the inhaler inside the jacket. Cold medicine sprays work badly.",
        "Walk like a penguin on ice: short steps, weight over the front foot.",
        "Never run a charcoal stove in a closed room. The gas has no smell, and it kills.",
        "Do not step onto frozen streams or steep untouched snow, however pretty.",
        "People with heart problems should ask a doctor before going above 3,000 metres."
      ),
      "In the monsoon, landslides can close a road for hours or days. In winter, heavy snow can do the same. Governments sometimes publish warnings about it, so read the news and the weather report for Himachal Pradesh in the last three days before departure.",
      "Emergency help is **112** all over India. There are hospitals in Shimla, Kullu and Manali."
    ),
    S("Travelling with children who have never seen snow",
      "They will not listen to the plan, so make a simple one. Snow first, sights later.",
      ol(
        "Start in the valley at ten, when the sun is on the slope.",
        "Two hours are enough. Cold hands turn into tears quickly.",
        "Bring hot chocolate or Milo in a flask. It is worth more than any ropeway ticket.",
        "Build one small snowman, take the photo, then change all wet clothes in the car.",
        "Promise a second visit, and keep the promise the next morning."
      ),
      "Babies feel the cold before they show it. Touch the back of the neck and not the hands. Ask the hotel for a room near the ground floor with a proper heater, and avoid long evenings outside.",
      "On the drive, stop every ninety minutes. A bag with wet wipes, a change of clothes and two plastic bags makes you ready for everything the bends may bring."
    ),
    S("How to use a bad-weather day",
      "Rain, fog or a closed road will take at least one half-day from most hill trips. Decide now what you will do with it, and nobody will sulk at the window.",
      ol(
        "**In Shimla:** the state museum, the old Gaiety Theatre and a long tea on the Mall.",
        "**In Manali:** hot baths at Vashisht, a bakery in the old village, or a cooking lesson with your host.",
        "**In Kullu:** a visit to the shawl weavers, who work in every weather.",
        "**In the car:** a slow drive along the river with many stops, if the driver says the road is safe."
      ),
      "Ask at the hotel desk each evening about the road for the next day. Local people hear about a blocked road hours before any website does. If the driver advises you to wait, please wait."
    ),
    S("Food in Shimla and Manali",
      "Hot, simple and filling: that is hill food. **Rajma** with rice, **kadhi**, buttered corn bread in winter and noodle soup, the Tibetan **thukpa**, on every second corner. A plate of steamed **momos** costs very little and warms the hands as well.",
      "Trout from the cold streams is the speciality of the Kullu valley. It is usually grilled with butter and lemon. Sri Lankans tend to ask for more pepper, and cooks are happy to help.",
      "Tea is everywhere, sweet and milky. If you prefer it plain and strong, carry your own Ceylon tea bags and ask only for hot water. Many hosts will ask to try one, and that is how friendships begin."
    ),
    S("What to add to a Shimla Manali tour",
      "A week in the snow goes well with a short second chapter. Three combinations work without rushing:",
      ol(
        "**Snow and marble, 10 days:** Shimla, Manali and then [Agra and Jaipur](" + L.taj + ").",
        "**Snow and merit, 14 days:** the hills first, then a flight to Varanasi and the [Dambadiva places](" + L.dambadiva + ").",
        "**Snow and gold, 9 days:** return through Amritsar and spend an evening at the [Golden Temple](/delhi-to-amritsar-cab-service)."
      ),
      "Do the mountains first if you travel in January. If a road closes, you lose a free day and not your flight home. In May, do it the other way around: finish in the cool air."
    ),
    S("Manali tour package from Sri Lanka: short or long?",
      "Many people ask for a **Manali tour package** of four days. From Colombo that is too short: two of the four days are spent on the road from Delhi. Five nights on the ground is the minimum we suggest for Manali alone, and seven days for **Shimla, Kullu and Manali** together.",
      "A **Kashmir tour package** works differently, because you fly from Delhi to Srinagar and use local vehicles there. Our cars start in Delhi, so we can help with Shimla and Manali, not with Kashmir."
    ),
    S("Snow in Manali: a simple plan for the first snow day",
      "Children from Colombo or Galle run straight into the snow, and ten minutes later they are cold and wet. A little order helps.",
      ol("Eat a warm breakfast and leave the hotel by 8:30.", "Rent boots and a snow suit on the way, and check the zip before you pay.", "Go to Solang while the light is good and the queues are short.", "Fix every price before the ride: sledge, tyre or cable car.", "Come back to the car after one hour and change socks and gloves.", "Return to town for lunch, before the afternoon traffic builds up."),
      "If there is no snow in town, ask your hotel which side valley has some. Local people know this better than any website. If a road is closed, accept it, because the police close it for good reasons.",
      "A **Kashmir tour package** may promise deeper snow at Gulmarg, but it also needs another flight and local cars. For a first week in the hills, **Kullu Manali** is easier to reach by road from Delhi."
    ),
    S("How to book your Shimla Manali tour",
      "Apply for the visa about three weeks before the flight; the [India visa guide](" + L.visa + ") shows how. Choose rooms that you can cancel. Then write to us on [WhatsApp](" + WA + ") with your dates, the number of people and the number of bags.",
      "We tell you honestly if the plan is too tight or the month is wrong. You receive a written price, pay 15% to confirm and get the driver's details before arrival. General rates, vehicle photos and airport pickup are on the main page for [Sri Lankan travellers](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Which month is best to see snow in Manali?", "January and February. In late December snow is possible, but it is not certain in the town itself."),
    Q("How many days are enough for Shimla and Manali from Sri Lanka?", "Seven days from Delhi and back, or eight with a relaxed extra day. Add your flight days."),
    Q("How far is Manali from Delhi?", "About 540 km, or 12 to 14 hours by car. Most guests break the journey in Shimla or Chandigarh."),
    Q("Can I fly to Shimla or Manali?", "There are small airports near Shimla and Kullu with few flights that depend on the weather. Chandigarh is more reliable."),
    Q("What is the cost of a Shimla Manali tour by private car?", "About ₹22,750 (LKR 81,350) for a sedan for seven days, without tolls, taxes, hotels or food."),
    Q("Is Manali suitable for elderly parents?", "Yes, if the hotel has a heater and few steps. Avoid Rohtang and very cold weeks, and split the drive into two days."),
    Q("Do Sri Lankans need a permit for Manali?", "No permit is needed for Shimla or Manali. Vehicles need one for Rohtang Pass, and some border areas need special permission."),
    Q("Is Rohtang Pass open in December?", "Usually not. It normally opens around May. The Atal Tunnel is the winter alternative when the road is clear."),
    Q("Should I choose Kashmir or Manali?", "Choose Manali for a road trip from Delhi. Choose Kashmir for lakes and houseboats, by air, after checking official travel advice."),
    Q("How cold does it get in Shimla and Manali?", "Winter nights often fall below zero, and days are about 5 to 12°C. In June, days are about 20 to 25°C."),
    Q("Can we get Sri Lankan style rice and curry there?", "Not really, but rice, dal and vegetable curries are served everywhere. Bring a small jar of sambol."),
    Q("Is the road to Manali dangerous?", "It is a busy mountain road. With an experienced driver, daylight travel and good weather it is manageable. Do not drive it at night or in a storm."),
    Q("Can we rent snow clothes?", "Yes. Shops on the road to Solang rent boots and overalls. Agree on the price and check zips before you leave."),
    Q("Will my Sri Lankan phone work in the hills?", "In the towns usually yes, with roaming. In valleys and tunnels the signal disappears, so download maps before you go."),
    Q("Is Shimla or Manali better for a couple?", "Manali for snow, cafes and river views; Shimla for walks, old buildings and a shorter drive."),
  ],
}
