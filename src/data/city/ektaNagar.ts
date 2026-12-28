import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** Fare row: place, one-way km, and the return distance charge for sedan, SUV and Crysta. */
const fare = (place: string, km: number) => [place, `${km} km`, rupees(km * 22), rupees(km * 32), rupees(km * 40)]
/** Every section is a ticket: a stub on top, the small print at the bottom. */
const stub = (from: string, to: string, detail: string) => p(`**${from} → ${to}** | ${detail}`)
const print = (text: string) => p(`**Small print:** ${text}`)

const BIG_FAMILY: GuestPhoto = {
  src: "/guest-photos/large-family-seniors-pink-bouquet-under-tree.jpg", width: 1600, height: 899,
  caption: "Three generations, one bouquet and a lot of luggage",
  alt: "Large family with senior members receiving a pink bouquet under a tree beside their cars, the kind of group that books a Statue of Unity cab",
}
const AIRPORT_CHILD: GuestPhoto = {
  src: "/guest-photos/child-with-white-flowers-family-airport-welcome.jpg", width: 1200, height: 1600,
  caption: "The youngest traveller holds the flowers at the airport",
  alt: "Child holding white flowers with family and driver inside an airport terminal, a welcome like the one for a Vadodara airport to Statue of Unity taxi",
}
const OVERSEAS: GuestPhoto = {
  src: "/guest-photos/overseas-couple-red-bouquet-international-arrivals.jpg", width: 1086, height: 1448,
  caption: "Overseas guests met at international arrivals",
  alt: "Overseas couple with a red bouquet and a luggage trolley at international arrivals, met by two staff before a long airport taxi ride",
}
const SNACKS: GuestPhoto = {
  src: "/guest-photos/family-with-suitcase-snack-basket-from-driver.jpg", width: 1200, height: 1600,
  caption: "A snack basket for the family before the road",
  alt: "Family of four with a black suitcase receiving a red snack basket from their driver before an outstation cab journey",
}
const INNOVA_GUESTS: GuestPhoto = {
  src: "/guest-photos/guests-with-flower-bouquet-beside-toyota-innova-taxi.jpg", width: 960, height: 1280,
  caption: "Four guests, sun hats on, beside their Toyota Innova",
  alt: "Driver in white giving a bouquet to four guests in sun hats beside a dark Toyota Innova, a comfortable car for elders visiting the Statue of Unity",
}
const CRYSTA_DRIVER: GuestPhoto = {
  src: "/guest-photos/guest-and-driver-in-blue-uniform-with-bouquet.jpg", width: 1200, height: 1600,
  caption: "A driver in uniform and an Innova Crysta behind him",
  alt: "Guest and driver in a blue uniform holding a bouquet in front of a silver Innova Crysta, one of the cars for an Ekta Nagar taxi",
}
const GARLANDS: GuestPhoto = {
  src: "/guest-photos/family-garlands-varanasi-airport-toyota-cars.jpg", width: 1600, height: 721,
  caption: "One group, several cars: a garland welcome at Varanasi airport",
  alt: "Family in marigold garlands between white Toyota cars at Varanasi airport, showing how a group can travel in more than one car",
}
const HOTEL: GuestPhoto = {
  src: "/guest-photos/three-guests-driver-blue-uniform-hotel-bouquet.jpg", width: 1200, height: 1600,
  caption: "Three guests and their driver at a hotel porch",
  alt: "Three guests and a driver in blue uniform with a yellow bouquet at a hotel porch, ready for a morning pickup",
}

