import type { DelhiClusterPage } from "./types"
import { carLocalTable, est, CAR_OUT, WA } from "./rates"

const SEDAN_IMG = "/hero_white_sedan.webp"
const DELHI_IMG = "/popular-outstation/delhi.jpg.webp"
const ROAD_IMG = "/offer_scenic_road.webp"

export const sedanRental: DelhiClusterPage = {
  slug: "sedan-car-rental",
  group: "car",
  keyword: "Sedan Car Rental in Delhi",
  secondary: ["Sedan Taxi Service Delhi", "Sedan Cab Booking Delhi", "Sedan Car Hire Delhi", "Outstation Sedan Cab Delhi"],
  label: "Sedan Car Rental in Delhi",
  metaTitle: "Sedan Car Rental in Delhi with Driver | From ₹11/km",
  metaDescription:
    "Sedan car rental in Delhi with driver: ₹2,000 for 8 hrs/80 km, ₹11/km outstation. Dzire or Etios class for airport, local and outstation trips.",
  h1: "Sedan Car Rental in Delhi",
  intro: [
    "A sedan is the most economical way to hire a car with a driver in Delhi. For one to four passengers with normal luggage, it does everything a bigger car does on city roads and highways, at the lowest fare in our range. **Go India Cab** provides Dzire and Etios class sedans for local use, airport transfers and outstation trips.",
    "Local packages start at **₹2,000 for 8 hours / 80 km**, and outstation trips are **₹11 per km**.",
  ],
  image: { src: SEDAN_IMG, alt: "White sedan taxi available for car rental with driver in Delhi" },
  facts: [
    ["Models", "Dzire / Etios class"],
    ["Passengers", "Up to 4"],
    ["Local", "₹2,000 (8 hrs/80 km)"],
    ["Outstation", "₹11/km"],
  ],
  sections: [
    {
      h2: "Quick Answer: Sedan Car Rental Price in Delhi",
      blocks: [
        { t: "p", text: "A sedan with driver in Delhi costs **₹2,000 for 8 hours / 80 km** and **₹2,400 for 10 hours / 100 km**, with extra kilometres at ₹12. Outstation trips are **₹11 per km** plus the driver's allowance, tolls, parking and state taxes. Go India Cab's sedan category is Dzire or Etios class, seats up to four passengers and is always chauffeur-driven; self-drive is not offered." },
      ],
    },
    {
      h2: "Sedan Car Rental Service in Delhi",
      blocks: [
        { t: "p", text: "Sedan rental here always means a car with a driver; we do not offer self-drive. You choose the time and places, and the driver handles traffic, parking and navigation. Typical bookings are a day of meetings across Delhi, hospital or embassy visits, a family function, a Delhi sightseeing day, or a one-way or round trip to another city." },
        { t: "p", text: "If you need a specific sedan model, see our [Dzire cab service](/delhi/dzire-cab-service) page. If you need more space, compare the [Ertiga](/delhi/ertiga-cab-service) or [Innova Crysta](/delhi/innova-crysta-cab-service)." },
      ],
    },
    {
      h2: "Sedan Vehicles Available",
      blocks: [
        { t: "p", text: "Our sedan category is the compact sedan segment used by most taxi operators in Delhi: **Maruti Suzuki Dzire** and **Toyota Etios** class cars. The specific model depends on availability on your date. If you need a particular model, ask when booking and we will confirm whether it can be arranged." },
        { t: "note", text: "Many taxi sedans in Delhi run on CNG. The gas cylinder takes part of the boot, so tell us your luggage in advance; we will confirm a car with enough space." },
      ],
    },
    {
      h2: "Passenger and Luggage Capacity",
      blocks: [
        {
          t: "table",
          head: ["", "Sedan"],
          rows: [
            ["Passengers", "Up to 4 (3 adults is more comfortable on long trips)"],
            ["Luggage", "About 2 large suitcases plus a small bag"],
            ["Best for", "Solo travellers, couples, small families, business travel"],
          ],
        },
        { t: "p", text: "Four adults with four large suitcases will not fit comfortably. In that case book an [Ertiga](/delhi/ertiga-cab-service) or a [Kia Carens](/delhi/kia-carens-cab-service)." },
      ],
    },
    {
      h2: "Local Delhi Sedan Rental",
      blocks: [
        carLocalTable(["Dzire / Etios (sedan)"]),
        { t: "p", text: "Pick the 8 hours / 80 km package for a working day or a sightseeing day, and the 10 hours / 100 km package if you are going across NCR (for example Gurgaon to Noida and back). Kilometres beyond the package are ₹12 per km; extra hours are charged as written in your quote." },
      ],
    },
    {
      h2: "Delhi Airport Pickup and Drop",
      blocks: [
        { t: "p", text: "A sedan is the standard choice for an airport run with one or two suitcases per person. Share your flight number and terminal: the driver tracks the arrival and meets you in the pickup area. Airport parking and entry fees are added as per actual. See [airport taxi in Delhi](/airport-taxi-in-delhi)." },
      ],
    },
    {
      h2: "Outstation Sedan Cab Booking",
      blocks: [
        { t: "p", text: "Outstation sedan trips are charged at **₹11 per km** on the total distance, plus the driver's daily allowance, tolls, parking and state entry taxes, all listed in the quote. A minimum daily running distance may apply on multi-day trips." },
        { t: "p", text: "One-way drops are available on many routes; ask for a one-way quote if you will not return with the car." },
      ],
    },
    {
      h2: "Delhi to Agra, Jaipur and Other Destinations",
      blocks: [
        {
          t: "table",
          head: ["Route", "Approx. km one way", "Round trip at ₹11/km (km only)"],
          rows: [
            ["[Delhi to Agra](/delhi-to-agra-sedan-taxi)", "230", est(460, CAR_OUT.sedan)],
            ["[Delhi to Jaipur](/delhi-to-jaipur-cab)", "280", est(560, CAR_OUT.sedan)],
            ["[Delhi to Haridwar](/delhi-to-haridwar-cab-service)", "220", est(440, CAR_OUT.sedan)],
            ["[Delhi to Chandigarh](/delhi-to-chandigarh-cab)", "250", est(500, CAR_OUT.sedan)],
            ["[Delhi to Dehradun](/delhi-to-dehradun-cab-service)", "260", est(520, CAR_OUT.sedan)],
          ],
          caption: "Driver allowance, tolls, parking and state taxes are extra.",
        },
        { t: "p", text: "For steep hill roads to Manali or Spiti, an SUV or Innova Crysta is usually more comfortable than a sedan." },
      ],
    },
    {
      h2: "Sedan Rental Fare and Packages",
      blocks: [
        {
          t: "ul",
          items: [
            "**Local 8 hrs / 80 km:** ₹2,000.",
            "**Local 10 hrs / 100 km:** ₹2,400.",
            "**Extra km (local):** ₹12 per km.",
            "**Outstation:** ₹11 per km plus driver allowance and road costs.",
            "**Airport transfer:** point-to-point fare on request.",
          ],
        },
      ],
    },
    {
      h2: "Sedan or SUV: Which Should You Book?",
      blocks: [
        {
          t: "table",
          head: ["Your trip", "Better choice", "Why"],
          rows: [
            ["1–3 people, city or highway", "Sedan", "Lowest fare, easy parking"],
            ["4 adults with suitcases", "[Ertiga](/delhi/ertiga-cab-service)", "Sedan boot is too small for four large bags"],
            ["5–6 people", "[Ertiga](/delhi/ertiga-cab-service) or [Innova Crysta](/delhi/innova-crysta-cab-service)", "Three rows of seats"],
            ["Long hill drive with elders", "[Innova Crysta](/delhi/innova-crysta-cab-service)", "Higher seats and a smoother ride"],
          ],
        },
        { t: "p", text: "A sedan is still the best value for most airport runs, business days and trips to Agra, Jaipur or Chandigarh. Upgrade only when the passengers or luggage call for it." },
      ],
    },
    {
      h2: "Tips for a Smooth Sedan Booking",
      blocks: [
        {
          t: "ul",
          items: [
            "Share the exact pickup address with a map pin; gated societies and office towers often need the driver's name at the gate.",
            "Tell us about any child seat you are bringing; it takes one rear seat.",
            "For early flights, book the evening before and confirm the pickup time with the driver.",
            "Keep the toll and parking slips if your company reimburses travel.",
          ],
        },
      ],
    },
    {
      h2: "Sedan Pickup Areas Across Delhi NCR",
      blocks: [
        {
          t: "ul",
          items: [
            "**Central and South Delhi:** Connaught Place, Karol Bagh and Paharganj hotels, Saket, Hauz Khas, Greater Kailash and Lajpat Nagar.",
            "**West and North Delhi:** Rajouri Garden, Janakpuri, Dwarka, Pitampura and the area around our Todapur office.",
            "**Gurgaon:** Cyber City, Golf Course Road, Sohna Road and the sectors; see [taxi service in Gurgaon](/taxi-service-in-gurgaon).",
            "**Noida and Greater Noida:** offices, sectors and the Expressway; see [cab service in Noida](/popular-routes/cab-service-in-noida).",
            "**Stations and airport:** New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar railway stations, and IGI Airport.",
          ],
        },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Lowest fare category in our range, with published rates.",
            "Itemised quote: fare, allowance, tolls, parking and taxes separately.",
            "Driver name, phone and car number shared before pickup.",
            "Pickups anywhere in Delhi NCR.",
          ],
        },
      ],
    },
    {
      h2: "How to Book a Sedan",
      blocks: [
        {
          t: "ol",
          items: [
            "Enter pickup, destination and time in the search box, or call / [WhatsApp](" + WA + ") us.",
            "Choose the sedan category and check the fare.",
            "Confirm the booking; the driver details follow before pickup.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { question: "Can I book a sedan for a full day of Delhi sightseeing?", answer: "Yes. The 8 hours / 80 km package at ₹2,000 covers most Delhi sightseeing days, such as Qutub Minar, Humayun's Tomb, India Gate and Connaught Place." },
    { question: "What is the sedan rental rate in Delhi?", answer: "₹2,000 for 8 hours / 80 km and ₹2,400 for 10 hours / 100 km locally; ₹11 per km for outstation trips." },
    { question: "Which cars are in the sedan category?", answer: "Maruti Suzuki Dzire and Toyota Etios class compact sedans, depending on availability." },
    { question: "How many passengers can a sedan take?", answer: "Up to four passengers; three adults are more comfortable on long trips." },
    { question: "Is self-drive available?", answer: "No, all rentals come with a driver." },
    { question: "How much luggage fits in a sedan?", answer: "About two large suitcases and a small bag. CNG cars have less boot space." },
    { question: "Can I book a sedan one way to Agra or Jaipur?", answer: "Yes, ask for a one-way quote; the fare depends on the route." },
    { question: "Are tolls included?", answer: "No, tolls, parking and state taxes are listed separately in the quote." },
    { question: "Is a sedan good for hill stations?", answer: "Fine for Mussoorie, Shimla or Nainital in good weather; for steep, long hill routes an SUV is more comfortable." },
  ],
  related: ["dzire-cab-service", "ertiga-cab-service", "innova-crysta-cab-service", "luxury-car-rental"],
  conclusion:
    "A sedan with a driver is the lowest-cost way to get around Delhi or travel to nearby cities for up to four people. Check the luggage first, pick the local package or per-km outstation fare that fits your plan, and confirm the itemised fare before you travel.",
}

export const dzireCab: DelhiClusterPage = {
  slug: "dzire-cab-service",
  group: "car",
  keyword: "Dzire Cab Service in Delhi",
  secondary: ["Dzire Car Rental Delhi", "Dzire Taxi Booking Delhi", "Swift Dzire on Rent Delhi", "Dzire Outstation Cab Delhi"],
  label: "Dzire Cab Service in Delhi",
  metaTitle: "Dzire Cab Service in Delhi | Swift Dzire Taxi ₹11/km",
  metaDescription:
    "Book a Swift Dzire cab in Delhi with driver: ₹2,000 local package, ₹11/km outstation, airport pickups and trips to Agra, Jaipur and more.",
  h1: "Dzire Cab Service in Delhi",
  intro: [
    "The Maruti Suzuki **Dzire**, still widely called the Swift Dzire, is the most common taxi on Delhi's roads, and for good reason: it is economical, easy to service anywhere and comfortable enough for four people on a highway. **Go India Cab** books Dzire cabs with drivers for local trips, airport runs and outstation journeys from Delhi NCR.",
    "Dzire bookings fall in our sedan category: **₹2,000 for 8 hours / 80 km** in Delhi and **₹11 per km** outstation.",
  ],
  image: { src: DELHI_IMG, alt: "White Maruti Suzuki Dzire taxi and Tempo Traveller from Go India Cab with Delhi landmarks" },
  facts: [
    ["Car", "Maruti Suzuki Dzire"],
    ["Seats", "4 passengers"],
    ["Local", "₹2,000 (8 hrs/80 km)"],
    ["Outstation", "₹11/km"],
  ],
  sections: [
    {
      h2: "Quick Answer: Dzire Taxi Fare in Delhi",
      blocks: [
        { t: "p", text: "A Dzire cab with driver in Delhi is **₹2,000 for 8 hours / 80 km**, **₹2,400 for 10 hours / 100 km** and **₹11 per km** for outstation trips, with tolls, parking, state taxes and the driver's allowance listed separately. A Dzire carries four passengers and about two large suitcases (less in CNG cars). Go India Cab assigns a Dzire where available and tells you before confirming if an equivalent sedan is sent instead." },
      ],
    },
    {
      h2: "Dzire Cab Service in Delhi",
      blocks: [
        { t: "p", text: "People ask for a Dzire by name because they know what they are getting: a reliable compact sedan with a decent boot and good fuel economy. That economy is why Dzire fares are the lowest in the sedan class. We assign a Dzire where available; if a Dzire is not free on your date, we tell you before confirming and offer an equivalent sedan." },
      ],
    },
    {
      h2: "Swift Dzire Vehicle Features",
      blocks: [
        {
          t: "ul",
          items: [
            "**Air conditioning** front and back (rear AC vents depend on the model year).",
            "**Compact size**, easy to park in markets and residential lanes.",
            "**Petrol or CNG**: many taxi Dzires run on CNG, which keeps fares low.",
            "**Seat belts** front and rear.",
          ],
        },
        { t: "note", text: "On CNG Dzires the cylinder sits in the boot and reduces luggage space. Tell us how many bags you have." },
      ],
    },
    {
      h2: "Passenger and Luggage Capacity",
      blocks: [
        { t: "p", text: "A Dzire seats four passengers plus the driver. Two adults in the back is the comfortable maximum for a long trip; three works for city runs. With a petrol car, expect two large suitcases and one soft bag; with CNG, one large suitcase and soft bags. For more luggage, compare the [Ertiga](/delhi/ertiga-cab-service)." },
      ],
    },
    {
      h2: "Local Dzire Cab Booking",
      blocks: [
        carLocalTable(["Dzire / Etios (sedan)"], "Dzire local packages (sedan category). Tolls, parking, state entry tax, night charges and GST extra unless stated otherwise."),
        { t: "p", text: "Common local uses: an office day across Connaught Place, Nehru Place and Gurgaon; shopping at Sarojini Nagar or Lajpat Nagar; hospital appointments; and a family wedding day with several venues." },
      ],
    },
    {
      h2: "Airport Pickup and Drop",
      blocks: [
        { t: "p", text: "For Indira Gandhi International Airport, share your flight number and terminal. The driver tracks the flight and waits in the pickup area. For early-morning departures, plan to leave so that you reach the airport well before the airline's check-in cut-off; Delhi traffic can add 30 minutes or more at peak times. See [airport taxi in Delhi](/airport-taxi-in-delhi)." },
      ],
    },
    {
      h2: "Delhi to Agra, Jaipur and Other Routes",
      blocks: [
        {
          t: "table",
          head: ["Route", "Approx. km one way", "Dzire round trip (km only)"],
          rows: [
            ["[Agra](/delhi-to-agra-sedan-taxi)", "230", est(460, CAR_OUT.sedan)],
            ["[Jaipur](/delhi-to-jaipur-cab)", "280", est(560, CAR_OUT.sedan)],
            ["[Mathura](/delhi-to-mathura-cab-service)", "180", est(360, CAR_OUT.sedan)],
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "240", est(480, CAR_OUT.sedan)],
          ],
          caption: "At ₹11/km. Driver allowance, tolls, parking and taxes extra.",
        },
      ],
    },
    {
      h2: "One-Way and Round-Trip Dzire Booking",
      blocks: [
        { t: "p", text: "**Round trip:** the car stays with you and you pay per km for the full distance plus the daily allowance. **One way:** you pay for the drop; on many routes the fare includes part of the car's empty return. For a same-day Agra trip, see [Delhi to Agra same-day return taxi](/delhi-to-agra-same-day-return-taxi)." },
      ],
    },
    {
      h2: "Dzire Cab Fare and Rental Packages",
      blocks: [
        {
          t: "table",
          head: ["Package", "Fare"],
          rows: [
            ["Local 8 hrs / 80 km", "₹2,000"],
            ["Local 10 hrs / 100 km", "₹2,400"],
            ["Extra km (local)", "₹12/km"],
            ["Outstation", "₹11/km + driver allowance + road costs"],
          ],
        },
      ],
    },
    {
      h2: "Dzire Petrol or CNG: What It Means for Your Trip",
      blocks: [
        { t: "p", text: "In Delhi, commercial cabs are widely run on CNG because the fuel is cheaper and cleaner. For passengers the only real difference is the boot: the CNG cylinder sits behind the rear seat and leaves room for roughly one large suitcase and soft bags. A petrol Dzire takes about two large suitcases. CNG stations are common on the main highways out of Delhi, so a CNG car handles trips to Agra, Jaipur or Haridwar without trouble, though a refuelling stop may add a few minutes." },
        { t: "p", text: "If luggage is important, say so when booking and we assign a car with the boot space you need." },
      ],
    },
    {
      h2: "Popular Dzire Bookings in Delhi",
      blocks: [
        {
          t: "ul",
          items: [
            "**Airport runs** for one or two travellers with normal luggage.",
            "**Same-day Agra trips** for couples: leave early, see the Taj Mahal and Agra Fort, and return by night.",
            "**Business days** across Connaught Place, Nehru Place, Cyber City and Noida on a local package.",
            "**Weekend trips** to Rishikesh, Haridwar or Mathura–Vrindavan for small families.",
            "**Railway station pickups** at New Delhi, Old Delhi and Hazrat Nizamuddin.",
          ],
        },
      ],
    },
    {
      h2: "One-Day Delhi Sightseeing Plan in a Dzire",
      blocks: [
        {
          t: "ol",
          items: [
            "**Morning:** Qutub Minar in Mehrauli, then the Lotus Temple (closed on Mondays).",
            "**Late morning:** Humayun's Tomb, one of the finest Mughal garden tombs in Delhi.",
            "**Lunch:** Khan Market, Connaught Place or Pandara Road.",
            "**Afternoon:** India Gate and Kartavya Path, with a drive past Rashtrapati Bhavan.",
            "**Evening:** Red Fort (closed on Mondays) and Chandni Chowk; the driver parks at the nearest permitted point and you walk into the lanes.",
          ],
        },
        { t: "p", text: "This route is usually 60–80 km, so it fits the 8 hours / 80 km package of ₹2,000. Monuments charge their own entry tickets. For a longer day with Akshardham, choose the 10 hours / 100 km package." },
      ],
    },
    {
      h2: "Dzire Booking Checklist",
      blocks: [
        {
          t: "ul",
          items: [
            "Flight or train number for station and airport pickups.",
            "Number of large and small bags, so we confirm boot space.",
            "Any child seat you are bringing.",
            "Every stop on the way, for an accurate quote.",
          ],
        },
      ],
    },
    {
      h2: "Dzire vs Ertiga for Small Families",
      blocks: [
        { t: "p", text: "A family of four with two large suitcases fits a petrol Dzire; with four suitcases or a CNG car, move up to an [Ertiga](/delhi/ertiga-cab-service). The Ertiga costs ₹3 more per km outstation (₹14 vs ₹11), which on a 460 km Agra round trip is about ₹1,400 extra for the kilometres." },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Dzire confirmed before booking, or an equivalent sedan offered upfront.",
            "Published fares and itemised quotes.",
            "Driver details shared before the trip.",
            "Pickups across Delhi, Gurgaon, Noida, Faridabad and Ghaziabad.",
          ],
        },
      ],
    },
    {
      h2: "Book a Dzire",
      blocks: [
        { t: "p", text: "Search your route above, call us, or send pickup, drop and time on [WhatsApp](" + WA + ")." },
      ],
    },
  ],
  faqs: [
    { question: "Can a Dzire cover Delhi sightseeing in one day?", answer: "Yes. A typical route of Qutub Minar, Lotus Temple, Humayun's Tomb, India Gate and Red Fort is 60–80 km and fits the ₹2,000 package for 8 hours / 80 km." },
    { question: "What is the Dzire taxi fare in Delhi?", answer: "₹2,000 for 8 hours / 80 km locally and ₹11 per km for outstation trips, plus allowance, tolls and taxes." },
    { question: "Is the Swift Dzire the same as the Dzire?", answer: "Yes. Maruti Suzuki sold it as the Swift Dzire and later simply as the Dzire." },
    { question: "Is a Dzire guaranteed?", answer: "We assign a Dzire where available; if not, we tell you before confirming and offer an equivalent sedan." },
    { question: "Is the Dzire CNG or petrol?", answer: "Many taxi Dzires run on CNG. CNG cars have less boot space, so share your luggage." },
    { question: "How many people fit in a Dzire?", answer: "Four passengers plus the driver." },
    { question: "Can I take a Dzire to Agra and back in a day?", answer: "Yes, it is about 460 km; at ₹11/km that is about ₹5,100 for kilometres plus tolls and allowance." },
    { question: "Is a Dzire good for airport pickups?", answer: "Yes, for up to two or three travellers with normal luggage." },
    { question: "Do you provide self-drive Dzire?", answer: "No, only with a driver." },
  ],
  related: ["sedan-car-rental", "ertiga-cab-service", "kia-carens-cab-service", "innova-crysta-cab-service"],
  conclusion:
    "A Dzire cab is the budget-friendly default for up to four people in Delhi and on nearby highways. Mention your luggage so we can confirm boot space, choose a local package or per-km outstation fare, and you will get the driver details before pickup.",
}

