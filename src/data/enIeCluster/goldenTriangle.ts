import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type IePage } from "./shared"

// Checked 31 December 2026. Day rates: 250 km x published rate + ₹500 (3,250 / 4,000 / 4,500 / 6,000 / 6,750). €1 = ₹99.35 (src/lib/fx.tsx).
// Monument fees come from travel guides, not the ASI or the Rajasthan government: RECHECK in 2027. Red Fort Monday closing: sources disagree.
// 2027 dates: Holi Mon 22 March, Diwali Fri 29 October; Irish holidays Mon 1 Feb, Wed 17 March, Mon 29 March, Mon 25 October.
export const goldenTriangle: IePage = {
  slug: "golden-triangle-tour-from-ireland",
  navTitle: "Golden Triangle tour from Ireland",
  navNote: "Delhi, Agra and Jaipur by private taxi: 4 to 7-day plans, 2027 prices in euro, tickets and dates",
  metaTitle: "Golden Triangle Tour from Ireland 2027: Taxi & Price",
  metaDescription: "Golden Triangle India tour from Ireland by private taxi: Delhi, Agra and Jaipur in 4 to 7 days, 2027 cab prices from €33 a day, itinerary and tickets.",
  h1: "Golden Triangle Tour by Taxi",
  h1Tagline: "Delhi, Agra, Jaipur from Ireland",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "golden triangle tour",
  ctaHeading: "Get a price for your triangle",
  intro: "Three cities, one car and less than a week of annual leave: that is why the **Golden Triangle** is the most popular first trip to India. You see the Taj Mahal, a hilltop fort and two capitals, old and new. This page plans the **Golden Triangle tour from Ireland** with a private taxi and driver: the days, the cab price in euro, the tickets and the dates that suit an Irish calendar.",
  quick: {
    q: "How much does a Golden Triangle tour by taxi cost?",
    a: "Five days with a sedan and driver cost about **₹16,250 (€164) for the car**, so €82 each for two people. An Ertiga is about ₹20,000 (€201) and an Innova Crysta ₹22,500 (€226). This covers 250 km a day and the driver's allowance. Hotels, monument tickets, tolls and taxes are separate. The loop runs **Delhi, Agra, Jaipur, Delhi**, between 700 and 750 km.",
  },
  hero: img("/tour-photos/amber-fort-jaipur-guests-in-carved-arches.jpg", 1400, 1000, "Guests at Amber Fort, Jaipur", "Five travellers in a pavilion with carved arches at Amber Fort, with dry hills in the background"),
  sections: [
    S("What is the Golden Triangle in India?",
      "Take a map and join **Delhi**, **Agra** and **Jaipur** with three lines. They are almost equal in length, and that gives the route its name. It has nothing to do with the region of the same name in South East Asia, which confuses people when they search for it.",
      table(
        ["Leg", "Road distance", "Driving time", "What lies between"],
        [
          ["Delhi to Agra", "about 230 km", "4 hours", "Expressway through farmland"],
          ["Agra to Jaipur", "about 240 km", "5 to 6 hours", "Fatehpur Sikri, Abhaneri stepwell"],
          ["Jaipur to Delhi", "about 270 km", "5 to 6 hours", "Neemrana, highway cafés"],
        ]
      ),
      "For an Irish sense of scale: each side is close to the drive from Dublin to Cork, with more to look at and a slower average speed. No leg needs a night bus or a flight. That is the real beauty of it."
    ),
    S("Golden Triangle taxi price 2027",
      table(
        ["Length", "Sedan", "Ertiga", "Innova Crysta"],
        [
          ["4 days", "₹13,000 (€131)", "₹16,000 (€161)", "₹18,000 (€181)"],
          ["5 days", "₹16,250 (€164)", "₹20,000 (€201)", "₹22,500 (€226)"],
          ["6 days", "₹19,500 (€196)", "₹24,000 (€242)", "₹27,000 (€272)"],
          ["7 days", "₹22,750 (€229)", "₹28,000 (€282)", "₹31,500 (€317)"],
        ],
        "Price for the whole car. It covers the driver's allowance and 250 km for each day. Toll, parking, border tax and GST are extra."
      ),
      "The clock starts on the day the taxi begins to work for you and stops when it drops you. If your first two days are only in Delhi, ask for the city package on those days, since it is cheaper than the outstation rate: a sedan for eight hours is ₹2,000 (€20).",
      "Everyone can compare this with a package. Take the package price, subtract the hotels, and see what is left for the transport."
    ),
    S("Golden Triangle itinerary for 5 days",
      table(
        ["Day", "Morning", "Afternoon", "Night"],
        [
          ["1", "Humayun's Tomb and Lodhi Garden", "Old Delhi by rickshaw, India Gate at dusk", "Delhi"],
          ["2", "Drive to Agra", "Agra Fort, Taj Mahal late in the day", "Agra"],
          ["3", "Fatehpur Sikri", "Stepwell at Abhaneri, on to Jaipur", "Jaipur"],
          ["4", "Amber Fort before the heat", "City Palace, Jantar Mantar, bazaars", "Jaipur"],
          ["5", "Hawa Mahal in the early light, breakfast", "Drive to Delhi or its airport", "Flight or Delhi"],
        ]
      ),
      "This is the plan we would give to a friend. It has one main sight in the morning, one in the afternoon and time for tea in between. You sleep two nights in Jaipur, so you unpack at least once.",
      "Would you like the Taj Mahal at sunrise? Swap the two halves: fort on day two, Taj at opening time on day three, then leave for Jaipur at about 10 am and skip one of the stops."
    ),
    {
      ...S("Day 1 in Delhi: what to see first",
        "Begin gently. **Humayun's Tomb** is a quiet garden with a red and white building that later inspired the Taj Mahal, so it is the right first chapter. From there it is a few minutes to Lodhi Garden, where Delhi people jog, picnic and court.",
        "After lunch, go to **Old Delhi**. The taxi stops at the edge, and a cycle rickshaw takes you through lanes of spices, wires and silver. An hour is enough on the first day. End at India Gate, when the lamps come on and families buy ice cream.",
        "Leave the **Red Fort** for people with a second day. Its walls impress from the road, and guidebooks disagree about whether it still closes on Mondays, so check before you go. **Qutub Minar**, a tower of 73 metres, lies in the south and fits well on the way from or to the airport."
      ),
      photo: img("/tour-photos/humayuns-tomb-delhi-friends-by-the-fountain.jpg", 1400, 788, "By the fountain at Humayun's Tomb", "Six friends standing by a pool with a fountain in front of Humayun's Tomb in Delhi"),
    },
    {
      ...S("Old Delhi by rickshaw: tips for the first hour",
        "Sit well back, keep your phone in a closed pocket and hold on when the wheel meets a hole. Agree the fare for the whole ride and the number of minutes before you climb in. If you pay for two people, say \"two people, total\" and show the sum on your phone.",
        "Try something hot and fresh: a jalebi straight from the pan or a paratha from the hotplate. Skip cut fruit and ice. If the noise becomes too much, tell the rider \"mosque\" or \"metro\", and you are out of the lanes in five minutes. Our driver picks you up at the point you agreed."
      ),
      photo: img("/tour-photos/old-delhi-cycle-rickshaw-ride-guests.jpg", 1400, 1050, "A rickshaw ride in Delhi", "Two women sitting in a red cycle rickshaw on a street with trees and shops in Delhi"),
    },
    {
      ...S("Day 2: Delhi to Agra and the Taj Mahal",
        "Leave at seven and you are in Agra before eleven. See **Agra Fort** first. From its balconies the Taj Mahal floats in the distance, and that first look makes the visit in the afternoon stronger. Then rest through the hot hours.",
        "Be at the gate by about 3 pm. You have two hours of soft light, and the marble changes colour while you sit on a bench. Closing time is before sunset, so do not come at five.",
        "The monument has its own rules on bags, tickets and gates. Read the [Delhi to Taj Mahal taxi](/en-ie/delhi-to-taj-mahal-taxi) guide before you pack. The one you must know now: **no visits on Friday**."
      ),
      photo: img("/tour-photos/taj-mahal-agra-four-friends-on-the-lawn.jpg", 1400, 1050, "Four friends at the Taj Mahal", "Four friends smiling by a green lawn with the Taj Mahal and trees behind them"),
    },
    S("Day 3: Agra to Jaipur by car, with two stops",
      "People who take the train from Agra to Jaipur miss the best road of the trip. An hour after breakfast you walk through **Fatehpur Sikri**, a red palace city that was lived in for barely fifteen years.",
      "Later the taxi turns off the highway to Abhaneri. Here you find **Chand Baori**, a stepwell from about the ninth century: 3,500 narrow steps in a perfect zigzag, going down some 20 metres to green water. You look from the rim, as climbing down is not allowed. The detour costs forty minutes and is on nobody's postcard list, which is exactly why guests remember it.",
      "Expect tractors, camels pulling carts and long lines of painted lorries. You reach Jaipur between 5 and 6 pm. Do not plan a dinner show for this evening."
    ),
    {
      ...S("Day 4: Amber Fort and the Pink City, Jaipur",
        "Be at **Amber Fort** (also written Amer Fort) when it opens at 8 am. The fort sits on a ridge above a lake, and its mirror hall sparkles from the light of a single candle. Walk up, or take a jeep. We suggest leaving the elephant ride out, for the animals' sake.",
        "On the way back the taxi stops at **Jal Mahal**, the palace in the water. In the old town see the **City Palace**, where the royal family still lives in one wing, and **Jantar Mantar**, a garden of giant stone instruments. Its sundial shows the time to about two seconds.",
        "Why is Jaipur called the **Pink City**? The walls were painted for the visit of a British prince in 1876, and the old town has kept the colour ever since. It is closer to terracotta than to pink."
      ),
      photo: img("/tour-photos/city-palace-jaipur-carved-doorway-guests.jpg", 1400, 1866, "At a palace door in Jaipur", "Three guests between two attendants in white clothes and red turbans in front of a carved wooden door in Jaipur"),
    },
    {
      ...S("Hawa Mahal, bazaars and an evening in Jaipur",
        "The **Hawa Mahal**, the Palace of Winds, is one room deep in places. It is a screen with 953 small windows, built so that royal women could watch the street unseen. The front is on the main road and glows in the first sun. For the classic picture, go up to one of the cafés opposite and buy a coffee.",
        "Shopping is best on foot: Johari Bazaar for jewellery, Bapu Bazaar for textiles and leather shoes. Hand-printed cotton is light, cheap to post and easy to carry home to Ireland. Start at half of the first price, smile, and be ready to walk on.",
        "For sunset, drive up to **Nahargarh Fort**. The city spreads out below, call to prayer and temple bells mix, and the kites of a hundred children hang in the air in January."
      ),
      photo: img("/tour-photos/hawa-mahal-jaipur-crowd-below-the-facade.jpg", 720, 480, "In front of the Hawa Mahal", "Fourteen or so cheerful travellers posing in two rows, with the many small windows of the Hawa Mahal above them"),
    },
    S("Day 5: Jaipur to Delhi, or fly home from there",
      "The highway back is busy with lorries. Leave by 10 am for an evening flight, and never plan less than **eleven hours** between the hotel door in Jaipur and take-off in Delhi. That covers the drive, lunch, a traffic jam in Gurugram and three hours at the terminal.",
      "Not flying the same day? Break the journey at **Neemrana**, a fort hotel on a hillside with gardens on nine levels. You can also ask us to drop you in Jaipur and end the trip there. In that case the car goes back empty, and we include this in the quote.",
      "A morning flight from Delhi means a last night in Aerocity, next to the airport."
    ),
    S("Golden Triangle in 4 days: the short version",
      ol(
        "**Day one:** land in the morning, light tour of Delhi, early night.",
        "**Day two:** Agra, with the fort and the Taj Mahal.",
        "**Day three:** Fatehpur Sikri in the morning, Jaipur by late afternoon. Skip the stepwell.",
        "**Day four:** Amber Fort at eight, Hawa Mahal from outside, start for Delhi at two."
      ),
      "It works for people who add the triangle to a work trip or a family visit. It does not work for anyone who still feels the flight. There is no spare hour in it, so a fog delay or an upset stomach costs you a city. If you have the choice, take the fifth day. It adds only €33 in a sedan."
    ),
    S("Golden Triangle with Ranthambore: 7 days with tigers",
      table(
        ["Day", "Route", "Highlight"],
        [
          ["1 and 2", "Delhi", "Old and New Delhi without hurry"],
          ["3", "Delhi to Agra", "Taj Mahal in the afternoon"],
          ["4", "Agra to Ranthambore, about 270 km", "Fatehpur Sikri, evening at a lodge"],
          ["5", "Ranthambore", "Two safaris"],
          ["6", "Ranthambore to Jaipur, about 180 km", "Bazaars, rooftop dinner"],
          ["7", "Jaipur, then Delhi at night or next day", "Amber Fort"],
        ]
      ),
      "**Golden Triangle and tigers** make a fine pair, above all for families. Safaris run in open park vehicles, not in the taxi, and must be booked early with your passport number. The main zones close from July to September. Nobody can promise a tiger. Two drives give you a fair chance, and deer, crocodiles and a ruined fort are certain.",
      "Prices and stops are on the page about the [Golden Triangle with Ranthambore cab](/golden-triangle-with-ranthambore-cab)."
    ),
    S("India itinerary for 10 days or 2 weeks",
      table(
        ["Time", "Triangle plus", "How to connect"],
        [
          ["8 days", "Varanasi and the Ganges", "Flight or train from Delhi"],
          ["9 days", "Amritsar and the Golden Temple", "[Delhi to Punjab taxi](/en-ie/delhi-to-punjab-taxi-from-ireland), or a short flight"],
          ["10 days", "Udaipur by way of Pushkar", "Same taxi, fly back"],
          ["10 days", "Rishikesh, for yoga and the river", "Same taxi from Delhi"],
          ["12 days", "Goa, for beaches", "Flight from Jaipur or Delhi"],
          ["14 days", "Jodhpur, Udaipur and a desert night", "Same taxi, fly back"],
          ["14 days", "Kerala and its backwaters", "Flight to Kochi"],
        ]
      ),
      "Our advice for **10 days in India**: the triangle and one more place, not three. Each new city costs half a day of packing and driving. With **two weeks in India**, choose a theme. A [Rajasthan tour with driver](/en-ie/rajasthan-tour-with-driver) is for forts and colour, Kerala for rest, and a [Himalayas tour from Delhi by cab](/en-ie/delhi-to-himalayas-rishikesh-taxi) for walking and yoga.",
      "For routes of two weeks and more, start at [private taxi in India for Irish visitors](" + HUB + ")."
    ),
    S("Best dates for a Golden Triangle trip from Ireland in 2027",
      table(
        ["Irish date in 2027", "What it means in India", "Verdict"],
        [
          ["St Brigid's weekend, 1 February", "Cool, fog mostly gone, clear days", "Very good"],
          ["St Patrick's Day, Wednesday 17 March", "Warm. **Holi**, the festival of colours, follows on Monday 22 March", "Great fun, book early"],
          ["Easter, 28 and 29 March", "About 33 to 36°C in the afternoon", "Good with early starts"],
          ["June to August", "Very hot, then monsoon rain", "Only if you have no other time"],
          ["October bank holiday, 25 October", "Dry and warm. **Diwali** is on Friday 29 October", "Beautiful, but busy roads"],
          ["Christmas and New Year", "Cold nights, morning fog, high hotel prices", "Add a spare day"],
        ]
      ),
      "The clever choice is the week from St Patrick's Day to Holi. With three or four days of leave you get nine or ten days off. On the morning of Holi, taxis and shops stop until early afternoon, so stay at your hotel, wear old white clothes and join in.",
      "In Diwali week, avoid moving between cities on the festival day itself. The Taj Mahal is shut that day anyway, because it is a Friday."
    ),
    S("Which day of the week should you start?",
      "The Friday rule at the Taj Mahal decides this. With the five-day plan you are in Agra on the second day, so count forward:",
      table(
        ["Start in Delhi", "Day in Agra", "Does it work?"],
        [
          ["Sunday to Wednesday", "Monday to Thursday", "Yes, and it is calmer"],
          ["Thursday", "Friday", "**No.** Drive to Jaipur first"],
          ["Friday", "Saturday", "Yes, with weekend crowds"],
          ["Saturday", "Sunday", "Yes, but it is the fullest day"],
        ]
      ),
      "Going the other way round, Delhi, Jaipur, Agra, Delhi, costs the same. It has one advantage: the Taj Mahal comes near the end, as the high point. And it has one weakness: the last drive to the airport starts in Agra, where winter fog is worst."
    ),
    S("Monument tickets on the Golden Triangle",
      table(
        ["Place", "Foreign visitor", "In euro"],
        [
          ["Taj Mahal with mausoleum", "₹1,300", "€13"],
          ["Agra Fort, same day as the Taj", "₹600", "€6"],
          ["Fatehpur Sikri", "₹610", "€6"],
          ["Humayun's Tomb", "₹600", "€6"],
          ["Qutub Minar", "₹600", "€6"],
          ["Amber Fort alone", "₹1,000", "€10"],
          ["Jaipur combined ticket, two days", "₹1,700", "€17"],
          ["City Palace, Jaipur", "₹700 to ₹1,000", "€7 to €10"],
        ],
        "Reported by travel guides in 2026. Some Delhi tickets are ₹50 cheaper online. Check the official sites before you go."
      ),
      "The **Jaipur combined ticket** covers Amber Fort, Hawa Mahal, Jantar Mantar, Nahargarh and some smaller places. It pays off as soon as you visit Amber and two others. It does not include the City Palace, which belongs to the royal family.",
      "Seeing everything in the table comes to about **€65 per adult**. Most guests drop one or two and spend about €50."
    ),
    S("What does the whole trip cost? An honest example",
      "Two people, five days, a sedan and good three-star hotels. This is our rough estimate for the land part, without the flight and visa:",
      table(
        ["Item", "For two", "Per person"],
        [
          ["Taxi, 5 days", "€164", "€82"],
          ["Tolls, parking and taxes, allow", "€40 to €50", "€20 to €25"],
          ["Four hotel nights, double room", "€200 to €320", "€100 to €160"],
          ["Monuments", "about €100 to €130", "€50 to €65"],
          ["Meals and water", "€100 to €150", "€50 to €75"],
          ["Guides, rickshaws and tips", "€60 to €80", "€30 to €40"],
          ["**Total**", "**€664 to €894**", "**€332 to €447**"],
        ],
        "Hotel, food and toll figures are estimates for planning and change with the season."
      ),
      "The car is only a fifth to a quarter of the sum. Saving on it by taking buses and separate rides rarely saves much, and it costs you hours. If you want to cut, cut on hotels: Jaipur has charming family guest houses at half the price of a chain."
    ),
    S("Private taxi, group tour or train?",
      table(
        ["", "Private taxi", "Small group tour", "Train and local cabs"],
        [
          ["Start date", "Any day", "Fixed departures", "Any day, if seats are left"],
          ["Pace", "Yours", "The group's", "The timetable's"],
          ["Stops on the way", "As you like", "As planned", "None"],
          ["Company", "Only your party", "10 to 16 people", "Everybody"],
          ["Luggage", "Stays in the boot", "Stays on the bus", "You carry it"],
          ["Best for", "Couples, families, friends", "Solo travellers who want company", "Low budgets, rail fans"],
        ]
      ),
      "**India tours from Ireland** sold by travel agents are often group trips with flights, hotels and a guide. That is comfortable, and for a first long-haul trip it can be right. But look at the small print: how many hours do you have at the Taj Mahal, and how many shop visits are in the plan?",
      "With our taxi you book hotels and flights yourself and keep control of both. We supply the car, the driver and advice about the route."
    ),
    S("Do you need a guide as well as a driver?",
      "They are two different jobs. The **driver** knows roads, parking, clean toilets and where the good lunch is. He or she speaks simple English and stays with the car. A **guide** has a licence, walks with you and tells the stories.",
      ol(
        "**Worth it:** Taj Mahal and Agra Fort together, Amber Fort, Old Delhi on foot.",
        "**Not needed:** Humayun's Tomb, Hawa Mahal, the gardens, the stepwell.",
        "**In between:** Jantar Mantar. Without an explanation it is a park full of odd stairs."
      ),
      "You can book a guide for half a day in each city. Tell the person on the first minute what interests you, whether it is architecture, food or gossip about emperors, and you will get a different tour."
    ),
    S("Where to stay on the Golden Triangle",
      table(
        ["City", "Good area for a car", "Tip"],
        [
          ["Delhi", "South Delhi, Aerocity, Connaught Place", "Avoid the lanes near the main station with luggage"],
          ["Agra", "Fatehabad Road, Taj East Gate Road", "One night is enough"],
          ["Jaipur", "Bani Park, C-Scheme, Civil Lines", "Choose an old mansion with a courtyard"],
        ]
      ),
      "Try one **haveli** in Jaipur, a former merchant's house with painted walls. Rooms differ, so ask for a quiet one away from the street and not on the top floor if stairs are a problem. A hot shower is normal, but it may need ten minutes to warm up. Ask each hotel about free parking and a room for the driver. Many offer both."
    ),
    S("Food and tummy troubles on the road",
      "North Indian food is rich, warm and not always hot. Say \"less spicy\" and mean it. Safe first choices are butter chicken, dal, plain rice, naan and grilled paneer. In Jaipur, ask for a **thali**, a plate with many small bowls that are filled again until you give up.",
      ol(
        "Drink only sealed bottles or filtered water from the hotel.",
        "Eat where it is busy and where food comes straight from the fire.",
        "Clean your hands before every meal.",
        "Pack rehydration salts from an Irish pharmacy, and ask your GP about vaccines six to eight weeks ahead.",
        "Bring teabags only if you must. Masala chai at a roadside stall will convert you."
      ),
      "Do not suffer in silence in the back seat. Finding a clean toilet or a pharmacy is something drivers do well."
    ),
    S("Is India safe for tourists on this route?",
      "The triangle is the most visited route in the country, with hotels, petrol stations and mobile signal all along the way. The usual worries are small ones: pushy sellers, wrong prices and tired feet. Read the advice of the Department of Foreign Affairs before you book, as it is updated when something changes.",
      "**Solo travel in India** is common here. A fixed car takes away the two moments that people dislike most, which are arriving in a new city after dark and bargaining for a ride with a suitcase. Share your route with someone at home, keep copies of your passport, and trust your feeling when an offer sounds too kind.",
      "Traffic is the real risk, not crime. We avoid night drives between cities, and you should not ask a driver to hurry."
    ),
    S("Luxury Golden Triangle: where extra money helps",
      "A **luxury India tour** does not need a luxury car. Roads and traffic are the same for everybody. What changes the trip is where you sleep and how early you can start.",
      ol(
        "**Spend on Jaipur.** Former palaces with gardens and peacocks often cost less than a good hotel in Dublin on a match weekend, especially from April to September.",
        "**Spend on one room with a view in Agra.** Seeing the dome from bed at dawn is a memory for life. Ask for the room number and a photo first.",
        "**Spend on the Innova Crysta.** It has separate seats in the middle row, and long legs will thank you.",
        "**Spend on private guides**, booked for your party alone.",
        "**Do not spend on a helicopter or a limousine.** You lose the villages, the tea stops and half of the fun."
      ),
      "Tell us which hotels you have chosen, and we plan the driving times around breakfast and the pool."
    ),
    S("Money, phones and small practical things on the loop",
      table(
        ["Topic", "What works on this route"],
        [
          ["Cash", "Take out ₹8,000 to ₹10,000 in Delhi and refill in Jaipur"],
          ["Cards", "Fine in hotels and larger restaurants, rarely at small stalls"],
          ["Phone", "Signal along nearly the whole road. A travel eSIM is the easy way"],
          ["Charging", "Irish three-pin plugs do not fit, so bring an adapter for round pins"],
          ["Toilets", "Good at highway restaurants. Keep tissues and hand gel in the car"],
          ["Laundry", "Hotels wash overnight, so a cabin bag is enough for a week"]
        ]
      ),
      "One more tip for the road: download the maps of Delhi, Agra and Jaipur at home. You will not need them to drive, but it is pleasant to follow the route from the back seat and to know when the next stop is due."
    ),
    {
      ...S("Golden Triangle by minibus: friends, clubs and schools",
        "Eight friends from Galway or a transition-year group from Tipperary can travel in one **Tempo Traveller** with high seats and a wide aisle. The cost per head falls sharply:",
        fleetTable("ie", [5], "2027 daily hire with 250 km and ₹500 driver allowance. €1 is taken as ₹99.35. Toll, parking and taxes are not counted."),
        "Fourteen people in a 16-seater pay **about €24 each** for five days of transport. Leave two seats empty for bags, or your knees will share the space with a rucksack. Our [group tour and minibus hire](/en-ie/india-group-tour-minibus-hire) guide helps you to pick the size. In the old part of Jaipur the bus waits outside the walls, and you walk or take small electric rickshaws."
      ),
      photo: img("/guest-photos/golden-triangle-group-van-sunset-private-driver.jpg", 1280, 960, "A group van at sunset", "White Tempo Traveller minibus parked on open ground under an orange evening sky"),
    },
    S("Families: making the triangle work for children",
      "Children remember different things from their parents. On this trip it is usually the monkeys at the forts, the rickshaw ride, a kite on a roof and the hotel pool. Build the days around that.",
      ol(
        "Look for a hotel pool, above all in Jaipur, where you stay two nights.",
        "One monument a day is enough under the age of ten.",
        "Try **block printing** in Jaipur, where children make their own scarf in an hour.",
        "Keep snacks, wipes and a change of clothes in the car.",
        "Do not touch or feed monkeys and dogs. If one bites or scratches, see a doctor on the same day."
      ),
      "Many monuments run by the national archaeology office are free for visitors under 15, so carry passports. A family of four fits an Ertiga for short stretches and an Innova Crysta for the whole week."
    ),
    S("Seven things we would tell a friend in Dublin",
      ol(
        "**Land one day early.** The first night in India is for sleeping.",
        "**Pack layers.** A January morning in Jaipur has the temperature of an Irish spring day.",
        "**Do not count kilometres, count hours.** Fifty an hour is a good average.",
        "**Carry small notes.** Nobody has change at nine in the morning.",
        "**See fewer palaces and more streets.** After the third fort they blend together.",
        "**Put the phone away for one sunset.**",
        "**Leave space in the case.** You will buy a quilt."
      )
    ),
    {
      ...S("From Dublin to day one: flight, visa and pickup",
        "Flights from Ireland reach Delhi with one change. A landing in the morning gives you a soft first day, while a landing after midnight means you should count that night as a hotel night. The [Delhi airport taxi from Ireland](/en-ie/delhi-airport-taxi-from-ireland) page compares arrival times.",
        "You need a visa before you fly. Most holidaymakers use the 30-day e-Visa, and the form asks for the places you plan to see. \"Delhi, Agra, Jaipur\" is a complete answer. The steps and the fee are under [India visa from Ireland](/en-ie/india-visa-from-ireland).",
        "Can you begin in Jaipur? Yes. It has an international airport with flights from the Gulf. Then the taxi meets you there, and the triangle ends in Delhi. Ask us for the price, since the car has to come to you first."
      ),
      photo: img("/fr/tour-voiture-ancienne-jaipur.webp", 598, 450, "An evening ride in Jaipur", "Two passengers in an open white vintage car with a turbaned driver on a street in Jaipur at dusk"),
    },
    S("How to book your Golden Triangle taxi",
      ol(
        "Choose four, five or seven days and check the Friday rule.",
        "Write to us on [WhatsApp](" + WA + ") with dates, number of people, bags and hotels, if you have them.",
        "We answer with the route, the car and one price, listing what is not in it.",
        "Change what you like. Moving a stop costs nothing before the trip.",
        "Pay 15% to confirm. You get the driver's contact before you leave Ireland or shortly before pickup."
      ),
      "Not sure which car? Two people with two cases are fine in a sedan. Three adults should take the Ertiga, four the Innova Crysta. The general page on the [Golden Triangle taxi](/golden-triangle-taxi) shows further versions of the route."
    ),
  ],
  faqs: [
    Q("Is five days enough for the Golden Triangle?", "Yes, for the main sights in Delhi, Agra and Jaipur. Add one or two days if you dislike early starts."),
    Q("How long is the Golden Triangle route?", "Between 700 and 750 km for the loop, plus the driving inside the cities."),
    Q("What does the taxi cost per person for two people?", "About €82 each for five days in a sedan, before tolls, parking and taxes."),
    Q("Does the same driver stay for the whole tour?", "That is the normal case. If a change is ever needed, our office tells you beforehand."),
    Q("Are hotels part of your price?", "No. We provide the car and driver, and you choose and pay your hotels directly."),
    Q("Who pays for the driver's food and room?", "It is covered by the daily allowance, which is already in the fare."),
    Q("Can we do the Golden Triangle in three days?", "It is possible if you sleep once in Agra and once in Jaipur, but you see hardly anything of Delhi. After a flight from Ireland it is too much."),
    Q("Which city should come first?", "Delhi, because you land there. After that, go to Agra or Jaipur first depending on which day is a Friday."),
    Q("Is the Golden Triangle a good first trip to India?", "Yes. Distances are short, hotels are easy to find and you see three very different cities."),
    Q("What is the best month?", "November, February and March are the easiest. October is good too, apart from the crowds in Diwali week."),
    Q("Can we add Varanasi?", "Yes, by flight or train. By road it is a full day from Agra, so we suggest the taxi for the triangle only."),
    Q("Is there a map of the Golden Triangle in India?", "Any online map will show it: enter Delhi, Agra, Jaipur and Delhi as four stops. We also send the route with your quote."),
    Q("Can I drive the route myself?", "It is legal with the right permit, but traffic, signs and parking are hard for visitors. A car with a driver often costs no more than a rental."),
    Q("Are the roads good?", "Mostly wide highways and an expressway. The last kilometres into Agra and Jaipur are slow."),
    Q("How many hours a day are we in the car?", "Four to six on travel days and one to two on city days."),
    Q("What should we wear?", "Light clothes that cover shoulders and knees, shoes that come off easily, and a warm jacket from December to early February."),
    Q("Can vegetarians eat well?", "Very well. Rajasthan and Delhi are among the best places in the world for food without meat."),
    Q("Is Jaipur worth two nights?", "Yes. One full day is the minimum for Amber Fort and the old town."),
    Q("Can we end the tour in Jaipur?", "Yes. Your quote then includes the empty return of the car to Delhi."),
    Q("Do you offer a luxury version?", "We can provide an Innova Crysta and match your palace hotels. You book the hotels yourself, so you see the real room price."),
    Q("What if one of us falls ill?", "Tell the driver and our office. We help you to find a doctor and move the next drive if the hotels allow it."),
    Q("When should we book the taxi?", "Three to four weeks ahead for normal weeks, and two months ahead for Holi, Diwali and Christmas."),
  ],
}
