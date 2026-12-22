import { p, h3, ol, table, type Section } from "@/src/data/enUsCluster/types"

import type { GuestPhoto } from "@/src/data/intlPhotos"

export const MUMBAI_HERO: GuestPhoto = { src: "/mumbai-photos/toyota-innova-white-cab-mumbai-v3.webp", width: 730, height: 404, caption: "A white Toyota Innova for city and outstation trips", alt: "White Toyota Innova cab available for Mumbai airport, city and outstation trips" }

/** Section index -> photo shown beside that section. */
export const MUMBAI_PHOTOS: Record<number, GuestPhoto> = {
  3: { src: "/mumbai-photos/marine-drive-mumbai-night-traffic.jpg", width: 738, height: 366, caption: "Marine Drive, South Mumbai, at dusk", alt: "Marine Drive in Mumbai at dusk with light trails from traffic along the curve of the bay" },
  8: { src: "/mumbai-photos/tempo-traveller-interior-seats-led-lights.jpg", width: 900, height: 1200, caption: "Inside a Tempo Traveller for groups", alt: "Interior of a Tempo Traveller with rows of leather seats and ceiling lights, for group travel from Mumbai" },
  9: { src: "/mumbai-photos/gateway-of-india-mumbai-aerial-view.jpg", width: 678, height: 452, caption: "Gateway of India, Colaba", alt: "Aerial view of the Gateway of India in Colaba, Mumbai, with boats in the harbour" },
}

export const MUMBAI = {
  path: "/cab-service-in-mumbai",
  metaTitle: "Cab Service in Mumbai: Airport, Local & Outstation Taxi",
  metaDescription:
    "Book a cab in Mumbai for airport transfers, city trips and outstation travel to Pune, Nashik and Shirdi. Written fare, driver details before pickup, 24x7 help.",
  h1: "Cab Service in Mumbai",
  h1Tagline: "Airport, City and Outstation Taxi",
  intro:
    "Mumbai is a long, narrow city where the same 10 km can take about twenty minutes late at night and several times longer at the evening peak. A pre-booked cab with a driver who knows the sea links, the highways and the airport pickup zones takes most of that guesswork away. Go India Cab arranges airport transfers, local trips and outstation journeys from Mumbai, with the fare and the driver's details shared before you travel.",
  quick: {
    q: "How do I book a reliable cab in Mumbai?",
    a: "Enter your pickup, drop and date in the search box, pick a vehicle and read the **fare breakup**. Tolls, parking and any driver allowance are listed separately. For airport rides, share your **flight number and terminal** so the pickup matches your landing time. You receive the driver's name, phone number and car plate before the trip.",
  },
}