export const xuvRental: DelhiClusterPage = {
  slug: "xuv-car-rental",
  group: "car",
  keyword: "XUV Car Rental in Delhi",
  secondary: ["XUV Taxi Service Delhi", "XUV on Rent in Delhi", "Mahindra XUV Rental Delhi", "XUV Outstation Cab Delhi"],
  label: "XUV Car Rental in Delhi",
  metaTitle: "XUV Car Rental in Delhi with Driver | Go India Cab",
  metaDescription:
    "Mahindra XUV rental in Delhi with driver, arranged on request. Model, photos and fare confirmed in writing for local, airport and outstation trips.",
  h1: "XUV Car Rental in Delhi",
  intro: [
    "Some travellers want an SUV that sits higher, feels more solid on broken roads and looks the part for an event: for many, that means a **Mahindra XUV**. **Go India Cab** arranges XUV rentals with a driver **on request**, for local use, airport transfers and outstation trips from Delhi NCR.",
    "XUVs are not part of our published fare list, so every XUV booking gets a written quote with the model, photos and fare before you confirm.",
  ],
  image: { src: ROAD_IMG, alt: "Winding hill road suited to SUV travel from Delhi" },
  facts: [
    ["Availability", "On request"],
    ["Models", "Confirmed per booking"],
    ["Fare", "Written quote"],
    ["Alternative", "Innova Crysta ₹16/km"],
  ],
  sections: [
    {
      h2: "Quick Answer: Can You Rent an XUV with Driver in Delhi?",
      blocks: [
        { t: "p", text: "Yes, on request. Go India Cab arranges **Mahindra XUV** rentals (usually XUV700 or XUV500, subject to availability) with a driver in Delhi NCR. XUVs are not on our published fare list, so you receive the **model, photos and a written fare** before you confirm. If no XUV is free for your date, we suggest a published alternative such as the [Innova Crysta](/delhi/innova-crysta-cab-service) at ₹16 per km outstation." },
      ],
    },
    {
      h2: "XUV Car Rental Service in Delhi",
      blocks: [
        { t: "p", text: "XUV rentals are arranged on request rather than from our standard fleet list. Tell us the date, route and number of passengers, and we check XUV availability for you. If one is available, we send the model, photos and a written fare; if not, we tell you straight away and suggest an alternative such as the [Innova Crysta](/delhi/innova-crysta-cab-service)." },
        { t: "p", text: "All rentals include a driver. We do not offer self-drive XUVs." },
      ],
    },
    {
      h2: "Available XUV Models",
      blocks: [
        { t: "p", text: "Mahindra's XUV range in Indian taxi and rental use includes the **XUV700** and the older **XUV500**, both available in seven-seat layouts. The model you get depends on what is available for your date; we name it in the quote." },
        { t: "note", text: "Ask for the exact model, seating layout and photos of the car before paying an advance." },
      ],
    },
    {
      h2: "Vehicle Features and Comfort",
      blocks: [
        {
          t: "ul",
          items: [
            "**Higher ground clearance** than a sedan, useful on rough village roads and hill routes.",
            "**Strong highway performance** for long drives to the hills.",
            "**Spacious first and second rows**; the third row is best for children or short trips.",
            "**Premium look** for events, guest pickups and business visits.",
          ],
        },
      ],
    },
    {
      h2: "Seating and Luggage Capacity",
      blocks: [
        { t: "p", text: "With all seven seats in use, an XUV has very little boot space. Realistically it carries **four to five adults with luggage**, or more people only with soft bags. If you need six seats and full luggage, an [Innova Crysta](/delhi/innova-crysta-cab-service) or [Kia Carens](/delhi/kia-carens-cab-service) is more practical." },
      ],
    },
    {
      h2: "Local Delhi XUV Rental",
      blocks: [
        { t: "p", text: "For local use, XUVs are quoted as hourly packages (for example 8 hours / 80 km), with extra hours and kilometres as written in the quote. Popular uses are wedding duty for the family, VIP guest pickups and business visits across Delhi, Gurgaon and Noida." },
        { t: "p", text: "For comparison, our published SUV and MUV packages are below:" },
        carLocalTable(["Maruti Ertiga", "Innova Crysta", "Innova Hycross"]),
      ],
    },
    {
      h2: "Airport Pickup and Drop",
      blocks: [
        { t: "p", text: "An XUV works well for airport pickups of two to four people with suitcases. Share the flight number and terminal; parking and airport entry charges are added as per actual. See also [airport taxi in Delhi](/airport-taxi-in-delhi)." },
      ],
    },
    {
      h2: "Outstation XUV Cab Booking",
      blocks: [
        { t: "p", text: "XUVs suit hill routes such as [Shimla](/delhi-to-shimla-cab-service), [Manali](/delhi-to-manali-cab-service), [Mussoorie](/delhi-to-mussoorie-cab-service) and [Nainital](/delhi-to-nainital-cab-service). Outstation XUV trips are quoted per km for the total distance, plus driver allowance, tolls, parking and state taxes. The per-km rate is confirmed in your quote." },
      ],
    },
    {
      h2: "Rental Fare and Packages",
      blocks: [
        { t: "p", text: "XUV fares are given **on request** because they depend on the model and availability. For a published alternative with similar space, the [Innova Crysta](/delhi/innova-crysta-cab-service) is ₹3,500 for 8 hours / 80 km locally and ₹16 per km outstation." },
      ],
    },
    {
      h2: "When an XUV Makes Sense",
      blocks: [
        {
          t: "ul",
          items: [
            "**Hill trips with rough patches**, where ground clearance helps.",
            "**Events and weddings**, where the family wants an SUV for arrivals.",
            "**Small groups of four** who want SUV comfort and road presence on a long drive.",
            "**Business visits** where a sedan feels too modest.",
          ],
        },
        { t: "p", text: "For six passengers with luggage, a three-row MUV such as the Innova Crysta or Kia Carens is more practical than an XUV." },
      ],
    },
    {
      h2: "XUV and Alternatives Compared",
      blocks: [
        {
          t: "table",
          head: ["Vehicle", "Realistic load", "Fare"],
          rows: [
            ["Mahindra XUV", "4–5 adults with luggage", "On request"],
            ["[Innova Crysta](/delhi/innova-crysta-cab-service)", "6 passengers, 4–5 bags", "₹16/km outstation, ₹3,500 local"],
            ["[Kia Carens](/delhi/kia-carens-cab-service)", "6 passengers, light luggage", "₹14/km outstation"],
            ["[Ertiga](/delhi/ertiga-cab-service)", "6 passengers, light luggage", "₹14/km outstation, ₹2,500 local"],
          ],
        },
        { t: "p", text: "If an XUV is unavailable for your date, we will tell you before confirming and suggest the closest alternative." },
      ],
    },
    {
      h2: "XUV for Hill Routes from Delhi",
      blocks: [
        {
          t: "table",
          head: ["Destination", "Approx. km one way", "Road notes"],
          rows: [
            ["[Shimla](/delhi-to-shimla-cab-service)", "350", "Winding climb after Kalka; heavy weekend traffic in summer"],
            ["[Mussoorie](/delhi-to-mussoorie-cab-service)", "290", "Plains to Dehradun, then a steep final climb"],
            ["[Nainital](/delhi-to-nainital-cab-service)", "300", "Hill section after Kathgodam; narrow lanes near the lake"],
            ["[Manali](/delhi-to-manali-cab-service)", "540", "Long day via Chandigarh and Mandi; snow possible in winter"],
          ],
        },
        { t: "p", text: "In winter, roads above Manali and around Shimla can close after snowfall, and in the monsoon landslides may hold traffic for hours. Keep a buffer day, start early and avoid driving on hill roads after dark." },
      ],
    },
    {
      h2: "What to Check in an XUV Quote",
      blocks: [
        {
          t: "ul",
          items: [
            "Exact model and seating layout, with photos of the actual car.",
            "Per-km or package rate, minimum daily running and driver allowance.",
            "Tolls, parking, state entry taxes and night charges listed separately.",
            "Cancellation terms and the advance amount.",
          ],
        },
      ],
    },
    {
      h2: "XUV for Events and Business Visits in Delhi",
      blocks: [
        { t: "p", text: "Apart from hill trips, Delhi customers ask for an XUV for wedding guest arrivals, a family member's entry at a function, or visits to clients and factory sites in Gurgaon, Manesar and Noida, where a sedan may feel too modest. For these local bookings, share the venue addresses, timings and expected waiting time, so the quote covers the right number of hours. If you need several premium vehicles for one event, combine an XUV with an [Innova Crysta](/delhi/innova-crysta-cab-service) or a [luxury car](/delhi/luxury-car-rental) and we coordinate them together." },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "We confirm XUV availability honestly before you pay.",
            "Model, photos and a written fare for every XUV booking.",
            "Published alternatives if an XUV is not available.",
            "Itemised quote with tolls, parking and taxes listed separately.",
          ],
        },
      ],
    },
    {
      h2: "Request an XUV",
      blocks: [
        { t: "p", text: "Send your date, pickup, route and number of passengers by call or [WhatsApp](" + WA + "). We reply with availability, the model and the fare." },
      ],
    },
  ],
  faqs: [
    { question: "Is an XUV better than an Innova Crysta for six people?", answer: "For six passengers with luggage, the Innova Crysta is more practical. An XUV suits four or five adults who want SUV comfort." },
    { question: "Do you have XUVs for rent in Delhi?", answer: "XUVs are arranged on request. We check availability for your date and confirm the model and fare in writing." },
    { question: "What is the XUV rental fare?", answer: "It is quoted on request, based on the model and trip. The Innova Crysta, a published alternative, is ₹16 per km outstation." },
    { question: "Which XUV models are available?", answer: "Usually the XUV700 or XUV500, depending on availability; the model is named in your quote." },
    { question: "How many people fit in an XUV?", answer: "Seven seats, but with luggage four to five adults is realistic." },
    { question: "Is self-drive available?", answer: "No, all rentals include a driver." },
    { question: "Is an XUV good for Manali?", answer: "Yes, an SUV is comfortable on hill roads; check road conditions in monsoon and winter." },
    { question: "What if no XUV is available?", answer: "We tell you before confirming and suggest an Innova Crysta, Kia Carens or Ertiga." },
    { question: "Can I see photos before booking?", answer: "Yes, ask for photos of the car assigned to your booking." },
  ],
  related: ["innova-crysta-cab-service", "kia-carens-cab-service", "luxury-car-rental", "ertiga-cab-service"],
  conclusion:
    "An XUV gives you SUV comfort and presence for hill trips, events and guest pickups. Because XUVs are arranged on request, ask for the model, photos and a written fare before you confirm, and keep the Innova Crysta in mind as a published alternative.",
}

