import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER, roundTripFares } from "./helpers"

export const TO_MANALI = mk({
  slug: "chandigarh-to-manali-cab-service",
  name: "Chandigarh to Manali cab",
  h1: "Chandigarh to Manali by Cab: The Long Valley Drive, Planned Well",
  tagline: "The Long Valley Road, Done Comfortably",
  metaTitle: "Chandigarh to Manali Cab: Route, Time & Fares",
  metaDescription: "Book a Chandigarh to Manali cab for a one-way drop or round trip. See distance, drive time, Kullu and Mandi stops, the best car and indicative fares by vehicle.",
  keywords: ["chandigarh to manali cab service", "chandigarh to manali taxi", "chandigarh to manali taxi fare", "chandigarh to manali one way cab", "chandigarh to manali distance"],
  intro: "Manali is the long drive from Chandigarh, and the one most worth planning. About 310 km of highway follow the Sutlej, the Beas and the Kullu Valley, through tunnels, gorges and orchards, and the journey takes the better part of a day. Because the road is long and mountainous, small decisions matter: which car, what time to leave, where to stop and how many nights to stay. This page walks through the route, the real driving time, the stops that are worth making and the costs you should expect before you book.",
  quick: { q: "How long is the drive from Chandigarh to Manali?", a: "Manali is about **310 km** from Chandigarh, and the drive takes **8 to 9 hours** on a clear day, with a few stops. Monsoon rain or snow can add hours. An **Innova Crysta** or **Ertiga** is the best choice for this hill highway." },
  cover: COVER.innova,
  mapFrom: "Chandigarh",
  mapTo: "Manali",
  mapTitle: "Chandigarh to Manali Route Map",
  ctaLabel: "Get Chandigarh to Manali Fare",
  serviceName: "Chandigarh to Manali cab service",
  crumb: "Chandigarh to Manali cab service",
  vehiclesTitle: "Cars for Chandigarh to Manali",
  faqTitle: "Chandigarh to Manali cab: frequently asked questions",
  offers: ["One-way drop to Manali", "Round trip to Manali", "Manali sightseeing taxi", "Chandigarh to Kullu Manali taxi"],
  photos: { 3: CP.seatsTan, 7: CP.tempoLed },
  links: ["chandigarh-to-shimla-cab-service", "chandigarh-to-shimla-manali-tour-package", "chandigarh-to-himachal-taxi-tour", "innova-crysta-on-rent-in-chandigarh", "tempo-traveller-on-rent-in-chandigarh", "round-trip-taxi-from-chandigarh"],
  sections: [
    { heading: "The route from Chandigarh to Manali", blocks: [
      p("The road leaves Chandigarh through Kharar and Kiratpur, follows the Sutlej towards Bilaspur, and climbs to Sundernagar and Mandi. From Mandi the highway enters the Beas valley, passes the Pandoh dam and runs through the Kullu valley to Manali. A long section of the road has been widened and tunnelled in recent years, which has shortened the journey compared with the older drives."),
      table(["Stretch", "Approximate distance from Chandigarh", "What to know"], [
        ["Kharar and Kiratpur", "about 40 to 80 km", "The plains give way to foothills"],
        ["Bilaspur", "about 115 km", "A reservoir town on the Sutlej"],
        ["Sundernagar", "about 145 km", "A common tea stop"],
        ["Mandi", "about 175 km", "The market town where the Beas road begins"],
        ["Pandoh", "about 190 km", "A dam and a viewpoint"],
        ["Kullu", "about 255 km", "The valley town; the Dussehra ground is here"],
        ["Manali", "about 310 km", "The Mall, Old Manali and the Solang road"],
      ], "Approximate distances; the exact route varies with road works."),
    ]},
    { heading: "Chandigarh to Manali taxi fare: indicative figures", blocks: [
      p("Fares depend on the car, the dates, the number of nights and the route. The table shows the indicative base distance charge for a round trip, calculated as twice the route distance at the published per-kilometer rate. Driver allowance, tolls, parking and state taxes are listed separately, and a long hill route is often quoted differently from the plains."),
      roundTripFares(310),
      p("For a multi-day trip, a daily kilometer minimum or a hill-route allowance can apply. Your written quote shows these before you pay."),
    ]},
    { heading: "A realistic timeline for the drive", blocks: [
      table(["Time", "Where you might be"], [
        ["6:00 AM", "Leave Chandigarh"],
        ["9:00 AM", "Breakfast near Bilaspur or Sundernagar"],
        ["11:30 AM", "Mandi, the halfway market town"],
        ["1:00 PM", "Lunch near Pandoh or Aut"],
        ["3:00 PM", "Entering the Kullu valley"],
        ["4:30 PM", "Arrival in Manali"],
      ], "A typical day with two meal stops and no major delays."),
      p("Leaving at six in the morning lets you arrive before dark and gives you a buffer for a slow stretch. A start after nine usually means reaching Manali in the evening or at night, which is more tiring on the final hill section."),
    ]},
    { heading: "Which car for a Manali journey", blocks: [
      table(["Car", "Suits", "Why"], [
        ["Sedan", "A couple on a budget, light luggage", "Workable on the highway; low seats feel the bends"],
        ["Ertiga or Carens", "A family of up to 6", "Room for winter clothing and bags"],
        ["Innova Crysta", "Elders, children, a long stay", "A steady ride, high seats and good legroom"],
        ["Tempo Traveller", "Groups of 9 to 12", "Pushback seats help on a nine-hour drive"],
      ], "We confirm the exact car when your booking is accepted."),
      p("Because this is among the longest hill drives from Chandigarh, comfort is important. For a trip of five days or more, choose a car with space for luggage and a driver who knows the Kullu valley. See our [Tempo Traveller on rent in Chandigarh](/tempo-traveller-on-rent-in-chandigarh) page for group options."),
    ]},
    { heading: "What to see in and around Manali", blocks: [
      table(["Place", "Distance from Manali", "Good for"], [
        ["Hadimba Temple and the Mall", "in town", "A cedar forest temple and an evening walk"],
        ["Old Manali", "about 3 km", "Cafes and riverside lanes"],
        ["Solang Valley", "about 14 km", "Snow and adventure activities in season"],
        ["Atal Tunnel and Sissu", "about 25 to 30 km", "The tunnel and the Lahaul side of the mountains"],
        ["Naggar", "about 21 km", "A castle, an art gallery and a quiet village"],
        ["Kullu and Bijli Mahadev", "about 40 km", "Temples, valley views and river rafting areas"],
      ], "Approximate distances; access and conditions vary by season."),
      p("Check current permit rules before planning any high-pass trip, such as Rohtang. Access is regulated, the rules change, and local taxi unions often require visitors to use local vehicles for some stretches. We explain the arrangement for your dates when you book."),
    ]},
    { heading: "Local taxi rules in Manali", blocks: [
      p("In Manali, as in several hill towns, local taxi unions limit how outside vehicles can be used for sightseeing. Your Chandigarh driver brings you to Manali and stays with you for the stay, but for certain tourist points a local vehicle may be required. This is a local rule and not a charge added by us."),
      p("Tell us in advance if you plan to visit Solang, Sissu or a pass area, and we will explain what to expect and what the local fare is likely to be. A clear plan avoids surprises on the day."),
    ]},
    { heading: "Seasons: when to go and what to expect", blocks: [
      table(["Months", "What to expect", "Cab planning"], [
        ["March to June", "Pleasant weather, full hotels", "Book early; traffic is heavy on weekends"],
        ["July to September", "Monsoon, landslides, green slopes", "Delays are common; keep a spare day"],
        ["October to November", "Clear skies and apple harvest", "A quieter time with good views"],
        ["December to February", "Snow in Solang and the high roads", "Roads may close; chains and a skilled driver matter"],
      ], "General patterns; weather changes daily."),
      p("If your plan has a fixed return flight, keep a margin of one or two days in the monsoon and winter. A closed road is not a reason to take risks."),
    ]},
    { heading: "How many days to plan", blocks: [
      p("Because the drive is long, a Manali trip of fewer than four days feels rushed. Two travel days are unavoidable, so a plan with three nights in Manali gives you two real days of sightseeing. Five or six days let you add Kullu, Naggar and Sissu at an easier pace."),
      ol(
        "**Day 1:** Chandigarh to Manali, with lunch near Mandi or Pandoh.",
        "**Day 2:** Manali local sights, Hadimba Temple, Old Manali and the Mall.",
        "**Day 3:** Solang Valley or the Atal Tunnel side, depending on the season.",
        "**Day 4:** Naggar and Kullu, with a stop for rafting if the season allows.",
        "**Day 5:** Manali to Chandigarh, leaving early."
      ),
      p("For a combined plan with Shimla, see our [Chandigarh Shimla Manali tour package](/chandigarh-to-shimla-manali-tour-package) page."),
    ]},
    { heading: "Safety on a long mountain drive", blocks: [
      ol(
        "Start early and avoid driving after dark on the hill sections.",
        "Take a break every two hours, at a place with a wide shoulder.",
        "Carry warm clothes, water, snacks and motion-sickness tablets.",
        "Do not push your driver to make up time; delays are normal.",
        "Check road and weather updates before each leg.",
        "Share the driver's details with someone at home."
      ),
    ]},
    { heading: "What the fare shows", blocks: [
      ol(
        "**Distance charge** on the kilometers driven.",
        "**Driver allowance** for each night in the hills.",
        "**Tolls** at current rates; this page prints no amount.",
        "**Parking** in Manali and at tourist spots.",
        "**State taxes** for Himachal Pradesh, where they apply.",
        "**Night charge** for very late driving.",
        "**GST** as applicable."
      ),
    ]},
    { heading: "How to book your Chandigarh to Manali cab", blocks: [
      ol(
        "Enter Chandigarh and Manali in the search box.",
        "Choose One Way or Round Trip, set the dates and pick a car.",
        "Read the fare lines and pay the advance.",
        "Share the number of people, the bags and your plan for the days.",
        "Receive the driver's name, phone number and car plate before you travel."
      ),
      p("Visit the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page for the full range of services."),
    ]},
  ],
  faqs: [
    { question: "How far is Manali from Chandigarh?", answer: "About 310 km by road. The drive takes eight to nine hours on a clear day, and longer in the monsoon or after snow." },
    { question: "What is the taxi fare from Chandigarh to Manali?", answer: "The fare depends on the car, the dates and the number of nights. The indicative base distance charge is shown on this page, and the exact quote appears in the search box before you pay." },
    { question: "Which car is best for Chandigarh to Manali?", answer: "An Innova Crysta gives a steady ride and good legroom on the long hill road. An Ertiga suits a family of five or six. A sedan works for a couple with light luggage." },
    { question: "Can I do Chandigarh to Manali in one day?", answer: "You can reach Manali in a day if you leave early, but a same-day return is not advisable. Plan at least three nights for a comfortable trip." },
    { question: "Is the road to Manali safe in the monsoon?", answer: "Landslides can slow or close sections of the highway. Keep a spare day in your plan, check the road status before each leg and avoid night driving." },
    { question: "Can I visit Rohtang or Solang with my own taxi?", answer: "Local taxi unions and permit rules affect some stretches. We explain how this works for your dates when you book, so that there are no surprises." },
    { question: "Are tolls and state taxes included?", answer: "They are shown as separate lines at current rates, so you see each item before you pay. State taxes appear where they apply." },
    { question: "How many days do I need for Manali?", answer: "At least four days, with two for travel and two for sightseeing. Five or six days allow a more relaxed pace and add Naggar and Kullu." },
    { question: "Can I book a Tempo Traveller to Manali for a group?", answer: "Yes. A Tempo Traveller seats up to twelve, with pushback seats for the long drive. Send the number of people, the bags and the dates, and we confirm the vehicle." },
    { question: "Is a one-way cab available from Chandigarh to Manali?", answer: "It depends on the date. Enter the route in the search box, and if a one-way option is available, you will see its fare before you pay." },
  ],
})