export const mumbaiSections: Section[] = [
  {
    heading: "What Go India Cab does in Mumbai",
    blocks: [
      p("Go India Cab is a cab and taxi booking service. You tell us where you are going, we show a fare and a vehicle, and a driver takes you there. That covers **airport pickups and drops**, **local trips inside Mumbai and Navi Mumbai**, **hourly rentals** and **outstation journeys** such as Mumbai to Pune, Nashik or Shirdi."),
      p("People who search for travel booking services in Mumbai sometimes expect flights, hotels and holiday packages in the same place. We do not sell those. We handle the ground transport, so you can book your flight and hotel anywhere and leave the cab to us. Our general [outstation taxi routes](/taxi) and [popular routes](/popular-routes) pages show how the same booking works for other cities."),
      p("Every booking follows the same steps: a written fare in rupees before you pay, a named driver and a car plate before you travel, and a team that answers by phone and WhatsApp at any hour."),
    ],
  },
  {
    heading: "Ways to get around Mumbai, and where a booked cab fits",
    blocks: [
      p("Mumbai has more transport choices than most Indian cities, and each one suits a different moment. The table compares the common ones honestly, so you can pick what fits your trip."),
      table(
        ["Option", "Works best for", "Watch out for"],
        [
          ["Local train", "Solo travel along the Western, Central and Harbour lines at rush hour", "Crowds with luggage; stations far from some hotels"],
          ["Black-and-yellow taxi", "Short hops in South Mumbai, hailed on the street", "Metered fares, no advance fare, hard to find at night in the suburbs"],
          ["App-based cab", "Quick rides when you are already in the city", "Surge pricing at peak hours and in the rain; pickup spots at the airport"],
          ["Pre-booked cab with driver", "Airport runs, a full day of meetings, family trips, outstation travel", "Needs a booking ahead of time"],
        ],
        "A general comparison; prices change by hour, season and route."
      ),
      p("A pre-booked cab is not always the cheapest choice for a short hop, and that is fine. It earns its place when the stakes are higher: an early flight, a client meeting you cannot be late for, grandparents with suitcases or a long drive out of the city."),
    ],
  },
  {
    heading: "Airport transfers: Terminal 1, Terminal 2 and the Navi Mumbai airport",
    blocks: [
      p("Chhatrapati Shivaji Maharaj International Airport (BOM) has two terminals. **Terminal 2** handles international flights and many domestic ones, and **Terminal 1** serves other domestic flights. They are separate buildings, so always check the terminal printed on your ticket before you give us the pickup point. Mumbai now also has a second airport at Navi Mumbai, so confirm which airport your airline uses."),
      p("For arrivals, share your flight number. We track the landing time, and your driver is told when to leave. The pickup point inside the airport can change, because the airport authority moves ride zones from time to time. Your driver's phone number is in your confirmation, so a quick call or WhatsApp message settles the exact spot."),
      table(
        ["From Mumbai airport to", "Distance (approx.)", "Driving time", "Notes"],
        [
          ["Juhu and Vile Parle", "5–9 km", "15–30 min", "Short, but busy at rush hour"],
          ["Bandra Kurla Complex", "6–10 km", "20–45 min", "Slows sharply on weekday evenings"],
          ["Powai", "10–14 km", "30–60 min", "Via the Jogeshwari–Vikhroli road or the highway"],
          ["Lower Parel and Worli", "18–22 km", "40–80 min", "Faster at night and via the sea link"],
          ["Nariman Point and Colaba", "26–32 km", "50–100 min", "Allow extra time in the monsoon"],
          ["Thane", "25–30 km", "50–90 min", "Eastern Express Highway traffic"],
          ["Vashi and Navi Mumbai", "25–35 km", "50–90 min", "Longer if you cross the creek at peak time"],
        ],
        "Approximate times; they depend on the hour, the weather and your exact address."
      ),
      p("For flights at odd hours, a booked cab is the calmest choice. Landing at 2 AM and walking out to a driver who is already there beats searching for a ride in a queue."),
    ],
  },
  {
    heading: "Local cabs inside Mumbai: planning a day around the traffic",
    blocks: [
      p("Mumbai's geography decides the day. The city runs north to south along a thin peninsula, and almost every main road follows that line. Three belts matter: **South Mumbai** (Colaba, Fort, Nariman Point), the **business and mill districts** (Lower Parel, Worli, Dadar, Bandra Kurla Complex) and the **suburbs** (Bandra to Borivali on the west, Powai to Mulund on the east)."),
      p("Travel against the main flow where you can. In the morning traffic heads toward the business districts, and in the evening it heads back out to the suburbs. A meeting in Andheri at 10 AM from a hotel in Colaba takes far longer than the same trip at 7 AM, so we usually suggest an earlier start. If you book a local package, the driver keeps the car with you between stops."),
      p("Here is how a day of five meetings usually works for visitors:"),
      ol(
        "**7:30 AM:** Pickup at the hotel. Go north before the roads fill up.",
        "**9:00 AM:** First meeting in Bandra Kurla Complex. The driver waits at the nearest legal parking.",
        "**12:00 PM:** Drive to Lower Parel for a lunch meeting. This is a short hop, but allow 40 minutes.",
        "**3:00 PM:** Meet in Andheri East. Leave by 5 PM at the latest if you need to cross back to the south.",
        "**6:00 PM:** Head back before the evening peak, or stay put and take a late dinner."
      ),
      p("If you only need a car for a few hours, ask about **hourly rentals** in the Hourly Rentals tab of the search box. It is the simplest way to run errands, visit relatives or tour the city without paying for a full day."),
    ],
  },
  {
    heading: "Outstation cabs from Mumbai: Pune, Nashik, Shirdi and more",
    blocks: [
      p("Maharashtra's main highways start in Mumbai, and a private cab suits them well. You leave from your door, load your bags once and stop where you want. One-way and round-trip bookings are both possible. Tell us the route, the date and whether you plan to return."),
      table(
        ["Route", "Distance (approx.)", "Driving time", "Good to know"],
        [
          ["Mumbai to Lonavala", "85 km", "2–2.5 hrs", "Via the Mumbai–Pune Expressway; weekends are slow"],
          ["Mumbai to Pune", "150 km", "3–4 hrs", "The expressway is 94.5 km, tolled and fast outside peak hours"],
          ["Mumbai to Alibag", "95–105 km by road", "2.5–3.5 hrs", "Or take the ferry and hire a car on the other side"],
          ["Mumbai to Nashik", "165–175 km", "3.5–5 hrs", "Kasara ghat can slow trucks and cars"],
          ["Mumbai to Shirdi", "240–250 km", "5.5–7 hrs", "Via Nashik; start early for a darshan"],
          ["Mumbai to Mahabaleshwar", "260 km", "6–7 hrs", "Hill road, best avoided after dark in the monsoon"],
          ["Mumbai to Surat", "280 km", "5–6 hrs", "Highway toward Gujarat"],
          ["Mumbai to Goa", "590 km", "10–12 hrs", "Better as a two-day journey with an overnight stop"],
        ],
        "Approximate road distances and times; roadworks, festivals and the weather can add time."
      ),
      p("Fares for outstation trips depend on the distance, the vehicle and whether the driver has to return empty. Your quote shows the kilometers, the driver allowance, tolls and parking, so you can compare it with any other quote on equal terms."),
    ],
  },
  {
    heading: "Sea links, expressways and tolls",
    blocks: [
      p("Mumbai's best roads are bridges and expressways, and most of them charge a toll. Knowing them helps you understand why a route is quick one day and slow the next."),
      ol(
        "**Bandra–Worli Sea Link:** a 5.6 km cable-stayed bridge that links the western suburbs with Worli and South Mumbai. It saves time at most hours, and it is tolled.",
        "**Mumbai Trans Harbour Link (Atal Setu):** a 21.8 km sea bridge from Sewri to Chirle that connects South Mumbai with Navi Mumbai and the road toward Pune and Raigad. It is tolled and usually the quickest way to cross the bay.",
        "**Coastal Road:** a road along the shoreline from Marine Drive toward Worli that gives South Mumbai a fast northbound option outside peak hours.",
        "**Western and Eastern Express Highways:** the two main north–south roads. They are free, but slow at rush hour.",
        "**Mumbai–Pune Expressway:** a tolled, access-controlled road toward Lonavala and Pune."
      ),
      p("Toll amounts are revised from time to time, so we do not print a number here that might go out of date. Your fare breakup lists tolls separately, using the current rates, and the driver pays them on the way. Parking at airports, hotels and tourist sites is also listed so nothing arrives as a surprise at the end of the ride."),
    ],
  },
  {
    heading: "When to travel: peak hours, monsoon and festivals",
    blocks: [
      p("**Rush hours** are roughly 8:30 to 11:30 AM and 5:30 to 9:30 PM on weekdays. Many people in Mumbai simply plan around them: they start early, eat lunch late and travel after the evening peak. Late at night the city is much quicker, and an airport run at 1 AM can take a third of the daytime time."),
      p("**The monsoon** runs from June to September. Heavy rain slows everything, and some low-lying areas, including parts of Sion, Kurla and Hindmata, can flood for a few hours after a downpour. Allow extra time for any flight or train, and tell the driver if you must be somewhere by a fixed hour. Boats to Elephanta Caves usually stop running in the rainy months."),
      p("**Festivals** reshape the roads. During Ganesh Chaturthi in August or September, processions and immersion days close or crowd many streets, especially around Girgaon, Lalbaug and the beaches. Navratri, Diwali and Dahi Handi bring their own crowds. Book early for these dates, and ask us about road closures on your route."),
      p("The best months for visiting are November to February, when the weather is dry and mild. March to May is hot and humid, but quieter."),
    ],
  },
  {
    heading: "How to choose the best taxi service in Mumbai",
    blocks: [
      p("Rankings of the best taxi service in Mumbai vary by who writes them and what they sell. A better approach is to test any service against a short list of questions, whether you choose us or someone else."),
      ol(
        "**Is the fare in writing before you pay?** A quote you can screenshot protects you if a driver later asks for more.",
        "**Does it list tolls, parking, driver allowance and taxes separately?** Hidden extras are the main reason cab prices differ from the final bill.",
        "**Do you get the driver's name, phone number and car plate in advance?** This matters most for night arrivals and for women traveling alone.",
        "**Is the vehicle named?** A promise of an air-conditioned car is vague. A sedan, Ertiga or Innova Crysta is clear.",
        "**Does someone answer at night?** Flights, weather and meetings do not follow office hours.",
        "**What happens if your flight is late or the plan changes?** Ask before you pay.",
        "**What do other travelers say?** Go India Cab's Google rating is 4.9 from more than 500 reviews, and you can read them before you decide."
      ),
      p("Use the same list for any provider you are considering. A service that answers these seven questions clearly is usually the better choice, whatever its name."),
    ],
  },
  {
    heading: "Business and group travel",
    blocks: [
      p("Mumbai's offices are spread across Bandra Kurla Complex, Lower Parel, Nariman Point, Andheri–SEEPZ, Powai and Navi Mumbai, and the distance between them is bigger than it looks. A driver who waits between meetings saves a lot of time and the stress of finding a ride in a crowded area."),
      p("For teams, tell us the number of people and bags. An Ertiga or Innova Crysta suits small groups with laptops and luggage. Larger groups for weddings or events can ask about a Tempo Traveller, like the one in the photo, and we will confirm availability for your date. If you are traveling for work and need a particular type of invoice, say so at the time of booking."),
    ],
  },
  {
    heading: "A first-day sightseeing plan for visitors",
    blocks: [
      p("If you have one day in Mumbai, a car with a driver covers more than a day of ride-hailing, because you do not queue at each stop. This route runs south to north and avoids doubling back:"),
      ol(
        "**Morning in the south:** Gateway of India and Colaba Causeway, and a walk past the heritage buildings near the Chhatrapati Shivaji Maharaj Terminus.",
        "**Late morning:** Marine Drive and Chowpatty, then lunch in the Fort or Kala Ghoda area.",
        "**Afternoon:** Haji Ali Dargah, reached by a causeway that is closed at high tide, and the Siddhivinayak Temple in Prabhadevi.",
        "**Evening:** Bandra Fort and Bandstand for the sunset, then dinner in Bandra or Juhu."
      ),
      p("If you add the Elephanta Caves, keep the morning free for the ferry from the Gateway of India. Sanjay Gandhi National Park and the Kanheri Caves in Borivali make a separate half-day trip."),
    ],
  },
  {
    heading: "How booking works",
    blocks: [
      ol(
        "Enter your pickup, drop, date and time in the search box at the top of the page, or send the details on WhatsApp.",
        "Choose the trip type (airport, local, hourly or outstation) and a vehicle.",
        "Read the fare breakup, then pay the advance to confirm.",
        "Share your flight number if it is an airport ride.",
        "Receive the driver's name, phone number and car plate before your trip."
      ),
      p("You can call us on the number at the top of the page or message us on WhatsApp at any time. If your plan changes, tell us as early as you can and we will adjust the pickup. For visitors from abroad, our [international travelers page](/international-cab-service) explains how we work with overseas guests."),
    ],
  },
]

