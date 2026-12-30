import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type AePage } from "./shared"

// Fares: published and approved Go India Cab rates. ₹25.30 per AED. City Palace hours: citypalace.org.
// State monument tickets: Pinkcity Post, 29 Dec 2025 (rates from 1 January 2026). Keywords: Google Keyword Planner, UAE, December 2026.
export const jaipur: AePage = {
  slug: "jaipur-trip-from-dubai",
  navTitle: "Jaipur trip from Dubai",
  navNote: "Direct flight or Delhi first, places to visit in Jaipur, tickets and a two-day plan",
  metaTitle: "Dubai to Jaipur Trip 2027: Flights, Delhi Taxi, Places",
  metaDescription: "Dubai to Jaipur in 2027: direct flight or Delhi to Jaipur taxi, places to visit, two-day plan and cab rates per day in AED for all car sizes.",
  h1: "Dubai to Jaipur Trip 2027",
  h1Tagline: "Direct Flight or Delhi Taxi",
  h1Stacked: true,
  primaryKeyword: "dubai to jaipur",
  ctaHeading: "Plan your car for Jaipur",
  intro: "For a **Dubai to Jaipur** trip you have two choices: a **flight straight to Jaipur**, or a flight to Delhi and about 280 km by road. This guide compares both, lists the best **places to visit in Jaipur** with ticket prices, and gives you a two-day **Jaipur tour**, food and shopping tips and a sample budget in dirhams.",
  quick: {
    q: "What is the best way to travel from Dubai to Jaipur?",
    a: "Take a **direct flight to Jaipur** if the dates and price suit you; flying time is a little over **three hours**. Otherwise fly to **Delhi**, which has far more flights, and drive about **280 km in 5 to 6 hours**. A one-way sedan from Delhi to Jaipur costs **₹3,500 to ₹5,000 (AED 138 to 198) per car**. Plan **two nights** in Jaipur.",
  },
  hero: img("couple-peacock-gate-city-palace-jaipur", 1290, 860, "At the Peacock Gate in the City Palace, Jaipur", "Couple standing in front of the painted Peacock Gate inside the City Palace in Jaipur"),
  sections: [
    S("Dubai to Jaipur flight or Delhi plus car?",
      table(
        ["", "Direct flight to Jaipur", "Flight to Delhi and car"],
        [
          ["Flying time", "a little over 3 hours", "a little over 3 hours"],
          ["Road time", "30 minutes to the city", "5–6 hours"],
          ["Choice of flights", "Few, often at night", "Many each day"],
          ["Good for", "Short trips, light luggage", "Families, big bags, Taj Mahal on the same trip"],
          ["If the flight is cancelled", "Next one may be a day later", "Usually another option the same day"],
        ],
        "Check the airline's current timetable. Routes from Dubai, Sharjah and Abu Dhabi change with the season."
      ),
      "The direct **Dubai to Jaipur flight** is the natural choice for a two-night break. Delhi makes sense when you want to add Agra, when school holidays push fares up, or when you travel with elderly parents who need a choice of flight times.",
      "There is a third way that many people overlook: fly **into Jaipur and home from Delhi**. You see the Pink City first, then drive to Agra and finish in the capital. You never cover the same road twice."
    ),
    S("Jaipur by cab from Delhi: 2027 rates for every group size",
      "Keep the cab in Jaipur and you can reach Amber Fort before the crowds and Nahargarh at sunset without bargaining at the gate.",
      fleetTable("ae", [2, 3], "2027 rates per car with 250 km a day and ₹500 a day for the driver. AED 1 is about ₹25.30. Tolls, parking, state tax and GST are extra."),
      "Landing in Jaipur directly? Then a car from Delhi makes little sense for one day. It pays off when you also want Agra or Delhi."
    ),
    S("Delhi to Jaipur by car: fare, distance and stops",
      table(
        ["Journey", "Sedan", "Ertiga", "Innova Crysta"],
        [
          ["Delhi to Jaipur, one way", "₹3,500–₹5,000", "quote on request", "quote on request"],
          ["2 days, return, 560 km", "₹7,160 (AED 283)", "₹8,840 (AED 349)", "₹9,960 (AED 394)"],
          ["3 days, return, up to 750 km", "₹9,750 (AED 385)", "₹12,000 (AED 474)", "₹13,500 (AED 534)"],
        ],
        "Return trips use ₹11, ₹14 and ₹16 per km plus ₹500 driver allowance per day. Tolls, parking, state tax and GST are extra."
      ),
      "The one-way price moves within a range because demand, weekday and pickup point matter. A pickup in Gurgaon is quicker than one in East Delhi. You get the exact number in writing before you pay anything.",
      "On the way, **Neemrana** has a fort hotel on a hill where you can stop for lunch if you book ahead. Truck traffic grows during the day, so leave Delhi by 6 or 7 am. More road detail is on our [Delhi to Jaipur cab](/delhi-to-jaipur-cab) page, and flights that land at night can use the [Delhi Airport to Jaipur taxi](/delhi-airport-to-jaipur-taxi)."
    ),
    S("Places to visit in Jaipur: a list in the right order",
      "Most lists of **Jaipur tourist places** are sorted by fame. This one is sorted by geography, so you do not cross the city four times.",
      ol(
        "**Amber Fort:** hill fort north of the city, with courtyards and the mirror palace.",
        "**Panna Meena ka Kund:** a small stepwell five minutes from Amber.",
        "**Jal Mahal:** a palace that seems to float in a lake, seen from the shore.",
        "**Hawa Mahal:** the pink facade with hundreds of windows.",
        "**City Palace:** royal courtyards, painted gates and a museum.",
        "**Jantar Mantar:** giant stone instruments that read the sun and stars.",
        "**Albert Hall Museum:** best from outside when it is lit up in the evening.",
        "**Nahargarh Fort:** the sunset place, high above the roofs.",
        "**Patrika Gate:** nine painted arches, close to the airport and good for photos."
      ),
      "Numbers one to three lie on the same road. Four to six are within walking distance of each other. Seven to nine fit wherever you have an hour. With this order, one full day covers the main sights and a second day stays free for shopping."
    ),
    { photo: img("two-visitors-below-amber-fort-jaipur", 1100, 800, "Two visitors below Amber Fort, Jaipur", "Two women in sunglasses at a stone wall with the long yellow walls of Amber Fort behind them"), ...S("Amber Fort, Jaipur: visit without the crowd",
      "Come when the gate opens. By 10.30 am the ramps fill up and the marble begins to shine too brightly for photos. From the road the fort looks like one long wall. Inside it opens into four courtyards, each more private than the last.",
      "The room everyone waits for is the **Sheesh Mahal**, covered with thousands of small mirrors. One candle once lit the whole ceiling. Look also at the simple rooms of the royal women, which show how closed that life was.",
      "Your car can stop near the base. From there you walk up in about 15 minutes or take a local jeep. We suggest **not riding elephants** up the hill. Walking is quick, and it is kinder to the animals.",
      "Plan two hours. Wear shoes with grip, because the old stones are polished by millions of feet."
    ) },
    S("Jaipur monument tickets in 2026",
      "Prices for state monuments went up sharply on 1 January 2026. Local newspaper Pinkcity Post published these figures:",
      table(
        ["Monument", "Foreign visitor", "Indian visitor"],
        [
          ["Amber Fort", "₹1,000 (AED 40)", "₹200 (AED 8)"],
          ["Hawa Mahal", "₹600 (AED 24)", "₹100 (AED 4)"],
          ["Jantar Mantar", "₹600 (AED 24)", "₹100 (AED 4)"],
          ["Albert Hall Museum", "₹600 (AED 24)", "₹100 (AED 4)"],
          ["Nahargarh Fort", "₹600 (AED 24)", "₹100 (AED 4)"],
        ],
        "As reported on 29 December 2025. Confirm at the counter, because rates can change again in the new year."
      ),
      "The **City Palace** is run by the royal trust and sells its own tickets. Its website gives opening hours of 9.30 am to 6.30 pm, seven days a week, with one closed day a year after Holi.",
      "A foreign couple that visits all five monuments pays ₹6,800, more than many people expect. Our advice: pay for Amber Fort, admire the Hawa Mahal from the street, and choose one more. You lose nothing by drinking a tea across the road from the famous windows."
    ),
    S("Two-day Jaipur tour: a plan that breathes",
      h3("Day one: the hill and the old city"),
      ol(
        "8.00 am: Amber Fort.",
        "10.30 am: stepwell and a short stop at Jal Mahal.",
        "11.30 am: City Palace and Jantar Mantar.",
        "1.30 pm: a Rajasthani thali for lunch.",
        "3.30 pm: rest at the hotel, or the shaded lanes of Johari Bazaar.",
        "6.00 pm: sunset from Nahargarh."
      ),
      h3("Day two: crafts and slow hours"),
      ol(
        "7.00 am: Hawa Mahal while the shutters are still closed.",
        "9.00 am: a block-printing workshop in Sanganer or Bagru.",
        "12.30 pm: lunch in a garden restaurant.",
        "3.00 pm: Bapu Bazaar for sandals, bedspreads and presents.",
        "6.30 pm: Albert Hall in evening light."
      ),
      "With a third day, drive to Ajmer and Pushkar, or simply stay at the pool. A **Jaipur trip** does not improve by adding a tenth monument."
    ),
    { photo: img("friends-jal-mahal-lake-jaipur", 1024, 683, "Four friends at the lake of Jal Mahal, Jaipur", "Four travellers leaning on a pink stone balustrade with a lake, hills and the Jal Mahal behind them"), ...S("Jaipur sightseeing by car: what the driver does for you",
      "**Jaipur sightseeing** sounds simple on a map. In practice, the old city has one-way streets, few parking spaces and many scooters. A driver drops you at the gate, waits outside the crowd and returns when you call.",
      "If you come with us from Delhi, the same car stays with you in Jaipur. You do not need another taxi. If you fly into Jaipur, see our [cab service in Jaipur](/popular-routes/cab-service-in-jaipur) for local trips.",
      "The driver will also know where to stop safely for a photo. The shore of **Jal Mahal** is a good example. You cannot enter the water palace, but ten minutes at the railing in soft light are worth it. In the cool months you may see birds on the lake.",
      "One request: agree on the day's plan at breakfast. It avoids the classic discussion at a busy crossing."
    ) },
    { photo: img("family-with-doormen-heritage-gate-rajasthan", 900, 1199, "A family with doormen in red turbans at a heritage gate", "Three travellers between two doormen in white coats and red turbans in front of a large studded wooden gate"), ...S("Jaipur palace hotels, havelis and simple rooms",
      "People in the UAE search for **Jaipur hotels** by name more than for any monument. No surprise: this is one of the few cities where the hotel can be the attraction. Former palaces have peacocks on the lawn, doormen in turbans and dinner in a courtyard.",
      "You do not need a palace budget to enjoy the style. A **haveli** is a traditional family mansion. Many have ten to thirty rooms, painted walls and a rooftop for breakfast. They sit close to the old city, and the owners often still live there.",
      "Large international hotels are found towards the airport and along the southern roads. They suit families who want a big pool, connecting rooms and familiar food.",
      "Check three practical points. Can a car reach the entrance? Is there a lift for your parents? And how far is the old city at rush hour? Prices rise from November to February and during holidays.",
      "We do not book hotels or receive commission from them. Send us the address you choose, and we plan the route around it."
    ) },
    S("Shopping in Jaipur: gems, cotton and good sense",
      ol(
        "**Block-printed cotton:** the safest and most useful purchase. Feel the cloth and look for small irregularities, a sign of handwork.",
        "**Quilts:** light, warm and easy to pack. Ask what the filling is.",
        "**Blue pottery:** pretty and breakable. Wrap it in your clothes.",
        "**Silver jewellery:** check the hallmark and ask for a weight on the bill.",
        "**Coloured stones:** Jaipur is a world centre for cutting. Buy only with a proper invoice and a laboratory certificate."
      ),
      "The most common trick is the \"business offer\": a friendly person asks you to carry gems to Dubai and promises a profit there. **Refuse, every time.** Nobody honest needs a tourist for that.",
      "Fixed-price shops cost more but save energy. In the bazaars, start lower, smile and be ready to leave. Your driver does not take you to showrooms unless you ask for one.",
      "When you fly home, remember that customs rules apply on both sides. Keep all receipts in your hand luggage."
    ),
    S("What to eat in Jaipur, the Pink City",
      "**Dal baati churma** is the local classic: baked wheat balls, lentils and a sweet crumble. **Laal maas** is a red mutton curry and really hot. **Ghewar** is a honeycomb-shaped sweet that travels well in a box.",
      "Try a kachori with onion filling for breakfast and a lassi in a clay cup. If your stomach is careful, choose places with a queue and food that is cooked in front of you.",
      "**Halal food:** ask around the old city, where Muslim-owned restaurants serve kebabs and biryani. Many famous Rajasthani restaurants are completely vegetarian, which solves the question as well."
    ),
    S("Best time to visit Jaipur and the weather",
      table(
        ["Season", "Day", "Night", "Tip"],
        [
          ["November to February", "20–27°C", "6–12°C", "Bring a jacket for early forts"],
          ["March and October", "30–35°C", "17–22°C", "Pleasant for UAE visitors"],
          ["April to June", "38–44°C", "25–30°C", "Forts before 10 am only"],
          ["July to September", "30–35°C", "24–27°C", "Green hills, some heavy showers"],
        ],
        "Typical ranges, not a forecast."
      ),
      "The kite festival on **14 January** turns every roof into a party. Diwali brings lights to the bazaars. Holi is colourful but messy, and several places open late or close that day. Hotels fill quickly on all three dates."
    ),
    S("Rajasthan beyond Jaipur",
      "If Jaipur makes you want more, a **Rajasthan tour** can grow in three directions. Take one, not all three.",
      ol(
        "**West to Jodhpur and Jaisalmer:** blue houses, a mighty fort and desert dunes. You need at least five more days. UAE residents who know the desert often prefer Jodhpur.",
        "**South to Udaipur:** lakes, white palaces and softer light. Add three days.",
        "**Close by, Ajmer and Pushkar:** about 135 km from Jaipur. Our guide to [Ajmer Sharif from Dubai](/en-ae/ajmer-sharif-from-dubai) covers the ziyarat."
      ),
      "Nature lovers can add **Ranthambore** for a safari, around four hours from Jaipur. Sightings are a matter of luck, and good jeeps sell out weeks ahead."
    ),
    S("Jaipur with the Taj Mahal: the smart combination",
      "It would be a pity to fly to North India and miss Agra. The drive from Jaipur to Agra takes five to six hours, with Fatehpur Sikri on the way. Together with Delhi it forms the famous triangle. Read the full [Golden Triangle tour from Dubai](/en-ae/golden-triangle-tour-from-dubai) for routes of three to five days.",
      "Only one extra day? Then go from Jaipur to Agra in the morning, see the **Taj Mahal** the next sunrise and fly home from Delhi. Do not plan it for a **Friday**, when it is closed. Tickets and gate rules are in our [Taj Mahal guide for Dubai travellers](/en-ae/taj-mahal-tour-from-dubai)."
    ),
    S("Jaipur trip cost: an example in dirhams",
      table(
        ["Two people, 3 days from Delhi", "Cost"],
        [
          ["Sedan with driver, 3 days", "₹9,750"],
          ["Tolls, parking and state tax, our estimate", "₹2,000"],
          ["Amber Fort, 2 foreign tickets", "₹2,000"],
          ["Hawa Mahal or another monument, 2 tickets", "₹1,200"],
          ["Total without hotel, food and flights", "about ₹14,950 (AED 591)"],
        ],
        "An example, not an offer. GST may be added to the car fare."
      ),
      "For four people, only the ticket lines grow. The car stays at ₹9,750, which is why friends often travel to Jaipur for less than they expected.",
      "Food costs little in simple restaurants and a lot in palace dining rooms. Decide on one special dinner and keep the other meals easy."
    ),
    S("A Jaipur trip with children, parents or friends",
      h3("With children"),
      "Children like the mirror palace, the giant sundial and block printing, where they can stamp their own cloth. Two sights a day are plenty. A hotel with a pool is worth more than a third fort.",
      h3("With older parents"),
      "Amber has slopes and uneven stairs. Take a jeep up and stay in the first two courtyards. The City Palace is mostly flat. Ask for a ground-floor room if the haveli has no lift.",
      h3("With friends"),
      "Sunset at Nahargarh, dinner on a rooftop and a morning in the bazaar make a perfect short programme. Six friends fit in one Ertiga or Innova Crysta and pay about ₹2,000 to ₹2,250 each for three days, before tolls and taxes."
    ),
    S("Small rules that make you a welcome guest",
      ol(
        "Ask before you photograph people. Performers in the street expect a tip.",
        "Cover shoulders and knees in places of worship and take off your shoes.",
        "Eat and give with the right hand.",
        "Do not touch painted walls and mirrors inside the palaces.",
        "Say a clear \"no, thank you\" once and keep walking. Long explanations invite more talk."
      ),
      "Women travelling alone or in pairs generally feel comfortable around the main sights by day. In the evening, use your own car or a hotel taxi rather than walking through empty lanes."
    ),
    S("A Jaipur weekend from the UAE, hour by hour",
      "With a direct flight, **Jaipur** works as a real weekend. This plan assumes a landing late on Friday evening and a flight home on Sunday night.",
      ol(
        "**Friday night:** arrival, hotel, sleep. Resist the rooftop bar.",
        "**Saturday, 7.30 am:** drive to Amber and enter with the first visitors.",
        "**Saturday, 11 am:** photo stop at Jal Mahal, then a cool drink.",
        "**Saturday, 1 pm:** lunch in the old city and the City Palace.",
        "**Saturday, 5 pm:** Nahargarh Fort for the view as the lights go on.",
        "**Sunday, 7 am:** Hawa Mahal from the street, when the sun hits the front.",
        "**Sunday, 10 am:** Jantar Mantar, then the bazaars.",
        "**Sunday, 4 pm:** tea, bags, airport."
      ),
      "Two days are full with this, and still not hectic. If your flight lands at 4 am, drop Nahargarh or the observatory and sleep until nine."
    ),
    S("Elephants, puppets and block prints: experiences worth choosing",
      "Forts are the frame. The hours between them make the trip personal. Some offers are lovely, and some deserve a second look.",
      h3("Block printing"),
      "In **Bagru and Sanganer**, families still print cotton by hand with carved wooden blocks. Many workshops let visitors try it. You leave with a crooked, beautiful scarf of your own.",
      h3("Cooking at home"),
      "Several families invite small groups to cook dal, bread and a vegetable curry. Ask about allergies and halal needs when you book.",
      h3("Elephant rides"),
      "Animal welfare groups criticise the rides at Amber, and we do not include them. A jeep takes you to the same gate. If you want to meet elephants, ask careful questions about how they live.",
      h3("Puppets and folk music"),
      "Shows in hotels are short and good for children. Give a small tip if you enjoyed it, and buy a puppet only if you have space for a prince with a very large hat."
    ),
    S("Jaipur by area: where things are",
      table(
        ["Area", "What you find", "By car from the old city"],
        [
          ["Old city", "Hawa Mahal, City Palace, Jantar Mantar, bazaars", "On foot"],
          ["Amber road", "Jal Mahal, Amber Fort, Jaigarh", "20–35 min"],
          ["Nahargarh hill", "Sunset views", "35–45 min"],
          ["C-Scheme and MI Road", "Restaurants, cafes, jewellers", "10–15 min"],
          ["Bani Park", "Quiet family hotels", "15 min"],
          ["Sanganer", "Airport, block printing, paper", "35–45 min"],
        ],
        "Approximate times outside the rush hour."
      ),
      "Notice how the sights form two groups. **Amber, Jaigarh and Nahargarh** belong together on the hills. The palace, the observatory and the markets belong together in the walled city. Give one half-day to each group, and you cross the crowded gates only once.",
      "The old city was planned on a grid in 1727, so it is easy to find your way. If you get lost, ask for the nearest gate. Every driver knows them by name: Ajmeri Gate, Sanganeri Gate and Chandpole."
    ),
    S("Photos in Jaipur: light, places and good manners",
      "The **Pink City** is really more orange than pink, and it changes every hour. Early sun gives soft terracotta. At noon the walls look flat. Shortly before sunset they seem to glow from inside.",
      ol(
        "**Hawa Mahal:** between 7 and 8.30 am from the opposite pavement or a cafe above it.",
        "**City Palace, peacock gate:** queues form after 11 am, so go there first.",
        "**Panna Meena stepwell near Amber:** beautiful patterns. Do not climb where it is closed.",
        "**Patrika Gate:** a colourful modern gate, free and open early.",
        "**Jal Mahal:** in the morning, when the lake is still."
      ),
      "Ask before you photograph people. In busy places, some performers and turbaned men expect a small payment, which is fair if you use them as models. Children should not be paid. A smile and showing them the picture is a better gift.",
      "Drones need official permission. Leave yours in Dubai."
    ),
    S("Money matters: bargaining, cards and change",
      "In the bazaars, the first price is an invitation to talk. Offer about half, stay friendly and be ready to walk away. If the shop has printed price tags, a small discount is the best you can expect.",
      "Hotels, jewellers and good restaurants take cards. For street snacks, rickshaws and tips you need cash, preferably notes of ₹50 and ₹100. Many small shops accept only Indian payment apps or cash.",
      "If a rickshaw driver offers a city tour for ₹20, the real price is hidden in the shops where he will stop. Your own car makes this offer easy to refuse.",
      "Shipping carpets or furniture to the UAE is possible, but get the full cost, the delivery time and the seller's address in writing. Take photos of the exact piece before it is packed."
    ),
    S("From Jaipur onwards: four good next steps",
      "Jaipur is a fine place to stop and an even better place to continue. With one or two extra days, these routes make sense.",
      ol(
        "**Ajmer Sharif, 135 km:** two and a half to three hours by car. Read the plan for [Ajmer Sharif from Dubai](/en-ae/ajmer-sharif-from-dubai) and stay for one night.",
        "**Delhi, 280 km:** give the capital a full day before your flight. The list of [places to visit in Delhi](/en-ae/places-to-visit-in-delhi) is sorted by area.",
        "**Hills in summer:** if Rajasthan is too hot, keep it short and go north. See [Shimla and Manali from Dubai](/en-ae/shimla-manali-tour-from-dubai).",
        "**Family in the north:** some guests continue from Delhi with a [taxi to Punjab](/en-ae/delhi-airport-to-punjab-taxi)."
      ),
      "Fix the next stop before you book the hotel in Jaipur. It decides whether you should sleep near the airport road, the Agra road or the Ajmer road, and it can save 40 minutes of morning traffic. For routes of 3 to 14 days, compare the options in [India trip from Dubai](/en-ae/india-trip-from-dubai)."
    ),
    S("Rainy days and very hot days: plan B for Jaipur",
      "The weather sometimes has its own ideas. In **July and August**, a strong shower can flood a street for an hour and then vanish. In **May**, the stone of the forts is too hot to touch at noon.",
      ol(
        "**Albert Hall Museum:** paintings, carpets and an Egyptian mummy, all under a roof.",
        "**Anokhi Museum near Amber:** the story of hand block printing in a restored mansion.",
        "**A cooking lesson or a jewellery workshop:** both work in any weather.",
        "**Raj Mandir cinema:** a Bollywood film in a grand old hall. You do not need Hindi to enjoy the audience.",
        "**A long lunch:** a proper thali takes more than an hour, and nobody will hurry you."
      ),
      "Rain also brings a gift. The hills around Amber turn green, the lake fills up and hotel prices fall. If you travel in the monsoon, carry sandals and keep your plan loose."
    ),
    S("Jaipur tour package or car with driver?",
      "A **Jaipur tour package** usually includes a hotel, breakfast, a guide and one full day of sightseeing. It is practical for a first visit of two nights. Check whether monument tickets are part of the price, because they add up quickly for foreign passports.",
      "A car with driver suits families who already know which hotel they want, or who wish to add Ajmer, Pushkar or the Taj Mahal. You pay for the car, not for each seat. We provide the car only, so hotel and guide stay in your hands."
    ),
    S("How to book your car for Jaipur",
      "Decide first whether you start in Delhi or Jaipur, because that changes the quote more than anything else. Then send us the following on [WhatsApp](" + WA + "):",
      ol(
        "arrival airport, flight number and date;",
        "number of adults and children, and number of large suitcases;",
        "hotel in Jaipur, if you already have one;",
        "other places you want to include;",
        "the airport and time of your flight home."
      ),
      "You receive the car type, the kilometres included and all extras in one message. A **15% advance** reserves the car. If you land in Delhi, our [airport taxi guide for UAE travellers](/en-ae/delhi-airport-taxi-from-dubai) explains the pickup. All general rates are on the page for [car rental in Delhi](" + HUB + "). Check your papers with the [India visa guide](/en-ae/india-visa-for-uae-residents)."
    ),
  ],
  faqs: [
    Q("Is there a direct flight from Dubai to Jaipur?", "Direct flights exist, but schedules change by season. Check the airline's website, then compare with a Delhi flight plus car."),
    Q("How long is the flight from Dubai to Jaipur?", "A little over three hours if it is non-stop. Flights with a change in Delhi or Mumbai take much longer."),
    Q("Is it cheaper to fly to Delhi and drive to Jaipur?", "Often for groups, because one car serves everyone. For a single traveller, a direct flight may be better value. Compare both for your dates."),
    Q("How much is a taxi from Delhi to Jaipur?", "A one-way sedan costs ₹3,500 to ₹5,000, about AED 138 to 198, plus road charges as stated in your quote."),
    Q("How many days do I need in Jaipur?", "Two full days are ideal. One day covers the main sights if you start at Amber Fort early."),
    Q("What are the best places to visit in Jaipur?", "Amber Fort, City Palace, Jantar Mantar, Hawa Mahal, Nahargarh at sunset and the bazaars of the old city."),
    Q("Why is Jaipur called the Pink City?", "The buildings of the old city are painted in a warm pink-orange. The tradition is linked to a royal visit in the 19th century."),
    Q("How much is the Amber Fort ticket for foreigners?", "Local press reports ₹1,000 since January 2026. Indian visitors pay ₹200. Please confirm at the counter."),
    Q("Can I go inside Jal Mahal?", "Normally no. Visitors enjoy the view from the shore road."),
    Q("Is Jaipur possible as a day trip from Delhi?", "Yes, but you spend ten hours or more in the car. Choose our same-day Jaipur tour only if you have no other choice."),
    Q("Can I combine Jaipur and the Taj Mahal?", "Yes. Agra is five to six hours by car from Jaipur. Allow one night in Agra and avoid Friday."),
    Q("Is Jaipur safe for a family from the UAE?", "Yes, with normal care. Keep valuables close in the bazaars and use a known car in the evening."),
    Q("Do people speak English in Jaipur?", "In hotels, shops and at monuments, yes. Drivers speak Hindi and some English. Tell us if English is important to you."),
    Q("Can I pay in dirhams?", "Plan to pay in rupees. Cards work in hotels and larger shops, while small shops prefer cash or local payment apps."),
    Q("What should I buy in Jaipur?", "Block-printed cotton, quilts, sandals, blue pottery and silver with a bill. Buy gemstones only with a certificate."),
    Q("Is halal food available in Jaipur?", "Yes, mainly in and around the old city. Vegetarian restaurants are found everywhere."),
    Q("Which month is best for a Jaipur trip?", "November, February and early March offer warm days and cool evenings."),
    Q("Do you also offer pickup at Jaipur Airport?", "Tell us your flight and plan. We confirm in writing whether a car is available for your date and route."),
  ],
}
