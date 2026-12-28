import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const NOTE = "Worked out as up-and-down distance at the per-km rate. Highway toll, parking, driver allowance and minimum day billing are not in these numbers."
const money = (km: number, rate: number) => `₹${(km * rate).toLocaleString("en-IN")}`
/** Fares for one return distance, laid out car by car. */
const fares = (km: number) =>
  table(
    ["Car", "Return distance", "Distance charge"],
    [
      ["Sedan", `${km} km`, money(km, 11)],
      ["SUV", `${km} km`, money(km, 16)],
      ["Innova Crysta", `${km} km`, money(km, 20)],
    ],
    NOTE
  )

const SHOT: Record<"backpacks" | "bouquet" | "thumbsUp", GuestPhoto> = {
  backpacks: {
    src: "/guest-photos/go-india-cab-guests-with-backpacks-and-suitcases.jpg", width: 960, height: 960,
    caption: "Two travellers at pickup with their bags",
    alt: "Two travellers with rucksacks and black suitcases at pickup, a GoIndiaCab car shaped board between them",
  },
  bouquet: {
    src: "/guest-photos/guests-with-flower-bouquet-beside-toyota-innova-taxi.jpg", width: 960, height: 1280,
    caption: "An Innova gives a family of elders room to sit well",
    alt: "Older travellers in sun hats receiving flowers next to a dark Toyota Innova with a yellow taxi plate",
  },
  thumbsUp: {
    src: "/guest-photos/go-india-cab-guests-thumbs-up-with-sign-and-luggage.jpg", width: 946, height: 946,
    caption: "Thumbs up before the luggage goes in",
    alt: "Guest with a backpack giving a thumbs up beside a companion, a GoIndiaCab board and two tall suitcases",
  },
}

