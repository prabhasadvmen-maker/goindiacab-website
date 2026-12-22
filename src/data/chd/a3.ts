import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER } from "./helpers"

export const OUTSTATION = mk({
  slug: "outstation-cab-from-chandigarh",
  name: "Chandigarh outstation cabs",
  h1: "Outstation Cabs from Chandigarh to the Hills, Punjab and Delhi",
  tagline: "Hills, Punjab, Haryana and Delhi",
  metaTitle: "Outstation Cab from Chandigarh: Rates & Routes",
  metaDescription: "Book an outstation cab from Chandigarh to Shimla, Manali, Delhi, Amritsar and more. Compare distances, car types and per-km rates, and get a written fare first.",
  keywords: ["outstation cab from chandigarh", "outstation taxi chandigarh", "chandigarh outstation cab booking", "chandigarh to shimla manali taxi", "outstation car rental chandigarh"],
  intro: "Chandigarh is one of the best starting points for a road trip in northern India. Within a day's drive lie the pine slopes of Kasauli and Shimla, the apple valleys of Kullu and Manali, the Golden Temple at Amritsar, the ghats of Haridwar and the capital at Delhi. An outstation cab turns each of those into a planned journey: one car, one driver, one written fare. This page is the overview of how outstation booking from Chandigarh works, the distances that matter, and how to choose between the many route options before you open a route-specific page.",
  quick: { q: "How do I book an outstation cab from Chandigarh?", a: "Enter Chandigarh as the pickup and your destination as the drop, choose **one-way** or **round trip**, pick a car and read the **fare lines**. Hill routes, such as Shimla and Manali, are best on an Innova Crysta or an Ertiga. For plains routes, a sedan is enough." },
  cover: COVER.chd,
  mapFrom: "Chandigarh",
  mapTo: "Shimla",
  mapTitle: "Chandigarh to Shimla Route Map",
  ctaLabel: "Book an Outstation Cab",
  serviceName: "Outstation cab service from Chandigarh",
  crumb: "Outstation cab from Chandigarh",
  vehiclesTitle: "Cars for Outstation Trips from Chandigarh",
  faqTitle: "Outstation cab from Chandigarh: frequently asked questions",
  offers: ["One-way outstation cab", "Round-trip outstation cab", "Hill station taxi", "Multi-day taxi tour"],
  photos: { 3: CP.seatsCream, 7: CP.vanSunset },
  links: ["chandigarh-to-shimla-cab-service", "chandigarh-to-manali-cab-service", "chandigarh-to-delhi-cab-service", "one-way-taxi-service-in-chandigarh", "round-trip-taxi-from-chandigarh", "chandigarh-to-himachal-taxi-tour"],
  sections: [
    { heading: "What outstation means when you start from Chandigarh", blocks: [
      p("An outstation cab is a taxi booked for travel outside the local area, usually for a destination more than about 40 to 50 km away. From Chandigarh that definition covers almost every interesting destination, because the city sits in a corner where three states meet. A trip east and north enters Himachal Pradesh, a trip west enters Punjab, and a trip south goes through Haryana to Delhi."),
      p("There are two ways to book. A **one-way drop** takes you from Chandigarh to the destination and ends there. A **round trip** keeps the car with you and brings you back. A third option, the **multi-city tour**, links several places in one booking. Each has its own fare logic, which we explain below."),
    ]},
    { heading: "Outstation distances from Chandigarh at a glance", blocks: [
      p("The table gives the main destinations with approximate road distances and drive times. Hill routes are slower than their distance suggests, and weather can change the time on any day."),
      table(["Destination", "Approximate distance", "Usual drive time", "Road type"], [
        ["Kasauli", "about 60 km", "1 hour 30 minutes to 2 hours", "Hill road"],
        ["Shimla", "about 115 km", "3 hours 30 minutes to 4 hours 30 minutes", "Highway then hill road"],
        ["Anandpur Sahib", "about 80 km", "2 hours", "Plains highway"],
        ["Amritsar", "about 230 km", "4 to 5 hours", "Plains highway"],
        ["Dehradun", "about 170 km", "4 to 5 hours", "Plains and foothill road"],
        ["Haridwar", "about 210 km", "4 hours 30 minutes to 5 hours 30 minutes", "Plains highway"],
        ["Delhi", "about 250 km", "4 hours 30 minutes to 5 hours 30 minutes", "Divided highway"],
        ["Dharamshala", "about 240 km", "5 to 6 hours", "Highway then hill road"],
        ["Manali", "about 310 km", "8 to 9 hours", "Hill highway"],
      ], "Approximate figures; the exact route and the weather decide the final time."),
      p("Each of these has a dedicated page with more detail, linked from the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page."),
    ]},
    { heading: "Hill routes or plains routes: how they differ", blocks: [
      h3("Hill routes"),
      p("Shimla, Kasauli, Manali, Dharamshala and Dalhousie all involve mountain driving. The speed is lower, the curves are tight and the fuel and time per kilometer are higher. A driver who knows the road, rests at the right points and handles the descents carefully matters more than the make of the car. Weather in the monsoon and snow in winter can slow or close sections."),
      h3("Plains routes"),
      p("Amritsar, Delhi, Haridwar and Dehradun's approach roads are on divided highways. The drive is easier, though fog in December and January can reduce visibility sharply. A sedan is usually enough, and the main concern is toll plazas and the traffic near big cities."),
      p("Most travelers combine both. For example, Chandigarh to Shimla to Manali to Chandigarh is a classic hill circuit, and Chandigarh to Amritsar to Chandigarh is a pilgrim circuit. We price each leg on the distance, and the quote shows the total."),
    ]},
    { heading: "One-way, round trip or multi-day tour: choosing the right booking", blocks: [
      table(["Booking", "Best for", "Things to keep in mind"], [
        ["One-way drop", "Moving to a destination and staying there or returning by another mode", "Priced for the trip to the destination; availability varies by route and date"],
        ["Round trip", "A weekend or holiday with the same car throughout", "Priced on the full distance driven, including local running"],
        ["Multi-day tour", "A circuit with several stops", "Priced on the total distance with a daily driver allowance"],
      ], "The final quote shows each item on its own line."),
      p("To read more, see our pages on [one-way taxi service in Chandigarh](/one-way-taxi-service-in-chandigarh) and [round-trip taxi from Chandigarh](/round-trip-taxi-from-chandigarh). If you want the same car for several days, our [Himachal taxi tour](/chandigarh-to-himachal-taxi-tour) page shows sample plans."),
    ]},
    { heading: "Indicative fares for a round trip on the main routes", blocks: [
      p("The figures below are calculated on the published per-kilometer rates for a round trip: twice the route distance at ₹11 for a sedan, ₹14 for an Ertiga or Carens and ₹16 for an Innova Crysta. They show the base distance charge only. Driver allowance, tolls, parking and state taxes are listed separately, and hill routes may be quoted differently."),
      table(["Round trip from Chandigarh", "Sedan", "Ertiga or Carens", "Innova Crysta"], [
        ["Kasauli (about 60 km each way)", "₹1,320", "₹1,680", "₹1,920"],
        ["Shimla (about 115 km each way)", "₹2,530", "₹3,220", "₹3,680"],
        ["Amritsar (about 230 km each way)", "₹5,060", "₹6,440", "₹7,360"],
        ["Delhi (about 250 km each way)", "₹5,500", "₹7,000", "₹8,000"],
        ["Manali (about 310 km each way)", "₹6,820", "₹8,680", "₹9,920"],
      ], "Indicative base distance charge only; the quote you receive for your date is the amount that applies."),
      p("The Delhi figures match the published Chandigarh to Delhi round-trip fares. The others follow the same method."),
    ]},
    { heading: "Choosing a car for an outstation trip", blocks: [
      table(["Car", "Suits", "Why"], [
        ["Sedan", "1 to 3 people on plains routes", "Economical and comfortable on the highway"],
        ["Ertiga or Carens", "A family of up to 6", "Space for luggage on a multi-day trip"],
        ["Innova Crysta", "Hill routes and elders", "A steady ride, higher seats and good legroom"],
        ["Tempo Traveller", "Groups of 9 to 12", "One vehicle for the group; pushback seats for long drives"],
      ], "We confirm the exact car when your booking is accepted."),
      p("For vehicle details, see our pages on the [Innova Crysta on rent in Chandigarh](/innova-crysta-on-rent-in-chandigarh) and the [Ertiga on rent in Chandigarh](/ertiga-on-rent-in-chandigarh)."),
    ]},
    { heading: "Seasons and road conditions", blocks: [
      table(["Months", "What to expect", "Planning tip"], [
        ["February to April", "Pleasant weather, flowers in the hills", "A good time for Shimla and Kasauli"],
        ["May to June", "Hot plains, peak hill season", "Book early for Manali and Dharamshala"],
        ["July to September", "Monsoon", "Landslides can slow hill roads; keep a spare day"],
        ["October to January", "Clear skies, cold nights", "Fog on the plains; snow in the high hills"],
      ], "General patterns; weather and road status change daily."),
      p("The highest risk to your plan is not distance but weather. In the monsoon, sections of the hill highways can close. In winter, snow can stop traffic at higher altitudes. Always allow a spare day for hill itineraries, and check the road status with your driver before each leg."),
    ]},
    { heading: "State borders, taxes and permits", blocks: [
      p("A trip from Chandigarh often crosses a state border within an hour. Himachal Pradesh, Punjab, Haryana, Uttarakhand and Delhi each have their own rules for commercial vehicles, and entry charges can apply. Our quote lists state taxes on a separate line where they apply to your route, so you see them before you pay."),
      p("In some tourist areas, such as parts of Manali and Dalhousie, local taxi unions require visitors to use a local vehicle for point-to-point sightseeing. Your driver will take you to the allowed point, and we explain the arrangement for your dates when you book."),
    ]},
    { heading: "Planning tips for a long drive", blocks: [
      ol(
        "Decide your stops in advance, and tell us the number of days.",
        "Start early. Hill drives are more comfortable in daylight.",
        "Carry warm clothes for the hills, even in summer.",
        "Keep cash for tolls, parking and small purchases.",
        "Share the driver's details with someone at home.",
        "Tell the driver about any health needs, such as motion sickness."
      ),
    ]},
    { heading: "What the fare shows", blocks: [
      ol(
        "**Distance charge** on the kilometers driven.",
        "**Driver allowance** for each night on the road.",
        "**Tolls** at current rates; this page prints no amount.",
        "**Parking** at hill towns and tourist spots.",
        "**State taxes** where a border is crossed.",
        "**Night charge** for very late driving.",
        "**GST** as applicable."
      ),
      p("A quote that lists these separately lets you compare us with any other provider on equal terms."),
    ]},
    { heading: "How to book your outstation cab", blocks: [
      ol(
        "Enter Chandigarh and your destination in the search box.",
        "Choose one-way, round trip or a multi-city plan.",
        "Pick a car and read the fare lines.",
        "Pay the advance to confirm.",
        "Receive the driver's details before the trip."
      ),
    ]},
  ],
  faqs: [
    { question: "How do I book an outstation cab from Chandigarh?", answer: "Enter Chandigarh and your destination in the search box, choose one-way or round trip, pick a car and pay the advance. You can also message us on WhatsApp for a quote." },
    { question: "Which outstation routes are popular from Chandigarh?", answer: "The most booked routes are Shimla, Manali, Kasauli, Delhi, Amritsar, Dharamshala, Haridwar and Dehradun. Each has its own page with distance, time and tips." },
    { question: "What is the per-km rate for an outstation cab?", answer: "Our published outstation rates are ₹11 per km for a sedan, ₹14 for an Ertiga or Carens and ₹16 for an Innova Crysta. Your final quote depends on the route, the date and the car." },
    { question: "Is a one-way outstation cab available from Chandigarh?", answer: "Yes, on many routes. The fare and availability depend on the destination and date, so enter your route in the search box to see the quote before you pay." },
    { question: "How long does it take to drive from Chandigarh to Manali?", answer: "Manali is about 310 km away, and the drive takes eight to nine hours on a clear day. Monsoon rain or snow can add time, so an early start is best." },
    { question: "Which car is best for hill trips from Chandigarh?", answer: "An Innova Crysta gives a steady ride and good legroom on hill roads. An Ertiga also works for families. A sedan is fine for plains routes and for short hill trips with light luggage." },
    { question: "Are tolls and state taxes included?", answer: "They appear as separate lines in the fare breakup at current rates, so you see them before you pay. State taxes are added where your route crosses a border." },
    { question: "Can I plan a multi-day tour from Chandigarh?", answer: "Yes. Tell us the places, the number of days and your pace, and we will price the whole plan. The same car and driver stay with you throughout." },
    { question: "Can I take a cab from Chandigarh to Delhi airport?", answer: "Yes. Delhi is about 250 km away and takes four and a half to five and a half hours. Add your flight time, and we will suggest a pickup time with a safe margin." },
    { question: "Is it safe to drive in the hills in the monsoon?", answer: "Take extra care. Landslides can slow or close roads, so keep a spare day in your plan and check the road status before each leg. Your driver will advise on the day." },
  ],
})
