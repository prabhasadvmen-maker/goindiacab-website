import { p, h3, ol, table, type Section } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"

export const HYDERABAD_HERO: GuestPhoto = {
  src: "/hyderabad-photos/force-urbania-white-group-van-sunset.jpg",
  width: 1000,
  height: 750,
  caption: "A white Force Urbania group van at sunset",
  alt: "White Force Urbania group van parked at sunset, used for outstation group trips from Hyderabad",
}

/** Section index -> photo shown beside that section. */
export const HYDERABAD_PHOTOS: Record<number, GuestPhoto> = {
  2: { src: "/hyderabad-photos/force-urbania-tourist-van-white-front-view.jpg", width: 800, height: 1067, caption: "A Force Urbania with tourist permit", alt: "White Force Urbania tourist van parked in front of a pink palace-style building, suited to family outstation trips" },
  5: { src: "/hyderabad-photos/urbania-interior-cream-leather-seats-mood-lighting.jpg", width: 800, height: 1067, caption: "Cream leather seats with cabin lighting", alt: "Interior of a Force Urbania with cream leather reclining seats, cushions and warm cabin lighting" },
  7: { src: "/hyderabad-photos/urbania-interior-white-quilted-seats.jpg", width: 600, height: 1285, caption: "Quilted reclining seats in a group van", alt: "White quilted reclining seats with armrests inside a group van for long outstation drives" },
  8: { src: "/hyderabad-photos/urbania-interior-tan-leather-reclining-seats.jpg", width: 800, height: 1067, caption: "Tan leather seats with side armrests", alt: "Rows of tan leather reclining seats with wide aisle inside a Force Urbania group van" },
}

export const HYDERABAD = {
  path: "/outstation-cabs-in-hyderabad",
  metaTitle: "Outstation Cabs in Hyderabad: Car Rental & Taxi Service",
  metaDescription:
    "Book outstation cabs in Hyderabad for one-way and round trips, airport transfers and city rides. Written fare, driver details before pickup, 24x7 support.",
  h1: "Outstation Cabs in Hyderabad",
  h1Tagline: "One-Way, Round-Trip and Airport Taxi",
  intro:
    "Hyderabad sits at the centre of the Deccan, with highways running out to Vijayawada, Bengaluru, Nagpur, Pune and Warangal, and a lot of temples, forts and hill roads within a day's drive. Hiring a car with an experienced driver takes the stress out of those distances, whether you travel alone, with family or in a large group. Go India Cab handles outstation cabs, airport runs and local rides from Hyderabad, and you see the fare and who is driving before you set out.",
  quick: {
    q: "How do I book a reliable outstation cab in Hyderabad?",
    a: "Enter your pickup, destination and travel date in the search box, choose a sedan, Ertiga, Innova Crysta or group van, and read the **fare breakup**. Kilometers, driver allowance, tolls and parking are listed separately. Choose **one-way or round trip** and pay a small advance. Your driver's name, contact number and vehicle plate arrive before departure day.",
  },
}

