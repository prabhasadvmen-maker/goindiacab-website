import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enFJ: InternationalPage = {
  locale: "en-FJ",
  code: "fj",
  country: "Fiji",
  short: "Fiji",
  flag: "🇫🇯",
  lang: "en",
  inlineLinks: true,
  related: ["en-NZ", "en-AU", "fr-MU", "en-ZA"],
  h1: "Car with Driver in India for Travellers from Fiji",
  h1Tagline: "Girmit Roots in Uttar Pradesh, Pilgrimage & the Taj Mahal",
  metaTitle: "Car with Driver in India for Fiji Travellers – Ayodhya, Varanasi, Agra",
  metaDescription:
    "Indo-Fijian families visiting India: car with driver from Delhi for Ayodhya, Varanasi, Prayagraj, ancestral districts in Uttar Pradesh and the Taj Mahal. Fares in rupees.",
  metaDescriptionShort: "Ancestral-roots and pilgrimage trips for Indo-Fijian families",
  primaryKeyword: "car with driver India",
  secondaryKeywords: ["Girmit ancestry India trip", "Delhi to Ayodhya car", "Varanasi car with driver", "Delhi airport transfer"],
  intro:
    "Travelling from Nadi or Suva to India for a pilgrimage, a family wedding or to find the district your girmitiya ancestors left? Book a car with driver from Delhi with the fare agreed in advance. See fares above or [WhatsApp us](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "A journey back for Indo-Fijian families",
      blocks: [
        p("Between 1879 and 1916, tens of thousands of Indians travelled to Fiji as indentured labourers under the girmit system. Most sailed from Calcutta, and many came from the districts of today's **eastern Uttar Pradesh and Bihar**, with others from South India. Their descendants kept Fiji Hindi, Ramayan mandalis, Diwali and Holi alive for generations, and many Indo-Fijian families now want to see the places their elders spoke of: **Ayodhya**, **Varanasi**, the Ganga at **Prayagraj**, and the villages named on old emigration passes."),
        p("These places are far from each other and far from Delhi. A **car with a professional driver** is the most practical way to cover them, especially with older parents. **Go India Cab** is a Delhi-based taxi company: we provide the vehicle, the driver and a written fare in rupees. We do not do genealogy research or book hotels. Our team speaks English and Hindi, and most drivers speak Hindi, which Fiji Hindi speakers usually follow easily."),
      ],
    },
    {
      kind: "why",
      heading: "Why families from Fiji book a private car",
      blocks: [
        ul(
          "**Everyone in one vehicle** – grandparents, parents and children, with all the luggage.",
          "**Stops at temples and roadside dhabas** whenever you like.",
          "**Fare known before travel** – kilometres, driver allowance, tolls and state taxes listed separately.",
          "**Same driver for the whole road trip.**",
          "**Hindi-speaking drivers** who can ask for directions in villages.",
          "**24/7 support** by phone and WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arriving in Delhi",
      blocks: [
        p("Travellers from Fiji usually connect through Australia, New Zealand, Singapore or Hong Kong and land at **Terminal 3 of Indira Gandhi International Airport**. India is **6 hours 30 minutes behind Fiji**, so plan a rest day after the long journey."),
        p("Share your flight number and the number of passengers and bags when booking; the driver tracks the arrival and meets you at the arrivals pickup area."),
      ],
    },
    {
      kind: "other",
      heading: "Tracing girmit roots",
      blocks: [
        p("Emigration records for Fiji's indentured labourers usually list a name, father's name, caste, village, thana (police station area) and district. Many families have copies of these passes, or the details passed down orally. Districts that appear often in Fiji records include Basti, Gonda, Faizabad (now Ayodhya), Sultanpur, Azamgarh, Ghazipur and others in eastern Uttar Pradesh, as well as districts in Bihar and the south."),
        h3("Before you travel"),
        ul(
          "Gather every document and spelling you have; names were written by British clerks and often changed.",
          "Note the thana as well as the village; it narrows the search a lot.",
          "Look up the modern district: several district names and boundaries have changed since the 1880s.",
          "Allow flexible days; finding a village can take longer than planned.",
          "If you need archival research, arrange a researcher separately; we provide transport."
        ),
        h3("Bases for the search"),
        p("Most families stay in a city with good hotels and drive out for the day: **Ayodhya** for Basti, Gonda and Ayodhya districts; **Varanasi** for Ghazipur, Azamgarh and Jaunpur; **Lucknow** for Sultanpur and Rae Bareli. On the day, the driver can ask locally for directions in Hindi, but he is not a guide or interpreter."),
      ],
    },
    {
      kind: "outstation",
      heading: "Long routes from Delhi",
      blocks: [
        table(
          ["From Delhi to", "Approx. distance", "Suggested plan", "Page"],
          [
            ["Lucknow", "550 km", "One long day via the expressway", "[Delhi to Lucknow](/delhi-to-lucknow-cab-service)"],
            ["Ayodhya", "690 km", "Overnight in Lucknow", "[Delhi to Ayodhya](/delhi-to-ayodhya-cab-service)"],
            ["Prayagraj", "680 km", "Overnight on the way", "[Delhi to Prayagraj](/delhi-to-prayagraj-cab-service)"],
            ["Varanasi", "820 km", "Two days, or fly", "[Delhi to Varanasi](/delhi-to-varanasi-cab-service)"],
          ],
          "Approximate distances. Many families fly one way to save time."
        ),
        p("A circuit many families enjoy: drive Delhi → Agra → Lucknow → Ayodhya → Prayagraj → Varanasi over about a week, then fly from Varanasi back to Delhi or onwards. We price the road sections and show the car's return to Delhi openly in the quote."),
        outstationRates(EN_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Pilgrimage stops",
      blocks: [
        h3("Ayodhya"),
        p("The birthplace of Lord Ram and site of the Ram temple, deeply meaningful to families raised on the Ramayan in Fiji. The ghats on the Sarayu river hold an evening aarti."),
        h3("Prayagraj"),
        p("The Triveni Sangam, where the Ganga, Yamuna and the mythical Saraswati meet. During the Magh Mela (January–February) the area is crowded and traffic is restricted near the mela grounds."),
        h3("Varanasi"),
        p("The Ganga ghats, the Kashi Vishwanath temple and the evening Ganga Aarti at Dashashwamedh Ghat. Families often perform rites for ancestors here; arrange a priest through a temple or trusted contact in advance. See [cab service in Varanasi](/popular-routes/cab-service-in-varanasi)."),
        h3("Haridwar and Rishikesh"),
        p("Closer to Delhi, about 220–240 km north, for the Ganga at Har Ki Pauri. See [Delhi to Haridwar](/delhi-to-haridwar-cab-service)."),
        h3("Agra"),
        p("The Taj Mahal is about 230 km from Delhi and on the way east. **It is closed on Fridays.** Foreign visitors pay ₹1,100 plus ₹200 for the main mausoleum. See the [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide)."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling with elders",
      blocks: [
        ul(
          "Choose a higher car such as an Ertiga or Innova Crysta; it is easier to get in and out of than a low sedan.",
          "Limit driving to about 6–7 hours a day, with breaks every two to three hours.",
          "Keep medicines and water in a small bag inside the car.",
          "At ghats and temples there are many steps; plan short visits and rest in between.",
          "The driver helps with bags and drives safely, but is not a carer; travel with a family member who can assist."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Delhi and family weddings",
      blocks: [
        p("If you are in Delhi for a wedding or to meet relatives, a local package keeps one car with you for the day, waiting at each stop. For weddings, we can arrange several cars or a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) for guests."),
        localRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Payment and practical tips",
      blocks: [
        p("Fares are in **Indian rupees**; your bank converts card payments to Fijian dollars. Pay a small advance to confirm; the balance is paid as agreed in your confirmation. The booking page shows available payment methods; if your card is declined, [WhatsApp us](" + WA + ")."),
        ul(
          "**Visa:** check the current rules for your passport on the official portal, indianvisaonline.gov.in.",
          "**Weather:** North Indian winters are cold for visitors from Fiji; December and January nights can fall to around 5°C in Uttar Pradesh. Bring warm clothes. April to June is very hot.",
          "**Cash:** villages have few ATMs; carry rupees.",
          "**Food:** vegetarian food is everywhere; it is spicier and more wheat-based than Fiji Indian cooking.",
          "**Fog:** December and January mornings can delay drives and flights."
        ),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Send your route, dates and the villages or districts you want to visit on WhatsApp, or use the search box above for a single trip.",
          "Choose the vehicle and check the fare.",
          "Pay the advance to confirm.",
          "Receive the driver's details before you travel."
        ),
        p("More on the [international travellers page](/international-cab-service). Families from Mauritius will find a [Mauritius page](/fr-MU/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Festivals worth planning around",
      blocks: [
        p("Many Indo-Fijian families keep the same festivals celebrated in North India, and seeing them at their source is special. Dates follow the Hindu calendar and move each year, so check before booking."),
        ul(
          "**Diwali (October or November):** Ayodhya holds a large lamp festival on the Sarayu ghats; hotels fill and roads close near the river, so book early and expect walking.",
          "**Holi (February or March):** Mathura and Vrindavan celebrate for several days; wear old clothes.",
          "**Ram Navami (March or April):** big crowds in Ayodhya; plan early-morning temple visits.",
          "**Magh Mela at Prayagraj (January–February):** pilgrims bathe at the Sangam; vehicle access near the mela area is restricted.",
          "**Dev Deepawali at Varanasi (November):** the ghats are lit with lamps; boats and riverside hotels sell out."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Language on the road",
      blocks: [
        p("Fiji Hindi grew from the Awadhi and Bhojpuri spoken by the girmitiya, mixed with other Indian languages, English and Fijian words. In Ayodhya, Basti or Gonda, older villagers still speak Awadhi, and many visitors are moved to hear words their grandparents used. Standard Hindi, which our drivers speak, is close enough for directions, food and simple conversation; you may notice that some everyday Fiji Hindi words are unknown in India, and the reverse."),
      ],
    },
    {
      kind: "other",
      heading: "A sample 10-day family itinerary",
      blocks: [
        ol(
          "Day 1 – Arrive in Delhi, rest.",
          "Day 2 – Delhi: Akshardham, Birla Mandir, India Gate.",
          "Day 3 – Delhi → Agra; Agra Fort, and a view of the Taj across the river from Mehtab Bagh (the Taj is closed on Fridays).",
          "Day 4 – Taj Mahal in the morning, drive to Lucknow on the expressway.",
          "Day 5 – Lucknow → Ayodhya; evening aarti on the Sarayu.",
          "Day 6 – Ancestral district day trip from Ayodhya (Basti, Gonda or nearby).",
          "Day 7 – Ayodhya → Prayagraj; the Sangam.",
          "Day 8 – Prayagraj → Varanasi; Ganga Aarti in the evening.",
          "Day 9 – Varanasi ghats at dawn, Sarnath.",
          "Day 10 – Fly Varanasi → Delhi for the international connection."
        ),
        p("The car's return from Varanasi to Delhi is shown openly in the quote."),
      ],
    },
    {
      kind: "book",
      heading: "Plan your journey back",
      blocks: [
        p("Tell us where your family's story begins, or simply which temples you want to visit. We reply with a written fare in rupees and a realistic driving plan."),
      ],
    },
  ],
  faqs: [
    { question: "Can you help us find our ancestors' village?", answer: "We provide the car and a Hindi-speaking driver who can ask for directions locally. We do not do archival research; bring all the details you have." },
    { question: "How far is Ayodhya from Delhi?", answer: "About 690 km by road. Most families stop overnight in Lucknow." },
    { question: "Is it better to fly to Varanasi?", answer: "Varanasi is about 820 km from Delhi. Flying saves a day; driving lets you stop at Agra, Lucknow, Ayodhya and Prayagraj on the way." },
    { question: "Do the drivers speak Hindi?", answer: "Yes, our drivers speak Hindi, which Fiji Hindi speakers usually understand well. Our booking team also speaks English." },
    { question: "What is the time difference between Fiji and India?", answer: "India is 6 hours 30 minutes behind Fiji." },
    { question: "How much does a car with driver cost?", answer: "₹11 per km for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta, with driver allowance, tolls and taxes shown separately." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No, it is closed to visitors on Fridays." },
    { question: "Can I pay in Fijian dollars?", answer: "Fares are in Indian rupees; card payments are converted by your bank." },
    { question: "Which car is best for elderly parents?", answer: "An Ertiga or Innova Crysta: higher seats are easier to get in and out of." },
    { question: "Can we visit Ayodhya during Diwali?", answer: "Yes, but it is very crowded. Book hotels early and expect road closures near the Sarayu ghats; the car drops you at the nearest permitted point." },
    { question: "How long should we plan for the ancestral-village search?", answer: "Allow at least one full flexible day per district; finding the right village can take longer than expected." },
    { question: "Is winter a good time to visit Uttar Pradesh?", answer: "October to March is the most comfortable season, but December and January nights are cold and mornings foggy. Bring warm clothes." },
    { question: "Can we hire a Tempo Traveller for a big family group?", answer: "Yes, Tempo Travellers with 9 to 26 seats are available, priced per kilometre." },
  ],
}
