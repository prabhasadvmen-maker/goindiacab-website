import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** Fare row: place, one-way km, and the return distance charge for sedan, SUV and Crysta. */
const fare = (place: string, km: number) => [place, `${km} km`, rupees(km * 22), rupees(km * 32), rupees(km * 40)]
/** Every section answers its "If ..." heading with one instruction first. */
const then = (what: string) => p(`**Then:** ${what}`)

const CRYSTA_FAMILY: GuestPhoto = {
  src: "/guest-photos/family-with-white-innova-crysta-in-pine-forest.jpg", width: 1600, height: 1200,
  caption: "Room for the whole family: an Innova Crysta on a holiday trip",
  alt: "Family of four with a white Toyota Innova Crysta tourist taxi among pine trees, the car model offered for a taxi service in Morbi",
}
const ARRIVALS: GuestPhoto = {
  src: "/guest-photos/three-guests-with-rose-bouquet-at-airport-night-pickup.jpg", width: 1200, height: 1600,
  caption: "Guests welcomed with roses after a night landing",
  alt: "Three guests with backpacks and a rose bouquet at an airport pickup area at night, the kind of welcome we offer on an Ahmedabad airport to Morbi taxi",
}
const SNACKS: GuestPhoto = {
  src: "/guest-photos/snack-box-inside-group-van.jpg", width: 1000, height: 1333,
  caption: "Snack box in a group van, handy on a long factory day",
  alt: "Box filled with packets of chips and moong dal beside the driver seat of a group van, a refreshment idea for overseas buyers visiting Morbi",
}
const URBANIA: GuestPhoto = {
  src: "/guest-photos/force-urbania-tourist-van-front-view.jpg", width: 960, height: 1280,
  caption: "Force Urbania, for buyer groups and big families",
  alt: "Front view of a white Force Urbania tourist van, a group vehicle that can be requested for factory visits and family trips from Morbi",
}

