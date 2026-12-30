import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, img, type LkPage } from "./shared"

// Vehicle prices: published rate × 250 km a day + ₹500 a day. Hotel, food and flight figures are our own estimates and are marked as such.
// ₹1 = LKR 3.576; US$1 = about LKR 333.5 (29 December 2026). Keywords: Google Keyword Planner, Sri Lanka, December 2026.
export const tourCost: LkPage = {
  slug: "india-tour-packages-from-sri-lanka",
  navTitle: "India tour packages and cost from Sri Lanka",
  navNote: "Package or own plan, budgets for a couple, a family and a group, five routes and questions to ask",
  metaTitle: "India Tour Packages 2027 from Sri Lanka: Cab Cost in LKR",
  metaDescription: "India tour packages from Sri Lanka in 2027: what is included, hotel classes, and the real cab and van cost in LKR for couples, families and groups.",
  h1: "India Tour Packages 2027",
  h1Tagline: "Cab and Van Cost in LKR",
  h1Stacked: true,
  h1Plain: true,
  guide: true,
  primaryKeyword: "india tour packages from sri lanka",
  ctaHeading: "Get the transport price for your plan",
  intro: "What do **India tour packages from Sri Lanka** really cost, and what do they leave out? This page puts flights, visa, hotels, car, food and tickets on the table in Sri Lankan rupees. You will find sample budgets for a couple, a family of four and a **group tour** of twelve, five **North India tour** routes and the questions to ask before you pay a deposit.",
  quick: {
    q: "How much does a trip to India cost from Sri Lanka?",
    a: "For **North India**, a couple who share a mid-range hotel and a private sedan for **five days** should plan about **₹55,000 to 60,000 (LKR 197,000 to 215,000) for both together, without flights**. A family of four needs roughly **₹85,000 (LKR 304,000)**. The largest saving is a full vehicle: in a 12-seat Tempo Traveller, five days of transport cost only about **LKR 8,940 per person**. The e-Tourist Visa adds **US$10 or US$25** each.",
  },
  hero: img("uae/large-tour-group-taj-mahal-agra", 841, 561, "A large tour group at the Taj Mahal", "Rows of travellers of different ages posing for a group picture on the red stone path in front of the Taj Mahal"),
  sections: [
    S("What India tour packages from Sri Lanka normally include",
      "The word \"package\" has no fixed meaning. Two offers with the same title can be different by half. Put every offer into this table before you compare the price.",
      table(
        ["Item", "Often included", "Often extra"],
        [
          ["Flight", "Sometimes, with a small bag", "Extra kilos, seats, meals"],
          ["Visa", "Help with the form", "The government fee"],
          ["Hotel", "Shared room with breakfast", "Single room, New Year dinner"],
          ["Transport", "Coach or car on the main route", "Evening trips, detours, airport at odd hours"],
          ["Meals", "Breakfast, sometimes dinner", "Lunch, water, tea"],
          ["Tickets", "Rarely", "Monuments, shows, shuttles"],
          ["Guide", "On some days", "Local guides, tips"],
          ["Taxes", "Not always", "GST, state tax"],
        ],
        "Ask for this list in writing. A good agent answers within a day."
      ),
      "Three words deserve special care: \"from\", \"optional\" and \"subject to\". They are honest words, but they belong to the seller and not to you."
    ),
    S("Private cab instead of a package: 2027 price per vehicle",
      "A package hides the transport cost in one sum. Here it stands alone, so you can hold it against any agency offer.",
      fleetTable("lk", [5, 8], "2027 rates per vehicle with 250 km a day and ₹500 a day for the driver. ₹1 is about LKR 3.576. Tolls, parking, state tax and GST are extra."),
      "Multiply the days, divide by your group and add hotels and food. If the package is still cheaper, look closely at the hotel area and the number of shopping stops."
    ),
    S("Package tour or own plan: which one suits you?",
      h3("Choose a guided package if"),
      ol(
        "you travel alone and want company,",
        "your parents wish for Sinhala or Tamil commentary,",
        "you go on a pilgrimage with monks and a fixed programme, or",
        "nobody in the family likes to organise."
      ),
      h3("Plan it yourself if"),
      ol(
        "you are four or more and can fill a car,",
        "you want to stay longer where it is beautiful,",
        "you have small children who need breaks, or",
        "you have special food or health needs."
      ),
      "There is a middle way, and many of our guests take it. They buy the flight, choose hotels online and book a **car with a driver** for the days on the road. The driver knows the route, the toilets and the traffic, and nobody waits for thirty strangers to finish shopping.",
      "Go India Cab sells this last part only. We do not sell flights or hotels, so we have no reason to praise one kind of trip above another."
    ),
    S("India tour cost: the five parts of every budget",
      "Whatever route you choose, the money goes into five boxes.",
      ol(
        "**Getting there:** flight and baggage.",
        "**Getting in:** visa and insurance.",
        "**Sleeping:** hotel per room, not per person.",
        "**Moving:** car, driver, tolls and parking.",
        "**Living:** food, tickets, tips and shopping."
      ),
      "Two of them, sleeping and moving, are shared. That is why one person alone pays so much and a family so little per head. Before you ask \"how much is India?\", ask \"how many are we?\"",
      "The exchange rate used here is **₹1 = about LKR 3.58**. If it moves by five percent, your total moves with it. Keep ten percent aside. If you do not need it, it becomes a sari."
    ),
    S("Flights from Colombo to India: how to pay less",
      "Delhi is the best gateway for the north, and Chennai or Trivandrum for the south. We do not quote air fares here, because any number would be wrong by next week. What stays true is the pattern.",
      ol(
        "The April New Year, August holidays and the last two weeks of December are the most expensive times.",
        "Tuesday and Wednesday departures are often cheaper than Friday.",
        "A non-stop flight saves a night of hotel and a day of nerves. Include that in your sum.",
        "Compare with bags. A bare ticket plus 30 kg can cost more than a full-service one.",
        "Two single tickets, in through Delhi and out through Varanasi or Lucknow, can save a long drive back."
      ),
      "The last idea is useful for pilgrims. You end the trip close to the sacred places and pass immigration in Delhi or another airport on the way out. Leave at least four hours for such a connection.",
      "Book after your passport check, and choose a fare that can be changed until the visa is approved. Our [India visa guide](" + L.visa + ") has a full timetable."
    ),
    S("Hotels in India: what the stars mean",
      "Star ratings in India tell you about equipment, not about cleanliness or friendliness. A tidy two-star hotel can be a better home than a tired four-star.",
      table(
        ["Class", "Per room and night", "In LKR", "Expect"],
        [
          ["Simple", "₹1,200 to 2,500", "4,290 to 8,940", "Clean bed, small bathroom, bucket or shower"],
          ["Mid-range", "₹3,000 to 6,000", "10,730 to 21,460", "Lift, breakfast, air conditioning, English at the desk"],
          ["Comfort", "₹6,000 to 12,000", "21,460 to 42,910", "Pool or garden, good restaurant"],
          ["Palace or luxury", "from ₹15,000", "from 53,640", "A memory for life"],
        ],
        "Our estimates for two people in normal weeks. Big cities, New Year and festival days cost more."
      ),
      "For three people, ask about an **extra bed**; it is usually a mattress on the floor or a folding bed. For five, two rooms with a connecting door are better than one \"family suite\" that nobody can describe.",
      "One old trick still works: spend less on the nights when you arrive late and leave early, and more on one special night in the middle."
    ),
    { photo: img("my/two-guests-driver-innova-crysta", 1340, 1340, "Two guests with their driver and an Innova Crysta", "Woman in a striped summer dress and man in a striped T-shirt standing with their driver in white in front of a black Innova Crysta"), ...S("Car and driver in India: a cost you can calculate",
      "A private car in North India has a simple formula. Multiply the **rate per kilometre by 250 km for each day**, or by the real distance if it is longer, and add **₹500 per day** for the driver. Fuel is included.",
      ol(
        "**Sedan for up to 4:** ₹11 per km, so ₹3,250 a day, about LKR 11,620.",
        "**Ertiga for up to 6:** ₹14 per km, ₹4,000 a day, about LKR 14,300.",
        "**Innova Crysta for up to 6:** ₹16 per km, ₹4,500 a day, about LKR 16,090.",
        "**Tempo Traveller for 12:** ₹22 per km, ₹6,000 a day, about LKR 21,460."
      ),
      "Tolls, parking, state entry tax and GST are added. On the classic circle to Agra and Jaipur they are a modest amount; in the Himalaya and on routes through several states they are higher. We list them in the quote where we can.",
      "The driver takes care of their own food and bed. You do not need to invite them to each meal, although a cup of tea together on a long road is a good Sri Lankan habit, and it is always appreciated.") },
    S("India tour budget for a couple: five days",
      "Delhi, Agra and Jaipur, sedan, mid-range hotels, no luxury and no suffering.",
      table(
        ["Item", "Rupees", "LKR"],
        [
          ["Sedan, 5 days", "₹16,250", "58,110"],
          ["Tolls, parking, taxes", "about ₹4,000", "14,300"],
          ["Hotels, 4 nights at ₹4,500", "₹18,000", "64,370"],
          ["Food and water", "about ₹10,000", "35,760"],
          ["Tickets with SAARC rates", "about ₹4,000", "14,300"],
          ["Tips and small things", "about ₹3,500", "12,520"],
          ["Total for two", "about ₹55,750", "about 199,360"],
        ],
        "Without flights, visa and shopping. Hotel, food, toll and tip figures are our estimates."
      ),
      "That is about LKR 99,700 per person. Two friends who accept simple rooms and vegetarian lunches can cut it to around LKR 75,000 each.",
      "The ticket line is so low because of your passport. At the Taj Mahal you pay ₹540 where other foreign visitors pay ₹1,100. See the table in our [Taj Mahal guide](" + L.taj + ")."
    ),
    { photo: img("uae/family-garlands-beside-car", 900, 1600, "A family welcomed with marigold garlands", "Man with a beard, a woman and two girls wearing yellow marigold garlands beside a white car with palm trees behind"), ...S("India tour budget for a family of four: five days",
      "Two adults and two children on the same route need an **Ertiga** with space for bags, and either one large room or two small ones.",
      ol(
        "**Ertiga, 5 days:** ₹20,000, or LKR 71,520.",
        "**Tolls, parking, taxes:** about ₹4,500, or LKR 16,090.",
        "**Hotels, 4 nights at ₹7,500 for the family:** ₹30,000, or LKR 107,280.",
        "**Food:** about ₹18,000, or LKR 64,370.",
        "**Tickets:** about ₹5,500, or LKR 19,670.",
        "**Tips, treats and one puppet:** about ₹7,000, or LKR 25,030."
      ),
      "Together this is **about ₹85,000, or LKR 304,000**, without flights. Each person costs around LKR 76,000.",
      "Children pay less than you fear. Under-15s enter the Taj Mahal free, hotels often let small children share the bed, and portions in restaurants are large. What they do cost is time, so add one pool afternoon. It is the cheapest way to save a holiday.",
      "Ask for a child seat before you confirm the car. Many Indian vehicles do not carry one, and we can only tell you after checking.") },
    S("India group tour budget: twelve people, ten days",
      "This is the classic temple or club trip, with a Tempo Traveller on a pilgrimage loop of about 2,700 km.",
      table(
        ["Item", "For the group", "Per person in LKR"],
        [
          ["12-seat Tempo Traveller", "₹64,400", "19,190"],
          ["Tolls, parking, state taxes, GST", "about ₹20,000", "5,960"],
          ["Simple rooms, 9 nights, shared", "about ₹97,200", "28,970"],
          ["Vegetarian meals", "about ₹72,000", "21,460"],
          ["Guides, donations, tickets", "about ₹24,000", "7,150"],
          ["Total", "about ₹277,600", "about 82,730"],
        ],
        "Rooms: six doubles at ₹1,800. Meals: ₹600 per person and day. All except the vehicle are estimates."
      ),
      "Twelve seats for twelve people means bags on the roof or on laps. A **16-seat vehicle** costs ₹72,500 for the same loop, only about LKR 2,410 more per head, and everyone sleeps better. For a bigger group, look at [bus rental in Delhi](/bus-rental-in-delhi).",
      "The route itself, with visa advice for Lumbini, is in our [Dambadiva guide](" + L.dambadiva + ")."
    ),
    S("Five North India tour routes, from short to long",
      table(
        ["Route", "Days on the ground", "Sedan", "Best for"],
        [
          ["Delhi only", "3", "₹6,000 (LKR 21,460)", "Shopping, first taste"],
          ["Delhi, Agra, Jaipur", "5", "₹16,250 (LKR 58,110)", "First-time visitors"],
          ["Shimla and Manali", "7", "₹22,750 (LKR 81,350)", "Snow, families"],
          ["Dambadiva loop", "10", "₹34,700 (LKR 124,090)", "Pilgrims"],
          ["Agra, Jaipur and the hills", "11", "₹35,750 (LKR 127,840)", "People with a long holiday"],
        ],
        "Vehicle with driver only. The Delhi price uses the 8-hour city package."
      ),
      ol(
        "For the city, read [three days in Delhi](" + L.delhi + ").",
        "For the triangle, compare our [4-day](/golden-triangle-4-days) and [6-day](/golden-triangle-6-days) versions.",
        "For cold air, open [Shimla and Manali](" + L.hills + ")."
      ),
      "People who visit India for the first time tend to choose one route too many. Pick the one that made you want to go, and give it a day more than you think it needs."
    ),
    S("North or south India first?",
      "South India is closer, and for many Sri Lankans it is also closer to the heart: Tamil Nadu's temples, Kerala's backwaters, the shrine at Velankanni, shopping in Chennai. The food is familiar, winters are warm and flights are short.",
      "North India is the India of the Mughals, the Buddha and the Himalaya. It is bigger, colder, louder and stranger. That is exactly why people cross the whole country to see it.",
      ol(
        "**Four days or fewer:** go south.",
        "**A week or more:** go north.",
        "**With very old parents:** south in any month, north only in February, March or November.",
        "**For snow or the sacred Buddhist places:** only the north will do."
      ),
      "Our vehicles start in Delhi and the north. For Chennai, Madurai or Kochi, a local operator will be cheaper and better informed, so please book there."
    ),
    S("Cheap and expensive months for an India tour",
      table(
        ["Season", "Price level", "Comment"],
        [
          ["November to mid-December", "High", "Fine weather, many foreign groups"],
          ["Christmas to New Year", "Highest", "Special dinners become compulsory in many hotels"],
          ["January", "Medium", "Fog in the plains, good offers after the 5th"],
          ["February, March", "High", "Our favourite weeks"],
          ["April to June", "Low in the plains, high in the hills", "Hot; start early"],
          ["July to September", "Low", "Rain, green gardens, big discounts"],
        ],
        "General pattern for hotels. Car rates per kilometre stay the same through the year with us."
      ),
      "Two Indian dates move the market as well: **Diwali** in October or November, and long weekends around 26 January and 15 August. Local families fill the roads to Agra and the hills on those days.",
      "If your leave is fixed in April or August, do not cancel the dream. Choose better hotels at lower prices, see the monuments at sunrise and enjoy the pool at noon."
    ),
    S("Twelve questions before you pay a deposit",
      ol(
        "What is the full name and registered address of the company?",
        "Is the price per person in a shared room, and for how many people?",
        "Which hotels exactly? Names, not \"or similar\".",
        "How many travellers are on the bus?",
        "Who meets us at the airport, and what happens if the flight is late?",
        "How many hours do we drive on the longest day?",
        "Which entrance fees are included, and are they SAARC tickets?",
        "How many shopping stops are planned?",
        "Is the visa fee included, and which type of visa?",
        "What do we lose if someone falls ill before departure?",
        "Is there a contact person in India who answers at night?",
        "Can I see the terms before I pay?"
      ),
      "Send the list by email or message. The way a company answers tells you more than its photographs. Silence at question eight is also an answer."
    ),
    S("India tour package red flags",
      h3("The price that is too beautiful"),
      "If an offer costs less than the flight and the rooms together, the difference returns later as shopping commission, compulsory tips or \"unexpected\" fees.",
      h3("The payment that leaves no trace"),
      "Transfers to a private person, no invoice, no contract. If something goes wrong, you have a voice message and nothing else.",
      h3("The hotel with a changing name"),
      "Search the hotel on a map, check the newest reviews and phone the reception once.",
      h3("The clock that is always running out"),
      "\"Only today\" is used every day. Sleep one night over every decision above LKR 100,000.",
      "This advice applies to us too. Check our reviews, ask for a written quote and pay only the 15% advance before the trip."
    ),
    { photo: img("uae/couple-dinner-hotel-restaurant-india", 1400, 1000, "Dinner with cake at a hotel in India", "Couple laughing across a hotel restaurant table with a small iced cake between them"), ...S("Where to save and where to spend",
      "Saving on the wrong thing makes a holiday expensive. This is how we would divide the money.",
      h3("Save on"),
      ol(
        "lunch, because busy vegetarian places are excellent and cheap,",
        "bottled water, bought by the box and kept in the car,",
        "souvenirs, bought on the last day when you know the prices, and",
        "the number of cities. Each one costs a day and a hotel change."
      ),
      h3("Spend on"),
      ol(
        "a hotel close to the Taj Mahal for the sunrise,",
        "one size of car larger than you strictly need,",
        "a licensed guide at one great place, and",
        "a dinner to celebrate, with cake if somebody has a birthday."
      ),
      "At home, nobody tells the neighbours about the ₹300 saved on parking. They tell them about the sunrise, the long dinner and the wrong turn that became the best hour of the trip.") },
    S("Money on the road: cards, cash and receipts",
      "Take three kinds of money: a card, a second card from another bank, and US dollars. Change dollars in the city and not at the airport, where the rate is poor. Exchange only small amounts at a time, and keep the receipt.",
      ol(
        "Tell your bank the travel dates so that the card is not blocked.",
        "Ask about the foreign transaction fee. Two or three percent is common.",
        "If a machine offers to charge you in LKR, refuse and choose Indian rupees.",
        "Keep notes of ₹10, ₹20 and ₹50 for shoes, toilets and tea.",
        "Ask your bank about Sri Lanka's current limits on taking foreign currency out."
      ),
      "Divide the cash between two people. For the car, you pay 15% to reserve and the rest as agreed in the quote. Ask for a receipt each time, whether you pay a driver, a guide or a hotel."
    ),
    S("Hidden costs of India tour packages",
      "Not all extra costs are a trick. Some are simply forgotten. Read the list once, and you will not be surprised at a counter.",
      table(
        ["Cost", "Rough size", "How to keep it small"],
        [
          ["Extra baggage", "Depends on the airline", "Buy it online before the airport"],
          ["Early check-in", "Half a night to a full night", "Ask for a luggage room and a shower"],
          ["Water, 2 litres each per day", "₹40 to 80", "Buy a box of large bottles"],
          ["Camera and shoe fees", "₹10 to 50 a time", "Carry coins and small notes"],
          ["Room heater in winter", "₹200 to 500 a night", "Agree on it when you book"],
          ["Roaming", "Depends on your network", "Buy a pack before you leave"],
          ["Late flight home", "One more meal, sometimes a day room", "Share one room for the whole family"]
        ],
        "Our estimates for ordinary hotels and shops."
      ),
      "Then there is the cost of tiredness. After two long days people order the expensive dinner in the hotel, take the first taxi and buy the first shawl. A plan with some empty hours is not lazy. It saves money."
    ),
    S("A real comparison: how to test a package in ten minutes",
      "Imagine an offer: five days, Delhi, Agra and Jaipur, twenty people on a coach, a price per person \"with flights\". Is it good or bad? Do this with a pencil.",
      ol(
        "Look up the same flight for the same dates, with the same baggage. Write the price down.",
        "Look up the named hotels for two people, and divide by two.",
        "Take our car price for five days, and divide it by the number of people in **your** family.",
        "Add LKR 7,000 to 9,000 per person and day for food, tickets and tips, or less if you eat simply.",
        "Add it all up and put the package price next to it."
      ),
      "If the package is a little cheaper, look at what you give up: your own times, your own stops and quiet mornings. If it is much cheaper, look again at the star beside the price. If it is dearer, ask what the guide and the meals are worth to you. For some families the answer is \"a lot\", and that is a perfectly good reason to join."
    ),
    S("Special budgets: medical trips, shopping trips and students",
      "**Medical trips** follow other rules. You stay longer in one place, need a room near the hospital and use the car for short runs. Ask the hospital's international desk for a written estimate, and apply for the medical visa rather than the tourist one. Daily local packages for Delhi begin at ₹2,000 for a sedan.",
      "**Shopping trips** need less hotel and more baggage. Two people with 40 kg each and an Ertiga for two days can finish a whole family's list. Think about customs rules on the way home before you fall in love with the sixth bedspread.",
      "**Students and clubs** can travel on a small budget with dormitories, trains and a Tempo Traveller for the day trips. Share a [12-seat vehicle from Delhi](/tempo-traveller-on-rent-in-delhi) and the cost per head becomes smaller than a bus ticket on a tourist coach.",
      "**Solo travellers** pay the most per person for a private car. For them, trains and day tours are often wiser, and we will tell you so if you ask."
    ),
    S("Which India tour package fits which traveller?",
      table(["Traveller","Better choice","Why"], [["Couple on a first trip, 5 days","Private car, own hotels","Free pace, easy to plan"],["Family with small children","Private car, short stages","Stops whenever they are needed"],["Parents above 70","Package with a tour leader, or a car with fewer places","Help with forms, meals and walking"],["Temple group of 25","Pilgrimage package","Rooms, meals and rites in one hand"],["Twelve friends","Tempo Traveller and own hotels","Everybody in one vehicle"],["One person alone","Shared group tour","A private car for one is expensive"]], "General advice; your own plans may point another way."),
      "Do not compare a package price per person with a car price per vehicle. Turn both into one total for your whole party, then add what each offer leaves out."
    ),
    S("North India tour package or South India tour package?",
      "A **North India tour package** usually means Delhi, Agra and Jaipur, sometimes with Varanasi or the hills. A **South India tour package** covers temples in Tamil Nadu or the backwaters of Kerala, and flights from Colombo are shorter.",
      "Travellers from Sri Lanka will find southern food and climate familiar. The north feels like a different country: cold winters, Mughal forts, marble and mustard fields. If you have seen Chennai or Madurai already, the north gives you more that is new.",
      "Our cars start from Delhi, so we can quote only for the northern part. For a sedan, the calculation is easy: 250 km a day at ₹11 plus ₹500 for the driver makes **₹3,250 a day, about LKR 11,600**, before tolls, parking and state tax."
    ),
    S("Group tour to India from Sri Lanka: who does what?",
      "A **group tour** runs smoothly when four jobs have four names beside them.",
      ol("**One person for papers:** passports, visas and arrival cards.", "**One person for money:** a common purse for tickets, tips and tea.", "**One person for rooms:** the hotel list and who shares with whom.", "**One person for the driver:** one phone number, one plan for the next morning."),
      "The driver should not receive five different wishes from five people. Decide together at dinner, then send him one message."
    ),
    S("Plan your own India tour in one evening",
      ol(
        "Write down the one thing that everyone wants to see.",
        "Count the days on the ground, without the flight days.",
        "Choose one route from the table above and cross out one stop.",
        "Count heads and suitcases, and pick the vehicle.",
        "Add hotels at the level you like, then ten percent for surprises.",
        "Compare the total with two package offers.",
        "Sleep on it, and then book the flight."
      ),
      "For step four, a message to us on [WhatsApp](" + WA + ") is enough. Send the dates, the number of people and the route, and we answer with a written price for the vehicle. You can use our number to test any package, even if you never book with us.",
      "Vehicle photos, rates and booking terms are on the main page: [private car with driver in India for Sri Lankan travellers](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Do you organise India group tours from Sri Lanka?", "No fixed departures. If you already have a group, we provide a Tempo Traveller or several cars with drivers."),
    Q("What is the cheapest way to visit India from Sri Lanka?", "South India by a low-cost flight with trains and simple rooms. For the north, share a full vehicle and travel outside November to March."),
    Q("How much money do I need for 5 days in India?", "About LKR 100,000 per person for a couple with a private car and mid-range hotels in North India, without flights, visa and shopping."),
    Q("Are India tour packages from Sri Lanka worth it?", "Yes, for solo travellers, first-timers who want a guide and pilgrim groups. Families of four or more often pay a similar amount for a private trip."),
    Q("Do packages include the India visa?", "Many include only help with the form. Ask whether the government fee of US$10 or US$25 is part of the price."),
    Q("How many days are ideal for a first India trip?", "Five to seven days on the ground. That is enough for Delhi, Agra and Jaipur at a pleasant speed."),
    Q("Which is the best time for a North India tour?", "February, March and November. December and January are cool, but fog can delay flights and drives."),
    Q("Can I book only a car with driver and arrange hotels myself?", "Yes. That is exactly what we offer. The driver takes you to the hotels you have chosen."),
    Q("Is it cheaper to book the car from Sri Lanka or on arrival?", "Booking ahead gives you time to compare and a written price. On arrival you decide while tired, and that is rarely cheaper."),
    Q("How much should we tip a driver?", "It is voluntary. Many guests give ₹300 to 500 per day for the whole car when they are happy with the service."),
    Q("Do children get discounts on tours?", "Often on rooms and tickets. A private car has one price for the vehicle, whatever the age of the passengers."),
    Q("What is not included in a Go India Cab fare?", "Tolls, parking, state taxes, GST, night charges where they apply, hotels, food, guides and entrance tickets."),
    Q("Can one trip combine the Taj Mahal and Bodh Gaya?", "Yes, in ten to twelve days by road, or in eight with a flight between Delhi and Varanasi or Gaya."),
    Q("Can I pay in Sri Lankan rupees?", "Our fares are in Indian rupees. The LKR figures here only help you to plan. Ask us which payment methods work for your card."),
    Q("How early should I book a North India tour?", "Two months for the winter season, three to four weeks in other months. Large vehicles need the most time."),
    Q("Do I need travel insurance for India?", "It is not a legal requirement for tourists, but we strongly recommend it, above all for parents and for trips to the mountains."),
  ],
}
