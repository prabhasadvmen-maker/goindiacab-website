import type { InternationalPage } from "@/src/data/internationalPages"
import { fleetTable } from "./fleet"
import { p, h3, ul, ol, table, localRates, EN_RATES, WA } from "./helpers"

// Checked 1 January 2027. e-Tourist Visa fee: South Africa row of the fee list on indianvisaonline.gov.in. Paper visa: High Commission of India, Pretoria, fee list from 1 April 2026.
// Keyword data: Keyword Planner, location South Africa. R1 = ₹5.18 (same rate as "za" in ./fleet).
// Trip fares: km x published rate (min. 250 km a day) + ₹500 driver allowance a day.
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
const rand = (rupees: number) => `R${fmt(rupees / 5.18)}`
const fare = (rupees: number) => `₹${fmt(rupees)} (${rand(rupees)})`

export const enZA: InternationalPage = {
  locale: "en-ZA",
  code: "za",
  country: "South Africa",
  short: "South Africa",
  flag: "🇿🇦",
  lang: "en",
  inlineLinks: true,
  related: ["en-GB", "en-AU", "en-MY", "fr-MU"],
  h1: "Taxi in India for South Africans",
  h1Tagline: "Cab Hire with a Private Driver",
  h1Stacked: true,
  metaTitle: "Taxi in India from South Africa: Private Driver & Cab Hire",
  metaDescription:
    "Taxi in India for South Africans: private driver from Delhi for the Taj Mahal, Golden Triangle, Varanasi and group tours. Cab rates in rand and visa help.",
  metaDescriptionShort: "Delhi taxi with driver, cab rates in rand and visa advice for South Africans",
  primaryKeyword: "private driver India",
  secondaryKeywords: [
    "India tours from South Africa", "India tour packages from South Africa", "trips to India from South Africa", "taxi India", "hire car and driver India",
    "car hire India", "India visa for South Africans", "Golden Triangle India", "Taj Mahal", "Delhi airport taxi", "India group tours", "Varanasi", "Ayodhya",
    "flights from Johannesburg to Delhi", "pilgrimage to India", "best time to visit India",
  ],
  intro:
    "Landing in Delhi from Johannesburg, Durban or Cape Town? Hire a **taxi in India with a private driver** for the Taj Mahal, the Golden Triangle, a temple journey or your family's home village. Search for a cab above or [WhatsApp us your plan](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Private driver in India: the short answer",
      blocks: [
        p(`**A taxi with a private driver in India costs from ${fare(3250)} a day.** That is the price for the whole sedan, not for each person. It covers up to 250 km, the fuel, the driver and ₹500 for the driver's food and bed.`),
        ul(
          "**Where we start:** Delhi airport, your hotel or any address in Delhi, Noida and Gurugram.",
          "**What you can book:** one transfer, one day, or a full tour of two or three weeks.",
          "**Who it suits:** couples, families, temple groups and friends who want their own vehicle.",
          "**Visa:** the 30-day e-Tourist Visa is free of charge for South African passports.",
          "**How to confirm:** a written fare on WhatsApp and a 15% advance."
        ),
        p("Go India Cab is a taxi company in Delhi. We supply the cab and the driver. Flights, hotel rooms and tour guides are not part of our fare, so you always know what you are paying for."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi rates in India in rand",
      blocks: [
        p("Here is the complete list of our vehicles for trips outside Delhi, from a small sedan to a 26-seat minibus."),
        fleetTable("za", [5, 10], "Price per vehicle. R1 is about ₹5.18 (1 January 2027). Each day includes 250 km and the driver allowance. Tolls, parking, state tax and GST are extra."),
        p(`Share the car and the price drops quickly. Two people in a sedan pay about ${rand(1625)} each per day. Five in an Innova Crysta pay about ${rand(900)} each. Ten cousins in a 12-seat Tempo Traveller pay about ${rand(600)} each.`),
        p("If you drive more than 250 km a day on average, the extra kilometres are charged at the rate in the table. Short days and long days are added together, so a rest day in Jaipur helps to balance a long drive."),
      ],
    },
    {
      kind: "other",
      heading: "India tours from South Africa: package or your own cab?",
      blocks: [
        p("Most **India tour packages from South Africa** bundle the flight, hotels, a coach and a guide. That is easy, but the coach leaves at a fixed hour and forty people wait for each other. With your own cab you book the flight and rooms yourself, and the car follows your plan."),
        table(
          ["Question", "Group package", "Private taxi with driver"],
          [
            ["Who decides the stops?", "The tour company", "You do, every day"],
            ["Flights and hotels", "Usually included", "You book them separately"],
            ["Vehicle", "Shared coach", "Only your party"],
            ["Price", "Per person", "Per vehicle"],
            ["Temple or village visits", "Only if on the programme", "Add them where you like"],
            ["Best for", "Solo travellers who want company", "Couples, families and private groups"],
          ]
        ),
        p("Already holding a package? You can still use us before or after it. Many travellers add two days for Vrindavan, or a few days with relatives, once the tour ends in Delhi. Ready routes of 7, 10 and 14 days are on our page for [India tours from South Africa by taxi](/en-za/india-tours-from-south-africa)."),
        p("Travel agents in Durban and Johannesburg can also book only the vehicle from us and keep their own hotels and programme."),
      ],
    },
    {
      kind: "why",
      heading: "Hire a car and driver, or self-drive?",
      blocks: [
        p("India drives on the left, just like South Africa, so self-drive looks simple on paper. In practice the roads are far busier. Scooters come from both sides, lanes are a suggestion, and a cow may be resting in the fast one."),
        ul(
          "**No excess worry.** You are a passenger, so there is no hire-car deposit on your credit card.",
          "**No parking hunt.** The driver drops you at the gate and comes back when you call.",
          "**Local knowledge.** The driver knows which bypass is closed and which fuel stop has clean toilets.",
          "**Luggage stays locked in the car** while you walk around a fort.",
          "**Someone to call.** Our desk answers in English at any hour if a plan goes wrong."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Delhi airport taxi after your flight from South Africa",
      blocks: [
        p("We found no non-stop flight between South Africa and Delhi when we checked on 1 January 2027. **Flights from Johannesburg to Delhi** usually change once, for example in Dubai, Doha or Addis Ababa. Good connections take about 13 to 16 hours in total. From **Durban or Cape Town** you may have a second change, so compare both the time and the baggage rules."),
        h3("Your first hour in Delhi"),
        ol(
          "Fill in the free e-Arrival Card online during the three days before you land. Our [e-Arrival Card guide](/blog/india-e-arrival-card) explains each box.",
          "Show your passport and printed visa approval at immigration.",
          "Collect your bags and draw a small amount of rupees.",
          "Open WhatsApp on the airport Wi-Fi. The driver's name, number and car plate will be there.",
          "Meet the driver at the agreed point and check the plate before you get in."
        ),
        p("Send us the flight number, not only the time. If the plane is late, we see it and move the pickup. You can go to a hotel in the city or straight on to Agra with a [Delhi airport to Agra taxi](/delhi-airport-to-agra-taxi). Flight times from Johannesburg, Durban and Cape Town, and city fares, are on our page for the [Delhi airport taxi from South Africa](/en-za/delhi-airport-taxi-from-south-africa)."),
      ],
    },
    {
      kind: "other",
      heading: "Time difference between South Africa and India",
      blocks: [
        p("**India is 3 hours 30 minutes ahead of South Africa, all year round.** Neither country changes its clocks."),
        table(
          ["Time in South Africa", "Time in India"],
          [
            ["6:00 am", "9:30 am"],
            ["12 noon", "3:30 pm"],
            ["5:00 pm", "8:30 pm"],
            ["9:00 pm", "12:30 am, next day"],
          ]
        ),
        p("The small gap is good news. Jet lag is light, and you can start touring the morning after you arrive. Just give us the date in India for your pickup, as evening flights from Johannesburg land on the following day."),
      ],
    },
    {
      kind: "other",
      heading: "India visa for South Africans: free for 30 days",
      blocks: [
        p("**South Africans do need a visa for India, but the 30-day e-Tourist Visa has no fee.** You apply online, upload a photo and the passport page, and receive the approval by email."),
        table(
          ["e-Tourist Visa", "Official fee for South Africa"],
          [
            ["30 days", "US$0"],
            ["1 year, multiple entry", "US$25"],
            ["5 years, multiple entry", "US$25"],
          ],
          "Country fee list on indianvisaonline.gov.in, read on 1 January 2027. The bank adds 3% where a fee applies."
        ),
        ul(
          "Apply at least four days before you arrive. Two or three weeks is more comfortable.",
          "Your passport must be valid for six months or more when you apply.",
          "Use only **indianvisaonline.gov.in**. The High Commission in Pretoria has warned about fake e-visa websites that charge people for nothing.",
          "For a paper visa, the High Commission lists short visas of up to 90 days as free for South African nationals.",
          "India has a High Commission in **Pretoria** and consulates in **Johannesburg, Durban and Cape Town**."
        ),
        p("**OCI card:** some South Africans of Indian origin can apply for Overseas Citizen of India status. The High Commission's guidelines accept descendants up to the 7th generation in South Africa, if documents prove the family link. Steps, photo rules, consulates and OCI papers are in our guide to the [India visa for South Africans](/en-za/india-visa-for-south-africans)."),
        p("If you travel through a yellow fever country, or stop over in one, ask your travel clinic whether you need the vaccination certificate. The question matters for India and again when you fly home to South Africa."),
      ],
    },
    {
      kind: "outstation",
      heading: "Taj Mahal by taxi from Delhi",
      blocks: [
        p(`The **Taj Mahal** is in Agra, about 230 km from Delhi. A cab on the Yamuna Expressway needs around four hours each way. Our sedan starts at **${fare(4284)} one way** or **${fare(6048)} for a return trip on the same day**.`),
        table(
          ["Plan", "How the day runs", "Choose it if"],
          [
            ["Same day", "Leave 5 am, Taj Mahal, lunch, Agra Fort, back by 8 pm", "You have only one free day"],
            ["One night in Agra", "Fort in the afternoon, Taj Mahal at sunrise", "You want cooler air and fewer people"],
            ["On the way to Jaipur", "Agra, then Fatehpur Sikri, then Jaipur", "You are doing the Golden Triangle"],
          ]
        ),
        p("The Taj Mahal is **closed on Fridays**. Foreign visitors pay ₹1,100 at the gate and another ₹200 for the main mausoleum. Children under 15 enter free. Bring your passport, and leave food, tripods and big bags in the cab."),
        p("Fares for every car, sunrise plans and gate rules are on our page for a [Taj Mahal taxi from Delhi](/en-za/taj-mahal-taxi-from-delhi). For more fares, see [Delhi to Agra cab service](/delhi-to-agra-cab-service). For hours and sights in order, read the [one-day Agra trip guide](/delhi-to-agra-one-day-trip-guide)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Golden Triangle India: Delhi, Agra and Jaipur by cab",
      blocks: [
        p("The **Golden Triangle** is the route most first-time visitors choose. Three cities form a loop of about 720 km, and no single drive is longer than six hours."),
        table(
          ["Day", "Route", "Do not miss"],
          [
            ["1", "Delhi", "Qutub Minar, India Gate, Humayun's Tomb"],
            ["2", "Delhi to Agra", "Agra Fort, then the Taj Mahal from across the river"],
            ["3", "Agra to Jaipur", "Taj Mahal at sunrise, Fatehpur Sikri on the road"],
            ["4", "Jaipur", "Amber Fort, Hawa Mahal, Johari Bazaar"],
            ["5", "Jaipur to Delhi", "Breakfast stop on the highway, evening flight"],
          ]
        ),
        p(`Five days cost **${fare(16250)} in a sedan**, ${fare(20000)} in an Ertiga and ${fare(22500)} in an Innova Crysta. Split between four friends, the Crysta works out at about ${rand(5625)} each.`),
        p("Day plans, tickets and school holiday dates are on our page for a [Golden Triangle India tour by taxi](/en-za/golden-triangle-india-tour). Pick the length that fits your leave: [3 days](/golden-triangle-3-days), [4 days](/golden-triangle-4-days), [5 days](/golden-triangle-5-days) or [6 days](/golden-triangle-6-days). Used to game drives at home? India's big cat is the tiger, and the [Golden Triangle with Ranthambore](/golden-triangle-with-ranthambore-cab) adds a safari park between Agra and Jaipur."),
      ],
    },
    {
      kind: "city",
      heading: "Varanasi, Ayodhya and Prayagraj: pilgrimage by taxi",
      blocks: [
        p("For many Hindu families in KwaZulu-Natal and Gauteng, a **pilgrimage to India** is the real reason for the flight. A private cab suits it well. You can leave before dawn for a temple, wait for an elder, and carry prasad and river water home without changing trains."),
        ul(
          "**Varanasi:** Kashi Vishwanath temple, a sunrise boat on the Ganges river and the evening Ganga Aarti. Lanes near the ghats are closed to cars, so expect a short walk.",
          "**Ayodhya:** the Ram Mandir and the ghats of the Saryu. Phones and bags go into lockers before you enter.",
          "**Prayagraj:** the Sangam, where the Ganga meets the Yamuna. Boats take you out to the meeting point.",
          "**Sarnath:** the place of the Buddha's first sermon, about 10 km from Varanasi."
        ),
        table(
          ["Day", "Temple route from Delhi", "Road distance"],
          [
            ["1", "Delhi to Lucknow", "about 550 km"],
            ["2", "Lucknow to Ayodhya", "about 140 km"],
            ["3", "Ayodhya to Varanasi", "about 220 km"],
            ["4", "Varanasi and Sarnath", "local"],
            ["5", "Varanasi to Prayagraj", "about 125 km"],
            ["6", "Prayagraj to Agra", "about 480 km"],
            ["7", "Agra to Delhi", "about 230 km"],
          ],
          `Seven days cost ${fare(22750)} in a sedan or ${fare(31500)} in an Innova Crysta for up to 1,750 km. Extra kilometres are added at the per-km rate.`
        ),
        p("Temple rules for foreign passports, ghats and festival dates are in our guide to the [Varanasi and Ayodhya temple tour by taxi](/en-za/varanasi-ayodhya-temple-tour-taxi). Short of time? Fly from Delhi to Varanasi and take a [cab in Varanasi](/popular-routes/cab-service-in-varanasi) for the local days. Road details are on [Delhi to Varanasi](/delhi-to-varanasi-cab-service), [Delhi to Ayodhya](/delhi-to-ayodhya-cab-service) and [Delhi to Prayagraj](/delhi-to-prayagraj-cab-service)."),
      ],
    },
    {
      kind: "city",
      heading: "Haridwar, Rishikesh and Vrindavan cab trips",
      blocks: [
        p("These three holy towns are close enough to Delhi for a short break."),
        h3("Vrindavan and Mathura"),
        p(`Krishna's towns are about 160 km from Delhi and make a long but pleasant day. A sedan for about 330 km comes to roughly ${fare(4130)}. Devotees who know the Hare Krishna temple in Chatsworth often want time at the ISKCON temple in Vrindavan. Most temples shut around midday and reopen in the late afternoon, so start early or stay the night. Watch your glasses: the monkeys like them. See [Delhi to Vrindavan cab](/delhi-to-vrindavan-cab-service).`),
        h3("Haridwar and Rishikesh"),
        p(`Haridwar is about 220 km north of Delhi, and Rishikesh is another 20 to 25 km up the river. Three days cost ${fare(9750)} in a sedan. See the aarti at Har Ki Pauri, then spend a day among the ashrams, yoga schools and rafting camps of Rishikesh.`),
        p("Temple hours, yoga stays and a four-day plan are on our page for the [Vrindavan, Haridwar and Rishikesh taxi](/en-za/vrindavan-haridwar-rishikesh-taxi)."),
        p("**Plan around the Ardh Kumbh in 2027.** The mela in Haridwar is announced for 14 January to 20 April 2027, with the largest crowds on the main bathing days. Roads near the river close to cars on those days. Come for the event itself, or choose other dates. Fares are on our [Haridwar](/delhi-to-haridwar-cab-service) and [Rishikesh](/delhi-to-rishikesh-cab) pages."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi to your ancestral village in Bihar or Uttar Pradesh",
      blocks: [
        p("The first ships with Indian workers reached Durban in November 1860. Many of the families who boarded in Calcutta came from districts that are now in **Bihar and eastern Uttar Pradesh**. Their great-grandchildren often ask us the same thing: can a taxi take us to the village?"),
        p("Yes, if you can give us a place name. We do not search archives or trace relatives, but we can drive you there and wait."),
        h3("What to collect before you fly"),
        ul(
          "The ship's list or colonial number of your ancestor, if the family has it.",
          "The village, the police station area (thana) and the district. All three are often written on old papers.",
          "Every spelling you have seen. Clerks wrote names by ear.",
          "Old photographs, temple names and the family's trade, which help older villagers to remember."
        ),
        h3("How the village day works"),
        p("Sleep in the nearest city, such as Varanasi, Gorakhpur, Ayodhya or Patna. Leave after breakfast and go first to the local temple or the village head. People are usually curious and kind, and tea will appear. Your driver speaks Hindi and can help with simple questions, but for records or long interviews you should hire a local interpreter. Return before dark, because village roads are narrow and unlit."),
        p("An Innova Crysta is worth the extra money here. It sits higher and handles potholes better than a sedan. If your family left from Madras and has roots in the south, fly to Chennai instead. Delhi is not the right starting point for that journey."),
      ],
    },
    {
      kind: "other",
      heading: "India group tours from South Africa: minibus with driver",
      blocks: [
        p("**India group tours** do not have to mean a coach full of strangers. A temple society, school, yoga class or extended family can hire a Tempo Traveller, which is a high-roof minibus with its own driver."),
        table(
          ["People with bags", "Vehicle", "One day", "Each person"],
          [
            ["7", "9 seats", fare(5500), `about ${rand(5500 / 7)}`],
            ["10", "12 seats", fare(6000), `about ${rand(6000 / 10)}`],
            ["14", "16 seats", fare(6750), `about ${rand(6750 / 14)}`],
            ["18", "20 seats", fare(7500), `about ${rand(7500 / 18)}`],
            ["24", "26 seats", fare(8500), `about ${rand(8500 / 24)}`],
          ],
          "250 km and driver allowance included. Tolls, parking, state tax and GST are extra."
        ),
        p("Small group tours in India work best with one leader. Let that person agree the start time with the driver each evening and keep one list of rooms and phone numbers. Order a size up if everyone plans to shop. Two full suitcases each will not fit in a full bus."),
        p("Temple, school and family routes with a cost per person are on our page for [India group tours and minibus hire](/en-za/india-group-tours-minibus-hire). More than 26 people? Take two vehicles, or look at [bus rental in Delhi](/bus-rental-in-delhi). Seats and photos are on [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi) and [12-seater Tempo Traveller](/12-seater-tempo-traveller-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Rajasthan taxi tour: Jaipur, Ajmer and Udaipur",
      blocks: [
        p("**Rajasthan** has the forts, camels and painted houses that people imagine when they think of India. From Delhi the usual order is Jaipur, Ajmer with Pushkar, Jodhpur and then Udaipur."),
        ul(
          "**Jaipur, the Pink City:** two nights. Amber Fort in the morning, the City Palace after lunch and Hawa Mahal from the café across the street.",
          "**Ajmer Sharif:** the dargah of Khwaja Moinuddin Chishti is a major stop for Muslim visitors from South Africa. Cars stop outside the old bazaar. Avoid Friday midday if you want space.",
          "**Pushkar:** a small lake town 15 km from Ajmer, with one of the few temples to Brahma.",
          "**Udaipur:** lakes, palaces and the softest evening light in the state. Allow two nights."
        ),
        p(`Ten days cost ${fare(32500)} in a sedan or ${fare(45000)} in an Innova Crysta, for up to 2,500 km. Routes of 5, 7 and 10 days, with Ajmer Sharif and the Urs dates, are on our [Rajasthan taxi tour](/en-za/rajasthan-taxi-tour) page. Compare the roads on [Delhi to Jaipur](/delhi-to-jaipur-cab), [Delhi to Ajmer](/delhi-to-ajmer-cab-service) and [Delhi to Udaipur](/delhi-to-udaipur-cab-service).`),
      ],
    },
    {
      kind: "other",
      heading: "Amritsar, Shimla and Manali by road",
      blocks: [
        p("**Amritsar** is about 450 km from Delhi, seven to eight hours by cab. The Golden Temple is open day and night and costs nothing to enter. Cover your hair, leave your shoes at the counter and join the free meal in the community kitchen. The flag ceremony at the Wagah border fills the late afternoon. See [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service)."),
        p(`**Shimla and Manali** are the answer if you travel in June or July and want to escape the heat. Give them a week: seven days cost ${fare(22750)} in a sedan. Snow usually falls between December and February, which surprises many visitors from Durban. Read about [Delhi to Shimla](/delhi-to-shimla-cab) and [Delhi to Manali](/delhi-to-manali-cab).`),
        p("**Kashmir, Kerala and Goa** are better reached by air. Fly there from Delhi and keep the road trip for the north."),
      ],
    },
    {
      kind: "city",
      heading: "Cab hire in Delhi for sightseeing and shopping",
      blocks: [
        p("Inside the city you hire a cab by the hour. The car waits, so your parcels are safe while you look for more."),
        localRates(EN_RATES),
        p("**Shopping by taxi:** Chandni Chowk is the place for saris, silver and spices, but its main street is closed to cars in the daytime, so the driver drops you at the edge. Lajpat Nagar is easier with children. Dilli Haat has fixed stalls from every state. Keep receipts and check your airline's baggage limit before the last day."),
        p("**Sights that close:** the Red Fort on Mondays, and Akshardham on Mondays too. Lotus Temple is also shut on Mondays, so plan Qutub Minar and Humayun's Tomb for that day. More ideas are on [cab service in Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "How much does a trip to India from South Africa cost?",
      blocks: [
        p("The flight is normally the biggest amount. After that, the **India trip cost** depends on your hotels. The cab is easy to fix in advance. This is the taxi share for two people in a sedan and for a family of five in an Innova Crysta:"),
        table(
          ["Trip", "Sedan for two", "Crysta for five"],
          [
            ["Agra, same day", fare(6048), "Ask for a quote"],
            ["Haridwar and Rishikesh, 3 days", fare(9750), fare(13500)],
            ["Golden Triangle, 5 days", fare(16250), fare(22500)],
            ["Temple route, 7 days", fare(22750), fare(31500)],
            ["Rajasthan, 10 days", fare(32500), fare(45000)],
          ],
          "Price for the whole car. Tolls, parking, state tax and GST are extra."
        ),
        p("Then add visa or vaccine costs, monument tickets, meals, tips and travel insurance. All bills in India are in rupees. A South African card is converted by your bank, often with a foreign transaction fee, so ask for that rate before you fly. Keep some cash for temples, tea stalls and small towns."),
      ],
    },
    {
      kind: "other",
      heading: "Best time to visit India from South Africa",
      blocks: [
        p("**October to March is the best time for a taxi trip in North India.** The seasons are the reverse of yours, so your summer holiday falls in India's cool, dry winter."),
        table(
          ["South African holiday in 2027", "Weather in Delhi", "Good cab routes"],
          [
            ["20 March to 5 April", "Warm, 15 to 33°C", "Golden Triangle, Varanasi"],
            ["26 June to 19 July", "Very hot, then monsoon rain", "Shimla and Manali, with care in heavy rain"],
            ["Late September", "Warm, rain ending", "Rajasthan, Agra"],
            ["December and early January", "Cool, 7 to 22°C, foggy mornings", "Rajasthan, Delhi, Agra"],
          ],
          "Public school breaks from the 2027 calendar. Private schools set their own dates."
        ),
        p("**Festivals:** Holi is on 22 March 2027, inside the autumn school break. **Diwali 2027** is on 29 October. About two weeks later, Varanasi lights its ghats for Dev Deepawali. Cars and rooms for these weeks go early, so book two or three months ahead."),
        p("In late December and January, fog can close expressways until mid-morning. Keep a spare half day before your flight home."),
      ],
    },
    {
      kind: "other",
      heading: "Which taxi should you choose?",
      blocks: [
        ul(
          "**Sedan (Dzire, Etios):** two adults and two medium cases. Lowest fare.",
          "**Ertiga or Carens:** parents with one or two children. The boot is small when all rows are in use.",
          "**Innova Crysta:** grandparents, tall passengers and rough village roads. Our first choice for trips over five days.",
          "**Tempo Traveller:** six people or more who do not want to split into two cars."
        ),
        p("All have air conditioning. Tell us about wheelchairs, walking frames and child seats before you book. Child seats are rare in Indian taxis, so bring your own if your child needs one."),
      ],
    },
    {
      kind: "other",
      heading: "Food stops, health and small comforts",
      blocks: [
        p("Vegetarian food is everywhere in North India, and pure vegetarian restaurants are clearly marked. **Halal** meals are easy to find in Old Delhi, Agra, Lucknow, Jaipur and Ajmer. Tell the driver your diet on day one. The taste will feel familiar, but a Durban bunny chow you will not find."),
        ul(
          "Drink sealed or filtered water and skip ice at roadside stalls.",
          "See a travel clinic four to six weeks before you fly.",
          "Pack a plug adapter. The large South African three-pin plug does not fit a normal Indian socket.",
          "Carry socks for marble floors, a scarf for shrines and a jacket from December to February.",
          "Keep medicine in its box with a copy of the prescription."
        ),
        p("The driver will stop whenever you ask. On long days, a break every two hours keeps everyone cheerful."),
      ],
    },
    {
      kind: "other",
      heading: "Is India safe for South African travellers?",
      blocks: [
        p("Millions of visitors travel through North India each year without trouble. The common problems are small ones: a tout at the station, a shop you did not ask to see, a taxi with no agreed price. A booked cab removes most of them."),
        ul(
          "Match the number plate and the driver's name with our message.",
          "Share the car number and your live location with someone at home.",
          "Avoid long highway drives at night. Trucks, fog and poor lighting are the real risk.",
          "Women travelling alone can sit in the back, plan to arrive before dark and call our desk at any time.",
          "Use the seat belt, including in the back.",
          "The emergency number in India is **112**."
        ),
        p("Read the travel advice of South Africa's foreign affairs department, DIRCO, before you leave, and keep a photo of your passport and visa on your phone."),
      ],
    },
    {
      kind: "other",
      heading: "How to book your taxi in India from South Africa",
      blocks: [
        ol(
          "Send us your dates, number of people, bags and the places you want to see on [WhatsApp](" + WA + "). For a single transfer, use the search box at the top.",
          "We suggest a car and send the fare in rupees, with kilometres, allowance and extras on separate lines.",
          "Ask for changes until the route feels right.",
          "Pay a 15% advance. Your booking is then confirmed in writing.",
          "You receive the driver's name, phone number and number plate before the pickup."
        ),
        p("The balance is paid as written in your confirmation. If your bank blocks the online payment, message us and we will help. To see how we work with guests from other countries, visit our [international taxi service](/international-cab-service) page. Relatives flying in from elsewhere can use the pages for [Mauritius](/fr-mu/private-car-with-driver-delhi-india) or [Britain](/en-gb/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Book your private driver in India",
      blocks: [
        p("Tell us when you land, how many of you are coming and where you want to go. We reply with the right cab, a day-by-day route and a written fare."),
      ],
    },
  ],
  faqs: [
    { question: "How much is a private driver in India per day in rand?", answer: `About ${rand(3250)} (₹3,250) for a sedan with driver and up to 250 km. An Ertiga is about ${rand(4000)} and an Innova Crysta about ${rand(4500)}. Tolls, parking, state tax and GST are extra.` },
    { question: "Do South Africans need a visa for India?", answer: "Yes. Most tourists use the e-Tourist Visa from indianvisaonline.gov.in. Apply at least four days before you arrive." },
    { question: "How much is an India visa for South African passport holders?", answer: "The 30-day e-Tourist Visa is free. The one-year and five-year versions cost US$25 each, plus a 3% bank charge." },
    { question: "Are there direct flights from Johannesburg to Delhi?", answer: "We found none when we checked on 1 January 2027. Most routes have one stop, for example in Dubai, Doha or Addis Ababa. Check with the airlines, as schedules change." },
    { question: "Can you meet our flight from Durban at Delhi airport?", answer: "Yes. Send the flight number that lands in Delhi. We follow it and send the driver's details on WhatsApp before pickup." },
    { question: "How much is a taxi from Delhi to the Taj Mahal?", answer: `A sedan starts at ${fare(4284)} one way and ${fare(6048)} for a same-day return. The drive is about 230 km each way.` },
    { question: "How many days do I need for the Golden Triangle?", answer: "Five days is a good pace for Delhi, Agra and Jaipur. You can do it in three or four with early starts." },
    { question: "Do you sell India tour packages from South Africa?", answer: "We supply the taxi and driver only. You book flights and hotels yourself or through your travel agent, and we plan the road route with you." },
    { question: "Do you have a minibus for group tours in India?", answer: `Yes. Tempo Travellers with 9 to 26 seats cost from ${fare(5500)} to ${fare(8500)} a day, with 250 km and the driver allowance included.` },
    { question: "Can a cab take us to our ancestral village in Bihar?", answer: "Yes, if you have the village and district name. We provide the car and the Hindi-speaking driver, but we do not do family research." },
    { question: "Is it better to drive or fly from Delhi to Varanasi?", answer: "Fly if you have only three or four days, as the road is about 820 km. Drive if you also want to see Lucknow, Ayodhya and Prayagraj on the way." },
    { question: "When is the Kumbh Mela in Haridwar in 2027?", answer: "The Ardh Kumbh is announced for 14 January to 20 April 2027. Check the official bathing dates before you book, because roads near the ghats close to cars." },
    { question: "What is the time difference between South Africa and India?", answer: "India is 3 hours 30 minutes ahead all year. When it is noon in Johannesburg, it is 3:30 pm in Delhi." },
    { question: "What is the best month to visit India from South Africa?", answer: "November, February and March are the easiest months for North India. December is popular too, but mornings can be foggy." },
    { question: "Can I pay for the cab in rand?", answer: "The fare is charged in Indian rupees. If you use a South African card, your bank converts it to rand." },
    { question: "Does the driver speak English?", answer: "Drivers speak Hindi and usually basic English for times and places. Our office helps in English by phone and WhatsApp at any hour." },
  ],
}
