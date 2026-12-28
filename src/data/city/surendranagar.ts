import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** Fare row: place, one-way km, and the return distance charge for sedan, SUV and Crysta. */
const fare = (place: string, km: number) => [place, `${km} km`, rupees(km * 22), rupees(km * 32), rupees(km * 40)]
/** Every section opens with one thing to do and one thing to avoid. */
const yes = (text: string) => p(`**Do** ${text}`)
const no = (text: string) => p(`**Don't** ${text}`)

const BRANDED_INNOVA: GuestPhoto = {
  src: "/guest-photos/couple-with-driver-go-india-cab-innova-rear.jpg", width: 960, height: 1280,
  caption: "Our name on the glass, our driver beside the guests",
  alt: "Couple standing with their driver behind a white Innova marked Go India Cab, the kind of car sent for a taxi service in Surendranagar",
}
const SENIORS: GuestPhoto = {
  src: "/guest-photos/senior-guests-garlands-bouquet-from-driver-innova.jpg", width: 1600, height: 1200,
  caption: "Marigold garlands and a bouquet for four senior guests",
  alt: "Driver in a white shirt giving a bouquet to four senior guests in marigold garlands beside an Innova, a welcome suited to parents on an Ahmedabad to Surendranagar taxi",
}
const FAMILIES: GuestPhoto = {
  src: "/guest-photos/families-children-marigold-garlands-tourist-van.jpg", width: 1600, height: 900,
  caption: "Three families, three small children, one tourist van",
  alt: "Families with small children wearing marigold garlands in front of a white tourist van, a group size for which a Tempo Traveller from Surendranagar works well",
}
const TWO_VANS: GuestPhoto = {
  src: "/guest-photos/driver-handing-bouquet-two-friends-urbania-vans.jpg", width: 591, height: 1280,
  caption: "Two Urbania vans on one group trip",
  alt: "Driver in a turban handing a bouquet to two friends in front of two dark grey Force Urbania vans, an option for large groups travelling from Surendranagar",
}
const FRIENDS: GuestPhoto = {
  src: "/guest-photos/friends-receiving-bouquet-beside-group-van-hill-town.jpg", width: 591, height: 1280,
  caption: "Friends at the start of a road trip, greeted by their driver",
  alt: "Four friends and their driver with a bouquet beside a dark grey group van, ready for a weekend road trip such as the Little Rann safari",
}

