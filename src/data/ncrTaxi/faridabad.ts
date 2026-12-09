import type { NcrTaxiPage } from "./types"
import { LOCAL_FARE, OUTSTATION_RATES } from "./shared"

export const faridabad: NcrTaxiPage = {
  slug: "taxi-service-in-faridabad",
  city: "Faridabad",
  state: "Haryana",
  stateCode: "IN-HR",
  keyword: "taxi service in faridabad",
  label: "Taxi Service in Faridabad",
  metaTitle: "Taxi Service in Faridabad – Cabs for Airport, Mathura & Local Trips",
  metaDescription:
    "Book a taxi in Faridabad, NIT, Greater Faridabad or Ballabhgarh for IGI Airport, Mathura–Vrindavan, Agra and local 8 hr packages from ₹1,600. 24x7 booking.",
  h1: "Taxi Service in Faridabad for Local, Airport and Braj Trips",
  intro: [
    "Faridabad stretches for more than 20 km along the Delhi–Mathura road, from Badarpur border in the north to Ballabhgarh in the south. That length is exactly why a dependable taxi matters here: a trip from Greater Faridabad to the airport, or from Sector 15 to a hospital in South Delhi, is longer than it looks on the map.",
    "**Go India Cab** offers pre-booked taxis in Faridabad with a written fare, a named driver and a car that fits your group. Call [+91-9792-000-555](tel:+919792000555) or check your fare in the search box above.",
  ],
  image: { src: "/offer_scenic_road.webp", alt: "Open highway of the kind taken by taxis from Faridabad towards Mathura and Agra" },
  facts: [
    ["Local package", "from ₹1,600"],
    ["Outstation", "from ₹11/km"],
    ["Mathura", "≈ 115 km"],
    ["Booking", "24x7"],
  ],
  sections: [
    {
      h2: "What makes Faridabad travel different",
      blocks: [
        {
          t: "p",
          text:
            "Faridabad is an industrial city with a large residential population, and much of its traffic moves along one spine: **NH-19 (Mathura Road)**. Morning and evening peaks on that road, along with the Badarpur border crossing into Delhi, decide how long most journeys take. A driver who knows when to use the service lanes, the Gurgaon–Faridabad road or the route via Surajkund can save real time.",
        },
        {
          t: "p",
          text:
            "Being on NH-19 is also Faridabad's advantage. The road continues south to Palwal, Kosi, Mathura and Agra, so Faridabad families are the closest in the NCR to the Braj temples. Many of our Faridabad bookings are same-day trips to Vrindavan and Mathura that people from Gurgaon or Ghaziabad would treat as an overnight trip.",
        },
      ],
    },
    {
      h2: "Faridabad areas we serve",
      blocks: [
        { t: "h3", text: "Old Faridabad, NIT and central sectors" },
        {
          t: "p",
          text:
            "**NIT 1 to 5**, **Old Faridabad**, **Sector 7, 9, 10, 11, 12, 14, 15, 16, 17, 21 and 28**, and the market areas around **Neelam Chowk** and **Ajronda**. Sector 12 has the district courts and mini secretariat, and many customers book a local package for a day of government or court work there.",
        },
        { t: "h3", text: "Greater Faridabad (Neharpar)" },
        {
          t: "p",
          text:
            "Sectors **75 to 89** across the Agra Canal, home to many newer housing societies. Roads here are wide, but the canal bridges become bottlenecks in peak hours. Add your tower and gate number to the booking so the driver reaches the right entrance.",
        },
        { t: "h3", text: "Ballabhgarh, industrial belts and Surajkund" },
        {
          t: "p",
          text:
            "**Ballabhgarh**, **Sector 55 to 65**, the industrial areas at **Sector 24, 25, 58 and 59** and **Mujesar**, and the **Surajkund** and **Aravalli** side towards Gurgaon. For factory and office visits we can wait through the meeting and bring you back on a local package.",
        },
      ],
    },
    {
      h2: "Taxi options in Faridabad",
      blocks: [
        { t: "h3", text: "Local hourly packages" },
        {
          t: "p",
          text:
            "Hire a car with driver for 8 hours and 80 km or 10 hours and 100 km. Typical uses are hospital visits in Faridabad and South Delhi, shopping at Crown Interiorz or Sector 12 markets, or a day of errands that would need four or five separate app rides.",
        },
        { t: "h3", text: "Airport transfers" },
        {
          t: "p",
          text:
            "IGI Airport is about 35 to 45 km from most of Faridabad. The common route is Mathura Road to Mehrauli–Mahipalpur, or through the Gurgaon–Faridabad road and NH-48. Expect about an hour off-peak and longer during office hours. Flight tracking is included for arrivals, so a delayed flight does not mean a missed pickup.",
        },
        { t: "h3", text: "Railway stations and metro" },
        {
          t: "p",
          text:
            "**Faridabad** and **Ballabhgarh** railway stations are on the Delhi–Mathura line, and the Delhi Metro Violet Line runs through the city to **Raja Nahar Singh** in Ballabhgarh. We pick up travellers arriving by train at New Delhi, Hazrat Nizamuddin or Faridabad and drive them home or onward.",
        },
        { t: "h3", text: "Outstation trips" },
        {
          t: "p",
          text:
            "One-way and round-trip cabs to Mathura, Vrindavan, Agra, Jaipur, Haridwar and the hills. Through the Delhi–Mumbai Expressway at Sohna, Faridabad also has a quick route to [Jaipur](/delhi-to-jaipur-cab) and Rajasthan without crossing Delhi.",
        },
      ],
    },
    {
      h2: "Faridabad local taxi rates",
      blocks: [
        {
          t: "p",
          text:
            "These are the published package rates. The booking box shows the final total for your car and date, including tolls and parking as separate lines.",
        },
        LOCAL_FARE,
        {
          t: "note",
          text:
            "Crossing the Badarpur border into Delhi, or entering Uttar Pradesh on the way to Mathura, can add a state entry charge. It is shown in your fare before you confirm, never added afterwards.",
        },
      ],
    },
    {
      h2: "Outstation cab rates and trips from Faridabad",
      blocks: [
        OUTSTATION_RATES,
        {
          t: "table",
          caption: "Approximate road distances from central Faridabad; your pickup sector and route change the exact figure.",
          head: ["Destination", "Approx. distance", "Route"],
          rows: [
            ["[Mathura](/delhi-to-mathura-cab-service)", "≈ 115 km", "NH-19 via Palwal and Kosi Kalan"],
            ["[Vrindavan](/delhi-to-vrindavan-cab-service)", "≈ 120 km", "NH-19, turning off before Mathura city"],
            ["[Agra](/faridabad-to-agra-taxi)", "≈ 175 km", "NH-19 through Mathura"],
            ["[Jaipur](/delhi-to-jaipur-cab)", "≈ 250 km", "Gurgaon–Faridabad road to Sohna, then the Delhi–Mumbai Expressway"],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "≈ 240 km", "Through Delhi or the Eastern Peripheral Expressway, then NH-334"],
          ],
        },
      ],
    },
    {
      h2: "Day trips to Mathura and Vrindavan from Faridabad",
      blocks: [
        {
          t: "p",
          text:
            "A Braj day trip is the single most popular outstation booking from Faridabad. Leave around 6 AM and you reach Vrindavan in time for the morning darshan at Banke Bihari temple. Prem Mandir, ISKCON Vrindavan and the Shri Krishna Janmabhoomi in Mathura fit comfortably in the same day, and you are home by night.",
        },
        {
          t: "ul",
          items: [
            "**Temple timings:** most Vrindavan temples close for a few hours in the afternoon. Plan darshan for the morning and evening slots.",
            "**Festival crowds:** Janmashtami and Holi bring very large crowds and traffic restrictions in Mathura and Vrindavan. Start earlier and expect to walk the last stretch.",
            "**Add Agra:** with an extra day, continue 60 km to Agra for the Taj Mahal (closed on Fridays) and Agra Fort.",
            "**Car choice:** for six or more family members, an Innova Crysta or a 12-seat tempo traveller is more comfortable than two small cars.",
          ],
        },
      ],
    },
    {
      h2: "Business and industrial travel in Faridabad",
      blocks: [
        {
          t: "p",
          text:
            "Faridabad is one of Haryana's oldest industrial towns, and many of our weekday bookings are for factory audits, vendor visits and guests flying in for meetings. A car on a local package can wait at the plant gate through the visit, then continue to a second site in Sector 58 or Ballabhgarh without a new booking.",
        },
        {
          t: "ul",
          items: [
            "**Visitor pickups:** we collect guests from IGI or a Delhi hotel and bring them to the plant, with the driver holding a name board.",
            "**Billing:** GST invoices and monthly billing are available for registered companies.",
            "**Shift-time drops:** late-evening drops for staff are planned in advance so the car is waiting when the shift ends.",
          ],
        },
      ],
    },
    {
      h2: "Traffic and local tips for Faridabad",
      blocks: [
        {
          t: "ul",
          items: [
            "**Badarpur border:** the busiest point on any Faridabad–Delhi trip, especially 8 to 11 AM northbound and 6 to 9 PM southbound.",
            "**Surajkund Mela:** the international crafts fair, usually held in February, draws large crowds to the Surajkund road. Book a drop and pickup point in advance.",
            "**Monsoon:** low-lying stretches near the railway underpasses can waterlog after heavy rain. Our drivers reroute when needed.",
            "**Greater Faridabad:** leave a few minutes early to account for the canal bridges at peak hours.",
          ],
        },
      ],
    },
    {
      h2: "How to book your Faridabad taxi",
      blocks: [
        {
          t: "ol",
          items: [
            "Fill in your pickup sector, destination, date and time in the search box at the top.",
            "Choose a car and check the fare breakup with tolls, state tax and driver allowance listed.",
            "Confirm online with a small advance, or call us to book over the phone.",
            "Get the driver's name, number and car details before pickup, and pay the balance as agreed.",
          ],
        },
        {
          t: "p",
          text:
            "Travelling across the NCR? We also run [taxi service in Gurgaon](/taxi-service-in-gurgaon), [taxi service in Ghaziabad](/taxi-service-in-ghaziabad), [cab service in Noida](/popular-routes/cab-service-in-noida) and [cab service in Delhi](/cab-service-in-delhi). For groups, see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi).",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How much is a local taxi in Faridabad for 8 hours?",
      answer:
        "An 8 hour, 80 km package costs ₹1,600 for a Wagon-R, ₹2,000 for a Dzire, ₹2,500 for an Ertiga and ₹3,500 for an Innova Crysta. Tolls and parking are shown separately.",
    },
    {
      question: "How far is Delhi Airport from Faridabad?",
      answer:
        "IGI Airport is about 35 to 45 km from most of Faridabad. The drive usually takes about an hour off-peak and longer during office hours.",
    },
    {
      question: "Can I do a same-day Mathura–Vrindavan trip from Faridabad?",
      answer:
        "Yes. Vrindavan is about 120 km away on NH-19. Leaving around 6 AM gives you time for the morning and evening darshan and a return the same night.",
    },
    {
      question: "Do you pick up from Greater Faridabad and Ballabhgarh?",
      answer:
        "Yes. We pick up from all sectors including Greater Faridabad (Sectors 75–89), Ballabhgarh and the industrial areas.",
    },
    {
      question: "What is the taxi fare from Faridabad to Agra?",
      answer:
        "Agra is about 175 km from Faridabad. Outstation rates start at ₹11/km for a sedan, ₹14/km for an Ertiga and ₹16/km for an Innova Crysta, with tolls and state tax listed separately.",
    },
    {
      question: "Is a tempo traveller available in Faridabad?",
      answer:
        "Yes. Tempo travellers with 9 to 26 seats are available for weddings, pilgrimages and company outings, with local packages from ₹5,500 for 12 seats.",
    },
  ],
  areas: ["Faridabad", "NIT Faridabad", "Greater Faridabad", "Ballabhgarh", "Old Faridabad", "Surajkund", "Sector 15 Faridabad"],
  trips: [
    { label: "Faridabad to Agra taxi", href: "/faridabad-to-agra-taxi" },
    { label: "Delhi to Mathura cab", href: "/delhi-to-mathura-cab-service" },
    { label: "Delhi to Vrindavan cab", href: "/delhi-to-vrindavan-cab-service" },
    { label: "Delhi to Jaipur cab", href: "/delhi-to-jaipur-cab" },
    { label: "Uttar Pradesh taxi from Delhi", href: "/taxi/uttar-pradesh-taxi-service-from-delhi" },
  ],
  conclusion:
    "Faridabad's long Mathura Road corridor makes timing and local knowledge important, and puts the Braj temples, Agra and the Delhi airport all within easy reach. A pre-booked Go India Cab gives you a fixed fare and a driver who knows the shortcuts, from NIT to Terminal 3 or from Greater Faridabad to Vrindavan.",
}
