import type { CharDhamPage } from "./types"
import { estimateTable, rateCard, REGISTRATION_NOTE, KEDARNATH_NOTE, fareRange, KM, RATE } from "./shared"

export const UK_IMG = {
  src: "/outstation-images/Uttarakhand-Taxi-Services.jpg.webp",
  alt: "Go India Cab Uttarakhand taxi service collage with Kedarnath, Badrinath, Har Ki Pauri and Rishikesh, a sedan and a Tempo Traveller",
}

export const pillarPage: CharDhamPage = {
  slug: "char-dham-yatra-taxi-service",
  group: "pillar",
  keyword: "Char Dham Yatra Taxi Service",
  secondary: [
    "Char Dham Yatra by Car",
    "Char Dham Taxi Package",
    "Char Dham Tour Taxi",
    "Char Dham Cab Booking",
    "Char Dham Yatra Car Rental",
    "Char Dham Private Taxi Service",
    "Char Dham Yatra from Delhi",
  ],
  label: "Char Dham Yatra Taxi Service",
  metaTitle: "Char Dham Yatra Taxi Service | Private Car from Delhi",
  metaDescription:
    "Char Dham Yatra taxi service from Delhi, Haridwar, Rishikesh and Dehradun. Private sedan, Ertiga, Innova Crysta or Tempo Traveller with driver from ₹{{r:11}}/km.",
  h1: "Char Dham Yatra Taxi Service",
  intro: [
    "**Go India Cab** runs private taxis for the Char Dham Yatra to Yamunotri, Gangotri, Kedarnath and Badrinath, with pickup from Delhi NCR, Haridwar, Rishikesh or Dehradun. One car and one driver stay with your family for the whole circuit, on your schedule, with halts where you want them.",
    "Choose a sedan, Ertiga, Innova Crysta or Tempo Traveller. Every booking starts with a written quote that shows the per-km rate, the estimated km and each extra separately.",
  ],
  image: UK_IMG,
  facts: [
    ["Circuit", "Yamunotri → Gangotri → Kedarnath → Badrinath"],
    ["Usual duration", "10–12 days from Delhi"],
    ["Distance", "≈1,800–2,100 km from Delhi"],
    ["Rates", "Sedan ₹{{r:11}}/km · Crysta ₹{{r:16}}/km"],
  ],
  pickup: "Delhi",
  trip: "Char Dham (all four Dhams)",
  itinerary: ["Delhi", "Barkot", "Yamunotri", "Uttarkashi", "Gangotri", "Guptkashi", "Kedarnath", "Badrinath", "Rishikesh", "Delhi"],
  sections: [
    {
      h2: "Quick Answer: How a Char Dham Yatra Taxi Works",
      blocks: [
        {
          t: "p",
          text: `A Char Dham Yatra taxi is a private car or Tempo Traveller with a driver that takes you around all four Dhams in the traditional order, **Yamunotri, Gangotri, Kedarnath, then Badrinath**, and brings you back to your pickup city. From Delhi the circuit is about **1,800–2,100 km** and usually takes **10 to 12 days**. At our rates the km charge comes to roughly **${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.sedan)} in a sedan** and **${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.crysta)} in an Innova Crysta**, before driver allowance, tolls, parking, state tax and GST.`,
        },
        {
          t: "p",
          text: "The taxi drives to Janki Chatti for Yamunotri, to Gangotri town, to Sonprayag for Kedarnath and to Badrinath town. Yamunotri and Kedarnath are completed on foot or by pony, palki or helicopter from the road head; the driver waits for you there.",
        },
      ],
    },
    {
      h2: "Char Dham Yatra by Private Car: What You Get",
      blocks: [
        {
          t: "p",
          text: "A private taxi is the most flexible way to do the yatra. The bus timetable decides when a group leaves; with your own car you leave Barkot at 5 am to beat the Janki Chatti queue, stop at Devprayag for the sangam, or add a rest day at Guptkashi if someone in the family needs it.",
        },
        {
          t: "ul",
          items: [
            "**One vehicle for the whole trip.** The same car and driver from pickup to drop, so luggage stays in the boot and you never hunt for local transport between Dhams.",
            "**A day planned with the driver.** Each morning you agree the start time, the halts and the night stop, so the mountain stretches are covered in daylight.",
            "**Halts you choose.** Barkot, Uttarkashi, Guptkashi or Sitapur, Joshimath (Jyotirmath) or Pipalkoti: you or the driver pick the night stops; we can suggest hotels in each.",
            "**Pickup from home or a station.** Any address in Delhi NCR, or Haridwar, Rishikesh and Dehradun stations, bus stands and Jolly Grant airport.",
            "**A written quote first.** Per-km rate, estimated km, driver allowance, tolls, parking and state tax listed separately before you pay anything.",
          ],
        },
        {
          t: "p",
          text: "Starting from Delhi? See the [Delhi to Char Dham taxi](/delhi-to-char-dham-yatra-taxi) page for the first-day route and pickup details. Already in Uttarakhand? Start from [Haridwar](/haridwar-to-char-dham-yatra-taxi), [Rishikesh](/rishikesh-to-char-dham-yatra-taxi) or [Dehradun](/dehradun-to-char-dham-yatra-taxi) and save a day of highway driving.",
        },
      ],
    },
    {
      h2: "The Char Dham Circuit: Order, Road Heads and Altitudes",
      blocks: [
        {
          t: "p",
          text: "The yatra is traditionally done from west to east, which is also the most practical order by road: each Dham is reached from the valley of its own river, and the drive moves from the Yamuna valley to the Bhagirathi, then the Mandakini, then the Alaknanda.",
        },
        {
          t: "table",
          head: ["Dham", "Taxi goes up to", "Then", "Temple altitude"],
          rows: [
            ["[Yamunotri](/yamunotri-yatra-taxi-service)", "Janki Chatti (via Barkot)", "Trek of about 6 km; pony, palki or pithu available", "about 3,235 m"],
            ["[Gangotri](/gangotri-yatra-taxi-service)", "Gangotri town (via Uttarkashi)", "Short walk to the temple", "about 3,415 m"],
            ["[Kedarnath](/kedarnath-yatra-taxi-service)", "Sonprayag (via Guptkashi)", "Shuttle to Gaurikund, then a trek of about 16 km, or helicopter", "about 3,580 m"],
            ["[Badrinath](/badrinath-yatra-taxi-service)", "Badrinath town (via Joshimath)", "Short walk to the temple", "about 3,130 m"],
          ],
          caption: "Altitudes as given in the Uttarakhand health advisory and the AIIMS Rishikesh medical advisory for pilgrims, rounded.",
        },
        KEDARNATH_NOTE,
        {
          t: "p",
          text: "The full stage-by-stage route, with both road options to Barkot and to Badrinath, is on the [Char Dham Yatra route map](/char-dham-yatra-route-map) page, and the [Char Dham distance guide](/char-dham-yatra-distance-guide) lists km and driving time for every leg.",
        },
      ],
    },
    {
      id: "fares",
      h2: "Char Dham Taxi Package Cost from Delhi",
      blocks: [
        {
          t: "p",
          text: "We charge per km, so the fare follows the distance you actually drive. The table shows what the km charge comes to for a complete Delhi–Char Dham–Delhi circuit in each vehicle.",
        },
        estimateTable("delhiCircuit"),
        {
          t: "p",
          text: "Starting from Haridwar, Rishikesh or Dehradun cuts roughly 450 km from the total. Do Dham and single-Dham trips cost far less. All of these are worked out on the [Char Dham Yatra taxi fare](/char-dham-yatra-taxi-fare) page, with the full list of what is included and what is extra.",
        },
        rateCard(),
      ],
    },
    {
      h2: "Choose Your Vehicle for the Char Dham Yatra",
      blocks: [
        {
          t: "p",
          text: "Pick the vehicle by passengers and luggage first, then by comfort. Ten days on mountain roads is a long time in a cramped car.",
        },
        {
          t: "ul",
          items: [
            "[Sedan taxi](/char-dham-yatra-sedan-taxi) (Dzire / Etios): up to 4 passengers with soft bags. The cheapest way to do the circuit.",
            "[Ertiga taxi](/char-dham-yatra-ertiga-taxi) (or Carens): 6 passengers; with all three rows in use, luggage space is tight, so a roof carrier helps.",
            "[Innova Crysta taxi](/char-dham-yatra-innova-crysta-taxi): 6–7 passengers, more legroom and ground clearance. The usual choice for families with elders.",
            "[Tempo Traveller](/char-dham-yatra-tempo-traveller): 9 to 20 seats for extended families and groups; the lowest cost per person.",
          ],
        },
      ],
    },
    {
      h2: "Registration, Permits and Paperwork",
      blocks: [
        REGISTRATION_NOTE,
        {
          t: "ul",
          items: [
            "**Yatra registration (every pilgrim):** done once for all the Dhams you plan to visit. Keep the registration letter or QR code and the photo ID you registered with; they are checked on the way.",
            "**Vehicle papers (our side):** a commercial vehicle on the Char Dham route needs a Green Card and a trip card from the Uttarakhand Transport Department, plus Uttarakhand tax for an outside-state taxi. The trip card is generated with your group ID and passenger list.",
            "**Kedarnath helicopter (optional):** booked only on IRCTC HeliYatra, after registration. Book the helicopter first, then fix the taxi dates around it.",
            "**Health check:** the state health advisory asks older pilgrims and anyone with heart disease, asthma, high blood pressure or diabetes to get a check-up before the yatra. Screening points run along the route in season.",
          ],
        },
        {
          t: "p",
          text: "The [Char Dham Yatra travel guide](/char-dham-yatra-travel-guide) covers registration step by step, along with what to pack, money and mobile network on the route, and emergency numbers.",
        },
      ],
    },
    {
      h2: "How Many Days Does the Char Dham Yatra by Car Take?",
      blocks: [
        {
          t: "p",
          text: "From Delhi, **10 days** is the practical minimum for all four Dhams with one night at each base. **12 days** adds buffer for weather and a sightseeing stop or two. **15 days** suits elders and anyone who wants rest days and side trips. From Haridwar or Rishikesh subtract about a day at each end.",
        },
        {
          t: "table",
          head: ["Plan", "Best for", "Day-by-day plan"],
          rows: [
            ["10 days", "Fit travellers, fixed leave", "[10-day Char Dham itinerary](/char-dham-yatra-itinerary-10-days)"],
            ["12 days", "Families, a weather buffer", "[12-day Char Dham itinerary](/char-dham-yatra-itinerary-12-days)"],
            ["15 days", "Elders, unhurried travel, side trips", "[15-day Char Dham itinerary](/char-dham-yatra-itinerary-15-days)"],
          ],
        },
        {
          t: "p",
          text: "Short on time? Many families do only two Dhams. Taxis for a single Dham from Delhi are on the [Delhi to Kedarnath taxi](/delhi-to-kedarnath-taxi), [Badrinath taxi service](/delhi-to-badrinath-taxi), [Delhi to Gangotri taxi](/delhi-to-gangotri-taxi) and [Delhi to Yamunotri taxi](/delhi-to-yamunotri-taxi) pages.",
        },
      ],
    },
    {
      h2: "Best Time for the Yatra by Taxi",
      blocks: [
        {
          t: "p",
          text: "The temples open in late April or May (Yamunotri and Gangotri on Akshaya Tritiya, Kedarnath and Badrinath on dates announced by the temple committee) and close for winter around Diwali to November. **May–June** and **mid-September–October** are the best months to drive. July and August bring monsoon landslides, and road closures of a few hours to a day are common, so keep spare days if you travel then.",
        },
        {
          t: "p",
          text: "Month-by-month advice, crowds and the closing traditions are on [best time for Char Dham Yatra](/best-time-for-char-dham-yatra).",
        },
      ],
    },
    {
      h2: "How to Book Your Char Dham Taxi",
      blocks: [
        {
          t: "ol",
          items: [
            "**Send your plan:** pickup city, dates, number of passengers, luggage and which Dhams. Use the enquiry form on this page, WhatsApp or a call.",
            "**Get a written quote:** vehicle, per-km rate, estimated km, driver allowance, tolls, parking and Uttarakhand state tax, each listed separately.",
            "**Register for the yatra** on the Uttarakhand Tourism portal and send us the group ID and passenger names.",
            "**Confirm the booking.** We share the driver's name, phone number and vehicle number before departure.",
            "**Travel and settle** by the final km reading; you get an itemised bill.",
          ],
        },
      ],
    },
    {
      h2: "Safety on the Char Dham Roads",
      blocks: [
        {
          t: "ul",
          items: [
            "**Daylight driving:** we plan the day so the mountain stretches are done in daylight. Late-evening driving after a trek day is avoided wherever the plan allows.",
            "**Weather first:** if police or the district administration hold traffic because of a landslide or heavy rain, we wait. No darshan is worth a risky road.",
            "**Altitude:** Kedarnath and Gangotri are above 3,400 m. Walk slowly, drink water and tell the driver early if anyone feels unwell, so you can head lower.",
            "**Emergency numbers:** yatra helpline 1364 (0135-1364 from outside Uttarakhand), police 112, ambulance 108.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How much does a Char Dham Yatra taxi cost?",
      answer:
        "From Delhi the circuit is about 1,800–2,100 km. At our rates the km charge is roughly ₹{{k:19800}}–₹{{k:23100}} in a sedan (₹{{r:11}}/km), ₹{{k:25200}}–₹{{k:29400}} in an Ertiga (₹{{r:14}}/km) and ₹{{k:28800}}–₹{{k:33600}} in an Innova Crysta (₹{{r:16}}/km). Driver allowance, tolls, parking, Uttarakhand state tax and GST are extra and shown in the written quote.",
    },
    {
      question: "How many days are required for the Char Dham Yatra?",
      answer:
        "From Delhi, plan 10 days at minimum, 12 days for a comfortable pace with a weather buffer, and 14–15 days for elders or extra sightseeing. Starting from Haridwar or Rishikesh saves about a day at each end.",
    },
    {
      question: "Can we complete the Char Dham Yatra by private car?",
      answer:
        "Yes, with two treks. A private car reaches Janki Chatti for Yamunotri, Gangotri town, Sonprayag for Kedarnath and Badrinath town. Yamunotri needs a walk of about 6 km and Kedarnath about 16 km from Gaurikund, on foot, pony or palki, or by helicopter for Kedarnath.",
    },
    {
      question: "Which vehicle is best for the Char Dham Yatra?",
      answer:
        "An Innova Crysta is the most comfortable for a family of up to six or seven on hill roads. A sedan suits up to four with light luggage and is the cheapest. An Ertiga or Carens carries six on a budget. Groups of 9 to 20 are best in a Tempo Traveller.",
    },
    {
      question: "Can we book a taxi from Delhi for the Char Dham Yatra?",
      answer:
        "Yes. We pick up from any address in Delhi NCR, including Gurgaon, Noida, Faridabad and Ghaziabad, and the same car and driver stay with you for the whole yatra and drop you back home.",
    },
    {
      question: "Is a private taxi available for Kedarnath and Badrinath?",
      answer:
        "Yes. A private taxi drives all the way to Badrinath town. For Kedarnath, outside taxis stop at Sonprayag; a local shuttle goes on to Gaurikund, where the 16 km trek starts. The driver waits at Sonprayag or your Guptkashi hotel until you return.",
    },
    {
      question: "What is the best time to visit Char Dham?",
      answer:
        "May to June and mid-September to October. The temples open in late April or May and close for winter between Diwali and November. July and August are monsoon months with frequent landslides on the hill roads.",
    },
    {
      question: "Is registration mandatory for the Char Dham Yatra?",
      answer:
        "Yes. Every pilgrim must register with Uttarakhand Tourism online at registrationandtouristcare.uk.gov.in, on the Tourist Care Uttarakhand app, or at the offline counters in Haridwar and Rishikesh. Carry the registration and the ID you registered with.",
    },
    {
      question: "Does the taxi driver wait while we do the Kedarnath trek?",
      answer:
        "Yes. The car and driver stay with you for the whole booking. While you trek to Kedarnath and back, usually a night at the top, the driver waits at Sonprayag or at your hotel in Guptkashi or Sitapur.",
    },
    {
      question: "Do you book hotels and helicopter tickets?",
      answer:
        "Our booking is for the vehicle and driver. We can suggest hotels at each halt, but Kedarnath helicopter tickets can only be booked by you on the IRCTC HeliYatra website. Tell us your helicopter date and we plan the taxi days around it.",
    },
  ],
  related: [
    "delhi-to-char-dham-yatra-taxi",
    "haridwar-to-char-dham-yatra-taxi",
    "rishikesh-to-char-dham-yatra-taxi",
    "dehradun-to-char-dham-yatra-taxi",
    "char-dham-yatra-taxi-fare",
    "char-dham-yatra-itinerary-10-days",
  ],
  conclusion:
    "The Char Dham Yatra by taxi takes 10–12 days from Delhi and about 1,800–2,100 km of driving, in the order Yamunotri, Gangotri, Kedarnath, Badrinath. A private sedan, Ertiga, Innova Crysta or Tempo Traveller from Go India Cab stays with you for the whole circuit, at ₹{{r:11}} to ₹{{r:16}} per km for cars. Register every pilgrim with Uttarakhand Tourism, plan for the Yamunotri and Kedarnath treks, and send us your dates for a written quote.",
}
