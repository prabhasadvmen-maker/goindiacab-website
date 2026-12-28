import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const EXTRA = "Kilometres × rate, nothing else. Toll, parking, driver allowance and minimum billing appear separately in your quote."
const COLS = ["Round trip", "Km used", "Sedan ₹11", "SUV ₹16", "Crysta ₹20"]
/** One fare row: return kilometres multiplied by each per-km rate. */
const row = (place: string, km: number) => [place, `${km}`, ...[11, 16, 20].map((r) => `₹${(km * r).toLocaleString("en-IN")}`)]

const PIC: Record<"flowers" | "sign" | "bags", GuestPhoto> = {
  flowers: {
    src: "/guest-photos/guests-with-flower-bouquet-beside-toyota-innova-taxi.jpg", width: 960, height: 1280,
    caption: "Flowers and smiles before the drive begins",
    alt: "Family group sharing a red and white bouquet with a driver in front of a dark Toyota Innova cab",
  },
  sign: {
    src: "/guest-photos/go-india-cab-guests-thumbs-up-with-sign-and-luggage.jpg", width: 946, height: 946,
    caption: "Large suitcases need boot space, so count them early",
    alt: "Couple with two large suitcases and a GoIndiaCab sign standing in front of a white cab",
  },
  bags: {
    src: "/guest-photos/go-india-cab-guests-with-backpacks-and-suitcases.jpg", width: 960, height: 960,
    caption: "Ready to load up and go",
    alt: "Man and woman with backpacks holding a car shaped GoIndiaCab sign next to a white sedan",
  },
}

