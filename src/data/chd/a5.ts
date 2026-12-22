import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER, roundTripFares } from "./helpers"

export const ROUND_TRIP = mk({
  slug: "round-trip-taxi-from-chandigarh",
  name: "Chandigarh round-trip taxi",
  h1: "Round-Trip Cab from Chandigarh: One Car, One Driver, Both Ways",
  tagline: "One Car, One Driver, There and Back",
  metaTitle: "Round-Trip Cab from Chandigarh: Fares & Plans",
  metaDescription: "Book a round-trip taxi from Chandigarh for Shimla, Manali, Amritsar and Delhi. See how fares are worked out, with a table by car, and get a written quote.",
  keywords: ["round trip taxi from chandigarh", "chandigarh round trip cab", "return taxi chandigarh", "chandigarh to shimla round trip taxi", "round trip cab fare chandigarh to delhi"],
  intro: "A round-trip taxi is the cab you book when the journey is the point. You leave Chandigarh, spend a day or a week somewhere else, and come back with the same driver and the same car. For hill holidays, family visits, pilgrimages and long weekends it is usually the most comfortable way to travel, because the car stays with you at the destination and your bags never move. This page explains how round-trip fares are calculated, which routes suit the format, how many days to plan, and what to ask before you confirm.",
  quick: { q: "How is a round-trip taxi fare calculated from Chandigarh?", a: "A round-trip fare is based on the **full distance driven**, which is twice the route distance plus any local running, at the per-kilometer rate for your car: **₹11** for a sedan, **₹14** for an Ertiga or Carens and **₹16** for an Innova Crysta. Driver allowance, tolls and parking are shown separately." },
  cover: COVER.ertiga,
  mapFrom: "Chandigarh",
  mapTo: "Manali",
  mapTitle: "Chandigarh to Manali Round-Trip Route",
  ctaLabel: "Get a Round-Trip Fare",
  serviceName: "Round-trip taxi service from Chandigarh",
  crumb: "Round-trip taxi from Chandigarh",
  vehiclesTitle: "Cars for Round Trips from Chandigarh",
  faqTitle: "Round-trip taxi from Chandigarh: frequently asked questions",
  offers: ["Round trip to Shimla", "Round trip to Manali", "Round trip to Amritsar", "Round trip to Delhi"],
  photos: { 3: CP.vanFront, 7: CP.tempoPink },
  links: ["one-way-taxi-service-in-chandigarh", "chandigarh-to-shimla-cab-service", "chandigarh-to-manali-cab-service", "chandigarh-to-himachal-taxi-tour", "family-tour-cab-in-chandigarh", "ertiga-on-rent-in-chandigarh"],
  sections: [
    { heading: "What makes a round trip different", blocks: [
      p("In a round trip the car belongs to you for the whole booking. It takes you to the destination, stays with you through the sightseeing, and brings you back on the agreed date. You do not hire a new taxi in each town, you do not wait for a driver who has other bookings, and you never have to explain your plan twice."),
      p("The trade-off is that you pay for the days the car stays out, even on a day when you sit in a hotel. That is why a round trip suits holidays and multi-day visits, and why a one-way drop suits a move. For the other side of the comparison, see our page on [one-way taxi service in Chandigarh](/one-way-taxi-service-in-chandigarh)."),
    ]},
    { heading: "How a round-trip fare is built", blocks: [
      p("A round trip is charged on the total distance driven. The base is twice the route distance, plus any local sightseeing at the destination. Each car class has a per-kilometer rate: ₹11 for a sedan, ₹14 for an Ertiga or Carens, ₹16 for an Innova Crysta and ₹26 for a Tempo Traveller on the published Chandigarh to Delhi round trip."),
      ol(
        "**Total kilometers.** Twice the distance to the destination, plus local running.",
        "**Daily minimum.** On multi-day trips, a minimum distance per day can apply, which the quote states.",
        "**Driver allowance.** A daily amount for each night the driver stays away.",
        "**Tolls and parking.** Shown at current rates and added as separate lines.",
        "**State taxes.** Where a border is crossed.",
        "**GST.** As applicable."
      ),
      p("The sum of these is the fare you see before you pay. The table below shows the base distance charge for a Delhi round trip, which is a published route."),
      roundTripFares(250),
    ]},
    { heading: "Round-trip distance charges on popular routes", blocks: [
      p("Using the same method for other destinations gives an indicative base charge. The numbers do not include the driver allowance, tolls, parking and state taxes, and hill routes may be priced differently. Use them to compare options, not as a final fare."),
      table(["Round trip from Chandigarh", "Distance each way", "Sedan", "Ertiga or Carens", "Innova Crysta"], [
        ["Kasauli", "about 60 km", "₹1,320", "₹1,680", "₹1,920"],
        ["Shimla", "about 115 km", "₹2,530", "₹3,220", "₹3,680"],
        ["Dehradun", "about 170 km", "₹3,740", "₹4,760", "₹5,440"],
        ["Amritsar", "about 230 km", "₹5,060", "₹6,440", "₹7,360"],
        ["Manali", "about 310 km", "₹6,820", "₹8,680", "₹9,920"],
      ], "Indicative base distance charge; the quote for your date is the amount that applies."),
    ]},
    { heading: "How many days to plan", blocks: [
      p("The right number of days depends on the destination and on how much you want to see. A round trip that is too short feels rushed, and one that is too long wastes money on idle days."),
      table(["Destination", "Suggested days", "Why"], [
        ["Kasauli", "1 to 2", "A short hill trip; a night stay is optional"],
        ["Shimla", "2 to 3", "Mall Road, Kufri and the ridge need two days"],
        ["Amritsar", "2 to 3", "Golden Temple, Jallianwala Bagh and Wagah"],
        ["Dehradun and Mussoorie", "2 to 3", "Two hill towns plus the road"],
        ["Manali", "4 to 6", "Eight hours each way; Solang, Rohtang area and Kullu"],
      ], "General suggestions; adjust to your pace."),
    ]},
    { heading: "Which car for a round trip", blocks: [
      p("You will spend many hours in the car, so comfort counts for more than on a short ride. A sedan suits a couple or a small family on a plains route. An Ertiga gives a family of five or six room for bags. An Innova Crysta is the first choice for hill routes and for travelers with elders. A Tempo Traveller carries a group of up to twelve, with pushback seats for long drives."),
      p("Seat count is not the only factor. Check the luggage space, because a full car with four large bags can be tight. If you are unsure, tell us the number of people and the bags, and we will suggest the right car. See our [Ertiga on rent in Chandigarh](/ertiga-on-rent-in-chandigarh) page for family trips."),
    ]},
    { heading: "The itinerary: stops, detours and waiting", blocks: [
      p("A round-trip booking is flexible. You can stop for a meal, a viewpoint or a temple, and you can add a side trip. The more you add, the more kilometers you drive, and the more the fare changes. We suggest listing your must-see places when you book, so that the quote includes them from the start."),
      h3("Adding a side trip"),
      p("If you want to add Kufri to a Shimla trip, or the Wagah border to an Amritsar trip, mention it at booking. A side trip added later is charged at the extra-kilometer rate for your car, which is ₹11, ₹14 or ₹16 per km on the published Chandigarh rates."),
      h3("Waiting time"),
      p("The driver waits while you sightsee. On a multi-day trip, the driver's rest time is built into the daily allowance. On a same-day return, ask about the waiting window, so that you do not pay for hours you do not need."),
    ]},
    { heading: "Same-day return or overnight stay", blocks: [
      p("Some round trips return the same day. Kasauli, Pinjore and Anandpur Sahib work well this way. Longer routes, such as Shimla, are possible in a day but tiring, and the last part of the drive is on hill roads that are better driven in daylight."),
      p("For Shimla, an overnight stay is much more relaxing. You arrive in the afternoon, walk the Mall Road in the evening, see Kufri in the morning and drive back in daylight. If you are unsure, we can quote both options so that you can compare them."),
    ]},
    { heading: "Seasons and what they change", blocks: [
      table(["Months", "What to expect", "Round-trip planning"], [
        ["March to June", "Pleasant hills, peak tourism", "Book the car early; keep a spare day"],
        ["July to September", "Monsoon", "Landslides can delay the return; avoid a tight flight connection"],
        ["October to January", "Clear skies, cold nights", "Fog on the plains; snow in higher areas"],
      ], "General patterns; weather changes daily."),
      p("For a round trip with a fixed return flight, give yourself a buffer. A hill road can close for a few hours, and a driver cannot make up the time safely by rushing."),
    ]},
    { heading: "Family, pilgrim and group round trips", blocks: [
      p("Families often choose a round trip because the children and elders stay in one car for the whole holiday. Pilgrim groups choose it because the driver learns the route between shrines. For groups, a Tempo Traveller is easier to coordinate than several cars, and we can arrange meal and rest stops that suit everyone."),
      p("Our [family tour cab in Chandigarh](/family-tour-cab-in-chandigarh) page covers family-specific advice, and our [Himachal taxi tour](/chandigarh-to-himachal-taxi-tour) page shows sample multi-day plans."),
    ]},
    { heading: "Questions to ask before you confirm", blocks: [
      ol(
        "What is the daily kilometer minimum, if any?",
        "What is the driver allowance per night?",
        "Are tolls and parking included, or shown separately?",
        "What happens if I extend the trip by a day?",
        "What is the cancellation and change policy?"
      ),
      p("Our quote answers the first four in writing. Ask us about anything that is not clear before you pay."),
    ]},
    { heading: "How to book your round-trip taxi", blocks: [
      ol(
        "Enter Chandigarh and your destination in the search box.",
        "Choose Round Trip, set the dates and pick the car.",
        "Read the fare lines and pay the advance to confirm.",
        "List your stops and any side trips.",
        "Receive the driver's name, phone number and car plate before you travel."
      ),
      p("Start from the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page if you want the full range of options."),
    ]},
  ],
  faqs: [
    { question: "How is a round-trip taxi fare calculated from Chandigarh?", answer: "It is based on the total distance driven, which is twice the route distance plus any local running, at the per-km rate for your car. Driver allowance, tolls, parking and state taxes are shown separately." },
    { question: "What is the round-trip fare from Chandigarh to Delhi?", answer: "The published round-trip fare is ₹5,500 for a sedan, ₹7,000 for an Ertiga or Carens, ₹8,000 for an Innova Crysta and ₹13,000 for a Tempo Traveller. Tolls and parking are listed separately." },
    { question: "How many days should I plan for a Chandigarh to Shimla round trip?", answer: "Two to three days suit most travelers. You can do it in a day, but an overnight stay is more relaxing and lets you drive back in daylight." },
    { question: "Can I add a side trip to a round-trip booking?", answer: "Yes. Mention it at booking, so that the quote includes it. A side trip added later is charged at the extra-kilometer rate for your car." },
    { question: "Is the driver allowance included in the round-trip fare?", answer: "It appears as a separate line in the quote when the trip runs overnight, so you see it before you pay." },
    { question: "Which car is best for a round trip to Manali?", answer: "An Innova Crysta is a good choice for the eight to nine hour hill drive, because of its legroom and steady ride. An Ertiga also works for a family of five or six." },
    { question: "What if I want to extend my round trip by a day?", answer: "Tell the driver and us as early as you can. We adjust the fare for the extra day and kilometers and confirm it in writing." },
    { question: "Are tolls and parking included?", answer: "They are shown as separate lines at current rates, so you see each item before you pay." },
    { question: "Can I book a round trip for a group?", answer: "Yes. A Tempo Traveller seats up to twelve with pushback seats. Send the number of people, the bags and the dates, and we confirm the vehicle and the fare." },
    { question: "Can the same driver stay with us for the whole trip?", answer: "Yes. A round-trip booking keeps the same car and driver with you from the first pickup to the last drop, subject to the usual rest rules." },
  ],
})
