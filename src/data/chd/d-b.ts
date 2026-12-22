import { p, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER, roundTripFares } from "./helpers"

export const FAMILY = mk({
  slug: "family-tour-cab-in-chandigarh", name: "Family tour cab in Chandigarh", h1: "Family Cab in Chandigarh: Room for Kids, Elders and Luggage", tagline: "Comfort, Space and Patience for Every Age",
  metaTitle: "Family Tour Cab in Chandigarh: Car & Trip Tips",
  metaDescription: "Book a family tour cab in Chandigarh with space for kids, elders and luggage. See which car suits your family, safe-trip tips, routes and per-km rates.",
  keywords: ["family tour cab in chandigarh", "family taxi chandigarh", "chandigarh family trip by cab", "cab for family with kids chandigarh", "chandigarh family outstation taxi"],
  intro: "A family trip has different needs from a solo or couple's trip. There are children who need breaks, grandparents who need an easy seat, bags that never seem to fit and a day that must run to a loose schedule. A family tour cab is less about speed and more about patience: a driver who stops when asked, a car with room to breathe and a plan that does not rush. This page explains how to choose the car, how to plan stops, what to tell us in advance and which routes suit a family from Chandigarh.",
  quick: { q: "Which car is best for a family trip from Chandigarh?", a: "An **Ertiga at ₹14 per km** suits a family of up to six, and an **Innova Crysta at ₹16 per km** gives extra legroom for elders. A **sedan at ₹11 per km** works for a family of three or four." },
  cover: COVER.ertiga, ctaLabel: "Get Family Trip Fare", serviceName: "Family tour cab in Chandigarh", crumb: "Family tour cab in Chandigarh", vehiclesTitle: "Cars for a Family Trip",
  faqTitle: "Family tour cab: frequently asked questions",
  offers: ["Family outstation cab", "Cab with space for kids", "Elder-friendly cars", "Multi-day family tours"],
  photos: { 2: CP.guestsDriver, 5: CP.seatsCream },
  links: ["ertiga-on-rent-in-chandigarh", "innova-crysta-on-rent-in-chandigarh", "chandigarh-to-shimla-cab-service", "chandigarh-to-kasauli-cab-service", "chandigarh-to-punjab-taxi-tour", "chandigarh-to-himachal-taxi-tour"],
  sections: [
    { heading: "Matching the car to your family", blocks: [
      table(["Family", "Suggested car", "Reason"], [["Couple with one child", "Sedan", "Economical; a child seat fits"], ["Four adults, medium bags", "Sedan or Ertiga", "An Ertiga adds comfort"], ["Five or six people", "Ertiga", "Space for six"], ["Elders and children", "Innova Crysta", "Higher seat, calmer ride"], ["Joint family of ten to twelve", "Tempo Traveller", "Everyone together"]], "Published rates: sedan ₹11, Ertiga ₹14, Innova Crysta ₹16, Tempo Traveller ₹26 per km."),
      p("If you are unsure, send the number of people and the bags, and we recommend a car."),
    ]},
    { heading: "Travelling with small children", blocks: [
      ol("Ask for a child seat or bring your own, and tell us in advance.", "Plan a break every one to two hours.", "Travel during nap times where you can.", "Carry water, snacks, wipes and a change of clothes.", "Keep medicines and a basic first-aid kit within reach.", "Keep a window shade for the sun."),
      p("A calm driver who does not rush makes a difference. Tell us if your child gets car sick, and we plan the front seat and the stops."),
    ]},
    { heading: "Travelling with elders", blocks: [
      p("For elders, the right seat height and the right pace matter most. An Innova Crysta has a high seat that is easy to step into, and its ride is calm on bad patches. Plan shorter driving days, with a rest every two hours. On hill roads, ask the driver to take bends gently."),
      p("Share any mobility needs when you book, such as a walker or a wheelchair, and we plan the vehicle and the stops."),
    ]},
    { heading: "Routes families choose", blocks: [
      table(["Route", "Approximate distance", "Why families like it"], [["Chandigarh to Kasauli", "about 60 km", "A short, calm hill day"], ["Chandigarh to Shimla", "about 115 km", "Familiar and well served"], ["Chandigarh to Amritsar", "about 230 km", "A pilgrimage with easy roads"], ["Chandigarh to Haridwar", "about 210 km", "A pilgrimage plan for elders"], ["Chandigarh to Manali", "about 310 km", "A holiday for a week"]], "Approximate distances."),
      p("See our [Chandigarh to Kasauli cab service](/chandigarh-to-kasauli-cab-service) page for a gentle first trip."),
    ]},
    { heading: "A sample fare for a family round trip", blocks: [
      p("The table shows the indicative base distance charge for a round trip of 230 km each way, such as Amritsar, at the published per-km rates. Driver allowance, tolls and parking are shown as separate lines, and your quote shows every item."),
      roundTripFares(230),
    ]},
    { heading: "Packing and planning tips", blocks: [
      ol("Pack light bags that are easy to load.", "Keep documents and medicines in a handbag, not the boot.", "Carry a power bank and a phone charger.", "Agree on stops and meals before you leave.", "Share the driver's details with someone at home.", "Keep small cash for parking and tolls."),
      p("For multi-day plans, see our [Himachal taxi tour](/chandigarh-to-himachal-taxi-tour) and [Punjab taxi tour](/chandigarh-to-punjab-taxi-tour) pages."),
    ]},
    { heading: "How to book", blocks: [
      ol("Enter your route in the search box.", "Choose the car for your family.", "Read the fare lines and pay the 15% advance.", "Tell us about children, elders and special needs.", "Receive the driver's name, number and car plate before you travel."),
    ]},
  ],
  faqs: [
    { question: "Which car is best for a family?", answer: "An Ertiga for up to six, an Innova Crysta for elders, and a sedan for three or four people." },
    { question: "Can I get a child seat?", answer: "Tell us when you book, and we plan it. You can also bring your own." },
    { question: "Is the driver patient with stops?", answer: "Stops for children and elders are normal. Tell us your preference, and the driver plans around it." },
    { question: "How much luggage fits?", answer: "A sedan takes two large or three medium bags, an Ertiga three to four, and an Innova Crysta three to four with all rows in use." },
    { question: "Is a sedan enough for a family of four?", answer: "Yes, for modest bags. For more luggage or a long drive, an Ertiga is more comfortable." },
    { question: "What is the advance?", answer: "A 15% advance confirms the booking." },
    { question: "Can I add stops on the way?", answer: "Yes. Extra distance is charged at the same per-km rate, and we tell you before you commit." },
    { question: "Are tolls and parking included?", answer: "They are shown as separate lines at current rates, so you see each item before you pay." },
    { question: "Is a one-way cab available?", answer: "It depends on the route and date. Enter the route in the search box to check." },
    { question: "Can I travel with a wheelchair?", answer: "Tell us in advance, and we plan a vehicle with room and a driver who helps." },
  ],
})

