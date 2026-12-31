import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enGB: InternationalPage = {
  locale: "en-GB",
  code: "gb",
  country: "United Kingdom",
  short: "UK",
  flag: "🇬🇧",
  lang: "en",
  inlineLinks: true,
  related: ["en-IE", "en-US", "fr-FR", "de-DE"],
  h1: "Car and Driver in India for UK Travellers",
  h1Tagline: "Golden Triangle, Punjab, Rajasthan & the Himalayan Foothills",
  metaTitle: "Car and Driver Hire in India from the UK – Delhi, Agra, Amritsar",
  metaDescription:
    "UK travellers: hire a car with driver from Delhi Airport for the Taj Mahal, Rajasthan, Amritsar and Shimla. Fixed rupee fares, sedan from ₹11/km, 24/7 support.",
  metaDescriptionShort: "Car and driver hire for British holidaymakers and diaspora visits",
  primaryKeyword: "car and driver hire India",
  secondaryKeywords: ["private driver India", "Delhi airport transfer", "Amritsar from Delhi by car", "Rajasthan tour with driver"],
  intro:
    "Flying from Heathrow, Manchester or Birmingham to Delhi? Hire a car and driver for the airport, the Taj Mahal, a Rajasthan road trip or a visit to family in Punjab, with the fare agreed in advance. See prices above or [message us on WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "India by road, the British way",
      blocks: [
        p("The UK has one of the oldest links with India of any country, and British visitors arrive with very different plans. Some are on a first holiday: the **Taj Mahal**, the forts of **Rajasthan** and a few days of yoga in **Rishikesh**. Many British Indians return to **Punjab**, Haryana, Gujarat or Uttar Pradesh for family, weddings and festivals. Others trace history: the hill station of **Shimla**, once the British summer capital, or the old cantonments and colonial buildings of [New Delhi](/en-gb/delhi-taxi-service-for-uk-visitors)."),
        p("India drives on the left, as in Britain, but that is where the similarity ends. Roundabouts, lane discipline and motorway habits do not translate, and highways carry everything from tractors to cattle. A **car with a professional driver** is how most UK visitors travel between cities."),
        p("**Go India Cab** is a taxi company based in Delhi. We provide the car, the driver and a written quote in rupees. We do not sell package holidays or hotels; you set the route, and we do the driving. Our team speaks English and Hindi; if you need a driver with good English or one who speaks Punjabi, ask when booking."),
      ],
    },
    {
      kind: "why",
      heading: "Why book a car and driver",
      blocks: [
        ul(
          "**Your own car** – stop for photos, a dhaba lunch or a detour whenever you like.",
          "**Fare in writing** – kilometres, driver allowance, tolls, parking and state taxes itemised.",
          "**Airport pickup with flight tracking** – early-morning arrivals from London are common.",
          "**Same driver throughout** a multi-day trip.",
          "**Room for luggage and gifts** on family visits.",
          "**24/7 support** by phone and WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arriving in Delhi from the UK",
      blocks: [
        p("Nonstop flights from London and connections via the Gulf land at **Terminal 3, Indira Gandhi International Airport**. Many overnight flights arrive in the early morning, which is ideal for a straight transfer to your hotel or onwards to [Agra](/en-gb/delhi-to-agra-taxi-for-uk-travellers) or [Punjab](/en-gb/delhi-to-punjab-taxi-from-uk)."),
        ol(
          "Clear immigration with your e-Visa and collect your bags.",
          "WhatsApp the driver on the number in your confirmation.",
          "Meet him at the arrivals pickup area outside the terminal.",
          "Central Delhi is 30–60 minutes away depending on traffic."
        ),
        p("India is **5 hours 30 minutes ahead of the UK in winter** and 4 hours 30 minutes ahead during British Summer Time. For a direct transfer to Agra, see [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Visiting family in Punjab",
      blocks: [
        p("A large share of British Indians have roots in Punjab, and the drive from Delhi is one of the trips we know best. The route runs up NH-44 through Panipat, Karnal and Ambala, then on to Ludhiana, Jalandhar and Amritsar."),
        table(
          ["From Delhi to", "Approx. distance", "Driving time", "Page"],
          [
            ["Chandigarh", "250 km", "4–5 hrs", "[Delhi to Chandigarh](/delhi-to-chandigarh-cab)"],
            ["Ludhiana", "310 km", "5–6 hrs", "[Delhi to Ludhiana](/delhi-to-ludhiana-cab-service)"],
            ["Jalandhar", "370 km", "6–7 hrs", "[Delhi to Jalandhar](/delhi-to-jalandhar-cab-service)"],
            ["Amritsar", "450 km", "7–8 hrs", "[Delhi to Amritsar](/delhi-to-amritsar-cab-service)"],
          ],
          "Approximate distances; village addresses can add time on smaller roads."
        ),
        p("Many families land in Delhi, drive to the village the same day and return a few weeks later. We price one-way drives with the car's return shown clearly, or a round trip if the car stays with you. Mention extra luggage on the return leg; suitcases tend to come back fuller."),
        p("In Amritsar, the **Golden Temple** (Harmandir Sahib) is open around the clock, and the **Attari–Wagah border ceremony** takes place every evening, about 30 km from the city. The driver will drop you as close as traffic and security allow."),
      ],
    },
    {
      kind: "city",
      heading: "The classic sights",
      blocks: [
        h3("Delhi"),
        p("Lutyens' New Delhi with India Gate and Rashtrapati Bhavan, Humayun's Tomb, Qutub Minar, the Red Fort and the lanes of Chandni Chowk. See [cab service in Delhi](/cab-service-in-delhi)."),
        h3("Agra"),
        p("About 230 km by the Yamuna Expressway. **The Taj Mahal is closed on Fridays.** Foreign visitors pay ₹1,100 plus ₹200 for the main mausoleum. See the [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide)."),
        h3("Jaipur and Rajasthan"),
        p("Jaipur, about 280 km from Delhi, then [Udaipur](/delhi-to-udaipur-cab-service), [Jodhpur](/delhi-to-jodhpur-cab-service) and [Jaisalmer](/delhi-to-jaisalmer-cab-service) for a longer tour. See [Delhi to Jaipur cab](/delhi-to-jaipur-cab)."),
        h3("Shimla"),
        p("The old summer capital of British India, about 350 km from Delhi. Many visitors drive to Kalka and ride the **Kalka–Shimla railway**, part of the UNESCO-listed Mountain Railways of India, then meet the car in [Shimla](/en-gb/delhi-to-himachal-uttarakhand-taxi). See [Delhi to Shimla](/delhi-to-shimla-cab)."),
        h3("Rishikesh"),
        p("Yoga, ashrams and the Ganges, about 240 km north of Delhi; see [Delhi to Rishikesh](/delhi-to-rishikesh-cab)."),
      ],
    },
    {
      kind: "outstation",
      heading: "A 12-day Rajasthan and Golden Triangle route",
      blocks: [
        table(
          ["Days", "Route", "Approx. driving"],
          [
            ["1–2", "Delhi", "City only"],
            ["3", "Delhi → Agra", "230 km, ~4 hrs"],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, ~5–6 hrs"],
            ["5–6", "Jaipur", "City only"],
            ["7–8", "Jaipur → Jodhpur", "~340 km, ~6 hrs"],
            ["9–10", "Jodhpur → Udaipur via Ranakpur", "~250 km, ~6 hrs with the temple"],
            ["11–12", "Udaipur → fly to Delhi, or drive back", "Udaipur–Delhi ~660 km by road"],
          ],
          "Approximate; we adjust to your hotels and pace."
        ),
        p("The driver stays with you throughout; his daily allowance covers meals and lodging. If you fly back from Udaipur, the empty return to Delhi is shown openly in the quote."),
        outstationRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Weddings and family occasions",
      blocks: [
        p("The Indian wedding season runs mainly from October to March, which is also when many UK families travel. A wedding trip can need several cars over a few days: airport pickups for relatives on different flights, transfers between hotels and venues, and drives to the family home. Send us the guest numbers and dates and we will suggest a mix of cars, [Tempo Travellers](/tempo-traveller-on-rent-in-delhi) and, for large groups, a [bus](/bus-rental-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Local packages in Delhi",
      blocks: [
        p("For sightseeing or a day of family visits around Delhi NCR, book the car by time and distance:"),
        localRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Choosing a car",
      blocks: [
        ul(
          "**Sedan (Dzire or Etios):** two travellers with two large cases; the most economical.",
          "**Ertiga or Carens:** up to six, or four with lots of luggage; good for family visits.",
          "**Innova Crysta:** the most comfortable for long drives to Punjab or around Rajasthan. See [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 to 26 seats for wedding parties and groups."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Prices and payment",
      blocks: [
        p("Fares are in **Indian rupees (₹)**; your bank converts card payments to sterling. **Included:** car, fuel, driver and the quoted kilometres. **Separate:** driver allowance on multi-day trips, tolls, parking, state entry taxes (for example when entering Punjab or Rajasthan), night charges and GST, unless stated. See [Delhi to Agra toll charges](/delhi-to-agra-toll-charges)."),
        p("A small advance confirms the booking; the balance is paid as agreed in your confirmation. The booking page shows the payment methods available. If your card is declined, contact us on [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Practical tips for UK visitors",
      blocks: [
        ul(
          "**Visa:** British passport holders need a [visa](/en-gb/india-visa-for-uk-citizens); check the current e-Visa rules on the official portal, indianvisaonline.gov.in.",
          "**Season:** October to March is the most comfortable. North Indian winters are colder than many expect; Delhi nights drop to around 5–8°C, and Punjab is colder still. Fog can delay early drives and flights in December and January.",
          "**Tipping:** not compulsory; many travellers tip the driver at the end of a multi-day trip.",
          "**Gurdwaras:** cover your head and remove shoes; head scarves are usually available at the entrance.",
          "**Water:** bottled or filtered only.",
          "**Plugs:** India uses mostly type C, D and M sockets; bring an adaptor."
        ),
      ],
    },
    {
      kind: "other",
      heading: "On the road",
      blocks: [
        p("Keeping left will feel familiar, but average speeds will not: outside expressways, plan on 50–60 km/h including stops. Seat belts are fitted front and rear, and you can ask the driver to slow down or stop at any time. We plan long drives so that you arrive in daylight, because highway driving at night, with lorries and winter fog, is best avoided. For children, bring a portable booster seat if needed and mention it when booking."),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Enter pickup, destination and date in the search box above, or send your itinerary on WhatsApp.",
          "Choose the car and check the fare breakdown.",
          "Pay the advance to confirm.",
          "Receive the driver's name, number and registration before the trip."
        ),
        p("More on the [international travellers page](/international-cab-service). Travelling from Ireland? See the [Ireland page](/en-ie/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Timing your trip around UK holidays",
      blocks: [
        p("Many British visitors travel during school holidays, and the North Indian calendar lines up well with some of them. **October half-term** falls in the best weather of the year, though Diwali can fill hotels and slow traffic. **Christmas and New Year** are cool and often foggy in the mornings around Delhi and Punjab, so we plan later starts. **February half-term** is pleasant everywhere on the plains. The **Easter holidays** are already hot, and the **summer holidays** coincide with the monsoon."),
        p("For a family visit to Punjab, winter is popular because it is also wedding season. Book cars early for December and January, when demand from visiting families is at its highest."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling with older parents",
      blocks: [
        ul(
          "Ask for a higher vehicle such as an Ertiga or Innova Crysta; getting in and out is easier than with a low sedan.",
          "Keep road days under six or seven hours, with a stop every two hours.",
          "Pack medicines, water and a light shawl in a bag that stays in the car.",
          "At the Golden Temple and large gurdwaras, the car drops you as close as traffic rules allow; wheelchairs are sometimes available at the entrance, so ask there.",
          "If a parent needs help on stairs or with mobility, travel with a family member who can assist; the driver helps with luggage but is not a carer."
        ),
      ],
    },
    {
      kind: "book",
      heading: "Book your car and driver",
      blocks: [
        p("Send us your dates, the route and how many are travelling. We reply with a written fare in rupees and a pickup plan."),
      ],
    },
  ],
  faqs: [
    { question: "How much does car and driver hire in India cost?", answer: "Outstation rates are ₹11 per km for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta, with driver allowance, tolls and taxes shown separately. A full day in Delhi (8 hours, 80 km) starts at ₹2,000." },
    { question: "How long is the drive from Delhi to Amritsar?", answer: "About 450 km, usually 7 to 8 hours via NH-44." },
    { question: "Can you take us from Delhi Airport straight to our village in Punjab?", answer: "Yes. Share the flight number and the village address; we quote the one-way drive with the car's return shown clearly." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No, it is closed to visitors on Fridays." },
    { question: "Can I pay in pounds?", answer: "Fares are in Indian rupees; card payments are converted to sterling by your bank." },
    { question: "Can I request a Punjabi-speaking driver?", answer: "Ask when booking. Our team speaks English and Hindi, and we will tell you honestly whether a Punjabi-speaking driver is available for your dates." },
    { question: "What is the time difference between the UK and India?", answer: "India is 5 hours 30 minutes ahead in winter and 4 hours 30 minutes ahead during British Summer Time." },
    { question: "Can we take the toy train to Shimla?", answer: "Yes. Many travellers drive to Kalka, take the Kalka–Shimla railway and meet the car in Shimla. Book train tickets separately." },
    { question: "Do you provide cars for weddings?", answer: "Yes: cars, Tempo Travellers and buses for airport pickups and venue transfers." },
  ],
}
