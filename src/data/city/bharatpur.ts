import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const gp = (file: string, width: number, height: number, caption: string, alt: string): GuestPhoto => ({ src: `/guest-photos/${file}.jpg`, width, height, caption, alt })

const CARS = gp("rajasthan-guests-beside-white-cars", 493, 1280, "Two guests beside their cars on a road break", "Two smiling guests standing beside white cars during a road trip")
const ELEPHANT = gp("rajasthan-guest-meeting-decorated-elephant", 960, 1280, "A guest meeting a decorated elephant on a Rajasthan trip", "A guest gently touching the trunk of a decorated elephant in Rajasthan")

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."

export const BHARATPUR: CityPageData = {
  path: "/cab-service-in-bharatpur",
  name: "Bharatpur",
  state: "Rajasthan",
  metaTitle: "Bharatpur Taxi Service: Sedan at ₹11/km",
  metaDescription:
    "Local cab service in Bharatpur from ₹11/km. Keoladeo bird park, Lohagarh Fort, Deeg, station pickup, Agra and Jaipur taxi. Call 9792-000-555.",
  keywords: [
    "taxi service in bharatpur",
    "cab service in bharatpur",
    "bharatpur taxi",
    "bharatpur taxi booking",
    "taxi in bharatpur",
    "taxi service bharatpur",
    "taxi service in bharatpur rajasthan",
    "bharatpur to mehandipur balaji taxi fare",
    "delhi to bharatpur cab",
    "bharatpur to agra taxi",
  ],
  h1: "Bharatpur Taxi Service for Bird Park Visits",
  h1Tagline: "Bharatpur Bird Park, Local and Outstation Taxi",
  intro:
    "Bharatpur is the eastern doorway of Rajasthan, a short drive from Agra and Mathura and a comfortable run from Delhi and Jaipur. Birdwatchers know it for the wetlands of Keoladeo National Park, history lovers for the earthen walls of Lohagarh Fort and the water palace at Deeg. This page sets out taxi service in Bharatpur plainly: per-km rates, the vehicle list, the popular routes, a sightseeing plan, sample fares and the questions travellers ask before they book.",
  quick: {
    q: "How much does a taxi service in Bharatpur cost?",
    a: "Bharatpur taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Short trips carry a minimum fare, and tolls, parking, driver allowance and state charges are shown in your written quote before any advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.innovaGuests,
  photos: { 1: CUST.welcomeSign, 6: ELEPHANT, 11: CARS, 16: CP.tempoLed, 22: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Bharatpur",
    cover: { src: CUST.innovaGuests.src, alt: CUST.innovaGuests.alt, position: "50% 50%" },
    newFleet: true,
    moreHref: "/taxi/rajasthan-taxi-service-from-delhi",
    moreLabel: "Delhi to Rajasthan taxi",
    ctaLabel: "Get Bharatpur Cab Fare",
  },
  offers: ["Bharatpur Junction pickup", "Keoladeo bird park transfer", "Deeg and Braj day trip", "Outstation taxi from Bharatpur"],
  related: [
    { label: "Cab service in Alwar", href: "/cab-service-in-alwar", note: "Sariska and Bhangarh side" },
    { label: "Cab service in Ranthambore", href: "/cab-service-in-ranthambore", note: "tiger safari town" },
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "about 185 km away" },
    { label: "Cab service in Ajmer", href: "/cab-service-in-ajmer", note: "Dargah and Pushkar side" },
    { label: "Cab service in Kota", href: "/cab-service-in-kota", note: "the Chambal city" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
  ],
  sections: [
    {
      heading: "Taxi service in Bharatpur: who books and why",
      blocks: [
        p("Most bookings in Bharatpur fall into a few clear groups. Nature lovers want a car from the station or from Delhi to their lodge near the bird park. Families on the Golden Triangle stop here between Agra and Jaipur. Pilgrims head to Govardhan, Mathura, Vrindavan or Mehandipur Balaji. Residents need airport drops and wedding transport."),
        ol(
          "**Point to point transfer.** Station, lodge, home or a neighbouring city.",
          "**Local package.** A car and driver for set hours and kilometres.",
          "**Day trip.** Deeg, Fatehpur Sikri, Govardhan or Band Baretha.",
          "**Outstation one way.** Drop to Agra, Jaipur or Delhi.",
          "**Round trip.** The same car for two or more days.",
          "**Group travel.** A Tempo Traveller for nine or more."
        ),
        p("Go India Cab provides the vehicle and driver. Park tickets, rickshaws, naturalist guides, monument entry and hotels are paid and arranged separately."),
      ],
    },
    {
      heading: "Bharatpur taxi rates and vehicle list",
      blocks: [
        p("These are the indicative per-km rates we publish across our North India routes. Your written quote for the date and route is the final figure."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples, station drops"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Small families with bags"],
            ["Innova Crysta", "6 to 7", "₹20", "Elders, camera gear, long days"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Birding groups, weddings"],
          ],
          "Indicative rates. Extras are listed in the quote."
        ),
        h3("Choosing a vehicle"),
        p("A sedan is economical for two people with soft bags. Photographers carrying long lenses and tripods are better off in an SUV or an Innova Crysta, where equipment need not be stacked. The Crysta also suits elderly passengers on long highway days. Larger parties travel together in a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
        h3("Items that change the total"),
        p("Ask about the daily kilometre minimum on outstation hire, the driver's night allowance, early or late charges and interstate tax, since Bharatpur sits close to the Uttar Pradesh border. Compare complete totals, not only the rate per km."),
      ],
    },
    {
      heading: "Keoladeo National Park: taxi to the bird sanctuary",
      blocks: [
        p("Keoladeo National Park, still widely called the Ghana bird sanctuary, is a UNESCO World Heritage Site on the edge of the city. Shallow marshes, grassland and woodland attract storks, herons, cormorants, ducks, geese, cranes and birds of prey, along with deer, jackals and turtles."),
        p("Your taxi drops you at the entry gate. Private cars do not tour the wetlands; visitors explore on foot, by hired bicycle or by the park's cycle rickshaws, many of whose drivers know the birds well. Tickets, rickshaw fees and guide charges are paid locally at official rates."),
        h3("How long to allow"),
        p("Three to four hours gives a good first visit, while serious birders often spend the whole day or two mornings. Winter brings the biggest variety. Water levels decide much of what you will see, so ask your lodge about conditions before you come."),
        h3("Timing the pickup"),
        p("Birds are most active soon after sunrise. Ask for an early pickup and agree whether the car waits outside or returns at a fixed time. Carry water, snacks, binoculars and a warm layer on winter mornings."),
      ],
    },
    {
      heading: "Lohagarh Fort and the city sights",
      blocks: [
        p("Lohagarh, the iron fort, earned its name by withstanding repeated assaults, including a British siege in 1805. Its strength lay in broad earthen ramparts and a moat that swallowed cannon shot. Today the city lives inside and around it."),
        p("Within the walls are the government museum with sculpture and weapons, old palace buildings and victory towers. Close by, the Ganga Mandir and Laxman Mandir show fine stone carving and remain places of worship."),
        p("The lanes are narrow and busy, so your driver will park at a practical point and you will walk or take a rickshaw for the last stretch. Museum timings and weekly closures should be checked on the day."),
      ],
    },
    {
      heading: "One day Bharatpur sightseeing by cab",
      blocks: [
        ol(
          "**Sunrise:** drop at Keoladeo for birdwatching.",
          "**Late morning:** breakfast or an early lunch at the lodge.",
          "**Midday:** Lohagarh Fort and the museum.",
          "**Early afternoon:** Ganga Mandir and Laxman Mandir.",
          "**Afternoon:** drive to Deeg for the garden palaces.",
          "**Evening:** return, or continue to Mathura or Agra."
        ),
        p("The plan is full but relaxed if you start early. Drop Deeg if the birds keep you longer, which happens often."),
      ],
    },
    {
      heading: "Deeg Palace and fountain day trip",
      blocks: [
        p("Deeg, about 35 km from Bharatpur, was a favourite seat of the Jat rulers. Its pavilions sit between large tanks and formal gardens, designed to feel cool in the hottest months. The many fountains are run only on certain festival days, so do not count on seeing them play."),
        p("Allow two hours inside. The palace can be combined with Govardhan, a little further on, for a day that mixes architecture and devotion."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Deeg return, about 70 km", "₹770", "₹1,120", "₹1,400"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Bharatpur to Agra and Fatehpur Sikri taxi",
      blocks: [
        p("Agra is about 55 km away, usually an hour and a half including city traffic. On the way lies Fatehpur Sikri, the red sandstone capital built by Akbar, which many travellers see on the same journey."),
        p("Private vehicles stop at the official parking at Fatehpur Sikri and visitors go up by shuttle or on foot. Be firm with unofficial guides and hawkers. At Agra, remember that the Taj Mahal is closed to visitors on Fridays."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Fatehpur Sikri return, about 50 km", "₹550", "₹800", "₹1,000"],
            ["Agra return, about 110 km", "₹1,210", "₹1,760", "₹2,200"],
          ],
          "Distance figures only. Local minimum, waiting and state charges raise the amount payable."
        ),
      ],
    },
    {
      heading: "Mathura, Vrindavan and Govardhan by road",
      blocks: [
        p("The Braj region begins just across the state line. Mathura is about 40 km away and Vrindavan a little further, while Govardhan, known for its parikrama, is about 35 km."),
        p("Festival days, weekends and full moon nights bring very heavy crowds, road closures and parking limits. Start early, expect walking from the parking area and let elders carry only what they need. Temple timings include a long afternoon closure at many shrines."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Mathura return, about 80 km", "₹880", "₹1,280", "₹1,600"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Bharatpur to Mehandipur Balaji taxi",
      blocks: [
        p("Mehandipur Balaji, roughly 120 km towards Jaipur, draws devotees through the year, especially on Tuesdays and Saturdays. A car from Bharatpur lets the family set off early, offer prayers and return the same day."),
        p("Queues can take several hours on busy days, so arrange waiting time in advance. Follow the temple's own customs and local instructions, and keep phones and wallets secure in crowds."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Balaji return, about 240 km", "₹2,640", "₹3,840", "₹4,800"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Bharatpur to Jaipur cab",
      blocks: [
        p("Jaipur is about 185 km by a good highway, three and a half to four hours. It completes the classic circle of Delhi, Agra and Jaipur, with Bharatpur as a quiet night in between."),
        p("On the way, the stepwell at Abhaneri is a worthwhile short detour. Tell us while booking so that the extra distance is in your quote. For arrival and local travel read our [cab service in Jaipur](/popular-routes/cab-service-in-jaipur) page."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Jaipur return, about 370 km", "₹4,070", "₹5,920", "₹7,400"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Delhi to Bharatpur cab for a weekend",
      blocks: [
        p("Delhi is about 220 km away, normally four to five hours depending on the route and traffic. Leave on Saturday before dawn and you can be among the birds by late morning, or arrive in the evening and enter the park fresh the next day."),
        p("Airport pickups work well too. Share your flight number and terminal, and allow extra time in winter when fog slows the expressways."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Delhi return, about 440 km", "₹4,840", "₹7,040", "₹8,800"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Band Baretha and quieter corners",
      blocks: [
        p("Band Baretha is a reservoir and wildlife area around 45 km south of the city, visited by people who want birds and open water without crowds. Facilities are few, so carry food and water and plan to be back before dark."),
        p("Ask about road conditions after heavy rain. Stay on marked paths, keep a distance from the water and take your litter home."),
      ],
    },
    {
      heading: "Distances from Bharatpur at a glance",
      blocks: [
        table(
          ["From Bharatpur to", "One-way distance", "Usual time"],
          [
            ["Fatehpur Sikri", "about 25 km", "40 minutes"],
            ["Deeg", "about 35 km", "1 hour"],
            ["Mathura", "about 40 km", "1 hour"],
            ["Agra", "about 55 km", "1.5 hours"],
            ["Alwar", "about 115 km", "2.5 hours"],
            ["Jaipur", "about 185 km", "3.5 to 4 hours"],
            ["Delhi", "about 220 km", "4 to 5 hours"],
          ],
          "Approximate road distances. Traffic and route choice change the time."
        ),
        p("Travelling west towards the hills and tiger forest instead? See our [cab service in Alwar](/cab-service-in-alwar) page."),
      ],
    },
    {
      heading: "Bharatpur Junction pickup and local hire",
      blocks: [
        p("Bharatpur Junction is served by many trains on the routes between Delhi, Mumbai, Agra and Jaipur. Send the train number and coach, and the driver watches the running status. Fix a meeting point outside, because the exit can be crowded."),
        p("A local hire covers lodge to park, market visits, family functions and hospital appointments. Extra time and distance are billed at the rate in your quote. For a medical emergency call an ambulance rather than waiting for a cab."),
      ],
    },
    {
      heading: "A two day birding and heritage plan",
      blocks: [
        h3("Day one"),
        p("Arrive by late morning, rest, visit Lohagarh Fort and the temples after lunch and take a first short walk near the park in the evening if entry hours allow."),
        h3("Day two"),
        p("Enter Keoladeo at opening time and stay through the morning. After lunch drive to Deeg, then finish at Mathura, Agra or back in Bharatpur. One car for both days keeps bags safe and removes waiting."),
      ],
    },
    {
      heading: "Tips for photographers and serious birders",
      blocks: [
        p("Plan around light. Mist can sit on the water until mid morning in January, which is beautiful but slows long lens work. The hour before closing gives warm light on returning flocks."),
        ol(
          "Carry spare batteries, since cold mornings drain them.",
          "Wrap equipment against dust on the road.",
          "Wear dull colours and speak softly near nesting trees.",
          "Never ask anyone to disturb birds for a photograph.",
          "Keep your ticket and photo identity handy."
        ),
        p("Tell your driver your preferred start time the previous evening. A short message saves a missed sunrise."),
      ],
    },
    {
      heading: "Weddings, schools and group travel",
      blocks: [
        p("Bharatpur's lodges and banquet venues host weddings, and schools and nature clubs bring study groups to the park. Both need vehicles that arrive together and a single point of contact."),
        p("Send headcount, pickup points, timings and luggage in one message. For school trips add the names of accompanying teachers and a parent contact list kept by the school. We can suggest a mix of Tempo Travellers and cars so nobody waits."),
      ],
    },
    {
      heading: "Food, shopping and small comforts",
      blocks: [
        p("Braj flavours reach across the border, so expect kachori, sweets made from milk and thick lassi. Choose busy counters and drink sealed water on the road. Lodges near the park usually serve early breakfast if asked the night before."),
        p("Shoppers will find the main bazaar lively but practical rather than touristy. Agree the stop and the waiting time with your driver if you have a train to catch."),
      ],
    },
    {
      heading: "Best time to visit Bharatpur",
      blocks: [
        p("October to February is the favourite season, with migratory birds and pleasant days. Early winter mornings can be cold and foggy. March is comfortable and quieter. April to June is very hot, so visit only early in the day. July to September brings the monsoon and the breeding season of many resident water birds, with greener scenery and humid weather."),
        p("Weekends and holidays in winter fill lodges quickly, so reserve rooms and cars ahead."),
      ],
    },
    {
      heading: "Safety and comfort on the road",
      blocks: [
        p("Match the number plate with the details sent to you and share the driver's number with family. Ask for a tea break on long drives and say at once if you want a slower pace."),
        p("Highways near the state border carry heavy trucks and farm vehicles, especially after dark, so finishing long legs in daylight is wise in the fog season. Keep valuables with you when the car is parked at crowded temples."),
      ],
    },
    {
      heading: "Families and elderly travellers",
      blocks: [
        p("The park is flat, which suits older visitors, and a rickshaw covers long distances without tiring anyone. Children enjoy spotting turtles and large storks if the visit is kept short."),
        p("Mention a wheelchair, child seat or extra luggage while booking. Carry regular medicines, sun protection and warm clothes, and plan temple visits for the cooler hours."),
      ],
    },
    {
      heading: "Payments, changes and cancellations",
      blocks: [
        p("Your booking is confirmed when the advance is received and the driver details are shared. Pay the balance as your quote states, by cash, UPI or card where offered."),
        p("If a train is late or you want an extra stop, tell us early. Added distance or waiting is priced and agreed before the car moves. Cancellation terms are told to you at booking."),
      ],
    },
    {
      heading: "Birds you may see at Keoladeo, season by season",
      blocks: [
        p("No two visits to the wetlands are alike, because the birds follow water, weather and food. In the monsoon months the colony trees fill with painted storks, openbills, spoonbills, egrets and cormorants building nests, and the air is noisy from morning to evening. By early winter the chicks are large and feeding time is easy to watch from the paths."),
        p("The cold months add visitors from far away, including several kinds of ducks and geese, waders along the muddy edges and birds of prey that hunt over the marsh. Resident sarus cranes, tall and grey with red heads, are a favourite sight when present. Snakes and turtles bask on sunny days, so watch where you step."),
        p("Sightings can never be promised. A dry year changes the picture, so treat any list as a hope rather than a guarantee. A rickshaw driver or naturalist hired at the park will usually spot what an untrained eye misses, and a simple pair of binoculars improves the morning more than any expensive extra."),
      ],
    },
    {
      heading: "Breaking the Golden Triangle at Bharatpur",
      blocks: [
        p("Many travellers drive straight from Agra to Jaipur and see the road as lost time. A night at Bharatpur turns it into part of the holiday. Leave Agra after breakfast, stop at Fatehpur Sikri, reach the city by early afternoon and walk or ride into the park before the gates close. Next morning, take a second round with the birds and continue to Jaipur."),
        p("The plan works in the opposite direction too. Keep luggage in the car only while the driver is with it, or leave it at the lodge. Tell us the full circuit when you book, so that one vehicle and one driver can stay with you from the first pickup to the final drop, with every night halt written into the quote."),
      ],
    },
    {
      heading: "What your written quote should show",
      blocks: [
        p("A clear quote avoids arguments at the end of a trip. Check that it names the vehicle type, the pickup and drop points, the dates, the included kilometres and hours and the rate for anything extra. It should also say whether tolls, parking, state tax and the driver's night allowance are inside the figure or payable on the way."),
        p("Keep the message on your phone. If the plan changes, ask for the new figure in writing before agreeing. This takes a minute and protects both the traveller and the driver."),
      ],
    },
    {
      heading: "How to book a Bharatpur taxi",
      blocks: [
        p("For Bharatpur taxi booking, call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup, drop, date and time.",
          "Choose sedan, SUV, Innova Crysta or Tempo Traveller.",
          "List every stop and your train or flight number.",
          "Read the written fare and its inclusions.",
          "Pay the 15% advance and receive the driver and car details."
        ),
        p("Before choosing any operator, check that the fare is written, the car is registered for commercial use and the cancellation terms are clear."),
      ],
    },
  ],
  faqs: [
    { question: "What is the per km rate of a taxi in Bharatpur?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24. The written quote is final." },
    { question: "How can I book a cab service in Bharatpur?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555 with your route, date and passenger count." },
    { question: "Can my taxi drive inside Keoladeo National Park?", answer: "No, the taxi drops you at the gate and you explore on foot, by bicycle or by cycle rickshaw." },
    { question: "What is the best time to visit Bharatpur bird sanctuary?", answer: "October to February, early in the morning, when migratory birds are present." },
    { question: "How far is Agra from Bharatpur by taxi?", answer: "About 55 km, usually around an hour and a half." },
    { question: "What is the Delhi to Bharatpur cab fare?", answer: "For a return of about 440 km the kilometre charge is roughly ₹4,840 by sedan, ₹7,040 by SUV and ₹8,800 by Innova Crysta, before tolls and other charges." },
    { question: "What is the Bharatpur to Mehandipur Balaji taxi fare?", answer: "The distance charge for a return of about 240 km is roughly ₹2,640 by sedan, plus tolls, parking and waiting as quoted." },
    { question: "Can I get a one-way taxi from Bharatpur to Jaipur?", answer: "Yes, one-way drops are available on request with a written fare." },
    { question: "Do you pick up from Bharatpur Junction at night?", answer: "Yes, book in advance and send your train number so the driver can track it." },
    { question: "Is one day enough for Bharatpur?", answer: "One day covers the bird park and fort. Two days add Deeg and a slower second morning with the birds." },
    { question: "Which car is best for photographers?", answer: "An SUV or Innova Crysta, which keeps lenses and tripods secure and leaves room to sit." },
    { question: "Are tolls and state tax included in the fare?", answer: "Your quote states what is included. Confirm tolls, parking, driver allowance and tax before paying." },
    { question: "Can Fatehpur Sikri be visited on the way to Agra?", answer: "Yes, it lies between the two. Add about two to three hours and mention the stop while booking." },
    { question: "Do you arrange park tickets and guides?", answer: "No, our booking covers the car and driver. Buy tickets and hire rickshaws or guides at the park." },
  ],
}