export const CORPORATE = mk({
  slug: "corporate-taxi-service-in-chandigarh", name: "Corporate taxi service in Chandigarh", h1: "Business Cabs in Chandigarh for Guests, Meetings and Teams", tagline: "On-Time Cabs for Meetings, Guests and Teams",
  metaTitle: "Corporate Cab in Chandigarh: Guests & Meetings",
  metaDescription: "Book a corporate taxi in Chandigarh for guest pickups, meetings, team outings and airport runs. See car options, rates, booking steps and what to share.",
  keywords: ["corporate taxi service in chandigarh", "corporate cab chandigarh", "business taxi chandigarh", "office taxi chandigarh", "chandigarh airport corporate pickup"],
  intro: "Companies use cabs for a few predictable reasons: to collect a visitor from the airport, to move a team between a hotel and an office, to run a client on a day of meetings and to take staff on an outing. Each needs punctuality and a clean car, and a driver who is polite and discreet. This page explains how a corporate booking works with us, which cars suit which job, the rates we publish and what to share so that your guest is met properly. We do not claim any special billing arrangement on this page; if you need one, ask us, and we will tell you what is possible.",
  quick: { q: "Can a company book a cab in Chandigarh with Go India Cab?", a: "Yes. Pick the car for the job: **sedan ₹11 per km**, **Ertiga ₹14**, **Innova Crysta ₹16** or **Tempo Traveller ₹26**. A **15% advance** confirms a booking, and the driver's details reach you before the trip." },
  cover: COVER.sedan, ctaLabel: "Get Corporate Cab Fare", serviceName: "Corporate taxi service in Chandigarh", crumb: "Corporate taxi service in Chandigarh", vehiclesTitle: "Cars for Business Travel",
  faqTitle: "Corporate taxi: frequently asked questions",
  offers: ["Guest airport pickup", "Meeting day cab", "Team outings", "Outstation business trips"],
  photos: { 2: CP.seatsWhite, 5: CP.guestsDriver },
  links: ["chandigarh-airport-taxi-service", "sedan-taxi-in-chandigarh", "innova-hycross-on-rent-in-chandigarh", "tempo-traveller-on-rent-in-chandigarh", "local-taxi-service-in-chandigarh", "chandigarh-to-delhi-cab-service"],
  sections: [
    { heading: "Typical corporate jobs and the right car", blocks: [
      table(["Job", "Suggested car", "Why"], [["One guest from the airport", "Sedan", "Quick and economical"], ["A senior guest", "Innova Crysta or Hycross on request", "Comfort and presence"], ["Two or three colleagues", "Sedan or Ertiga", "Room for laptops and bags"], ["Team outing of ten", "Tempo Traveller", "One vehicle"], ["Day of meetings across the tricity", "Sedan or Ertiga", "Flexible and punctual"]], "Published rates: sedan ₹11, Ertiga ₹14, Innova Crysta ₹16, Tempo Traveller ₹26 per km."),
      p("The Hycross is available on request, subject to date. See our [Innova Hycross on rent in Chandigarh](/innova-hycross-on-rent-in-chandigarh) page."),
    ]},
    { heading: "Airport pickups for guests", blocks: [
      p("A guest who lands at Chandigarh should be met without confusion. Share the flight number, the arrival time, the guest's name and a phone number. The driver tracks the flight and waits at arrivals with a name board. See our [Chandigarh airport taxi service](/chandigarh-airport-taxi-service) page for pickup details."),
      ol("Send the guest's name and mobile number.", "Share the flight number and arrival time.", "Confirm the destination and any stops.", "Tell us if a name board or a specific greeting is needed."),
    ]},
    { heading: "A day of meetings", blocks: [
      p("For a day with several meetings, share the schedule: addresses, times and the number of people. We plan the car for the day, and the driver stays with the guest. Chandigarh's sector grid is easy to navigate, but a good driver saves time on parking and entry gates."),
      table(["Plan", "What to share"], [["Half-day", "Start time, end time, addresses"], ["Full-day", "Meeting list, lunch plan, flight or train time"], ["Multi-day", "Daily schedule and hotel"]], "A clear schedule makes the quote accurate."),
    ]},
    { heading: "Outstation business trips", blocks: [
      p("Business trips to Delhi, Ludhiana, Amritsar or Shimla are common. A car lets the traveller work on the road and fits the schedule. For Delhi, published fares apply. See our [Chandigarh to Delhi cab service](/chandigarh-to-delhi-cab-service) page."),
      roundTripFares(250),
    ]},
    { heading: "What to share when you book", blocks: [
      ol("Passenger names and phone numbers.", "Pickup and drop addresses.", "Dates, times and flight numbers.", "Number of passengers and bags.", "Any special request, such as a name board or a stop."),
      p("If your company needs a particular invoice format or billing cycle, ask us before you book. We confirm what is possible and do not promise anything beyond it."),
    ]},
    { heading: "Etiquette and standards", blocks: [
      p("Drivers are asked to arrive early, keep the car clean, avoid unnecessary conversation and respect the passenger's privacy. If something falls short, tell us, and we correct it."),
    ]},
    { heading: "How to book", blocks: [
      ol("Enter the route in the search box.", "Choose the car for the job.", "Read the fare lines and pay the 15% advance.", "Send the passenger details.", "Receive the driver's name, number and car plate before the trip."),
    ]},
  ],
  faqs: [
    { question: "Can I book a corporate cab with a company invoice?", answer: "Ask us before you book. We confirm what is possible, and we do not promise any billing arrangement that we cannot provide." },
    { question: "Which car suits a senior guest?", answer: "An Innova Crysta is a good premium choice, and a Hycross is available on request." },
    { question: "How is a guest met at the airport?", answer: "The driver tracks the flight and waits at arrivals with a name board if requested." },
    { question: "What is the advance?", answer: "A 15% advance confirms the booking." },
    { question: "Can I book a cab for a full day of meetings?", answer: "Yes. Share the schedule, and we plan the car for the day." },
    { question: "Is a team outing possible?", answer: "Yes. A Tempo Traveller seats up to twelve, and the published rate is ₹26 per km." },
    { question: "Do you offer outstation business trips?", answer: "Yes. Delhi, Ludhiana, Amritsar and Shimla are common routes." },
    { question: "Are tolls and parking included?", answer: "They are shown as separate lines at current rates, so you see each item before you pay." },
    { question: "How quickly do I get the driver details?", answer: "The driver's name, number and car plate reach you before the trip." },
    { question: "Can I change the schedule on the day?", answer: "Small changes are fine. Extra distance or time is charged at the published rate, and we tell you before you commit." },
  ],
})

