import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { WA } from "@/src/data/enUsCluster/shared"

const guest = (file: string, width: number, height: number, caption: string, alt: string) => ({ src: `/guest-photos/${file}.jpg`, width, height, caption, alt })

export const charDham: ClusterPage = {
  slug: "char-dham-yatra-from-singapore",
  navTitle: "Char Dham Yatra from Singapore",
  navNote: "Season, registration, 12-day route, car fares and altitude planning",
  metaTitle: "Char Dham Yatra from Singapore – Car from ₹11/km",
  metaDescription: "Plan Char Dham Yatra from Singapore: season, registration, visa, 12-day road plan from Delhi, car fares from ₹11/km and advice for elders.",
  h1: "Char Dham Yatra from Singapore",
  h1Tagline: "Season, Route and Car Planning for Families",
  ctaHeading: "Plan your yatra car from Delhi",
  primaryKeyword: "char dham yatra from singapore",
  intro: "For many Hindu families in Singapore, the four Himalayan shrines of **Yamunotri, Gangotri, Kedarnath and Badrinath** are the journey of a lifetime. It is also a demanding one, with long mountain roads, high altitude and a short season. This guide is written for planning from Singapore. [Share your dates](" + WA + ") when you are ready.",
  quick: {
    q: "How can I do Char Dham Yatra from Singapore?",
    a: "Fly to Delhi with an Indian **e-Visa** (or your OCI card), **register** for the yatra on the Uttarakhand government portal, and travel by road for about **10 to 12 days** between roughly **May and October**, when the temples are open. A private car from Delhi is billed from **₹11 per km** for a sedan; the circuit is about **1,800 to 2,100 km**.",
  },
  photos: [
    guest("haridwar-har-ki-pauri-ghat-and-clock-tower-crowds", 1400, 1000, "Har Ki Pauri, Haridwar", "Pilgrims along the Ganges at Har Ki Pauri with the Haridwar clock tower, where many yatras begin"),
    guest("rishikesh-laxman-jhula-bridge-over-the-ganga", 1250, 834, "The Ganges at Rishikesh", "Suspension bridge over the Ganges at Rishikesh on the road to the Char Dham"),
    guest("haridwar-ganga-aarti-priests-with-flames-at-dusk", 719, 479, "Evening Ganga Aarti, Haridwar", "Priests holding flames during the evening Ganga Aarti at Haridwar"),
  ],
  photoAt: [3, 9],
  sections: [
    {
      heading: "What the Char Dham Yatra involves",
      blocks: [
        p("The four shrines sit high in the Garhwal Himalaya of Uttarakhand. By custom the pilgrimage runs from west to east: **Yamunotri**, the source area of the Yamuna; **Gangotri**, linked with the descent of the Ganga; **Kedarnath**, one of the twelve Jyotirlingas of Shiva; and **Badrinath**, the seat of Vishnu."),
        table(
          ["Dham", "Approx. altitude", "Road or walk", "Base place"],
          [
            ["Yamunotri", "about 3,290 m", "Walk of about 5–6 km", "Janki Chatti"],
            ["Gangotri", "about 3,400 m", "Road reaches the temple town", "Gangotri"],
            ["Kedarnath", "about 3,580 m", "Trek of about 16 km or more; helicopter option", "Sonprayag and Gaurikund"],
            ["Badrinath", "about 3,100 m", "Road reaches the temple town", "Badrinath"],
          ],
          "Altitudes and walking distances are approximate; routes can change after landslides or repairs."
        ),
        p("This is not a sightseeing circuit with a temple at each end. The road itself is long and winding, days start early and weather decides more than your itinerary does. Families who plan with that in mind tend to come home content."),
      ],
    },
    {
      heading: "When the yatra is open, and choosing your dates",
      blocks: [
        p("The temples close for winter under snow and reopen in spring. Opening dates are announced each year according to the religious calendar, usually from late April or May, and closing falls around late October or November. Do not buy flights from Singapore on an assumed date; wait for the announcement or leave a margin."),
        table(
          ["Period", "What to expect", "Suits"],
          [
            ["Opening weeks to June", "Very large crowds, long queues, cool hills", "Families tied to June school holidays"],
            ["July to August", "Monsoon rain, landslides, road closures", "Only very flexible travellers"],
            ["September", "Clearer skies, thinner crowds", "Elders and first-timers"],
            ["October", "Cold nights, shorter days", "Well-equipped travellers who dislike queues"],
          ],
          "A general pattern. Weather differs each year."
        ),
        p("The Singapore June holiday is tempting, but it is also the busiest stretch on the mountain roads. If your family can travel in September, you will usually find the journey calmer and the queues shorter."),
      ],
    },
    {
      heading: "Visa, OCI and registration from Singapore",
      blocks: [
        p("Two separate permissions are involved. The first lets you enter India; the second lets you join the yatra."),
        h3("Entering India"),
        p("Singapore citizens need a visa before flying; the e-Tourist Visa is the usual route and OCI card holders do not need a new one. Fees, the four-day rule and the arrival card are explained in our [India visa guide for Singaporeans](/en-sg/india-visa-first-trip-guide-for-singaporeans)."),
        h3("Registering for the yatra"),
        p("The Uttarakhand government requires pilgrims to register, including foreign nationals. The official portal is **registrationandtouristcare.uk.gov.in**, which has a sign-in option for foreign pilgrims. Keep the registration letter printed and on your phone, and check the portal for the current rules on dates, documents and darshan slots."),
        h3("Temple entry rules"),
        p("Temple committees have discussed and announced rules about who may enter certain shrines. If anyone in your group is not Hindu, check the current position with the official temple committee before you book flights, so that nobody is turned back at the door."),
        ol(
          "Fix a travel window after the season dates are announced.",
          "Apply for the e-Visa, or check your OCI details.",
          "Register every traveller on the Uttarakhand portal.",
          "Book helicopter tickets for Kedarnath only through official channels, if you need them.",
          "Arrange the car and the night stops."
        ),
      ],
    },
    {
      heading: "A 12-day road plan from Delhi",
      blocks: [
        p("This plan starts at Delhi Airport and keeps the first days gentle. It assumes a night to recover after the flight from Changi."),
        table(
          ["Day", "Route", "Night halt", "Notes"],
          [
            ["1", "Arrive Delhi", "Delhi", "Rest; buy anything forgotten"],
            ["2", "Delhi to Haridwar", "Haridwar", "Evening Ganga Aarti"],
            ["3", "Haridwar to Barkot", "Barkot", "First mountain day"],
            ["4", "Yamunotri darshan and back", "Barkot", "Walk, pony or palki from Janki Chatti"],
            ["5", "Barkot to Uttarkashi", "Uttarkashi", "Kashi Vishwanath temple"],
            ["6", "Gangotri darshan and back", "Uttarkashi", "Dress warmly"],
            ["7", "Uttarkashi to Guptkashi", "Guptkashi", "Long drive"],
            ["8", "Sonprayag, Gaurikund, up to Kedarnath", "Kedarnath", "Start very early"],
            ["9", "Darshan and descend", "Guptkashi", "Rest tired legs"],
            ["10", "Guptkashi to Badrinath", "Badrinath", "Scenic and long"],
            ["11", "Badrinath darshan, drive down", "Rudraprayag or Srinagar", "Visit Mana if time allows"],
            ["12", "Return via Rishikesh towards Delhi", "Delhi or Haridwar", "Traffic near the plains"],
          ],
          "An outline, not a timetable. Police and weather can change any day."
        ),
        p("Add a spare day or two before your return flight. A closed road for a few hours is common in the hills, and a tight connection turns a delay into a missed flight to Singapore."),
        p("For published detail on each variation, see [Delhi to Char Dham Yatra taxi](/delhi-to-char-dham-yatra-taxi) and the [Char Dham route map](/char-dham-yatra-route-map)."),
      ],
    },
    {
      heading: "Shorter options: Do Dham or a helicopter leg",
      blocks: [
        p("Not every family can take twelve days. There are honest ways to shorten the journey without pretending the mountains are smaller than they are."),
        table(
          ["Option", "Days from Delhi", "Approx. km", "Trade-off"],
          [
            ["Full Char Dham by road", "10–12", "1,800–2,100", "Complete yatra, most time"],
            ["Do Dham: Kedarnath and Badrinath", "7–8", "1,200–1,300", "Two shrines, less walking overall"],
            ["One Dham: Badrinath", "4–5", "1,050–1,100", "Road all the way; good for elders"],
            ["Helicopter for Kedarnath", "Saves a day or so", "Road portion unchanged", "Weather cancellations; limited seats"],
          ],
          "Approximate road distances."
        ),
        p("Helicopter services are operated by approved companies and booked through official systems that open in phases. Beware of agents and messages that promise guaranteed seats for an extra payment; fraud around yatra helicopter booking is widely reported. A car operator, including us, cannot create a seat that the official system has not issued."),
      ],
    },
    {
      heading: "What the car costs",
      blocks: [
        table(
          ["Vehicle", "Seats", "Rate per km", "Distance charge for about 2,000 km"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "about ₹22,000"],
            ["Ertiga", "6", "₹14", "about ₹28,000"],
            ["Innova Crysta", "6–7", "₹16", "about ₹32,000"],
          ],
          "Distance charge only. A hill-route or season surcharge may apply; driver allowance, tolls, parking, state tax and GST are extra."
        ),
        p("Your written quote is the figure that counts. The final bill follows actual kilometres, so a detour around a landslide changes the total. Ask how detours and extra halt days are charged before you leave Delhi."),
        h3("Not part of the car fare"),
        ol(
          "Hotels, ashram rooms or guest houses.",
          "Meals for your group.",
          "Pony, palki or porter at Yamunotri and Kedarnath.",
          "Local shared jeeps where private cars are not allowed, such as between Sonprayag and Gaurikund.",
          "Helicopter tickets and special puja or darshan fees."
        ),
      ],
    },
    {
      heading: "Which vehicle for the mountain roads",
      blocks: [
        p("A small saving on the vehicle feels very different after eight hours of hairpin bends. Choose for the longest day, not the shortest."),
        table(
          ["Group", "Suggested car", "Why"],
          [
            ["2 adults with light bags", "Sedan", "Lowest cost; less ground clearance"],
            ["3–4 adults", "Ertiga or Innova Crysta", "Room for bags and warm clothes"],
            ["Elders in the group", "Innova Crysta", "Higher seats, easier entry, steadier ride"],
            ["8 to 26 pilgrims", "Tempo Traveller", "One vehicle, one schedule"],
          ],
          "Vehicle availability in peak season is limited; book early."
        ),
        p("See [Innova Crysta for Char Dham](/char-dham-yatra-innova-crysta-taxi) or the [Tempo Traveller option](/char-dham-yatra-tempo-traveller)."),
      ],
    },
    {
      heading: "Altitude, health and travelling with elders",
      blocks: [
        p("Singapore sits at sea level and is warm every day of the year. The shrines are above 3,000 metres, where nights can be near freezing and the air holds noticeably less oxygen. This is the part of planning that deserves the most honesty."),
        ol(
          "See your doctor before booking, especially for heart, lung, blood pressure or diabetes concerns.",
          "Ask whether your medicines or doses need attention at altitude.",
          "Carry at least two weeks of prescription medicines with a doctor's note.",
          "Walk regularly in the months before, including stairs.",
          "Do not hurry uphill; rest often and drink water.",
          "Descend and seek help if anyone has severe headache, breathlessness at rest, chest pain or confusion."
        ),
        p("Buy travel insurance that covers hospital care and evacuation at altitude, and read the policy wording, because some exclude high-altitude treks or pre-existing conditions. Medical posts exist along the route but are not a substitute for preparation."),
        h3("If a grandparent cannot walk far"),
        p("Ponies and palkis serve Yamunotri and Kedarnath, and helicopters serve Kedarnath. Badrinath and Gangotri are reached by road. There is no shame in choosing the two road shrines and offering prayers for the others from a distance."),
      ],
    },
    {
      heading: "Packing from tropical Singapore",
      blocks: [
        table(
          ["Carry", "Reason"],
          [
            ["Thermal inners, fleece, padded jacket", "Cold mornings at every shrine"],
            ["Waterproof jacket or poncho", "Sudden rain"],
            ["Broken-in walking shoes with grip", "Wet, uneven paths"],
            ["Woollen cap, gloves, warm socks", "Kedarnath and Badrinath nights"],
            ["Torch and power bank", "Power cuts and pre-dawn starts"],
            ["Printed registration, visa and ID", "Checkpoints on the route"],
            ["Cash in rupees", "Cards and networks are unreliable in places"],
          ],
          "Keep a small daypack separate from the main luggage."
        ),
        p("Many Singapore homes have no heavy woollens. Buying them in Delhi or Haridwar is easy and saves suitcase space on the flight out."),
      ],
    },
    {
      heading: "Food, stays and connectivity on the route",
      blocks: [
        p("Vegetarian food is the norm along the yatra. Meals are simple: rice, dal, roti, vegetables, tea. Jain travellers should carry some supplies and speak to hotels in advance. Choose freshly cooked hot dishes and sealed or boiled water."),
        p("Accommodation ranges from comfortable hotels in Haridwar to very basic rooms near the shrines. Rooms in peak weeks go months ahead, and the car is only useful if you have somewhere to sleep at the end of the day. Book nights in the order of your itinerary and keep cancellation terms in mind."),
        p("Mobile signal drops in many valleys. Tell family in Singapore that silence for some hours is normal, and agree a time each evening to check in, remembering Singapore is two and a half hours ahead."),
      ],
    },
    {
      heading: "On the road: rules your driver follows",
      blocks: [
        p("Hill driving in Uttarakhand has its own discipline. Police may restrict vehicle movement at night on mountain stretches, hold traffic at barriers during landslides or limit numbers moving towards a shrine. Your driver will follow those orders even when it disrupts the plan, and he should."),
        ol(
          "Start early so that mountain driving finishes before dark.",
          "Sit on the side where you feel less carsick and look ahead, not at a phone.",
          "Carry something for motion sickness if your doctor agrees.",
          "Never ask the driver to overtake or drive faster to make a darshan slot.",
          "Allow him a proper night's rest."
        ),
        p("We send the driver's name, number and car details before pickup. Ask for a driver with hill experience and tell us if you need one comfortable speaking English."),
      ],
    },
    {
      heading: "Flights and arrival: joining the plan to Delhi",
      blocks: [
        p("Flights from Changi to Delhi take about five and a half to six hours, and India is two and a half hours behind Singapore. Landing late at night and driving straight into the hills is a poor idea: tired pilgrims become unwell pilgrims. Sleep first."),
        p("We can meet you at Terminal 3, take you to your hotel and begin the yatra next morning. Families who prefer to shorten the highway leg can take a morning train to Haridwar and start by car from there with our [Haridwar to Char Dham service](/haridwar-to-char-dham-yatra-taxi)."),
        p("After the yatra, some add a day in Delhi or Agra. Our [Taj Mahal day trip guide](/en-sg/taj-mahal-day-trip-from-delhi) and [Golden Triangle guide](/en-sg/golden-triangle-tour-with-driver-from-singapore) help with that."),
      ],
    },
    {
      heading: "Common planning mistakes",
      blocks: [
        ol(
          "Booking return flights with no spare day.",
          "Assuming last year's opening date.",
          "Forgetting registration until arrival.",
          "Taking elders without a medical check.",
          "Paying unknown agents for helicopter seats.",
          "Packing for Singapore weather.",
          "Choosing the smallest car to save money and suffering on day three."
        ),
        p("None of these is difficult to avoid if you start three to six months ahead. A short message with your family's ages, fitness and dates lets us suggest a realistic plan, including saying when a shorter yatra would be wiser."),
      ],
    },
    {
      heading: "Temple day manners and timing",
      blocks: [
        p("Queues at the shrines can take many hours in busy weeks. Temples close for some periods during the day for rituals, and timings are set by the temple committees. Plan to arrive early and treat the wait as part of the pilgrimage."),
        ol(
          "Wear clean, modest and warm clothing.",
          "Leave footwear where instructed and carry spare socks.",
          "Keep phones away where photography is not allowed.",
          "Carry a small bag only; large bags slow security.",
          "Agree a meeting spot, because crowds separate families.",
          "Give elders water and a place to sit before joining the line."
        ),
        p("At Gangotri and Badrinath the walk from the parking area to the temple is short but can be steep or crowded. At Yamunotri and Kedarnath, start the climb in the early morning so that you are not descending in the dark."),
      ],
    },
    {
      heading: "A note on budget for a family of four",
      blocks: [
        p("The car is one line in a larger budget. For four adults in an Innova Crysta, the distance charge for about 2,000 km is around ₹32,000, or about ₹8,000 a person, before allowance, tolls, parking, state tax and GST."),
        p("Add hotel rooms for around eleven nights, meals, ponies or palkis if anyone needs them, any helicopter tickets and the return flights from Singapore. Hotel prices rise in peak weeks. Keep a reserve in rupees for an extra night if a road closes, because that is the expense families most often forget."),
      ],
    },
    {
      heading: "If weather or roads change the plan",
      blocks: [
        p("It happens every season: heavy rain, a slide across the road, a temporary halt on movement towards one shrine. A pilgrimage plan should have a second version written before you leave."),
        table(
          ["Disruption", "Sensible response"],
          [
            ["Road blocked for some hours", "Wait where the police direct; keep water and snacks in the car"],
            ["A day lost", "Skip the optional sight, not the night's rest"],
            ["Helicopter cancelled by weather", "Decide in advance whether you will trek, use a pony or forgo that darshan"],
            ["Someone falls ill at altitude", "Descend and see a doctor; the yatra can be completed another year"],
            ["Return flight at risk", "Call us early so the route back can be replanned"],
          ],
          "Extra days and kilometres are billed according to your written terms."
        ),
        p("Make sure the most senior member of the family hears this before the trip. It is much easier to agree calmly in Singapore that safety comes first than to argue about it beside a closed road."),
      ],
    },
    {
      heading: "How to book your yatra car",
      blocks: [
        ol(
          "Send your travel window, number of pilgrims and their ages.",
          "Say whether you want all four shrines or a shorter plan.",
          "Receive the route, night halts and written fare basis.",
          "Pay the advance to confirm the vehicle.",
          "Share registration details and flight numbers."
        ),
        p("More about rates and packages is in [private driver cost in India](/en-sg/private-driver-in-india-cost), and our main [Delhi taxi with driver for Singapore travellers](/en-sg/private-car-with-driver-delhi-india) page covers airport pickups."),
      ],
    },
  ],
  faqs: [
    { question: "Can a Singapore citizen do Char Dham Yatra?", answer: "Yes, with a valid Indian visa or OCI and yatra registration. Check current temple entry rules, especially for non-Hindu family members." },
    { question: "How many days are needed for Char Dham from Delhi?", answer: "About 10 to 12 days by road. Add the flights and at least one spare day." },
    { question: "What is the best month for Char Dham from Singapore?", answer: "September is often calmer with clearer skies. May and June are open but very crowded." },
    { question: "Is registration mandatory for foreign pilgrims?", answer: "Yes. Register on registrationandtouristcare.uk.gov.in using the foreign pilgrim option and check the latest instructions there." },
    { question: "How much does a car for Char Dham cost?", answer: "Distance charges start around ₹22,000 in a sedan for about 2,000 km at ₹11 per km. Surcharges, driver allowance, tolls, parking, state tax and GST are extra." },
    { question: "Can the car go all the way to Kedarnath?", answer: "No. Vehicles stop before the trek. From Sonprayag you use local transport to Gaurikund, then walk, ride or fly." },
    { question: "Is the yatra safe for senior citizens?", answer: "Many seniors complete it, but altitude and long days are real risks. Get medical advice first and consider a shorter or road-only plan." },
    { question: "Can I do only Kedarnath and Badrinath?", answer: "Yes. This Do Dham plan takes about 7 to 8 days from Delhi." },
    { question: "Do you book helicopter tickets?", answer: "Use the official booking channels. We provide the car and driver and can plan the road schedule around your flight slot." },
    { question: "Can the yatra start from Haridwar?", answer: "Yes. Reach Haridwar by train or road and start the car journey there to reduce the highway distance." },
    { question: "Are hotels included?", answer: "No. The fare is for the vehicle and driver. Book stays separately and early." },
    { question: "How early should I plan?", answer: "Three to six months ahead for flights, rooms and a suitable vehicle, especially for June." },
  ],
  related: [],
}
