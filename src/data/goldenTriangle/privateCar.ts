import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, LEG, RATE, TAJ_NOTE, VEHICLE, WA, range } from "./shared"

const fareRows = (lo: number, hi: number, label: string) => [label, `${lo.toLocaleString("en-IN")}–${hi.toLocaleString("en-IN")}`, range(lo, hi, RATE.sedan), range(lo, hi, RATE.ertiga), range(lo, hi, RATE.crysta)]

export const privateCar: GTPage = {
  slug: "golden-triangle-private-car-with-driver",
  group: "international",
  keyword: "golden triangle private car with driver",
  secondary: ["golden triangle tour by car", "private driver in india", "delhi agra jaipur tour by car", "golden triangle india tour with driver", "hire car with driver golden triangle"],
  label: "Golden Triangle Private Car with Driver",
  metaTitle: "Golden Triangle Private Car with Driver – From ₹11/km",
  metaDescription:
    "Hire a private car with driver for the Golden Triangle tour of Delhi, Agra and Jaipur. 3 to 6 day plans, per-km pricing from ₹11, airport pickup, 24x7 support.",
  h1: "Golden Triangle Tour by Car with a Private Driver",
  intro: [
    "A **Golden Triangle private car with driver** is one air-conditioned car and one professional driver who stay with you from your first pickup in Delhi to your last drop, usually over three to six days. You choose the start time each morning, the stops on the road and the hours you spend at each monument, while the driver takes care of traffic, parking and timings.",
    `This is the most common way to do a **Golden Triangle tour by car** across Delhi, Agra and Jaipur, about 750 km of road plus local sightseeing. Go India Cab prices the car by the kilometre (₹${RATE.sedan} for a sedan, ₹${RATE.ertiga} for an Ertiga, ₹${RATE.crysta} for an Innova Crysta) and sends a written quote with every extra listed before you pay.`,
  ],
  image: { src: "/guest-photos/india-gate-delhi-guests-golden-triangle-private-car.jpg", alt: "Group of travellers at India Gate in Delhi at the start of a Golden Triangle tour by private car", photo: true },
  photos: [
    { section: "How a Typical Day Works", src: "/guest-photos/taj-mahal-agra-guests-on-bench-golden-triangle-car-tour.jpg", alt: "Four travellers seated on a bench in the Taj Mahal gardens at Agra during a Golden Triangle car tour", width: 960, height: 1280, caption: "The Taj Mahal gardens, Agra: the driver waits while you explore" },
    { section: "Choosing the Car: Sedan, Ertiga, Crysta or a Group Van", src: "/guest-photos/golden-triangle-group-van-sunset-private-driver.jpg", alt: "White Force Urbania group van parked at sunset, an option for larger Golden Triangle groups", width: 1280, height: 960, caption: "A premium group van, quoted on request for larger parties" },
    { section: "Families, Elders, Solo Travellers and Women: What to Ask", src: "/guest-photos/golden-triangle-group-van-leather-seats-interior.jpg", alt: "Cream leather reclining seats with elephant embroidery inside a premium group van, comfortable for elders on long drives", width: 747, height: 1600, caption: "Reclining seats make a long day on the road easier for elders" },
    { section: "Flexible Stops Along the Way", src: "/guest-photos/hawa-mahal-jaipur-guests-golden-triangle-car-tour.jpg", alt: "Five travellers standing in front of the Hawa Mahal in Jaipur on a Golden Triangle car tour", width: 528, height: 580, caption: "Hawa Mahal, Jaipur: best photographed in the morning light" },
  ],
  facts: [
    ["What you get", "Car + driver, whole trip"],
    ["Usual length", "3–6 days"],
    ["Pricing", "Per km, quote in INR"],
    ["Pickup", "Delhi hotel or airport"],
  ],
  form: { trip: "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi", flight: true },
  sections: [
    {
      h2: "What a Private Car with Driver Means in India",
      blocks: [
        { t: "p", text: "In India, hiring a car almost always means hiring it **with** a driver. Self-drive is rare for visitors, and on the Golden Triangle a local driver spares you the city traffic, the unfamiliar road habits and the hunt for parking near every monument. The car carries only your party, there is no shared timetable, and the driver follows your plan." },
        { t: "p", text: "It is not a guided tour. The driver drives, advises on timings and waits at each stop. Inside the monuments you walk on your own, or you hire a licensed guide at the gate. If you want commentary and also a car, the two services sit side by side and are paid separately." },
        { t: "p", text: "Compared with a fixed-date group tour, a private car lets you shorten a stop you do not enjoy, extend one you love and add places no coach would visit. Compared with trains and taxis between cities, it removes the luggage handling and the waiting." },
      ],
    },
    {
      h2: "The Golden Triangle by Car: Route and Distances",
      blocks: [
        { t: "p", text: "The circuit joins India's capital with two historic cities, in a loop that most visitors drive clockwise. The table shows the main legs, with the road and the usual drive time before stops." },
        {
          t: "table",
          head: ["Leg", "Distance", "Usual drive time", "Main road"],
          rows: [
            [`[Delhi to Agra](${EXISTING.delhiAgra.href})`, LEG.delhiAgra.km + " km", LEG.delhiAgra.time, LEG.delhiAgra.road],
            ["[Agra to Jaipur](/agra-to-jaipur-taxi)", LEG.agraJaipur.km + " km", LEG.agraJaipur.time, LEG.agraJaipur.road],
            ["[Jaipur to Delhi](/jaipur-to-delhi-taxi)", LEG.jaipurDelhi.km + " km", LEG.jaipurDelhi.time, LEG.jaipurDelhi.road],
          ],
          caption: "Approximate figures. Traffic, stops and your hotel locations change the final distance.",
        },
        { t: "p", text: "The three legs add up to roughly 750 km. Local sightseeing in each city, the drive to a hotel and any detour bring a real trip to about 780 to 1,050 km, depending on how many days you take." },
      ],
    },
    {
      h2: "How a Typical Day Works",
      blocks: [
        {
          t: "ol",
          items: [
            "The evening before, you agree the start time with the driver, for example 7:30 AM for the drive to Agra.",
            "The driver arrives at your hotel a few minutes early, and the bags go into the boot.",
            "On drive days there is a break about every two hours for tea, food or washrooms.",
            "At each monument the driver drops you at the entrance or parking area, gives you a number to call and waits.",
            "After your last visit you are dropped at your hotel. The driver stays nearby and arranges their own overnight stay.",
          ],
        },
        TAJ_NOTE,
      ],
    },
    {
      h2: "Delhi, Agra and Jaipur: What the Car Does Each Day",
      blocks: [
        { t: "h3", text: "Delhi: the first day" },
        { t: "p", text: "Delhi is spread out, and a car with a driver is the easiest way to link its sights in one day: India Gate, the Lotus Temple, Humayun's Tomb and the older lanes around Jama Masjid. Many travellers keep this day light after a long flight and add the bigger drive on day two." },
        { t: "h3", text: "Agra: the Taj Mahal and more" },
        { t: "p", text: "The Yamuna Expressway makes the first leg quick. In Agra the driver takes you to the Taj Mahal parking, then on to Agra Fort. A second visit at sunset from Mehtab Bagh, on the far bank of the river, is easy to add when you have your own car." },
        { t: "h3", text: "Jaipur: the pink city" },
        { t: "p", text: "The drive from Agra is long, so most plans halt at Fatehpur Sikri on the way. In Jaipur the car covers Amber Fort, the City Palace, Jantar Mantar and the old bazaars, which are too far apart for a comfortable walk. See our [3-day](/golden-triangle-3-days), [4-day](/golden-triangle-4-days), [5-day](/golden-triangle-5-days) and [6-day](/golden-triangle-6-days) plans for day-by-day versions." },
      ],
    },
    {
      h2: "What Is Included and What Is Not",
      blocks: [
        {
          t: "table",
          head: ["Included in the car fare", "Paid separately"],
          rows: [
            ["Air-conditioned car for your group only", "Hotels and meals"],
            ["Professional driver for the whole trip", "Monument tickets and guides"],
            ["Fuel for the km driven", "Driver allowance for nights away from Delhi (listed in the quote)"],
            ["Pickups and drops at hotels, stations and airports", "Tolls, parking, state entry tax and GST (listed in the quote)"],
          ],
        },
        EXTRAS_NOTE,
      ],
    },
    {
      h2: "About Your Driver",
      blocks: [
        {
          t: "ul",
          items: [
            "Drivers are used to the Delhi–Agra–Jaipur highways and know the hotel areas and monument parking in each city.",
            "Before the trip you receive the driver's name, mobile number and the car's registration number.",
            "Our booking team works in English and Hindi. Drivers speak Hindi and varying levels of English; if good English matters to you, say so when booking.",
            "You can reach the driver and our 24x7 support line by phone or WhatsApp throughout the trip.",
          ],
        },
      ],
    },
    {
      h2: "Choosing the Car: Sedan, Ertiga, Crysta or a Group Van",
      blocks: [
        { t: "p", text: "The right car depends on the number of people and, just as much, on the number of large suitcases. A full third row leaves little boot space, so count bags before you count seats." },
        {
          t: "table",
          head: ["Travellers", "Car", "Large suitcases", "Rate"],
          rows: [
            ["1–2 adults", `[Sedan](${VEHICLE.sedan.href})`, "2", `₹${RATE.sedan} per km`],
            ["3–4 adults", `[Ertiga](${VEHICLE.ertiga.href})`, "3–4 (third row folded)", `₹${RATE.ertiga} per km`],
            ["4–6 adults or elders", `[Innova Crysta](${VEHICLE.crysta.href})`, "4–5", `₹${RATE.crysta} per km`],
            ["9 or more", "[Tempo Traveller](/tempo-traveller-on-rent-in-delhi)", "Confirmed by group size", "₹26 per km"],
          ],
          caption: "Per-km rates are published. A Hycross and premium group vans are quoted on request, subject to availability.",
        },
        { t: "p", text: "For a group, ask about a roomier van. The reclining seats and wide aisle suit a long day on the road, and the whole party travels together. We confirm the exact vehicle, seats and bag space when your booking is accepted." },
      ],
    },
    {
      h2: "Price of a Private Car with Driver for the Golden Triangle",
      blocks: [
        {
          t: "table",
          head: ["Trip length", "Approx. km", "Sedan", "Ertiga", "Innova Crysta"],
          rows: [
            fareRows(780, 850, "[3 days](/golden-triangle-3-days)"),
            fareRows(820, 900, "[4 days](/golden-triangle-4-days)"),
            fareRows(880, 960, "[5 days](/golden-triangle-5-days)"),
            fareRows(950, 1050, "[6 days](/golden-triangle-6-days)"),
          ],
          caption: "Estimates in Indian rupees (INR): km × per-km rate, before driver allowance, tolls, parking, state entry tax and GST.",
        },
        { t: "p", text: "Quotes are in Indian rupees. If you pay by an overseas card, your bank converts the amount at its own rate and may add a foreign transaction fee." },
      ],
    },
    {
      h2: "How to Compare Private Car Quotes Fairly",
      blocks: [
        { t: "p", text: "Two quotes for the same trip can look very different. The gap is usually in what is left out, not in the car. Before you compare, check these points." },
        {
          t: "ol",
          items: [
            "Is the price per km, or a single package number? Ask for the estimated km next to it.",
            "Is the driver allowance for nights away from Delhi listed, and for how many nights?",
            "Are tolls, parking and state entry tax shown as lines, or hidden in a round figure?",
            "Is there a minimum daily km on multi-day trips?",
            "Is there a night charge for driving between 10 PM and 6 AM?",
            "Is GST included or added at the end?",
            "What are the cancellation terms, and where are they written?",
          ],
        },
        { t: "p", text: "Our written quote lists each of these separately, and nothing is booked until you accept it. Cancellation terms are in our [Terms & Conditions](/terms-conditions)." },
      ],
    },
    {
      h2: "Private Car, Tour Bus, Self-Drive or Train: Which Suits You",
      blocks: [
        {
          t: "table",
          head: ["Option", "Strength", "Limit"],
          rows: [
            ["Private car with driver", "Your own timing, stops and luggage space", "Costs more than a seat on a shared tour"],
            ["Group tour bus", "Lower price per head", "Fixed timetable, shared stops"],
            ["Self-drive", "Full control of the wheel", "Uncommon in India, busy roads and parking"],
            ["Train plus local taxi", "Cheap between cities", "Transfers, waiting and bag handling at each stop"],
          ],
          caption: "A general comparison; your priorities decide the best fit.",
        },
        { t: "p", text: "For a family, elders or anyone with more than a cabin bag, the private car usually wins on comfort. For a solo traveller on a tight budget, trains between cities with a local taxi in each can cost less." },
      ],
    },
    {
      h2: "Flexible Stops Along the Way",
      blocks: [
        { t: "p", text: "Because the car is yours, you can add stops the bus tours skip: Fatehpur Sikri, about 40 km from Agra, and the Abhaneri stepwell a short way off the highway before Jaipur, Mehtab Bagh for the Taj at sunset, or Neemrana on the way back to Delhi. If you would rather not visit shops or emporiums, tell the driver; the plan is yours." },
        { t: "p", text: `In Jaipur, the Hawa Mahal is best photographed in the morning light, before the street fills up. Route details for each leg: [Delhi to Agra](${EXISTING.delhiAgra.href}), [Agra to Jaipur](/agra-to-jaipur-taxi) and [Jaipur to Delhi](/jaipur-to-delhi-taxi).` },
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour by Car",
      blocks: [
        {
          t: "table",
          head: ["Season", "Months", "What to expect"],
          rows: [
            ["Cool and dry", "October to March", "The most popular time; early mornings in December and January can be foggy"],
            ["Hot", "April to June", "Daytime heat often above 40°C; sightsee early and late"],
            ["Monsoon", "July to September", "Green and less crowded; expect showers and occasional delays"],
          ],
          caption: "General patterns; weather changes from year to year.",
        },
        { t: "p", text: "Book early for the cool season, because cars and good drivers fill up first around the long winter holidays." },
      ],
    },
    {
      h2: "Families, Elders, Solo Travellers and Women: What to Ask",
      blocks: [
        { t: "p", text: "A good trip starts with telling us who is travelling. The same route feels very different with young children, grandparents or a single traveller." },
        {
          t: "ul",
          items: [
            "**Families with children:** ask for a car with enough space for a child seat, and plan one fewer stop a day.",
            "**Elders:** an Innova Crysta has higher seats that are easier to climb into. Ask for hotels with a lift, and keep drives under five hours when possible.",
            "**Solo travellers and women:** you receive the driver's details in advance, and you can share them with someone at home. Tell us if you prefer a particular style of trip.",
            "**Special diets or health needs:** share them early, so the driver can plan food stops and rest breaks.",
          ],
        },
      ],
    },
    {
      h2: "How to Book",
      blocks: [
        {
          t: "ol",
          items: [
            "Send your dates, arrival flight (if any), hotels or cities, number of travellers and bags through the form on this page or [WhatsApp](" + WA + ").",
            "We reply with a written quote in INR showing the car, estimated km and every extra.",
            "Confirm and pay as the quote states, for example online through our [Pay Now](/paynow) page.",
            "Before the trip you receive the driver's name, number and car details.",
          ],
        },
        { t: "p", text: "Arriving by air? See our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page for how the pickup works, and our page for [foreign tourists](/golden-triangle-taxi-for-foreign-tourists) for payment from abroad." },
      ],
    },
    {
      h2: "Practical Tips for the Road",
      blocks: [
        { t: "ul", items: ["**Seat belts:** wear them in the front and the back; the expressway and NH-48 are fast roads.", "**Water and snacks:** keep both in the car. Highway stops are regular but can be 45 to 60 minutes apart.", "**Small cash:** carry some rupees in small notes for snacks, washrooms and tips at monuments. Tolls and parking go in your quote.", "**Monument tickets:** buy online the night before where possible to skip queues.", "**Valuables:** the boot is locked while you visit sights, but keep passports and cash on you.", "**Share your plan:** send the driver's details and your hotel list to family at home."] },
        { t: "p", text: "If anything about the car or the driver is not right, call our 24x7 support line on +91-9792-000-555 and we sort it out during the trip." },
      ],
    },
  ],
  faqs: [
    { question: "How much does a private car with driver cost for the Golden Triangle?", answer: `For 4 days, about ${range(820, 900, RATE.sedan)} in a sedan, ${range(820, 900, RATE.ertiga)} in an Ertiga or ${range(820, 900, RATE.crysta)} in an Innova Crysta for the km, before driver allowance, tolls, parking, state tax and GST.` },
    { question: "How many days do I need for a Golden Triangle tour by car?", answer: "Three days is the shortest workable plan. Four or five days is more comfortable, and six days leaves time for Fatehpur Sikri, extra Delhi sights and a slower pace." },
    { question: "What is the distance of the Golden Triangle by road?", answer: "The three main legs add up to about 750 km. With local sightseeing and detours, a real trip runs to roughly 780 to 1,050 km depending on length." },
    { question: "Is it safe to hire a private car with driver for the Golden Triangle?", answer: "It is the most common way visitors travel the route. You get the driver's name, phone and car number in advance, and our support line is available 24x7 throughout the trip." },
    { question: "Does the driver act as a guide?", answer: "No. The driver drives, advises on timings and waits at each stop. Licensed guides can be hired at the Taj Mahal, Agra Fort and Amber Fort." },
    { question: "Which car should I choose for four people with luggage?", answer: "An Ertiga suits four adults with three or four suitcases when the third row is folded. For elders or more luggage, an Innova Crysta is roomier." },
    { question: "Can a group of ten or more travel in one vehicle?", answer: "Yes. A Tempo Traveller is available at a published rate of ₹26 per km, and premium group vans are quoted on request, subject to availability." },
    { question: "Do the drivers speak English?", answer: "Our booking team speaks English. Drivers' English varies; tell us when booking if you need a driver who speaks good English." },
    { question: "Where does the driver sleep?", answer: "The driver arranges their own stay in each city; the driver allowance in your quote covers it. You do not need to book a room for the driver." },
    { question: "Can we change the plan once the trip starts?", answer: "Yes. Tell the driver and the booking team; the fare follows the km actually driven." },
    { question: "Do we need to carry cash?", answer: "Only a little, for snacks, washrooms and small tips. The car fare, tolls and parking are settled as your quote states." },
    { question: "Can you pick me up from Delhi Airport?", answer: "Yes. Share your flight number, and the driver tracks it and meets you after arrivals. Details are on our Golden Triangle airport transfer page." },
  ],
  related: ["golden-triangle-taxi", "golden-triangle-taxi-for-foreign-tourists", "golden-triangle-airport-transfer", "golden-triangle-5-days", "golden-triangle-innova-crysta-taxi", EXISTING.delhiAgra.slug],
  conclusion:
    "A private car with driver is the easiest way to see Delhi, Agra and Jaipur on your own terms: one car, one driver, your schedule and a price worked out per kilometre. Send us your dates and group size, and you get a written quote in rupees with every extra listed before you pay.",
}