export const WEDDING = mk({
  slug: "wedding-car-rental-in-chandigarh", name: "Wedding car rental in Chandigarh", h1: "Wedding Guest Transport in Chandigarh: Cars and Vans on Hire", tagline: "Guest Transport for Wedding Days",
  metaTitle: "Wedding Cars & Vans in Chandigarh: Guest Transport",
  metaDescription: "Rent cars and vans in Chandigarh for wedding guests: sedans, Ertigas, Innovas and Tempo Travellers. Plan pickups, timing and rates; no decoration offered.",
  keywords: ["wedding car rental in chandigarh", "wedding taxi chandigarh", "guest transport wedding chandigarh", "tempo traveller for wedding chandigarh", "baraat transport chandigarh"],
  intro: "A wedding is a logistics exercise before it is a celebration. Guests arrive from the airport and the station on different flights, relatives need to reach the hotel and the venue, and the family wants everyone on time for the rituals. Wedding car rental in Chandigarh is mostly about guest transport: planning pickups, assigning cars, staggering times and keeping one point of contact. This page explains how we handle it, which vehicles suit which guests and what to share. To be clear, we provide cars and drivers. We do not provide decoration, bridal vehicles with special fittings or event management.",
  quick: { q: "Can I rent cars and vans for wedding guests in Chandigarh?", a: "Yes. Sedans at **₹11 per km**, Ertigas at **₹14**, Innova Crysta at **₹16** and Tempo Travellers at **₹26** can move guests between airport, hotel and venue. We provide **cars and drivers only**, not decoration." },
  cover: COVER.van, ctaLabel: "Plan Wedding Transport", serviceName: "Wedding car rental in Chandigarh", crumb: "Wedding car rental in Chandigarh", vehiclesTitle: "Vehicles for Wedding Guests",
  faqTitle: "Wedding car rental: frequently asked questions",
  offers: ["Guest pickups", "Hotel to venue shuttles", "Tempo Traveller for families", "Outstation wedding travel"],
  photos: { 2: CP.vanSunset, 5: CP.tempoPink },
  links: ["tempo-traveller-on-rent-in-chandigarh", "innova-hycross-on-rent-in-chandigarh", "innova-crysta-on-rent-in-chandigarh", "chandigarh-airport-taxi-service", "chandigarh-railway-station-taxi", "chandigarh-to-jaipur-cab-service"],
  sections: [
    { heading: "What we provide and what we do not", blocks: [
      table(["Item", "Provided?"], [["Cars and vans with drivers", "Yes"], ["Airport and station pickups", "Yes"], ["Hotel to venue shuttles", "Yes"], ["Decoration or flowers on a car", "No"], ["Event management", "No"], ["A special bridal vehicle with fittings", "Not offered"]], "We are a cab service."),
      p("This clarity helps you plan. Keep the decoration to a florist and the event to a planner, and keep the road to us."),
    ]},
    { heading: "Matching vehicles to wedding guests", blocks: [
      table(["Guests", "Vehicle", "Why"], [["Couple arriving by air", "Sedan", "Quick and easy"], ["A family of five or six", "Ertiga", "Room for bags"], ["Elders or a senior guest", "Innova Crysta, or a Hycross on request", "Comfort"], ["A group of ten to twelve", "Tempo Traveller", "One vehicle"]], "Published rates: sedan ₹11, Ertiga ₹14, Innova Crysta ₹16, Tempo Traveller ₹26 per km."),
      p("See our [Tempo Traveller on rent in Chandigarh](/tempo-traveller-on-rent-in-chandigarh) page for groups."),
    ]},
    { heading: "Planning guest pickups", blocks: [
      ol("Collect each guest's flight or train details early.", "Group arrivals within a 30 to 60 minute window.", "Assign one car or van per group.", "Share one phone number for the driver to call.", "Keep a buffer in case of a delayed flight."),
      p("See our [airport](/chandigarh-airport-taxi-service) and [railway station](/chandigarh-railway-station-taxi) pages for pickup details."),
    ]},
    { heading: "Wedding day shuttles", blocks: [
      p("On the day, the key is timing. A van that runs between the hotel and the venue on a loop is more efficient than many cars waiting. Share the ritual schedule, the venue address and the number of guests. We plan the vehicles and the times."),
      table(["Time", "Typical use"], [["Morning", "Guests to the venue for rituals"], ["Afternoon", "Rest and return to the hotel"], ["Evening", "Reception shuttles"], ["Late night", "Return to the hotel"]], "A sample plan; yours may differ."),
    ]},
    { heading: "Weddings outside Chandigarh", blocks: [
      p("Many families from Chandigarh travel to weddings in Jaipur, Delhi or the hills. A van keeps the party together. The indicative base distance charge for a 500 km route each way is below. See our [Chandigarh to Jaipur cab service](/chandigarh-to-jaipur-cab-service) page."),
      roundTripFares(500),
    ]},
    { heading: "How to book wedding transport", blocks: [
      ol("Send the dates, the venues and the number of guests.", "Share the arrival details and the ritual schedule.", "We propose the vehicles and the timings.", "Pay the 15% advance to confirm.", "Receive the driver details before the event."),
      p("Book early for the main wedding season, which falls in the cooler months."),
    ]},
  ],
  faqs: [
    { question: "Do you provide decorated wedding cars?", answer: "No. We provide cars and drivers only. Decoration is arranged separately by the family or a florist." },
    { question: "Can I book vans for guests?", answer: "Yes. A Tempo Traveller seats up to twelve, at a published rate of ₹26 per km." },
    { question: "Can you pick up guests from the airport and station?", answer: "Yes. Share the flight or train details, and we plan the pickups." },
    { question: "Is a Hycross available?", answer: "On request, subject to date. We check and confirm before you pay." },
    { question: "How far ahead should I book?", answer: "As early as you can, especially in the main wedding season." },
    { question: "What is the advance?", answer: "A 15% advance confirms the booking." },
    { question: "Can you do a shuttle between the hotel and the venue?", answer: "Yes. Share the schedule and the number of guests." },
    { question: "Can you travel to a wedding in another city?", answer: "Yes. Share the route and the dates, and we quote the full distance." },
    { question: "Are tolls and parking included?", answer: "They are shown as separate lines at current rates, so you see each item before you pay." },
    { question: "Can I change the schedule on the day?", answer: "Small changes are fine. Extra distance or time is charged at the published rate, and we tell you before you commit." },
  ],
})
