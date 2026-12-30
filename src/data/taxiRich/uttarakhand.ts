import { p, h3, ol, table, type Section } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { FAQ } from "@/src/types"

/** A section of the rich route page. `slot` marks where a price table built from the site's fare data is shown. */
export type RichSection = Section & { slot?: "fares" | "perkm" | "chardham" }

export type FareConfig = {
  /** "docs" shows per-vehicle fares from the destination docs; "cards" shows distance, time and starting fare from the hub cards. */
  mode: "docs" | "cards"
  slugs: string[]
  /** A destination doc whose per-km rates are shown in the "perkm" table. */
  perKmDoc: string
  /** In "docs" mode: one-way and round trip fares in two tables, with Tempo Traveller in the second. */
  roundTripTable?: boolean
  /** Destinations that also get a full per-vehicle table when mode is "cards". */
  fullDocs?: string[]
}

export type TaxiRich = {
  slug: string
  state: string
  fare: FareConfig
  description: string
  metaTitle: string
  metaDescription: string
  /** Hero photo, shown uncropped, in place of the route banner. */
  hero?: GuestPhoto
  /** Date of the last content change, for the Article schema. */
  updated?: string
  photos: Record<number, GuestPhoto>
  sections: RichSection[]
  faqs: FAQ[]
}

const PHOTO_VAN: GuestPhoto = {
  src: "/uttarakhand-photos/tempo-traveller-interior-pushback-seats-led-lights.jpg",
  width: 800,
  height: 1067,
  caption: "Inside a Tempo Traveller for groups",
  alt: "Interior of a Tempo Traveller with rows of pushback seats, a carpeted aisle and ceiling lights, for group trips from Delhi to Uttarakhand",
}
const PHOTO_GUESTS: GuestPhoto = {
  src: "/uttarakhand-photos/guests-and-driver-beside-white-toyota-go-india-cab.jpg",
  width: 800,
  height: 1067,
  caption: "Guests with their Go India Cab driver at pickup",
  alt: "Two guests standing with their driver beside a white Toyota with Go India Cab lettering on the rear window",
}

