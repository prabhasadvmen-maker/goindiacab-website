import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, VISA, TAJ, TRIANGLE, GROUP, AIRPORT, TEMPLES, KRISHNA, RAJASTHAN, fare, rand, img, type ZaPage } from "./shared"

// Checked 1 January 2027. Tour fares = days x (250 km x published rate + ₹500). No flight or hotel prices are quoted, because we do not sell them.
// Keyword Planner, South Africa, Dec 2025 to Nov 2026: india tours from south africa, india tour packages (from south africa), trips to india, india trip packages, india holiday: 100 to 1k a month each.
// india packages from johannesburg / durban, india tours for seniors, india family tour, north india tour, 7 days in india, india tour package price: 10 to 100 each.
const t = (days: number, perDay: number) => fare(days * perDay)

export const indiaTours: ZaPage = {
  slug: "india-tours-from-south-africa",
  navTitle: "India tours from South Africa by taxi",
  navNote: "7, 10 and 14-day routes with private driver, cab package prices in rand and what to book yourself",
  metaTitle: "India Tours from South Africa: Taxi Packages with Driver",
  metaDescription: "India tours from South Africa by private taxi: 7, 10 and 14-day cab packages with driver from Delhi, prices in rand and what to book yourself.",
  h1: "India Tours from South Africa by Taxi",
  h1Tagline: "Private Cab Packages with Driver",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "india tours from south africa",
  ctaHeading: "Plan your India tour by private cab",
  intro: "There are two ways to book **India tours from South Africa**. You can buy a finished package, or you can buy the flight and let a **private taxi with a driver** carry you through the country at your own pace. This page is about the second way. It has ready routes for 7, 10 and 14 days, cab prices in rand, and a clear list of what you arrange yourself from Johannesburg, Durban or Cape Town.",
  quick: {
    q: "How much does an India tour from South Africa cost by private taxi?",
    a: `The car with driver costs **${t(7, 3250)} for 7 days**, **${t(10, 3250)} for 10 days** and **${t(14, 3250)} for 14 days** in a sedan. This is for the whole car, so two people share it. Fuel, the driver and 250 km a day are included. Flights, hotels, meals, tickets, tolls and taxes are extra. The 30-day e-Visa is **free** for South African passports.`,
  },
  hero: img("/guest-photos/senior-guests-garlands-bouquet-from-driver-innova.jpg", 1600, 1200, "Guests meet their driver", "Driver in a white shirt handing flowers to four guests with garlands beside a white Toyota Innova in a car park"),
  sections: [
    S("India tour packages by cab: three lengths, one price list",
      table(
        ["Tour", "Sedan, 2 to 3 people", "Ertiga, 3 to 4 people", "Innova Crysta, 4 to 5 people"],
        [
          ["7 days, up to 1,750 km", t(7, 3250), t(7, 4000), t(7, 4500)],
          ["10 days, up to 2,500 km", t(10, 3250), t(10, 4000), t(10, 4500)],
          ["14 days, up to 3,500 km", t(14, 3250), t(14, 4000), t(14, 4500)],
        ],
        "Price for the vehicle with driver and fuel. Tolls, parking, state tax and GST are extra. R1 is about ₹5.18 (1 January 2027)."
      ),
      `For two people, a week in a sedan works out at about **${rand(11375)} each**. For four people in a Crysta it is about **${rand(7875)} each**. Nothing is charged per head, so an extra child in an empty seat does not change the bill.`,
      "We call these cab packages because the route, the car and the driver come as one. They are not full holiday packages. We say this early, so that you can compare the right things."
    ),
    S("Full package or cab package: which one is right for you?",
      "Travel agencies in Durban, Johannesburg and Cape Town sell good India trip packages with everything in one price. Our service is different, and it is not the better choice for everybody.",
      table(
        ["You would like...", "Choose"],
        [
          ["One payment in rand for everything", "A full package from a South African agency"],
          ["A tour leader and new friends", "An escorted group tour"],
          ["Your own dates and your own hotels", "Flight plus private cab"],
          ["To visit relatives or a family village on the way", "Flight plus private cab"],
          ["A temple at 4 am and a rest at noon", "Flight plus private cab"],
          ["A vehicle for ten or more of your own people", "[Group minibus with driver](" + GROUP + ")"],
        ]
      ),
      "There is also a middle way. Ask your agent to book the flight and hotels, and use our cab for the road. The agent can contact us directly. You still have someone at home to call, and you keep your freedom on the ground."
    ),
    {
      ...S("7 days in India: the first-timer's week",
        "Seven days are short for such a large country. Stay in the north-west and it will feel like a holiday and not a race.",
        table(
          ["Day", "Where you are", "Main event"],
          [
            ["1", "Delhi", "Arrive, rest, evening walk"],
            ["2", "Delhi", "Qutub Minar, Humayun's Tomb, India Gate"],
            ["3", "Agra", "Agra Fort and sunset across the river"],
            ["4", "Agra to Jaipur", "Taj Mahal at sunrise, Fatehpur Sikri"],
            ["5", "Jaipur", "Amber Fort, City Palace"],
            ["6", "Jaipur", "Block printing, bazaars, a slow lunch"],
            ["7", "Jaipur to Delhi airport", "Evening or night flight"],
          ]
        ),
        "This is the Golden Triangle with a day of air in it. Shorter versions and ticket prices are on our page for the [Golden Triangle India tour by taxi](" + TRIANGLE + "). If you only have a few days and the Taj Mahal is the one thing you must see, take a [Taj Mahal taxi from Delhi](" + TAJ + ") and spend the rest of the time in the capital."
      ),
      photo: img("/tour-photos/taj-mahal-agra-group-with-folded-hands.jpg", 1400, 1000, "A group greets the camera at the Taj Mahal", "About twenty travellers with folded hands sitting and standing on the lawn path in front of the Taj Mahal"),
    },
    S("10 days: palaces, or temples on the Ganges?",
      "With ten days you have to choose a theme. Both routes start with the same three days in Delhi and Agra, and then they part.",
      table(
        ["Day", "Route A: palaces", "Route B: temples"],
        [
          ["1 to 2", "Delhi", "Delhi"],
          ["3", "Agra", "Vrindavan and Mathura"],
          ["4", "Taj Mahal, drive to Jaipur", "Agra, Taj Mahal"],
          ["5", "Jaipur", "Agra to Prayagraj, long day"],
          ["6", "Ajmer and Pushkar", "Prayagraj to Varanasi"],
          ["7", "Udaipur", "Varanasi"],
          ["8", "Udaipur", "Varanasi to Ayodhya"],
          ["9", "Udaipur to Jaipur", "Ayodhya to Lucknow"],
          ["10", "Jaipur to Delhi", "Lucknow to Delhi"],
        ]
      ),
      "Route A has the better hotels and the better shopping. Details are in our guide to a [Rajasthan taxi tour](" + RAJASTHAN + ").",
      "Route B has more kilometres and deeper moments. Read about temple times, lockers and river rituals in the [Varanasi and Ayodhya temple tour](" + TEMPLES + ") guide. If you like Route B but not the long drives, fly home from Varanasi through Delhi and save two days."
    ),
    S("14 days: North India without running",
      ol(
        "**Days 1 to 2, Delhi.** Sleep, then see the old and the new city.",
        "**Days 3 to 4, Agra.** Taj Mahal, fort and riverside garden.",
        "**Days 5 to 7, Jaipur.** Three nights. One day without a plan.",
        "**Day 8, Jaipur to Delhi.** A travel day with an early dinner.",
        "**Days 9 to 11, Haridwar and Rishikesh.** The river, the aarti, perhaps some yoga.",
        "**Day 12, back to Delhi.** Shopping in Lajpat Nagar or Dilli Haat.",
        "**Days 13 to 14, Delhi.** A cooking class, the last gifts, the flight."
      ),
      "Two weeks also leave room for the hills. Replace Rishikesh with Shimla if you travel between April and June. For the holy towns, see our guide to [Vrindavan, Haridwar and Rishikesh by taxi](" + KRISHNA + ").",
      "What about Kerala, Goa or Kashmir? They are wonderful, and each needs a flight of two to three and a half hours from Delhi. If you add one, take three days off the north. Trying to see everything is the mistake that people regret most."
    ),
    S("What you book yourself, and in which order",
      ol(
        "**Passports.** Six months of validity at least, and a few empty pages.",
        "**Flights.** Look for a return ticket to Delhi, or fly into Delhi and out of Varanasi, Jaipur or Mumbai.",
        "**Cab.** Ask us for the route and the price before you book hotels, because we know which distances are realistic.",
        "**Hotels.** Choose places where a car can stop at the door.",
        "**Visa.** Apply two to three weeks ahead. Our guide to the [India visa for South Africans](" + VISA + ") has the steps.",
        "**Insurance and travel clinic.** About six weeks before departure.",
        "**Trains, safaris and aarti passes.** As soon as the dates are fixed."
      ),
      "The order matters. People who book hotels first often find that the towns are ten hours apart. Send us a list of wishes, and we will put them on a line that a car can follow."
    ),
    S("India trips from Johannesburg, Durban and Cape Town",
      "The tour is the same wherever you live. The flight is not, and it decides how day one should look.",
      table(
        ["City", "How you usually reach Delhi", "What it means for your plan"],
        [
          ["Johannesburg", "One stop, often in Dubai, Doha or Addis Ababa", "Widest choice of times and prices"],
          ["Durban", "One stop through Dubai, or via Johannesburg", "Compare the total time, not only the fare"],
          ["Cape Town", "One stop through the Gulf or East Africa", "The longest day. Plan nothing for the evening"],
        ],
        "We found no non-stop flight to Delhi on 1 January 2027. Schedules change, so check with the airlines."
      ),
      "A cheap ticket with a wait of eleven hours is not cheap if you lose a day of your holiday. Count what one night and one day are worth to you.",
      "Arrival steps, meeting points and prices for the first ride are on our page for the [Delhi airport taxi from South Africa](" + AIRPORT + ")."
    ),
    S("India tour package price: build your own budget",
      "We cannot tell you what your whole holiday will cost, because we do not know your hotels. We can give you a method that works.",
      table(
        ["Part of the trip", "Where the price comes from", "Fixed or flexible?"],
        [
          ["Flight", "Airline or agent", "Changes daily. Book early for December"],
          ["Cab with driver", "Our written quote", "Fixed in rupees"],
          ["Tolls, parking, state tax, GST", "Our estimate, paid as charged", "Small changes"],
          ["Hotels", "Booking site or agent", "You decide the level"],
          ["Monument tickets", "Official price lists", "Fixed for foreigners"],
          ["Meals and water", "Your habits", "Flexible"],
          ["Shopping", "Your willpower", "Set a limit before you go"],
          ["Visa", "Government of India", "Free for 30 days"],
        ]
      ),
      `An example for the part we know: two friends, seven days, sedan. The cab is ${t(7, 3250)}. Taj Mahal with mausoleum, Agra Fort and Fatehpur Sikri cost ₹2,560 each, or about ${rand(2560)}. Add those lines first, then put your hotel budget next to them.`,
      "Exchange rates move. Our quote is in rupees and does not change with the rand. Your bank statement will."
    ),
    S("Cab rates for every vehicle in the fleet",
      fleetTable("za", [7, 10], "Price per vehicle. Each day includes 250 km and ₹500 for the driver. Tolls, parking, state tax and GST are extra."),
      "**How to choose:** count the big suitcases, not only the heads. Two people with two cases fit in a sedan. Three people with three cases need an Ertiga. For a tour of ten days or more, we suggest an Innova Crysta, because the seats are higher and the back row is free for bags."
    ),
    {
      ...S("India tours for seniors and for three generations",
        "A tour with parents over sixty, children and grandchildren needs a few simple things: no rush, clean toilets and a driver who is patient.",
        ol(
          "Keep drives to four hours and start after breakfast.",
          "Stay two nights in each town, so the bags are packed only every second day.",
          "Ask for ground-floor rooms or a hotel with a lift.",
          "Visit monuments early and rest from noon to three.",
          "Use the wheelchair or battery-car service at the gates. Ask before you buy the ticket.",
          "Carry a small cushion and a shawl in the car."
        ),
        "A **family tour of India** with teenagers needs a different trick. Let each child choose one stop in the whole tour. It may be a cricket shop, a stepwell or a milkshake. They will forgive you the third fort."
      ),
      photo: img("/tour-photos/travellers-with-local-women-in-bright-saris.jpg", 1400, 1000, "Meeting local women on the garden path", "Four travellers and four local women in bright saris standing side by side on a red stone path under trees"),
    },
    S("Travelling solo: a private cab, a group or a mix?",
      "A whole car for one person is the most comfortable and the most expensive way. So let us be honest about the options.",
      table(
        ["Option", "Good for", "Watch out for"],
        [
          ["Escorted group tour", "Company at dinner, a lower price", "Fixed dates and a single-room supplement"],
          ["Private sedan for some days", "Agra, Jaipur, villages", "You carry the full cab fare"],
          ["Trains between big cities", "Delhi to Agra, Delhi to Varanasi", "Tickets sell out, stations are crowded"],
          ["A mix of all three", "Two weeks or more", "Needs planning"],
        ]
      ),
      "Women who travel alone often book the cab for arrival, for evenings and for the long roads, and walk or take the metro by day in Delhi. Sit in the back, share the car number with a friend and choose a hotel with a staffed desk. Our office answers calls at any hour."
    ),
    S("When to take an India holiday: months that suit South Africans",
      table(
        ["Month", "North India", "Worth knowing"],
        [
          ["January", "Cool, sunny, foggy mornings", "School holidays end in the middle of the month"],
          ["February", "Mild and bright", "The best month if you can choose freely"],
          ["March", "Warm", "Holi on 22 March 2027, school break from the 20th"],
          ["April to June", "Hot to very hot", "Go to Shimla or Manali"],
          ["July to mid-September", "Rain and humidity", "Lower hotel prices, green hills"],
          ["Late September, October", "Warm, clearing skies", "Diwali on 29 October 2027"],
          ["November", "Warm days, cool nights", "Excellent for every route"],
          ["December", "Cool and busy", "Book three months ahead"],
        ]
      ),
      "Delhi has poor air on many days between late October and January. If you have asthma, bring your inhaler and masks, and spend fewer days in the capital and more in Rajasthan or Rishikesh."
    ),
    S("Five India tours for five kinds of traveller",
      h3("The first-timer"),
      `Golden Triangle with a free day in Jaipur, 7 days. Cab from ${t(7, 3250)}.`,
      h3("The pilgrim"),
      `Ayodhya, Varanasi, Prayagraj and Agra, 7 days. The same cab price, with up to 1,750 km.`,
      h3("The family historian"),
      "Delhi, then a flight to Varanasi or Patna and a cab to the village district, 8 to 10 days. Bring the ship list and every spelling of the name. We drive, but we do not do research.",
      h3("The shopper"),
      "Delhi, Jaipur and back, 5 to 6 days, with empty suitcases and a strong driver. Saris and silver in Delhi, cotton and gemstones in Jaipur.",
      h3("The yoga student"),
      "Delhi airport to Rishikesh and back, with a week in an ashram between the two rides. You pay for the transfers and not for the days when the car is not needed."
    ),
    S("A day on tour with your private driver",
      "People who have only travelled with a group often ask what the days feel like. This is a normal one, between Agra and Jaipur.",
      table(
        ["Time", "What happens"],
        [
          ["8:00 am", "Breakfast at the hotel. The driver is outside with a clean car"],
          ["8:30 am", "Bags in, cold water in the door pocket, off you go"],
          ["9:30 am", "Fatehpur Sikri, about two hours on foot"],
          ["12:30 pm", "Lunch at a place you choose. He can name two or three"],
          ["2:30 pm", "A stepwell on the way, if you still have energy"],
          ["5:00 pm", "Hotel in Jaipur. You agree on tomorrow's start"],
          ["Evening", "You walk, or he takes you to dinner if the day's hours allow it"],
        ]
      ),
      "You decide how much you talk. Some guests discuss cricket for three hours, others sleep. The driver eats on his own unless you invite him, and he will not be offended either way.",
      "A tip is welcome but not part of the price. Give it at the end of the tour, in an envelope, and base it on the service and not on a rule from the internet."
    ),
    S("Six planning mistakes South Africans can avoid",
      ol(
        "**Too many cities.** Each change of hotel costs half a day. Four towns in ten days are plenty.",
        "**The Taj Mahal on a Friday.** It is closed. Check the weekday before you fix the route.",
        "**A connecting flight home after a long drive.** Keep the last night near Delhi in the foggy months.",
        "**Trusting map times.** Add a quarter to what your phone says, and more in the hills.",
        "**Packing for heat only.** Delhi in January can be colder in the morning than Johannesburg in July.",
        "**No rest day.** Put one in the middle of the tour. It usually becomes the favourite day."
      ),
      "Food deserves a word too. South African Indian cooking is often hotter than what you get in North India, so chilli is rarely the problem. New bacteria are. Eat freshly cooked food, peel your fruit, and carry rehydration sachets from your pharmacy."
    ),
    S("Questions to ask any India tour operator before you pay",
      ol(
        "Is the car private, and is it the same car for the whole trip?",
        "How many kilometres are included, and what does one more cost?",
        "Are tolls, parking, state tax and GST in the price or extra?",
        "Where does the driver sleep, and who pays for it?",
        "Are shop visits part of the plan?",
        "What happens if my flight is late or a road is closed?",
        "Who answers the phone at 11 pm in India?",
        "Is the price in writing?"
      ),
      "Our own answers: yes, and we tell you if a car must be changed. 250 km a day, then ₹11 to ₹32 per kilometre depending on the vehicle. Extra, and shown in the quote. In a place the driver finds himself, covered by ₹500 a day. Only if you ask. We move the pickup or change the route. Our desk. Always.",
      "If a company does not want to answer these questions by email, look for another one."
    ),
    S("What to pack for two weeks in a private cab",
      table(
        ["Pack", "Why"],
        [
          ["Two soft bags instead of one giant case", "They fit in any boot"],
          ["A day bag for the back seat", "Water, tissues, sunscreen, a jersey"],
          ["Slip-on shoes and socks", "You take shoes off at every temple"],
          ["A light scarf", "Sun, dust, prayer places"],
          ["Plug adapter and power bank", "South African plugs do not fit"],
          ["Motion-sickness tablets", "For the hills and for children"],
          ["Copies of passport and visa", "Hotels ask for them each night"],
        ]
      ),
      "Leave space for the way home. Hotels wash clothes within a day, so one week of clothing is enough for a fortnight. Keep valuables with you when you leave the car, as you would anywhere in the world.",
      "Write the names and dates of all hotels on one sheet and give a copy to the driver on the first morning. He can then plan fuel, parking and his own bed, and you never have to search for an address in the dark."
    ),
    S("From first message to the airport: how a cab tour is planned",
      ol(
        "Write to us on [WhatsApp](" + WA + ") with your month, number of days, number of people and three wishes.",
        "We send a day-by-day route with driving times and a fare in rupees.",
        "You change what you like. Nothing is fixed until you say yes.",
        "You book flights and hotels to match, and pay a 15% advance for the cab.",
        "Two days before landing you send the flight number.",
        "The driver's name, phone number and plate arrive on your phone. He meets you at Terminal 3."
      ),
      `If you would rather begin with the rates, the airport pickup and a list of all destinations, open the main page for a [taxi in India for South Africans](${HUB}).`
    ),
  ],
  faqs: [
    Q("Do you sell complete India tour packages from South Africa?", "No. We provide the car, the driver and the route. Flights and hotels are booked by you or your travel agent."),
    Q("How much is a 7-day India tour by private cab?", `${fare(22750)} for a sedan with driver, fuel and up to 1,750 km. An Innova Crysta costs ${fare(31500)}. Tolls, parking and taxes are extra.`),
    Q("How many days do I need for India?", "Seven days for Delhi, Agra and Jaipur. Ten for one more region. Two weeks for a relaxed trip through the north."),
    Q("Is 2 weeks in India enough?", "It is enough for North India by car. For the south or Kashmir, plan a second trip or add a week."),
    Q("What is the cheapest month for an India tour from South Africa?", "Hotels in North India are usually cheapest from May to August, when it is hot or wet. Flights from South Africa are dearest in December."),
    Q("Can my travel agent in Durban or Johannesburg book your cab?", "Yes. Agents can book the vehicle and driver for their own clients and keep their own hotels and programme."),
    Q("Do South Africans need a visa for an India tour?", "Yes. The 30-day e-Tourist Visa is free. Apply at least four days before arrival on indianvisaonline.gov.in."),
    Q("Can I start the tour in Mumbai instead of Delhi?", "Our cars are based in Delhi, so a start in Delhi is cheaper and simpler. Fly from Mumbai to Delhi if you land there."),
    Q("Is a private driver in India also a guide?", "No. He drives, parks and helps with practical things. Licensed guides can be hired at the big monuments."),
    Q("Can we have one driver for the whole India tour?", "That is the normal case. If a driver falls ill or must rest, we send another one and tell you his name first."),
    Q("Is India suitable for a family holiday with young children?", "Yes, with short drives and a hotel pool. Bring a child seat, as they are rare in Indian cabs, and carry snacks they know."),
    Q("Can we visit both the Taj Mahal and Varanasi in ten days?", "Yes. Drive the temple route, or visit Agra by cab and fly from Delhi to Varanasi to save time."),
    Q("How do I pay for the cab tour from South Africa?", "You pay 15% in advance and the balance as written in your confirmation. The fare is in rupees, and your bank converts it."),
    Q("What if I want to change the route in the middle of the tour?", "Talk to the driver and our desk the evening before. If it adds days or kilometres, we tell you the extra cost first."),
  ],
}
