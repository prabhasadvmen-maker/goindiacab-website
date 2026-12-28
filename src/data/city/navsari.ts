import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** Fare line: destination, one-way km, then both-way distance charge for sedan, SUV and Crysta. */
const line = (to: string, km: number) => [to, `${km} km`, inr(km * 2 * 11), inr(km * 2 * 16), inr(km * 2 * 20)]
/** Opening sample message of a section. */
const msg = (text: string) => p(`**Sample message:** "${text}"`)

const SEDAN_COUPLE: GuestPhoto = {
  src: "/guest-photos/couple-with-go-india-cab-sedan-roof-luggage-hill-road.jpg", width: 1086, height: 1357,
  caption: "Two travellers, two suitcases on the carrier, one sedan",
  alt: "Couple standing behind a white Go India Cab sedan taxi with two suitcases on the roof carrier, the car type we suggest for two people from Navsari",
}
const SUITCASE_FAMILY: GuestPhoto = {
  src: "/guest-photos/family-with-bouquet-and-suitcases-beside-white-suv.jpg", width: 1400, height: 854,
  caption: "Four people and big suitcases: count both before choosing a car",
  alt: "Family of four with a flower bouquet and large suitcases beside a white SUV taxi, a typical load for a Mumbai airport to Navsari cab",
}
const URBANIA_GROUP: GuestPhoto = {
  src: "/guest-photos/family-group-with-force-urbania-at-highway-dhaba.jpg", width: 1400, height: 946,
  caption: "A family group and their Force Urbania at a dhaba stop",
  alt: "Family group of eight in front of a white Force Urbania van at a highway dhaba, the van we offer for group tours from Navsari",
}

