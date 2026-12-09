import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enNP: InternationalPage = {
  locale: "en-NP",
  code: "np",
  country: "Nepal",
  short: "Nepal",
  flag: "🇳🇵",
  lang: "en",
  inlineLinks: true,
  related: ["en-LK", "en-MV", "en-MY", "th-TH"],
  h1: "Taxi and Car with Driver in Delhi for Travellers from Nepal",
  h1Tagline: "Airport, Station, Hospital & Pilgrimage Trips",
  metaTitle: "Delhi Taxi for Nepali Travellers – Airport, Hospital & Haridwar Trips",
  metaDescription:
    "Coming to Delhi from Kathmandu? Book a taxi from Delhi Airport or Anand Vihar, a car for hospital days, or a trip to Haridwar, Rishikesh and Vrindavan. Fares in INR.",
  metaDescriptionShort: "Airport, hospital and pilgrimage cabs in Delhi for Nepali visitors",
  primaryKeyword: "taxi from Delhi airport",
  secondaryKeywords: ["car hire Delhi", "Delhi to Haridwar taxi", "hospital transfer Delhi", "Delhi railway station taxi"],
  intro:
    "Nepali travellers come to Delhi for treatment, study, work, family visits and pilgrimage. Book a taxi from the airport or station, a car for a full day of appointments, or a trip to Haridwar, with the fare fixed in advance. [WhatsApp us](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Delhi travel made simple for visitors from Nepal",
      blocks: [
        p("Few countries are as closely connected to India as Nepal. Nepali citizens do not need a visa to enter India, Indian rupees are widely used in Nepal, and families on both sides of the border travel back and forth for weddings, festivals and medical care. Delhi is one of the main destinations: for its large hospitals, its universities, as a stop on the way to pilgrimage sites, and for flights onward to the rest of the world."),
        p("What often makes the trip tiring is not the flight or the bus, but the last part: finding a reliable taxi at the airport or station, getting to an unfamiliar hospital, or arranging a car for a family pilgrimage. **Go India Cab** is a Delhi taxi company that handles exactly this part. We provide a car, a driver and a fare in Indian rupees agreed before the trip."),
      ],
    },
    {
      kind: "why",
      heading: "Why Nepali families book with us",
      blocks: [
        ul(
          "**Pickup at the airport or station** – IGI Terminal 3 for flights from Kathmandu, or any Delhi railway station and Anand Vihar.",
          "**Hospital days covered** – the car waits while you complete appointments and tests.",
          "**Pilgrimage trips** – Haridwar, Rishikesh, Vrindavan and beyond in a comfortable family car.",
          "**Price in rupees, agreed first** – tolls and parking shown separately, no bargaining at the kerb.",
          "**Hindi and English support** – our team is available 24x7 by phone and WhatsApp.",
          "**Room for families** – Ertiga, Innova and Tempo Traveller for groups."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arriving by air, train or bus",
      blocks: [
        h3("By air from Kathmandu"),
        p("International flights arrive at **Terminal 3 of Indira Gandhi International Airport**. Share your flight number and we track the arrival. The driver meets you at the arrivals pickup area. India is **15 minutes behind Nepal**, so adjust your watch on landing."),
        h3("By train or bus"),
        p("Many travellers reach Delhi by train from the border towns or by long-distance bus. Trains arrive at New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar Terminal, and many buses at Anand Vihar ISBT or Kashmere Gate. Tell us which station and train or bus, and the driver will wait at the exit. Late-night arrivals are common; pre-booking avoids searching for a taxi at 2 AM."),
        h3("Identity documents"),
        p("Nepali citizens do not need an Indian visa, but airlines and hotels ask for identity documents. Carry your passport or another identity document accepted by the airline and the hotel, and keep photocopies."),
      ],
    },
    {
      kind: "city",
      heading: "Medical visits in Delhi",
      blocks: [
        p("Delhi's large hospitals are spread across south Delhi, Saket, Okhla, Gurgaon and Noida, and a single treatment often involves several visits. The simplest way to manage these days is a **local package**: the car stays with you for 8 hours and 80 km, or 10 hours and 100 km, and waits between the hospital, the pharmacy and your hotel."),
        localRates(EN_RATES),
        p("We provide cars with drivers, not ambulances or medical staff. For patients who need a stretcher or oxygen, book an ambulance through the hospital. For hospitals outside central Delhi, see [taxi service in Gurgaon](/taxi-service-in-gurgaon) and [cab service in Noida](/popular-routes/cab-service-in-noida)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Pilgrimage trips from Delhi",
      blocks: [
        p("Many Nepali families combine a Delhi visit with a pilgrimage. These are the trips we drive most often:"),
        table(
          ["Destination", "Approx. distance from Delhi", "Highlights"],
          [
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "220 km", "Har Ki Pauri, evening Ganga Aarti"],
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "240 km", "Ram Jhula, Laxman Jhula, ashrams"],
            ["[Vrindavan](/delhi-to-vrindavan-cab-service) and Mathura", "160–180 km", "Banke Bihari, Prem Mandir, Krishna Janmabhoomi"],
            ["[Kedarnath](/delhi-to-kedarnath-cab-service) (road head)", "Long hill journey", "Char Dham season only, roughly May–October"],
            ["[Ayodhya](/delhi-to-ayodhya-cab-service)", "690 km", "Ram temple; often combined with Varanasi"],
            ["[Varanasi](/delhi-to-varanasi-cab-service)", "820 km", "Kashi Vishwanath, Ganga ghats"],
          ],
          "Approximate distances. Hill routes depend on weather and road conditions."
        ),
        outstationRates(EN_RATES),
        p("For Char Dham journeys, book early: the season is short and the roads to Kedarnath and Badrinath need an experienced hill driver and a strong vehicle such as an Innova Crysta."),
      ],
    },
    {
      kind: "other",
      heading: "A typical week in Delhi for a Nepali family",
      blocks: [
        p("Every family's plan is different, but many of the trips we drive for Nepali visitors follow a similar shape. Here is an example for a family of four that comes to Delhi for a medical check-up and adds a short pilgrimage:"),
        table(
          ["Day", "Plan", "What to book"],
          [
            ["1", "Arrive at IGI Terminal 3 or Anand Vihar, check in near the hospital", "One-way pickup"],
            ["2", "Hospital registration, consultation and tests", "8 hr / 80 km local package"],
            ["3", "Reports and follow-up, pharmacy, shopping", "8 hr / 80 km local package"],
            ["4", "Rest day", "No booking"],
            ["5–6", "Haridwar and Rishikesh, one night by the Ganga", "Outstation round trip"],
            ["7", "Final appointment and departure", "Local package or airport drop"],
          ],
          "An example only; we quote each day separately so you can change the plan as needed."
        ),
        p("Booking day by day keeps costs under control: you pay only for the days you actually use the car, and if the doctor asks you to stay longer, you simply add another day."),
      ],
    },
    {
      kind: "other",
      heading: "Choosing a car for your family",
      blocks: [
        ul(
          "**Sedan (Dzire or similar):** up to four people with two suitcases; the most economical choice for airport and hospital trips.",
          "**Ertiga or Carens:** six seats, higher seating that is easier for older parents to get in and out of.",
          "**Innova or Innova Crysta:** the most comfortable option for long pilgrimage drives and hill roads.",
          "**Tempo Traveller:** 9 to 26 seats for larger family groups or village associations travelling together; see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("If you are carrying gifts, bedding or a lot of shopping home, choose one size larger than the number of passengers suggests."),
      ],
    },
    {
      kind: "other",
      heading: "Onward travel from Delhi",
      blocks: [
        p("Delhi is also a transit city for Nepali travellers. Some fly onward to the Gulf, Europe or East Asia; others continue by train to Gorakhpur or other border towns. If you have a long gap between arrival and an onward flight or train, a short local package lets you rest at a hotel or visit relatives in the city instead of waiting at the terminal. We can also drive you between Delhi Airport and railway stations, or between Terminal 1 and Terminal 3 if your connection changes terminals."),
        p("For travellers continuing to Uttar Pradesh by road, see [Delhi to Lucknow](/delhi-to-lucknow-cab-service) and [Delhi to Varanasi](/delhi-to-varanasi-cab-service). These are long drives, usually planned with an early start or an overnight stop."),
      ],
    },
    {
      kind: "other",
      heading: "Haridwar and Rishikesh by car: what to expect",
      blocks: [
        p("The road from Delhi to Haridwar runs through Meerut, Muzaffarnagar and Roorkee. Most of it is a four-lane highway, but traffic through the towns can be slow, so plan for five to six hours. Leaving Delhi at 6 AM puts you in Haridwar by lunchtime, with time to check in, rest and walk to Har Ki Pauri for the evening aarti."),
        ul(
          "**Parking near the ghats:** cars cannot reach Har Ki Pauri itself. The driver drops you at the nearest point the police allow and waits in a paid parking area.",
          "**Festival crowds:** during Kanwar Yatra (usually July) the highway is partly closed and traffic is diverted; avoid those dates if possible.",
          "**Rishikesh:** 25 km beyond Haridwar. Laxman Jhula and Ram Jhula are pedestrian bridges, so expect to walk from the parking area.",
          "**Return journey:** start back before noon if you want to reach Delhi before dark."
        ),
        p("A two-day round trip, with one night in Haridwar or Rishikesh, is relaxed for most families. Older travellers often prefer this to a single long day."),
      ],
    },
    {
      kind: "other",
      heading: "Mathura and Vrindavan",
      blocks: [
        p("For devotees of Lord Krishna, Mathura and Vrindavan are only about three to four hours from Delhi on the Yamuna Expressway. A day trip can include Krishna Janmabhoomi in Mathura, the Banke Bihari temple and the evening lights of Prem Mandir in Vrindavan. Temple timings change with the season and close for a few hours in the afternoon, so ask the driver to plan the order of visits around them. Agra is about 60 km further, so some families combine Vrindavan and the Taj Mahal over two days."),
      ],
    },
    {
      kind: "other",
      heading: "Students and workers moving to Delhi",
      blocks: [
        p("If you are coming to Delhi to study or work, the first trip usually involves more luggage than a taxi app expects: suitcases, bedding and boxes. Book an Ertiga or Innova from the airport or station so everything fits in one trip, and tell us the address of your hostel or flat in advance. Parents who come along to help settle in often book a local package for the next day for shopping and paperwork."),
      ],
    },
    {
      kind: "other",
      heading: "Money and payment",
      blocks: [
        p("All our fares are in **Indian rupees**. Because the Nepali rupee is pegged to the Indian rupee at a fixed rate of about 1.6 to 1, it is easy to work out the cost in your own currency. Carry Indian rupees in cash for small expenses; many shops in Delhi also accept UPI payments, but these may not work with Nepali bank accounts."),
        p("You can confirm a booking with the advance on our booking page. If your card or payment method does not work, contact us on WhatsApp and we will tell you what other options are available for your booking."),
      ],
    },
    {
      kind: "other",
      heading: "Useful tips",
      blocks: [
        ul(
          "**Winter in Delhi:** December and January nights can drop below 8°C and the air can be smoky; bring warm clothes and a mask.",
          "**Summer heat:** May and June often exceed 40°C; plan outdoor visits early in the morning.",
          "**Festivals:** during Dashain and Tihar, flights between Delhi and Kathmandu are busy, and during Diwali Delhi traffic is heavy; book cars early.",
          "**Pilgrimage timings:** Har Ki Pauri's aarti is at sunset; reach Haridwar by mid-afternoon to find a good spot.",
          "**Phone:** an Indian SIM requires identity documents; Nepali roaming works but can be costly."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Safety, comfort and support",
      blocks: [
        p("Our drivers are professional and drive Delhi and the Haridwar highway regularly. Seat belts are fitted, and you can ask the driver to stop for tea, prayers or a rest at any time. On long trips he takes breaks every two to three hours. If anything is wrong with the car or the driver, call the 24x7 number in your confirmation; we would much rather solve it during the trip than hear about it afterwards."),
        p("Before the trip, you receive the driver's name, mobile number and the car's registration number by SMS or WhatsApp. Share these with a family member at home if you like, especially for late-night arrivals."),
      ],
    },
    {
      kind: "other",
      heading: "Seeing Delhi and Agra",
      blocks: [
        p("Even on a short visit, a day of sightseeing is easy to add. A Delhi city day covers Akshardham, India Gate, Lotus Temple and Qutub Minar. The Taj Mahal is about 230 km away and makes a long day trip; it is closed on Fridays. Read the [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide) for timings, and the [Delhi to Agra cab service](/delhi-to-agra-cab-service) page for fares."),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Enter your pickup (airport, station or address), your destination and the date in the search box above.",
          "Choose the car that fits your family and luggage.",
          "Confirm with the advance shown on the booking page.",
          "Receive the driver's name, number and car details before pickup."
        ),
        p("More information for visitors from other countries is on our [international travellers page](/international-cab-service)."),
      ],
    },
    {
      kind: "book",
      heading: "Book your Delhi taxi or pilgrimage car",
      blocks: [
        p("Tell us when you arrive and where you need to go. We reply with a fixed fare in rupees and a confirmed driver, so your time in Delhi starts smoothly."),
      ],
    },
  ],
  faqs: [
    { question: "Do Nepali citizens need a visa to visit India?", answer: "No. Nepali citizens do not need a visa for India, but carry your passport or another identity document accepted by your airline and hotel." },
    { question: "Can you pick me up from Anand Vihar or a Delhi railway station?", answer: "Yes. Tell us the station and your train or bus, and the driver will wait at the exit." },
    { question: "How much does a full day with a car in Delhi cost?", answer: "An 8-hour, 80 km local package starts at ₹2,000 for a sedan, ₹2,500 for an Ertiga and ₹3,000 for an Innova." },
    { question: "How far is Haridwar from Delhi?", answer: "About 220 km. The drive usually takes 5 to 6 hours, longer during festivals." },
    { question: "Can I pay in Nepali rupees?", answer: "Our fares are in Indian rupees. The Nepali rupee is pegged at about 1.6 to one Indian rupee, so the conversion is simple." },
    { question: "What is the time difference between Nepal and India?", answer: "India is 15 minutes behind Nepal." },
    { question: "Will the car wait at the hospital?", answer: "Yes, on a local package the car waits between stops. Parking is added at actual cost." },
    { question: "Do you have cars for Char Dham Yatra?", answer: "Yes, during the season. We recommend an Innova Crysta and an early booking because hill drivers are in high demand." },
    { question: "Can you pick us up at night?", answer: "Yes. We pick up from the airport, railway stations and bus terminals at any hour. Night charges, if any, are shown in your quote." },
    { question: "Can we book a car for just one hospital day?", answer: "Yes. Book a single local package for the day of your appointment; you do not need to book the whole week." },
    { question: "Can a large family travel together?", answer: "Yes. An Innova Crysta seats six to seven, and Tempo Travellers carry 9 to 26 people." },
  ],
}