export const ertigaCab: DelhiClusterPage = {
  slug: "ertiga-cab-service",
  group: "car",
  keyword: "Ertiga Cab Service in Delhi",
  secondary: ["Maruti Ertiga Rental Delhi", "Ertiga Taxi Booking Delhi", "Ertiga on Rent in Delhi", "Ertiga Outstation Cab Delhi"],
  label: "Ertiga Cab Service in Delhi",
  metaTitle: "Ertiga Cab Service in Delhi | 6 Seater from ₹14/km",
  metaDescription:
    "Maruti Ertiga cab with driver in Delhi: ₹2,500 for 8 hrs/80 km, ₹14/km outstation. For families of up to six, airport pickups and hill trips.",
  h1: "Ertiga Cab Service in Delhi",
  intro: [
    "The **Maruti Suzuki Ertiga** is the family car of Indian taxi fleets: room for six passengers, a fare well below the Innova, and running costs low enough for long trips. **Go India Cab** provides Ertiga cabs with drivers for local Delhi use, airport transfers and outstation journeys.",
    "Local Ertiga packages are **₹2,500 for 8 hours / 80 km**, and outstation trips are **₹14 per km**.",
  ],
  image: { src: DELHI_IMG, alt: "Go India Cab taxis for family travel in Delhi with India Gate and Qutub Minar" },
  facts: [
    ["Car", "Maruti Suzuki Ertiga"],
    ["Passengers", "Up to 6"],
    ["Local", "₹2,500 (8 hrs/80 km)"],
    ["Outstation", "₹14/km"],
  ],
  sections: [
    {
      h2: "Quick Answer: Ertiga Cab Price in Delhi",
      blocks: [
        { t: "p", text: "An Ertiga with driver in Delhi costs **₹2,500 for 8 hours / 80 km**, **₹3,000 for 10 hours / 100 km** (extra km ₹15) and **₹14 per km** for outstation trips, plus allowance, tolls and state taxes. It seats **six passengers** and is the most economical three-row car in our range, about ₹2 per km cheaper than an Innova Crysta." },
      ],
    },
    {
      h2: "Ertiga Cab Service in Delhi",
      blocks: [
        { t: "p", text: "The Ertiga fills the gap between a sedan and an Innova. If you are five or six people, two sedans cost more than one Ertiga; if you are four with a lot of luggage, the Ertiga's flexible third row gives you a bigger boot. It is our most booked vehicle for family weekend trips from Delhi." },
      ],
    },
    {
      h2: "Maruti Ertiga Features",
      blocks: [
        {
          t: "ul",
          items: [
            "**Three rows of seats**, with the third row foldable for luggage.",
            "**Air conditioning** with vents for the rear rows.",
            "**Comfortable ride** on highways and city roads.",
            "**Low running costs**, which keeps the per-km fare at ₹14.",
          ],
        },
      ],
    },
    {
      h2: "Passenger and Luggage Capacity",
      blocks: [
        {
          t: "table",
          head: ["Passengers", "Luggage that fits (approx.)"],
          rows: [
            ["6 (all rows in use)", "Soft bags only; very little boot space"],
            ["4–5 (third row folded)", "3–4 medium suitcases"],
          ],
          caption: "Tell us your passengers and luggage so we can confirm the right car.",
        },
        { t: "p", text: "If you are six with full-size suitcases, a roof carrier or an [Innova Crysta](/delhi/innova-crysta-cab-service) is better." },
      ],
    },
    {
      h2: "Family and Group Travel",
      blocks: [
        { t: "p", text: "Ertigas are the usual choice for families of four to six going to [Vrindavan](/delhi-to-vrindavan-cab-service), [Haridwar](/delhi-to-haridwar-cab-service), [Agra](/delhi-to-agra-ertiga-taxi) or [Jaipur](/delhi-to-jaipur-cab). Grandparents usually prefer the middle row; the third row is fine for children and teenagers. For seven or more, see a [Tempo Traveller for family trips](/delhi/tempo-traveller-for-family-trips)." },
      ],
    },
    {
      h2: "Local Delhi Ertiga Rental",
      blocks: [
        carLocalTable(["Maruti Ertiga"]),
        { t: "p", text: "Useful for a family wedding day, a Delhi sightseeing day for visiting relatives, or a hospital visit with family members." },
      ],
    },
    {
      h2: "Airport Pickup and Drop",
      blocks: [
        { t: "p", text: "An Ertiga suits a family of four arriving with suitcases: fold the third row and the luggage fits. Share flight number and terminal; airport parking and entry fees are added as per actual. See [airport taxi in Delhi](/airport-taxi-in-delhi)." },
      ],
    },
    {
      h2: "Outstation Ertiga Booking",
      blocks: [
        {
          t: "table",
          head: ["Route", "Approx. km one way", "Round trip at ₹14/km (km only)"],
          rows: [
            ["[Agra](/delhi-to-agra-ertiga-taxi)", "230", est(460, CAR_OUT.suv)],
            ["[Jaipur](/delhi-to-jaipur-cab)", "280", est(560, CAR_OUT.suv)],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "220", est(440, CAR_OUT.suv)],
            ["[Shimla](/delhi-to-shimla-cab-service)", "350", est(700, CAR_OUT.suv)],
          ],
          caption: "Driver allowance, tolls, parking and state taxes extra.",
        },
      ],
    },
    {
      h2: "Ertiga Rental Fare",
      blocks: [
        {
          t: "ul",
          items: [
            "**Local 8 hrs / 80 km:** ₹2,500.",
            "**Local 10 hrs / 100 km:** ₹3,000.",
            "**Extra km (local):** ₹15 per km.",
            "**Outstation:** ₹14 per km plus driver allowance and road costs.",
          ],
        },
        { t: "p", text: "Per person, an Ertiga with five travellers to Agra and back costs about ₹1,300 each for the kilometres." },
      ],
    },
    {
      h2: "Ertiga, Carens or Innova Crysta?",
      blocks: [
        {
          t: "table",
          head: ["", "Ertiga", "Kia Carens", "Innova Crysta"],
          rows: [
            ["Passengers", "6", "6", "6 (captain seats)"],
            ["Outstation fare", "₹14/km", "₹14/km", "₹16/km"],
            ["Local 8 hrs / 80 km", "₹2,500", "On quote", "₹3,500"],
            ["Best for", "Budget family trips", "Modern cabin at the same fare", "Long trips, elders, corporate guests"],
          ],
        },
        { t: "p", text: "On a 460 km Agra round trip, the Ertiga costs about ₹920 less than the Crysta for the kilometres. On a long hill drive, many families feel the Crysta's extra comfort is worth the difference." },
      ],
    },
    {
      h2: "Tips for Travelling in an Ertiga",
      blocks: [
        {
          t: "ul",
          items: [
            "Put elders in the middle row; it is easier to get in and out of.",
            "Keep a cabin bag with water and snacks, because the third row blocks access to the boot when it is in use.",
            "On hill roads, children in the third row may feel motion sickness sooner; plan short breaks.",
            "If you are six with suitcases, ask whether a roof carrier is available.",
          ],
        },
      ],
    },
    {
      h2: "Weekend Trips from Delhi in an Ertiga",
      blocks: [
        {
          t: "table",
          head: ["Trip", "Approx. km one way", "Ideal duration", "Ertiga round trip (km only)"],
          rows: [
            ["[Mathura](/delhi-to-mathura-cab-service)", "180", "1 day", est(360, CAR_OUT.suv)],
            ["[Vrindavan](/delhi-to-vrindavan-cab-service)", "190", "1 day", est(380, CAR_OUT.suv)],
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "240", "2 days", est(480, CAR_OUT.suv)],
            ["[Chandigarh](/delhi-to-chandigarh-cab)", "250", "2 days", est(500, CAR_OUT.suv)],
            ["[Dehradun](/delhi-to-dehradun-cab-service)", "260", "2 days", est(520, CAR_OUT.suv)],
          ],
          caption: "At ₹14/km. Driver allowance, tolls, parking and state taxes extra.",
        },
        { t: "p", text: "Mathura and Vrindavan can be combined in one long day of about 400 km, which suits families visiting the Krishna Janmabhoomi and Banke Bihari temples together." },
      ],
    },
    {
      h2: "Ertiga for Railway Station Pickups",
      blocks: [
        { t: "p", text: "Families arriving at New Delhi, Hazrat Nizamuddin or Anand Vihar railway stations often have more luggage than a sedan can take. An Ertiga with the third row folded carries four people and their suitcases comfortably. Share the train number and coach; the driver tracks delays and meets you at the agreed exit. Station parking charges are added as per actual." },
      ],
    },
    {
      h2: "Ertiga for Hill Trips: What to Expect",
      blocks: [
        { t: "p", text: "The Ertiga handles the roads to [Mussoorie](/delhi-to-mussoorie-cab-service), [Nainital](/delhi-to-nainital-cab-service) and [Shimla](/delhi-to-shimla-cab-service) well with five or six passengers, as long as the luggage is light. On long climbs the driver keeps the AC on a moderate setting and uses lower gears, so expect slower progress than in an Innova Crysta. Children in the third row may feel motion sickness on hairpin bends; seat them in the middle row on the hill section and plan a stop every two hours. For routes beyond 400 km one way, such as [Manali](/delhi-to-manali-cab-service), compare the Crysta's extra comfort with the Ertiga's lower fare before booking." },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Published Ertiga fares; itemised quotes.",
            "Luggage and seating checked before we confirm the car.",
            "Driver details before pickup.",
            "Pickups across Delhi NCR.",
          ],
        },
      ],
    },
    {
      h2: "Book an Ertiga",
      blocks: [
        { t: "p", text: "Search your route above, call us, or send the trip on [WhatsApp](" + WA + ") with the number of passengers and bags." },
      ],
    },
  ],
  faqs: [
    { question: "Can an Ertiga do Mathura and Vrindavan in one day?", answer: "Yes. The combined trip is about 400 km; at ₹14 per km that is about ₹5,600 for the kilometres, plus tolls and allowance." },
    { question: "Is the Ertiga CNG or petrol?", answer: "Taxi Ertigas run on CNG or petrol. CNG cars have less boot space, so share your luggage when booking." },
    { question: "What is the Ertiga cab fare in Delhi?", answer: "₹2,500 for 8 hours / 80 km, ₹3,000 for 10 hours / 100 km, and ₹14 per km for outstation trips." },
    { question: "How many passengers fit in an Ertiga?", answer: "Up to six passengers plus the driver." },
    { question: "How much luggage can an Ertiga carry?", answer: "With the third row folded, about 3–4 medium suitcases; with all six seats used, only soft bags." },
    { question: "Is the Ertiga good for hill stations?", answer: "Yes, for Shimla, Mussoorie and Nainital; for very long mountain drives the Innova Crysta is more comfortable." },
    { question: "Ertiga or Innova Crysta?", answer: "Ertiga costs less (₹14 vs ₹16 per km); Crysta has more space and a smoother ride on long trips." },
    { question: "Can I book an Ertiga one way?", answer: "Yes on many routes; ask for a one-way quote." },
    { question: "Is the Ertiga the same price as the Kia Carens?", answer: "Both are in our SUV category at ₹14 per km outstation." },
    { question: "Are tolls included?", answer: "No, tolls, parking and state taxes are listed separately." },
  ],
  related: ["kia-carens-cab-service", "innova-crysta-cab-service", "sedan-car-rental", "tempo-traveller-for-family-trips"],
  conclusion:
    "For families and groups of four to six, an Ertiga gives three rows at a fare close to a sedan. Fold the third row when you have suitcases, compare it with the Innova Crysta for long mountain trips, and confirm the itemised fare before you travel.",
}

