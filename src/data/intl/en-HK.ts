import type { InternationalPage } from "@/src/data/internationalPages"
import { fleetTable } from "./fleet"
import { p, h3, ul, ol, table, localRates, EN_RATES, WA } from "./helpers"

// Checked 1 January 2027.
// Visa: cgihk.gov.in/visaservice (page dated 31 December 2026): apply in person at the Consulate, by appointment. No HKD fee there. General Instructions page: 5 to 7 working days. e-Visa: Hong Kong and China are not among the 175 places on indianvisaonline.gov.in/evisa/tvoa.html.
// Public holidays: gov.hk general holidays for 2027. Flights: cathaypacific.com and airindia.com route pages.
// HK$1 = ₹11.93 (1 January 2027, same rate as "hk" in ./fleet). Trip fares: 250 km a day x published rate + ₹500 driver allowance a day; Agra fares are the published ones.
// Keyword Planner, location Hong Kong, Dec 2025 to Nov 2026, searches a month:
// 1k to 10k: taj mahal, delhi, new delhi, hong kong to delhi flight, indian consulate hong kong, consulate general of india hong kong, himalaya, kashmir, kerala, diwali.
// 100 to 1k: india visa, india visa hong kong, india e visa, hong kong to delhi, hong kong to india flight, delhi airport, delhi weather, india weather, india holiday, agra, jaipur, rajasthan, udaipur, jodhpur, jaisalmer, varanasi, ganges river, rishikesh, yoga retreat, ayurveda, amritsar, golden temple, dharamsala, ladakh, lumbini, holi festival, study tour.
// 10 to 100: india taxi, india cab, delhi taxi, delhi airport taxi, private driver india, india tour, india group tour, golden triangle india, minibus hire with driver.
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
const hkd = (rupees: number) => `HK$${fmt(rupees / 11.93)}`
const fare = (rupees: number) => `₹${fmt(rupees)} (${hkd(rupees)})`

