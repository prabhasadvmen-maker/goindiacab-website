import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER } from "./helpers"

export const ONE_WAY = mk({
  slug: "one-way-taxi-service-in-chandigarh",
  name: "Chandigarh one-way taxi",
  h1: "One-Way Cab from Chandigarh: Pay Only for the Trip You Take",
  tagline: "Pay for the Trip You Take",
  metaTitle: "One-Way Cab from Chandigarh: Drop Fares & Routes",
  metaDescription: "Book a one-way taxi from Chandigarh for a drop to Delhi, Shimla, Amritsar and other cities. See how one-way fares work and get a written quote before you pay.",
  keywords: ["one way taxi service in chandigarh", "one way cab from chandigarh", "chandigarh one way drop taxi", "one way taxi chandigarh to delhi", "one way cab chandigarh to shimla"],
  intro: "Most people who search for a one-way taxi from Chandigarh are not planning a holiday. They are moving: a student heading to a college in Delhi, a family shifting to a new city, a patient going home after treatment, or a traveler who will return by train or flight. They want to pay for the trip they actually take, not for an empty car coming back. This page explains how one-way cabs work, why the price is not simply half of a round trip, which routes suit a one-way drop, and when a round trip is the cheaper choice.",
  quick: { q: "Can I book a one-way taxi from Chandigarh?", a: "Yes. Enter Chandigarh as the pickup and your city as the drop, choose **One Way**, pick a car and read the **fare lines**. On Delhi, the published sedan one-way drop starts at **₹3,000**. Other routes are quoted for your date." },
  cover: COVER.sedan,
  mapFrom: "Chandigarh",
  mapTo: "New+Delhi",
  mapTitle: "Chandigarh to Delhi One-Way Route",
  ctaLabel: "Get a One-Way Fare",
  serviceName: "One-way taxi service in Chandigarh",
  crumb: "One-way taxi service in Chandigarh",
  vehiclesTitle: "Cars for One-Way Drops from Chandigarh",
  faqTitle: "One-way taxi in Chandigarh: frequently asked questions",
  offers: ["One-way drop to Delhi", "One-way drop to Shimla", "One-way drop to Amritsar", "One-way drop to Haridwar"],
  photos: { 4: CP.guestsDriver, 8: CP.seatsTan },
  links: ["round-trip-taxi-from-chandigarh", "chandigarh-to-delhi-cab-service", "outstation-cab-from-chandigarh", "chandigarh-to-shimla-cab-service", "sedan-taxi-in-chandigarh", "chandigarh-airport-taxi-service"],
  sections: [
    { heading: "What a one-way taxi means", blocks: [
      p("A one-way taxi takes you from a pickup in Chandigarh to a drop in another city and ends there. The driver does not wait, and you do not pay for the return journey of the car. It is the right booking when you are not coming back with the same vehicle."),
      p("The word needs one clarification. A one-way fare is not usually half of a round trip. The driver and the car must still return to base, and the operator plans the cost around the chance of finding a booking in the other direction. On busy routes, the one-way price comes close to a straight per-kilometer charge. On quiet routes, it can be higher. That is why this page does not promise a fixed one-way fare for every destination."),
    ]},
    { heading: "A published one-way fare: Chandigarh and Delhi", blocks: [
      p("For the busiest route, between Delhi and Chandigarh, the figures are public. A sedan one-way drop starts at ₹3,000, and a round trip in a sedan is ₹5,500. Larger cars are quoted for your date."),
      table(["Car", "One-way drop", "Round trip", "Extra km"], [
        ["Sedan (Dzire or Etios)", "₹3,000", "₹5,500", "₹11 per km"],
        ["Ertiga or Carens", "On request", "₹7,000", "₹14 per km"],
        ["Innova Crysta", "On request", "₹8,000", "₹16 per km"],
        ["Tempo Traveller", "On request", "₹13,000", "₹26 per km"],
      ], "Delhi and Chandigarh fares in rupees; tolls, parking and state charges are listed separately."),
      p("These figures show why the one-way fare is not half the round trip. Half of ₹5,500 would be ₹2,750, but the drop starts at ₹3,000. For the route page, see [Chandigarh to Delhi cab service](/chandigarh-to-delhi-cab-service)."),
    ]},
    { heading: "When a one-way drop is the better choice", blocks: [
      ol(
        "**You will not return the same way.** You plan to fly or take a train back, or you are relocating.",
        "**You are visiting for a short, fixed purpose.** An exam, an interview or an event that ends the same day, after which you stay put.",
        "**The destination is far.** A long return drive makes a round trip expensive for the days you do not need the car.",
        "**You are traveling alone or in a small group.** A sedan one-way is a straightforward budget option."
      ),
      p("A round trip is usually better when you want the car at the destination for sightseeing, or when your return date is fixed and close to your departure. We explain the other side on the [round-trip taxi from Chandigarh](/round-trip-taxi-from-chandigarh) page."),
    ]},
    { heading: "Popular one-way drops from Chandigarh", blocks: [
      table(["Route", "Approximate distance", "Usual drive time", "Why people choose one-way"], [
        ["Chandigarh to Delhi", "about 250 km", "4.5 to 5.5 hours", "Flights, work and college moves"],
        ["Chandigarh to Shimla", "about 115 km", "3.5 to 4.5 hours", "Relocation and a stay in the hills"],
        ["Chandigarh to Amritsar", "about 230 km", "4 to 5 hours", "Pilgrimage and a train or flight home"],
        ["Chandigarh to Haridwar", "about 210 km", "4.5 to 5.5 hours", "A pilgrim trip with return by train"],
        ["Chandigarh to Dehradun", "about 170 km", "4 to 5 hours", "Students and workers moving cities"],
        ["Chandigarh to Jaipur", "about 530 km", "9 to 10 hours", "A long move or a business trip"],
      ], "Approximate figures; the exact route and conditions decide the final time."),
    ]},
    { heading: "How one-way availability works", blocks: [
      p("Not every route and date has the same one-way availability. A taxi that drops you in Delhi has a good chance of finding a return booking, so the fare is competitive. A drop in a remote hill town has a lower chance, and the fare reflects it. We show the one-way option when it is available for your route and date, and we quote a round trip when it is not."),
      p("The simplest way to know is to enter your route in the search box. If a one-way option appears, you see its fare. If it does not, we will tell you and show the nearest alternative."),
    ]},
    { heading: "Choosing a car for a one-way trip", blocks: [
      table(["Car", "Suits", "Notes"], [
        ["Sedan", "1 to 3 people with light luggage", "The usual one-way choice on plains routes"],
        ["Ertiga or Carens", "A family or a move with several bags", "More space for suitcases and boxes"],
        ["Innova Crysta", "A long drive or elders", "More legroom on a long one-way trip"],
        ["Tempo Traveller", "Groups of 9 to 12", "Quoted on request for one-way"],
      ], "We confirm the exact car when your booking is accepted."),
      p("If you are moving house or a hostel room, tell us about the boxes. A sedan boot fits two medium bags. For furniture or many boxes, a cab is not the right vehicle."),
    ]},
    { heading: "Relocation, students and patients", blocks: [
      h3("Students"),
      p("Chandigarh sends many students to Delhi, Dehradun and other cities every year. A one-way drop with a driver who waits at the hostel gate for loading is simpler than juggling bags on a bus. Share the number of suitcases when you book."),
      h3("Patients and families"),
      p("After treatment in Chandigarh, some patients travel home to cities such as Ludhiana, Amritsar or Shimla. A calm one-way ride with a driver who drives carefully matters here. Tell us about any medical need, and we will assign a vehicle with easy steps."),
      h3("Professionals and short stays"),
      p("A business traveler who finishes work in Chandigarh and flies out from Delhi often chooses a one-way drop that leaves right after the last meeting. The fare is predictable, and no return is needed."),
    ]},
    { heading: "What the fare shows", blocks: [
      ol(
        "**Distance charge** for the route to your drop.",
        "**Driver allowance**, where the trip runs overnight.",
        "**Tolls** at current rates; this page prints no amount.",
        "**Parking** at your drop, where it applies.",
        "**State taxes** where a border is crossed.",
        "**Night charge** for late driving, shown before you confirm.",
        "**GST** as applicable."
      ),
      p("A one-way quote that lists these lines lets you check whether the price is complete before you pay."),
    ]},
    { heading: "Tips for a smooth one-way journey", blocks: [
      ol(
        "Confirm the exact drop address, including the sector, society or hotel name.",
        "Tell the driver if you will make a stop on the way.",
        "Keep valuables and documents in your hand luggage.",
        "Agree the pickup time with a margin for traffic.",
        "Save the driver's number as soon as you receive it."
      ),
    ]},
    { heading: "How to book your one-way taxi", blocks: [
      ol(
        "Enter your Chandigarh pickup and the drop city in the search box.",
        "Choose One Way and pick the car.",
        "Read the fare lines and pay the advance.",
        "Add your luggage details and any stop on the way.",
        "Receive the driver's name, phone number and car plate before the trip."
      ),
      p("For more options, visit the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page or our [outstation cab from Chandigarh](/outstation-cab-from-chandigarh) overview."),
    ]},
  ],
  faqs: [
    { question: "Can I book a one-way taxi from Chandigarh?", answer: "Yes. Enter your pickup and drop in the search box, choose One Way, pick a car and read the fare lines. If a one-way option is not available for your route, we show a round trip." },
    { question: "How much is a one-way taxi from Chandigarh to Delhi?", answer: "A sedan one-way drop starts at ₹3,000. Larger cars are quoted for your date. Tolls, parking and state charges are listed separately." },
    { question: "Why is a one-way fare not half of a round trip?", answer: "The car and driver must still return to base. On busy routes the one-way fare is close to a per-km charge, and on quiet routes it can be higher." },
    { question: "Is a one-way cab from Chandigarh to Shimla available?", answer: "It depends on the date. Enter the route in the search box, and if a one-way option is available you will see its fare. Otherwise, we quote a round trip." },
    { question: "Can I take a one-way taxi to the airport in Delhi?", answer: "Yes. Delhi airport is about 250 km from Chandigarh and takes four and a half to five and a half hours. Add your flight time, and we suggest a pickup with a safe margin." },
    { question: "Can I stop on the way in a one-way trip?", answer: "Yes, for a short stop such as a meal or a viewpoint. For longer detours, tell us when you book, so that the quote includes the extra distance." },
    { question: "Which car is best for a one-way trip with luggage?", answer: "A sedan fits two medium bags. For more luggage or a family, choose an Ertiga or an Innova Crysta. For furniture or many boxes, a cab is not suitable." },
    { question: "Are tolls included in the one-way fare?", answer: "Tolls are shown as a separate line at current rates, so you see them before you pay." },
    { question: "Can I book a one-way taxi for a student move?", answer: "Yes. Share the number of suitcases and the pickup and drop addresses. The driver can wait while you load the bags." },
    { question: "How do I pay for a one-way taxi?", answer: "You pay an advance to confirm the booking, and the balance is settled as shown in your quote. The payment options are listed when you book." },
  ],
})
