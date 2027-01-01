import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, VISA, TAJ, TRIANGLE, GROUP, TOURS, AIRPORT, TEMPLES, fare, img, type ZaPage } from "./shared"

// Checked 1 January 2027. Ajmer Urs: 1 to 6 Rajab 1449, about 30 November to 5 December 2027 (travel calendars, moon sighting decides).
// Fares = days x published day rate. Distances are road estimates.
// Keyword Planner, South Africa: rajasthan, udaipur india, jodhpur, jaisalmer, khwaja gharib nawaz: 100 to 1k a month.
// rajasthan tour (packages), rajasthan india tours, rajasthan itinerary, jaipur taxi, jaipur tour, jaipur sightseeing, pushkar (camel fair), ajmer dargah, ajmer sharif dargah, urs ajmer, lake palace udaipur, jaipur to udaipur, delhi to udaipur: 10 to 100.
export const rajasthan: ZaPage = {
  slug: "rajasthan-taxi-tour",
  navTitle: "Rajasthan taxi tour: Jaipur, Ajmer, Udaipur",
  navNote: "5, 7 and 10-day cab routes with Ajmer Sharif, Pushkar, Udaipur and Jodhpur, and fares in rand",
  metaTitle: "Rajasthan Taxi Tour: Jaipur, Ajmer & Udaipur Cab in Rand",
  metaDescription: "Rajasthan taxi tour for South Africans: Jaipur, Ajmer Sharif Dargah, Pushkar, Udaipur and Jodhpur by private cab, 5 to 10-day routes and fares in rand.",
  h1: "Rajasthan Taxi Tour for South Africans",
  h1Tagline: "Jaipur, Ajmer & Udaipur by Cab",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "rajasthan taxi tour",
  ctaHeading: "Book your Rajasthan cab",
  intro: "Pink walls in Jaipur, rose petals at the **Ajmer Sharif Dargah**, camels in Pushkar and white palaces on the lakes of Udaipur: Rajasthan is the India of picture books. It is also a state of long distances, where trains miss many of the best places. A **Rajasthan taxi tour** with your own driver solves that. Choose 5, 7 or 10 days below, with each cab fare in rand.",
  quick: {
    q: "How much does a Rajasthan taxi tour cost from Delhi?",
    a: `A private sedan with driver costs **${fare(16250)} for 5 days** (Jaipur and Ajmer), **${fare(22750)} for 7 days** (with Pushkar and Udaipur) and **${fare(32500)} for 10 days** (with Jodhpur). Each day includes 250 km, fuel and the driver's allowance. Hotels, tickets, tolls, parking, state tax and GST are extra. The best months are **November to February**.`,
  },
  hero: img("/guest-photos/rajasthan-turban-garland-welcome.jpg", 1200, 900, "A turban welcome in Rajasthan", "Seven travellers wearing pink and yellow turbans and marigold garlands in a room with patterned tiles"),
  sections: [
    S("Rajasthan cab fares: 5, 7 and 10 days",
      table(
        ["Vehicle", "5 days", "7 days", "10 days"],
        [
          ["Sedan, 2 to 3 people", fare(16250), fare(22750), fare(32500)],
          ["Ertiga, 3 to 4 people", fare(20000), fare(28000), fare(40000)],
          ["Innova Crysta, 4 to 5 people", fare(22500), fare(31500), fare(45000)],
        ],
        "Price for the whole vehicle from Delhi and back. Tolls, parking, state tax and GST are extra."
      ),
      "State tax is paid when the car enters Rajasthan, and it depends on the vehicle. It appears as its own line in our quote, so that you can see what goes to the government and what goes to us."
    ),
    S("Five days: Jaipur taxi tour with Ajmer and Pushkar",
      table(
        ["Day", "Road", "What you do"],
        [
          ["1", "Delhi to Jaipur, 270 km", "Arrive for lunch, sunset at Nahargarh Fort"],
          ["2", "In the city", "Amber Fort early, City Palace, Jantar Mantar"],
          ["3", "Jaipur to Ajmer, 135 km", "Dargah in the afternoon, night in Pushkar"],
          ["4", "Pushkar to Jaipur, 145 km", "Lake at sunrise, block printing at Bagru"],
          ["5", "Jaipur to Delhi, 270 km", "Evening flight after 10 pm"],
        ]
      ),
      `Want the Taj Mahal as well? Then the Golden Triangle fits better. Compare it with this route on our page for the [Golden Triangle India tour by taxi](${TRIANGLE}).`
    ),
    S("Seven days: add Udaipur and the lakes",
      ol(
        "**Delhi to Jaipur.** A short walk in the old city.",
        "**Jaipur.** Forts in the morning, bazaars in the evening.",
        "**Jaipur to Ajmer and Pushkar.** Two faiths, half an hour apart.",
        "**Pushkar to Udaipur, 280 km.** Wide road, arrival before tea.",
        "**Udaipur.** City Palace, boat on Lake Pichola, a slow dinner.",
        "**Udaipur to Jaipur, 395 km.** Stop at the fort of Chittorgarh if you start at seven.",
        "**Jaipur to Delhi.** Flight at night."
      ),
      "If you can leave from Udaipur, take a flight to Delhi on day six. It is about 75 minutes in the air and saves two days on the road. The car then drives home without you, and we include its return in the quote."
    ),
    S("Ten days: the blue city, a desert night and the marble temple",
      "With three more days the route becomes a circle. You see **Jodhpur** and its giant fort, and the drive to Udaipur passes the Jain temple of Ranakpur with its 1,444 carved pillars.",
      table(
        ["Day", "From and to", "Night"],
        [
          ["1", "Delhi to Jaipur", "Jaipur"],
          ["2", "Jaipur", "Jaipur"],
          ["3", "Jaipur to Ajmer and Pushkar", "Pushkar"],
          ["4", "Pushkar to Jodhpur", "Jodhpur"],
          ["5", "Jodhpur: Mehrangarh Fort, clock tower market", "Jodhpur"],
          ["6", "Day among the dunes at Osian", "Jodhpur or a desert camp"],
          ["7", "Jodhpur to Udaipur by Ranakpur", "Udaipur"],
          ["8", "Udaipur", "Udaipur"],
          ["9", "Udaipur to Jaipur", "Jaipur"],
          ["10", "Jaipur to Delhi", "Flight"],
        ]
      ),
      "**Jaisalmer** is missing on purpose. The golden city lies 285 km further west, and it deserves two nights. Add three days, or you will only see the road.",
      "Travellers who know the Karoo will like this part. The light is similar. The turbans are not."
    ),
    {
      ...S("Jaipur sightseeing by taxi: two good days",
        h3("Day one: the hill forts"),
        "Be at **Amber Fort** when it opens at eight. Walk up or take a jeep, and let the elephants rest. Continue to Jaigarh for the cannon and to Nahargarh for the view. On the way back, stop for five minutes at Jal Mahal, the palace in the lake. You can look at it, but not enter.",
        h3("Day two: the old city"),
        "City Palace, the observatory Jantar Mantar and the front of Hawa Mahal are close together. Your driver drops you at one gate and collects you at another. After lunch, choose between the Albert Hall Museum and the bazaars.",
        "A combined ticket for several monuments is sold at the gates, and it pays off from about three sights. Travel guides quoted around ₹1,000 or a little more for foreigners in 2026. Ask for the current price, because Rajasthan raised several fees lately.",
        "An ordinary **Jaipur taxi** from the street is fine for one ride. For two days of forts, a cab that waits costs less time and fewer arguments."
      ),
      photo: img("/tour-photos/jal-mahal-jaipur-man-sagar-lake.jpg", 1400, 931, "Jal Mahal, the palace in the lake at Jaipur", "Sandstone palace with domes standing in blue water in front of brown hills in Jaipur"),
    },
    S("Ajmer Sharif Dargah: a visit to Khwaja Gharib Nawaz",
      "For many Muslim families in Durban, Johannesburg and Cape Town, this is the reason for the journey. The shrine of **Khwaja Moinuddin Chishti**, lovingly called Khwaja Gharib Nawaz, welcomes people of every faith.",
      table(
        ["Before you go", "What to know"],
        [
          ["Entry", "Free. Nobody may demand a fee at the gate"],
          ["Clothes", "Long and loose. Cover your head, men and women"],
          ["Bags and cameras", "Large bags and cameras are not allowed. Leave them with the driver"],
          ["Chadar and flowers", "Sold in the lane. Ask the price before you choose"],
          ["Donations", "Voluntary. Put them in the official boxes or ask for a receipt"],
          ["Quiet time", "Early morning from Monday to Wednesday"],
          ["Busy time", "Thursday evening, Friday midday, the Urs"],
        ]
      ),
      "The car cannot reach the gate. From the parking area you walk ten to fifteen minutes through a full bazaar, or take a small rickshaw. With a wheelchair, tell us first, so the driver goes to the nearest drop-off point.",
      "Listen to the qawwali in the courtyard after sunset. Halal food is easy to find around the shrine, and the driver will stop for prayers on the road if you tell him your times."
    ),
    S("Urs in Ajmer 2027: dates and honest advice",
      "The **Urs of Ajmer** is held in the first six days of the month of Rajab. Calendars point to about **30 November to 5 December 2027**. The moon decides, so the dates can shift by a day or so.",
      ol(
        "Hotels in Ajmer are full months before. Stay in Pushkar, Kishangarh or Jaipur.",
        "Roads near the shrine are closed to cars. Plan to walk two kilometres or more.",
        "Crowds are very dense. It is hard for small children and for people with weak knees.",
        "Keep passports at the hotel and carry copies and little cash.",
        "Set a meeting point for your family, as mobile networks are slow."
      ),
      "If you want peace for your dua, come two weeks before or after. If you want to feel the love of half a million people, come for the Urs and bring patience."
    ),
    {
      ...S("Pushkar: lake, Brahma temple and the camel fair",
        "**Pushkar** lies behind a low hill, 15 km from Ajmer. It has one of the very few temples for Lord Brahma, 52 bathing steps and a bazaar full of silver and cotton.",
        "At the lake, men may offer a flower and then ask for a large donation after a prayer. Decide your amount before you take the flower, or say no with a smile. Shoes come off near the water.",
        h3("Pushkar Camel Fair 2027"),
        "The fair is expected from about **6 to 14 November 2027**. The animals come first, and the pilgrims and the stage shows follow. For photos of camels, arrive in the first days. Tents cost several times the normal price, so book by July.",
        "The town is vegetarian and dry. Cafés serve good pancakes and falafel all the same."
      ),
      photo: img("/tour-photos/pushkar-decorated-camel-and-guest.jpg", 1100, 800, "A dressed-up camel and a happy guest", "Man with white hair and sunglasses standing beside a camel with blue covers and bright tassels on sandy ground"),
    },
    {
      ...S("Udaipur India: palaces, boats and quiet evenings",
        "After Jaipur, **Udaipur** feels like a deep breath. The old town climbs up from Lake Pichola, and the City Palace looks down on the white **Lake Palace**, which is a hotel on an island.",
        table(
          ["Time", "Idea"],
          [
            ["Morning", "City Palace before the groups arrive"],
            ["Noon", "Lunch on a roof with a lake view"],
            ["Afternoon", "Saheliyon ki Bari garden or a miniature painting class"],
            ["One hour before sunset", "Boat on the lake"],
            ["Evening", "Folk dance at Bagore ki Haveli"],
          ]
        ),
        "You can only visit the Lake Palace as a hotel guest or with a booking that the hotel accepts. From the boat you see it for much less.",
        "Hotels in the old lanes have the best views, but a car cannot always reach them. Ask for the nearest parking place and for help with the bags."
      ),
      photo: img("/tour-photos/udaipur-lakeside-palace-pool-and-domes.jpg", 1100, 800, "A lakeside palace hotel in Udaipur", "Cream palace hotel with domes, pink flowers and a long blue pool beside a lake and hills"),
    },
    S("Road times between the cities of Rajasthan",
      table(
        ["Road", "Distance", "With breaks"],
        [
          ["Delhi to Jaipur", "270 km", "5 to 6 hours"],
          ["Jaipur to Ajmer", "135 km", "2½ hours"],
          ["Ajmer to Udaipur", "270 km", "5 hours"],
          ["Jaipur to Udaipur", "395 km", "7 hours"],
          ["Pushkar to Jodhpur", "185 km", "4 hours"],
          ["Jodhpur to Udaipur by Ranakpur", "270 km", "6 to 7 hours"],
          ["Jodhpur to Jaisalmer", "285 km", "5 hours"],
          ["Delhi to Udaipur", "660 km", "11 to 12 hours, better in two days"],
        ]
      ),
      "Roads between the big towns are good. Slow parts come from cows, tractors and long rows of trucks at toll gates. Drive by day. After dark, animals and vehicles without lights make country roads risky."
    ),
    S("Cars for the desert roads",
      fleetTable("za", [5, 7], "Per vehicle with driver and 250 km a day. Tolls, parking, state tax and GST are extra."),
      `In Rajasthan the air conditioning and the boot space matter most. Carpets and quilts have a way of joining the trip. Two couples with shopping plans should take an Innova Crysta. Mosque groups, clubs and large families find seat plans on our page for [India group tours by minibus](${GROUP}).`
    ),
    S("Jodhpur: the blue city and its great fort",
      "**Jodhpur** is the stop that surprises people most. Mehrangarh Fort stands on a rock above the town, and the audio guide is one of the best in India. Take two to three hours and wear shoes with grip.",
      ol(
        "Visit the fort at nine, before the stone heats up.",
        "Walk down through the blue lanes of Brahmapuri to the clock tower.",
        "Drink a makhania lassi in the market. It is thick enough for a spoon.",
        "See the white marble memorial Jaswant Thada in the late afternoon.",
        "Have dinner on a roof that faces the lit-up fort."
      ),
      "Cars cannot use the narrow lanes, so the driver waits at the fort gate or near the clock tower. For a taste of the villages around the city, ask for a half-day drive among potters and weavers. Agree with the host on any fee before you go."
    ),
    S("What to eat in Rajasthan, and where the driver will stop",
      table(
        ["Dish", "What it is", "Where"],
        [
          ["Dal baati churma", "Lentils, baked dough balls, sweet crumbs", "Everywhere"],
          ["Laal maas", "Very hot mutton curry", "Jaipur, Jodhpur"],
          ["Pyaaz kachori", "Crisp pastry with onion", "Jaipur, Jodhpur"],
          ["Ker sangri", "Desert beans and berries", "West of Jodhpur"],
          ["Sohan halwa", "Hard, rich sweet", "Ajmer"],
          ["Malpua", "Sweet pancake in syrup", "Pushkar"],
          ["Ghewar", "Honeycomb cake", "Jaipur, in the monsoon months"],
        ]
      ),
      "Lunch on the road is usually at a dhaba, a simple roadside kitchen. Look for a full car park and hot bread from the oven. If you need halal meat, pure vegetarian food or a highchair, say so in the morning, and the driver will choose the town for the stop.",
      "Buy a large can of filtered water at the start of the day and fill your bottles from it. In April a person needs three litres or more."
    ),
    S("Small budget, same Rajasthan: where you can save",
      ol(
        "Travel in a sedan with one suitcase each. It costs about a quarter less than a Crysta over ten days.",
        "Choose the last week of November or the middle of February over the Christmas weeks.",
        "Sleep in family-run havelis and not in the famous palaces. Visit those for tea.",
        "Buy combined tickets in Jaipur.",
        "Share the cab with another couple. An Ertiga for four costs each person less than a sedan for two."
      ),
      `The last point in figures: seven days in a sedan for two cost ${fare(11375)} each. Seven days in an Ertiga for four cost ${fare(7000)} each. Do not save on the number of nights, though. A tour with a new city every day is cheap on paper and expensive in nerves.`
    ),
    S("Driving in Rajasthan compared with South Africa",
      "You drive on the left in both countries, and that is where the likeness ends. Visitors sometimes ask if they can rent a car and drive themselves. It is legal with the right permit, but we advise against it.",
      table(
        ["At home", "On the road in Rajasthan"],
        [
          ["Hooting is rude", "Hooting means: I am here"],
          ["Trucks keep left", "Trucks use the middle or right lane"],
          ["Cattle behind fences", "Cattle on the road, camels too"],
          ["Lights flash to say thank you", "Lights flash to say: I am coming through"],
          ["Long empty stretches", "A village every few kilometres"],
        ]
      ),
      "With a driver you look out of the window and not at the bumper in front. He also knows where police checks, diversions and clean toilets are. If he drives too fast for your comfort, say dheere chaliye, slowly please. He will not mind."
    ),
    S("Where to sleep: haveli, heritage hotel or tent?",
      table(
        ["Type", "What it is", "Ask before you book"],
        [
          ["Haveli", "Old merchant's house with a courtyard", "Lift? Street noise? Parking?"],
          ["Heritage hotel", "Former palace or fort", "Which wing? Some rooms are modern"],
          ["City hotel", "Practical, often with pool", "Distance to the old town"],
          ["Desert camp", "Tents with bathroom", "Heating in January, shade in October"],
          ["Homestay", "A room with a family", "Meal times, closing hour at night"],
        ]
      ),
      "One heritage night in the middle of the tour is worth more than five average ones. Put it after the longest drive, so there is time to enjoy it. The driver sleeps elsewhere, and his allowance is in your fare."
    ),
    S("Shopping in Rajasthan without regret",
      ol(
        "**Jaipur:** block-printed cotton, quilts, blue pottery, silver. Gemstones only with a proper invoice.",
        "**Ajmer:** attar, rose water, prayer caps and chadars.",
        "**Pushkar:** leather sandals, bags and cheap silver.",
        "**Udaipur:** miniature paintings. Ask if they are painted or printed.",
        "**Jodhpur:** spices, and furniture that looks older than it is."
      ),
      "A street price is an invitation to talk. Offer about half and meet somewhere above it. In a shop with fixed prices, pay and smile.",
      "**Never carry stones or parcels for somebody else**, and do not believe a story about selling gems in South Africa for three times the price. It is an old trick in Jaipur. Our drivers go to shops only if you ask, and you can say so in the booking."
    ),
    S("Forts, steps and wheelchairs: how hard is the tour?",
      "Rajasthan was built on hills by people who did not want visitors. That means ramps, steps and uneven stone. This table helps you to choose for parents and small children.",
      table(
        ["Place", "Effort", "Easier way"],
        [
          ["Amber Fort, Jaipur", "High", "Jeep to the upper gate"],
          ["City Palace, Jaipur", "Low", "Mostly flat courtyards"],
          ["Ajmer Dargah", "Medium", "Small rickshaw to the lane, early hour"],
          ["Pushkar Lake", "Low", "Sit at a café above the steps"],
          ["City Palace, Udaipur", "High", "Narrow stairs. See the courtyard and take the boat"],
          ["Mehrangarh, Jodhpur", "Medium", "Ask for the lift at the ticket desk"],
          ["Chittorgarh", "Low by car", "The road runs across the hilltop"],
        ]
      ),
      "One fort a day is enough for most families. Those who want to rest can stay at the café while the others climb, and the driver is a phone call away. Carry a hat and water even in January, because there is little shade on the walls."
    ),
    S("Weather: when Rajasthan is at its best",
      table(
        ["Months", "Day and night", "Good for"],
        [
          ["November to early December", "28°C and 12°C", "Everything"],
          ["Mid-December to January", "22°C and 6°C", "Sun by day, jackets at night"],
          ["February", "26°C and 11°C", "Forts, gardens, families"],
          ["March", "32°C and 17°C", "Early in the month"],
          ["April to June", "38 to 45°C", "Not advised"],
          ["July to September", "33°C and 25°C", "Green Udaipur, low prices"],
        ]
      ),
      "The December holidays of South African schools match the best season, but they are also the dearest weeks. Book hotels three to four months ahead for Christmas and New Year. If you can travel in the last week of November, you get the same sky for less money."
    ),
    S("Plan your Rajasthan trip with us",
      h3("If you have a week in total"),
      "Count two days for the flights. Then take the five-day route and keep the rest for sleep.",
      h3("If you want Rajasthan and the Taj Mahal"),
      `Start in Agra with a [Taj Mahal taxi from Delhi](${TAJ}) and continue to Jaipur by Fatehpur Sikri. It costs one more day.`,
      h3("If one of you prays in Ajmer and one in Varanasi"),
      `Fly between them through Delhi. Our [Varanasi and Ayodhya temple tour](${TEMPLES}) page shows the plan for the east.`,
      h3("If you have not booked anything yet"),
      `Begin with [India tours from South Africa by taxi](${TOURS}). It explains the order: flight, cab, hotels, and then the [free India visa for South Africans](${VISA}).`,
      "Then send us your dates on [WhatsApp](" + WA + "). You get a route with hours and a fare in writing. A 15% advance confirms the cab, and the driver can meet you directly at Terminal 3, as described on the [Delhi airport taxi](" + AIRPORT + ") page.",
      `For other cities and the full rate list, open the main page for a [taxi in India for South Africans](${HUB}).`
    ),
  ],
  faqs: [
    Q("How many days do I need for Rajasthan by taxi?", "Five for Jaipur, Ajmer and Pushkar. Seven with Udaipur. Ten with Jodhpur, and thirteen if you add Jaisalmer."),
    Q("What does a 7-day Rajasthan taxi tour cost?", `${fare(22750)} for a sedan with driver and up to 1,750 km. An Innova Crysta costs ${fare(31500)}. Tolls, parking and taxes are extra.`),
    Q("How do I get to Ajmer Sharif from Delhi?", "By cab in about seven hours for 400 km. Most guests stop for a night in Jaipur, which is halfway."),
    Q("Can non-Muslims visit the Ajmer Dargah?", "Yes. People of every faith are welcome. Cover your head, dress modestly and leave large bags in the car."),
    Q("When is the Urs in Ajmer in 2027?", "About 30 November to 5 December 2027. The moon sighting decides the exact days."),
    Q("Is halal food easy to find in Rajasthan?", "Yes in Ajmer, Jaipur, Jodhpur and Udaipur. Pushkar is vegetarian. Tell the driver what you need."),
    Q("How long is the drive from Jaipur to Udaipur?", "About seven hours for 395 km with breaks. A stop in Ajmer or Chittorgarh makes it more interesting."),
    Q("Can I book a taxi only in Jaipur?", "Yes, if you arrive by plane or train, ask us for the local options. The prices on this page are for tours from Delhi."),
    Q("Is Rajasthan safe for a family from South Africa?", "Yes, with normal care. Travel by day, watch your bags in bazaars and drink bottled or filtered water."),
    Q("Do we need a safari booking for Ranthambore?", "Yes, and early. The park lies about four hours from Jaipur and closes its main zones from July to September. We drive you there but do not sell safari seats."),
    Q("Can I stay at the Lake Palace in Udaipur?", "It is a luxury hotel, so you book it directly. Visitors without a booking see it from the boat."),
    Q("Should we ride an elephant at Amber Fort?", "We suggest walking or a jeep. It is kinder to the animals, and you do not wait in the line."),
    Q("Is the Pushkar Camel Fair good for children?", "Yes, in the first days, when there is more space. Bring hats, water and a plan for a lost child."),
    Q("Can the tour end at an airport in Rajasthan?", "Yes, in Jaipur, Jodhpur or Udaipur. The quote then includes the way home for the empty car."),
  ],
}
