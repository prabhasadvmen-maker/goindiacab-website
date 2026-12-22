import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER } from "./helpers"

export const LOCAL_TAXI = mk({
  slug: "local-taxi-service-in-chandigarh",
  name: "Chandigarh local taxi",
  h1: "Book a Local Taxi in Chandigarh by the Ride or by the Hour",
  tagline: "Point-to-Point and Hourly Cabs",
  metaTitle: "Local Taxi in Chandigarh: Hourly & Point-to-Point",
  metaDescription: "Book a local taxi in Chandigarh for errands, meetings, shopping and hospital visits. Choose point-to-point or hourly, see the car and fare, then confirm.",
  keywords: ["local taxi service in chandigarh", "chandigarh local cab", "hourly cab chandigarh", "taxi in chandigarh sector", "chandigarh city taxi booking"],
  intro: "A local taxi in Chandigarh sounds like the simplest cab there is, and in most cities it is. Here the sectors are laid out in a grid, the roads are wide and the traffic is calmer than in Delhi, so many visitors assume they can wave down any car. In practice you often wait, and the grid hides one trap: two addresses that look close on a map can sit on opposite sides of a long sector road. This page explains how local taxi booking works in Chandigarh, when to choose a point-to-point ride and when an hourly car is better, and what the ride usually involves from pickup to drop.",
  quick: { q: "How do I book a local taxi in Chandigarh?", a: "Open the search box, choose **Hourly Rentals** if you have several stops or a one-way ride if you have one, enter the pickup sector and your drop, and read the **fare lines** before you confirm. Your driver's name, phone number and car plate come before the ride." },
  cover: COVER.chd,
  mapTo: "Chandigarh+Sector+17",
  mapFrom: "Chandigarh+Railway+Station",
  mapTitle: "Chandigarh Sectors Map",
  ctaLabel: "Book a Local Taxi",
  serviceName: "Local taxi service in Chandigarh",
  crumb: "Local taxi service in Chandigarh",
  vehiclesTitle: "Cars for Local Trips in Chandigarh",
  faqTitle: "Local taxi in Chandigarh: frequently asked questions",
  offers: ["Point-to-point taxi", "Hourly cab rental", "Shopping and errand cab", "Hospital visit cab"],
  photos: { 2: CP.guestsDriver, 6: CP.seatsTan },
  links: ["chandigarh-airport-taxi-service", "chandigarh-sightseeing-taxi", "chandigarh-tricity-cab-service", "chandigarh-railway-station-taxi", "corporate-taxi-service-in-chandigarh", "sedan-taxi-in-chandigarh"],
  sections: [
    { heading: "What a local taxi in Chandigarh covers", blocks: [
      p("A local taxi is any ride that stays inside the tricity of Chandigarh, Mohali and Panchkula and ends the same day. It is a different product from an outstation cab. The meter does not run to a distant city, the driver goes home at night, and the price follows either the distance between two points or the number of hours the car stays with you."),
      ol(
        "**Point-to-point ride.** One pickup and one drop, such as a hotel in Sector 35 to a meeting in Industrial Area.",
        "**Hourly rental.** A car that stays with you for a set number of hours and visits several places.",
        "**Half-day and full-day plan.** A longer hourly booking that suits a family on a shopping day or a business visitor with back-to-back calls.",
        "**Recurring ride.** The same pickup at the same time on several days, for example a patient visiting a clinic."
      ),
      p("Go India Cab is a booking platform, so you see the car and the fare lines first and a driver is assigned to your booking afterwards. For trips that leave the tricity, see our page on [outstation cabs from Chandigarh](/outstation-cab-from-chandigarh)."),
    ]},
    { heading: "Point-to-point or hourly: which should you choose?", blocks: [
      p("The choice depends on how many times you will get out of the car. If you have one destination and will not need the car again, a point-to-point ride is simpler. If you have three or more stops, or you cannot predict how long each will take, an hourly car is usually better because you are not rebooking after every errand."),
      table(["Your plan", "Better choice", "Why"], [
        ["One meeting and back to the hotel", "Point-to-point", "One fare for one leg; no idle time to pay for"],
        ["Three or four shops in Sector 17, 22 and Elante", "Hourly", "The car waits while you shop, and you do not hunt for parking"],
        ["Hospital appointment with unknown waiting time", "Hourly or half-day", "You are not stranded if the consultation runs late"],
        ["Daily office commute for a week", "Recurring point-to-point", "Same time, same route, easier to plan"],
        ["Airport drop in the morning", "Point-to-point", "A fixed time and distance; see the airport taxi page"],
      ], "Choose by the number of stops, not by the distance."),
      p("When you open the search box, the Hourly Rentals tab lets you compare plans for your date. If you are unsure, send us your list of stops on WhatsApp and we will suggest the better option."),
    ]},
    { heading: "How Chandigarh's sector grid affects your ride", blocks: [
      p("Chandigarh was planned in rectangular sectors, each roughly 800 by 1,200 meters, separated by wide roads that run in a numbered pattern. Sectors 1 to 30 lie in the older part of the city, and Sectors 31 to 47 spread south. Mohali and Panchkula continue the grid on either side. For a visitor this makes navigation easy once you learn the logic, but it also creates three practical problems."),
      h3("Similar addresses, long distances"),
      p("Sector 35 and Sector 45 sound close but are separated by several kilometers. Always give the driver the sector number, the house or booth number and a landmark, such as a market, a school or a temple."),
      h3("One-way internal roads"),
      p("Inside markets such as Sector 17 Plaza and Sector 22, many roads are pedestrian or one-way. The driver will often drop you at the nearest road and wait nearby. Tell him roughly how long you will be, so that he can park in a legal spot."),
      h3("Roundabouts instead of signals"),
      p("Chandigarh uses roundabouts at many junctions, which keeps traffic moving but can confuse a stranger. A local driver knows which roundabout to take, and which exits close at peak hours."),
    ]},
    { heading: "Typical local routes and how long they take", blocks: [
      p("The figures below are approximate for normal traffic. Peak hours in the mornings and evenings add time, especially around Sector 17, the Tribune Chowk and the Zirakpur side."),
      table(["Ride", "Approximate distance", "Usual drive time"], [
        ["Sector 17 to Rock Garden", "about 5 to 6 km", "15 to 25 minutes"],
        ["Sector 17 to Elante Mall", "about 8 to 10 km", "20 to 35 minutes"],
        ["Chandigarh to Mohali Phase 8", "about 10 to 12 km", "25 to 40 minutes"],
        ["Chandigarh to Panchkula Sector 5", "about 8 to 10 km", "20 to 35 minutes"],
        ["Sector 22 to PGIMER area", "about 8 to 10 km", "20 to 35 minutes"],
        ["Chandigarh Sector 17 to Zirakpur", "about 14 to 16 km", "30 to 50 minutes"],
      ], "Approximate figures; traffic and road works change the time."),
    ]},
    { heading: "A sample day by local taxi", blocks: [
      p("To see how an hourly booking works, picture a visitor with a Saturday free. The car comes to the hotel at nine. The first stop is the Rock Garden, which is quieter in the morning. By eleven the family drives to Sukhna Lake for a walk, and by one they are at a restaurant in Sector 17. The afternoon goes to shopping in Sector 22 and a visit to the Rose Garden, and the evening ends at Elante Mall before the drop at the hotel."),
      p("That day covers perhaps 45 to 60 km inside the city. A single hourly or full-day booking suits it better than six separate rides, because the driver waits at each stop, keeps your bags in the boot and knows where to park. For a fuller plan of the same day, see our [Chandigarh sightseeing taxi](/chandigarh-sightseeing-taxi) page."),
    ]},
    { heading: "Parking, waiting and drop points", blocks: [
      p("Parking is the hidden limit on any city cab trip. In Chandigarh, the major markets have paid parking lots that fill by late morning, and some sectors have strict no-parking stretches. A driver who knows the city picks the lot closest to your destination and tells you where he will wait."),
      ol(
        "Give the driver an estimate of your waiting time at each stop.",
        "Keep his phone number saved, and call when you are ready, instead of walking back to look for the car.",
        "Expect parking charges at paid lots; they appear on your fare lines when they apply.",
        "For hospitals and large campuses, ask which gate is best for pickup, because several are closed to private vehicles at certain hours."
      ),
    ]},
    { heading: "Local taxi for hospital visits and family care", blocks: [
      p("Chandigarh is a major medical centre for Punjab, Haryana, Himachal and beyond. Patients and attendants arrive from several states and need a ride that is reliable, calm and on time. The same applies to elderly relatives going for a check-up."),
      p("If you are booking for a patient, tell us at the time of booking. We note the pickup point, the appointment time and whether the passenger needs a hand getting in and out. A sedan or an Ertiga with easy steps is usually better than a low car. Ask for a driver who can wait, because outpatient visits rarely finish on time."),
    ]},
    { heading: "Business use: meetings, factories and offices", blocks: [
      p("The Industrial Area, the Mohali IT City and the offices of Sector 17 and Sector 34 draw a steady stream of business visitors. A local taxi with a driver who waits is faster than ordering a new car after each meeting. For regular needs, we can quote the same pickup at the same time on several days."),
      p("If your company needs a monthly arrangement or consolidated billing, please contact us first so that we can tell you whether it can be arranged. Our [corporate taxi service in Chandigarh](/corporate-taxi-service-in-chandigarh) page explains how business bookings are handled."),
    ]},
    { heading: "Choosing a vehicle for local trips", blocks: [
      table(["Car", "Suits", "Worth knowing"], [
        ["Sedan", "1 to 3 people, business and errands", "Easiest to park in the markets"],
        ["Ertiga or Carens", "A family of up to 6", "Room for shopping bags and a stroller"],
        ["Innova Crysta", "Elders and a long city day", "Higher seat and easy entry"],
        ["Tempo Traveller", "Groups of 9 to 12", "Useful for a family event or a school visit"],
      ], "We confirm the exact car when your booking is accepted."),
      p("For a first-time visitor, a sedan or an Ertiga is the most practical choice. For details of the car classes, see our [sedan taxi in Chandigarh](/sedan-taxi-in-chandigarh) page."),
    ]},
    { heading: "What the fare shows", blocks: [
      p("Local taxi fares depend on the plan you choose. A point-to-point ride is priced on distance, and an hourly booking is priced on the plan for the hours and kilometers you select. The quote lists the following separately."),
      ol(
        "**The base charge** for the distance or the hours you choose.",
        "**Extra hours or kilometers** if you go beyond the plan.",
        "**Parking** at paid lots, where it applies.",
        "**Waiting time** at stops, if it is outside the plan.",
        "**Night charge** for very late rides, always shown in advance.",
        "**GST** as applicable."
      ),
      p("Because plans change with the date and the car, we do not print a local fare on this page. Enter your pickup and drop in the search box, and the fare appears before you pay."),
    ]},
    { heading: "Safety, women travelers and late-night rides", blocks: [
      p("Chandigarh is generally considered a safe and orderly city, but a few simple habits make any cab ride better. Share the driver's name, phone number and car plate with someone you trust. Check the plate when the car arrives. Keep your phone charged and use the support number if the plan changes."),
      p("For late-night rides, tell us your pickup and drop in advance and ask for a night-friendly arrangement. Our team answers by phone and WhatsApp, and if you feel uncomfortable at any point, call us and we will help."),
    ]},
    { heading: "How to book your local taxi", blocks: [
      ol(
        "Enter the pickup sector or landmark and the drop in the search box.",
        "Choose point-to-point or the Hourly Rentals tab, and pick the car.",
        "Read the fare lines and pay the advance to confirm.",
        "Add any special request, such as a child seat or a wait at a hospital gate.",
        "Receive the driver's name, phone number and car plate before the ride."
      ),
      p("You can also call or message us on WhatsApp. For airport rides, see our [Chandigarh airport taxi service](/chandigarh-airport-taxi-service) page, and for the whole picture, visit the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page."),
    ]},
  ],
  faqs: [
    { question: "How do I book a local taxi in Chandigarh?", answer: "Enter your pickup and drop in the search box, choose point-to-point or hourly, pick a car and pay the advance. You can also message us on WhatsApp, and we reply with the car and the fare lines." },
    { question: "Is an hourly cab available in Chandigarh?", answer: "Yes. Choose the Hourly Rentals tab in the search box to compare plans for your date. An hourly car suits a day with several stops, because the driver waits while you finish each errand." },
    { question: "Which is better for shopping, a point-to-point or an hourly cab?", answer: "An hourly cab is usually better. You will visit several shops, the driver keeps your bags in the car and you avoid searching for parking at every stop." },
    { question: "Can I book a local taxi from Chandigarh to Mohali or Panchkula?", answer: "Yes. Rides inside the tricity are treated as local trips. Give the sector or phase number and a landmark so that the driver can find the exact address." },
    { question: "Can I book a cab for a hospital visit in Chandigarh?", answer: "Yes. Tell us the appointment time and whether the passenger needs help getting in and out. We suggest a sedan or Ertiga with easy steps and a driver who can wait." },
    { question: "How much is a local taxi in Chandigarh?", answer: "The fare depends on the plan, the car and the date. Enter your pickup and drop in the search box, and the fare lines appear before you pay. We do not print a fixed local fare on this page." },
    { question: "Are parking charges included in the fare?", answer: "Parking at paid lots is shown as a separate line in the fare breakup when it applies, so you see it before you pay." },
    { question: "Can I book the same taxi for several days?", answer: "Yes. For a recurring pickup at the same time, send us the dates and the route, and we will quote the plan and assign a driver for it." },
    { question: "Do you offer late-night local taxis in Chandigarh?", answer: "Yes. Tell us your pickup, drop and time in advance. A night charge may apply for very late rides, and it is always shown before you confirm." },
    { question: "Which car is best for a family in Chandigarh?", answer: "An Ertiga or Carens suits a family of up to six, with room for bags. A sedan is enough for up to three people. For elders, an Innova Crysta has a higher seat and easier entry." },
  ],
})
