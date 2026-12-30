import type { InternationalPage } from "@/src/data/internationalPages"
import { fleetTable } from "./fleet"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

// UAE page, written in English for residents and citizens of the UAE. The address stays /ar-ae/ (it is live and
// indexed), so `hreflang` tells search engines that the text is English.
// Keywords: Google Keyword Planner, United Arab Emirates, December 2026.
// Visa on arrival rules: Embassy of India, Abu Dhabi (indembassyuae.gov.in), checked 29 December 2026.
export const arAE: InternationalPage = {
  locale: "ar-AE",
  hreflang: "en-AE",
  code: "ae",
  country: "United Arab Emirates",
  short: "UAE",
  flag: "🇦🇪",
  lang: "en",
  inlineLinks: true,
  related: ["ar", "ar-SA", "ar-QA", "ar-OM", "en-GB", "en-SG"],
  h1: "Car Rental in Delhi 2027",
  h1Tagline: "Taxi with Driver for UAE",
  h1Stacked: true,
  metaTitle: "Car Rental in Delhi 2027: Taxi with Driver for UAE Guests",
  metaDescription: "Car rental in Delhi 2027 with a driver for UAE travellers: airport taxi, Taj Mahal, Jaipur and Manali cab service, car list and rates from ₹11/km in AED.",
  metaDescriptionShort: "Delhi car rental with a driver for short trips from Dubai, Abu Dhabi and Sharjah",
  primaryKeyword: "car rental delhi",
  secondaryKeywords: [
    "rent a car in india", "car with driver india", "india tour", "delhi to agra", "delhi to jaipur",
    "golden triangle india", "manali tour package", "india visa for uae residents", "delhi airport terminal 3",
  ],
  intro:
    "Flying in from Dubai, Abu Dhabi or Sharjah? Rent a car with a driver from **₹11 per km** and use it for the airport, the Taj Mahal, Jaipur, the hills or a day of meetings. You get the price in writing before you fly. Search fares above or [send us your dates on WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Car rental in Delhi: quick answers for UAE travellers",
      blocks: [
        p("**How much does it cost to rent a car in India with a driver?** A sedan costs ₹2,000 for 8 hours and 80 km inside Delhi, about AED 79. For trips outside the city you pay ₹11 per km in a sedan, ₹14 in an Ertiga and ₹16 in an Innova Crysta."),
        p("**Can I visit the Taj Mahal on a weekend trip from Dubai?** Yes. Agra is about 230 km from Delhi, so you can go and return on the same day. Choose Saturday or Sunday, because the Taj Mahal is closed on Fridays."),
        p("**Do UAE residents need a visa for India?** It depends on your passport, not on your Emirates ID. Indian passport holders need no visa. Most other nationalities apply online for an e-Visa before travel."),
        p("**How do I book?** Send your flight number, dates and number of bags on WhatsApp. A 15% advance confirms the car, and the driver's details reach you before the trip."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi and car rental price list 2027 in dirhams",
      blocks: [
        p("Go India Cab is a taxi service in Delhi with cars for two people and vans for twenty-four. **Every rate below includes the driver and fuel.**"),
        fleetTable("ae", [3, 7], "2027 rates per car with 250 km a day and ₹500 a day for the driver. AED 1 is about ₹25.30. Tolls, parking, state tax and GST are extra."),
        p("Not sure which line is yours? Count the suitcases first and the people second. That order avoids most problems at the airport."),
      ],
    },
    {
      kind: "why",
      heading: "Why rent a car with a driver in India instead of self drive",
      blocks: [
        p("In the UAE you may be used to picking up a rental car and driving it yourself. North India is different. Traffic keeps to the left, lanes are treated as a suggestion, and trucks, scooters, tractors and cows can share one road. A **car with a driver in India** costs less than many UAE visitors expect, and you arrive rested."),
        ul(
          "**A car only for you.** No sharing with strangers and no fixed group timetable.",
          "**A written fare.** Kilometres, driver allowance, tolls and state tax are separate lines.",
          "**No parking worries.** The driver waits or parks nearby while you shop or sightsee.",
          "**No deposit blocked on a card** for scratches, as with many self drive rentals.",
          "**Room for family and bags,** from a four-seat sedan to a 26-seat Tempo Traveller.",
          "**Help day and night** by phone and WhatsApp, in English and Hindi."
        ),
        p("**Go India Cab** is a taxi company based in Delhi. We provide the car, the driver and a clear quote. We do not offer self drive cars, and we do not sell flights or hotel rooms. Drivers speak Hindi, and their level of English varies. If good English matters to you, tell us while booking and we will say who is available on your dates."),
      ],
    },
    {
      kind: "airport",
      heading: "Dubai to Delhi: from Terminal 3 to your car",
      blocks: [
        p("A direct flight from **Dubai to Delhi** takes a little over three hours, and there are many departures each day. India is **one and a half hours ahead** of the UAE, so a flight that leaves Dubai at 10 pm lands at about 3 am in Delhi. Keep this in mind when you give us your pickup date: a night flight on the 14th usually means a pickup on the 15th."),
        p("Most international flights use **Delhi Airport Terminal 3**, but always check your ticket. Your pickup then works like this:"),
        ol(
          "Send your flight number when you book. We follow the arrival time, so a delay does not cancel your car.",
          "Clear immigration, collect your bags and pass customs. Allow 45 to 90 minutes after landing.",
          "Connect to the airport Wi-Fi and message the driver on the number in your confirmation.",
          "Meet the driver at the agreed point outside arrivals and check the car number before you get in."
        ),
        table(
          ["From Delhi Airport T3", "Distance", "Usual time"],
          [
            ["Aerocity hotels", "3 km", "10–15 min"],
            ["Gurgaon, Cyber City", "15 km", "30–60 min"],
            ["Connaught Place", "16 km", "30–50 min"],
            ["Noida", "35 km", "60–90 min"],
            ["Agra", "about 230 km", "3.5–4.5 hours"],
            ["Jaipur", "about 270 km", "5–6 hours"],
          ],
          "Approximate times. Morning and evening traffic can add a lot, and winter fog slows everything."
        ),
        p("Every step from the aircraft door to the car, with night arrivals and long layovers, is in our [Delhi airport taxi guide for Dubai travellers](/en-ae/delhi-airport-taxi-from-dubai)."),
        p("You can also leave the airport and drive straight out of the city. See [Delhi Airport to Agra](/delhi-airport-to-agra-taxi), [Delhi Airport to Jaipur](/delhi-airport-to-jaipur-taxi) or our [Delhi airport taxi](/airport-taxi-in-delhi) page."),
      ],
    },
    {
      kind: "other",
      heading: "India visa for UAE residents and Emiratis",
      blocks: [
        p("Many people search for an **India visa from Dubai** and find mixed advice. The rule is simple: India looks at your **passport**, not at where you live."),
        table(
          ["Your passport", "What you usually need"],
          [
            ["Indian passport", "No visa. Carry a valid passport and your Emirates ID for the return."],
            ["OCI card holder", "No visa. Carry the OCI card with your foreign passport."],
            ["UAE passport, visited India before on an e-Visa or paper visa", "Visa on arrival is possible, or an e-Visa"],
            ["UAE passport, first visit", "e-Visa or regular visa before you fly"],
            ["Other nationalities living in the UAE", "e-Visa if your country is on the official list, otherwise a regular visa"],
          ],
          "General guide, checked on 29 December 2026. Your own case may differ, so confirm it on the official sites."
        ),
        p("According to the Embassy of India in Abu Dhabi, **visa on arrival for UAE nationals** covers stays of up to 60 days for tourism, business, conferences and medical visits. The fee is ₹2,000 per person, children included. The embassy lists nine airports, and Delhi is one of them. Exceptions apply, so read the [embassy's visa on arrival page](https://www.indembassyuae.gov.in/page/visa-on-arrival/) first."),
        p("For an e-Visa, use only the government website, [indianvisaonline.gov.in](https://indianvisaonline.gov.in/evisa/tvoa.html). Foreign passport and OCI holders should also complete the free [India e-Arrival Card](/blog/india-e-arrival-card) before landing. For fees, documents and each step, read our guide to the [India visa for UAE residents](/en-ae/india-visa-for-uae-residents). We are a taxi company and do not arrange visas."),
      ],
    },
    {
      kind: "city",
      heading: "Delhi car rental prices by the hour",
      blocks: [
        p("For shopping, sightseeing or meetings, choose an hourly package. The same car and driver stay with you, so you do not need a new **taxi in Delhi** after every stop. These are our published rates:"),
        localRates(EN_RATES),
        p("The 8-hour package suits a relaxed day. If your plan includes Gurgaon or Noida as well as central Delhi, take 10 hours. Extra kilometres are charged at the rate in the table. For a **luxury car rental in Delhi**, ask for an Innova Hycross or see our [luxury cars](/delhi/luxury-car-rental). For normal bookings, start with [cab service in Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Rent a car in India for long trips: rates per km",
      blocks: [
        outstationRates(EN_RATES),
        p("Three rules explain most quotes. First, an outstation car has a **minimum of 250 km per day**, even if you drive less. Second, the **driver allowance is ₹500 per day** and covers the driver's food and stay. Third, tolls, parking, state tax and GST come on top unless your quote says they are included."),
        p("Here is what that means for a **four-day trip**: 4 days x 250 km = 1,000 km. In a sedan that is ₹11,000 plus ₹2,000 driver allowance, so ₹13,000 before tolls and taxes. In an Innova Crysta it is ₹16,000 plus ₹2,000, so ₹18,000."),
      ],
    },
    {
      kind: "other",
      heading: "Popular trips from Delhi with prices in dirhams",
      blocks: [
        table(
          ["Trip in a sedan", "Distance one way", "Published fare", "About in AED"],
          [
            ["Delhi to Agra, one way", "230 km", "₹4,284", "AED 169"],
            ["Delhi to Agra, same-day return", "230 km", "from ₹6,048", "from AED 239"],
            ["Delhi to Jaipur, one way", "280 km", "₹3,500–₹5,000", "AED 138–198"],
            ["Delhi to Rishikesh, one way", "240 km", "₹5,000–₹6,500", "AED 198–257"],
            ["Delhi to Shimla, one way", "350 km", "from ₹4,500", "from AED 178"],
            ["Delhi to Amritsar, one way", "460 km", "₹8,896", "AED 352"],
          ],
          "Dirham figures use about ₹25.30 per AED (late December 2026) and are only a guide. You pay in rupees. Your written quote is the final price."
        ),
        p("A bigger car costs more, but not per person. Six people in one Innova Crysta usually pay less than the same six people in two sedans."),
      ],
    },
    {
      kind: "other",
      heading: "Taj Mahal tour from Delhi in one day",
      blocks: [
        p("The **Taj Mahal** is the most searched Indian monument in the UAE, and it is easy to reach. The road from **Delhi to Agra** is mostly the Yamuna Expressway, a wide and fast toll road. Leave at 5 or 6 am and you can stand in front of the marble before the largest crowds arrive."),
        p("**Tickets:** foreign visitors pay ₹1,100, plus ₹200 to enter the main mausoleum. The Indian ticket is ₹50, plus the same ₹200. Official pages are not clear about Indians who live abroad, so carry your passport or OCI card and ask at the counter. An Emirates ID does not change the price."),
        p("**Rules:** the Taj Mahal is **closed every Friday**. Large bags, food and tripods are not allowed inside. Petrol cars stop at the parking area, and you cover the last part by electric cart or on foot."),
        p("Plan two to three hours inside. Our [Taj Mahal tour from Dubai](/en-ae/taj-mahal-tour-from-dubai) guide has the full weekend plan and the cost in dirhams. For timings and stops, read the [one-day Agra guide](/delhi-to-agra-one-day-trip-guide), or go to [Delhi to Agra cab](/delhi-to-agra-cab-service) and [same-day return](/delhi-to-agra-same-day-return-taxi) for fares."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi Agra tour: add Agra Fort and the old city",
      blocks: [
        p("Do not drive back straight after the Taj Mahal. **Agra Fort** is about ten minutes away by car. Its red sandstone walls hide palaces, courtyards and a marble mosque, and from the balconies you can see the Taj Mahal across the river. Give it about 90 minutes."),
        p("After lunch you can choose one more stop. **Itimad-ud-Daulah**, often called the Baby Taj, is quiet and finely decorated. **Mehtab Bagh** is a garden behind the Taj Mahal and is best near sunset. Shoppers can look at marble inlay work and leather."),
        p("Your driver will not take you to a shop unless you ask. If someone offers a \"free\" guide or a special factory visit, you can simply say no. Licensed guides are available at the monuments, and you pay them directly."),
        p("Expect to reach Delhi again between 8 and 10 pm. If that sounds long with small children, stay one night in Agra and return the next morning. Toll details are on our [Delhi to Agra toll page](/delhi-to-agra-toll-charges)."),
      ],
    },
    {
      kind: "other",
      heading: "A weekend India trip from Dubai: three-day plan",
      blocks: [
        p("The UAE weekend and the short flight make a quick **India trip** realistic. This plan needs only one day of leave, or none if you fly on Friday evening:"),
        ol(
          "**Friday night:** fly to Delhi, meet your driver at Terminal 3 and sleep near the airport or in central Delhi.",
          "**Saturday:** start before sunrise for Agra. See the Taj Mahal and Agra Fort, and return to Delhi in the evening.",
          "**Sunday:** visit Humayun's Tomb, India Gate and Old Delhi, have a late lunch and go to the airport for an evening flight."
        ),
        p("Why Agra on Saturday and not Sunday? If your flight home is on Sunday evening, a traffic jam on the expressway could make you miss it. Keep the long drive away from your flight day."),
        p("Leave for the airport at least four hours before an international departure. Delhi traffic, the terminal entrance check and immigration all take time. Families in Sharjah, where Friday is also a day off, can start a day earlier and add a slow morning in Delhi. Just remember that the Taj Mahal is closed on that Friday."),
        p("Do you have one more day? Use it for Jaipur or for a slower stay in Agra, not for a third city. For longer stays, see the [India trip planner for Dubai travellers](/en-ae/india-trip-from-dubai)."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi to Jaipur: forts, bazaars and Amber",
      blocks: [
        p("**Jaipur** is among the most searched Indian cities in the UAE. The drive from **Delhi to Jaipur** is about 280 km and takes five to six hours with a break. Leave early, because trucks fill the NH-48 later in the day."),
        p("Start with **Amber Fort**, which stands on a hill above Maota Lake about 11 km from the city. Go in the morning, when the light is soft and the ramp is cool. In the old city, see the **Hawa Mahal**, the City Palace and the Jantar Mantar observatory. The Sheesh Mahal, or mirror palace, is inside Amber Fort."),
        p("Jaipur is also the best shopping stop on this page: block-printed cotton, quilts, blue pottery, silver and coloured stones. Buy gems only from a shop that gives a proper bill and certificate."),
        p("Ticket prices, a two-day plan and hotel tips are in our guide to a [Jaipur trip from Dubai](/en-ae/jaipur-trip-from-dubai)."),
        p("A day return from Delhi is possible, but it means ten hours or more in the car. One night in Jaipur is far better. See [Delhi to Jaipur cab](/delhi-to-jaipur-cab) and [car rental in Jaipur](/popular-routes/cab-service-in-jaipur)."),
      ],
    },
    {
      kind: "other",
      heading: "Golden Triangle India tour: Delhi, Agra and Jaipur",
      blocks: [
        p("The **Golden Triangle** joins the three cities above in one loop of about 750 km. It is the easiest first **India tour** by car, because no single drive is longer than about six hours."),
        table(
          ["Part of the loop", "Distance", "Driving time"],
          [
            ["Delhi to Agra", "230 km", "3.5–4.5 hours"],
            ["Agra to Jaipur, via Fatehpur Sikri", "240 km", "5–6 hours"],
            ["Jaipur to Delhi or the airport", "280 km", "5–6 hours"],
          ]
        ),
        table(
          ["Car for the whole loop", "3 days", "4 days"],
          [
            ["Sedan, up to 4 people", "₹9,750", "₹13,000"],
            ["Ertiga, up to 6 people", "₹12,000", "₹16,000"],
            ["Innova Crysta, 6–7 people", "₹13,500", "₹18,000"],
          ],
          "250 km per day at the rate per km, plus ₹500 driver allowance per day. Tolls, parking, state tax, GST, hotels and tickets are extra."
        ),
        p("Which weekday should you start, and where should you sleep? Read the [Golden Triangle tour from Dubai](/en-ae/golden-triangle-tour-from-dubai)."),
        p("Three days is fast. Four or five days gives you a real evening in each city. Compare the [3-day](/golden-triangle-3-days), [4-day](/golden-triangle-4-days) and [5-day](/golden-triangle-5-days) routes, or open the main [Golden Triangle taxi](/golden-triangle-taxi) page."),
      ],
    },
    {
      kind: "other",
      heading: "Places to visit in Delhi with a car and driver",
      blocks: [
        p("If you have one free day, group the **places to visit in Delhi** by area. It saves hours in traffic. Our list of [15 places to visit in Delhi](/en-ae/places-to-visit-in-delhi) has two ready day plans and explains the monument pass that is valid until 21 March 2027."),
        p("**Old Delhi in the morning.** See the Red Fort, Jama Masjid and the lanes of Chandni Chowk. Cars cannot enter the narrow streets, so your driver drops you at the edge and you continue by cycle rickshaw. Agree on the rickshaw price before you sit down. The Red Fort is closed on Mondays."),
        p("**Central Delhi at midday.** Drive past the government buildings to India Gate, then walk around Connaught Place or eat at Khan Market."),
        p("**South Delhi in the afternoon.** Humayun's Tomb is calm and green, and it came before the Taj Mahal. The dargah of Nizamuddin Auliya is close by. Qutub Minar, further south, looks best in late light."),
        p("**Shopping:** Dilli Haat for crafts, Sarojini Nagar for low prices, and the malls of Saket and Gurgaon for air conditioning. Leave your shopping in the car and keep passports and cash with you."),
        p("**Halal food** is easy to find around Jama Masjid and Nizamuddin, and in many restaurants across the city. Ask if you are not sure."),
      ],
    },
    {
      kind: "other",
      heading: "Manali, Shimla and Kullu: hill trips by private car",
      blocks: [
        p("**Manali tour package** is one of the most common India searches in the UAE, especially when Dubai is above 40 degrees. A package normally joins three things: car, hotel and sightseeing. We provide the **car and driver** part, so you can choose your own hotel and stay as long as you like."),
        table(
          ["Hill station", "From Delhi", "Driving time", "Good for"],
          [
            ["Shimla", "350 km", "8–9 hours", "Old town, pine forests, families"],
            ["Manali", "540 km", "12–14 hours", "Mountain views, Solang, snow in winter"],
            ["Mussoorie", "290 km", "7–8 hours", "A short break from the heat"],
            ["Nainital", "300 km", "7–8 hours", "Lake and boat rides"],
          ],
          "Approximate times in normal conditions. Holiday weekends and rain take longer."
        ),
        p("A comfortable **Shimla Kullu Manali** route takes six days: Delhi to Shimla, one free day, Shimla to Manali through the Kullu valley, two days around Manali, and one long drive back. With the 250 km daily minimum, that is 1,500 km. In an Innova Crysta it comes to ₹24,000 plus ₹3,000 driver allowance, so ₹27,000 before tolls and taxes."),
        p("**Manali tourist places** to plan for are Old Manali, the Hadimba temple, Solang Valley and, when the road is open, the Atal Tunnel towards Lahaul. Some mountain roads need a local taxi or permit, so tell us your list first. Avoid night driving in the hills. From July to mid-September, heavy rain can cause landslides and close roads."),
        p("Snow months, the Rohtang permit and a day plan are in the guide to a [Shimla and Manali tour from Dubai](/en-ae/shimla-manali-tour-from-dubai)."),
        p("More details: [Delhi to Manali](/delhi-to-manali-cab), [Delhi to Shimla](/delhi-to-shimla-cab), [Delhi to Mussoorie](/delhi-to-mussoorie-cab-service), [Delhi to Nainital](/delhi-to-nainital-cab-service) and [Himachal by taxi](/taxi/delhi-to-himachal-taxi-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Amritsar, Chandigarh and Punjab family visits",
      blocks: [
        p("Many families in Dubai and Sharjah have roots in Punjab. If you land in Delhi with several suitcases, a car to the front door is simpler than another flight or a train."),
        ol(
          "**Delhi to Chandigarh:** about 250 km, four to five hours. A good stop on the way to Shimla too.",
          "**Delhi to Amritsar:** about 460 km, eight to nine hours. The published sedan fare is ₹8,896 one way.",
          "**Villages and smaller towns:** send a map pin. We check the road and quote to your door."
        ),
        p("In Amritsar, see the **Golden Temple** early in the morning or after dark. Cover your head, remove your shoes and dress modestly. If you want to watch the border ceremony at Attari, ask locally whether it is running that day."),
        p("Fares by city, luggage limits and tips for a night landing are in our [Delhi Airport to Punjab taxi guide](/en-ae/delhi-airport-to-punjab-taxi)."),
        p("See [Delhi to Amritsar](/delhi-to-amritsar-cab-service), [Delhi to Chandigarh](/delhi-to-chandigarh-cab) and [Punjab taxi from Delhi](/taxi/punjab-taxi-service-from-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Ajmer Sharif, Rishikesh and Haridwar",
      blocks: [
        h3("Ajmer Sharif Dargah"),
        p("The shrine of Khwaja Moinuddin Chishti is about 470 km from Delhi by our usual route and 135 km beyond Jaipur. Most visitors stay one night in Jaipur or Ajmer. Cars stop outside the crowded lanes, and you walk or take a rickshaw for the last part. During the Urs, book car and hotel early. See [Delhi to Ajmer](/delhi-to-ajmer-cab-service)."),
        p("Planning a ziyarat from the Emirates? Read [Ajmer Sharif from Dubai](/en-ae/ajmer-sharif-from-dubai) for the route by Jaipur or Delhi, hotels and etiquette."),
        h3("Rishikesh and Haridwar"),
        p("Both towns lie on the Ganges, 220 to 240 km north of Delhi. Come for the evening aarti, yoga or, in season, river rafting. The drive takes five to six hours, longer at weekends. Alcohol and meat are not sold in the main temple areas. See [Delhi to Rishikesh](/delhi-to-rishikesh-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Kashmir, Goa and Kerala: when a car from Delhi is the wrong choice",
      blocks: [
        p("UAE travellers also search for a **Kashmir tour package**, a **Goa tour package**, **Kerala tourism**, Ladakh and the Andaman Islands. We would rather be honest than sell you two lost days on a road."),
        p("**Goa, Kerala and the Andamans** are far from Delhi. Fly there directly, often without passing through Delhi at all, and hire a car locally. **Ladakh** is a high-altitude trip that needs time to adjust and is best planned with a local specialist."),
        p("For **Kashmir**, read your government's current travel advice before you book anything, and check that your insurance covers the area. For mountains with a simpler drive from Delhi, look at Shimla or Mussoorie."),
      ],
    },
    {
      kind: "corporate",
      heading: "Business trips: car rental in Gurgaon, Noida and Delhi",
      blocks: [
        p("For one or two days of meetings, the hourly package is the practical choice. The driver waits between appointments, and you can take calls in the car. Central Delhi to Gurgaon can take 45 minutes or two hours, so put meetings in the same area on the same day."),
        p("Need a bill in your company's name? Send the company details with the booking and we will tell you which document we can issue. For a team, we can arrange several cars with one contact person. See [taxi service in Gurgaon](/taxi-service-in-gurgaon) and [cab service in Noida](/popular-routes/cab-service-in-noida)."),
        p("Some visitors come for a hospital appointment in Saket, Okhla or Gurgaon. The same package keeps the car close by between clinic, pharmacy and hotel. We do not run ambulances. If the patient needs medical transport, arrange it with the hospital."),
      ],
    },
    {
      kind: "other",
      heading: "Which car should you rent for your group",
      blocks: [
        table(
          ["Your group", "Car to choose", "Bags that fit"],
          [
            ["1–3 people", "Sedan: Dzire or Etios", "2 medium suitcases"],
            ["4–5 people", "Ertiga or Carens", "2–3 suitcases"],
            ["4–6 people, long or hill trips", "Innova Crysta", "3–4 suitcases"],
            ["8–20 people", "Tempo Traveller", "Depends on the seat plan, ask us"],
          ],
          "Dubai flights often mean large bags. Tell us the number and size, not only the number of people."
        ),
        p("Seat counts can mislead. A six-seat Ertiga with the last row in use has little room for suitcases. If five adults arrive with 30 kg each, choose an Innova Crysta or two cars. Bigger families and office groups can look at a [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi)."),
        p("Child seats are not standard in Indian taxis. Bring your own if you need one, and tell us so that we send a car with working rear seat belts."),
      ],
    },
    {
      kind: "other",
      heading: "Best time to visit India from the UAE",
      blocks: [
        table(
          ["Months", "Delhi, Agra, Jaipur", "Hills"],
          [
            ["October–November", "Pleasant days. Diwali is busy, and air quality can be poor", "Clear and cool"],
            ["December–January", "Cold nights and morning fog", "Snow is possible, bring warm clothes"],
            ["February–March", "Mild and sunny, one of the best periods", "Cool, quieter roads"],
            ["April–June", "Very hot, often above 40°C", "Best season, but busy"],
            ["July–September", "Humid with heavy showers", "Landslides and closed roads are possible"],
          ]
        ),
        p("UAE school breaks are popular with families, and so are the Eid holidays and National Day. Fares and hotels rise in those weeks, so book the car as soon as your flights are fixed. In fog season, plan your Agra day with a spare hour and avoid very early departures when visibility is poor."),
      ],
    },
    {
      kind: "other",
      heading: "India tour packages or only a car: what is better",
      blocks: [
        p("**India tour packages** save planning time, but you often cannot see what each part costs. With a separate car you know the exact transport price and can choose hotels on the app you already use."),
        p("Not sure which region to choose? Compare routes for 3 to 14 days in our guide to an [India trip from Dubai](/en-ae/india-trip-from-dubai)."),
        p("A package makes sense if you want one person to handle hotels, guides and meals. A car with a driver makes sense if you like to change plans, travel with children or have relatives to visit on the way. Whatever you choose, ask these five questions before you pay:"),
        ol(
          "Which car model will come, and is it only for us?",
          "How many kilometres per day are included, and what does an extra kilometre cost?",
          "Are tolls, parking, state tax, driver allowance and GST inside the price?",
          "Are shopping stops part of the plan?",
          "What happens if my flight is late or I must cancel?"
        ),
      ],
    },
    {
      kind: "other",
      heading: "Money, SIM cards and roads: small things that help",
      blocks: [
        ul(
          "**Payment:** all fares are in Indian rupees. If you pay by card, your bank converts the amount to dirhams.",
          "**Cash:** carry some small notes for parking, tips and rickshaws. Airport exchange rates are usually weaker.",
          "**Phone:** activate roaming or an eSIM before you fly, so that you can reach the driver on arrival.",
          "**Tips:** not required, but normal after a good day or a long trip.",
          "**Speed:** outside expressways, expect 50–60 km per hour on average, and 25–35 in the hills.",
          "**Horns:** drivers use them to say \"I am here\". It is not anger."
        ),
        p("We avoid long night drives where we can. If your flight lands at 2 am and you want to go to Jaipur or the hills, sleep a few hours near the airport first."),
      ],
    },
    {
      kind: "other",
      heading: "How to book car rental in Delhi from Dubai or Abu Dhabi",
      blocks: [
        ol(
          "Enter pickup, destination and date in the search box, or send the plan on [WhatsApp](" + WA + ").",
          "Choose the car and read the fare line by line.",
          "Pay the 15% advance to confirm. The balance is due as written in your confirmation.",
          "Receive the driver's name, phone number and car number before the trip."
        ),
        p("For a good quote in one message, include your flight number, the number of adults and children, the number of large bags, the cities in order and the date you fly home. More help for visitors is on our [international travellers page](/international-cab-service). For Arabic, open the [Arabic page](/ar/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Get your Delhi car rental quote",
      blocks: [
        p("Send your dates, flight number and the places you want to see. We reply with a written price in rupees and an honest view of whether the plan fits your days."),
      ],
    },
  ],
  faqs: [
    { question: "How much is car rental in Delhi with a driver?", answer: "₹2,000 for 8 hours and 80 km in a sedan, ₹2,500 in an Ertiga and ₹3,500 in an Innova Crysta. Tolls, parking, state entry tax and GST are extra unless your quote includes them." },
    { question: "Can I rent a car in India with a UAE driving licence?", answer: "We rent cars only with a driver, so you do not need any licence. For self drive, ask the rental company about its rules on foreign licences and international permits." },
    { question: "How far is Delhi to Agra by car?", answer: "About 230 km, or 3.5 to 4.5 hours each way by the Yamuna Expressway. A same-day return is possible if you leave early." },
    { question: "Is the Taj Mahal open on Friday?", answer: "No. It is closed to visitors every Friday. If you fly in for the weekend, visit on Saturday or Sunday." },
    { question: "How far is Delhi to Jaipur?", answer: "About 280 km. The drive takes five to six hours, depending on traffic on the NH-48. We suggest one night in Jaipur." },
    { question: "Can UAE nationals get a visa on arrival in India?", answer: "Yes, if they have held an Indian e-Visa or paper visa before. The stay is up to 60 days and the fee is ₹2,000 per person. First-time visitors need a visa before travel. Check the Embassy of India's website, as exceptions apply." },
    { question: "Do expats in the UAE need an India visa?", answer: "It depends on the passport. Indian passport and OCI holders do not need one. Other nationalities should check the e-Visa list on indianvisaonline.gov.in." },
    { question: "How long is the flight from Dubai to Delhi?", answer: "A little over three hours on a direct flight. India is one and a half hours ahead of the UAE." },
    { question: "Will the driver wait if my flight from Dubai is late?", answer: "Send us your flight number. We follow the arrival time and adjust the pickup. If you change to another flight, message us before you board." },
    { question: "Which terminal do Dubai flights use in Delhi?", answer: "Most international flights use Terminal 3. Terminals can change, so check your ticket and send us the flight number." },
    { question: "How much is a Golden Triangle tour by car?", answer: "For four days, about ₹13,000 in a sedan or ₹18,000 in an Innova Crysta, including driver allowance. Tolls, parking, taxes, hotels and tickets are extra." },
    { question: "Do you sell Manali or Shimla tour packages?", answer: "We provide the car and driver, not hotels. A six-day Shimla and Manali route in an Innova Crysta is about ₹27,000 before tolls and taxes." },
    { question: "Can I pay in dirhams?", answer: "Fares are charged in Indian rupees. Your bank converts the amount to dirhams when you pay by card." },
    { question: "Do your drivers speak Arabic?", answer: "Usually not. Drivers speak Hindi with different levels of English. Our booking team replies in English and Hindi." },
    { question: "Is it safe to travel by car at night in India?", answer: "City and airport transfers run at all hours. For long roads and hills we advise daylight, because of fog, trucks and poor lighting." },
    { question: "How early should I book from the UAE?", answer: "A few days is often enough. For Eid, winter holidays, Diwali and long weekends, book as soon as your flight is confirmed." },
    { question: "Can one car take my family from Delhi Airport to Punjab?", answer: "Yes. An Innova Crysta suits up to six people with moderate luggage. For more people or many large suitcases, choose a Tempo Traveller or two cars." },
    { question: "Where can I find halal food in Delhi?", answer: "Around Jama Masjid in Old Delhi and in Nizamuddin, and in many restaurants across the city. Ask the restaurant if you want to be sure." },
  ],
}