export const hyderabadSections: Section[] = [
  {
    heading: "What Go India Cab does in Hyderabad",
    blocks: [
      p("Think of us as the link between you and a licensed driver. You enter the trip, we show the vehicle and the price, and the driver does the rest. In Hyderabad our core business is **outstation cabs**, meaning trips that leave the city for another town, state or pilgrimage site. We also arrange **airport pickups and drops**, **local rides** and **hourly rentals** inside Hyderabad and Secunderabad."),
      p("The phrase outstation car rental in Hyderabad can mean two different things. Some people want a car they drive themselves. We provide a car **with a driver**, which is how most visitors, families and senior travelers prefer to cover long distances on unfamiliar roads. If you need a self-drive car, this is not the right service for you."),
      p("Whatever the trip, you get the price in writing before paying, the driver's identity before the journey, and a support team on phone and WhatsApp around the clock. If you are planning travel elsewhere, see our [outstation taxi routes](/taxi) and [popular routes](/popular-routes) pages."),
    ],
  },
  {
    heading: "Outstation cabs from Hyderabad: popular routes and travel times",
    blocks: [
      p("These are the trips Hyderabad travelers book most often. Distances and times are approximate, because they change with the exact pickup point, the road you choose and the traffic on the day. Always plan a little extra time for the first hour, which is spent leaving the city."),
      table(
        ["Route", "Approx. distance", "Driving time", "Good to know"],
        [
          ["Hyderabad to Yadadri (Yadagirigutta)", "60–70 km", "1.5–2 hrs", "A popular half-day temple trip; weekends are crowded"],
          ["Hyderabad to Medak", "70–80 km", "1.5–2 hrs", "The cathedral and fort make an easy day trip"],
          ["Hyderabad to Warangal", "145–150 km", "2.5–3 hrs", "Fort, Thousand Pillar Temple and Ramappa are nearby"],
          ["Hyderabad to Bidar", "140–150 km", "3–3.5 hrs", "Crosses into Karnataka; a state entry charge may apply"],
          ["Hyderabad to Nagarjuna Sagar", "160–170 km", "3–3.5 hrs", "Dam, lake and island; best outside the monsoon"],
          ["Hyderabad to Basara", "200–210 km", "4–4.5 hrs", "Saraswati temple; start early for a short queue"],
          ["Hyderabad to Srisailam", "215–230 km", "4–5 hrs", "Mallikarjuna temple; the last stretch passes a forest road"],
          ["Hyderabad to Vijayawada", "270–280 km", "5–6 hrs", "Main road is the NH65; a long but straightforward drive"],
          ["Hyderabad to Tirupati", "550–600 km", "9–11 hrs", "Book early for darshan and plan an overnight stop"],
          ["Hyderabad to Bengaluru", "570–580 km", "9–10.5 hrs", "Start before dawn or split the journey over two days"],
        ],
        "Approximate road figures; confirm the exact route and time when you request a quote."
      ),
      p("We also cover many shorter and longer routes that are not listed here, including Karimnagar, Nizamabad, Kurnool, Nanded, Nagpur, Pune, Visakhapatnam and Goa. If your destination is missing, type it into the search box and the fare shows up, or send us the route on WhatsApp."),
    ],
  },
  {
    heading: "One-way, round trip or multi-day: which suits you",
    blocks: [
      p("Three booking types cover almost every outstation plan, and the right one depends on whether you are coming back and when."),
      ol(
        "**One-way drop.** You travel from Hyderabad to another city and stay there. This suits a move, a one-time journey or a train you will catch from the other end. The fare reflects the distance and the empty return of the car.",
        "**Round trip.** You leave Hyderabad, spend time at the destination and come back. The driver stays with you, so the fare is calculated on the total kilometers, with a daily driver allowance and a minimum distance per day.",
        "**Multi-day tour.** You visit several places on one booking, such as Warangal, Ramappa and Medak in three days. The car and driver remain with you for the entire plan, and you can change the order of stops with the driver's advice.",
      ),
      p("A common mistake is to book a one-way car for a trip where you plan to return in two days. A round trip is usually more sensible there, because the driver and car wait for you. Tell us your dates honestly, and we will recommend the cheaper option."),
      p("If your return date is not fixed, say so when you book. We can note the plan as open and confirm the final kilometers once you are back, so you are billed for what you actually used."),
    ],
  },
  {
    heading: "Outstation car rental in Hyderabad: what the fare covers",
    blocks: [
      p("Quotes for the same trip can differ a lot, and the cause is almost always what each one leaves out. A fair quote lists the following items in writing so you can compare any two providers on equal terms."),
      ol(
        "**Kilometers.** The distance charged, with the daily minimum for round trips.",
        "**Driver allowance.** A fixed daily amount for the driver's meals and stay on longer trips, especially overnight.",
        "**Tolls.** Highway tolls on your route. Rates change periodically, which is why no amount is quoted on this page.",
        "**Parking and entry fees.** At temples, forts and tourist sites.",
        "**State entry or permit charges.** Where the route crosses into another state, such as Karnataka, Maharashtra or Andhra Pradesh, a charge may apply and is listed separately.",
        "**Night charges.** If the driver has to travel late at night, any extra is shown before you pay.",
        "**Taxes.** GST as applicable.",
      ),
      p("Our fare breakup shows these items before you confirm. You see the total, the advance and the balance you pay to the driver or online later. Nothing extra should turn up when the trip ends."),
    ],
  },
  {
    heading: "Sedan, Ertiga, Innova Crysta or a group van: choosing the vehicle",
    blocks: [
      p("The right vehicle is the one that carries your people and bags comfortably for the whole drive. A cheaper car that leaves everyone cramped for six hours is rarely a saving."),
      table(
        ["Vehicle", "Best for", "Luggage and comfort"],
        [
          ["Sedan", "1–3 people on a day trip or a highway run", "Two medium bags; comfortable for a couple"],
          ["Ertiga or similar", "A family of 4–6 on weekend trips", "Three rows; luggage in the back for short trips"],
          ["Toyota Innova Crysta", "Families and senior travelers on long drives", "More legroom and boot space; steady on the highway"],
          ["Group van (Tempo Traveller, Force Urbania)", "Groups of 8 to 17 for weddings, pilgrimages and tours", "Pushback seats and an aisle; confirm luggage space"],
        ],
        "Seating varies by exact model and layout; we confirm the vehicle when you book."
      ),
      p("For senior travelers, we usually suggest an Innova Crysta over a sedan on any drive longer than three hours, because getting in and out is easier and the seats are higher. For groups, tell us the number of people and the number of bags, and we will recommend the vehicle."),
    ],
  },
  {
    heading: "Group travel in a 10 to 17 seater",
    blocks: [
      p("Hyderabad is a major base for weddings, corporate offsites and family pilgrimages, and a group van keeps everyone in one vehicle. A single van also means one fare, one driver and one set of arrival times, which is far simpler than coordinating three or four cars."),
      p("The Force Urbania shown in these photos is a modern group van with pushback or reclining seats, individual armrests and a wider aisle than older Tempo Travellers. Seating counts vary, usually between ten and seventeen seats, so we confirm the exact layout for your date. The vehicles in the photos are examples from our fleet, and the exact van assigned to your trip will be confirmed before pickup."),
      p("Groups should settle a few details early. Share the final headcount, the number of large bags and the stops you plan. Mention if there are children or elderly passengers, because we can then plan rest breaks. Ask about the number of seats that recline fully, because layouts differ."),
      p("For events that need several vehicles, ask us and we will check what is free on your date. Book early for festival weekends and wedding season."),
    ],
  },
  {
    heading: "Airport transfers from Rajiv Gandhi International Airport",
    blocks: [
      p("Rajiv Gandhi International Airport (HYD) is at Shamshabad, well south of the city, so every ride from it is a real drive and not a short hop. Most trips to the main business and residential areas take between 40 minutes and over an hour, depending on the hour. The Outer Ring Road is the usual route toward Gachibowli and Hitec City, and the city roads are slower at rush hour."),
      table(
        ["From the airport to", "Approx. distance", "Driving time", "Notes"],
        [
          ["Gachibowli and Financial District", "20–28 km", "35–60 min", "Usually via the Outer Ring Road"],
          ["Hitec City and Madhapur", "28–36 km", "45–75 min", "Slow on weekday evenings"],
          ["Banjara Hills and Jubilee Hills", "28–35 km", "50–80 min", "City roads near the end of the drive"],
          ["Charminar and Old City", "22–28 km", "45–75 min", "Busy streets close to the destination"],
          ["Secunderabad", "35–45 km", "55–90 min", "Longer at peak hours"],
          ["Uppal and Kompally", "35–50 km", "60–100 min", "Allow extra time on weekdays"],
        ],
        "Approximate figures; the real time depends on the hour, weather and the exact address."
      ),
      p("If you are landing, send us your flight number. We watch the arrival time and tell the driver when to start. His number is in your booking message, so one call fixes where you meet. For flights at night or early morning, a booked car is the calmest choice, because you do not have to search for a ride when you are tired."),
    ],
  },
  {
    heading: "Getting around Hyderabad: traffic, the Outer Ring Road and local rides",
    blocks: [
      p("Hyderabad is spread out. The old city around Charminar is dense and slow. The central area of Banjara Hills, Jubilee Hills and Somajiguda is busy but green. The western belt of Madhapur, Gachibowli and the Financial District is where the technology offices sit, and Secunderabad lies to the north-east. The distance between these parts is larger than a map suggests."),
      p("Weekday peak hours are roughly 8:30 to 11 AM and 5:30 to 9 PM, and the western corridor is the slowest. Many people plan around it: they start early, take their meetings in the middle of the day and leave after the evening rush. For outstation trips, leaving before 6 AM usually means clearing the city in under an hour, while leaving at 9 AM can take twice as long to reach the highway."),
      p("The Outer Ring Road circles the city and carries traffic away from the centre. It is tolled, and it is often the fastest way to cross from one side to another or to reach the main highways. Your driver will pick the best way on the day."),
      p("Need a car for only part of the day? The Hourly Rentals tab in the search box lets you book by the hour for errands, family visits or client meetings, without paying for a whole day."),
    ],
  },
  {
    heading: "Weekend trips and pilgrimages from Hyderabad",
    blocks: [
      p("Hyderabad is easy to leave. Within two hours, you can reach **Yadadri**, one of the region's most visited temples, or **Medak**, known for its large cathedral and its hill fort. In half a day, **Ramoji Film City** is on the city's eastern edge, and **Ananthagiri Hills** near Vikarabad offers cooler air and forest roads."),
      p("For a full day, **Warangal** has a fort, a thousand-pillar temple and the Ramappa temple nearby, and **Nagarjuna Sagar** has a large dam and an island with Buddhist remains. **Basara** draws families who come for the Saraswati temple, especially before the school year. **Srisailam** is a major pilgrimage, and the last part of the road runs through forest inside a tiger reserve, so it is best driven in daylight."),
      p("For longer journeys, **Tirupati**, **Vijayawada** and **Bengaluru** are each a full day. Plan an overnight stop if you can, and book your temple darshan before you leave, because slots fill quickly during holidays."),
      p("Tell us your dates, your group size and your pace, and the driver will plan stops for meals, rest and photographs. A good driver knows which places to see in the morning and which to leave for the evening."),
    ],
  },
  {
    heading: "When to travel: heat, monsoon and festival traffic",
    blocks: [
      p("Road trips are most pleasant from October to February, with dry, mild weather. Summer, from March to May, brings strong heat, so leave early and rest in the afternoon. During the rains of June to September, highways slow down and hill roads get slick. If you have a train or flight to catch, build in a buffer and let the driver know your deadline."),
      p("Festivals change the roads. Sankranti in January and Dasara in autumn send large numbers of people toward Andhra Pradesh and the districts, and highways such as the Vijayawada road are heavy for two or three days. Ganesh Chaturthi processions and the Khairatabad immersion bring closures in the city, and Ramzan evenings crowd the area around Charminar. Reserve early for these dates and check with us about closures on your route."),
    ],
  },
  {
    heading: "How to choose the best cab service in Hyderabad",
    blocks: [
      p("Rankings of the best cabs in Hyderabad depend on who compiled them and what that company sells, so treat them with caution. It is more reliable to put any provider through the same set of questions, including us."),
      ol(
        "Can you see the full price in writing before you pay? A saved quote is your protection if anyone asks for more on the road.",
        "Are kilometers, driver allowance, tolls, parking and taxes shown as separate lines? Missing extras are the usual reason a final bill ends up higher than the quote.",
        "Will you know who is driving, and which car, ahead of time? That counts most for night journeys and for women traveling on their own.",
        "Is the exact vehicle type promised? A vague air-conditioned car means little, while a named sedan, Ertiga, Innova Crysta or Force Urbania is something you can hold them to.",
        "Can you reach a person after midnight? Delays, rain and breakdowns rarely wait for office hours.",
        "What is the plan if your dates shift or the car has a problem on the highway? Get the answer before paying.",
        "What do past customers report? Go India Cab holds a 4.9 Google rating from over 500 reviews, which you can read yourself.",
      ),
      p("Run every provider through these seven questions. The one that answers them plainly, in writing, is the safer pick."),
    ],
  },
  {
    heading: "How booking works",
    blocks: [
      ol(
        "Type your starting point, destination, date and time into the search box above, or message the trip on WhatsApp.",
        "Select one-way, round trip, airport or hourly, then pick the vehicle.",
        "Go through the fare breakup and pay the advance to lock the booking.",
        "Add your flight number if you are being picked up at the airport.",
        "Wait for the message with your driver's name, number and car plate.",
      ),
      p("Phone or WhatsApp is open at any hour. If your schedule shifts, tell us early and we will rework the pickup. Guests coming from overseas can read our [international travelers](/international-cab-service) page, and if your trip also includes Maharashtra, see our [Mumbai cab service](/cab-service-in-mumbai) page."),
    ],
  },
]

