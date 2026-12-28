import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** Price row: place, one-way km, then the there-and-back distance charge per car type. */
const row = (place: string, km: number) => [place, `${km} km`, rs(km * 22), rs(km * 32), rs(km * 40)]

const BASKET: GuestPhoto = {
  src: "/guest-photos/family-with-suitcase-receiving-snack-basket.jpg", width: 1200, height: 1296,
  caption: "A basket of snacks handed over before the journey begins",
  alt: "Family of four with a black suitcase receiving a snack basket before their taxi trip, the welcome we like to give on outstation cabs from Mehsana",
}
const ARRIVALS: GuestPhoto = {
  src: "/guest-photos/family-welcomed-with-flowers-at-airport-arrivals.jpg", width: 1200, height: 1050,
  caption: "Flowers for the youngest traveller at an airport arrivals hall",
  alt: "Family with children welcomed with white flowers at an airport arrivals hall, the meet and greet we offer on Ahmedabad airport to Mehsana taxi bookings",
}
const VAN_FAMILIES: GuestPhoto = {
  src: "/guest-photos/families-with-children-garlands-tourist-tempo-traveller.jpg", width: 1200, height: 1065,
  caption: "Three small children, six grown-ups, one tourist van",
  alt: "Families with three children in marigold garlands in front of a white tourist Tempo Traveller, the group van we suggest for temple tours from Mehsana",
}

