import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const gp = (file: string, width: number, height: number, caption: string, alt: string): GuestPhoto => ({ src: `/guest-photos/${file}.jpg`, width, height, caption, alt })

const COVER = gp("ranthambore-tiger-in-golden-grass", 1600, 999, "A tiger moving through dry golden grass", "Bengal tiger walking through tall golden grass in Ranthambore")
const MIST = gp("ranthambore-tiger-walking-beside-misty-lake", 554, 554, "A tiger walking beside a misty lake with old ruins behind", "Tiger on the bank of a misty lake with ruins and a fort ridge in Ranthambore")
const DEER = gp("ranthambore-deer-in-lake-near-old-pavilion", 642, 478, "Deer feeding in the water near an old pavilion", "Sambar deer standing in a lake beside an old stone pavilion in Ranthambore")

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."

export const RANTHAMBORE: CityPageData = {
  path: "/cab-service-in-ranthambore",
  name: "Ranthambore",
  state: "Rajasthan",
  metaTitle: "Ranthambore Taxi Service: Innova ₹20/km",
  metaDescription:
    "Ranthambore and Sawai Madhopur taxi with Innova Crysta at ₹20/km. Jaipur and airport cabs, station pickup, fort visits. Call 9792-000-555.",
  keywords: [
    "ranthambore taxi service",
    "jaipur to ranthambore taxi",
    "jaipur to ranthambore cab",
    "cab from jaipur to ranthambore",
    "jaipur airport to ranthambore taxi fare",
    "jaipur to ranthambore taxi fare",
    "jaipur to ranthambore cab price",
    "jaipur to ranthambore national park cab",
    "car hire jaipur to ranthambore",
    "ranthambore to jaipur taxi",
  ],
  h1: "Ranthambore Taxi Service for Safari Holidays",
  h1Tagline: "Sawai Madhopur, Jaipur and Delhi Taxi for Ranthambore",
  intro:
    "Ranthambore is where a tiger may cross a track beneath a thousand year old fort. Visitors arrive from Jaipur, Delhi and Agra, or by train at Sawai Madhopur, and nearly all of them work to the clock of the morning and afternoon safari. This page explains Ranthambore taxi service in plain terms: per-km rates, the vehicle list, the Jaipur to Ranthambore cab, sample fares, safari timing, sightseeing and the questions people ask before booking.",
  quick: {
    q: "What is the Jaipur to Ranthambore taxi fare?",
    a: "Jaipur to Ranthambore is about **170 km**. At **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, the kilometre charge for a return of about 340 km is roughly **₹3,740, ₹5,440 and ₹6,800**. Tolls, parking, driver allowance and any minimum are listed in your written quote. One-way drops are quoted separately. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: COVER,
  photos: { 2: CUST.welcomeSign, 5: MIST, 10: DEER, 17: CP.tempoLed, 23: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Ranthambore",
    cover: { src: COVER.src, alt: COVER.alt, position: "55% 45%" },
    newFleet: true,
    moreHref: "/taxi/rajasthan-taxi-service-from-delhi",
    moreLabel: "Delhi to Rajasthan taxi",
    ctaLabel: "Get Ranthambore Cab Fare",
  },
  offers: ["Jaipur to Ranthambore cab", "Sawai Madhopur station pickup", "Safari gate transfer", "Fort and Ganesh temple visit"],
  related: [
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "about 170 km away" },
    { label: "Cab service in Kota", href: "/cab-service-in-kota", note: "the Chambal city" },
    { label: "Cab service in Bharatpur", href: "/cab-service-in-bharatpur", note: "the bird park" },
    { label: "Cab service in Alwar", href: "/cab-service-in-alwar", note: "Sariska tiger reserve" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
  ],
  sections: [
    {
      heading: "Ranthambore taxi service: what it covers",
      blocks: [
        p("A taxi for Ranthambore is mostly about getting you to the right place at the right hour. The reserve lies beside the town of Sawai Madhopur, with hotels strung along the road towards the park. Choose the kind of booking that matches your trip."),
        ol(
          "**Transfer.** Jaipur, Delhi or Agra to your Ranthambore hotel, and back.",
          "**Station pickup.** From Sawai Madhopur Junction to the hotel.",
          "**Round trip.** One car and driver for two or three days.",
          "**Local hire.** Fort, temple, village and dinner trips between safaris.",
          "**Circuit.** Ranthambore joined with Jaipur, Kota, Bharatpur or Agra.",
          "**Group travel.** A Tempo Traveller for families and office teams."
        ),
        p("Our booking is for the car and driver on public roads. Safari permits, gypsy or canter seats, park fees, guides and hotels are booked separately."),
      ],
    },
    {
      heading: "Ranthambore cab rates and vehicle list",
      blocks: [
        p("These indicative per-km rates are the same as on our other North India routes. The written quote for your date is what you pay."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples from Jaipur"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Long drives, camera bags, elders"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Groups and weddings"],
          ],
          "Indicative rates. Extras are shown in the quote."
        ),
        h3("Which vehicle should you choose"),
        p("For two travellers with cabin bags a sedan is good value. With large suitcases or photography gear, take an SUV. The Innova Crysta is the comfortable choice for the long run from Delhi. Nine or more people do better together in a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
        h3("A note on safari vehicles"),
        p("Your taxi does not drive into the tiger zones. Safaris use the authorised open gypsy or canter, so there is no need to book a larger road car for the sake of the jungle."),
      ],
    },
    {
      heading: "Jaipur to Ranthambore taxi",
      blocks: [
        p("This is the most requested route. The distance is about 170 km and the drive usually takes three to four hours, depending on the road chosen, roadworks and village traffic. Leave Jaipur by mid morning to reach comfortably before an afternoon safari, or the previous evening if your safari is at dawn."),
        p("A one-way Jaipur to Ranthambore cab suits travellers continuing by train. A round trip suits a two day break with the same driver. Say which you want, because the pricing differs: a one-way fare normally includes part of the car's journey home."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Jaipur return, about 340 km", "₹3,740", "₹5,440", "₹6,800"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Jaipur airport to Ranthambore taxi",
      blocks: [
        p("Flying into Jaipur lets you skip the city and head straight for the forest. Send your flight number and arrival terminal, and the driver waits at the agreed exit, following the landing time."),
        p("Count backwards from the safari. Allow time to collect bags, about four hours on the road and a little rest at the hotel. If the flight lands late in the evening, decide whether to drive through the night or sleep in Jaipur first; a rested start is safer. On the way out, leave a generous margin before a departure."),
      ],
    },
    {
      heading: "Jaipur to Ranthambore cab price: what decides it",
      blocks: [
        p("Two quotes for the same road can differ for good reasons. Compare them line by line."),
        ol(
          "Vehicle type and its age.",
          "One way, same day return or overnight return.",
          "Daily minimum kilometres on outstation hire.",
          "Tolls and parking, included or payable.",
          "Driver's night allowance when the car stays over.",
          "Waiting time and early morning charges."
        ),
        p("Ask for the total in writing before paying an advance, and keep the message on your phone."),
      ],
    },
    {
      heading: "Delhi to Ranthambore cab",
      blocks: [
        p("From Delhi the drive is about 370 km and usually takes five to seven hours, with the expressway route having made it easier. City traffic at the start and the last stretch of smaller road make the timing vary, so do not plan to arrive minutes before a safari."),
        p("Most guests leave before sunrise, reach for lunch and take the afternoon drive the next day or the same day if a permit is confirmed. Winter fog can add hours in late December and January."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Delhi return, about 740 km", "₹8,140", "₹11,840", "₹14,800"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Agra and Kota to Ranthambore",
      blocks: [
        p("Travellers on the classic circuit often go from the Taj Mahal to the tiger forest. Agra is about 280 km, a half day's drive, and Fatehpur Sikri or Bharatpur can be a pause on the way. From the south, Kota is around 140 km."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Kota return, about 280 km", "₹3,080", "₹4,480", "₹5,600"],
            ["Agra return, about 560 km", "₹6,160", "₹8,960", "₹11,200"],
          ],
          KM_NOTE
        ),
        p("See also our [cab service in Kota](/cab-service-in-kota) and [cab service in Bharatpur](/cab-service-in-bharatpur) pages."),
      ],
    },
    {
      heading: "Sawai Madhopur station pickup",
      blocks: [
        p("Sawai Madhopur Junction sits on the main line between Delhi and Mumbai and is also linked to Jaipur, so many visitors arrive by train. The park road and most hotels are a short drive from it."),
        p("Give the train number and coach. Trains can run late at night in the fog season, and a booked car saves bargaining on the platform after a long journey. For departures, ask your driver how early to leave from your particular hotel."),
      ],
    },
    {
      heading: "Safari timing and your taxi",
      blocks: [
        p("Safaris run in two shifts, early morning and afternoon, with clock times that change through the year. Many visitors are picked up from the hotel by the safari operator's gypsy or canter itself, so check your booking before arranging a gate transfer."),
        p("If your operator asks you to report at a boarding point or gate, tell us the time and place the evening before. Carry the same identity document used for the permit. Without it, entry can be refused, and no driver can change that."),
      ],
    },
    {
      heading: "Booking a safari: what to know before you travel",
      blocks: [
        p("Seats are limited and popular dates fill early, particularly winter weekends and holidays. Use the forest department's official booking system or a trusted agent, and check the current rules, zones and prices there."),
        p("A gypsy carries a small group and feels quieter. A canter is larger and often easier to find. The park is divided into zones, and tigers move between them, so no zone guarantees a sighting. Some zones usually close during the monsoon months. Arrange the permit first, then fix your travel around it."),
      ],
    },
    {
      heading: "Ranthambore Fort visit by taxi",
      blocks: [
        p("The fort rises on a flat topped hill inside the reserve and is part of the UNESCO listing of the Hill Forts of Rajasthan. Its walls, gateways, stepwells, temples and pavilions reward two to three hours, and the views over the lakes and forest are wide."),
        p("The approach runs through protected land, so access by private and hired vehicles follows forest rules that can change, especially on festival days or after wildlife movement. Confirm before going. The climb on foot is by stone steps; wear good shoes, carry water and keep food away from the monkeys."),
      ],
    },
    {
      heading: "Trinetra Ganesh temple inside the fort",
      blocks: [
        p("The three eyed Ganesh temple in the fort is loved across the region, and families send their first wedding invitation to it. Wednesdays and the Ganesh Chaturthi season bring very large crowds."),
        p("On such days expect restrictions, long walks from the stopping point and slow traffic on the park road. Start early, travel light and allow the driver to wait where parking is permitted."),
      ],
    },
    {
      heading: "Lakes, ruins and the wildlife around them",
      blocks: [
        p("The image many people carry home is of water and old stone together. Lakes such as Padam Talab, Raj Bagh and Malik Talab lie among ruined pavilions, where sambar deer wade in to feed and crocodiles sun themselves on the banks."),
        p("Langurs, chital, nilgai, wild boar, peacocks and many water birds are seen far more often than tigers. Leopards and sloth bears live here too. Go for the whole forest, and a tiger becomes a bonus rather than the only test of the day."),
      ],
    },
    {
      heading: "Local sightseeing between safaris",
      blocks: [
        p("The middle of the day is free, and a local car fills it well."),
        ol(
          "Ranthambore Fort and the Ganesh temple, rules permitting.",
          "A handicraft centre or village art studio.",
          "Chauth Mata temple at Chauth ka Barwara.",
          "Ghushmeshwar temple at Shiwar, a longer half day.",
          "Sawai Madhopur bazaar for sweets and supplies."
        ),
        p("Do not fill every gap. An hour of rest makes the afternoon safari far more enjoyable."),
      ],
    },
    {
      heading: "A two day Ranthambore plan from Jaipur",
      blocks: [
        h3("Day one"),
        p("Leave Jaipur after an early breakfast, check in by late morning and take the afternoon safari. Dinner at the hotel and an early night."),
        h3("Day two"),
        p("Morning safari, breakfast, then the fort if time and rules allow. Start back after lunch and reach Jaipur by evening. Keeping one driver for both days means bags stay with a known car and no search for transport at the end."),
      ],
    },
    {
      heading: "Three days for keen wildlife watchers",
      blocks: [
        p("Three days give four or five safaris in different zones, which improves your chances and your understanding of the forest. Keep one midday for the fort and another for rest or photography sorting."),
        p("Tell us the full plan when booking. The car can remain with you through the stay, or drop you and return on the last day; the second option is sometimes cheaper, so ask for both figures."),
      ],
    },
    {
      heading: "Best time to visit Ranthambore",
      blocks: [
        p("October to March brings pleasant days and cold mornings, and is the busiest season. April to June is very hot, yet animals gather near water and sightings can be good for those who can bear the heat. July to September is green and beautiful, with limited zone access."),
        p("Book permits, rooms and cars well ahead for late December, New Year and long weekends."),
      ],
    },
    {
      heading: "What to wear and carry",
      blocks: [
        p("Open safari vehicles are cold at dawn in winter and dusty in summer. Dress for both ends of the day."),
        ol(
          "Warm layers, a cap and a scarf in winter.",
          "Dull coloured cotton in summer.",
          "Identity document matching the safari booking.",
          "Binoculars, spare batteries and a dust cover for the camera.",
          "Water, regular medicines and sun protection."
        ),
      ],
    },
    {
      heading: "Forest manners and safety",
      blocks: [
        p("Stay seated in the safari vehicle, keep quiet near animals, do not use a flash and never litter. Do not press a guide or driver to leave the permitted route or to crowd a tiger."),
        p("On the highway, match the car's number plate with the one sent to you, share the trip with family and ask the driver to slow down whenever you wish. Rural stretches have cattle and tractors, so long night drives are best avoided."),
      ],
    },
    {
      heading: "Families and elderly travellers",
      blocks: [
        p("A safari lasts several hours on bumpy tracks. Think about this for small children, expectant mothers and anyone with back trouble, and ask your safari operator about age and health guidance."),
        p("For the road journey, an Innova Crysta gives easier seats and room for a folding wheelchair. Plan a tea break on the way and mention any child seat request early."),
      ],
    },
    {
      heading: "Weddings and corporate groups",
      blocks: [
        p("Resorts near the park host weddings and offsites with guests landing in Jaipur through the day. Send one sheet with names, arrival times, phone numbers and hotel details and name a coordinator."),
        p("We can combine sedans for late arrivals with Innova Crystas for family and Tempo Travellers for bigger batches. Winter wedding dates are busy, so confirm vehicles early."),
      ],
    },
    {
      heading: "Ranthambore to Jaipur taxi and onward drops",
      blocks: [
        p("The return needs as much planning as the arrival. A morning safari ends before noon or so, depending on season, so a departure after breakfast and packing reaches Jaipur by evening. For a flight the same day, leave a wide margin or skip that last safari."),
        p("You can also continue to Bharatpur, Agra or Delhi without going back through Jaipur. Explore arrival options on our [cab service in Jaipur](/popular-routes/cab-service-in-jaipur) page."),
      ],
    },
    {
      heading: "Food stops on the road from Jaipur",
      blocks: [
        p("The road passes small towns with tea stalls and simple vegetarian dhabas serving dal, rotis and seasonal vegetables. Choose a busy, clean one and prefer freshly cooked food and sealed water."),
        p("If you need a toilet break or have dietary needs, say so early, because good stops are spaced apart. Carry a few snacks for children and for the early safari morning."),
      ],
    },
    {
      heading: "Payments, changes and cancellations",
      blocks: [
        p("The booking is confirmed once the 15% advance is received and driver details are shared. The balance is paid as written in your quote, by cash, UPI or card where offered."),
        p("If a permit changes your timing, tell us at once. New stops, extra nights or longer waiting are priced and agreed before they happen. Cancellation terms are explained at booking, and safari or hotel refunds follow their own separate rules."),
      ],
    },
    {
      heading: "Distances to Ranthambore at a glance",
      blocks: [
        p("Use these figures to work out when to leave. They are measured roughly to Sawai Madhopur, so add the last few kilometres to your hotel on the park road."),
        table(
          ["From", "One-way distance", "Usual driving time"],
          [
            ["Kota", "about 140 km", "3 hours"],
            ["Jaipur city or airport", "about 170 km", "3 to 4 hours"],
            ["Bharatpur", "about 200 km", "4 to 4.5 hours"],
            ["Agra", "about 280 km", "5.5 to 6.5 hours"],
            ["Delhi", "about 370 km", "5 to 7 hours"],
          ],
          "Approximate road distances. Route choice, traffic and season change them."
        ),
        p("Times assume daylight driving with one short break. Rain in the monsoon and fog in deep winter call for extra margin, above all when a safari or a train is waiting at the other end."),
      ],
    },
    {
      heading: "Ranthambore as part of a Rajasthan holiday",
      blocks: [
        p("The forest makes a welcome change of pace in a trip full of forts and bazaars. A common order is Delhi, Agra, Ranthambore and Jaipur, which places the wildlife between the Taj Mahal and the Pink City. Another starts in Jaipur and continues through Ranthambore and Kota or Bundi towards Udaipur."),
        p("Plan two nights at the park, so that one missed or quiet safari does not end your chances. Keep the heaviest sightseeing away from the day of a long drive. When one car covers the whole circuit, give us every night halt at the start; the quote can then show the total kilometres, daily minimum and driver allowance together instead of as surprises along the way."),
        p("Guests from abroad often ask whether to travel by train or road. Trains are pleasant for the Sawai Madhopur leg, while a car gives door to door movement, flexible breaks and no carrying of bags between platforms. Choose by your timings and comfort."),
      ],
    },
    {
      heading: "Photographers: getting the most from your visit",
      blocks: [
        p("Light in Ranthambore is soft at dawn and warm in the last hour of the afternoon, with mist over the lakes on some winter mornings. A telephoto lens helps with distant animals, and a second wider lens captures the ruins and banyan trees that give this forest its character."),
        p("Vehicles move and halt on uneven tracks, so a bean bag is often more useful than a tripod. Carry equipment inside the car with you on the highway and never leave it on view at a tea stop. Camera rules and any fees are set by the authorities, so check them when you book your permit."),
      ],
    },
    {
      heading: "How to book a Ranthambore taxi",
      blocks: [
        p("Call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup city, hotel name and travel dates.",
          "Add your safari slot, train number or flight number.",
          "Choose sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Read the written fare and its inclusions.",
          "Pay the advance and receive your driver and car details."
        ),
        p("A good operator puts the fare in writing, uses a commercially registered car and answers the phone on the morning of travel."),
      ],
    },
  ],
  faqs: [
    { question: "How far is Ranthambore from Jaipur by taxi?", answer: "About 170 km, usually three to four hours by road." },
    { question: "What is the Jaipur to Ranthambore cab fare?", answer: "For a return of about 340 km the kilometre charge is roughly ₹3,740 by sedan, ₹5,440 by SUV and ₹6,800 by Innova Crysta, before tolls and other charges." },
    { question: "Can I book a one-way taxi from Jaipur to Ranthambore?", answer: "Yes, one-way drops are available with a written fare. It is not simply half of the return price." },
    { question: "What is the Jaipur airport to Ranthambore taxi fare?", answer: "It is close to the city fare for a similar distance. Ask for a quote with your flight time, since parking and night charges may apply." },
    { question: "Can my taxi go inside Ranthambore National Park for the safari?", answer: "No, safaris use authorised gypsy or canter vehicles booked separately." },
    { question: "Which station is used for Ranthambore?", answer: "Sawai Madhopur Junction, a short drive from the park road hotels." },
    { question: "How far is Ranthambore from Delhi?", answer: "About 370 km, usually five to seven hours by road." },
    { question: "What is the best time for tiger sighting in Ranthambore?", answer: "The hot months of April to June often give more sightings near water, while October to March is more comfortable. No sighting is guaranteed." },
    { question: "Can I visit Ranthambore as a day trip from Jaipur?", answer: "It is possible with one safari, but it makes a long day. An overnight stay is better." },
    { question: "Do you book safari tickets?", answer: "No, our booking covers the car and driver. Book safari permits through official channels or a trusted agent." },
    { question: "Which car is best for Ranthambore from Delhi?", answer: "An Innova Crysta is the most comfortable for the long drive, especially for families." },
    { question: "Are tolls and parking included?", answer: "Your written quote states what is included. Confirm before paying the advance." },
    { question: "How early should I book a cab?", answer: "A few days ahead is sensible, and earlier for winter weekends and holidays." },
    { question: "What is the Ranthambore taxi contact number?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
  ],
}
