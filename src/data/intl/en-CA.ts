import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"
import { quickAnswers, moreSections, moreFaqs } from "./en-CA-more"

export const enCA: InternationalPage = {
  locale: "en-CA",
  code: "ca",
  country: "Canada",
  short: "Canada",
  flag: "🇨🇦",
  lang: "en",
  inlineLinks: true,
  related: ["en-US", "en-GB", "fr-FR", "en-AU"],
  h1: "NRI Taxi for Canadians: India by Private Car",
  h1Tagline: "",
  metaTitle: "NRI Taxi in India from Canada – Delhi to Punjab ₹11/km",
  metaDescription:
    "NRI taxi for Canadians: Delhi Airport to Punjab, Jalandhar, Ludhiana and Amritsar with driver. India taxi fares from ₹11/km, e-Visa fees and FAQs.",
  metaDescriptionShort: "Airport-to-Punjab drives, weddings and sightseeing for Canadian travellers",
  primaryKeyword: "NRI taxi Canada",
  secondaryKeywords: ["India taxi", "Delhi taxi", "taxi service in Jalandhar", "NRI taxi Delhi to Punjab"],
  intro:
    "Flying home from Toronto, Vancouver or Calgary? Book your **India taxi** before you leave: an **NRI taxi** from Delhi Airport to Punjab, a day car in Delhi or a fleet for a wedding, with the fare agreed in writing. Check fares above or [WhatsApp us](" + WA + ").",
  sections: [
    quickAnswers,
    {
      kind: "intro",
      heading: "From Canada to India: what most trips look like",
      blocks: [
        p("Canada is home to one of the largest Indian diasporas in the world, with especially strong roots in **Punjab**. For many Canadian families, a trip to India means landing in Delhi after a very long flight, driving six to eight hours to a village near [Ludhiana](/en-ca/delhi-to-punjab-nri-taxi), Jalandhar, Moga or Amritsar, and spending weeks with relatives, often around a **wedding** or a festival. Others are first-time visitors heading for the **Taj Mahal** and **Rajasthan**, or travellers continuing to the Himalayas."),
        p("These journeys work best with a **pre-booked car and professional driver**. After a long-haul flight nobody wants to haggle at the kerb or drive on Indian highways themselves. **Go India Cab** is a Delhi-based taxi company: we provide the car, the driver and a written fare in rupees. We are not a travel agency and do not book flights or hotels. Our booking team speaks English and Hindi; ask when booking if you need a driver with good English or one who speaks Punjabi."),
      ],
    },
    {
      kind: "why",
      heading: "Why Canadian families book with us",
      blocks: [
        ul(
          "**Airport to village in one go** – no transfers, no buses, luggage stays with you.",
          "**Fare agreed in advance** – per-kilometre rate, driver allowance, tolls and state taxes listed line by line.",
          "**Flight tracking** – delays on long-haul connections are common.",
          "**Several cars for weddings** – coordinated pickups for relatives arriving on different days.",
          "**Room for luggage** – choose an Ertiga or Innova Crysta for big suitcases and gifts.",
          "**24/7 support** by phone and WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Delhi Airport pickup after a long-haul flight",
      blocks: [
        p("Flights from Canada, nonstop or via Europe and the Gulf, arrive at **Terminal 3 of Indira Gandhi International Airport**. Share your flight number, the number of passengers and suitcases, and your final address. The driver tracks the flight and meets you at the arrivals pickup area."),
        p("India is **10 hours 30 minutes ahead of Toronto** in winter (9 hours 30 minutes during daylight saving) and **13 hours 30 minutes ahead of Vancouver** in winter (12 hours 30 minutes in summer). If you land at night and are heading to Punjab, consider resting a few hours at an airport hotel in Aerocity before the drive; we can pick you up there."),
        ol(
          "Clear immigration and customs; keep gifts and documents easy to reach.",
          "WhatsApp the driver from the airport Wi-Fi.",
          "Meet at the arrivals pickup area.",
          "For Punjab, the driver takes NH-44 north through Panipat, Karnal and Ambala."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Delhi to Punjab: distances and planning",
      blocks: [
        table(
          ["From Delhi Airport to", "Approx. distance", "Driving time"],
          [
            ["Chandigarh / Mohali", "260 km", "4.5–5.5 hrs"],
            ["Ludhiana", "320 km", "5.5–6.5 hrs"],
            ["Jalandhar / Phagwara", "380 km", "6.5–7.5 hrs"],
            ["Amritsar", "460 km", "7.5–8.5 hrs"],
          ],
          "Approximate. Village roads off the highway can add time, especially after dark."
        ),
        p("There are good stops on the way, such as the dhabas around Murthal, about an hour north of Delhi, known for parathas. On the return trip, start early so you reach the airport with plenty of time; international check-in at Delhi needs at least three hours, and long Punjab drives can be slowed by roadworks or fog."),
        p("See the route pages for [Delhi to Chandigarh](/delhi-to-chandigarh-cab), [Delhi to Ludhiana](/delhi-to-ludhiana-cab-service), [Delhi to Jalandhar](/delhi-to-jalandhar-cab-service) and [Delhi to Amritsar](/delhi-to-amritsar-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Wedding transport",
      blocks: [
        p("Punjabi weddings bring together relatives from Canada, the UK, the US and across India, often arriving on different days. We can plan the transport for the whole event:"),
        ul(
          "Airport pickups in Delhi for each group, timed to their flights.",
          "Drives from Delhi to the wedding town in Punjab or Haryana.",
          "Cars or [Tempo Travellers](/tempo-traveller-on-rent-in-delhi) for guests during the functions.",
          "A [bus](/bus-rental-in-delhi) for large baraat groups.",
          "Airport drops at the end, again timed per flight."
        ),
        p("Send us the dates, venues and approximate guest list early; the peak wedding months from November to February are busy for every transport company."),
      ],
    },
    {
      kind: "city",
      heading: "Sightseeing during your trip",
      blocks: [
        h3("Amritsar"),
        p("The [Golden Temple](/en-ca/golden-temple-amritsar-from-delhi), Jallianwala Bagh and the evening ceremony at the Attari–Wagah border, about 30 km from the city."),
        h3("Agra and the Taj Mahal"),
        p("About 230 km from Delhi. **The Taj Mahal is closed on Fridays.** Foreign passport holders pay ₹1,100 plus ₹200 for the main mausoleum; if you hold an OCI card, check at the counter which fee applies. See the [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide)."),
        h3("Jaipur"),
        p("About 280 km from Delhi; Amber Fort and the old city. See [Delhi to Jaipur cab](/delhi-to-jaipur-cab)."),
        h3("Himachal Pradesh"),
        p("From Punjab it is a short hop into the hills: [Dharamshala](/delhi-to-dharamshala-cab-service), [Dalhousie](/delhi-to-dalhousie-cab-service) and [Shimla](/delhi-to-shimla-cab) are popular breaks from the wedding rush."),
        h3("Delhi"),
        p("Gurdwara Bangla Sahib, India Gate, Humayun's Tomb and Chandni Chowk; see [cab service in Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Rates",
      blocks: [
        outstationRates(EN_RATES),
        localRates(EN_RATES),
        p("**Included:** car, fuel, driver and the quoted kilometres. **Separate:** driver allowance on multi-day trips, tolls, parking, state entry taxes (Haryana and Punjab are crossed on the way), night charges and GST, unless your quote says otherwise. One-way drives to Punjab are priced with the car's return to Delhi shown clearly."),
      ],
    },
    {
      kind: "other",
      heading: "First-time visitors from Canada",
      blocks: [
        p("If this is your first time in India and you have no family plans, the **Golden Triangle** of Delhi, Agra and Jaipur in five or six days is the classic introduction. Add [Rishikesh](/delhi-to-rishikesh-cab) for yoga and the Ganges, or [Udaipur](/delhi-to-udaipur-cab-service) for lakes and palaces. A car with driver lets you set your own pace, and the same driver stays with you for the whole trip."),
        ol(
          "Day 1 – Arrive in Delhi.",
          "Day 2 – Delhi sightseeing.",
          "Day 3 – Agra and the Taj Mahal.",
          "Day 4 – Fatehpur Sikri and on to Jaipur.",
          "Day 5 – Jaipur.",
          "Day 6 – Back to Delhi or the airport."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Choosing a vehicle",
      blocks: [
        ul(
          "**Sedan:** two or three adults with two large suitcases.",
          "**Ertiga or Carens:** up to six, or four with heavy luggage; popular for airport-to-Punjab runs.",
          "**Innova Crysta:** most comfortable for an eight-hour drive after a long flight; see [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 to 26 seats for extended family."
        ),
        p("Canadian families usually travel with two large checked bags each. For four adults, that is eight suitcases, which needs an Innova Crysta with a roof carrier or two vehicles. Tell us the exact count."),
      ],
    },
    {
      kind: "other",
      heading: "Payment and practical tips",
      blocks: [
        p("Fares are in **Indian rupees**; your bank converts card payments to Canadian dollars. A small advance confirms the booking and the balance is paid as agreed in your confirmation. The booking page shows the available payment methods; if your card is declined, message us on [WhatsApp](" + WA + ")."),
        ul(
          "**Visa or OCI:** Canadian citizens need a [visa](/en-ca/india-visa-for-canadians) or an OCI card; check current rules on the official portals before travelling.",
          "**Winter in Punjab:** December and January are cold and foggy; nights can approach freezing in rural areas, and fog slows highway driving.",
          "**Driving after dark:** we plan long drives to reach villages in daylight wherever possible.",
          "**Cash:** carry rupees for small purchases in villages.",
          "**Gurdwaras:** cover your head and remove shoes."
        ),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Enter pickup, destination and date above, or send your plan on WhatsApp.",
          "Choose the vehicle and check the fare.",
          "Pay the advance to confirm.",
          "Receive driver details before you fly."
        ),
        p("See the [international travellers page](/international-cab-service) for more, or the [USA page](/en-us/private-car-with-driver-delhi-india) if relatives are flying from the States."),
      ],
    },
    {
      kind: "other",
      heading: "Planning around Canadian time zones",
      blocks: [
        p("Arranging a car from Canada means working across a large time gap. India is **10 hours 30 minutes ahead of Toronto and Montreal** in winter and 9 hours 30 minutes during daylight saving time; from **Vancouver** the gap is 13 hours 30 minutes in winter and 12 hours 30 minutes in summer. A message sent in your evening reaches us in the Indian morning, so most bookings are confirmed overnight from your point of view."),
        p("Our team answers on WhatsApp around the clock, which helps when relatives in India also need to reach the driver. You can share the driver's number with family in Punjab so they can coordinate the pickup directly."),
      ],
    },
    {
      kind: "other",
      heading: "Gurdwaras and religious stops on the way",
      blocks: [
        p("Many Canadian families combine a Punjab trip with visits to important gurdwaras. In Delhi, **Bangla Sahib** and **Sis Ganj Sahib** are easy to include on an arrival or departure day. On the road north, families often stop at gurdwaras in Ambala or on the way to Anandpur Sahib and Kiratpur Sahib. In Amritsar, the Golden Temple is open day and night."),
        ul(
          "Tell us which gurdwaras you want to visit; we add the extra distance to the quote.",
          "The driver parks in the nearest permitted area; you walk the final stretch.",
          "Allow time for langar and for crowds on Gurpurab days.",
          "Cover your head and leave shoes at the shoe counter."
        ),
      ],
    },
    ...moreSections,
    {
      kind: "book",
      heading: "Book your car from Delhi Airport",
      blocks: [
        p("Tell us your flight, your destination in India and how many are travelling. We reply with a written fare in rupees and confirm the driver before you fly."),
      ],
    },
  ],
  faqs: [
    ...moreFaqs,
    { question: "How much is a taxi from Delhi Airport to Punjab?", answer: "It is priced per kilometre: ₹11 for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta, with tolls, state taxes and the car's return shown in your quote." },
    { question: "How long is the drive from Delhi Airport to Ludhiana?", answer: "About 320 km, usually 5.5 to 6.5 hours." },
    { question: "Can you arrange cars for a wedding in Punjab?", answer: "Yes: airport pickups, drives to the wedding town, cars and Tempo Travellers during functions, and airport drops." },
    { question: "Can I pay in Canadian dollars?", answer: "Fares are in Indian rupees. Card payments are converted by your bank." },
    { question: "What is the time difference between Canada and India?", answer: "India is 10 hours 30 minutes ahead of Toronto in winter and 13 hours 30 minutes ahead of Vancouver in winter; subtract one hour during daylight saving." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No. It is closed to visitors on Fridays." },
    { question: "Which car fits four adults with eight suitcases?", answer: "Usually an Innova Crysta with a roof carrier, or two vehicles. Tell us the exact luggage count when booking." },
    { question: "Can you pick us up at night?", answer: "Yes, at any hour. Night charges, if any, are shown in your quote." },
    { question: "Can the driver speak Punjabi?", answer: "Ask when booking; we will tell you whether a Punjabi-speaking driver is available for your dates." },
    { question: "How far is Ludhiana from Delhi Airport?", answer: "About 320 km, usually six to seven hours depending on traffic on the NH-44." },
    { question: "Can relatives in India coordinate with the driver?", answer: "Yes. Share the driver's number with them once you receive it, and they can call or message him directly." },
    { question: "Is Murthal a good lunch stop on the way to Punjab?", answer: "Yes. The dhabas at Murthal, about 50 km from Delhi on the NH-44, are a popular breakfast or lunch stop for parathas. Tell the driver if you want to stop." },
    { question: "Do you offer cars for the whole wedding week?", answer: "Yes. We can keep one or more cars with drivers for several days and quote the full week in advance." },
  ],
}