export const carensCab: DelhiClusterPage = {
  slug: "kia-carens-cab-service",
  group: "car",
  keyword: "Kia Carens Cab Service in Delhi",
  secondary: ["Kia Carens Rental Delhi", "Kia Carens on Rent in Delhi", "Kia Carens Taxi Booking", "Kia Carens Outstation Cab"],
  label: "Kia Carens Cab Service in Delhi",
  metaTitle: "Kia Carens Cab Service in Delhi | 6 Seater with Driver",
  metaDescription:
    "Kia Carens cab with driver in Delhi: three-row family car at ₹14/km outstation in our SUV category. Local packages, airport pickups and hill trips.",
  h1: "Kia Carens Cab Service in Delhi",
  intro: [
    "The **Kia Carens** is a newer three-row family car with a more modern cabin than most taxis on the road. In our fleet categories it sits with the Ertiga as an SUV-class vehicle, at **₹14 per km** for outstation trips. **Go India Cab** books Carens cabs with drivers across Delhi NCR.",
    "Ask for a Carens by name when booking; we confirm availability for your date, or offer an Ertiga at the same category fare.",
  ],
  image: { src: ROAD_IMG, alt: "Hill highway for family road trips from Delhi by car" },
  facts: [
    ["Car", "Kia Carens"],
    ["Passengers", "Up to 6"],
    ["Category", "SUV (with Ertiga)"],
    ["Outstation", "₹14/km"],
  ],
  sections: [
    {
      h2: "Quick Answer: Kia Carens Taxi Fare in Delhi",
      blocks: [
        { t: "p", text: "A Kia Carens with driver from Delhi is charged **₹14 per km** for outstation trips, the same as our Ertiga, plus driver allowance, tolls and state taxes. The local hourly package is confirmed in your quote. The Carens seats **six passengers**, has a more modern cabin than most taxis and is available in fewer numbers, so book early, especially for weekends and holidays." },
      ],
    },
    {
      h2: "Kia Carens Cab Service in Delhi",
      blocks: [
        { t: "p", text: "Families who have seen the Carens prefer it for its wider cabin feel and more modern interior. Because it is in the same fare category as the Ertiga, choosing a Carens does not cost more per kilometre. Availability is lower than the Ertiga, so it is best to book early." },
      ],
    },
    {
      h2: "Kia Carens Interior and Features",
      blocks: [
        {
          t: "ul",
          items: [
            "**Three rows**, with easy access to the third row on many variants.",
            "**Rear AC vents** for the second and third rows.",
            "**Charging points** for passengers (varies by variant).",
            "**Higher seating position** than a sedan.",
          ],
        },
        { t: "note", text: "Features differ between variants. Ask for the variant and photos of the car assigned to you if specific features matter." },
      ],
    },
    {
      h2: "Passenger and Luggage Capacity",
      blocks: [
        { t: "p", text: "The Carens seats six passengers plus the driver. As with any three-row car of this size, the boot is small with all seats up; folding the third row gives space for three to four medium suitcases. For six passengers with suitcases, consider the [Innova Crysta](/delhi/innova-crysta-cab-service)." },
      ],
    },
    {
      h2: "Family Travel and Comfort",
      blocks: [
        { t: "p", text: "The Carens works well for a family of five on a weekend trip: two adults in front, grandparents in the middle and a child in the third row, with bags in the boot. On longer drives, plan breaks every two to three hours. For bigger families, see [Tempo Traveller for family trips](/delhi/tempo-traveller-for-family-trips)." },
      ],
    },
    {
      h2: "Local Delhi Rental Service",
      blocks: [
        { t: "p", text: "Local Carens bookings are made as hourly packages in the SUV category. For reference, the published Ertiga package is ₹2,500 for 8 hours / 80 km; the Carens package is confirmed in your quote." },
        carLocalTable(["Maruti Ertiga"], "Ertiga local packages for reference; the Carens local fare is confirmed in your quote."),
      ],
    },
    {
      h2: "Airport Pickup and Drop",
      blocks: [
        { t: "p", text: "For airport runs with a family, the Carens offers a comfortable ride from IGI Airport to homes and hotels across Delhi NCR. Share the flight details; airport parking and entry fees are added as per actual. See [airport taxi in Delhi](/airport-taxi-in-delhi)." },
      ],
    },
    {
      h2: "Outstation Kia Carens Booking",
      blocks: [
        {
          t: "table",
          head: ["Route", "Approx. km one way", "Round trip at ₹14/km (km only)"],
          rows: [
            ["[Mussoorie](/delhi-to-mussoorie-cab-service)", "290", est(580, CAR_OUT.suv)],
            ["[Nainital](/delhi-to-nainital-cab-service)", "300", est(600, CAR_OUT.suv)],
            ["[Jaipur](/delhi-to-jaipur-cab)", "280", est(560, CAR_OUT.suv)],
            ["[Amritsar](/delhi-to-amritsar-cab-service)", "450", est(900, CAR_OUT.suv)],
          ],
          caption: "Driver allowance, tolls, parking and state taxes extra.",
        },
      ],
    },
    {
      h2: "Kia Carens Rental Fare",
      blocks: [
        {
          t: "ul",
          items: [
            "**Outstation:** ₹14 per km (SUV category), plus driver allowance, tolls, parking and taxes.",
            "**Local:** hourly package in the SUV category, confirmed in your quote.",
            "**Airport:** point-to-point fare on request.",
          ],
        },
      ],
    },
    {
      h2: "Kia Carens vs Ertiga: Which to Choose",
      blocks: [
        { t: "p", text: "Both cars carry six passengers and cost the same per kilometre on outstation trips. The Carens feels wider and more modern inside, and its seats suit adults in the second row on long drives. The Ertiga is more widely available, so it is easier to get at short notice. If your trip is in peak season or on a weekend, book the Carens early, or accept an Ertiga if a Carens is not free." },
        {
          t: "table",
          head: ["", "Kia Carens", "Maruti Ertiga"],
          rows: [
            ["Passengers", "6", "6"],
            ["Outstation fare", "₹14/km", "₹14/km"],
            ["Cabin feel", "Wider, more modern", "Practical, familiar"],
            ["Availability", "Lower; book early", "Higher"],
          ],
        },
      ],
    },
    {
      h2: "Weekend Trips Families Book in a Carens",
      blocks: [
        {
          t: "ul",
          items: [
            "**Mussoorie and Dehradun**: about 290 km to Mussoorie; leave Delhi early to beat the traffic at Meerut.",
            "**Nainital**: about 300 km; the last stretch climbs steadily, so plan a break before the hills.",
            "**Jaipur**: about 280 km on NH-48; a good two-day trip with the Amber Fort and City Palace.",
            "**Vrindavan**: an easy day trip for temple visits with grandparents.",
          ],
        },
      ],
    },
    {
      h2: "Kia Carens on Popular Pilgrimage Routes",
      blocks: [
        {
          t: "table",
          head: ["Destination", "Approx. km one way", "Carens round trip (km only)"],
          rows: [
            ["[Vrindavan](/delhi-to-vrindavan-cab-service)", "190", est(380, CAR_OUT.suv)],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "220", est(440, CAR_OUT.suv)],
            ["Katra (Vaishno Devi)", "630", est(1260, CAR_OUT.suv)],
            ["[Ayodhya](/delhi-to-ayodhya-cab-service)", "690", est(1380, CAR_OUT.suv)],
          ],
          caption: "At ₹14/km. Long routes are usually done over two or more days; driver allowance, tolls and taxes extra.",
        },
        { t: "p", text: "For Katra and Ayodhya, plan an overnight halt on the way rather than a single 12-hour drive. Elders travel more comfortably in the Carens's second row, and the driver can stop at temples and dhabas along the route." },
      ],
    },
    {
      h2: "Carens for Family Functions in Delhi NCR",
      blocks: [
        { t: "p", text: "Weddings, engagements and pujas in Delhi often mean several venues in one day: home, a temple, a banquet hall and a relative's house across town. A Carens on a local hourly package keeps the family together with one driver who waits at each stop. Share the venue list and timings, and we confirm the package hours and any night charges in the quote." },
      ],
    },
    {
      h2: "Carens for Airport Runs with Family Luggage",
      blocks: [
        { t: "p", text: "Families returning from abroad often land at IGI Airport Terminal 3 with large suitcases. For four or five passengers, a Carens with the third row folded fits the bags and keeps everyone together; for six passengers with full-size suitcases, book an [Innova Crysta](/delhi/innova-crysta-cab-service) or add a second car. Share the flight number so the driver tracks any delay, and note that airport parking and entry fees are added as per actual." },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Carens at the same category rate as the Ertiga.",
            "Availability confirmed before booking, with an alternative offered upfront.",
            "Itemised quotes and driver details before pickup.",
          ],
        },
      ],
    },
    {
      h2: "Book a Kia Carens",
      blocks: [
        { t: "p", text: "Call us or send the date, route, passengers and luggage on [WhatsApp](" + WA + ") and ask for a Carens." },
      ],
    },
  ],
  faqs: [
    { question: "Can I take a Kia Carens to Vaishno Devi?", answer: "Yes. Katra is about 630 km from Delhi; plan it over at least two days. At ₹14 per km the round trip is about ₹17,600 for the kilometres, plus allowance, tolls and taxes." },
    { question: "Is the Carens good for a family function in Delhi?", answer: "Yes, book a local hourly package; the driver waits at each venue and the hours are confirmed in the quote." },
    { question: "What is the Kia Carens cab fare in Delhi?", answer: "₹14 per km for outstation trips in our SUV category. Local packages are confirmed in your quote." },
    { question: "How many people fit in a Carens?", answer: "Six passengers plus the driver." },
    { question: "Is the Carens more expensive than the Ertiga?", answer: "No, both are in the same SUV category at ₹14 per km outstation." },
    { question: "Is a Carens always available?", answer: "Availability is lower than the Ertiga; we confirm before booking and offer an Ertiga if needed." },
    { question: "How much luggage fits?", answer: "With the third row folded, about 3–4 medium suitcases." },
    { question: "Is the Carens good for hill trips?", answer: "Yes, for Mussoorie, Nainital and Shimla; for very long mountain routes the Innova Crysta is roomier." },
    { question: "Can I choose the variant?", answer: "Ask when booking; variant and features depend on availability." },
    { question: "Do you offer self-drive?", answer: "No, all bookings come with a driver." },
  ],
  related: ["ertiga-cab-service", "innova-crysta-cab-service", "xuv-car-rental", "tempo-traveller-for-family-trips"],
  conclusion:
    "The Kia Carens gives families a modern three-row cabin at the same per-km fare as the Ertiga. Book early because availability is lower, check the luggage plan, and confirm the fare and variant in writing.",
}

