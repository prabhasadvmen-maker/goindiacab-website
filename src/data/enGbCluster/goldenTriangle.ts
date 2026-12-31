import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO, TPH } from "@/src/data/enUsCluster/photos"
import { WA, outstationRatesTable } from "@/src/data/enUsCluster/shared"

export const goldenTriangle: ClusterPage = {
  slug: "golden-triangle-tour-from-uk",
  navTitle: "Golden triangle tour from the UK",
  navNote: "Delhi, Agra and Jaipur by private car: itineraries, costs and half-term planning",
  metaTitle: "Golden Triangle India Tour from UK – Car ₹11/km",
  metaDescription:
    "Golden triangle India tour from the UK: Delhi, Agra and Jaipur by private car, about ₹8,300 sedan mileage. 4 to 7 day plans, Taj Mahal tips and FAQs.",
  h1: "Private Golden Triangle India Tour by Car",
  ctaHeading: "Send us your flights and we will shape the route",
  primaryKeyword: "golden triangle india tour",
  intro:
    "The **golden triangle** is the first journey most British visitors make in India: Delhi's monuments, the Taj Mahal at Agra and the pink city of Jaipur. You can join a group tour, or travel at your own pace with a private car. This guide shows how to plan the second, what it costs and how many days to give it.",
  quick: {
    q: "How many days do you need for the golden triangle from the UK?",
    a: "**Six to seven days in India** is comfortable: two nights in Delhi, one or two in Agra and two in Jaipur. The circuit is about **750 km**, so sedan mileage at **₹11 per km** comes to roughly **₹8,300**, before local sightseeing, driver allowance, tolls, parking, state tax and GST.",
  },
  photos: [TPH.tajGardens, TPH.amberLake, TPH.agraFortGroup],
  photoAt: [3, 11],
  sections: [
    {
      heading: "Private car or escorted group tour?",
      blocks: [
        p("British travellers are well served by escorted tours, with flights, hotels and a tour manager in one price. They suit people who want everything decided and enjoy company. The trade-off is fixed timing, shared coach seats and stops chosen by someone else."),
        table(
          ["", "Private car with driver", "Escorted group tour"],
          [
            ["Start times", "You choose", "Set for the group"],
            ["Hotels", "You book your own", "Included"],
            ["Guide", "Hire local guides as wanted", "Usually included"],
            ["Changes on the day", "Easy", "Rarely possible"],
            ["Price covers", "Transport only", "Package as described"],
          ],
          "Compare what each price includes before judging value."
        ),
        p("Go India Cab provides the **car and driver**, not a package holiday. Flights, hotels, tickets and guides are yours to arrange. That means there is no package protection from us of the kind a UK tour operator may offer, so buy good travel insurance and book flexible hotel rates where you can."),
      ],
    },
    {
      heading: "The three legs",
      blocks: [
        table(
          ["Leg", "Approx. distance", "Usual time", "Read more"],
          [
            ["Delhi to Agra", "230 km", "3.5–4 hrs", "[Delhi to Agra day trip](/delhi-to-agra-one-day-trip-guide)"],
            ["Agra to Jaipur", "240 km", "4.5–5.5 hrs", "[Agra to Jaipur](/agra-to-jaipur-taxi)"],
            ["Jaipur to Delhi", "270–290 km", "5–6 hrs", "[Jaipur to Delhi](/jaipur-to-delhi-taxi)"],
          ],
          "Approximate; traffic at the edges of Delhi adds the most."
        ),
        p("Each leg is a half day. That is why a two-night dash round the triangle feels like a motorway holiday with monuments glimpsed in between. Give each city at least one full morning on foot."),
      ],
    },
    {
      heading: "How much does the car cost?",
      blocks: [
        outstationRatesTable(),
        table(
          ["Vehicle", "Rate", "750 km of mileage"],
          [
            ["Sedan", "₹11/km", "about ₹8,300"],
            ["Ertiga", "₹14/km", "₹10,500"],
            ["Innova Crysta", "₹16/km", "₹12,000"],
          ],
          "Mileage only, for orientation. Local sightseeing kilometres, minimum daily distance, driver allowance, tolls, parking, state entry tax and GST change the final figure."
        ),
        p("Treat these as a starting point, not a quote. A six-day booking is charged on the distance driven or a daily minimum, whichever the terms of your quote set, so ask which applies. Your written quote itemises each part, and you can compare it with others line by line."),
        p("Entrance fees are separate. Foreign visitors pay considerably more than Indian citizens at major monuments; the [Taj Mahal](/en-gb/delhi-to-agra-taxi-for-uk-travellers) ticket has been ₹1,100 plus ₹200 to enter the main mausoleum. Check current prices on the official ticketing site."),
      ],
    },
    {
      heading: "A six-day route that does not rush",
      blocks: [
        ol(
          "**Day 1:** Arrive in Delhi, transfer to the hotel and rest. A gentle evening at India Gate.",
          "**Day 2:** Old and New Delhi: Jama Masjid, Chandni Chowk, Humayun's Tomb, Qutub Minar.",
          "**Day 3:** Early drive to Agra. Agra Fort in the afternoon, then the view from Mehtab Bagh.",
          "**Day 4:** Taj Mahal at sunrise, breakfast, then drive to Jaipur by way of Fatehpur Sikri.",
          "**Day 5:** Amber Fort in the morning, City Palace, Jantar Mantar and Hawa Mahal.",
          "**Day 6:** Markets, then drive back to Delhi, or fly home via Delhi the next day."
        ),
        p("Do not put an international departure on the same evening as the Jaipur to Delhi drive unless the margin is very wide. Highway delays are common, and a missed long-haul flight costs far more than one extra night."),
      ],
    },
    {
      heading: "Four days or eight?",
      blocks: [
        h3("Four days"),
        p("Possible: one night each in Delhi, Agra and Jaipur. You will see the headline sights and little else. It suits someone adding a short break to a family visit."),
        h3("Seven or eight days"),
        p("Add a second night in Jaipur for Nahargarh Fort and the craft workshops, or a night near a wildlife park such as **Ranthambore**, which lies off the triangle and adds distance. Safari places in popular months must be booked well ahead through official channels, and parks have seasonal closures."),
        h3("Ten days or more"),
        p("Continue to Udaipur or Jodhpur, or north to Rishikesh or Amritsar. We quote the whole journey as one booking so the car and, where possible, the driver stay with you."),
      ],
    },
    {
      heading: "Timing the Taj Mahal",
      blocks: [
        p("**The Taj Mahal is closed to general visitors on Fridays.** Build the rest of the week around that. Sunrise entry means cooler air and softer light, though winter mist can hide the dome until mid-morning."),
        p("Security is strict. Carry your passport or accepted identification, travel light and leave food, large bags and tripods in the car. Vehicles stop at a distance from the monument; electric shuttles, rickshaws or a short walk cover the last part. Allow about two hours inside."),
        p("Agra is more than one building. **Agra Fort** explains who built what and why, and **Itimad-ud-Daulah**, the small marble tomb across the river, is often quiet."),
      ],
    },
    {
      heading: "Fatehpur Sikri on the road west",
      blocks: [
        p("About 40 km from Agra, this red sandstone city was built by the emperor Akbar and then largely abandoned. It sits almost on the way to Jaipur, so a two-hour stop costs little extra driving."),
        p("The car parks below, and a shuttle goes up to the monuments. Unofficial guides can be persistent; agree clearly whether you want one. Shoes come off at the mosque and the tomb of Salim Chishti, so bring socks on hot or cold days."),
      ],
    },
    {
      heading: "Jaipur in two days",
      blocks: [
        table(
          ["When", "Where", "Note"],
          [
            ["Day one, morning", "Amber Fort", "Arrive early to beat heat and crowds"],
            ["Day one, afternoon", "Jal Mahal view, textile workshop", "Buy only if you want to"],
            ["Day two, morning", "City Palace and Jantar Mantar", "Adjacent, so walk between them"],
            ["Day two, afternoon", "Hawa Mahal and bazaars", "Best photographed from across the road"],
          ],
          "Opening hours change around festivals; check before going."
        ),
        p("Jaipur is a fine place for block-printed cloth, blue pottery and jewellery. It is also known for gem scams aimed at visitors. Never agree to carry stones home to sell for someone, and pay by a method that gives you some protection."),
      ],
    },
    {
      heading: "Fitting it around UK school holidays",
      blocks: [
        table(
          ["UK break", "Conditions in North India", "Verdict"],
          [
            ["October half-term", "Warm days, festival season", "Excellent; book early"],
            ["Christmas", "Cool, morning fog", "Popular; allow flexible starts"],
            ["February half-term", "Mild and clear", "Among the best"],
            ["Easter", "Getting hot", "Fine with early starts"],
            ["Summer holidays", "Heat then monsoon", "Possible, plan around midday"],
          ],
          "Term dates vary by council and school."
        ),
        p("Christmas fares from the UK rise early, and good hotels in Jaipur fill during wedding season. If your dates are fixed by school, book flights first, hotels second and the car third, though it helps to tell us early."),
      ],
    },
    {
      heading: "Travelling with children",
      blocks: [
        p("The triangle can be wonderful for children: elephants carved in stone, stepwells, palace courtyards and monkeys on walls (admire them from a distance). Keep drives in the morning, plan a swim or a rest in the afternoon and do not attempt two large forts in one day."),
        p("Bring your own car seat or booster if needed. Ask a GP or travel clinic about vaccinations and food hygiene well before departure, and carry rehydration sachets."),
      ],
    },
    {
      heading: "For older travellers",
      blocks: [
        p("Forts involve ramps, uneven stone and steps. At Amber, ask about the vehicle route up rather than walking. An Innova Crysta is easier to get into and more restful over five hours than a small sedan."),
        p("Choose hotels with lifts and ask for a ground-floor room if stairs are difficult. Carry medicines in hand luggage with a copy of the prescription. The driver helps with bags but is not a care assistant."),
      ],
    },
    {
      heading: "Visa, money and health before you go",
      blocks: [
        p("British passport holders need a [visa](/en-gb/india-visa-for-uk-citizens) for India; many apply for an **e-Visa** on the official portal, indianvisaonline.gov.in. Apply only there, beware of look-alike sites and check current fees, validity and ports of entry. OCI cardholders follow different rules. Read the UK government's foreign travel advice for India before booking."),
        p("Carry some rupees for tips and small purchases. Buy insurance that covers medical treatment and cancellation. Drink sealed or filtered water."),
      ],
    },
    {
      heading: "Arriving and starting the tour",
      blocks: [
        p("Most UK flights reach Delhi's Terminal 3 overnight or early in the day. If you land before dawn, resist driving straight to Agra: rest first, then start. Our [Delhi airport taxi guide](/en-gb/delhi-airport-taxi-from-uk) explains how the driver meets you."),
        p("Use the first Delhi day with a local package so that jet lag sets the pace. Ideas are on the [Delhi taxi service page](/en-gb/delhi-taxi-service-for-uk-visitors)."),
      ],
    },
    {
      heading: "Adding a family visit in Punjab",
      blocks: [
        p("Many British Indians pair the triangle with time at home. One sensible order is to see Delhi, Agra and Jaipur while everyone still has energy, then drive north and finish with family. Another is to rest with relatives first and tour before flying out. Either way, do not plan Jaipur to Jalandhar as a casual hop; it is a very long day and deserves a break."),
        p("See the [Delhi to Punjab taxi guide](/en-gb/delhi-to-punjab-taxi-from-uk) for fares and timings."),
      ],
    },
    {
      heading: "Your driver on a multi-day trip",
      blocks: [
        p("One driver travelling with you for the week becomes a useful companion. He arranges his own meals and lodging from his allowance. Agree the next morning's start time each evening, and let him know if you want a late night."),
        p("He is not a tour guide. For history inside monuments, hire an accredited guide locally or through your hotel. If he suggests a shop or restaurant, you are free to decline. Tipping is discretionary; many travellers give it at the end."),
      ],
    },
    {
      heading: "What can go wrong, and what helps",
      blocks: [
        h3("Fog"),
        p("Winter mornings can delay departures. Keep the Taj visit flexible by staying a night in Agra."),
        h3("Closures"),
        p("Friday at the Taj, Monday at several Delhi sights. Check each date."),
        h3("Over-planning"),
        p("Three monuments a day sounds efficient and feels exhausting by day three. Two is plenty."),
        h3("Unclear quotes"),
        p("Ask for included kilometres, daily minimum, driver allowance, tolls, taxes and night charges in writing."),
      ],
    },
    {
      heading: "Booking your car from Britain",
      blocks: [
        ol(
          "Send your flight dates and hotel cities on [WhatsApp](" + WA + ").",
          "Tell us the number of travellers and large cases.",
          "Receive a day-by-day route with a written fare breakdown.",
          "Adjust it until it feels right.",
          "Confirm with a 15% advance and receive driver details before arrival."
        ),
        p("We are 5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes in British Summer Time. Other journeys are listed on the [car and driver page for UK travellers](/en-gb/private-car-with-driver-delhi-india). For an airport start to the circuit, see [golden triangle airport transfer](/golden-triangle-airport-transfer), and read our [terms and conditions](/terms-conditions)."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a private golden triangle tour cost from the UK?", answer: "The car's mileage for about 750 km is roughly ₹8,300 in a sedan and ₹12,000 in an Innova Crysta, before sightseeing distance, driver allowance, tolls, taxes and GST. Flights, hotels and tickets are separate." },
    { question: "Does the price include hotels and flights?", answer: "No. Go India Cab provides the car and driver only. You book flights, hotels, tickets and guides yourself." },
    { question: "How many days are best for the golden triangle?", answer: "Six to seven days is comfortable. Four is possible but hurried." },
    { question: "Is the golden triangle safe for British tourists?", answer: "It is a very well-travelled route. Take normal precautions, avoid touts and check the UK government's current travel advice for India before you go." },
    { question: "When is the best time for the golden triangle?", answer: "October to March is the most comfortable. February is often clear and mild, while late December and January can be foggy." },
    { question: "Is the Taj Mahal closed on any day?", answer: "Yes, it is closed to general visitors on Fridays." },
    { question: "Can we start from Delhi airport?", answer: "Yes, but after an overnight flight we recommend resting in Delhi before the drive to Agra." },
    { question: "Can we finish in Jaipur and fly home from there?", answer: "Yes. A one-way ending is possible; the car's return is shown clearly in the quote." },
    { question: "Do British visitors need a visa for the golden triangle?", answer: "Yes, British passport holders need a visa for India. Check the official portal for current e-Visa rules." },
    { question: "Which car is best for two adults and two children?", answer: "An Ertiga or Innova Crysta gives space for luggage and comfort on the longer legs." },
    { question: "Will the same driver stay with us?", answer: "We plan multi-day trips around one driver. Ask for confirmation in your quote." },
    { question: "Does the driver act as a guide?", answer: "No. Hire an accredited guide separately for monuments." },
    { question: "Can we change the route during the trip?", answer: "Usually yes. Extra distance or days change the fare, so tell us and get the new figure before you go ahead." },
    { question: "How far ahead should we book for Christmas?", answer: "Two to three months is sensible for flights and hotels; tell us your dates at the same time so a vehicle can be planned." },
    { question: "Can we add Ranthambore or Udaipur?", answer: "Yes. Both extend the route and need extra days. Safari bookings must be arranged in advance through official channels." },
  ],
  related: ["delhi-airport-taxi-from-uk", "delhi-taxi-service-for-uk-visitors", "delhi-to-punjab-taxi-from-uk"],
}
