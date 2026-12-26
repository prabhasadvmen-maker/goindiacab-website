import type { Route } from "@/src/types"

/**
 * Long-form content for selected /popular-routes pages. Applied over the base
 * entries in routes.ts. Sections use the RichText format: paragraphs split by
 * blank lines, "• " bullets, **bold** and [text](/path) links.
 *
 * Fares are the ones these pages already published: the starting fare on the
 * page and the popular-route per-km rates (sedan ₹11, SUV ₹16, Innova Crysta ₹20).
 */
export const popularRouteRich: Record<string, Partial<Route>> = {
  "cab-service-in-haridwar": {
    rich: true,
    h1: "Cab Service in Haridwar from Delhi NCR",
    breadcrumb: "Cab Service in Haridwar",
    metaTitle: "Cab Service in Haridwar from Delhi | Ganga Aarti & Pilgrimage Taxi",
    metaDescription:
      "Cab service to Haridwar from Delhi NCR from ₹3,200: Har Ki Pauri Ganga Aarti, asthi visarjan, Rishikesh and Char Dham trips. Sedan ₹11/km, SUV ₹16/km, Innova Crysta ₹20/km.",
    description:
      "Plan a Haridwar trip by cab from Delhi, Noida, Gurgaon or Ghaziabad: Ganga Aarti at Har Ki Pauri, temple visits, asthi visarjan, Rishikesh and Char Dham departures, with fares from ₹3,200.",
    contentSections: [
      {
        title: "Quick Answer: Cab Service to Haridwar from Delhi",
        content: `A cab from Delhi to Haridwar covers about **220 km** via Ghaziabad, Meerut, Muzaffarnagar and Roorkee, and takes **4–5 hours** in light traffic. Fares on this page start at **₹3,200**; per-km rates are **₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta**, with tolls, parking and any state tax extra. A basic Delhi–Haridwar–Delhi round trip of about 440 km is roughly ₹4,800 in a sedan for the kilometres. **Go India Cab** picks up across Delhi NCR and plans the trip around the Ganga Aarti, temple timings and your return.`,
      },
      {
        title: "Who This Haridwar Cab Service Is For",
        content: `Haridwar is not a typical holiday trip. People travel here for very specific reasons, and the cab plan should match:

• **Darshan and Ganga snan:** a dip at Har Ki Pauri, the evening aarti and visits to Mansa Devi and Chandi Devi.
• **Asthi visarjan and rituals:** families immersing ashes at Har Ki Pauri and completing rites with their family priest.
• **Pilgrimage circuits:** Haridwar with [Rishikesh](/delhi-to-rishikesh-cab), or as the starting point for the Char Dham Yatra.
• **Yoga and ashram stays:** Shantikunj, Patanjali Yogpeeth and the ashrams of Rishikesh.
• **Festival travel:** Kanwar Yatra season, Ganga Dussehra, Kartik Purnima and Kumbh years.

If you are already in Haridwar and need a local taxi, see our [local cab service in Haridwar](/popular-routes/best-cab-service-in-haridwar). For route details and the fare table by car type, see [Delhi to Haridwar cab service](/delhi-to-haridwar-cab-service).`,
      },
      {
        title: "Route, Distance and Travel Time from Delhi NCR",
        content: `The usual route is **Delhi → Ghaziabad → Meerut → Muzaffarnagar → Roorkee → Haridwar**. The Delhi–Meerut Expressway has made the first section much faster, and the highway beyond Meerut is wide and well served by dhabas and food plazas.

• **From East Delhi, Noida or Ghaziabad:** you join the expressway quickly; expect about 4 hours in good traffic.
• **From South or West Delhi and Gurgaon:** add 45–90 minutes to cross the city, depending on the time of day.
• **Common stops:** Khatauli and Muzaffarnagar for breakfast, and Roorkee for a short break before Haridwar.

Leave by 5–6 am to reach before noon, or by 10 am if you only want the evening aarti.`,
      },
      {
        title: "Haridwar Cab Fare from Delhi",
        content: `Fares depend on the vehicle and the number of days. This page's published rates are:

• **Sedan (Dzire/Etios), 4 passengers:** ₹11 per km.
• **SUV (Ertiga/Carens), 6 passengers:** ₹16 per km.
• **Premium SUV (Innova Crysta), 6 passengers:** ₹20 per km.
• **Tempo Traveller:** from ₹24 per km for a 9 seater; see [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).

Indicative round-trip kilometre charges for the basic 440 km Delhi–Haridwar–Delhi distance: about **₹4,800** (sedan), **₹7,000** (SUV) and **₹8,800** (Innova Crysta). Driver allowance for overnight trips, tolls, parking and any state tax are listed separately in the quote. One-way drops start at ₹3,200.`,
      },
      {
        title: "Planning Around the Ganga Aarti at Har Ki Pauri",
        content: `The Ganga Aarti is held at Har Ki Pauri every morning and evening, and the evening aarti at sunset is the one most visitors come for. Its time shifts through the year with sunset, so check the day's timing before you leave Delhi.

• Reach the ghat at least an hour early on weekends and festival days to find a place to sit.
• Cars cannot drive up to Har Ki Pauri. Your driver drops you at the nearest permitted point or parks at a public car park such as Pantdweep, and you walk the last stretch.
• Keep footwear, phones and valuables to a minimum; the crowd moves quickly after the aarti.
• After the aarti, traffic out of the old city is slow for about an hour; plan dinner nearby before driving back or to your hotel.`,
      },
      {
        title: "Asthi Visarjan Trips to Haridwar",
        content: `Many families from Delhi travel to Haridwar to immerse the ashes of a loved one at Har Ki Pauri and to complete rites with their family priest, who often keeps the family's genealogy records. These trips are usually same-day and time-sensitive.

When you book, tell us the number of family members, the time of the ritual and whether you need to stop at your priest's address first. The driver keeps the schedule calm and unhurried, waits during the ceremony, and drives back the same day. For larger families, a [Tempo Traveller for family trips](/delhi/tempo-traveller-for-family-trips) keeps everyone together.`,
      },
      {
        title: "Temples and Places to Visit in Haridwar",
        content: `• **Har Ki Pauri:** the main ghat on the Ganga, for the holy dip and the aarti.
• **Mansa Devi Temple:** on Bilwa Parvat above the town, reached by ropeway or on foot.
• **Chandi Devi Temple:** on Neel Parvat across the river, also served by a ropeway.
• **Maya Devi Temple:** one of Haridwar's oldest temples and an important Shakti Peetha.
• **Daksha Mahadev Temple, Kankhal:** a historic Shiva temple a few kilometres south of the main town.
• **Bharat Mata Mandir:** a multi-storey temple dedicated to Mother India.
• **Shantikunj:** the headquarters of the All World Gayatri Pariwar, on the Rishikesh road.
• **Patanjali Yogpeeth:** on the Haridwar–Roorkee highway, an easy stop on the way in or out.
• **Piran Kaliyar Sharif:** a well-known Sufi shrine near Roorkee, a short detour on the drive.`,
      },
      {
        title: "Sample Itineraries from Delhi",
        content: `**Same-day Haridwar (about 450 km):** leave Delhi at 5 am, holy dip and Mansa Devi by late morning, lunch, Chandi Devi in the afternoon, evening aarti, and back in Delhi around midnight. This is a long day; it suits small groups who cannot stay overnight.

**2 days, Haridwar and Rishikesh (about 500 km):** Day 1 Delhi to Haridwar, temples and evening aarti; Day 2 Rishikesh (about 25 km away) for Ram Jhula, Triveni Ghat and lunch, then back to Delhi. In a sedan at ₹11 per km that is about ₹5,500 for the kilometres.

**3 days, Haridwar, Rishikesh and Mussoorie (about 650 km):** add [Dehradun](/delhi-to-dehradun-cab-service) and [Mussoorie](/delhi-to-mussoorie-cab-service), about 90 km from Haridwar, for a mix of pilgrimage and hills.`,
      },
      {
        title: "Haridwar as the Gateway to the Char Dham Yatra",
        content: `Haridwar is the traditional starting point for the Char Dham Yatra to Yamunotri, Gangotri, Kedarnath and Badrinath. The yatra season usually runs from late April or May until October or November, and pilgrims must register with Uttarakhand Tourism before travelling.

We arrange cabs and Tempo Travellers for the full circuit from Delhi or from Haridwar: see our [Char Dham Yatra taxi service](/char-dham-yatra-taxi-service) and the [Haridwar to Char Dham taxi](/haridwar-to-char-dham-yatra-taxi) page. For single routes, see [Delhi to Kedarnath](/delhi-to-kedarnath-cab-service), [Delhi to Badrinath](/delhi-to-badrinath-cab-service), [Delhi to Gangotri](/delhi-to-gangotri-cab-service) and [Delhi to Yamunotri](/delhi-to-yamunotri-cab-service) for each route, or the [Uttarakhand taxi service from Delhi](/taxi/uttarakhand-taxi-service-from-delhi) page for the full list.`,
      },
      {
        title: "Festival and Crowd Seasons",
        content: `• **Kanwar Yatra (Sawan, usually July–August):** lakhs of devotees walk to Haridwar; the Delhi–Meerut–Haridwar route has diversions and heavy traffic. Avoid travelling in this period unless your visit is for the yatra itself.
• **Ganga Dussehra and Kartik Purnima:** very large bathing crowds at Har Ki Pauri.
• **Kumbh years:** Haridwar hosts the Kumbh Mela, and the Ardh Kumbh is expected in 2027. Check the official snan dates and book cabs and hotels well ahead.
• **Weekends and long holidays:** busy but manageable; start early from Delhi.`,
      },
      {
        title: "Choosing the Right Vehicle",
        content: `• **Sedan:** two to four people with normal luggage; the cheapest option for darshan trips.
• **SUV (Ertiga/Carens):** families of five or six, or elders who prefer more space.
• **Innova Crysta:** the most comfortable car for long days such as same-day trips or onward travel to the hills. See [Innova Crysta cab service](/delhi/innova-crysta-cab-service).
• **Tempo Traveller:** groups of 9 to 26, satsang groups, and extended families travelling for rituals.`,
      },
      {
        title: "Pickup Points Across Delhi NCR",
        content: `We pick up from homes, hotels and offices in all parts of Delhi, as well as Noida, Greater Noida, Ghaziabad, Gurgaon and Faridabad, and from New Delhi, Hazrat Nizamuddin and Anand Vihar railway stations. For travellers landing at IGI Airport who want to go straight to Haridwar, share the flight details and we schedule the pickup accordingly.`,
      },
      {
        title: "Tips for a Smooth Haridwar Trip",
        content: `• Carry a change of clothes and a towel if you plan a holy dip.
• Keep cash for parking, ropeway tickets and offerings.
• Mornings are cool in winter; carry a shawl from November to February.
• Hire porters or keep luggage light if your hotel is in the lanes near Har Ki Pauri.
• Share every stop in advance so the quote and timings are accurate.`,
      },
      {
        title: "Haridwar Trips with Elderly Parents",
        content: `Many Haridwar travellers are senior citizens, so plan the day around their comfort. Choose an SUV or Innova Crysta for easier seating, ask the driver to stop every two hours, and pick a hotel or dharamshala that a car can reach. At Har Ki Pauri, the walk from the car park is level but crowded; go before the evening rush or attend the morning aarti instead. The ropeways to Mansa Devi and Chandi Devi save a steep climb but can have long queues on weekends.`,
      },
      {
        title: "Where to Stay: Old City or Outskirts?",
        content: `Staying near Har Ki Pauri means you can walk to the ghats, but cars cannot reach most of these lanes and porters are needed for luggage. Hotels on the Haridwar–Rishikesh road, around Bhupatwala and Haripur Kalan, or near the railway station are easier for a cab and quieter at night. If you plan to see Rishikesh the next day, staying on the Rishikesh road saves time.`,
      },
      {
        title: "Food and Local Rules in Haridwar",
        content: `Haridwar's main town is strictly vegetarian, and alcohol is not sold there, in keeping with its status as a holy city. The bazaars around Har Ki Pauri are known for puri-sabzi, kachori and sweets such as rabri and jalebi. On the highway, the dhabas around Khatauli and Muzaffarnagar are the usual meal stops on the way from Delhi.`,
      },
      {
        title: "How to Book",
        content: `Use the search box at the top of this page, call us, or send your pickup point, travel date, number of passengers and planned stops on WhatsApp. We send an itemised quote with the kilometre charge, allowance, tolls and parking listed separately, and share the driver's details before pickup.`,
      },
    ],
    faqs: [
      { question: "Is Haridwar a vegetarian city?", answer: "Yes. The main town is strictly vegetarian and alcohol is not sold there." },
      { question: "What is the cab fare from Delhi to Haridwar?", answer: "Fares on this page start at ₹3,200. Per-km rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta. A basic 440 km round trip is about ₹4,800 in a sedan for the kilometres, plus tolls, parking and any state tax." },
      { question: "How far is Haridwar from Delhi by road?", answer: "About 220 km via Ghaziabad, Meerut, Muzaffarnagar and Roorkee." },
      { question: "How long does it take to reach Haridwar from Delhi by cab?", answer: "About 4–5 hours in light traffic; longer on weekends, festival days and during the Kanwar Yatra." },
      { question: "Can we do Haridwar in a single day from Delhi?", answer: "Yes. A same-day trip of about 450 km is possible if you leave by 5 am; it is a long day, so an overnight stay is more comfortable." },
      { question: "What time is the Ganga Aarti at Har Ki Pauri?", answer: "It is held every morning and evening; the evening aarti is at sunset, so its time changes through the year. Arrive about an hour early." },
      { question: "Can the cab go right up to Har Ki Pauri?", answer: "No. Vehicles stop at the nearest permitted point or a public car park, and you walk the last stretch to the ghat." },
      { question: "Do you arrange cabs for asthi visarjan in Haridwar?", answer: "Yes. Share the ritual time and family size; the driver waits during the ceremony and drives back the same day." },
      { question: "Can we add Rishikesh to the Haridwar trip?", answer: "Yes. Rishikesh is about 25 km from Haridwar; the extra kilometres are charged at the same per-km rate." },
      { question: "Is Haridwar crowded during the Kanwar Yatra?", answer: "Yes, very. Traffic diversions apply on the Delhi–Meerut–Haridwar route in the Sawan month, so avoid that period unless you are travelling for the yatra." },
      { question: "Do you provide cabs for the Char Dham Yatra from Haridwar?", answer: "Yes, cars and Tempo Travellers for the full circuit. Pilgrims must register with Uttarakhand Tourism before the yatra." },
    ],
  },

  "cab-service-in-noida": {
    rich: true,
    description:
      "Book a Delhi to Noida cab for office travel, airport and station transfers, hospital visits and events in Noida, Greater Noida and Noida Extension. Sedan, SUV and Innova Crysta, from ₹500.",
    contentSections: [
      {
        title: "Quick Answer: Delhi to Noida Cab",
        content: `A Delhi to Noida cab usually covers about **25 km** and takes around **45 minutes**, depending on your pickup point, the Noida sector and traffic. Fares on this page start at **₹500**, with per-km rates of **₹11 for a sedan (Dzire/Etios), ₹16 for an SUV (Ertiga/Carens) and ₹20 for an Innova Crysta**. Tolls, parking and any applicable state tax are listed separately. **Go India Cab** picks up anywhere in Delhi, including IGI Airport and the main railway stations, and drops to any sector in Noida, Greater Noida or Noida Extension.`,
      },
      {
        title: "Book a Cab from Delhi to Noida",
        content: `Noida is part of Uttar Pradesh but works as one city with Delhi: thousands of people cross the border every day for work, hospital visits, shopping and family. A pre-booked cab saves you from surge pricing, cancellations and the hassle of explaining sector numbers to an unfamiliar driver.

Book a **one-way transfer**, a **return trip** with waiting time, or an **hourly rental** if you have several stops across Delhi and Noida in one day. If you are already in Noida and need a local cab, see our [local cab service in Noida](/popular-routes/best-cab-service-in-noida).`,
      },
      {
        title: "Delhi to Noida Routes: DND, Kalindi Kunj, NH-9 and Chilla",
        content: `Your driver chooses the fastest crossing for your pickup point and the time of day:

• **DND Flyway:** from Ashram and Maharani Bagh in South-East Delhi straight to Sector 15A and Sector 18. The most direct route from South and Central Delhi, and toll-free.
• **Kalindi Kunj and the Mahamaya flyover:** from Sarita Vihar, Jasola and Okhla to Sector 37 and the Noida–Greater Noida Expressway; best for Sectors 125–150 and Greater Noida.
• **NH-9 via Akshardham:** from ITO, Laxmi Nagar and East Delhi towards Sector 62, Indirapuram and Noida Extension.
• **Chilla Regulator Road:** from Mayur Vihar Phase 1 into Sectors 14A, 15 and 16.

Within Noida, the Elevated Road and the Noida–Greater Noida Expressway speed up travel between the old sectors and the corporate parks further south.`,
      },
      {
        title: "Travel Time by Pickup Point",
        content: `• **Connaught Place or ITO to Sector 18:** usually 35–60 minutes.
• **South Delhi (Saket, Greater Kailash) to Sector 62:** usually 45–75 minutes.
• **West Delhi (Janakpuri, Rajouri Garden) to Noida:** often 1–1.5 hours.
• **IGI Airport to Noida:** plan 1–1.5 hours, more at peak times.
• **Anand Vihar to Noida:** short, often 20–40 minutes.

Peak hours are roughly 8:30–11 am towards Noida and 5:30–9 pm back towards Delhi. Share your reporting time and we suggest a pickup time with a buffer.`,
      },
      {
        title: "Delhi to Noida Cab Fare",
        content: `This page's published rates:

• **Sedan (Dzire/Etios), up to 4 passengers:** ₹11 per km.
• **SUV (Ertiga/Carens), up to 6 passengers:** ₹16 per km.
• **Innova Crysta, up to 6 passengers:** ₹20 per km.
• **Starting fare:** ₹500.

Because most Delhi–Noida trips are short, the minimum fare often applies. For example, a 25 km sedan trip at ₹11 per km is ₹275 by distance, so the ₹500 starting fare is charged. Longer trips, such as South-West Delhi to Greater Noida, are charged by kilometres. Waiting time, tolls, parking and any applicable state tax are shown in the quote before you confirm.`,
      },
      {
        title: "Hourly Rental for Delhi and Noida in One Day",
        content: `If you have meetings in Connaught Place and Sector 62, or a hospital visit followed by shopping in Sector 18, an hourly package is simpler than several one-way cabs. Our Delhi local packages start at ₹2,000 for 8 hours / 80 km in a sedan; see [sedan car rental in Delhi](/delhi/sedan-car-rental) and [Ertiga cab service](/delhi/ertiga-cab-service) for the larger car.`,
      },
      {
        title: "Popular Drop Locations in Noida",
        content: `• **Sector 18:** the Atta market, DLF Mall of India and offices around the metro station.
• **Film City (Sector 16A):** TV studios and media offices.
• **Sectors 62 and 63:** IT companies, institutes and office complexes.
• **Expressway sectors (125–150):** corporate parks, universities such as Amity in Sector 125, and new residential towers.
• **Noida Extension (Greater Noida West):** large residential societies; share the tower and gate number.
• **Greater Noida:** Knowledge Park colleges, Pari Chowk, and the India Expo Centre & Mart for trade fairs.
• **Hospitals:** major hospitals in Sectors 27, 62 and 128; tell us if a patient needs help getting in and out of the car.`,
      },
      {
        title: "Pickup Points in Delhi",
        content: `• **IGI Airport (T1 and T3):** share your flight number; the driver tracks delays. See [airport taxi in Delhi](/airport-taxi-in-delhi).
• **Railway stations:** New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar Terminal.
• **Bus terminals:** Anand Vihar, Kashmere Gate and Sarai Kale Khan ISBTs.
• **Homes, hotels and offices** anywhere in Delhi, plus Gurgaon; see [taxi service in Gurgaon](/taxi-service-in-gurgaon) for Gurgaon trips.`,
      },
      {
        title: "Corporate and Event Travel to Noida",
        content: `Companies book cabs for employees and visitors moving between Delhi offices and Noida's IT parks, and for trade fairs at the India Expo Centre in Greater Noida. For groups, a Tempo Traveller is often cheaper than several cars; see [Tempo Traveller for corporate trips](/delhi/tempo-traveller-for-corporate-trips). Share the billing name and GST number for invoices.`,
      },
      {
        title: "Choosing the Right Car",
        content: `• **Sedan:** one to three passengers with normal luggage; the most economical choice for office and airport runs.
• **SUV (Ertiga/Carens):** families of five or six, or travellers with several suitcases from the airport.
• **Innova Crysta:** guests and senior executives, or elders who need easier seating. See [Innova Crysta cab service](/delhi/innova-crysta-cab-service).`,
      },
      {
        title: "Onward Trips from Noida",
        content: `Noida is the starting point of the Yamuna Expressway, so many travellers combine a Noida pickup with a trip to [Agra](/delhi-to-agra-cab-service) or [Mathura](/delhi-to-mathura-cab-service). Others head to [Haridwar](/popular-routes/best-cab-service-in-haridwar) via Ghaziabad and Meerut. Ask for an outstation quote and we price the full trip from your Noida address.`,
      },
      {
        title: "Tips for Delhi–Noida Travel",
        content: `• Share the exact sector, block, tower and gate number; many Noida societies have several gates.
• Keep the resident's name and flat number ready for the security desk.
• Leave extra time on weekday mornings, on festival evenings near Sector 18, and during trade fairs in Greater Noida.
• For airport drops from Noida, plan to leave at least 2.5–3 hours before an international flight.`,
      },
      {
        title: "Noida, Greater Noida and Noida Extension: What's the Difference?",
        content: `**Noida** is the older planned city next to Delhi, from Sector 1 near the DND to the 100-plus sectors along the Expressway. **Greater Noida** is a separate planned city further south-east, around Pari Chowk, Knowledge Park and the India Expo Centre. **Noida Extension**, officially Greater Noida West, is a large residential area north-east of Noida, reached via Sector 71 or NH-9.

Because the names are similar, always give the driver the full address with the sector or society name. A drop in Greater Noida can be 20–30 km further than a drop in central Noida, which changes the fare.`,
      },
      {
        title: "Business Visitors and Interview Candidates",
        content: `If you are flying or taking the train into Delhi for a meeting or interview in Noida, book the cab from the airport or station straight to the office, and add a return pickup. Sector 62, Sector 125–135 and the Expressway offices have strict visitor entry at the gate, so keep your appointment details ready. For a day of meetings, an hourly package lets the car wait between offices.`,
      },
      {
        title: "Late-Night and Early-Morning Travel",
        content: `Night flights and early trains are common reasons to book a Delhi–Noida cab. Share the pickup time the day before, and keep the driver's number handy; driver details are shared before pickup. Roads are faster at night, but some society gates restrict entry after midnight, so tell the guard in advance. Night charges, if they apply, are listed in the quote.`,
      },
      {
        title: "Weddings, Events and Shopping in Noida",
        content: `Noida's banquet halls and farmhouses host many weddings and family functions, especially along the Expressway and in Greater Noida. For guests coming from Delhi, a Tempo Traveller or several cars on one booking keeps everyone on time. For shopping trips, Sector 18's markets and the large malls nearby are a short drive from South and East Delhi; an hourly rental avoids repeated parking fees.`,
      },
      {
        title: "Cab, Metro or App Taxi to Noida?",
        content: `The Delhi Metro's Blue Line and Aqua Line reach many parts of Noida and Greater Noida, and they are the cheapest option for a single traveller with a small bag. App taxis work well for short trips when supply is good. A pre-booked cab makes more sense when you have luggage, elders or children with you, a fixed reporting time such as a flight or interview, or several stops in one trip. You also know the fare and the driver's details before the journey, which helps at night and during peak-hour surge.`,
      },
      {
        title: "Airport to Noida with Luggage",
        content: `Arriving at IGI Airport with family and suitcases is the most common reason to pre-book a Delhi–Noida cab. Choose an [Ertiga](/delhi/ertiga-cab-service) or Innova Crysta if you have more than two large bags, share the flight number so the driver tracks delays, and note that airport parking charges are added as per actual. From Terminal 3, the drive to central Noida usually takes 1–1.5 hours depending on traffic.`,
      },
      {
        title: "Hospital Visits and Patients",
        content: `Many Delhi families travel to Noida's hospitals for treatment and check-ups. Tell us if the patient needs help getting into the car, needs to sit in the front, or is carrying a wheelchair, so we send a suitable vehicle. For repeated visits on several days, ask for a fixed pickup time each day.`,
      },
      {
        title: "How to Book Your Delhi to Noida Cab",
        content: `1. Enter your Delhi pickup point and Noida drop location in the search box above.
2. Choose the date, time and number of passengers.
3. Select a sedan, SUV or Innova Crysta and check the fare.
4. Confirm by phone or WhatsApp; the driver's details are shared before pickup.`,
      },
    ],
    faqs: [
      { question: "Is a pre-booked cab better than the metro to Noida?", answer: "The metro is cheapest for one person with light bags. A pre-booked cab is better with luggage, elders or children, a fixed reporting time, or several stops." },
      { question: "Which car should I book from the airport to Noida?", answer: "A sedan for one or two people with normal bags; an Ertiga or Innova Crysta for families or more than two large suitcases." },
      { question: "Do you arrange cabs for hospital visits in Noida?", answer: "Yes. Tell us if the patient needs help getting into the car or is carrying a wheelchair, and we send a suitable vehicle." },
      { question: "Is Noida Extension the same as Greater Noida?", answer: "Noida Extension is officially Greater Noida West, a residential area north-east of Noida. Greater Noida is a separate city further south-east; always give the full address." },
      { question: "What is the distance from Delhi to Noida by cab?", answer: "Usually about 25 km, depending on your Delhi pickup point and Noida sector." },
      { question: "How long does a cab take from Delhi to Noida?", answer: "Around 45 minutes on average; 35–60 minutes from central Delhi and 1–1.5 hours from West Delhi or the airport at peak times." },
      { question: "What is the starting fare for a Delhi to Noida cab?", answer: "₹500. Short trips are charged the starting fare; longer trips are charged by kilometres." },
      { question: "What are the per-km rates for Delhi to Noida?", answer: "Sedan ₹11 per km, SUV ₹16 per km and Innova Crysta ₹20 per km, plus tolls, parking and any applicable state tax." },
      { question: "Which route is fastest from Delhi to Noida?", answer: "From South and Central Delhi, usually the DND Flyway; from Okhla and Sarita Vihar, Kalindi Kunj; from East Delhi, NH-9 or Chilla. The driver picks the best one for the time of day." },
      { question: "Is the DND Flyway toll-free?", answer: "Yes, the DND Flyway has been toll-free since 2016." },
      { question: "Can I book a cab from IGI Airport to Noida?", answer: "Yes. Share the flight number and terminal; the driver tracks delays. Plan 1–1.5 hours for the drive." },
      { question: "Do you go to Greater Noida and Noida Extension?", answer: "Yes, to all sectors of Noida, Greater Noida and Noida Extension, including the India Expo Centre." },
      { question: "Can I hire a cab for a few hours in Delhi and Noida?", answer: "Yes. Delhi local packages start at ₹2,000 for 8 hours / 80 km in a sedan." },
      { question: "Can I book a return trip from Noida to Delhi?", answer: "Yes. Ask for a return quote with waiting time, or book a separate pickup." },
    ],
  },
}
