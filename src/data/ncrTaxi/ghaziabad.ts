import type { NcrTaxiPage } from "./types"
import { LOCAL_FARE, OUTSTATION_RATES } from "./shared"

export const ghaziabad: NcrTaxiPage = {
  slug: "taxi-service-in-ghaziabad",
  city: "Ghaziabad",
  state: "Uttar Pradesh",
  stateCode: "IN-UP",
  keyword: "taxi service in ghaziabad",
  label: "Taxi Service in Ghaziabad",
  metaTitle: "Taxi Service in Ghaziabad – Cabs from Indirapuram, Vaishali & Raj Nagar",
  metaDescription:
    "Book a taxi in Ghaziabad for IGI or Hindon Airport, railway stations, local 8 hr packages from ₹1,600 and outstation trips to Haridwar, Rishikesh & Nainital.",
  h1: "Taxi Service in Ghaziabad – Local, Airport and Hill-Station Cabs",
  intro: [
    "Ghaziabad is the eastern gateway of the NCR. From here, the road runs east to Uttarakhand's hills and temples, and west into Delhi for offices, hospitals and the airport. **Go India Cab** gives Ghaziabad residents a pre-booked taxi with a clear fare, whether you need a drop at Anand Vihar Terminal or a three-day trip to Nainital.",
    "Pickups are available from Indirapuram, Vaishali, Kaushambi, Raj Nagar Extension, Crossings Republik and every other part of the city. Call [+91-9792-000-555](tel:+919792000555) or check your fare in the search box above.",
  ],
  image: { src: "/outstation-images/Uttar-Pradesh-Taxi-Services.jpg.webp", alt: "Highway in Uttar Pradesh used by taxis from Ghaziabad" },
  facts: [
    ["Local package", "from ₹1,600"],
    ["Outstation", "from ₹11/km"],
    ["Haridwar", "≈ 190 km"],
    ["Booking", "24x7"],
  ],
  sections: [
    {
      h2: "Where Ghaziabad travellers usually need a taxi",
      blocks: [
        {
          t: "p",
          text:
            "Most Ghaziabad trips fall into three groups. The first is the daily cross-border run into Delhi or Noida for work, hospital visits and family events. The second is reaching a station or an airport with luggage, often at odd hours. The third, and the one Ghaziabad is best placed for, is the weekend or festival trip north-east to Haridwar, Rishikesh, Mussoorie, Nainital or Jim Corbett.",
        },
        {
          t: "p",
          text:
            "Ghaziabad residents are about an hour closer to the Uttarakhand hills than people starting in south Delhi or Gurgaon, because the Delhi–Meerut Expressway and NH-334 begin almost at the doorstep. A taxi that picks you up at home and joins the expressway directly saves the slowest part of the journey.",
        },
      ],
    },
    {
      h2: "Ghaziabad localities we pick up from",
      blocks: [
        { t: "h3", text: "Trans-Hindon" },
        {
          t: "p",
          text:
            "**Indirapuram**, **Vaishali**, **Vasundhara**, **Kaushambi**, **Sahibabad** and **Shalimar Garden**. These areas sit right on the Delhi border, so trips into East Delhi, Noida and Anand Vihar are short. Gated societies in Indirapuram and Vaishali often need a visitor entry; share the gate code and the driver will handle the rest.",
        },
        { t: "h3", text: "Cis-Hindon and the old city" },
        {
          t: "p",
          text:
            "**Raj Nagar**, **Kavi Nagar**, **Nehru Nagar**, **Shastri Nagar**, **Govindpuram**, **Lohia Nagar** and the area around **Ghaziabad Junction** railway station. Narrow market lanes near Ghanta Ghar and Turab Nagar can be slow, so drivers may suggest a pickup point on the main road.",
        },
        { t: "h3", text: "Newer townships" },
        {
          t: "p",
          text:
            "**Raj Nagar Extension**, **Crossings Republik**, **Siddharth Vihar**, **Pratap Vihar** and the **NH-9 and Delhi–Meerut Expressway** corridor. Many of these townships have large campuses with several towers, so please add your tower and flat number to the booking.",
        },
      ],
    },
    {
      h2: "Airport and railway station transfers",
      blocks: [
        { t: "h3", text: "IGI Airport, Delhi" },
        {
          t: "p",
          text:
            "Indira Gandhi International Airport is roughly 40 to 50 km from most of Ghaziabad, across the whole width of Delhi. The usual routes are NH-9 and the Ring Road, or the DND Flyway and Barapullah elevated road. The drive takes 1 to 1.5 hours off-peak and longer in office hours, so for a morning flight we usually recommend leaving well before 6 AM.",
        },
        { t: "h3", text: "Hindon Airport" },
        {
          t: "p",
          text:
            "Hindon has a civil terminal with a limited set of domestic flights, and it is far closer than IGI for most Ghaziabad residents. Check that your flight actually operates from Hindon, then book the short transfer with us like any other airport drop.",
        },
        { t: "h3", text: "Railway stations and bus terminals" },
        {
          t: "p",
          text:
            "**Ghaziabad Junction** is a stop for many trains on the Delhi–Howrah and Delhi–Lucknow lines. **Anand Vihar Terminal** and the **Anand Vihar ISBT** are just across the border from Kaushambi. For a late-night train arrival, book in advance and the driver will wait at the station exit with your name.",
        },
      ],
    },
    {
      h2: "Ghaziabad taxi fare for local use",
      blocks: [
        {
          t: "p",
          text:
            "Local packages are the easiest way to cover several stops in one day, for example a hospital appointment in Delhi, a lunch in Noida and shopping back in Ghaziabad. The car waits for you between stops.",
        },
        LOCAL_FARE,
        {
          t: "note",
          text:
            "Ghaziabad is in Uttar Pradesh. When a local trip enters Delhi or Haryana, the applicable border tax and tolls are added as separate lines and shown to you before you confirm.",
        },
      ],
    },
    {
      h2: "Outstation taxi from Ghaziabad",
      blocks: [
        OUTSTATION_RATES,
        {
          t: "table",
          caption: "Approximate distances from central Ghaziabad. Your exact distance depends on the pickup address and route.",
          head: ["Destination", "Approx. distance", "Route"],
          rows: [
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "≈ 190 km", "Delhi–Meerut Expressway, then NH-334 via Muzaffarnagar"],
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "≈ 215 km", "Same road as Haridwar, about 25 km further"],
            ["[Nainital](/delhi-to-nainital-cab-service)", "≈ 280 km", "NH-9 via Hapur, Moradabad and Haldwani"],
            ["[Jim Corbett](/delhi-to-jim-corbett-cab-service)", "≈ 240 km", "NH-9 to Moradabad, then Kashipur and Ramnagar"],
            ["[Agra](/ghaziabad-to-agra-taxi)", "≈ 210–230 km", "Eastern Peripheral Expressway to the Yamuna Expressway"],
          ],
        },
        {
          t: "p",
          text:
            "Kanwar Yatra in July–August diverts or closes parts of the Meerut–Haridwar road for days at a time. If you plan a hill trip in that window, tell us your dates and we will suggest a route or a better day to travel.",
        },
      ],
    },
    {
      h2: "Pilgrimage and family trips from Ghaziabad",
      blocks: [
        {
          t: "p",
          text:
            "Many Ghaziabad families book a taxi for Ganga Snan at Har Ki Pauri in Haridwar, a visit to Garhmukteshwar on the Ganga closer to home, or a Braj circuit to [Mathura](/delhi-to-mathura-cab-service) and [Vrindavan](/delhi-to-vrindavan-cab-service). For these trips the comfort of older passengers matters more than speed, so we recommend an Innova Crysta or an Ertiga with fewer people per row.",
        },
        {
          t: "ul",
          items: [
            "**Same-day Haridwar:** leave by 5 AM, reach for the morning, attend the evening Ganga Aarti and return late at night.",
            "**Two days Haridwar–Rishikesh:** stay one night and visit Laxman Jhula, Ram Jhula and Triveni Ghat at a slower pace.",
            "**Char Dham:** for longer yatras to [Kedarnath](/delhi-to-kedarnath-cab-service) or [Badrinath](/delhi-to-badrinath-cab-service), book a hill-experienced driver and a car with a carrier for luggage.",
          ],
        },
      ],
    },
    {
      h2: "Getting between Ghaziabad, Delhi and Noida",
      blocks: [
        {
          t: "p",
          text:
            "Ghaziabad shares a border with both East Delhi and Noida, and many families live in one city while working or studying in another. The Namo Bharat (RRTS) trains and the Delhi Metro's Blue and Red Lines help for solo commuters, but they stop short when you are carrying luggage, travelling with elderly parents or need to reach a place far from a station.",
        },
        {
          t: "ul",
          items: [
            "**To Noida:** Indirapuram and Vaishali are 20 to 30 minutes from Noida Sector 18 and the film city area outside peak hours.",
            "**To East and Central Delhi:** the routes via Kaushambi and Anand Vihar, or NH-9 past Akshardham, are the usual choice; allow extra time near the border.",
            "**Hospital visits:** a local package lets the car wait while you finish an OPD visit or a day-care procedure, so you are not searching for a ride while unwell.",
          ],
        },
      ],
    },
    {
      h2: "Which car to book in Ghaziabad",
      blocks: [
        {
          t: "p",
          text:
            "A **sedan** is right for one to three people and an airport or station drop. Choose an **Ertiga** for a family of five with luggage. An **Innova Crysta** is worth the extra cost on hill roads because of its ground clearance and seat comfort. For wedding baraats, society trips and group pilgrimages, a **tempo traveller** carries 9 to 26 people in one vehicle, see [tempo traveller rental](/tempo-traveller-on-rent-in-delhi) for layouts.",
        },
      ],
    },
    {
      h2: "Booking a Ghaziabad taxi in four steps",
      blocks: [
        {
          t: "ol",
          items: [
            "Enter your pickup locality, drop point, date and time in the search box above.",
            "Pick a car and review the fare: base fare, tolls, state tax and driver allowance appear as separate lines.",
            "Confirm with a small advance online, or call us to book by phone.",
            "Get the driver and car details before pickup, and pay the balance as agreed.",
          ],
        },
        {
          t: "p",
          text:
            "Travelling from elsewhere in the NCR? See [taxi service in Gurgaon](/taxi-service-in-gurgaon), [taxi service in Faridabad](/taxi-service-in-faridabad), [cab service in Noida](/popular-routes/cab-service-in-noida) and [cab service in Delhi](/cab-service-in-delhi).",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the taxi fare in Ghaziabad for a full day?",
      answer:
        "An 8 hour, 80 km package starts at ₹1,600 for a Wagon-R and ₹2,000 for a Dzire. An Ertiga is ₹2,500 and an Innova Crysta ₹3,500. Tolls, parking and border tax are extra and listed in the fare.",
    },
    {
      question: "How long does it take from Ghaziabad to Delhi Airport by taxi?",
      answer:
        "IGI Airport is about 40 to 50 km from most of Ghaziabad. Allow 1 to 1.5 hours off-peak, and more during office hours.",
    },
    {
      question: "Do you pick up from Hindon Airport?",
      answer:
        "Yes. If your flight uses the Hindon civil terminal, book the transfer like any other airport pickup or drop and share your flight number.",
    },
    {
      question: "How far is Haridwar from Ghaziabad by road?",
      answer:
        "About 190 km via the Delhi–Meerut Expressway and NH-334. The drive usually takes 4 to 5 hours, longer during festivals and the Kanwar Yatra.",
    },
    {
      question: "Can I book a taxi from Raj Nagar Extension or Crossings Republik?",
      answer:
        "Yes. We pick up from all Ghaziabad townships. Please add your tower and flat number so the driver can find you quickly inside large societies.",
    },
    {
      question: "Is there a one-way taxi from Ghaziabad to Nainital?",
      answer:
        "Yes. One-way and round-trip cabs are available. The distance is about 280 km via Moradabad and Haldwani, with the sedan rate starting at ₹11/km.",
    },
  ],
  areas: ["Ghaziabad", "Indirapuram", "Vaishali", "Vasundhara", "Kaushambi", "Raj Nagar Extension", "Crossings Republik", "Sahibabad"],
  trips: [
    { label: "Ghaziabad to Agra taxi", href: "/ghaziabad-to-agra-taxi" },
    { label: "Delhi to Haridwar cab", href: "/delhi-to-haridwar-cab-service" },
    { label: "Delhi to Nainital cab", href: "/delhi-to-nainital-cab-service" },
    { label: "Delhi to Jim Corbett cab", href: "/delhi-to-jim-corbett-cab-service" },
    { label: "Uttarakhand taxi from Delhi", href: "/taxi/uttarakhand-taxi-service-from-delhi" },
  ],
  conclusion:
    "Ghaziabad sits between Delhi's airport and stations on one side and the Uttarakhand hills on the other. A pre-booked Go India Cab covers both: a fixed-fare drop to IGI or Anand Vihar, a full-day local package, or a family trip to Haridwar, Rishikesh or Nainital with a driver who knows the road.",
}
