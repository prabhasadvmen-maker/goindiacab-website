import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enNZ: InternationalPage = {
  locale: "en-NZ",
  code: "nz",
  country: "New Zealand",
  short: "New Zealand",
  flag: "🇳🇿",
  lang: "en",
  inlineLinks: true,
  related: ["en-AU", "en-FJ", "en-SG", "en-GB"],
  h1: "Car and Driver in India for Kiwi Travellers",
  h1Tagline: "Himalayan Foothills, Rishikesh, the Taj Mahal & Rajasthan",
  metaTitle: "Car and Driver in India for New Zealanders – Himalaya & Golden Triangle",
  metaDescription:
    "New Zealanders in India: car and driver from Delhi for the Taj Mahal, Rajasthan, Rishikesh and Himalayan hill towns like Manali and Mussoorie. Rupee fares from ₹11/km.",
  metaDescriptionShort: "Mountains, monuments and road trips by private car for New Zealanders",
  primaryKeyword: "car and driver India",
  secondaryKeywords: ["private driver India", "Delhi to Manali by car", "Delhi airport transfer", "Himalaya road trip India"],
  intro:
    "Coming from Auckland, Wellington or Christchurch? Book a car and driver from Delhi for the Taj Mahal, a Rajasthan loop or a road trip into the Himalayan foothills, with the fare set in writing before you go. See fares above or [WhatsApp us](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "An outdoors-minded way to see North India",
      blocks: [
        p("Kiwi travellers often come to India with the same mix that draws them around the world: mountains, rivers, culture and good food, at an unhurried pace. In North India that means the **Taj Mahal** and **Rajasthan**, but also **Rishikesh** on the Ganges, the hill towns of **Mussoorie** and **Nainital**, and the valleys around **Manali** and **Dharamshala**. Indian-New Zealander families also come home to Delhi, Punjab and Gujarat."),
        p("Distances are big and roads are slow, and driving yourself is not something we recommend, even though traffic keeps left as at home. Mountain roads are narrow, busy and often under repair. A **car with a professional driver** lets you enjoy the views instead of watching for trucks on hairpin bends."),
        p("**Go India Cab** is a Delhi taxi company. We provide the car, the driver and a written fare; you plan the route. We do not sell treks or tours. Our booking team works in English and Hindi; drivers' English varies, so mention it if good English matters to you."),
      ],
    },
    {
      kind: "why",
      heading: "What you get",
      blocks: [
        ul(
          "**Your own car** – stop at viewpoints, chai stalls and riverbanks.",
          "**Upfront pricing** – per-km rate, driver allowance, tolls and state taxes listed separately.",
          "**Drivers who know the hill roads** to Mussoorie, Nainital, Shimla and Manali.",
          "**Flight tracking** for your Delhi arrival.",
          "**Room for packs and boots** – choose an Ertiga or Innova Crysta.",
          "**24/7 support** by phone and WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arriving in Delhi",
      blocks: [
        p("Flights from New Zealand reach Delhi with a connection, typically through Singapore, Kuala Lumpur, an Australian city or the Gulf, and land at **Terminal 3 of Indira Gandhi International Airport**. Share your flight number when booking."),
        p("India is **6 hours 30 minutes behind New Zealand** on standard time and **7 hours 30 minutes behind** during New Zealand daylight saving. After a long connection, most travellers rest one night in Delhi before heading north."),
      ],
    },
    {
      kind: "other",
      heading: "Into the hills: Uttarakhand and Himachal Pradesh",
      blocks: [
        table(
          ["From Delhi to", "Approx. distance", "Driving time", "Why go"],
          [
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "240 km", "6–7 hrs", "Yoga, river walks, rafting"],
            ["[Mussoorie](/delhi-to-mussoorie-cab-service)", "290 km", "7–8 hrs", "Hill station views over the Doon valley"],
            ["[Nainital](/delhi-to-nainital-cab-service)", "310 km", "7–8 hrs", "Lake town in the Kumaon hills"],
            ["[Shimla](/delhi-to-shimla-cab-service)", "350 km", "7–9 hrs", "Colonial hill station, toy train"],
            ["[Dharamshala / McLeod Ganj](/delhi-to-mcleodganj-cab)", "480 km", "10–12 hrs", "Tibetan culture, Triund trek"],
            ["[Manali](/delhi-to-manali-cab-service)", "540 km", "12–14 hrs", "Beas valley, gateway to high passes"],
          ],
          "Approximate; hill sections are slow and depend on weather and roadworks."
        ),
        p("Hill driving takes longer than the map suggests: expect 25–35 km/h on the final mountain sections. We recommend an **Innova Crysta** for these roads; it is steadier and more comfortable than a sedan on bends. For Manali and Dharamshala, many travellers break the journey in Chandigarh or Mandi."),
        p("**Monsoon (July–September)** brings landslides that can close roads for hours or days. If you are travelling then, keep spare days. In winter, roads above Manali may close because of snow."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh for active travellers",
      blocks: [
        p("Rishikesh is more than yoga. The Ganges here is known for white-water rafting, usually run outside the monsoon months; there are also walks to waterfalls, the suspension bridges of Laxman Jhula and Ram Jhula, and the evening Ganga Aarti in nearby [Haridwar](/delhi-to-haridwar-cab-service). Rishikesh is a holy town, so meat and alcohol are restricted. Book rafting and treks directly with licensed operators; we handle the drive to and from Delhi."),
      ],
    },
    {
      kind: "city",
      heading: "The Golden Triangle",
      blocks: [
        h3("Delhi"),
        p("Humayun's Tomb, Qutub Minar, the Red Fort and Old Delhi's food lanes. See [cab service in Delhi](/cab-service-in-delhi)."),
        h3("Agra"),
        p("About 230 km by the Yamuna Expressway. **The Taj Mahal is closed on Fridays.** Foreign visitors pay ₹1,100 plus ₹200 for the main mausoleum. Our [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide) has timings."),
        h3("Jaipur"),
        p("About 280 km from Delhi: Amber Fort, Nahargarh for sunset views over the city, and the bazaars. See [Delhi to Jaipur cab](/delhi-to-jaipur-cab)."),
      ],
    },
    {
      kind: "outstation",
      heading: "A two-week plan: monuments then mountains",
      blocks: [
        ol(
          "Days 1–2 – Delhi.",
          "Day 3 – Agra and the Taj Mahal.",
          "Day 4 – Fatehpur Sikri, on to Jaipur.",
          "Day 5 – Jaipur.",
          "Day 6 – Back to Delhi.",
          "Day 7 – Delhi to Rishikesh.",
          "Days 8–10 – Rishikesh and Haridwar.",
          "Day 11 – Rishikesh to Mussoorie.",
          "Days 12–13 – Mussoorie walks and views.",
          "Day 14 – Drive back to Delhi for your flight."
        ),
        p("The same driver stays with you for each road section; his daily allowance covers food and lodging."),
        outstationRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Local packages in Delhi",
      blocks: [
        localRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Choosing a vehicle",
      blocks: [
        ul(
          "**Sedan:** two people with two bags; fine for the plains.",
          "**Ertiga or Carens:** up to six; good for friends sharing costs.",
          "**Innova Crysta:** best for hill roads; see [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 to 26 seats for groups; see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Prices and payment",
      blocks: [
        p("Fares are in **Indian rupees**; your bank converts card payments to New Zealand dollars. **Included:** car, fuel, driver and quoted kilometres. **Separate:** driver allowance, tolls, parking, state entry taxes (Himachal Pradesh and Uttarakhand have their own), night charges and GST, unless stated."),
        p("A small deposit secures the booking, and you settle the rest as set out in your confirmation. Payment options are listed on the booking page; if your New Zealand card is refused, send us a [WhatsApp message](" + WA + ") and we will help."),
      ],
    },
    {
      kind: "other",
      heading: "Practical tips",
      blocks: [
        ul(
          "**Visa:** New Zealanders need a visa; apply only through the official portal, indianvisaonline.gov.in, and check current rules.",
          "**Altitude:** Manali is about 2,000 m; higher passes beyond it are much higher. Take it slowly and follow medical advice.",
          "**Motion sickness:** hill roads are winding; bring tablets and ask for breaks.",
          "**Insurance:** check cover for rafting and trekking.",
          "**Seasons:** October–March for the plains; March–June and September–November for the hills.",
          "**Tipping:** optional; many travellers tip the driver after a multi-day trip."
        ),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Enter pickup, destination and date above, or send your route on WhatsApp.",
          "Choose the vehicle and check the fare breakdown.",
          "Pay the advance to confirm.",
          "Receive the driver's details before your trip."
        ),
        p("More on the [international travellers page](/international-cab-service), or see the [Australia page](/en-au/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Flying in from New Zealand",
      blocks: [
        p("There are few or no direct flights between New Zealand and India, so most travellers connect through Australia, Singapore, Kuala Lumpur or the Gulf. It is a long journey, and many arrivals land in Delhi late at night. India is **6 hours 30 minutes behind New Zealand** for most of the year and 7 hours 30 minutes behind during New Zealand daylight saving."),
        p("Book the arrival car before you leave so you do not have to deal with taxi touts when you are tired. If your connection is delayed or you miss it, message us on WhatsApp with the new flight number; the driver follows the updated arrival time."),
      ],
    },
    {
      kind: "other",
      heading: "Kiwi habits that work well in India",
      blocks: [
        ul(
          "**Start early:** like a tramping day at home, early starts beat the traffic out of Delhi and the afternoon heat.",
          "**Pack layers:** mornings in the hills can be near freezing in winter while afternoons are warm.",
          "**Carry a day pack** with water, snacks and a rain jacket; it stays in the car between stops.",
          "**Respect river safety:** the Ganges at Rishikesh is cold and fast; only raft with licensed operators.",
          "**Leave no trace:** carry rubbish back from trails; waste facilities in the hills are limited."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Cost-sharing for groups of friends",
      blocks: [
        p("Outstation fares are charged per kilometre, not per person, so the cost is shared by everyone in the car. For four friends heading to Rishikesh (about 240 km), an Ertiga at ₹14/km comes to about ₹3,360 in kilometre charges, under ₹850 each, before the driver allowance, tolls and state tax shown on the quote. For larger groups, a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) brings everyone together in one vehicle."),
      ],
    },
    {
      kind: "other",
      heading: "Mussoorie, Nainital or Shimla: which hill town?",
      blocks: [
        ul(
          "**Mussoorie (about 290 km):** closest of the classic hill towns to Delhi, with views of snow peaks and walks along Camel's Back Road. Busy on weekends.",
          "**Nainital (about 300 km):** built around a lake in the Kumaon hills; boating and short walks to viewpoints. See [Delhi to Nainital](/delhi-to-nainital-cab-service).",
          "**Shimla (about 350 km):** the former British summer capital, with a pedestrian ridge and forest walks; can be combined with the Kalka–Shimla toy train.",
          "**McLeod Ganj (about 480 km):** further away but best for a proper day hike to Triund."
        ),
        p("All four are cold in winter and lovely from March to June and September to November."),
      ],
    },
    {
      kind: "book",
      heading: "Book your car and driver",
      blocks: [
        p("Tell us your dates and where you want to go, from the Taj Mahal to the high valleys. We reply with a written rupee fare and a realistic driving plan."),
      ],
    },
  ],
  faqs: [
    { question: "How long is the drive from Delhi to Manali?", answer: "About 540 km, usually 12 to 14 hours. Many travellers break the journey in Chandigarh or Mandi." },
    { question: "How much does a car and driver cost?", answer: "₹11 per km for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta, plus driver allowance, tolls and taxes listed separately." },
    { question: "Which car is best for hill roads?", answer: "An Innova Crysta: it is more stable and comfortable on winding mountain roads." },
    { question: "What is the time difference between New Zealand and India?", answer: "India is 6 hours 30 minutes behind New Zealand on standard time and 7 hours 30 minutes behind during daylight saving." },
    { question: "Can you book rafting in Rishikesh?", answer: "No. Book rafting directly with licensed operators; we provide the transport." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No, it is closed to visitors on Fridays." },
    { question: "Are mountain roads open during the monsoon?", answer: "Usually, but landslides can close sections for hours or days. Keep spare days in July to September." },
    { question: "Can I pay in New Zealand dollars?", answer: "Fares are in Indian rupees; your bank converts card payments." },
    { question: "Where does the driver stay overnight?", answer: "His daily allowance covers food and lodging; many hotels have drivers' rooms." },
    { question: "Which hill town is closest to Delhi?", answer: "Mussoorie, about 290 km away, followed by Nainital at about 300 km." },
    { question: "Can we hike Triund in a day?", answer: "Yes, many people do it as a day hike from McLeod Ganj; others camp overnight. Check conditions locally." },
    { question: "What is the time difference between New Zealand and India?", answer: "India is 6 hours 30 minutes behind New Zealand for most of the year, and 7 hours 30 minutes behind during New Zealand daylight saving." },
    { question: "Can we raft on the Ganges at Rishikesh?", answer: "Yes, outside the monsoon season, with licensed operators that you book directly. We drive you to and from the starting point." },
    { question: "Can four friends share one car?", answer: "Yes. Outstation fares are per kilometre, so the cost is shared by everyone in the car." },
  ],
}
