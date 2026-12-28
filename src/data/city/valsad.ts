import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const money = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** Rate row: place, one-way km, then round trip distance charge for sedan, SUV and Crysta. */
const rate = (place: string, oneWay: number, back: number) => [place, `${oneWay} km`, money(back * 11), money(back * 16), money(back * 20)]

const FRAME: Record<"arrivals" | "hills" | "party", GuestPhoto> = {
  arrivals: {
    src: "/guest-photos/family-with-rose-bouquet-airport-taxi-pickup.jpg", width: 1064, height: 1330,
    caption: "Roses at arrivals, before the drive home",
    alt: "Three guests with a rose bouquet at an airport taxi pickup, the kind of welcome we plan for Mumbai airport to Valsad rides",
  },
  hills: {
    src: "/guest-photos/friends-with-snack-basket-innova-crysta-hill-trip.jpg", width: 1400, height: 1050,
    caption: "Friends on a hill holiday with an Innova Crysta",
    alt: "Six friends in jackets with a snack basket in front of a white Innova Crysta taxi on a hill station trip",
  },
  party: {
    src: "/guest-photos/tour-group-with-garlands-beside-white-van.jpg", width: 1400, height: 1050,
    caption: "One van keeps a group of eight together",
    alt: "Group of eight in marigold garlands beside a white van with bags on the roof, the size we suggest for temple tours from Valsad",
  },
}

