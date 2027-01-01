import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, hkd, img, type HkPage } from "./shared"

// Checked 1 January 2027. Taj Mahal: ₹1,100 + ₹200 mausoleum, free under 15, closed on Friday, Agra Fort ₹650 (₹600 on Friday), night view ₹750 (tajmahal.gov.in).
// Fares are the published ones: same-day return ₹6,048 / 7,371 / 9,576 / 12-seat 10,620, one way ₹4,284, two days = 2 x day rate.
// Keyword Planner, Hong Kong, a month. 1k to 10k: taj mahal, delhi. 100 to 1k: agra, seven wonders of the world.
// 10 to 100: taj mahal tour, taj mahal day trip, taj mahal tour from delhi, taj mahal from delhi, delhi to taj mahal, delhi to agra, delhi to agra by car, delhi to agra train, taj mahal tickets, ticket price, opening hours, location, inside, history, facts, mumtaz mahal, shah jahan, agra fort, fatehpur sikri, things to do in agra, oberoi amarvilas, delhi agra jaipur (tour), golden triangle india.
export const tajMahal: HkPage = {
  slug: "taj-mahal-tour-by-cab",
  navTitle: "Taj Mahal tour by cab",
  navNote: "Delhi to Agra cab fares in HK$, 1 and 2-day plans, tickets, opening hours and Agra Fort",
  metaTitle: "Taj Mahal Tour from Hong Kong: Delhi to Agra Cab in HK$",
  metaDescription: "Taj Mahal tour by private cab from Delhi: same-day return from HK$507, 1 and 2-day plans, tickets, opening hours, Agra Fort, and Delhi Agra Jaipur tour.",
  h1: "Taj Mahal Tour by Cab from Delhi",
  h1Tagline: "Private cab to Agra and back",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "taj mahal tour",
  ctaHeading: "Book your Taj Mahal cab",
  intro: "The **Taj Mahal** is in **Agra**, about 230 km from Delhi. A private cab takes you there in around four hours, waits for you, and brings you back the same night or after a stay. This page is for travellers from Hong Kong. It has the fare for every cab, a **1-day and 2-day Taj Mahal tour**, ticket prices, and honest advice about crowds, Fridays and fog.",
  quick: {
    q: "How much is a Taj Mahal tour by cab from Delhi?",
    a: `A same-day cab from Delhi to the Taj Mahal and back costs **${fare(6048)} for a sedan**, **${fare(7371)} for an Ertiga** and **${fare(9576)} for an Innova Crysta**, per vehicle. The ticket is **₹1,100 (${hkd(1100)})**, plus ₹200 to go inside. The Taj Mahal is **closed on Friday**. Leave Delhi at 5 or 6 am.`,
  },
  hero: img("/tour-photos/taj-mahal-agra-four-friends-on-the-lawn.jpg", 1400, 1050, "Four friends at the Taj Mahal", "Two men and two women smiling in front of the green lawn and the Taj Mahal in Agra"),
  sections: [
    S("Delhi to Agra cab fare in Hong Kong dollars",
      table(
        ["Cab", "People", "Same-day return", "One way", "Each person, full cab"],
        [
          ["Sedan (Dzire, Etios)", "Up to 4", fare(6048), fare(4284), hkd(6048 / 4)],
          ["SUV (Ertiga, Carens)", "Up to 6", fare(7371), "Ask us", hkd(7371 / 6)],
          ["Innova Crysta", "6 to 7", fare(9576), "Ask us", hkd(9576 / 6)],
          ["12-seat Tempo Traveller", "Up to 12", fare(10620), "Ask us", hkd(10620 / 12)],
        ],
        "Price for the whole cab with driver. HK$1 is about ₹11.93. Tolls, parking, state tax and GST may be extra and are listed in your quote."
      ),
      `Look at the last column. With four friends, the **Delhi to Taj Mahal** cab costs about ${hkd(1512)} each, there and back. That is less than many dinners in Central.`,
      `**One way or return?** Two one-way sedans cost ${fare(8568)}. A same-day return costs ${fare(6048)}. So if you come back to Delhi, always book the return. One way is right when you continue by train or stay in Agra for long.`
    ),
    {
      ...S("1-day Taj Mahal tour from Delhi",
        "This is the classic **Taj Mahal day trip**. It is long, but it works well with a cab, because you can sleep on the road.",
        table(
          ["Time", "What happens"],
          [
            ["5:30 am", "Pickup at your hotel in Delhi"],
            ["7:30 am", "Breakfast stop on the Yamuna Expressway"],
            ["9:30 am", "Arrive in Agra, buy tickets, small shuttle to the gate"],
            ["10:00 am", "Two hours at the Taj Mahal"],
            ["12:30 pm", "Lunch"],
            ["2:00 pm", "Agra Fort"],
            ["3:45 pm", "Marble workshop or Mehtab Bagh garden, if you like"],
            ["4:30 pm", "Start back to Delhi"],
            ["8:30 pm", "Hotel in Delhi"],
          ]
        ),
        "Hong Kong travellers have one advantage here. Delhi is two and a half hours behind, so 5:30 am feels like 8 am to you on the first days. Do the Taj Mahal early in your trip and the alarm will not hurt.",
        "**Do not add Jaipur or Fatehpur Sikri to this day.** It looks possible on a map, and everybody regrets it."
      ),
      photo: img("/tour-photos/agra-fort-guests-on-red-sandstone-ramp.jpg", 1400, 1050, "Agra Fort, red stone and wide ramps", "Woman in a white dress and man in a white shirt on the sandstone ramp of Agra Fort"),
    },
    S("2-day Taj Mahal tour with a night in Agra",
      `Two days cost ${fare(6500)} for a sedan, which is only ${hkd(452)} more than the one-day return. Add a hotel, and you get two different Taj Mahals: one in the evening and one in the morning.`,
      table(
        ["Day", "Morning", "Afternoon", "Evening"],
        [
          ["Day 1", "Leave Delhi at 9 am", "Lunch, Itimad-ud-Daulah, Agra Fort", "Sunset from Mehtab Bagh across the river"],
          ["Day 2", "Taj Mahal at opening time, then breakfast", "Kinari Bazaar or drive back", "Delhi around 5 pm"],
        ]
      ),
      "Who should choose two days? Anyone with parents or children, photographers, and travellers in December and January, when fog can hide the building until ten in the morning.",
      "The driver stays in Agra too, and his allowance is already in the day rate. You do not need to book him a room."
    ),
    S("Taj Mahal tickets and ticket price",
      table(
        ["Ticket", "Foreign visitor", "In HK$"],
        [
          ["Taj Mahal grounds", "₹1,100", hkd(1100)],
          ["Main tomb, extra ticket", "₹200", hkd(200)],
          ["Agra Fort", "₹650, or ₹600 on Friday", hkd(650)],
          ["Taj Mahal at night", "₹750", hkd(750)],
          ["Child under 15, daytime", "Free", "HK$0"],
        ],
        "Prices on tajmahal.gov.in, checked on 1 January 2027."
      ),
      h3("How to buy"),
      ol(
        "**Online** on the official monument ticket site. You need your passport number and the date. Hong Kong cards do not always work there.",
        "**At the gate** in cash. Bring ₹1,300 per adult in small notes.",
        "**From a stranger near the car park:** please do not. Some \"helpers\" ask for double and give a normal ticket."
      ),
      "Ask for the line for foreign visitors. It is shorter. A bottle of water and shoe covers are normally part of the ticket.",
      "HKSAR, British and other foreign passports all pay the same price. Only Indian citizens and a few neighbouring countries have a lower one."
    ),
    S("Taj Mahal opening hours and the Friday rule",
      "**Opening hours:** from 30 minutes before sunrise until 30 minutes before sunset. **Closed every Friday.**",
      table(
        ["Your day in Agra", "What is open"],
        [
          ["Saturday to Thursday", "Taj Mahal, Agra Fort and all other sights"],
          ["Friday", "Agra Fort, Itimad-ud-Daulah, Mehtab Bagh, Fatehpur Sikri, but not the Taj Mahal"],
          ["Full moon, two nights before and after", "Short night visits, except on Fridays and in Ramadan"],
        ]
      ),
      "Be careful on three Hong Kong holidays in 2027. **Good Friday is 26 March**, **National Day is Friday, 1 October**, and **Chung Yeung is Friday, 8 October**. On all three days the Taj Mahal is shut. Plan Delhi or Jaipur for the Friday and Agra for the Saturday.",
      "Weekends bring many visitors from Delhi. Tuesday, Wednesday and Thursday are the calm days. The first hour after opening is calm on any day."
    ),
    {
      ...S("Inside the Taj Mahal: a walk in two hours",
        ol(
          "**The great gate.** Stop in the dark doorway. The white dome seems to grow smaller as you walk towards it.",
          "**The first view.** Everyone takes the same photo here. Step to the left side, wait two minutes, and the space clears.",
          "**The long pool.** The reflection is best when there is no wind, so go early.",
          "**The platform.** Put on the shoe covers. Look up at the flowers: they are cut stones, set into marble.",
          "**The tomb chamber.** Dim light, soft voices, no photos. Mumtaz Mahal lies in the exact middle.",
          "**The river side.** People forget this part. It has shade, a breeze and a view to Agra Fort.",
          "**The mosque.** From its arch you get the best framed picture of the day."
        ),
        "You can touch the wall gently in some places, and you will feel how smooth the inlay is. A licensed guide at the gate explains the stones and the numbers. Agree on the fee and the time before you start. We can arrange a guide if you tell us a few days ahead."
      ),
      photo: img("/tour-photos/taj-mahal-agra-guest-touching-marble-inlay.jpg", 1400, 788, "Carved marble on the wall of the tomb", "Man beside tall flower carvings and inlaid borders on the white marble wall of the Taj Mahal"),
    },
    S("Taj Mahal history and facts in five minutes",
      "**Shah Jahan** was the fifth Mughal emperor. His wife **Mumtaz Mahal** died in 1631 after the birth of their fourteenth child. He built the Taj Mahal as her tomb.",
      table(
        ["Question", "Short answer"],
        [
          ["When was it built?", "Started about 1632, main tomb ready about 1643, whole site about 1653"],
          ["How many workers?", "About 20,000"],
          ["How high is it?", "About 73 metres"],
          ["What is it made of?", "White marble from Makrana in Rajasthan, on a brick core"],
          ["Is it a palace or a temple?", "Neither. It is a tomb, with a mosque beside it"],
          ["Is it a world wonder?", "UNESCO World Heritage since 1983, and one of the New Seven Wonders chosen in 2007"],
        ]
      ),
      "Towards the end of his life, Shah Jahan was locked up in Agra Fort by his own son. From a small marble tower he could see the tomb across the river. When you stand at that window, the story is suddenly very close.",
      "People say that he wanted a second tomb in black marble on the other side. Guides love this tale, but historians have found no proof.",
      "The **seven wonders of the world** list also has the Great Wall of China. Many Hong Kong visitors have already seen that one, so this may be your second."
    ),
    S("Taj Mahal location: how far is it from Delhi?",
      "The Taj Mahal stands on the south bank of the Yamuna river in Agra, in the state of Uttar Pradesh. It is not in Delhi, although many people think so.",
      table(
        ["From", "Distance", "Time by cab"],
        [
          ["Delhi airport", "About 235 km", "4 to 4½ hours"],
          ["Connaught Place, New Delhi", "About 230 km", "About 4 hours"],
          ["Noida", "About 200 km", "3 to 3½ hours"],
          ["Mathura", "About 60 km", "1½ hours"],
          ["Jaipur", "About 240 km", "4½ to 5 hours"],
        ]
      ),
      "Most of the way is the **Yamuna Expressway**, a toll road with three lanes on each side. It is the easiest highway you will use in India. The slow parts are the first hour in Delhi and the last half hour in Agra."
    ),
    S("Delhi to Agra by car or by train?",
      table(
        ["", "Private cab", "Fast train"],
        [
          ["Start", "Your hotel door", "A station, with a ride to reach it"],
          ["Travel time", "About 4 hours", "About 2 hours on the train"],
          ["Price for one", "Whole cab", "One seat, cheaper"],
          ["Price for four", `${hkd(1512)} each, return`, "Four seats, plus cabs in both cities"],
          ["Bags", "Stay in the boot", "With you all day"],
          ["Changes", "Stop or leave when you like", "Fixed time"],
          ["Fog in January", "Slow, but you arrive", "Delays are common"],
        ]
      ),
      "**Our honest view:** a single traveller with a backpack can take the **Delhi to Agra train** and will save money. For two or more, or with luggage, the cab wins. Train tickets for foreign visitors also need an account or a visit to the station, and the good trains fill up days ahead."
    ),
    S("Things to do in Agra after the Taj Mahal",
      table(
        ["Place", "Why go", "Time"],
        [
          ["Agra Fort", "Palaces behind a red wall, with the view of Shah Jahan", "1½ hours"],
          ["Itimad-ud-Daulah", "The \"baby Taj\", tiny and richly decorated", "45 minutes"],
          ["Mehtab Bagh", "Garden behind the Taj, across the river", "45 minutes"],
          ["Sikandra, tomb of Akbar", "Deer in the garden, on the road to Delhi", "45 minutes"],
          ["Kinari Bazaar", "Real market life, spices, cloth", "1 hour"],
          ["Fatehpur Sikri", "An empty royal city, 40 km away", "2 hours"],
        ]
      ),
      "With one free slot, take the fort. With two, add Mehtab Bagh at sunset. It costs little, and there are far fewer people than at the main gate.",
      "**Marble shops:** the workshops are interesting, and the men really do cut the stones by hand. But prices for visitors start high. If you want a table top sent to Hong Kong, ask for the full price with shipping and customs in writing, or leave it."
    ),
    S("Agra hotels with a view of the Taj Mahal",
      "Agra has rooms for every budget. The hotel most people ask about is the **Oberoi Amarvilas**, where the rooms look towards the Taj Mahal. It is expensive and sells out around Christmas and Lunar New Year.",
      table(
        ["Type of stay", "Good for", "Think about"],
        [
          ["Luxury hotel near the east gate", "Special trip, view from bed", "Book months ahead"],
          ["Business hotel on Fatehabad Road", "Families, pool, buffet", "Ten minutes by cab from the gate"],
          ["Guesthouse in Taj Ganj", "Low price, roof café with a view", "Narrow lanes, the cab stops outside"],
          ["Homestay", "Home food and talk", "Fewer services at night"],
        ]
      ),
      "A roof café in Taj Ganj gives you the famous view for the price of a tea. So does a garden ticket for Mehtab Bagh. You do not need the most expensive room to see the dome at sunrise.",
      "The cab fare does not include a hotel. Choose your own, and send us the address."
    ),
    S("Delhi, Agra and Jaipur: the Golden Triangle India tour",
      "If you fly six hours, three cities are better than one. The **Delhi Agra Jaipur tour** needs at least three days, and four is comfortable.",
      table(
        ["Plan", "Sedan", "Ertiga", "Innova Crysta"],
        [
          ["3 days: quick", fare(9750), fare(12000), fare(13500)],
          ["4 days: best for most", fare(13000), fare(16000), fare(18000)],
          ["5 days: with Ranthambore or Pushkar", fare(16250), fare(20000), fare(22500)],
        ],
        "Days on the road with one cab and driver. Hotels and entry tickets are not included."
      ),
      "On the way from Agra to Jaipur you pass **Fatehpur Sikri** and the deep step well of Abhaneri, so the transfer day becomes a sightseeing day. Day-by-day plans are on [Golden Triangle in 4 days](/golden-triangle-4-days) and [Golden Triangle in 5 days](/golden-triangle-5-days).",
      "More time? Go on to the lakes and the desert with our [Rajasthan trip by private cab](" + L.rajasthan + ")."
    ),
    S("Which cab is right for your group?",
      fleetTable("hk", [2, 4], "Price for the whole vehicle at the day rate. HK$1 is about ₹11.93. Tolls, parking, state tax and GST are extra."),
      table(
        ["Your group", "Our advice"],
        [
          ["Couple or two friends", "Sedan"],
          ["Two adults, two children", "Sedan for one day, Ertiga with suitcases"],
          ["Four adults", "Innova Crysta, more room for legs"],
          ["Parents, grandparents, one child", "Innova Crysta"],
          ["8 to 11 people", "12-seat Tempo Traveller"],
          ["School or company group", "20 or 26 seats"],
        ]
      ),
      "Four hours each way is like driving from Hong Kong to Shantou. An extra seat matters more than it does for a short city ride."
    ),
    S("Best time for a Taj Mahal tour",
      table(
        ["Month", "Weather in Agra", "Advice"],
        [
          ["January", "4 to 20°C, fog", "Go late in the morning or stay the night"],
          ["February", "10 to 25°C", "One of the best months, good for Lunar New Year"],
          ["March", "15 to 32°C", "Very good, go early"],
          ["April to June", "Up to 45°C", "Only at sunrise"],
          ["July and August", "Rain, 26 to 35°C", "Green gardens, fewer people, carry an umbrella"],
          ["September", "25 to 34°C", "Rain ends, good value"],
          ["October and November", "15 to 33°C", "Clear mornings, busy"],
          ["December", "8 to 23°C", "Nice days, fog possible in the second half"],
        ],
        "Typical values."
      ),
      "Hong Kong summer is humid. Agra in May is dry and much hotter, and the white marble throws the light back at you. Sunglasses are not a luxury there.",
      "After rain the pools are full and the marble looks cleaner. If you can only travel in the school summer holiday, August is better than June."
    ),
    S("What to wear and what not to carry",
      "Cover shoulders and knees if you can. Nobody will send you away in shorts, but this is a tomb. Strong colours look great against white marble: red, yellow or blue, and not beige.",
      table(
        ["Allowed at the gate", "Leave it in the cab"],
        [
          ["Phone, camera, small bag", "Tripod, drone, large backpack"],
          ["Water", "Food, chewing gum, snacks"],
          ["Passport", "Lighter, cigarettes, vape"],
          ["Medicine", "Knife, scissors, tools"],
          ["Hat, umbrella", "Flags, banners, toys"],
        ]
      ),
      "Security checks women and men in separate lines. If your friend's line is longer, agree on a meeting point: the first bench behind the great gate is easy to find.",
      "Your other bags stay locked in the boot while the driver waits at the car park. Keep passports, cash and laptops with you, or in the hotel safe."
    ),
    S("Taj Mahal tour with children, parents or a wheelchair",
      "**Children** under 15 enter free. Bring a passport to prove the age. Tell them the story first, and give them a task, such as counting the domes. Two hours are enough.",
      "**Older parents:** the walk from the car park to the gate is done by a small electric vehicle. Inside, the way is flat until the platform. The steps to the tomb can be skipped, and the view from the garden is better anyway.",
      "**Wheelchair:** ask at the ticket area. A ramp leads to the main level. Bring a helper, as the paths are long and the stone is uneven in places.",
      ol(
        "Plan one toilet stop on the expressway and one before the gate.",
        "Order plain rice, dal and bread for a careful stomach.",
        "Ask the driver for a slower start on the second day.",
        "Carry tissues and hand gel. Not every stop has them."
      )
    ),
    S("Food between Delhi and Agra",
      "Breakfast on the expressway is part of the trip. The big rest stops have coffee chains, parathas and clean toilets. Lunch in Agra is easy to find near Fatehabad Road.",
      table(
        ["Try this", "What it is", "Spice"],
        [
          ["Aloo paratha", "Flat bread filled with potato, with yogurt", "Mild"],
          ["Dal makhani", "Black lentils with cream", "Mild"],
          ["Mughlai chicken", "Rich sauce with nuts", "Medium"],
          ["Petha", "Sweet from a white gourd, sold by every shop", "None"],
          ["Lassi", "Cold yogurt drink, sweet or salted", "None"],
        ]
      ),
      "Vegetarians have an easy life here, and most restaurants mark dishes with a green dot. Pork and beef are rarely on the menu. Say \"less spicy\" twice, once when you order and once with a smile.",
      "If the driver suggests a place and you want another, tell him. It is your cab and your lunch."
    ),
    S("Common problems in Agra, and how to avoid them",
      table(
        ["Someone says", "The truth"],
        [
          ["\"The Taj is closed, come to my shop\"", "Only Friday is closed"],
          ["\"Your cab cannot go further, take my cart\"", "True near the gate, but use the official shuttle"],
          ["\"Free guide, no money\"", "You will be asked to pay at the end"],
          ["\"Photo from this spot, special place\"", "He expects a tip"],
          ["\"Export price, government shop\"", "Just a normal shop"],
        ]
      ),
      "A friendly \"no, thank you\" and walking on is enough. Do not stop to explain. Write down the name of your car park and the number plate, and message the driver ten minutes before you come out."
    ),
    S("From Hong Kong to the Taj Mahal in one weekend?",
      "It is possible, and some people do it with one day of leave. Here is an honest plan:",
      ol(
        "**Friday night:** flight from Hong Kong, arrive in Delhi late, sleep near the airport.",
        "**Saturday, 9 am:** cab to Agra. Fort in the afternoon, sunset at Mehtab Bagh, hotel.",
        "**Sunday at sunrise:** Taj Mahal. Breakfast, drive to Delhi airport, flight in the evening.",
        "**Monday morning:** land in Hong Kong."
      ),
      `The two cab days cost ${fare(6500)} for a sedan. Check that your flight leaves late enough on Sunday, and that you have the visa. An HKSAR passport needs a paper visa from the Consulate, as explained on our [India visa for Hong Kong](` + L.visa + ") page.",
      "If you arrive by day, the cab can take you from Terminal 3 straight to Agra. The details are on [Delhi airport cab for Hong Kong flights](" + L.airport + ")."
    ),
    S("Sunrise, midday or sunset: when is the Taj Mahal best?",
      table(
        ["Time", "Light", "People", "Needs a night in Agra?"],
        [
          ["Sunrise", "Soft, pink to gold", "Fewest", "Yes"],
          ["10 am to noon", "Bright white", "Many", "No"],
          ["Noon to 3 pm", "Hard light, hot floor", "Medium", "No"],
          ["Last two hours", "Warm, long shadows", "Many", "Better with one"],
        ]
      ),
      "The marble changes its colour through the day, and that is not a story for tourists. It is grey before the sun, pink for a few minutes, white at noon and cream in the evening.",
      "**For photos with your phone:** clean the lens, lock the brightness on the dome, and take one picture with a person small in the middle. It shows the size better than any wide shot. At opening time, walk quickly to the far end first and take the pool on your way back."
    ),
    S("What is in the cab price, and what is not?",
      table(
        ["Cost", "In the price?"],
        [
          ["Cab, fuel and driver", "Yes"],
          ["Driver allowance", "Yes, in the day rate"],
          ["Yamuna Expressway toll and parking", "Extra, shown in the quote"],
          ["State tax and GST", "Extra, shown in the quote"],
          ["Taj Mahal ticket", "No, paid by you"],
          ["Guide", "No, on request"],
          ["Meals and hotel", "No"],
          ["Tip for the driver", "Your choice"],
        ]
      ),
      "Ask any company for the same list before you compare. A very low price on the internet often leaves out the toll, the tax or the way back.",
      "With us there are no shopping stops that you did not ask for. If you want to see carpets or marble, say so. If not, the time belongs to the monuments."
    ),
    S("Three sample Taj Mahal trips from Hong Kong",
      h3("Two friends, five days of leave"),
      `Day one is for the flight and an early night. Day two is a free walk through New Delhi. On day three the sedan leaves at 5:30 am for the one-day tour, for ${hkd(6048 / 2)} each. Day four is for shopping, and day five for the flight home.`,
      h3("Family of six with grandparents"),
      `They take an Innova Crysta for two days, ${fare(9000)} for the whole cab. Start at 9 am, hotel with a pool in Agra, sunset across the river. The grandparents skip the fort and rest. Everybody sees the Taj Mahal together after breakfast.`,
      h3("Ten colleagues after a fair in Noida"),
      `A 12-seat Tempo Traveller picks them up at 6 am at the hotel in Noida. Noida is already on the right side of the city, so they save almost an hour. The same-day return costs ${fare(10620)}, about ${hkd(1062)} each, before tolls and tax.`,
      "Which one sounds like you? Send us that example with your own dates, and we change it where needed."
    ),
    S("Fatehpur Sikri: worth the detour?",
      "**Fatehpur Sikri** was the capital of Emperor Akbar for about fourteen years, and then it was left empty. The palaces of red sandstone still stand, with a huge mosque next to them. It lies about 40 km west of Agra.",
      table(
        ["Your plan", "Go or skip?"],
        [
          ["One-day tour from Delhi", "Skip, there is no time"],
          ["Two days, back to Delhi", "Go on the first afternoon in place of a garden"],
          ["Agra to Jaipur", "Go, it is beside your road"],
          ["With small children", "Short visit, big open yards, little shade"],
        ]
      ),
      "Cars park below the hill, and a bus takes you up. Men at the car park will offer to guide you, and some follow you into the mosque. Choose a guide with an official card, or say no and keep walking. Visit early or late, because the red stone keeps the heat."
    ),
    S("Other stops between Delhi and the Taj Mahal",
      "The old road to Agra passes **Mathura** and **Vrindavan**, the towns of Lord Krishna. There are hundreds of temples, evening songs and milk sweets. You need the two-day plan for this, as the lanes are slow and most temples close at midday.",
      table(
        ["Stop", "Who will like it", "Extra time"],
        [
          ["Vrindavan", "Travellers who want living temples", "3 to 4 hours"],
          ["Mathura", "People interested in the birth place of Krishna", "2 hours"],
          ["Wildlife SOS bear or elephant centre", "Families, visit by booking only", "2 hours"],
          ["Sikandra", "Anyone, it is beside the road", "45 minutes"],
        ]
      ),
      "Hold on to your glasses in Vrindavan. The monkeys there are famous for taking them, and they want fruit in exchange. It sounds like a joke, but the driver will warn you as well.",
      "Extra kilometres and hours are added to the fare, so name these stops when you book and not on the road."
    ),
    S("Private cab or group tour to the Taj Mahal?",
      table(
        ["", "Private cab", "Coach tour"],
        [
          ["Start", "When you want", "Fixed, with several hotel stops"],
          ["Time at the Taj Mahal", "As long as you like", "Often about 90 minutes"],
          ["Shops", "Only if you ask", "Often part of the day"],
          ["Price", "Per cab", "Per person"],
          ["Someone feels sick", "You stop or go back", "The group waits, or not"],
          ["Language", "Driver speaks simple English", "Guide speaks English"],
        ]
      ),
      "A coach can be cheaper for one person. With three or four people the cab usually costs about the same, and the day is your own. If you like a guide's stories, book the cab and add a guide in Agra. That gives you both."
    ),
    S("How to book your Taj Mahal cab",
      ol(
        "Send the date, the number of people and the pickup address on [WhatsApp](" + WA + ").",
        "Say if you want one day, two days or the way on to Jaipur.",
        "Check the written fare, with the list of extras.",
        "Pay 15% to confirm.",
        "On the evening before, you receive the driver's name, phone number and number plate."
      ),
      "Two or three days of notice are normally enough for a sedan. In October, at Christmas and at Lunar New Year, please write earlier.",
      "Questions about payment, drivers or other cities? See the main page: [cab in India from Hong Kong](" + HUB + "). The route itself is described on [Delhi to Agra cab service](/delhi-to-agra-cab-service)."
    ),
  ],
  faqs: [
    Q("Can I visit the Taj Mahal from Delhi in one day?", "Yes. Leave at 5:30 am, arrive around 9:30 am, see the Taj Mahal and Agra Fort, and be back in Delhi around 8:30 pm."),
    Q("How much is a cab from Delhi to the Taj Mahal?", `A same-day return costs ${fare(6048)} for a sedan, ${fare(7371)} for an Ertiga and ${fare(9576)} for an Innova Crysta.`),
    Q("How much is the Taj Mahal ticket for Hong Kong visitors?", `₹1,100 (${hkd(1100)}) for the grounds and ₹200 (${hkd(200)}) more for the main tomb. Children under 15 enter free by day.`),
    Q("On which day is the Taj Mahal closed?", "Every Friday. In 2027 this includes Good Friday (26 March), National Day (1 October) and Chung Yeung (8 October)."),
    Q("What are the Taj Mahal opening hours?", "From 30 minutes before sunrise to 30 minutes before sunset, Saturday to Thursday."),
    Q("Where is the Taj Mahal?", "In Agra, Uttar Pradesh, about 230 km south of Delhi and about four hours away by cab."),
    Q("Who built the Taj Mahal?", "The Mughal emperor Shah Jahan, as a tomb for his wife Mumtaz Mahal. Work started about 1632."),
    Q("How long do I need at the Taj Mahal?", "About two hours. Add one and a half hours for Agra Fort."),
    Q("Is the Taj Mahal one of the seven wonders of the world?", "Yes. It was chosen as one of the New Seven Wonders in 2007, and it is a UNESCO World Heritage site."),
    Q("Is the train better than a cab to Agra?", "For one person with little luggage it is cheaper. For two or more people the cab is easier, because it goes from door to door and carries the bags."),
    Q("Can I go inside the Taj Mahal?", "Yes, with the extra ₹200 ticket for the main tomb. Photos are not allowed in the chamber."),
    Q("Can I see the Taj Mahal at night?", "Only around the full moon, in small groups, for ₹750. Not on Fridays and not in Ramadan."),
    Q("What should I wear at the Taj Mahal?", "Light clothes that cover shoulders and knees, easy shoes and a hat. Shoe covers are used on the platform."),
    Q("Can the cab drop me at the gate?", "No. Petrol and diesel cars stop at a car park outside the protected zone. A small electric shuttle takes you to the gate."),
    Q("Can we combine the Taj Mahal with Jaipur?", `Yes. Delhi, Agra and Jaipur take three to five days. Four days in a sedan cost ${fare(13000)}.`),
    Q("Is a Taj Mahal tour good for older parents?", "Yes, with a night in Agra and an Innova Crysta. Ask for a wheelchair at the ticket area if they cannot walk far."),
  ],
}