export const NAVSARI: CityPageData = {
  path: "/cab-service-in-navsari",
  name: "Navsari",
  state: "Gujarat",
  metaTitle: "Navsari Cab Service | Surat, Mumbai & Dandi Taxi ₹11/km",
  metaDescription:
    "Taxi service in Navsari for Surat (35 km), Surat airport, Dandi, Saputara and Mumbai airport (242 km). Sedan ₹11, SUV ₹16, Crysta ₹20/km. 9792-000-555.",
  keywords: [
    "cab service in navsari",
    "navsari taxi service",
    "taxi service in navsari",
    "navsari to surat taxi",
    "navsari to surat cab",
    "navsari to surat distance taxi fare",
    "surat to navsari cab",
    "surat to navsari taxi",
    "navsari to surat airport taxi",
    "navsari to mumbai cab",
    "navsari to mumbai taxi",
    "mumbai to navsari taxi",
    "mumbai to navsari cab",
    "one way cab mumbai to navsari",
    "mumbai airport to navsari cab",
    "taxi from mumbai airport to navsari",
    "navsari to saputara taxi",
    "navsari to dandi taxi",
  ],
  heroHeading: "Cab Service in Navsari: Surat & Mumbai Airport Taxi",
  h1: "Navsari Taxi Service: Surat, Dandi and Mumbai Rides",
  h1Tagline: "Find the message closest to yours and read our reply",
  intro:
    "Most people do not search for a taxi because they love taxis. They have a flight, a doctor's appointment, a cousin arriving with four suitcases. So this page is built from messages. Each part opens with a sample WhatsApp text of the kind a traveller might send from Navsari, and then gives the answer: distance, fare, timing and the one thing people forget. The messages are examples that we wrote, not quotes from customers.",
  quick: {
    q: "What is the Navsari to Surat distance and taxi fare?",
    a: "Surat is about **35 km** from Navsari, close to **one hour** by road. At ₹11 per km, the 70 km return costs about **₹770 by sedan**, ₹1,120 by SUV and ₹1,400 by Innova Crysta for distance. Because the trip is short, a minimum charge or an hourly package may apply, and toll and parking are extra. For the exact total, WhatsApp **+91-9792-000-555**.",
  },
  hero: SEDAN_COUPLE,
  photos: { 4: SUITCASE_FAMILY, 11: URBANIA_GROUP },
  layout: "route",
  route: {
    badge: "On the Purna river – Navsari",
    cover: { src: SEDAN_COUPLE.src, alt: SEDAN_COUPLE.alt },
    newFleet: true,
    moreHref: "/cab-service-in-surat",
    moreLabel: "Surat taxi service",
    ctaLabel: "Send Your Message",
  },
  vehiclesTitle: "\"Which car should I take?\" Your choices in Navsari",
  faqTitle: "One-line questions about Navsari cabs",
  offers: ["Navsari to Surat taxi", "Mumbai airport to Navsari cab", "Navsari to Surat airport transfer", "Navsari to Saputara taxi", "Dandi and local sightseeing"],
  related: [
    { label: "Cab service in Surat", href: "/cab-service-in-surat", note: "35 km north, city and airport" },
    { label: "Cab service in Valsad", href: "/cab-service-in-valsad", note: "55 km south, for Tithal" },
    { label: "Cab service in Vapi", href: "/cab-service-in-vapi", note: "86 km, for Daman and Silvassa" },
    { label: "Cab service in Bharuch", href: "/cab-service-in-bharuch", note: "95 km, on the Narmada" },
    { label: "Statue of Unity cab, Ekta Nagar", href: "/cab-service-in-ekta-nagar", note: "177 km, Statue of Unity" },
  ],
  sections: [
    {
      heading: "\"Just tell me the rate\": Navsari cab fares",
      blocks: [
        table(
          ["To", "One way", "Sedan ₹11", "SUV ₹16", "Crysta ₹20"],
          [
            line("Surat city", 35),
            line("Surat airport", 41),
            line("Vapi or Daman", 86),
            line("Saputara", 125),
            line("Vadodara", 167),
            line("Statue of Unity", 177),
            line("Nashik", 198),
            line("Mumbai airport", 242),
            line("South Mumbai", 260),
            line("Ahmedabad", 266),
            line("Shirdi", 289),
          ],
          "Distance charge for going and coming back. Toll, parking, state tax, driver allowance and any daily minimum are added in your written quote."
        ),
        p("Two warnings about this table. The short trips at the top may be billed as a package, because a driver cannot spend a whole day for 70 km. And the long ones look smaller here than on the final bill, because toll and tax are real. Ask for the total, from us and from anybody else."),
      ],
    },
    {
      heading: "Navsari to Surat taxi for a day of errands",
      blocks: [
        msg("Tomorrow 9 am, Lunsikui to Ring Road, then a hospital in Majura Gate, back by 5. Three people."),
        p("**Our reply:** Book an eight hour package rather than two separate drops. The car stays with you, your shopping stays in the boot and nobody stands outside a hospital hunting for an auto."),
        p("Surat is only 35 km away, yet the last 8 km can take as long as the first 27. Leave before 8.15 or after 10 to avoid the office crowd. Coming home, the worst window is from half past five until eight."),
        h3("What people forget"),
        p("The textile markets have little parking. Decide on one gate and one time for pickup. A Navsari to Surat cab that circles the block for forty minutes helps no one."),
      ],
    },
    {
      heading: "Surat to Navsari cab, late in the evening",
      blocks: [
        msg("Dinner at Vesu ends around 11. Need a drop to Jalalpore. Just me and my mother."),
        p("**Our reply:** Yes, and please book it before dinner, not after dessert. Late cars are easy to arrange at four in the afternoon and hard at eleven at night."),
        p("The road is quicker at that hour, usually 50 minutes. You will get the driver's name, number and car plate while you are still at the table. Share them with someone at home and check the plate at the door."),
        p("A Surat to Navsari taxi can be one way. The fare depends on the pickup area, as Vesu is nearer than Varachha or Kamrej. If you live beyond Navsari town, in Maroli, Eru or a village towards the coast, write that too."),
      ],
    },
    {
      heading: "Navsari to Surat airport taxi for a morning flight",
      blocks: [
        msg("Flight to Delhi at 7.40 am. When should we leave Chhapra Road?"),
        p("**Our reply:** 4.45 am. The airport at Magdalla is 41 km away, about an hour and ten minutes in light traffic. You then reach the terminal with an hour and three quarters in hand."),
        table(
          ["Flight leaves at", "Leave Navsari by", "Reason"],
          [
            ["7.40 am", "4.45 am", "Quiet roads, but do not trust fog"],
            ["11.30 am", "8.00 am", "School and office traffic near Sachin"],
            ["4.00 pm", "12.45 pm", "Trucks, but the road moves"],
            ["8.30 pm", "4.45 pm", "Evening rush at the edge of Surat"],
          ],
          "For domestic flights. Add one hour for international departures, and follow your airline's own reporting time."
        ),
        p("Surat has a modest list of destinations. If yours is not on it, the next choices are Vadodara, Mumbai and Ahmedabad, in order of distance."),
      ],
    },
    {
      heading: "Mumbai airport to Navsari cab with heavy luggage",
      blocks: [
        msg("Parents landing from New Jersey, 1.30 am, four big bags and two small. Can one car take it?"),
        p("**Our reply:** Two passengers and four large bags need an Innova Crysta, or an SUV with a roof carrier. A sedan will not do, whatever anybody promises. If you are going to receive them, that is one more seat to count."),
        p("The distance is 242 km. At night, allow about five hours including a tea stop. By day, count on six. The distance charge on a return basis is ₹5,324 by sedan, ₹7,744 by SUV and ₹9,680 by Crysta. One-way pickups are quoted on their own."),
        h3("What we need from you"),
        ol(
          "Airline and flight number, so that the driver follows the actual landing time.",
          "Terminal, copied from the ticket.",
          "A photo of the bags, if they are already packed.",
          "A contact in Navsari who will be awake."
        ),
        p("Immigration, baggage and customs can take an hour and a half. That is normal. Ask how much waiting is included before you compare two prices for a taxi from Mumbai airport to Navsari."),
      ],
    },
    {
      heading: "One way cab, Mumbai to Navsari",
      blocks: [
        msg("Shifting home from Andheri. Two of us, five cartons, a guitar. One side only."),
        p("**Our reply:** Pay one side only, if a car can be arranged on those terms for your date. Tell us your date with a day of flexibility and we have more room to help. Cartons are fine if they fit inside; a taxi is not a goods carrier, so beds and washing machines need a tempo."),
        p("Where you start in Mumbai changes the clock. From Borivali, you are nearly on the highway. From Colaba, you have a whole city to cross first."),
        table(
          ["Pickup in Mumbai", "Typical time to Navsari"],
          [
            ["Borivali, Dahisar, Mira Road", "4 to 4.5 hours"],
            ["Andheri, Powai, Bandra", "5 to 5.5 hours"],
            ["Dadar, Fort, Colaba", "5.5 to 6.5 hours"],
          ],
          "In the daytime, with one stop. Rain and holiday weekends add more."
        ),
        p("A Mumbai to Navsari cab also helps when the last train has gone. In that case, phone us instead of writing."),
      ],
    },
    {
      heading: "Navsari to Mumbai cab for a visa interview",
      blocks: [
        msg("Visa slot at 9.30 am in BKC on Thursday. Is it safe to go the same morning?"),
        p("**Our reply:** Possible, but we would not. You would have to leave before three, and one broken truck could cost you the slot. Go on Wednesday evening, sleep in Mumbai and walk in rested."),
        p("If you must travel the same day, start at 2.30 am and send one confirmed address, not \"near the consulate\". Keep the papers in your hand, never in the boot. Phones and large bags may not be allowed inside, so the waiting car becomes your locker."),
        p("The Navsari to Mumbai taxi can wait and bring you back the same evening. That makes a day of more than 480 km for one driver, so we may suggest a night halt. For one person with a small bag, the train is honestly cheaper."),
      ],
    },
    {
      heading: "Navsari to Dandi taxi and the Salt Memorial",
      blocks: [
        msg("My father wants to see where Gandhiji made salt. He walks slowly. Is Dandi too much for him?"),
        p("**Our reply:** Not at all. Dandi is 18 km away, about half an hour, and the memorial is mostly level. Go in the late afternoon, when the paths are cool, and stay for the lights."),
        p("The National Salt Satyagraha Memorial tells the story of the 1930 march from Sabarmati, which ended here in early April with a handful of salt. There are murals, a line of statues of the marchers and a tall central structure above an artificial lake."),
        table(
          ["Detail", "Listed on the memorial's website"],
          [
            ["Open", "9 am to 8 pm, last entry 7.30 pm"],
            ["Closed", "Every Tuesday"],
            ["Ticket", "₹20 for adults, ₹10 for ages 5 to 12, ₹100 for foreign visitors"],
          ],
          "Timings and prices can change. Check nssm.in on the day."
        ),
        p("Saifee Villa, where Gandhiji stayed, is close by. The beach is a short drive further. A four hour car covers all three without hurry. It is a place of memory first and a picnic spot second, and it feels better when you treat it so."),
      ],
    },
    {
      heading: "\"We have three hours in Navsari\": the old town",
      blocks: [
        msg("Meeting got over early. Train is at 6. What can we see?"),
        p("**Our reply:** The lanes around **Dasturwad** and Tarota Bazar. Few towns of this size have shaped Indian business as much as this one."),
        ol(
          "**Jamsetji Tata's birthplace**, a modest old house kept as a museum. Entry is free. The published hours are Monday to Saturday, 10 am to 1 pm and 3 pm to 5 pm.",
          "**The Meherjirana Library**, known for its rare Zoroastrian manuscripts. Ring before you go, as it is a working library.",
          "**The Atash Behram**, one of the great Parsi fire temples. Only Zoroastrians may enter; everyone else can admire the building from the road.",
          "**Dudhia Talav**, now the busy centre of town, for snacks and people watching."
        ),
        p("The lanes are narrow. Our driver will drop you at one end and meet you at the other. The Tata house closes on Sundays and public holidays, so do not make it your Sunday plan."),
      ],
    },
    {
      heading: "Navsari to Saputara taxi for the weekend",
      blocks: [
        msg("Two families, four adults, three kids. Saturday to Sunday. One car or two?"),
        p("**Our reply:** Seven people with bags for a night are too many for one Crysta on hill bends. Take two cars, or one Tempo Traveller. Children get carsick less when they are not squeezed."),
        p("Saputara is about 125 km away, three to three and a half hours through Chikhli, Vansda and Waghai. Distance alone costs ₹2,750 by sedan, ₹4,000 by SUV and ₹5,000 by Crysta for the return. A night halt adds the driver's allowance."),
        h3("A plan that works with children"),
        table(
          ["When", "What"],
          [
            ["Saturday 7 am", "Leave Navsari after a light breakfast"],
            ["9.30 am", "Waghai, for the botanical garden and a long leg stretch"],
            ["12.30 pm", "Hotel, lunch and rest"],
            ["4.30 pm", "Lake, then the sunset point"],
            ["Sunday 9 am", "Viewpoints and local honey"],
            ["Sunday 1 pm", "Start back, home by 5"],
          ],
          "In the rains, waterfalls are at their best and mist slows the last climb."
        ),
      ],
    },
    {
      heading: "Ajmalgadh, Unai and Vansda in one day",
      blocks: [
        msg("Something green, not Saputara. We go there every year."),
        p("**Our reply:** Then stop earlier on the same road. **Unai**, 60 km away, has a temple with hot springs. **Ajmalgadh**, a hill near Vansda, is linked in local legend with the Parsis who hid their sacred fire there. A pillar at the top remembers it."),
        p("The way up is partly rough. An SUV is a better choice than a low sedan, and after heavy rain it is wiser to postpone. Carry water, since there is little to buy near the top. Leave by seven and you will be home before dinner."),
      ],
    },
    {
      heading: "Group van from Navsari: Tempo Traveller or Urbania?",
      blocks: [
        msg("Twelve of us from the society, Nashik, Trimbak and Shirdi, three days. Elders included."),
        p("**Our reply:** One van, certainly. Two or three cars lose each other at the first toll plaza. The question is only which van."),
        table(
          ["", "Tempo Traveller", "Force Urbania"],
          [
            ["Best for", "Bigger groups and tighter budgets", "Elders and long hours on the road"],
            ["Inside", "Pushback seats, simple and sturdy", "More headroom and a quieter cabin"],
            ["Price", "From ₹24 per km", "Quoted for each trip"],
          ],
          "Seat counts vary between vehicles. Tell us how many people and bags, and ask for photos of the actual van."
        ),
        p("Nashik is 198 km away and Shirdi 289. A comfortable order is Trimbakeshwar on the first day, Nashik to Shirdi on the second and home on the third. Choose one person to speak to the driver. Twelve route advisers in one van is eleven too many."),
      ],
    },
    {
      heading: "Taxi service in Navsari for hospital visits",
      blocks: [
        msg("Chemo every third Tuesday at the hospital in Sisodara. We come from Bilimora."),
        p("**Our reply:** Give us all the dates together. We will try to send the same driver, who will know the right gate and that your aunt prefers the window down."),
        p("The A.M. Naik Healthcare Complex, with the Nirali cancer and multi-speciality hospitals, stands near the highway at Sisodara. Patients come from across the district. After treatment, plan a quiet ride: no strong perfume, soft braking and a bag within reach in case of nausea."),
        p("The return time is never certain, so choose a car that waits instead of a fixed pickup hour. And please remember that a taxi cannot provide medical help. In an emergency, call **108**."),
      ],
    },
    {
      heading: "Students and parents: Navsari Agricultural University",
      blocks: [
        msg("Dropping my daughter at the hostel. Coming from Vadodara by train. One trunk, one mattress."),
        p("**Our reply:** The campus is at Eru, about 5 km from the station on the Dandi side. An SUV takes the trunk and the family. The mattress is easier to buy here."),
        p("On admission days the gate is crowded, so arrive before ten or after two. If you have spare time once the forms are signed, Dandi is on the same road. Many parents find that a walk by the sea makes the goodbye easier."),
        p("At the end of term, four students sharing one car to Surat or Bharuch often pay less than they expect. Book in one name and collect the money before you leave."),
      ],
    },
    {
      heading: "Diamond offices, Kabilpore and business guests",
      blocks: [
        msg("Two buyers arriving at Surat airport at 10. Show them the unit, lunch, back for a 7 pm flight."),
        p("**Our reply:** Take a full day Crysta. It collects them with a name board, waits at the unit, and leaves at 3.45 so that the evening traffic does not decide who catches the flight."),
        p("Navsari has a long tradition of diamond cutting, and Kabilpore has a busy industrial estate. Visitors with samples or stones should keep them on their person. We do not carry unaccompanied valuables, parcels of jewellery or cash, for anybody."),
        p("The new textile park planned at Vansi, about 26 km away near the coast, is bringing site visits too. Tracks there can be muddy. Tell us if the car must leave the tarred road."),
        p("For regular company travel, ask for a single monthly bill with trip sheets."),
      ],
    },
    {
      heading: "\"The train is late, will you wait?\"",
      blocks: [
        msg("Coming on the night train from Mumbai, it is running 50 minutes behind."),
        p("**Our reply:** The driver already knows, if you gave us the train number. That is why we ask for it. Navsari station sits on the busy Mumbai to Ahmedabad line, and delays are part of life."),
        p("Write which side you will come out of, and whether anyone needs a wheelchair or a porter. Halts here are short, so stand near the door with your bags before the platform appears. Some fast trains do not stop at Navsari at all. In that case, get down at Surat or Valsad and we can meet you there."),
      ],
    },
    {
      heading: "Ubharat beach on a Sunday",
      blocks: [
        msg("Not Dandi, somewhere the kids can run about."),
        p("**Our reply:** Ubharat, 32 km from Navsari, about fifty minutes by the coastal road. It has dark sand, casuarina trees and simple food stalls. Sundays are lively, and weekday mornings are almost empty."),
        p("Keep children out of deep water. The tide here moves fast over flat sand and there may be no lifeguard. Bring dry clothes and an old sheet for the car seat, and the driver will be your friend for life."),
      ],
    },
    {
      heading: "Gandevi, Amalsad and Bilimora: orchard country",
      blocks: [
        msg("Need 6 crates of chikoo from Amalsad, then drop them with my brother in Surat."),
        p("**Our reply:** Come along, and it is a normal cab ride with fruit in the boot. Without a passenger, it is a parcel, and that is not our work."),
        p("The villages south of Navsari grow chikoo and mango on rich, black soil. Gandevi is 20 km away and Bilimora 27. Winter is good for chikoo and early summer for mangoes. Six crates fit an SUV with its last row folded, but then it seats four, not six."),
      ],
    },
    {
      heading: "South for the day: Udvada, Vapi and Daman",
      blocks: [
        msg("Parsi lunch at Udvada, then Daman fort. Back the same night?"),
        p("**Our reply:** Yes. Udvada is 77 km away and Daman 86. Leave at nine, reach before the lunch crowd, and give Daman the hours from three until sunset. You will be home by nine at night."),
        p("Order lunch at Udvada by phone, a day before. The fire temple there admits Zoroastrians only. And whatever you drink in Daman stays in Daman: alcohol may not be brought across into Gujarat without a permit, and our driver will not make an exception."),
        p("More about that corner is on the [Vapi cab page](/cab-service-in-vapi), and the beach at Tithal is covered under [Valsad taxis](/cab-service-in-valsad)."),
      ],
    },
    {
      heading: "North for two days: Statue of Unity and Vadodara",
      blocks: [
        msg("School holidays. Statue of Unity and one more thing, two days, no early mornings please."),
        p("**Our reply:** Then sleep near Ekta Nagar. It is 177 km away, close to four hours. Start at ten, check in, and watch the evening show. See the statue and the gardens on the second day, and stop at the Narmada in Bharuch for tea on the way home."),
        p("Buy viewing gallery tickets online first. The statue is normally closed on Mondays, which catches many families out. The one more thing can be Laxmi Vilas Palace in Vadodara, if you add a night."),
      ],
    },
    {
      heading: "\"Ahmedabad airport or Mumbai airport?\"",
      blocks: [
        msg("Dubai flights from both cost the same. Which is easier from Navsari?"),
        p("**Our reply:** They are closer than you think: 242 km to Mumbai and about 276 to Ahmedabad. On paper, Mumbai wins. On a weekday evening, Ahmedabad's road is often more predictable."),
        table(
          ["Compare", "Mumbai airport", "Ahmedabad airport"],
          [
            ["Distance", "242 km", "276 km"],
            ["Usual time", "5 to 6 hours", "5 to 5.5 hours"],
            ["Sedan, both ways", "₹5,324", "₹6,072"],
            ["Main worry", "Traffic and rain near the city", "Longer drive"],
          ],
          "Fares are for distance only. Check Surat first; a direct flight from there beats both."
        ),
        p("Read the airport code as well. BOM is the older Mumbai airport. NMI is Navi Mumbai, about 262 km from here and on a different side of the city."),
      ],
    },
    {
      heading: "\"Car for four hours, inside Navsari\"",
      blocks: [
        msg("Bank, tailor, my sister's place in Vejalpore, then the temple. My knees are bad."),
        p("**Our reply:** Four hours will do it, and you only need to climb in and out where you want to stop. Autos are cheaper for a single short hop. A car makes sense from the third stop onwards."),
        table(
          ["Hire", "Suits"],
          [
            ["4 hours", "Errands, Dandi, or the old town with parents"],
            ["8 hours", "Surat and back, factory visits, two beaches"],
            ["12 hours", "Unai and Vansda, or a long day in Surat"],
          ],
          "Each hire comes with a kilometre limit. Extra time and distance are charged as written in the quote."
        ),
        p("We cover Lunsikui, Chhapra Road, Jalalpore, Vejalpore, Kabilpore, Eru, Sisodara and Maroli, along with villages around them."),
      ],
    },
    {
      heading: "\"It is raining hard. Are you still coming?\"",
      blocks: [
        msg("Water on our road in Jalalpore. Flight from Mumbai tonight."),
        p("**Our reply:** We will ring you at once, not an hour before pickup. The **Purna** runs beside the town, and low areas can go under water after heavy rain upstream."),
        p("On such days we may ask you to walk to a higher road, leave three hours earlier or accept a longer route. If the authorities close a road, it is closed for us also. Cars float sooner than people imagine. No flight is worth that."),
        p("Between June and September, put your airport ride in the diary with extra hours and book a ticket that can be changed."),
      ],
    },
    {
      heading: "\"I am travelling alone at night\"",
      blocks: [
        msg("22, female, landing in Surat at 11.50 pm. My parents are worried."),
        p("**Our reply:** Good, let us give them something to hold. Before landing, you and your parents both get the driver's name, photo if available, phone number and vehicle number."),
        ol(
          "Match the plate before you open the door.",
          "Ask the driver to say your name. Do not offer it first.",
          "Share your live location for the whole ride.",
          "Sit at the back and wear the belt.",
          "If something feels wrong, ask to stop at a lit petrol pump and call our office. In danger, dial 112."
        ),
        p("The driver waits until your door at home has opened. It takes two minutes, and he will not mind."),
      ],
    },
    {
      heading: "\"Another company is cheaper\"",
      blocks: [
        msg("They are saying ₹1,500 less for Mumbai. Why?"),
        p("**Our reply:** Maybe they are simply cheaper. Before you decide, put the same six questions to both of us."),
        ol(
          "Is toll included, for both directions?",
          "Is Maharashtra state tax included?",
          "How long will the driver wait at the airport free of charge?",
          "Is there a night charge?",
          "Which car exactly, and how old is it?",
          "What happens if I cancel?"
        ),
        p("If their written answers are better, take their car with our good wishes. If they answer only by voice and only \"no tension\", keep our number."),
      ],
    },
    {
      heading: "\"How many bags fit?\"",
      blocks: [
        table(
          ["Car", "People in comfort", "Large suitcases", "From"],
          [
            ["Sedan", "2 or 3", "2, more with a carrier", "₹11 per km"],
            ["SUV", "4 or 5", "3", "₹16 per km"],
            ["Innova Crysta", "5 or 6", "4 with the last row partly folded", "₹20 per km"],
            ["Tempo Traveller", "9 to 16", "Depends on the seating plan", "₹24 per km"],
          ],
          "A roof carrier must be requested while booking. In the rain, ask for a cover too."
        ),
        p("The couple in the photo at the top of this page show the simplest answer: two people, two big cases, one sedan with a carrier. Add a grandparent and a pram and you need the next size."),
      ],
    },
    {
      heading: "Now write yours: how to book a Navsari cab",
      blocks: [
        p("A good message is one line long. Copy this and change the words:"),
        p("**\"Navsari, Chhapra Road to Mumbai airport T2, 14 January, 3 pm, one way, 3 people, 4 bags.\"**"),
        p("Send it to **+91-9792-000-555** on WhatsApp or read it out on the phone. We answer with a car and a full fare. A 15% advance keeps the car for you, and the driver's details come before the journey."),
        p("If plans change, tell us as soon as you know; the cancellation terms are in the same quote. Write in Gujarati, Hindi or English, whichever comes naturally."),
      ],
    },
  ],
  faqs: [
    { question: "How far is Surat from Navsari by road?", answer: "About 35 km to central Surat. The drive takes around an hour, or up to an hour and a half in the evening rush." },
    { question: "What is the Navsari to Surat taxi fare?", answer: "Distance for the 70 km return comes to about ₹770 by sedan, ₹1,120 by SUV and ₹1,400 by Crysta. A minimum charge or an hourly package can apply to such a short trip." },
    { question: "How much is a cab from Mumbai airport to Navsari?", answer: "On a return basis, distance costs ₹5,324 by sedan, ₹7,744 by SUV and ₹9,680 by Innova Crysta for 484 km. One-way fares, toll and tax are quoted separately." },
    { question: "Can I book a one way Mumbai to Navsari taxi?", answer: "Yes, subject to availability on your date. Share the pickup area, time, passengers and bags for a one-way price." },
    { question: "How long is the drive from Navsari to Mumbai?", answer: "Around five hours to the airport area at night and up to six by day. South Mumbai can take half an hour to an hour longer." },
    { question: "Which airport is closest to Navsari?", answer: "Surat airport, 41 km away. Mumbai airport is about 242 km and Ahmedabad airport about 276 km." },
    { question: "What is the Navsari to Saputara taxi fare?", answer: "Around ₹2,750 by sedan, ₹4,000 by SUV and ₹5,000 by Crysta for 250 km both ways, plus the driver's allowance if you stay the night." },
    { question: "How do I reach Dandi from Navsari?", answer: "By road, 18 km, in about half an hour. A four hour cab covers the memorial, Saifee Villa and the beach." },
    { question: "Is the Dandi Salt Memorial open every day?", answer: "No, it is closed on Tuesdays. The website lists 9 am to 8 pm on other days, with last entry at 7.30 pm." },
    { question: "Can I visit Jamsetji Tata's house in Navsari?", answer: "Yes, entry is free. Published hours are Monday to Saturday, 10 am to 1 pm and 3 pm to 5 pm, with Sundays and public holidays closed." },
    { question: "Do you offer taxi service in Navsari at night?", answer: "Yes, for bookings made ahead. Airport and station pickups can be arranged at any hour." },
    { question: "Is there a van for 12 people from Navsari?", answer: "Yes, a Tempo Traveller from ₹24 per km or a Force Urbania quoted per trip. Tell us the luggage as well as the headcount." },
    { question: "What is not included in the per kilometre rate?", answer: "Toll, parking, state tax, driver allowance and extra waiting. Your written quote lists the ones that apply." },
    { question: "How early should I book a cab in Navsari?", answer: "One day is usually enough for local and Surat trips. For December airport pickups, Diwali week and long weekends, book one to two weeks ahead." },
  ],
}