export const crystaCab: DelhiClusterPage = {
  slug: "innova-crysta-cab-service",
  group: "car",
  keyword: "Innova Crysta Cab Service in Delhi",
  secondary: ["Innova Crysta Rental Delhi", "Innova Crysta Taxi Delhi", "Innova Crysta Booking Delhi", "Innova Crysta Outstation Cab", "Toyota Innova Crysta on Rent"],
  label: "Innova Crysta Cab Service in Delhi",
  metaTitle: "Innova Crysta Cab Service in Delhi | ₹16/km Outstation",
  metaDescription:
    "Toyota Innova Crysta with driver in Delhi: ₹3,500 for 8 hrs/80 km, ₹16/km outstation. For families, corporate guests and long hill trips.",
  h1: "Innova Crysta Cab Service in Delhi",
  intro: [
    "The **Toyota Innova Crysta** is the car most Indian families and companies trust for long road trips: a smooth ride, captain seats in the middle row, real luggage space and the reliability Toyota is known for. **Go India Cab** provides Innova Crysta cabs with drivers in Delhi NCR for local duty, airport transfers and outstation travel.",
    "Local packages are **₹3,500 for 8 hours / 80 km**; outstation trips are **₹16 per km**.",
  ],
  image: { src: ROAD_IMG, alt: "Mountain highway for long-distance Innova Crysta trips from Delhi" },
  facts: [
    ["Car", "Toyota Innova Crysta"],
    ["Passengers", "6 (captain seats)"],
    ["Local", "₹3,500 (8 hrs/80 km)"],
    ["Outstation", "₹16/km"],
  ],
  sections: [
    {
      h2: "Quick Answer: Innova Crysta Rental Rate in Delhi",
      blocks: [
        { t: "p", text: "An Innova Crysta with driver in Delhi costs **₹3,500 for 8 hours / 80 km** and **₹4,000 for 10 hours / 100 km** (extra km ₹20). Outstation trips are **₹16 per km**, plus driver allowance, tolls, parking and state taxes. The Crysta seats six passengers in the 7-seat captain layout and carries about four to five bags, which is why families and companies choose it for long trips and hill routes." },
      ],
    },
    {
      h2: "Innova Crysta Cab Service in Delhi",
      blocks: [
        { t: "p", text: "People choose the Crysta when the journey itself matters: a 10-hour drive to Manali with parents, a client visit where the car represents the company, or an airport pickup for relatives after a long-haul flight. It costs more per kilometre than an Ertiga, and in return gives a quieter, roomier and steadier ride." },
      ],
    },
    {
      h2: "Toyota Innova Crysta Features",
      blocks: [
        {
          t: "ul",
          items: [
            "**Captain seats** in the middle row on the 7-seat layout, with space to walk to the back.",
            "**Strong diesel engine** for hill climbs and highway overtaking.",
            "**Rear AC** for the second and third rows.",
            "**Body-on-frame build** that handles broken roads well.",
          ],
        },
        { t: "p", text: "Need exactly seven seats explained? See our [7 seater Innova Crysta](/delhi/7-seater-innova-crysta-rental) page." },
      ],
    },
    {
      h2: "Passenger and Luggage Capacity",
      blocks: [
        {
          t: "table",
          head: ["", "Innova Crysta"],
          rows: [
            ["Passengers", "6 plus driver (7-seat layout)"],
            ["Luggage", "About 4–5 bags with the third row in use"],
            ["Best for", "Families, corporate guests, long trips, hill routes"],
          ],
        },
      ],
    },
    {
      h2: "Premium Family Travel",
      blocks: [
        { t: "p", text: "For elderly parents, the Crysta's higher seats are easier to get in and out of than a sedan's, and the captain seats give each person their own space. Families often book it for pilgrimages to [Haridwar](/delhi-to-haridwar-cab-service), [Vrindavan](/delhi-to-vrindavan-cab-service) and [Amritsar](/delhi-to-amritsar-cab-service), and for summer trips to the hills." },
      ],
    },
    {
      h2: "Local Delhi Innova Crysta Rental",
      blocks: [
        carLocalTable(["Toyota Innova", "Innova Crysta", "Innova Hycross"], "Innova family local packages. Tolls, parking, state entry tax, night charges and GST extra unless stated otherwise."),
        { t: "p", text: "Corporate clients use local Crysta packages for executive days across Delhi, Gurgaon and Noida; families use them for wedding days and guest pickups." },
      ],
    },
    {
      h2: "Airport Pickup and Drop",
      blocks: [
        { t: "p", text: "An Innova Crysta is the comfortable choice for a family arriving at IGI Airport with full-size suitcases. Share the flight number and terminal; parking and airport entry fees are added as per actual. For trips straight from the airport to Agra, see [Delhi airport to Agra taxi](/delhi-airport-to-agra-taxi)." },
      ],
    },
    {
      h2: "Outstation and Long-Distance Travel",
      blocks: [
        {
          t: "table",
          head: ["Route", "Approx. km one way", "Round trip at ₹16/km (km only)"],
          rows: [
            ["[Agra](/delhi-to-agra-innova-crysta-taxi)", "230", est(460, CAR_OUT.crysta)],
            ["[Jaipur](/delhi-to-jaipur-cab)", "280", est(560, CAR_OUT.crysta)],
            ["[Manali](/delhi-to-manali-cab-service)", "540", est(1080, CAR_OUT.crysta)],
            ["[McLeod Ganj](/delhi-to-mcleodganj-cab)", "480", est(960, CAR_OUT.crysta)],
            ["[Amritsar](/delhi-to-amritsar-cab-service)", "450", est(900, CAR_OUT.crysta)],
          ],
          caption: "Driver allowance, tolls, parking and state taxes extra. Sightseeing at the destination adds kilometres.",
        },
      ],
    },
    {
      h2: "Innova Crysta Fare and Packages",
      blocks: [
        {
          t: "ul",
          items: [
            "**Local 8 hrs / 80 km:** ₹3,500.",
            "**Local 10 hrs / 100 km:** ₹4,000.",
            "**Extra km (local):** ₹20 per km.",
            "**Outstation:** ₹16 per km plus driver allowance and road costs.",
          ],
        },
        { t: "p", text: "Six people sharing a Crysta from Delhi to Agra and back pay about ₹1,200 each for the kilometres." },
      ],
    },
    {
      h2: "Innova Crysta for Corporate Travel",
      blocks: [
        { t: "p", text: "Companies in Gurgaon, Noida and central Delhi book the Crysta for client pickups, plant visits and senior management travel, because it is comfortable for three adults in the back and has room for presentation material and luggage. For corporate bookings, share the billing entity and GST number; the quote lists the fare, allowance, tolls and parking separately, which makes expense claims simple. For larger teams, see [Tempo Traveller for corporate trips](/delhi/tempo-traveller-for-corporate-trips)." },
      ],
    },
    {
      h2: "Planning a Long Trip in an Innova Crysta",
      blocks: [
        {
          t: "ul",
          items: [
            "Plan 50–60 km/h average on the plains and 25–35 km/h in the hills, including stops.",
            "For Manali or McLeod Ganj, start early and break the journey for meals; arrive before dark.",
            "In monsoon (July–September), landslides can close hill roads for hours; keep a buffer day.",
            "The driver needs rest too: after a 10–12 hour driving day, plan a later start next morning.",
            "Keep IDs handy; some hill states have checkpoints for tourist vehicles.",
          ],
        },
      ],
    },
    {
      h2: "Innova Crysta vs Innova Hycross",
      blocks: [
        {
          t: "table",
          head: ["", "Innova Crysta", "Innova Hycross"],
          rows: [
            ["Local 8 hrs / 80 km", "₹3,500", "₹3,800"],
            ["Local 10 hrs / 100 km", "₹4,000", "₹4,300"],
            ["Extra km (local)", "₹20", "₹22"],
            ["Engine", "Diesel", "Petrol / hybrid"],
            ["Feels like", "Rugged, steady on hill roads", "Quieter, smoother in the city"],
          ],
        },
        { t: "p", text: "For long hill drives many travellers still prefer the Crysta; for city days and airport runs the Hycross feels more refined. Ask which is available for your date." },
      ],
    },
    {
      h2: "Golden Triangle Tour in an Innova Crysta",
      blocks: [
        { t: "p", text: "The classic Delhi–Agra–Jaipur–Delhi loop is about **750 km**: Delhi to [Agra](/delhi-to-agra-innova-crysta-taxi) about 230 km, Agra to Jaipur about 240 km and [Jaipur](/delhi-to-jaipur-cab) back to Delhi about 280 km. At ₹16 per km that is about **₹12,000** for the kilometres over three days, plus driver allowance, tolls and the Rajasthan state tax. Plan the Agra day around Friday, when the Taj Mahal is closed." },
      ],
    },
    {
      h2: "Who Should Book an Innova Crysta?",
      blocks: [
        {
          t: "ul",
          items: [
            "**Families of five or six** with full-size suitcases, where an [Ertiga](/delhi/ertiga-cab-service) would be cramped.",
            "**Elderly travellers**, who find the higher seats easier than a sedan's.",
            "**Corporate guests** visiting offices in Gurgaon, Noida or Aerocity.",
            "**Long hill routes** such as Manali, McLeod Ganj and Shimla, where ride comfort matters most.",
            "**Wedding guest movement**, alongside a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) for the larger group.",
          ],
        },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Published Crysta fares and itemised quotes.",
            "Drivers who regularly run hill and long-distance routes.",
            "Several Crystas can be arranged for one group with a single coordinator.",
            "Driver details shared before pickup.",
          ],
        },
      ],
    },
    {
      h2: "Book an Innova Crysta",
      blocks: [
        { t: "p", text: "Search your trip above, call us, or send the route, dates and passengers on [WhatsApp](" + WA + ")." },
      ],
    },
  ],
  faqs: [
    { question: "How much is a Golden Triangle tour in an Innova Crysta?", answer: "The loop is about 750 km; at ₹16 per km that is about ₹12,000 for the kilometres, plus driver allowance, tolls and state taxes." },
    { question: "What is the Innova Crysta fare in Delhi?", answer: "₹3,500 for 8 hours / 80 km, ₹4,000 for 10 hours / 100 km, and ₹16 per km for outstation trips." },
    { question: "How many passengers can sit in an Innova Crysta?", answer: "Six passengers plus the driver in the 7-seat layout with captain seats." },
    { question: "How much luggage fits?", answer: "About 4–5 bags with the third row in use." },
    { question: "Is the Crysta good for Manali or Shimla?", answer: "Yes, it is one of the most comfortable choices for long hill drives." },
    { question: "Crysta or Hycross?", answer: "Both are in our Innova range; the Hycross local package is ₹3,800 for 8 hours / 80 km. Ask which is available." },
    { question: "Is the driver allowance extra?", answer: "Yes, on outstation trips the daily allowance is listed in the quote." },
    { question: "Can I book several Crystas for a group?", answer: "Yes, with one coordinator and a consolidated quote." },
    { question: "Can I book a Crysta from the airport to Agra?", answer: "Yes, see our Delhi airport to Agra taxi page or ask for a quote." },
  ],
  related: ["7-seater-innova-crysta-rental", "ertiga-cab-service", "luxury-car-rental", "tempo-traveller-for-corporate-trips"],
  conclusion:
    "The Innova Crysta is the comfort pick for families, corporate guests and long hill routes from Delhi. It costs more than an Ertiga per kilometre, but the space and ride quality show on long days. Use the published fares to estimate your trip and confirm the itemised quote before you travel.",
}

