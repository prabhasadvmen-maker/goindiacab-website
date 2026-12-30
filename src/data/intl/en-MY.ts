import type { InternationalPage } from "@/src/data/internationalPages"
import { fleetTable } from "./fleet"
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
  h1: "India Taxi Service 2027",
  h1Tagline: "for Visitors from Malaysia",
  h1Stacked: true,
  metaTitle: "India Taxi Service 2027 for Malaysians: Car with Driver",
  metaDescription: "India taxi service 2027 for Malaysians: private car with driver from Delhi Airport to Agra, Jaipur, Ajmer and Manali. Car list and day rates in ringgit.",
  metaDescriptionShort: "Golden Triangle and Ajmer by private car for Malaysian visitors",
  primaryKeyword: "private car with driver India",
  secondaryKeywords: ["India private driver", "India tour package from Malaysia", "trip to India", "Delhi airport", "Golden Triangle India", "Taj Mahal Agra", "Manali India", "Varanasi India"],
  intro:
    "Need a **private car with driver in India** after your flight from Kuala Lumpur or Penang? Book one from Delhi Airport for Agra, Jaipur, Ajmer and the hills, with the fare agreed before you travel. Check prices in the search box above or message us on [WhatsApp](" + WA + ").",
  ui: { hub: "International Travellers" },
  sections: [
    {
      kind: "intro",
      heading: "Travelling around North India from Malaysia",
      blocks: [
        p("Malaysia is one of India's largest sources of visitors, and most Malaysian travellers we meet are on one of three kinds of trip: a first visit to the **Golden Triangle** of Delhi, Agra and Jaipur, a family trip that includes **Ajmer Sharif** and the Mughal monuments, or a cooler-weather escape to **Shimla and Manali**. All three start the same way: a long drive out of Delhi on busy highways, which is exactly where a private car with a driver makes the trip calmer."),
        p("**Go India Cab** is a Delhi-based taxi company. We provide a car, a professional driver and a written fare. We do not sell flights or hotels, and we do not invent package extras: you choose the route and the stops, and we drive you. That makes us a good fit for Malaysians who like to plan their own itinerary but do not want to drive on Indian roads themselves."),
        p("India is 2 hours 30 minutes behind Malaysia (IST is UTC+5:30, Malaysian time is UTC+8). If your flight lands late at night, a pre-booked airport pickup means you do not have to negotiate with taxi touts after a flight of almost six hours. Our [Delhi trip guide for Malaysians](/en-my/delhi-trip-from-malaysia) covers the flight, the airport and the first two days."),
      ],
    },
    {
      kind: "other",
      heading: "India cab service price list 2027 in ringgit",
      blocks: [
        p("We run a **cab service from Delhi**: airport pickup, city days and long routes with one driver. This is what each vehicle costs."),
        fleetTable("my", [5, 7], "2027 rates per car with 250 km a day and ₹500 a day for the driver. RM1 is about ₹22.40. Tolls, parking, state tax and GST are extra."),
        p("A family of four with four large bags is happier in an Innova Crysta than in a sedan. The difference is about RM56 a day for the whole car."),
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
          "Call or WhatsApp the driver's number sent to you before the trip, and you are guided to the car.",
          "Central Delhi hotels are 15–20 km away, usually 30 to 60 minutes depending on traffic."
        ),
        p("Going straight to Agra after landing? Read about the [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi), which skips central Delhi and joins the Yamuna Expressway directly."),
      ],
    },
    {
      kind: "city",
      heading: "Popular destinations for an India trip from Malaysia",
      blocks: [
        h3("Delhi"),
        p("Spend at least one day in Delhi. Jama Masjid, Humayun's Tomb, the Red Fort area and Hazrat Nizamuddin Dargah are the highlights for many Malaysian Muslims; India Gate, Qutub Minar and Lotus Temple suit everyone. A local package of 8 hours and 80 km covers a full sightseeing day. See [cab service in Delhi](/cab-service-in-delhi) for city packages, or plan two days with our [Delhi trip from Malaysia](/en-my/delhi-trip-from-malaysia) guide."),
        h3("Agra"),
        p("The Taj Mahal is about 230 km from Delhi by the Yamuna Expressway. It is **closed to visitors on Fridays**, which matters if you plan to pray Jumu'ah in Delhi and travel to Agra on Thursday or Saturday instead. Foreign tourists pay ₹1,100 entry plus ₹200 for the main mausoleum. Our [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide) has a full timetable, and the [Taj Mahal tour from Malaysia](/en-my/taj-mahal-tour-from-malaysia) page shows tickets and car prices in ringgit."),
        h3("Fatehpur Sikri"),
        p("About 40 km from Agra on the road to Jaipur, the abandoned Mughal capital includes the Jama Masjid and the shrine of Sheikh Salim Chishti. It fits easily into an Agra–Jaipur drive."),
        h3("Jaipur and Rajasthan"),
        p("Amber Fort, Hawa Mahal and the bazaars of the Pink City make Jaipur the third point of the Golden Triangle. From Jaipur many Malaysian families continue to [Ajmer](/delhi-to-ajmer-cab-service), about 135 km further, for the Dargah of Khwaja Moinuddin Chishti, and to the lake town of Pushkar next door."),
        h3("Shimla, Manali and the hills"),
        p("From April to mid-June, Malaysians often head to the mountains for cool weather and views of the white peaks. [Shimla](/delhi-to-shimla-cab) is about 350 km and [Manali](/delhi-to-manali-cab) about 540 km from Delhi; both need a full day's drive, so plan an overnight stop or an early start. In winter and in the monsoon, read the safety notice in our [Manali and Shimla guide](/en-my/manali-shimla-tour-from-malaysia) first."),
        h3("Varanasi and Ayodhya"),
        p("Hindu families from Malaysia often come for **Kasi** and the new Ram Mandir. Varanasi is about 809 km from Delhi and Ayodhya about 680 km, so give the trip at least a week. Our [Varanasi and Ayodhya yatra guide](/en-my/varanasi-ayodhya-tour-from-malaysia) explains rites, darshan and routes."),
        h3("Rishikesh and Haridwar"),
        p("For yoga, the Ganga Aarti and a short break from the cities, [Rishikesh](/delhi-to-rishikesh-cab) is about 240 km from Delhi."),
      ],
    },
    {
      kind: "outstation",
      heading: "North India routes and driving times",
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
        p("A classic plan for Malaysian visitors is **5 days**: Delhi (day 1), Agra (day 2), Fatehpur Sikri and Jaipur (day 3), Ajmer and Pushkar (day 4), back to Delhi (day 5). Tell us your dates and we quote the whole loop as one round trip, which is cheaper than separate one-way bookings. Other lengths are compared in the [Golden Triangle tour from Malaysia](/en-my/golden-triangle-tour-from-malaysia)."),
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
      heading: "Which car with driver should you choose?",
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
      heading: "Car with driver prices, inclusions and payment",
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
          "**Visa:** most Malaysian passport holders apply for an Indian e-Visa online. The 30-day tourist visa is free for Malaysians until 31 December 2026. Use only the official portal, indianvisaonline.gov.in, and read our [India visa guide for Malaysians](/en-my/india-visa-for-malaysians) for the current rules.",
          "**Weather:** October to March is the most comfortable season for Delhi, Agra and Jaipur. April to June is very hot on the plains, which is when the hills are at their best.",
          "**Ramadan:** daytime driving is no problem, but tell the driver if you want to stop for iftar at sunset, so the route can be planned around it.",
          "**SIM card:** an Indian SIM needs your passport and visa; buying one at an official store in Delhi is easier than at the airport late at night.",
          "**Shoes and dress:** mosques, dargahs and temples ask you to remove shoes and cover your head or shoulders; carry socks for hot marble floors."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Trip to India from Malaysia: which plan fits your days?",
      blocks: [
        p("The best **trip to India** is not the longest one. It is the one that matches your leave, your group and the season. Start with the number of full days you have on the ground, without the two flight days."),
        table(
          ["Full days", "Plan", "Sedan, whole car", "Guide"],
          [
            ["2", "Delhi city with one evening market", "₹4,000 (RM179)", "[Delhi](/en-my/delhi-trip-from-malaysia)"],
            ["3", "Delhi and a day in Agra", "₹10,048 (RM449)", "[Taj Mahal](/en-my/taj-mahal-tour-from-malaysia)"],
            ["5", "Delhi, Agra, Jaipur", "₹16,250 (RM725)", "[Golden Triangle](/en-my/golden-triangle-tour-from-malaysia)"],
            ["6", "Ayodhya, Varanasi, Prayagraj", "about ₹22,800 (RM1,018)", "[Yatra](/en-my/varanasi-ayodhya-tour-from-malaysia)"],
            ["7", "Shimla and Manali", "₹22,750 (RM1,016)", "[Hills](/en-my/manali-shimla-tour-from-malaysia)"],
          ],
          "Two and three days: city packages of ₹2,000 per day plus the published same-day Agra return of ₹6,048. Longer trips: 250 km per day or the real distance at ₹11 per km plus ₹500 driver allowance per day. Tolls, parking, state tax and GST are extra. RM1 = ₹22.40, end of December 2026."
        ),
        p("Two short trips do not always make one good long trip. A week with one theme, such as forts, temples or mountains, stays in the memory much better than a week with a new hotel every night."),
      ],
    },
    {
      kind: "other",
      heading: "India tour package from Malaysia or a private car?",
      blocks: [
        p("Many families first search for an **India tour package from Malaysia**. A package joins flights, hotels, meals and a guide in one price per person. That is comfortable, and for a first group trip with a mosque committee or an alumni club it can be the right choice."),
        p("A private car works in another way. You buy the flight, choose the hotels and rent only the part that is hard to organise from KL: a clean car with an experienced driver who stays with you."),
        ol(
          "**Choose a package** if you want a Malay-speaking tour leader, fixed halal meals and no planning.",
          "**Choose a private car** if you travel with your own family, have small children or older parents, or want to change the plan at breakfast.",
          "**Mix both** if a travel agent in Malaysia books your hotels and we drive. Many agents are happy with that."
        ),
        p("Compare prices fairly. A package is per person and a car is per vehicle. For two people a group tour may be cheaper. From four people, the private car often wins, and nobody waits for thirty strangers at a shop."),
      ],
    },
    {
      kind: "other",
      heading: "India trip cost from Malaysia: two examples in ringgit",
      blocks: [
        p("These examples are for the ground part only, without flights, visa and shopping. The car figures are our rates. Hotels, food and tickets are estimates for middle-class comfort."),
        table(
          ["Item", "Couple, 3 days, Delhi and Agra", "Family of six, 5 days, Golden Triangle"],
          [
            ["Car", "Sedan ₹10,048", "Innova Crysta ₹22,500"],
            ["Tolls, parking, state tax", "about ₹1,500", "about ₹3,500"],
            ["Hotels", "3 nights, ₹10,500", "4 nights, 3 rooms, ₹42,000"],
            ["Monument tickets", "about ₹5,000", "about ₹20,000"],
            ["Food", "about ₹6,000", "about ₹24,000"],
            ["Total", "about ₹33,000 (RM1,473)", "about ₹1,12,000 (RM5,000)"],
            ["Per person", "about RM737", "about RM833"],
          ],
          "Estimates of December 2026. Children under 15 enter the Taj Mahal free, so families with children pay less."
        ),
        p("The hotel moves the total much more than the car. If you want to save, travel in November or late February, book rooms early and choose three strong monuments instead of seven."),
      ],
    },
    {
      kind: "other",
      heading: "Best time to visit India around Malaysian holidays",
      blocks: [
        p("The Malaysian school year and the Indian seasons do not always agree. Here is how the usual holiday windows look from the driver's seat."),
        ol(
          "**March break and Hari Raya:** in 2027, Raya falls around 10 March. The plains are sunny and green. This is the best window of the year for the Golden Triangle.",
          "**End of May and early June:** above 40 degrees in Delhi, Agra and Jaipur. Choose the hills, or see the Taj Mahal at opening time and rest at noon.",
          "**Late August:** rain, heat and green forts. Good for a city trip, not for mountain roads.",
          "**Deepavali, end of October:** festive lights, dry air and higher hotel prices. Book two months ahead.",
          "**Year-end break:** cool and popular. Fog can slow the roads around Delhi and Agra from mid-December to January."
        ),
        p("Do you have free choice? Take the first three weeks of **November** or the second half of **February**. Days are warm, evenings are cool, and you will not need the air conditioning."),
      ],
    },
    {
      kind: "other",
      heading: "Manali and Shimla: read the December 2026 advisory first",
      blocks: [
        p("On 26 December 2026, the [High Commission of Malaysia in New Delhi](https://www.kln.gov.my/web/ind_new-delhi/home) warned about landslides and avalanches in Jammu, Kashmir, Ladakh, Himachal Pradesh and Uttarakhand. It asks Malaysians to consider waiting until winter has ended, to carry insurance and extra money, and to avoid these areas during the monsoon from late June to September."),
        p("The route Delhi, Agra, Jaipur and Ajmer is not in these mountains. If your dates are in January, we suggest the plains. If your heart is set on snow, talk to us about flexible days before you buy flights. The High Commission's number after office hours is **+91 85955 50594**; the emergency number in India is **112**."),
      ],
    },
    {
      kind: "other",
      heading: "What Malaysians often ask about daily life on the road",
      blocks: [
        h3("Will there be clean toilets?"),
        p("On expressways, yes. The big food plazas have attendants and running water. In small towns, use hotels and good restaurants. Carry tissues, a small bottle of water and hand gel, and tell the driver early rather than late."),
        h3("Is the driver with us all day?"),
        p("Yes. On outstation trips, the car and driver are yours for the booked days. While you visit a monument, the driver waits at the parking area with your bags. In the evening the driver rests, so long night rides after dinner need an agreement in advance."),
        h3("Can we change the route?"),
        p("Small changes are part of the idea. A new city or an extra day changes the kilometres, so we tell you the new price before you decide."),
        h3("What about the language?"),
        p("Drivers speak basic English. Some know a few words that your grandparents would recognise, because Malay and Hindi share words with a common origin, such as **roti**, **dunia** and **waktu**. For history and stories, hire a licensed guide at the monument."),
      ],
    },
    {
      kind: "other",
      heading: "A temple trip for Malaysian Hindu, Sikh and Buddhist families",
      blocks: [
        p("Not every visitor comes for palaces. Many families from Klang, Ipoh or Penang travel with a prayer in mind, and North India has a place for each tradition."),
        ol(
          "**Hindu families:** Kasi, Ayodhya, Haridwar and Rishikesh. Priests, darshan lines and bathing need time, so read the [yatra guide for Malaysian families](/en-my/varanasi-ayodhya-tour-from-malaysia) before you fix dates.",
          "**Sikh families:** the Golden Temple in Amritsar is about 454 km from Delhi. A two-day return in a sedan costs ₹13,024, about RM581, plus tolls. See the [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service).",
          "**Buddhist families:** Sarnath near Varanasi is where the Buddha gave his first teaching, and Bodh Gaya lies about 250 km further east."
        ),
        p("Tell us about early prayers, vegetarian food and elders who cannot walk far. The driver then plans the stops around the prayer and not the other way round."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling with grandparents and small children",
      blocks: [
        p("Three generations in one car is a very Malaysian way to travel, and it works well in India with a few simple rules."),
        ol(
          "**Four hours of driving a day are enough.** Up to six is fine once or twice in a trip.",
          "**Sleep two nights in the same hotel** whenever the route allows it.",
          "**Ask for a lift and a ground-floor room.** Old hotels can have steep stairs.",
          "**Bring your own child seat.** It is not standard in Indian cars. Tell us, so that we choose a car with enough space.",
          "**Carry medicine in the car, not in the suitcase,** with a copy of the prescription.",
          "**Give everybody one wish.** The day is happier if grandmother, teenager and toddler each get something."
        ),
        p("An Innova Crysta is the car we suggest for this kind of trip. The seats are higher, which is kind to old knees, and the third row suits children. If more than six people travel with large suitcases, a tempo traveller is the relaxed choice."),
      ],
    },
    {
      kind: "other",
      heading: "India trip checklist before leaving Malaysia",
      blocks: [
        ol(
          "**Passport:** valid for six months from arrival, with two empty pages.",
          "**Visa:** granted and printed. Fees and steps are in the [India visa guide](/en-my/india-visa-for-malaysians).",
          "**e-Arrival Card:** sent within 72 hours before landing. It is free.",
          "**Taj Mahal day:** not a Friday. Tickets are explained in the [Taj Mahal guide](/en-my/taj-mahal-tour-from-malaysia).",
          "**Bank card:** overseas use switched on, with a second card as a backup.",
          "**Phone:** eSIM or roaming, WhatsApp working, hotel addresses saved offline.",
          "**Plug adapter:** Indian sockets take types C, D and M, not the Malaysian three square pins.",
          "**Insurance:** medical care and delays covered."
        ),
        p("Send us the flight number as soon as you have it. You then receive the car details and the driver's contact before you board."),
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
        p("More details about Go India Cab are on the [international travellers page](/international-cab-service). Travelling with friends from Singapore or Indonesia? See our [Singapore page](/en-sg/private-car-with-driver-delhi-india) or the [Indonesian page](/id-id/private-car-with-driver-delhi-india)."),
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
    { question: "Can the driver stop for prayers during long drives?", answer: "Yes. Tell the driver when you want to stop for prayers or meals and the stops are planned along the route." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No. The Taj Mahal is closed to visitors every Friday, so plan your Agra day on another day of the week." },
    { question: "How far is Ajmer from Jaipur?", answer: "About 135 km, usually 2.5 to 3 hours by car. Many visitors combine Ajmer with Pushkar on the same day." },
    { question: "Which car is best for a Malaysian family of six?", answer: "An Innova Crysta or an Ertiga seats six. For long drives with older parents and lots of luggage, the Innova Crysta is more comfortable." },
    { question: "Do I need an Indian visa as a Malaysian citizen?", answer: "Yes. Most Malaysian travellers apply online at indianvisaonline.gov.in. The 30-day e-Tourist visa is free until 31 December 2026; check the official form for the fee after that date." },
    { question: "What is the time difference between Malaysia and India?", answer: "India is 2 hours 30 minutes behind Malaysia." },
    { question: "Which India guide should I read first?", answer: "Start with the visa, because it needs the most time. Then choose one route: Delhi, the Taj Mahal, the Golden Triangle, the Varanasi yatra or the hills." },
    { question: "How many days do I need for a trip to India from Malaysia?", answer: "Five full days are enough for Delhi, Agra and Jaipur. With flights, plan one week. A temple trip or the hills need seven to nine days." },
    { question: "Is a private car cheaper than an India tour package?", answer: "Often from four people, because the car price is per vehicle and not per person. Compare the total with hotels, meals and tickets." },
    { question: "Can you drive us to Varanasi and Ayodhya?", answer: "Yes. A six-day loop from Delhi costs about ₹22,800 in a sedan, about RM1,018, before GST, tolls and parking." },
    { question: "Is it safe to travel to the Himalaya in winter?", answer: "The Malaysian High Commission advised on 26 December 2026 to consider waiting until winter ends. Check the latest notice and keep spare days if you go." },
  ],
}