export const MORBI: CityPageData = {
  path: "/cab-service-in-morbi",
  name: "Morbi",
  state: "Gujarat",
  metaTitle: "Morbi Taxi Service: Rajkot & Ahmedabad Cab from ₹11/km",
  metaDescription:
    "Morbi taxi service for Rajkot (65 km), Rajkot airport, Ahmedabad and tile factory visits. Sedan ₹11, SUV ₹16, Crysta ₹20 per km. Call 9792-000-555.",
  keywords: [
    "morbi taxi service",
    "taxi service in morbi",
    "cab service in morbi",
    "morbi taxi",
    "taxi in morbi",
    "morbi to rajkot taxi",
    "rajkot to morbi taxi",
    "rajkot to morbi taxi fare",
    "morbi to ahmedabad taxi",
    "ahmedabad to morbi taxi",
    "ahmedabad to morbi cab",
    "ahmedabad to morbi taxi fare",
    "ahmedabad airport to morbi taxi",
    "rajkot airport to morbi taxi",
  ],
  heroHeading: "Morbi Taxi Service: Rajkot, Ahmedabad & Airport Cab",
  h1: "Taxi Service in Morbi for Factory, Rajkot and Airport",
  h1Tagline: "Find the line that starts with your situation, and read only that",
  intro:
    "Nobody comes to Morbi by accident. You have tiles to inspect, a flight to catch, a cousin to visit or a temple vow to keep. So this page is not arranged by us but by you. Each heading begins with \"If\" and describes one situation. Under it you will find what to do, how far it is and what the car costs.",
  quick: {
    q: "What is the Rajkot to Morbi taxi fare?",
    a: "Rajkot and Morbi are about **65 km** apart, a drive of around **an hour and a quarter**. The distance charge for a return trip is about **₹1,430 by sedan** at ₹11 per km, ₹2,080 by SUV and ₹2,600 by Innova Crysta. Toll, parking, waiting and any daily minimum are extra. Call or WhatsApp **+91-9792-000-555** for a fixed quote.",
  },
  hero: CRYSTA_FAMILY,
  photos: { 4: ARRIVALS, 11: URBANIA, 25: SNACKS },
  layout: "route",
  route: {
    badge: "Tile and clock city of Saurashtra – Morbi",
    cover: { src: CRYSTA_FAMILY.src, alt: CRYSTA_FAMILY.alt },
    newFleet: true,
    moreHref: "/cab-service-in-rajkot",
    moreLabel: "Rajkot cab service",
    ctaLabel: "Get My Morbi Fare",
  },
  vehiclesTitle: "If you are choosing a car, start here",
  faqTitle: "If you only have a minute: Morbi taxi answers",
  offers: ["Rajkot to Morbi taxi", "Ahmedabad to Morbi cab", "Rajkot airport to Morbi taxi", "Factory visit car in Morbi", "Local hire in Morbi"],
  related: [
    { label: "Cab service in Surendranagar", href: "/cab-service-in-surendranagar", note: "Chotila, Tarnetar and the Little Rann" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "65 km, city and hospitals" },
    { label: "Cab service in Jamnagar", href: "/cab-service-in-jamnagar", note: "102 km west" },
    { label: "Cab service in Bhuj", href: "/cab-service-in-bhuj", note: "174 km, for Kutch" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "237 km, city and airport" },
  ],
  sections: [
    {
      heading: "If you want the fare first",
      blocks: [
        then("find your place in this table and double-check it with us by message."),
        table(
          ["From Morbi to", "One way", "Sedan", "SUV", "Crysta"],
          [
            fare("Wankaner", 33),
            fare("Rajkot city", 65),
            fare("Rajkot airport, Hirasar", 70),
            fare("Jamnagar", 102),
            fare("Gandhidham", 126),
            fare("Kandla port", 134),
            fare("Bhuj", 174),
            fare("Mundra port", 181),
            fare("Dwarka", 236),
            fare("Ahmedabad city", 237),
            fare("Ahmedabad airport", 248),
            fare("Somnath", 259),
          ],
          "Charge for going and returning at ₹11, ₹16 and ₹20 per km. Toll, parking, driver allowance, night charges and minimum daily running are separate."
        ),
        p("Short trips are the exception. For Wankaner or Tankara, a car booked by the hour normally makes more sense than one booked by distance."),
      ],
    },
    {
      heading: "If you are coming from Rajkot in the morning",
      blocks: [
        then("leave before eight, or after half past nine."),
        p("A **Rajkot to Morbi taxi** spends its slowest minutes getting out of Rajkot. Once Madhapar Chowk is behind you, the road runs north through Tankara and the car settles down. In good conditions, 65 km takes about 75 minutes. Behind a line of tile trucks, it can take two hours."),
        table(
          ["Start in Rajkot", "Reach Morbi around"],
          [
            ["6.30 am", "7.40 am"],
            ["8.30 am", "10.15 am"],
            ["10 am", "11.20 am"],
            ["6 pm", "7.45 pm"],
          ],
          "Planning times for a pickup inside Rajkot city."
        ),
        p("For the **Rajkot to Morbi taxi fare**, ask for two prices: a drop only, and a car that waits and brings you back. If your work takes less than half a day, the second is often the better deal."),
      ],
    },
    {
      heading: "If you live in Morbi and need Rajkot for the day",
      blocks: [
        then("make one list of every stop and book the car for all of them."),
        p("A **Morbi to Rajkot taxi** is seldom about one address. There is the specialist at eleven, the bank, the shop on Yagnik Road, and an aunt who will be hurt if you do not visit. Four separate autos will cost you more temper than money."),
        p("Put the fixed appointment first and the aunt last, since she will feed you. Tell the driver when each parent takes medicine and lunch. He can then suggest where to stop."),
        p("More on moving around that city is on our [Rajkot page](/cab-service-in-rajkot)."),
      ],
    },
    {
      heading: "If your flight lands at Rajkot airport",
      blocks: [
        then("remember that the airport is at Hirasar, not in Rajkot city."),
        p("This matters, because drivers from Morbi do not need to enter Rajkot at all. A **Rajkot airport to Morbi taxi** can come by way of Wankaner, about 70 km, in roughly an hour and a quarter."),
        table(
          ["Your flight", "Leave Morbi"],
          [
            ["8 am", "4.30 am"],
            ["Noon", "8.30 am"],
            ["5 pm", "1.30 pm"],
            ["9 pm", "5.30 pm"],
          ],
          "Allows two hours at the airport and a margin for trucks."
        ),
        p("Timings for this winter changed on 25 October 2026, and more changes are possible. Read the time on your ticket again the night before. Then send us the flight number, and the driver will follow the landing."),
      ],
    },
    {
      heading: "If your flight lands at Ahmedabad instead",
      blocks: [
        then("sleep in the car. You have about four hours."),
        p("An **Ahmedabad airport to Morbi taxi** covers about 248 km. Many overseas buyers and returning families use it, as Ahmedabad has more international flights than Rajkot. The return distance charge is ₹5,456 by sedan, ₹7,936 by SUV and ₹9,920 by Crysta. For a single drop, we send a separate price."),
        p("After a night landing, we suggest one real stop: tea, washroom, ten minutes of walking. Keep a jacket and a charger in the bag that stays inside with you, not in the boot."),
        p("If you land after midnight with small children, think about a hotel in Ahmedabad and a start at seven. The factory will still be there."),
      ],
    },
    {
      heading: "If you are travelling between Ahmedabad and Morbi by road",
      blocks: [
        then("allow four hours, and decide the route by the first stop."),
        p("An **Ahmedabad to Morbi taxi** goes about 237 km. The usual way is by Dhrangadhra and Halvad. Another passes Surendranagar or Chotila and is a little longer, but it suits people who want darshan at Chamunda Mata's hill temple."),
        table(
          ["Ahmedabad to Morbi taxi fare", "Return distance charge", "Good for"],
          [
            ["Sedan", "₹5,214", "1 to 3 people"],
            ["SUV", "₹7,584", "4 or 5 people"],
            ["Innova Crysta", "₹9,480", "5 or 6 people, or guests you want to impress"],
          ],
          "474 km both ways, before toll and parking."
        ),
        p("Going the other way, a **Morbi to Ahmedabad taxi** that starts at five reaches SG Highway by about nine. That is early enough for a visa appointment, a hospital registration or a meeting."),
        p("An **Ahmedabad to Morbi cab** can also be booked for one way. Tell us the date as early as you can. If another guest needs the car from Morbi, your price may improve."),
      ],
    },
    {
      heading: "If you are here to buy tiles",
      blocks: [
        then("see fewer factories, and see them properly."),
        p("Morbi is the heart of India's ceramic trade. In January 2026, the state government put the number of ceramic units in the district at about 1,200, with the lion's share of the country's ceramic exports. You cannot visit them all. Four in a day is plenty."),
        ol(
          "**Before you fly:** ask each supplier for a live location, a gate name and a phone number that is answered.",
          "**On arrival:** confirm that the kiln is running. In spring 2026, trouble with fuel supply closed many units for weeks.",
          "**At the showroom:** photograph the box label with each tile, not only the tile.",
          "**In the car:** write down the price before the next cup of tea erases it.",
          "**At night:** ring the two that you liked and ask your difficult questions."
        ),
        p("Plants lie on several roads: towards Wankaner, Halvad, Rajkot and the coastal highway. Group them by road and you will save two hours."),
      ],
    },
    {
      heading: "If you must be in four factories by evening",
      blocks: [
        then("keep one car for the whole day."),
        table(
          ["Time", "Plan"],
          [
            ["9.00 am", "First plant, while the team is fresh"],
            ["11.15 am", "Second plant, on the same road"],
            ["1.00 pm", "Lunch, and copy your notes"],
            ["2.30 pm", "Third plant, on the next road"],
            ["4.30 pm", "Fourth plant or a display centre"],
            ["6.30 pm", "Hotel, or straight to the airport"],
          ],
          "A sample. Ask the plants which hours suit them."
        ),
        p("Samples are heavier than they look. A box of large tiles can weigh over 25 kg, and three boxes change how a small car behaves. Tell us if you will carry any. Better still, ask the factory to courier them."),
        p("Wear closed shoes. Factory floors have dust, water and forklifts."),
      ],
    },
    {
      heading: "If the container is at Mundra or Kandla",
      blocks: [
        then("start at six, and have your port papers ready the day before."),
        p("Kandla is 134 km from Morbi and Mundra 181 km. Both routes go by Maliya and Samakhiali, over the edge of the Rann and into Kutch. Expect about two and a quarter hours to Kandla and three to Mundra."),
        p("Entry to a port is not something a taxi can arrange. Your clearing agent has to get the pass, sometimes for the car and driver too. Ask for the list of documents, send us the vehicle details needed, and carry originals."),
        p("After dark, the highway is a river of trailers. If the inspection ends late, a night in Gandhidham is cheaper than an accident."),
      ],
    },
    {
      heading: "If you are buying clocks, not tiles",
      blocks: [
        then("allow half a day, and bring your list of models."),
        p("Morbi is also where a very large part of India's wall clocks come from. The trade is older than the vitrified tile boom, and it began with small workshops. Today makers also produce lamps, small appliances and gift items."),
        p("Most units are in or near the town, so a four hour hire may be enough. Check a sample for three things: a silent sweep, a straight second hand, and a battery cover that closes. Then ask who pays when ten clocks in a hundred stop."),
      ],
    },
    {
      heading: "If you have three free hours in the town",
      blocks: [
        then("look up. Morbi's best sights are above shop level."),
        p("The rulers of Morbi admired Europe and brought some of it home. **Mani Mandir**, a carved palace and temple complex, is the finest building. The **Nehru Gate** and the **Green Tower** stand in the market, and the old **Darbargadh** palace is close to the river. The later art deco palace is private."),
        table(
          ["Stop", "Time", "Note"],
          [
            ["Mani Mandir", "45 minutes", "Ask about timings and photos at the gate"],
            ["Nehru Gate and market", "40 minutes", "Go on foot; parking is tight"],
            ["Green Tower", "10 minutes", "A quick photograph"],
            ["Riverside by Darbargadh", "20 minutes", "Best before sunset"],
          ],
          "Timings change, so please confirm locally."
        ),
        p("Older guidebooks still praise the hanging bridge. It collapsed in October 2022 and many families lost someone. Our drivers do not treat the place as a sight, and we ask guests to be gentle when the subject comes up."),
      ],
    },
    {
      heading: "If you are more than seven people",
      blocks: [
        then("ask for one van in place of two cars."),
        p("A buyer delegation, a staff outing or three generations of one family all move better together. A **Tempo Traveller** starts at ₹24 per km and carries about 9 to 16 people. The **Force Urbania**, with its higher roof and quieter cabin, is quoted for each trip."),
        table(
          ["Group", "Suggestion"],
          [
            ["6 with airport bags", "Crysta and a sedan"],
            ["8 or 9 for the day", "Small Tempo Traveller"],
            ["12 on a temple tour", "Tempo Traveller with a carrier"],
            ["Overseas buyers, 8 to 12", "Urbania, booked well ahead"],
          ],
          "Larger vehicles may have to come from another city. Give us several days."
        ),
        p("Choose one leader who has the driver's number. A van with nine leaders leaves at eleven."),
      ],
    },
    {
      heading: "If you made a promise to Hanumanji",
      blocks: [
        then("visit early on any day but Saturday, or accept the crowd with a smile."),
        p("Near Bela, outside the town, stands a **108 foot statue of Hanuman**, unveiled in April 2022 at the Khokhra Hanuman ashram. You can see it long before you arrive. Remove your shoes well before the platform in summer, or better, come at seven, when the stone is still cool."),
        p("By car it is an easy trip of a couple of hours with darshan. On Hanuman Jayanti, police change the traffic flow, so set out with no other plans."),
      ],
    },
    {
      heading: "If it is the last week of Shravan",
      blocks: [
        then("go to Rafaleshwar, but park far and walk."),
        p("The **Rafaleshwar Mahadev** temple lies about 8 km from Morbi, on the Wankaner side. Its fair takes place around the new moon of Shravan, normally in August or early September. People come to pray, to remember their ancestors and, quite openly, to eat."),
        p("On ordinary days, you may have the courtyard almost to yourself. Forty minutes is enough, and it fits neatly on the way to Wankaner or the airport."),
      ],
    },
    {
      heading: "If you follow the Arya Samaj",
      blocks: [
        then("stop at Tankara, 21 km south."),
        p("**Swami Dayanand Saraswati**, founder of the Arya Samaj, was born here in 1824. The story of the boy who watched a mouse run over a Shiva idol on Maha Shivratri, and began to ask questions, belongs to this small town. Each year at Shivratri, followers gather for a commemoration."),
        p("Since Tankara is right on the Rajkot road, a visit adds only about an hour to that journey. Tell us when booking, so that the driver plans the wait."),
      ],
    },
    {
      heading: "If you like palaces with a view",
      blocks: [
        then("drive 33 km to Wankaner."),
        p("**Ranjit Vilas Palace** sits on a hill above the town and mixes Gothic arches, Mughal domes and Rajput balconies as if nobody had told the architect to choose. It belongs to the former royal family. Visits depend on them, so telephone before going."),
        p("Wankaner Junction is also useful in itself. Several long distance trains stop here that do not come to Morbi. We often collect passengers from there; the drive is 40 to 45 minutes."),
      ],
    },
    {
      heading: "If your train stops at Wankaner, not Morbi",
      blocks: [
        then("do not worry. That is normal."),
        p("Morbi is on a branch line, while Wankaner is on the main one. Send your train number and coach to us. The driver watches the running status and waits near the main exit."),
        table(
          ["Station", "Drive to Morbi", "Use it for"],
          [
            ["Wankaner Junction", "33 km", "Trains from Mumbai, Ahmedabad and beyond"],
            ["Rajkot Junction", "65 km", "The widest choice"],
            ["Surendranagar", "113 km", "Trains that miss Rajkot"],
          ],
          "Check your own ticket, as stops differ from train to train."
        ),
      ],
    },
    {
      heading: "If Dwarka or Somnath is on your mind",
      blocks: [
        then("do not attempt both in a single day."),
        p("Dwarka is 236 km from Morbi, by way of Jamnagar. Somnath is 259 km, by way of Rajkot and Junagadh. A loop of three days feels like a pilgrimage. A loop of one day feels like a punishment."),
        ol(
          "**Day one:** Morbi, Jamnagar, Dwarka, evening aarti.",
          "**Day two:** Nageshwar early, then the coast road through Porbandar to Somnath.",
          "**Day three:** morning darshan, Junagadh, Virpur for prasad, home by night."
        ),
        p("The circle is about 750 km, or ₹8,250 for distance by sedan, ₹12,000 by SUV and ₹15,000 by Crysta. Hotels, food, toll and the driver's allowance come on top. See the [Dwarka](/cab-service-in-dwarka) and [Somnath](/cab-service-in-somnath) pages for temple details."),
      ],
    },
    {
      heading: "If you want the white desert",
      blocks: [
        then("give it two days, and look at the moon calendar."),
        p("Morbi is on the correct side of Saurashtra for Kutch. The White Rann near Dhordo is about 256 km away, under four hours without stops. Bhuj, at 174 km, makes a sensible base for the night."),
        p("The salt is generally at its best from December to February. A permit is required, and the full moon nights are the first to sell out. Around those dates, book the hotel before the car, as without a room the car has nowhere to take you. Our [Bhuj guide](/cab-service-in-bhuj) explains the permit."),
      ],
    },
    {
      heading: "If you would rather see wild asses",
      blocks: [
        then("go east, to the Little Rann."),
        p("The Indian wild ass lives on the flat, cracked plain beyond Halvad and Dhrangadhra. Dhrangadhra is 77 km from Morbi, and the camps around Zainabad and Bajana are some 140 km away. Safari jeeps take you in, since taxis are not suitable for the desert surface."),
        p("The sanctuary closes for the monsoon, from about mid June to mid October. In winter, start from Morbi by five, or sleep at a camp. In December and January, flamingos and cranes come as a bonus."),
      ],
    },
    {
      heading: "If a parent has a hospital appointment",
      blocks: [
        then("book the car to wait, and choose a high seat."),
        p("Morbi families go to Rajkot for specialists and to Ahmedabad for major treatment. An SUV is easier for sore knees than a sedan. Take the full file, a bottle of water, a light blanket and a snack that the doctor allows."),
        p("Ask for the first appointment of the day. The return then happens in daylight, and nobody has to sit in a corridor until evening."),
        p("A taxi is not an ambulance. When someone is in danger, dial **108**."),
      ],
    },
    {
      heading: "If you need a car only inside Morbi",
      blocks: [
        then("hire by the hour."),
        table(
          ["Package", "What fits"],
          [
            ["4 hours", "Bank, courts, two shops, one relative"],
            ["8 hours", "Three or four factories"],
            ["12 hours", "Factories, dinner and the airport"],
          ],
          "Each has a kilometre limit. Ask for it, and for the price of extra hours."
        ),
        p("A **taxi in Morbi** can collect you from Ravapar Road, Shanala Road, Sanala, Nani Bazaar, Lalpar, Trajpar, Mahendranagar, Ghuntu or any factory gate that has a name on the map. For the narrow lanes near Nehru Gate, meet the car at the nearest wide road."),
      ],
    },
    {
      heading: "If you are comparing two quotes",
      blocks: [
        then("compare the words, then the numbers."),
        p("A fare with no conditions is only half a fare. Before you accept any **Morbi taxi**, ours included, look for these in writing:"),
        ol(
          "The model of the car, and whether it has a carrier.",
          "Kilometres and hours covered.",
          "Toll, parking and night charges: in or out?",
          "The driver's allowance on overnight trips.",
          "The cost of an extra kilometre and an extra hour.",
          "What you get back if you cancel."
        ),
        p("With the same six answers from both, the cheaper one really is cheaper."),
      ],
    },
    {
      heading: "If you have to travel at night",
      blocks: [
        then("arrange it before dinner, not after."),
        p("Tile trucks prefer the night. They are slow, loaded and sometimes badly lit, and winter fog can sit on the low ground near Maliya. A driver who has slept in the afternoon is worth more than any gadget."),
        p("Check the number plate before you get in. Share your live location with one person. Ask for a break when you want one, even if you feel shy. The police and all emergency services answer at **112**."),
      ],
    },
    {
      heading: "If it is raining",
      blocks: [
        then("add forty minutes and keep the phone charged."),
        p("Morbi has known water at its worst: in August 1979, the Machhu dam failed and the town was flooded. People here take heavy rain seriously, and so do we. If a causeway is under water, our driver will turn round. Please do not ask him to try."),
        table(
          ["Season", "What changes"],
          [
            ["July to September", "Slow roads, green fields, possible diversions"],
            ["October and November", "Festival traffic; many factories close for Diwali"],
            ["December to February", "Clear days, cold mornings, full airport cars"],
            ["March to June", "Fierce afternoons; travel early"],
          ],
          "Ask suppliers for their holiday dates before you book a flight."
        ),
      ],
    },
    {
      heading: "If you are hosting a foreign buyer",
      blocks: [
        then("send the car details to the guest, not only to yourself."),
        p("A visitor who lands at midnight in a new country wants three things: a name, a number plate and a clean car. Give us the guest's phone number and flight. We send the driver's name and vehicle number before arrival, and he waits with a name board."),
        p("Keep bottled water, tissues and an umbrella in the plan. For a full day of factories, ask us about a snack box in the van too; on request, we will tell you what can be arranged. Tell the driver if the guest eats vegetarian food only, or does not. Then let the guest sleep; the presentation can wait until Morbi."),
      ],
    },
    {
      heading: "If your company books every week",
      blocks: [
        then("stop explaining the same route each time."),
        p("Share a standing list: who may book, which plants, which billing name, and how you want receipts. After that, a message such as \"usual Rajkot airport run, Tuesday 4.30\" is enough. We note the timings and kilometres for your accounts team."),
        p("When a driver suits your guests, ask for him by name. We cannot promise it each time, but we do try."),
      ],
    },
    {
      heading: "If you are travelling alone and it feels too expensive",
      blocks: [
        then("take the bus or train for the long part, and a cab for the last part."),
        p("State buses link Morbi with Rajkot through the day. A single traveller with a small bag has no need of a whole car. But if you have a flight, two suitcases or a fixed meeting, add up the auto at each end, the waiting and the risk. The gap gets smaller."),
        p("Another idea: share. Two colleagues on the same flight pay for one car, not two. We are happy to stop at both gates."),
      ],
    },
    {
      heading: "If you are coming home to Morbi for the holidays",
      blocks: [
        then("book the airport car first and the visiting car second."),
        p("Families from Mumbai, Surat, Africa and the Gulf come back with more luggage than people. For four adults with eight suitcases, one SUV will not do, whatever your uncle says. Count the bags at home and tell us the number."),
        table(
          ["Family and luggage", "Better choice"],
          [
            ["2 adults, 1 child, 4 bags", "SUV with the last row folded"],
            ["4 adults, 6 bags", "Crysta with a roof carrier"],
            ["4 adults, 8 bags", "Crysta and a sedan"],
          ],
          "Cardboard boxes count as bags. So does the gift for the neighbour."
        ),
        p("During your stay, keep a car for two or three fixed days, not for the whole month. Put temples and relatives on those days and rest on the others. Children enjoy Wankaner's hill and the wild ass plains more than one more sofa in one more living room."),
      ],
    },
    {
      heading: "If you are ready to book",
      blocks: [
        then("send one message to **+91-9792-000-555** with these six details."),
        ol(
          "Pickup point, with a landmark or factory gate.",
          "Where you are going, and every stop in between.",
          "Date and time.",
          "One way, return or full day.",
          "People, big bags and sample boxes.",
          "Flight or train number."
        ),
        h3("An example you can copy"),
        p("\"Rajkot airport to Lalpar, Monday, flight lands 10.40 am, three people, three suitcases, car needed till 7 pm.\""),
        p("We reply with a car and a written fare. When you are happy with it, a 15% advance holds the booking. The driver's name and number follow before the trip. Never share an OTP or a card PIN with anybody who claims to be a taxi office."),
      ],
    },
    {
      heading: "If your plan changes at the last minute",
      blocks: [
        then("call. Do not only text."),
        p("Kilns stop, flights slip and meetings grow. A phone call reaches a person at once, and most changes are possible if the car has not started. If it has, we will tell you the honest cost of a new route or a longer day before you agree to it."),
        p("And if you did not find your own \"if\" on this page, ring us and say it aloud. Finding a car for an unusual day is what a good **cab service in Morbi** is for."),
      ],
    },
  ],
  faqs: [
    { question: "What is the Morbi to Rajkot taxi fare?", answer: "For 130 km both ways, distance costs about ₹1,430 by sedan, ₹2,080 by SUV and ₹2,600 by Innova Crysta. Toll, parking and waiting are added if they apply." },
    { question: "How much is the Ahmedabad to Morbi taxi fare?", answer: "About ₹5,214 by sedan, ₹7,584 by SUV and ₹9,480 by Crysta for 474 km return. A one-way drop is priced separately." },
    { question: "How far is Rajkot airport from Morbi?", answer: "Around 70 km from the airport at Hirasar, usually an hour and a quarter by way of Wankaner." },
    { question: "How long does an Ahmedabad airport to Morbi taxi take?", answer: "About four hours for 248 km, with one short halt." },
    { question: "Does Morbi have its own airport?", answer: "It has no scheduled passenger flights that we know of. Rajkot International Airport at Hirasar is the practical choice, and Ahmedabad serves most international travellers." },
    { question: "Which taxi service in Morbi is suitable for factory visits?", answer: "Choose an eight hour hire with one car that waits at each plant. A sedan suits two buyers; take an SUV or Crysta if you carry samples." },
    { question: "Can I get a one way cab from Morbi to Ahmedabad?", answer: "Yes. The price depends on the date and on whether the car has a booking for its return." },
    { question: "How do I travel from Wankaner station to Morbi?", answer: "By a pre-booked car it is 33 km, about 40 to 45 minutes. Share the train number so that the driver can follow delays." },
    { question: "Is the hanging bridge in Morbi open?", answer: "It collapsed in October 2022. We found no report that it has reopened, and we do not include it in sightseeing." },
    { question: "What can I see near Morbi in one day?", answer: "Mani Mandir and the old market, the 108 foot Hanuman statue, Rafaleshwar temple and Wankaner fit well into one day by car." },
    { question: "How far are Kandla and Mundra ports from Morbi?", answer: "Kandla is about 134 km and Mundra about 181 km. Entry passes must be arranged by your agent." },
    { question: "Do you provide a Tempo Traveller in Morbi?", answer: "Yes, on advance booking, from ₹24 per km for about 9 to 16 people. A Force Urbania is quoted per trip." },
    { question: "Is a Morbi taxi service available early in the morning?", answer: "Yes. Cars for early flights and trains should be booked the day before, so that the driver can rest." },
    { question: "Do you give a bill for company travel?", answer: "Yes. Tell us the billing name and details at the time of booking, and ask for the trip timings on the bill if you need them." },
  ],
}
