import { p, ol, table } from "@/src/data/enUsCluster/types"
import { CHD_PAGES, CLUSTER_TITLES, chdHref, type ClusterId } from "@/src/data/chd/registry"
import { CP } from "./photos"
import type { CityPageData } from "./types"

export const CHANDIGARH: CityPageData = {
  path: "/popular-routes/best-cab-service-in-chandigarh",
  name: "Chandigarh",
  state: "Chandigarh (Union Territory)",
  metaTitle: "Best Cab Service in Chandigarh: Airport, Local & Hill Taxi",
  metaDescription:
    "Book the best cab service in Chandigarh for airport pickups, tricity sightseeing, hill trips and weddings. Clear fares, verified drivers, 4.9 Google rating.",
  keywords: ["best cab service in chandigarh", "cab service in chandigarh", "chandigarh taxi service", "chandigarh airport taxi", "chandigarh local taxi", "tricity cab service", "outstation cabs in chandigarh"],
  h1: "Chandigarh Cab Service for City and Hill Trips",
  h1Tagline: "Airport, Local and Outstation Taxi",
  intro:
    "Chandigarh was designed on paper before it was built, and that shows in the way it works for a visitor. The roads are wide, the sectors are numbered, and the city runs into Mohali and Panchkula without a clear line between them. What the plan did not solve is distance: the airport is on one edge, the hills start at another, and a day of sightseeing can cover three towns. Go India Cab books airport transfers, railway and bus-stand pickups, tricity sightseeing days, weddings and hill trips from Chandigarh, with the fare written down before you pay and your driver's details sent before the ride.",
  quick: {
    q: "How do I book a reliable taxi in Chandigarh?",
    a: "Enter your pickup, drop, date and time, choose a **sedan, Ertiga, Innova Crysta or Tempo Traveller**, and pay a **15% advance** to confirm. Your driver's name, number and car plate reach you before the ride. Go India Cab holds a **4.9 Google rating from more than 500 reviews**, and our published outstation rates start at **₹11 per km** for a sedan.",
  },
  hero: CP.innova,
  photos: { 3: CP.tempoPink, 9: CP.guestsDriver },
  layout: "route",
  route: {
    badge: "Go India Cab – Chandigarh",
    cover: { src: "/popular-outstation/chandigarh-1-scaled-1.jpg.webp", alt: "Chandigarh cab service for airport, local sightseeing and hill trips – Go India Cab" },
    moreHref: "/chandigarh-tricity-cab-service",
    moreLabel: "Tricity cab service",
    ctaLabel: "Get Chandigarh Cab Fare",
  },
  offers: ["Airport transfer", "Tricity sightseeing cab", "Station and ISBT pickup", "Shimla and Manali taxi"],
  related: [
    { label: "Tricity cab service", href: "/chandigarh-tricity-cab-service", note: "Chandigarh, Mohali and Panchkula" },
    { label: "Chandigarh airport taxi", href: "/chandigarh-airport-taxi-service", note: "flight-tracked pickups" },
    { label: "Cab service in Ambala", href: "/cab-service-in-ambala", note: "about 45 km away" },
    { label: "Cab service in Ludhiana", href: "/cab-service-in-ludhiana", note: "about 100 km away" },
    { label: "Cab service in Amritsar", href: "/cab-service-in-amritsar", note: "about 230 km away" },
  ],
  hub: {
    heading: "Explore all Chandigarh cab guides",
    intro: "Each guide below covers one service, route, car or trip in detail, with its own planning tips.",
    groups: (Object.keys(CLUSTER_TITLES) as ClusterId[]).map((id) => ({
      title: CLUSTER_TITLES[id],
      items: CHD_PAGES.filter((x) => x.cluster === id).map((x) => ({ label: x.label, href: chdHref(x.slug) })),
    })),
  },
  sections: [
    {
      heading: "Best cab service in Chandigarh: what you can book",
      blocks: [
        p("A good cab service in Chandigarh has to cover more ground than the name suggests, because the city is the centre of a region. People book it for six main reasons."),
        ol(
          "**Airport pickup or drop.** A ride between your hotel, home or office and Chandigarh International Airport, timed to your flight.",
          "**Railway station and bus stand pickups.** A driver waiting for a train at Chandigarh Railway Station or a bus at the ISBT.",
          "**Tricity sightseeing.** A car and driver for a day across Chandigarh, Panchkula and Mohali.",
          "**Local business and hospital runs.** Meetings, college visits and hospital appointments across the sectors.",
          "**Hill trips.** Shimla, Kasauli, Manali, Dharamshala and Mussoorie by road.",
          "**Group and wedding travel.** Several cars or a Tempo Traveller for a family event."
        ),
        p("Go India Cab is a booking platform. You describe the trip, we reply with a car and a price, and a driver is assigned to your booking. Hotels, flights and holiday packages are not part of what we sell. This page is the main guide to our Chandigarh service, and each topic links to a detailed page."),
      ],
    },
    {
      heading: "How cab fares work in Chandigarh",
      blocks: [
        p("Short rides inside the tricity are quoted for your exact pickup, drop and time, so we do not print a single flat price for the city. What we do publish are the outstation rates per kilometer, which apply to trips that leave the tricity. They give you a clear way to estimate a hill or highway trip before you ask for a quote."),
        table(
          ["Car", "Seats", "Outstation rate", "Suits"],
          [
            ["Sedan (Dzire or Etios)", "4", "₹11 per km", "1 to 3 travelers, city rides and the airport"],
            ["Ertiga or Carens", "6", "₹14 per km", "Families with bags"],
            ["Innova Crysta", "6", "₹16 per km", "Hill roads, elders and long drives"],
            ["Tempo Traveller", "12", "₹26 per km", "Groups, weddings and pilgrim parties"],
          ],
          "Published outstation rates per kilometer. Tolls, parking and state charges are shown as separate lines in your quote."
        ),
        p("Round trips are charged for the full distance driven, including local running at the destination and side trips on the way. For one-way drops and hourly city packages, enter your route in the search box, and the amount appears before you pay. For the full range of city options, see our [local taxi service in Chandigarh](/local-taxi-service-in-chandigarh) page."),
      ],
    },
    {
      heading: "Chandigarh airport transfer: timing and pickup",
      blocks: [
        p("Chandigarh International Airport is at Mohali, on the south-eastern side of the tricity, roughly 12 to 15 km from the main sectors of Chandigarh. The drive is short on paper, but the airport road meets busy junctions, and the approach from Zirakpur and Panchkula can be slow at peak hours."),
        p("Give us your flight number when you book. For a departure, we plan the pickup time so that you reach the terminal with a comfortable margin, and for an arrival, the driver tracks the landing and waits at the exit. Your driver's name, phone number and car plate reach you before the ride. More detail is on our [Chandigarh airport taxi](/chandigarh-airport-taxi-service) page."),
        table(
          ["From the airport to", "Approximate distance", "Usual drive time"],
          [
            ["Chandigarh Sector 17", "about 15 km", "30 to 50 minutes"],
            ["Mohali (Phase 7 area)", "about 5 to 8 km", "15 to 30 minutes"],
            ["Panchkula", "about 20 to 25 km", "40 to 60 minutes"],
            ["Zirakpur", "about 12 km", "25 to 40 minutes"],
            ["Kasauli", "about 70 km", "1 hour 45 minutes to 2 hours 30 minutes"],
          ],
          "Approximate figures; traffic and road works change the time."
        ),
      ],
    },
    {
      heading: "Railway station and ISBT pickups in Chandigarh",
      blocks: [
        p("Chandigarh Railway Station sits on the edge of the city near Industrial Area, and the two main bus stands, the ISBT in Sector 17 and the ISBT in Sector 43, serve long-distance buses. Each has its own pickup rhythm. At the station, cars wait in a defined bay and the approach road is crowded at train times. At the bus stands, the driver keeps near the exit so that you do not have to walk with bags."),
        ol(
          "Share your train number or bus operator and the arrival time.",
          "Send a phone number that works on arrival, since stations are noisy.",
          "Tell us the number of bags, so that we send a car with room.",
          "For late-night arrivals, mention it, and the driver waits near the exit."
        ),
        p("See our [Chandigarh railway station taxi](/chandigarh-railway-station-taxi) page for how we handle delayed trains and early arrivals."),
      ],
    },
    {
      heading: "Choosing a car in Chandigarh",
      blocks: [
        table(
          ["Car", "Suits", "Worth knowing"],
          [
            ["Sedan", "1 to 3 travelers, city rides and the airport", "Boot takes two medium suitcases; fine for Shimla with light luggage"],
            ["Ertiga or Carens", "Families of up to 6", "Extra space for bags on a hill trip"],
            ["Innova Crysta", "Hill roads, elders, long drives", "Higher seats and a steadier ride on mountain curves"],
            ["Tempo Traveller", "Groups of 9 to 12, weddings and pilgrim parties", "One vehicle for the whole group; we confirm seats and bag space"],
          ],
          "We confirm the exact car when your booking is accepted."
        ),
        p("For Manali and other long mountain routes, we recommend the Innova Crysta, because the drive is eight hours or more and the roads are twisty. For plains routes such as Ambala, Patiala or Ludhiana, a sedan or an Ertiga is enough. A Hycross is available on request, and we confirm it once we know your date."),
      ],
    },
    {
      heading: "Understanding Chandigarh's sectors: where you are going",
      blocks: [
        p("Chandigarh is laid out in numbered sectors, and most visitors give an address in sector terms. Knowing the rough character of each area helps you brief the driver and judge the travel time."),
        table(
          ["Area", "What it is known for", "Cab tip"],
          [
            ["Sector 17", "The central plaza, shops, banks and restaurants", "Parking is tight; the driver can drop you at the plaza edge"],
            ["Sector 22 and 35", "Busy markets, eateries and many hotels", "Heavy traffic on festival evenings"],
            ["Sector 34 and 43", "Offices, a bus stand and a growing hotel cluster", "Good base for business travelers"],
            ["Sector 1", "Rock Garden, Sukhna Lake and the Capitol Complex", "Start early to beat the crowd"],
            ["Industrial Area and Elante", "Offices, a large mall and the railway side", "Allow extra time at weekends"],
            ["Mohali phases and IT City", "Tech offices, hospitals and the airport side", "Peak traffic at shift changes"],
            ["Panchkula sectors", "Residential colonies and the hill approach", "Link to Morni and Pinjore"],
          ],
          "A general guide; traffic varies by hour and day."
        ),
        p("Tell the driver the sector and the house or shop number, and share a live location if you can. The sector grid makes navigation easy, but two places with the same number in different cities, such as Sector 17 in Chandigarh and a phase in Mohali, confuse new visitors."),
      ],
    },
    {
      heading: "Tricity sightseeing by cab: Chandigarh, Panchkula and Mohali",
      blocks: [
        p("Visitors often plan Chandigarh as a one-day city and discover that the best sights are spread across three towns. A car with a driver who waits makes the day easy, because parking near the busiest places is limited."),
        table(
          ["Place", "Where", "Good to know"],
          [
            ["Rock Garden", "Sector 1, Chandigarh", "Sculptures made from industrial waste; best early, before the crowd"],
            ["Sukhna Lake", "Sector 1, Chandigarh", "A walk at sunrise or sunset suits the heat; boating is available"],
            ["Capitol Complex", "Sector 1, Chandigarh", "Le Corbusier's government buildings; entry is controlled, so check the access rules"],
            ["Zakir Hussain Rose Garden", "Sector 16, Chandigarh", "Best in February and March when the roses bloom"],
            ["Sector 17 Plaza", "Sector 17, Chandigarh", "The central pedestrian market, good for an evening"],
            ["Pinjore Gardens", "Panchkula district", "Mughal-style terraced gardens, about 20 km from the city"],
            ["Morni Hills", "Panchkula district", "A quiet hill area, about 40 km away"],
          ],
          "Places and distances are approximate; opening hours change, so check before you go."
        ),
        p("A good plan starts at the Rock Garden and Sukhna Lake in the morning, takes lunch in Sector 17 and ends with the Rose Garden or a drive to Pinjore. If you want hills, swap the afternoon for Morni. Our [Chandigarh sightseeing taxi](/chandigarh-sightseeing-taxi) page has longer plans."),
      ],
    },
    {
      heading: "A one-day and a two-day Chandigarh plan",
      blocks: [
        p("If you have one day, keep to the city. Start at the Rock Garden when it opens, walk Sukhna Lake in the late morning, eat in Sector 17 and finish at the Rose Garden. If you have two days, give the second day to the surroundings."),
        table(
          ["Day", "Morning", "Afternoon", "Evening"],
          [
            ["Day 1", "Rock Garden and Sukhna Lake", "Capitol Complex and a museum", "Sector 17 plaza"],
            ["Day 2", "Pinjore Gardens", "Morni Hills or Kasauli", "Elante Mall or a dhaba dinner"],
          ],
          "A sample plan; adjust it to your pace and the weather."
        ),
        p("A driver who stays with you for the day saves the repeated search for parking, and he can reorder stops if a place is crowded."),
      ],
    },
    {
      heading: "Local taxi for business, hospital and college visits",
      blocks: [
        p("Not every ride in Chandigarh is for leisure. Business travelers move between offices in Sector 17, Sector 34 and the Industrial Area. Patients and families travel to PGIMER in Sector 12 and to private hospitals in Mohali. Students and parents visit Panjab University in Sector 14 and colleges across the tricity. These trips need punctuality more than anything else."),
        ol(
          "Share the appointment time and the address, and we plan the pickup with a buffer.",
          "For hospital visits, tell us if the patient needs help getting in and out of the car.",
          "For multi-stop business days, ask for an hourly package.",
          "For regular travel, tell us the pattern, and we confirm what is possible.",
          "Keep a phone number we can call on the day."
        ),
        p("An Innova Crysta suits patients and elders because of the higher seat, and a sedan suits a single traveler with a briefcase."),
      ],
    },
    {
      heading: "Chandigarh to Shimla taxi: the hill road",
      blocks: [
        p("Shimla is the most requested hill trip from Chandigarh, about 115 km by road. The drive takes three and a half to four and a half hours, because the road climbs from Kalka through Dharampur and Solan to the ridge. The first half is a four-lane highway, and the last part is a twisty hill road with heavy traffic in the tourist season."),
        p("An early start helps, because the roads fill up later in the day, and parking in Shimla is limited. Your driver will drop you near the Mall Road, or at your hotel if the approach allows it, and wait if you have booked a round trip. Check your hotel's car access in advance, because some hotels are reached only on foot."),
        p("From Shimla, onward trips to Kufri, Narkanda and Chail are common, and a Chandigarh to Shimla round trip with a night in the hills is a classic weekend plan. In winter, check the weather and road status, because snowfall can close sections of the road for a day. Read more on our [Chandigarh to Shimla cab service](/chandigarh-to-shimla-cab-service) page."),
      ],
    },
    {
      heading: "Outstation cabs from Chandigarh: distances and drive times",
      blocks: [
        table(
          ["Route", "Approximate distance", "Usual drive time"],
          [
            ["Chandigarh to Kasauli", "about 60 km", "1 hour 30 minutes to 2 hours"],
            ["Chandigarh to Patiala", "about 65 km", "1 hour 30 minutes"],
            ["Chandigarh to Anandpur Sahib", "about 80 km", "2 hours"],
            ["Chandigarh to Shimla", "about 115 km", "3 hours 30 minutes to 4 hours 30 minutes"],
            ["Chandigarh to Ludhiana", "about 100 km", "2 hours to 2 hours 30 minutes"],
            ["Chandigarh to Amritsar", "about 230 km", "4 to 5 hours"],
            ["Chandigarh to Delhi", "about 250 km", "4 hours 30 minutes to 5 hours 30 minutes"],
            ["Chandigarh to Manali", "about 310 km", "8 to 9 hours"],
          ],
          "Approximate road distances and times; weather and traffic decide the final figure."
        ),
        p("Hill routes take longer than the distance suggests, especially in the monsoon. For Manali, we advise a full early-morning start, and an overnight halt is more comfortable than a same-day return. Our [outstation cab from Chandigarh](/outstation-cab-from-chandigarh) page lists every route we cover."),
      ],
    },
    {
      heading: "Chandigarh to Manali and the Himachal circuit",
      blocks: [
        p("The road to Manali runs through Ropar, Bilaspur, Mandi and the Kullu Valley, and it is among the most scenic drives from Chandigarh. The Kiratpur–Manali highway passes through tunnels, and the drive is long but rewarding. Expect eight to nine hours on a clear day, and more in the monsoon or after snow."),
        p("Many travelers plan a circuit that joins Manali with Kullu, Solang and Naggar, then returns through Mandi. Because hill days are long, a driver who knows the road and rests on the way makes the trip safer. Tell us the number of days and the stops you want, and we will price the full plan."),
        p("State taxes apply when you enter Himachal Pradesh, and in peak season some tourist areas have local vehicle rules. We explain how this works for your dates when you book."),
      ],
    },
    {
      heading: "Weddings, family events and group travel in the tricity",
      blocks: [
        p("The tricity hosts many weddings, and guests arrive from Delhi, Punjab, Himachal and abroad. A wedding weekend needs several cars at different times, and a late-night return is often the hardest part."),
        ol(
          "Book each airport or station arrival as a separate fare, with the flight or train number.",
          "Arrange a Tempo Traveller for the main party between the hotel and the venue.",
          "Keep one sedan or Ertiga available for errands and late returns.",
          "Share the venue, the event schedule and a number we can call."
        ),
        p("Book early between November and February, because vehicles and drivers are in short supply during the wedding season. See our [wedding car rental in Chandigarh](/wedding-car-rental-in-chandigarh) page for the details."),
      ],
    },
    {
      heading: "What the fare shows",
      blocks: [
        p("A cab quote should be easy to read. Ours lists each part on its own line, so you can check what you are paying for."),
        ol(
          "**Distance charge.** The kilometers on your route, with a daily minimum on round trips.",
          "**Driver allowance.** A daily amount when the driver stays overnight, often on hill trips.",
          "**Tolls.** Toll plazas at current rates. Rates change from time to time, so this page prints no amount.",
          "**Parking.** At the airport, Shimla and other busy centres.",
          "**State taxes.** Where a border is crossed, for example entering Himachal Pradesh.",
          "**Night driving.** An extra for very late travel, shown before you confirm.",
          "**GST.** Added as applicable."
        ),
        p("Our published outstation rates per kilometer are ₹11 for a sedan, ₹14 for an Ertiga or Carens and ₹16 for an Innova Crysta. Your final quote reflects the route, the date and the car."),
      ],
    },
    {
      heading: "Best time to visit Chandigarh and the hills",
      blocks: [
        table(
          ["Months", "What to expect", "Cab planning"],
          [
            ["February to April", "Roses bloom, pleasant days", "Good for the city and the lower hills"],
            ["May to June", "Hot plains, cool hills", "Peak season for Shimla and Manali; book early"],
            ["July to September", "Monsoon rain", "Landslides can slow hill roads; allow extra time"],
            ["October to January", "Clear skies, cold nights", "Fog on the highways in December and January; snow in the high hills"],
          ],
          "General patterns; weather and road status change daily."
        ),
        p("If you want snow, plan a January or February trip and keep a spare day. If you want the city at its best, choose February or March."),
      ],
    },
    {
      heading: "Safety, drivers and what to expect on the ride",
      blocks: [
        p("A taxi is only as good as the person driving it. Before each ride, we send you the driver's name, phone number and car plate, so that you can match them at pickup. Cars are checked for cleanliness and working air conditioning, and drivers are briefed on the pickup point and your schedule."),
        ol(
          "Verify the car plate against the details we send.",
          "Share your live trip with someone at home, especially for night rides.",
          "Tell us about any child seat, wheelchair or special need when you book.",
          "Agree on stops and waiting time before the ride begins.",
          "Call us if anything feels wrong, and we respond immediately."
        ),
        p("Our 4.9 Google rating from more than 500 reviews comes from travelers who used the service, and you can read those reviews before you book."),
      ],
    },
    {
      heading: "How to book your Chandigarh cab",
      blocks: [
        ol(
          "Type your pickup, drop, date and time into the search box.",
          "Pick a sedan, Ertiga, Innova Crysta or Tempo Traveller.",
          "Read the fare lines and pay the 15% advance to confirm.",
          "Add your flight number, the number of bags and any stop on the way.",
          "Receive your driver's name, phone number and car plate before the trip."
        ),
        p("You can also call or message us on WhatsApp. Before you book, you can read the more than 500 Google reviews behind our 4.9 rating."),
      ],
    },
  ],
  faqs: [
    { question: "Which is the best cab service in Chandigarh?", answer: "Go India Cab holds a 4.9 Google rating from more than 500 reviews. We cover airport transfers, station pickups, tricity sightseeing, weddings and hill trips, with the fare written down before you pay." },
    { question: "Can I book a cab from Chandigarh airport?", answer: "Yes. The airport is at Mohali, about 12 to 15 km from the main sectors of Chandigarh. Send your flight number, and the driver tracks the landing and waits at the exit." },
    { question: "How much does a taxi cost per km from Chandigarh?", answer: "Our published outstation rates are ₹11 per km for a sedan, ₹14 for an Ertiga or Carens, ₹16 for an Innova Crysta and ₹26 for a Tempo Traveller. Tolls and parking are listed separately." },
    { question: "Do you pick up from the railway station and ISBT?", answer: "Yes. Share your train number or bus details and the arrival time, and the driver waits near the exit with your name. Delays are handled by tracking the schedule." },
    { question: "Which places can I see in Chandigarh in one day by cab?", answer: "A common plan covers the Rock Garden, Sukhna Lake and the Capitol Complex in the morning, lunch in Sector 17 and the Rose Garden or Pinjore Gardens in the afternoon. The driver waits at each stop." },
    { question: "How long does it take to drive from Chandigarh to Shimla?", answer: "Shimla is about 115 km from Chandigarh, and the drive takes three and a half to four and a half hours. An early start helps, because the hill road and the town fill up later in the day." },
    { question: "Can I book a Chandigarh to Manali taxi?", answer: "Yes. Manali is about 310 km away and takes eight to nine hours. We suggest an Innova Crysta and an early start, and an overnight halt is more comfortable than a same-day return." },
    { question: "Are tolls and parking included in the fare?", answer: "They appear as separate lines in the fare breakup at current rates, so you see each item before you pay. A state charge is added when your route crosses a state border." },
    { question: "Which car is best for a family trip from Chandigarh?", answer: "An Innova Crysta suits a family on hill roads because of its higher seats and steady ride. An Ertiga works for up to six people. A sedan is fine for up to three with light luggage." },
    { question: "Do you provide a Tempo Traveller for weddings in Chandigarh?", answer: "Yes. A Tempo Traveller seats up to twelve. Send the number of guests, the bags and the dates, and we confirm the vehicle and the fare. Book early in the winter wedding season." },
    { question: "How much advance do I pay to confirm a booking?", answer: "The booking advance is 15% of the fare. You see the full fare lines before you pay, and your driver's details reach you before the ride." },
  ],
}