export const enHK: InternationalPage = {
  locale: "en-HK",
  code: "hk",
  country: "Hong Kong",
  short: "Hong Kong",
  flag: "🇭🇰",
  lang: "en",
  inlineLinks: true,
  related: ["en-MO", "en-SG", "en-MY", "en-AU", "en-GB"],
  h1: "Book a Cab in India from Hong Kong",
  h1Tagline: "Private driver for Delhi, Agra and Jaipur",
  h1Stacked: true,
  metaTitle: "Cab in India from Hong Kong: Private Driver & HK$ Fares",
  metaDescription:
    "Book a cab in India from Hong Kong: Delhi airport pickup, Taj Mahal, Jaipur and group tours with a driver. Fares in HK$, flights, visa and consulate help.",
  metaDescriptionShort: "Delhi cab with driver, fares in HK$ and India visa help for Hong Kong",
  primaryKeyword: "India cab",
  secondaryKeywords: [
    "Hong Kong to Delhi flight", "India visa Hong Kong", "Indian consulate Hong Kong", "Taj Mahal", "Delhi airport cab", "private driver India", "cab in Delhi", "Golden Triangle India",
    "India group tour", "Jaipur", "Rajasthan", "Varanasi", "Rishikesh yoga", "Golden Temple Amritsar", "India weather", "Diwali",
  ],
  intro:
    "Flying from Hong Kong to **Delhi**? Book an **India cab with a private driver** for the airport, the **Taj Mahal**, Jaipur or a full India tour. Your cab is ready when you land. Search for a cab above or [send us your plan on WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "India cab from Hong Kong: the short answer",
      blocks: [
        p(`**A private cab with a driver in India costs from ${fare(3250)} a day.** This is the price of the whole sedan, not the price per person. It includes up to 250 km, fuel, the driver, and ₹500 for the driver's meals and room.`),
        ul(
          `**Taj Mahal and back in one day:** ${fare(6048)} by sedan.`,
          `**Golden Triangle in five days:** ${fare(16250)} by sedan.`,
          "**Flight:** about six hours non-stop from Hong Kong to Delhi.",
          "**Visa:** Hong Kong is not on India's e-Visa list. HKSAR passport holders apply at the Indian Consulate in Admiralty.",
          "**To book:** a written fare on WhatsApp, then a 15% advance."
        ),
        p("We are Go India Cab, a cab company in Delhi. We provide the cab and the driver. You book your own flights, hotels and guides, so our fare stays simple."),
      ],
    },
    {
      kind: "other",
      heading: "India cab fares in Hong Kong dollars",
      blocks: [
        p("These are our prices for trips outside Delhi, from a small sedan to a 26-seat minibus."),
        fleetTable("hk", [3, 5], "Price per vehicle. HK$1 is about ₹11.93 (1 January 2027). Each day includes 250 km and the driver allowance. Tolls, parking, state tax and GST are extra."),
        p(`**Share the cab and save.** Two friends in a sedan pay about ${hkd(1625)} each per day. Five colleagues in an Innova Crysta pay about ${hkd(900)} each. The more seats you fill, the less each person pays.`),
        p("Kilometres are counted over the whole trip. A quiet day in Jaipur balances a long day on the highway. If the total goes above the limit, you pay only the extra kilometres at the rate in the table."),
      ],
    },
    {
      kind: "airport",
      heading: "Hong Kong to Delhi flight and airport cab",
      blocks: [
        p("**Cathay Pacific, Air India and IndiGo are listed with direct flights from Hong Kong to Delhi.** Air India gives a flying time of about 5 hours 35 minutes, and Cathay Pacific says 6 to 7 hours. Other airlines go through cities such as Bangkok or Singapore. Schedules change, so check the airline before you pay."),
        p("**Delhi is 2 hours 30 minutes behind Hong Kong, all year.** When it is 6:00 pm in Hong Kong, it is 3:30 pm in Delhi."),
        h3("Delhi airport cab: what to do after landing"),
        ol(
          "Before you fly, fill in the free e-Arrival Card. It opens three days before landing. See our [e-Arrival Card guide](/blog/india-e-arrival-card).",
          "Show your passport and visa at immigration in Terminal 3.",
          "Collect your bags and take out some rupees.",
          "Open WhatsApp on the airport Wi-Fi. You will find the driver's name, phone number and number plate.",
          "Meet the driver, check the plate and go."
        ),
        table(
          ["From Delhi airport to", "Usual cab fare", "In HK$"],
          [
            ["Connaught Place, central New Delhi", "₹600 to ₹800", `${hkd(600)} to ${hkd(800)}`],
            ["Gurugram", "₹700 to ₹1,000", `${hkd(700)} to ${hkd(1000)}`],
            ["Noida", "₹800 to ₹1,100", `${hkd(800)} to ${hkd(1100)}`],
            ["Agra, one way by sedan", "₹4,284", hkd(4284)],
          ],
          "City fares are a guide. Your written quote gives the exact fare for your car and hour."
        ),
        p("Send the flight number when you book. If a typhoon or fog delays the plane, we can see it and move your pickup. Going straight to the Taj Mahal? Take a [Delhi airport to Agra cab](/delhi-airport-to-agra-taxi)."),
        p("Flight choice, pickup steps, night arrivals and hotels near the airport have their own page: [Delhi airport cab for Hong Kong flights](/en-hk/delhi-airport-cab-hong-kong-flights)."),
      ],
    },
    {
      kind: "other",
      heading: "India visa in Hong Kong: Indian Consulate in Admiralty",
      blocks: [
        p("**HKSAR passport holders need a visa for India, and they cannot use the e-Visa.** We read the official e-Visa list on 1 January 2027. It names 175 countries and regions, and Hong Kong and China are not there. You apply on paper at the **Consulate General of India, Hong Kong**."),
        table(
          ["Indian Consulate Hong Kong", "Details"],
          [
            ["Address", "16/F, United Centre, 95 Queensway, Admiralty"],
            ["Appointment", "Needed. Book at appointment.cgihk.gov.in"],
            ["Hand in papers", "Monday to Friday, 9:30 am to 12:30 pm"],
            ["Collect the visa", "4:30 pm to 5:30 pm"],
            ["Closed", "Weekends and the Consulate's own holidays"],
          ],
          "From the Consulate's visa page, dated 31 December 2026. Check it again before you go."
        ),
        h3("Papers for a tourist visa"),
        ul(
          "The online application form, filled in and printed.",
          "Your passport, valid for at least 180 days, with two blank pages side by side.",
          "A copy of your Hong Kong ID card, or your visa to live in Hong Kong.",
          "Return ticket, hotel booking and a simple travel plan.",
          "A recent bank statement.",
          "The extra forms named on the Consulate's page, and the original documents."
        ),
        p("**How long does it take?** The Consulate gives 5 to 7 working days as the standard time, and says that some visas take longer. We suggest you apply at least four to six weeks before the flight. Ask the Consulate for the fee, as we found no official price in Hong Kong dollars."),
        p("**Do you live in Hong Kong with another passport?** Then the rule of that passport counts. For example, British, Australian and US citizens can normally use the e-Visa on **indianvisaonline.gov.in**. If you travel on a BN(O) passport, ask the Consulate before you apply, because the list does not mention it. We can send you a cab booking note with your route, but we do not handle visas."),
        p("Papers, photo size, business visa, family rules and the Consulate's 2027 holidays are on our page about the [India visa for Hong Kong](/en-hk/india-visa-hong-kong-cab)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Taj Mahal by cab from Delhi",
      blocks: [
        p(`The **Taj Mahal** is in **Agra**, about 230 km from Delhi. The drive takes around four hours on the Yamuna Expressway. Our sedan costs **${fare(4284)} one way** or **${fare(6048)} for a same-day return**.`),
        table(
          ["Cab for the same-day Taj Mahal tour", "People", "Fare"],
          [
            ["Sedan", "2 to 3", fare(6048)],
            ["Ertiga", "3 to 4", fare(7371)],
            ["Innova Crysta", "4 to 5", fare(9576)],
            ["Tempo Traveller, 12 seats", "8 to 10", fare(10620)],
          ]
        ),
        h3("Taj Mahal day trip, hour by hour"),
        ol(
          "**5:00 am:** the cab picks you up at your Delhi hotel.",
          "**9:00 am:** walk through the gate of the Taj Mahal. Allow two to three hours.",
          "**12:30 pm:** lunch in Agra.",
          "**2:00 pm:** Agra Fort, or the small marble tomb of Itimad-ud-Daulah.",
          "**4:00 pm:** start back. You reach Delhi at about 8:00 pm."
        ),
        p("**The Taj Mahal is closed every Friday.** This matters for Hong Kong visitors, because Good Friday, National Day and Chung Yeung all fall on a Friday in 2027. The ticket for foreign visitors is ₹1,100, plus ₹200 to go inside the main tomb. Children under 15 enter free."),
        p("All car options are on [Delhi to Agra cab service](/delhi-to-agra-cab-service). For tickets and the best photo spots, read the [one-day Agra trip guide](/delhi-to-agra-one-day-trip-guide)."),
        p("Two days, all ticket prices and fares for every cab size are on our [Taj Mahal tour by cab](/en-hk/taj-mahal-tour-by-cab) page for Hong Kong visitors."),
      ],
    },
    {
      kind: "outstation",
      heading: "Golden Triangle India tour: Delhi, Agra and Jaipur",
      blocks: [
        p("The **Golden Triangle** is the best first trip to India. It joins Delhi, Agra and Jaipur in a loop of about 720 km. You see the Taj Mahal, the forts and the Pink City, and you sleep in a real bed every night."),
        table(
          ["Length", "Plan", "Sedan", "Innova Crysta"],
          [
            ["3 days", "Agra and Jaipur, one night each", fare(9750), fare(13500)],
            ["4 days", "Adds time in Jaipur", fare(13000), fare(18000)],
            ["5 days", "Adds a full day in Delhi", fare(16250), fare(22500)],
            ["6 days", "Adds tigers at Ranthambore", fare(19500), fare(27000)],
          ],
          "For the cab and driver. Hotels, tickets, tolls, parking, state tax and GST are extra."
        ),
        h3("India itinerary for five days"),
        ol(
          "**Day 1:** land in Delhi, rest, then see India Gate in the evening.",
          "**Day 2:** Humayun's Tomb and Qutub Minar, then drive to Agra.",
          "**Day 3:** Taj Mahal at sunrise, Fatehpur Sikri at noon, Jaipur by evening.",
          "**Day 4:** Amber Fort, Hawa Mahal and the bazaars.",
          "**Day 5:** drive back to Delhi airport for a night flight to Hong Kong."
        ),
        p("See each plan by length: [3 days](/golden-triangle-3-days), [4 days](/golden-triangle-4-days), [5 days](/golden-triangle-5-days) and [6 days](/golden-triangle-6-days). For a tiger safari, choose the [Golden Triangle with Ranthambore](/golden-triangle-with-ranthambore-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "India holiday on a Hong Kong long weekend in 2027",
      blocks: [
        p("A non-stop flight of six hours makes India possible in four or five days. Here are the Hong Kong public holidays that work, with one warning for each."),
        table(
          ["Hong Kong holiday 2027", "Dates", "Good trip by cab", "Take care"],
          [
            ["Lunar New Year", "6, 8 and 9 February", "Golden Triangle, 5 days", "Apply for the visa in December"],
            ["Easter", "26 to 29 March", "Delhi, Agra and Jaipur, 4 days", "Taj Mahal closed on Good Friday"],
            ["Buddha's Birthday", "13 May", "Himalaya foothills", "Delhi can pass 40°C"],
            ["National Day", "1 October, a Friday", "Delhi and Agra", "See the Taj on Saturday"],
            ["Chung Yeung", "8 October, a Friday", "Jaipur or Rishikesh", "See the Taj on Sunday"],
            ["Christmas", "25 to 27 December", "Rajasthan", "Morning fog near Delhi"],
          ],
          "Dates from the Hong Kong Government's list of general holidays for 2027."
        ),
        p("**Our Easter plan:** fly on Thursday night. Spend Good Friday in Delhi, go to Agra on Saturday for the sunset, see the Taj Mahal at opening time on Sunday, and drive back for the night flight. With one day of leave you can add Jaipur."),
        p("Holi, the festival of colours, falls on 22 March 2027. That is the Monday before Easter, so a few extra days of leave let you see both."),
      ],
    },
    {
      kind: "other",
      heading: "India weather and Delhi weather by month",
      blocks: [
        p("**The best time for North India is from October to March.** The air is dry, and you can walk all day. Hong Kong people find the winter pleasant, but the nights are colder than at home."),
        table(
          ["Months", "Delhi weather", "What to do", "What to pack"],
          [
            ["November to February", "About 7 to 25°C, fog and smog at times", "Taj Mahal, Rajasthan, Varanasi", "Warm jacket, face mask"],
            ["March", "15 to 30°C, clear", "Golden Triangle, Holi", "Light layers"],
            ["April to June", "25 to 42°C, very dry heat", "Shimla, Manali, Dharamsala", "Hat, water bottle"],
            ["July to September", "26 to 36°C, monsoon rain", "Rajasthan, short trips", "Sandals, rain jacket"],
            ["October", "19 to 33°C, dry", "Everywhere in the north", "Sunscreen"],
          ],
          "Usual ranges. Look at the forecast in the week before you fly."
        ),
        p("**Air quality:** Delhi has its worst smog from late October to January. Bring masks from Hong Kong, choose a hotel with an air purifier, and leave the city early for Jaipur or the hills. **Fog:** in December and January the expressways are slow until mid-morning. Do not plan a dawn drive on your flight day."),
        p("中文讀者：逐月氣溫、衣着和每人預算，請看[2027 印度 Cab 價錢與天氣](/zh-hk/india-travel-cost-weather-hong-kong)。"),
      ],
    },
    {
      kind: "other",
      heading: "Jaipur and Rajasthan by private cab",
      blocks: [
        p("**Rajasthan** is the India of desert forts, camels and palace hotels. A cab is the easiest way to see it, because the best stops are between the cities."),
        ul(
          "**Jaipur, the Pink City:** Amber Fort, Hawa Mahal and block-printed cotton. Five to six hours from Delhi.",
          "**Jodhpur, the Blue City:** the huge Mehrangarh Fort above blue houses.",
          "**Udaipur:** boats on Lake Pichola and quiet palace courtyards.",
          "**Jaisalmer, the Golden City:** a living fort, sand dunes and a night in a desert camp.",
          "**Pushkar:** a small holy town around a lake, good for a slow afternoon."
        ),
        table(
          ["Rajasthan tour", "Days", "Sedan", "Innova Crysta"],
          [
            ["Jaipur and Pushkar", "4", fare(13000), fare(18000)],
            ["Jaipur, Jodhpur and Udaipur", "8", fare(26000), fare(36000)],
            ["Full circle with Jaisalmer", "11", fare(35750), fare(49500)],
          ]
        ),
        p("Short of time? Fly home from Udaipur or Jodhpur through Delhi, and ask us for a one-way plan. Routes are on [Delhi to Jaipur](/delhi-to-jaipur-cab), [Delhi to Jodhpur](/delhi-to-jodhpur-cab-service), [Delhi to Udaipur](/delhi-to-udaipur-cab-service) and [Golden Triangle with Jaisalmer](/golden-triangle-with-jaisalmer-cab)."),
        p("For day-by-day routes of 4, 8 and 11 days, desert camps and the camel fair, open our [Rajasthan trip by private cab](/en-hk/rajasthan-trip-by-cab)."),
      ],
    },
    {
      kind: "city",
      heading: "Varanasi and the Ganges River",
      blocks: [
        p("**Varanasi** is one of the oldest living cities in the world. People come to the **Ganges River** to bathe, to pray and to say goodbye to their dead. It can be a strong experience, and few visitors forget it."),
        ol(
          "Take a rowing boat before sunrise, when the steps turn gold.",
          "Walk the small lanes behind the ghats with a local guide.",
          "Visit **Sarnath**, 10 km away, in the afternoon.",
          "Watch the evening Ganga Aarti, with fire, bells and singing."
        ),
        p("Never take photos at the cremation ghats. Stand back, stay quiet, and ignore men who ask for money for wood."),
        p("Delhi is about 820 km away, so most Hong Kong visitors fly to Varanasi and use a [local cab in Varanasi](/popular-routes/cab-service-in-varanasi). If you like road trips, the [Golden Triangle with Varanasi](/golden-triangle-with-varanasi-cab) joins it to the Taj Mahal."),
        p("中文版：[德里至瑞詩凱詩、瓦拉納西 Cab](/zh-hk/ganges-yoga-trip-hong-kong)，介紹瓦拉納西日出、祭典和瑞詩凱詩。"),
      ],
    },
    {
      kind: "other",
      heading: "Buddhist pilgrimage in India: Bodh Gaya, Sarnath and Lumbini",
      blocks: [
        p("Many Hong Kong temples and Dharma groups want to walk where the Buddha lived. The main places are in Bihar and Uttar Pradesh, with **Lumbini** just across the border in Nepal."),
        table(
          ["Holy place", "What happened there", "By road"],
          [
            ["Sarnath", "The first teaching", "10 km from Varanasi"],
            ["Bodh Gaya", "Enlightenment under the Bodhi tree", "About 250 km from Varanasi"],
            ["Rajgir and Nalanda", "Vulture Peak and the great university", "About 80 km from Bodh Gaya"],
            ["Kushinagar", "The Buddha's passing", "About 6 hours from Varanasi"],
            ["Lumbini, Nepal", "The Buddha's birth", "About 5 hours from Kushinagar, plus the border"],
          ],
          "Distances and times are approximate."
        ),
        p("**Plan it this way:** fly from Delhi to Varanasi, and start the cab there. Seven or eight days are enough for the full circle at a calm pace. Older members will like a minibus with space for cushions and robes."),
        p("**Going to Lumbini?** You leave India and come back, so you need a **multiple-entry visa**. Tell the Consulate about Nepal when you apply. Ask us before you book too, because a cab needs its own permit to cross the border."),
        p("中文版：[德里至瓦拉納西、菩提伽耶 Cab](/zh-hk/buddhist-pilgrimage-hong-kong)，有佛陀八大聖地 5、10 和 12 日路線及港幣車費。"),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh yoga retreat and the Himalaya",
      blocks: [
        p(`**Rishikesh** is a yoga town on the clean, green upper Ganges, where the **Himalaya** begins. It is about 240 km from Delhi, or five to six hours by cab. Three days with a sedan cost ${fare(9750)}.`),
        ul(
          "**Yoga retreat:** from a weekend to a 200-hour teacher course. Check the school's teachers and recent reviews before you pay.",
          "**Ayurveda:** a one-hour oil massage is easy to find. For real treatment, see a qualified doctor.",
          "**Rafting:** the season usually runs from autumn to early summer and stops in the rains.",
          "**Haridwar:** the evening prayer by the river, 20 to 25 km before Rishikesh."
        ),
        p("If you walk the MacLehose Trail at weekends, go a little higher. The hills around Mussoorie and Dharamsala have pine forests, snow views and good paths. Hire a local guide for anything longer than a day."),
        p("**In 2027, check the Kumbh dates.** A large religious fair is announced in Haridwar from 14 January to 20 April. On bathing days, roads close and hotels fill. Fares are on [Delhi to Rishikesh cab](/delhi-to-rishikesh-cab) and [Delhi to Haridwar cab](/delhi-to-haridwar-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Amritsar Golden Temple and Dharamsala",
      blocks: [
        p("The **Golden Temple in Amritsar** is open day and night, and entry is free. Cover your hair, wash your feet and walk around the water. Then sit on the floor and share a simple meal with thousands of people. Hong Kong has a Sikh temple in Wan Chai, so some of this may look familiar."),
        p("**Dharamsala** and McLeod Ganj are the home of the Dalai Lama and a large Tibetan community. Come for monasteries, momos and mountain air. Public teachings are announced on his official website."),
        p(`Amritsar is about 450 km from Delhi, and Dharamsala is about 200 km from Amritsar. A six-day loop costs ${fare(19500)} by sedan. See [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service) and [Delhi to McLeod Ganj cab](/delhi-to-mcleodganj-cab).`),
      ],
    },
    {
      kind: "other",
      heading: "Kashmir, Ladakh and Kerala: fly or take a cab?",
      blocks: [
        p("These names are popular searches in Hong Kong, but they are far from Delhi. Our honest advice is to fly first."),
        table(
          ["Place", "Best way", "Best months"],
          [
            ["Kashmir (Srinagar, Gulmarg)", "Fly from Delhi, then a local cab", "April to October, snow in winter"],
            ["Ladakh (Leh)", "Fly to Leh and rest two days for the altitude", "June to September"],
            ["Kerala", "Fly to Kochi, about three hours", "November to February"],
            ["Manali and Shimla", "Cab from Delhi", "April to June, snow in winter"],
          ]
        ),
        p("Before you plan Kashmir, read the travel advice for your passport, because some governments warn against parts of it. We can take you to and from Delhi airport for these flights. If you want mountains by road, choose [Delhi to Manali cab](/delhi-to-manali-cab) or [Delhi to Shimla cab](/delhi-to-shimla-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "India group tour from Hong Kong: minibus with driver",
      blocks: [
        p("A private **India group tour** is simple when everyone rides together. A Tempo Traveller is a high minibus with air conditioning and its own driver. It suits families, yoga classes, temple groups, company trips and school study tours."),
        p("中文版：[德里、阿格拉、齋浦爾旅行團 Cab](/zh-hk/india-tour-group-hong-kong)，列出 9 至 26 座小巴的每人港幣車費和組團時間表。"),
        table(
          ["Group with bags", "Minibus", "One day", "Per person"],
          [
            ["6 people", "9 seats", fare(5500), `about ${hkd(5500 / 6)}`],
            ["10 people", "12 seats", fare(6000), `about ${hkd(600)}`],
            ["14 people", "16 seats", fare(6750), `about ${hkd(6750 / 14)}`],
            ["18 people", "20 seats", fare(7500), `about ${hkd(7500 / 18)}`],
            ["24 people", "26 seats", fare(8500), `about ${hkd(8500 / 24)}`],
          ],
          "With 250 km and the driver allowance. Tolls, parking, state tax and GST are extra."
        ),
        ul(
          "**Study tour:** send the daily site list and the name of the teacher in charge.",
          "**Company trip:** ask about the invoice before you book, and send the company details early.",
          "**Photo group:** ask for early starts, and keep one free seat row for bags.",
          "**Family:** choose hotels with lifts for grandparents, and keep each drive under five hours."
        ),
        p("Choose one leader to speak with the driver. Order a bigger minibus if each person brings a large suitcase. Photos and seats are on [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi). For more than 26 people, see [bus rental in Delhi](/bus-rental-in-delhi)."),
      ],
    },
    {
      kind: "why",
      heading: "India tour package or private driver?",
      blocks: [
        p("Hong Kong travel agencies sell India tours with a flight, hotels, meals and a Cantonese-speaking leader. That is a good choice if you want everything arranged. A private driver is better if you want to choose."),
        table(
          ["", "Group tour package", "Private cab with driver"],
          [
            ["Start date", "Fixed by the agency", "Any day you like"],
            ["Morning call", "Same time for all", "You decide"],
            ["Shopping stops", "Often in the plan", "None unless you ask"],
            ["Language", "Cantonese leader", "Driver with basic English"],
            ["Price", "Per person", "Per cab"],
            ["Small groups", "May be cancelled", "Runs even for one person"],
          ]
        ),
        p("You can mix both. Some guests join a tour and then keep our cab for two more days. Others book hotels online, and hire a Chinese-speaking guide in Delhi or Agra only for the big sights."),
      ],
    },
    {
      kind: "city",
      heading: "Business trip to Delhi: car with driver by the hour",
      blocks: [
        p("For meetings in **New Delhi**, Gurugram, Noida or Manesar, book the cab for the whole day. The driver waits outside, so you never search for a ride in the heat."),
        localRates(EN_RATES),
        ul(
          "Put meetings in one area on the same day. Gurugram to Noida can take two hours at 6:00 pm.",
          "Send full addresses, gate numbers and a local phone number.",
          "For factories in Panipat, Moradabad or Faridabad, ask for an outstation fare.",
          "For a trade fair at Bharat Mandapam or Greater Noida, name the hall and gate."
        ),
        p("Need a quiet, larger car for a client? Ask for an Innova Crysta or Hycross. Hong Kong executive cars such as the Alphard are not part of this price list."),
      ],
    },
    {
      kind: "city",
      heading: "Delhi sightseeing by cab in one day",
      blocks: [
        p("**Delhi** is two cities in one. Old Delhi is loud, narrow and full of food. New Delhi is green, with wide roads and big gardens. One day with a cab shows you both."),
        table(
          ["Time", "Place", "Tip"],
          [
            ["8:30 am", "Jama Masjid and the old bazaar", "Cars stop outside, so take a cycle rickshaw"],
            ["11:00 am", "Humayun's Tomb", "Early Mughal garden tomb, before the Taj Mahal"],
            ["1:00 pm", "Lunch near Khan Market", "Clean and calm"],
            ["2:30 pm", "Qutub Minar", "A stone tower of about 73 metres"],
            ["4:30 pm", "Lotus Temple", "Closed on Mondays"],
            ["6:00 pm", "India Gate", "Best at dusk"],
          ]
        ),
        p("The Red Fort is also closed on Mondays. More places and hourly plans are on [cab service in Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "India place names in Chinese and English",
      blocks: [
        p("Planning with family who read Chinese? Use this list. Show the English name to your driver, because Indian drivers do not read Chinese."),
        table(
          ["English", "Chinese", "How far from Delhi"],
          [
            ["New Delhi", "新德里", "Start point"],
            ["Taj Mahal, Agra", "泰姬陵，阿格拉", "230 km"],
            ["Jaipur", "齋浦爾", "280 km"],
            ["Udaipur", "烏代浦爾", "660 km"],
            ["Ganges River, Varanasi", "恆河，瓦拉納西", "820 km"],
            ["Sarnath", "鹿野苑", "830 km"],
            ["Bodh Gaya", "菩提伽耶", "1,000 km"],
            ["Rishikesh", "瑞詩凱詩", "240 km"],
            ["Golden Temple, Amritsar", "金廟，阿姆利則", "450 km"],
          ],
          "Road distances are approximate."
        ),
        p("Please write to us in English on WhatsApp, and add the place names from this list. This keeps the route and the fare clear for everyone."),
      ],
    },
    {
      kind: "other",
      heading: "Diwali 2027 and other festivals",
      blocks: [
        p("**Diwali is on 29 October 2027.** Homes glow with oil lamps, and families share sweets. It is beautiful, but shops close early, the air is smoky, and trains and roads are full the week before. Book the cab and hotel two months ahead."),
        ul(
          "**Holi, 22 March 2027:** coloured powder everywhere. Wear old clothes and stay with people you know. Many cabs stop work until the afternoon.",
          "**Durga Puja and Dussehra, October:** big statues, music and fireworks.",
          "**Pushkar Camel Fair, November:** traders, camels and a holy lake. Rooms sell out early.",
          "**Republic Day, 26 January:** central Delhi has road closures for the parade."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Is India safe for Hong Kong travellers?",
      blocks: [
        p("**Most trips go well when you plan the transport.** The usual problems are small: tricks near stations, a shop you did not ask for, or a cab with no clear price. A booked cab with a written fare avoids most of these."),
        ul(
          "Check the driver's name and number plate against our message.",
          "Share your live location with someone in Hong Kong.",
          "Women travelling alone should sit in the back and arrive before dark.",
          "Wear the seat belt. Avoid long highway drives at night.",
          "In India, call **112** in an emergency.",
          "For help from Hong Kong, the Immigration Department's 24-hour line is **(852) 1868**."
        ),
        p("Look at the Security Bureau's Outbound Travel Alert page before you fly, and buy travel insurance that covers hospital care."),
      ],
    },
    {
      kind: "other",
      heading: "Money, phone, plugs and food",
      blocks: [
        ul(
          "**Money:** Octopus, AlipayHK and FPS will not help with an Indian cab or market. Bring a Visa or Mastercard, and some rupees in small notes.",
          "**Phone:** buy a roaming pass or eSIM in Hong Kong. Getting an Indian SIM card takes more time.",
          "**Plugs:** India uses round pins. Your Hong Kong three-pin plug needs an adapter.",
          "**Food:** vegetarian meals are easy to find, and beef is rare. Say \"less spicy\" when you order.",
          "**Water:** drink sealed bottles and skip the ice at street stalls.",
          "**Chinese food:** Indian-Chinese noodles are tasty, but they are not Cantonese. Pack cup noodles if your parents need them.",
          "**Toilets:** carry tissues and hand gel. Your driver knows the cleaner highway stops."
        ),
        p("See a travel clinic about a month before the trip. Ask about hepatitis A, typhoid and stomach medicine."),
      ],
    },
    {
      kind: "other",
      heading: "Which India cab should you choose?",
      blocks: [
        ul(
          "**Sedan:** one couple with two medium suitcases.",
          "**Ertiga or Carens:** parents with a child. There is little boot space when the last row is used.",
          "**Innova Crysta:** four adults, or anyone who wants soft seats on a long road. See the [Innova Crysta cab to Agra](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** six or more people."
        ),
        p("Every cab has air conditioning. Child seats are not common in India, so bring one or ask us early. India drives on the left like Hong Kong, but do not drive yourself. The traffic follows different habits, and a driver costs little."),
      ],
    },
    {
      kind: "other",
      heading: "How to book an India cab from Hong Kong",
      blocks: [
        ol(
          "Send your dates, places, number of people and bags on [WhatsApp](" + WA + ").",
          "We reply with a route, a cab and a written fare in rupees.",
          "Ask for changes until the plan feels right.",
          "Pay the 15% advance to confirm the booking.",
          "Get your driver's name, phone number and number plate before pickup."
        ),
        p("**Good time to book:** two to three weeks ahead is fine for most months. For Lunar New Year, Easter, Diwali and Christmas, book two months ahead. Get your visa before you buy a ticket that cannot be refunded."),
        p("You can see how we help guests from other countries on our [international cab service](/international-cab-service) page."),
      ],
    },
    {
      kind: "book",
      heading: "Book your Delhi cab today",
      blocks: [
        p("Tell us your flight number, your hotel and the places you want to see. You get a clear fare for the whole cab, and a driver who is waiting when you land."),
      ],
    },
  ],
  faqs: [
    { question: "How much is a private driver in India in Hong Kong dollars?", answer: `About ${hkd(3250)} (₹3,250) a day for a sedan, ${hkd(4000)} for an Ertiga and ${hkd(4500)} for an Innova Crysta. This includes 250 km and the driver allowance. Tolls, parking, state tax and GST are extra.` },
    { question: "Do Hong Kong passport holders need a visa for India?", answer: "Yes. HKSAR passport holders need a visa before they fly. Apply at the Consulate General of India in Admiralty." },
    { question: "Can I get an India e-Visa with a Hong Kong passport?", answer: "No. Hong Kong was not on India's official list of 175 eligible countries and regions when we checked on 1 January 2027. You need a visa from the Consulate." },
    { question: "Where is the Indian Consulate in Hong Kong?", answer: "At 16/F, United Centre, 95 Queensway, Admiralty. Visa papers are accepted Monday to Friday from 9:30 am to 12:30 pm, and you must book an appointment online first." },
    { question: "How long does an India visa take in Hong Kong?", answer: "The Consulate gives 5 to 7 working days as the standard time. Some visas take longer. Apply four to six weeks before your flight, and earlier for Lunar New Year or Easter." },
    { question: "How long is the flight from Hong Kong to Delhi?", answer: "About six hours non-stop. Cathay Pacific and Air India both list direct flights." },
    { question: "What is the time difference between Hong Kong and Delhi?", answer: "Delhi is 2 hours 30 minutes behind Hong Kong all year. Noon in Hong Kong is 9:30 am in Delhi." },
    { question: "How much is a cab from Delhi airport to the city?", answer: `Usually ₹600 to ₹800 (${hkd(600)} to ${hkd(800)}) to Connaught Place. Gurugram is about ₹700 to ₹1,000, and Noida about ₹800 to ₹1,100.` },
    { question: "How much is a cab from Delhi to the Taj Mahal?", answer: `A sedan costs ${fare(4284)} one way or ${fare(6048)} for a same-day return. The drive is about four hours each way.` },
    { question: "Is the Taj Mahal open on Good Friday or National Day?", answer: "No. It closes every Friday. In 2027, Good Friday, National Day and Chung Yeung are all Fridays, so go on the Saturday or Sunday." },
    { question: "How many days do I need in India from Hong Kong?", answer: "Four days are enough for Delhi and Agra. Five or six days let you add Jaipur. For Rajasthan or a Buddhist pilgrimage, take eight days or more." },
    { question: "What is the best month to visit India?", answer: "October, November, February and March are the best for Delhi, Agra and Rajasthan. Avoid May and June in the plains, when it can pass 40°C." },
    { question: "Do you have a minibus for an India group tour?", answer: `Yes. Minibuses with 9 to 26 seats cost ${fare(5500)} to ${fare(8500)} a day with a driver and 250 km.` },
    { question: "Does the driver speak Cantonese?", answer: "No. Drivers speak Hindi and basic English. You can hire a Chinese-speaking guide separately for the main sights." },
    { question: "Can I use Uber in India instead?", answer: "Uber works well for short rides in Delhi. For Agra, Jaipur or a tour of several days, a booked cab keeps the same driver and a fixed written fare." },
    { question: "Do I need a special visa to visit Lumbini?", answer: "Lumbini is in Nepal. You leave India and return, so ask for a multiple-entry India visa, and check Nepal's entry rule for your passport." },
    { question: "Can I pay for the cab in Hong Kong dollars?", answer: "The fare is in Indian rupees. When you pay by card, your bank changes it to Hong Kong dollars." },
    { question: "Is tipping the driver expected?", answer: `It is a kind habit, not a rule. Many guests give ₹300 to ₹500 (${hkd(300)} to ${hkd(500)}) a day at the end of the trip.` },
  ],
}