export const uttarakhandRich: TaxiRich = {
  slug: "uttarakhand-taxi-service-from-delhi",
  state: "Uttarakhand",
  fare: { mode: "docs", perKmDoc: "rishikesh-cab", slugs: ["haridwar-cab-service", "rishikesh-cab", "dehradun-cab-service", "mussoorie-cab-service", "nainital-cab-service", "jim-corbett-cab-service", "lansdowne-cab-service", "ranikhet-cab-service", "kausani-cab-service", "auli-cab-service"] },
  description:
    "Book a Delhi to Uttarakhand taxi with a driver for Haridwar, Rishikesh, Dehradun, Mussoorie, Nainital, Jim Corbett and the Char Dham. Choose one-way or round trip, compare fares by car in the price list below, and get the driver's details before you travel.",
  metaTitle: "Delhi to Uttarakhand Taxi Service: Fare, Routes & One-Way Cab",
  metaDescription:
    "Book a Delhi to Uttarakhand taxi for Haridwar, Mussoorie, Nainital, Corbett and Char Dham. See one-way and round-trip fares by car plus route tips.",
  photos: { 4: PHOTO_GUESTS, 8: PHOTO_VAN },
  sections: [
    {
      heading: "Delhi to Uttarakhand taxi service: what you can book",
      blocks: [
        p("Uttarakhand begins about 200 km north-east of Delhi, and from there the road climbs into the Himalayan foothills. Pilgrims go to Haridwar and Rishikesh, families to Mussoorie and Nainital, and wildlife lovers to Jim Corbett. Further north, the Char Dham temples sit at the end of long mountain roads. Our Delhi to Uttarakhand taxi service covers all of these, with a car and a driver who has driven the route before."),
        p("You can book three kinds of trip. A **one-way drop** takes you from Delhi to your destination and ends there. A **round trip** keeps the same car and driver with you for the whole holiday and brings you back. A **multi-day tour** links several places on one booking, such as Rishikesh, Mussoorie and Dehradun in four days. We also arrange pickups from Delhi airport and the railway stations, and drops at Dehradun's Jolly Grant airport for travelers who fly out."),
        p("Each booking gives you a written fare before you pay, the driver's name and phone number, and the car plate before the trip begins. Our team answers by phone and WhatsApp at any hour, which matters on mountain roads when plans change."),
      ],
    },
    {
      heading: "Delhi to Uttarakhand taxi fare: price list by destination and car",
      slot: "fares",
      blocks: [
        p("The table below shows one-way and round-trip fares from Delhi for the main Uttarakhand destinations, by vehicle. Each fare is a range, because the final amount depends on your date, your pickup point in Delhi or the NCR and your exact drop in town. The precise figure for your trip appears in the search box before you pay."),
      ],
    },
    {
      heading: "Per-kilometer rates for extra distance",
      slot: "perkm",
      blocks: [
        p("A package fare covers the main route between Delhi and your drop. If you add sightseeing, a day trip from your hotel or a detour, the extra distance is charged at the rate for your vehicle, shown below. Hill driving is slow and fuel-hungry, so planning your stops in advance usually costs less than adding them on the way."),
      ],
    },
    {
      heading: "What the fare includes and what is paid separately",
      blocks: [
        p("Two quotes for the same route can differ by thousands of rupees, and the cause is almost always what each one leaves out. Our quote lists every item on its own line, so you can compare it with any other offer on equal terms."),
        ol(
          "**Kilometers.** The distance charged for your route, with a daily minimum on round trips.",
          "**Driver allowance.** A fixed amount per day for the driver's meals and stay, especially on overnight halts in the hills.",
          "**Tolls.** Highway and expressway tolls on your route, shown at the current rate. Toll rates are revised from time to time, which is why this page prints no toll figure.",
          "**Parking and entry charges.** Town entry fees, parking at temples, lakes and viewpoints, and park entries.",
          "**State taxes and permits.** Charges for entering Uttarakhand, and any extra permit if your route needs one.",
          "**Night driving.** Any additional amount if the driver must travel late at night, shown before you confirm.",
          "**GST.** Added as applicable."
        ),
        p("Safari tickets in Jim Corbett and entry to protected areas are separate from the cab fare and are arranged through the park's own booking system. We tell you which of them need to be reserved ahead of time."),
      ],
    },
    {
      heading: "One-way, round trip and multi-day: how Uttarakhand trips are priced",
      blocks: [
        p("A one-way drop to a hill town is priced on the distance and the empty return of the car. A round trip is priced on the total kilometers, with a daily allowance for the driver and a minimum distance per day. For a short stay of one night, a one-way plus a separate one-way back is sometimes cheaper than a round trip. For a stay of three nights or more, a round trip usually works out better, because the driver and car stay with you and can take you to local sights."),
        p("On a multi-day tour, every day on the road counts, including days when the car does only a short local drive. Tell us your day-by-day plan and we will show the price of each version. If your return date is not fixed, say so when you book. We can note the plan as open and confirm the final kilometers when you are back."),
      ],
    },
    {
      heading: "The road from Delhi: routes, expressways and timing",
      blocks: [
        p("Most Uttarakhand trips begin on the roads north-east of Delhi, through Meerut, Muzaffarnagar and Roorkee. The first hour inside Delhi and Ghaziabad decides the whole day. A pickup before 6 AM usually clears the city quickly, while a 9 AM start can add well over an hour. Newer expressway sections have shortened the early part of the journey, and the driver chooses the best combination of roads on the day."),
        p("Haridwar and Rishikesh are on the plains side, so the drive is mostly highway. Dehradun is reached through the Mohand pass or the Doiwala side, and Mussoorie begins its climb about 35 km after Dehradun. For Nainital and Jim Corbett, the road runs through Moradabad toward Haldwani or Ramnagar instead. Ranikhet, Kausani and Almora continue beyond Nainital on narrower hill roads."),
        p("In July and early August, the Kanwar Yatra fills the roads toward Haridwar with pilgrims on foot. Traffic is diverted, some stretches close for long hours, and journey times can double. If your dates fall in this period, book early and let the driver choose the safest route. Monsoon rain can also bring landslides on hill roads between June and September."),
      ],
    },
    {
      heading: "Destination guide: where the road leads",
      blocks: [
        h3("Delhi to Haridwar taxi"),
        p("Haridwar is the easiest trip from Delhi and works well as a one-day return or a one-way drop. Evening Ganga Aarti at Har Ki Pauri draws large crowds, so plan to be at the ghat early. If your group includes elders, we suggest a hotel close to the ghat and a drop point that avoids the pedestrian-only streets. For local sightseeing, railway station pickups and airport transfers inside the city, see our [best cab service in Haridwar](/popular-routes/best-cab-service-in-haridwar) page."),
        h3("Delhi to Rishikesh taxi"),
        p("Rishikesh is a short step beyond Haridwar. Many travelers combine the two on one booking. Camps and resorts near the river can be a long distance beyond the town, on narrow lanes, so tell us the property name and we will check the access for your vehicle."),
        h3("Delhi to Dehradun and Mussoorie taxi"),
        p("Dehradun is a business and family destination and also the gateway to Mussoorie. The hill road is steep and winding, and weekends are crowded. Cars from outside the area may be asked to pay a small entry fee at the town gate, and parking near Mall Road is limited, so we suggest a drop at your hotel first."),
        h3("Delhi to Nainital and Bhimtal taxi"),
        p("Nainital's lake area is busy on weekends and holidays, and vehicles are held at designated parking points when the town fills up. The road beyond Haldwani is steep, and the last hour can be slow in peak season. For stays in Bhimtal, Sattal or Mukteshwar, share the hotel name so the driver can plan the correct approach road."),
        h3("Delhi to Jim Corbett taxi"),
        p("Corbett's main gates are at Ramnagar, and the drive from Delhi is mostly flat until the last stretch. Many safari zones close during the monsoon, while Jhirna stays open through the year. Book safari slots on the park's official portal as early as you can, because the best months fill up weeks in advance."),
        h3("Delhi to Lansdowne, Ranikhet, Kausani and Auli taxi"),
        p("Lansdowne is a quiet hill station reached through Kotdwar, and it is a good choice for a weekend. Ranikhet and Kausani lie further into Kumaon and are best treated as a two-night trip. Auli is a long day on mountain roads past Rishikesh and Joshimath, and snow can close the final stretch between December and March."),
      ],
    },
    {
      heading: "Char Dham by taxi: Kedarnath, Badrinath, Gangotri and Yamunotri",
      slot: "chardham",
      blocks: [
        p("The Char Dham trip is the most demanding road journey in Uttarakhand, and it needs more planning than a hill-station weekend. The roads are narrow, the distances are long and the weather can change within hours. A driver with experience on these mountain routes is more valuable here than a larger car."),
        ol(
          "**Register before you travel.** Pilgrims are expected to register for the yatra through the Uttarakhand government's official portal. Carry the registration slip and a photo ID for every passenger.",
          "**Know where the taxi stops.** For Kedarnath, a car goes as far as the road-head near Sonprayag and Gaurikund. The last part of the journey is on foot, by pony or by helicopter. Gangotri, Yamunotri and Badrinath each have their own last stretch, and for Yamunotri a short walk follows after the road ends.",
          "**Plan around the season.** The temples are open only for part of the year, usually from late April or May to October or November, with exact dates announced each year. Rain and landslides are common from July to September.",
          "**Budget extra days.** Each dham needs one night near the road-head, and bad weather can delay the return. A flexible booking is safer than a tight one."
        ),
        p("The fares for these routes differ from the plains routes because of the distance, the terrain and the surcharge that applies in the Char Dham region. The table shows the starting fare for each, and you can see the exact amount for your date in the search box. For a full circuit, see our [Char Dham Yatra taxi service](/char-dham-yatra-taxi-service) and the [Haridwar to Char Dham taxi](/haridwar-to-char-dham-yatra-taxi) pages."),
      ],
    },
    {
      heading: "Choosing a car for the hills: sedan, Ertiga, Innova Crysta or Tempo Traveller",
      blocks: [
        p("A mountain road is harder on a car and on its passengers than the same distance on the plains. Choose a vehicle on the number of people, the luggage and the roads on your route."),
        table(
          ["Vehicle", "Best for", "On hill roads"],
          [
            ["Sedan (Dzire, Etios)", "Up to 4 people, light luggage, Haridwar, Rishikesh, Dehradun, Mussoorie", "Fine for main roads; low ground clearance on rough approach roads"],
            ["Ertiga", "Families of up to 6 with moderate luggage", "A good all-round choice for Nainital, Corbett and Lansdowne"],
            ["Innova Crysta", "Families and elders, Char Dham, long days", "Higher seats, a steadier ride on curves, more luggage space"],
            ["Tempo Traveller", "Groups of 9 to 16 for pilgrimages and weddings", "Comfortable seating; the driver plans the slow climbs and halts"],
          ],
          "We confirm the exact model and seating when your booking is accepted."
        ),
        p("For a group, the interior matters as much as the size. The Tempo Traveller in the photo has pushback seats, a carpeted aisle and cabin lighting, which makes a long day on the road more comfortable for everyone. Seats that lean back, a clear aisle and a cool cabin matter more on a climb that lasts five or six hours than any extra feature."),
        p("Luggage needs thought too. A full Tempo Traveller can run short of boot space, so tell us if your group carries large suitcases, trekking bags or puja items. For a pilgrimage group, we may suggest a second vehicle or a luggage carrier, so that nobody sits with a bag on their lap on the hill roads."),
        p("Tell us the number of passengers and bags, and we will suggest the right vehicle for your route and dates."),
      ],
    },
    {
      heading: "Best time to travel to Uttarakhand",
      blocks: [
        table(
          ["Months", "What to expect", "Notes for road trips"],
          [
            ["March to June", "Pleasant hills, hot plains, Char Dham opens", "Weekends fill up; book Mussoorie and Nainital early"],
            ["July to September", "Monsoon, green hills, risk of landslides", "Kanwar Yatra closes roads; avoid long night drives"],
            ["October to November", "Clear skies and mountain views", "Popular for Corbett and Nainital; Char Dham closes late in the season"],
            ["December to February", "Cold, snow at Auli and higher hills", "Fog on the plains; leave later in the morning"],
          ],
          "General patterns; weather varies by year and altitude."
        ),
        p("If you want a quiet trip, travel on weekdays. If you want snow, choose late December to February, and confirm the road status for your destination before you leave. The driver will tell you on the day if a stretch is closed or slow."),
      ],
    },
    {
      heading: "Sample itineraries from Delhi",
      blocks: [
        p("These plans show how a single car and driver can cover several places. We adjust them to your dates and pace."),
        ol(
          "**Weekend, 2 days: Rishikesh and Haridwar.** Leave Delhi early, reach Rishikesh by midday for the riverfront and cafes, spend the night there, then visit Haridwar for the evening Ganga Aarti on the second day before driving back.",
          "**Four days: Dehradun, Mussoorie and Rishikesh.** Day one to Dehradun and Mussoorie, day two at the hills, day three to Rishikesh, day four back to Delhi. Good for families with children.",
          "**Four days: Jim Corbett and Nainital.** Drive to Ramnagar for a safari the next morning, move to Nainital for the lake and the town, and return to Delhi on day four.",
          "**Char Dham, 10 to 12 days.** A full circuit starting from Haridwar or Rishikesh, with a night near each dham and spare days for weather."
        ),
      ],
    },
    {
      heading: "Safety on mountain roads",
      blocks: [
        p("Hill driving needs patience. We ask our drivers to avoid driving after dark on mountain stretches, to keep a steady pace on curves and to stop when the weather turns. In return, we ask travelers to accept a later arrival rather than push for a risky one."),
        ol(
          "Start early. Reaching a hill station by afternoon is safer than arriving after dark.",
          "Carry warm clothes in every season, because the temperature falls fast with height.",
          "Keep medicines, water and snacks in the cabin, not in the boot.",
          "Share the driver's name, number and car plate with someone at home.",
          "If you feel unwell on the climb, tell the driver and take a break."
        ),
      ],
    },
    {
      heading: "Taxi, train, bus or self-drive: which suits an Uttarakhand trip",
      blocks: [
        p("Trains and buses reach Haridwar, Dehradun and Kathgodam, and they are a sensible choice for a solo traveler with a light bag. They stop being convenient once your destination is a hill hotel, a river camp or a temple town off the main line. A taxi removes the change from the railway station to a local cab, and it lets you stop for a meal or a view without watching the clock."),
        table(
          ["Option", "Works well for", "Think about"],
          [
            ["Train or bus", "Solo travelers, plain-to-plain trips, tight budgets", "Last-mile transfers and fixed timetables in the hills"],
            ["Self-drive", "Experienced hill drivers who know the route", "Narrow curves, fatigue and parking in crowded towns"],
            ["Taxi with a driver", "Families, elders, groups, multi-stop holidays", "Needs advance booking in peak season"],
          ],
          "A general comparison; the right choice depends on your group and route."
        ),
        p("A local driver also knows which roads close after rain, where the traffic jams form on weekends and which viewpoints are worth the stop. For most families, that knowledge is the real saving."),
      ],
    },
    {
      heading: "How to book your Delhi to Uttarakhand taxi",
      blocks: [
        ol(
          "Enter your Delhi pickup, your Uttarakhand destination and your travel date in the search box on this page.",
          "Choose one-way, round trip or a multi-day plan, and pick your vehicle.",
          "Read the fare breakup and pay the advance to confirm.",
          "Send us any special need, such as an early start, a child seat or a stop for a temple visit.",
          "Receive the driver's name, phone number and car plate before you travel."
        ),
        p("You can also call or message us on WhatsApp and we will help you plan the route. On Google, Go India Cab is rated 4.9 across more than 500 customer reviews that you can read before you decide."),
      ],
    },
  ],
  faqs: [
    {
      question: "What is the taxi fare from Delhi to Uttarakhand?",
      answer: "Fares start from about ₹3,500 for a hatchback to Haridwar. A sedan to Dehradun or Mussoorie is typically ₹5,500 to ₹8,000 one-way, and an Innova Crysta costs more. See the price list on this page for each destination and car.",
    },
    {
      question: "Do you offer one-way taxi service from Delhi to Uttarakhand?",
      answer: "Yes. A one-way drop takes you from Delhi to your destination and ends there. The fare reflects the distance and the empty return of the car. If you plan to return within a few days, a round trip is often better value.",
    },
    {
      question: "How far is Haridwar, Rishikesh and Dehradun from Delhi?",
      answer: "Haridwar is about 220 to 250 km, Rishikesh about 240 to 270 km and Dehradun about 250 to 280 km from Delhi. The drive takes five to seven hours, depending on the hour you leave, the traffic and the road you choose.",
    },
    {
      question: "Which is the best car for a family trip to Mussoorie or Nainital?",
      answer: "An Ertiga suits a family of up to six with moderate luggage. An Innova Crysta gives more room and a steadier ride on hill curves, which is useful with elders or children. A sedan works for up to four people.",
    },
    {
      question: "Are tolls, parking and driver allowance included in the fare?",
      answer: "Your quote lists kilometers, driver allowance, tolls, parking, state taxes, night charges and GST on separate lines, so you see each item before you pay. We do not print toll amounts on this page because they are revised from time to time.",
    },
    {
      question: "Can I take a taxi from Delhi to Kedarnath?",
      answer: "A taxi goes as far as the road-head near Sonprayag and Gaurikund. The last stretch to the temple is on foot, by pony or by helicopter. Register for the yatra on the official portal before you travel and carry a photo ID.",
    },
    {
      question: "What is the best time to book a Delhi to Uttarakhand taxi?",
      answer: "October, November and March to June are the most comfortable months for road trips. July to September brings monsoon rain and the Kanwar Yatra, and winter brings snow in higher areas. Book early for weekends and holidays.",
    },
    {
      question: "Can I book a round-trip cab with sightseeing in Uttarakhand?",
      answer: "Yes. Tell us your dates and the places you want to visit. We price the whole plan on total kilometers with a daily driver allowance, and the car and driver stay with you for every day of the trip.",
    },
    {
      question: "Do you provide a Tempo Traveller for groups going to Uttarakhand?",
      answer: "Yes. A Tempo Traveller seats nine to sixteen people with pushback seats and an aisle. Send the number of passengers, the bags and your travel dates, and we will confirm the vehicle and the fare.",
    },
    {
      question: "Can a cab take me to the Valley of Flowers?",
      answer: "A cab can take you to the road-access point near Govindghat. The trek to Ghangaria and the valley starts from there. The valley is open only in the summer months, so confirm the current access before you leave.",
    },
  ],
}

