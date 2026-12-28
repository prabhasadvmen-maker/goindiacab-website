import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** One row of the price board: place, return km, then sedan, SUV and Crysta distance charges. */
const row = (place: string, km: number) => [place, String(km), inr(km * 11), inr(km * 16), inr(km * 20)]

const PIC: Record<"crysta" | "airport" | "group" | "snacks", GuestPhoto> = {
  crysta: {
    src: "/guest-photos/guests-with-driver-in-white-uniform-innova-crysta.jpg", width: 1200, height: 1500,
    caption: "Two guests and their driver before the morning start",
    alt: "Two smiling guests standing with a driver in a white uniform in front of a white Toyota Innova Crysta tourist taxi",
  },
  airport: {
    src: "/guest-photos/airport-night-pickup-toyota-guests-with-garlands.jpg", width: 1135, height: 1070,
    caption: "A night airport pickup, garlands included",
    alt: "Two guests in marigold garlands with their driver beside a white Toyota taxi at an airport at night",
  },
  group: {
    src: "/guest-photos/tour-group-with-garlands-beside-white-van.jpg", width: 1400, height: 1050,
    caption: "Eight travellers, one van, bags on the roof",
    alt: "Group of eight travellers wearing marigold garlands beside a white passenger van with luggage on the roof",
  },
  snacks: {
    src: "/guest-photos/snack-box-inside-group-van.jpg", width: 1000, height: 1333,
    caption: "Snacks packed for a group trip",
    alt: "Box of chips and moong dal packets next to the driver seat inside a group van",
  },
}