export const PORBANDAR: CityPageData = {
  path: "/cab-service-in-porbandar",
  name: "Porbandar",
  state: "Gujarat",
  metaTitle: "Cabs in Porbandar from ₹11/km: Dwarka, Somnath, Airport",
  metaDescription:
    "Porbandar taxi service with written fares: Dwarka 105 km, Somnath 130 km, airport and Kirti Mandir. Sedan ₹11, SUV ₹16, Crysta ₹20 per km. 9792-000-555.",
  keywords: [
    "porbandar taxi service",
    "taxi service porbandar",
    "porbandar taxi",
    "cab service in porbandar",
    "taxi in porbandar",
    "best taxi service in porbandar",
    "porbandar taxi number",
    "porbandar to dwarka taxi",
    "porbandar to dwarka taxi fare",
    "porbandar to dwarka cab",
    "dwarka to porbandar taxi",
    "porbandar to somnath taxi",
    "porbandar to somnath taxi fare",
    "somnath to porbandar taxi",
    "porbandar airport taxi service",
    "porbandar airport to dwarka taxi",
  ],
  heroHeading: "Porbandar Taxi Service: Dwarka & Somnath Cab",
  h1: "Porbandar Cab Service on the Dwarka–Somnath Road",
  h1Tagline: "One coast, two great temples and Gandhiji's home town",
  intro:
    "Look at a map of Saurashtra and Porbandar sits almost midway along the coast, with Dwarka up the shore and Somnath down it. Most people pass through in an hour. They miss a birthplace that changed the country, a flamingo lake in the middle of town and one of Gujarat's finest beach drives. This page follows the three roads out of Porbandar and tells you what each one costs by cab.",
  quick: {
    q: "What is the Porbandar to Dwarka taxi fare?",
    a: "Porbandar to Dwarka is about 105 km. For a same day return of 210 km, the distance charge is around **₹2,310 by sedan**, **₹3,360 by SUV** and **₹4,200 by Innova Crysta**. Toll, parking and driver allowance are added to that. A one-way drop has its own price. Porbandar taxi number for bookings: **+91-9792-000-555**, by call or WhatsApp.",
  },
  hero: SHOT.backpacks,
  photos: { 9: SHOT.thumbsUp, 22: SHOT.bouquet },
  layout: "route",
  route: {
    badge: "Coastal Gujarat – Porbandar",
    cover: { src: SHOT.backpacks.src, alt: SHOT.backpacks.alt },
    newFleet: true,
    moreHref: "/cab-service-in-dwarka",
    moreLabel: "Dwarka cab service",
    ctaLabel: "Ask for a Porbandar Quote",
  },
  vehiclesTitle: "Cars available for the coast road",
  faqTitle: "People also ask about taxis in Porbandar",
  offers: ["Porbandar to Dwarka taxi", "Porbandar to Somnath taxi", "Porbandar airport pickup", "Kirti Mandir city tour", "Madhavpur beach day trip"],
  related: [
    { label: "Cab service in Dwarka", href: "/cab-service-in-dwarka", note: "where the north road ends" },
    { label: "Cab service in Somnath", href: "/cab-service-in-somnath", note: "where the south road leads" },
    { label: "Cab service in Junagadh", href: "/cab-service-in-junagadh", note: "Girnar, on the inland road" },
    { label: "Cab service in Jamnagar", href: "/cab-service-in-jamnagar", note: "130 km, with an airport" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "180 km, for more flights" },
  ],
  sections: [
    {
      heading: "Three roads leave Porbandar",
      blocks: [
        p("Almost every outstation taxi from here takes one of them."),
        h3("The north road, to Dwarka"),
        p("Sea on the left for long stretches, wind turbines, the hill temple of Harsiddhi and then the flag of Dwarkadhish. About two hours without halts."),
        h3("The south road, to Somnath"),
        p("Madhavpur's beach, coconut palms, Mangrol and Veraval. Two and a half to three hours."),
        h3("The inland road, to Junagadh and Rajkot"),
        p("Past the Barda hills, through Kutiyana, towards Girnar or the airport at Hirasar. The choice for flights, hospitals and lions."),
        p("Know your road and you already know half the answer to the fare. The other half is the car, which comes next."),
      ],
    },
    {
      heading: "Porbandar taxi service: price for each car",
      blocks: [
        p("Our starting rates are the same whichever road you take."),
        ol(
          "**Sedan, ₹11 per km.** A Dzire or Etios. Right for two or three people with ordinary bags.",
          "**SUV, ₹16 per km.** An Ertiga or Carens. Right for a family of four or five who like elbow room.",
          "**Innova Crysta, ₹20 per km.** Smoother over broken coastal patches, and easy for older knees.",
          "**Tempo Traveller, from ₹24 per km.** For nine people or more travelling as one yatra group."
        ),
        p("Rides inside Porbandar are short, so they are billed as a minimum fare or an hourly package. Multiplying ₹11 by three kilometres will not give you a real price, and any operator who quotes it that way is leaving something out."),
      ],
    },
    {
      heading: "North road: Porbandar to Dwarka cab, stop by stop",
      blocks: [
        table(
          ["Km from Porbandar", "Place", "Worth a halt?"],
          [
            ["0", "Porbandar city", "Fill water and finish breakfast"],
            ["about 10", "Kuchhdi wetland", "Yes in winter, for pelicans and flamingos"],
            ["about 40", "Harsiddhi temple, Miyani", "Yes, 40 minutes to an hour"],
            ["about 105", "Dwarka", "Arrive before the midday temple break"],
          ],
          "Rounded distances along the coastal highway."
        ),
        p("The Dwarkadhish temple closes for some hours in the afternoon. So a 6 am departure is much better than a 10 am one: you get darshan first, and then the closed hours can go to Nageshwar, Rukmini Devi temple or Bet Dwarka."),
        fares(210),
        p("Is a day return enough? For the main temple and Nageshwar, yes. With Bet Dwarka added, it becomes a tight day, and the car runs well beyond 210 km. Our [Dwarka page](/cab-service-in-dwarka) helps you decide whether to stay."),
      ],
    },
    {
      heading: "Harsiddhi Mata at Miyani: the halt most cars skip",
      blocks: [
        p("About 40 km up the Dwarka road, near the villages of Miyani and Gandhvi, a hill called Koyla Dungar rises beside a creek. The older shrine of Harsiddhi Mata stands on top, reached by around 300 steps. The present temple is at the foot, and tradition credits it to the merchant Jagdu Shah."),
        p("If you have knees for it, go up for the view over the creek and the sea. If not, the lower temple needs no climbing at all. Tell your driver at booking that you want this halt, because it is a small turn off the main road and drivers on a direct drop will pass it by."),
      ],
    },
    {
      heading: "Dwarka to Porbandar taxi: coming the other way",
      blocks: [
        p("Plenty of travellers finish at Dwarka and want a car down to Porbandar for a train, a flight or a night's rest before Somnath. The road is the same 105 km."),
        p("The Dwarka to Porbandar taxi fare for a single direction is set by where the car begins its day. A vehicle that has just dropped guests at Dwarka may be glad of a return passenger; one that must come up empty costs more. Give us a time window of two or three hours, not a fixed minute, and the chance of a better figure improves."),
        p("Leaving Dwarka after the morning aarti puts you in Porbandar for lunch, with the whole afternoon free for Kirti Mandir and the seafront."),
      ],
    },
    {
      heading: "South road: Porbandar to Somnath taxi, stop by stop",
      blocks: [
        table(
          ["Km from Porbandar", "Place", "Worth a halt?"],
          [
            ["about 60", "Madhavpur Ghed", "Yes, for the beach and Madhavrai temple"],
            ["about 80", "Mangrol", "Tea and a stretch"],
            ["about 125", "Veraval", "Fishing harbour, seen from the car"],
            ["about 130", "Somnath", "Reach by 5 pm for the evening aarti"],
          ],
          "Rounded distances along the coastal highway."
        ),
        p("This is a drive for the afternoon. Leave Porbandar at one, spend forty minutes on Madhavpur beach and arrive at Somnath as the light softens."),
        fares(260),
        p("Bhalka Tirth, where Krishna is believed to have left the world, lies just before the temple town. See it on the way in, and tomorrow's morning is free. Rides after arrival are explained on the [Somnath taxi page](/cab-service-in-somnath)."),
      ],
    },
    {
      heading: "Madhavpur beach and the Krishna Rukmini fair",
      blocks: [
        p("The highway runs so close to the sand at Madhavpur that you can park and be on the beach within a minute. Coconut sellers wait by the roadside. The water is another matter: the shore drops quickly and the pull is strong, so do not swim, however inviting it looks."),
        p("The village holds the old Madhavrai temple and is remembered as the place where Krishna married Rukmini. A five day fair beginning on Ram Navami celebrates that story, with artists from the north eastern states joining those of Gujarat. During the fair, traffic on the coastal highway slows, so add an hour to any Somnath plan."),
        p("A half day trip from Porbandar to Madhavpur and back is about 120 km. That comes to ₹1,320 by sedan or ₹1,920 by SUV in distance charge."),
      ],
    },
    {
      heading: "Somnath to Porbandar taxi, and why halfway matters",
      blocks: [
        p("Going from Somnath to Dwarka in one stretch means about 235 km and five hours or so in the car. Breaking the journey at Porbandar turns a tiring day into two gentle ones."),
        ol(
          "**Afternoon one:** Somnath to Porbandar with a beach halt.",
          "**Evening:** a walk on Chowpatty and dinner by the sea.",
          "**Morning two:** Kirti Mandir as it opens, then the drive north.",
          "**Noon:** Harsiddhi, and Dwarka by the time the temple reopens."
        ),
        p("Book this as one trip with one driver. Two separate one-way cabs usually cost more, and you would have to move your luggage twice."),
      ],
    },
    {
      heading: "Inland road: Junagadh, Gir and Rajkot",
      blocks: [
        table(
          ["Destination", "One way", "Return, sedan", "Return, SUV", "Return, Crysta"],
          [
            ["Junagadh", "110 km", money(220, 11), money(220, 16), money(220, 20)],
            ["Sasan Gir", "140 km", money(280, 11), money(280, 16), money(280, 20)],
            ["Rajkot", "180 km", money(360, 11), money(360, 16), money(360, 20)],
          ],
          NOTE
        ),
        p("**Junagadh** takes about two and a half hours and pairs well with Girnar's ropeway. **Sasan Gir** is close to three hours, which is too far for a dawn safari on the same day; sleep near the forest instead. **Rajkot** is three and a half hours or slightly more, mostly for flights, shopping and specialist doctors."),
        p("Plans for the hill and the lion safari are set out on our [Junagadh taxi page](/cab-service-in-junagadh)."),
      ],
    },
    {
      heading: "Porbandar airport taxi service",
      blocks: [
        p("The airport is only about 7 km from the town centre, so allow twenty minutes. What needs more care is the flight itself. Services to Mumbai and Ahmedabad have started, paused and changed airlines more than once, and in 2026 different booking sites have shown different schedules. Check with the airline directly, and again on the day before."),
        p("If your flight is withdrawn, Jamnagar airport is about 130 km away and Rajkot's Hirasar airport about 220 km. Both can be reached by a cab the same day, provided you call early."),
        h3("Porbandar airport to Dwarka taxi"),
        p("Many who land here never enter the town. They go straight to Dwarka, about 110 km from the terminal. Ask for a direct airport pickup with the drop at your Dwarka hotel, and say whether you want the Harsiddhi stop. Share the flight number, number of people and bags, and the driver will be waiting with your name."),
      ],
    },
    {
      heading: "Railway station pickup and early trains",
      blocks: [
        p("Porbandar is the end of the line, which helps: there is no risk of sleeping past your stop. The station is close to the old town, and most hotels are a short ride away."),
        p("Send the train number and coach. If you are carrying on to Dwarka or Somnath at once, tell us, because a car that is ready for a long run is different from one sent for a ten minute transfer. Trains from here are not frequent, so for a departure keep half an hour in hand even though the town is small."),
      ],
    },
    {
      heading: "Kirti Mandir and Gandhiji's birthplace",
      blocks: [
        p("Mohandas Karamchand Gandhi was born in Porbandar on 2 October 1869. The three storey family house still stands, and a swastika on the floor marks the spot of his birth. Next to it is Kirti Mandir, a memorial 79 feet high, one foot for each year of his life."),
        p("The state tourism office lists the hours as 7.30 am to 7 pm, while some travel sites mention a midday break. Go before eleven and you are safe either way. Set aside an hour, take off your shoes where asked and read the panels without hurry."),
        p("Kasturba's family home is a few steps behind the memorial and is often missed. Cars cannot enter these lanes, so you will walk the last few minutes from the drop point."),
      ],
    },
    {
      heading: "Porbandar in four hours with one cab",
      blocks: [
        table(
          ["Time", "Where", "What to look for"],
          [
            ["8.30", "Kirti Mandir and the birth house", "Family rooms and photographs"],
            ["9.45", "Sudama temple", "A rare shrine to Krishna's poor friend, with a small maze in the yard"],
            ["10.30", "Bird sanctuary", "Flamingos and ducks on a lake inside the town, best from October to March"],
            ["11.15", "Bharat Mandir", "A large relief map of India on the floor"],
            ["12.00", "Chowpatty and Huzoor Palace, from outside", "Sea wall walk and old royal architecture"],
          ],
          "A sample morning. Check opening days before you go."
        ),
        p("A four hour, 40 km package covers this with room to spare. If you prefer the evening, run the list backwards but see Kirti Mandir first, and finish on the seafront at sunset."),
      ],
    },
    {
      heading: "Barda hills and the ruins of Ghumli",
      blocks: [
        p("Behind Porbandar rises a low green range that few tourists know. At its foot, some 40 km from the city, Ghumli was once the capital of the Jethwa rulers. The carved Navlakha temple there, dedicated to the Sun, is in ruins but still striking, and you may have it to yourself."),
        p("The forest department also runs a jungle safari in the Barda sanctuary. Permits, a guide and an authorised jeep are needed, timings are by slot, and it closes for the monsoon. Booking arrangements have been changing, so confirm with the forest office in Porbandar before you ask us for a car."),
        p("There is almost nothing to buy near the ruins. Carry water, snacks and a hat, and leave before dark."),
      ],
    },
    {
      heading: "Dwarka and Somnath from Porbandar: a three day plan",
      blocks: [
        p("If you are already in Porbandar, you can see both temples without crossing your own tracks more than once."),
        table(
          ["Day", "Drive", "Sleep at"],
          [
            ["1", "Porbandar, Harsiddhi, Dwarka: 105 km", "Dwarka"],
            ["2", "Bet Dwarka and Nageshwar, back down the coast to Porbandar: about 180 km", "Porbandar"],
            ["3", "Madhavpur, Somnath, return to Porbandar: 260 km", "Home, or stay in Somnath"],
          ],
          "Distances include local sightseeing where mentioned and are approximate."
        ),
        p("That is roughly 545 km in all: about ₹5,995 in a sedan or ₹8,720 in an SUV for distance. Two driver nights and the tolls come on top. If you are leaving by train from Veraval or Rajkot, end the tour there instead of returning, and ask us to price that version."),
      ],
    },
    {
      heading: "Jamnagar, Ahmedabad and Diu by road",
      blocks: [
        p("Three longer drives come up often enough to mention."),
        ol(
          "**Jamnagar, 130 km:** two and a half to three hours. The usual reasons are a flight or work at the refineries.",
          "**Diu, 210 km:** five hours past Somnath and Kodinar. Stay two nights to make it worthwhile.",
          "**Ahmedabad, 395 km:** seven hours or more with halts. A night train is easier for one person; a car wins for a family with luggage or an international flight."
        ),
        p("On the Ahmedabad run, ask for a rested driver and an early start. Seven hours of highway after a full day of duty is not safe for anyone, and we will not plan it that way."),
      ],
    },
    {
      heading: "What makes the best taxi service in Porbandar?",
      blocks: [
        p("Every operator claims the title. Here is how to test it, including on us."),
        h3("Before you pay"),
        p("You should have a written total that names the car type, the kilometres and hours included, the rate beyond them, and who pays toll and parking. If you hear only a round figure on the phone, ask for it on WhatsApp."),
        h3("Before you sit"),
        p("The number plate should match your message and be yellow with black letters, which marks a commercial taxi. The driver should know the route and the halts you asked for."),
        h3("After you arrive"),
        p("The final bill should match the quote, plus only those extras you agreed to. A good operator can explain each line in a minute."),
      ],
    },
    {
      heading: "Finding a Porbandar taxi number you can rely on",
      blocks: [
        p("Numbers painted on walls and copied between websites are often out of date. Before sending an advance to any number, ask for the company's name, search for its website and check that the same number appears there. Do not share an OTP or scan a code sent by a stranger to receive a refund."),
        p("Ours is **+91-9792-000-555**, shown at the top of every page on this site. The same number takes calls and WhatsApp messages at any hour. Save it before a yatra, since signal can be patchy between villages."),
      ],
    },
    {
      heading: "One-way drop or return car on the coast?",
      blocks: [
        p("The answer changes with your next stop, so here are the four situations we hear most."),
        ol(
          "**You sleep at Dwarka and go on by train from there.** Take a one-way drop.",
          "**You come back to Porbandar the same evening.** Take a return car. Finding a fresh cab in a temple town after the aarti is stressful.",
          "**You sleep one night and return.** Ask for both prices. Keeping the driver overnight adds an allowance and a minimum day charge, but saves you a second booking.",
          "**You continue to Somnath.** Keep the same car. Two one-way fares on this coast rarely beat a single tour price."
        ),
        p("Do not cut the return figure in half to guess a one-way fare. The driver still has the same road to cover on the way back, with or without passengers."),
      ],
    },
    {
      heading: "Port, factory and fisheries visits",
      blocks: [
        p("Porbandar works for its living. There is an all weather port, a large fishing fleet, soda ash and cement industry nearby, and naval and coast guard units. Visitors on business usually need a car for a full day, since sites sit well apart and buses do not match meeting hours."),
        p("Tell us the exact gate, not just the company name, and carry the identity card you used for your entry pass. Photography is restricted around the port and defence areas, so keep phones and cameras away there, even from a moving car."),
        p("For a team, decide who will sign the duty slip at the end of the day. For regular visits, one monthly statement is easier to process than twenty separate bills; ask for that arrangement at the start."),
      ],
    },
    {
      heading: "Medical trips to Rajkot, Jamnagar or Ahmedabad",
      blocks: [
        p("Local hospitals handle most needs, but families sometimes travel for a specialist. Jamnagar is the shortest drive, Rajkot offers a wide choice and Ahmedabad has the largest hospitals."),
        p("Fix the appointment first and count backwards. For a 10 am consultation in Rajkot, leave Porbandar by 5.45. Choose a car that waits, because test reports decide when you can leave, and nobody can tell you that hour in advance. A pillow, a light blanket and an empty bag for sickness make the drive easier for the patient."),
        p("Our cars are ordinary passenger vehicles. For anyone who needs oxygen, monitoring or a stretcher, ask the hospital for an ambulance, or dial 108 in an emergency."),
      ],
    },
    {
      heading: "Sea wind, sun and rain: choosing your month",
      blocks: [
        p("**October to March** is the season for birds, clear skies and long halts. January evenings on the seafront can be surprisingly cold in the wind, so keep a jacket in the cabin."),
        p("**April to mid June** is humid and bright, though the sea breeze keeps Porbandar milder than Rajkot. Travel early and drink more water than you think you need."),
        p("**Mid June to September** brings grey seas and sudden squalls. The coast road is usually open, but water collects in low parts of the Ghed area around Madhavpur after heavy rain. When a cyclone warning is issued for Saurashtra, postpone. No darshan is worth that drive."),
      ],
    },
    {
      heading: "Travelling with elders on a coastal yatra",
      blocks: [
        p("Long temple queues tire older people more than the road does. Plan one major temple a day, with a proper rest after lunch."),
        ol(
          "Ask the hotel for a ground floor room or a working lift.",
          "Keep a folding stool in the boot for queues.",
          "Request a wheelchair at the temple office on arrival, not in advance by phone.",
          "Carry a printed list of medicines with doses.",
          "Stop every ninety minutes, even if nobody asks."
        ),
        p("An Innova Crysta suits this kind of trip, since its seat height makes getting in and out easier. Mention any wheelchair of your own; it takes the place of one large suitcase."),
      ],
    },
    {
      heading: "Groups, schools and Gandhi study tours",
      blocks: [
        p("Schools and institutions visit Porbandar through the year, with the largest numbers around 2 October and 30 January. A [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) carries nine to sixteen people; bigger groups should plan two vans, not one crowded one."),
        p("The lanes near Kirti Mandir are too narrow for vans. Fix a meeting point on a main road, give each adult a list of children and count heads before every departure. Write to the memorial in advance if you want a guided visit for a large class."),
      ],
    },
    {
      heading: "What to eat before the next stretch",
      blocks: [
        p("Breakfast in the old town is khajli, a crisp local sweet, with hot ganthiya and tea. Khajli also travels well as a gift. For lunch, look for a Kathiawadi thali with bajra rotla and garlic chutney; it is heavy, so do not eat it just before the bends near the hills."),
        p("Between Porbandar and Dwarka, clean toilets are few. The dependable ones are at larger fuel stations and hotels, so ask the driver to plan for them. Gujarat is a dry state, and alcohol must not be carried in the cab."),
      ],
    },
    {
      heading: "Book your cab in Porbandar",
      blocks: [
        p("Decide on your road: north, south or inland. Then send us the date, the pickup place, how many people and how many bags. Add the train or flight number, if there is one, and the halts you do not want to miss."),
        p("We reply with a car and its complete price. Pay the 15% advance if you agree, and the driver's name, mobile number and plate number are sent before pickup. The remaining amount is settled as written in the quote, by cash, UPI or card where offered."),
        p("Need a taxi in Porbandar within a few hours? Please call; do not wait for a reply to a form. If no suitable car is free, we will tell you at once, so you can make another plan."),
      ],
    },
  ],
  faqs: [
    { question: "How much is a taxi from Porbandar to Dwarka?", answer: "For a 210 km return, expect a distance charge of about ₹2,310 by sedan, ₹3,360 by SUV and ₹4,200 by Innova Crysta. Toll, parking and driver allowance are extra." },
    { question: "How many hours does Porbandar to Dwarka take by cab?", answer: "About two hours for 105 km, or closer to three if you stop at the Harsiddhi temple." },
    { question: "What is the Porbandar to Somnath taxi fare?", answer: "A 260 km return works out to around ₹2,860 by sedan, ₹4,160 by SUV and ₹5,200 by Innova Crysta before extras. One-way drops are priced separately." },
    { question: "Can I visit Dwarka and Somnath in one day from Porbandar?", answer: "It is not advisable. The two lie in opposite directions, and the drive alone is about 470 km. Give them at least two days." },
    { question: "Is taxi service available at Porbandar airport?", answer: "Yes, with advance booking. The airport is about 7 km from town, and direct cabs to Dwarka or Somnath can be arranged from the terminal." },
    { question: "Is Porbandar worth stopping at between Somnath and Dwarka?", answer: "Yes. It is close to the midpoint of the 235 km coastal drive, and two hours are enough for Kirti Mandir, the Sudama temple and the seafront." },
    { question: "What are the timings of Kirti Mandir?", answer: "Gujarat Tourism lists 7.30 am to 7 pm. Some sources mention a midday break, so a visit before 11 am is safest." },
    { question: "Can we swim at Madhavpur beach?", answer: "It is best not to. The shore falls away quickly and currents are strong. Enjoy the beach from the sand." },
    { question: "When can I see flamingos in Porbandar?", answer: "From about October to March, at the bird sanctuary in town and the wetlands nearby. Numbers change with the rainfall of the year." },
    { question: "How far is Gir from Porbandar?", answer: "Sasan Gir is about 140 km away, close to three hours by car. Stay near the forest the night before a morning safari." },
    { question: "Do you have cabs from Dwarka to Porbandar?", answer: "Yes. One-way and return cabs can be booked from Dwarka to Porbandar city, railway station or airport." },
    { question: "What is the per kilometre rate for a cab in Porbandar?", answer: "It starts at ₹11 for a sedan, ₹16 for an SUV, ₹20 for an Innova Crysta and ₹24 for a Tempo Traveller. City rides are charged as a minimum fare or package." },
    { question: "Which car is suitable for a family yatra from Porbandar?", answer: "An SUV is suitable for four or five people. With elders or six travellers, choose an Innova Crysta." },
    { question: "What is the Go India Cab taxi number for Porbandar?", answer: "Call or WhatsApp +91-9792-000-555 at any hour." },
  ],
}