export const luxuryCar: DelhiClusterPage = {
  slug: "luxury-car-rental",
  group: "car",
  keyword: "Luxury Car Rental in Delhi",
  secondary: ["Luxury Car Hire Delhi", "Premium Car Rental Delhi", "Luxury Chauffeur Service Delhi", "Luxury Car Booking Delhi"],
  label: "Luxury Car Rental in Delhi",
  metaTitle: "Luxury Car Rental in Delhi with Chauffeur | Go India Cab",
  metaDescription:
    "Chauffeur-driven luxury car rental in Delhi on request, for weddings, VIP airport pickups and corporate guests. Model, photos and fare confirmed first.",
  h1: "Luxury Car Rental in Delhi",
  intro: [
    "For a wedding entry, a VIP airport pickup or a board-level client visit, the car is part of the occasion. **Go India Cab** arranges **chauffeur-driven luxury cars on request** in Delhi NCR: you tell us the model or class you want, and we confirm availability, photos and a written fare before you pay.",
    "Luxury cars are not part of our published fare list, so every booking is quoted individually.",
  ],
  image: { src: SEDAN_IMG, alt: "White sedan for chauffeur-driven car hire in Delhi" },
  facts: [
    ["Availability", "On request"],
    ["Service", "With chauffeur only"],
    ["Fare", "Written quote"],
    ["Uses", "Weddings, VIP, corporate"],
  ],
  sections: [
    {
      h2: "Quick Answer: How Does Luxury Car Rental Work in Delhi?",
      blocks: [
        { t: "p", text: "Go India Cab arranges **chauffeur-driven luxury cars on request** in Delhi NCR, for weddings, VIP airport pickups and corporate guests. You tell us the date, hours and the model or class you want; we confirm availability and send **photos and a written, itemised fare** before you pay. Luxury fares are not on our published list. For premium comfort at a known price, the Innova Crysta (₹3,500) and Innova Hycross (₹3,800) local packages for 8 hours / 80 km are published." },
      ],
    },
    {
      h2: "Luxury Car Rental Service in Delhi",
      blocks: [
        { t: "p", text: "Luxury car hire works differently from a normal taxi booking. Specific models are limited, they are booked well ahead in wedding season, and the fare depends heavily on the model and the hours. That is why we handle luxury cars as requests: we check what is available for your exact date and send you the details before anything is confirmed." },
        { t: "p", text: "All luxury cars come with a chauffeur. We do not offer self-drive luxury cars." },
      ],
    },
    {
      h2: "Available Luxury Vehicle Categories",
      blocks: [
        {
          t: "table",
          head: ["Category", "Examples you can ask for", "Typical use"],
          rows: [
            ["Executive sedan", "Toyota Camry class", "Corporate guests, airport pickups"],
            ["Luxury sedan", "Mercedes-Benz E-Class, BMW 5 Series class", "Weddings, VIP guests"],
            ["Premium SUV", "Toyota Fortuner class", "Events, hill trips with presence"],
            ["Premium MUV", "Innova Hycross (published fare)", "Families wanting comfort at a known price"],
          ],
          caption: "Examples are what customers commonly request. Availability is confirmed for each booking; we will not promise a model until it is confirmed.",
        },
      ],
    },
    {
      h2: "Premium Chauffeur-Driven Services",
      blocks: [
        {
          t: "ul",
          items: [
            "Chauffeur briefed on the schedule, venue entries and guest names.",
            "Car arrives early for the first pickup.",
            "Dress code for the chauffeur can be discussed for weddings and corporate events.",
            "Waiting time and extra hours are charged as written in the quote.",
          ],
        },
      ],
    },
    {
      h2: "Airport Transfers",
      blocks: [
        { t: "p", text: "A luxury car makes a strong first impression for VIP guests and senior executives arriving at IGI Airport. Share the flight number, terminal and guest name; the chauffeur tracks the arrival. Airport parking and entry fees are added as per actual. For standard transfers, see [airport taxi in Delhi](/airport-taxi-in-delhi)." },
      ],
    },
    {
      h2: "Wedding and Special Event Transportation",
      blocks: [
        { t: "p", text: "Weddings are the most common reason for luxury car hire in Delhi: the bride's or groom's entry, the couple's departure (vidaai), and VIP guest movement between hotels and venues. Decoration on the car must be agreed in advance, and booking early is essential in peak wedding season." },
        { t: "p", text: "For moving many guests, combine one luxury car with a [Maharaja Tempo Traveller](/delhi/maharaja-tempo-traveller-on-rent) or the [wedding Tempo Traveller service](/tempo-traveller-on-rent-for-weddings-in-delhi)." },
      ],
    },
    {
      h2: "Corporate and Business Travel",
      blocks: [
        { t: "p", text: "Companies book executive and luxury sedans for board members, investors and foreign delegations moving between Aerocity, Connaught Place, Gurgaon's business districts and Noida. Share the billing entity and GST details at booking. For larger delegations, see [Tempo Traveller for corporate trips](/delhi/tempo-traveller-for-corporate-trips)." },
      ],
    },
    {
      h2: "Local and Outstation Luxury Car Rental",
      blocks: [
        { t: "p", text: "Local luxury bookings are usually by the hour or as a fixed package for an event. Outstation trips, such as a luxury car to [Agra](/delhi-to-agra-cab-service) or [Jaipur](/delhi-to-jaipur-cab), are quoted per km or per day depending on the car. Tolls, parking, state taxes and the chauffeur's allowance are listed separately." },
      ],
    },
    {
      h2: "Luxury Car Rental Fare",
      blocks: [
        { t: "p", text: "Luxury car fares are **quoted on request**, because they depend on the model, the date and the hours. If you want premium comfort at a published price, the [Innova Crysta](/delhi/innova-crysta-cab-service) is ₹3,500 and the Innova Hycross ₹3,800 for 8 hours / 80 km." },
      ],
    },
    {
      h2: "What to Send When Requesting a Luxury Car",
      blocks: [
        {
          t: "ol",
          items: [
            "Date and exact timings, including expected waiting time.",
            "Pickup and drop addresses, and every stop in between.",
            "The model or class you want, plus an acceptable second choice.",
            "Number of passengers and luggage.",
            "For weddings: decoration plans and the venue's entry instructions.",
            "For corporate bookings: billing name and GST number.",
          ],
        },
        { t: "p", text: "With these details we can check availability quickly and send an accurate quote." },
      ],
    },
    {
      h2: "Luxury Car or Premium MUV?",
      blocks: [
        { t: "p", text: "A luxury sedan is about image and a quiet ride for two or three passengers. If you need to carry five or six people in comfort, a premium MUV like the [Innova Crysta](/delhi/innova-crysta-cab-service) or Innova Hycross often makes more sense, and both have published fares. Many families combine the two: a luxury car for the couple or VIP guests, and Crystas or a [luxury Tempo Traveller](/delhi/luxury-tempo-traveller-on-rent) for everyone else." },
      ],
    },
    {
      h2: "A Typical Wedding Day with a Luxury Car",
      blocks: [
        {
          t: "ol",
          items: [
            "**Getting ready:** the car reaches the bride's or groom's venue ahead of the agreed time, already decorated if that was arranged.",
            "**Photoshoot:** many couples use the car for photos before the ceremony; build that time into the hours booked.",
            "**Entry:** the car brings the couple or groom to the venue entrance at the planned moment.",
            "**Vidaai:** the car waits for the departure, which often runs late; waiting and night charges are agreed in the quote.",
          ],
        },
      ],
    },
    {
      h2: "VIP Airport Pickup Checklist",
      blocks: [
        {
          t: "ul",
          items: [
            "Guest name for the placard, flight number and terminal.",
            "Number of guests and bags; a luxury sedan takes two or three guests with normal luggage.",
            "Destination hotel or office, and any stop on the way.",
            "A contact number for the guest's assistant or host.",
          ],
        },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "No model promised until it is confirmed for your date.",
            "Photos and a written, itemised fare before you pay.",
            "One coordinator for weddings and events with several vehicles.",
            "Published premium alternatives if your preferred model is not available.",
          ],
        },
      ],
    },
    {
      h2: "Request a Luxury Car",
      blocks: [
        { t: "p", text: "Send the date, timings, pickup and drop points, and the model or class you want by call or [WhatsApp](" + WA + "). We reply with availability, photos and the fare." },
      ],
    },
  ],
  faqs: [
    { question: "Can a luxury car pick up a guest from IGI Airport?", answer: "Yes, on request. Share the flight number, terminal and guest name; airport parking and entry fees are added as per actual." },
    { question: "Do you offer luxury car rental in Delhi?", answer: "Yes, on request. We confirm the model, photos and fare in writing for your date before you book." },
    { question: "Which luxury cars can I request?", answer: "Customers commonly ask for executive sedans like the Camry, luxury sedans like the Mercedes-Benz E-Class or BMW 5 Series, and premium SUVs like the Fortuner. Availability is confirmed per booking." },
    { question: "What does a luxury car cost per day?", answer: "It is quoted on request, based on the model, date and hours." },
    { question: "Is a chauffeur included?", answer: "Yes, all luxury cars are chauffeur-driven; self-drive is not offered." },
    { question: "Can the car be decorated for a wedding?", answer: "Decoration has to be agreed before the booking is confirmed." },
    { question: "How early should I book for a wedding?", answer: "As early as possible, especially in peak wedding season." },
    { question: "Can I get a GST invoice?", answer: "Yes, share the billing name and GST number when booking." },
    { question: "What if my preferred model is unavailable?", answer: "We tell you before confirming and suggest the closest available option or a published alternative such as the Innova Crysta." },
  ],
  related: ["innova-crysta-cab-service", "maharaja-tempo-traveller-on-rent", "xuv-car-rental", "sedan-car-rental"],
  conclusion:
    "Luxury car hire in Delhi is about getting the right car for the occasion, confirmed in advance. Tell us the date and model you want, check the photos and itemised fare, and book early for wedding season.",
}

