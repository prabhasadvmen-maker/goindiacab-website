import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO, TPH } from "@/src/data/enUsCluster/photos"
import { WA, outstationRatesTable } from "@/src/data/enUsCluster/shared"

export const goldenTriangle: ClusterPage = {
  slug: "golden-triangle-tour-with-driver-from-singapore",
  navTitle: "Golden Triangle with a driver from Singapore",
  navNote: "4, 5 and 6 day routes through Delhi, Agra and Jaipur",
  metaTitle: "Golden Triangle Tour from Singapore with Private Driver",
  metaDescription: "Plan a Delhi–Agra–Jaipur Golden Triangle from Singapore with your own car and driver. 4–6 day itineraries, rupee per-km rates and honest timings.",
  h1: "Golden Triangle Tour from Singapore",
  h1Tagline: "Delhi, Agra and Jaipur with Your Own Driver",
  ctaHeading: "Get your Golden Triangle car quote",
  primaryKeyword: "golden triangle tour from singapore",
  intro: "Three cities, one car and no group timetable. The Golden Triangle links **Delhi, Agra and Jaipur** in a loop of roughly 700 km that fits neatly into a week of leave from Singapore. Below are day-by-day plans, road times and published rates. [Send us your flight dates](" + WA + ") for a written quote.",
  quick: {
    q: "How many days do you need for the Golden Triangle from Singapore?",
    a: "**Five days and four nights** in India is the comfortable choice: one day in Delhi, one in Agra, two around Jaipur and the drive back. Four days is possible if you move briskly. The road loop is about **700–750 km**, and a private sedan is billed from **₹11 per km**, with driver allowance, tolls and state tax listed separately.",
  },
  photos: [TPH.agraFortGroup, PHOTO.amberGanesh, PHOTO.fsJama],
  photoAt: [3, 8],
  sections: [
    {
      heading: "What the Golden Triangle is, and why it suits a short break",
      blocks: [
        p("The name describes the shape on a map. Delhi sits at the top, Agra to the south-east and Jaipur to the south-west. Each leg is a few hours by road, so you change city without losing a whole day at airports. For someone flying in from Singapore with a week or less, that efficiency matters."),
        p("Each corner gives something different. Delhi is layered and busy, with Mughal tombs, wide colonial avenues and old market lanes. Agra is about one building that most people have pictured since childhood, plus a great fort and an abandoned royal city nearby. Jaipur brings Rajasthan's colour: hill forts, palaces, textiles and gemstones."),
        p("This page is about doing the loop **with a private car and driver**, not as a seat on a coach. Go India Cab is a Delhi taxi company. We supply the vehicle, the driver and a written fare. Hotels, guides and monument tickets are yours to choose, which keeps you in control of the budget."),
      ],
    },
    {
      heading: "Golden Triangle map and road distances",
      blocks: [
        table(
          ["Leg", "Approximate distance", "Typical drive", "Road notes"],
          [
            ["Delhi to Agra", "230 km", "3–4 hours", "Yamuna Expressway"],
            ["Agra to Fatehpur Sikri", "37 km", "1 hour", "On the way to Jaipur"],
            ["Agra to Jaipur", "240 km", "4–5 hours", "Highway via Bharatpur"],
            ["Jaipur to Delhi", "280 km", "5–6 hours", "Traffic builds near Gurgaon"],
          ],
          "Distances are approximate and depend on your hotel; times assume normal traffic."
        ),
        p("The usual order is Delhi, Agra, Jaipur and back to Delhi. Running it in reverse works equally well and is worth considering if the reverse order keeps you out of Agra on a **Friday**, when the Taj Mahal is closed. If your return flight leaves from Jaipur, you can end there and skip the last long drive; ask us for a one-way quote."),
        p("Route details for the individual legs are on our [Delhi to Agra](/delhi-to-agra-cab-service) and [Delhi to Jaipur](/delhi-to-jaipur-cab) pages."),
      ],
    },
    {
      heading: "Five-day itinerary from Singapore",
      blocks: [
        p("This is the plan we would suggest to a first-time visitor who lands the evening before day one."),
        table(
          ["Day", "Morning", "Afternoon", "Night"],
          [
            ["1", "Old Delhi: Jama Masjid, spice market", "Humayun's Tomb, India Gate", "Delhi"],
            ["2", "Drive to Agra", "Agra Fort; sunset view from Mehtab Bagh", "Agra"],
            ["3", "Taj Mahal at sunrise", "Fatehpur Sikri, then on to Jaipur", "Jaipur"],
            ["4", "Amber Fort, Jal Mahal", "City Palace, Jantar Mantar, Hawa Mahal", "Jaipur"],
            ["5", "Breakfast and bazaar time", "Drive to Delhi or Delhi Airport", "Fly home"],
          ],
          "Adjust for your flight times. Allow generous margin before an international departure."
        ),
        h3("Why the Taj Mahal goes on day three"),
        p("Sleeping in Agra lets you reach the gate at opening time, when the light is soft and the crowds are thinner. In winter, fog can hide the dome early in the morning; if that happens, ask your driver to swap the order and visit a little later."),
        h3("Why Fatehpur Sikri sits between Agra and Jaipur"),
        p("The deserted Mughal city lies close to the road you are already taking. Stopping there breaks a long drive with one of the most atmospheric sites of the trip, without adding a separate excursion."),
      ],
    },
    {
      heading: "Four-day and six-day alternatives",
      blocks: [
        h3("Four days, for a long weekend with one day of leave"),
        table(
          ["Day", "Plan"],
          [
            ["1", "Delhi highlights after a morning or overnight arrival"],
            ["2", "Early drive to Agra, Taj Mahal and Agra Fort, continue to Jaipur"],
            ["3", "Jaipur: Amber Fort and the old city"],
            ["4", "Drive back to Delhi Airport"],
          ],
          "Day two is long: about nine hours including sightseeing and both drives."
        ),
        p("The four-day version is honest only if everyone in the car tolerates long days. Young children and older parents usually enjoy the five-day plan far more."),
        h3("Six days, to travel more gently"),
        p("A sixth day can go to a second night in Agra, a morning at Keoladeo bird sanctuary in Bharatpur on the way to Jaipur, or a slow day in Jaipur for block printing, cooking or shopping. It also gives you a buffer for fog delays in December and January."),
      ],
    },
    {
      heading: "What to see in Delhi before you set off",
      blocks: [
        p("Delhi rewards one focused day more than a rushed checklist. Pick a theme and group places that sit near each other, because crossing the city eats time."),
        table(
          ["Area", "Sights", "Allow"],
          [
            ["Old Delhi", "Red Fort exterior, Jama Masjid, Chandni Chowk", "Half day"],
            ["Central", "India Gate, Kartavya Path, Gurudwara Bangla Sahib", "2–3 hours"],
            ["South", "Qutub Minar, Lotus Temple", "Half day"],
            ["Nizamuddin", "Humayun's Tomb and gardens", "1–2 hours"],
          ],
          "Several monuments and markets have weekly closing days; check before you go."
        ),
        p("Many Singapore visitors enjoy the community kitchen at Bangla Sahib, where volunteers serve free meals to all. Cover your head and remove shoes before entering. Our [cab service in Delhi](/cab-service-in-delhi) page explains local day packages."),
      ],
    },
    {
      heading: "Agra: Taj Mahal, fort and timing",
      blocks: [
        p("The Taj Mahal deserves two to three unhurried hours. Foreign visitors pay **₹1,100**, plus **₹200** if you enter the main mausoleum. Carry your passport or a copy, travel light and expect a security check. Food, large bags and many electronic items are not allowed inside."),
        p("Cars cannot drive right up to the gates. Your driver will drop you at the permitted parking area, from where you take a short electric vehicle ride or walk. Agree a meeting point and time before you go in, and keep his number saved."),
        p("Agra Fort is close by and explains the story behind the Taj: the emperor who built it spent his last years looking at it from the fort. After that, cross the river to the Mehtab Bagh gardens for a view without the crowds. For a single-day version of this leg, see the [Taj Mahal day trip from Delhi](/en-sg/taj-mahal-day-trip-from-delhi)."),
      ],
    },
    {
      heading: "Jaipur: forts, palaces and bazaars",
      blocks: [
        p("Jaipur needs at least one full day. Start at **Amber Fort** before the heat and the queues, then drive past the Jal Mahal on the way back to the old city. The City Palace, the astronomical instruments of Jantar Mantar and the honeycomb front of Hawa Mahal are within walking distance of one another."),
        h3("Shopping without pressure"),
        p("Jaipur is known for block-printed cotton, blue pottery and gemstones. Drivers and guides in tourist towns are sometimes invited to bring visitors to particular shops. Tell your driver plainly whether you want to shop. It is perfectly fine to say no, and our bookings do not include compulsory shop stops."),
        h3("Evenings"),
        p("For a relaxed last night, visit a rooftop restaurant facing the old city walls or a cultural village outside town with folk music and a Rajasthani dinner. If your hotel is far from the centre, mention evening plans in advance so that driver duty hours can be arranged."),
      ],
    },
    {
      heading: "Golden Triangle cost: car, hotels and tickets",
      blocks: [
        p("A trip budget has four parts: the car, rooms, entry tickets and daily spending. We can quote only the first, and we publish its base rates."),
        outstationRatesTable(),
        h3("Worked example for the car"),
        p("Take the five-day loop as about **800 billable km**, counting local running in each city. In a sedan at ₹11 per km that is about **₹8,800** in distance charges; in an Ertiga at ₹14, about ₹11,200; in an Innova Crysta at ₹16, about ₹12,800. Driver allowance, tolls, parking, state entry tax and GST come on top where applicable. Outstation billing may apply a minimum daily distance, so ask for the final figure in writing."),
        table(
          ["Cost item", "Who arranges it", "Included in car quote?"],
          [
            ["Car, driver and fuel", "Go India Cab", "Yes"],
            ["Driver's food and stay", "Covered through driver allowance", "Listed in the quote"],
            ["Tolls, parking, state tax", "Paid per trip", "Listed separately unless stated"],
            ["Hotels", "You", "No"],
            ["Monument tickets and guides", "You", "No"],
          ],
          "A written quote shows exactly what your trip includes."
        ),
        p("For hourly packages, extra hours and the full list of charges, read [private driver cost in India](/en-sg/private-driver-in-india-cost)."),
      ],
    },
    {
      heading: "Private car or coach tour: which suits you?",
      blocks: [
        table(
          ["Point", "Private car with driver", "Group coach tour"],
          [
            ["Timing", "You choose departure times", "Fixed schedule"],
            ["Stops", "Add or skip as you like", "Set by the operator"],
            ["Price for one person", "Higher, as you pay for the whole car", "Usually lower"],
            ["Price for a family of four", "Often competitive", "Charged per person"],
            ["Guide", "Hire locally if you want one", "Usually included"],
            ["Food breaks", "Where and when you like", "Planned restaurants"],
          ],
          "Neither is better for everyone."
        ),
        p("The private car is strongest for families, couples who dislike being hurried, visitors with dietary needs and anyone combining sightseeing with a family call. A coach suits a solo traveller watching every dollar who enjoys company."),
      ],
    },
    {
      heading: "Food, comfort and dietary needs on the road",
      blocks: [
        p("Vegetarian food is easy to find across all three cities, which many Singapore families welcome. Halal dining is widely available in Old Delhi, parts of Agra and Jaipur; say what you need and your driver can suggest a stop. Jain food can be arranged at many hotels if you ask early."),
        p("On highway days, carry sealed water, wet wipes and a few familiar snacks. Ask to stop every two to three hours. Clean toilets are more reliable at expressway plazas and larger restaurants than at small roadside stalls."),
        p("Heat from April to June changes the rhythm: see monuments early, rest indoors after lunch and resume late afternoon. In winter the reverse applies, with a later start on foggy mornings."),
      ],
    },
    {
      heading: "Choosing the right vehicle for your group",
      blocks: [
        table(
          ["Group", "Suggested car", "Why"],
          [
            ["1–2 adults, two suitcases", "Sedan", "Lowest rate, comfortable on the expressway"],
            ["3–4 adults with luggage", "Ertiga", "Extra row gives bag space"],
            ["Family with elders", "Innova Crysta", "Higher seats, easier entry, smoother ride"],
            ["8 or more", "Tempo Traveller", "Everyone travels together"],
          ],
          "Count suitcases as carefully as passengers."
        ),
        p("Six seats do not mean six people with six large cases. When in doubt, choose one size up. You will notice the difference on the fourth day far more than on the first."),
      ],
    },
    {
      heading: "Safety, road conditions and your driver",
      blocks: [
        p("Indian roads look different from Singapore's. Two-wheelers weave, cattle appear and horns are used freely. A professional driver who handles this daily is the main reason many visitors choose a chauffeured car over self-drive. Wear seat belts in the back as well as the front, and ask the driver to slow down if you are uneasy. That request is always reasonable."),
        p("We send the driver's name, phone number and vehicle number before pickup. Check the number plate before getting in. Keep valuables with you when you leave the car at monuments, and save our helpline in case plans change."),
        p("Driver English varies. Tell us if you want a driver who is comfortable in English; most can manage directions, timings and everyday questions, while a licensed guide is the right person for history."),
      ],
    },
    {
      heading: "When to travel: fitting the loop around Singapore holidays",
      blocks: [
        table(
          ["Singapore break", "Conditions on the loop", "Advice"],
          [
            ["March school holiday", "Warm and clear", "One of the easiest windows"],
            ["June holiday", "Very hot", "Sunrise starts, long lunch breaks"],
            ["September holiday", "Late monsoon, humid", "Carry an umbrella; greenery is at its best"],
            ["Deepavali long weekend", "Pleasant, festive, busy", "Book hotels and car early"],
            ["Year-end holiday", "Cold mornings, fog", "Pack layers and keep a buffer day"],
          ],
          "Holiday dates change each year; check the MOE calendar."
        ),
        p("Before booking flights, confirm your visa timing in our [India visa guide for Singaporeans](/en-sg/india-visa-first-trip-guide-for-singaporeans)."),
      ],
    },
    {
      heading: "Where to stay along the loop",
      blocks: [
        p("Your hotel location changes the driving time more than people expect. Choose the area first, then the property."),
        table(
          ["City", "Area", "Good for", "Trade-off"],
          [
            ["Delhi", "Aerocity", "Late arrivals, early departures", "Farther from Old Delhi"],
            ["Delhi", "Connaught Place and central", "Sightseeing without long drives", "Busy and crowded"],
            ["Delhi", "South Delhi", "Dining and calmer streets", "Longer airport run at peak hours"],
            ["Agra", "Taj East Gate side", "Sunrise entry", "Vehicle restrictions near the gates"],
            ["Jaipur", "Near the old city", "Walking to bazaars", "Traffic and limited parking"],
            ["Jaipur", "Amber road or outskirts", "Heritage stays, quiet nights", "A drive to dinner"],
          ],
          "Share hotel names when you ask for a quote so that the route is planned correctly."
        ),
        p("Some lanes near the Taj Mahal and inside old quarters are closed to cars. If your hotel is on such a lane, ask it where guests are dropped and whether someone helps with bags. Your driver can take you to the nearest permitted point, but he cannot drive past a police barrier."),
      ],
    },
    {
      heading: "A day on the road: what to expect",
      blocks: [
        p("A travel day has a rhythm that is worth knowing before you go. Your driver messages the night before or in the morning to confirm the time. Bags go into the trunk, and you keep passports, medicines and chargers with you. Most groups leave between 6 and 9 AM."),
        ol(
          "Confirm the day's plan and the hotel at the other end before starting.",
          "Stop after two to three hours for tea, toilets and a stretch.",
          "Pay tolls as agreed in your quote, so there is no confusion at the booth.",
          "Visit one sight on the way if it sits close to the route.",
          "Check in, then agree the next morning's departure before the driver leaves."
        ),
        p("The car is private, so you can ask for quiet, music, air-conditioning settings or a different lunch stop. Drivers also need rest. A day that starts at 5 AM should not end with a late-night outing that requires another long drive."),
        p("If something changes, for example a child is unwell or fog delays a departure, tell the driver and our helpline early. Plans can usually be rearranged on the same booking, and any change to the fare will be explained before it applies."),
      ],
    },
    {
      heading: "Extending the trip beyond the triangle",
      blocks: [
        p("If you have eight to ten days, the loop can grow without doubling back much. Add-ons are quoted by distance on the same booking, so you keep one car and one driver."),
        table(
          ["Add-on", "Extra days", "What you gain"],
          [
            ["Pushkar and Ajmer from Jaipur", "1", "Lake town, dargah and a slower pace"],
            ["Ranthambore from Jaipur", "2", "Tiger reserve safaris, subject to park season and permits"],
            ["Jodhpur and Udaipur", "3–4", "Deeper Rajasthan; consider a flight home from Udaipur"],
            ["Rishikesh from Delhi", "2", "River, yoga and the evening aarti"],
            ["Amritsar from Delhi", "2", "The Golden Temple and Punjabi food"],
          ],
          "Safari permits and park opening periods are controlled by the forest authorities; check before planning."
        ),
        p("For the western extensions, read the [Jaipur and Rajasthan road trip](/en-sg/jaipur-rajasthan-road-trip). Longer routes raise the distance charge and add driver allowance days, so compare a one-way drop with a return to Delhi. Sometimes a domestic flight at the far end saves a full day on the road and costs less than you expect."),
      ],
    },
    {
      heading: "How to book your Golden Triangle car",
      blocks: [
        ol(
          "Send arrival and departure flight numbers, hotel names if booked and the number of travellers.",
          "Tell us which order you prefer and any fixed dates, such as a family visit.",
          "Receive a written quote with vehicle, distance basis and charges listed.",
          "Pay the advance to confirm.",
          "Get driver and car details before you land."
        ),
        p("Already have relatives to visit in Delhi NCR? Add a local day on the same booking. For general pickup and hourly packages, see the [Delhi taxi with driver for Singapore travellers](/en-sg/private-car-with-driver-delhi-india) page."),
      ],
    },
  ],
  faqs: [
    { question: "Can I do the Golden Triangle in 3 days?", answer: "You can see Delhi, the Taj Mahal and part of Jaipur in three days, but it is mostly driving. Four days is the realistic minimum and five is comfortable." },
    { question: "How long is the Golden Triangle drive?", answer: "About 700 to 750 km between the three cities, plus local running. Individual legs take three to six hours." },
    { question: "How much does a car with driver cost for the Golden Triangle?", answer: "Published outstation rates start at ₹11 per km for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta. An 800 km trip in a sedan is about ₹8,800 before driver allowance, tolls, parking, state tax and GST. Ask for a written quote." },
    { question: "Is the Taj Mahal open every day?", answer: "No. The Taj Mahal is closed to visitors on Fridays. Plan your Agra day around it." },
    { question: "Do you sell tour packages with hotels and flights?", answer: "No. Go India Cab provides the car and driver. You book flights, hotels, tickets and guides, or ask your hotel for a guide." },
    { question: "Can the trip start at Delhi Airport?", answer: "Yes. The driver can meet your flight at Terminal 3 and begin the route from the airport, although a night's rest first is wise after a late landing." },
    { question: "Can I finish in Jaipur and fly home from there?", answer: "Yes. Ask for a one-way arrangement ending at your Jaipur hotel or airport. Check flight connections to Singapore before deciding." },
    { question: "Is the Golden Triangle suitable for elderly parents?", answer: "Usually, with a five or six day plan, an Innova Crysta and frequent breaks. Amber Fort and Fatehpur Sikri involve slopes and uneven stone, so plan an easy pace." },
    { question: "Which language do drivers speak?", answer: "Hindi, with varying levels of English. Request an English-comfortable driver when you book." },
    { question: "How far ahead should I book?", answer: "Two to three weeks is comfortable for most dates. For Deepavali and year-end holidays, book earlier." },
  ],
  related: ["taj-mahal-day-trip-from-delhi", "private-driver-in-india-cost", "india-visa-first-trip-guide-for-singaporeans"],
}