export const BHARUCH: CityPageData = {
  path: "/cab-service-in-bharuch",
  name: "Bharuch",
  state: "Gujarat",
  metaTitle: "Bharuch Cab Service ₹11/km: Ankleshwar, Dahej, Surat Taxi",
  metaDescription:
    "Cab service in Bharuch and Ankleshwar, day or night. Dahej, Surat, Vadodara, Statue of Unity and airport taxi. Sedan ₹11, SUV ₹16/km. Call 9792-000-555.",
  keywords: [
    "cab service in bharuch",
    "bharuch taxi service",
    "ankleshwar taxi service",
    "bharuch taxi",
    "bharuch cab services",
    "one way cab bharuch",
    "cab service in ankleshwar",
    "bharuch to statue of unity taxi",
    "bharuch to dahej taxi fare",
    "bharuch to ankleshwar taxi fare",
    "bharuch to vadodara taxi",
    "bharuch to surat airport taxi",
    "bharuch to ahmedabad airport taxi",
    "bharuch to mumbai airport taxi",
    "bharuch to mumbai cab",
    "ankleshwar to statue of unity taxi fare",
  ],
  heroHeading: "Bharuch Taxi Service: Ankleshwar, Dahej & Surat Cab",
  h1: "Bharuch Cab Service, Both Sides of the Narmada",
  h1Tagline: "Twenty-four hours of rides, from the 3 am flight run to the midnight call",
  intro:
    "Bharuch never quite sleeps. Factory buses roll before sunrise, trains to Mumbai and Delhi stop through the night, and somebody is always crossing the Narmada to be somewhere by nine. We have written this page like a clock. Go to the hour you need a car, and read what the ride costs, how long it takes and what usually goes wrong at that time of day.",
  quick: {
    q: "What does a cab service in Bharuch cost?",
    a: "For trips out of town, the rate is **₹11 a kilometre by sedan**, **₹16 by SUV** and **₹20 by Innova Crysta**. As examples, the return distance charge by sedan is about ₹990 to Dahej, ₹1,540 to Surat, ₹1,650 to Vadodara and ₹2,090 to the Statue of Unity. Your written quote then lists toll, parking, the driver's allowance and minimum billing, if any. For a Bharuch or Ankleshwar taxi, call or WhatsApp **+91-9792-000-555**.",
  },
  hero: PIC.crysta,
  photos: { 1: PIC.airport, 12: PIC.snacks, 24: PIC.group },
  layout: "route",
  route: {
    badge: "South Gujarat – Bharuch and Ankleshwar",
    cover: { src: PIC.crysta.src, alt: PIC.crysta.alt },
    newFleet: true,
    moreHref: "/cab-service-in-surat",
    moreLabel: "Surat cab service",
    ctaLabel: "Get a Bharuch Fare",
  },
  vehiclesTitle: "Cars and vans on call in Bharuch",
  faqTitle: "Asked on the phone, answered here",
  offers: ["Bharuch to Ankleshwar and Dahej taxi", "Bharuch to Statue of Unity taxi", "Bharuch to Surat and Vadodara cab", "Mumbai and Ahmedabad airport taxi", "Monthly plant and staff transport"],
  related: [
    { label: "Cab service in Vapi", href: "/cab-service-in-vapi", note: "for Daman, Silvassa and Mumbai" },
    { label: "Cab service in Surat", href: "/cab-service-in-surat", note: "70 km south" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "75 km north" },
    { label: "Cab service in Anand", href: "/cab-service-in-anand", note: "120 km, past Vadodara" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "185 km, for the airport" },
    { label: "Statue of Unity cab, Ekta Nagar", href: "/cab-service-in-ekta-nagar", note: "95 km, Statue of Unity" },
  ],
  sections: [
    {
      heading: "Before the clock starts: the fare board",
      blocks: [
        p("Distances below are to the place and back again, because the car has to come home too."),
        table(
          ["From Bharuch and back", "Km", "Sedan", "SUV", "Innova Crysta"],
          [
            row("Jhagadia GIDC", 50),
            row("Dahej", 90),
            row("Surat city", 140),
            row("Vadodara city", 150),
            row("Kavi Kamboi temple", 155),
            row("Vadodara airport", 160),
            row("Surat airport", 170),
            row("Statue of Unity", 190),
            row("Ahmedabad airport", 390),
            row("Mumbai airport", 660),
          ],
          "Distance charge only: ₹11, ₹16 and ₹20 per km. Toll, parking, driver allowance and minimum billing are separate."
        ),
        p("Short runs such as Jhagadia or Dahej are often charged as a half day or full day package, since the driver waits for you. If the package costs more than the figure above, that is the reason, and you will know it before you agree."),
      ],
    },
    {
      heading: "3 am: Bharuch to Mumbai airport taxi",
      blocks: [
        p("The street is empty, the suitcases are heavy and your flight is after lunch. Is three in the morning too early? For Mumbai, no. The airport is about 330 km away. Six to seven hours is normal, and the last forty kilometres can eat an hour alone."),
        ol(
          "Note the time your airline wants you at the counter.",
          "Go back seven hours for the drive.",
          "Go back one more hour for traffic, breakfast and a tyre that decides to misbehave."
        ),
        p("So a 3 pm international flight, with reporting at noon, means leaving at about 4 am. Leave at 3 if it is raining. Tell us which terminal is printed on the ticket, as the two are on different approach roads."),
        p("**Goes wrong at this hour:** passports left on the dining table. Check before the boot is closed, not at Vapi."),
      ],
    },
    {
      heading: "4.30 am: Bharuch to Ahmedabad airport taxi",
      blocks: [
        p("Ahmedabad's airport is close to 195 km north, and most of the way is expressway. Three and a half hours is a sensible allowance outside the rush. Leaving at half past four puts you there by eight, ahead of the worst city traffic."),
        p("Is Ahmedabad better than Mumbai? For many people in Bharuch it is: a shorter drive, a smaller airport and easier roads. Mumbai wins on the number of direct international flights. Work out the total, ticket and taxi together, before choosing."),
        p("If your flight is domestic, look at Surat and Vadodara as well. We come to them at four in the afternoon."),
      ],
    },
    {
      heading: "5.30 am: trains at Bharuch Junction",
      blocks: [
        p("Bharuch Junction is on the main line between Mumbai and Delhi. Trains arrive at all hours and many stop for just a couple of minutes. Be on the platform ten minutes ahead, with your coach position known."),
        p("Coming in by train? Share the train number, and not just the time. The driver can then follow a late running service. Agree on one exit and stand there. The road outside is crowded with autos, so \"near the station\" is not a meeting point."),
        p("Some fast trains stop at Ankleshwar, Surat or Vadodara instead. A cab can join you to any of these, and sometimes that is quicker than waiting for a slow connection."),
      ],
    },
    {
      heading: "6 am: Bharuch to Statue of Unity taxi",
      blocks: [
        p("This is the best morning drive in the district. The statue at Ekta Nagar is about 95 km from Bharuch by way of Rajpipla, with fields first and low hills later. Allow two hours and a quarter."),
        table(
          ["Clock", "A comfortable day at the statue"],
          [
            ["6.00", "Pick up in Bharuch or Ankleshwar"],
            ["7.30", "Tea in Rajpipla"],
            ["8.30", "Reach the parking area and take the shuttle"],
            ["9.00 to 12.00", "Museum, viewing gallery and river view"],
            ["12.00 to 1.30", "Lunch and rest"],
            ["1.30 to 4.30", "Valley of Flowers, zoo or children's park"],
            ["7.00", "Home, or later if you stay for the evening show"],
          ],
          "Buy the timed gallery ticket online first. Mondays are normally closed."
        ),
        p("The return distance charge is ₹2,090 by sedan, ₹3,040 by SUV and ₹3,800 by Crysta. The Ankleshwar to Statue of Unity taxi fare is close to this, as the distance is about the same."),
        p("**Goes wrong at this hour:** arriving without a gallery ticket on a Sunday. The car cannot fix that."),
      ],
    },
    {
      heading: "6.30 am: Bharuch to Dahej taxi for the first shift",
      blocks: [
        p("Dahej is 45 km west, on the Gulf of Khambhat. It has a port, a special economic zone and a long row of chemical and petroleum plants. Shift traffic is heavy in the morning and again in the evening. An hour is usual. An hour and a half is not rare."),
        p("The Bharuch to Dahej taxi fare begins at ₹990 for the 90 km return by sedan, before waiting. A visitor who needs the car until evening should take a day package."),
        h3("Take these with you"),
        p("Photo identity card, the name and phone number of your host, closed shoes and any safety training slip. Some plants do not allow outside cars past the gate. The driver parks nearby and returns when you ring."),
        p("Planning to catch a ferry to Bhavnagar from Dahej? Do not rely on old web pages. That sailing has been reported as suspended, so check with the operator first."),
      ],
    },
    {
      heading: "8 am: Ankleshwar taxi service",
      blocks: [
        p("Ankleshwar is only 13 km from Bharuch, but it is a city of its own with one of Asia's larger chemical estates. Our cab service in Ankleshwar covers the station, GIDC, Valia Chowkdi, Rajpipla Chowkdi, Kosamadi and Gadkhol, with Panoli a little to the south."),
        p("People often search for the Bharuch to Ankleshwar taxi fare and expect a per km answer. On such a short trip the kilometres hardly matter: 26 km there and back would be ₹286 by sedan, and no driver can cross town, wait and return for that. A local package or a fixed drop price is the realistic figure."),
        p("For one person with a small bag, an auto or a local bus is cheaper, and we will say so. Take a cab when you have several stops, visitors to impress or a time you cannot miss."),
      ],
    },
    {
      heading: "9 am: which bridge over the Narmada?",
      blocks: [
        p("Every cab in this area lives by the river crossings, so here is what each one is for."),
        table(
          ["Crossing", "Good to know"],
          [
            ["Narmada Maiya Bridge", "The city link between Bharuch and Ankleshwar, opened in 2021. Heavy vehicles have been barred, cars are allowed"],
            ["Golden Bridge", "The iron bridge of 1881. Closed to traffic in 2023 over safety concerns; admire it from the bank"],
            ["Highway bridges", "For through traffic between Vadodara and Surat. Repairs here can cause long queues"],
            ["Expressway bridge", "On the Delhi to Mumbai Expressway, useful only if its exits suit your address"],
          ],
          "Restrictions change. Your driver checks on the day."
        ),
        p("For meetings before ten on the opposite bank, add thirty minutes. If a bridge is under repair, add an hour and start with a full bottle of water."),
      ],
    },
    {
      heading: "9.30 am: Bharuch to Vadodara taxi",
      blocks: [
        p("Vadodara is 75 km north. On a clear road that is about an hour and a half to the city centre, or a little less by expressway if you start near its entry. The return charge is ₹1,650 by sedan, ₹2,400 by SUV and ₹3,000 by Crysta."),
        p("Typical errands are a university admission, a visa or passport appointment, a hospital visit or a day of shopping. Start with the errand that has a fixed time. Then tell the driver the other stops in one message, and he will arrange them so that you do not cross the city twice."),
        p("A Bharuch to Vadodara cab can also drop you there one way. See the seven o'clock section before you decide."),
      ],
    },
    {
      heading: "10 am: a morning in old Bharuch",
      blocks: [
        p("Greek and Roman traders knew this port as Barygaza. Two thousand years later, most highway travellers know it only as a traffic jam. They are missing a good morning."),
        h3("The old town on foot"),
        p("Get down near the fort hill and walk. Narrow lanes lead past wooden houses to the Jama Masjid, with its finely carved pillars and ceilings. The river opens out below."),
        h3("Bhrigu Rishi temple"),
        p("The city is said to take its name from the sage Bhrigu. His temple stands by the river near Dandia Bazaar and is peaceful before noon."),
        h3("Golden Bridge viewpoint"),
        p("Best in the last hour of light, when the iron really does turn gold."),
        h3("One thing to carry home"),
        p("Bharuch is known for khari sing, its salted peanuts, and for Sujani, a soft quilt woven by hand with pockets of cotton. Very few weavers remain, so buy from one if you get the chance."),
        p("A four hour local hire covers all of this with time for tea."),
      ],
    },
    {
      heading: "11 am: hospital and clinic visits",
      blocks: [
        p("Morning outpatient hours are crowded in both Bharuch and Ankleshwar. Parking near the bigger hospitals is worse. Being dropped at the door, with the car waiting elsewhere, is half the comfort of a taxi."),
        p("Patients referred to Vadodara or Surat should book a car for the day. Reports take the time they take. Carry the old file, a shawl for cold waiting rooms and some food that does not need reheating. Ask for a car with a low step if knees are the problem."),
        p("In an emergency, do not wait for a taxi from us or anyone else. Call 108."),
      ],
    },
    {
      heading: "12 noon: Bharuch to Surat taxi",
      blocks: [
        p("Surat is about 70 km south. The clock says an hour and a half, though the Kamrej side can add to it. The return distance charge comes to ₹1,540 by sedan, ₹2,240 by SUV and ₹2,800 by Crysta."),
        p("Noon is actually a clever time to go. Office traffic has thinned, textile markets are open and you will be out again before the evening rush if you are quick. Shoppers should keep the boot empty on the way there. Everyone buys more than they planned."),
        p("Diamond and textile offices rarely have visitor parking. Give the driver a call ten minutes before you finish. For rides within the city, see our [Surat cab page](/cab-service-in-surat)."),
      ],
    },
    {
      heading: "1 pm: where to stop for lunch",
      blocks: [
        p("The national highway around Bharuch is lined with big restaurants, from Gujarati thali halls to Punjabi dhabas with parking for fifty cars. Choose one where families are eating and the tables turn over fast."),
        p("In winter, look for ponk, tender green sorghum served with sev and lemon. It is a South Gujarat speciality and disappears by the end of the season. Surti locho and khaman are easier to find all year."),
        p("Your driver needs a meal and twenty minutes' rest too, especially on a Mumbai or Ahmedabad run. It is the cheapest safety feature on the road."),
      ],
    },
    {
      heading: "2 pm, or whenever the tide says: Stambheshwar Mahadev",
      blocks: [
        p("At Kavi Kamboi, about 78 km from Bharuch beyond Jambusar, a small Shiva temple stands on the shore. At high tide, the sea covers it. At low tide, the water draws back and you can walk in for darshan."),
        p("The timing moves every day with the moon, so nobody can print a fixed hour for you. Do it in this order:"),
        ol(
          "Check the day's tide and darshan time with the temple.",
          "Plan to arrive an hour before the water covers the shrine, never at the last minute.",
          "Book the cab to fit that time, even if it means leaving at five in the morning."
        ),
        p("Leave the shore when the temple staff ask you to. The Gulf of Khambhat has some of the strongest tides in the country, and the water comes in faster than it looks."),
      ],
    },
    {
      heading: "3 pm: Kabirvad and Shuklatirth",
      blocks: [
        p("**Kabirvad** is an island in the Narmada, about 18 km from the city, covered by a banyan tree so old and wide that it looks like a small forest. The saint Kabir is remembered here. A boat takes you across from the bank. Services depend on water level and weather, and life jackets are worth insisting on."),
        p("**Shuklatirth**, close by, is a riverside pilgrimage village with a fair around Kartik Purnima. On fair days, cars stop well short of the river."),
        p("The two make an easy afternoon, with the car back in Bharuch by seven. Swimming in the Narmada is not a good idea at either place. The bed drops suddenly, and water released upstream can raise the level without much warning."),
      ],
    },
    {
      heading: "4 pm: Bharuch to Surat airport taxi, or Vadodara airport?",
      blocks: [
        p("For evening domestic flights, you have two airports at nearly the same distance."),
        table(
          ["Question", "Surat airport", "Vadodara airport"],
          [
            ["How far?", "about 85 km", "about 80 km"],
            ["How long?", "2 hours", "1 hour 45 minutes"],
            ["Slowest part", "Crossing Surat city", "Entry into Vadodara at peak time"],
            ["Return charge, sedan", inr(170 * 11), inr(160 * 11)],
            ["Better for", "Homes and plants in Ankleshwar and Panoli", "Homes on the Bharuch side"],
          ],
          "Flights change with the season. Check the airline before you fix the cab."
        ),
        p("Which should you choose? Take whichever has the flight you want at a decent price. The taxi difference is about a hundred rupees, so it should not decide anything."),
        p("For an arrival, send the flight number. The driver watches the landing time and waits at the exit you both agreed on."),
      ],
    },
    {
      heading: "5 pm: auditors, engineers and overseas buyers go home",
      blocks: [
        p("Plants in Ankleshwar, Panoli, Jhagadia, Vilayat and Dahej receive visitors every working day. Most of them have the same evening problem: the audit runs late, and the flight does not."),
        p("Set a leaving time in the morning and write it on the meeting agenda. For a 9 pm flight from Ahmedabad, the car must roll out of Ankleshwar by three. For Vadodara or Surat, five is safe. If the closing meeting is still going, someone has to be brave."),
        h3("For the company's travel desk"),
        p("We can quote a monthly rate for regular cars, put your cost centre on each bill and send one statement. Give us a single contact who can approve overtime, or the driver will be asked to decide, which is fair to nobody."),
      ],
    },
    {
      heading: "6 pm: the hour to avoid",
      blocks: [
        p("If your plans can move, move them away from six. Shifts change, trucks fill the highway and both ends of the city bridge slow down together. A crossing that took fifteen minutes at noon may take fifty."),
        p("When you cannot avoid it, start with the river crossing and do your shopping on the far side afterwards. In the rains, ask the driver about waterlogging near the underpasses before you leave."),
      ],
    },
    {
      heading: "7 pm: do you need a one way cab from Bharuch?",
      blocks: [
        p("Evening is when people ring to ask this, usually with a bag already packed. A one way cab from Bharuch makes sense for airports, for a transfer to a new city or when somebody else is driving you back."),
        p("Expect the price to sit between half of the return and the whole of it. Popular directions such as Surat, Vadodara and Ahmedabad are easier, because the driver has a better chance of finding a passenger home. Remote places cost nearly the same as a return."),
        p("Ask three questions of any operator, including us. Is toll inside this price? Will the car on the bill be the car at my door? What happens if my train is cancelled?"),
      ],
    },
    {
      heading: "8 pm: family from London, Leicester or Johannesburg",
      blocks: [
        p("Villages around Bharuch have relatives all over Britain, southern Africa and North America, and in winter the evening flights bring them home. A Mumbai landing at eight means reaching Bharuch after three in the morning. That is hard on children and harder on grandparents."),
        p("Consider a night near the airport and a fresh start at six. If you would rather drive straight through, take a Crysta, keep one seat empty for bags and let the driver stop when he asks to."),
        p("For the weeks that follow, a car by the day is simpler than a new booking every morning. Tankaria, Amod, Jambusar, Hansot and Valia can all be served from one base."),
      ],
    },
    {
      heading: "9 pm: garba, dinners and late returns",
      blocks: [
        p("During Navratri, local cars are booked out by the afternoon. Reserve a few days ahead and choose a pickup spot two lanes away from the ground, where a car can actually stand."),
        p("For dinners and company evenings, tell us the latest possible finish, not the hopeful one. Night charges, if any, start at the hour shown in your quote. The driver will wait, but he should not have to guess."),
      ],
    },
    {
      heading: "10 pm: Bharuch to Mumbai cab, by night or by day?",
      blocks: [
        p("The road is cooler and quieter after ten, which makes night driving to Mumbai tempting. Lorries, however, own the highway at that hour, and anyone's attention drops between two and five."),
        table(
          ["", "Leave 10 pm", "Leave 5 am"],
          [
            ["Reach Mumbai", "Around 5 am", "Around noon"],
            ["Traffic at the end", "Light", "Moderate to heavy"],
            ["Tiredness", "High for everyone", "Low"],
            ["Good for", "An early flight", "Families and first-time visitors"],
          ],
          "Based on roughly 335 km and two short stops."
        ),
        p("We prefer the morning. If it must be the night, book early enough for the driver to sleep in the afternoon, and do not refuse the tea break. For one person without much luggage, an overnight train is still the best value."),
      ],
    },
    {
      heading: "11 pm: when something goes wrong",
      blocks: [
        p("Tyres burst, trains get cancelled and phones die. Good planning is mostly about the next ten minutes."),
        h3("If the car stops"),
        p("Get everyone behind the barrier, away from traffic, with the hazard lights on. Then ring us. We will look for a replacement or the fastest safe way to move you on, and tell you honestly how long it may take."),
        h3("If you left something behind"),
        p("Call the driver at once, then the office. Tell us the seat you were in. Things found soon are easy to return, while things reported a week later often are not."),
        h3("If you feel unsafe"),
        p("Say so and ask the driver to stop at a lit place with people. Dial 112 for the police. Before any night ride, share the car number with someone at home."),
      ],
    },
    {
      heading: "12 midnight: booking tomorrow's cab",
      blocks: [
        p("You can message us now. Send this and go to sleep:"),
        ol(
          "Pickup address, with a landmark or live location.",
          "Where you are going and whether you are coming back.",
          "Date, time and the reason if there is a deadline.",
          "People, children and bags.",
          "A second phone number."
        ),
        p("We reply with the car, the amount and what is not included. A 15% advance holds the booking. Before the ride, you get the driver's name, number and vehicle details. For anything within the next three hours, ring instead: **+91-9792-000-555**."),
      ],
    },
    {
      heading: "Outside the clock: choosing the right size",
      blocks: [
        p("Count heads, then count bags, then look at the longest pair of legs."),
        table(
          ["Your group", "Our suggestion", "From"],
          [
            ["1 to 3, light bags", "Sedan", "₹11 per km"],
            ["4 or 5, or 3 with big suitcases", "SUV", "₹16 per km"],
            ["Up to 6, or parents who want comfort", "Innova Crysta", "₹20 per km"],
            ["9 to 16", "Tempo Traveller", "₹24 per km"],
            ["A team or family wanting a smoother van", "Force Urbania", "Quoted per trip"],
          ],
          "Starting rates. Availability is confirmed when you book."
        ),
      ],
    },
    {
      heading: "Outside the clock: two and three day trips",
      blocks: [
        p("**Hills:** Saputara, 210 km away, has a lake, a ropeway and cool evenings. One night is enough, two are better. The final climb has bends, so go easy on breakfast."),
        p("**Temples:** Trimbakeshwar and Shirdi can be joined in three days through Nashik. Shirdi alone is about 370 km, and nobody enjoys doing it both ways in one day."),
        p("**Sea:** Daman is 175 km down the highway. Check hotel prices, as weekends fill with visitors from Surat and Mumbai."),
        p("**Dakor and Vadtal:** these pair well with a night in Vadodara or Anand. The [Anand taxi guide](/cab-service-in-anand) has temple timings and full moon advice."),
        p("On overnight trips, each day usually carries a minimum distance and a driver allowance. Ask for the numbers in rupees, not as \"extra as applicable\"."),
      ],
    },
    {
      heading: "Outside the clock: which month to come",
      blocks: [
        table(
          ["Months", "What it feels like", "Our advice"],
          [
            ["November to February", "Clear, pleasant, busy", "Book weekends early"],
            ["March to mid June", "Hot and sticky", "Travel before ten or after five"],
            ["Mid June to September", "Green, wet, slow", "Check river and road news daily"],
            ["October", "Warm, with festivals", "Reserve for Navratri and Diwali"],
          ]
        ),
        p("When the Sardar Sarovar dam releases water, low areas along the Narmada can flood even on a dry day in Bharuch. Follow the district administration's notices. If they say stay away from the banks, we will not drive you there."),
      ],
    },
    {
      heading: "A fair word about choosing us",
      blocks: [
        p("Several good taxi operators work in Bharuch and Ankleshwar. Compare at least two. The lowest number on the phone is not always the lowest number at the end, so put both quotes side by side and look for toll, night charge, waiting and driver allowance."),
        p("What you should get from any Bharuch taxi service is simple: a commercial number plate, a driver who has rested, working belts and air conditioning, and a bill that matches the quote. If we cannot provide a suitable car at your hour, we will tell you quickly, so that you still have time to find one."),
      ],
    },
  ],
  faqs: [
    { question: "How do I book a cab service in Bharuch?", answer: "Call or WhatsApp +91-9792-000-555 with the pickup point, destination, time, passengers and bags. You receive a written fare, and a 15% advance confirms the car." },
    { question: "What is the Bharuch to Dahej taxi fare?", answer: "The 90 km return works out to about ₹990 by sedan, ₹1,440 by SUV and ₹1,800 by Innova Crysta. Waiting or a day package is charged on top." },
    { question: "What is the taxi fare from Bharuch to Ankleshwar?", answer: "The cities are only about 13 km apart, so the ride is priced as a fixed drop or a local package and not by kilometres. Ask for the exact figure with your two addresses." },
    { question: "How far is the Statue of Unity from Bharuch?", answer: "About 95 km through Rajpipla, or a little over two hours by car. The site is normally closed on Mondays." },
    { question: "Is there a taxi service in Ankleshwar too?", answer: "Yes. We pick up from Ankleshwar station, GIDC and nearby areas, and from Panoli and Jhagadia with advance booking." },
    { question: "Which airport is nearest to Bharuch?", answer: "Vadodara, at about 80 km, and Surat, at about 85 km, are almost equally near. Ahmedabad is about 195 km away and Mumbai about 330 km." },
    { question: "How much is a Bharuch to Mumbai airport taxi?", answer: "On a 660 km return basis, the distance charge is ₹7,260 by sedan, ₹10,560 by SUV and ₹13,200 by Innova Crysta, plus toll and allowances. Ask for the one-way price if you only need a drop." },
    { question: "How long does Bharuch to Surat take by cab?", answer: "About an hour and a half for 70 km. Allow two hours in the evening or if there are repairs on the highway." },
    { question: "Can I get a one way cab from Bharuch to Vadodara?", answer: "Yes. The fare depends on the hour and the exact addresses, and it is confirmed in writing before the ride." },
    { question: "Can cars use the Golden Bridge in Bharuch?", answer: "It was closed to vehicles and pedestrians in 2023 for safety. Cars use the Narmada Maiya Bridge or the highway bridges." },
    { question: "What is the right time to visit Stambheshwar Mahadev temple?", answer: "Only at low tide, which changes daily. Confirm the darshan time with the temple before booking a cab." },
    { question: "Do you provide cabs for companies in Dahej and Ankleshwar?", answer: "Yes, for single visits, visitors' airport transfers and monthly staff travel with one consolidated bill." },
    { question: "Are cabs available in Bharuch at night?", answer: "Yes, if reserved in advance. Any night charge and its starting hour are written in the quote." },
    { question: "Which vehicle is best for ten people from Bharuch?", answer: "A Tempo Traveller from ₹24 per km, or a Force Urbania quoted per trip for a smoother ride." },
  ],
}
