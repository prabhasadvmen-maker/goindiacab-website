import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const gp = (file: string, width: number, height: number, caption: string, alt: string): GuestPhoto => ({ src: `/guest-photos/${file}.jpg`, width, height, caption, alt })

const CARS = gp("rajasthan-guests-beside-white-cars", 493, 1280, "Two guests beside their cars on a road break", "Two smiling guests standing beside white cars during a road trip")
const ELEPHANT = gp("rajasthan-guest-meeting-decorated-elephant", 960, 1280, "A guest meeting a decorated elephant on a Rajasthan trip", "A guest gently touching the trunk of a decorated elephant in Rajasthan")

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, state charges and any daily minimum are confirmed in your written quote."

export const CHITTORGARH: CityPageData = {
  path: "/cab-service-in-chittorgarh",
  name: "Chittorgarh",
  state: "Rajasthan",
  metaTitle: "Chittorgarh Taxi Service: Tempo from ₹24/km",
  metaDescription:
    "Chittorgarh Tempo Traveller from ₹24/km, with sedan and SUV cabs too. Fort tour, station pickup, Sanwariya Seth, Nathdwara. Call 9792-000-555.",
  keywords: [
    "chittorgarh taxi service",
    "cab service in chittorgarh",
    "chittorgarh taxi",
    "taxi in chittorgarh",
    "cab in chittorgarh",
    "chittorgarh to nathdwara taxi",
    "chittorgarh to nathdwara taxi fare",
    "chittorgarh to sanwariya seth taxi",
    "chittorgarh taxi on hire",
    "udaipur to chittorgarh cab",
  ],
  h1: "Chittorgarh Taxi Service for Fort Sightseeing",
  h1Tagline: "Fort Sightseeing, Station and Outstation Taxi",
  intro:
    "Chittorgarh is a city you read from its hill. The fort above it is one of the largest in India, a long plateau of palaces, temples, towers and water tanks that carries centuries of Mewar's memory. It is too spread out to enjoy on foot and too rich to rush. This page explains Chittorgarh taxi service: per-km rates, the vehicle list, a fort route, station pickups, trips to Udaipur, Nathdwara and Sanwariya Seth, sample fares and the questions travellers ask.",
  quick: {
    q: "How much does a taxi service in Chittorgarh cost?",
    a: "Chittorgarh taxi rates start at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, with Tempo Travellers from ₹24 per km. Fort sightseeing and local hire carry a minimum fare, and tolls, parking, driver allowance and state charges are written in your quote before the advance. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: CUST.garlandVan,
  photos: { 1: CUST.welcomeSign, 6: ELEPHANT, 13: CARS, 19: CP.tempoLed, 26: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Chittorgarh",
    cover: { src: CUST.garlandVan.src, alt: CUST.garlandVan.alt, position: "50% 45%" },
    newFleet: true,
    moreHref: "/taxi/rajasthan-taxi-service-from-delhi",
    moreLabel: "Delhi to Rajasthan taxi",
    ctaLabel: "Get Chittorgarh Cab Fare",
  },
  offers: ["Chittorgarh Fort sightseeing cab", "Chittorgarh Junction pickup", "Sanwariya Seth and Nathdwara trip", "Udaipur airport transfer"],
  related: [
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "about 115 km away" },
    { label: "Cab service in Ajmer", href: "/cab-service-in-ajmer", note: "Dargah and Pushkar side" },
    { label: "Cab service in Kota", href: "/cab-service-in-kota", note: "the Chambal city" },
    { label: "Cab service in Mount Abu", href: "/cab-service-in-mount-abu", note: "the hill station" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
  ],
  sections: [
    {
      heading: "Chittorgarh taxi service: what you can book",
      blocks: [
        p("Visitors come to Chittorgarh for the fort, pilgrims pass through for Sanwariya Seth and Nathdwara, and the city's industry brings a steady stream of business travellers. A car with a driver serves all three. Pick the booking that fits."),
        ol(
          "**Fort sightseeing.** A half day or full day around the hill.",
          "**Station transfer.** From Chittorgarh Junction to hotel or fort.",
          "**Temple trip.** Sanwariya Seth, Nathdwara and Eklingji.",
          "**Outstation drop.** One way to Udaipur, Ajmer, Kota or Jaipur.",
          "**Round trip.** The same car for two or more days.",
          "**Group travel.** A Tempo Traveller for families and tour parties."
        ),
        p("Go India Cab provides the car and driver. Fort tickets, guides, temple arrangements and hotels are separate."),
      ],
    },
    {
      heading: "Chittorgarh cab rates and vehicle list",
      blocks: [
        p("These indicative per-km rates match our other North India pages. The written quote for your date and route is final."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples, station drops"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Elders and long days"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Pilgrim and tour groups"],
          ],
          "Indicative rates. Extras are listed in the quote."
        ),
        h3("Which car suits Chittorgarh"),
        p("A sedan handles the fort road comfortably for two or three people. Families with suitcases travelling onward to Udaipur should take an SUV. The Innova Crysta is easier on knees and backs during repeated getting in and out. Large parties can travel together in a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."),
        h3("What may be added to the fare"),
        p("Outstation hire often carries a daily kilometre minimum. Ask about waiting, night driving, the driver's allowance, parking and tolls. A clear total is worth more than a low per-km headline."),
      ],
    },
    {
      heading: "Chittorgarh Fort sightseeing by taxi",
      blocks: [
        p("The fort stands on a hill above the plain and is part of the UNESCO listing of the Hill Forts of Rajasthan. A winding road climbs through a series of gates to the top, where monuments are scattered over several kilometres. With a car you move from one to the next and save your energy for looking."),
        p("Your driver drops you near each site and waits at permitted parking. The narrow gateways see two way traffic, so patience helps at busy hours. Large vehicles may face restrictions; tell us your group size so we plan the right one."),
        p("Allow at least three to four hours. History lovers can easily spend the whole day, and the light on the towers late in the afternoon is worth waiting for."),
      ],
    },
    {
      heading: "A suggested route through the fort",
      blocks: [
        ol(
          "**Climb** through the gates to the plateau.",
          "**Rana Kumbha Palace**, the ruined royal residence.",
          "**Fateh Prakash Palace** and its museum.",
          "**Meera temple** and the Kumbha Shyam temple beside it.",
          "**Vijay Stambh**, the tower of victory.",
          "**Gaumukh reservoir** and nearby shrines.",
          "**Kalika Mata temple** and **Padmini's Palace** by the water.",
          "**Kirti Stambh**, the Jain tower, on the way round."
        ),
        p("The order can change with crowds and sunlight. A licensed guide hired at the fort adds the stories that stones alone do not tell."),
      ],
    },
    {
      heading: "Vijay Stambh and Kirti Stambh",
      blocks: [
        p("Vijay Stambh was raised in the fifteenth century by Rana Kumbha to mark a military victory. Its nine storeys are covered in carvings of gods and everyday figures, and it has become the emblem of the city. Entry to the inside depends on the rules in force on the day."),
        p("Kirti Stambh is older and smaller, dedicated to the first Jain Tirthankara. It is quieter than its famous neighbour and rewards a slow walk around the base. Remove shoes where asked at the temple next to it."),
      ],
    },
    {
      heading: "Palaces of Kumbha and Padmini",
      blocks: [
        p("Rana Kumbha's palace is a maze of broken walls, balconies and courtyards near the entry to the plateau. Watch the uneven ground, especially with children."),
        p("Padmini's Palace looks over a small lake with a pavilion in its middle. It is tied to the much told story of Queen Padmini, which mixes history, poetry and legend. Enjoy it as a place where memory and storytelling meet."),
      ],
    },
    {
      heading: "Temples of the fort and Meera Bai",
      blocks: [
        p("Chittorgarh is closely linked with Meera Bai, the saint poet whose songs to Krishna are sung across India. The temple connected with her draws devotees who sit quietly for a while before moving on."),
        p("Kalika Mata temple, originally dedicated to the sun, is an active shrine that fills during Navratri. Dress modestly, keep your voice low and follow the queue. Festival days bring traffic on the fort road, so start early."),
      ],
    },
    {
      heading: "Light and sound show and evening plans",
      blocks: [
        p("The fort has hosted an evening light and sound programme that narrates its history. Show timings, language and availability change, so confirm on the day before building your evening around it."),
        p("If you stay for it, tell us in advance. Waiting after dark is added to your hire, and it is simpler to agree this than to search for a ride down the hill at night."),
      ],
    },
    {
      heading: "Chittorgarh Junction pickup and local hire",
      blocks: [
        p("Chittorgarh Junction is an important station with trains from Delhi, Jaipur, Mumbai, Udaipur and Madhya Pradesh. Give the train number and the driver follows its running status."),
        p("Many travellers arrive in the morning, see the fort with bags safely in the car and catch an evening train. Ask us to plan the timings around your departure. A local package also covers business meetings, factory visits, family functions and hospital appointments."),
      ],
    },
    {
      heading: "Chittorgarh to Sanwariya Seth taxi",
      blocks: [
        p("The Sanwariya Seth temple at Mandaphiya, about 40 km away, is a much loved Krishna shrine where devotees arrive from several states. A taxi from Chittorgarh makes a comfortable half day."),
        p("Ekadashi, Amavasya and festival days bring very heavy crowds. Parking may be at a distance, so leave early, carry little and agree a meeting point with your driver."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Sanwariya Seth return, about 80 km", "₹880", "₹1,280", "₹1,600"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Chittorgarh to Nathdwara taxi fare",
      blocks: [
        p("Nathdwara, home of the Shrinathji temple, is about 110 km away, usually two to two and a half hours. Darshan takes place in set sessions through the day with closed intervals between them, so plan your arrival around the timing you want."),
        p("Phones, bags and cameras are restricted inside, and your car is a convenient place to leave permitted belongings. Elders may wish to go on a weekday."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Nathdwara return, about 220 km", "₹2,420", "₹3,520", "₹4,400"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Chittorgarh to Udaipur cab",
      blocks: [
        p("Udaipur is about 115 km away, two to two and a half hours on a good highway. The two places make a natural pair: the lake city's palaces and the older Mewar capital on its hill. Many visitors do Chittorgarh as a day trip from Udaipur."),
        p("Udaipur airport lies on this side of the city, roughly 90 km from Chittorgarh. Send your flight time and leave a sensible margin. See our [cab service in Udaipur](/cab-service-in-udaipur) page for city sightseeing."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Udaipur airport return, about 180 km", "₹1,980", "₹2,880", "₹3,600"],
            ["Udaipur city return, about 230 km", "₹2,530", "₹3,680", "₹4,600"],
          ],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Chittorgarh to Ajmer, Kota and Jaipur",
      blocks: [
        p("Onward travel is easy in several directions. A one-way drop can carry your luggage straight to the next hotel, and a stop on the way can be added to the quote."),
        table(
          ["Round trip from Chittorgarh", "Sedan", "SUV", "Innova Crysta"],
          [
            ["Kota, about 340 km", "₹3,740", "₹5,440", "₹6,800"],
            ["Ajmer, about 380 km", "₹4,180", "₹6,080", "₹7,600"],
            ["Jaipur, about 620 km", "₹6,820", "₹9,920", "₹12,400"],
          ],
          KM_NOTE
        ),
        p("Read more on our [cab service in Ajmer](/cab-service-in-ajmer) and [cab service in Kota](/cab-service-in-kota) pages."),
      ],
    },
    {
      heading: "Distances from Chittorgarh at a glance",
      blocks: [
        table(
          ["From Chittorgarh to", "One-way distance", "Usual time"],
          [
            ["Sanwariya Seth", "about 40 km", "1 hour"],
            ["Nathdwara", "about 110 km", "2 to 2.5 hours"],
            ["Udaipur", "about 115 km", "2 to 2.5 hours"],
            ["Bundi", "about 150 km", "3 hours"],
            ["Kota", "about 170 km", "3 to 3.5 hours"],
            ["Ajmer", "about 190 km", "3 to 3.5 hours"],
            ["Jaipur", "about 310 km", "5 to 6 hours"],
          ],
          "Approximate road distances. Route and traffic change the time."
        ),
      ],
    },
    {
      heading: "Bassi, Menal and nature detours",
      blocks: [
        p("Those with an extra day can leave the crowds behind. Bassi, about 25 km out, is known for wooden craft and a small wildlife area. Menal, further towards Bundi, has old temples beside a seasonal waterfall that is lively only after good rain."),
        p("Facilities at these places are modest. Carry water and snacks, check road conditions in the monsoon and stay well back from the edge near flowing water."),
      ],
    },
    {
      heading: "One day in Chittorgarh",
      blocks: [
        h3("Morning"),
        p("Pickup from the station or hotel, climb to the fort early and cover the palaces and Meera temple while it is cool."),
        h3("Afternoon"),
        p("Lunch in town, then return for Vijay Stambh, the reservoir and Padmini's Palace."),
        h3("Evening"),
        p("Watch the light change from a viewpoint, then take your train or drive on to Udaipur."),
      ],
    },
    {
      heading: "Two days with pilgrimage and history",
      blocks: [
        p("Give the first day entirely to the fort. On the second, set out early for Sanwariya Seth, continue to Nathdwara for an afternoon darshan and end the day in Udaipur. One car carries the family and its bags throughout."),
        p("Send us the temple timings you have in mind. We will suggest a departure hour, though queues can never be predicted exactly."),
      ],
    },
    {
      heading: "Best time to visit Chittorgarh",
      blocks: [
        p("October to March is the most comfortable season for walking among monuments. April to June is very hot on the exposed plateau, so go early or late. July to September turns the hill green and fills the tanks, with slippery stones after showers."),
        p("Navratri, temple festivals and winter holidays are busy. Book a car ahead for those dates."),
      ],
    },
    {
      heading: "Food and shopping",
      blocks: [
        p("Simple Rajasthani meals of dal, baati and gatte are easy to find, along with tea stalls and sweet shops in the old town. Choose busy counters and drink sealed water."),
        p("Look for painted wooden items associated with the Bassi craft and printed textiles. Set aside a fixed time for shopping if a train is waiting."),
      ],
    },
    {
      heading: "Comfort for families and elderly travellers",
      blocks: [
        p("The fort involves short walks, steps and uneven stone at almost every stop. A car shortens the distances but cannot reach inside the monuments, so choose a few sites well instead of trying to see all."),
        p("Carry hats, medicines and water. Mention a child seat or folding wheelchair while booking. Keep children close on walls and near water tanks."),
      ],
    },
    {
      heading: "Safety and courtesy on the hill",
      blocks: [
        p("Do not leave bags visible in a parked car. Feed no monkeys, stay behind barriers and avoid climbing on ruins for photographs. Guides and vendors are free to offer and you are free to decline politely."),
        p("Match your vehicle number with the booking message and share it with family, particularly for early or late station transfers."),
      ],
    },
    {
      heading: "Business travel and industrial visits",
      blocks: [
        p("Cement and allied industry around Chittorgarh and Nimbahera brings engineers, auditors and vendors through the district. A pre-booked car from the station or Udaipur airport saves an uncertain search at odd hours."),
        p("Share the plant address, gate rules, contact person and billing details while booking. Say whether the car should wait or return at a set time."),
      ],
    },
    {
      heading: "Weddings and group tours",
      blocks: [
        p("Families hosting functions in the district often need several vehicles at once, and school and history groups arrive by coach connections or train. Send one list with arrival times, numbers and luggage, and name a coordinator."),
        p("We can mix sedans, Innova Crystas and Tempo Travellers so that no one is left waiting at the station."),
      ],
    },
    {
      heading: "What your written quote should include",
      blocks: [
        p("Check the vehicle type, pickup and drop, dates, included kilometres and hours, and the rate beyond them. It should say whether tolls, parking, tax and the driver's night allowance are included."),
        p("Keep the message on your phone. If your plan changes, ask for the revised figure in writing before agreeing."),
      ],
    },
    {
      heading: "Payments, changes and cancellations",
      blocks: [
        p("The booking is confirmed once the 15% advance is received and driver details are shared. Pay the balance as your quote states, by cash, UPI or card where offered."),
        p("If your train is delayed or you want to add a temple, tell us early. Extra distance or waiting is priced and agreed before the car moves. Cancellation terms are explained at booking."),
      ],
    },
    {
      heading: "A short history of the fort, for first time visitors",
      blocks: [
        p("Chittor was for centuries the pride of the Mewar kingdom. Its position on a long, steep sided hill gave its rulers a commanding view of the plains and made it a prize that rival powers wanted. The fort was besieged and taken more than once, and local memory holds on to the courage and the grief of those days with great feeling."),
        p("After the last of the great sieges in the sixteenth century, the centre of Mewar moved to Udaipur, which is why the two places feel like chapters of one story. The buildings you see come from different periods: early temples and reservoirs, towers raised in times of strength, and palaces left as ruins."),
        p("Knowing this much before you arrive changes the visit. A broken wall becomes a room where people lived, and a tank becomes the reason a whole community could hold out on a hill. A licensed guide can fill in names and dates, and will usually tell you which tales are recorded history and which belong to poetry."),
      ],
    },
    {
      heading: "Udaipur to Chittorgarh day trip: how to plan it",
      blocks: [
        p("Leave Udaipur by eight in the morning and you can be climbing the fort road before eleven. Spend four hours on the hill, have a late lunch in town and start back by late afternoon to reach Udaipur in the evening. The day is long but not tiring when someone else is driving."),
        p("In summer, begin an hour or two earlier. Carry water from the start, wear shoes that slip off easily for temples and keep the plan to the sites you care about most. If you would like to include Eklingji or Nathdwara on the same day, say so while booking; it is possible only with a very early start and careful attention to darshan timings."),
      ],
    },
    {
      heading: "Photography around Chittorgarh Fort",
      blocks: [
        p("The towers look their best in the early morning and in the hour before sunset, when the stone turns warm and shadows bring out the carving. Palace ruins reflected in the water tanks make calm compositions on still days."),
        p("Ask before photographing people and worshippers, follow the signs inside temples and do not fly a drone without official permission. Your driver can tell you where a brief halt is allowed; stopping on a bend or in a gateway blocks everyone behind."),
      ],
    },
    {
      heading: "Early and late transfers",
      blocks: [
        p("Several trains reach or leave Chittorgarh at hours when public transport is thin, and flights from Udaipur can be just as awkward. Book these transfers the previous day at the latest, share a second phone number and confirm the pickup point with a landmark."),
        p("Keep your phone charged and answer the driver's call. If a train is running late, a short message lets the car arrive at the right time. Any night charge is mentioned in your quote, so there is nothing to argue about at the station gate."),
      ],
    },
    {
      heading: "How to book a Chittorgarh taxi",
      blocks: [
        p("Call or WhatsApp +91-9792-000-555, or use the form on this page."),
        ol(
          "Send pickup, drop, date and time.",
          "Choose sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Add your train or flight number and every stop.",
          "Read the written fare and what it includes.",
          "Pay the advance and receive your driver and car details."
        ),
        p("Before choosing any operator, confirm that the fare is written, the car is registered for commercial use and the cancellation terms are clear."),
      ],
    },
  ],
  faqs: [
    { question: "What is the per km rate of a taxi in Chittorgarh?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24." },
    { question: "Can a taxi go inside Chittorgarh Fort?", answer: "Yes, a road climbs to the plateau and cars move between the main sites. Restrictions for larger vehicles can apply." },
    { question: "How long does Chittorgarh Fort take to see?", answer: "Three to four hours for the main monuments, or a full day at an easy pace." },
    { question: "How can I book a cab service in Chittorgarh?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555 with your route, date and passenger count." },
    { question: "What is the Chittorgarh to Nathdwara taxi fare?", answer: "For a return of about 220 km the kilometre charge is roughly ₹2,420 by sedan, ₹3,520 by SUV and ₹4,400 by Innova Crysta, before tolls and other charges." },
    { question: "How far is Sanwariya Seth from Chittorgarh?", answer: "About 40 km, around an hour by road." },
    { question: "How far is Udaipur from Chittorgarh?", answer: "About 115 km, usually two to two and a half hours." },
    { question: "Can I do Chittorgarh as a day trip from Udaipur?", answer: "Yes, it is a popular day trip. Start early to see the fort without rushing." },
    { question: "Do you pick up from Chittorgarh Junction?", answer: "Yes, send your train number so the driver can follow its running status." },
    { question: "Is a guide included with the cab?", answer: "No, the driver drives and waits. Hire a licensed guide at the fort if you wish." },
    { question: "Which car is best for elderly passengers?", answer: "An Innova Crysta, which has comfortable seats and easier space for repeated stops." },
    { question: "Can I book a one-way taxi to Jaipur?", answer: "Yes, one-way drops are available with a written fare." },
    { question: "Are tolls and parking included?", answer: "Your quote states what is included. Confirm before paying the advance." },
    { question: "How early should I book?", answer: "A day or two ahead is usually fine, earlier for festivals and winter weekends." },
  ],
}
