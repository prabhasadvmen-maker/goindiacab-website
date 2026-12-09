import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enPH: InternationalPage = {
  locale: "en-PH",
  code: "ph",
  country: "Philippines",
  short: "Philippines",
  flag: "🇵🇭",
  lang: "en",
  inlineLinks: true,
  related: ["en-MY", "en-SG", "th-TH", "vi-VN"],
  h1: "Private Car and Driver in India for Filipino Travellers",
  h1Tagline: "Share the Ride, Split the Cost",
  metaTitle: "Private Car & Driver in India for Filipino Tourists | Go India Cab",
  metaDescription:
    "Filipinos visiting India: hire a car with driver from Delhi Airport for the Taj Mahal, Jaipur and Rishikesh. See per-km rates and how a group can split the fare.",
  metaDescriptionShort: "Group-friendly car hire in India for visitors from the Philippines",
  primaryKeyword: "private driver India",
  secondaryKeywords: ["car with driver Delhi", "Delhi airport transfer", "Delhi to Agra private car", "India group travel van"],
  intro:
    "Travelling with your barkada or family from Manila or Cebu? One private car or van for the whole group is often cheaper per person than separate taxis or tour seats. Check the fare above or [ask us on WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "India by private car: a smart choice for Filipino groups",
      blocks: [
        p("Filipino travellers to India often come as a group: friends on their first big Asia trip, a family visiting relatives working in Delhi, church or school groups, or colleagues adding a few days of travel to a conference. For groups like these, hiring a **car or van with a driver** is practical. You travel together, keep your luggage with you, and divide one fare between everyone."),
        p("**Go India Cab** is a taxi company based in Delhi. We supply the vehicle and the driver, and we give you the fare in writing before you travel. We do not sell group tour seats or hotel packages; you plan the trip your way, and we make the driving part easy."),
      ],
    },
    {
      kind: "why",
      heading: "Why groups from the Philippines choose a private vehicle",
      blocks: [
        ul(
          "**One price for the vehicle, not per person** – the more seats you fill, the lower your share.",
          "**Leave when your group is ready** – no fixed tour bus schedule.",
          "**Room for pasalubong** – bags and shopping stay in the car between stops.",
          "**Fare shown before booking** – kilometres, tolls, parking and driver allowance are listed separately.",
          "**English-speaking booking team** available 24x7 by phone and WhatsApp.",
          "**Vans for bigger groups** – Tempo Travellers from 9 to 26 seats."
        ),
      ],
    },
    {
      kind: "other",
      heading: "How much will each person pay? A worked example",
      blocks: [
        p("Here is how the published per-km rates turn into a per-person cost for a typical **Taj Mahal day trip** from Delhi and back, about 500 km in total. These are base fares only; tolls, parking and any driver allowance are added on top and shown in your quote."),
        table(
          ["Vehicle", "Seats", "Rate", "Base fare (500 km)", "Per person if full"],
          [
            ["Sedan", "4", "₹11/km", "₹5,500", "about ₹1,375"],
            ["Ertiga", "6", "₹14/km", "₹7,000", "about ₹1,170"],
            ["Innova Crysta", "6", "₹16/km", "₹8,000", "about ₹1,335"],
            ["Tempo Traveller", "12", "₹22/km", "₹11,000", "about ₹915"],
          ],
          "Illustration from published per-km rates. Your final fare depends on route, date and inclusions shown in the quote."
        ),
        p("This is why groups of eight or more usually choose a Tempo Traveller: everyone rides together, and the per-person cost drops. See [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi) for seat layouts."),
      ],
    },
    {
      kind: "airport",
      heading: "Airport pickup in Delhi",
      blocks: [
        p("Travellers from the Philippines usually reach Delhi with a connection and land at **Terminal 3 of Indira Gandhi International Airport**. Send us your flight number and how many people and suitcases are coming. For groups we send a vehicle with enough boot space, and if your group arrives on different flights we can plan separate pickups."),
        ol(
          "After immigration and baggage claim, connect to the airport Wi-Fi or your roaming data.",
          "Message the driver on WhatsApp using the number in your confirmation.",
          "Meet him at the arrivals pickup area; he helps load the bags.",
          "Hotels in central Delhi are 30 to 60 minutes away depending on traffic."
        ),
        p("India is 2 hours 30 minutes behind Philippine time, so an evening arrival in Delhi feels like late night to your body. Keep the first day light."),
      ],
    },
    {
      kind: "city",
      heading: "Top places to visit",
      blocks: [
        h3("Delhi"),
        p("Start with India Gate, Humayun's Tomb, Qutub Minar and the Lotus Temple. Catholic visitors may want to visit Sacred Heart Cathedral near Connaught Place, one of Delhi's best-known churches. For shopping, Sarojini Nagar and Janpath are lively and budget-friendly. A local package covers a full day; see [cab service in Delhi](/cab-service-in-delhi)."),
        h3("Agra and the Taj Mahal"),
        p("About 230 km from Delhi by expressway. The Taj Mahal is closed on Fridays. Foreign visitors pay ₹1,100 plus ₹200 for the main mausoleum; children under 15 enter free. Read the [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide) before you go."),
        h3("Jaipur"),
        p("The Pink City has Amber Fort, Hawa Mahal and colourful markets. It is about 280 km from Delhi, so plan at least one night. See [Delhi to Jaipur cab](/delhi-to-jaipur-cab)."),
        h3("Rishikesh"),
        p("For yoga classes, the hanging bridges over the Ganga and a calmer pace, [Rishikesh](/delhi-to-rishikesh-cab) is about 240 km north of Delhi."),
        h3("Shimla and Manali"),
        p("If your group wants mountains and, in winter, snow, [Shimla](/delhi-to-shimla-cab-service) is a full day's drive and [Manali](/delhi-to-manali-cab-service) is longer. These trips need at least four or five days."),
      ],
    },
    {
      kind: "outstation",
      heading: "Sample itineraries",
      blocks: [
        h3("4 days: Delhi, Agra, Jaipur"),
        ol(
          "Arrive in Delhi, light sightseeing.",
          "Early drive to Agra, Taj Mahal and Agra Fort, overnight in Agra.",
          "Fatehpur Sikri on the way to Jaipur, evening in the bazaars.",
          "Amber Fort in the morning, drive back to Delhi or straight to the airport."
        ),
        h3("7 days: add the mountains"),
        p("After the four-day loop, drive north to Rishikesh for two nights and continue to Mussoorie or back to Delhi. This mixes monuments, river views and cooler air in one trip."),
        outstationRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Local packages in Delhi",
      blocks: [
        p("For city days, book by time and distance instead of per trip:"),
        localRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Practical tips for Filipinos in India",
      blocks: [
        ul(
          "**Visa:** Philippine passport holders need a visa. Check the e-Visa rules on the official portal, indianvisaonline.gov.in, before booking flights.",
          "**Money:** fares are in Indian rupees. Bring a card that works abroad and some cash; exchange pesos to dollars before you travel if your bank recommends it.",
          "**Food:** North Indian food can be spicy. Ask restaurants for 'less spicy'. Rice dishes like biryani and pulao are easy to find.",
          "**Weather:** Delhi is cold from December to January, often below 10°C at night. Pack a jacket even if Manila is warm.",
          "**Modest dress:** at temples, mosques and gurdwaras, cover shoulders and knees and remove shoes.",
          "**SIM card:** buy at an official store with your passport and visa."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Planning tips for your barkada trip",
      blocks: [
        p("Group trips go smoothly when a few decisions are made before you land. These are the questions we usually ask Filipino groups when they enquire:"),
        ol(
          "**How many people and how many big suitcases?** This decides the vehicle more than anything else.",
          "**Are all flights arriving together?** If not, we plan one pickup per flight or ask the first arrivals to wait at the hotel.",
          "**Which hotels?** Staying in one area of Delhi saves a lot of time in traffic each morning.",
          "**Who is the group leader?** One person to confirm timings with the driver avoids confusion.",
          "**Any elderly members or small children?** We suggest an Innova Crysta for comfort or extra stops on long drives."
        ),
        p("Once we have these answers, we send one written quote for the whole trip. Everyone in the group can see what is included, which makes it easier to split the cost fairly."),
      ],
    },
    {
      kind: "other",
      heading: "Food, coffee and comfort on long drives",
      blocks: [
        p("Highway restaurants in North India are mostly vegetarian or serve simple curries, breads and rice. On the Yamuna Expressway there are food courts with familiar fast-food chains and clean restrooms; on Rajasthan highways the driver knows the better stops. If your group prefers milder food, say 'no chilli' or 'less spicy' when ordering. Carry snacks you like from home for the first days while you adjust."),
        p("A full day in the car is long, so plan comfort breaks. The driver will normally stop every two to three hours; ask for more stops whenever you need them. Bring a light jacket even in summer, because car air-conditioning can feel cold on long drives."),
      ],
    },
    {
      kind: "other",
      heading: "Seasons and what to pack",
      blocks: [
        table(
          ["Months", "Delhi / Agra / Jaipur", "Good for"],
          [
            ["October–November", "Warm days, cool evenings", "Sightseeing, Diwali lights"],
            ["December–January", "Cold, foggy mornings, 5–20°C", "Monuments in the afternoon; pack a warm jacket"],
            ["February–March", "Pleasant, Holi festival", "All destinations"],
            ["April–June", "Very hot, often above 40°C", "The hills: Shimla, Manali, Mussoorie"],
            ["July–September", "Monsoon rain and humidity", "Green countryside; hill roads can be affected"],
          ]
        ),
        p("Filipino travellers are often surprised by how cold Delhi gets in December and January. Pack layers: a warm jacket, a scarf and closed shoes. In summer, a hat, sunscreen and plenty of water are essential, and outdoor sightseeing is best done before 11 AM."),
      ],
    },
    {
      kind: "other",
      heading: "Staying connected and safe",
      blocks: [
        ul(
          "Save the driver's number and our support number in your phone before the trip starts.",
          "Share your live location with your group chat when you split up in markets.",
          "Keep passports and spare cash in the hotel safe; carry a photocopy.",
          "Use the official counters for monument tickets, and buy only from licensed guides if you want one.",
          "Agree on a meeting point and time with the driver whenever you leave the car."
        ),
        p("If anything goes wrong — a delayed driver, a breakdown or a change of plan — call our 24x7 number and we will sort it out, including sending a replacement car where needed."),
      ],
    },
    {
      kind: "other",
      heading: "Shopping and pasalubong",
      blocks: [
        p("Delhi and Jaipur are good places to buy gifts to bring home. Popular choices include pashmina shawls, block-printed cotton, spices and tea, marble souvenirs in Agra and silver jewellery in Jaipur. Prices in markets are negotiable; fixed-price government emporiums are simpler if you do not enjoy bargaining. Your shopping stays locked in the car between stops, which is one of the practical advantages of a private vehicle."),
        p("If you do not want to visit a particular shop, simply tell the driver. You decide where the car stops."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling as a church, school or company group",
      blocks: [
        p("Larger groups often need a little more planning. Tell us the number of people, the number of large bags and the hotels you are using. For 12 or more people, a 16, 20 or 26-seat Tempo Traveller is usually better than several cars, because everyone arrives together and the group leader can keep track of everyone. For a company group attending an event, we can plan airport arrivals in batches and a single drop to the venue each morning."),
        p("If your group includes elderly members, ask for an Innova Crysta for them and a separate van for the rest; this keeps long drives comfortable without paying for a large van that is half empty."),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Use the search box at the top for a single trip, or send your group's itinerary on WhatsApp.",
          "Choose the vehicle that fits your group and luggage.",
          "Pay the advance shown on the booking page to confirm; the balance is paid as agreed in your confirmation.",
          "Receive the driver's details before your trip."
        ),
        p("More about our service for overseas visitors is on the [international travellers page](/international-cab-service)."),
      ],
    },
    {
      kind: "book",
      heading: "Book your group's car or van",
      blocks: [
        p("Send us your group size, dates and must-see places. We reply with the right vehicle and a written fare, so you can share the cost fairly before you even land."),
      ],
    },
  ],
  faqs: [
    { question: "How much is a private car from Delhi to Agra and back for Filipino tourists?", answer: "For about 500 km, the base fare is around ₹5,500 in a sedan, ₹7,000 in an Ertiga and ₹8,000 in an Innova Crysta, before tolls and parking. Your quote lists everything." },
    { question: "Can a group of 10 travel together?", answer: "Yes. A 12-seat Tempo Traveller fits 10 people with luggage, and you all travel together." },
    { question: "Do you pick up from Delhi Airport?", answer: "Yes. International flights arrive at Terminal 3. Share your flight number and the driver tracks the arrival." },
    { question: "Is the price per person or per vehicle?", answer: "Per vehicle. Your group divides the fare between everyone travelling." },
    { question: "Can we pay in pesos?", answer: "Fares are in Indian rupees. If you pay by card, your bank converts the amount." },
    { question: "Is the Taj Mahal open every day?", answer: "No, it is closed on Fridays. Plan your Agra visit on another day." },
    { question: "Are your drivers able to speak English?", answer: "Our booking team speaks English. Drivers' English varies; tell us when booking if you need a driver who speaks good English." },
    { question: "What is the time difference between the Philippines and India?", answer: "India is 2 hours 30 minutes behind Philippine time." },
    { question: "Can we visit a church in Delhi?", answer: "Yes. Sacred Heart Cathedral near Connaught Place is one of Delhi's best-known churches, and the driver can include it in a city day." },
  ],
}