export const SURENDRANAGAR: CityPageData = {
  path: "/cab-service-in-surendranagar",
  name: "Surendranagar",
  state: "Gujarat",
  metaTitle: "Taxi Service in Surendranagar: Ahmedabad Cab from ₹11/km",
  metaDescription:
    "Surendranagar taxi service for Ahmedabad (122 km), Rajkot, Chotila and the Little Rann. Sedan ₹11, SUV ₹16, Crysta ₹20 per km. Call 9792-000-555.",
  keywords: [
    "taxi service in surendranagar",
    "surendranagar taxi service",
    "cab service in surendranagar",
    "ahmedabad to surendranagar cab",
    "ahmedabad to surendranagar taxi",
    "surendranagar to ahmedabad taxi",
    "surendranagar to rajkot taxi",
    "ahmedabad airport to surendranagar taxi",
  ],
  heroHeading: "Surendranagar Taxi Service: Ahmedabad, Rajkot & Chotila Cab",
  h1: "Surendranagar Cab Service for Ahmedabad and Chotila",
  h1Tagline: "Do this, don't do that: a plain-spoken travel guide to Zalawad",
  intro:
    "Good advice is short. Do leave early. Don't trust a fare that nobody will write down. This page is built from such pairs. Each part begins with one thing to do and one to avoid, then explains why, with the kilometres and rupees that go with it. It covers Surendranagar, Wadhwan and the wide, dry country around them.",
  quick: {
    q: "What is the Ahmedabad to Surendranagar taxi fare?",
    a: "The two cities are about **122 km** apart, or **two to two and a half hours** by road. For a return trip, the distance charge is about **₹2,684 by sedan** at ₹11 per km, ₹3,904 by SUV and ₹4,880 by Innova Crysta. Toll, parking and any daily minimum come on top. For a written price, call or WhatsApp **+91-9792-000-555**.",
  },
  hero: BRANDED_INNOVA,
  photos: { 7: SENIORS, 9: FAMILIES, 10: TWO_VANS, 13: FRIENDS },
  layout: "route",
  route: {
    badge: "Heart of Zalawad – Surendranagar and Wadhwan",
    cover: { src: BRANDED_INNOVA.src, alt: BRANDED_INNOVA.alt },
    newFleet: true,
    moreHref: "/cab-service-in-rajkot",
    moreLabel: "Rajkot cab service",
    ctaLabel: "Ask for a Surendranagar Fare",
  },
  vehiclesTitle: "Do pick the right size, don't squeeze",
  faqTitle: "Surendranagar taxi: short questions, straight replies",
  offers: ["Ahmedabad to Surendranagar cab", "Surendranagar to Rajkot taxi", "Ahmedabad airport to Surendranagar taxi", "Chotila darshan cab", "Local hire in Surendranagar and Wadhwan"],
  related: [
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "105 km west" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "122 km, city and airport" },
    { label: "Cab service in Morbi", href: "/cab-service-in-morbi", note: "114 km, tile city" },
    { label: "Cab service in Bhavnagar", href: "/cab-service-in-bhavnagar", note: "156 km, for Palitana" },
  ],
  sections: [
    {
      heading: "Fares: do read the table, don't stop at the first column",
      blocks: [
        yes("compare the three cars before you decide. For four people with bags, the SUV is often the better value, although the sedan looks cheaper."),
        no("treat these as final bills. They show the charge for distance, there and back."),
        table(
          ["From Surendranagar to", "One way", "Sedan", "SUV", "Crysta"],
          [
            fare("Dhrangadhra", 37),
            fare("Chotila", 60),
            fare("Tarnetar", 62),
            fare("Zainabad, Little Rann", 74),
            fare("Rajkot airport, Hirasar", 84),
            fare("Sarangpur", 87),
            fare("Rajkot city", 105),
            fare("Morbi", 114),
            fare("Ahmedabad city", 122),
            fare("Ahmedabad airport", 132),
            fare("Bhavnagar", 156),
            fare("Vadodara", 195),
            fare("Dwarka", 329),
          ],
          "Rates of ₹11, ₹16 and ₹20 per km. Toll, parking, driver allowance and minimum running are added where they apply."
        ),
      ],
    },
    {
      heading: "Ahmedabad: do leave by six, don't arrive at ten",
      blocks: [
        yes("start a **Surendranagar to Ahmedabad taxi** early enough to cross Sarkhej before half past eight."),
        no("plan a ten o'clock meeting with an eight o'clock departure. The highway will be kind; the last twelve kilometres will not."),
        table(
          ["Leave Surendranagar", "Reach SG Highway", "Mood on arrival"],
          [
            ["5.30 am", "7.40 am", "Calm, with time for breakfast"],
            ["7.00 am", "9.30 am", "A little tight"],
            ["8.30 am", "11.15 am", "Apologising on the phone"],
            ["1.00 pm", "3.15 pm", "Comfortable"],
          ],
          "Usual weekday estimates. Rain and roadworks add to them."
        ),
        p("The route goes by Lakhtar and Viramgam or by Limbdi and Bagodara, depending on your part of the city. Give the driver the exact address, and he will choose."),
      ],
    },
    {
      heading: "Coming from Ahmedabad: do state your village, don't just say Surendranagar",
      blocks: [
        yes("name the final stop when you book an **Ahmedabad to Surendranagar taxi**. Wadhwan, Joravarnagar and Ratanpar are practically one town. Patdi, Than and Sayla are not."),
        no("add \"just a small village nearby\" after the car has left. A place 30 km further on changes the fare and the driver's day."),
        p("If you need only a drop, ask for a one-way **Ahmedabad to Surendranagar cab**. It costs less than a return and more than half of it, because the car has to come back. When you can shift your time by a few hours, tell us, since another passenger may be travelling the other way."),
      ],
    },
    {
      heading: "Flights: do compare two airports, don't assume the nearer one is better",
      blocks: [
        yes("check Rajkot's airport at Hirasar, 84 km away, for flights to Mumbai or Delhi. It saves almost an hour of road compared with Ahmedabad."),
        no("book a tight connection from abroad into Hirasar. For international flights, Ahmedabad gives far more choice."),
        table(
          ["", "Hirasar", "Ahmedabad"],
          [
            ["Distance", "84 km", "132 km"],
            ["Drive", "About 1 hour 40 minutes", "About 2 hours 40 minutes"],
            ["Sedan, both ways", "₹1,848", "₹2,904"],
            ["Good for", "Domestic trips", "Overseas trips and late flights"],
          ],
          "Distance charge only."
        ),
        p("For an **Ahmedabad airport to Surendranagar taxi**, send the flight number and terminal. The driver watches the landing time and meets you near the arrivals exit."),
      ],
    },
    {
      heading: "Rajkot: do group your errands, don't make two trips",
      blocks: [
        yes("put the hospital, the machine parts and the gold shop into one **Surendranagar to Rajkot taxi** booking."),
        no("keep the car waiting outside each place without telling the driver how long. He could have eaten his lunch."),
        p("Rajkot is 105 km away, less than two hours by way of Sayla and Chotila. The charge both ways is ₹2,310 by sedan, ₹3,360 by SUV and ₹4,200 by Crysta. Since Chotila hill is on the road, many families add darshan to the return journey."),
        p("For moving about within that city, see our [Rajkot page](/cab-service-in-rajkot)."),
      ],
    },
    {
      heading: "Chotila: do climb early, don't promise a ropeway",
      blocks: [
        yes("reach the foot of the hill by half past six. There are more than 600 steps to **Chamunda Mata**, and stone that is pleasant at seven burns at noon."),
        no("tell your parents that a lift or ropeway will carry them. Such projects have been talked about for years, but we found no working one. Confirm it with the temple if you hear otherwise."),
        p("The drive is 60 km, about an hour and ten minutes. Allow 30 to 45 minutes for the climb, with rests. Carry water but no plastic bags, and keep an eye on your prasad: the monkeys have a system."),
        p("By custom, nobody remains on the hilltop at night, so the temple empties after the evening aarti. On Sundays and in Navratri, the queue begins long before the first step."),
      ],
    },
    {
      heading: "Wadhwan: do visit on foot, don't look for signboards",
      blocks: [
        yes("give the old town of **Wadhwan**, 7 km away, a slow morning. Few places in Saurashtra hide so much so quietly."),
        no("expect tickets, guides or cafés. You will have to ask a shopkeeper, and he will probably walk with you."),
        ol(
          "**Madhavav**, a deep stepwell usually dated to 1294. A sad folk song tells of a young couple given to it so that water would come.",
          "**Ranakdevi's temple**, small and very old, near the Bhogavo river, tied to the legend of the queen of Junagadh.",
          "**Hava Mahal**, an ambitious stone palace that was never completed.",
          "**The bazaar**, for brass, bandhani and a glass of sweet tea."
        ),
        p("Keep children away from the edge of the stepwell. The steps are worn and there is little fencing."),
      ],
    },
    {
      heading: "Parents: do ask about the seat, don't ask only about the price",
      blocks: [
        yes("tell us the age of the oldest passenger. For stiff knees, an Innova or another high car is kinder than a sedan."),
        no("plan more than two long halts in a day for people over seventy. The third temple is always one too many."),
        p("Small things matter on these trips: a stop every ninety minutes, a clean washroom chosen in advance, a driver who waits until the belt is fastened. Mention a wheelchair or walker so that boot space is kept."),
        p("If your parents travel without you, give us your number also. We share the driver's details with both sides, and you can ring him directly to ask where they are."),
      ],
    },
    {
      heading: "Local hire: do buy hours, don't pay by the errand",
      blocks: [
        yes("choose a package when you have three or more stops."),
        no("forget the kilometre limit. Eight hours with a trip to Dhrangadhra may cross it."),
        table(
          ["Package", "Suitable day", "Usual area"],
          [
            ["4 hours", "Bank, clinic, one family visit", "Town and Wadhwan"],
            ["8 hours", "Factories, courts, Muli or Lakhtar", "Within 40 km"],
            ["12 hours", "Chotila, Tarnetar and dinner", "Across the district"],
          ],
          "The limit and the price of extra hours are in your quote."
        ),
        p("Pickups are common from the railway station, Wadhwan city, Joravarnagar, Ratanpar, Dudhrej, 80 Feet Road, the GIDC estate and the bus stand."),
      ],
    },
    {
      heading: "Family groups: do count the children, don't hide them",
      blocks: [
        yes("say \"six adults and three small children\", and not \"six people\". Children need seats and belts too."),
        no("put a toddler on a lap in the front seat. It is the most dangerous place in the car."),
        p("From nine passengers, a **Tempo Traveller** at ₹24 per km and upwards is generally the easiest answer. A trip to Chotila and Tarnetar with everyone in one van leaves space for the food bag, the ball and the argument about music."),
        p("Bring your own child seat if you use one, and tell us beforehand. Pack a change of clothes where you can reach it, not under nine suitcases."),
      ],
    },
    {
      heading: "Big groups: do reserve a week early, don't count on the last van",
      blocks: [
        yes("book early when you need an Urbania or two vans. They are not parked in every town and may have to be sent from a larger city."),
        no("mix up the passenger lists. Put families together and write each person's name against a van."),
        table(
          ["Headcount", "Vehicle to ask for"],
          [
            ["7 to 8 with bags", "Crysta and a sedan, or a small van"],
            ["9 to 12", "Tempo Traveller or Force Urbania"],
            ["13 to 16", "Large Tempo Traveller"],
            ["20 and above", "Two vans with one trip leader"],
          ],
          "An Urbania is quoted by trip, not by a fixed rate per kilometre."
        ),
        p("Two vans should agree on halts before starting. Following each other's tail lights on a highway is not a plan."),
      ],
    },
    {
      heading: "Tarnetar fair: do book a month ahead, don't wear new shoes",
      blocks: [
        yes("go at least once in your life. For three or four days in the month of Bhadarva, the fields around the **Trinetreshwar temple** fill with embroidered umbrellas, folk songs and the famous ras."),
        no("drive in at midday on the main day and expect to park near the temple. You will walk, along with everybody else."),
        p("In 2026, the fair ran from 14 to 17 September. For 2027, look for the official dates, since they follow the lunar calendar. Tarnetar is 62 km from Surendranagar, close to Thangadh."),
        p("The young men's umbrellas, worked with mirrors and beads, are made over many weeks and carried with great pride. They also help you to find your friends in the crowd. Ask before you photograph people closely; most will say yes and stand a little straighter."),
      ],
    },
    {
      heading: "Tarnetar on other days: do go for silence, don't go hungry",
      blocks: [
        yes("visit in winter, when the carved temple stands almost alone beside its square tank."),
        no("depend on finding lunch there. Eat in Thangadh or carry something from home."),
        p("The present temple dates from the nineteenth century, while the site is far older in legend; people connect it with Draupadi's swayamvar. Thangadh, on the way, is a pottery and sanitaryware town. If you need a wash basin, this is a strange but excellent chance."),
      ],
    },
    {
      heading: "Little Rann: do take the jeep, don't take our car onto the salt",
      blocks: [
        yes("arrange a safari with a registered guide at Bajana, Zainabad or Dhrangadhra. We bring you to the gate or the camp and wait there."),
        no("ask a taxi driver to \"go in just a little\". The crust looks firm and is not. Cars have to be pulled out by tractors, and it is not allowed anyway."),
        p("This is the home of the Indian wild ass, a handsome sand-coloured animal that can outrun your jeep for a while. In winter, there are flamingos, cranes and desert foxes too. The sanctuary closes for the rainy season, usually from mid June to mid October."),
        table(
          ["Gate or camp area", "From Surendranagar", "Suits"],
          [
            ["Dhrangadhra", "37 km", "Half day trips"],
            ["Patdi and Bajana side", "about 60 km", "Birds around the wetlands"],
            ["Zainabad", "74 km", "A night in a camp"],
          ],
          "Ask about permit fees and hours before leaving, as they change."
        ),
      ],
    },
    {
      heading: "Salt pans: do greet the Agariyas, don't walk through their work",
      blocks: [
        yes("ask your guide whether you can meet a salt-making family. The **Agariyas** live on the bare Rann for months and rake salt crystals from brine."),
        no("step into the pans or hand out sweets as if at a zoo. Buy tea, listen and pay fairly if someone shows you around."),
        p("The season runs roughly from autumn to spring. Early light is best for photographs and for everyone's temper. After an hour there, the packet of salt in your kitchen will look different."),
      ],
    },
    {
      heading: "Tangaliya: do buy from the loom, don't bargain to the bone",
      blocks: [
        yes("see weavers at work in one of the villages that keep the craft alive, among them Dedadra, Vastadi and Bajana."),
        no("believe that every dotted shawl in a market is real. In true **Tangaliya**, tiny dots of thread are twisted in by hand during weaving, so that they feel like beads."),
        p("The craft carries a Geographical Indication tag. One shawl may take several days, which explains the price. Telephone first, as weavers have fields and festivals too. A four hour hire covers a village visit and the way back."),
      ],
    },
    {
      heading: "Dhrangadhra: do look at the stones, don't hurry the lunch",
      blocks: [
        yes("combine this former royal town, 37 km away, with a safari or a day of business."),
        no("enter the palace gates without asking. Parts are private."),
        p("Dhrangadhra stone was used in many of Gujarat's temples, and masons still work here. The town also has a large army station, so photography is restricted in some places. Follow the notices."),
        p("Halvad, a little further on, claims the state's best laddus and the highest number of people willing to eat them. We take no position until we have been offered some."),
      ],
    },
    {
      heading: "Sarangpur and Botad: do go on a weekday, don't choose Saturday",
      blocks: [
        yes("take the 87 km road south for the **Kashtabhanjan Hanuman** temple at Sarangpur on a Tuesday to Friday morning, if you want space."),
        no("choose Saturday unless the crowd is part of your devotion. It is the busiest day of the week by far."),
        p("The drive is about an hour and a half by Limbdi and Ranpur. There is a dining hall for pilgrims and a very tall Hanuman statue. Families often return by way of Limbdi, whose palace and lake make a short, pleasant halt."),
      ],
    },
    {
      heading: "Palitana: do stay the night, don't climb after a long drive",
      blocks: [
        yes("sleep in Palitana and start on the hill before sunrise. It is 194 km from Surendranagar, and the pilgrims' path has over 3,000 steps."),
        no("plan it in the monsoon. The climb is traditionally closed to pilgrims for the four months of Chaturmas."),
        p("Leather is not taken onto the hill, and food is not eaten there. The driver rests while you climb, so both of you are fresh for the road home. More about that side of the state is on the [Bhavnagar page](/cab-service-in-bhavnagar)."),
      ],
    },
    {
      heading: "Dwarka and Somnath: do take three days, don't race",
      blocks: [
        yes("make a loop: Surendranagar to Dwarka, along the coast to Somnath, and home by Junagadh and Rajkot."),
        no("believe anyone who says it can be done in a day and a half. They have not met the driver on the second night."),
        table(
          ["Day", "Drive", "Night"],
          [
            ["1", "Rajkot, Jamnagar, Dwarka", "Dwarka"],
            ["2", "Nageshwar, Porbandar, Somnath", "Somnath"],
            ["3", "Junagadh, Virpur, home", "Your own bed"],
          ],
          "About 860 km in all: ₹9,460 for distance by sedan, ₹13,760 by SUV, ₹17,200 by Crysta."
        ),
        p("Rooms, meals, toll and the driver's daily allowance are separate. Book the hotels first in winter."),
      ],
    },
    {
      heading: "Lothal and Nalsarovar: do pair them in winter, don't try in summer",
      blocks: [
        yes("leave at five for the birds of **Nalsarovar**, 65 km away, and go on to the Harappan dockyard at **Lothal** before lunch."),
        no("arrive at the lake at eleven. The birds will have moved to the middle, and so will the boats."),
        p("From November to February, thousands of migrants rest on the shallow water. Agree on the boat price before you get in. Lothal's museum has a weekly holiday, listed as Friday in most guides; check it first, as a large new maritime museum is also being built next door and arrangements may change."),
      ],
    },
    {
      heading: "Shankheshwar and Modhera: do go north for a day, don't skip breakfast",
      blocks: [
        yes("start with the Jain temple of **Shankheshwar**, 102 km away, and continue to the **Sun Temple at Modhera** when the afternoon light reaches the carvings."),
        no("count on much between the two. It is open farm country, so eat well at the dining hall or carry a box."),
        p("The full round is about 270 km, or ₹2,970 for distance by sedan, ₹4,320 by SUV and ₹5,400 by Crysta. Leave at six and you should be home by eight in the evening. Jain visitors who want to be present for the morning worship can sleep in one of the dharamshalas; reserve that room yourself before calling us for the car."),
      ],
    },
    {
      heading: "Vadodara: do ask for the expressway, don't cross Ahmedabad at six in the evening",
      blocks: [
        yes("tell the driver if you are in a hurry, so that he can plan the ring road and the expressway."),
        no("return through Ahmedabad at office closing time. Have dinner in Vadodara and drive later."),
        p("Vadodara is about 195 km away, close to three hours. Students, patients and visitors to the Statue of Unity make this trip. For the statue, add a night there. One day is too short from here, and nobody enjoys a monument while looking at a watch."),
      ],
    },
    {
      heading: "Quotes: do ask what is missing, don't ask only for the total",
      blocks: [
        yes("send this list to every operator, and to us:"),
        ol(
          "Which car, and how old is it?",
          "How many kilometres and hours are covered?",
          "Is toll inside or outside the price?",
          "When does the night charge begin?",
          "What does one extra kilometre cost?",
          "What do I lose if I cancel?"
        ),
        no("feel embarrassed. A company that dislikes questions before the trip will like them even less after it."),
      ],
    },
    {
      heading: "Payment: do keep the message, don't share an OTP",
      blocks: [
        yes("pay the 15% advance only after you have read and accepted the fare. Save the confirmation until the trip is over."),
        no("send money to a number that somebody has read out to you in a call. Our details come from **+91-9792-000-555**. Nobody needs your OTP, UPI PIN or card PIN in order to receive a payment."),
        p("Photograph the meter at the start and at the end. It takes four seconds and settles every discussion. If your company needs a bill, give us its name before the trip."),
      ],
    },
    {
      heading: "Night travel: do rest the driver, don't test him",
      blocks: [
        yes("ask whether the driver has slept if you leave after ten. It is a fair question."),
        no("push him to continue when he wants to stop. Ten minutes and a cup of tea are part of your fare in a deeper sense."),
        p("Trucks and tankers use the Limbdi and Sayla roads all night. In winter, mist can cover the low fields near Lakhtar. Match the number plate, share your live location and keep **112** in your phone. For an ambulance, the number is **108**."),
      ],
    },
    {
      heading: "Heat: do carry double the water, don't trust the shade",
      blocks: [
        yes("respect the weather. Surendranagar is regularly among the hottest places in Gujarat in May, with days well above 42 degrees."),
        no("start sightseeing at noon between April and June. There is a reason why the streets are empty."),
        table(
          ["Season", "Do", "Don't"],
          [
            ["November to February", "Rann, birds, long loops", "Forget a jacket for the jeep"],
            ["March to June", "Travel before nine", "Leave anyone in a parked car"],
            ["July to September", "Enjoy Tarnetar and green hills", "Cross a flooded causeway"],
            ["October", "Book for Navratri", "Expect a car at midnight unbooked"],
          ],
          "Zalawad has no gentle summer."
        ),
      ],
    },
    {
      heading: "Trains: do use the junction, don't wait there without a car",
      blocks: [
        yes("come by rail if you are alone. Surendranagar is an important junction, with lines towards Ahmedabad, Rajkot, Bhavnagar and Dhrangadhra."),
        no("arrive at two in the morning with three suitcases and hope. Late at night, very little is waiting outside."),
        p("Send your train and coach number. The driver follows the running status and stands near the main exit. If your train stops only at Viramgam, that is 69 km away, and we can collect you there as well."),
      ],
    },
    {
      heading: "Hospital days: do carry the old file, don't drive yourself home",
      blocks: [
        yes("book the car for the whole visit when a relative goes to Ahmedabad or Rajkot. Scans and reports never keep to the timetable."),
        no("use a taxi in place of an ambulance. If breathing, bleeding or chest pain is involved, dial 108."),
        p("Many families from this district go to Ahmedabad for eye, heart and cancer care. A seat that leans back, a pillow and a driver who takes speed breakers slowly make a real difference. After a procedure, the doctor decides when to travel, not the relatives."),
      ],
    },
    {
      heading: "Business visits: do share the gate number, don't rely on the pin",
      blocks: [
        yes("send the name of the factory, its gate and a person to call. Map pins in industrial areas often lead to the back wall."),
        no("schedule Wadhwan, Thangadh and Dhrangadhra in one morning. They lie in three directions."),
        p("The district lives on cotton, ceramics, salt, stone and engineering parts. A buyer with two appointments needs eight hours; one with four needs a second day. For frequent visits, we keep your usual pickup points and billing name on file, so that a short message is enough."),
      ],
    },
    {
      heading: "Changes: do call at once, don't hope we will guess",
      blocks: [
        yes("ring when the plan moves by more than fifteen minutes. An early call usually costs nothing."),
        no("add a fifth stop on the road and argue about it at the end. Ask the driver to confirm the difference with our office first."),
        p("Trains are late, uncles insist on lunch, rain arrives. Most of it can be managed if the next booking of that car is not harmed. If it is, we tell you honestly and look for another."),
      ],
    },
    {
      heading: "Booking: do send five facts, don't send only \"rate?\"",
      blocks: [
        yes("write like this: \"Wadhwan to Ahmedabad airport, 12 January, flight at 9 pm, 4 people, 5 bags.\""),
        no("wait until the evening before a festival. Navratri, Diwali, Janmashtami and the week after Christmas empty every garage."),
        h3("What happens next"),
        ol(
          "We suggest a car and send a written fare.",
          "You accept, and a 15% advance holds it.",
          "You receive the driver's name and vehicle number before the trip.",
          "You travel, and pay the balance as agreed."
        ),
      ],
    },
    {
      heading: "One last pair: do ask us anything, don't travel unsure",
      blocks: [
        yes("tell us if you cannot decide. A person who knows the roads can settle in two minutes what a map cannot in an hour."),
        no("choose a trip only because a cousin praised it. Your cousin is twenty-four and does not sit down."),
        table(
          ["You have", "A good choice from Surendranagar"],
          [
            ["Three hours", "Wadhwan's stepwell and old bazaar"],
            ["Half a day", "Chotila at sunrise"],
            ["One day", "Tarnetar, Thangadh and Chotila"],
            ["One day and a night", "A Rann camp with a dawn safari"],
            ["Three days", "Dwarka and Somnath"],
          ],
          "Distances are in the first table."
        ),
        p("Whatever you choose, a **cab service in Surendranagar** should make the day lighter. If it does not, we would like to hear about it from you first."),
      ],
    },
  ],
  faqs: [
    { question: "How can I book a taxi service in Surendranagar?", answer: "Message or call +91-9792-000-555 with route, date, time, people and bags. After you approve the written fare, a 15% advance confirms it." },
    { question: "How far is Ahmedabad from Surendranagar by taxi?", answer: "About 122 km, normally two to two and a half hours. Morning traffic in the city can add half an hour." },
    { question: "What does an Ahmedabad to Surendranagar cab cost?", answer: "For the return distance, about ₹2,684 by sedan, ₹3,904 by SUV and ₹4,880 by Innova Crysta. One-way trips are quoted separately." },
    { question: "What is the Surendranagar to Rajkot taxi fare?", answer: "Around ₹2,310 by sedan, ₹3,360 by SUV and ₹4,200 by Crysta for 210 km both ways, plus toll." },
    { question: "Which airport is closest to Surendranagar?", answer: "Rajkot International Airport at Hirasar, about 84 km away. Ahmedabad airport is about 132 km away and has more flights." },
    { question: "How many steps are there at Chotila temple?", answer: "A little over 600; sources give figures between 620 and 655. We found no working ropeway, so plan for the climb." },
    { question: "When is the next Tarnetar fair?", answer: "It is held in Bhadarva, in August or September. The 2026 fair was from 14 to 17 September. Check Gujarat Tourism for the 2027 dates." },
    { question: "Can your taxi enter the Little Rann of Kutch?", answer: "No. We take you to the gate or camp. The safari itself is by registered jeep with a guide." },
    { question: "When is the wild ass sanctuary closed?", answer: "During the rainy season, usually from about mid June to mid October. Confirm the reopening date with the forest office." },
    { question: "Do you pick up from Wadhwan and Joravarnagar?", answer: "Yes, and from Ratanpar, Dudhrej and nearby towns such as Limbdi, Muli and Dhrangadhra by prior booking." },
    { question: "Is one day enough for Chotila and Tarnetar?", answer: "Yes. Climb Chotila early, have lunch in Thangadh and reach Tarnetar in the afternoon. A twelve hour hire fits." },
    { question: "Do you have a Tempo Traveller in Surendranagar?", answer: "Yes, for about 9 to 16 people from ₹24 per km, if reserved in advance." },
    { question: "Is Surendranagar taxi service available at night?", answer: "Yes, when arranged beforehand. For a sudden trip, telephone, and we will say honestly whether a rested driver is free." },
    { question: "Are toll and parking part of the fare?", answer: "Not in the per kilometre rates. Your quote will state whether they are included." },
  ],
}
