import type { InternationalPage } from "@/src/data/internationalPages"
import { fleetTable } from "./fleet"
import { p, h3, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

// Read 29 December 2026. SAARC ticket prices: tajmahal.gov.in. e-Tourist Visa fee: indianvisaonline.gov.in fee list. Pilgrim visa: High Commission
// of India, Colombo, press note of 24 July 2026. ₹1 = LKR 3.576. Trip fares: km x published rate (min. 250 km a day) + ₹500 driver allowance a day.
export const enLK: InternationalPage = {
  locale: "en-LK",
  code: "lk",
  country: "Sri Lanka",
  short: "Sri Lanka",
  flag: "🇱🇰",
  lang: "en",
  inlineLinks: true,
  related: ["en-NP", "en-MV", "th-TH", "vi-VN"],
  h1: "Car with Driver in India",
  h1Tagline: "Delhi Taxi for Sri Lankans",
  h1Stacked: true,
  metaTitle: "Car with Driver in India 2027 from Sri Lanka: Taxi Rates",
  metaDescription: "Car with driver in India 2027 for Sri Lankans: taxi service from Delhi for Dambadiva, Taj Mahal and Shimla, SAARC tickets, visa and rates in LKR.",
  metaDescriptionShort: "Dambadiva, Delhi and the Taj Mahal by private car for Sri Lankan visitors",
  primaryKeyword: "car with driver India",
  secondaryKeywords: ["dambadiva tour", "dambadiva vandana", "india tour packages from Sri Lanka", "indian visa Sri Lanka", "Colombo to Delhi", "Bodh Gaya", "Varanasi", "Taj Mahal", "Shimla Manali tour package"],
  intro:
    "Planning a **Dambadiva tour**, a Delhi shopping trip or a family holiday from Sri Lanka? Book a private **car with driver in India** for the Buddhist sites, the Taj Mahal or the hills. The fare is written down before you leave Colombo. [WhatsApp us your plan](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "North India by car for visitors from Sri Lanka",
      blocks: [
        p("Sri Lankans come to North India for a few clear reasons. Many come for **Dambadiva Vandana**, the pilgrimage to the places where the Buddha was born, attained enlightenment, taught and passed away. Others want the Taj Mahal, the markets of Delhi, snow in Manali, or a doctor's appointment in the capital. What these trips share is distance: the places are far apart, and changing buses with elderly parents and heavy bags is hard work."),
        p("**Go India Cab** is a taxi company in Delhi. We provide the vehicle, a professional driver and a fare in Indian rupees agreed in advance. We are not a tour operator, so we do not sell flights, hotels, guides or monastery rooms. You keep control of the plan, and we take care of the road."),
        p("One small comfort: India and Sri Lanka share the same clock, UTC+5:30. There is no jet lag, and your family at home is awake when you are."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi service in India: 2027 rate list in LKR",
      blocks: [
        p("**Go India Cab is a taxi company in Delhi.** We carry couples in sedans and whole temple groups in Tempo Travellers, always with a driver."),
        fleetTable("lk", [5, 10], "2027 rates per vehicle with 250 km a day and ₹500 a day for the driver. ₹1 is about LKR 3.576. Tolls, parking, state tax and GST are extra."),
        p("The price is for the vehicle. Three people in a sedan share about LKR 11,620 a day, which is roughly LKR 3,870 each."),
      ],
    },
    {
      kind: "other",
      heading: "Which trip suits you? Five plans from Colombo",
      blocks: [
        p("Start with the number of days you have on the ground. The fare is for the whole car, not per person."),
        table(
          ["Plan", "Days in India", "Best for", "Sedan, approx."],
          [
            ["Delhi city and shopping", "1 day", "Stopovers, families", "₹2,000 (LKR 7,150)"],
            ["Delhi, Agra and Jaipur", "5 days", "First visit", "₹16,250 (LKR 58,110)"],
            ["Shimla and Manali", "7 days", "Snow and mountains", "₹22,750 (LKR 81,350)"],
            ["Dambadiva by air and road", "7 to 8 days", "Pilgrims short of time", "Priced by road section"],
            ["Dambadiva by road from Delhi", "10 days, about 2,700 km", "Temple groups", "₹34,700 (LKR 124,090)"],
          ],
          "₹1 = about LKR 3.58 on 29 December 2026. Tolls, parking, state taxes and GST are extra."
        ),
        p("Do not count the day you land or the day you fly home as sightseeing days. The full sums for a couple, a family and a group are in our guide to [India tour packages and costs from Sri Lanka](/en-lk/india-tour-packages-from-sri-lanka). If you have less than a week, choose either the pilgrimage or the Golden Triangle. Trying to fit in both leaves you with memories of the highway and little else."),
      ],
    },
    {
      kind: "why",
      heading: "Why pilgrims and families choose a private car with driver",
      blocks: [
        ol(
          "**The group stays together.** A sedan suits a couple, and a 26-seat Tempo Traveller carries a temple group.",
          "**You set the hours.** Reach the stupa for morning worship, rest at midday and move on when everyone is ready.",
          "**The fare is agreed first.** Kilometres, driver allowance, tolls and state taxes are listed separately.",
          "**The same driver stays with you.** On trips of several days, the driver knows your plan and your pace.",
          "**Your luggage has a home.** Offerings, robes and shopping stay in the vehicle while you visit.",
          "**Help is a message away.** Our team answers in English and Hindi, by phone and WhatsApp, at any hour."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Colombo to Delhi flight, airport and first evening",
      blocks: [
        p("A non-stop **Colombo to Delhi flight** takes about three and a half hours. SriLankan Airlines and Air India have both flown the route without a stop; check the current timetable, because days and times change by season. Send us your flight number and the driver follows the arrival time, even if you land after midnight."),
        ol(
          "Fill in the free e-Arrival Card online within 72 hours before landing. Our [India e-Arrival Card guide](/blog/india-e-arrival-card) shows each step.",
          "Complete immigration, collect your bags and change a small amount of money.",
          "Message the driver on WhatsApp using the number in your confirmation.",
          "Meet at the pickup point given in the message. Ignore anyone else who offers a taxi or says your hotel is closed.",
          "Allow 30 to 60 minutes to a hotel in central Delhi, and longer at rush hour."
        ),
        p("Flying straight on to Varanasi or Gaya? Leave at least four hours between flights. You must clear immigration and customs in Delhi, and you may have to change terminals."),
      ],
    },
    {
      kind: "other",
      heading: "Indian visa for Sri Lankans: e-Visa or free pilgrim visa?",
      blocks: [
        p("Sri Lankan passport holders need a visa for India. There are two usual routes, and pilgrims should look at both before paying."),
        table(
          ["Route", "Who it suits", "Cost", "Where to apply"],
          [
            ["e-Tourist Visa, 30 days", "Most holiday visitors", "US$10 for April to June, US$25 for July to March", "indianvisaonline.gov.in"],
            ["e-Tourist Visa, 1 or 5 years", "Repeat visitors", "US$25", "indianvisaonline.gov.in"],
            ["Gratis pilgrim visa", "Groups of 10 or more recommended by the Ministry of Buddhasasana, Religious and Cultural Affairs", "No visa fee; the application centre charges for its service", "Indian Consular Application Centre"],
          ],
          "Bank charges are added to e-Visa fees. Checked on 29 December 2026."
        ),
        p("The High Commission of India in Colombo confirmed on 24 July 2026 that the [free visa for pilgrims](https://www.hcicolombo.gov.in/section/press-releases/clarification-of-press-queries-regarding-indian-visa-for-sri-lankan-pilgrims-to-india/) is back. The application centres are in Colombo, Kandy, Jaffna, Hambantota and Batticaloa. Ask your temple to begin the ministry letter early."),
        p("Apply for an e-Visa only on the [official Indian visa website](https://indianvisaonline.gov.in/evisa/). Copycat sites charge several times the real fee. If your Dambadiva route enters Nepal for Lumbini, check Nepal's own visa, and remember that **an e-Visa cannot be used to enter India by land**. You may leave by road, but you must return by air to a listed airport or hold a regular visa with multiple entries. Our [India visa guide for Sri Lankans](/en-lk/india-visa-for-sri-lankans) explains each case."),
      ],
    },
    {
      kind: "other",
      heading: "Dambadiva Vandana: the sacred places and how to reach them",
      blocks: [
        p("The main sites lie in a long arc from western Uttar Pradesh to Bihar, with Lumbini just over the border in Nepal. Our separate [Dambadiva tour guide](/en-lk/dambadiva-tour-from-sri-lanka) has an 8-day and a 12-day route. The table shows what happened at each place and the practical way in."),
        table(
          ["Site", "Significance", "How to reach it"],
          [
            ["Lumbini, Nepal", "Birth of Prince Siddhartha", "About 170 km from Kushinagar, with a border crossing"],
            ["Bodh Gaya (Buddhagaya)", "Enlightenment under the Bodhi Tree", "About 15 km from Gaya airport"],
            ["Sarnath", "The first sermon", "About 10 km from Varanasi"],
            ["Kushinagar", "The Mahaparinirvana", "About 50 km from Gorakhpur"],
            ["Sravasti", "Jetavana, home for many rainy seasons", "About 170 km from Lucknow"],
            ["Sankassa (Sankisa)", "The descent from Tavatimsa heaven", "About 175 km from Agra, with rural roads at the end"],
            ["Rajgir and Nalanda", "Vulture Peak and the great monastery", "About 80 km from Bodh Gaya"],
            ["Vaishali", "The start of the Buddha's last journey", "About 60 km from Patna"],
          ],
          "Distances are approximate. Drive times change with fog, festivals and roadworks."
        ),
        p("From Delhi, the most practical sections by car are **Delhi to Sankassa**, **Delhi to Sravasti through Lucknow** and the long drive to Varanasi. See [Delhi to Lucknow](/delhi-to-lucknow-cab-service) and [Delhi to Varanasi](/delhi-to-varanasi-cab-service) for routes and prices. Sanchi, with its links to Arahant Mahinda and Theri Sanghamitta, is in Madhya Pradesh. It is better reached through Bhopal than from this route."),
      ],
    },
    {
      kind: "other",
      heading: "Varanasi and Sarnath: dawn on the river, noon at the stupa",
      blocks: [
        p("**Varanasi** and Sarnath are half an hour apart and feel like two different worlds. In the city, bells, boats and bathers fill the ghats before sunrise. Take a wooden boat at about half past five, watch the light climb the old houses, and return in the evening for the lamps of the Ganga Aarti. Do not photograph the cremation ghats; families are saying goodbye there."),
        p("**Sarnath** is quiet. The Dhamek Stupa rises above lawns where the Buddha spoke to his first five disciples. Next to the park stands the Mulagandhakuti Vihara, founded by **Anagarika Dharmapala** and the Maha Bodhi Society. For many Sri Lankans it is the most personal stop of the journey. Its walls carry murals of the Buddha's life by the Japanese artist Kosetsu Nosu."),
        p("The Sarnath museum, home of the Ashokan lion capital, is listed as closed on Fridays, so check before you plan that day. For local travel, see our [cab service in Varanasi](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "other",
      heading: "Bodh Gaya temple: rules that matter at the gate",
      blocks: [
        p("**Bodh Gaya** is the heart of any Dambadiva Vandana. The Mahabodhi Temple rises about 50 metres, and behind it the Bodhi Tree spreads over the Vajrasana. Sri Lankans have a special tie to this place: the Jaya Sri Maha Bodhi in Anuradhapura grew from a branch of the original tree. Arrive early, when the chanting is soft and the paths are cool."),
        ol(
          "The temple is generally open from 5 am to 9 pm, and entry is free.",
          "Mobile phones and electronic items are not allowed inside. Leave them in the lockers at the entrance.",
          "Ask at the gate about cameras, because the rule and the fee can change.",
          "Wear white or modest clothes, and bring socks in winter; the stone is cold.",
          "Pick up a fallen leaf if you find one, but never pull leaves from the tree.",
          "Agree on any donation yourself. Nobody at the gate may demand one."
        ),
        p("The [Bihar tourism page on the Mahabodhi Temple](https://tourism.bihar.gov.in/en/destinations/gaya/mahabodhi-temple) carries the official visitor rules. Keep two nights here if you can. The second morning, without a road journey ahead of it, is often the one people remember."),
      ],
    },
    {
      kind: "other",
      heading: "10-day Dambadiva tour from Delhi",
      blocks: [
        table(
          ["Day", "Route", "Distance"],
          [
            ["1", "Delhi to Lucknow", "About 550 km"],
            ["2", "Lucknow to Sravasti, Jetavana in the afternoon", "About 170 km"],
            ["3", "Sravasti to Kushinagar", "About 250 km"],
            ["4", "Kushinagar, worship and rest", "Local"],
            ["5", "Kushinagar to Varanasi", "About 230 km"],
            ["6", "Sarnath and the Ganga", "Local"],
            ["7", "Varanasi to Bodh Gaya", "About 250 km"],
            ["8", "Rajgir and Nalanda, return to Bodh Gaya", "About 160 km"],
            ["9", "Morning worship, then back towards Varanasi", "About 250 km"],
            ["10", "Varanasi to Delhi", "About 820 km; a flight is much easier"],
          ],
          "Add one or two days for Lumbini, and another for Sankassa from Agra."
        ),
        p("The last day is the weak point of every road-only plan. Split it into two, or fly from Varanasi and let the vehicle go. If you want to save more time, fly from Delhi to Varanasi on the first day and use a car only between Varanasi, Sarnath and Bodh Gaya. Tell us which sections you will fly, and we price only the road part."),
      ],
    },
    {
      kind: "other",
      heading: "Dambadiva tour price by vehicle",
      blocks: [
        table(
          ["Vehicle", "10 days, 2,700 km", "In LKR", "Per person when full"],
          [
            ["Sedan, 4 seats", "₹34,700", "LKR 124,090", "LKR 31,020"],
            ["Ertiga, 6 seats", "₹42,800", "LKR 153,050", "LKR 25,510"],
            ["Innova Crysta, 6 seats", "₹48,200", "LKR 172,360", "LKR 28,730"],
            ["Tempo Traveller, 12 seats", "₹64,400", "LKR 230,290", "LKR 19,190"],
            ["Tempo Traveller, 16 seats", "₹72,500", "LKR 259,260", "LKR 16,200"],
            ["Tempo Traveller, 26 seats", "₹91,400", "LKR 326,850", "LKR 12,570"],
          ],
          "Vehicle, fuel, driver and driver allowance. Tolls, parking, state taxes, GST, rooms, food and flights are extra."
        ),
        p("When you compare **Dambadiva tour packages**, check what sits inside the price. Some include rooms, meals and a guide monk; ours is only for transport. Ask every seller the same four questions: how many kilometres are included, who pays the state taxes, which vehicle will come, and what happens if you change the route."),
        p("Leave one or two seats empty for bags. A full vehicle looks cheap on paper and feels very small on the fourth day."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling as a temple or pilgrimage group",
      blocks: [
        p("Many pilgrims travel with their temple, often with monks leading the way. For groups we suggest a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) of 12, 16, 20 or 26 seats. For larger parties, two vehicles or a [bus](/bus-rental-in-delhi) are more comfortable than one crowded van."),
        ol(
          "Tell us if monks are travelling, so the day can be planned around **dana before noon** and suitable seating.",
          "Send the full list of travellers and bags at least a week before arrival.",
          "Name one person to confirm the next morning's start time with the driver.",
          "Carry offerings, flowers and candles in a separate bag that can stay in the vehicle.",
          "Plan the longest drive early in the trip, while everyone still has energy.",
          "Give each elder a card with the hotel name, your phone number and the driver's number."
        ),
        p("Pilgrims' rests and monasteries fill quickly between November and February. Book them directly, then send us the addresses."),
      ],
    },
    {
      kind: "other",
      heading: "Sankassa and Sravasti: what the rural roads are like",
      blocks: [
        p("These two sites are often reached by car from the Delhi side, and both end on country roads. **Sankassa** is in Farrukhabad district. From Agra the route runs east through small towns, and the last stretch is narrow and slow. Allow a full day for the return trip, and carry water, snacks and everything you need for worship."),
        p("**Sravasti** is north-east of Lucknow, close to Nepal. Most groups sleep in Lucknow, leave early and spend the day among the ruins of Jetavana and the temples built by different Buddhist countries. There are few rooms near the site, so book well ahead."),
        p("Choose an Innova Crysta or a Tempo Traveller for these sections, since higher vehicles handle potholes better. Finish the drive before dark. Vegetarian food is easy to find, and mobile signal comes and goes, so share the day's plan before leaving."),
      ],
    },
    {
      kind: "city",
      heading: "Delhi trip: sights and shopping in one or two days",
      blocks: [
        p("On a first **Delhi trip**, put the old city in the morning and the wide avenues in the afternoon. Start at the Red Fort and **Chandni Chowk**, where lanes are grouped by trade: silver in one, saris in another, spices at the far end. Then see Humayun's Tomb, India Gate and Qutub Minar. The National Museum keeps fine Buddhist art, and the Ladakh Buddh Vihar near Kashmere Gate is a calm place to pray."),
        p("For **shopping in Delhi**, each market has its own character. **Sarojini Nagar** is for low-priced clothes, Lajpat Nagar for salwar sets and household goods, Karol Bagh for a bit of everything, and Janpath for gifts. Bargain politely, check the stitching, and keep your bill. Many markets close one day a week, often Monday, so ask before you go."),
        p("A car for eight hours and 80 km costs ₹2,000 for a sedan. The driver waits while you shop, and the bags stay locked in the boot. For a full plan with market closing days, food and hotel areas, read our [Delhi trip guide for Sri Lankans](/en-lk/delhi-trip-from-sri-lanka). All local fares are on the [cab service in Delhi](/cab-service-in-delhi) page."),
      ],
    },
    {
      kind: "other",
      heading: "Taj Mahal ticket price for Sri Lankan passport holders",
      blocks: [
        p("Many visitors miss this: as citizens of a SAARC country, Sri Lankans do **not** pay the full foreigner price at the monuments of Agra. Bring your passport and ask for the SAARC/BIMSTEC ticket."),
        table(
          ["Monument in Agra", "SAARC price", "Full foreigner price"],
          [
            ["Taj Mahal, grounds", "₹540 (LKR 1,930)", "₹1,100"],
            ["Taj Mahal, main mausoleum, extra", "₹200 (LKR 720)", "₹200"],
            ["Agra Fort", "₹90 (LKR 320)", "₹650"],
            ["Fatehpur Sikri", "₹50 (LKR 180)", "₹610"],
            ["Itimad-ud-Daulah", "₹30 (LKR 110)", "₹310"],
          ],
          "Children under 15 enter the Taj Mahal free. Source: official Taj Mahal website, 29 December 2026."
        ),
        p("See the [official ticket list](https://www.tajmahal.gov.in/ticketing.aspx) before you go. The **Taj Mahal is closed on Fridays**. Agra is about 230 km from Delhi on the Yamuna Expressway, so a day trip works well if you leave by six. Our [Taj Mahal tour guide from Sri Lanka](/en-lk/taj-mahal-tour-from-sri-lanka) covers sunrise, Agra Fort and Jaipur. You can also read the [one-day Agra guide](/delhi-to-agra-one-day-trip-guide), or check the fare for a [Delhi to Agra cab](/delhi-to-agra-cab-service)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Golden Triangle: Delhi, Agra and Jaipur in five days",
      blocks: [
        p("If this is your first visit and pilgrimage is not the main purpose, the **Golden Triangle** is the easiest introduction to India. The loop is about 750 km, and no single drive lasts longer than about six hours."),
        ol(
          "**Day 1:** Delhi, from the old city to Qutub Minar.",
          "**Day 2:** Drive to Agra. Agra Fort in the afternoon, sunset across the river from the Taj.",
          "**Day 3:** Taj Mahal at opening time, then Fatehpur Sikri and on to Jaipur.",
          "**Day 4:** Amber Fort early, the City Palace, Hawa Mahal and the bazaars.",
          "**Day 5:** Return to Delhi, about 280 km. Choose a flight home after 9 pm."
        ),
        p("The full [five-day Golden Triangle plan](/golden-triangle-5-days) has more detail. Pilgrims can add Sankassa from Agra with one extra day."),
        outstationRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Shimla Manali tour or Kashmir: seeing snow for the first time",
      blocks: [
        p("For a family from a warm island, the first handful of snow is hard to beat. A **Shimla Manali tour** by car takes about seven days from Delhi. Shimla is about 350 km away, Manali about 540 km, and the mountain road between them takes most of a day. January and February give the best chance of snow in town. May and June are pleasant but crowded."),
        p("Break the drive at Chandigarh, and do not plan night journeys on hill roads. After heavy snow, the last few kilometres may need a local 4x4, which is paid separately. Thick jackets and boots can be rented near the snow points, so you need not buy them in Colombo. The [Shimla and Manali guide](/en-lk/shimla-manali-tour-from-sri-lanka) has a day-by-day plan and a packing list. For fares, see [Delhi to Manali](/delhi-to-manali-cab) and [Delhi to Shimla](/delhi-to-shimla-cab)."),
        p("**Kashmir** is different. It is too far for a short road trip, so visitors normally fly from Delhi to Srinagar. Read your government's current travel advice before booking anything there. For a peaceful Buddhist atmosphere in the mountains, [McLeod Ganj near Dharamshala](/delhi-to-mcleodganj-cab), about 480 km from Delhi, is a lovely choice."),
      ],
    },
    {
      kind: "other",
      heading: "Hindu temples: Haridwar, Rishikesh, Ayodhya and Vrindavan",
      blocks: [
        p("Sri Lankan Hindu families often build their trip around the Ganga and the great temples of the north. [Haridwar](/delhi-to-haridwar-cab-service) and [Rishikesh](/delhi-to-rishikesh-cab) are about 220 to 240 km from Delhi and fit a two-day trip, with the evening aarti at Har Ki Pauri as its high point."),
        p("Vrindavan and Mathura lie on the way to Agra, so they combine easily with the Taj Mahal. [Ayodhya](/delhi-to-ayodhya-cab-service) is much further east and pairs better with Lucknow or Varanasi. Families who know Sri Lanka's own Ramayana sites enjoy seeing the other end of the same story."),
        p("Dress modestly, remove leather items where asked, and keep phones away in the inner halls. Temple hours often include a long midday break, so check the timings the evening before."),
      ],
    },
    {
      kind: "other",
      heading: "Medical visits in Delhi",
      blocks: [
        p("Some visitors come to Delhi for specialist treatment. The large private hospitals are in south Delhi, Saket, Okhla, Gurgaon and Noida. On appointment days, a local package lets the car wait between the hospital, the pharmacy and your hotel. For Gurgaon, see [taxi service in Gurgaon](/taxi-service-in-gurgaon)."),
        p("Treatment needs the right visa, so ask the hospital for its invitation letter and check the e-Medical category before you apply. We provide cars with drivers only, not ambulances. A patient who needs oxygen or a stretcher should travel by hospital ambulance."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi car packages for local sightseeing",
      blocks: [
        localRates(EN_RATES),
        p("The clock usually starts and ends at your pickup point. Parking is added at actual cost."),
      ],
    },
    {
      kind: "other",
      heading: "India tour packages from Sri Lanka or your own plan?",
      blocks: [
        p("Search for **India tour packages from Sri Lanka** and you will find two types. A group package gives you a fixed date, a leader and company. It suits a first journey abroad or a pilgrim who wants a monk's guidance at each site. A private plan costs a little more effort, but you choose the dates, the hotels and the pace."),
        p("A middle way works well for families: book flights and rooms yourself and leave only the driving to us. Four people sharing a sedan for five days pay about LKR 14,530 each for the car. Add rooms, food and tickets, and you can see exactly where the money goes."),
      ],
    },
    {
      kind: "other",
      heading: "Best time to visit North India, month by month",
      blocks: [
        table(
          ["Months", "Weather in the plains", "Good for"],
          [
            ["October to November", "Dry, warm days and cool evenings", "Every trip on this page"],
            ["December to January", "Nights near 5 to 8°C, morning fog", "Dambadiva with warm clothes, snow in Manali"],
            ["February to March", "Sunny and mild", "Pilgrimage, Golden Triangle"],
            ["April to June", "Very hot, often 40°C or more", "Shimla and Manali; early starts elsewhere"],
            ["July to September", "Monsoon, humid", "Fewer visitors; avoid mountain roads in heavy rain"],
          ],
          "Vesak falls in the hot season, so carry water and plan worship for early morning and evening."
        ),
        p("Fog is the surprise for most Sri Lankans. On some winter mornings you cannot see the end of the bonnet. A careful driver waits, and so should your plan. Keep a spare day before the flight home."),
      ],
    },
    {
      kind: "other",
      heading: "Practical tips for Sri Lankans in North India",
      blocks: [
        ol(
          "**Food:** Rice is everywhere, but meals centre on wheat breads. Ask for \"plain rice and dal\" when you miss home. Pack a small bottle of sambol for long trips.",
          "**Language:** Hindi is the main language. Simple English works with hotels and drivers.",
          "**Money:** Carry Indian rupees for small towns, where cash machines are few. Change money only at banks or licensed counters.",
          "**Water:** Drink sealed bottled water and use it for brushing your teeth.",
          "**Phone:** Arrange roaming or an eSIM before you fly, so you can message the driver on arrival.",
          "**Shoes:** You will remove them many times a day. Slip-ons save time.",
          "**Safety:** Refuse drinks from strangers and unknown guides at stations. The police emergency number is 112."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Car and driver prices and payment",
      blocks: [
        p("All fares are in **Indian rupees**. As a quick guide, ₹1,000 is about LKR 3,580, though the rate moves daily and your bank adds its own margin. Outside the city we count at least **250 km for each day** of the trip, plus ₹500 a day for the driver, even on a day when you drive less."),
        p("Pay 15% in advance to confirm, and the balance as written in your confirmation. The quote lists tolls, parking, state entry taxes, night charges and GST separately unless it says they are included. If your card is refused, message us and we will explain the other options."),
      ],
    },
    {
      kind: "other",
      heading: "How to book a car with driver in India",
      blocks: [
        ol(
          "Enter your pickup, destination and date in the search box above, or send the plan on WhatsApp.",
          "Tell us the number of travellers, large bags and elders.",
          "Check the vehicle, the kilometres and the extras in the written quote.",
          "Pay the 15% advance to confirm.",
          "Receive the driver's name, phone number and vehicle number before the trip."
        ),
        p("A message like this is enough: \"We are 11 pilgrims with 2 monks. Delhi, Sravasti, Kushinagar, Sarnath and Bodh Gaya, 10 days from 12 November. Please quote a 16-seat Tempo Traveller.\" You can also read our page for [international travellers](/international-cab-service) or the one for [visitors from Nepal](/en-np/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Book your car for North India",
      blocks: [
        p("Tell us your dates, the places you want to visit and the size of your group. We reply with a clear plan and a written fare in rupees."),
      ],
    },
  ],
  faqs: [
    { question: "How many days do I need for a Dambadiva tour?", answer: "Seven to eight days cover Bodh Gaya, Rajgir, Sarnath and Varanasi if you fly part of the way. Allow ten days or more to add Kushinagar and Sravasti, and one or two extra days for Lumbini." },
    { question: "How much does a Dambadiva trip by private car cost?", answer: "For ten days and about 2,700 km from Delhi, a sedan costs about ₹34,700 (LKR 124,090) and a 12-seat Tempo Traveller about ₹64,400 (LKR 230,290). Tolls, taxes, rooms and food are extra." },
    { question: "Do Sri Lankans need a visa for India?", answer: "Yes. Most visitors use the e-Tourist Visa, which costs US$10 or US$25 plus bank charges. Pilgrim groups of 10 or more can receive a free visa if the Ministry of Buddhasasana recommends them." },
    { question: "What is the Taj Mahal ticket price for Sri Lankans?", answer: "₹540 with a Sri Lankan passport, under the SAARC/BIMSTEC rate, plus ₹200 to enter the main mausoleum. Children under 15 enter free." },
    { question: "How long is the flight from Colombo to Delhi?", answer: "A non-stop flight takes about three and a half hours." },
    { question: "Is there a time difference between Sri Lanka and India?", answer: "No. Both countries use UTC+5:30." },
    { question: "Can you drive us to Sarnath from Delhi?", answer: "Yes, but it is near Varanasi, about 820 km from Delhi. Plan two days by road, or fly to Varanasi and use a local car." },
    { question: "How far is Bodh Gaya from Varanasi?", answer: "About 250 km. Allow five to seven hours by car with a stop." },
    { question: "How far is Sankassa from Agra?", answer: "About 175 km. The last part is on rural roads, so plan a full day." },
    { question: "Can we use one car for both India and Lumbini in Nepal?", answer: "It depends on the vehicle's permits, so changing cars at the border is often simpler. An Indian e-Visa does not allow you to return to India by land, so fly back or ask for a regular visa with multiple entries." },
    { question: "What vehicle is best for a temple group?", answer: "A Tempo Traveller of 12 to 26 seats keeps the group together. For more people we can arrange two vehicles or a bus." },
    { question: "How much does a car with driver cost per km in India?", answer: "₹11 per km for a sedan, ₹14 for an Ertiga, ₹16 for an Innova Crysta and ₹20 to ₹32 for Tempo Travellers. Driver allowance, tolls and taxes are listed separately." },
    { question: "Which month is best for Dambadiva Vandana?", answer: "November, February and early March are the most comfortable. December and January are also popular, but nights are cold and mornings can be foggy." },
    { question: "Where can I shop in Delhi?", answer: "Try Sarojini Nagar for low-priced clothes, Chandni Chowk for saris and silver, Lajpat Nagar for salwar sets and Janpath for gifts." },
    { question: "Can I pay in Sri Lankan rupees?", answer: "Fares are in Indian rupees. If you pay by card, your bank converts the amount." },
    { question: "Do you arrange monasteries, hotels or guides?", answer: "No. We provide vehicles and drivers only. Send us the addresses you have booked and we plan the driving around them." },
    { question: "Can you pick us up at Delhi Airport late at night?", answer: "Yes. Share your flight number, and the driver follows the arrival time." },
  ],
}
