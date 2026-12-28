import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** Fare row: place, one-way km, and the return distance charge for sedan, SUV and Crysta. */
const fare = (place: string, km: number) => [place, `${km} km`, rupees(km * 22), rupees(km * 32), rupees(km * 40)]

const TAN_SEATS: GuestPhoto = {
  src: "/guest-photos/tan-quilted-seats-seat-belts-group-van-interior.jpg", width: 900, height: 1600,
  caption: "Tan quilted seats with belts in a group van",
  alt: "Rows of tan quilted seats with headrests and seat belts inside a group van that can be requested with a taxi service in Nadiad",
}
const AIRPORT_ROSES: GuestPhoto = {
  src: "/guest-photos/rose-bouquet-airport-welcome-four-travellers-ai-image.jpg", width: 1598, height: 1200,
  caption: "A rose welcome at the airport kerb (AI-generated image)",
  alt: "AI-generated image of four travellers with a rose bouquet outside an airport terminal, showing a welcome before a Nadiad to Ahmedabad airport taxi ride",
}
const CAPTAIN_SEATS: GuestPhoto = {
  src: "/guest-photos/group-van-captain-seats-red-aisle-cup-holders.jpg", width: 1200, height: 1600,
  caption: "Single seats, a clear aisle, cup holders and charging points",
  alt: "Cream captain seats with armrests, USB points and cup holders on both sides of a red aisle in a van for family trips from Nadiad",
}
const URBANIA_WHITE: GuestPhoto = {
  src: "/guest-photos/white-leather-urbania-seats-elephant-cushions.jpg", width: 960, height: 1280,
  caption: "A white Urbania cabin with elephant cushions (photo: Auto Tech, New Delhi)",
  alt: "White and black recliner seats with elephant print cushions and blue lights in a modified Force Urbania, an example of a premium group cabin",
}
const GROUP_BOUQUET: GuestPhoto = {
  src: "/guest-photos/friends-receiving-bouquet-beside-group-van-hill-town.jpg", width: 591, height: 1280,
  caption: "Flowers first, luggage later: a group beside its van",
  alt: "Driver giving a bouquet to friends beside a dark grey van, a group outing like those booked with a cab service in Nadiad",
}

