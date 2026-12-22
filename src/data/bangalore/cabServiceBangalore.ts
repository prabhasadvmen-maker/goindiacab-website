import { p, ol, table, type Section } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"

export const BANGALORE_HERO: GuestPhoto = {
  src: "/mumbai-photos/toyota-innova-white-cab-mumbai-v3.webp",
  width: 730,
  height: 404,
  caption: "A white Toyota Innova, a popular pick for long drives",
  alt: "White Toyota Innova cab for airport, city and outstation trips from Bangalore",
}

/** Section index -> photo shown beside that section. */
export const BANGALORE_PHOTOS: Record<number, GuestPhoto> = {
  4: { src: "/hyderabad-photos/urbania-interior-cream-leather-seats-mood-lighting.jpg", width: 800, height: 1067, caption: "Cream leather seats in a group van", alt: "Cream leather reclining seats and warm cabin lighting inside a group van for outstation trips from Bangalore" },
  8: { src: "/hyderabad-photos/force-urbania-tourist-van-white-front-view.jpg", width: 800, height: 1067, caption: "A white group van for family and office outings", alt: "White Force Urbania tourist van, suited to corporate outings and family trips from Bangalore" },
}

export const BANGALORE = {
  path: "/cab-service-in-bangalore",
  metaTitle: "Cab Service in Bangalore: Airport, Outstation & City Taxi",
  metaDescription:
    "Book a cab service in Bangalore for airport pickups, outstation trips to Mysuru, Coorg and Ooty, and city rides. Written fare, driver details in advance.",
  h1: "Cab Service in Bangalore",
  h1Tagline: "Airport, Outstation and City Taxi",
  intro:
    "Bangalore, officially Bengaluru, is a city where distance on the map tells you very little. The airport is far out at Devanahalli, the technology belts sit on opposite sides of town, and the roads out to Mysuru, Coorg and Chennai fill up every Friday evening. Our cab service in Bangalore books a car and driver for the airport, the city and the highway, and you see the price and the driver's details before you set off.",
  quick: {
    q: "What is the easiest way to book a cab in Bangalore?",
    a: "Type your pickup, drop and date into the search box, choose a car and check the **fare breakup**. The kilometers, the driver's daily allowance, tolls and parking are each shown on their own line. For the airport, add your **flight number**. After you pay the advance, the driver's name, number and car plate reach you before the trip.",
  },
}

