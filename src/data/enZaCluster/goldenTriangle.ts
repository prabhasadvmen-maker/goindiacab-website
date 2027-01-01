import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, TOURS, AIRPORT, TEMPLES, KRISHNA, RAJASTHAN, VISA, TAJ, GROUP, fare, rand, img, type ZaPage } from "./shared"

// Checked 1 January 2027. Tour fares = days x (250 km x published rate + ₹500). Agra tickets: tajmahal.gov.in.
// Jaipur tickets (Amber ₹1,000, Hawa Mahal ₹600, composite ₹1,700, City Palace ₹1,200) come from travel guides for 2026, not from the state: RECHECK.
// 2027 dates: SA public school breaks 20 March to 5 April and 26 June to 19 July; Good Friday 26 March; Holi Mon 22 March; Diwali Fri 29 October.
const plan = (days: number, perDay: number) => fare(days * perDay)

export const goldenTriangle: ZaPage = {
  slug: "golden-triangle-india-tour",
  navTitle: "Golden Triangle India tour by taxi",
  navNote: "Delhi, Agra and Jaipur in 3, 4, 5 or 7 days: day plans, cab price in rand and tickets",
  metaTitle: "Golden Triangle India Tour by Taxi: Price in Rand & Plans",
  metaDescription: "Golden Triangle India tour by taxi for South Africans: Delhi, Agra and Jaipur in 3 to 7 days with a private driver. Cab price in rand, tickets and dates.",
  h1: "Golden Triangle India Tour by Taxi",
  h1Tagline: "Delhi, Agra & Jaipur Cab",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "golden triangle india",
  ctaHeading: "Get your Golden Triangle cab price",
  intro: "Delhi, Agra and Jaipur form a triangle on the map, with a good road on every side. That is the whole secret of the **Golden Triangle in India**. With a **private taxi and driver** you see the Taj Mahal, a hill fort and two great cities in less than a week. This page compares tours of 3, 4, 5 and 7 days, with the cab price in rand for each, so you can pick the one that fits your leave.",
  quick: {
    q: "What does a Golden Triangle tour by private taxi cost?",
    a: `Our cab with driver costs **${plan(3, 3250)} for 3 days**, **${plan(4, 3250)} for 4 days** and **${plan(5, 3250)} for 5 days** in a sedan. Five days in an Innova Crysta cost **${plan(5, 4500)}**. The price is for the whole car and includes 250 km a day, fuel and the driver. Hotels, tickets, tolls and taxes are separate. **Five days** is the best length for a first visit.`,
  },
  hero: img("/tour-photos/amber-fort-jaipur-guests-beside-maota-lake.jpg", 1400, 788, "Below Amber Fort, Jaipur", "Two women by a pink stone railing beside Maota Lake with Amber Fort on the hill behind them"),
  sections: [
    S("Golden Triangle tour packages compared: 3, 4, 5 or 7 days",
      table(
        ["Length", "Nights", "Sedan", "Innova Crysta", "Who it suits"],
        [
          ["3 days", "Agra 1, Jaipur 1", plan(3, 3250), plan(3, 4500), "Stopover or work trip"],
          ["4 days", "Delhi 1, Agra 1, Jaipur 1", plan(4, 3250), plan(4, 4500), "Short leave, one early start"],
          ["5 days", "Delhi 1, Agra 1, Jaipur 2", plan(5, 3250), plan(5, 4500), "First visit, all ages"],
          ["7 days", "With Ranthambore or Pushkar", plan(7, 3250), plan(7, 4500), "Travellers who dislike rushing"],
        ],
        "Car, fuel, driver and 250 km a day. Tolls, parking, state tax, GST, hotels and tickets are not included."
      ),
      "The loop itself is about 720 km. Sightseeing in the cities adds another 100 to 200 km. So a three-day tour uses nearly all of its 750 km, while a five-day tour has plenty to spare.",
      "You will see the same route sold as a package with hotels and a guide. That can be good value too. Ask three questions before you compare: which hotel exactly, is the car private, and how many shop visits are in the plan?"
    ),
    S("Cab rates in rand for every group size",
      fleetTable("za", [4, 5], "Price per vehicle. R1 is about ₹5.18 (1 January 2027). Tolls, parking, state tax and GST are extra."),
      `Two people on the five-day route pay about ${rand(8125)} each in a sedan. A family of five pays about ${rand(4500)} each in a Crysta. Twelve friends do not fit into one row of this table with all their bags, so they should take the 16-seater and pay about ${rand(33750 / 12)} each.`,
      "The rates count a day from the start of the calendar date until late evening. If your flight lands at 11 pm and you only go to a hotel, book that as an airport transfer. It is cheaper than a full day. Prices are on our [Delhi airport taxi](" + AIRPORT + ") page."
    ),
    {
      ...S("5-day Golden Triangle itinerary, day by day",
        h3("Day 1: Delhi, old and new"),
        "Begin in the south with **Qutub Minar**, then drive to **Humayun's Tomb**, which looks like a red sketch for the Taj Mahal. After lunch pass India Gate and the government buildings. If you still have energy, take a cycle rickshaw through Chandni Chowk, where your cab cannot go.",
        h3("Day 2: Delhi to Agra, 230 km"),
        "Leave at eight. You reach Agra around noon. See Agra Fort after lunch and cross the river to Mehtab Bagh for sunset.",
        h3("Day 3: Taj Mahal, Fatehpur Sikri, Jaipur, 240 km"),
        "Be at the gate before sunrise. Have breakfast at the hotel, then stop at **Fatehpur Sikri**, a royal city that was left empty after a few years. Arrive in Jaipur in the early evening.",
        h3("Day 4: Jaipur"),
        "Go to **Amber Fort** when it opens. Photograph Jal Mahal from the road. Spend the afternoon at the City Palace and Jantar Mantar, and the evening in the bazaars.",
        h3("Day 5: Jaipur to Delhi, 270 km"),
        "See the front of **Hawa Mahal** in the first sun, have breakfast and start at ten. With a flight after 9 pm you can go straight to the airport."
      ),
      photo: img("/tour-photos/humayuns-tomb-delhi-guests.jpg", 1400, 788, "At Humayun's Tomb, Delhi", "Six travellers beside a fountain pool in front of the red and white dome of Humayun's Tomb"),
    },
    S("3-day and 4-day plans for short trips",
      table(
        ["Day", "3-day plan", "4-day plan"],
        [
          ["1", "5 am start, Taj Mahal, Agra Fort, night in Agra", "Delhi sights, night in Delhi"],
          ["2", "Fatehpur Sikri, drive to Jaipur, bazaar", "Agra, Taj Mahal in the afternoon, night in Agra"],
          ["3", "Amber Fort, City Palace, back to Delhi late", "Fatehpur Sikri, Jaipur, evening walk"],
          ["4", "–", "Amber Fort, City Palace, return to Delhi"],
        ]
      ),
      "Three days work, but you leave Delhi itself for another time. We advise against it if you have just come off a night flight from Johannesburg. Four days give you one city each day and only one very early morning.",
      "Detailed pages: [Golden Triangle 3 days](/golden-triangle-3-days), [4 days](/golden-triangle-4-days), [5 days](/golden-triangle-5-days) and [6 days](/golden-triangle-6-days)."
    ),
    {
      ...S("7 days: add tigers in Ranthambore",
        "You know lions and leopards. The tiger is the one big cat you will not meet at home. **Ranthambore National Park** lies between Agra and Jaipur, so it fits into the loop with little extra driving.",
        table(
          ["Day", "Route", "Night"],
          [
            ["1", "Delhi", "Delhi"],
            ["2", "Delhi to Agra", "Agra"],
            ["3", "Taj Mahal, drive to Ranthambore, 5 to 6 hours", "Near the park"],
            ["4", "Morning and afternoon safari", "Near the park"],
            ["5", "Ranthambore to Jaipur, about 4 hours", "Jaipur"],
            ["6", "Jaipur", "Jaipur"],
            ["7", "Jaipur to Delhi", "Flight home"],
          ]
        ),
        "An Indian safari is different from Kruger. You do not drive yourself. A park vehicle with a guide follows a fixed zone for about three and a half hours, and sightings are never certain. Places are limited and sold by the forest department, often weeks ahead. Most of the park closes during the monsoon, from July to September. We drive you to the hotel, but you book the safari yourself or through the lodge.",
        "Route and fares: [Golden Triangle with Ranthambore cab](/golden-triangle-with-ranthambore-cab)."
      ),
      photo: img("/tour-photos/ranthambore-tiger-walking-through-golden-grass.jpg", 1400, 874, "A tiger in dry grass, Ranthambore", "Bengal tiger walking towards the camera through tall golden grass in Ranthambore"),
    },
    S("Or add Varanasi, Ajmer or Rishikesh",
      "Not everyone wants a safari. These extensions are popular with South African families:",
      table(
        ["Extra", "Days", "How to fit it in"],
        [
          ["[Varanasi](/golden-triangle-with-varanasi-cab)", "2 to 3", "Fly from Delhi, or drive via Agra and Lucknow"],
          ["[Ajmer and Pushkar](/golden-triangle-with-pushkar-cab)", "1 to 2", "From Jaipur, about 2½ hours each way"],
          ["[Haridwar and Rishikesh](/golden-triangle-with-rishikesh-cab)", "2 to 3", "Before or after the loop, north of Delhi"],
          ["[Udaipur](/golden-triangle-with-udaipur-cab)", "3", "From Jaipur, then fly back to Delhi"],
          ["[Amritsar](/golden-triangle-with-amritsar-cab)", "2 to 3", "From Delhi by road or by train"],
        ]
      ),
      "Add one of them, not three. Each extension means another hotel, another early start and another bag to pack. A week with two free afternoons is a better memory than a week of check-ins.",
      "For Muslim travellers, **Ajmer Sharif** is an easy choice, since it is so close to Jaipur. Hindu families often choose Varanasi for a prayer at the Ganges before they fly home.",
      "We have a full guide for each extension: the [Rajasthan taxi tour with Ajmer and Udaipur](" + RAJASTHAN + "), the [Varanasi and Ayodhya temple tour](" + TEMPLES + ") and [Vrindavan, Haridwar and Rishikesh by taxi](" + KRISHNA + "). For two weeks in one plan, open [India tours from South Africa](" + TOURS + ")."
    ),
    S("Driving times on the Golden Triangle route",
      table(
        ["Leg", "Distance", "Time", "Road"],
        [
          ["Delhi to Agra", "230 km", "About 4 hours", "Yamuna Expressway, smooth and fast"],
          ["Agra to Fatehpur Sikri", "40 km", "1 hour", "Busy at weekends"],
          ["Fatehpur Sikri to Jaipur", "200 km", "4 to 4½ hours", "Good highway, slow near towns"],
          ["Jaipur to Delhi", "270 km", "5 to 6 hours", "Wide, with heavy trucks"],
          ["Jaipur to Delhi airport", "260 km", "About 5 hours", "You skip the centre of Delhi"],
        ],
        "Normal traffic with one short stop."
      ),
      "You could drive the loop in either direction. We prefer Agra first, because the Taj Mahal is then safe in your pocket if the weather or the traffic turns against you. Go the other way round if day two would be a Friday.",
      "Two or three hours before a flight is not enough in Delhi. On the last day, plan to reach the airport four hours before departure. If a truck has broken down on the highway, you will be glad of it."
    ),
    S("Entrance tickets for Agra and Jaipur",
      "Foreign visitors pay more than Indian citizens. For two adults the tickets can cost nearly as much as a day of cab hire, so choose what you want to enter.",
      table(
        ["Sight", "Foreign adult", "In rand"],
        [
          ["Taj Mahal with mausoleum", "₹1,300", rand(1300)],
          ["Agra Fort", "₹650", rand(650)],
          ["Fatehpur Sikri", "₹610", rand(610)],
          ["Amber Fort", "about ₹1,000", rand(1000)],
          ["City Palace, Jaipur", "about ₹1,200", rand(1200)],
          ["Hawa Mahal, inside", "about ₹600", rand(600)],
          ["Jaipur combined ticket", "about ₹1,700", rand(1700)],
        ],
        "Agra prices from tajmahal.gov.in, 1 January 2027. Jaipur prices as reported by travel guides for 2026; they can change."
      ),
      "The **Jaipur combined ticket** is worth it if you visit Amber Fort and two more state sights, such as Jantar Mantar and Hawa Mahal. It does not cover the City Palace, which is run by the royal family.",
      "To save money, look at Hawa Mahal from the street, as the front is the best part. Lodhi Garden in Delhi and Jal Mahal in Jaipur cost nothing to look at. Keep small notes for shoe stands and toilets."
    ),
    S("When to go: South African school holidays and Indian seasons",
      table(
        ["Your break in 2027", "On the triangle", "Our advice"],
        [
          ["20 March to 5 April", "Warm days, 30°C and more", "Very good. Start early, rest at noon"],
          ["26 June to 19 July", "38°C, then monsoon showers", "Only if you have no other choice"],
          ["Late September, early October", "Green, warm, rain ending", "Good, with fewer visitors"],
          ["December and January", "Cool, sunny afternoons", "Lovely, but fog in the morning"],
        ],
        "Public school calendar. Independent schools have other dates."
      ),
      h3("Dates to mark"),
      ol(
        "**22 March 2027, Holi.** It is also a public holiday in South Africa. Roads are quiet until early afternoon while everyone throws colour. Drivers start later that day.",
        "**26 March 2027, Good Friday.** The Taj Mahal is closed, as on every Friday.",
        "**29 October 2027, Diwali.** Jaipur is full of lights. It falls on a Friday, so see the Taj Mahal before or after.",
        "**Mid-December to early January.** Hotel prices rise. Book rooms two to three months ahead."
      ),
      "If you can travel without school dates in mind, take the second half of February or November. You get warm days, cool nights and clear views."
    ),
    S("Where to stay in Delhi, Agra and Jaipur",
      "We do not sell rooms, but we park outside hotels every night and know what makes a stay easy.",
      table(
        ["City", "Good area", "Why"],
        [
          ["Delhi", "Aerocity", "Ten minutes from the terminal, quiet nights"],
          ["Delhi", "Connaught Place or Karol Bagh", "Central, many restaurants"],
          ["Agra", "Taj East Gate Road", "Short trip to the gate at sunrise"],
          ["Agra", "Fatehabad Road", "More choice at every price"],
          ["Jaipur", "Bani Park or C Scheme", "Calm streets, easy for the car"],
          ["Jaipur", "Old city havelis", "Full of character, but the lanes are tight"],
        ]
      ),
      "Ask the hotel two things: can a car stop at the door, and is there a lift? A beautiful old haveli on the third floor is hard work with four suitcases. The driver arranges his own bed. That is what the ₹500 a day is for."
    ),
    S("Jaipur for shoppers: what to buy and where the cab waits",
      "Jaipur is the best shopping stop on the route, and prices are kinder than in Delhi. The old city is built in straight blocks, and each bazaar has its own trade.",
      table(
        ["Bazaar", "Known for"],
        [
          ["Johari Bazaar", "Silver, gemstones, enamel jewellery"],
          ["Bapu Bazaar", "Cotton quilts, leather slippers, bags"],
          ["Tripolia Bazaar", "Brass pots, bangles in the side lane"],
          ["Sanganer, outside the city", "Block-printed cloth, handmade paper"],
        ]
      ),
      "The cab drops you at a gate of the old city and waits at a parking place. Shops open at about eleven, and many close on Sundays. Offer about two thirds of the first price in a market and smile. In shops with fixed prices, do not bargain.",
      "Be careful with gemstones. If someone offers you a parcel of stones to sell at home for a big profit, walk away. It is an old trick in Jaipur. Keep receipts for customs when you land in Johannesburg."
    ),
    {
      ...S("Golden Triangle with children, parents or friends",
        "**With children:** choose the five-day plan and a hotel with a pool in Jaipur. The stepwells and the giant sundial at Jantar Mantar are more fun for them than a third palace.",
        "**With parents:** avoid the long climb at Amber Fort by taking a jeep to the upper gate. Ask for ground-floor rooms. Plan a real rest between one and three o'clock.",
        "**With friends:** six or more people save money with a minibus and can sit together. Costs per head are on our page for [India group tours](" + GROUP + ").",
        "**On your own:** a sedan is yours alone, which is comfortable but not cheap. Ask us about a shorter loop, or combine a train to Agra with a cab from there to Jaipur.",
        "**As a couple:** ask the driver for the rooftop cafés facing Hawa Mahal and for the quiet side of Nahargarh Fort at sunset. Both are easy to reach, and neither needs a booking."
      ),
      photo: img("/tour-photos/city-palace-jaipur-peacock-gate-guests.jpg", 1290, 860, "The Peacock Gate, City Palace, Jaipur", "Man in an orange shirt and woman in a blue dress in the painted Peacock Gate doorway of the City Palace in Jaipur"),
    },
    S("What the full trip costs: an honest budget",
      "Here is a five-day example for two people who share a sedan and a double room. Only the cab and the tickets are fixed. The other lines show what many guests plan, and you can go far below or above them.",
      table(
        ["Item", "For two people", "Comment"],
        [
          ["Cab with driver, 5 days", plan(5, 3250), "Our fare"],
          ["Tickets in Agra and Jaipur", "about " + fare(2 * (1300 + 650 + 610 + 1700)), "Taj, fort, Fatehpur Sikri, combined ticket"],
          ["Tolls, parking, state tax", "extra, at cost", "Shown in your quote"],
          ["GST", "extra", "Shown in your quote"],
          ["Four nights in a hotel", "your choice", "Compare prices online"],
          ["Meals", "your choice", "Simple thalis are cheap, hotel dinners are not"],
          ["Tips and small costs", "your choice", "Carry small notes"],
        ]
      ),
      "The visa adds nothing if you stay for 30 days or less. See our guide to the free [India visa for South Africans](" + VISA + ")."
    ),
    S("Private taxi, group coach or train on the Golden Triangle?",
      table(
        ["", "Private taxi", "Coach tour", "Trains"],
        [
          ["Start time", "You choose", "Fixed", "Fixed"],
          ["Fatehpur Sikri stop", "Yes", "Usually", "No"],
          ["Luggage", "Stays in the car", "In the hold", "You carry it"],
          ["Change of plan", "Any day", "No", "New tickets needed"],
          ["Cheapest for", "3 people and more", "Solo travellers", "Solo travellers with light bags"],
        ]
      ),
      "Many visitors mix them. They take the fast train to Agra and meet our driver at the station, then go on to Jaipur and Delhi by road. Tell us the train number and we adjust the route and price."
    ),
    S("One day in Delhi with a cab: the right order",
      "Delhi is huge, and most people lose time by crossing it twice. This order follows the map from south to north.",
      table(
        ["Time", "Stop", "Note"],
        [
          ["8:30 am", "Qutub Minar", "A 73-metre tower, pleasant before the heat"],
          ["10:30 am", "Humayun's Tomb", "Allow an hour for the garden"],
          ["12 noon", "Lunch near Khan Market", "Cafés and Indian food"],
          ["1:30 pm", "India Gate and Kartavya Path", "Short photo stop"],
          ["2:30 pm", "Gurdwara Bangla Sahib", "Free entry, cover your hair"],
          ["4:00 pm", "Chandni Chowk by rickshaw", "The cab waits at the edge"],
          ["6:30 pm", "Back at the hotel", "Early night before Agra"],
        ]
      ),
      "On a Monday, leave out the Red Fort and the Lotus Temple, as they are closed. If you want to see Akshardham, give it a separate evening. Phones and cameras must stay outside, so leave them in the locked cab.",
      "For Delhi days alone, without the drive to Agra, the city package by the hour is cheaper than a full touring day. Fares are on [cab service in Delhi](/cab-service-in-delhi)."
    ),
    S("One day in Jaipur, hour by hour",
      table(
        ["Time", "Stop", "Why then"],
        [
          ["7:00 am", "Hawa Mahal from the street", "The sun lights the front"],
          ["8:00 am", "Amber Fort", "Before the coaches arrive"],
          ["10:45 am", "Jal Mahal and the stepwell Panna Meena ka Kund", "Both lie on the same road"],
          ["12 noon", "Lunch and a rest", "Forts are hot at midday"],
          ["2:30 pm", "City Palace and Jantar Mantar", "Next to each other"],
          ["4:30 pm", "Bazaars", "Shops are open and lively"],
          ["6:00 pm", "Nahargarh Fort viewpoint", "The city lights come on below"],
        ]
      ),
      "That is a full day. With a second one, add Albert Hall Museum, the Monkey Temple at Galta or a class in block printing. Jaipur also has a large cinema, Raj Mandir, where a Bollywood film is fun even if you do not follow every word."
    ),
    S("Food on the triangle: what to try in each city",
      table(
        ["City", "Try this", "Spice level"],
        [
          ["Delhi", "Chole bhature, parathas, kebabs near Jama Masjid", "Medium"],
          ["Agra", "Petha, bedai with potato curry for breakfast", "Medium to hot"],
          ["Jaipur", "Dal baati churma, pyaaz kachori, lassi in a clay cup", "Medium, with much ghee"],
          ["On the road", "Dal, fresh roti and curd at a busy dhaba", "Mild if you ask"],
        ]
      ),
      "People from Durban often tell us that the food is milder than at home, and that the breads are better. Vegetarians eat very well in all three cities. Halal restaurants are common in Old Delhi, Agra and the old city of Jaipur.",
      "Eat where it is full, drink sealed water and leave raw salad for the better hotels. If someone falls ill, a pharmacy is never far away. The driver will find one and wait."
    ),
    S("What is included in our Golden Triangle cab price",
      "**Included:** the car with air conditioning, fuel, the driver, his meals and bed, and 250 km for each day. **Not included:** tolls, parking, state tax, GST, tickets, guides, hotels and your own meals.",
      "The kilometres are added up at the end. On a five-day tour you have 1,250 km. The loop needs about 720 km and the cities perhaps 150 km more, so normal detours do not cost extra. If you do pass the limit, each extra kilometre costs ₹11 in a sedan, ₹14 in an Ertiga and ₹16 in an Innova Crysta.",
      "You start the tour in the first city and may finish it in another. If you fly home from Jaipur, the cab still has to return to Delhi, and we show that in the quote. Compare it with the price of a flight before you decide.",
      "There is no charge for waiting at monuments, for carrying bags or for a stop at a viewpoint. The car is yours for the day."
    ),
    S("Ten small tips from our drivers",
      ol(
        "Start before eight on every travel day.",
        "Keep a jacket in the cab. Winter mornings are colder than Durban ever gets.",
        "Use the toilet at the rest stop even if you do not need it yet.",
        "Carry the passport in your day bag. Hotels and monuments ask for it.",
        "Do not ride the elephants at Amber. Walk or take a jeep.",
        "Tell the driver about motion sickness. He can choose the smoother road.",
        "Charge your phone in the car and keep a power bank for the forts.",
        "Say no to a shop once, clearly. That is enough.",
        "Eat lunch early. Restaurants near the monuments fill up at one.",
        "Leave half a day free in Jaipur. You will find something."
      ),
      "The driver is not a guide. He knows roads, parking and good tea. For history, hire a licensed guide for two hours at Amber Fort and at the [Taj Mahal](" + TAJ + ")."
    ),
    S("Book your Golden Triangle taxi from South Africa",
      ol(
        "Choose 3, 4, 5 or 7 days from the table at the top.",
        "Send the dates, flight numbers and number of bags on [WhatsApp](" + WA + ").",
        "We check for Fridays, festivals and fog, and suggest the best order of cities.",
        "You get a written fare in rupees. A 15% advance confirms the cab.",
        "We send the driver's details before he meets you at the airport or hotel."
      ),
      `For other routes, airport pickup and the full list of cars, go to the main page for a [taxi in India for South Africans](${HUB}). More about the route itself is on [Golden Triangle taxi](/golden-triangle-taxi) and [private car with driver](/golden-triangle-private-car-with-driver).`
    ),
  ],
  faqs: [
    Q("What is the Golden Triangle in India?", "It is a road loop that links Delhi, Agra and Jaipur. It is about 720 km long and includes the Taj Mahal, Amber Fort and the sights of Delhi."),
    Q("How many days do you need for the Golden Triangle?", "Five days are ideal. Three are possible if you leave out Delhi, and seven give you time for Ranthambore or Pushkar."),
    Q("How much is a Golden Triangle tour from South Africa?", `The cab with driver costs ${fare(16250)} for five days in a sedan. Flights, hotels, tickets, tolls and taxes come on top.`),
    Q("Is the Golden Triangle safe for South African families?", "Yes, it is the most travelled tourist route in North India. Drive in daylight, use seat belts and share the car number with someone at home."),
    Q("Which is the best month for the Golden Triangle?", "February and November. March, October and December are good as well. May and June are very hot."),
    Q("Can I do the Golden Triangle during the June school holidays?", "You can, but expect heat of about 38°C and rain from early July. Plan sights at sunrise and a hotel with a pool, or go to the hills instead."),
    Q("Should I go to Agra or Jaipur first?", "Agra first is our usual choice. Start with Jaipur if your Agra day would fall on a Friday, when the Taj Mahal is closed."),
    Q("Are hotels included in the price?", "No. We supply the car and the driver. You book the hotels you like, and we plan the route around them."),
    Q("Can we start at Delhi airport and finish there?", "Yes. Many guests go from the terminal to Agra and return from Jaipur straight to the airport. Leave a wide margin before the flight."),
    Q("Can one car carry five people and their luggage?", "An Innova Crysta takes five people with medium suitcases. With large cases, choose a 9-seat Tempo Traveller."),
    Q("Is Ranthambore worth it if I have been to Kruger?", "If you want to see a wild tiger, yes. The park is smaller and more controlled, with fixed zones and a guide, and a sighting is never guaranteed."),
    Q("Do I need a guide for the whole tour?", "No. Most guests hire one for the Taj Mahal and one for Amber Fort, for about two hours each."),
    Q("Can I pay for the Golden Triangle cab in rand?", "The price is in Indian rupees. Your South African bank converts a card payment into rand."),
    Q("Can we change the route during the tour?", "Yes. Talk to the driver the evening before. If the new plan adds days or kilometres, our office confirms the extra cost first."),
  ],
}
