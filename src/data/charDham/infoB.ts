// Informational pages, part B: 15-day itinerary, best time, travel guide, taxi fare.
import type { CharDhamPage } from "./types"
import { estimateTable, rateCard, REGISTRATION_NOTE, KEDARNATH_NOTE, fareRange, KM, RATE, TEMPO_DRIVER_ALLOWANCE, DELHI_DROP_FARE, OLD_CAB } from "./shared"
import { T } from "@/src/lib/fareZones"

const UK = "/outstation-images/Uttarakhand-Taxi-Services.jpg.webp"
const ROAD = "/offer_scenic_road.webp"
const DEHRADUN = "/popular-outstation/dehradun.jpg.webp"
const SEDAN_IMG = "/hero_white_sedan.webp"

export const itinerary15: CharDhamPage = {
  slug: "char-dham-yatra-itinerary-15-days",
  group: "info",
  keyword: "Char Dham Yatra Itinerary 15 Days",
  secondary: ["15 Days Char Dham Yatra Plan", "Char Dham Yatra for Senior Citizens", "Char Dham 14 Nights 15 Days", "Relaxed Char Dham Itinerary"],
  label: "15-Day Char Dham Itinerary",
  metaTitle: "Char Dham Yatra Itinerary 15 Days | Relaxed Plan for Elders",
  metaDescription:
    "A relaxed 15-day Char Dham Yatra itinerary with rest days, Harsil, Ukhimath, Chopta and Mana. Ideal for senior citizens travelling by private car.",
  h1: "Char Dham Yatra Itinerary: 15 Days",
  intro: [
    "Fifteen days turns the Char Dham Yatra from an endurance test into a pilgrimage you can enjoy. This plan adds rest days before the Kedarnath trek, quiet nights in Harsil and Chopta, and short driving days throughout. It is the plan we suggest for senior citizens and anyone who wants time at each Dham.",
  ],
  image: { src: ROAD, alt: "Quiet Himalayan road through forest, like the Chopta road on the relaxed Char Dham itinerary" },
  facts: [
    ["Duration", "14 nights / 15 days"],
    ["Start / end", "Delhi"],
    ["Rest days", "Ukhimath; slack in Harsil and Chopta"],
    ["Driving", "≈1,900–2,150 km"],
  ],
  pickup: "Delhi",
  trip: "Char Dham (all four Dhams)",
  itinerary: ["Delhi", "Haridwar", "Barkot", "Yamunotri", "Uttarkashi", "Harsil", "Gangotri", "Guptkashi", "Ukhimath", "Kedarnath", "Chopta", "Badrinath", "Mana", "Srinagar", "Delhi"],
  sections: [
    {
      h2: "Quick Answer: The 15-Day Plan",
      blocks: [
        {
          t: "p",
          text: "Delhi → Haridwar → Barkot → Yamunotri → Uttarkashi → Harsil → Gangotri → Guptkashi → rest day (Ukhimath, Triyuginarayan) → Kedarnath (2 days) → Chopta → Badrinath (2 nights, with Mana) → Srinagar → Delhi. Most days have 3–6 hours of driving, and there is a full rest day before the hardest trek.",
        },
      ],
    },
    {
      h2: "Day-by-Day Itinerary",
      blocks: [
        { t: "h3", text: "Days 1–2: Delhi to Haridwar, then Barkot" },
        { t: "p", text: "Day 1: Delhi to Haridwar, evening Ganga Aarti. Day 2: Haridwar to Barkot via Dehradun and Mussoorie, with a long lunch break in Mussoorie." },
        { t: "h3", text: "Day 3: Yamunotri" },
        { t: "p", text: "Early start to Janki Chatti. Elders usually take a palki for the 6 km; others walk or ride. Back to Barkot for the night." },
        { t: "h3", text: "Day 4: Barkot to Uttarkashi" },
        { t: "p", text: "A short drive, an afternoon to rest, and the Kashi Vishwanath temple in the evening." },
        { t: "h3", text: "Days 5–6: Harsil and Gangotri" },
        { t: "p", text: "Day 5: Uttarkashi to Harsil, with a stop at the Gangnani hot spring. Day 6: Gangotri darshan in the morning (about 25 km from Harsil), Bhaironghati on the way, then back to Uttarkashi." },
        { t: "h3", text: "Day 7: Uttarkashi to Guptkashi" },
        { t: "p", text: "The one long driving day of the plan, about 190–210 km." },
        { t: "h3", text: "Day 8: Rest day in the Kedarnath valley" },
        { t: "p", text: "Visit the Omkareshwar temple at Ukhimath, winter seat of Lord Kedarnath, and Triyuginarayan; otherwise rest. Move to Sitapur in the evening if walking tomorrow." },
        { t: "h3", text: "Days 9–10: Kedarnath" },
        { t: "p", text: "Day 9: trek up from Gaurikund (or fly from your helipad), evening aarti, night at Kedarnath. Day 10: early darshan, trek down, night in Guptkashi." },
        { t: "h3", text: "Day 11: Guptkashi to Chopta" },
        { t: "p", text: "A short drive through Ukhimath into the forest at Chopta. Fit members can walk up to Tungnath; others rest." },
        { t: "h3", text: "Days 12–13: Badrinath and Mana" },
        { t: "p", text: "Day 12: Chopta to Badrinath via Gopeshwar, Chamoli and Joshimath; evening darshan. Day 13: early darshan, Tapt Kund and Brahma Kapal, Mana village in the afternoon. Second night in Badrinath." },
        { t: "h3", text: "Days 14–15: Back to Delhi" },
        { t: "p", text: "Day 14: Badrinath to Srinagar (Garhwal) along the Panch Prayag road, about 195 km. Day 15: Srinagar to Delhi via Devprayag and Rishikesh (about 340–350 km); the hill section is over by lunch." },
      ],
    },
    {
      h2: "Why This Plan Suits Senior Citizens",
      blocks: [
        {
          t: "ul",
          items: [
            "**Acclimatisation:** two nights in Barkot and a rest day in the Guptkashi area before Kedarnath, which is at about 3,580 m.",
            "**Short days:** apart from day 7 and the last day, no stage is more than about six hours of driving.",
            "**Two nights in Badrinath** so darshan never has to be rushed.",
            "**Options for the treks:** palki or pony at Yamunotri and Kedarnath, or the Kedarnath helicopter from Phata, Sersi or Guptkashi.",
          ],
        },
        {
          t: "p",
          text: "An [Innova Crysta](/char-dham-yatra-innova-crysta-taxi) is the most comfortable car for this kind of trip; for a large family, a [Tempo Traveller](/char-dham-yatra-tempo-traveller).",
        },
        KEDARNATH_NOTE,
      ],
    },
    {
      h2: "Cost of the 15-Day Plan by Taxi",
      blocks: [
        {
          t: "table",
          head: ["Vehicle", "Rate", "Estimate for ≈1,900–2,150 km"],
          rows: [
            ["[Sedan](/char-dham-yatra-sedan-taxi)", `₹${T.rate(RATE.sedan)}/km`, fareRange(1900, 2150, RATE.sedan)],
            ["[Ertiga](/char-dham-yatra-ertiga-taxi)", `₹${T.rate(RATE.ertiga)}/km`, fareRange(1900, 2150, RATE.ertiga)],
            ["[Innova Crysta](/char-dham-yatra-innova-crysta-taxi)", `₹${T.rate(RATE.crysta)}/km`, fareRange(1900, 2150, RATE.crysta)],
            ["[Tempo Traveller 12 seater](/char-dham-yatra-tempo-traveller)", `₹${T.rate(RATE.tempo12)}/km`, fareRange(1900, 2150, RATE.tempo12)],
          ],
          caption: "Km charges only, rounded to ₹100. Driver allowance for 15 days, tolls, parking, Uttarakhand state tax and GST extra.",
        },
        {
          t: "p",
          text: "Compared with the [10-day](/char-dham-yatra-itinerary-10-days) and [12-day](/char-dham-yatra-itinerary-12-days) plans, the km are only slightly higher; the extra cost is mostly hotel nights and five more days of driver allowance. Book it as a [Char Dham Yatra taxi](/char-dham-yatra-taxi-service).",
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "Is a 15-day Char Dham Yatra good for senior citizens?",
      answer: "Yes. It keeps most driving days short, adds a rest day before Kedarnath and two nights in Badrinath, which makes the yatra far easier for elders.",
    },
    {
      question: "What extra places does the 15-day plan include?",
      answer: "Harsil and the Gangnani hot spring near Gangotri, Ukhimath and Triyuginarayan near Kedarnath, Chopta (with the Tungnath walk for fit travellers), and Mana village near Badrinath.",
    },
    {
      question: "Can we shorten the 15-day plan?",
      answer: "Yes. Dropping Chopta and one Badrinath night gives a 13-day plan; the 12-day itinerary drops the Harsil night and the rest day as well.",
    },
    {
      question: "How much does a 15-day Char Dham taxi cost?",
      answer: "For about 1,900–2,150 km, roughly ₹{{k:20900}}–₹{{k:23700}} in a sedan or ₹{{k:30400}}–₹{{k:34400}} in an Innova Crysta in km charges, plus 15 days of driver allowance, tolls, parking, state tax and GST.",
    },
  ],
  related: ["char-dham-yatra-itinerary-12-days", "char-dham-yatra-innova-crysta-taxi", "kedarnath-yatra-taxi-service", "badrinath-yatra-taxi-service", "char-dham-yatra-taxi-service"],
  conclusion:
    "The 15-day Char Dham itinerary adds a rest day before Kedarnath, nights in Harsil, Chopta and Badrinath, and short driving days. It suits senior citizens and anyone who wants the yatra at a gentle pace; the taxi cost rises only a little over the 10-day plan.",
}

export const bestTime: CharDhamPage = {
  slug: "best-time-for-char-dham-yatra",
  group: "info",
  keyword: "Best Time for Char Dham Yatra",
  secondary: ["Char Dham Yatra Season", "Char Dham Opening and Closing Dates", "Best Month for Char Dham Yatra", "Char Dham Yatra in Monsoon"],
  label: "Best Time for Char Dham Yatra",
  metaTitle: "Best Time for Char Dham Yatra | Month-by-Month Guide",
  metaDescription:
    "Best time for the Char Dham Yatra: May–June and mid-September–October. Month-by-month weather, crowds, monsoon risks and how opening dates are set.",
  h1: "Best Time for Char Dham Yatra",
  intro: [
    "The Char Dham temples are open for about six months a year, from late April or May to around Diwali and November. Within that window, the month you choose decides the weather, the crowds and how reliable the roads will be.",
  ],
  image: { src: UK, alt: "Kedarnath temple below snow peaks in early season, with other Char Dham sites" },
  facts: [
    ["Season", "Late April / May – Nov"],
    ["Best months", "May–June, mid-Sep–Oct"],
    ["Avoid", "Peak monsoon, July–Aug"],
    ["Winter", "Temples closed"],
  ],
  sections: [
    {
      h2: "Quick Answer: When to Go",
      blocks: [
        {
          t: "p",
          text: "The best time for the Char Dham Yatra is **May to June** and **mid-September to October**. May–June is warm and busy; September–October is quieter, with clear mountain views after the monsoon and colder nights. **July and August** are the monsoon months, when landslides close roads for hours at a time. The temples are closed in winter, roughly from November to April.",
        },
      ],
    },
    {
      h2: "Month-by-Month Guide",
      blocks: [
        {
          t: "table",
          head: ["Month", "Weather", "Crowds", "Verdict"],
          rows: [
            ["Late April–May", "Pleasant days, cold nights; snow beside the Kedarnath path early in the season", "Very high in the opening weeks", "Good, if booked early"],
            ["June", "Warmest month; pre-monsoon showers later in the month", "High, especially in school holidays", "Good"],
            ["July–August", "Monsoon rain; landslides and road holds are common", "Low", "Only with spare days and flexible plans"],
            ["September", "Rain eases through the month; fresh greenery", "Moderate", "Good from mid-September"],
            ["October", "Clear skies, cold mornings and nights", "Moderate; busier near festivals", "Very good"],
            ["November", "Cold; temples close one by one", "Low", "Check closing dates before planning"],
          ],
        },
      ],
    },
    {
      h2: "How Opening and Closing Dates Are Set",
      blocks: [
        {
          t: "ul",
          items: [
            "**Yamunotri and Gangotri** open on **Akshaya Tritiya** (April or May).",
            "**Kedarnath's** opening date is announced on **Mahashivratri**, and **Badrinath's** on **Basant Panchami**; both usually open within a few days of Akshaya Tritiya.",
            "**Gangotri** closes around Diwali (on Govardhan Puja), **Kedarnath and Yamunotri** on **Bhai Dooj**, and **Badrinath** later in November, on a date announced on Vijayadashami.",
          ],
        },
        {
          t: "p",
          text: "In 2026, Yamunotri and Gangotri opened on 19 April, Kedarnath on 22 April and Badrinath on 23 April. The 2027 dates will be announced by the temple committees early in 2027; we update our planning once they are out.",
        },
      ],
    },
    {
      h2: "Travelling in the Monsoon",
      blocks: [
        {
          t: "p",
          text: "Monsoon travel is possible and the yatra is far less crowded, but plan for delays. Police and the district administration stop traffic at slide zones until the road is cleared, which can take hours or, after heavy rain, a day or more. Helicopter services to Kedarnath usually pause in the heaviest months.",
        },
        {
          t: "ul",
          items: [
            "Add two spare days to any itinerary; the [12-day plan](/char-dham-yatra-itinerary-12-days) already has some slack.",
            "Drive in the morning; rain tends to be heavier in the afternoon and night.",
            "Check the state's yatra helpline (1364) and the district updates before each leg.",
            "Choose a vehicle with good ground clearance, like the [Innova Crysta](/char-dham-yatra-innova-crysta-taxi).",
          ],
        },
      ],
    },
    {
      h2: "Crowds, Holidays and Booking Ahead",
      blocks: [
        {
          t: "p",
          text: "The opening weeks and the June school holidays are the busiest times: long queues at the temples, full hotels in Barkot, Guptkashi and Badrinath, and traffic on the roads into Sonprayag. If those are your dates, register for the yatra, book hotels and book your taxi several weeks ahead. Weekdays in September and October are noticeably calmer.",
        },
        REGISTRATION_NOTE,
      ],
    },
    {
      h2: "In Winter: Worship at the Winter Seats",
      blocks: [
        {
          t: "p",
          text: "When the high temples are snowbound, the deities are worshipped in lower villages: **Yamuna at Kharsali**, **Ganga at Mukhba**, **Kedarnath at the Omkareshwar temple in Ukhimath** and **Badrinath at the Narsingh temple in Joshimath (Jyotirmath)**. These winter seats can be visited by road, and the state has been promoting winter pilgrimages to them. Ask us for a winter route if you want to go.",
        },
        {
          t: "p",
          text: "For the main season, book a [Char Dham Yatra taxi](/char-dham-yatra-taxi-service), or plan your days with the [Char Dham travel guide](/char-dham-yatra-travel-guide).",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the best time to visit Char Dham?",
      answer: "May to June and mid-September to October. These months have the most reliable roads and weather; July and August bring monsoon landslides.",
    },
    {
      question: "When do the Char Dham temples open?",
      answer: "In late April or May. Yamunotri and Gangotri open on Akshaya Tritiya; Kedarnath and Badrinath open on dates announced on Mahashivratri and Basant Panchami. In 2026 they opened between 19 and 23 April.",
    },
    {
      question: "When do the Char Dham temples close?",
      answer: "Gangotri closes around Diwali, Kedarnath and Yamunotri on Bhai Dooj, and Badrinath in November on a date announced on Vijayadashami.",
    },
    {
      question: "Is it safe to do the Char Dham Yatra in the monsoon?",
      answer: "It can be done, but roads close often for landslides. Keep spare days, drive in the mornings, follow police and district advisories, and avoid travelling during heavy-rain warnings.",
    },
    {
      question: "Is October a good time for the Char Dham Yatra?",
      answer: "Yes, one of the best: clear skies, fewer crowds than May–June, and good mountain views. Nights are cold, so pack warm clothes.",
    },
  ],
  related: ["char-dham-yatra-travel-guide", "char-dham-yatra-itinerary-12-days", "kedarnath-yatra-taxi-service", "gangotri-yatra-taxi-service", "char-dham-yatra-taxi-service"],
  conclusion:
    "Go in May–June or mid-September–October for the best roads and weather; avoid peak monsoon unless you have spare days. The temples open around Akshaya Tritiya and close between Diwali and November, and in winter the deities are worshipped at their lower winter seats.",
}

export const travelGuide: CharDhamPage = {
  slug: "char-dham-yatra-travel-guide",
  group: "info",
  keyword: "Char Dham Yatra Travel Guide",
  secondary: ["Char Dham Yatra Registration Process", "Char Dham Yatra Tips", "Char Dham Packing List", "Char Dham Yatra Rules and Advisory"],
  label: "Char Dham Travel Guide",
  metaTitle: "Char Dham Yatra Travel Guide | Registration, Health & Tips",
  metaDescription:
    "Char Dham Yatra travel guide: how to register, health advice for high altitude, what to pack, money and network, emergency numbers and road tips.",
  h1: "Char Dham Yatra Travel Guide",
  intro: [
    "Everything you need to sort out before the Char Dham Yatra besides the vehicle: registration, health, packing, money, mobile network, food and emergency numbers. Written for pilgrims travelling by private car, but useful for everyone.",
  ],
  image: { src: DEHRADUN, alt: "Rishikesh and Dehradun, where most pilgrims finish their Char Dham preparations" },
  facts: [
    ["Registration", "Mandatory for every pilgrim"],
    ["Portal", "registrationandtouristcare.uk.gov.in"],
    ["Yatra helpline", "1364 / 0135-1364"],
    ["Emergency", "Police 112 · Ambulance 108"],
  ],
  sections: [
    {
      h2: "Quick Answer: What to Do Before the Yatra",
      blocks: [
        {
          t: "ol",
          items: [
            "**Register** every pilgrim with Uttarakhand Tourism.",
            "**Get a health check-up**, especially if you are older or have a heart, lung, blood-pressure or sugar condition.",
            "**Book transport and hotels**, and the Kedarnath helicopter if you want one.",
            "**Pack for cold and rain**, even in June.",
            "**Save the emergency numbers**: yatra helpline 1364 (0135-1364 from outside Uttarakhand), police 112, ambulance 108.",
          ],
        },
      ],
    },
    {
      h2: "Registration Step by Step",
      blocks: [
        {
          t: "ol",
          items: [
            "Go to **registrationandtouristcare.uk.gov.in** or the Tourist Care Uttarakhand app.",
            "Create an account with a mobile number, then add every member of the group with their ID details.",
            "Choose the Dhams and the dates you plan to visit each one.",
            "Download the registration letter with its QR code; keep it on the phone and on paper.",
            "Carry the same photo ID you used to register. Checks happen at points along the route, including before Kedarnath.",
          ],
        },
        {
          t: "p",
          text: "Offline counters open in Haridwar and Rishikesh during the season (in 2026 also at Vikasnagar), but they get crowded and may have daily limits, so register online if you can. Check the portal for any fee and for changes in each year's rules.",
        },
        REGISTRATION_NOTE,
      ],
    },
    {
      h2: "Health and High Altitude",
      blocks: [
        {
          t: "p",
          text: "Three of the four temples are above 3,200 m: Yamunotri at about 3,235 m, Gangotri about 3,415 m and Kedarnath about 3,580 m; Badrinath is about 3,130 m. The state health advisory asks older pilgrims and anyone with heart disease, asthma, high blood pressure or diabetes to get checked before travelling, and screening points run along the route.",
        },
        {
          t: "ul",
          items: [
            "Climb slowly and rest often, especially on the Kedarnath trek.",
            "Drink water through the day; avoid alcohol and smoking.",
            "Headache, breathlessness, nausea or dizziness at altitude are warning signs: stop, rest, and go down if they do not improve. Descending is the most reliable remedy.",
            "Carry your regular medicines, plus something for motion sickness, fever, pain and stomach upsets.",
          ],
        },
      ],
    },
    {
      h2: "What to Pack",
      blocks: [
        {
          t: "ul",
          items: [
            "Warm layers: thermal innerwear, a fleece or sweater and a windproof jacket. Mornings are cold at every Dham.",
            "Rain jacket or poncho and a cover for your daypack.",
            "Comfortable walking shoes with grip, and a spare pair of socks.",
            "A small daypack for the trek days, with water, snacks, a torch and medicines; main luggage stays in the car.",
            "Woollen cap, gloves, sunglasses and sunscreen.",
            "Copies of ID and the registration letter, a power bank and some cash.",
          ],
        },
      ],
    },
    {
      h2: "Money, Mobile Network and Food",
      blocks: [
        {
          t: "p",
          text: "Barkot, Uttarkashi, Guptkashi, Joshimath and the other larger towns have ATMs, but they can run out in peak season, so carry enough cash for two or three days. UPI works where there is signal. Mobile coverage is patchy on long stretches and near the treks; tell family your plan for the day and share the driver's number.",
        },
        {
          t: "p",
          text: "Food on the route is simple and vegetarian: dal, rice, rotis, sabzi, parathas and tea at dhabas and hotels. Haridwar and Rishikesh are largely vegetarian and alcohol-free. Drink bottled or filtered water.",
        },
      ],
    },
    {
      h2: "On the Road",
      blocks: [
        {
          t: "ul",
          items: [
            "Start early each day; hill driving after dark is avoided wherever the plan allows.",
            "If police stop traffic for a landslide, wait. Do not ask the driver to take risks to save time.",
            "Respect queues and the temple rules; photography is not allowed inside the sanctums.",
            "Carry your rubbish back; the Dhams are in fragile mountain environments.",
          ],
        },
        KEDARNATH_NOTE,
        {
          t: "p",
          text: "Plan the route with the [Char Dham route map](/char-dham-yatra-route-map), choose your dates with [best time for Char Dham Yatra](/best-time-for-char-dham-yatra), and book a [Char Dham Yatra by private car](/char-dham-yatra-taxi-service) with Go India Cab.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is registration compulsory for the Char Dham Yatra?",
      answer: "Yes, for every pilgrim. Register online at registrationandtouristcare.uk.gov.in or on the Tourist Care Uttarakhand app, or at the offline counters in Haridwar and Rishikesh during the season.",
    },
    {
      question: "What documents do we need for the Char Dham Yatra?",
      answer: "The yatra registration letter (with QR code) for each pilgrim and the photo ID used to register. Carry paper copies as well as phone copies.",
    },
    {
      question: "What is the Char Dham Yatra helpline number?",
      answer: "1364 within Uttarakhand, or 0135-1364 from other states. For emergencies, dial 112 (police) or 108 (ambulance).",
    },
    {
      question: "Is there mobile network on the Char Dham route?",
      answer: "In the towns, mostly yes; on long stretches between them and on parts of the treks, coverage is patchy. Share your day's plan with family before leaving each morning.",
    },
    {
      question: "Do we need a health certificate for the Char Dham Yatra?",
      answer: "The state advises older pilgrims and anyone with heart disease, asthma, high blood pressure or diabetes to get a medical check-up before travelling, and health screening is done along the route. Check the current year's advisory when you register.",
    },
  ],
  related: ["best-time-for-char-dham-yatra", "char-dham-yatra-route-map", "kedarnath-yatra-taxi-service", "yamunotri-yatra-taxi-service", "char-dham-yatra-taxi-service"],
  conclusion:
    "Before the Char Dham Yatra: register every pilgrim, get a health check, pack for cold and rain, carry cash and save the helpline numbers. Take the altitude seriously, start each day early, and leave the driving to a private taxi so you can focus on the darshan.",
}

export const taxiFare: CharDhamPage = {
  slug: "char-dham-yatra-taxi-fare",
  group: "info",
  keyword: "Char Dham Yatra Taxi Fare",
  secondary: ["Char Dham Taxi Price", "Char Dham Taxi Package Cost", "Char Dham Taxi Rate per Km", "Do Dham Taxi Fare"],
  label: "Char Dham Taxi Fare",
  metaTitle: "Char Dham Yatra Taxi Fare | Per-Km Rates & Trip Estimates",
  metaDescription:
    "Char Dham Yatra taxi fare: sedan ₹{{r:11}}/km, Ertiga ₹{{r:14}}/km, Crysta ₹{{r:16}}/km, Tempo Traveller from ₹{{r:24}}/km. Estimates from Delhi, Haridwar, Rishikesh and Dehradun.",
  h1: "Char Dham Yatra Taxi Fare",
  intro: [
    "What will the Char Dham Yatra cost by taxi? This page sets out Go India Cab's per-km rates, worked estimates for the common trips, and exactly what is and is not included, so you can budget before you ask for a quote.",
  ],
  image: { src: SEDAN_IMG, alt: "White sedan taxi, the lowest-fare option for the Char Dham Yatra" },
  facts: [
    ["Sedan", "₹{{r:11}}/km"],
    ["Ertiga / Carens", "₹{{r:14}}/km"],
    ["Innova Crysta", "₹{{r:16}}/km"],
    ["Tempo Traveller", "₹{{r:24}}–₹{{r:30}}/km"],
  ],
  pickup: "Delhi",
  trip: "Char Dham (all four Dhams)",
  sections: [
    {
      h2: "Quick Answer: Char Dham Taxi Fare",
      blocks: [
        {
          t: "p",
          text: `Char Dham taxis are charged **per km**: **₹{{r:11}} (sedan), ₹{{r:14}} (Ertiga/Carens), ₹{{r:16}} (Innova Crysta)** and **₹{{r:24}}–₹{{r:30}} (Tempo Traveller, 9–20 seats)**. For the full circuit from Delhi, about 1,800–2,100 km, the km charge is roughly **${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.sedan)}** in a sedan and **${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.crysta)}** in an Innova Crysta. Driver allowance, tolls, parking, Uttarakhand state tax for an outside-state taxi and GST are added separately in the quote.`,
        },
      ],
    },
    { h2: "Per-Km Rate Card", blocks: [rateCard()] },
    {
      h2: "Full Char Dham Circuit: Estimates by Starting City",
      blocks: [
        { t: "h3", text: "From Delhi (≈1,800–2,100 km)" },
        estimateTable("delhiCircuit"),
        { t: "h3", text: "From Haridwar (≈1,350–1,600 km)" },
        estimateTable("haridwarCircuit"),
        { t: "h3", text: "From Rishikesh or Dehradun (≈1,300–1,550 km)" },
        estimateTable("rishikeshCircuit"),
      ],
    },
    {
      h2: "Do Dham and Single-Dham Fares from Delhi",
      blocks: [
        {
          t: "table",
          head: ["Trip (round trip from Delhi)", "Approx. km", "Sedan ₹{{r:11}}/km", "Innova Crysta ₹{{r:16}}/km"],
          rows: [
            ["Do Dham: Kedarnath + Badrinath", "1,200–1,300", fareRange(KM.delhiDoDham[0], KM.delhiDoDham[1], RATE.sedan, "kedarnath+badrinath"), fareRange(KM.delhiDoDham[0], KM.delhiDoDham[1], RATE.crysta, "kedarnath+badrinath")],
            ["[Kedarnath](/delhi-to-kedarnath-taxi)", "900–1,000", fareRange(KM.delhiKedarnath[0], KM.delhiKedarnath[1], RATE.sedan, "kedarnath"), fareRange(KM.delhiKedarnath[0], KM.delhiKedarnath[1], RATE.crysta, "kedarnath")],
            ["[Badrinath](/delhi-to-badrinath-taxi)", "1,050–1,100", fareRange(KM.delhiBadrinath[0], KM.delhiBadrinath[1], RATE.sedan, "badrinath"), fareRange(KM.delhiBadrinath[0], KM.delhiBadrinath[1], RATE.crysta, "badrinath")],
            ["[Gangotri](/delhi-to-gangotri-taxi)", "1,000–1,050", fareRange(KM.delhiGangotri[0], KM.delhiGangotri[1], RATE.sedan, "gangotri"), fareRange(KM.delhiGangotri[0], KM.delhiGangotri[1], RATE.crysta, "gangotri")],
            ["[Yamunotri](/delhi-to-yamunotri-taxi)", "850–900", fareRange(KM.delhiYamunotri[0], KM.delhiYamunotri[1], RATE.sedan, "yamunotri"), fareRange(KM.delhiYamunotri[0], KM.delhiYamunotri[1], RATE.crysta, "yamunotri")],
          ],
          caption: "Round trips with the car staying with you. Km charges only, rounded to ₹100; extras as listed below.",
        },
        {
          t: "p",
          text: `For one-way drops, our older route pages list starting fares: [Delhi to Kedarnath](${OLD_CAB.kedarnath}) from ${DELHI_DROP_FARE.kedarnath}, [Delhi to Badrinath](${OLD_CAB.badrinath}) from ${DELHI_DROP_FARE.badrinath}, [Delhi to Gangotri](${OLD_CAB.gangotri}) from ${DELHI_DROP_FARE.gangotri} and [Delhi to Yamunotri](${OLD_CAB.yamunotri}) from ${DELHI_DROP_FARE.yamunotri}.`,
        },
      ],
    },
    {
      h2: "What Is Included and What Is Extra",
      blocks: [
        {
          t: "table",
          head: ["Included in the per-km rate", "Charged separately"],
          rows: [
            ["The vehicle with fuel, for the km driven", `Driver allowance (Tempo Traveller ${TEMPO_DRIVER_ALLOWANCE}; car allowance in the quote)`],
            ["A driver for the whole booking", "Toll tax and parking"],
            ["The car waiting during treks and darshan", "Uttarakhand state tax / permit for an outside-state taxi"],
            ["Pickup and drop at your address", "GST"],
            ["", "Your hotels, meals, ponies, palkis and helicopter tickets"],
          ],
        },
        {
          t: "p",
          text: "Your bill follows the actual km driven from pickup to drop, so side trips such as Mana village, Harsil or Chopta add their km at the same rate. The written quote shows every item before you confirm. Cancellation terms are in our [Terms & Conditions](/terms-conditions).",
        },
      ],
    },
    {
      h2: "How to Keep the Cost Down",
      blocks: [
        {
          t: "ul",
          items: [
            "**Start nearer the hills:** beginning in Haridwar, Rishikesh or Dehradun saves about 450 km of driving.",
            "**Match the vehicle to the group:** four people in a sedan, six in an Ertiga; a Tempo Traveller for nine or more is the cheapest per head.",
            "**Do the Dhams in order:** the traditional loop has the least backtracking.",
            `**Compare per person:** a 12 seater Tempo Traveller on the Delhi circuit works out to roughly ₹{{pp:46800:5500:12}}–₹{{pp:54600:5500:12}} per person including driver allowance; see the [Tempo Traveller page](/char-dham-yatra-tempo-traveller).`,
          ],
        },
        {
          t: "p",
          text: "Ready to get an exact figure? Send your dates and group size from the [Char Dham Yatra taxi service](/char-dham-yatra-taxi-service) page or the enquiry form here.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How much does Char Dham Yatra taxi booking cost?",
      answer: "From Delhi, about ₹{{k:19800}}–₹{{k:23100}} in a sedan, ₹{{k:25200}}–₹{{k:29400}} in an Ertiga and ₹{{k:28800}}–₹{{k:33600}} in an Innova Crysta in km charges for 1,800–2,100 km. Driver allowance, tolls, parking, Uttarakhand state tax and GST are extra.",
    },
    {
      question: "What is the per-km rate for a Char Dham taxi?",
      answer: "₹{{r:11}}/km for a sedan, ₹{{r:14}}/km for an Ertiga or Carens, ₹{{r:16}}/km for an Innova Crysta, and ₹{{r:24}}, ₹{{r:26}}, ₹{{r:28}} or ₹{{r:30}}/km for a 9, 12, 16 or 20 seater Tempo Traveller.",
    },
    {
      question: "Is the toll and parking included in the Char Dham taxi fare?",
      answer: "No. Tolls, parking, Uttarakhand state tax for an outside-state taxi, driver allowance and GST are listed separately in the quote.",
    },
    {
      question: "How much does a Do Dham taxi from Delhi cost?",
      answer: "Kedarnath and Badrinath from Delhi is about 1,200–1,300 km: roughly ₹{{k:13200@kedarnath+badrinath}}–₹{{k:14300@kedarnath+badrinath}} in a sedan or ₹{{k:19200@kedarnath+badrinath}}–₹{{k:20800@kedarnath+badrinath}} in an Innova Crysta in km charges, plus extras.",
    },
    {
      question: "Do we pay for the days the car waits during the Kedarnath trek?",
      answer: "The car's waiting time is part of the booking; you pay per km driven plus the daily driver allowance for each day of the trip, as shown in the quote.",
    },
  ],
  related: ["char-dham-yatra-taxi-service", "char-dham-yatra-distance-guide", "char-dham-yatra-tempo-traveller", "char-dham-yatra-sedan-taxi", "delhi-to-char-dham-yatra-taxi"],
  conclusion:
    "Char Dham taxi fares are per km: ₹{{r:11}} for a sedan, ₹{{r:14}} for an Ertiga, ₹{{r:16}} for an Innova Crysta and ₹{{r:24}}–₹{{r:30}} for a Tempo Traveller. The full circuit from Delhi is about 1,800–2,100 km; starting nearer the hills saves about 450 km. Driver allowance, tolls, parking, state tax and GST are listed separately in every written quote.",
}

export const infoPagesB: CharDhamPage[] = [itinerary15, bestTime, travelGuide, taxiFare]
