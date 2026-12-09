import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enMY: InternationalPage = {
  locale: "en-MY",
  code: "my",
  country: "Malaysia",
  short: "Malaysia",
  flag: "🇲🇾",
  lang: "en",
  inlineLinks: true,
  related: ["en-SG", "id-ID", "th-TH", "en-AU"],
  h1: "Private Car with Driver in India for Malaysian Travellers",
  h1Tagline: "Delhi, Agra, Jaipur & Ajmer",
  metaTitle: "Private Car with Driver in India from Malaysia | Go India Cab",
  metaDescription:
    "Malaysians visiting India: book a private car with driver from Delhi Airport for the Golden Triangle, Ajmer Sharif and the Himalayas. Fixed INR fares, sedan from ₹11/km.",
  metaDescriptionShort: "Golden Triangle and Ajmer by private car for Malaysian visitors",
  primaryKeyword: "private car with driver India",
  secondaryKeywords: ["India private driver", "Delhi airport transfer", "Delhi to Agra private car", "Golden Triangle private driver"],
  intro:
    "Flying in from Kuala Lumpur or Penang? Book a private car and driver from Delhi Airport for Agra, Jaipur, Ajmer and the hills, with the fare agreed before you travel. Check prices in the search box above or message us on [WhatsApp](" + WA + ").",
  ui: { hub: "International Travellers" },
  sections: [
    {
      kind: "intro",
      heading: "Travelling around North India from Malaysia",
      blocks: [
        p("Malaysia is one of India's largest sources of visitors, and most Malaysian travellers we meet are on one of three kinds of trip: a first visit to the **Golden Triangle** of Delhi, Agra and Jaipur, a family trip that includes **Ajmer Sharif** and the Mughal monuments, or a cooler-weather escape to **Shimla, Manali or Kashmir**. All three start the same way: a long drive out of Delhi on busy highways, which is exactly where a private car with a driver makes the trip calmer."),
        p("**Go India Cab** is a Delhi-based taxi company. We provide a car, a professional driver and a written fare. We do not sell flights or hotels, and we do not invent package extras: you choose the route and the stops, and we drive you. That makes us a good fit for Malaysians who like to plan their own itinerary but do not want to drive on Indian roads themselves."),
        p("India is 2 hours 30 minutes behind Malaysia (IST is UTC+5:30, Malaysian time is UTC+8). If your flight lands late at night, a pre-booked airport pickup means you do not have to negotiate with taxi touts after a five-hour flight."),
      ],
    },
    {
      kind: "why",
      heading: "Why Malaysian families book a private car instead of trains or buses",
      blocks: [
        ul(
          "**One vehicle for the whole group** – a family of six with luggage fits in an Innova Crysta or Ertiga, so nobody is split across taxis.",
          "**Prayer and meal stops on your schedule** – ask the driver to stop for Zuhr or Asr, or at restaurants where you are comfortable eating.",
          "**Fixed fare in Indian rupees** – tolls, parking and driver allowance are listed line by line before you confirm.",
          "**Door-to-door** – from the airport to your hotel, from the hotel to the monument gate, with your bags locked in the car.",
          "**Flexible days** – stay an extra hour at the Taj Mahal or add Fatehpur Sikri without rebooking anything.",
          "**24x7 phone and WhatsApp support** in English from our Delhi team."
        ),
        p("Trains in India are excellent for long distances, but reaching the station, carrying luggage on platforms and booking tickets as a foreign visitor takes time. For trips of 200–300 km, such as Delhi to Agra or Agra to Jaipur, a car is usually faster door to door."),
      ],
    },
    {
      kind: "airport",
      heading: "Delhi Airport pickup for flights from Kuala Lumpur",
      blocks: [
        p("Most international flights to Delhi arrive at **Terminal 3 of Indira Gandhi International Airport (IGI)**. Share your flight number when you book. The driver tracks the arrival time, so a delay does not mean a missed pickup, and meets you at the arrivals pickup area outside the terminal."),
        h3("What to expect after landing"),
        ol(
          "Clear immigration and collect your bags. With an e-Visa, keep a printout or the confirmation on your phone.",
          "Withdraw a small amount of Indian rupees at an airport ATM or exchange counter for tips and snacks.",
          "Call or WhatsApp the driver's number sent to you before the trip; he will guide you to the car.",
          "Central Delhi hotels are 15–20 km away, usually 30 to 60 minutes depending on traffic."
        ),
        p("Going straight to Agra after landing? Read about the [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi), which skips central Delhi and joins the Yamuna Expressway directly."),
      ],
    },
    {
      kind: "city",
      heading: "Popular destinations for Malaysian visitors",
      blocks: [
        h3("Delhi"),
        p("Spend at least one day in Delhi. Jama Masjid, Humayun's Tomb, the Red Fort area and Hazrat Nizamuddin Dargah are the highlights for many Malaysian Muslims; India Gate, Qutub Minar and Lotus Temple suit everyone. A local package of 8 hours and 80 km covers a full sightseeing day. See [cab service in Delhi](/cab-service-in-delhi) for city packages."),
        h3("Agra"),
        p("The Taj Mahal is about 230 km from Delhi by the Yamuna Expressway. It is **closed to visitors on Fridays**, which matters if you plan to pray Jumu'ah in Delhi and travel to Agra on Thursday or Saturday instead. Foreign tourists pay ₹1,100 entry plus ₹200 for the main mausoleum. Our [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide) has a full timetable."),
        h3("Fatehpur Sikri"),
        p("About 40 km from Agra on the road to Jaipur, the abandoned Mughal capital includes the Jama Masjid and the shrine of Sheikh Salim Chishti. It fits easily into an Agra–Jaipur drive."),
        h3("Jaipur and Rajasthan"),
        p("Amber Fort, Hawa Mahal and the bazaars of the Pink City make Jaipur the third point of the Golden Triangle. From Jaipur many Malaysian families continue to [Ajmer](/delhi-to-ajmer-cab-service), about 135 km further, for the Dargah of Khwaja Moinuddin Chishti, and to the lake town of Pushkar next door."),
        h3("Shimla, Manali and the hills"),
        p("From March to June, Malaysians often head to the mountains for cool weather and snow views. [Shimla](/delhi-to-shimla-cab-service) is about 350 km and [Manali](/delhi-to-manali-cab-service) about 540 km from Delhi; both need a full day's drive, so plan an overnight stop or an early start."),
        h3("Rishikesh and Haridwar"),
        p("For yoga, the Ganga Aarti and a short break from the cities, [Rishikesh](/delhi-to-rishikesh-cab) is about 240 km from Delhi."),
      ],
    },
    {
      kind: "outstation",
      heading: "Suggested routes and driving times",
      blocks: [
        table(
          ["Route", "Approx. distance", "Driving time", "Good to know"],
          [
            ["Delhi → Agra", "230 km", "3.5–4.5 hrs", "Yamuna Expressway; Taj closed Fridays"],
            ["Agra → Jaipur (via Fatehpur Sikri)", "240 km", "5–6 hrs", "Stop at Fatehpur Sikri on the way"],
            ["Jaipur → Ajmer", "135 km", "2.5–3 hrs", "Dargah is busy on Thursdays and during Urs"],
            ["Jaipur → Delhi", "280 km", "5–6 hrs", "Return to Delhi or drive to the airport"],
            ["Delhi → Shimla", "350 km", "7–9 hrs", "Hill roads after Kalka"],
          ],
          "Distances are approximate and depend on your exact pickup and drop points."
        ),
        p("A classic plan for Malaysian visitors is **5 days**: Delhi (day 1), Agra (day 2), Fatehpur Sikri and Jaipur (day 3), Ajmer and Pushkar (day 4), back to Delhi (day 5). Tell us your dates and we quote the whole loop as one round trip, which is cheaper than separate one-way bookings."),
      ],
    },
    {
      kind: "other",
      heading: "A five-day Golden Triangle and Ajmer plan, day by day",
      blocks: [
        h3("Day 1 – Arrive in Delhi"),
        p("Pickup at Terminal 3, check in, rest. If you land early, an afternoon at Humayun's Tomb and an evening visit to Hazrat Nizamuddin Dargah for the qawwali (usually Thursday evenings) is a gentle start without long drives."),
        h3("Day 2 – Delhi to Agra"),
        p("Leave around 6 AM to reach the Taj Mahal before the midday heat and crowds. After lunch, visit Agra Fort and, if time allows, Mehtab Bagh across the river for a sunset view of the Taj. Overnight in Agra."),
        h3("Day 3 – Agra to Jaipur via Fatehpur Sikri"),
        p("Start after breakfast, spend about two hours at Fatehpur Sikri, and continue to Jaipur by evening. The Chand Baori stepwell at Abhaneri is a short detour if you are interested in architecture."),
        h3("Day 4 – Jaipur, Ajmer and Pushkar"),
        p("Either spend the day in Jaipur (Amber Fort, City Palace, Hawa Mahal) and drive to Ajmer early next morning, or leave early for Ajmer and return to Jaipur at night. Ajmer's dargah lanes are crowded and narrow; the driver drops you as close as traffic allows and waits at a nearby parking area."),
        h3("Day 5 – Back to Delhi"),
        p("The drive from Jaipur or Ajmer to Delhi takes most of the day. If your flight to Kuala Lumpur leaves at night, ask for a direct drop at the airport so you do not lose time in city traffic."),
      ],
    },
    {
      kind: "other",
      heading: "Muslim-friendly travel tips in Delhi, Agra and Rajasthan",
      blocks: [
        p("North India has a long Muslim heritage, and many of its best-known monuments were built by the Mughals. Food is easy to find, but it helps to know a few local habits."),
        ul(
          "**Food:** Old Delhi around Jama Masjid and Nizamuddin is famous for Mughlai food. On highways, ask the driver for a Muslim-run dhaba or choose vegetarian restaurants, which are common everywhere.",
          "**Prayer times:** the Fajr time in Delhi in winter is around 5:30 AM, so an early Taj Mahal visit can follow morning prayer comfortably.",
          "**Friday:** the Taj Mahal is closed to visitors, but Delhi's Jama Masjid welcomes worshippers for Jumu'ah; plan Delhi sightseeing for Friday.",
          "**Dress at monuments:** modest clothing is normal at all religious sites; women may be asked to cover their heads at dargahs."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Safety and comfort on Indian roads",
      blocks: [
        p("Highways such as the Yamuna Expressway and NH-48 are wide and well surfaced, but city traffic is dense and driving styles are very different from Malaysia. Our drivers drive these routes every week. Seat belts are fitted in front and rear seats, and you can ask the driver to slow down or take a break at any time. On long trips, the driver takes rest stops roughly every two to three hours."),
        p("If anything about the car or the trip is not right, call our 24x7 support number on your confirmation. We would rather fix a problem on the road than hear about it after you get home."),
      ],
    },
    {
      kind: "other",
      heading: "Choosing the right car",
      blocks: [
        ul(
          "**Sedan (Dzire, Etios)** – 2 to 3 adults with 2 large suitcases. Lowest cost per km.",
          "**Ertiga or Carens** – up to 6 people, or 4 with more luggage. A popular choice for Malaysian families.",
          "**Innova Crysta** – the most comfortable option for long drives and older parents; see [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller** – 9 to 26 seats for tour groups, company trips and extended families; see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Malaysian families often travel with more luggage on the way home after shopping in Delhi and Jaipur. If in doubt, choose one size larger for the return leg."),
      ],
    },
    {
      kind: "other",
      heading: "Prices, inclusions and payment",
      blocks: [
        p("All fares are in **Indian rupees (₹)**. The ringgit amount depends on your bank's exchange rate on the day you pay. These are our published rates:"),
        localRates(EN_RATES),
        outstationRates(EN_RATES),
        p("**Included:** the car, fuel, the driver and the kilometres in your quote. **Shown separately:** tolls, parking, state entry tax, night charges, driver allowance on multi-day trips and GST, unless your quote says otherwise. See the [Delhi to Agra toll charges](/delhi-to-agra-toll-charges) page for a worked example."),
        p("You can pay a small advance on the booking page and the balance to the driver as agreed in your confirmation. The booking page shows which payment options are available; if your Malaysian card is declined, message us on [WhatsApp](" + WA + ") and we will help."),
      ],
    },
    {
      kind: "other",
      heading: "Practical tips for Malaysians in India",
      blocks: [
        ul(
          "**Visa:** most Malaysian passport holders apply for an Indian e-Visa online. Use only the official portal, indianvisaonline.gov.in, and check the current rules before you fly.",
          "**Weather:** October to March is the most comfortable season for Delhi, Agra and Jaipur. April to June is very hot on the plains, which is when the hills are at their best.",
          "**Ramadan:** daytime driving is no problem, but tell the driver if you want to stop for iftar at sunset so he can plan the route.",
          "**SIM card:** an Indian SIM needs your passport and visa; buying one at an official store in Delhi is easier than at the airport late at night.",
          "**Shoes and dress:** mosques, dargahs and temples ask you to remove shoes and cover your head or shoulders; carry socks for hot marble floors."
        ),
      ],
    },
    {
      kind: "other",
      heading: "How to book a private car and driver",
      blocks: [
        ol(
          "Enter your pickup (Delhi Airport or hotel), destination and travel date in the search box at the top of this page.",
          "Choose the vehicle and review the fare breakup.",
          "Confirm with the advance payment, or send your itinerary on WhatsApp for a multi-day quote.",
          "Receive the driver's name, phone number and car number before the trip."
        ),
        p("More details about Go India Cab are on the [international travellers page](/international-cab-service). Travelling with friends from Singapore or Indonesia? See our [Singapore page](/en-SG/private-car-with-driver-delhi-india) or the [Indonesian page](/id-ID/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Book your private car in India",
      blocks: [
        p("Send us your dates and the places you want to see. We reply with a written fare in rupees, the vehicle and the pickup plan, so your trip from Malaysia starts with one less thing to worry about."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a private car with driver cost in India for Malaysian tourists?", answer: "Outstation trips start at ₹11 per km for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta. A full day in Delhi (8 hours, 80 km) starts at ₹2,000 for a sedan. Tolls, parking and state tax are shown separately." },
    { question: "Can I pay in ringgit?", answer: "Fares are charged in Indian rupees. If you pay by card, your bank converts the amount to ringgit at its own rate." },
    { question: "Do you pick up from Delhi Airport Terminal 3?", answer: "Yes. Most international flights, including those from Kuala Lumpur, arrive at Terminal 3. Share your flight number and the driver tracks the arrival." },
    { question: "Can the driver stop for prayers during long drives?", answer: "Yes. Tell the driver when you want to stop for prayers or meals and he will plan the stops along the route." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No. The Taj Mahal is closed to visitors every Friday, so plan your Agra day on another day of the week." },
    { question: "How far is Ajmer from Jaipur?", answer: "About 135 km, usually 2.5 to 3 hours by car. Many visitors combine Ajmer with Pushkar on the same day." },
    { question: "Which car is best for a Malaysian family of six?", answer: "An Innova Crysta or an Ertiga seats six. For long drives with older parents and lots of luggage, the Innova Crysta is more comfortable." },
    { question: "Do I need an Indian visa as a Malaysian citizen?", answer: "Yes, a visa is required. Most Malaysian travellers apply for the e-Visa on the official portal, indianvisaonline.gov.in. Check the latest rules before booking flights." },
    { question: "What is the time difference between Malaysia and India?", answer: "India is 2 hours 30 minutes behind Malaysia." },
  ],
}