export const JUNAGADH: CityPageData = {
  path: "/cab-service-in-junagadh",
  name: "Junagadh",
  state: "Gujarat",
  metaTitle: "Junagadh Taxi Service ₹11/km | Girnar, Gir, Somnath",
  metaDescription:
    "Need a taxi in Junagadh? Sedan ₹11, SUV ₹16, Innova Crysta ₹20 per km. See fares for Sasan Gir, Somnath and Diu, plus Girnar ropeway tips. 9792-000-555.",
  keywords: [
    "cab service in junagadh",
    "junagadh taxi service",
    "junagadh taxi",
    "taxi in junagadh",
    "cabs in junagadh",
    "junagadh to sasan gir taxi",
    "junagadh to sasan gir cab",
    "taxi from junagadh to sasan gir",
    "junagadh to gir forest taxi fare",
    "junagadh to somnath taxi fare",
    "somnath to junagadh taxi fare",
    "junagadh to girnar taxi fare",
    "junagadh to diu taxi",
  ],
  heroHeading: "Cab Service in Junagadh: Sasan Gir & Somnath Taxi",
  h1: "Junagadh Taxi Service for Girnar, Gir and Somnath",
  h1Tagline: "City rides, station pickups and Saurashtra tours",
  intro:
    "One mountain, one fort and one lion forest: that is why most people come to Junagadh, and each asks for a different start time. Girnar rewards those who leave in the dark. Uparkot is kinder after four. A Gir safari runs strictly by the slot on your permit. Below, we match the car, the hour and the fare to the trip you have in mind.",
  quick: {
    q: "How much is a taxi in Junagadh, and what does Sasan Gir cost?",
    a: "Junagadh taxi service is priced from **₹11 a kilometre in a sedan**, **₹16 in an SUV**, **₹20 in an Innova Crysta** and ₹24 upwards in a Tempo Traveller. **Sasan Gir and back is about 110 km**, which works out to ₹1,210, ₹1,760 or ₹2,200 for distance alone. City rides have a minimum charge. Ask for the complete amount on **+91-9792-000-555** (call or WhatsApp).",
  },
  hero: PIC.flowers,
  photos: { 5: PIC.sign, 15: PIC.bags },
  layout: "route",
  route: {
    badge: "Saurashtra cabs – Junagadh",
    cover: { src: PIC.flowers.src, alt: PIC.flowers.alt },
    newFleet: true,
    moreHref: "/cab-service-in-somnath",
    moreLabel: "Somnath cab service",
    ctaLabel: "Check My Junagadh Fare",
  },
  vehiclesTitle: "Pick a car for the hill, the forest or the coast",
  faqTitle: "Junagadh taxi questions, answered briefly",
  offers: ["Girnar Taleti drop and pickup", "Junagadh to Sasan Gir taxi", "Junagadh to Somnath cab", "Keshod airport transfer", "Full day car hire"],
  related: [
    { label: "Cab service in Porbandar", href: "/cab-service-in-porbandar", note: "Kirti Mandir and coast road taxi" },
    { label: "Cab service in Somnath", href: "/cab-service-in-somnath", note: "95 km south, on the sea" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "100 km north, for flights and trains" },
    { label: "Cab service in Dwarka", href: "/cab-service-in-dwarka", note: "210 km, along the west coast" },
    { label: "Cab service in Bhavnagar", href: "/cab-service-in-bhavnagar", note: "for Palitana and Alang" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "315 km, for long distance flights" },
  ],
  sections: [
    {
      heading: "Start here: which Junagadh trip is yours?",
      blocks: [
        p("Find your plan in the first column. The rest of the row tells you what to ask for when you call."),
        table(
          ["Your plan", "Hire to ask for", "Leave at", "Book first"],
          [
            ["Girnar on foot", "Two short drops", "4.00 to 4.30 am", "Nothing, but carry a torch"],
            ["Girnar by ropeway", "Half day car", "6.15 am", "Ropeway ticket"],
            ["Fort, tomb and museum", "4 hours, 40 km", "3.00 pm or 8.30 am", "Nothing"],
            ["Lion safari at Sasan Gir", "Full day car", "By permit slot", "Forest permit"],
            ["Somnath darshan", "Day return", "5.30 am", "Room, if staying"],
            ["Diu holiday", "Two or three day tour", "8.00 am", "Hotel"],
          ],
          "Suggested starts for a car leaving from the city centre."
        ),
      ],
    },
    {
      heading: "Per kilometre price of cabs in Junagadh",
      blocks: [
        table(
          ["Vehicle", "₹ per km", "Real comfort level", "Where it shines"],
          [
            ["Dzire or Etios sedan", "11", "3 adults, 2 bags", "Somnath, Rajkot, station runs"],
            ["Ertiga or Carens SUV", "16", "5 adults, 3 bags", "Families on a Gir day"],
            ["Innova Crysta", "20", "6 adults, 4 bags", "Diu, Dwarka, elderly parents"],
            ["Tempo Traveller", "24 onwards", "9 to 16 people", "Parikrama and school groups"],
          ],
          "Starting rates. The final figure comes in writing."
        ),
        p("Notice the third column. A car sold as a seven seater carries seven only when nobody has luggage. Tell us the number of bags, and we will say so plainly if you need the next size up."),
        p("The per-km price works for journeys out of town. A two kilometre hop is charged at the local minimum, since the driver's time matters more than the fuel."),
      ],
    },
    {
      heading: "Girnar: steps or ropeway?",
      blocks: [
        p("This single choice shapes your whole day, so settle it before booking the car."),
        table(
          ["", "On foot", "By ropeway"],
          [
            ["Goes to", "All the way to Dattatreya", "Ambaji temple only"],
            ["Effort", "About 5,000 steps to Ambaji, close to 10,000 to Dattatreya", "Around ten minutes seated, then steps beyond Ambaji"],
            ["Time to allow", "6 to 9 hours up and down", "2 to 3 hours for Ambaji and back"],
            ["Cost", "Free", "Operator lists ₹699 per adult"],
            ["Can be stopped by", "Heat and rain", "Strong wind, rain or maintenance"],
          ],
          "Ropeway price as listed by the operator in 2026. Confirm it, and the day's hours, before travelling."
        ),
        p("There is a third way that many fit visitors like: climb in the cool of the morning, see the Jain temples near step 4,000, reach Ambaji and ride down. Check that a one-way ticket is on sale that day before relying on it."),
        p("People who take the ropeway up and wish to see Dattatreya should know that several thousand steps still remain, down and then up again. It is not a short stroll from the upper station."),
      ],
    },
    {
      heading: "Junagadh to Girnar taxi fare and drop point",
      blocks: [
        p("Your cab stops at Girnar Taleti in Bhavnath, about 6 km from the railway station. The steps and the ropeway's lower station are both here. No car goes any higher."),
        p("Because the distance is so short, the Junagadh to Girnar taxi fare is a minimum charge or part of a half day package, not a per-km sum. Two arrangements work well:"),
        ol(
          "**Drop now, call later.** Best for climbers, who cannot say when they will be down. You pay for two short rides.",
          "**Car waits.** Best for ropeway visitors, who can go on to Uparkot straight after."
        ),
        p("At four in the morning, autos are hard to find near some hotels. Reserve the first ride the evening before, and save the driver's number offline."),
      ],
    },
    {
      heading: "What to carry up the hill, and what to leave below",
      blocks: [
        h3("Carry"),
        p("Half a litre of water per hour of climbing, a small torch, a cap, some cash, a light layer for the windy top and any regular medicine. A walking stick can be rented at the base."),
        h3("Leave"),
        p("Hard soled shoes, heavy cameras and plastic packets. Monkeys near the temples grab anything that rustles."),
        p("Knees suffer more on the way down. If somebody in the group has had surgery or has a heart condition, ask their doctor before the trip and choose the ropeway, or enjoy Bhavnath, Damodar Kund and the ashrams at the foot of the hill instead."),
      ],
    },
    {
      heading: "Junagadh to Sasan Gir taxi: fare and timing",
      blocks: [
        p("Sasan Gir is some 55 km south, and the drive by way of Mendarda takes an hour and a quarter to an hour and a half. For a 6.30 am slot, leave Junagadh by 4.45."),
        table(COLS, [row("Sasan Gir", 110)], EXTRA),
        p("A taxi from Junagadh to Sasan Gir takes you to the reception centre, not into the forest. Inside, you travel in an authorised open gypsy with a guide. The vehicle, guide and permit are paid for separately, and your cab waits outside."),
        p("Does that make the Gir forest taxi fare higher than the figure above? Usually a little, as waiting is involved. A morning safari followed by lunch and a drive home is normally priced as a full day, so ask how many hours the quote covers."),
      ],
    },
    {
      heading: "Safari permits: read this before choosing a date",
      blocks: [
        ol(
          "**Use the official site.** The Gujarat forest department's Gir portal is the only authorised place for online permits. Many lookalike sites charge more.",
          "**Book early.** The window opens three months ahead, and holidays go first.",
          "**Match your identity card.** Names on the permit are checked at the gate.",
          "**Know the closed season.** The jungle trail shuts from 16 June to 15 October each year.",
          "**Have a second option.** Devaliya safari park is a fenced area with shorter tours. It stays open in the monsoon but closes on Wednesdays."
        ),
        p("We cannot book a permit or promise a lion. What we can do is have you at the gate on time. Send a copy of the permit after booking, so that the pickup is set by your slot."),
        p("There is also a Girnar nature safari near Junagadh itself, sold on the same portal. It pauses during the Parikrama and Mahashivratri."),
      ],
    },
    {
      heading: "Junagadh to Somnath taxi fare",
      blocks: [
        p("The temple by the sea is 95 km away through Keshod and Veraval. Good road most of the way keeps the drive to around two hours."),
        table(COLS, [row("Somnath", 190)], EXTRA),
        p("**Going for the day:** start at half past five, finish the morning darshan, see Bhalka Tirth and Triveni Sangam, eat, and be back by late afternoon."),
        p("**Staying for the night:** leave after lunch, attend the evening aarti and the sound and light show, and return next morning. This costs more for the driver's halt but is far less hurried."),
        p("Phones and bags are deposited outside the temple. More local detail is on the [Somnath cab page](/cab-service-in-somnath)."),
      ],
    },
    {
      heading: "Somnath to Junagadh: booking the return side only",
      blocks: [
        p("Pilgrims who reach Somnath by train at Veraval often want a car just for the northward leg. The Somnath to Junagadh taxi fare for that depends on where the vehicle starts. A car based near Somnath may cost less than one sent down empty from Junagadh, so tell us your flexibility on time."),
        p("You can also turn this leg into a tour. Somnath to Sasan Gir to Junagadh adds only a modest number of kilometres and gives you the forest on the way."),
      ],
    },
    {
      heading: "Junagadh to Diu taxi",
      blocks: [
        p("Count on 175 km and roughly four to four and a half hours. The pleasant way is through Somnath and Kodinar, with the sea appearing now and then on your right."),
        table(COLS, [row("Diu", 350)], EXTRA),
        p("If you have three days, do not drive the same road twice. Go by Somnath and return by Una and Sasan Gir. Give us both halves of the loop, since the total is calculated on the real route and not on a straight return."),
        p("Diu's bars may tempt some visitors, but carrying alcohol into Gujarat is an offence. Police do check cars at the border."),
      ],
    },
    {
      heading: "Three days that cover it all",
      blocks: [
        p("This is the plan we suggest most often to first time visitors, with one car throughout."),
        h3("Day one: the city"),
        p("Arrive by noon. Uparkot at four, Mahabat Maqbara in the evening light, early dinner, early sleep."),
        h3("Day two: the hill, then the coast"),
        p("Girnar by ropeway at opening time. Lunch in town. Drive to Somnath, reaching before the evening aarti."),
        h3("Day three: the forest"),
        p("Leave Somnath after an early breakfast for Sasan Gir, take an afternoon safari and sleep there or return to Junagadh by night."),
        p("Climbing Girnar on foot? Add a day. Few people enjoy a two hour drive on legs that have just come down ten thousand steps."),
      ],
    },
    {
      heading: "Uparkot, Mahabat Maqbara and the old city",
      blocks: [
        p("Junagadh means old fort, and the name is earned. Uparkot has stood in some form for over two thousand years."),
        ol(
          "**Adi Kadi Vav:** a stepwell cut deep into solid rock, with a long straight stair.",
          "**Navghan Kuvo:** an older well reached by a passage that curves around the shaft.",
          "**Buddhist caves:** carved pillars and cool rooms below ground level.",
          "**Neelam and Manek:** two great cannons facing the city.",
          "**Mahabat Maqbara:** outside the fort, with spiral stairs winding round its minarets.",
          "**Ashoka's rock edicts:** a boulder with inscriptions from the third century BCE, on the road to Girnar."
        ),
        p("Published opening hours differ from one source to the next, so treat 9 am to 5 pm as the safe window. The fort needs a good deal of walking even when a car takes you to the gate."),
      ],
    },
    {
      heading: "Travelling with children: zoo, museum and short drives",
      blocks: [
        p("Sakkarbaug, founded in 1863, is among the oldest zoos in the country and is known for breeding Asiatic lions. It is a short ride from the station on the Rajkot road. Two things catch families out: it is shut on Wednesdays, and it takes a break in the middle of the day."),
        p("Willingdon Dam, below the Datar hills, is a green spot for an hour's rest. For a longer outing, choose Devaliya over the open jungle trail when the children are very small, because the tour is shorter."),
        p("Ask for an SUV if you carry a pram. If you need a child seat, bring your own and check the fitting before setting off."),
      ],
    },
    {
      heading: "By air: Keshod or Rajkot?",
      blocks: [
        table(
          ["Airport", "Distance", "Drive", "Good to know"],
          [
            ["Keshod", "about 40 km", "50 minutes", "Few flights, not on every day of the week"],
            ["Rajkot (Hirasar)", "about 140 km", "2.5 to 3 hours", "More choice, but beyond Rajkot city"],
            ["Ahmedabad", "about 320 km", "6 hours or more", "International and most domestic routes"],
          ],
          "Approximate road figures from central Junagadh."
        ),
        p("Keshod looks ideal on the map, yet a cancelled flight there can leave you without another until later in the week. For a fixed event or an onward international ticket, Rajkot is the lower risk. Hirasar is not the old city airport, so check the name on older bookings."),
        p("Whichever you use, message the flight number. For a drop, we plan backwards from the airline's reporting time."),
      ],
    },
    {
      heading: "Junagadh Junction pickup, day or night",
      blocks: [
        p("Several long distance trains stop here at awkward hours on their way to and from Veraval. A driver booked in advance spares you the bargaining at the gate when you are half asleep."),
        p("Share train number, coach and hotel name. If the train is late, the running status tells the driver when to come, and you need not keep calling. Pilgrims who go straight to the hill can change clothes in the waiting room and leave their large bags in the hotel, not in the car, if the cab is only a drop."),
      ],
    },
    {
      heading: "Dwarka, Porbandar and the beach road",
      blocks: [
        p("The two big temples of Saurashtra are often joined, and Junagadh sits conveniently to the east of the line between them."),
        table(COLS, [row("Porbandar", 220), row("Dwarka", 420)], EXTRA),
        p("Dwarka is about 210 km, a drive of four to four and a half hours. Stop at Porbandar for Kirti Mandir, where Gandhiji was born. If you come back by the shore, Madhavpur has a long, clean beach and an old Krishna temple. The sea there is rough, so enjoy it from the sand."),
        p("One night in Dwarka is the minimum we suggest. Temple hours and Bet Dwarka are explained on our [Dwarka taxi page](/cab-service-in-dwarka)."),
      ],
    },
    {
      heading: "Heading north: Virpur, Gondal, Rajkot and Ahmedabad",
      blocks: [
        table(COLS, [row("Virpur", 100), row("Rajkot", 200), row("Ahmedabad", 630)], EXTRA),
        p("**Virpur**, 50 km up the highway, is home to Jalaram Bapa's temple, where meals are served free and no donation is accepted. **Gondal**, 65 km away, has palaces and a collection of royal cars. Both lie on the way to **Rajkot**, about 100 km, so they cost little extra as halts."),
        p("**Ahmedabad** is 315 km, or six hours with one proper break. Night trains cover this route too. A car earns its price when you are three or more, have elders along or must reach the airport directly. See also [cabs in Rajkot](/cab-service-in-rajkot)."),
      ],
    },
    {
      heading: "Parikrama and Mahashivratri: when the city overflows",
      blocks: [
        p("Two events change everything about traffic here."),
        p("The **Lili Parikrama** is a 36 km walk around Girnar through forest, held in the days after Diwali up to Kartik Purnima. The **Bhavnath fair** at Mahashivratri brings naga sadhus and crowds that last for days."),
        ol(
          "Hotels fill weeks ahead, so book the room before the cab.",
          "Cars are stopped well short of Bhavnath, and you walk the remainder.",
          "Return pickups need a landmark far from the crowd, agreed in advance.",
          "Phone networks slow down, so fix a time and do not depend on a call."
        ),
        p("If you want a quiet temple visit, avoid both weeks. If you want to see Junagadh at its most alive, come exactly then, with patience."),
      ],
    },
    {
      heading: "A month by month feel for the weather",
      blocks: [
        table(
          ["Months", "What it is like", "Our advice"],
          [
            ["Nov to Feb", "Cool mornings, clear views", "Best for everything; reserve early"],
            ["Mar to Apr", "Warm days", "Climb before sunrise"],
            ["May to mid Jun", "Very hot, animals gather at water", "Safari yes, noon climb no"],
            ["Mid Jun to Sep", "Green hills, slippery steps", "City and Devaliya; Gir trail closed"],
            ["Oct", "Humid, turning pleasant", "Forest reopens on the 16th"],
          ],
          "General pattern. Check the forecast and official notices for your dates."
        ),
      ],
    },
    {
      heading: "Eat well: mangoes, thali and early tea",
      blocks: [
        p("The Gir Kesar mango, grown around Talala and Junagadh, arrives in the market from about late April and is worth planning a trip around. Buy a box on the last day and keep it in the shade, not in a closed boot."),
        p("In winter, look for ringan no oro with bajra rotla, jaggery and white butter at roadside kitchens on the Sasan road. Before a dawn climb, tea stalls at Taleti open early, but a banana from your bag is more reliable."),
      ],
    },
    {
      heading: "One-way, return or full day? A worked example",
      blocks: [
        p("Suppose four of you wish to visit Somnath. In an SUV, the return distance charge is ₹3,040. Add toll, parking and the driver's allowance to reach the true total."),
        p("Now suppose you will take a night train home from Veraval. A one-way drop makes sense, but it will not be half of ₹3,040, as the driver still has 95 km to cover on the way back. Expect something in between, and ask."),
        p("Or perhaps you want Somnath, Gir and home in a single day. That is only about 200 km, but with long waits, so you need a full day rate with an hours limit. Three plans, three different prices, one car. Tell us the whole plan at the start and you will not be surprised at the end."),
      ],
    },
    {
      heading: "Seven questions to put to any Junagadh cab operator",
      blocks: [
        ol(
          "Is this amount for the whole car or per person?",
          "How many kilometres and hours are inside it?",
          "What is charged beyond that limit?",
          "Who pays toll and parking?",
          "Is there a night charge, and from what hour?",
          "What happens to my advance if the safari or ropeway is cancelled?",
          "When will I receive the driver's number?"
        ),
        p("Ask us the same things. Our answers come on WhatsApp in writing, so you can compare them with other cabs in Junagadh before paying anything."),
      ],
    },
    {
      heading: "Bhavnath with grandparents: a gentle half day",
      blocks: [
        p("Not every visit to Girnar has to end at the top. The valley below the mountain has enough for a slow morning, with a car close by and hardly any climbing."),
        ol(
          "**Damodar Kund:** a sacred tank beside the road, linked with the poet Narsinh Mehta, where families come for rites and a quiet dip.",
          "**Ashoka's boulder:** a five minute stop on the same road, sheltered by a small building.",
          "**Bhavnath Mahadev:** the temple at the heart of the Shivratri fair, calm on other days.",
          "**Narsinh Mehta no Choro:** back in the old city, where the poet is said to have held his gatherings."
        ),
        p("Begin at seven, return by eleven and rest through the heat. Ask the driver to stop on the temple side of the road, so nobody has to cross traffic. If one person wants to see Ambaji, the ropeway can be added while the others sit over tea."),
      ],
    },
    {
      heading: "University, hospital and office trips",
      blocks: [
        p("Junagadh is a study and service town as well as a holiday stop. Its agricultural university, colleges and government offices bring in candidates, parents, researchers and officials from all over Saurashtra."),
        p("**For an exam or interview,** see the venue on a map the previous evening. Several campuses have more than one gate, and the wrong one can cost you fifteen minutes."),
        p("**For a hospital visit,** book by the hour. Doctors run late, and a fixed drop leaves you searching for a ride home with a tired patient. Our drivers can help with bags, but they are not trained attendants. Call 108 when it is an emergency."),
        p("**For office work,** give the company name for the bill at the time of booking. A farm visit or factory tour outside the city should be listed as a stop, even when it is only a few kilometres away."),
      ],
    },
    {
      heading: "Tempo Traveller for groups of nine or more",
      blocks: [
        p("Societies, school batches and extended families often reach Junagadh as one large party. One van costs less to coordinate than three cars, and nobody gets lost between Girnar and Somnath."),
        p("Two cautions, though. The lanes of the old city and the last stretch near Taleti can be too tight for a big vehicle in the busy season, so expect a short walk. And a safari permit does not cover a bus load; each gypsy takes a small number of visitors, which means your group will be split across vehicles or slots."),
        p("Send the exact headcount, including children, before asking for a price. Seat sizes and layouts are shown on our [Tempo Traveller page](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      heading: "Night drives, cattle and lions on the road",
      blocks: [
        p("Around Sasan, wild animals do cross the highway after sunset. Drivers slow down there and do not use the horn or stop for photographs. Please do not ask them to. Following lions by car outside the official safari is illegal."),
        p("Elsewhere, the usual hazards are cattle, sugarcane trolleys and two-wheelers without lights. If you have climbed since four in the morning, you may sleep on the way, but your driver should not have been awake all that time too. Tell us about double duties, and a rested driver or a night halt can be arranged."),
      ],
    },
    {
      heading: "Calling for a cab at short notice",
      blocks: [
        p("Searching for a taxi near you in Junagadh right now? Phone, do not type. Say where you stand: Kalwa Chowk, Zanzarda Road, Moti Baug, Timbawadi, Joshipura, Bhavnath or the station. Then say where you are going and by when."),
        p("On ordinary days, a few hours' notice is often enough for a city or Somnath ride. On weekends, during school holidays and in festival weeks, it may not be. We would sooner say no than keep you waiting for a car that is not coming."),
      ],
    },
    {
      heading: "Reserve your Junagadh cab in five minutes",
      blocks: [
        p("Send one message to **+91-9792-000-555**. You can copy this and fill in the blanks:"),
        p("**Pickup place / date and time / places to visit / number of people / number of bags / return or one way / safari or flight timing, if any.**"),
        p("You receive the car option and the full fare. If you are happy with it, a 15% advance holds the booking, and the driver's name, number and car plate follow before pickup. Pay the rest as mentioned in the quote. The form beside this guide does the same job if you prefer not to chat."),
      ],
    },
  ],
  faqs: [
    { question: "Is there a good cab service in Junagadh for outstation trips?", answer: "Yes. Go India Cab arranges sedans, SUVs, Innova Crystas and Tempo Travellers with a driver from Junagadh to Sasan Gir, Somnath, Diu, Dwarka, Rajkot and Ahmedabad." },
    { question: "What does a Junagadh to Sasan Gir taxi cost?", answer: "About ₹1,210 by sedan, ₹1,760 by SUV or ₹2,200 by Innova Crysta for 110 km of return distance. Waiting, toll and parking are added in the quote." },
    { question: "How long is the drive from Junagadh to Gir forest?", answer: "Around an hour and a quarter to an hour and a half for 55 km." },
    { question: "What is the Junagadh to Somnath taxi fare?", answer: "A return trip of 190 km comes to roughly ₹2,090 by sedan, ₹3,040 by SUV and ₹3,800 by Innova Crysta before extras." },
    { question: "Can I do Somnath and Sasan Gir in one day from Junagadh?", answer: "It is possible, at about 200 km, but the day is long and the safari slot decides the order. An overnight stop is more comfortable." },
    { question: "How many steps are there on Girnar?", answer: "Roughly 5,000 to Ambaji temple and close to 10,000 to the Dattatreya temple." },
    { question: "Does the Girnar ropeway go up to Dattatreya?", answer: "No, it ends at Ambaji. The remaining way to Dattatreya is on steps." },
    { question: "Can a taxi drive up Girnar hill?", answer: "No. Cars stop at Girnar Taleti in Bhavnath, about 6 km from Junagadh station." },
    { question: "On which days is the Gir safari closed?", answer: "The Gir jungle trail is closed from 16 June to 15 October. Devaliya park stays open in that season but closes on Wednesdays." },
    { question: "Which airport is nearest to Junagadh?", answer: "Keshod, about 40 km away. Flights are limited, so many travellers use Rajkot's Hirasar airport, about 140 km away." },
    { question: "How far is Diu from Junagadh by road?", answer: "About 175 km, or four to four and a half hours by car through Somnath and Kodinar." },
    { question: "How many days are enough for Junagadh?", answer: "Two days cover the fort, the city and Girnar by ropeway. Take three with Gir or Somnath, and four if you climb the hill on foot." },
    { question: "Which car should six people book?", answer: "An Innova Crysta if you have luggage. An Ertiga is enough for a day trip with small bags." },
    { question: "How do I contact Go India Cab in Junagadh?", answer: "Call or WhatsApp +91-9792-000-555 with your pickup place, date and plan." },
  ],
}
