import { ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, TOURS, AIRPORT, TEMPLES, KRISHNA, RAJASTHAN, VISA, TAJ, TRIANGLE, fare, rand, img, type ZaPage } from "./shared"

// Checked 1 January 2027. Tempo Traveller day outside Delhi = 250 km x rate + ₹500: 9 seats 5,500 / 12 seats 6,000 / 16 seats 6,750 / 20 seats 7,500 / 26 seats 8,500.
// Delhi 8 h / 80 km packages and Urbania prices: src/data/blogExtras/bestCab.ts. Coach prices: /bus-rental-in-delhi.
// Haridwar Ardh Kumbh dates come from travel sites: RECHECK with the Uttarakhand government.
const each = (rupees: number, people: number) => `about ${rand(rupees / people)}`

export const groupTours: ZaPage = {
  slug: "india-group-tours-minibus-hire",
  navTitle: "India group tours and minibus hire",
  navNote: "Tempo Traveller with driver for 6 to 50 people: cost per person in rand, routes and planning",
  metaTitle: "India Group Tours: Minibus & Tempo Traveller Hire in Rand",
  metaDescription: "India group tours from South Africa by private minibus: Tempo Traveller taxi with driver, 9 to 26 seats, from ₹5,500 (R1,062) a day. Routes and costs.",
  h1: "India Group Tours by Minibus",
  h1Tagline: "Tempo Traveller Taxi with Driver",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "india group tours",
  ctaHeading: "Get a minibus price for your group",
  intro: "A temple society from Chatsworth, a school from Lenasia, three generations of one family: when people from South Africa travel to India, they often travel together. For **India group tours** of that kind you do not need a ready-made coach trip. You need one good vehicle. We provide a **minibus or Tempo Traveller taxi with its own driver** from Delhi, and you decide where it goes.",
  quick: {
    q: "How much does a minibus with driver cost for a group in India?",
    a: `A Tempo Traveller with **9 seats costs ${fare(5500)} a day**, one with **12 seats ${fare(6000)}**, **16 seats ${fare(6750)}** and **26 seats ${fare(8500)}**. This includes 250 km a day, fuel and the driver. Ten people in a 12-seater pay **about ${rand(600)} each per day**. Tolls, parking, state tax and GST are extra.`,
  },
  hero: img("/guest-photos/eight-guests-with-marigold-garlands-beside-group-van.jpg", 1200, 900, "A group with their minibus", "Eight travellers with yellow and orange garlands standing in front of a long white minibus"),
  sections: [
    S("Find your vehicle: count people first, then suitcases",
      "The number in the name of a Tempo Traveller is the number of passenger seats. It says nothing about luggage. People who fly from South Africa usually bring 23 kg or more each, and go home with more than they brought. So we plan with empty seats.",
      table(
        ["Travellers", "Vehicle to book", "Price per day", "Each person"],
        [
          ["6 to 7", "[9-seater](/9-seater-tempo-traveller-in-delhi)", fare(5500), each(5500, 7)],
          ["8 to 10", "[12-seater](/12-seater-tempo-traveller-in-delhi)", fare(6000), each(6000, 10)],
          ["11 to 14", "[16-seater](/16-seater-tempo-traveller-in-delhi)", fare(6750), each(6750, 14)],
          ["15 to 18", "[20-seater](/20-seater-tempo-traveller-in-delhi)", fare(7500), each(7500, 18)],
          ["19 to 24", "[26-seater](/26-seater-tempo-traveller-in-delhi)", fare(8500), each(8500, 24)],
        ],
        "Per person at the higher number of travellers. 250 km and driver allowance included; tolls, parking, state tax and GST extra."
      ),
      "Going from 12 to 16 seats costs only " + rand(750) + " more a day for the whole group. If you are ten adults with big cases, that is money well spent."
    ),
    S("Complete rate list, from sedan to 26-seater",
      fleetTable("za", [5, 7], "Price per vehicle. R1 is about ₹5.18 (1 January 2027). Tolls, parking, state tax and GST are extra."),
      "Sometimes two smaller cars are better than one minibus. A group of eight could take two Innova Crystas at " + fare(9000) + " a day. That costs more than a 12-seater at " + fare(6000) + ", but each car can go its own way in the afternoon. Tell us how your group likes to travel and we will say which we would choose."
    ),
    S("India group tours from South Africa: join one or make your own?",
      "Tour companies in Durban and Johannesburg sell escorted group departures with flights. They are a sound choice for many people. Here is how they differ from hiring your own minibus.",
      table(
        ["", "Escorted group tour", "Own group with our minibus"],
        [
          ["Fellow travellers", "Strangers at first", "Your own people"],
          ["Flight and hotel", "In the price", "You book them, or your agent does"],
          ["Date", "A few departures a year", "Any date"],
          ["Programme", "Fixed", "Yours, and it can change"],
          ["Price", "Per person", "Per vehicle, shared by all"],
          ["Leader", "Supplied", "Someone from your group"],
          ["Best size", "1 or 2 people", "6 people and more"],
        ]
      ),
      "**Travelling alone?** Then join an escorted tour, or find five friends first. A minibus for one person makes no sense, and we will tell you so. For a couple, a normal [taxi in India with driver](" + HUB + ") is cheaper.",
      "Agents are welcome. If you run tours yourself, you can hire only the vehicle from us and keep your own hotels, guide and name on the programme."
    ),
    {
      ...S("Temple group: seven days on the Ganges",
        "This is the route that prayer groups and families ask for most. It starts and ends in Delhi.",
        table(
          ["Day", "Route", "Focus"],
          [
            ["1", "Delhi to Lucknow, 550 km", "Long drive, early night"],
            ["2", "Lucknow to Ayodhya, 140 km", "Ram Mandir and the Saryu ghats"],
            ["3", "Ayodhya to Varanasi, 220 km", "Evening Ganga Aarti"],
            ["4", "Varanasi", "Sunrise boat, Kashi Vishwanath, Sarnath"],
            ["5", "Varanasi to Prayagraj, 125 km", "Sangam by boat"],
            ["6", "Prayagraj to Agra, 480 km", "Travel day"],
            ["7", "Agra to Delhi, 230 km", "Taj Mahal at sunrise"],
          ],
          `Seven days: 12-seater ${fare(42000)}, 16-seater ${fare(47250)}, 26-seater ${fare(59500)}, each with up to 1,750 km.`
        ),
        "Ten people in the 12-seater pay about " + rand(4200) + " each for the whole week of driving. Do not let day seven fall on a Friday, because the Taj Mahal is closed then.",
        "**Good to know for the leader:** big vehicles cannot enter the old part of Varanasi. The group walks or takes e-rickshaws for the last stretch to the ghats. Phones, bags and leather belts go into lockers at the large temples. Ask elders to wear slip-on shoes. Temple entry rules and festival dates are in our [Varanasi and Ayodhya temple tour](" + TEMPLES + ") guide."
      ),
      photo: img("/guest-photos/varanasi-ganga-boat-ride-group-of-travellers.jpg", 1600, 1068, "A group on a boat in Varanasi", "Around thirty young travellers sitting close together in a boat on the Ganges with the ghats of Varanasi behind them"),
    },
    S("Haridwar, Rishikesh and Vrindavan for a shorter prayer trip",
      "Five days are enough for three holy towns without a long haul.",
      ol(
        "**Day 1:** Delhi to Haridwar, 220 km. Aarti at Har Ki Pauri in the evening.",
        "**Day 2:** Rishikesh, ashrams, the riverbank and a yoga class for those who want one.",
        "**Day 3:** Back past Delhi to Vrindavan. This is the long day.",
        "**Day 4:** Vrindavan and Mathura, with a rest at midday when the temples close.",
        "**Day 5:** Return to Delhi, or one hour further to Agra."
      ),
      `A 16-seater costs ${fare(33750)} for these five days, which is about ${rand(33750 / 14)} each for fourteen people.`,
      "**2027 is a special year in Haridwar.** The Ardh Kumbh is announced for 14 January to 20 April. Large vehicles are kept far from the river on the main bathing days, and rooms cost much more. A group of elders will be happier before or after. If you go for the Kumbh itself, book the minibus and the beds several months ahead."
    ),
    {
      ...S("School and youth group: Golden Triangle in five days",
        "For learners, the loop of Delhi, Agra and Jaipur has the best mix of history, colour and short drives. A 20-seater costs " + fare(37500) + " for five days and a 26-seater " + fare(42500) + ". With 24 people in the larger one, that is about " + rand(42500 / 24) + " each.",
        "The day plan, tickets and school holiday dates are in our guide to the [Golden Triangle India tour by taxi](" + TRIANGLE + "). For the group leader, these points matter more:",
        ol(
          "One adult for every eight to ten learners, and one adult who sits by the door.",
          "A printed list with names, rooms, allergies and a parent's number.",
          "A count of heads each time the minibus moves. Use numbers, not names.",
          "Children under 15 enter the Taj Mahal free with proof of age, so collect the passports the evening before.",
          "A rule about street food, agreed with parents before you fly."
        ),
        "Ask monuments about student rates. They change, and often need a letter from the school."
      ),
      photo: img("/guest-photos/taj-mahal-agra-youth-group.jpg", 1200, 900, "A large youth group at the Taj Mahal", "More than sixty young people sitting and standing together on the garden path in front of the Taj Mahal"),
    },
    S("Muslim group: Delhi, Agra, Jaipur and Ajmer Sharif",
      "For jamaats and families from Gauteng and KwaZulu-Natal, one loop joins Mughal history with the best-known dargah in India.",
      table(
        ["Day", "Places", "Overnight"],
        [
          ["1", "Jama Masjid, Nizamuddin Dargah", "Delhi"],
          ["2", "Agra Fort, Taj Mahal before sunset", "Agra"],
          ["3", "Fatehpur Sikri with the tomb of Salim Chishti, Jaipur", "Jaipur"],
          ["4", "Ajmer Sharif, about 135 km from Jaipur", "Ajmer or Jaipur"],
          ["5", "Return to Delhi", "Flight or Delhi"],
        ]
      ),
      `Five days cost ${fare(30000)} in a 12-seater. Halal food is easy to find at every stop. Tell the driver your prayer times and he will plan the breaks around them. In Ajmer the minibus parks outside the bazaar, and the group walks about ten minutes or takes rickshaws. Dress rules and the Urs dates are on our [Rajasthan taxi tour](${RAJASTHAN}) page.`,
      "During Ramadan, expected from about 8 February to 9 March 2027, the evenings near Jama Masjid are wonderful and very crowded. Start early and rest in the afternoon."
    ),
    S("Family reunion and roots trip",
      "A large family has its own rhythm. Grandmother wants the temple, the teenagers want Wi-Fi, and someone is always looking for a charger. A private minibus copes with all of it, because nobody else is waiting.",
      "Families who visit an **ancestral village in Bihar or Uttar Pradesh** should split the trip. Fly to Varanasi, Lucknow or Patna and hire the vehicle there for the village days, or drive from Delhi in two stages. A 26-seater is too big for most village lanes. Two Innova Crystas reach places that a minibus cannot.",
      "Plan one day when the group separates. Half go shopping with one car, half stay at the hotel. It keeps the peace, and it costs less than you think."
    ),
    S("Yoga group, stokvel or circle of friends",
      table(
        ["Group", "Route that works", "Days"],
        [
          ["Yoga studio", "Delhi, Rishikesh for four nights, Delhi", "6"],
          ["Travel stokvel", "Delhi, Agra, Jaipur with two shopping days", "6"],
          ["Women's group", "Delhi, Agra, Jaipur, Udaipur", "8 to 9"],
          ["Retired colleagues", "Delhi, Agra, Ranthambore, Jaipur", "7"],
          ["Motoring or cricket friends", "Delhi, Amritsar, Shimla, Chandigarh", "8"],
        ]
      ),
      "**For a stokvel,** the fixed price per vehicle is practical. You know the amount months ahead and can divide it into monthly savings. Agree in writing what happens if someone drops out, because the minibus costs the same with one person less.",
      "In Rishikesh the vehicle is hardly needed once you have arrived. Ask us for a drop-off and a later pickup instead of six full days, and compare both prices. Our page on [Vrindavan, Haridwar and Rishikesh by taxi](" + KRISHNA + ") lists ashram stays and one-way rides.",
      "For the first meeting point after the flight, send every member the steps on the [Delhi airport taxi](" + AIRPORT + ") page. Small groups that fit in one car can start with our [India tours from South Africa](" + TOURS + ")."
    ),
    {
      ...S("Inside a Tempo Traveller: seats, air conditioning and comfort",
        "A Tempo Traveller is taller than a South African minibus taxi, and most adults can stand in the aisle. Seats recline, and there is air conditioning, a charging point and usually a small screen or music system. The last row sits above the rear axle, so give it to the young.",
        "The hills are slower in a minibus than in a car. Count on an extra hour for Shimla and two for Manali.",
        "A **Maharaja** version has fewer and wider armchairs. The newer **Force Urbania** is quieter, with larger windows and better suspension. For elders on a ten-day tour it is worth the extra money. Within Delhi, a 12-seat Urbania starts at ₹6,500 (R1,255) for eight hours and a 16-seater at ₹7,200 (R1,390). For longer tours we quote it by route.",
        "See pictures and seat numbers on [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi) and in our note on [Tempo Traveller seating](/blog/tempo-traveller-seating-capacity)."
      ),
      photo: img("/tempo/tempo-traveller-pushback-seats-interior.jpg", 960, 1280, "Seats in a Tempo Traveller", "Rows of purple and white recliner seats on both sides of a red aisle with coloured ceiling lights in a Tempo Traveller"),
    },
    S("More than 26 people: coach or two minibuses?",
      table(
        ["Group", "Option", "Guide price per day"],
        [
          ["27 to 35", "Mini coach", "₹8,000 to ₹10,000 (R1,544 to R1,931)"],
          ["36 to 50", "Full-size coach", "₹11,000 to ₹13,000 (R2,124 to R2,510)"],
          ["27 to 36", "Two 20-seat Tempo Travellers", fare(15000)],
        ],
        "Coach prices depend on season and route. Details: bus rental in Delhi."
      ),
      "A coach is comfortable on the expressway and has a proper hold for bags. It is a nuisance in Agra, Jaipur and Varanasi, where it has to park far away. Two minibuses cost more but can take two different speeds, which large groups with children and elders enjoy. Compare models on [bus rental in Delhi](/bus-rental-in-delhi)."
    ),
    S("Airport pickup when everybody lands at a different time",
      "Groups often arrive on two or three flights, one through Dubai and another through Doha. You have three options.",
      table(
        ["Arrival", "Best solution"],
        [
          ["All on one flight", "The minibus waits at Terminal 3"],
          ["Flights less than two hours apart", "First group has coffee, all leave together"],
          ["Flights on different days", "Single cabs to the hotel, the minibus starts next morning"],
        ]
      ),
      "Send us one list with names, flight numbers and mobile numbers. We match each arrival with a car. Each person needs their own visa and e-Arrival Card, even children. The 30-day visa is free for South African passports, and our [India visa for South Africans](" + VISA + ") guide can be forwarded to the whole group."
    ),
    S("Six-month planning calendar for the group leader",
      table(
        ["Before the trip", "Do this"],
        [
          ["6 months", "Agree on dates and budget, collect names, check passports"],
          ["4 to 5 months", "Book flights. Ask the airline for a group fare from ten people"],
          ["3 to 4 months", "Reserve the minibus and the hotels"],
          ["6 weeks", "Travel clinic, insurance for everybody"],
          ["3 weeks", "All visa applications sent"],
          ["1 week", "Room list, seat plan and one WhatsApp group"],
          ["3 days", "e-Arrival Cards, final flight list to us"],
        ],
        "For trips from October to March. In the low season two to three months are enough."
      ),
      "Name a deputy. If the leader falls ill in Agra, someone else must have the papers and our phone number."
    ),
    S("Budget per person: a worked example",
      `Take twelve friends on a six-day tour of Delhi, Agra and Jaipur in a 16-seater. The vehicle costs ${fare(40500)} in total.`,
      table(
        ["Cost", "For the group", "Each of 12"],
        [
          ["Minibus with driver, 6 days", fare(40500), rand(40500 / 12)],
          ["Taj Mahal with mausoleum", fare(15600), rand(1300)],
          ["Agra Fort", fare(7800), rand(650)],
          ["Tolls, parking, tax, GST", "in your quote", "divide by 12"],
          ["Guide, two half days", "ask locally", "divide by 12"],
          ["Hotels and meals", "your choice", "your choice"],
        ]
      ),
      "**Keep one kitty.** Each person puts in the same amount on day one, and the treasurer pays tolls, parking, water and tips from it. At the end you share what is left. It saves a hundred small discussions.",
      "Choose hotels with enough twin rooms on one or two floors, a breakfast that starts early and space for a minibus at the door."
    ),
    S("Ten days in North India: a route for a mixed group",
      "Some want temples, some want palaces, and one person wants to see snow. This plan gives each of them something and keeps long drives apart.",
      table(
        ["Day", "Route", "Drive"],
        [
          ["1", "Arrive in Delhi, rest", "Airport only"],
          ["2", "Delhi sights", "In the city"],
          ["3", "Delhi to Agra, sunset at the river", "230 km"],
          ["4", "Taj Mahal, Fatehpur Sikri, Jaipur", "240 km"],
          ["5", "Jaipur", "In the city"],
          ["6", "Jaipur to Delhi, free evening", "270 km"],
          ["7", "Delhi to Haridwar, Ganga Aarti", "220 km"],
          ["8", "Rishikesh", "25 km"],
          ["9", "Return to Delhi, shopping", "240 km"],
          ["10", "Flight home", "Airport only"],
        ]
      ),
      "Ten touring days cost " + fare(60000) + " in a 12-seater and " + fare(67500) + " in a 16-seater. Days one and ten are short, so ask us to price them as transfers. With twelve people in the 16-seater, the full amount is about " + rand(67500 / 12) + " each.",
      "For snow in winter, replace Haridwar and Rishikesh with Shimla and add one night. The hill road is slow, and a minibus needs daylight for it."
    ),
    S("A day in Delhi by minibus",
      "For sightseeing inside the city you pay a package of eight hours and 80 km instead of a touring day.",
      table(
        ["Vehicle", "8 hours, 80 km", "10 hours, 100 km"],
        [
          ["Tempo Traveller, 12 seats", fare(5500), fare(6000)],
          ["Tempo Traveller, 16 seats", fare(6000), fare(6800)],
        ],
        "Published Delhi packages. Extra kilometres, tolls, parking and GST are added."
      ),
      "A good group day has four stops, not eight. Each stop takes twenty minutes longer than you think, because of toilets, photos and people who are still buying postcards. We suggest Qutub Minar, Humayun's Tomb, lunch, India Gate and one market.",
      "Old Delhi needs planning. The minibus stops at the edge, and the group rides in cycle rickshaws, two to each one. Agree on the price for all rickshaws together and on the place where the ride ends."
    ),
    S("Meals for fifteen people without waiting an hour",
      "Food is where group trips lose the most time. These habits help:",
      ol(
        "**Phone ahead.** The driver or hotel can call a restaurant on the route one hour before you arrive.",
        "**Order thalis.** One plate with everything is faster than fifteen different dishes.",
        "**Sit by diet.** Vegetarian, vegan, halal and no-chilli tables keep the waiter from mixing things up.",
        "**Pay one bill** from the group kitty and sort out drinks later.",
        "**Keep a snack box** in the minibus with rusks, nuts, bananas and sweets for anyone with low blood sugar."
      ),
      "Strict Hindu and Jain groups can ask for food without onion and garlic. It is common in Vrindavan, Haridwar and Ayodhya, and possible elsewhere with notice. Muslim groups should ask for halal restaurants by name, as the sign on the door is not always clear.",
      "Breakfast at the hotel is the one meal to protect. A group that has eaten well at seven is cheerful until noon."
    ),
    S("How far can a group travel in one day?",
      "A minibus is slower than a car, and a group is slower than a minibus. Plan with these numbers and nobody arrives tired:",
      table(
        ["Road", "Real average with stops", "Comfortable daily limit"],
        [
          ["Yamuna Expressway", "60 to 65 km an hour", "400 km"],
          ["National highways on the plains", "45 to 50 km an hour", "300 km"],
          ["Hill roads to Shimla or Manali", "25 to 30 km an hour", "180 km"],
          ["Village roads in Bihar and Uttar Pradesh", "20 to 30 km an hour", "80 km"],
        ],
        "Our planning figures for a Tempo Traveller with a group."
      ),
      "The seven-day temple route has one day above this limit, from Delhi to Lucknow. Leave at six, take three proper breaks and keep the evening free. If your group has many elders, fly to Lucknow or Varanasi and start the minibus tour there. Ask us first, because the vehicle then has to come from Delhi or be hired locally.",
      "Stop every two hours for ten minutes. Choose the place before someone asks for it. The driver knows which fuel stations have clean toilets and a ramp, and which dhabas can serve fifteen people at once."
    ),
    S("Elders, medicine and a breakdown plan",
      "Every group has someone who walks slowly. Put that person in the first row next to the door, and let the group set its pace by them. At large monuments, ask for a wheelchair or a battery car before you buy tickets.",
      table(
        ["If this happens", "Do this"],
        [
          ["Someone feels ill on the road", "Tell the driver. He knows the next clinic or chemist"],
          ["A person is lost in a crowd", "Stay at the agreed meeting place. Call, then send one person"],
          ["Passport missing", "Police report first, then the South African High Commission in New Delhi"],
          ["Vehicle has a fault", "Call our desk. We arrange a repair or another vehicle"],
          ["Road closed by fog or a festival", "Follow the driver's advice and accept the delay"],
        ]
      ),
      "Each person should carry a card with the hotel name, the leader's number and our number. Write medicines and allergies on the back. In an emergency in India, dial **112**."
    ),
    S("Rules that keep a group tour happy",
      ol(
        "**Leave on time.** Wait ten minutes, not forty. Late people take a cab to the next stop.",
        "**Change seats each day.** Nobody owns the front row.",
        "**Two sights before lunch, one after.** More is too much.",
        "**One person talks to the driver.** Twelve voices give twelve directions.",
        "**Buy water by the carton** and keep it in the minibus.",
        "**Shops are optional.** Those who do not want to go sit in the café next door.",
        "**No night drives.** Arrive before dark, above all in winter fog."
      ),
      "The driver needs his rest as well. A day of more than ten hours on the road is not safe for anyone. If your plan asks for it, we will suggest another night."
    ),
    S("How to hire a minibus with driver from South Africa",
      ol(
        "Send the number of people, dates and a rough route on [WhatsApp](" + WA + ").",
        "Tell us about elders, wheelchairs, drums or musical instruments and very large bags.",
        "We recommend the vehicle and send a written fare with all extras listed.",
        "The group agrees, and one person pays the 15% advance.",
        "Before departure you get the number plate, the driver's name and his phone number."
      ),
      `Only going to Agra for the day? See our [Taj Mahal taxi from Delhi](${TAJ}) page, which has the minibus fare as well. All other trips start from the main page for a [taxi in India for South Africans](${HUB}).`
    ),
  ],
  faqs: [
    Q("How much is minibus hire in Delhi per day in rand?", `Outside Delhi, from ${rand(5500)} for 9 seats to ${rand(8500)} for 26 seats, with driver and 250 km. Tolls, parking, state tax and GST are extra.`),
    Q("What is a Tempo Traveller?", "It is the Indian name for a high-roof minibus with 9 to 26 seats, air conditioning and its own driver. It is the usual vehicle for private groups."),
    Q("Do you run India group tours with fixed dates from South Africa?", "No. We provide the vehicle and driver for your own group on your own dates. Flights, hotels and guides are booked by you or your agent."),
    Q("What is the smallest group for a minibus?", "It pays off from six people. For four or five, an Innova Crysta is cheaper and quicker in traffic."),
    Q("How many people fit in a 12-seater with suitcases?", "Eight to ten, if everyone has one large case. Twelve people fit only with small bags."),
    Q("Can we drive the minibus ourselves?", "No. Every vehicle comes with a professional driver who has the licence and knows the roads."),
    Q("How much should each person budget for the minibus on a week's tour?", `In a 12-seater with ten people, seven days cost about ${rand(4200)} each, before tolls, parking and taxes.`),
    Q("Can a pilgrimage group from Durban visit Varanasi and Ayodhya in one week?", "Yes. Seven days from Delhi cover Ayodhya, Varanasi, Prayagraj and Agra. Fly one way to Varanasi if you want to skip a long drive."),
    Q("Can we have vegetarian or halal stops only?", "Yes. Tell us before the trip and remind the driver on the first day. Both are easy to find on the routes on this page."),
    Q("When should a group book?", "Three to four months ahead for travel between October and March, and earlier for Diwali, Holi or the Kumbh in Haridwar."),
    Q("What happens if someone cancels?", "The price is for the vehicle, so it stays the same. If the group becomes much smaller, tell us early and we can change to a smaller vehicle if one is free."),
    Q("Does each person in the group need a visa?", "Yes. Every traveller applies separately. The 30-day e-Tourist Visa is free for South African passport holders."),
    Q("Is there space for a wheelchair in the minibus?", "A folding wheelchair fits if you keep a seat free for it. There is no lift, so the person must be able to climb two or three steps with help."),
    Q("Does the driver stay with us for the whole tour?", "Normally yes. His food and bed are covered by the ₹500 a day in the fare, so you do not book a room for him."),
  ],
}