export const MEHSANA: CityPageData = {
  path: "/cab-service-in-mehsana",
  name: "Mehsana",
  state: "Gujarat",
  metaTitle: "Cab Service in Mehsana: Ahmedabad Airport Taxi ₹11/km",
  metaDescription:
    "Mehsana taxi service for Ahmedabad (78 km), the airport, Modhera, Patan, Ambaji and Mount Abu. Sedan ₹11, SUV ₹16, Crysta ₹20/km. Call 9792-000-555.",
  keywords: [
    "cab service in mehsana",
    "mehsana taxi service",
    "mehsana taxi",
    "taxi in mehsana",
    "mehsana car cab",
    "mehsana to ahmedabad taxi",
    "mehsana to ahmedabad cab",
    "ahmedabad to mehsana cab",
    "ahmedabad to mehsana taxi",
    "ahmedabad to mehsana taxi fare",
    "ahmedabad to mehsana cab price",
    "ahmedabad to mehsana cab booking",
    "ahmedabad airport to mehsana taxi fare",
    "mehsana to ahmedabad airport taxi",
    "mehsana to ambaji taxi",
    "mehsana to mount abu taxi",
    "modhera sun temple taxi",
  ],
  heroHeading: "Cab Service in Mehsana: Ahmedabad to Mehsana Taxi",
  h1: "Mehsana Taxi Service: Ahmedabad, Modhera, Ambaji",
  h1Tagline: "Twenty-six letters, every ride worth knowing in North Gujarat",
  intro:
    "Mehsana is a better base than most travellers realise. A thousand-year-old sun temple, a queen's stepwell, a wooden-balconied old town, a hill shrine and an international airport all lie within about two hours. This guide goes through them in alphabetical order, so you can jump to the letter you need: A for the airport, M for Modhera, X for extra charges.",
  quick: {
    q: "What is the Ahmedabad to Mehsana taxi fare?",
    a: "Ahmedabad and Mehsana are about **78 km** apart, or **an hour and a half to two hours**. The return distance charge is about **₹1,716 by sedan** at ₹11 per km, ₹2,496 by SUV and ₹3,120 by Innova Crysta. From Ahmedabad airport, 74 km away, it is around ₹1,628, ₹2,368 and ₹2,960. Toll, parking and any daily minimum come on top. Get the total in writing on **+91-9792-000-555**.",
  },
  hero: BASKET,
  photos: { 1: ARRIVALS, 25: VAN_FAMILIES },
  layout: "route",
  route: {
    badge: "North Gujarat, A to Z – Mehsana",
    cover: { src: BASKET.src, alt: BASKET.alt },
    newFleet: true,
    moreHref: "/cab-service-in-ahmedabad",
    moreLabel: "Ahmedabad taxi service",
    ctaLabel: "Get a Mehsana Cab Price",
  },
  vehiclesTitle: "Mehsana car cabs, small to large",
  faqTitle: "Mehsana taxi: what callers want to know",
  offers: ["Ahmedabad airport to Mehsana taxi", "Mehsana to Ahmedabad cab", "Modhera and Patan day tour", "Mehsana to Ambaji taxi", "Mehsana to Mount Abu cab"],
  related: [
    { label: "Cab service in Palanpur", href: "/cab-service-in-palanpur", note: "Ambaji, Balaram and Abu Road side" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "78 km south, with the airport" },
    { label: "Cab service in Gandhinagar", href: "/cab-service-in-gandhinagar", note: "67 km, GIFT City and offices" },
    { label: "Cab service in Mount Abu", href: "/cab-service-in-mount-abu", note: "148 km, the hill station" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "245 km, over the state line" },
  ],
  sections: [
    {
      heading: "Before the alphabet: Mehsana taxi rates",
      blocks: [
        table(
          ["Destination", "One way", "Sedan", "SUV", "Innova Crysta"],
          [
            row("Gandhinagar", 67),
            row("Ahmedabad airport", 74),
            row("Ahmedabad city", 78),
            row("Ambaji", 113),
            row("Mount Abu", 148),
            row("Vadodara", 185),
            row("Udaipur", 245),
            row("Rajkot", 250),
            row("Statue of Unity", 273),
            row("Surat", 327),
          ],
          "Kilometres both ways at ₹11, ₹16 and ₹20. Toll, state tax, parking, driver allowance and minimum daily running are extra and are shown in your quote."
        ),
        p("Modhera, Patan and Vadnagar are not in the table on purpose. They are close, the car waits while you look around, and an hourly or full day price suits them better."),
      ],
    },
    {
      heading: "A is for Ahmedabad airport to Mehsana taxi",
      blocks: [
        p("Few districts send as many people abroad as this one, and few airports see such large welcoming parties. The terminal is 74 km from Mehsana. Allow an hour and a half at night, two hours in the day and a little more when offices close."),
        p("The Ahmedabad airport to Mehsana taxi fare works out at about ₹1,628 by sedan, ₹2,368 by SUV and ₹2,960 by Crysta for the 148 km both ways. A single pickup is quoted by itself. Domestic and international terminals are separate buildings, so write which one."),
        h3("Going the other way"),
        table(
          ["Your flight", "Be at the counter", "Leave Mehsana"],
          [
            ["Domestic, 7 am", "5.00 am", "3.00 am"],
            ["Domestic, 6 pm", "4.00 pm", "1.30 pm"],
            ["International, 4 am", "1.00 am", "10.45 pm the night before"],
            ["International, 11 pm", "8.00 pm", "5.15 pm"],
          ],
          "A Mehsana to Ahmedabad airport taxi for a 4 am flight leaves on the previous date. It is the most common booking mistake we see."
        ),
        p("If five relatives come along to say goodbye, they need seats too. Please count them in."),
      ],
    },
    {
      heading: "B is for Bahucharaji",
      blocks: [
        p("The goddess Bahucharaji, seated on a rooster, is among the most loved deities of Gujarat. Her temple is about 40 km west of Mehsana. Parents bring small children for their first haircut, and members of the transgender community hold her as their protector."),
        p("An ordinary weekday needs half an hour for darshan. The full moon is different, above all in the month of Chaitra in spring, when crowds fill the roads. On those dates the car will stop well short of the temple."),
        p("Modhera lies between the two towns, so the sun temple and the goddess make one easy half day."),
      ],
    },
    {
      heading: "C is for cars, and how to choose one",
      blocks: [
        table(
          ["Type", "Comfortable for", "Big suitcases", "Starts at"],
          [
            ["Sedan", "3 adults", "2", "₹11 per km"],
            ["SUV (Ertiga, Carens)", "5 adults", "2 or 3", "₹16 per km"],
            ["Innova Crysta", "6 adults", "3 or 4", "₹20 per km"],
            ["Tempo Traveller", "9 to 16", "According to layout", "₹24 per km"],
          ],
          "Seats and suitcase space compete. The more of one you use, the less you have of the other."
        ),
        p("A quick rule for a Mehsana car cab: for Ahmedabad and back, a sedan is plenty. For Ambaji and Mount Abu, pick an SUV or Crysta. For travellers coming home after years away, whatever size you first thought of, go one bigger."),
      ],
    },
    {
      heading: "D is for Dudhsagar Dairy and the working day",
      blocks: [
        p("Milk built modern Mehsana. **Dudhsagar Dairy** collects from villages across the district, and visits to the plant need permission in advance. Oil and gas work, farm machinery and factories bring in other visitors through the week."),
        p("Business guests usually want the same three things: a driver who arrives ten minutes early, a car that does not smell of yesterday's snacks and a proper bill. Tell us the company name and GST details when you book, and mention the gate pass if one is needed."),
        p("For the car plant area near Becharaji, allow an hour and a quarter from the city. Shift changes slow the last few kilometres."),
      ],
    },
    {
      heading: "E is for early mornings",
      blocks: [
        p("North Gujarat rewards those who leave by six. Modhera's stone glows, Ambaji's queue is short and the Ahmedabad road is still half asleep. From April to June, an early start is not a matter of taste. By noon it may be over 40 degrees."),
        p("In December and January, mornings are cold and sometimes foggy, especially near fields and canals. We would rather start twenty minutes later than drive blind."),
        p("When you book for before 6 am, we confirm the driver the evening before. If you have not heard by nine at night, ring us and do not wait politely."),
      ],
    },
    {
      heading: "F is for full day and half day hire",
      blocks: [
        table(
          ["Booking", "What it covers well"],
          [
            ["4 hours", "Modhera and back, or errands inside Mehsana"],
            ["8 hours", "Modhera with Patan, or Vadnagar with Taranga"],
            ["12 hours", "Modhera, Patan and Siddhpur, or a working day in Ahmedabad"],
          ],
          "Every package carries a kilometre limit. Ask for the extra hour and extra kilometre rates at the same time."
        ),
        p("In town, we pick up from Radhanpur Road, Modhera Road, Highway, Nagalpur, Visnagar Road, Malgodown Road and the station area. For villages, send a live location or the name of a well-known shop."),
      ],
    },
    {
      heading: "G is for Gabbar, and a ropeway that is closing",
      blocks: [
        p("**Important for 2027:** the ropeway up Gabbar hill at Ambaji is reported to be shut from **1 January 2027**, while a new system is built in a different position. Until it opens, the way up is on foot, by close to a thousand steps."),
        p("What does this mean for your family? Elders can still have darshan at the main temple, which is on level ground in the town. Those who want to climb should begin at sunrise with water and leave heavy bags in the car. Do not promise your grandmother a cable car until you have checked the latest news with the temple trust."),
      ],
    },
    {
      heading: "H is for highway: Mehsana to Ahmedabad cab",
      blocks: [
        p("The road runs through Nandasan and Kalol and is wide for most of the way. The distance is 78 km, but the time depends on which side of Ahmedabad you want."),
        table(
          ["Drop in Ahmedabad", "Usual time from Mehsana"],
          [
            ["Chandkheda, Sabarmati", "1 hour 15 minutes"],
            ["SG Highway, Thaltej", "1 hour 30 minutes"],
            ["Civil Hospital, Shahibaug", "1 hour 40 minutes"],
            ["Maninagar, Narol", "2 hours or more"],
          ],
          "Add 20 to 40 minutes between 8 and 10.30 in the morning, and from 5.30 to 8.30 in the evening."
        ),
        p("A Mehsana to Ahmedabad taxi is ₹1,716 by sedan for distance, going and returning. For a hospital appointment or a college interview, ask the driver to wait. Finding a second car in the evening rush costs more than waiting time. City rides are explained on our [Ahmedabad cab page](/cab-service-in-ahmedabad)."),
      ],
    },
    {
      heading: "I is for itineraries that really fit",
      blocks: [
        h3("One day: the queen and the sun"),
        ol(
          "7.00 am: leave Mehsana.",
          "7.45 am: Modhera Sun Temple in soft light, about an hour and a half.",
          "10.30 am: Rani ki Vav, Patan.",
          "12.30 pm: a patola weaving house, then lunch.",
          "2.30 pm: Siddhpur, for the old havelis.",
          "4.30 pm: tea at Unjha, and home by 5.30."
        ),
        p("The whole circle is about 140 km."),
        h3("Two days: temples and hills"),
        p("On the first day, go to Vadnagar, Taranga and Ambaji, and sleep in Ambaji. On the second, continue to Mount Abu for the Dilwara temples and Nakki Lake, then drive home by night. If you can spare a third day, stay in Abu. You will thank yourself."),
      ],
    },
    {
      heading: "J is for jeera: a trip to Unjha",
      blocks: [
        p("Twenty-six kilometres north, the air changes. **Unjha** is one of the great spice markets of the country, and cumin, fennel and isabgol pass through it by the truckload. In the season from about February to May, the yard is loud, dusty and unforgettable."),
        p("Traders come for a morning and leave with samples. Travellers can buy small packs from shops near the market. Double-bag the cumin, or your clothes will smell of it until the next holiday."),
        p("Trucks queue on the approach road during the season, so arrive before nine."),
      ],
    },
    {
      heading: "K is for Kadi, Kalol and Kherva",
      blocks: [
        p("**Kadi**, 40 km away, is a cotton and oil mill town with a large education campus. **Kalol**, 46 km down the highway, has factories and a busy junction. **Kherva**, close to Mehsana, is home to Ganpat University."),
        p("These are the short, unglamorous rides that fill our mornings: a father with a hostel mattress, an auditor with two laptops, a machine engineer with one very heavy bag. They are billed as local hire. If you go to the same place every week, ask for a fixed price and the same reporting time."),
      ],
    },
    {
      heading: "L is for luggage from abroad",
      blocks: [
        p("Let us do the sums. A family of four coming from Chicago may have eight checked bags and four cabin bags. That does not fit an Innova Crysta with four people in it, whatever the carrier. It needs a Tempo Traveller, or one car for people and another for bags."),
        p("Before the flight, send three numbers: people coming, people receiving and large suitcases. That one message prevents an argument on the airport kerb at two in the morning."),
        p("Keep passports, medicines and one change of clothes in a bag beside you. On the way home, everything else can be buried."),
      ],
    },
    {
      heading: "M is for Modhera Sun Temple taxi",
      blocks: [
        p("Only 26 km from Mehsana stands one of the finest temples in India, built in the eleventh century under King Bhima of the Solanki line. First comes the great stepped tank, lined with small shrines. Then an open hall of carved pillars. Last, the sanctum, where no idol remains and no worship is offered."),
        p("Give it ninety minutes. Hire a guide at the gate if you can, because the walls tell stories you will otherwise walk past. There is little shade, so carry a cap and water."),
        table(
          ["Good to know", "Details"],
          [
            ["Best light", "First two hours after opening, or late afternoon"],
            ["Evening show", "A projection show has been running on solar power; ask about days and time before you go"],
            ["Dance festival", "Uttarardh Mahotsav, listed for 16 and 17 January 2027"],
            ["Half day by car", "About 4 hours, including the drive"],
          ],
          "Opening hours and ticket prices are listed differently on different sites, so check with Gujarat Tourism or at the gate."
        ),
        p("The village itself is known for running on solar energy. Look for the panels on the roofs."),
      ],
    },
    {
      heading: "N is for night rides",
      blocks: [
        p("International flights at Ahmedabad often come and go between midnight and five. So a good share of Mehsana taxi service happens while the town sleeps."),
        p("At night, please check three things. Is the number plate the same as in the message? Does the driver know your name without being told? Has somebody at home got the vehicle number? If the answer to any one is no, do not get in; ring us."),
        p("Our drivers are asked to rest before a night duty. If one looks sleepy, tell him to stop for tea. You will lose fifteen minutes and nothing else. For any emergency on the road, dial **112**."),
      ],
    },
    {
      heading: "O is for one way: Ahmedabad to Mehsana cab booking",
      blocks: [
        p("Landing, shifting or going home after an exam? Then you may need the car in one direction only. For an Ahmedabad to Mehsana cab, share the pickup area, since Naroda and Bopal are very different starting points."),
        p("The Ahmedabad to Mehsana cab price for one way is not always half of the return. The driver still has to come back. When another booking is waiting on this side, the price can be kinder, so flexible timing helps."),
        p("An honest tip: for one person with a backpack, buses run often and are cheap. An Ahmedabad to Mehsana taxi earns its fare with a family, bags, a baby or a late hour."),
      ],
    },
    {
      heading: "P is for Patan and Rani ki Vav",
      blocks: [
        p("Patan was once the capital of Gujarat, and it lies 56 km from Mehsana. Its glory is **Rani ki Vav**, a stepwell that Queen Udayamati is said to have built in memory of her husband. It goes down seven levels, past hundreds of carved figures. You may already have seen it, on the back of the lilac hundred rupee note."),
        p("Nearby is the **Sahastralinga Talav**, a ruined lake of great size. In town, a few families still weave double ikat **patola** silk by hand. One sari can take months. Watch, ask questions and do not be shocked by the price."),
        p("The city museum is listed as closed on **Wednesdays**. Lifts and ramps are not to be expected at the stepwell, so elders may prefer to enjoy it from the upper edge."),
      ],
    },
    {
      heading: "Q is for quotes you can compare",
      blocks: [
        p("Ask any operator these questions, us included."),
        ol(
          "Does the figure include toll and parking?",
          "How many kilometres and hours are covered?",
          "What does one more hour cost?",
          "Is there a night or early morning charge?",
          "For Mount Abu or Udaipur, is Rajasthan tax included?",
          "If I cancel tomorrow, what do I lose?"
        ),
        p("A price without answers is only half a price. We send ours in writing, and you are free to show it to somebody else."),
      ],
    },
    {
      heading: "R is for railway station pickup",
      blocks: [
        p("Mehsana Junction is on the main line from Ahmedabad towards Palanpur, Rajasthan and Delhi, with branches to nearby towns. Long distance trains often arrive before dawn."),
        p("Give us the train number and coach. The driver follows the running status and rings when you reach the exit. If your train is only stopping at Ahmedabad or Sabarmati, we can meet you there and drive you up."),
        p("For Delhi, the overnight train beats the road by a long way. We say so to everyone who asks for a 900 km taxi."),
      ],
    },
    {
      heading: "S is for Siddhpur",
      blocks: [
        p("**Siddhpur**, 38 km north, has two faces. One is sacred: at **Bindu Sarovar**, people perform rites for their departed mothers, a tradition linked with this town more than any other. The other is a surprise: whole streets of Dawoodi Bohra mansions, pastel and European in style, with carved doors and rows of matching windows."),
        p("If you are coming for the rites, speak to your priest first and tell us the time he gives. Bring a change of clothes. We keep the rest of the day free of hurried plans, because it is an emotional morning."),
        p("For photographs of the havelis, ask before pointing a camera at a doorway. Most are private homes."),
      ],
    },
    {
      heading: "T is for Taranga hill",
      blocks: [
        p("Quiet, wooded and hardly advertised, **Taranga** is 71 km from Mehsana. Its great Jain temple to Ajitnath dates from the twelfth century and stands tall among rocky hills. A motor road goes up to it, so knees are safe."),
        p("Dress modestly, leave leather outside and check the rules on photography. Food at the hilltop is simple and keeps Jain hours, which means dinner before sunset."),
        p("It pairs well with Vadnagar on the way and with Ambaji beyond. In the rains, the hills turn green and the last bends need patience."),
      ],
    },
    {
      heading: "U is for Umiya Mata and the Patidar homecoming",
      blocks: [
        p("The Umiya Mata temple at Unjha is the family shrine of the Kadva Patidars, now settled from Mehsana to New Jersey. Many visitors come here within a day or two of landing, before they have even unpacked."),
        p("Allow two hours in all from Mehsana, or longer during Navratri and on full moon days. Unava, on the same road, has the dargah of Mira Datar, visited by people of many faiths. One car, one morning and two very different places of prayer."),
      ],
    },
    {
      heading: "V is for Vadnagar",
      blocks: [
        p("People have lived in **Vadnagar** without a break for more than two thousand years, and you can now walk above the evidence. The Archaeological Experiential Museum has a walkway over a real excavation, with coins, shells and pottery in the galleries."),
        table(
          ["Stop", "Time to allow"],
          [
            ["Archaeological museum", "2 hours"],
            ["Kirti Toran, the twin carved gateways", "20 minutes"],
            ["Hatkeshwar Mahadev temple", "30 minutes"],
            ["Sharmistha Lake at sunset", "30 minutes"],
          ],
          "The museum is reported closed on Wednesdays, with last entry around 4.30 pm. Confirm on its website."
        ),
        p("The town is 38 km from Mehsana, by way of Visnagar. Since both this museum and Patan's close on Wednesday, choose any other day for a heritage tour."),
      ],
    },
    {
      heading: "W is for water parks and weekends",
      blocks: [
        p("From April to June, children have only one plan. **Shanku's Water World**, on the highway towards Ahmedabad, is the best known park nearby. Go on a weekday, arrive at opening time and take dry clothes for the way back. Wet swimwear and car seats do not agree."),
        p("In winter, swap slides for wings. **Thol Lake**, about 59 km away, fills with ducks, pelicans and often flamingos. Sunrise is the best hour, and a pair of binoculars is worth borrowing."),
      ],
    },
    {
      heading: "X is for extra charges, explained",
      blocks: [
        table(
          ["Charge", "When it applies"],
          [
            ["Toll and parking", "As per receipts, unless your quote includes them"],
            ["State tax", "When the car enters Rajasthan or any other state"],
            ["Driver allowance", "Night halts and long duties"],
            ["Extra hours and km", "Beyond the limit in your package"],
            ["Waiting at the airport", "After the free period in your quote"],
            ["Minimum daily km", "Outstation tours of one day or more"],
          ],
          "If something appears on the bill that was not in the quote, ask us before paying."
        ),
        p("Air conditioning in the plains is part of the ride. On steep hill roads, the driver may switch it off for a short while to help the engine."),
      ],
    },
    {
      heading: "Y is for yatra: Mehsana to Ambaji and Mount Abu taxi",
      blocks: [
        p("**Ambaji** is 113 km away, about two and a half hours. A Mehsana to Ambaji taxi comes to ₹2,486 by sedan, ₹3,616 by SUV and ₹4,520 by Crysta for both ways. Around the Bhadarvi Poonam fair, in August or September, lakhs of pilgrims walk along the road, and traffic is diverted. Drive then only if you must, and slowly."),
        p("**Mount Abu** is 148 km, or three and a half hours. The Mehsana to Mount Abu taxi costs ₹3,256, ₹4,736 and ₹5,920 for distance. Rajasthan tax is extra. Alcohol bought there may not be carried back into Gujarat."),
        h3("Large families"),
        p("With nine or more people, take one Tempo Traveller. Seat children in the middle rows, away from the door, and older people near the front, where the bends are gentler. Carry paper bags, just in case. Nobody plans to need them."),
        p("Hotels and sightseeing are covered in our [Mount Abu cab guide](/cab-service-in-mount-abu)."),
      ],
    },
    {
      heading: "Z is for zero confusion: booking a taxi in Mehsana",
      blocks: [
        p("Call or WhatsApp **+91-9792-000-555** and tell us:"),
        ol(
          "The date, and for flights after midnight, the day of the week as well.",
          "Where from and where to, with a landmark.",
          "How many people, and how many large bags.",
          "One way, return or full day.",
          "A second phone number."
        ),
        p("We reply with a suitable car and the full price. Pay a 15% advance to confirm it. The driver's name, phone and car number reach you before the trip, and the balance is paid as agreed in the quote."),
        p("In a hurry? Phone rather than type. If no car is near enough, you will hear that straight away and can make another plan."),
      ],
    },
    {
      heading: "After Z: a taxi in Mehsana through the seasons",
      blocks: [
        table(
          ["Season", "Good trips", "Take care of"],
          [
            ["November to February", "Modhera, Patan, Thol Lake", "Fog before eight, cars in demand in late December"],
            ["March to June", "Unjha market, Mount Abu", "Fierce heat from eleven until five"],
            ["July to September", "Taranga, Ambaji hills", "Slippery bends, pilgrims walking on the road"],
            ["October", "Navratri at Unjha and Bahucharaji", "Late nights and closed lanes"],
          ],
          "For festival dates, check the temple's own notice before fixing the car."
        ),
        p("If you can choose freely, come in the third week of January. Kites are still caught in the trees, the sky is clear, and classical dancers perform in front of the sun temple. Rooms in Mehsana fill up on those nights, so settle the hotel first."),
      ],
    },
    {
      heading: "Three small stories the map does not tell",
      blocks: [
        p("**The sun and the calendar.** Modhera was laid out so that, around the equinox, the rising sun could reach deep into the sanctum. If you visit near 21 March or 23 September, be there at opening time."),
        p("**The buried queen's well.** For centuries, silt from the Saraswati river covered Rani ki Vav. That is why its carvings are so crisp: they were hidden from weather and from people alike. UNESCO listed it in 2014."),
        p("**The gate without a fort.** Vadnagar's Kirti Toran is a pair of tall carved columns with an arch between them, standing by themselves near the lake. Children always ask what it was the door to. Nobody is entirely sure, and that is the best answer."),
        p("Ask the driver to allow time for such pauses. A day with three places seen properly is worth more than one with seven ticked off."),
      ],
    },
  ],
  faqs: [
    { question: "What is the price of a cab from Ahmedabad to Mehsana?", answer: "For 156 km both ways, distance costs about ₹1,716 by sedan, ₹2,496 by SUV and ₹3,120 by Innova Crysta. Ask for a separate one-way price if you do not need the return." },
    { question: "How much is a taxi from Ahmedabad airport to Mehsana?", answer: "About ₹1,628 by sedan, ₹2,368 by SUV and ₹2,960 by Crysta for the 148 km round trip, before toll and parking." },
    { question: "How long does it take from Mehsana to Ahmedabad airport?", answer: "Around an hour and a half at night and two hours by day. Leave with an extra half hour in the evening rush." },
    { question: "How do I book a cab in Mehsana?", answer: "Send your route, date, time, passengers and bags to +91-9792-000-555 by call or WhatsApp. A 15% advance confirms the car after you approve the fare." },
    { question: "Is taxi service in Mehsana available at night?", answer: "Yes, with advance booking. Late airport drops and pickups can be arranged on any day." },
    { question: "How far is Modhera Sun Temple from Mehsana?", answer: "It is 26 km, about 40 minutes by car. A four hour hire is enough for a relaxed visit." },
    { question: "Can I see Modhera and Rani ki Vav on the same day?", answer: "Yes, easily. Start at seven, see Modhera first, reach Patan by half past ten and be back by mid afternoon, or add Siddhpur." },
    { question: "Which day should I avoid for Patan and Vadnagar?", answer: "Wednesday. The Patan city museum and the Vadnagar archaeological museum are both listed as closed then. Rani ki Vav itself is listed as open daily." },
    { question: "Is the Ambaji Gabbar ropeway open?", answer: "It is reported to be closed from 1 January 2027 while a new ropeway is built. Pilgrims can climb the steps, and the main temple in town is not on the hill." },
    { question: "What is the Mehsana to Ambaji taxi fare?", answer: "Distance for 226 km both ways comes to about ₹2,486 by sedan, ₹3,616 by SUV and ₹4,520 by Innova Crysta." },
    { question: "How far is Mount Abu from Mehsana by road?", answer: "About 148 km, or three and a half hours. One long day is possible, but a night in Abu is far more pleasant." },
    { question: "Which car is best for NRI families with many bags?", answer: "For up to four large suitcases, an Innova Crysta with few passengers. For six or more, take a Tempo Traveller or two cars." },
    { question: "Can I hire a taxi in Mehsana for a full day?", answer: "Yes. Choose 4, 8 or 12 hours, each with a kilometre limit. Eight hours suits Modhera with Patan." },
    { question: "Do you provide a Tempo Traveller in Mehsana?", answer: "Yes, on request, from ₹24 per km for groups of about 9 to 16. Book early for full moon days, Navratri and school holidays." },
  ],
}
