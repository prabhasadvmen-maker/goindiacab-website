import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enZA: InternationalPage = {
  locale: "en-ZA",
  code: "za",
  country: "South Africa",
  short: "South Africa",
  flag: "🇿🇦",
  lang: "en",
  inlineLinks: true,
  related: ["en-GB", "en-AU", "en-MY", "en-MV"],
  h1: "Private Driver in India for South African Travellers",
  h1Tagline: "Heritage Trips, Pilgrimages & the Golden Triangle",
  metaTitle: "Private Driver in India for South Africans – Car Hire with Driver",
  metaDescription:
    "South Africans visiting India: car hire with driver from Delhi for the Taj Mahal, Varanasi, Ayodhya and ancestral-village trips in Uttar Pradesh. Rupee fares from ₹11/km.",
  metaDescriptionShort: "Heritage and pilgrimage road trips in India for South Africans",
  primaryKeyword: "private driver India",
  secondaryKeywords: ["car hire with driver India", "Delhi airport transfer", "Golden Triangle tour by car", "Varanasi car with driver"],
  intro:
    "From Johannesburg, Durban or Cape Town to Delhi: hire a car with a driver for the Golden Triangle, a pilgrimage to Varanasi or a journey to your family's home district. Check fares above or [WhatsApp us your plan](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Seeing India by road from a South African point of view",
      blocks: [
        p("South Africa has one of the largest communities of Indian origin outside Asia, and many South African visitors come to India with a personal reason: to see where their great-grandparents came from, to visit temples and holy rivers they grew up hearing about, or to attend a family wedding. Others come for the Taj Mahal, Rajasthan's forts and the Himalayas, just like any first-time visitor."),
        p("Both kinds of trip involve long distances. Delhi to Varanasi is over 800 km; Delhi to Agra is about 230 km. South Africans are used to long road trips, but Indian roads are slower and busier than the N3. A **private car with a professional driver** lets you cover the distance without the stress of driving yourself."),
        p("**Go India Cab** is a Delhi-based taxi company. We provide cars, drivers and clear rupee fares. We do not offer genealogy research or tour guiding, so if you are tracing family roots, bring the village and district names you have, and we will drive you there."),
      ],
    },
    {
      kind: "why",
      heading: "Why book a car with driver",
      blocks: [
        ul(
          "**Long distances made easy** – the driver handles highway traffic, tolls and directions.",
          "**Flexible stops** – temples, roadside dhabas and photo stops on your schedule.",
          "**Family-sized vehicles** – Ertiga, Innova Crysta and Tempo Travellers for extended families.",
          "**Transparent fare** – kilometres, driver allowance, tolls and state taxes listed separately.",
          "**One driver for the whole trip** – he knows your plan and your luggage.",
          "**Support in English** – 24x7 by phone and WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arriving in Delhi",
      blocks: [
        p("Flights from South Africa usually connect through the Gulf or another hub and land at **Terminal 3, Indira Gandhi International Airport**. Share your flight number when booking. The driver tracks the flight and meets you at the arrivals pickup area."),
        p("India is **3 hours 30 minutes ahead of South Africa**. After an overnight connection, most travellers rest on day one. If you want to drive straight to Agra, see our [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi) page."),
      ],
    },
    {
      kind: "other",
      heading: "Heritage trips to Uttar Pradesh and Bihar",
      blocks: [
        p("Many South African Indian families trace their roots to districts in present-day **Uttar Pradesh and Bihar**, as well as to South India and Gujarat. If your family came from the north, Delhi is a sensible starting point, and a car with driver is the only practical way to reach small villages."),
        h3("Before you travel"),
        ul(
          "Collect the village name, the district and, if possible, old documents such as ship lists or certificates that mention them.",
          "Spellings often changed over a century; note every version you have.",
          "Ask relatives whether anyone has been back before; even a temple or landmark name helps.",
          "Allow flexible days: finding a village can take longer than expected."
        ),
        h3("Planning the route"),
        p("Common bases for this kind of trip are Lucknow, Varanasi, Ayodhya and Prayagraj, all of which we serve from Delhi. Long one-way drives are possible, but many families fly from Delhi to Varanasi or Lucknow and hire a car locally for the village days. Tell us your districts and we will suggest the most sensible plan."),
        table(
          ["From Delhi to", "Approx. distance", "Page"],
          [
            ["Lucknow", "550 km", "[Delhi to Lucknow cab](/delhi-to-lucknow-cab-service)"],
            ["Ayodhya", "690 km", "[Delhi to Ayodhya cab](/delhi-to-ayodhya-cab-service)"],
            ["Prayagraj", "680 km", "[Delhi to Prayagraj cab](/delhi-to-prayagraj-cab-service)"],
            ["Varanasi", "820 km", "[Delhi to Varanasi cab](/delhi-to-varanasi-cab-service)"],
          ],
          "Approximate road distances. Very long drives are usually split over two days."
        ),
      ],
    },
    {
      kind: "city",
      heading: "Pilgrimage and sightseeing destinations",
      blocks: [
        h3("Varanasi"),
        p("The city on the Ganges, with the evening Ganga Aarti at Dashashwamedh Ghat and the Kashi Vishwanath temple. Sarnath, where the Buddha gave his first sermon, is about 10 km away. See [cab service in Varanasi](/popular-routes/cab-service-in-varanasi)."),
        h3("Ayodhya and Prayagraj"),
        p("Ayodhya is visited for the Ram temple; Prayagraj for the Triveni Sangam, where the Ganga and Yamuna meet. Both can be combined with Varanasi on one road trip."),
        h3("Haridwar and Rishikesh"),
        p("Closer to Delhi, about 220–240 km north. [Haridwar](/delhi-to-haridwar-cab-service) is known for Har Ki Pauri and its evening aarti; Rishikesh for yoga ashrams and the river."),
        h3("Agra and Jaipur"),
        p("The Taj Mahal (closed on Fridays) and Jaipur's forts make the classic **Golden Triangle** with Delhi. Foreign visitors pay ₹1,100 plus ₹200 for the Taj's main mausoleum. See [Delhi to Agra cab service](/delhi-to-agra-cab-service) and [Delhi to Jaipur cab](/delhi-to-jaipur-cab)."),
        h3("Ajmer"),
        p("For Muslim families, the Dargah of Khwaja Moinuddin Chishti in [Ajmer](/delhi-to-ajmer-cab-service) is often part of a Rajasthan trip."),
      ],
    },
    {
      kind: "outstation",
      heading: "Example itinerary: Golden Triangle and the Ganges in 10 days",
      blocks: [
        ol(
          "Day 1 – Arrive in Delhi, rest.",
          "Day 2 – Delhi sightseeing on a local package.",
          "Day 3 – Drive to Agra, Taj Mahal at sunset from Mehtab Bagh.",
          "Day 4 – Taj Mahal at sunrise, then Fatehpur Sikri and on to Jaipur.",
          "Day 5 – Jaipur: Amber Fort and the old city.",
          "Day 6 – Return to Delhi.",
          "Day 7 – Fly to Varanasi; local car for the ghats.",
          "Day 8 – Sunrise boat ride, Sarnath, evening aarti.",
          "Day 9 – Varanasi to Prayagraj or Ayodhya by car.",
          "Day 10 – Fly home via Delhi."
        ),
        p("We price the Delhi-based days and any long-distance drives; for local days in Varanasi we can arrange a car as well. Ask for one combined quote."),
        outstationRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "City days in Delhi: local packages",
      blocks: [
        localRates(EN_RATES),
        p("For full details of Delhi sightseeing, see [cab service in Delhi](/cab-service-in-delhi). For extended families travelling together, a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) keeps everyone in one vehicle."),
      ],
    },
    {
      kind: "other",
      heading: "Costs, payment and what is included",
      blocks: [
        p("Fares are in **Indian rupees**; your bank converts them to rand when you pay by card. The quote includes the car, fuel and the driver for the agreed distance. Driver allowance (his meals and accommodation on multi-day trips), tolls, parking, state entry taxes, night charges and GST are listed separately unless your quote says otherwise."),
        p("Book with a small advance on the website; the balance is paid as agreed in your confirmation. If your South African card does not go through, contact us on WhatsApp."),
      ],
    },
    {
      kind: "other",
      heading: "Practical tips",
      blocks: [
        ul(
          "**Visa:** South African passport holders need a visa for India; the e-Visa is applied for online at indianvisaonline.gov.in. Check the latest rules before you fly.",
          "**Season:** October to March is the most pleasant time on the North Indian plains; May and June are extremely hot.",
          "**Temples:** remove shoes and leather items at some temples; dress modestly.",
          "**River rituals:** if you plan to perform rites for ancestors at Varanasi, Prayagraj or Haridwar, arrange a priest through a temple or trusted contact in advance.",
          "**Cash:** village areas have fewer card machines; carry some rupees.",
          "**Driving side:** India drives on the left like South Africa, which many visitors find reassuring as passengers."
        ),
      ],
    },
    {
      kind: "other",
      heading: "What the drive is really like",
      blocks: [
        p("South Africans used to open highways should expect slower average speeds in India. Expressways such as the Yamuna Expressway to Agra are fast and well maintained, but most national highways pass through towns, and village roads in Uttar Pradesh and Bihar are narrow. A realistic average, including breaks, is 50 to 60 km per hour outside the expressways. That is why we suggest breaking very long journeys, such as Delhi to Varanasi, over two days with a stop in Agra, Lucknow or Kanpur."),
        p("Driving after dark on highways is best avoided because of heavy trucks and poor lighting, and fog in December and January can make early mornings slow. Your driver will suggest start times that get you to the hotel in daylight."),
      ],
    },
    {
      kind: "other",
      heading: "A day in your ancestral district: how it usually works",
      blocks: [
        p("Families who have made this journey tell us the day is both moving and unpredictable. A typical plan looks like this:"),
        ol(
          "Start early from the nearest city with a hotel, such as Varanasi, Ayodhya, Gorakhpur or Lucknow.",
          "Drive to the district headquarters or the block named in your documents.",
          "Ask at the local temple, the village head's office or the oldest residents; local people are often happy to help visitors with family stories.",
          "Allow time for tea and conversation; it is part of the visit.",
          "Return to the city before dark."
        ),
        p("Your driver speaks Hindi and can help with simple directions and introductions, but he is not a guide or interpreter. If you need detailed translation or record searches, arrange a local guide or researcher separately."),
      ],
    },
    {
      kind: "other",
      heading: "Choosing a vehicle for long distances",
      blocks: [
        ul(
          "**Sedan:** two or three adults with luggage; economical for long distances.",
          "**Ertiga or Carens:** up to six people; useful for a couple with parents.",
          "**Innova Crysta:** the most comfortable car for 500 km days and rural roads; see [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 to 26 seats for a large extended family or a community group visiting temples together."
        ),
        p("For roads to villages, a higher vehicle such as an Innova Crysta copes better with potholes and speed breakers than a low sedan."),
      ],
    },
    {
      kind: "other",
      heading: "Planning around festivals and seasons",
      blocks: [
        p("Many South African families plan their India trip around a festival or a family occasion. A few dates make a big difference to road travel:"),
        ul(
          "**Diwali (October or November):** beautiful in Varanasi and Ayodhya, but trains, flights and hotels are full and roads are busy.",
          "**Dev Deepawali in Varanasi (a fortnight after Diwali):** the ghats are lit with lamps; book months ahead.",
          "**Magh Mela at Prayagraj (January–February):** huge numbers of pilgrims at the Sangam; traffic restrictions apply near the mela area.",
          "**Holi (February or March):** lively and colourful; some roads close on the main day.",
          "**Summer (April–June):** very hot on the plains of Uttar Pradesh and Bihar; village visits are tiring after mid-morning."
        ),
        p("Tell us your dates when you enquire. If they fall on a festival, we will suggest the order of places that avoids the busiest days."),
      ],
    },
    {
      kind: "other",
      heading: "Weddings and family events",
      blocks: [
        p("If you are travelling for a family wedding in or near Delhi, you may need several cars for a few days: airport pickups for relatives on different flights, transfers between hotel and venue, and perhaps a decorated car for the groom. Send us the guest list size and the event dates, and we will suggest how many vehicles you need. For large groups, Tempo Travellers or [bus rental](/bus-rental-in-delhi) are more economical than many small cars."),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Enter your pickup, destination and date in the search box above, or send your full plan on WhatsApp.",
          "Choose the car and review the fare breakup.",
          "Pay the advance to confirm the booking.",
          "Receive the driver's details before your trip."
        ),
        p("Learn more on our [international travellers page](/international-cab-service)."),
      ],
    },
    {
      kind: "book",
      heading: "Plan your India journey with a private driver",
      blocks: [
        p("Whether it is the Taj Mahal, the Ganges or the village your family left generations ago, tell us where you want to go. We reply with a clear plan and a written fare."),
      ],
    },
  ],
  faqs: [
    { question: "Can you take us to our ancestral village in Uttar Pradesh?", answer: "Yes, if you have the village and district name. We provide the car and driver; we do not do genealogy research, so bring all the details you have." },
    { question: "How much does a private driver cost in India?", answer: "Outstation rates are ₹11 per km for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta, with driver allowance, tolls and taxes listed separately." },
    { question: "Is it better to drive or fly from Delhi to Varanasi?", answer: "Varanasi is about 820 km from Delhi. Most visitors fly and hire a car locally, but a road trip via Agra, Lucknow or Ayodhya is possible over two or more days." },
    { question: "What is the time difference between South Africa and India?", answer: "India is 3 hours 30 minutes ahead of South Africa." },
    { question: "Can I pay in rand?", answer: "Fares are in Indian rupees. Card payments are converted to rand by your bank." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No. The Taj Mahal is closed to visitors on Fridays." },
    { question: "Which car is best for a large family?", answer: "An Innova Crysta seats six to seven comfortably. For nine or more, a Tempo Traveller keeps everyone together." },
    { question: "Does India drive on the left like South Africa?", answer: "Yes, traffic in India keeps to the left." },
    { question: "Do you arrange cars for family weddings?", answer: "Yes. We provide multiple cars, Tempo Travellers and buses for airport pickups and transfers between hotels and venues." },
  ],
}
