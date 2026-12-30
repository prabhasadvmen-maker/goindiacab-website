import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, WA } from "./helpers"
import { fleetTable } from "./fleet"

// The Nepali rupee is pegged at NPR 1.6 = ₹1. Route fares are the ones published on the linked route pages.
const n = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
const npr = (rupees: number) => "NPR " + n(rupees * 1.6)
const both = (rupees: number) => "₹" + n(rupees) + " (" + npr(rupees) + ")"
const YATRA = "https://registrationandtouristcare.uk.gov.in/"

export const enNP: InternationalPage = {
  locale: "en-NP",
  code: "np",
  country: "Nepal",
  short: "Nepal",
  flag: "🇳🇵",
  lang: "en",
  inlineLinks: true,
  related: ["en-LK", "en-MV", "en-MY", "th-TH"],
  h1: "Taxi Service in Delhi 2027",
  h1Tagline: "Cabs for Nepal Travellers",
  h1Stacked: true,
  metaTitle: "Delhi Taxi Service for Nepal Travellers 2027: Cab Fares",
  metaDescription:
    "Delhi taxi service for Nepal travellers in 2027. Airport cab, hospital car, Haridwar, Kedarnath and Agra taxi with driver from ₹2,000 (NPR 3,200) a day.",
  metaDescriptionShort: "Airport, hospital and pilgrimage taxis in Delhi for visitors from Nepal",
  primaryKeyword: "taxi service in delhi",
  secondaryKeywords: ["delhi cab service", "delhi airport taxi service", "car rental in delhi", "delhi to haridwar taxi", "delhi to kedarnath taxi", "delhi to agra", "nepal to delhi", "taxi fare in delhi"],
  intro:
    "Our **taxi service in Delhi** costs " + both(2000) + " for a sedan with driver for 8 hours, or " + both(3250) + " a day for trips out of the city. We are a Delhi cab company: we meet you at the airport, railway station or bus terminal, wait at the hospital, and drive you to Haridwar, Kedarnath, Ayodhya or Agra. Check a fare in the search box or [message us on WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Delhi taxi service for visitors from Nepal",
      blocks: [
        p("**Go India Cab** is a taxi company based in Delhi. You hire a whole car with its driver, not a seat, so nobody else travels with your family. The fare is agreed in Indian rupees before the car is sent."),
        p("Travellers from Nepal usually book one of these five cabs:"),
        ul(
          "**Airport taxi** from Terminal 3 to a hotel, a hospital or a relative's house.",
          "**Station and bus stand pickup** at New Delhi, Old Delhi, Anand Vihar and Kashmere Gate.",
          "**Full-day cab in Delhi** for hospital visits, shopping or sightseeing, with the car waiting for you.",
          "**Outstation taxi** to Haridwar, Rishikesh, Vrindavan, Ayodhya, Varanasi, Agra and Jaipur.",
          "**Tempo Traveller** with 9 to 26 seats for pilgrim groups and large families."
        ),
        p("We do not sell flights, hotel rooms or hospital appointments. You decide where to go and how long to stay; we take care of the car, the fuel and the driver. Our office answers in Hindi and English, and the drivers speak Hindi, which most visitors from Nepal understand easily."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi fare in Delhi 2027 in Indian and Nepali rupees",
      blocks: [
        p("For travel inside Delhi, Gurgaon and Noida, book by the hour. The price is for **one car**, not per person, and the car stays with you between stops."),
        table(
          ["Cab", "Seats", "8 hours / 80 km", "10 hours / 100 km", "Extra km"],
          [
            ["Sedan (Dzire, Etios)", "4", both(2000), both(2400), "₹12"],
            ["Maruti Ertiga", "6", both(2500), both(3000), "₹15"],
            ["Toyota Innova", "6", both(3000), both(3500), "₹18"],
            ["Innova Crysta", "6", both(3500), both(4000), "₹20"],
            ["Tempo Traveller, 12 seats", "12", both(5500), both(6000), "₹25"],
            ["Tempo Traveller, 16 seats", "16", both(6000), both(6800), "₹28"],
          ],
          "Tolls, parking, state entry tax, night charges and GST are extra unless your quote says otherwise. NPR 1.6 = ₹1."
        ),
        p("**How to choose:** eight hours is enough for one hospital and some shopping, or four sights in the same part of the city. Take ten hours if you are staying in Noida or Ghaziabad and your appointment is in south Delhi, because the drive alone can use up two hours."),
      ],
    },
    {
      kind: "other",
      heading: "Car rental in Delhi with driver: price for 1, 5 and 7 days",
      blocks: [
        p("When you leave the city, the price depends on distance. Find the number of people in your group, then read across to the length of your trip."),
        fleetTable("np", [5, 7], "Worked out at 250 km a day plus ₹500 a day for the driver. Includes car, fuel and driver. Tolls, parking, state tax and GST are extra. NPR 1.6 = ₹1."),
        p("**Example:** four people in an Ertiga for five days pay " + both(20000) + " for the car, which is " + npr(5000) + " each. Ten people in a 12-seat Tempo Traveller pay " + both(30000) + " for the same five days, or " + npr(4800) + " each."),
        p("If you drive less than 250 km on one day and more on the next, the total is what counts. Extra kilometres are charged at the per-km rate in the third column. We rent cars **only with a driver**; self-drive is not offered."),
      ],
    },
    {
      kind: "outstation",
      heading: "Delhi to Haridwar, Agra, Ayodhya and Jaipur taxi fares",
      blocks: [
        p("These are the routes people from Nepal ask about most. Each fare is for one sedan. Open the route page to see Ertiga and Innova Crysta fares."),
        table(
          ["Taxi route", "Distance and time", "One way", "Round trip"],
          [
            ["[Delhi to Haridwar](/delhi-to-haridwar-cab-service)", "220 km, 5–6 hours", both(4500), both(8000)],
            ["[Delhi to Rishikesh](/delhi-to-rishikesh-cab)", "240 km, 5.5–6.5 hours", both(5000), both(9000)],
            ["[Delhi to Vrindavan](/delhi-to-vrindavan-cab-service)", "160 km, 3–4 hours", both(3717), both(5229)],
            ["[Delhi to Agra](/delhi-to-agra-cab-service)", "230 km, 3.5–4.5 hours", both(4284), both(6048)],
            ["[Delhi to Jaipur](/delhi-to-jaipur-cab)", "280 km, 5–6 hours", both(3500), both(7000)],
            ["[Delhi to Lucknow](/delhi-to-lucknow-cab-service)", "550 km, 8–9 hours", both(10143), both(14826)],
            ["[Delhi to Ayodhya](/delhi-to-ayodhya-cab-service)", "690 km, 10–12 hours", both(13167), both(19194)],
            ["[Delhi to Varanasi](/delhi-to-varanasi-cab-service)", "820 km, 12–14 hours", both(15605), both(23031)],
          ],
          "Starting fares for one sedan. Distances and times are approximate. Tolls, parking, state tax, GST and extra nights are listed separately in your quote."
        ),
        p("**One way or round trip?** Choose one way if you will continue from there by train or bus. Choose a round trip if you want the same driver and car to wait and bring you back to Delhi."),
      ],
    },
    {
      kind: "airport",
      heading: "Delhi Airport taxi service for flights from Kathmandu",
      blocks: [
        p("Flights from Kathmandu use the international terminal, **Terminal 3 of Indira Gandhi International Airport**. Send us your flight number when you book. We follow the arrival time, so a late flight does not mean a lost taxi."),
        ol(
          "Finish immigration, collect your bags and walk through the green customs channel if you have nothing to declare.",
          "Switch on your phone or connect to the airport Wi-Fi and open WhatsApp.",
          "Call the driver on the number we sent. They will tell you which pillar or parking bay to walk to.",
          "Match the number plate with the one in our message before you put your bags in the car."
        ),
        p("The clock in India is **15 minutes behind Nepal**. A flight that lands at 6:00 PM Nepal time lands at 5:45 PM in Delhi. It is a small gap, but it matters if you have a train to catch."),
        p("From Terminal 3, AIIMS is about 15 km away, New Delhi Railway Station about 16 km, Medanta in Gurgaon about 20 km and Anand Vihar about 35 km. In the evening rush the last one can take well over an hour and a half. The same cab can also leave straight for Haridwar or Agra without entering the city. See [airport taxi in Delhi](/airport-taxi-in-delhi) for pickup points."),
      ],
    },
    {
      kind: "other",
      heading: "Cab from Anand Vihar, Kashmere Gate or New Delhi station",
      blocks: [
        p("Many families reach Delhi by train from Gorakhpur or Raxaul, or by bus from Mahendranagar, Nepalgunj and Kathmandu. You arrive tired, often before sunrise, and the crowd at the exit wants to sell you a ride. A cab booked the day before saves that argument."),
        ul(
          "**Anand Vihar:** the railway terminal and the bus terminal face each other. Tell us which one, because they have different exits.",
          "**New Delhi Railway Station:** the Ajmeri Gate side is easier for cars; the Paharganj side is closer to budget hotels.",
          "**Old Delhi and Kashmere Gate:** narrow, busy roads. The driver may ask you to walk two or three minutes to a safe stopping point.",
          "**Running late?** Send your train number or a live location. We change the pickup time instead of cancelling the car."
        ),
        p("Tell us the number of bags too. Blankets, food boxes and gifts take more room than people expect, and an Ertiga with six passengers has very little boot space left."),
      ],
    },
    {
      kind: "other",
      heading: "Nepal to Delhi by road: which border is closest",
      blocks: [
        p("If you are not flying, the right border depends on where you live in Nepal. This table compares the main crossings for a trip to Delhi."),
        table(
          ["Border (Nepal – India)", "Best for people from", "Border to Delhi", "How most people continue"],
          [
            ["Mahendranagar – Banbasa", "Far-western Nepal", "About 330 km", "Bus to Anand Vihar, 8–10 hours"],
            ["Nepalgunj – Rupaidiha", "Mid-western Nepal", "About 700 km", "Road to Lucknow, then train or cab"],
            ["Bhairahawa – Sunauli", "Kathmandu, Pokhara, Butwal", "About 900 km", "Road to Gorakhpur, then train"],
            ["Birgunj – Raxaul", "Kathmandu, Chitwan, Birgunj", "About 1,000 km", "Direct train from Raxaul to Delhi"],
          ],
          "Approximate road distances. Bus and train times change; check with the operator before you travel."
        ),
        p("The full journey from Kathmandu to Delhi by road is about 1,150 to 1,250 km and direct buses need roughly 22 to 30 hours. With children or a patient, a flight followed by a taxi from the airport is far easier."),
        p("**Our cabs start from Delhi.** If you need a car at a border town, ask on WhatsApp before you plan around it. We will say clearly whether we can send one on that date and what it costs. If we cannot, a train to Delhi and a pickup at the station is the better choice. Compare every option in our [Kathmandu to Delhi by road](/en-np/kathmandu-to-delhi-by-road) guide, or read about the [Sunauli border and Gorakhpur taxi](/en-np/sunauli-to-gorakhpur-taxi)."),
      ],
    },
    {
      kind: "city",
      heading: "Hospital taxi in Delhi: AIIMS, Medanta, Max and Apollo",
      blocks: [
        p("Treatment is one of the main reasons families travel from Nepal to Delhi. The big hospitals are far apart, and one check-up can mean three visits: registration, tests and reports. Hiring a cab for the day costs less effort than finding a new ride after each queue."),
        table(
          ["Hospital", "Area", "From Terminal 3", "Good to know"],
          [
            ["AIIMS and Safdarjung", "Ansari Nagar, south Delhi", "About 15 km", "Reach early; OPD queues form in the morning"],
            ["Max Super Speciality", "Saket", "About 17 km", "Hotels and malls close by"],
            ["Indraprastha Apollo", "Sarita Vihar", "About 25 km", "On the Mathura Road, which jams in the evening"],
            ["Medanta", "Sector 38, Gurgaon", "About 20 km", "In Haryana, so state entry tax may apply"],
          ],
          "Approximate distances. We are a taxi company and have no commercial tie with any hospital."
        ),
        ul(
          "**Before surgery or tests:** book the 8-hour cab, " + both(2000) + " for a sedan. The driver parks and waits for your call.",
          "**After discharge:** choose an Innova Crysta. The seat is higher and leans back, so getting in hurts less.",
          "**For a long stay:** take cars only on appointment days. There is no need to pay for rest days."
        ),
        p("Our cars are taxis, **not ambulances**. A patient who needs a stretcher, oxygen or a nurse should travel in an ambulance arranged by the hospital. More addresses and tips are on our [Delhi hospital taxi](/en-np/delhi-hospital-taxi-from-nepal) page. For stays near Medanta or in Noida, see [taxi service in Gurgaon](/taxi-service-in-gurgaon) and [cab service in Noida](/popular-routes/cab-service-in-noida)."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi to Haridwar taxi, Rishikesh and the 2027 Ardh Kumbh",
      blocks: [
        p("Haridwar is the pilgrimage we drive most often. Leave Delhi at 6 AM and you are there by noon, with time to rest before the evening aarti at **Har Ki Pauri**. Cars cannot go up to the ghat. The driver stops at the nearest point the police allow and waits in a paid parking area."),
        p("**Important for 2027:** Haridwar hosts the **Ardh Kumbh** from about 14 January to 20 April. The main bathing days announced by the akharas are 6 March, 8 March and 14 April. On and around those days, roads near the river close to private cars, hotels fill up and the walk to the ghat is longer. Go on an ordinary weekday if you want a calm dip, or book your room and cab weeks ahead if you want to be there for the main bath."),
        p("**Rishikesh** is 25 km further. Ram Jhula is a footbridge, so plan for some walking with older parents. Most families stay one night in Haridwar or Rishikesh and return the next afternoon. The July kanwar season, expected from about 19 July to 1 August 2027, is the one period when we advise against this road, because traffic is diverted for days. Bathing dates and day plans are on the [Delhi to Haridwar taxi](/en-np/haridwar-vrindavan-from-nepal) page."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi to Kedarnath taxi and Char Dham from Nepal",
      blocks: [
        p("The temples open for about six months a year. For 2027 the opening of Yamunotri and Gangotri is expected on 9 May, with Kedarnath and Badrinath a few days later. The temple committees confirm the exact dates in the early months of the year, so do not buy non-refundable tickets before that."),
        table(
          ["Round trip from Delhi", "Approx. distance", "Sedan", "Innova Crysta"],
          [
            ["Kedarnath only", "900–1,000 km", "from " + both(10900), "from " + both(15800)],
            ["Badrinath only", "1,050–1,100 km", "from " + both(12700), "from " + both(18500)],
            ["Kedarnath and Badrinath", "1,200–1,300 km", "from " + both(14500), "from " + both(21100)],
            ["All four temples", "1,800–2,100 km", "from " + both(21800), "from " + both(31700)],
          ],
          "Km charges only, at the hill rate of ₹12.1 per km for a sedan and ₹17.6 for an Innova Crysta. Driver allowance, tolls, parking and taxes are extra."
        ),
        ul(
          "**Registration is compulsory.** Use the official [Uttarakhand yatra website](" + YATRA + ") and pick the foreign pilgrim option. Keep the QR code on your phone and on paper.",
          "**The taxi stops at Sonprayag.** A local shuttle goes on to Gaurikund, and from there it is a trek, a pony or a palanquin to Kedarnath.",
          "**Allow time.** Kedarnath alone needs four to five days from Delhi; all four temples need ten to twelve.",
          "**Take a strong car.** We suggest an Innova Crysta or Ertiga for hill roads, and no driving after dark."
        ),
        p("Read our full [Char Dham Yatra from Nepal](/en-np/char-dham-yatra-from-nepal) guide, or see the day plans on our [Char Dham Yatra taxi service](/char-dham-yatra-taxi-service) and [Delhi to Kedarnath cab](/delhi-to-kedarnath-cab-service) pages."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi to Ayodhya and Varanasi for Nepali pilgrims",
      blocks: [
        p("People in Janakpur feel a family bond with **Ayodhya**, the home of Lord Ram. **Varanasi** is where many Hindus from Nepal go for Kashi Vishwanath and for family rites by the Ganga. The two cities are about 220 km apart, so one trip can cover both."),
        p("Think about your starting point first. If you live in eastern or central Nepal, both cities are closer to the border than to Delhi, and going to Delhi first adds more than a thousand kilometres. A taxi from Delhi makes sense when you are already in the capital for treatment, work or a visit to relatives. See [Ayodhya and Varanasi taxi fares](/en-np/ayodhya-varanasi-from-nepal)."),
        ul(
          "**Four-day plan from Delhi:** day 1 drive to Ayodhya, day 2 Ram Mandir and the Saryu ghats, day 3 Varanasi with the evening aarti, day 4 morning boat ride and then a train or flight.",
          "**At the Ram Mandir:** phones, bags and leather items go into lockers before the security check. Leave them with someone or in your hotel.",
          "**In Varanasi:** cars stop well before the ghats. A cycle rickshaw or a short walk covers the last part."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Delhi to Agra taxi: Taj Mahal ticket price for Nepali citizens",
      blocks: [
        p("A cab from Delhi reaches the Taj Mahal in about four hours on the Yamuna Expressway, and a same-day return is possible if you leave by 5 or 6 AM. The sedan fare for the day is " + both(6048) + "."),
        ul(
          "**Ticket:** citizens of SAARC countries, including Nepal, pay **₹540** instead of the ₹1,100 charged to other foreigners. The main tomb costs ₹200 more. Carry the document that proves your citizenship.",
          "**Closed on Friday.** The gates open around sunrise on every other day.",
          "**Bags:** keep them small. Food, tripods and large backpacks are not allowed inside.",
          "**Add Vrindavan:** it lies just off the same expressway, so a two-day trip covers Banke Bihari, Prem Mandir and the Taj."
        ),
        p("Ticket rules and cab fares are on our [Taj Mahal and Agra page for Nepalis](/en-np/taj-mahal-agra-from-nepal). For Jaipur, Udaipur and the desert, open the [Agra Rajasthan tour by cab](/en-np/agra-rajasthan-tour-from-nepal). The [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide) lists the timings hour by hour. If you have five days, continue to Jaipur on the [5-day Golden Triangle route](/golden-triangle-5-days)."),
      ],
    },
    {
      kind: "other",
      heading: "Which cab to book: sedan, Ertiga, Innova or Tempo Traveller",
      blocks: [
        ul(
          "**1–3 people:** a sedan. Two large suitcases fit in the boot. It is the cheapest choice for the airport, the hospital and Agra.",
          "**4 people with luggage:** a Maruti Ertiga or Kia Carens. It has a third row, but using it takes away the boot.",
          "**5–6 people or hill roads:** an Innova Crysta. It is steadier on bends and easier for older travellers.",
          "**7–24 people:** a Tempo Traveller, so the group stays together and pays for one driver."
        ),
        p("For a full group plan, see the [India tour package from Nepal](/en-np/india-tour-package-from-nepal) page. To choose a van, compare the [9-seater](/9-seater-tempo-traveller-in-delhi), [12-seater](/12-seater-tempo-traveller-in-delhi), [16-seater](/16-seater-tempo-traveller-in-delhi) and [26-seater Tempo Traveller](/26-seater-tempo-traveller-in-delhi). Always leave two or three seats empty for bags on a trip longer than two days."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi sightseeing by cab in one day",
      blocks: [
        p("If you have a free day between appointments or before your flight home, this order avoids most of the back-and-forth. It fits an 8-hour cab."),
        table(
          ["Time", "Stop", "Note"],
          [
            ["9:00 AM", "Qutub Minar", "Quiet and cool in the morning"],
            ["11:00 AM", "Lotus Temple", "Closed on Monday"],
            ["12:30 PM", "Lunch in Lajpat Nagar", "Also good for clothes shopping"],
            ["2:30 PM", "India Gate and Kartavya Path", "The driver drops you nearby; no parking at the gate"],
            ["4:00 PM", "Akshardham", "Closed on Monday; phones are not allowed inside"],
          ],
          "On Monday, swap the two closed temples for Bangla Sahib Gurdwara and Humayun's Tomb."
        ),
        p("Missing home food? Ask to stop at **Majnu ka Tilla** in north Delhi, the Tibetan quarter, for momo and thukpa. More ideas are on our [cab service in Delhi](/cab-service-in-delhi) page."),
      ],
    },
    {
      kind: "other",
      heading: "Documents: do Nepali citizens need a visa for India",
      blocks: [
        p("**No visa is needed.** Under the open-border arrangement, Nepali citizens can enter India without one. You still have to prove who you are."),
        ul(
          "**Carry a passport or your Nepali citizenship certificate.** The Embassy of Nepal in New Delhi names these two documents.",
          "**Flying:** check with the airline before you leave home, especially for children who do not yet have a citizenship certificate.",
          "**Hotels:** staff will ask for the original and make a copy. A photo on your phone may not be accepted.",
          "**Going on to a third country from Delhi:** you need a passport, and other rules can apply. Ask the airline and the embassy."
        ),
        p("Keep one paper copy in a different bag. Hospitals, SIM card shops and hotels all ask for it."),
      ],
    },
    {
      kind: "other",
      heading: "Paying for your taxi: Indian rupees, NPR and cash limits",
      blocks: [
        p("The rate between the two currencies is fixed at **NPR 1.6 for ₹1**, so the totals on this page will not move while you plan. Bills are in Indian rupees. Please keep Indian cash for the driver, because Nepali notes are not accepted in Delhi shops or at toll booths."),
        p("Since 2026, Nepal Rastra Bank has allowed travellers between the two countries to carry the newer **₹200 and ₹500 notes**, up to **₹25,000 per person**. Before that, only notes up to ₹100 were allowed. Old notes from before November 2016 have no value in India."),
        p("You pay an advance to confirm the cab and the rest during or after the trip, as written in your quote. If your Nepali card does not work on the booking page, tell us on WhatsApp and we will explain the other options."),
      ],
    },
    {
      kind: "other",
      heading: "Best time in 2027 to book a cab from Delhi",
      blocks: [
        table(
          ["Period in 2027", "What to expect", "Advice"],
          [
            ["January", "Cold mornings, fog on highways", "Start after 8 AM; expect late flights and trains"],
            ["14 January – 20 April", "Ardh Kumbh in Haridwar", "Avoid 6 March, 8 March and 14 April unless you go for the bath"],
            ["February – March", "Mild and dry", "The most comfortable weeks for Agra and Jaipur"],
            ["May – June", "40°C and more in Delhi", "Good for Char Dham; book hill cars early"],
            ["July – mid-September", "Monsoon", "Landslides are possible on hill roads"],
            ["30 September – 14 October", "Dashain; tika around 10 October", "Flights to Kathmandu fill up; book the airport cab early"],
            ["Late October", "Tihar and Diwali, around 29 October", "Heavy evening traffic in Delhi"],
            ["November – December", "Cool, but smoky air", "Carry a mask if you have asthma"],
          ],
          "Festival dates follow the lunar calendar and are expected dates; check the official calendar nearer the time."
        ),
      ],
    },
    {
      kind: "other",
      heading: "What the taxi fare includes and what is extra",
      blocks: [
        table(
          ["Included", "Charged separately"],
          [
            ["Air-conditioned car for your group only", "Highway tolls"],
            ["Fuel for the agreed distance", "Parking at hospitals, temples and airports"],
            ["Driver for the agreed hours", "State entry tax and GST"],
            ["24x7 phone and WhatsApp support", "Night charge, if your trip runs late"],
          ],
          "Your written quote lists each item before you pay the advance."
        ),
        p("**Three questions to ask any taxi company:** Is the driver's allowance in the price? How much is one extra kilometre? Who pays the state tax? If the answers are not in writing, the cheap fare may not stay cheap."),
      ],
    },
    {
      kind: "other",
      heading: "Is a Delhi cab safe for families and women from Nepal",
      blocks: [
        p("Before pickup you receive the driver's name, phone number and the car's registration number. Send them to someone at home. Check the plate before you get in, and do not follow a stranger who says your booked car has been cancelled; call us first."),
        ul(
          "**At night:** ask the driver to wait until the hotel door opens.",
          "**On the highway:** choose busy, well-lit food stops. The driver takes a break every two to three hours.",
          "**With children:** the drive to Haridwar has clean toilets at the larger dhabas; ask for a stop before you need one.",
          "**If something is wrong:** call the 24x7 number during the trip, while we can still change the car or the driver."
        ),
      ],
    },
    {
      kind: "other",
      heading: "How to book a Delhi cab from Nepal",
      blocks: [
        ol(
          "Send your date, pickup place, number of people and number of bags on WhatsApp, or use the search box above.",
          "Read the quote. It shows the car, the distance and every extra charge.",
          "Pay the advance to confirm.",
          "Receive the driver's details before pickup and save the number.",
          "Message us if your flight, train or hospital appointment changes."
        ),
        p("One or two days' notice is enough for a city cab. Give us two weeks for a Tempo Traveller, and longer for Char Dham season, Dashain and the Kumbh bathing days."),
        p("Coming from another country? See the pages for [Sri Lanka](/en-lk/private-car-with-driver-delhi-india), [Malaysia](/en-my/private-car-with-driver-delhi-india) or [all countries](/international-cab-service)."),
      ],
    },
    {
      kind: "book",
      heading: "Book your taxi in Delhi",
      blocks: [
        p("Tell us when you arrive and where you need to go. We reply with a fixed fare in rupees and the right size of car."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a taxi in Delhi cost for a full day?", answer: "A sedan with driver costs ₹2,000 (NPR 3,200) for 8 hours and 80 km. An Ertiga costs ₹2,500 (NPR 4,000) and an Innova Crysta ₹3,500 (NPR 5,600). Tolls, parking and GST are extra." },
    { question: "Do Nepali citizens need a visa for India?", answer: "No. Nepali citizens enter India without a visa. Carry a passport or your Nepali citizenship certificate." },
    { question: "How much is the Delhi to Haridwar taxi fare?", answer: "A sedan costs from ₹4,500 (NPR 7,200) one way and ₹8,000 (NPR 12,800) for a round trip. The distance is about 220 km and takes 5 to 6 hours." },
    { question: "Can you pick me up from Anand Vihar or New Delhi station?", answer: "Yes. Send your train or bus number and tell us which terminal you will arrive at. The driver meets you at the agreed exit at any hour." },
    { question: "Is there a taxi from Kathmandu to Delhi?", answer: "Our cabs start from Delhi. The road journey from Kathmandu is about 1,150 to 1,250 km, so most people fly or take a bus or train and book our taxi on arrival. For a car at a border town, ask us on WhatsApp first." },
    { question: "What is the Taj Mahal ticket price for Nepali citizens?", answer: "₹540 with proof of Nepali citizenship, plus ₹200 to enter the main tomb. The Taj Mahal is closed on Fridays." },
    { question: "How much does a taxi from Delhi to Kedarnath cost?", answer: "The round trip starts at about ₹10,900 (NPR 17,440) in a sedan and ₹15,800 (NPR 25,280) in an Innova Crysta for the kilometres. Driver allowance, tolls and taxes are added. The car goes as far as Sonprayag." },
    { question: "Can I pay the driver in Nepali rupees?", answer: "No, fares are paid in Indian rupees. The rate is fixed at NPR 1.6 for ₹1, so it is easy to work out the cost." },
    { question: "How much Indian cash can I carry from Nepal?", answer: "Nepal Rastra Bank allows up to ₹25,000 per person, and since 2026 this can include the newer ₹200 and ₹500 notes." },
    { question: "Will the cab wait while we are in the hospital?", answer: "Yes, when you book an 8-hour or 10-hour cab. The driver parks nearby and comes back when you call. Parking is charged at cost." },
    { question: "When is the Haridwar Ardh Kumbh in 2027?", answer: "From about 14 January to 20 April 2027. The main bathing days announced by the akharas are 6 March, 8 March and 14 April." },
    { question: "Which vehicle is best for 10 people?", answer: "A 12-seater Tempo Traveller, so there is room for bags. It costs ₹6,000 (NPR 9,600) a day for outstation trips." },
    { question: "Do you have Nepali-speaking drivers?", answer: "We cannot promise one. Our drivers speak Hindi and our office answers in Hindi and English." },
  ],
}
