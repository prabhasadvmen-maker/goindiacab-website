import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enUS: InternationalPage = {
  locale: "en-US",
  code: "us",
  country: "United States",
  short: "USA",
  flag: "🇺🇸",
  lang: "en",
  inlineLinks: true,
  related: ["en-CA", "en-GB", "es-MX", "en-AU"],
  h1: "Private Car with Driver in India for Travelers from the USA",
  h1Tagline: "Delhi Airport, the Taj Mahal, Rajasthan & Family Visits",
  metaTitle: "Private Driver in India for US Travelers – Delhi, Agra, Jaipur",
  metaDescription:
    "Americans visiting India: book a private car and driver from Delhi Airport for the Taj Mahal, Jaipur, family visits and weddings. Fixed rupee fares, sedan from ₹11/km, 24/7 help.",
  metaDescriptionShort: "Private driver for first-timers, family visits and weddings from the USA",
  primaryKeyword: "private driver India",
  secondaryKeywords: ["car and driver India", "Delhi airport transfer", "Taj Mahal day trip from Delhi", "Golden Triangle private driver"],
  intro:
    "Flying in from New York, Chicago, San Francisco or anywhere in the US? Book a private car and driver for your Delhi arrival, a Taj Mahal day trip or a full Golden Triangle loop, with the fare agreed before you travel. Check fares above or [text us on WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Why Americans hire a car and driver in India",
      blocks: [
        p("Renting a car and driving yourself, the way most Americans travel at home, is not practical in India. Traffic keeps to the left, lanes are suggestions, and highways are shared with trucks, tractors, motorbikes, cows and auto-rickshaws. US driver's licenses are also not enough on their own. That is why most visitors from the United States hire a **car with a professional driver**: you sit back, the driver handles the road, and you stop wherever you like."),
        p("Our American guests usually fall into three groups. **First-time visitors** come for the Taj Mahal and the Golden Triangle of Delhi, Agra and Jaipur. **Indian-American families** fly in to visit relatives, attend a wedding or show their children the places they grew up hearing about. **Business travelers** spend a week between Gurgaon, Noida and central Delhi. All three need dependable transport from the moment they land."),
        p("**Go India Cab** is a Delhi-based taxi company. We supply the car, the driver and a written fare in Indian rupees. We do not sell flights, hotels or tour packages, so you plan the trip your way and we handle the driving. Our booking team works in English and Hindi; drivers speak Hindi and varying levels of English, so tell us when you book if good English matters to you."),
      ],
    },
    {
      kind: "why",
      heading: "What you get",
      blocks: [
        ul(
          "**A car for your group only** – no shared shuttles or fixed tour-bus schedules.",
          "**A written fare before you travel** – kilometers, driver allowance, tolls, parking and state taxes listed separately.",
          "**Airport pickup with flight tracking** – long-haul delays and late-night arrivals are normal.",
          "**Flexible stops** – photos, restrooms, chai, a temple on the way.",
          "**Luggage stays in the car** while you visit monuments.",
          "**24/7 support** by phone and WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arriving at Delhi Airport from the US",
      blocks: [
        p("Flights from the US, nonstop or via Europe and the Gulf, land at **Terminal 3 of Indira Gandhi International Airport (IGI)**. Many arrive between midnight and 5 AM. After 15–20 hours of travel, a pre-booked pickup means no negotiating with drivers at the curb."),
        ol(
          "Clear immigration with your e-Visa (printed or on your phone) and collect your bags.",
          "Connect to airport Wi-Fi or use your US roaming plan and WhatsApp the driver; his number is in your confirmation.",
          "Meet him at the arrivals pickup area outside the terminal.",
          "Hotels in Aerocity are 10–15 minutes away; central Delhi and Gurgaon take 30–60 minutes."
        ),
        p("India is **10 hours 30 minutes ahead of US Eastern Time** in winter and 9 hours 30 minutes during daylight saving time; add three hours for the West Coast. Jet lag is real, so keep day one light. If you want to head straight to Agra, see the [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "city",
      heading: "Where to go",
      blocks: [
        h3("Delhi"),
        p("Old Delhi's Jama Masjid and Chandni Chowk, the Red Fort, Humayun's Tomb, Qutub Minar, India Gate and the Akshardham temple. A local package keeps the car with you all day; see [cab service in Delhi](/cab-service-in-delhi)."),
        h3("Agra and the Taj Mahal"),
        p("About 230 km (145 miles) from Delhi by the Yamuna Expressway, roughly four hours. **The Taj Mahal is closed on Fridays.** Foreign visitors pay ₹1,100 plus ₹200 to enter the main mausoleum. Our [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide) has a timetable, and the [best time to visit the Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi) page compares seasons."),
        h3("Jaipur"),
        p("The Pink City: Amber Fort, City Palace, Hawa Mahal and colorful bazaars, about 280 km from Delhi. Plan at least one night; see [Delhi to Jaipur cab](/delhi-to-jaipur-cab)."),
        h3("Rishikesh and Haridwar"),
        p("Yoga, the Ganges and the evening Ganga Aarti. [Rishikesh](/delhi-to-rishikesh-cab) is about 240 km north of Delhi."),
        h3("Amritsar"),
        p("The Golden Temple and the Wagah border ceremony, about 450 km from Delhi. Many Sikh-American families include it on a visit; see [Delhi to Amritsar](/delhi-to-amritsar-cab-service)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Distances and driving times",
      blocks: [
        table(
          ["Route", "Distance (approx.)", "Driving time", "Good to know"],
          [
            ["Delhi → Agra", "230 km / 145 mi", "3.5–4.5 hrs", "Expressway; Taj closed Fridays"],
            ["Agra → Jaipur via Fatehpur Sikri", "240 km / 150 mi", "5–6 hrs", "Stop at Fatehpur Sikri"],
            ["Jaipur → Delhi", "280 km / 175 mi", "5–6 hrs", "Can end at the airport"],
            ["Delhi → Rishikesh", "240 km / 150 mi", "6–7 hrs", "Slower through towns"],
            ["Delhi → Amritsar", "450 km / 280 mi", "7–8 hrs", "Long day; leave early"],
          ],
          "Approximate; depends on exact pickup and drop points."
        ),
        p("Average speeds are lower than on US interstates: outside the expressways, plan on 30–37 mph including breaks. A 280-mile day in India feels like a 400-mile day at home."),
        outstationRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "A 6-day Golden Triangle for first-time visitors",
      blocks: [
        ol(
          "Day 1 – Land in Delhi, rest at the hotel.",
          "Day 2 – Delhi sightseeing on an 8- or 10-hour local package.",
          "Day 3 – Drive to Agra, Agra Fort, sunset view of the Taj from Mehtab Bagh.",
          "Day 4 – Taj Mahal at sunrise, Fatehpur Sikri, evening in Jaipur.",
          "Day 5 – Jaipur: Amber Fort, City Palace, bazaars.",
          "Day 6 – Drive back to Delhi or straight to the airport for your flight home."
        ),
        p("We quote the whole loop as one round trip, which is cheaper than separate one-way rides. The same driver stays with you throughout; his daily **driver allowance** covers his meals and lodging, so you don't need to book anything for him."),
      ],
    },
    {
      kind: "other",
      heading: "Visiting family, weddings and NRI trips",
      blocks: [
        p("For Indian-American families, a trip home often means a busy calendar: airport pickups for relatives on different flights, visits across Delhi NCR, a wedding with events at several venues, and maybe a drive to the family's hometown in Punjab, Haryana or Uttar Pradesh. Tell us the dates and the number of guests, and we will suggest how many cars you need and where a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) or [bus](/bus-rental-in-delhi) makes more sense."),
        ul(
          "Separate pickups for guests arriving on different flights.",
          "Cars on standby for hotel-to-venue transfers during wedding events.",
          "Day trips for visiting relatives: Agra, Vrindavan, Haridwar.",
          "Long drives to hometowns, priced per kilometer with the return shown clearly."
        ),
        p("If your children were born in the US, a road trip is a great way to show them the country between family visits. Many families add the Golden Triangle or Rishikesh at the end."),
      ],
    },
    {
      kind: "corporate",
      heading: "Business travel in Delhi NCR",
      blocks: [
        p("Corporate offices are spread across Gurgaon, Noida, Greater Noida and central Delhi, and traffic between them can take well over an hour. If you have several meetings in a day, book a **local package** so the car waits for you between stops. See [taxi service in Gurgaon](/taxi-service-in-gurgaon) and [cab service in Noida](/popular-routes/cab-service-in-noida) for those areas."),
        localRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Choosing a vehicle",
      blocks: [
        ul(
          "**Sedan (Dzire or Etios):** 2–3 adults with two large suitcases. Compact by US standards.",
          "**Ertiga or Carens:** up to 6 people, or 4 with plenty of luggage.",
          "**Innova Crysta:** the closest to a US minivan in comfort; best for long days. See [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 to 26 seats for groups and wedding parties."
        ),
        p("Indian sedans have smaller trunks than American cars. Two people with two large checked bags and carry-ons fit; three adults with three large suitcases usually need an Ertiga or Innova."),
      ],
    },
    {
      kind: "other",
      heading: "Prices and payment",
      blocks: [
        p("All fares are in **Indian rupees (₹)**. If you pay by card, your bank converts to US dollars at its rate and may add a foreign transaction fee. **Included:** car, fuel, driver and the kilometers in your quote. **Shown separately:** driver allowance on multi-day trips, tolls, parking, state entry taxes, night charges and GST, unless your quote says otherwise. See [Delhi to Agra toll charges](/delhi-to-agra-toll-charges) for an example."),
        p("A small advance confirms the booking on our website; the balance is paid as agreed in your confirmation. The booking page shows which payment methods are available. If your US card is declined, message us on [WhatsApp](" + WA + ") and we will help."),
      ],
    },
    {
      kind: "other",
      heading: "Practical tips for Americans",
      blocks: [
        ul(
          "**Visa:** US citizens need a visa; apply for the e-Visa only on the official portal, indianvisaonline.gov.in, and check current rules before booking flights.",
          "**Best season:** October to March. December and January mornings bring fog that can delay flights and early drives. April to June is extremely hot on the plains.",
          "**Tipping:** not mandatory; many travelers tip the driver at the end of a multi-day trip if they are happy.",
          "**Water:** drink bottled or filtered water only.",
          "**Dress:** cover shoulders and knees at temples, mosques and gurdwaras; shoes come off at the entrance.",
          "**Phone:** check your US carrier's international plan, or buy an Indian SIM at an official store with your passport and visa."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Road safety and comfort",
      blocks: [
        p("The Yamuna Expressway is wide and smooth; NH-48 to Jaipur is busy with trucks. Our drivers cover these routes every week. Seat belts are fitted front and rear, and you can always ask the driver to slow down or take a break. On long days he stops every two to three hours. We plan routes to reach your hotel in daylight, because night highway driving is best avoided in India."),
        p("Child car seats are not standard in Indian taxis. If your children need one, bring a portable booster and mention it when booking."),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Enter your pickup, destination and date in the search box at the top, or send your itinerary on WhatsApp.",
          "Choose the vehicle and review the fare breakdown.",
          "Pay the advance to confirm.",
          "Get the driver's name, phone number and license plate before your trip."
        ),
        p("More about how we work with overseas visitors is on the [international travelers page](/international-cab-service). Traveling from Canada? See the [Canada page](/en-ca/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Guides for travelers from the USA",
      blocks: [
        p("Each guide below goes deeper into one part of the trip, with drive times, tickets, costs and tips written for American visitors."),
        ol(
          "[Delhi airport taxi for US travelers](/en-us/delhi-airport-taxi-for-us-travelers) – Terminal 3 pickup and late-night arrivals.",
          "[Delhi to Taj Mahal day trip](/en-us/delhi-to-taj-mahal-day-trip-for-us-travelers) – a one-day timetable, tickets and Fridays.",
          "[Golden Triangle private driver](/en-us/golden-triangle-private-driver-for-us-travelers) – a six-day Delhi, Agra and Jaipur loop.",
          "[Rajasthan road trip with a driver](/en-us/rajasthan-road-trip-with-driver-for-us-travelers) – Jaipur, Jodhpur, Jaisalmer and Udaipur.",
          "[Family visits and weddings in India](/en-us/indian-american-family-wedding-trips-with-driver) – cars for relatives and wedding events.",
          "[Business travel in Delhi NCR](/en-us/delhi-ncr-business-travel-driver-for-us-visitors) – Gurgaon, Noida and central Delhi.",
          "[Rishikesh, Haridwar and Varanasi](/en-us/rishikesh-haridwar-varanasi-trip-for-us-travelers) – yoga, Ganga Aarti and the ghats.",
          "[Private driver cost and payment](/en-us/private-driver-in-india-cost-for-us-travelers) – rates, inclusions and US cards.",
          "[First trip to India: a guide for Americans](/en-us/first-trip-to-india-guide-for-americans) – visa, jet lag, money and customs.",
          "[Sedan, Innova or Tempo Traveller](/en-us/sedan-innova-or-tempo-traveller-for-us-groups-in-india) – which vehicle fits your group."
        ),
      ],
    },
    {
      kind: "book",
      heading: "Book your private car and driver",
      blocks: [
        p("Send us your dates and the places you want to see. We reply with a written fare in rupees, the right vehicle and a pickup plan."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a private driver in India cost for US travelers?", answer: "Outstation rates are ₹11 per km for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta, with driver allowance, tolls and taxes listed separately. A full day in Delhi (8 hours, 80 km) starts at ₹2,000 in a sedan." },
    { question: "Can I pay in US dollars?", answer: "Fares are in Indian rupees. If you pay by card, your bank converts the amount to dollars." },
    { question: "Can you pick me up from a late-night flight?", answer: "Yes. Share your flight number; the driver tracks the arrival and meets you at Terminal 3." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No. The Taj Mahal is closed to visitors every Friday." },
    { question: "Can I drive myself in India with a US license?", answer: "It is not recommended for visitors. Traffic keeps left and road conditions are very different; hiring a driver is the practical option." },
    { question: "Do you provide cars for weddings?", answer: "Yes. We provide multiple cars, Tempo Travellers and buses for airport pickups and venue transfers." },
    { question: "Do the drivers speak English?", answer: "Our booking team speaks English. Drivers' English varies; tell us when booking if you need a driver who speaks good English." },
    { question: "What is the time difference between the US and India?", answer: "India is 10 hours 30 minutes ahead of US Eastern Time in winter and 9 hours 30 minutes ahead during daylight saving time." },
    { question: "How far is Agra from Delhi?", answer: "About 230 km (145 miles), around four hours on the Yamuna Expressway." },
  ],
}