export const VALSAD: CityPageData = {
  path: "/cab-service-in-valsad",
  name: "Valsad",
  state: "Gujarat",
  metaTitle: "Cab Service in Valsad ₹11/km: Mumbai, Daman, Saputara",
  metaDescription:
    "Valsad taxi service for Tithal, Dharampur, Daman, Surat, Saputara and Mumbai airport (190 km). Sedan ₹11, SUV ₹16, Crysta ₹20/km. Call 9792-000-555.",
  keywords: [
    "cab service in valsad",
    "valsad taxi service",
    "valsad to mumbai taxi",
    "valsad to mumbai cab",
    "mumbai to valsad taxi",
    "mumbai to valsad cab",
    "mumbai to valsad taxi fare",
    "mumbai airport to valsad taxi fare",
    "surat to valsad taxi",
    "surat to valsad cab",
    "surat to valsad taxi fare",
    "valsad to surat cab",
    "valsad to daman taxi",
    "valsad to daman taxi fare",
    "valsad to saputara taxi",
    "valsad to saputara taxi fare",
    "valsad to dharampur taxi",
  ],
  heroHeading: "Cab Service in Valsad: Mumbai, Surat & Saputara Taxi",
  h1: "Valsad Taxi Service for Tithal, Dharampur and Mumbai",
  h1Tagline: "A twelve month guide to going places, from kite season to homecoming flights",
  intro:
    "Valsad changes with the calendar more than most towns. In May everyone wants an orchard. In July they want a waterfall. In December the calls come from Toronto and Leicester, asking for a car at Mumbai airport. So we have arranged this page by month. Look up the month you are travelling in, or go straight to the fares and the all-year rides if you already know your plan.",
  quick: {
    q: "What does a cab service in Valsad charge?",
    a: "A sedan costs from **₹11 per km**, an SUV **₹16** and an Innova Crysta **₹20**. Counting both directions, the sedan distance charge is around ₹1,870 for Surat, ₹2,860 for Saputara and ₹4,180 for Mumbai airport. Toll, state tax, parking and driver allowance are listed separately. Daman, Tithal and Dharampur are usually priced as local or day hire. Ring or WhatsApp **+91-9792-000-555** for a written fare.",
  },
  hero: FRAME.arrivals,
  photos: { 9: FRAME.hills, 12: FRAME.party },
  layout: "route",
  route: {
    badge: "South Gujarat coast – Valsad",
    cover: { src: FRAME.arrivals.src, alt: FRAME.arrivals.alt },
    newFleet: true,
    moreHref: "/cab-service-in-vapi",
    moreLabel: "Vapi cab service",
    ctaLabel: "Ask for a Valsad Quote",
  },
  vehiclesTitle: "Pick a car for your Valsad trip",
  faqTitle: "Valsad cab FAQs",
  offers: ["Valsad to Mumbai airport taxi", "Mumbai to Valsad cab", "Valsad to Daman taxi", "Valsad to Saputara and Dharampur cab", "Tithal beach and local hire"],
  related: [
    { label: "Cab service in Navsari", href: "/cab-service-in-navsari", note: "Dandi memorial and the old Parsi town" },
    { label: "Cab service in Vapi", href: "/cab-service-in-vapi", note: "35 km south, for Silvassa" },
    { label: "Cab service in Surat", href: "/cab-service-in-surat", note: "85 km north" },
    { label: "Cab service in Bharuch", href: "/cab-service-in-bharuch", note: "145 km, on the Narmada" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "210 km" },
  ],
  sections: [
    {
      heading: "Valsad taxi fares for the whole year",
      blocks: [
        table(
          ["Trip", "One way", "Sedan", "SUV", "Crysta"],
          [
            rate("Surat city", 85, 170),
            rate("Surat airport", 95, 190),
            rate("Saputara", 130, 260),
            rate("Nashik", 145, 290),
            rate("Mumbai airport", 190, 380),
            rate("South Mumbai", 210, 420),
            rate("Vadodara", 212, 424),
            rate("Statue of Unity", 220, 440),
            rate("Shirdi", 240, 480),
            rate("Ahmedabad", 310, 620),
          ],
          "Round trip kilometres multiplied by ₹11, ₹16 or ₹20. Toll, state tax, parking, driver allowance and minimum billing are not in these figures."
        ),
        p("These are starting rates. In the second half of December and the first days after Diwali, cars are booked out early, so the most useful thing you can do is call sooner."),
      ],
    },
    {
      heading: "January: kites, clear skies and a Valsad to Daman taxi",
      blocks: [
        p("The air is dry, the sea is calm and everybody is on a terrace around Uttarayan. It is also the nicest month for the forts and beaches of Daman, 30 km away. Expect fifty minutes, or longer on a Sunday."),
        p("The Valsad to Daman taxi fare is quoted as a drop, a half day or a full day. The reason is simple: 60 km there and back is ₹660 by sedan, which cannot pay for a driver who waits until sunset. A half day covers Moti Daman fort, the lighthouse and Jampore beach. A full day adds lunch and Devka."),
        p("Remember that Gujarat is a dry state. Bottles bought in Daman must stay in Daman. No driver of ours will bring one back, however small."),
        p("On kite days, keep the windows closed in town. Glass-coated string and bare arms do not go together."),
      ],
    },
    {
      heading: "February: Tadkeshwar, Parnera and good walking weather",
      blocks: [
        p("Maha Shivratri falls in February or early March, and Valsad's own Shiva temple draws the crowd. **Tadkeshwar Mahadev** at Abrama has an opening in place of a roof, so that sunlight falls directly on the shrine. On the festival day, cars stop well before the gate. On any other morning, you can be in and out in half an hour."),
        p("**Parnera hill** is just 6 km from town. Several hundred steps lead to old fort walls, temples to the goddess and a dargah. Start by seven, bring water and wear shoes with grip. The driver waits at the foot. Those who cannot climb may enjoy the tea stalls more than they admit."),
        p("Both places fit into a four hour local booking, with time for breakfast."),
      ],
    },
    {
      heading: "March: a Valsad to Mumbai taxi for work that cannot wait",
      blocks: [
        p("The financial year is ending. Papers need signatures, and offices in Mumbai want people in person. The city is about 200 km away. Allow four hours to the northern suburbs and up to five and a half for Nariman Point."),
        table(
          ["Meeting in Mumbai", "Leave Valsad", "Note"],
          [
            ["10 am, Andheri or BKC", "5.00 am", "Cross Dahisar before the rush"],
            ["10 am, Fort or Nariman Point", "4.15 am", "Breakfast after arrival, not before"],
            ["2 pm, anywhere", "8.30 am", "The easiest option of all"],
          ],
          "For a weekday. In the monsoon, start an hour earlier."
        ),
        p("A Valsad to Mumbai cab with return is ₹4,620 by sedan for the 420 km to the south of the city, before toll and tax. The train may be quicker for one person. For three colleagues with files and samples, sharing one car is hard to beat, and the back seat is a decent office."),
      ],
    },
    {
      heading: "April: hot days, early starts and hospital visits",
      blocks: [
        p("By eleven in the morning, the steering wheel is too hot to hold. April is the month to travel early and be indoors by noon. If you must be out, ask for a car parked in shade and run the air conditioning for five minutes before the elders sit down."),
        p("Families often settle medical matters now, before the holidays. Valsad has good general care, and patients go to Surat or Mumbai for specialists. Book a car that waits, since doctors run late everywhere. Bring earlier reports, a light sheet and a list of medicines written in large letters."),
        p("If breathing is difficult or a person has collapsed, a taxi is the wrong vehicle. Dial 108 for an ambulance."),
      ],
    },
    {
      heading: "May: mango orchards, and where to put the crates",
      blocks: [
        p("This is the month Valsad is known for. Hafus, or Alphonso, grows across the district along with kesar, rajapuri and langra. The fruit here tends to peak late in the season, through the second half of May."),
        p("Farm visits are friendly but informal. Call the farmer before you go, ask whether picking is allowed and pay for what you taste. Roads between orchards are narrow, so a sedan or SUV is more practical than a van."),
        h3("Taking mangoes by car"),
        ol(
          "Buy fruit that is firm if the journey is longer than a day.",
          "Keep crates flat in the boot, never stacked above two.",
          "Do not leave them in a closed car in the sun.",
          "Tell us the number of crates while booking. Six crates and six people need more than one SUV."
        ),
        p("Going abroad with mangoes? Rules depend on the country, and many do not permit fresh fruit in baggage. Check first, or eat them here, which is our advice."),
      ],
    },
    {
      heading: "June: first rain and railway station pickups",
      blocks: [
        p("Around the middle of June, the sky finally opens. Trains run late, schools reopen, and everyone arrives at Valsad station with one bag more than they left with."),
        p("The station is on the main Mumbai to Ahmedabad line and many expresses halt here. For pickup, send the train number, coach and side of the station. The driver checks the running status and comes to the agreed gate. Autos stand near the exit and are perfectly good for a short ride with a small bag. A cab suits families, long distances and late nights."),
        p("Keep an umbrella in your hand luggage and not at the bottom of the suitcase. It rains hardest between the platform and the car."),
      ],
    },
    {
      heading: "July: Valsad to Dharampur taxi and the Wilson Hills",
      blocks: [
        p("When the plains are flooded, the hills are glorious. **Dharampur** is a little over 30 km inland, and an hour's drive. **Wilson Hills** is roughly 25 km beyond, a small, high spot with a marble canopy, cool wind and mist that comes and goes in minutes."),
        table(
          ["Time", "A July day in the hills"],
          [
            ["7.00", "Leave Valsad with tea in a flask"],
            ["8.15", "Dharampur; visit the ashram or the science centre"],
            ["10.30", "Shankar waterfall, viewed from a safe distance"],
            ["12.00", "Wilson Hills viewpoints"],
            ["2.00", "Late lunch back in Dharampur"],
            ["3.30", "Lady Wilson Museum"],
            ["5.30", "Home before dark"],
          ],
          "The museum is reported closed on Wednesdays. Check opening days for every stop."
        ),
        p("The last climb is narrow and slippery. Choose an SUV if you are more than three, and let the driver decide where to turn round. Do not step into fast water for a photograph. Each year somebody does, and it ends badly."),
      ],
    },
    {
      heading: "All through the rains: when we may say no",
      blocks: [
        p("The Auranga river runs beside Valsad, and in heavy rain its low areas can flood within hours. If the administration closes a road or a causeway, we will not try it, even for a flight. We will offer a longer route, an earlier start or another day."),
        p("Please help us by giving a real deadline. \"The gate closes at 2.15\" is far more useful than \"as soon as possible\". With heavy rain forecast, leaving the night before and sleeping near the airport may cost less than a missed ticket."),
      ],
    },
    {
      heading: "August: a Valsad to Saputara taxi through the forest",
      blocks: [
        p("The road to Saputara passes Dharampur or Chikhli, then Vansda and Waghai, with teak forest on both sides. It is about 130 km. Plan on three and a half hours, plus stops that you will certainly want to make."),
        p("The Valsad to Saputara taxi fare for the 260 km return is ₹2,860 by sedan, ₹4,160 by SUV and ₹5,200 by Crysta for distance. If you stay overnight, the driver's allowance and a daily minimum are added."),
        h3("One day or two?"),
        p("One day gives you a waterfall, the lake and a hurried lunch. Two days add a sunrise, the ropeway and an unhurried drive home. During the monsoon festival and on long weekends, hotels raise prices, so settle the room before the cab."),
        h3("The little train"),
        p("A narrow gauge line runs between Bilimora and Waghai and has carried a heritage service. Its running days have changed more than once. If trains are operating, we can drop you at Bilimora and meet you at Waghai. Confirm with the railways first."),
      ],
    },
    {
      heading: "September: Surat to Valsad taxi, exams, shopping and flights",
      blocks: [
        p("Festival shopping begins, and Surat's markets are the obvious place for it. The city is 85 km up the highway. An hour and three quarters is normal, with another half hour to reach the textile market side."),
        p("The Surat to Valsad taxi fare on a return basis is ₹1,870 by sedan, ₹2,720 by SUV and ₹3,400 by Crysta. A Surat to Valsad cab is also booked one way by students going home, patients leaving hospital and passengers landing at Surat airport, which is about 95 km from here."),
        p("Shopping with four relatives? Fix a meeting time at one named gate. Phones do not work well inside crowded markets, and patience does not either. Rides within the city are explained on the [Surat cab page](/cab-service-in-surat)."),
      ],
    },
    {
      heading: "October: Navratri nights and the Parnera fair",
      blocks: [
        p("Nine nights of garba mean nine nights of late pickups. Set the time and the exact lane before you go in. Keep the driver's number on paper too, since batteries run out before dancers do."),
        p("Parnera hill has its fair around this season, and devotees climb through the night. Traffic near the foot is regulated, so walk the last part. Skies are clear again by the end of the month, though afternoons can still be surprisingly hot."),
        p("For company travel, October is a good month. Roads have been repaired after the rains, hotel rates are fair and offices are open until Diwali."),
      ],
    },
    {
      heading: "November: Diwali leave and temple tours",
      blocks: [
        p("Shops close, offices empty and families finally have a week together. The most popular bookings now are pilgrimages."),
        table(
          ["Tour from Valsad", "Days", "What it covers"],
          [
            ["Nashik and Trimbakeshwar", "2", "Jyotirlinga darshan, Panchavati, river ghats"],
            ["Shirdi with Nashik", "3", "Shirdi, Shani Shingnapur, Trimbakeshwar"],
            ["Statue of Unity", "2", "Ekta Nagar, Garudeshwar, evening show"],
            ["Dakor and Vadtal", "2", "With a night in Vadodara or Anand"],
          ],
          "Statue of Unity is normally shut on Mondays; book its gallery tickets online."
        ),
        p("Eight or more relatives should look at a Tempo Traveller or Force Urbania. One van keeps everybody on the same schedule, and grandparents get to hear the gossip as well. Tempo Travellers start at ₹24 per km."),
        p("Ask us to plan no more than eight hours of driving a day. Temple queues are long after Diwali, and tired people do not enjoy darshan."),
      ],
    },
    {
      heading: "December: Mumbai airport to Valsad taxi fare and planning",
      blocks: [
        p("They have been away a year, or five. The flight lands at two in the morning, the bags are overweight and somebody is crying happily into a phone. This is our favourite booking of the year, and it needs the most care."),
        p("The airport is about 190 km from Valsad, four hours at night and five by day. On a return basis, the Mumbai airport to Valsad taxi fare is ₹4,180 by sedan, ₹6,080 by SUV and ₹7,600 by Crysta for distance. A one-way pickup is quoted separately."),
        h3("Send us these before the flight"),
        ol(
          "Flight number and terminal, exactly as printed.",
          "Number of large suitcases. Two each is normal, and it matters.",
          "A phone number that works in India, or a relative's.",
          "Village and landmark, if the house is outside town.",
          "Whether children need a stop on the way."
        ),
        p("Also check the airport itself. Tickets may now be for Navi Mumbai, code NMI, rather than the older airport, code BOM. The two are far apart."),
      ],
    },
    {
      heading: "And in reverse: Valsad to Mumbai airport",
      blocks: [
        p("Going away is less cheerful but easier to plan. Take the time your airline wants you at the counter and subtract five and a half hours. For a flight with an 8 pm reporting time, leave at half past two. In heavy rain or on a holiday weekend, make it six and a half."),
        p("Say your goodbyes at home. Kerb space at the terminal is limited, and the police move cars along. If three relatives want to come to see you off, count them when choosing the car, because they will also need seats coming back."),
      ],
    },
    {
      heading: "Any month: Tithal beach",
      blocks: [
        p("Tithal is 5 km from the station and belongs to every season. The sand is dark, almost black. The sea goes far out at low tide. The Sai Baba temple and the Swaminarayan temple stand near the shore, and evening brings roasted corn, dabeli and camel rides."),
        p("For a couple staying nearby, an auto is enough. For grandparents, small children or a visit that joins Tithal with Tadkeshwar and Parnera, take a car for four hours. Bathing is unsafe in the monsoon and risky at other times, as the tide returns quickly. Watch the children, not the phone."),
      ],
    },
    {
      heading: "Any month: Udvada, Pardi and Nargol",
      blocks: [
        p("South of Valsad, the old Parsi settlement of **Udvada** is 21 km away. The fire temple is only for Zoroastrians, but the village lanes and the information centre welcome everyone. Order lunch in advance at one of the old hotels."),
        p("**Pardi** lies on the way. **Nargol**, further south, has a long beach under casuarina trees and very few visitors. Together they make a slow, pleasant day of about 100 km."),
        p("Continuing to Silvassa or the factories beyond? Our [Vapi taxi guide](/cab-service-in-vapi) covers that side in detail."),
      ],
    },
    {
      heading: "Any month: local hire by the hour",
      blocks: [
        table(
          ["Plan", "Good for"],
          [
            ["4 hours", "Two or three errands, or Tithal and a temple"],
            ["8 hours", "Factory visits, village visits, a day of shopping"],
            ["12 hours", "Dharampur with Wilson Hills, or Daman with dinner"],
          ],
          "Each plan includes a set number of kilometres. Extra hours and kilometres are charged at the rate in your quote."
        ),
        p("We pick up from Halar, Tithal Road, Abrama, Mogarawadi, Dharampur Road, Segvi, Atul and the villages nearby. If your lane is too narrow for a car, tell us the nearest open corner."),
      ],
    },
    {
      heading: "Any month: Atul, Gundlav and business visitors",
      blocks: [
        p("The large chemical complex at Atul is about 12 km from town, and Gundlav's industrial estate is closer still. Visitors usually arrive by an early train from Mumbai or a flight at Surat, and must be at the gate by ten."),
        p("Give us the visitor's name, the plant gate and the host's number. For audits lasting several days, keep one driver throughout. By the second morning he knows the gate, the lunch place and the hotel's back entrance. One bill at the end covers everything."),
      ],
    },
    {
      heading: "Mumbai to Valsad cab: one way or return?",
      blocks: [
        p("Choose one way when you are staying: a homecoming, a posting, a term at college. Choose return when you will travel back within a day or two, as the car and driver can wait."),
        p("The Mumbai to Valsad taxi fare also depends on where in Mumbai you begin. Borivali saves you an hour compared with Colaba. If friends can bring you to the northern suburbs, the ride becomes shorter, cheaper and calmer."),
        p("Always compare complete totals. One operator may leave out toll and state tax, and another may include both. The smaller number is not necessarily the smaller bill."),
      ],
    },
    {
      heading: "Any month: Bilimora, Unai and the Vansda forest",
      blocks: [
        p("North and east of Valsad is a corner that most visitors miss. **Bilimora**, 22 km up the line, is a busy small town with good snacks and the start of the narrow gauge railway. **Unai**, a little over 60 km away, has a temple beside natural hot springs, where people come to bathe in winter."),
        p("**Vansda National Park** protects a patch of thick teak and bamboo forest near the Saputara road. Entry needs permission from the forest office and it may close in the rains, so ask before you set out. Nobody can promise you a leopard. You can reasonably expect birds, silence and very tall trees."),
        p("Unai and the forest edge make a full day by car. Carry cash, since card machines and signal are both unreliable there."),
      ],
    },
    {
      heading: "New in town? A first weekend in Valsad",
      blocks: [
        h3("Saturday"),
        p("Arrive by a morning train and leave your bags at the hotel. Visit Tadkeshwar temple before noon. Rest through the heat. At half past four, drive to Tithal, walk along the shore to the temples and stay until the sun drops into the sea."),
        h3("Sunday"),
        p("Climb Parnera early, then choose. Turn inland for Dharampur if you like hills and museums. Turn south for Udvada if you like old houses and long lunches. Both bring you back in time for an evening train."),
        p("Two local hires of about eight hours cover the weekend. You need no car on Saturday morning, so do not pay for one."),
      ],
    },
    {
      heading: "What to eat between two rides",
      blocks: [
        p("Try **umbadiyu** in winter: potatoes, yam, beans and green spices sealed in a clay pot and cooked in fire. Roadside stalls along the highway around Valsad and Dungri sell it from about November to February. It is smoky, filling and best eaten hot from the pot."),
        p("In summer, there is aamras with puri. At Tithal, it is corn and bhajiya. In Udvada, fish and dhansak in the old hotels. For small children and careful stomachs, any clean thali place on the highway will do. Tell the driver what you feel like eating, and he will usually know a place with parking."),
      ],
    },
    {
      heading: "Your year on one page",
      blocks: [
        table(
          ["Months", "Best ride", "Watch out for"],
          [
            ["January and February", "Daman, Parnera, Unai", "Kite string, Shivratri crowds"],
            ["March and April", "Mumbai and Surat on business", "Afternoon heat"],
            ["May", "Mango orchards", "Fruit left in a hot car"],
            ["June to September", "Wilson Hills, Saputara", "Flooded roads, slippery bends"],
            ["October and November", "Nashik, Shirdi, Ekta Nagar", "Festival queues"],
            ["December", "Mumbai airport pickups", "Cars sold out by mid month"],
          ],
          "Keep a screenshot. It answers most of the calls we get."
        ),
      ],
    },
    {
      heading: "Train or taxi from Valsad?",
      blocks: [
        p("We drive cars for a living and still say this: the railway serves Valsad very well. For one or two people going to Surat, Vadodara or Mumbai with light bags, take the train."),
        p("Take the taxi for airports, hill roads, villages, groups of three or more, night arrivals and anybody who finds stairs difficult. For Saputara, Dharampur and Daman, there is no convenient direct train at all, so a road trip is the natural choice."),
      ],
    },
    {
      heading: "How many people, how many bags?",
      blocks: [
        table(
          ["Car", "Seats comfortably", "Large suitcases", "Per km from"],
          [
            ["Sedan", "3", "2", "₹11"],
            ["SUV such as Ertiga or Carens", "5", "3", "₹16"],
            ["Innova Crysta", "6", "4", "₹20"],
            ["Tempo Traveller", "9 to 16", "Ask for a rear luggage space", "₹24"],
          ],
          "When every seat is used, luggage space becomes smaller. A roof carrier can be requested."
        ),
        p("If you are between two sizes, go up. Nobody has ever complained that the car was too roomy."),
      ],
    },
    {
      heading: "Small rules that keep the ride safe",
      blocks: [
        p("Belts on, front and back. No standing up through a sunroof. A break every two or three hours. The driver does not take calls while moving, and he will not race a train to a crossing."),
        p("If you travel alone at night, share the car number with a friend and sit behind the passenger seat. Should anything worry you, ask to stop at a lit petrol pump and ring our office, or 112 in an emergency."),
        p("Look at the number plate before you get in. A licensed taxi has black letters on yellow, and the number must match the one in your message."),
      ],
    },
    {
      heading: "Booking in five lines",
      blocks: [
        p("Send this to **+91-9792-000-555** on WhatsApp, or say it on the phone:"),
        ol(
          "From where to where.",
          "Date and time.",
          "One way, return or by the hour.",
          "People and suitcases.",
          "Anything special: a wheelchair, a baby, twelve crates of mangoes."
        ),
        p("You get a car suggestion and a complete fare in writing. A 15% advance reserves it. The driver's name and vehicle number follow before the trip. If your plan changes, tell us at once, and the terms in your quote will apply."),
        p("For a car in the next hour or two, phone. We will say honestly whether one is close by."),
      ],
    },
  ],
  faqs: [
    { question: "How do I book a taxi in Valsad?", answer: "Phone or WhatsApp +91-9792-000-555 with your pickup, destination, date, passengers and bags. You get a written fare, and a 15% advance confirms the car." },
    { question: "What is the Valsad to Mumbai taxi fare?", answer: "To Mumbai airport and back, the distance charge is ₹4,180 by sedan, ₹6,080 by SUV and ₹7,600 by Innova Crysta for 380 km. South Mumbai is about 20 km further each way. Toll and taxes are separate." },
    { question: "How long does Mumbai airport to Valsad take by cab?", answer: "About four hours at night and up to five by day for 190 km. Heavy rain or a holiday weekend can add an hour or more." },
    { question: "How much is a taxi from Valsad to Daman?", answer: "It is a fixed drop or a half day or full day package, because Daman is only 30 km away. Tell us your hotel or beach and how long you will stay to get the amount." },
    { question: "What is the Valsad to Saputara taxi fare?", answer: "For the 260 km round trip, distance costs about ₹2,860 by sedan, ₹4,160 by SUV and ₹5,200 by Innova Crysta. An overnight stay adds a driver allowance." },
    { question: "How far is Surat from Valsad?", answer: "Surat city is about 85 km away, or an hour and three quarters by road. Surat airport is about 95 km." },
    { question: "Which is the nearest airport to Valsad?", answer: "Surat airport, about 95 km away, is the nearest for most travellers. Mumbai airport, at about 190 km, has far more international flights." },
    { question: "Can I visit Dharampur and Wilson Hills in one day from Valsad?", answer: "Yes. Leave by seven, see Wilson Hills before lunch and Dharampur town afterwards, and return before dark. The hills are greenest from July to September." },
    { question: "When is mango season in Valsad?", answer: "April to June, with the local Alphonso usually at its best in the second half of May. The exact weeks change with the weather." },
    { question: "How far is Tithal beach from Valsad station?", answer: "About 5 km, or fifteen minutes. A four hour hire lets you add Tadkeshwar temple and Parnera hill." },
    { question: "Is one way cab available from Mumbai to Valsad?", answer: "Yes, from the airport or any address in the city. The price depends on the pickup area, the car and the hour, and is confirmed in writing." },
    { question: "Are taxis available from Valsad railway station at night?", answer: "Yes, if booked in advance. Share the train number so the driver can follow delays." },
    { question: "Which taxi is best for a family of six from Valsad?", answer: "An Innova Crysta with moderate luggage. For six people with airport suitcases, a Tempo Traveller or two cars is more comfortable." },
    { question: "Can we carry liquor from Daman to Valsad in the taxi?", answer: "No. Bringing alcohol into Gujarat without a valid permit is an offence, and our drivers refuse it." },
  ],
}