export const EKTA_NAGAR: CityPageData = {
  path: "/cab-service-in-ekta-nagar",
  name: "Ekta Nagar",
  state: "Gujarat",
  metaTitle: "Ekta Nagar Taxi: Vadodara to Statue of Unity Cab, ₹11/km",
  metaDescription:
    "Taxi service in Ekta Nagar (Kevadia). Vadodara, Ahmedabad and Surat to Statue of Unity taxi fare: sedan ₹11, SUV ₹16, Crysta ₹20 per km. Call 9792-000-555.",
  keywords: [
    "vadodara to statue of unity taxi fare",
    "ahmedabad to statue of unity taxi fare",
    "vadodara to statue of unity cab",
    "surat to statue of unity taxi fare",
    "ahmedabad airport to statue of unity taxi fare",
    "ahmedabad to statue of unity cab price",
    "baroda to statue of unity taxi",
    "vadodara railway station to statue of unity taxi fare",
    "taxi fare from vadodara airport to statue of unity",
    "kevadia to vadodara cab",
    "kevadia taxi service",
    "taxi service in kevadia",
    "taxi service in ekta nagar",
    "statue of unity cab booking",
  ],
  heroHeading: "Statue of Unity Taxi: Vadodara & Ahmedabad to Ekta Nagar",
  h1: "Ekta Nagar Cab Service for the Statue of Unity",
  h1Tagline: "A book of travel tickets for Kevadia, small print included",
  intro:
    "A trip to the world's tallest statue is really a bundle of tickets: one for the road, one for the gate, one for the lift, perhaps one for the zoo. We have laid them out here like a ticket book. Every part has a stub with the route, the distance or the time, and ends with the small print that people usually discover too late. Ekta Nagar is the new name of Kevadia, so both names mean the same place.",
  quick: {
    q: "What is the Vadodara to Statue of Unity taxi fare?",
    a: "The distance is about **90 km** each way, or close to **two hours**. For the return trip the distance charge is about **₹1,980 by sedan**, ₹2,880 by SUV and ₹3,600 by Innova Crysta. From Ahmedabad, about 200 km away, it is ₹4,400, ₹6,400 and ₹8,000. Toll, parking, driver allowance and any daily minimum are added in your written quote. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: BIG_FAMILY,
  photos: { 2: AIRPORT_CHILD, 4: OVERSEAS, 6: SNACKS, 12: INNOVA_GUESTS, 19: CRYSTA_DRIVER, 20: GARLANDS, 21: HOTEL },
  layout: "route",
  route: {
    badge: "Ekta Nagar (Kevadia), Narmada district",
    cover: { src: BIG_FAMILY.src, alt: BIG_FAMILY.alt },
    newFleet: true,
    moreHref: "/cab-service-in-vadodara",
    moreLabel: "Vadodara cab service",
    ctaLabel: "Get a Statue of Unity Fare",
  },
  vehiclesTitle: "Choose your class of travel to Ekta Nagar",
  faqTitle: "Statue of Unity taxi: questions at the ticket window",
  offers: ["Vadodara to Statue of Unity taxi", "Ahmedabad to Statue of Unity cab", "Surat to Statue of Unity taxi", "Kevadia to Vadodara cab", "Airport and railway station transfer", "Local hire around Ekta Nagar"],
  related: [
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "90 km, the nearest big city" },
    { label: "Cab service in Bharuch", href: "/cab-service-in-bharuch", note: "95 km, by way of Rajpipla" },
    { label: "Cab service in Surat", href: "/cab-service-in-surat", note: "155 km south" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "200 km, city and airport" },
    { label: "Cab service in Anand", href: "/cab-service-in-anand", note: "135 km, for Karamsad" },
    { label: "Cab service in Nadiad", href: "/cab-service-in-nadiad", note: "148 km, Sardar Patel's birthplace" },
  ],
  sections: [
    {
      heading: "The fare board: Statue of Unity taxi fares from every side",
      blocks: [
        stub("Anywhere in Gujarat", "Ekta Nagar", "return trip, distance charge only"),
        table(
          ["Between Ekta Nagar and", "One way", "Sedan", "SUV", "Crysta"],
          [
            fare("Rajpipla", 25),
            fare("Poicha", 43),
            fare("Vadodara city", 90),
            fare("Pavagadh and Champaner", 92),
            fare("Vadodara airport", 93),
            fare("Bharuch or Ankleshwar", 95),
            fare("Anand", 135),
            fare("Nadiad", 148),
            fare("Surat", 155),
            fare("Navsari", 177),
            fare("Ahmedabad city", 200),
            fare("Ahmedabad airport", 207),
            fare("Gandhinagar", 220),
            fare("Vapi", 250),
            fare("Mumbai", 410),
          ],
          "Return kilometres at ₹11, ₹16 and ₹20 per km."
        ),
        print("short rows such as Rajpipla and Poicha will cost more than the figure shown, since a local minimum applies. Even Vadodara and back can fall under a daily minimum when the car stays with you until night. Ask us for the final amount, not only the rate."),
      ],
    },
    {
      heading: "Vadodara to Statue of Unity taxi: the two hour ticket",
      blocks: [
        stub("Vadodara", "Ekta Nagar", "90 km, about 2 hours, best before 7 am"),
        p("This is the ticket most people buy. The road leaves the city towards Dabhoi and runs through cotton and banana country until the hills begin to show. A sedan is enough for a couple or a family of four with day bags. Many visitors still search for a **Baroda to Statue of Unity taxi**. It is the same city, the same road and the same price."),
        table(
          ["Kind of trip", "What you pay for"],
          [
            ["Drop only", "One way, with the empty return partly covered"],
            ["Same day return", "About 180 km, waiting time and possibly a daily minimum"],
            ["Return next day", "Kilometres, daily minimum and the driver's night"],
          ],
          "Which is cheapest depends on your hours, so give us the return time as well."
        ),
        p("If you want to stop at the old gates of Dabhoi, add forty minutes. The carved Hira Bhagol deserves a look, and the tea outside is good."),
        print("a **Vadodara to Statue of Unity cab** booked for \"a few hours\" nearly always becomes ten. Book the full day from the beginning."),
      ],
    },
    {
      heading: "Vadodara airport and railway station to the statue",
      blocks: [
        stub("Vadodara airport or station", "Ekta Nagar", "about 90 km, 2 hours"),
        p("The **taxi fare from Vadodara airport to Statue of Unity** is practically that of the city, since the two pickup points are only a few kilometres apart. The same is true of the **Vadodara railway station to Statue of Unity taxi fare**: about ₹1,980 by sedan for the return distance."),
        p("At the airport, the driver waits outside arrivals and sends a message with the car number. At the station, tell us the train number and coach, because the building has exits on two sides and the wrong one means a long walk with bags."),
        p("Arriving in the morning? Go straight to Ekta Nagar and leave the luggage in the car. Arriving after four in the afternoon? Sleep in Vadodara or near the statue, and start fresh."),
        print("a late flight costs you a gallery slot, not only an hour. Leave at least four hours between landing and the time printed on your entry."),
      ],
    },
    {
      heading: "Ahmedabad to Statue of Unity taxi: the long day ticket",
      blocks: [
        stub("Ahmedabad", "Ekta Nagar", "200 km, 3½ to 4 hours, start by 5.30 am"),
        p("The **Ahmedabad to Statue of Unity taxi fare** for the return distance is about ₹4,400 by sedan, ₹6,400 by SUV and ₹8,000 by Innova Crysta. The expressway takes you quickly to Vadodara, and the remaining stretch is slower."),
        table(
          ["Plan", "Hours in the car", "Hours at the site", "Our opinion"],
          [
            ["One day", "7½ to 8", "6 to 7", "Fine for adults, hard on small children"],
            ["Two days, one night", "4 each day", "As many as you like", "The better buy"],
          ],
          "Usual driving time without long halts."
        ),
        p("When you compare an **Ahmedabad to Statue of Unity cab price** between companies, put three questions to each: is the expressway toll included, what is the daily minimum, and until what hour does the driver work? Two quotes that look ₹800 apart often turn out to be equal."),
        print("after a day of sixteen hours no driver should be on a dark highway. If you want to watch the evening show, take a room, or accept that the car will reach Ahmedabad after midnight and plan a rested driver with us beforehand."),
      ],
    },
    {
      heading: "Ahmedabad airport to Statue of Unity: the ticket for visitors from abroad",
      blocks: [
        stub("Ahmedabad airport", "Ekta Nagar", "about 207 km, 4 hours"),
        p("Most overseas guests land in Ahmedabad, where the choice of international flights is far wider. The **Ahmedabad airport to Statue of Unity taxi fare** is about ₹4,554 by sedan, ₹6,624 by SUV and ₹8,280 by Crysta for the distance both ways. For a drop only, ask for a one-way price."),
        p("After a night flight, four more hours of road is a lot. A gentle plan is breakfast in Ahmedabad, a halt in Vadodara for lunch and a walk around Laxmi Vilas Palace, then Ekta Nagar by evening. The statue is then your first appointment of the next morning."),
        p("Carry the passport used for your booking, a little cash in rupees and a charged phone. A travel adapter and a local SIM are easier to buy in the city than near the dam."),
        print("tell us your terminal and flight number, not only \"morning flight\". We watch the arrival time and move the pickup when the aircraft is late."),
      ],
    },
    {
      heading: "Surat to Statue of Unity taxi: the southern ticket",
      blocks: [
        stub("Surat", "Ekta Nagar", "155 km, about 3 to 3½ hours"),
        p("For the return distance, the **Surat to Statue of Unity taxi fare** comes to about ₹3,410 by sedan, ₹4,960 by SUV and ₹6,200 by Crysta. The road goes up the highway towards Ankleshwar and then turns inland through Rajpipla, so you arrive from the green side."),
        p("A **Surat to Statue of Unity cab** that leaves at five in the morning can be back for a late dinner. Families from Navsari, Valsad and Vapi use the same road, but for them a night is wiser."),
        print("the highway around Bharuch and Ankleshwar is full of trucks. One slow bridge can eat half an hour. Do not choose the first gallery slot of the day when coming from the south."),
      ],
    },
    {
      heading: "Kevadia to Vadodara cab: the ticket home",
      blocks: [
        stub("Ekta Nagar", "Vadodara, Ahmedabad or Surat", "one way, any hour by arrangement"),
        p("Many visitors come by train and wish to leave by road, with a **Kevadia to Vadodara cab** for an evening flight or a hotel in the city. This is easy when booked a day earlier and difficult at the exit gate at seven in the evening, when several thousand people have the same idea."),
        p("Give us the name of your hotel or tent camp, the time and the number of suitcases. For a flight from Vadodara, leave Ekta Nagar four hours before departure. For Ahmedabad airport, leave seven hours before a domestic flight and eight before an international one."),
        print("cars based in Ekta Nagar are few. Most come from Vadodara, and that is why a sudden one-way request can cost nearly as much as a return."),
      ],
    },
    {
      heading: "The gate ticket: entry, viewing gallery and Mondays",
      blocks: [
        stub("Entrance", "Viewing gallery, about 153 m up", "timed slot, closed on Mondays"),
        p("The statue of Sardar Vallabhbhai Patel is 182 metres tall and stands on the Narmada, facing the Sardar Sarovar Dam. It was opened on 31 October 2018 and designed by the sculptor Ram V. Sutar. Inside there is a museum, and a lift goes up to a gallery at the level of the chest."),
        table(
          ["Ticket", "What it gives you", "Price seen in 2026 guides"],
          [
            ["Basic entry", "Grounds, museum and the walk to the feet", "About ₹150 per adult"],
            ["Viewing gallery", "The above and the lift", "About ₹380 per adult"],
            ["Express", "A shorter queue", "Higher; see the official site"],
          ],
          "Prices change and websites disagree. Trust only the official portal, soutickets.in."
        ),
        p("We do not sell these tickets, and our fare does not include them. Buy them yourself, then send us the slot, and we work backwards to the pickup time."),
        print("the gallery slot is fixed, and in holiday weeks it can sell out days ahead. The complex is normally shut on Mondays, apart from special openings. Check the date before you pay for a train, a room or a car."),
      ],
    },
    {
      heading: "The parking ticket: where your cab stops and the bus begins",
      blocks: [
        stub("Parking area", "Statue, gardens and dam", "shuttle bus, then your own feet"),
        p("Your car will not drive you to Sardar Patel's feet. Private vehicles are normally left in the marked parking area, and visitors go on by the site's buses. The authorities have been moving the area towards electric transport for years, so rules about which vehicle goes where can change."),
        ol(
          "Save the driver's number and take a photo of the parking row.",
          "Carry water, a cap, medicine and your tickets with you. Leave suitcases locked in the car.",
          "Fix a meeting point and a rough time before you get on the bus.",
          "Ring the driver when you join the queue for the return bus, not after you get down."
        ),
        print("the mobile network can be slow when the place is crowded. Agree on a time as a second plan. Parking fees are paid separately, unless your quote says otherwise."),
      ],
    },
    {
      heading: "The one day ticket: a timetable that works",
      blocks: [
        stub("Vadodara hotel", "Statue and back", "one day, 13 to 14 hours"),
        table(
          ["Time", "What to do"],
          [
            ["6.30 am", "Leave Vadodara with breakfast packed"],
            ["8.45 am", "Park, take the bus, pass security"],
            ["9.30 am", "Museum first, then the gallery"],
            ["12.00 noon", "Dam viewpoint"],
            ["1.00 pm", "Lunch and a long sit"],
            ["2.30 pm", "Jungle safari or gardens, not both"],
            ["5.30 pm", "Tea and a walk by the river"],
            ["After dark", "Light show, if it is running"],
            ["10.30 pm", "Back in Vadodara"],
          ],
          "An example only. Follow the time on your own tickets."
        ),
        p("There are far more attractions than one day can hold. Choose three. People who choose seven remember mostly the queues."),
        print("the midday sun on stone is severe from March to June. In those months, do the outdoor part before eleven and after four."),
      ],
    },
    {
      heading: "The evening ticket: light show and Narmada aarti",
      blocks: [
        stub("River bank", "Seats facing the statue", "after sunset, not on Mondays"),
        p("When night falls, a sound and laser show about Sardar Patel's life is projected on the statue. It lasts roughly half an hour, and the starting time moves with the season. An aarti of the river is also held at the ghat near Gora, by the Shoolpaneshwar temple."),
        p("Both take place in the evening, and moving from one to the other takes time. With one night, see one of them. With two nights, take them separately and enjoy both."),
        p("For guests with a full day hire, the driver waits. For those staying in Ekta Nagar, a short evening booking is possible if you ask before noon."),
        print("rain, wind and official visits can cancel an evening programme without much notice. Ask at the ticket counter in the afternoon, before you arrange dinner around it."),
      ],
    },
    {
      heading: "The child ticket: jungle safari and gardens",
      blocks: [
        stub("Parking", "Zoo, gardens and play areas", "half a day, with snacks"),
        p("Children respect a big statue for about twenty minutes. After that they want animals. The Sardar Patel Zoological Park, usually called the jungle safari, has large enclosures and walk-in bird houses, and there is a nutrition theme park with a small train made for young visitors."),
        table(
          ["Age", "Good choice", "Leave out"],
          [
            ["Under 4", "Bird houses and a shaded garden", "The long gallery queue"],
            ["5 to 10", "Safari and the children's park", "A detailed museum tour"],
            ["11 and above", "Gallery, dam, maze garden", "Very little"],
          ],
          "Each attraction has its own ticket and its own hours."
        ),
        p("Tell us the ages while booking. We plan a halt every ninety minutes, and you can keep a change of clothes within reach."),
        print("carry the child's age proof. Reduced prices usually depend on age, and the person at the counter has heard every story."),
      ],
    },
    {
      heading: "The senior ticket: seeing it all with less walking",
      blocks: [
        stub("Hotel door", "Lift, bench, lift, car", "a slow morning, at most three stops"),
        p("Elders often wish to make this trip more than anyone else, since many of them grew up hearing Sardar Patel's name at home. The site has lifts, escalators and moving walkways, but it is very large. Between the bus stop and the statue there is still some distance to cover."),
        ol(
          "Pick a weekday from Tuesday to Friday.",
          "Ask at the entrance about wheelchairs, and carry an identity card.",
          "Do the gallery first, while energy and air are fresh.",
          "Have lunch early, then rest in the car or hotel until four."
        ),
        p("An Innova is worth the extra money here. The seat is at hip height, so nobody has to climb up or drop down, and a folding wheelchair fits in the back when the last row is down."),
        print("after a recent operation, or with a heart condition, ask the doctor about the heat, not only about the journey."),
      ],
    },
    {
      heading: "The monsoon ticket: dam, hills and waterfalls",
      blocks: [
        stub("Ekta Nagar", "Dam viewpoint and Zarwani", "July to September"),
        p("In the rains, the Satpura and Vindhya hills around the river turn a deep green, and low clouds drift past the statue. If the reservoir is full, the gates of the Sardar Sarovar Dam may be opened, normally in August or September. It is the greatest sight of the year here, and it cannot be booked."),
        p("**Zarwani waterfall** lies about 10 km from the statue, inside the forest. It is lively after good rain and almost dry by spring. The last part of the road is narrow, so the driver decides how far the car can go."),
        print("do not enter the river or the pool below a fall. The water rises quickly when it rains upstream, and local officers close the area for good reason."),
      ],
    },
    {
      heading: "The pilgrim ticket: Garudeshwar, Poicha and Chandod",
      blocks: [
        stub("Ekta Nagar", "Three temples on the Narmada", "about 6 to 7 hours"),
        table(
          ["Stop", "From Ekta Nagar", "Known for"],
          [
            ["Garudeshwar", "6 km", "Datta temple and the samadhi of Vasudevanand Saraswati"],
            ["Poicha", "43 km", "Nilkanthdham, a wide Swaminarayan temple campus"],
            ["Chandod and Karnali", "46 km", "River confluence and Kuber Bhandari temple"],
          ],
          "Road distances. Ask each temple for its darshan hours."
        ),
        p("All three lie more or less on the way to Vadodara, so they fit nicely into the journey home. Poicha is loveliest around sunset, when the lamps come on. Chandod is better in the morning, when the boats go out to the meeting of the rivers."),
        print("on new moon days, Kuber Bhandari draws very large crowds. Either go for that very reason, or choose another date."),
      ],
    },
    {
      heading: "The royal ticket: Rajpipla and its palaces",
      blocks: [
        stub("Ekta Nagar", "Rajpipla", "25 km, about 40 minutes"),
        p("The former princely town of Rajpipla has several old mansions, among them Rajvant Palace, part of which has been run as a hotel. The rulers were fond of polo and racing, and one of their horses won the English Derby in 1934. The market is pleasant, the hills are close, and rooms can be easier to find than beside the statue."),
        p("Staying here suits people coming from Surat or Bharuch. You break the journey in the evening and reach the gate in forty minutes next morning."),
        print("a palace may close its rooms to visitors for a film shoot or a family event. Telephone first, and treat it as a home rather than a museum."),
      ],
    },
    {
      heading: "The walker's ticket: Narmada Parikrama in April 2027",
      blocks: [
        stub("Rampura", "Tilakwada and back", "reported for 7 April to 6 May 2027"),
        p("In the month of Chaitra, pilgrims walk around the stretch of the Narmada that flows north, near Rampura and Tilakwada. The Uttarvahini Parikrama is short compared with the full circuit of the river, yet hundreds of thousands take part. According to news reports of December 2026, the district has set the next one for 7 April to 6 May 2027."),
        p("A car brings you to the starting side before dawn and waits, or returns at an agreed hour. Most people walk at night or very early, because the afternoons are hot."),
        print("roads near the ghats are often made one way during that month. Your car may have to stop some distance off. Carry a torch, water and light slippers, and check the dates with the district office nearer the time."),
      ],
    },
    {
      heading: "The combination ticket: two or three days with one car",
      blocks: [
        stub("Vadodara", "Ekta Nagar and one more place", "2 to 3 days"),
        table(
          ["Days", "Route", "Good for"],
          [
            ["2", "Vadodara, statue, night, Poicha, Vadodara", "Families"],
            ["2", "Statue, night, Pavagadh and Champaner, Ahmedabad", "History and temples"],
            ["2", "Nadiad, Karamsad, statue, night, home", "The life of Sardar Patel"],
            ["3", "Surat, statue, night, Vadodara, night, Surat", "A long weekend"],
            ["3", "Ahmedabad, Vadodara, statue, Ahmedabad", "First visit to Gujarat"],
          ],
          "Each night adds the driver's allowance and a daily minimum."
        ),
        p("The third row is our favourite. Sardar Patel was born in Nadiad and grew up in Karamsad, beside Anand. When you have stood in that simple house, the size of the statue feels different."),
        print("one car for the whole circuit normally costs less than three separate taxis, and your luggage moves only twice."),
      ],
    },
    {
      heading: "Local hire: a car that stays with you in Ekta Nagar",
      blocks: [
        stub("Your hotel", "Wherever the day goes", "4, 8 or 12 hours"),
        p("Guests who arrive by train can use our **taxi service in Ekta Nagar** for the day. The buses inside the complex are handy for the main sights. A car is useful for everything beyond them: Garudeshwar, Zarwani, Rajpipla, the ghat at Gora and dinner away from the crowd."),
        p("Half a day is right for two nearby places. Eight hours cover Poicha and Garudeshwar with lunch. Twelve hours allow Pavagadh as well, if you start early."),
        print("since the car usually comes from Vadodara, a four hour **Kevadia taxi service** is priced with that approach in mind. When you need a car for a short time only, an auto or e-rickshaw at the site will be cheaper, and we shall tell you so."),
      ],
    },
    {
      heading: "First class or second? Which car to take",
      blocks: [
        stub("2 to 16 people", "The right number of seats", "₹11 to ₹24 and above per km"),
        table(
          ["Car", "People", "Rate", "Take it when"],
          [
            ["Sedan", "Up to 4", "₹11 per km", "You carry little and return the same day"],
            ["SUV or Ertiga", "5 to 6", "₹16 per km", "There are children and a cool box"],
            ["Innova Crysta", "6 to 7", "₹20 per km", "Elders travel, or you come from Ahmedabad"],
            ["Tempo Traveller", "9 to 16", "From ₹24 per km", "Two families go together"],
          ],
          "Seats include everyone except the driver."
        ),
        p("Share the cost before you decide. For six people from Vadodara, an SUV works out at ₹480 each for the return distance, a Crysta at ₹600. The difference is the price of a plate of snacks."),
        print("an exact model cannot always be promised, but the class can. If only a Crysta will do, have the word written in the quote."),
      ],
    },
    {
      heading: "The group ticket: schools, offices and big families",
      blocks: [
        stub("One meeting point", "Two or more vehicles", "reserve 7 to 10 days ahead"),
        p("Groups come here for study tours, company outings and family reunions. For up to sixteen, one Tempo Traveller keeps everyone together. For larger numbers, two vans, or a van with a car, are more flexible than one big coach, because the slower half can start back earlier."),
        ol(
          "Name one leader for each vehicle and give us their numbers.",
          "Buy all gallery tickets for the same slot, in one purchase.",
          "Put the same families in the same car both ways.",
          "Count heads at the parking area, not at the first tea stop."
        ),
        print("schools need the driver's papers and the vehicle permit in advance. Ask us while booking, not on the morning of the trip."),
      ],
    },
    {
      heading: "The hotel ticket: pickup from your room or tent",
      blocks: [
        stub("Hotel, homestay or tent camp", "Anywhere", "from 5 am, on request"),
        p("Places to stay range from tents by the water to simple guest houses in Kevadia, with more hotels in Rajpipla and the full choice in Vadodara. Some camps lie away from the main road and use names that sound alike. Send us the map location and the telephone number of the reception."),
        p("Ask the hotel the evening before for a packed breakfast, and settle the bill at night. These two small steps save half an hour, which is often the difference between a short queue and a long one."),
        print("if you want the driver to stay near you overnight, tell us. He needs a bed as well, and a rested driver is part of what you are paying for."),
      ],
    },
    {
      heading: "Blackout dates: when not to use this ticket",
      blocks: [
        stub("Crowded days", "Quieter days", "read before you choose a date"),
        table(
          ["Date", "What happens", "Better idea"],
          [
            ["Any Monday", "Normally closed", "Poicha or Pavagadh"],
            ["Around 31 October", "Ekta Diwas parade, security and roadblocks", "Go a week later"],
            ["Diwali week", "The busiest days of the year", "Book three weeks ahead"],
            ["24 December to 2 January", "Holiday crowds", "Choose a weekday and an early slot"],
            ["May afternoons", "More than 40 degrees", "Early morning and evening"],
          ],
          "The best months are November to February, from Tuesday to Friday."
        ),
        print("when an important guest is visiting, part of the complex can close for a few hours. If the news mentions a visit, call the official helpline before you start."),
      ],
    },
    {
      heading: "Train or taxi? An honest comparison",
      blocks: [
        stub("Vadodara Junction", "Ekta Nagar station", "a little over an hour by the fastest train"),
        p("Ekta Nagar has a railway station of its own, a few kilometres from the statue, with trains to Vadodara, Ahmedabad and other cities. We earn from taxis, and still we say it: for one person with a rucksack, the train is a very good choice."),
        table(
          ["You are", "Take"],
          [
            ["Alone or a couple, with a light bag", "Train, then the site bus"],
            ["Four or more", "Cab; the price per head is close, and the time is yours"],
            ["With elders or a baby", "Cab, door to door"],
            ["Staying for the light show", "Cab, or a room"],
            ["Planning Poicha or Garudeshwar too", "Cab"],
          ],
          "Look up train times on the railway's own site; some were changed in 2026."
        ),
        print("a train in one direction and a car in the other is allowed, and is often the nicest plan of all."),
      ],
    },
    {
      heading: "Statue of Unity cab booking: how your ticket is issued",
      blocks: [
        stub("Your message", "A confirmed car", "five short steps"),
        ol(
          "Send the date, pickup place, number of people and your gallery slot, if you have it.",
          "Say whether you will return the same day, the next day or not at all.",
          "Receive a written fare with the kilometres, the minimum and the extras.",
          "Approve it, and pay a 15% advance to hold the car.",
          "Get the driver's name, number and vehicle before the trip."
        ),
        h3("A message you can copy"),
        p("\"Vadodara station to Statue of Unity and back, Wednesday 13 January, 4 adults and 1 child, gallery at 10 am, return after the light show.\""),
        print("the first quote is only as good as the first message. If a stop is missing from it, the price for that stop is missing too."),
      ],
    },
    {
      heading: "The return coupon: keep this part",
      blocks: [
        stub("This page", "A good day by the Narmada", "valid from Tuesday to Sunday"),
        p("Tear along the line and keep five things in mind. Not on a Monday. Gallery before garden. Three sights, not seven. Water in the bag. The driver's number on paper, since batteries die exactly when you need them."),
        p("All the rest can be left to the road. If you are still unsure about the date, the car or the number of nights, call us and describe the people who are travelling. We begin with them and not with the vehicle, and the right **Ekta Nagar cab service** usually follows from there."),
      ],
    },
  ],
  faqs: [
    { question: "What is the Vadodara to Statue of Unity taxi fare?", answer: "About ₹1,980 by sedan, ₹2,880 by SUV and ₹3,600 by Innova Crysta for 180 km both ways. Toll, parking and any daily minimum are extra." },
    { question: "What is the Ahmedabad to Statue of Unity taxi fare?", answer: "Around ₹4,400 by sedan, ₹6,400 by SUV and ₹8,000 by Crysta for the 400 km return distance, before toll and other charges." },
    { question: "How much is a taxi from Surat to Statue of Unity?", answer: "About ₹3,410 by sedan and ₹4,960 by SUV for 310 km both ways. One-way trips are quoted separately." },
    { question: "What is the Vadodara to Statue of Unity distance by taxi?", answer: "About 90 km from the city, airport or railway station, normally around two hours." },
    { question: "Are Ekta Nagar and Kevadia the same place?", answer: "Yes. Kevadia is the old name and Ekta Nagar the present one. Both are used on signs, maps and bookings." },
    { question: "Is the Statue of Unity closed on Monday?", answer: "Yes, normally. It sometimes opens on a Monday for a special occasion, so check the official ticket site for your date." },
    { question: "Can the taxi go up to the Statue of Unity?", answer: "Usually it stops at the parking area, and you continue on the site's bus. The driver waits and collects you at the agreed point." },
    { question: "Does the cab fare include entry tickets?", answer: "No. Entry, gallery and safari tickets are bought separately on the official portal, soutickets.in." },
    { question: "Is one day enough for the Statue of Unity from Ahmedabad?", answer: "It is possible, with seven to eight hours of driving. One night near Ekta Nagar makes it far more comfortable." },
    { question: "Which airport is nearest to the Statue of Unity?", answer: "Vadodara airport, about 93 km away. Surat is roughly 165 km and Ahmedabad about 207 km away." },
    { question: "Can I book a one-way cab from Kevadia to Vadodara?", answer: "Yes. Book at least one day before, since most cars come from Vadodara. Ask for a one-way price." },
    { question: "What time is the laser show?", answer: "After sunset, daily except Monday. The exact time changes with the season, so confirm it at the counter that afternoon." },
    { question: "How long do we need at the statue itself?", answer: "Three to four hours for the museum, gallery and dam viewpoint. Add three hours for the jungle safari." },
    { question: "How do I make a Statue of Unity cab booking?", answer: "Call or WhatsApp +91-9792-000-555 with date, pickup, people and return time. A 15% advance confirms the written fare." },
  ],
}