export const mumbaiFaqs = [
  { question: "How can I book a cab in Mumbai with Go India Cab?", answer: "Enter your pickup, drop, date and time in the search box, choose a vehicle and pay the advance. You can also call or message us on WhatsApp. You get the driver's name, phone number and car plate before the trip." },
  { question: "Can I book a cab from Mumbai airport?", answer: "Yes. Share your flight number and terminal, either Terminal 1 or Terminal 2. We track the landing time, and your driver's number is in your confirmation so you can agree the exact meeting spot." },
  { question: "How long does it take to go from Mumbai airport to South Mumbai?", answer: "About 50 to 100 minutes for Colaba and Nariman Point, depending on the hour and the weather. Late at night it can take well under an hour." },
  { question: "Which is the best taxi service in Mumbai?", answer: "The best choice is the one that gives a written fare, lists tolls and parking separately, names the driver and vehicle in advance and answers at night. Use that checklist to compare any provider." },
  { question: "Do you offer outstation cabs from Mumbai to Pune, Nashik and Shirdi?", answer: "Yes. Tell us the route, date and whether you want a one-way or round trip. The quote shows kilometers, driver allowance, tolls and parking." },
  { question: "How far is Pune from Mumbai by road?", answer: "About 150 km, which takes three to four hours on the Mumbai–Pune Expressway outside peak hours." },
  { question: "Are tolls on the sea links included in the fare?", answer: "Tolls are listed separately in your fare breakup at the current rates. Check the breakup before you confirm." },
  { question: "Is it difficult to get a cab in Mumbai in the rain?", answer: "Demand rises and roads slow down in heavy rain, especially from June to September. Pre-booking and leaving extra time are the safest approach." },
  { question: "Do you sell flights, hotels or holiday packages?", answer: "No. Go India Cab handles cab and taxi bookings only, so you can plan flights and hotels as you wish." },
  { question: "Can I rent a cab by the hour in Mumbai?", answer: "Yes. Use the Hourly Rentals tab in the search box to see the options and fares for your date." },
]
