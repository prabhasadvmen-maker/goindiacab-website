import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enIE: InternationalPage = {
  locale: "en-IE",
  code: "ie",
  country: "Ireland",
  short: "Ireland",
  flag: "🇮🇪",
  lang: "en",
  inlineLinks: true,
  related: ["en-GB", "fr-FR", "de-DE", "pt-PT"],
  h1: "Private Driver in India for Travellers from Ireland",
  h1Tagline: "Golden Triangle, Rajasthan & the Ganges",
  metaTitle: "Private Driver in India from Ireland – Rajasthan & Golden Triangle",
  metaDescription:
    "Plan India from Ireland with your own car and driver: Delhi airport pickup, Golden Triangle, Rajasthan forts and Rishikesh. Clear rupee fares, sedan from ₹11/km.",
  metaDescriptionShort: "Your own car and driver for a Rajasthan road trip from Ireland",
  primaryKeyword: "private driver India",
  secondaryKeywords: ["car and driver India", "Delhi airport transfer", "Golden Triangle private driver", "Rajasthan car with driver"],
  intro:
    "Travelling from Dublin, Cork or Shannon to India? Hire a private driver for the whole trip, or just for the airport and a day in Agra. Get a fare in the search box above or [send your plan on WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Why Irish travellers hire a car and driver in India",
      blocks: [
        p("Self-drive is rarely a good idea in India for visitors. Traffic flows by its own rules, road signs are mixed, cows and tractors share the highway, and the paperwork for an international driving permit is only half the story. Hiring a **car with a professional driver** solves all of that for about the price of a rental car plus fuel in many European countries."),
        p("Irish visitors tend to plan independent trips rather than coach tours: two or three weeks, a mix of famous sights and smaller towns, and a preference for knowing what things cost before they arrive. **Go India Cab** fits that style. We are a Delhi taxi company with a fleet of sedans, SUVs and Innova Crystas. You set the route, we provide the car and the driver, and the fare is written down in advance."),
      ],
    },
    {
      kind: "why",
      heading: "What you get with Go India Cab",
      blocks: [
        ul(
          "**Your own car for the trip** – not a shared shuttle; stop for photos, chai or a detour when you like.",
          "**A driver who knows the roads** – Delhi, the Yamuna Expressway, Rajasthan highways and the climb to the hills.",
          "**Fare breakup in writing** – kilometres, driver allowance, tolls, parking and state taxes shown separately.",
          "**Airport pickup with flight tracking** – late arrivals from Gulf connections are normal.",
          "**English-language support** by phone and WhatsApp, 24x7.",
          "**Your stops, your choice** – if you do not want to visit a shop or emporium, just say so."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arriving in Delhi from Ireland",
      blocks: [
        p("Most travellers from Ireland reach Delhi with one connection, often through a Gulf or European hub, and land at **Terminal 3 of Indira Gandhi International Airport**. Many of these connections arrive in the early hours of the morning, which is exactly when a pre-booked pickup is most useful."),
        p("Give us your flight number and the driver will watch the arrival time. After immigration and baggage, message the driver on WhatsApp and meet him at the arrivals pickup area. A ride to a hotel in central or south Delhi usually takes 30 to 60 minutes."),
        p("India is **5 hours 30 minutes ahead of Ireland in winter** and 4 hours 30 minutes ahead during Irish summer time, so plan a slow first day."),
      ],
    },
    {
      kind: "city",
      heading: "Where to go: the classic North India circuit",
      blocks: [
        h3("Delhi"),
        p("Old and New Delhi in two halves: Jama Masjid, the Chandni Chowk lanes and the Red Fort in the morning; Humayun's Tomb, India Gate and Qutub Minar in the afternoon. A local package keeps the car with you all day; see [cab service in Delhi](/cab-service-in-delhi)."),
        h3("Agra"),
        p("The Taj Mahal is about 230 km from Delhi on the Yamuna Expressway, around four hours by car. It opens 30 minutes before sunrise and is closed on Fridays. Foreign visitors pay ₹1,100 plus ₹200 to enter the main mausoleum. The [best time to visit the Taj Mahal from Delhi](/best-time-to-visit-taj-mahal-from-delhi) page compares seasons and times of day."),
        h3("Jaipur"),
        p("The Pink City, about 240 km from Agra. Amber Fort, the City Palace, Jantar Mantar and the bazaars fill two days comfortably."),
        h3("Beyond the Triangle: Rajasthan"),
        p("With more time, continue to [Udaipur](/delhi-to-udaipur-cab-service) for the lakes, [Jodhpur](/delhi-to-jodhpur-cab-service) for Mehrangarh Fort, and [Pushkar](/delhi-to-pushkar-cab-service) for its ghats and camel fair season. Rajasthan rewards slow travel: one or two nights per town is better than a new hotel every night."),
        h3("Rishikesh and the Himalayan foothills"),
        p("For yoga, river walks and the evening Ganga Aarti, [Rishikesh](/delhi-to-rishikesh-cab) is about 240 km north of Delhi. Haridwar is 25 km before it."),
        h3("Varanasi"),
        p("Varanasi is around 820 km from Delhi, so most visitors fly or take the overnight train, then use a local car for the ghats and Sarnath. See [cab service in Varanasi](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "A two-week Rajasthan road trip with a private driver",
      blocks: [
        table(
          ["Days", "Route", "Approx. driving"],
          [
            ["1–2", "Arrive Delhi, sightseeing", "City only"],
            ["3", "Delhi → Agra", "230 km, ~4 hrs"],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, ~5–6 hrs"],
            ["5–6", "Jaipur", "City only"],
            ["7", "Jaipur → Pushkar", "145 km, ~3 hrs"],
            ["8–9", "Pushkar → Jodhpur", "190 km, ~4 hrs"],
            ["10–12", "Jodhpur → Udaipur (via Ranakpur temple)", "~250 km, ~6 hrs with the temple stop"],
            ["13–14", "Udaipur → fly to Delhi, or long drive back", "Udaipur–Delhi ~660 km by road"],
          ],
          "Approximate distances; your driver and our team will adjust the plan to your hotels and pace."
        ),
        p("On a multi-day trip the same driver stays with you throughout. A daily **driver allowance** covers his meals and accommodation, so you do not need to arrange anything for him; many hotels in Rajasthan have drivers' rooms. If you finish in Udaipur and fly back, we quote the empty return to Delhi honestly in the fare instead of hiding it."),
      ],
    },
    {
      kind: "other",
      heading: "What the roads are really like",
      blocks: [
        p("Expect a mix. The **Yamuna Expressway** from Greater Noida to Agra is a six-lane toll road where cars cruise comfortably. **NH-48** from Delhi to Jaipur is a busy four- to six-lane highway with lorries and roadworks. Rajasthan's state highways between Pushkar, Jodhpur and Udaipur are narrower, pass through villages and are slower than the map suggests. Plan on an average of 50 to 60 km per hour outside the expressways, including breaks."),
        p("The slowest part of most trips is getting in and out of big cities. Leaving Delhi before 7 AM can save an hour compared with a 9 AM start, and arriving in Jaipur before the evening rush makes check-in easier. Your driver will suggest departure times; it is worth listening to him."),
        p("Night driving on highways is best avoided. Trucks run at night, lighting is poor outside towns, and fog is common in December and January. We plan multi-day routes so that you reach your hotel in daylight wherever possible."),
      ],
    },
    {
      kind: "other",
      heading: "Festivals and seasons worth planning around",
      blocks: [
        ul(
          "**Diwali (October or November):** beautiful lights in Jaipur and Udaipur, but hotels fill up and roads are busy around the festival days.",
          "**Pushkar Camel Fair (usually November):** one of Rajasthan's most photographed events; book rooms and the car early.",
          "**Holi (February or March):** colourful and lively; wear clothes you do not mind ruining, and expect some closures on the main day.",
          "**Winter fog (mid-December to January):** delays to flights and early drives on the plains are common.",
          "**Monsoon (July to September):** Rajasthan's lakes fill and the countryside turns green; Rishikesh and the hills can see landslides."
        ),
        p("If your dates fall on a big festival, tell us when you enquire. We can suggest the order of cities that avoids the busiest days in each place."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling with children or older parents",
      blocks: [
        p("A car with a driver is the easiest way to see North India with young children or grandparents. You can stop whenever someone needs a break, keep snacks and water within reach, and leave the luggage locked in the car while you visit a fort. For families, an Ertiga or Innova Crysta gives room to stretch out. Child seats are not standard in Indian taxis, so bring a portable booster if your children need one, and mention it in your booking so we leave space for it."),
      ],
    },
    {
      kind: "other",
      heading: "Cars to choose from",
      blocks: [
        ul(
          "**Sedan (Dzire or Etios):** two travellers with two suitcases. Good value for long distances.",
          "**Ertiga or Carens:** three or four adults with luggage, or a family with children.",
          "**Innova Crysta:** the comfortable choice for long Rajasthan days; more legroom and better suspension. See the [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi) page.",
          "**Tempo Traveller:** for groups of 9 to 26, such as a wedding party or a school trip; see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Prices and what is included",
      blocks: [
        p("All prices are in Indian rupees. Your bank converts them to euro when you pay by card."),
        outstationRates(EN_RATES),
        localRates(EN_RATES),
        p("**Included:** the car, fuel and the driver for the agreed kilometres. **Listed separately:** driver allowance on multi-day trips, tolls, parking, state entry taxes when you cross state borders, night charges and GST. Our [Delhi to Agra toll charges](/delhi-to-agra-toll-charges) page shows how tolls add up on one of the busiest routes."),
        p("A small advance confirms the booking on our website; the balance is paid as agreed in your confirmation. The booking page shows the payment methods available for your card."),
      ],
    },
    {
      kind: "other",
      heading: "Practical tips for Irish visitors",
      blocks: [
        ul(
          "**Visa:** Irish passport holders can usually apply for the Indian e-Visa online. Use only the official site, indianvisaonline.gov.in.",
          "**Best season:** October to March. December and January mornings in Delhi and Agra are often foggy; flights and early drives can be delayed.",
          "**Tipping:** not compulsory. Many travellers give the driver a tip at the end of a multi-day trip if they are happy with the service.",
          "**Health:** drink bottled or filtered water and carry hand sanitiser for roadside stops.",
          "**Dress:** cover shoulders and knees at temples, mosques and gurdwaras; you will remove shoes at the entrance."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Working with your driver",
      blocks: [
        p("On a multi-day trip you will spend a lot of time with your driver, and a good working relationship makes the trip better. Agree the next day's start time each evening. Tell him if you want to stop for photos, lunch or a walk; he will know good places on the road. Drivers do not act as guides inside monuments, so hire a licensed guide at the gate if you want one. If you would like a quieter drive, it is fine to say so; if you want music or local recommendations, he will usually be glad to help."),
      ],
    },
    {
      kind: "other",
      heading: "Day trips if you only have a few days",
      blocks: [
        p("Not everyone has two weeks. On a short business trip or a stopover, these single-day options work well from Delhi:"),
        ul(
          "**Taj Mahal day trip:** leave at 6 AM, back by 9 PM. Details in our [Delhi to Agra same-day return taxi](/delhi-to-agra-same-day-return-taxi) page.",
          "**Jaipur in a day:** long but possible; leave before 6 AM. Two days is better.",
          "**Delhi in a day:** a full local package with Old and New Delhi.",
          "**Mathura and Vrindavan:** about 160–180 km; Krishna temples and a very different atmosphere from Agra. See [Delhi to Vrindavan](/delhi-to-vrindavan-cab-service)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Booking your private driver",
      blocks: [
        ol(
          "Use the search box at the top of this page for a single trip, or send your full itinerary on WhatsApp for a multi-day quote.",
          "Check the fare breakup and the car.",
          "Pay the advance to confirm.",
          "Get the driver's details before your arrival, and his phone number for the whole trip."
        ),
        p("Read more about us on the [international travellers page](/international-cab-service), or see the page for [visitors from the United Kingdom](/en-gb/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Plan your India trip with a private driver",
      blocks: [
        p("Send us your dates and rough route. We reply with a written fare in rupees and a suggested daily plan, and you can change it as much as you like before you travel."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a private driver in India cost per day?", answer: "On outstation trips the rate is ₹11 per km for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta, plus driver allowance, tolls and taxes shown in the quote. Within Delhi, an 8-hour, 80 km package starts at ₹2,000 for a sedan." },
    { question: "Where does the driver sleep on a multi-day trip?", answer: "The driver allowance covers his food and accommodation. Many hotels have drivers' rooms; you do not need to book anything for him." },
    { question: "Is it safe to travel in India with a private driver?", answer: "A pre-booked car with a known driver, fixed fare and 24x7 support is one of the most comfortable ways to travel. Wear seat belts and ask the driver to take breaks on long days." },
    { question: "Can I hire a driver just for the Taj Mahal from Delhi?", answer: "Yes. A same-day return trip to Agra is one of our most common bookings. The Taj Mahal is closed on Fridays." },
    { question: "Do I need an international driving permit?", answer: "No. You do not drive; the driver does. You only need your passport and Indian visa." },
    { question: "Can I pay in euro?", answer: "Fares are in Indian rupees. If you pay by card, your bank converts the amount to euro." },
    { question: "What is the best time of year to visit Rajasthan from Ireland?", answer: "October to March has the most comfortable weather. April to June is very hot." },
    { question: "Can we finish the trip in Udaipur and fly back to Delhi?", answer: "Yes. The quote will include the car's return to Delhi, which we show clearly in the fare." },
    { question: "What is the time difference between Ireland and India?", answer: "India is 5 hours 30 minutes ahead of Ireland in winter and 4 hours 30 minutes ahead in Irish summer time." },
  ],
}