export const crysta7: DelhiClusterPage = {
  slug: "7-seater-innova-crysta-rental",
  group: "car",
  keyword: "7 Seater Innova Crysta Rental in Delhi",
  secondary: ["7 Seater Innova Crysta on Rent", "7 Seater Innova Crysta Taxi Delhi", "Innova Crysta for Family Travel", "7 Passenger Crysta Rental Delhi"],
  label: "7 Seater Innova Crysta Rental in Delhi",
  metaTitle: "7 Seater Innova Crysta Rental in Delhi | Go India Cab",
  metaDescription:
    "7 seater Innova Crysta rental in Delhi: six passengers with captain seats, luggage guide, ₹3,500 local package and ₹16/km outstation fare.",
  h1: "7 Seater Innova Crysta Rental in Delhi",
  intro: [
    "\"7 seater\" is the most common way people search for an Innova Crysta, but it is also the most misunderstood. This page explains exactly what the **7-seat Innova Crysta** layout is, how many passengers and bags it really carries, and what it costs to rent one with a driver in Delhi.",
    "**Go India Cab** rents Innova Crystas at **₹3,500 for 8 hours / 80 km** locally and **₹16 per km** outstation.",
  ],
  image: { src: DELHI_IMG, alt: "Go India Cab vehicles for family travel in Delhi with Delhi landmarks" },
  facts: [
    ["Layout", "2 + 2 captain + 3"],
    ["Passengers", "6 plus driver"],
    ["Local", "₹3,500 (8 hrs/80 km)"],
    ["Outstation", "₹16/km"],
  ],
  sections: [
    {
      h2: "Quick Answer: How Many People Fit in a 7 Seater Innova Crysta?",
      blocks: [
        { t: "p", text: "A 7 seater Innova Crysta carries **six passengers plus the driver**: one in front, two in the middle-row captain seats and three on the rear bench. Rental in Delhi is **₹3,500 for 8 hours / 80 km** locally and **₹16 per km** outstation, plus driver allowance, tolls and taxes. With all six seats used, the boot takes about four to five soft or medium bags." },
      ],
    },
    {
      h2: "7 Seater Innova Crysta Rental in Delhi",
      blocks: [
        { t: "p", text: "Toyota sells the Innova Crysta in two layouts: a **7-seater** with two captain seats in the middle row and an **8-seater** with a bench in the middle. In both, the seat count **includes the driver**. A 7-seater Crysta therefore carries **six passengers**. If you are seven passengers, tell us when booking; you will need a different layout or a bigger vehicle." },
      ],
    },
    {
      h2: "Seven-Passenger Seating Configuration",
      blocks: [
        {
          t: "table",
          head: ["Row", "Seats", "Who sits there"],
          rows: [
            ["Front", "Driver + 1", "One passenger next to the driver"],
            ["Middle", "2 captain seats", "Two passengers, individual armrests, aisle between"],
            ["Rear", "3-seat bench", "Three passengers, best for children or shorter adults on long trips"],
          ],
          caption: "Total 7 seats including the driver = 6 passengers.",
        },
        { t: "p", text: "For seven or more passengers, compare a [9 seater Tempo Traveller](/9-seater-tempo-traveller-in-delhi) or two cars." },
      ],
    },
    {
      h2: "Interior Comfort and Luggage Space",
      blocks: [
        { t: "p", text: "The aisle between the captain seats is the 7-seater's biggest advantage: rear passengers can get in without folding a seat, and the middle-row passengers each have their own space. With the third row in use, the boot takes about four to five soft or medium bags. With full-size suitcases for six people, plan for a roof carrier or keep one third-row seat for bags." },
      ],
    },
    {
      h2: "Family and Group Travel",
      blocks: [
        { t: "p", text: "A family of six is the ideal load: grandparents in the captain seats, parents in front and behind, children in the third row. It is the car we recommend most for six-person pilgrimages to [Haridwar](/delhi-to-haridwar-cab-service), [Vrindavan](/delhi-to-vrindavan-cab-service) or [Ayodhya](/delhi-to-ayodhya-cab-service), and for summer trips to [Shimla](/delhi-to-shimla-cab-service) or [Manali](/delhi-to-manali-cab-service)." },
      ],
    },
    {
      h2: "Local Delhi Rental Service",
      blocks: [
        carLocalTable(["Innova Crysta"]),
        { t: "p", text: "A local Crysta suits a family wedding day with several venues, a day of hospital visits with relatives, or guest pickups across Delhi NCR." },
      ],
    },
    {
      h2: "Airport Pickup and Drop",
      blocks: [
        { t: "p", text: "For six people arriving together at IGI Airport, a 7-seater Crysta is usually enough if luggage is moderate. With six large suitcases, book a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) or a second car for luggage. Airport parking and entry fees are added as per actual." },
      ],
    },
    {
      h2: "Outstation Travel and Popular Routes",
      blocks: [
        {
          t: "table",
          head: ["Route", "Approx. km one way", "Per person, 6 sharing (round trip, km only)"],
          rows: [
            ["[Agra](/delhi-to-agra-innova-crysta-taxi)", "230", est(460 / 6, CAR_OUT.crysta)],
            ["[Jaipur](/delhi-to-jaipur-cab)", "280", est(560 / 6, CAR_OUT.crysta)],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "220", est(440 / 6, CAR_OUT.crysta)],
            ["[Shimla](/delhi-to-shimla-cab-service)", "350", est(700 / 6, CAR_OUT.crysta)],
          ],
          caption: "At ₹16/km, rounded. Driver allowance, tolls, parking and taxes extra.",
        },
      ],
    },
    {
      h2: "7 Seater Innova Crysta Fare",
      blocks: [
        {
          t: "ul",
          items: [
            "**Local 8 hrs / 80 km:** ₹3,500.",
            "**Local 10 hrs / 100 km:** ₹4,000.",
            "**Extra km (local):** ₹20 per km.",
            "**Outstation:** ₹16 per km plus driver allowance, tolls, parking and taxes.",
          ],
        },
        { t: "p", text: "For general Crysta information, see [Innova Crysta cab service in Delhi](/delhi/innova-crysta-cab-service)." },
      ],
    },
    {
      h2: "7 Seater Crysta vs Other Six-Passenger Options",
      blocks: [
        {
          t: "table",
          head: ["Vehicle", "Passengers", "Luggage with all seats used", "Outstation fare"],
          rows: [
            ["Innova Crysta (7 seater)", "6", "4–5 bags", "₹16/km"],
            ["[Ertiga](/delhi/ertiga-cab-service)", "6", "Soft bags only", "₹14/km"],
            ["[Kia Carens](/delhi/kia-carens-cab-service)", "6", "Soft bags only", "₹14/km"],
            ["[9 seater Tempo Traveller](/9-seater-tempo-traveller-in-delhi)", "9", "About 8 bags", "₹24/km"],
          ],
        },
        { t: "p", text: "The Crysta costs a little more than the Ertiga or Carens, but it is the only six-passenger car here that still carries real luggage with every seat in use." },
      ],
    },
    {
      h2: "Common Mistakes When Booking a 7 Seater",
      blocks: [
        {
          t: "ul",
          items: [
            "Counting the driver as a passenger seat: a 7 seater takes six passengers.",
            "Forgetting luggage: six people with six large suitcases will not fit.",
            "Putting tall adults in the third row for a ten-hour drive.",
            "Booking at the last minute in summer holidays, when Crystas are in high demand.",
          ],
        },
      ],
    },
    {
      h2: "Seven Passengers? Your Options",
      blocks: [
        {
          t: "table",
          head: ["Option", "Passengers", "Outstation cost"],
          rows: [
            ["Innova Crysta 8 seater layout (on request)", "7", "Ask for availability"],
            ["[9 seater Tempo Traveller](/9-seater-tempo-traveller-in-delhi)", "Up to 9", "₹24/km"],
            ["Sedan + Ertiga (two cars)", "4 + 6", "₹11 + ₹14 = ₹25/km"],
            ["Two Innova Crystas", "Up to 12", "₹32/km"],
          ],
        },
        { t: "p", text: "For seven people with luggage, the 9 seater Tempo Traveller is usually the cheapest and keeps everyone together. Two cars give more flexibility if the group splits up at the destination." },
      ],
    },
    {
      h2: "Luggage Planning for Six Passengers",
      blocks: [
        {
          t: "ul",
          items: [
            "Pack soft bags rather than hard suitcases; they fit around the rear bench.",
            "Keep one carry bag per person inside the cabin for water, snacks and medicines.",
            "Ask whether a roof carrier is available if you have six large suitcases.",
            "On hill trips, keep warm clothes in an easy-to-reach bag.",
          ],
        },
      ],
    },
    {
      h2: "Elders and Children in a 7 Seater Crysta",
      blocks: [
        { t: "p", text: "The middle-row captain seats are the best place for grandparents: they are higher than a sedan's seats, have their own armrests and need no climbing over other passengers. Children and teenagers fit well on the rear bench. If you are bringing your own child seat, tell us in advance so we plan who sits where. On long trips, plan a stop every two to three hours so elders can stretch." },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Honest seat count: six passengers in a 7-seater.",
            "Luggage plan checked before we confirm.",
            "Published fares and itemised quotes.",
            "Driver details shared before pickup.",
          ],
        },
      ],
    },
    {
      h2: "Book a 7 Seater Innova Crysta",
      blocks: [
        { t: "p", text: "Call us or send the number of passengers, bags, dates and route on [WhatsApp](" + WA + ")." },
      ],
    },
  ],
  faqs: [
    { question: "Is a 9 seater Tempo Traveller cheaper than a Crysta for seven people?", answer: "Per km, a 9 seater is ₹24 and a Crysta ₹16, but a Crysta carries only six passengers. For seven, the Tempo Traveller is usually cheaper than two cars." },
    { question: "How many passengers fit in a 7 seater Innova Crysta?", answer: "Six passengers. The seven seats include the driver's seat." },
    { question: "What is the 7 seater Innova Crysta fare in Delhi?", answer: "₹3,500 for 8 hours / 80 km locally and ₹16 per km outstation, plus allowance, tolls and taxes." },
    { question: "What is the difference between the 7 and 8 seater Crysta?", answer: "The 7-seater has two captain seats in the middle row; the 8-seater has a bench there. Both counts include the driver." },
    { question: "We are seven people. What should we book?", answer: "Tell us when booking. A 9 seater Tempo Traveller or two cars is usually the better choice." },
    { question: "How much luggage fits with six passengers?", answer: "About four to five soft or medium bags; full-size suitcases for six need a roof carrier or a bigger vehicle." },
    { question: "Is the third row comfortable for adults?", answer: "For short trips yes; on long drives it is best for children or shorter adults." },
    { question: "Can elderly passengers sit in the captain seats?", answer: "Yes, the middle-row captain seats are the easiest to get in and out of." },
    { question: "Is the 7 seater Crysta good for Manali?", answer: "Yes, it is one of the most comfortable cars for long hill drives." },
  ],
  related: ["innova-crysta-cab-service", "ertiga-cab-service", "kia-carens-cab-service", "luxury-tempo-traveller-on-rent"],
  conclusion:
    "A 7 seater Innova Crysta carries six passengers in comfort, with captain seats in the middle row. If you are seven people or have six full-size suitcases, choose a bigger vehicle; otherwise it is the most comfortable family car for long trips from Delhi.",
}

export const carPages = [sedanRental, dzireCab, xuvRental, ertigaCab, carensCab, crystaCab, luxuryCar, crysta7]