export const hyderabadFaqs = [
  {
    question: "What is the quickest way to book an outstation cab in Hyderabad?",
    answer: "Fill in the search box with where you start, where you are going and when, pick a vehicle and pay the advance. Calling or messaging on WhatsApp works too. Driver and car details reach you before the trip.",
  },
  {
    question: "What is the difference between one-way and round-trip outstation cabs?",
    answer: "A one-way booking takes you to another city and ends there. A round trip keeps the car and driver with you and brings you back, so the fare uses the total kilometers plus a daily driver allowance.",
  },
  {
    question: "Does the outstation car rental in Hyderabad include a driver?",
    answer: "Yes. Every booking comes with a professional driver. We do not offer self-drive cars.",
  },
  {
    question: "What does the outstation fare include?",
    answer: "Expect separate lines for kilometers, driver allowance, tolls, parking, any state entry charge and taxes, which makes comparing quotes simple.",
  },
  {
    question: "How far is Hyderabad from Vijayawada, Warangal and Srisailam?",
    answer: "Roughly 275 km to Vijayawada (5 to 6 hours), 145 km to Warangal (2.5 to 3 hours) and 215 to 230 km to Srisailam (4 to 5 hours). Times vary with traffic and weather.",
  },
  {
    question: "Can you pick me up from Hyderabad airport?",
    answer: "Yes. Give us your flight number and we follow the landing. The driver's contact is in your confirmation, so you can fix the exact meeting point by phone.",
  },
  {
    question: "Which is the best cab service in Hyderabad?",
    answer: "Look for a written price, separate lines for tolls and allowances, a named driver and vehicle, and support at night. Compare any provider against that list.",
  },
  {
    question: "Which vehicle should I choose for a family of six?",
    answer: "An Ertiga suits a family of four to six on short trips, and an Innova Crysta gives more legroom and luggage space on long drives. For eight or more people, ask about a group van.",
  },
  {
    question: "Do you offer group vans for weddings and tours?",
    answer: "Yes. Send the headcount, the bags and your dates, and we will confirm a Tempo Traveller or Force Urbania for your trip.",
  },
  {
    question: "Is hourly cab rental available in Hyderabad?",
    answer: "Yes, the Hourly Rentals tab in the search box shows the plans and prices for your date.",
  },
]
