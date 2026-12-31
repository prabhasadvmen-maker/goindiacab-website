import { p, h3, ol, table, type ClusterPage } from "./types"
import { PHOTO, TPH } from "./photos"
import { WA, localRatesTable } from "./shared"

export const pagesA: ClusterPage[] = [
  // 1 ─────────────────────────────────────────────────────────────
  {
    slug: "delhi-airport-taxi-for-us-travelers",
    navTitle: "Delhi airport taxi for US travelers",
    navNote: "Terminal 3 pickup, late-night arrivals and the drive to your hotel",
    metaTitle: "Delhi Airport Taxi for US Travelers – Terminal 3 Pickup",
    metaDescription: "Landing at Delhi Airport from the US? Book a private driver for Terminal 3 with flight tracking, late-night pickups and a fixed fare in rupees.",
    h1: "Delhi Airport Taxi for US Travelers",
    h1Tagline: "Terminal 3 Pickup, Day or Night",
    ctaHeading: "Book your Delhi Airport pickup",
    primaryKeyword: "Delhi airport taxi for US travelers",
    intro: "Most flights from the United States land at Terminal 3 of Delhi's Indira Gandhi International Airport, and many land in the middle of the night. A pre-booked driver who tracks your flight and meets you outside arrivals turns the hardest part of the trip into the easiest. Read the guide below, then [message us on WhatsApp](" + WA + ") with your flight number.",
    quick: {
      q: "How do I get from Delhi Airport to my hotel after a flight from the US?",
      a: "Book a private car in advance and share your flight number. Your driver tracks the arrival, meets you at the arrivals pickup area outside **Terminal 3**, and drives you straight to your hotel. Aerocity hotels are about 10–15 minutes away; central Delhi and Gurgaon usually take 30–60 minutes. The fare is agreed in rupees before you fly.",
    },
    photos: [TPH.humayun, TPH.banglaSahib, TPH.rickshaw],
    photoAt: [3, 5],
    sections: [
      {
        heading: "Where US flights land in Delhi",
        blocks: [
          p("Delhi has one international airport, Indira Gandhi International (code DEL), and its international arrivals use **Terminal 3**. Nonstop flights from New York (Newark and JFK), Chicago, San Francisco, Washington and Seattle all end there, and so do one-stop itineraries through London, Frankfurt, Paris, Doha, Dubai or Abu Dhabi. If your ticket says DEL, you are headed to Terminal 3 unless your airline tells you otherwise."),
          p("The terminal is large and modern, and it is a short drive from the Aerocity hotel district. It is also busy. Several long-haul flights arrive within the same two or three hours, so the immigration hall can fill up quickly. That is the main reason travelers prefer a driver who is already waiting: you will not have the energy to compare prices at the curb after 16 hours in the air."),
          p("This page is about the airport transfer. If you are still choosing where to go after you land, our [private car with driver guide for US travelers](/en-us/private-car-with-driver-delhi-india) covers the whole trip, and our general [airport taxi in Delhi](/airport-taxi-in-delhi) page lists the other terminals."),
        ],
      },
      {
        heading: "Why night arrivals are normal, and what to do about them",
        blocks: [
          p("Because of the time difference, flights from the US East Coast often reach Delhi between about midnight and 5 AM, and some from the West Coast land around dawn. A late arrival is not a problem for us. Our drivers work around the clock, and the airport itself never closes."),
          p("What matters is that you do not have to find a ride at 2 AM. Public buses are not designed for visitors with luggage, and unofficial drivers who approach you inside the terminal are not the people you want to deal with while jet-lagged. A booked driver removes that decision. You walk out, you find the person with your name or our sign, and you are in the car within minutes."),
          p("If your flight is delayed, tell us or let us track it. We follow the arrival time and adjust the pickup, so you are not charged for a driver standing around because of an airline delay. If you are rebooked onto a different flight, send us the new number as soon as you know it."),
        ],
      },
      {
        heading: "From the aircraft to the car, step by step",
        blocks: [
          ol(
            "Walk to immigration and present your passport and [e-Visa](/en-us/first-trip-to-india-guide-for-americans). Keep a printed copy or a saved PDF on your phone, because a flat battery is a common problem after a long flight.",
            "Collect your checked bags at the carousel for your flight. Delhi uses trolleys that are free to take.",
            "Pass customs. Most visitors walk through the green channel with nothing to declare.",
            "Turn on airport Wi-Fi or your US roaming plan and send the driver a short WhatsApp message. His number is in your confirmation.",
            "Exit into the arrivals hall and follow the signs to the pickup area outside the terminal.",
            "Meet your driver, load the bags and confirm your hotel address. Ride with the seat belt on; both front and rear belts are fitted."
          ),
          p("Two free online forms belong to the arrival: the [e-Arrival Card for India](/blog/india-e-arrival-card) and the Air Suvidha health form. Fill them in at home, not in the line."),
          p("The whole process takes anywhere from 45 minutes to two hours depending on how many flights land together. You do not need to hurry. Your driver sees the same arrival board you do."),
        ],
      },
      {
        heading: "How long the drive takes",
        blocks: [
          p("Delhi traffic behaves very differently at 3 AM than at 3 PM. The table gives typical ranges, and the longer figure applies in daytime or evening traffic."),
          table(
            ["Where you are staying", "Distance (approx.)", "Driving time", "Notes"],
            [
              ["Aerocity hotels", "5–8 km / 3–5 mi", "10–20 min", "The closest hotels to Terminal 3"],
              ["Connaught Place and central Delhi", "16–20 km / 10–12 mi", "30–60 min", "Faster late at night"],
              ["South Delhi (Hauz Khas, Defence Colony)", "15–22 km / 9–14 mi", "30–60 min", "Depends on the hour"],
              ["Gurgaon (Cyber Hub, Golf Course Road)", "20–28 km / 12–17 mi", "35–70 min", "Heavy on weekday mornings"],
              ["Noida", "35–45 km / 22–28 mi", "50–90 min", "Longest of the common drops"],
              ["Agra (straight from the airport)", "210–230 km / 130–145 mi", "3.5–4.5 hrs", "Via the Yamuna Expressway"],
            ],
            "Approximate; the exact time depends on your hotel address, the time of day and the weather."
          ),
          p("Fog from December to January can slow roads in the early hours, and it sometimes delays flights too. If you land in the middle of winter, tell the driver your hotel's exact address and a phone number the hotel will answer, because night staff sometimes do not pick up unknown calls."),
        ],
      },
      {
        heading: "Meeting point, name signs and flight tracking",
        blocks: [
          p("We send you three things before you travel: your driver's name, his phone number and the license plate of the car. Compare the plate when you reach the curb. It is a simple habit that protects you in a crowded pickup area."),
          p("The driver waits at the arrivals pickup area outside the terminal. The photo above shows a typical meeting, with guests holding our welcome sign. If you cannot see him, call the number in your confirmation or message us on [WhatsApp](" + WA + "). Our team answers day and night."),
          p("Flight tracking means we use your flight number to see when the plane lands and when you are likely to clear immigration. The driver arrives to match that time, not the scheduled time on your ticket. If you want to add a stop, such as a pickup for a friend on another flight, tell us when you book so we can plan the route."),
        ],
      },
      {
        heading: "First hour in India: SIM, cash and small things",
        blocks: [
          p("Visitors from the US often ask what to sort out before leaving the airport. The honest answer is very little. You can do most of it tomorrow after sleeping. A few things help on the first night:"),
          ol(
            "**Phone:** check your US carrier's international plan before you fly. If you prefer an Indian number, buy a SIM from an official store with your passport and visa; do not accept one from a stranger.",
            "**Cash:** a small amount of rupees helps for tips and tea. ATMs inside the terminal work with US debit cards, but your bank may charge a foreign fee.",
            "**Water:** drink bottled or filtered water only, starting with your first glass.",
            "**Power plugs:** India uses 230-volt sockets, so bring a plug adapter. Most phone chargers handle the voltage, but check the label.",
            "**Sleep:** keep day one light. Our drivers can take you to your hotel and return the next morning, so you can plan rest before sightseeing."
          ),
        ],
      },
      {
        heading: "Going back to the airport for your flight home",
        blocks: [
          p("The transfer home matters as much as the arrival. For an international departure, plan to reach Terminal 3 about three hours before takeoff. Delhi traffic can turn a 40-minute drive into 90 minutes at rush hour, and the security and check-in lines are long on the busiest nights."),
          p("Tell us your flight time when you book the whole trip, and we will suggest a departure time from your hotel. If you finish a Golden Triangle loop in Jaipur or [Agra](/en-us/delhi-to-taj-mahal-day-trip-for-us-travelers), the driver can take you directly to the airport, which saves a night in Delhi. See our [Golden Triangle guide for US travelers](/en-us/golden-triangle-private-driver-for-us-travelers) for how a six-day loop ends at the airport."),
          p("Many guests arrange both ends of the trip with one booking, so the same company handles the first and last ride. It is easier to manage and the written fare shows both."),
        ],
      },
      {
        heading: "What the airport transfer costs",
        blocks: [
          p("Airport rides are quoted as a fixed fare for your route and vehicle, shown in Indian rupees before you pay. The price depends on distance, the hour and the car. A sedan is enough for two or three people with two large suitcases. Three adults with three large bags usually need an Ertiga or Innova. See our [guide to choosing a vehicle](/en-us/sedan-innova-or-tempo-traveller-for-us-groups-in-india) for the details."),
          p("If you want the driver to stay with you after the airport, for example for a day in Delhi, the local packages below apply. The airport pickup itself is priced separately, and your quote lists tolls, parking and any night charge."),
          localRatesTable(),
          p("Pay by card on our site and your bank converts the rupee amount to dollars, sometimes with a foreign transaction fee. Our [cost and payment guide](/en-us/private-driver-in-india-cost-for-us-travelers) explains what is included and what is listed separately."),
        ],
      },
      {
        heading: "A few mistakes to avoid at the airport",
        blocks: [
          ol(
            "**Accepting a ride from someone inside the terminal.** Official pre-paid counters exist, but a booked driver with a known plate is simpler after a long flight.",
            "**Giving only a hotel name.** Send the full address and a phone number. Many hotels share a name with branches in other districts.",
            "**Forgetting the visa copy.** Immigration officers may ask for the e-Visa printout or the PDF on your phone.",
            "**Booking a car that is too small.** Large American suitcases do not fit three to a sedan. Ask for an Ertiga if you carry more than two big bags."
          ),
          p("None of these is serious, but each can cost an hour at a bad time. A little preparation before you fly makes the first night smoother."),
        ],
      },
      {
        heading: "How to book your airport pickup",
        blocks: [
          ol(
            "Type your pickup (Delhi Airport T3) and your hotel in the search box at the top of this page, or send the details on WhatsApp.",
            "Choose a vehicle and read the fare breakup.",
            "Pay the advance to confirm.",
            "Share your flight number and arrival date, and the hotel's address with a phone number.",
            "Receive the driver's name, phone number and car plate before you leave home."
          ),
          p("Book as early as you like. If your flight changes, a message is enough; there is no need to rebook from scratch."),
        ],
      },
    ],
    faqs: [
      { question: "Which terminal do flights from the USA use at Delhi Airport?", answer: "International arrivals from the US use Terminal 3 of Indira Gandhi International Airport (DEL). Check your airline's confirmation if your itinerary includes a domestic connection." },
      { question: "Can I book a Delhi airport taxi for a flight that lands at night?", answer: "Yes. Many US flights land between midnight and 5 AM. Share your flight number; your driver tracks the arrival and meets you outside Terminal 3." },
      { question: "How far is Delhi Airport from central Delhi?", answer: "Central Delhi, such as Connaught Place, is about 16 to 20 km (10 to 12 miles) away and usually takes 30 to 60 minutes by car, faster late at night." },
      { question: "What happens if my flight from the US is delayed?", answer: "We follow your flight number and adjust the pickup time to match the real arrival, so you are not left without a ride. Send us the new details if you are rebooked." },
      { question: "How will I recognize my driver?", answer: "Before you travel you get the driver's name, phone number and car license plate. He waits at the arrivals pickup area outside Terminal 3, and you can call or WhatsApp him from the airport Wi-Fi." },
      { question: "Can I go straight from Delhi Airport to Agra?", answer: "Yes. The drive is about 210 to 230 km and takes roughly four hours on the Yamuna Expressway. Many guests who land early in the morning leave for Agra after a short rest." },
      { question: "How early should I reach Delhi Airport for my flight home?", answer: "For an international departure, plan to reach Terminal 3 about three hours before takeoff, and allow extra time for rush hour traffic." },
      { question: "Is the airport fare shown in dollars?", answer: "No. Fares are shown in Indian rupees. If you pay by card, your bank converts the amount and may add a foreign transaction fee." },
    ],
    related: ["first-trip-to-india-guide-for-americans", "private-driver-in-india-cost-for-us-travelers", "golden-triangle-private-driver-for-us-travelers", "delhi-to-taj-mahal-day-trip-for-us-travelers"],
  },
  // 2 ─────────────────────────────────────────────────────────────
  {
    slug: "delhi-to-taj-mahal-day-trip-for-us-travelers",
    navTitle: "Delhi to Taj Mahal day trip",
    navNote: "A realistic one-day timetable from Delhi, with tickets, timing and Fridays",
    metaTitle: "Delhi to Taj Mahal Day Trip by Private Car – US Traveler Guide",
    metaDescription: "Plan a Taj Mahal day trip from Delhi by private car: timetable, tickets, the Friday closure, Fatehpur Sikri and tolls, written for US travelers.",
    h1: "Delhi to Taj Mahal Day Trip with a Private Driver",
    h1Tagline: "US Traveler Plan",
    ctaHeading: "Book your Taj Mahal day trip with a driver",
    primaryKeyword: "Taj Mahal day trip from Delhi",
    intro: "The Taj Mahal is the reason many Americans book a flight to India, and it is close enough to Delhi for a long day trip. The drive is smooth, the timing is tight, and a few rules, such as the Friday closure, can ruin the day if you miss them. This guide shows the plan that works, hour by hour, with a private car and driver.",
    quick: {
      q: "Can I visit the Taj Mahal in one day from Delhi?",
      a: "Yes. Agra is roughly 210–230 km from Delhi, about **four hours each way** on the Yamuna Expressway. Leave Delhi by 6 AM, reach the Taj Mahal by about 10 AM, see Agra Fort after lunch and drive back in the evening. **Friday is the weekly closing day**, so pick another weekday. Staying one night in Agra makes the visit less tiring.",
    },
    photos: [TPH.tajFriends, TPH.agraFortCouple, TPH.tajPool],
    photoAt: [2, 5],
    sections: [
      {
        heading: "Is a day trip a good idea?",
        blocks: [
          p("For [first-time visitors](/en-us/first-trip-to-india-guide-for-americans), a day trip is the most common way to see the Taj Mahal, and it works well if you are realistic. You will spend about eight hours in the car and four to five hours on your feet. That is a full day, particularly if you are still adjusting to the time difference, which is 9.5 to 10.5 hours ahead of US Eastern time."),
          p("If you have at least two free days before your flight home, consider sleeping in Agra. You see the Taj Mahal in softer light, avoid the heaviest tour-bus crowds and skip the long drive back in the dark. If time is short, a day trip is still worth doing. Thousands of travelers do it every week, and with a [private driver](/en-us/private-driver-in-india-cost-for-us-travelers) you control the pace instead of following a bus schedule."),
          p("Our [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide) covers the same plan from a general point of view. This page adds the details Americans usually ask about: tickets, timing, comfort and what to skip."),
        ],
      },
      {
        heading: "Check the day of the week first",
        blocks: [
          p("**Friday is the weekly closing day for the Taj Mahal.** Worshippers use the mosque beside the mausoleum for Friday prayers, and the gates stay shut to tourists, whether you hire a driver or join a tour. Many first-time visitors lose a day because they plan Friday for Agra and find the gates shut."),
          p("Open days run from sunrise to sunset, and the monument can close at short notice for security or official events. So confirm your date a day or two before you travel. If your only free day is a Friday, spend it in Delhi or [Jaipur](/en-us/rajasthan-road-trip-with-driver-for-us-travelers) and move Agra to Saturday morning."),
          p("The other sights in Agra, including Agra Fort and Fatehpur Sikri, remain open on Fridays, so a Friday drive to Agra can still be useful if you plan to stay overnight and visit the Taj the next morning."),
        ],
      },
      {
        heading: "The day plan, hour by hour",
        blocks: [
          p("This timetable assumes a 6 AM pickup from a central Delhi or Aerocity hotel. If you start later, shorten the stops rather than skip the Taj Mahal."),
          ol(
            "**6:00 AM:** Pickup at your hotel. The Yamuna Expressway is nearly empty and the first hour passes quickly. Take a jacket in winter; mornings are cold.",
            "**8:00 AM:** Breakfast stop at an expressway plaza, about halfway. Restrooms are available; eat from places that look busy.",
            "**10:00 AM:** Reach Agra. Your driver parks at the designated lot, and you take the short electric shuttle or walk to the gate. Private cars cannot drive up to the monument.",
            "**10:15 AM to 1:00 PM:** The Taj Mahal. Walk the gardens, enter the main mausoleum if you bought that ticket and take photographs from the benches.",
            "**1:00 PM:** Lunch in Agra. Ask your driver for a clean restaurant; he knows which are reliable.",
            "**2:30 PM:** Agra Fort, the red sandstone fortress that overlooks the Yamuna. Allow 90 minutes.",
            "**4:30 PM:** Start the drive back. If you have the energy, stop at Mehtab Bagh across the river only on a longer trip.",
            "**8:30 to 9:30 PM:** Back in Delhi, depending on traffic at the city's edge."
          ),
          p("If you would rather see the Taj Mahal at sunrise, stay in Agra the night before. A sunrise visit from Delhi is not practical, because it would require leaving around midnight."),
        ],
      },
      {
        heading: "Tickets, entry and what you can carry",
        blocks: [
          p("Foreign visitors pay more than Indian citizens. Right now the gate price is roughly **₹1,100, with a further ₹200 ticket** for the inner chamber of the main mausoleum. Prices change, so confirm on the official site or with us before you go. Agra Fort and Fatehpur Sikri have separate tickets. Online booking is available, and it saves time at the gate."),
          p("Security is strict. Large bags are not allowed inside, and the lockers near the entrance are small. Leave luggage in the car and take only a phone, a camera, your passport copy, water and some cash. Security will not let tripods, drones, snacks or tobacco through, so leave them in the car. Shoe covers or bare feet are required when you step onto the marble platform."),
          p("The photo on this page shows the marble benches near the reflecting pool, one of the best places to sit and look at the dome without feeling rushed. Early arrival matters more than any other tip, because the crowds grow after 10 AM and the heat rises quickly from April to September."),
        ],
      },
      {
        heading: "Fatehpur Sikri: an optional extra worth knowing about",
        blocks: [
          p("Fatehpur Sikri is a red sandstone city about 40 km west of Agra, built by the Mughal emperor Akbar in the sixteenth century. It is a good stop if you are driving on to Jaipur the next day, because it lies on the road. It is less necessary on a Delhi round trip, because it adds about two hours."),
          p("Main sights include Buland Darwaza, the tall gateway at the entrance, the Jama Masjid courtyard and the Panch Mahal. If you are ready to do both Agra and Fatehpur Sikri in a day from Delhi, start by 5:30 AM and drop Agra Fort. You will still have a long evening drive."),
          p("The better version is to see the Taj Mahal first, sleep in Agra, then visit Fatehpur Sikri on the way to Jaipur. That is how our six-day Golden Triangle plan works; see the [Golden Triangle guide for US travelers](/en-us/golden-triangle-private-driver-for-us-travelers)."),
        ],
      },
      {
        heading: "Weather, fog and the best season",
        blocks: [
          p("October to March is the best time to visit. Daytime temperatures are pleasant, and the sky is clearer. December and January mornings bring fog that can hide the dome and slow the expressway, so allow extra time and avoid booking a tight flight on the same evening."),
          p("From April to June the plains of Uttar Pradesh are very hot, often above 40°C (104°F). If you must travel in those months, go at opening time, drink water often and stay in the air-conditioned car between sights. The monsoon from July to September brings humid days and sudden storms, but also fewer visitors. Our page on the [best time to visit the Taj Mahal from Delhi](/best-time-to-visit-taj-mahal-from-delhi) compares each month in more detail."),
        ],
      },
      {
        heading: "Roads, tolls and comfort in the car",
        blocks: [
          p("The Yamuna Expressway is a six-lane toll road that runs from Greater Noida to Agra. It is wide and well kept, but trucks and speed cameras mean the driver keeps to a steady pace. Our drivers cover this route every week and stop whenever you need a break."),
          p("Expressway tolls are shown separately in your fare breakup, and parking in Agra is also listed. If you want to see how tolls work, read our [Delhi to Agra toll charges](/delhi-to-agra-toll-charges) page. Seat belts are fitted in the front and rear seats. If you tend to get carsick, sit in front and tell the driver, who can adjust the speed."),
          p("Child car seats are not standard in Indian taxis. Bring a portable booster if your children need one, and mention it when you book."),
        ],
      },
      {
        heading: "Vehicle choice and what it costs",
        blocks: [
          p("A sedan suits two or three travelers with day bags. For a family of four with small suitcases, an Ertiga is more comfortable, and an Innova Crysta is the best choice if you want more legroom for the long drive. See our [guide to choosing a vehicle](/en-us/sedan-innova-or-tempo-traveller-for-us-groups-in-india)."),
          p("Outstation trips are priced by the kilometer. A Delhi to Agra and back day trip is roughly 420 to 470 km including local driving, so at the sedan rate of ₹11 per km the base fare is in the region of ₹4,600 to ₹5,200 before tolls, parking and taxes. Treat that as a ballpark and use the search box on this page for the exact figure on your date. Our [Delhi to Agra taxi fare](/delhi-to-agra-taxi-fare) page shows current rates for every vehicle."),
          p("For a same-day return, see the dedicated [Delhi to Agra same-day return taxi](/delhi-to-agra-same-day-return-taxi). If you want the car for the entire loop rather than just Agra, a round trip is cheaper than separate rides."),
        ],
      },
      {
        heading: "What to wear and what to eat on the day",
        blocks: [
          p("Wear comfortable shoes you can slip off, because you will remove them for part of the visit. In winter, bring a jacket for the early drive. In summer, wear light cotton, carry a hat and drink plenty of water. Both men and women should avoid very short clothes at religious sites such as Fatehpur Sikri."),
          p("Eat breakfast at an expressway plaza or in the hotel, and lunch at a restaurant your driver recommends. Stick to bottled water and freshly cooked food. Keep small notes in your pocket for shoe-keepers, shuttle rides and small tips."),
        ],
      },
      {
        heading: "How to book your Taj Mahal day trip",
        blocks: [
          ol(
            "Pick a date that is not a Friday and send it with your hotel address.",
            "Choose a vehicle and read the fare breakup.",
            "Pay the advance to confirm.",
            "Buy your Taj Mahal ticket online if you prefer, and keep your passport copy handy.",
            "Receive the driver's name, phone number and plate before your trip."
          ),
          p("Questions on timing or tickets are welcome on [WhatsApp](" + WA + "). If you prefer a printed plan, ask for it and we will send one."),
        ],
      },
    ],
    faqs: [
      { question: "How long does it take to drive from Delhi to the Taj Mahal?", answer: "Count on 210 to 230 km and roughly 3.5 to 4.5 hours in each direction. Your starting point and the hour you leave affect the total more than the road, which is a fast expressway." },
      { question: "Is the Taj Mahal open on Fridays?", answer: "No. Friday is its weekly closing day for tourists. Other Agra sights, such as Agra Fort, stay open." },
      { question: "What time should we leave Delhi for a Taj Mahal day trip?", answer: "Leave by about 6 AM. You reach Agra around 10 AM, see the Taj Mahal and Agra Fort, and return to Delhi by 8:30 to 9:30 PM." },
      { question: "How much does a foreign visitor's Taj Mahal ticket cost?", answer: "Foreign visitors currently pay roughly ₹1,100 at the gate, plus a further ₹200 for the inner chamber of the main mausoleum. Prices change, so confirm on the official ticketing site." },
      { question: "Can we see the Taj Mahal at sunrise on a day trip from Delhi?", answer: "Not practically. A sunrise visit means leaving Delhi around midnight. Stay overnight in Agra if you want the sunrise view." },
      { question: "Can we add Fatehpur Sikri to a Delhi day trip?", answer: "It is possible with a start around 5:30 AM, but the day becomes very long. It works best when you stay in Agra and continue to Jaipur the next day." },
      { question: "What should we bring to the Taj Mahal?", answer: "Take your phone, camera, a passport copy, water and some cash. Security does not admit large bags, tripods, drones, food or tobacco, so leave luggage in the car." },
      { question: "Is a sedan big enough for a Taj Mahal day trip?", answer: "A sedan suits two or three travelers with day bags. Families of four or more, or anyone wanting extra legroom, should choose an Ertiga or an Innova Crysta." },
    ],
    related: ["golden-triangle-private-driver-for-us-travelers", "delhi-airport-taxi-for-us-travelers", "private-driver-in-india-cost-for-us-travelers", "first-trip-to-india-guide-for-americans"],
  },
]