export const bangaloreSections: Section[] = [
  {
    heading: "Cab service in Bangalore: four kinds of trips you can book",
    blocks: [
      p("Most people who look for a cab service in Bangalore want one of four things, and each works a little differently. Go India Cab handles all four through the same booking page."),
      ol(
        "**Airport pickup or drop.** A fixed-fare ride between your address and Kempegowda International Airport, timed to your flight.",
        "**City ride.** A trip inside Bangalore from one point to another, for work, shopping or a family visit.",
        "**Hourly rental.** A car that stays with you for a set number of hours, useful when you have several stops.",
        "**Outstation cab.** A trip from Bangalore to another town or state, one-way or as a round trip."
      ),
      p("We are a booking service, not a taxi stand. You pick the trip, we show the vehicle and the amount, and a driver assigned to your booking comes to your door. We do not sell flights, hotels or tour packages, so you can arrange those anywhere you like. For routes from other cities, see our [outstation taxi routes](/taxi) page."),
    ],
  },
  {
    heading: "Why a booked car makes sense in Bangalore",
    blocks: [
      p("Bangalore's traffic has a reputation, and the reputation is earned. The trouble is not only the volume of vehicles. It is the way a few junctions choke the whole network. Silk Board, Hebbal, Marathahalli and the stretch of the Outer Ring Road near Bellandur are names that locals check before they plan a day."),
      table(
        ["Area", "Why it matters", "Planning tip"],
        [
          ["Outer Ring Road (Marathahalli to Silk Board)", "Main tech corridor with a heavy office crowd morning and evening", "Meet clients before 10 AM or after 7 PM if you can"],
          ["Hebbal and the airport road", "Everything from the north funnels here, including airport traffic", "Allow a generous gap before any flight"],
          ["Whitefield and ITPL", "Far east of the centre; long drives to the rest of the city", "Book the whole day with one car instead of single rides"],
          ["Electronic City", "Elevated expressway helps, but the exits fill up at shift change", "Start the return drive early or late, not at 6 PM"],
          ["Central Bangalore (MG Road, Indiranagar, Koramangala)", "Dense streets, limited parking, many one-way roads", "Ask the driver for a drop point near the entrance"],
        ],
        "General patterns, not guarantees; conditions change daily."
      ),
      p("When rain arrives, the picture worsens. A short shower can leave water on low-lying roads and slow every route in a few minutes. Anyone catching a flight or a train should leave early on a wet day and choose a driver who can reroute without panic."),
    ],
  },
  {
    heading: "Airport rides to and from Kempegowda International Airport",
    blocks: [
      p("Kempegowda International Airport (BLR) is at Devanahalli, roughly 35 to 40 km north of the city centre depending on where you measure from. It is a long run, and the road there is shared with commuters, goods trucks and other airport traffic. The airport has two terminals, and airlines move between them, so confirm the terminal on your ticket before choosing where the driver should wait."),
      table(
        ["Between the airport and", "Approx. distance", "Typical driving time", "Remark"],
        [
          ["Hebbal and Yelahanka", "15–25 km", "30–60 min", "Closest large neighborhoods"],
          ["Indiranagar and MG Road", "35–42 km", "60–110 min", "Slower on weekday evenings"],
          ["Koramangala and HSR Layout", "45–52 km", "75–130 min", "Cross-city drive; longer in rain"],
          ["Jayanagar and JP Nagar", "50–58 km", "80–140 min", "South Bangalore; avoid peak hours"],
          ["Whitefield and Marathahalli", "48–58 km", "80–130 min", "Depends on the road via Hebbal or the east side"],
          ["Electronic City", "60–72 km", "90–150 min", "The farthest common drop"],
        ],
        "Wide ranges are deliberate; Bangalore's travel times vary a lot by hour and weather."
      ),
      p("If you are arriving, message us your flight number. The schedule is tracked on our side, and the driver leaves in time to be at the gate even if your plane lands early. If you are leaving Bangalore, plan to reach the airport comfortably ahead of your check-in. A common rule among regular fliers is to leave earlier than seems necessary and use the spare time at the airport."),
    ],
  },
  {
    heading: "Outstation cab services in Bangalore: popular routes and travel times",
    blocks: [
      p("Outstation cab services in Bangalore are in demand because the city sits in a good position for road trips. In every direction, there is a hill station, a heritage city or a temple town within a day's drive. The table lists the trips people book most. Distances and hours are approximate, because published figures differ by a few kilometers depending on the route and the starting point."),
      table(
        ["Destination", "Approx. distance", "Driving time", "What to know"],
        [
          ["Nandi Hills", "60–65 km", "1.5–2 hrs", "Go at dawn for sunrise; weekends are packed"],
          ["Mysuru (Mysore)", "140–150 km", "2.5–3.5 hrs", "Expressway is tolled and fast outside rush hours"],
          ["Chikmagalur", "240–250 km", "5–6 hrs", "Coffee country; ghat roads near the end"],
          ["Tirupati", "245–255 km", "5–6 hrs", "Book your darshan slot before leaving"],
          ["Coorg (Madikeri)", "250–270 km", "5.5–6.5 hrs", "Misty and green in the rains; narrow hill roads"],
          ["Ooty", "270–330 km", "6–7.5 hrs", "Depends on the route; night limits near Bandipur"],
          ["Pondicherry", "310–320 km", "6–7 hrs", "Crosses into Tamil Nadu; entry charge may apply"],
          ["Hampi", "340–350 km", "6.5–7.5 hrs", "Long day; many prefer to stay one night"],
          ["Chennai", "340–350 km", "6–7.5 hrs", "State entry applies; start before dawn"],
          ["Hyderabad", "570–580 km", "9–11 hrs", "A full-day drive; plan a stop or an overnight halt"],
        ],
        "Approximate figures; the exact time depends on traffic, weather and your stops."
      ),
      p("Many more routes are possible, such as Wayanad, Kabini, Gokarna, Mangaluru, Kodaikanal and Munnar. If your destination is not here, enter it in the search box or send the route on WhatsApp."),
    ],
  },
  {
    heading: "Best cab service in Bangalore and best outstation cabs: what to look for",
    blocks: [
      p("Lists that rank the best cab service in Bangalore, or the best outstation cabs, tend to mirror who paid for the listing. Instead of trusting a ranking, look at how a provider quotes and what it promises. These are the points that separate a smooth trip from a stressful one."),
      ol(
        "**A price you can read.** The quote should state the kilometers charged, the driver allowance and what is paid on the road.",
        "**Clarity on one-way and round trips.** On a one-way drop, the car often returns empty, which affects the price. Ask how it is calculated.",
        "**Experience with hill roads.** Coorg, Chikmagalur and Ooty have sharp bends and mist. A driver who has done them before drives calmly and stops at the right viewpoints.",
        "**A state entry plan.** Trips into Tamil Nadu, Kerala, Andhra Pradesh or Goa may include an entry or permit charge. It should be listed in advance.",
        "**Real help after midnight.** If a tyre bursts on a highway at night, you need a person to call, not a chatbot.",
        "**Reviews you can verify.** On Google, Go India Cab is rated 4.9 across 500-plus customer reviews that are open for anyone to read."
      ),
      p("Any provider that answers these points plainly deserves a closer look, including us. If an answer is vague, treat that as information."),
    ],
  },
  {
    heading: "The Bengaluru–Mysuru Expressway and other highways",
    blocks: [
      p("The road to Mysuru is now a controlled-access expressway for much of its length. It is tolled, it cuts the journey time compared with the old highway, and speed limits on it are monitored, so drivers keep to a steady pace. Slow vehicles and two-wheelers are kept off the main carriageway. For visitors, the practical result is a drive that is easier to predict than it used to be."),
      p("Other routes behave differently. The road toward Tirupati and Chennai passes through busy towns and truck traffic, and the hill roads toward Coorg and Chikmagalur slow down in the monsoon. The forest highways around Bandipur have restrictions on night traffic, so crossing them in daylight is the safer plan. Tell your driver your arrival time and he will advise whether you should leave earlier."),
      p("Toll rates on these roads get updated now and then, so this page quotes no figures. The fare breakup shows what applies to your route today, which lets you see the true cost up front."),
    ],
  },
  {
    heading: "Choosing between a sedan, an Ertiga, an Innova Crysta and a group van",
    blocks: [
      p("The best vehicle depends on how many people are traveling, how much they carry and how far they go. Bangalore trips often combine laptops, cameras and cabin bags, so luggage is worth counting."),
      table(
        ["Vehicle", "Good for", "Keep in mind"],
        [
          ["Sedan", "1 to 3 people on city rides, the airport or a day trip", "Boot space is enough for two medium bags"],
          ["Ertiga or similar", "A family of up to six on weekend getaways", "Fold-down rows leave less room for luggage when full"],
          ["Toyota Innova Crysta", "Families and elders on drives of three hours or more", "Roomier seats and a smoother ride on hill roads"],
          ["Group van (Tempo Traveller or Force Urbania)", "Offices, wedding parties and school or temple groups", "Seat counts vary by model; we confirm for your date"],
        ],
        "We confirm the exact vehicle when your booking is accepted."
      ),
      p("For a drive to Coorg or Ooty, many travelers prefer an Innova Crysta because passengers sit higher and the ride feels steadier on curves. For an office outing of ten or more people, a group van keeps everyone together. Tell us the headcount and the bags, and we will suggest the right size."),
    ],
  },
  {
    heading: "Office travel, relocations and team outings",
    blocks: [
      p("Bangalore is a city of workplaces, and a lot of cab bookings come from them. Visiting managers need a car for a week of meetings across Whitefield, Manyata and the Outer Ring Road. Teams plan weekend offsites to Nandi Hills, Kabini or Coorg. New joiners arrive from other cities with suitcases and need a reliable first ride."),
      p("For a visitor with several meetings, a single driver for the day is usually calmer than booking separate rides. He gets to know the way between your stops, finds a place to wait and keeps your bags safe in the car. For a team outing, share the headcount and the planned stops so we can match the vehicle and plan lunch and rest breaks."),
      p("Companies that need a specific invoice format for reimbursements should say so while booking."),
    ],
  },
  {
    heading: "Weekend getaways and the best time to travel",
    blocks: [
      p("Bangalore's climate is mild for most of the year, which is why road trips are popular in every season. The cooler months from October to February are the easiest for any outstation journey. Summer afternoons in March and April can be warm, and the Coorg and Chikmagalur coffee estates look their best around the blossom season after the first rains."),
      p("The monsoon from June to September, and the northeast monsoon in October and November, bring heavy showers. Hill roads become slick, waterfalls are at their fullest and visibility drops on the ghats. Leave earlier than you normally would, and avoid late-night driving on mountain stretches."),
      p("Holidays change everything. On long weekends and festival days, thousands of people leave the city at the same time, and the roads to Mysuru, Coorg and Nandi Hills fill up from Friday afternoon. Dasara in Mysuru draws very large crowds. Reserve early for these dates and plan to start before dawn."),
    ],
  },
  {
    heading: "Safety, night rides and traveling alone",
    blocks: [
      p("Bangalore is a late-working city. Flights land after midnight, shifts end at odd hours and people return from parties or weddings long after the buses stop. A pre-booked car brings a few quiet advantages for these hours."),
      ol(
        "**You know the driver before you step in.** His name, phone number and the car plate arrive in advance, and you can share them with a friend or family member.",
        "**You are not searching for a ride in the dark.** The car is booked to your time, so you wait indoors until it arrives.",
        "**The fare is settled earlier.** There is no meter to question and no late-night bargaining.",
        "**Someone is reachable.** If the driver cannot find your gate, or your flight is delayed, you can phone or message our team."
      ),
      p("Women traveling alone, elderly passengers and families with children often prefer this setup, especially on the long airport run. If you have a specific need, such as an early start or a child seat, write it in the booking note, and we will tell you what can be arranged."),
      p("On outstation trips, we also suggest avoiding long night drives on hill roads. A driver who is rested and a plan that reaches the ghats in daylight is safer than a plan that saves two hours."),
    ],
  },
  {
    heading: "A sample plan: Mysuru and Coorg in three days",
    blocks: [
      p("Many visitors ask for one route that blends a city, a hill region and a little wildlife. This three-day loop is a popular answer, and the same car and driver stay with you throughout. The distances are approximate and the plan is easy to adjust."),
      ol(
        "**Day one: Bangalore to Mysuru.** Leave before 7 AM to clear the city. Spend the morning at the palace and the afternoon at the market or the Chamundi Hills. Stay the night in Mysuru.",
        "**Day two: Mysuru to Coorg.** Drive west through the plains, stop for a filter coffee on the way and reach the hills by early afternoon. Visit a coffee estate or a waterfall, then check in.",
        "**Day three: Coorg to Bangalore.** Start after breakfast so you cross the ghats while the light is good. Allow six hours with stops, and expect the last hour inside the city to be slow."
      ),
      p("Tell us how many days you have and what you enjoy, whether temples, wildlife, coffee or simply scenery, and the driver can fit the plan to your pace. A round trip with a stay is billed on the distance covered and the nights the driver spends away, and all of it is written in your quote."),
    ],
  },
  {
    heading: "How to book your Bangalore cab",
    blocks: [
      ol(
        "Use the search box above to enter your starting point, destination and travel time.",
        "Pick the kind of trip, whether airport, city, hourly or outstation, and then the vehicle.",
        "Review the fare breakup carefully and pay the advance to confirm.",
        "Add your flight number if the booking is for the airport.",
        "Keep the message that carries your driver's name, number and car plate."
      ),
      p("Phone and WhatsApp support never closes. When plans change, let us know early so the pickup can be moved. Overseas visitors can read our [international travelers](/international-cab-service) page, and anyone traveling on to the west coast may want our [Mumbai cab service](/cab-service-in-mumbai) page or the [Hyderabad outstation cabs](/outstation-cabs-in-hyderabad) page."),
    ],
  },
]

