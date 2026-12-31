import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, img, type LkPage } from "./shared"

// SAARC/BIMSTEC and foreigner ticket prices: tajmahal.gov.in, read 29 December 2026. Fares: published day-trip fares and 250 km a day + ₹500
// driver allowance. ₹1 = LKR 3.576. Keywords: Google Keyword Planner, Sri Lanka, December 2026.
export const tajMahal: LkPage = {
  slug: "taj-mahal-tour-from-sri-lanka",
  navTitle: "Taj Mahal, Agra and Jaipur from Sri Lanka",
  navNote: "The ₹540 SAARC ticket, sunrise plan, Agra day trip, five-day route to Jaipur and car fares",
  metaTitle: "Taj Mahal Agra Cab 2027 from Sri Lanka: Fares, ₹540 Ticket",
  metaDescription: "Taj Mahal by cab in 2027 for Sri Lankans: the ₹540 SAARC ticket, Delhi to Agra taxi fare from ₹6,048 return, opening hours and car list in LKR.",
  h1: "Taj Mahal Agra Tour by Cab",
  h1Tagline: "Ticket for Sri Lankans",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "taj mahal ticket price for sri lankan",
  ctaHeading: "Plan your Agra and Jaipur drive",
  intro: "A **Taj Mahal tour from Sri Lanka** is easy to plan: fly from Colombo to Delhi, then drive about 230 km to **Agra**. With a Sri Lankan passport the **Taj Mahal ticket price** is ₹540, not ₹1,100. This guide covers tickets, opening hours, the sunrise visit, **Agra Fort**, car fares in LKR and a five-day **Delhi, Agra and Jaipur** route.",
  quick: {
    q: "What does the Taj Mahal cost for Sri Lankans, and how do I get there?",
    a: "With a Sri Lankan passport you pay the **SAARC rate: ₹540 (LKR 1,930)** for the grounds plus **₹200 (LKR 720)** for the main mausoleum. Other foreigners pay ₹1,100 plus ₹200. Fly from **Colombo to Delhi**, then drive **230 km to Agra** in about four hours. A same-day return by private sedan costs **₹6,048 (LKR 21,630)** for the car, before tolls and parking. The Taj Mahal is **closed on Fridays**.",
  },
  hero: { src: "/tour-photos/taj-mahal-agra-young-travellers-by-the-pool.jpg", width: 1024, height: 682, caption: "A travel group at the Taj Mahal, Agra", alt: "Group of cheerful young travellers standing together beside the long pool with the white Taj Mahal behind them" },
  sections: [
    S("Taj Mahal ticket price for Sri Lankans: ₹540, not ₹1,100",
      "Many Sri Lankan families overpay in Agra because the first board they read says \"Foreign Tourist\". There is a separate category for citizens of **SAARC and BIMSTEC** countries, and we belong to it. These are the prices on the [official Taj Mahal website](https://www.tajmahal.gov.in/ticketing.aspx):",
      table(
        ["Monument", "Sri Lankan passport", "Other foreigners", "You save"],
        [
          ["Taj Mahal", "₹540", "₹1,100", "₹560"],
          ["Main mausoleum, optional", "₹200", "₹200", "–"],
          ["Agra Fort", "₹90", "₹650", "₹560"],
          ["Fatehpur Sikri", "₹50", "₹610", "₹560"],
          ["Itimad-ud-Daulah", "₹30", "₹310", "₹280"],
          ["Akbar's Tomb, Sikandra", "₹30", "₹310", "₹280"],
          ["Mehtab Bagh garden", "₹25", "₹300", "₹275"],
        ],
        "Adult prices on weekdays, read on 29 December 2026. Some fall a little further when you show the Taj ticket of the same day."
      ),
      "For two adults who visit the Taj Mahal, the fort and Fatehpur Sikri, the difference is **₹3,360, about LKR 12,020**. That pays for a very good dinner. Children under 15 enter the Taj Mahal free, but carry their passports as proof of age.",
      "Say \"SAARC\" at the counter, and show the **original passport**. A photo on the phone may not be accepted. If you buy online, select the SAARC/BIMSTEC category yourself, because the page does not guess your nationality."
    ),
    S("Agra cab with driver: 2027 rates for two and three days",
      "Is one day too short for your group? Keep the cab overnight. Your driver parks near the hotel and is ready before sunrise.",
      fleetTable("lk", [2, 3], "2027 rates per vehicle with 250 km a day and ₹500 a day for the driver. ₹1 is about LKR 3.576. Tolls, parking, state tax and GST are extra."),
      "Ten people share one 12-seat van for two days at about LKR 4,290 each. Two separate cars would cost more and split the family."
    ),
    S("Opening hours, Fridays and full-moon nights",
      "The gates open about half an hour before **sunrise** and close about half an hour before **sunset**. The times therefore move through the year. In December you may enter near 6:45 am, in June before 5:30.",
      ol(
        "**Fridays:** closed to visitors. This is the most common planning mistake.",
        "**One ticket, three hours:** the stay inside is limited, and one entry is allowed per ticket.",
        "**Full-moon viewing:** a small number of visitors may enter on the full-moon night and two nights before and after, except on Fridays and in Ramadan. Tickets are sold separately in advance.",
        "**Poya and the Taj:** our Poya day is a full moon too, so check the date if a night visit is your dream."
      ),
      "The full-moon slot is short, the distance is long, and clouds do not refund tickets. For a first visit, sunrise is the better gift."
    ),
    S("Delhi to Agra by car, train or bus: compared",
      table(
        ["Way", "Time from Delhi", "Good", "Less good"],
        [
          ["Private car", "3.5 to 4.5 hours", "Door to door, stops when you like", "You pay for the whole car"],
          ["Fast train", "About 2 hours plus stations", "Quick, comfortable", "Early start, fog, taxis at both ends"],
          ["Bus tour", "5 hours or more", "Cheapest", "Fixed stops, long day, shops"],
        ],
        "The train time is for the fastest services. Tickets sell out in the winter season."
      ),
      "There is no non-stop flight from Colombo to Agra. You land in **Delhi**, clear immigration there and continue by road. The **Yamuna Expressway** is a smooth six-lane road with clean food courts, and for people used to the Kandy road it feels like a runway.",
      "A direct airport run is possible for early arrivals. If your flight lands at 7 am, you can be in Agra for lunch, rest, and see the Taj the next morning. We describe that option on [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi)."
    ),
    S("Taj Mahal day trip from Delhi, hour by hour",
      table(
        ["Time", "What you do"],
        [
          ["5:30", "Leave the hotel in Delhi with a packed breakfast"],
          ["7:30", "Coffee and a clean toilet on the expressway"],
          ["9:30", "Arrive in Agra, park, electric shuttle to the gate"],
          ["10:00 to 12:30", "Taj Mahal with the mausoleum"],
          ["13:00", "Lunch, one hour, somewhere cool"],
          ["14:15 to 15:45", "Agra Fort"],
          ["16:00", "Marble workshop or straight back"],
          ["20:30", "Delhi, with traffic"],
        ],
        "In winter fog, leave later and expect a slower drive."
      ),
      "It works, and thousands do it. It is also fifteen hours long. With grandparents or toddlers, stay a night. You then have the Taj at sunrise instead of at noon, and the whole trip changes its character.",
      "Our [one-day guide from Delhi to Agra](/delhi-to-agra-one-day-trip-guide) has more timing advice."
    ),
    S("Taj Mahal at sunrise: worth the 5 am alarm",
      "At noon, the Taj Mahal is white. At dawn it is grey, then blue, then the pink inside a seashell, and for a few minutes gold. The marble is slightly see-through, so it drinks the light instead of only reflecting it.",
      ol(
        "Buy the ticket the evening before, online, to save the first queue.",
        "Be at the **East Gate** thirty minutes before opening. It is usually calmer than the West Gate.",
        "Men and women stand in separate security lines. Agree on a meeting point.",
        "Carry only a phone, a small bag, water and the passport. Food, tripods, lighters and big bags are not allowed.",
        "Walk past the first crowd at the gate. Everyone stops there, and the garden beyond is empty."
      ),
      "In late December and January, fog can hide the dome until ten. If the morning is white, have breakfast first and come back later. If you still see nothing, remember that you have an excuse to visit again.",
      "A quiet alternative is **Mehtab Bagh**, the garden across the river. In the evening the dome glows beyond the water, and with the SAARC ticket it costs ₹25."
    ),
    S("Taj Mahal history: the story to know before you enter",
      "Mumtaz Mahal, wife of the emperor **Shah Jahan**, died in 1631 after the birth of her fourteenth child. The emperor, people said, turned grey within months. He ordered a tomb that would look like paradise as the Quran describes it: a garden, four streams, a house of light.",
      "About twenty thousand people worked on it, and the main building took some two decades. The stone came from Makrana in Rajasthan, and the inlays from half of Asia. Old lists of the gems mention **sapphires from Sri Lanka**. When you bend over a marble flower, a small piece of our island may be looking back at you.",
      "Shah Jahan spent his last years as a prisoner of his own son in **Agra Fort**. From a balcony there, he could see the tomb down the river. He lies beside Mumtaz today, and his grave is the only thing in the whole complex that is not symmetrical.",
      "Look for three details: the lettering around the arches grows larger towards the top so that it seems even; the four towers lean slightly outward; and the flowers in the stone are cut so finely that you cannot feel the joints."
    ),
    { photo: img("uae/travellers-group-agra-fort-gate", 1032, 688, "Visitors at the gate of Agra Fort", "Group of travellers in summer dresses and shirts standing before the massive red sandstone gate towers of Agra Fort"), ...S("Agra Fort: what to see behind the red walls",
      "After the Taj, many people are tired and skip the fort. Please do not. It costs ₹90 with your passport, and it explains everything you saw in the morning.",
      "Outside it is a machine for war, with walls more than twenty metres high. Inside it turns soft: marble pavilions, mirror rooms, a mosque like a string of pearls, and a garden once planted for the women of the court. From the **Musamman Burj**, the tower where Shah Jahan is said to have died, the Taj Mahal floats in the distance.",
      ol(
        "Plan ninety minutes, and enter in the afternoon when the light comes from the west.",
        "The ramp at the entrance is steep and made of rough stone, so hold on to elders.",
        "Monkeys live here. Keep snacks in the bag.",
        "A licensed guide shows a badge. Ask the price for the group before you start."
      ),
      "The two buildings belong together: one was built out of power, the other out of grief.") },
    { photo: img("uae/friends-itimad-ud-daulah-agra", 1400, 933, "Friends at the tomb of Itimad-ud-Daulah", "Four friends on the stone path that leads to the small white marble tomb of Itimad-ud-Daulah between green lawns"), ...S("The \"Baby Taj\" and other places with room to breathe",
      "Across the river stands the tomb of **Itimad-ud-Daulah**, finished before the Taj was begun. Guides call it the Baby Taj. It is a jewel box of yellow, brown and grey stone, with vases, cypress trees and wine cups set into the marble. With a ₹30 ticket, it is the best bargain in Agra.",
      "**Sikandra**, the tomb of Emperor Akbar, lies on the road to Delhi. Deer and blackbuck graze in the garden, and children who have seen enough marble wake up at once.",
      "In the lanes behind the Taj, craftsmen still cut stones for inlay work. A real workshop shows you the wheel, the paste and the tiny pieces, and lets you leave without buying. If you want a box or a table top, scratch-test nothing, but ask for a torch: light passes through good marble, not through soapstone.",
      "And try **petha**, a clear, juicy sweet made from ash pumpkin. It is related to our own puhul dosi, and every Sri Lankan grandmother has an opinion about which one is better.") },
    S("Where to eat and sleep in Agra",
      "Agra's hotels are spread between the East Gate, Fatehabad Road and the old city. For a sunrise visit, stay within two kilometres of the **East Gate**.",
      table(
        ["Style", "Rough price per room", "Note"],
        [
          ["Simple guest house", "₹1,200 to 2,500", "Ask about hot water and a lift"],
          ["Good mid-range hotel", "₹3,500 to 6,000", "Usually with breakfast and parking"],
          ["Five-star", "from about ₹10,000", "Pools and gardens; prices jump in winter"],
        ],
        "Our estimates for normal weeks. New Year and long weekends cost more."
      ),
      "A rooftop with a \"Taj view\" is lovely in October and invisible in foggy January. Pay for it in the right month.",
      "For food, look for busy vegetarian restaurants with an open kitchen. Mughlai dishes such as korma are rich and mild. Ask for \"chilli separate\" and season your own plate, as you like it."
    ),
    S("Fatehpur Sikri: the empty royal city near Agra",
      "On the way from Agra to Jaipur, about 40 km out, a ridge carries a whole city of red stone. Emperor Akbar built **Fatehpur Sikri** in the 1570s and left it after some fifteen years, perhaps because the water failed.",
      "You walk through empty courtyards, past a five-storey pavilion, a hall with one astonishing pillar and a pond where musicians once played on an island. Next door, in the mosque, stands the white tomb of the saint Salim Chishti, where visitors tie threads and make a wish.",
      ol(
        "Allow two hours, and go before noon in warm months.",
        "The palace area needs a ticket, ₹50 for you. The mosque is free.",
        "Self-appointed guides are persistent. Choose one at the ticket office or none at all.",
        "Shoes come off in the mosque, and the stone burns in summer. Bring socks."
      ),
      "Pilgrims should know that **Sankassa**, one of the eight great Buddhist places, is about 175 km east of Agra. It fits here better than anywhere else. The details are in our [Dambadiva guide](" + L.dambadiva + ")."
    ),
    { photo: img("uae/tour-group-hawa-mahal-jaipur", 720, 480, "A tour group in front of Hawa Mahal, Jaipur", "Large group of older and younger travellers smiling in the street below the pink facade of Hawa Mahal"), ...S("Jaipur: the pink city and its wind palace",
      "Jaipur is 240 km from Agra, or five to six hours with a stop. King Jai Singh planned the city in 1727 with straight streets and nine blocks, long before anyone spoke of town planning. The old walls were painted pink in 1876 to welcome a prince, and the colour stayed.",
      "**Hawa Mahal**, the Palace of Winds, is really a tall screen. Behind its 953 small windows, the royal women watched processions without being seen. Come in the morning, when the sun is on the front, and take your picture from the café across the road.",
      "In the **City Palace**, look for the Peacock Gate. In the royal observatory, **Jantar Mantar**, a stone sundial as high as a house shows the time to within a few seconds. Both are a short walk from Hawa Mahal.",
      "The bazaars sell exactly what suitcases are made for: block-printed cotton, quilts, bangles of lac, leather slippers and blue pottery. Jaipur is also a gem city. If you come from Ratnapura you already know the rule: no certificate, no serious money.") },
    { photo: img("uae/friends-jal-mahal-lake-jaipur", 1024, 683, "At Man Sagar lake with Jal Mahal behind", "Two men and two women with arms around each other at a pink railing, with the water palace Jal Mahal in the lake behind them"), ...S("Amber Fort and Jal Mahal: go early",
      "**Amber Fort** lies 11 km outside Jaipur on a honey-coloured hill. Be there at eight, when it opens. You can walk up in fifteen minutes or take a jeep. We suggest leaving the elephants in peace.",
      "Its most famous room is the **Sheesh Mahal**, covered with thousands of small mirrors. A single candle was enough to fill it with stars. Go there first, before the groups arrive, and see the courtyards afterwards.",
      "On the way back, stop at the **Jal Mahal**, a palace that seems to swim in Man Sagar lake. You cannot go inside, so five minutes and a photo are enough. Street sellers here offer good roasted corn and bad sunglasses.",
      ol(
        "In the late afternoon, drive up to **Nahargarh Fort** for the view over the whole city.",
        "Eat a Rajasthani thali: a round tray with ten or more small dishes, refilled until you surrender.",
        "Leave Jaipur by 9 am if you must catch an evening flight from Delhi."
      ),
      "People often ask us whether Jaipur can be cut. It can, but it is usually the place they talk about most when they get home.") },
    S("Golden Triangle in five days: Delhi, Agra, Jaipur",
      ol(
        "**Day 1, Delhi:** land, rest, India Gate in the evening.",
        "**Day 2, Delhi to Agra:** leave at eight, Agra Fort in the afternoon, Mehtab Bagh at sunset.",
        "**Day 3, Agra to Jaipur:** Taj Mahal at sunrise, breakfast, Fatehpur Sikri, evening in Jaipur.",
        "**Day 4, Jaipur:** Amber Fort at eight, City Palace, bazaars.",
        "**Day 5, Jaipur to Delhi:** 280 km, then a flight after 9 pm."
      ),
      "Check that day 3 is not a Friday. If it is, begin a day later or turn the circle around. The loop is known as the **Golden Triangle**, and our page [Golden Triangle in 5 days](/golden-triangle-5-days) lists the stops in more detail.",
      "With two extra days, add Ranthambore for tigers, or spend them on markets with our [Delhi trip guide](" + L.delhi + ")."
    ),
    S("Taj Mahal tour price: car fares in rupees and LKR",
      table(
        ["Car", "Agra and back, same day", "Golden Triangle, 5 days"],
        [
          ["Sedan, 4 seats", "₹6,048 (LKR 21,630)", "₹16,250 (LKR 58,110)"],
          ["Ertiga, 6 seats", "₹7,371 (LKR 26,360)", "₹20,000 (LKR 71,520)"],
          ["Innova Crysta, 6 seats", "₹9,576 (LKR 34,240)", "₹22,500 (LKR 80,460)"],
          ["Tempo Traveller, 12 seats", "On request", "₹30,000 (LKR 107,280)"],
        ],
        "Per vehicle. The five-day price counts 250 km and ₹500 driver allowance per day. Tolls, parking, state tax and GST are extra."
      ),
      "Four friends in a sedan pay about LKR 14,530 each for five days of transport. The [toll page for Delhi to Agra](/delhi-to-agra-toll-charges) shows what the expressway adds.",
      "The driver arranges their own food and room, so you do not have to think about it. A tip at the end is your choice and not a duty."
    ),
    S("Taj Mahal photos without two hundred strangers",
      "Everybody takes the same picture from the same spot under the gate. Take it too, and then try these places.",
      ol(
        "**The left side of the garden:** trees frame the dome, and few people walk there.",
        "**The red mosque on the west:** its dark arch makes a natural frame around the white marble.",
        "**The edge of the pool:** hold the phone upside down, close to the water, and the reflection doubles.",
        "**The raised bench in the middle:** queues are shortest in the first twenty minutes.",
        "**Mehtab Bagh at sunset:** the river side, with birds instead of selfie sticks."
      ),
      "A sari or a white osariya looks wonderful against the stone, and older visitors often smile when they see a Kandyan drape here. Put it on at the hotel, since there is no place to change inside.",
      "Photographers at the gate offer prints. If you want one, agree on the number of pictures and the total price first, and pay when you hold them in your hand."
    ),
    S("Taking parents to the Taj Mahal",
      "The distance from the parking area to the tomb is longer than it looks. An **electric shuttle** covers the first part, and the rest is flat stone. The steps up to the marble platform are the hardest section.",
      ol(
        "Ask for a wheelchair at the ticket office, and bring one strong grandson to push.",
        "Use the toilets near the entrance before the security check.",
        "Sit in the shade on the east side while the younger ones go inside the tomb.",
        "Carry medicine in its original packet so that security understands it.",
        "Skip the afternoon heat from April to September completely."
      ),
      "For Jaipur, choose the jeep at Amber Fort. For the car, choose the Ertiga or the Crysta over a sedan, because a higher seat is kinder to old knees. A cushion and a small towel from home cost nothing and make five hours pass more easily."
    ),
    S("Shopping in Agra and Jaipur with a clear head",
      "Agra lives from marble and leather, and Jaipur from cloth and stones. Both cities also live from commissions. A shop that pays the person who brought you will add that amount to your bill.",
      table(
        ["Item", "Better in", "What to check"],
        [
          ["Marble inlay", "Agra", "Light shines through; inlay cannot be felt with a nail"],
          ["Leather shoes and bags", "Agra", "Stitching inside, smell, zips"],
          ["Block-print cotton, quilts", "Jaipur", "Small shifts in the pattern show handwork"],
          ["Lac bangles", "Jaipur", "Made before your eyes in Maniharon ka Rasta"],
          ["Blue pottery", "Jaipur", "Pack in the cabin bag; it breaks easily"]
        ],
        "Compare two shops before you buy anything above ₹2,000."
      ),
      "Large pieces can be shipped, but a promise is not a receipt. Pay by card, photograph the piece with the seller beside it, and write the item number on the bill."
    ),
    S("Agra tour mistakes we see every month",
      ol(
        "**Arriving on a Friday.** The gate is shut, and no guide can open it.",
        "**Wearing shoes with many laces.** You need covers or bare feet on the marble platform.",
        "**Buying the foreigner ticket** by reflex. Say SAARC.",
        "**Believing that the parking is closed** and a private shop is the \"only entrance\".",
        "**Carrying a drone, a tripod or a large power bank.** They stay outside, and the locker line is long.",
        "**Booking the return flight for the same evening.** One accident on the road and the plane leaves without you.",
        "**Photographing inside the mausoleum.** It is a grave, and pictures are not allowed there."
      ),
      "One more, and it is a kind one: people take two hundred pictures and look at the building for two minutes. Sit down on a bench by the pool and put the phone away for a while."
    ),
    S("Best months for Agra and Jaipur",
      table(
        ["Months", "Taj Mahal", "Jaipur"],
        [
          ["October, November", "Clear light, warm days", "Festive, busy at Deepavali"],
          ["December, January", "Fog in the morning, cold", "Sunny and cool; ideal"],
          ["February, March", "The best balance", "Dry and mild"],
          ["April to June", "Over 40°C on many days", "Very hot after 10 am"],
          ["July to September", "Green gardens, soft skies, humid", "Rain showers, fine sunsets"],
        ],
        "Typical conditions."
      ),
      "School holidays in **April** and **August** are possible with an early rhythm: monuments from six to ten, a pool or a nap at midday, bazaars after five. If you dream of cool air at that time, combine Agra with the hills instead. See [Shimla and Manali from Sri Lanka](" + L.hills + ")."
    ),
    S("Delhi Agra Jaipur tour package or private car?",
      "A **Delhi Agra Jaipur tour package** sells one price for hotels, transport, a guide and some meals. Read which entry tickets are included, and at which rate: with a Sri Lankan passport you should pay the SAARC price, so a package calculated with the foreigner ticket is too expensive.",
      "With a private car you choose the hotels yourself and decide how long to stay at the **Taj Mahal in Agra**. For a family of four this is often the calmer way. For one person, a shared group tour normally costs less."
    ),
    S("Taj Mahal, Agra: a two-day tour for families",
      "One day is enough to see the monument. Two days are enough to enjoy the town. This is how we would plan **Agra** for a family with children or parents:",
      ol("**Day 1, 8:00:** leave Delhi after breakfast. Reach Agra before lunch and check in.", "**Day 1, 15:00:** Agra Fort first, because its walls give you a distant view of the marble dome.", "**Day 1, 17:00:** Mehtab Bagh, the garden across the river, for the evening light. It is quiet and has its own ticket.", "**Day 2, sunrise:** the Taj Mahal, if it is not a Friday. Go back to the hotel for breakfast.", "**Day 2, 11:00:** return to Delhi, or continue to Jaipur by way of Fatehpur Sikri."),
      "The car stays with you on both days. At the minimum of 250 km per day, a sedan costs **₹6,500 for two days, about LKR 23,250**, including the driver's allowance. Tolls, parking and state tax are extra."
    ),
    S("What is included in an Agra tour by private car?",
      "Included in our written quote are the vehicle, fuel, the driver and the agreed kilometres. The driver's daily allowance is listed. **Not included** are monument tickets, a guide, meals, hotel rooms and tips.",
      "Ask for the toll and tax amounts before you confirm. Two offers can look alike until you see that one of them has left these lines out."
    ),
    S("How to book your Taj Mahal and Agra tour",
      "Apply for the visa about three weeks ahead. Our [India visa guide](" + L.visa + ") explains the US$10 and US$25 fees. For the total cost of a trip with hotels and food, see [India tour packages from Sri Lanka](" + L.cost + ").",
      "Then send us your dates on [WhatsApp](" + WA + "). We check them against the Friday rule, suggest a start time and reply with a written fare. A 15% advance confirms the car. All vehicles and general conditions are on the main page, [car with driver in India for Sri Lankans](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Which car is best for an Agra tour with four people?", "An Ertiga works for four people with small bags. Choose an Innova Crysta if you carry large suitcases or travel with older parents."),
    Q("What is the Taj Mahal ticket price for Sri Lankan citizens?", "₹540 for the grounds and ₹200 more for the main mausoleum, a total of ₹740 or about LKR 2,650."),
    Q("Do I have to show my passport for the SAARC ticket?", "Yes. Bring the original passport for every adult, and for children as proof of age."),
    Q("Is the Taj Mahal open on Poya days?", "Poya is not a closing day in India. Only Fridays are closed, so check the weekday."),
    Q("How far is the Taj Mahal from Delhi?", "About 230 km, or 3.5 to 4.5 hours by car on the Yamuna Expressway."),
    Q("Can I visit the Taj Mahal and return to Delhi the same day?", "Yes. Leave by 5:30 or 6 am, and you will be back at around 8:30 pm."),
    Q("Is there a direct flight from Colombo to Agra?", "No. Fly to Delhi and continue by car or train."),
    Q("Which gate of the Taj Mahal is best?", "The East Gate is usually less crowded in the morning. The West Gate is closer to the old city."),
    Q("Can I go inside the Taj Mahal?", "Yes, with the extra ₹200 ticket. The visit is short, and photography is not allowed inside."),
    Q("How much time do I need at the Taj Mahal?", "Two to three hours. The ticket allows up to three hours."),
    Q("How many days do I need for Agra and Jaipur?", "Three to four days from Delhi. Five days including Delhi is the comfortable version."),
    Q("Is Jaipur worth visiting on a first trip?", "Yes. Amber Fort, the City Palace and the bazaars show a side of India that Delhi and Agra do not."),
    Q("Are there discounts at Jaipur's monuments for SAARC visitors?", "The palaces and forts there are run by other authorities. Ask at the counter, because their categories differ from Agra's."),
    Q("Is it better to take a car or a train to Agra?", "The train is good for two light travellers. A car is easier for families, for luggage and for going on to Jaipur."),
    Q("What should I wear at the Taj Mahal?", "Modest, comfortable clothes and easy shoes. Bright colours look beautiful in photos against the marble."),
    Q("Can we meet a guide in Agra?", "Yes, licensed guides wait at the ticket offices. We do not arrange guides, but the driver can take you to the right counter."),
  ],
}
