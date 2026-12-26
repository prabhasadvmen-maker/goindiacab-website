import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enSG: InternationalPage = {
  locale: "en-SG",
  code: "sg",
  country: "Singapore",
  short: "Singapore",
  flag: "🇸🇬",
  lang: "en",
  inlineLinks: true,
  related: ["en-MY", "id-ID", "en-AU", "ko-KR"],
  h1: "Delhi Taxi with Driver for Singapore Travellers",
  h1Tagline: "Airport, Business & Taj Mahal",
  metaTitle: "India Cab Booking from Singapore | Delhi Taxi with Driver",
  metaDescription:
    "From Singapore to Delhi: book a car with driver for airport transfers, Gurgaon and Noida meetings, and weekend trips to the Taj Mahal or Jaipur. Rupee fares, 24/7 support.",
  metaDescriptionShort: "Business transport and short breaks in Delhi for Singapore travellers",
  primaryKeyword: "car with driver Delhi",
  secondaryKeywords: ["Delhi airport transfer", "Gurgaon chauffeur", "Taj Mahal weekend trip", "hourly car rental Delhi"],
  intro:
    "Flying Changi to Delhi for meetings, a family visit or a long weekend? Book a car with driver for the airport, a full day of meetings in Gurgaon or a quick Taj Mahal trip, with the fare agreed upfront. See fares above or [WhatsApp us](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Short trips that need reliable transport",
      blocks: [
        p("Delhi is about a six-hour flight from Singapore, close enough for a three-day business trip or a long weekend. Singaporean travellers usually come with a tight schedule: a client meeting in Gurgaon, a site visit in Noida, dinner in South Delhi, and perhaps one free day for the **Taj Mahal**. Singaporeans of Indian origin also visit family, attend weddings or make a pilgrimage to Haridwar, Rishikesh or Amritsar."),
        p("Delhi NCR is spread out, and traffic between Gurgaon, Noida and central Delhi can easily take an hour or more. Coming from Singapore's efficient public transport and taxis, this is often the biggest surprise. A **pre-booked car with driver** that waits for you between appointments takes the uncertainty away."),
        p("**Go India Cab** is a Delhi-based taxi company. We provide the car, the driver and a written rupee fare. We are not a travel agency. Our team works in English and Hindi; drivers speak Hindi and varying levels of English, so tell us if you need a driver with good English."),
      ],
    },
    {
      kind: "why",
      heading: "Why book with us",
      blocks: [
        ul(
          "**Car waits between meetings** on an hourly package.",
          "**Known cost** – published hourly packages and per-km rates, with tolls and parking shown separately.",
          "**Airport pickup with flight tracking**, including late-night arrivals.",
          "**Weekend trips** to Agra and Jaipur without joining a tour group.",
          "**Cars for families and groups** visiting relatives or attending weddings.",
          "**24/7 support** by phone and WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Delhi Airport transfers",
      blocks: [
        p("Flights from Singapore land at **Terminal 3 of Indira Gandhi International Airport**. India is **2 hours 30 minutes behind Singapore**, so an evening departure from Changi lands in Delhi late at night local time. That is exactly when a confirmed pickup is most useful."),
        table(
          ["From Delhi Airport T3 to", "Typical drive"],
          [
            ["Aerocity hotels", "10–15 minutes"],
            ["Gurgaon Cyber City / Golf Course Road", "30–60 minutes"],
            ["Connaught Place / central Delhi", "35–60 minutes"],
            ["Noida sectors", "60–90 minutes"],
          ],
          "Varies with traffic; peak hours are roughly 8–11 AM and 5–9 PM."
        ),
        p("For the return, allow plenty of time: leave Gurgaon or central Delhi at least four hours before an international departure during peak hours."),
      ],
    },
    {
      kind: "corporate",
      heading: "Business days in Gurgaon, Noida and Delhi",
      blocks: [
        p("For a day of meetings, an **hourly package** is usually best: the car is yours for 8 hours and 80 km, or 10 hours and 100 km, and the driver waits while you are in meetings. If the day runs over, extra hours and kilometres are charged at the published rates. Our [Delhi business travel and airport transfer guide](/en-sg/delhi-business-travel-airport-transfer) plans the whole visit."),
        localRates(EN_RATES),
        ul(
          "**Gurgaon:** Cyber City, Golf Course Road, Udyog Vihar. See [taxi service in Gurgaon](/taxi-service-in-gurgaon).",
          "**Noida and Greater Noida:** IT parks and exhibition venues. See [cab service in Noida](/popular-routes/cab-service-in-noida).",
          "**Faridabad:** industrial areas. See [taxi service in Faridabad](/taxi-service-in-faridabad).",
          "**Central Delhi:** Connaught Place, embassies in Chanakyapuri, Nehru Place."
        ),
        p("Need a company invoice? Mention it when booking and send us your company details. For worked budgets, see [private driver cost in India](/en-sg/private-driver-in-india-cost)."),
      ],
    },
    {
      kind: "other",
      heading: "One free day: the Taj Mahal",
      blocks: [
        p("If your meetings leave one day free, the Taj Mahal is the obvious choice. Agra is about 230 km from Delhi by the Yamuna Expressway, roughly four hours each way. A typical plan:"),
        ol(
          "Leave Delhi or Gurgaon around 6 AM.",
          "Reach the Taj Mahal by 10 AM; spend two to three hours.",
          "Lunch, then Agra Fort.",
          "Leave Agra by 3 PM and be back in Delhi by 7–8 PM."
        ),
        p("**The Taj Mahal is closed on Fridays**, so plan for Saturday or Sunday. Foreign visitors pay ₹1,100 plus ₹200 for the main mausoleum. See [Delhi to Agra same-day return taxi](/delhi-to-agra-same-day-return-taxi) and the [one-day trip guide](/delhi-to-agra-one-day-trip-guide). Planning from Singapore? Follow our [Taj Mahal day trip plan](/en-sg/taj-mahal-day-trip-from-delhi), or add Jaipur with the [Golden Triangle guide](/en-sg/golden-triangle-tour-with-driver-from-singapore)."),
      ],
    },
    {
      kind: "city",
      heading: "Long-weekend ideas",
      blocks: [
        h3("Jaipur"),
        p("About 280 km from Delhi; two days for Amber Fort, City Palace and the bazaars. See [Delhi to Jaipur cab](/delhi-to-jaipur-cab) and our [Jaipur and Rajasthan road trip guide](/en-sg/jaipur-rajasthan-road-trip)."),
        h3("Rishikesh and Haridwar"),
        p("Yoga, the Ganges and the evening Ganga Aarti, about 220–240 km north. See [Delhi to Rishikesh](/delhi-to-rishikesh-cab) and [Delhi to Haridwar](/delhi-to-haridwar-cab-service). For the full pilgrimage, read [Char Dham Yatra from Singapore](/en-sg/char-dham-yatra-from-singapore)."),
        h3("Amritsar"),
        p("The Golden Temple, about 450 km from Delhi; many travellers take the train or fly and book a local car. See [Delhi to Amritsar](/delhi-to-amritsar-cab-service) and our [Golden Temple trip guide](/en-sg/golden-temple-amritsar-trip)."),
        h3("Vrindavan and Mathura"),
        p("Krishna temples about 160–180 km from Delhi, easy to combine with Agra. See [Delhi to Vrindavan](/delhi-to-vrindavan-cab-service)."),
        h3("Delhi itself"),
        p("Old Delhi food walks, Humayun's Tomb, Lodhi Garden, Hauz Khas and the Akshardham temple. See [cab service in Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Outstation rates",
      blocks: [
        outstationRates(EN_RATES),
        p("**Included:** car, fuel, driver and the quoted kilometres. **Separate:** driver allowance on overnight trips, tolls, parking, state entry taxes, night charges and GST, unless stated. Toll costs on the Agra route are explained on our [Delhi to Agra toll charges](/delhi-to-agra-toll-charges) page."),
      ],
    },
    {
      kind: "other",
      heading: "Family visits and weddings",
      blocks: [
        p("Indian-origin Singaporean families often have a packed calendar on a short trip: relatives across Delhi NCR, a wedding with events in different venues, and perhaps a temple visit. One car on a local package can cover several family visits in a day. For weddings, we can arrange several cars or a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) for guests, with airport pickups timed to each flight."),
      ],
    },
    {
      kind: "other",
      heading: "Choosing a vehicle",
      blocks: [
        ul(
          "**Sedan:** one to three business travellers with luggage; the most economical.",
          "**Ertiga or Carens:** up to six, or a family with bags.",
          "**Innova Crysta:** more space and comfort for senior executives or long drives; see [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 to 26 seats for delegations and groups."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Payment and practical tips",
      blocks: [
        p("Fares are in **Indian rupees**; your bank converts card payments to Singapore dollars. A small advance confirms the booking; the balance is paid as agreed in your confirmation. The booking page shows the available payment methods; if your card is declined, [WhatsApp us](" + WA + ")."),
        ul(
          "**Visa:** check the current Indian visa or e-Visa rules for your passport on the official portal, indianvisaonline.gov.in, or read our [India visa guide for Singaporeans](/en-sg/india-visa-first-trip-guide-for-singaporeans).",
          "**Air quality:** November and December can bring poor air in Delhi; carry a mask if you are sensitive.",
          "**Weather:** Delhi winters are cold for Singaporeans, around 5–8°C at night in December and January; bring a jacket.",
          "**Traffic:** schedule meetings with buffers; an hour between Gurgaon and Noida is normal.",
          "**Cash:** carry some rupees for small purchases."
        ),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Enter pickup, destination and date above, or send your meeting schedule on WhatsApp.",
          "Choose the vehicle and package.",
          "Pay the advance to confirm.",
          "Receive the driver's name, phone number and car details before you land."
        ),
        p("See the [international travellers page](/international-cab-service), or the [Malaysia page](/en-my/private-car-with-driver-delhi-india) if colleagues are flying from Kuala Lumpur."),
      ],
    },
    {
      kind: "other",
      heading: "Planning from Singapore",
      blocks: [
        p("Flights from Changi to Delhi take about five and a half to six hours, and there are several departures a day. India is **2 hours 30 minutes behind Singapore**, so an evening departure from Changi lands in Delhi late at night local time. Book your arrival car in advance; it is the simplest way to reach a hotel in Aerocity or Gurgaon after midnight."),
        p("Because the trip is short, many Singapore travellers send their whole schedule in one WhatsApp message: arrival flight, meeting addresses for each day, the free day, and the departure flight. We reply with one quote that covers all of it, with each day listed separately."),
      ],
    },
    {
      kind: "other",
      heading: "What is different from Singapore",
      blocks: [
        ul(
          "**Traffic is unpredictable:** a 20 km trip across Delhi NCR can take 40 minutes or two hours; add buffer before important meetings.",
          "**Addresses are approximate:** office parks and sectors in Gurgaon and Noida have similar names. Share a Google Maps pin with the driver.",
          "**Air quality:** in November and December Delhi's air can be poor; many visitors carry masks.",
          "**Cash still helps:** cards and UPI are common in cities, but small cash is useful for parking or tips.",
          "**Weather swings:** Delhi winters are much colder than Singapore, around 5–8°C at night in January; summers are drier and hotter, often above 40°C."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Visiting relatives in Delhi and the north",
      blocks: [
        p("Some Singaporeans of Indian origin have family in Delhi, Punjab or Uttar Pradesh. A full-day local package lets you visit several homes in one day without waiting for app taxis between each stop. For trips to Punjab, Chandigarh or Lucknow, we quote by the kilometre and keep the same driver for the whole visit. See [Delhi to Chandigarh](/delhi-to-chandigarh-cab) and [Delhi to Lucknow](/delhi-to-lucknow-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Before your departure flight",
      blocks: [
        p("On the last day, many Singapore travellers fit in one more meeting before flying home. Plan the airport transfer with care: from Gurgaon allow 45–90 minutes, from Noida 60–120 minutes in evening traffic, and arrive at Terminal 3 about three hours before an international flight. If the last meeting runs late, message the driver; he can wait outside and drive straight to the airport with your luggage already in the car."),
      ],
    },
    {
      kind: "book",
      heading: "Book your Delhi car and driver",
      blocks: [
        p("Send us your flight and your schedule. We reply with a written fare in rupees and confirm the driver before you leave Singapore."),
      ],
    },
  ],
  faqs: [
    { question: "How much is a car with driver for a full day in Delhi?", answer: "An 8-hour, 80 km package starts at ₹2,000 for a sedan, ₹2,500 for an Ertiga and ₹3,500 for an Innova Crysta. Tolls and parking are extra." },
    { question: "How long does it take from Delhi Airport to Gurgaon?", answer: "Usually 30 to 60 minutes, longer at peak hours." },
    { question: "Can I visit the Taj Mahal and return the same day?", answer: "Yes. Leave around 6 AM and you will be back in Delhi by about 7–8 PM. The Taj Mahal is closed on Fridays." },
    { question: "What is the time difference between Singapore and India?", answer: "India is 2 hours 30 minutes behind Singapore." },
    { question: "Can I pay in Singapore dollars?", answer: "Fares are in Indian rupees; your bank converts card payments." },
    { question: "Will the driver wait during my meetings?", answer: "Yes, on an hourly package the driver waits between stops." },
    { question: "Can I get an invoice for my company?", answer: "Mention it when booking and send your company details; we will tell you what we can provide." },
    { question: "Do you pick up from late-night flights?", answer: "Yes, at any hour. Share your flight number so the driver can track the arrival." },
    { question: "Is Noida far from Gurgaon?", answer: "Around 50 km; in traffic it can take 60 to 90 minutes." },
    { question: "How long is the flight from Singapore to Delhi?", answer: "Roughly five and a half to six hours non-stop." },
    { question: "Can the car hold my luggage during meetings?", answer: "Yes. With a local package the driver waits, and your bags stay in the locked car." },
    { question: "Can you collect me from a hotel in Aerocity at 5 a.m.?", answer: "Yes, we operate 24 hours. Early-morning pickups may attract a night charge, which is shown on your quote." },
    { question: "Can I book only the airport transfers?", answer: "Yes. Airport transfers can be booked on their own, without a full-day package." },
  ],
}