export const bangaloreFaqs = [
  {
    question: "How do I book a cab in Bangalore?",
    answer: "Enter your pickup, drop, date and time in the search box, choose a sedan, Ertiga, Innova Crysta or group van, and pay the advance. You can also book by phone or WhatsApp. The driver's name, number and car plate reach you before the trip.",
  },
  {
    question: "Which is the best cab service in Bangalore?",
    answer: "The best cab service in Bangalore shows the full price in writing, lists tolls and driver allowance on separate lines, names the vehicle in advance and has a person to call at night. Compare every provider against those four points, including us.",
  },
  {
    question: "Do you offer outstation cab services in Bangalore to Mysuru, Coorg and Ooty?",
    answer: "Yes. Tell us the route, the date and whether you want a one-way drop or a round trip. The quote shows the kilometers, driver allowance, tolls, parking and any state entry charge, so you can compare it with other outstation cabs in Bangalore.",
  },
  {
    question: "How long does it take to drive from Bangalore to Mysuru?",
    answer: "Mysuru is roughly 140 to 150 km from Bangalore, and the drive takes about two and a half to three and a half hours. The expressway helps outside rush hours, but the first hour inside Bangalore can be slow on Fridays and before holidays.",
  },
  {
    question: "How far is Kempegowda International Airport from Bangalore city?",
    answer: "The airport at Devanahalli is about 35 to 40 km north of the city centre. The drive takes under an hour at quiet times and can pass two hours to areas such as Koramangala or Electronic City at peak hours or in heavy rain.",
  },
  {
    question: "Are tolls and state entry charges included in the outstation fare?",
    answer: "They are shown as separate lines in the fare breakup at current rates, so you see them before you pay. Trips into Tamil Nadu, Kerala, Andhra Pradesh or Goa may carry a state entry or permit charge, which is also listed in the quote.",
  },
  {
    question: "Can I take a Bangalore cab to Chennai or Pondicherry?",
    answer: "Yes. Both trips are about 310 to 350 km and cross into Tamil Nadu, so plan six to seven and a half hours of driving. Starting before dawn avoids the worst of the city traffic, and any entry charge is listed in your quote.",
  },
  {
    question: "Which car is best for a family trip to Coorg?",
    answer: "An Innova Crysta is a comfortable choice for a family because of its higher seats and steady ride on hill curves. An Ertiga also works for up to six people with light luggage. For eight or more travelers, ask about a group van.",
  },
  {
    question: "Do you provide group vans for offices and weddings in Bangalore?",
    answer: "Yes. Send the number of passengers, the bags and your travel date, and we will confirm a Tempo Traveller or Force Urbania. Seat counts vary by model, so we confirm the exact layout before the trip.",
  },
  {
    question: "Can I book a Bangalore cab by the hour?",
    answer: "Yes. Choose the Hourly Rentals tab in the search box to compare plans for your date. An hourly car suits a day of meetings or errands, because the driver stays with you between stops.",
  },
]
