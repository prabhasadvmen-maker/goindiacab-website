import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enLK: InternationalPage = {
  locale: "en-LK",
  code: "lk",
  country: "Sri Lanka",
  short: "Sri Lanka",
  flag: "🇱🇰",
  lang: "en",
  inlineLinks: true,
  related: ["en-NP", "en-MV", "th-TH", "vi-VN"],
  h1: "Private Car with Driver in India for Sri Lankan Travellers",
  h1Tagline: "Buddhist Pilgrimage, Taj Mahal & North India",
  metaTitle: "Car with Driver in India for Sri Lankans – Buddhist Circuit & Delhi",
  metaDescription:
    "Sri Lankans visiting North India: book a car with driver from Delhi for Sarnath, Bodh Gaya routes, Sravasti, the Taj Mahal and Haridwar. Fares in INR, sedan from ₹11/km.",
  metaDescriptionShort: "Buddhist circuit and Golden Triangle by car for Sri Lankan visitors",
  primaryKeyword: "car with driver India",
  secondaryKeywords: ["Buddhist circuit by car", "Delhi to Sarnath", "Delhi airport pickup", "private driver North India"],
  intro:
    "Flying from Colombo to Delhi for a pilgrimage, a holiday or medical care? Book a private car and driver for the Buddhist sites of North India, the Taj Mahal or the hills, with the fare written down before you travel. [WhatsApp us your plan](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "North India by car for visitors from Sri Lanka",
      blocks: [
        p("Sri Lanka is one of the most important sources of visitors to India, and a large share of Sri Lankan travellers come with a spiritual purpose. The places where the Buddha was born, attained enlightenment, taught and passed away are spread across Uttar Pradesh, Bihar and southern Nepal. Visiting them means long journeys between small towns, which is why many Sri Lankan groups and families choose a **private car or van with a driver**."),
        p("Others come for the Taj Mahal and Rajasthan, for shopping in Delhi, or for treatment at Delhi's hospitals. **Go India Cab** is a Delhi-based taxi company. We provide the vehicle, a professional driver and a fare in Indian rupees agreed in advance. We are not a tour operator and do not arrange monasteries, guides or hotels, so you keep full control of your plan."),
        p("India is on the same clock as Sri Lanka: both use UTC+5:30, so there is no time difference to adjust to."),
      ],
    },
    {
      kind: "why",
      heading: "Why Sri Lankan pilgrims and families choose a private vehicle",
      blocks: [
        ul(
          "**One vehicle for the group** – from a sedan for two to a 26-seat Tempo Traveller for a temple group.",
          "**Start early, stop when needed** – reach the stupa for morning worship and rest at midday.",
          "**Fare agreed before travel** – kilometres, driver allowance, tolls and state taxes listed separately.",
          "**Same driver throughout** – on multi-day trips he stays with you and knows the plan.",
          "**Luggage stays in the vehicle** – offerings, robes and shopping are safe while you visit sites.",
          "**24x7 support** in English and Hindi by phone and WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arriving in Delhi from Colombo",
      blocks: [
        p("Flights from Colombo land at **Terminal 3 of Indira Gandhi International Airport**. Share your flight number when booking. The driver tracks the arrival and meets you in the arrivals pickup area. For groups, tell us the number of travellers and bags so we send a vehicle with enough space."),
        ol(
          "Complete immigration and collect your bags.",
          "Message the driver on WhatsApp using the number in your confirmation.",
          "Meet him at the arrivals pickup area outside the terminal.",
          "Central Delhi hotels are usually 30 to 60 minutes away."
        ),
        p("Many pilgrimage groups fly from Delhi to Varanasi or Gorakhpur instead of driving the whole way. We can handle the Delhi airport transfers and any road sections that start from Delhi."),
      ],
    },
    {
      kind: "other",
      heading: "The Buddhist circuit: what can be reached from Delhi",
      blocks: [
        p("The main Buddhist sites lie in a long arc from western Uttar Pradesh to Bihar. Distances are large, so most pilgrims combine flights or trains with road travel. These are the sites most often visited and how they relate to Delhi:"),
        table(
          ["Site", "Significance", "Practical access"],
          [
            ["Sarnath (near Varanasi)", "The Buddha's first sermon", "Fly or drive to Varanasi; Sarnath is about 10 km away"],
            ["Sravasti", "Where the Buddha spent many rainy seasons", "Road trip via Lucknow"],
            ["Kushinagar", "The Mahaparinirvana", "Nearest large city is Gorakhpur"],
            ["Sankassa (Sankisa)", "Associated with the Buddha's descent from Tavatimsa heaven", "Road from Agra or Delhi, rural roads at the end"],
            ["Bodh Gaya", "Enlightenment under the Bodhi Tree", "In Bihar; usually reached via Gaya or Varanasi"],
            ["Lumbini", "Birthplace of the Buddha", "In Nepal, across the border from Gorakhpur district"],
          ],
          "Check visa and border rules separately if your route crosses into Nepal."
        ),
        p("From Delhi, the most practical road sections are **Delhi to Sankassa**, **Delhi to Sravasti via Lucknow** and the long drive to **Varanasi**. See [Delhi to Lucknow](/delhi-to-lucknow-cab-service) and [Delhi to Varanasi](/delhi-to-varanasi-cab-service) for those routes, and [cab service in Varanasi](/popular-routes/cab-service-in-varanasi) for local transport around Sarnath."),
      ],
    },
    {
      kind: "city",
      heading: "Other places Sri Lankan visitors enjoy",
      blocks: [
        h3("Delhi"),
        p("Delhi's sights include the Red Fort, Qutub Minar, Humayun's Tomb, India Gate and Akshardham. The National Museum displays Buddhist art, and the Ladakh Buddh Vihar near Kashmere Gate is a quiet place for prayer. A local package covers a full day; see [cab service in Delhi](/cab-service-in-delhi)."),
        h3("Agra"),
        p("The Taj Mahal is about 230 km from Delhi via the Yamuna Expressway and is closed on Fridays. Foreign visitors pay ₹1,100 plus ₹200 for the main mausoleum. Read the [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide)."),
        h3("Haridwar and Rishikesh"),
        p("For the Ganga Aarti and the foothills of the Himalayas, [Haridwar](/delhi-to-haridwar-cab-service) and [Rishikesh](/delhi-to-rishikesh-cab) are about 220–240 km north of Delhi."),
        h3("Dharamshala and McLeod Ganj"),
        p("Home of the Tibetan government-in-exile and the Tsuglagkhang complex, [McLeod Ganj](/delhi-to-mcleodganj-cab) is a long but rewarding drive of about 480 km into the hills of Himachal Pradesh."),
        h3("Jaipur"),
        p("The Pink City's forts and bazaars complete the Golden Triangle; see [Delhi to Jaipur cab](/delhi-to-jaipur-cab)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Example plan: Golden Triangle with a pilgrimage extension",
      blocks: [
        ol(
          "Day 1 – Arrive in Delhi; evening at Ladakh Buddh Vihar or India Gate.",
          "Day 2 – Delhi sightseeing.",
          "Day 3 – Drive to Agra; Taj Mahal and Agra Fort.",
          "Day 4 – Agra to Sankassa (about 200 km) for worship, overnight nearby or return to Agra.",
          "Day 5 – Return towards Delhi or continue to Lucknow for Sravasti.",
          "Day 6 – Sravasti, overnight.",
          "Day 7 – Drive to Lucknow and fly home via Delhi."
        ),
        p("Every pilgrimage plan is different. Send us the sites you want to visit and the number of travellers, and we will suggest which sections are best by road and which by air or rail."),
        outstationRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Sankassa and Sravasti by road: what to expect",
      blocks: [
        p("These two sites are the ones most often reached by car from the Delhi side, and both involve rural roads. **Sankassa** lies in Farrukhabad district. From Agra the route runs east through small towns; the final stretch is narrow and slow, so a full day for the round trip is realistic. Facilities near the site are basic, so carry water, snacks and anything you need for worship."),
        p("**Sravasti** is in Shravasti district, north-east of Lucknow, close to the Nepal border. Most groups stay a night in Lucknow, leave early, and spend the day at the Jetavana monastery ruins and the nearby temples built by different Buddhist countries. Accommodation near the site is limited, so book rooms well in advance during the main pilgrimage season from November to February."),
        ul(
          "Choose an Innova Crysta or Tempo Traveller for rural roads; higher vehicles handle speed breakers and potholes better.",
          "Start early: rural roads are slower after dark, and drivers avoid night driving on them.",
          "Expect simple roadside food; vegetarian meals are easy to find.",
          "Mobile signal is patchy in places; share your plan with the group before leaving."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Combining road, rail and air",
      blocks: [
        p("The Buddhist sites are too far apart to cover entirely by road in a short trip. Many Sri Lankan groups use a mix: a flight from Delhi to Varanasi or Gaya, a car or Tempo Traveller between nearby sites, and the train for the longest legs. Our part is the road travel in and around Delhi, Agra, Lucknow and Varanasi, plus airport transfers. Tell us which legs you plan by train or air and we will price only the road sections, so you are not paying for kilometres you do not need."),
        p("If your group is flying out of Delhi at the end of the pilgrimage, allow a full day's buffer before the flight. Long road journeys in North India can be delayed by fog, festivals or roadworks, and a spare day avoids the stress of a missed flight."),
      ],
    },
    {
      kind: "other",
      heading: "Medical visits in Delhi",
      blocks: [
        p("Some Sri Lankan visitors come to Delhi for specialist treatment. Delhi's large private hospitals are in south Delhi, Saket, Okhla, Gurgaon and Noida. For appointment days, book a local package so the car waits between the hospital, the pharmacy and your hotel. We provide cars with drivers only, not ambulances; for patients who need a stretcher or oxygen, book an ambulance through the hospital. For Gurgaon hospitals, see [taxi service in Gurgaon](/taxi-service-in-gurgaon)."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi local packages",
      blocks: [
        localRates(EN_RATES),
        p("Local packages are also useful for medical visits: the car waits between the hospital, the pharmacy and your hotel. Parking is added at actual cost."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling as a temple or pilgrimage group",
      blocks: [
        p("Many Sri Lankan pilgrims travel with their temple, often with monks leading the group. For groups we recommend Tempo Travellers of 12, 16, 20 or 26 seats; see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi). Tell us if monks are travelling so the group can plan meal times before noon and seating arrangements in the vehicle. For very large groups, two vehicles or a [bus](/bus-rental-in-delhi) may be better than one."),
        ul(
          "Share the full list of travellers and bags at least a week before arrival.",
          "Name one coordinator who confirms timings with the driver each day.",
          "Plan worship at sites in the early morning, when it is cooler and quieter.",
          "Carry offerings, flowers and candles in a separate bag that can stay in the vehicle."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Prices and payment",
      blocks: [
        p("All fares are in **Indian rupees**. Your bank converts card payments to Sri Lankan rupees. The quote includes the vehicle, fuel and driver for the agreed distance; driver allowance on multi-day trips, tolls, parking, state entry taxes, night charges and GST are listed separately unless stated otherwise."),
        p("Pay a small advance on the booking page to confirm, and the balance as agreed in your confirmation. If your card does not work, contact us on WhatsApp and we will explain the other available options."),
      ],
    },
    {
      kind: "other",
      heading: "Practical tips for Sri Lankans in North India",
      blocks: [
        ul(
          "**Visa:** check the latest Indian visa rules for Sri Lankan citizens on the official portal, indianvisaonline.gov.in, before you fly.",
          "**Weather:** North India is much colder than Sri Lanka from December to January, with nights near 5–8°C; summers from April to June are very hot. October–November and February–March are comfortable.",
          "**Fog:** December and January mornings can be foggy, delaying early drives and flights.",
          "**Food:** vegetarian food is easy to find everywhere; rice is common, but North Indian meals centre on wheat breads.",
          "**Dress at sacred sites:** white clothing is welcome at Buddhist sites; remove shoes before entering shrines.",
          "**Cash:** small towns on the pilgrimage route have fewer ATMs; carry enough Indian rupees."
        ),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Enter your pickup, destination and date in the search box above, or send your itinerary on WhatsApp.",
          "Choose the vehicle for your group.",
          "Confirm with the advance shown on the booking page.",
          "Receive the driver's name, phone number and vehicle number before the trip."
        ),
        p("Read more about our service for overseas visitors on the [international travellers page](/international-cab-service), or see the page for [travellers from Nepal](/en-NP/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Book your car for North India",
      blocks: [
        p("Tell us your dates, the sites you want to visit and the size of your group. We reply with a clear plan and a written fare in rupees."),
      ],
    },
  ],
  faqs: [
    { question: "Is there a time difference between Sri Lanka and India?", answer: "No. Both countries use UTC+5:30." },
    { question: "Can you drive us to Sarnath from Delhi?", answer: "Sarnath is near Varanasi, about 820 km from Delhi. It can be done by road over two days, but most pilgrims fly to Varanasi and use a local car." },
    { question: "How far is Sankassa from Agra?", answer: "Roughly 200 km by road; the last part is on rural roads, so plan a full day." },
    { question: "What vehicle is best for a temple group?", answer: "A Tempo Traveller of 12 to 26 seats keeps the group together. For larger groups we can arrange two vehicles or a bus." },
    { question: "How much does a car with driver cost per km?", answer: "₹11 per km for a sedan, ₹14 for an Ertiga, ₹16 for an Innova Crysta and ₹20–32 for Tempo Travellers, with tolls and taxes listed separately." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No, it is closed to visitors on Fridays." },
    { question: "Can I pay in Sri Lankan rupees?", answer: "Fares are in Indian rupees. Card payments are converted by your bank." },
    { question: "Do you arrange monasteries or guides?", answer: "No. We provide vehicles and drivers only. Please arrange accommodation and guides separately." },
    { question: "Can you pick us up at Delhi Airport late at night?", answer: "Yes. Share your flight number; the driver tracks the arrival and meets you at Terminal 3." },
  ],
}
