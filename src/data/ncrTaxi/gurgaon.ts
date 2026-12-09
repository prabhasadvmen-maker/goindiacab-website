import type { NcrTaxiPage } from "./types"
import { LOCAL_FARE, OUTSTATION_RATES } from "./shared"

export const gurgaon: NcrTaxiPage = {
  slug: "taxi-service-in-gurgaon",
  city: "Gurgaon",
  state: "Haryana",
  stateCode: "IN-HR",
  keyword: "taxi service in gurgaon",
  label: "Taxi Service in Gurgaon",
  metaTitle: "Taxi Service in Gurgaon – Local, Airport & Outstation Cabs 24x7",
  metaDescription:
    "Book a taxi in Gurgaon (Gurugram) for Cyber City office runs, IGI Airport drops, local 8 hr packages from ₹1,600 and outstation trips at ₹11/km. 24x7 support.",
  h1: "Taxi Service in Gurgaon for Office, Airport and Outstation Travel",
  intro: [
    "Gurgaon runs on tight schedules: a 9 AM client meeting in Cyber City, a red-eye flight from Terminal 3, a weekend drive to Jaipur before the Kherki Daula queue builds. **Go India Cab** provides a pre-booked taxi in Gurgaon with a named driver, a clean AC car and a written fare before you confirm.",
    "Book a local package by the hour, a one-way airport transfer, or an outstation cab from any sector, condominium or office tower in Gurugram. Call [+91-9792-000-555](tel:+919792000555) or use the search box above.",
  ],
  image: { src: "/hero_white_sedan.webp", alt: "White sedan taxi ready for pickup at a Gurgaon office tower" },
  facts: [
    ["Local package", "from ₹1,600"],
    ["Outstation", "from ₹11/km"],
    ["IGI Airport", "≈ 15–20 km"],
    ["Booking", "24x7"],
  ],
  sections: [
    {
      h2: "Why a pre-booked taxi works better in Gurgaon",
      blocks: [
        {
          t: "p",
          text:
            "App cabs are easy to find at 2 PM on a weekday and hard to find at 6:30 PM on Golf Course Road, at 4 AM in a gated society in Sector 57, or on a Friday evening when half of Udyog Vihar heads home together. Surge pricing and last-minute cancellations are the two complaints we hear most from Gurgaon customers. A pre-booked taxi fixes both: the car and driver are assigned before the trip, and the fare is agreed in writing.",
        },
        {
          t: "p",
          text:
            "Gurgaon was officially renamed **Gurugram** in 2016, and both names point to the same city, so you can search, book and give your pickup address using either. The city spreads from the Delhi border at Sirhaul down to Manesar and Sohna, which means a single ride can easily cross 30 km. A local package with a fixed kilometre limit is often cheaper than several short app rides stitched together.",
        },
        {
          t: "ul",
          items: [
            "**Fixed fare before booking:** base fare, tolls, parking and driver allowance are listed separately.",
            "**Driver details in advance:** name, mobile number and car number reach you before pickup.",
            "**No surge:** the rate does not change because it is raining or because a cricket match just ended.",
            "**Corporate-friendly:** GST invoice on request, and repeat bookings for the same employee or visitor.",
          ],
        },
      ],
    },
    {
      h2: "Gurgaon areas we cover for pickup",
      blocks: [
        {
          t: "p",
          text:
            "Our drivers pick up across the city, including the business districts, the new sectors along the expressways and the older parts of town around Sadar Bazaar and the railway station.",
        },
        { t: "h3", text: "Business districts and office hubs" },
        {
          t: "p",
          text:
            "**DLF Cyber City** and **Cyber Hub**, **Udyog Vihar Phases 1 to 5**, **Golf Course Road**, **MG Road**, **Sohna Road** and **IMT Manesar**. For office towers, share the tower name and the gate number; security at most campuses lets a pre-registered taxi into the drop-off bay faster.",
        },
        { t: "h3", text: "Residential sectors and societies" },
        {
          t: "p",
          text:
            "**DLF Phases 1 to 5**, **Sushant Lok**, **South City**, **Nirvana Country**, **Sector 14, 15, 23 and 31**, **Palam Vihar**, the **Sector 56–57** belt, and the newer high-rises along **Golf Course Extension Road** and **Dwarka Expressway** (Sectors 99 to 113). If your society needs a gate pass, send us the visitor code and the driver will use it.",
        },
        { t: "h3", text: "Transport points" },
        {
          t: "p",
          text:
            "**Gurgaon Railway Station**, the **Rajiv Chowk** and **IFFCO Chowk** junctions, **Millennium City Centre** metro station (formerly HUDA City Centre) on the Yellow Line, and the Rapid Metro stations around Cyber City. We regularly meet customers who arrive by train or metro and need a car for the last stretch to a farmhouse or a hotel on Sohna Road.",
        },
      ],
    },
    {
      h2: "Taxi services in Gurgaon",
      blocks: [
        { t: "h3", text: "Local taxi by the hour" },
        {
          t: "p",
          text:
            "Keep a car and driver for 8 hours and 80 km, or 10 hours and 100 km. This suits a day of meetings between Cyber City, Golf Course Road and Aerocity, a shopping day at Ambience Mall and Sector 29, or a family visit that hops between three sectors. Waiting time is included in the package; extra kilometres are charged at the per-km rate listed below.",
        },
        { t: "h3", text: "Airport transfers to and from IGI" },
        {
          t: "p",
          text:
            "Most of Gurgaon is 15 to 20 km from Indira Gandhi International Airport, and the drive via NH-48 normally takes 30 to 50 minutes depending on the hour. For a domestic flight we suggest leaving three hours before departure in the evening peak; for an international flight leave earlier. For arrivals, the driver tracks your flight and waits at the Terminal 1, 2 or 3 pickup area with your name.",
        },
        { t: "h3", text: "Corporate and employee transport" },
        {
          t: "p",
          text:
            "HR and admin teams use us for visiting-client pickups, interview candidates, offsite travel and late-night employee drops. We can set up a single point of contact, monthly billing and a GST invoice in your company's name. Night drops follow the usual safety practice: the driver waits until the passenger is inside the building.",
        },
        { t: "h3", text: "Outstation taxi from Gurgaon" },
        {
          t: "p",
          text:
            "Gurgaon sits on NH-48, the main road to Rajasthan, and close to the start of the Delhi–Mumbai Expressway at Sohna. That makes it a good starting point for Jaipur, Neemrana, Alwar and Udaipur. Hill trips to Rishikesh, Mussoorie or Shimla leave Gurgaon through Delhi or the KMP Expressway, so starting early saves an hour of city traffic.",
        },
      ],
    },
    {
      h2: "Gurgaon taxi fare: local packages",
      blocks: [
        {
          t: "p",
          text:
            "These are the published Go India Cab local package rates. The booking form above shows the exact total for your date and car before you pay anything.",
        },
        LOCAL_FARE,
        {
          t: "note",
          text:
            "A trip that crosses into Delhi or Uttar Pradesh may add a state entry charge and toll. These are listed as separate lines in your fare, never folded into a higher base price.",
        },
      ],
    },
    {
      h2: "Outstation cab rates and popular trips from Gurgaon",
      blocks: [
        OUTSTATION_RATES,
        {
          t: "table",
          caption: "Approximate road distances from central Gurgaon; actual distance depends on your pickup sector and route.",
          head: ["Destination", "Approx. distance", "Typical route"],
          rows: [
            ["[Jaipur](/delhi-to-jaipur-cab)", "≈ 235 km", "NH-48 via Manesar and Behror, or the Delhi–Mumbai Expressway from Sohna"],
            ["[Agra](/gurgaon-to-agra-taxi)", "≈ 210–240 km", "KMP Expressway to the Yamuna Expressway, or via Faridabad on NH-19"],
            ["Neemrana", "≈ 100 km", "NH-48"],
            ["[Chandigarh](/delhi-to-chandigarh-cab-service)", "≈ 270 km", "KMP Expressway to NH-44"],
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "≈ 270 km", "Through Delhi or KMP, then NH-334 via Meerut"],
          ],
        },
        {
          t: "p",
          text:
            "For a weekend in the hills, Gurgaon travellers often combine routes: Jaipur and [Pushkar](/delhi-to-pushkar-cab-service) in Rajasthan, or [Haridwar](/delhi-to-haridwar-cab-service) and Rishikesh in Uttarakhand. Tell us the full plan and we quote one round-trip fare instead of separate legs.",
        },
      ],
    },
    {
      h2: "Choosing the right car for your Gurgaon trip",
      blocks: [
        {
          t: "ul",
          items: [
            "**Sedan (Dzire, Etios):** one to three people with two large bags. Best value for airport runs and office travel.",
            "**Ertiga or Carens:** up to six people, or four people with more luggage. A common pick for family pickups from the airport.",
            "**Innova Crysta or Hycross:** the comfortable choice for senior executives, long drives to Jaipur or Agra, and elderly passengers.",
            "**Tempo Traveller:** 9 to 26 seats for team outings, wedding guests and school groups. See our [tempo traveller rental](/tempo-traveller-on-rent-in-delhi) page for seat layouts.",
          ],
        },
        {
          t: "p",
          text:
            "If you are not sure, tell us the number of passengers and suitcases. Two people with four large bags fit better in an Ertiga than in a sedan, and the price difference is often smaller than people expect.",
        },
      ],
    },
    {
      h2: "Local tips for travelling around Gurgaon",
      blocks: [
        {
          t: "ul",
          items: [
            "**Peak hours:** NH-48 near Sirhaul and Rajiv Chowk, and the Golf Course Road underpasses, are slowest from 8:30 to 11 AM and 6 to 9 PM.",
            "**Monsoon:** a few underpasses and low roads flood after heavy rain. Our drivers take the longer, drier route when needed, so allow extra time from July to September.",
            "**Kherki Daula:** the toll plaza on NH-48 towards Manesar and Jaipur is busy on Friday evenings and Sunday nights. An early start avoids the queue.",
            "**Day out nearby:** Sultanpur National Park is a bird sanctuary on the Farrukhnagar road, best between October and March. Damdama Lake near Sohna is another easy half-day trip.",
          ],
        },
      ],
    },
    {
      h2: "How to book a taxi in Gurgaon",
      blocks: [
        {
          t: "ol",
          items: [
            "Enter your pickup sector or building, destination, date and time in the search box at the top of this page.",
            "Choose a car and check the fare breakup: base fare, tolls, parking and driver allowance shown separately.",
            "Pay a small advance online or confirm by phone. Corporate accounts can book on monthly billing.",
            "Receive the driver's name, number and car registration before pickup, then pay the balance as agreed.",
          ],
        },
        {
          t: "p",
          text:
            "Planning travel from another part of the NCR? We also run [taxi service in Faridabad](/taxi-service-in-faridabad), [taxi service in Ghaziabad](/taxi-service-in-ghaziabad), [cab service in Noida](/popular-routes/cab-service-in-noida) and [cab service in Delhi](/cab-service-in-delhi).",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How much does a taxi in Gurgaon cost for a full day?",
      answer:
        "A local package of 8 hours and 80 km starts at ₹1,600 for a Wagon-R, ₹2,000 for a Dzire and ₹2,500 for an Ertiga. Tolls and parking are extra and shown in the fare before you confirm.",
    },
    {
      question: "How long is the drive from Gurgaon to Delhi Airport?",
      answer:
        "Most of Gurgaon is 15 to 20 km from IGI Airport. Off-peak the drive takes about 30 minutes; in the morning or evening rush plan for 50 minutes or more.",
    },
    {
      question: "Can I book a Gurgaon taxi for a very early morning flight?",
      answer:
        "Yes. Booking is 24x7, and early morning airport drops are among our most common Gurgaon trips. Book at least a few hours ahead so a driver can be assigned the night before.",
    },
    {
      question: "Do you provide taxis for companies in Cyber City and Udyog Vihar?",
      answer:
        "Yes. We handle client pickups, employee drops and offsite travel, with a GST invoice and monthly billing for registered companies.",
    },
    {
      question: "Is Gurugram the same as Gurgaon for booking?",
      answer:
        "Yes. The city was renamed Gurugram in 2016. You can enter either name or your sector number as the pickup and the booking works the same way.",
    },
    {
      question: "Can I take a one-way taxi from Gurgaon to Jaipur?",
      answer:
        "Yes. One-way and round-trip cabs to Jaipur are available. The distance is about 235 km and the rate starts at ₹11/km for a sedan, with tolls listed separately.",
    },
  ],
  areas: ["Gurgaon", "Gurugram", "DLF Cyber City", "Udyog Vihar", "Golf Course Road", "Sohna Road", "Manesar", "Palam Vihar"],
  trips: [
    { label: "Gurgaon to Agra taxi", href: "/gurgaon-to-agra-taxi" },
    { label: "Delhi to Jaipur cab", href: "/delhi-to-jaipur-cab" },
    { label: "Delhi to Chandigarh cab", href: "/delhi-to-chandigarh-cab-service" },
    { label: "Delhi to Rishikesh cab", href: "/delhi-to-rishikesh-cab" },
    { label: "Tempo traveller on rent", href: "/tempo-traveller-on-rent-in-delhi" },
  ],
  conclusion:
    "Gurgaon needs a taxi that keeps time with offices, flights and long weekends. A pre-booked Go India Cab gives you a fixed fare, a named driver and a car sized for your group, whether you are going from Cyber City to Terminal 3 or from Sohna Road to Jaipur.",
}