export const NADIAD: CityPageData = {
  path: "/cab-service-in-nadiad",
  name: "Nadiad",
  state: "Gujarat",
  metaTitle: "Taxi Service in Nadiad: Ahmedabad & Airport Cab ₹11/km",
  metaDescription:
    "Nadiad taxi service for Ahmedabad (55 km), its airport, Vadodara and Dakor. Sedan ₹11, SUV ₹16, Crysta ₹20 per km. Call or WhatsApp 9792-000-555.",
  keywords: [
    "taxi service in nadiad",
    "nadiad taxi service",
    "cab service in nadiad",
    "nadiad to ahmedabad taxi",
    "ahmedabad to nadiad taxi",
    "ahmedabad to nadiad cab",
    "ahmedabad to nadiad taxi fare",
    "nadiad to ahmedabad airport taxi",
    "nadiad to vadodara taxi",
    "vadodara to nadiad taxi",
  ],
  heroHeading: "Nadiad Taxi Service: Ahmedabad, Airport & Vadodara Cab",
  h1: "Taxi Service in Nadiad for Ahmedabad and Vadodara",
  h1Tagline: "The town in numbers, counted upwards from 0 to 1875",
  intro:
    "Every trip is made of numbers: a time, a distance, a fare, a count of suitcases. So we have written this guide to Nadiad as a count. It begins at zero, the number of passenger flights from the town, and ends at 1875, the year its most famous son was born. Stop at whichever number is yours.",
  quick: {
    q: "What is the Ahmedabad to Nadiad taxi fare?",
    a: "Ahmedabad and Nadiad are about **55 km** apart, usually **an hour to an hour and a quarter** by road. The distance charge for a return trip comes to about **₹1,210 by sedan** at ₹11 per km, ₹1,760 by SUV and ₹2,200 by Innova Crysta. Expressway toll, parking and any daily minimum are added. For a fixed price, call or WhatsApp **+91-9792-000-555**.",
  },
  hero: TAN_SEATS,
  photos: { 0: AIRPORT_ROSES, 7: CAPTAIN_SEATS, 11: URBANIA_WHITE, 17: GROUP_BOUQUET },
  layout: "route",
  route: {
    badge: "Halfway between Ahmedabad and Vadodara – Nadiad",
    cover: { src: TAN_SEATS.src, alt: TAN_SEATS.alt },
    newFleet: true,
    moreHref: "/cab-service-in-ahmedabad",
    moreLabel: "Ahmedabad cab service",
    ctaLabel: "Count My Nadiad Fare",
  },
  vehiclesTitle: "Four, six or sixteen? Vehicles by headcount",
  faqTitle: "Fourteen quick answers about Nadiad cabs",
  offers: ["Nadiad to Ahmedabad taxi", "Nadiad to Ahmedabad airport taxi", "Nadiad to Vadodara taxi", "Dakor and Vadtal darshan cab", "Local hire in Nadiad"],
  related: [
    { label: "Cab service in Anand", href: "/cab-service-in-anand", note: "19 km, the milk city" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "55 km, city and airport" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "57 km, for the Statue of Unity" },
    { label: "Cab service in Surat", href: "/cab-service-in-surat", note: "197 km south" },
    { label: "Statue of Unity cab, Ekta Nagar", href: "/cab-service-in-ekta-nagar", note: "148 km, Statue of Unity" },
  ],
  sections: [
    {
      heading: "0 flights: why airport cars matter here",
      blocks: [
        p("Nadiad has no passenger airport, but it has something better: two within reach. A **Nadiad to Ahmedabad airport taxi** covers about 65 km in an hour and a quarter. Vadodara airport is about 61 km the other way, with fewer flights."),
        table(
          ["Departure from Ahmedabad", "Leave home at"],
          [
            ["Domestic, 6 am", "2.30 am"],
            ["Domestic, 1 pm", "9.30 am"],
            ["International, 4 am", "11.30 pm the night before"],
            ["International, 9.30 pm", "5.00 pm"],
          ],
          "Two hours at the terminal for domestic and three for international, plus some room for traffic."
        ),
        p("Return distance charges are ₹1,430 by sedan, ₹2,080 by SUV and ₹2,600 by Crysta. A one-way drop has its own price. Check whether your ticket says Terminal 1 or Terminal 2; the two buildings are not next door to each other."),
      ],
    },
    {
      heading: "1 message is enough to book",
      blocks: [
        p("Write to **+91-9792-000-555** and put everything in a single message. For example: \"Santram Road to Ahmedabad airport, Friday, flight at 11 pm, 4 people, 6 bags, one wheelchair.\""),
        p("From that, we know the car, the starting time and the questions to ask. If you send only \"rate?\", we have to ask five things, and your tea gets cold while you answer."),
      ],
    },
    {
      heading: "2 big cities, almost the same distance",
      blocks: [
        p("Ahmedabad lies 55 km to the north-west and Vadodara 57 km to the south-east. Few towns are so evenly placed. It means that you may choose your hospital, airport or shopping street by quality and not by distance."),
        table(
          ["Need", "Ahmedabad", "Vadodara"],
          [
            ["Foreign flights", "Yes, many", "Very limited"],
            ["City traffic", "Heavier", "Lighter"],
            ["Good for children", "Science City, Kankaria", "Palace, zoo at Sayaji Baug"],
            ["Gateway to", "North Gujarat, Rajasthan", "Statue of Unity, Pavagadh"],
          ],
          "Both can be done as half day trips from Nadiad."
        ),
      ],
    },
    {
      heading: "3 questions that choose your car",
      blocks: [
        ol(
          "**How many adults?** Up to three, take a sedan. Four or five, an SUV. Six, a Crysta.",
          "**How many large bags?** More than two, and a sedan with a gas cylinder in its boot is already full.",
          "**Who has bad knees?** That person decides the height of the seat, not the person who pays."
        ),
        p("Answer these honestly and the choice makes itself. If you are between two sizes, take the bigger one for airports and the smaller one for the old town lanes."),
      ],
    },
    {
      heading: "4 hours: the smallest useful hire",
      blocks: [
        p("For errands inside the town, book by time. Four hours suit a bank, a doctor and one long goodbye. Eight hours suit a day of relatives. Twelve hours leave room for Dakor in the evening."),
        table(
          ["Hours", "A real use for them"],
          [
            ["4", "College Road, a clinic, Santram Mandir"],
            ["8", "Factory visit, lunch, Vadtal"],
            ["12", "Dakor, Galteshwar and dinner at home"],
          ],
          "Each package includes a set number of kilometres. Ask for that figure too."
        ),
        p("Cars come to Santram Road, College Road, Vaniyawad, Pij Road, Dabhan Road, Mill Road, Mission Road, Petlad Road and the station side."),
      ],
    },
    {
      heading: "5 in the morning: the best hour to leave",
      blocks: [
        p("At five, the expressway is quiet, the air is cool and Ahmedabad is still asleep. Vegetable trucks have gone in and office cars have not come out. You can be on SG Highway by a quarter past six."),
        p("If you want a car at that hour, confirm it by seven the previous evening. The driver needs sleep as much as you need punctuality. Put the bags near the door at night, and please, let only one person look for the keys."),
      ],
    },
    {
      heading: "6 lines that make a complete quote",
      blocks: [
        p("Whoever you book with, ask for these in writing:"),
        ol(
          "Car model and number of seats.",
          "Kilometres and hours included.",
          "Expressway toll and parking: included or extra.",
          "Night charge, and from what time it applies.",
          "Price of each extra kilometre and hour.",
          "Refund if you cancel."
        ),
        p("A quote with one line is a guess. A quote with six is a promise that you can hold up later."),
      ],
    },
    {
      heading: "7 seats, and who should sit where",
      blocks: [
        p("A seven seater holds seven people on paper. For a trip of more than an hour, think of it as five adults with bags or six without. The back row belongs to teenagers, who fold easily."),
        p("Grandparents go in the middle row, on the left side, where getting out is safer. The person who is carsick sits in front. The person who gives directions sits as far from the driver as possible."),
        p("If everybody wants a seat of their own, ask for a van with captain seats, like the one in this photo. The aisle lets people reach their place without climbing over anyone. Layouts differ from van to van, so ask for a picture of the actual vehicle."),
      ],
    },
    {
      heading: "9 of everything: the town's favourite story",
      blocks: [
        p("Ask an old resident about Nadiad and you will hear about nine. Nine gates, nine roads leaving town, nine stepwells, nine lakes and nine great writers. Not all can be counted today, but nobody minds."),
        p("The literary claim is serious. **Govardhanram Tripathi**, who wrote the long novel Saraswatichandra, belonged to Nadiad, and the town still speaks of itself as a home of Gujarati letters."),
        p("The place to begin is **Santram Mandir**, built around the samadhi of a nineteenth century saint. There is no hurry there and no pushing. On the full moon of Maha, people come for the Sakar Varsha, when sugar crystals are thrown into the crowd as a blessing. Wear a cap."),
        p("For the old town, get down near a main road and walk. Carved wooden houses stand in lanes where a car can enter but may not come out with both mirrors."),
      ],
    },
    {
      heading: "10 minutes: how early to reach the station",
      blocks: [
        p("Nadiad Junction is on the busy line between Ahmedabad and Vadodara, so trains to Mumbai, Surat and Delhi pass through. Ten minutes are enough for a passenger with one bag. Add ten more for elders, and another ten if the uncle insists on buying snacks."),
        p("Not every express stops here. If yours does not, we can drop you at Anand, 19 km away, or directly in Ahmedabad or Vadodara. For arrivals, share the train number, and the driver will follow its running status."),
      ],
    },
    {
      heading: "11, 16 and 20: the three rates",
      blocks: [
        p("A sedan starts at **₹11 per km**, an SUV at **₹16** and an Innova Crysta at **₹20**. Everything below comes from those figures."),
        table(
          ["From Nadiad to", "One way", "Sedan", "SUV", "Crysta"],
          [
            fare("Dakor", 35),
            fare("Ahmedabad", 55),
            fare("Vadodara", 57),
            fare("Khambhat", 57),
            fare("Ahmedabad airport", 65),
            fare("Gandhinagar", 78),
            fare("Raiyoli dinosaur park", 80),
            fare("Pavagadh", 98),
            fare("Statue of Unity", 148),
            fare("Bhavnagar", 177),
            fare("Surat", 197),
            fare("Rajkot", 231),
            fare("Mumbai", 452),
          ],
          "Distance charge, there and back. Toll, parking, state tax, driver allowance and daily minimum running are extra."
        ),
        p("For the shortest rows, an hourly package may be the fairer way to pay. We will tell you which one is lower for your plan."),
      ],
    },
    {
      heading: "12 people: one Urbania, no arguments",
      blocks: [
        p("Twelve travellers in three cars will arrive at three different times and tell three different stories. A **Force Urbania** puts them in one cabin, with more headroom than an older van and large windows."),
        p("The photo shows what a modified interior can look like: recliners, armrests, soft light. It was shared by a Delhi seat workshop and is here as an example, not as the exact van that will come to your gate. Urbania prices are quoted for each trip, and the vehicle may have to travel from another city, so give us a week or more."),
      ],
    },
    {
      heading: "14 km: Vadtal before breakfast",
      blocks: [
        p("**Vadtal** is among the most important places of the Swaminarayan faith. The main temple was built in the time of Swaminarayan himself and completed in 1824, with a floor plan like a lotus and domes that you see across the fields."),
        p("From Nadiad it takes about 25 minutes. Leave at six, attend the morning darshan and be back for tea. On full moon days and during the Kartik and Chaitra festivals, keep half a day instead. The temple has rules about dress and photography; follow the boards at the gate."),
      ],
    },
    {
      heading: "15 percent: the advance, and why we ask",
      blocks: [
        p("Once you accept a fare, 15% holds the car. The driver then refuses other work for that time. You receive a confirmation, and before the trip a name and vehicle number."),
        p("Use only the payment details sent from our official number. An OTP, a UPI PIN or a card PIN is never needed to receive a taxi. If somebody asks, end the call."),
      ],
    },
    {
      heading: "19 km: Anand, for milk and meetings",
      blocks: [
        p("Anand is close enough to be a suburb and proud enough not to be. Go for the dairy story at Amul, for an interview at the rural management institute or simply for a different set of cousins."),
        p("By car, it takes about 30 minutes. If you combine Anand, Karamsad and Vadtal, a single eight hour hire covers all three with time to spare. Details are on our [Anand page](/cab-service-in-anand)."),
      ],
    },
    {
      heading: "20 km: a well with rooms inside",
      blocks: [
        p("Mahemdavad, on the way to Ahmedabad, has the **Bhammariyo well**, a cool, many-sided chamber below the ground, linked by tradition to Sultan Mahmud Begada. It was built as a retreat from summer, and in May you will understand him completely."),
        p("The stop takes half an hour. Steps can be damp, so avoid smooth soles. Ask the driver beforehand, since it means leaving the expressway for the older road."),
      ],
    },
    {
      heading: "21 km: student cars to Vallabh Vidyanagar",
      blocks: [
        p("The university town is 21 km from Nadiad. In June and July, parents fill the road with mattresses, buckets and advice. An SUV takes one student, two parents and a hostel room's worth of things."),
        p("Three or four students who travel for an exam can share one sedan. Send all the pickup points in order, and name one of them as the person who answers the phone."),
      ],
    },
    {
      heading: "24 rupees per km: from here, vans begin",
      blocks: [
        p("A **Tempo Traveller** starts at ₹24 per km and carries about 9 to 16 people. Do the sum with your own group: at twelve people, Dakor and back is 70 km, or about ₹1,680 for distance before the daily minimum and other charges. Divided by twelve, that is less than a plate of dinner."),
        p("The minimum running usually matters more than the distance on short trips. Ask for it first."),
        table(
          ["Group outing", "Hours", "Order of stops"],
          [
            ["Temple day", "10", "Vadtal, Dakor, Galteshwar"],
            ["School day", "12", "Raiyoli dinosaurs and lunch"],
            ["Office day", "14", "Statue of Unity"],
            ["Hill day", "11", "Pavagadh and Champaner"],
          ],
          "Start by six to finish before dark."
        ),
      ],
    },
    {
      heading: "30 minutes early: for the kidney hospital",
      blocks: [
        p("Nadiad's name is known across India for one hospital, the **Muljibhai Patel Urological Hospital**, which treats the kidney and urinary tract. Patients come by train and by air, often with a long file and a short night of sleep."),
        p("Reach the counter half an hour before the appointment. Bring old reports, scans, the list of medicines and identity papers. For questions on treatment, ask the hospital and nobody else, not even a friendly driver."),
        p("We arrange pickups from Ahmedabad and Vadodara airports, short rides between guest house and hospital, and the journey home. After surgery, let the doctor say when you may travel. Then ask us for a car with a seat that reclines and a driver who brakes gently."),
      ],
    },
    {
      heading: "35 km: Dakor, and the noon mistake",
      blocks: [
        p("**Ranchhodraiji** of Dakor draws people all year, and 35 km from Nadiad is a pleasant 45 minutes. The mistake is to arrive at noon. Published timings show darshan closing for several hours in the afternoon and starting again around four."),
        table(
          ["Plan", "Leave Nadiad", "Home by"],
          [
            ["Early darshan", "5.45 am", "9.30 am"],
            ["Evening darshan", "3.15 pm", "7.30 pm"],
            ["Full moon day", "Ask us the day before", "Uncertain"],
          ],
          "The temple changes its hours on festivals, so check on the day."
        ),
        p("On Fagan Poonam, around Holi, several lakh pilgrims walk to Dakor. Roads are closed to cars, and rightly so. On other days, buy the hot gota and eat them before you sit in the car. The smell will otherwise stay with you until Tuesday."),
      ],
    },
    {
      heading: "40 degrees: how we handle summer",
      blocks: [
        p("From April to June, the thermometer goes past forty. A parked car becomes an oven in ten minutes. Ask the driver to start the cooling before the family comes out, and never leave a child or an elder waiting inside with the engine off."),
        table(
          ["Months", "Temperature", "Good idea"],
          [
            ["November to February", "Mild days, cool nights", "Long day trips and hills"],
            ["March", "Warming up", "Dakor, before the Holi crowd"],
            ["April to June", "Very hot", "Out by six, home by eleven"],
            ["July to September", "Humid, with heavy rain", "Extra time; low roads may flood"],
            ["October", "Pleasant evenings", "Navratri, with a car booked early"],
          ],
          "Navratri nights finish late. Fix the return time before the music starts."
        ),
      ],
    },
    {
      heading: "45 km: Kapadvanj, for people who like old stone",
      blocks: [
        p("**Kapadvanj** seldom appears in brochures. In its market you will find a large stepped tank and a carved ceremonial arch from the Solanki age, with shopkeepers selling plastic buckets a few steps away. It is history without a ticket counter."),
        p("The drive is under an hour. Join it with Raiyoli if you leave early, as the two lie in the same direction. Park outside the bazaar and walk in, because carts and scooters own the lanes there."),
      ],
    },
    {
      heading: "49 km: a river temple at Galteshwar",
      blocks: [
        p("Beyond Dakor, two rivers meet near an old Shiva temple, generally dated to the twelfth century. **Galteshwar** is quiet on weekdays and cheerful on Sundays. The carving on the lower walls is worth a slow walk."),
        p("It looks like a perfect place to swim. It is not. The current is deceptive and there have been accidents. Sit on the bank, eat what you brought and take the wrappers home."),
      ],
    },
    {
      heading: "55 km: Nadiad to Ahmedabad by taxi",
      blocks: [
        p("This is the trip people book most. A **Nadiad to Ahmedabad taxi** has two roads to choose from:"),
        table(
          ["Road", "Better when", "Keep in mind"],
          [
            ["Expressway", "You are going to CTM, the ring road or the airport", "Toll; no roadside pickups"],
            ["Old highway through Kheda", "You have stops on the way", "Signals, tractors and town traffic"],
          ],
          "Tell the driver your exact area, as the best exit depends on it."
        ),
        p("The road is the easy part. The last eight kilometres inside the city can take as long as the forty before them. For a morning appointment, leave by seven. For wholesale shopping, leave at ten, when shutters open."),
        p("In the other direction, an **Ahmedabad to Nadiad taxi** is popular with families who land at night and with professionals who live in one city and work in the other. The **Ahmedabad to Nadiad taxi fare** for distance, both ways, is ₹1,210 by sedan. If you need only a drop, ask for the one-way price of an **Ahmedabad to Nadiad cab**. It costs more than half of that, because the car has to go back."),
      ],
    },
    {
      heading: "57 km: Nadiad to Vadodara by taxi",
      blocks: [
        p("A **Nadiad to Vadodara taxi** needs about an hour by expressway. People go for the university, for the palace, for hospitals and for the shops of Raopura and Alkapuri. The charge both ways is ₹1,254 by sedan, ₹1,824 by SUV and ₹2,280 by Crysta."),
        p("The Laxmi Vilas Palace is normally closed to visitors on Mondays. Plan another day if it is the reason for your trip, and keep three hours for it."),
        p("Coming back, a **Vadodara to Nadiad taxi** can meet you at the airport, at the railway station or at any office. After a late train, message the coach number, and the driver will tell you which side to use. For local hire in that city, see the [Vadodara page](/cab-service-in-vadodara)."),
      ],
    },
    {
      heading: "57 km again: Khambhat by the gulf",
      blocks: [
        p("The same distance in another direction brings you to **Khambhat**, once a famous port. The sea has moved back, but craftsmen still cut and polish agate into beads, as they have for centuries. Look for a workshop that lets you watch."),
        p("Buy sutarfeni or halwasan for the people at home; both travel well. Allow an hour each way and three hours in the town. Petlad is on the route, for those who want to add a relative to the list."),
      ],
    },
    {
      heading: "60 minutes late: what happens to your booking",
      blocks: [
        p("Trains run late, doctors run later and weather obeys no one. If you tell us early, an hour can usually be absorbed. If the driver has another booking afterwards, we will say so at once and offer either a new time or another car."),
        p("Waiting has a price beyond a free period, and that price belongs in your quote. The person who loses most is the one who keeps silent, so call. We prefer five calls to one surprise."),
      ],
    },
    {
      heading: "80 km: the dinosaurs of Raiyoli",
      blocks: [
        p("Near Balasinor, children can stand beside the bones and eggs of dinosaurs that lived there about 66 million years ago. The fossil park and museum at **Raiyoli** are about 80 km from Nadiad, an hour and a half by road."),
        p("They are listed as closed on Mondays. Opening hours differ from website to website, so telephone before you leave. Begin with the museum, walk the site with a guide before it gets hot, and carry water. There is little shade; the dinosaurs did not plan ahead."),
      ],
    },
    {
      heading: "98 km: up to Pavagadh, down to Champaner",
      blocks: [
        p("Kalika Mata's temple crowns **Pavagadh** hill, and a ropeway does most of the climbing. Steps remain after it. At the foot lies **Champaner**, a ruined capital with fine mosques and a place on the World Heritage list."),
        p("The drive is about two hours. Go up first, in the cool of the morning, and see the ruins after lunch. In Navratri, the hill is overwhelmed with pilgrims and vehicles stop well below. The ropeway also closes for maintenance from time to time; check before promising it to anyone's grandmother."),
      ],
    },
    {
      heading: "112: the number to remember at night",
      blocks: [
        p("Save **112** for any emergency and **108** for an ambulance. We hope that you will need neither."),
        ol(
          "Match the number plate with our message.",
          "Sit in the back if you travel alone, with the window side free.",
          "Send your live location to one person who is awake.",
          "If the driver looks sleepy, ask him to stop for tea. You are allowed to insist."
        ),
        p("Do not stand on the expressway shoulder, even for a minute. If something is wrong with the car, wait behind the barrier and call the helpline shown on the signs."),
      ],
    },
    {
      heading: "148 km: the Statue of Unity in a day",
      blocks: [
        p("The world's tallest statue shows a man who was born in Nadiad, which gives this trip a certain logic. Kevadia is 148 km away, about two and a half to three hours through Vadodara."),
        table(
          ["Clock", "Plan"],
          [
            ["6.00 am", "Leave Nadiad"],
            ["9.00 am", "Arrive, collect your entry"],
            ["10.00 am", "Viewing gallery and museum"],
            ["1.00 pm", "Lunch, then the valley of flowers or the jungle safari"],
            ["Evening", "Light show, where scheduled, and the road home"],
          ],
          "The complex is closed on Mondays, apart from special holidays."
        ),
        p("Book the gallery online, since slots are limited. The distance charge is ₹3,256 by sedan, ₹4,736 by SUV and ₹5,920 by Crysta. If you stay for the show, you will be home near midnight; tell us beforehand."),
      ],
    },
    {
      heading: "197 km: Surat in a long day",
      blocks: [
        p("Traders make this journey for textiles, and families for relatives. Two and a half to three hours each way is realistic, if you pass Vadodara before the office crowd. The charge for distance is ₹4,334 by sedan, ₹6,304 by SUV and ₹7,880 by Crysta."),
        p("Leave by six, finish the market by four and eat before you start back, not on the way at ten at night. If you are carrying cloth bales, tell us in advance. A passenger car is not a tempo, and an overloaded one does not stop in time."),
      ],
    },
    {
      heading: "452 km: Mumbai, and an honest opinion",
      blocks: [
        p("For one or two people, take the train. For a family with small children, ten bags or a patient, a car has its place. Count on eight to nine hours with breaks and a slow last stretch into the city."),
        p("Return distance is 904 km, or ₹9,944 by sedan, ₹14,464 by SUV and ₹18,080 by Crysta, before toll, state tax and driver allowance. Do not plan both directions in one day. Surat, 197 km from Nadiad, is a sensible place to break the journey."),
      ],
    },
    {
      heading: "1875: the year that made the town famous",
      blocks: [
        p("**Sardar Vallabhbhai Patel** was born in Nadiad in 1875, in the home of his mother's family. His birthday, 31 October, is celebrated as National Unity Day. Ask locally about visiting the birthplace, because it is in the old quarter and hours are not fixed in any list we trust."),
        h3("A half day in his footsteps"),
        ol(
          "Start at the birthplace area in Nadiad, on foot.",
          "Drive 20 km to **Karamsad**, where he grew up and where his memorial stands.",
          "Return by way of Uttarsanda, the village that Gujarati families abroad know for papad and mathiya."
        ),
        p("That completes the count. If your own number was missing, send it to us: the kilometres, the people or the hour at which you must be somewhere. Finding the car that fits is the daily work of our **cab service in Nadiad**."),
      ],
    },
  ],
  faqs: [
    { question: "How do I book a Nadiad taxi service?", answer: "Send pickup, destination, date, time, people and bags to +91-9792-000-555. After you approve the written fare, a 15% advance confirms the car." },
    { question: "What does a Nadiad to Ahmedabad taxi cost?", answer: "For 110 km both ways, about ₹1,210 by sedan, ₹1,760 by SUV and ₹2,200 by Innova Crysta, before toll and parking." },
    { question: "How long does it take from Nadiad to Ahmedabad airport?", answer: "About an hour and a quarter for 65 km. Add half an hour in the evening rush." },
    { question: "Is a one way cab from Ahmedabad to Nadiad possible?", answer: "Yes. It is priced separately and usually costs more than half of a return fare, since the car must travel back." },
    { question: "What is the Nadiad to Vadodara taxi fare?", answer: "Around ₹1,254 by sedan, ₹1,824 by SUV and ₹2,280 by Crysta for 114 km return. Toll is extra." },
    { question: "Which airport is nearest to Nadiad?", answer: "Vadodara airport is about 61 km away and Ahmedabad airport about 65 km. Ahmedabad has far more flights." },
    { question: "Can you collect a patient for the kidney hospital in Nadiad?", answer: "Yes, for planned visits from an airport, station or home. For an emergency, call 108 for an ambulance." },
    { question: "How far is Dakor from Nadiad?", answer: "35 km, or about 45 minutes. Avoid the early afternoon, when darshan is usually closed." },
    { question: "Can I visit Vadtal and Dakor on the same day?", answer: "Easily. Go to Vadtal in the morning and Dakor for the evening darshan, or start very early and finish both before noon." },
    { question: "Is the Statue of Unity possible as a day trip from Nadiad?", answer: "Yes. It is 148 km each way. Leave by 6 am, avoid Monday and book the gallery in advance." },
    { question: "Do you offer hourly taxi service in Nadiad?", answer: "Yes, for 4, 8 or 12 hours, each with a kilometre limit that we state in the quote." },
    { question: "Which vehicle is best for 12 people?", answer: "A Tempo Traveller from ₹24 per km, or a Force Urbania on a trip quote. Both need advance booking." },
    { question: "Is the expressway toll included in the fare?", answer: "Not in the per kilometre rates on this page. Your quote says whether toll has been added." },
    { question: "Can I get a cab service in Nadiad late at night?", answer: "Yes, when it is booked ahead, for example for night flights and trains. On the same evening, telephone to check for a free car." },
  ],
}
