import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO } from "@/src/data/enUsCluster/photos"
import { WA, outstationRatesTable } from "@/src/data/enUsCluster/shared"

export const hills: ClusterPage = {
  slug: "delhi-to-himachal-uttarakhand-taxi",
  navTitle: "Delhi to the hills taxi",
  navNote: "Shimla, Manali, Dharamshala, Rishikesh and Mussoorie by car from Delhi",
  metaTitle: "Delhi to Shimla, Manali, Rishikesh Taxi – ₹11/km",
  metaDescription:
    "Delhi to Himachal and Uttarakhand taxi from ₹11/km: Shimla, Manali, Dharamshala and Rishikesh distances, driving times, best season and FAQs.",
  h1: "Hill Station Taxi from Delhi: Shimla to Rishikesh",
  ctaHeading: "Plan your hill journey",
  primaryKeyword: "delhi to himachal taxi price",
  intro:
    "North of Delhi the plain ends and the road begins to climb. Pine slopes, river valleys and old hill stations lie a day's drive away. This guide helps visitors from Britain choose between **Himachal Pradesh** and **Uttarakhand**, estimate the fare of a **taxi from Delhi**, and plan around mountain weather.",
  quick: {
    q: "What is the taxi price from Delhi to Himachal or Uttarakhand?",
    a: "Outstation fares start at **₹11 per km** in a sedan, **₹14** in an Ertiga and **₹16** in an Innova Crysta. Shimla is about **350 km** from Delhi and Rishikesh about **240 km**. The total depends on days, the car's return, driver allowance, tolls, state taxes and parking, all set out in a written quote.",
  },
  photos: [PHOTO.besideCar, PHOTO.carPark, PHOTO.smiling],
  photoAt: [3, 13],
  sections: [
    {
      heading: "Two states, two characters",
      blocks: [
        p("**Himachal Pradesh** is the place for classic hill stations and high valleys: Shimla with its Ridge and old government buildings, Manali beside the Beas, Dharamshala and McLeod Ganj with their Tibetan community, and Kasauli for a quieter weekend. Distances are longer and the roads more winding the further you go."),
        p("**Uttarakhand** offers the Ganges and the foothills: Rishikesh for yoga and river walks, Haridwar for the evening aarti, Mussoorie above Dehradun, Nainital around its lake. It is also the home of the Char Dham pilgrimage sites, which are a serious mountain undertaking of their own."),
        p("For a first visit of three or four days, Uttarakhand's Rishikesh is the gentlest: a shorter drive and lower altitude. For a week in mountain scenery with time to spare, Himachal repays the extra hours."),
      ],
    },
    {
      heading: "Distances and driving times from Delhi",
      blocks: [
        table(
          ["Destination", "Approx. distance", "Usual driving time", "State"],
          [
            ["Haridwar", "220 km", "5–6 hrs", "Uttarakhand"],
            ["Rishikesh", "240 km", "5–7 hrs", "Uttarakhand"],
            ["Dehradun", "250 km", "5–6 hrs", "Uttarakhand"],
            ["Mussoorie", "290 km", "6–8 hrs", "Uttarakhand"],
            ["Nainital", "300 km", "7–8 hrs", "Uttarakhand"],
            ["Kasauli", "290 km", "6–7 hrs", "Himachal"],
            ["Shimla", "350 km", "7–9 hrs", "Himachal"],
            ["Dharamshala", "480 km", "9–11 hrs", "Himachal"],
            ["Manali", "540 km", "11–14 hrs", "Himachal"],
          ],
          "Approximate. Holiday traffic, rain, snow and road works change times considerably."
        ),
        p("Do not judge a hill journey by its kilometres. The last 100 km can take as long as the first 250. Plan to arrive in daylight."),
      ],
    },
    {
      heading: "How the fare is worked out",
      blocks: [
        outstationRatesTable(),
        table(
          ["One-way road distance", "Sedan mileage one way", "Note"],
          [
            ["240 km (Rishikesh)", "about ₹2,640", "Excluding the car's return"],
            ["350 km (Shimla)", "about ₹3,850", "Excluding the car's return"],
            ["540 km (Manali)", "about ₹5,940", "Excluding the car's return"],
          ],
          "Simple multiplication for orientation only. A real fare adds the return or daily minimum, allowance, tolls and taxes."
        ),
        p("A hill booking is usually priced as a round trip over a number of days, or as a one-way drop with the return distance accounted for. Ask which your quote uses, how many kilometres per day are the minimum, and whether local sightseeing in the hills is inside the figure."),
        p("Fares are in rupees. A **15% advance** confirms, and your bank converts card payments into pounds."),
      ],
    },
    {
      heading: "Shimla: the summer capital",
      blocks: [
        p("British visitors often come to Shimla with a family story or a curiosity about the Raj. The Mall, the Ridge, Christ Church, the former Viceregal Lodge and the Gaiety Theatre can be seen on foot, because much of the centre is closed to ordinary vehicles. Your driver drops you at a lift or permitted point."),
        p("Many travellers drive to **Kalka** and ride the narrow-gauge railway up, part of the UNESCO-listed Mountain Railways of India, meeting the car in Shimla. The train takes several hours and seats sell out in season, so book through official channels and allow for delays. See [Delhi to Shimla](/delhi-to-shimla-cab)."),
      ],
    },
    {
      heading: "Manali and the high valleys",
      blocks: [
        p("Manali is a long way, and it is better as a four or five night trip than a long weekend. Cedar forests, Hadimba Temple, Old Manali's cafés and Solang Valley are the usual list. Higher passes depend entirely on season, weather and local rules, and some require permits or only allow locally registered vehicles for certain stretches."),
        p("Consider breaking the outward drive with a night in Chandigarh or Mandi, especially with children. Arriving rested is worth more than one extra day."),
      ],
    },
    {
      heading: "Dharamshala and McLeod Ganj",
      blocks: [
        p("McLeod Ganj, above Dharamshala, is home to the Dalai Lama's temple complex and a lively Tibetan community. Visitors come for monasteries, walks toward Triund and views of the Dhauladhar range. Lanes are steep and congested; a hotel with vehicle access saves effort."),
        p("Public teachings are announced by the temple office and may require registration with passport and photographs. Check before building a trip around them."),
      ],
    },
    {
      heading: "Rishikesh and Haridwar",
      blocks: [
        p("**Rishikesh** draws British visitors for yoga courses, riverside cafés, the suspension bridges and the Ganga aarti. It is largely vegetarian, and alcohol is not sold in the holy town area. If you are joining an ashram or retreat, send the exact address: some are reached only on foot from the road."),
        p("**Haridwar**, a little downstream, is one of Hinduism's holy cities, where the evening ceremony at Har ki Pauri gathers large crowds. Families sometimes come for rites for a relative; tell us, so that timing and waiting are handled with care. See [Delhi to Rishikesh](/delhi-to-rishikesh-cab)."),
      ],
    },
    {
      heading: "Dehradun, Mussoorie and Nainital",
      blocks: [
        p("**Dehradun** has an airport at Jolly Grant and several well-known schools, so British families visit for reunions as well as holidays. **Mussoorie**, an hour or so above it, has the Mall Road, Landour's quiet lanes and wide views on a clear day."),
        p("**Nainital**, in the Kumaon region, is built round a lake and reached from Delhi by a different road. Do not try to combine it casually with Rishikesh; they are far apart in mountain driving terms."),
      ],
    },
    {
      heading: "Sample itineraries",
      blocks: [
        table(
          ["Days", "Route", "Best for"],
          [
            ["3", "Delhi – Rishikesh – Delhi", "A short escape"],
            ["4", "Delhi – Haridwar – Rishikesh – Mussoorie – Delhi", "Temples and views"],
            ["5", "Delhi – Kasauli – Shimla – Delhi", "Hill station pace"],
            ["7", "Delhi – Shimla – Manali – Delhi", "Mountain scenery"],
            ["7", "Delhi – Amritsar – Dharamshala – Delhi", "Faith and mountains"],
          ],
          "Examples. Longer routes involve full driving days."
        ),
        p("If Amritsar is on your list, the [Delhi to Punjab guide](/en-gb/delhi-to-punjab-taxi-from-uk) helps with that leg."),
      ],
    },
    {
      heading: "When to go",
      blocks: [
        h3("March to June"),
        p("The main season. Delhi is heating up and the hills are full of families, especially from mid-April to June. Book rooms early and expect queues of cars at weekends."),
        h3("July to mid-September"),
        p("Monsoon. Landslides and road closures are a real risk in both states. We advise flexible plans, and some journeys should be postponed."),
        h3("Late September to November"),
        p("Clear skies and good roads after the rains; a fine time."),
        h3("December to February"),
        p("Cold, with snow at higher places. Beautiful, but roads can close and chains or local vehicles may be required."),
      ],
    },
    {
      heading: "Safety on mountain roads",
      blocks: [
        ol(
          "Travel in daylight and start early.",
          "Never press the driver to overtake or to continue in bad weather.",
          "Wear seat belts in every seat.",
          "Check road status before leaving in monsoon or winter.",
          "Keep a spare day before an international flight.",
          "Save 112, the national emergency number."
        ),
        p("A driver who decides to wait out heavy rain is doing his job. Treat his caution as part of what you are paying for."),
      ],
    },
    {
      heading: "Motion sickness",
      blocks: [
        p("Hairpin bends defeat many passengers. Sit in front if it is comfortable and permitted for your party, look far ahead, keep the window a little open and eat lightly. Ask a pharmacist in the UK about travel sickness tablets before you fly, especially for children."),
        p("Ask for stops without embarrassment. Ten minutes of fresh air is better for everyone, including whoever has to clean the car."),
      ],
    },
    {
      heading: "Altitude and health",
      blocks: [
        p("Shimla, Manali and Mussoorie are moderate altitudes where most people are comfortable. Higher passes and pilgrimage sites are another matter. Anyone with heart or lung conditions, or who is pregnant, should speak to a doctor before travelling high."),
        p("Medical facilities thin out in the mountains. Carry your regular medicines with a margin of several days, and check that your travel insurance covers trekking or high altitude if you plan either."),
      ],
    },
    {
      heading: "Char Dham is a different trip",
      blocks: [
        p("Yamunotri, Gangotri, Kedarnath and Badrinath are open only for part of the year and require registration under current rules, with treks or other arrangements for some sites. Do not treat them as an add-on to Rishikesh. If this is your purpose, tell us early so that dates, rest days and vehicle can be planned properly."),
      ],
    },
    {
      heading: "Which vehicle for the hills",
      blocks: [
        table(
          ["Vehicle", "In the hills"],
          [
            ["Sedan", "Fine for two on main roads; limited boot"],
            ["Ertiga", "A small family with moderate luggage"],
            ["Innova Crysta", "Comfort and power for long climbs"],
            ["Tempo Traveller", "Groups; some narrow roads and town centres restrict it"],
          ],
          "Tell us your destinations before choosing."
        ),
        p("For families we usually suggest the larger car on routes beyond Shimla. See [Tempo Traveller hire](/tempo-traveller-on-rent-in-delhi) for group trips."),
      ],
    },
    {
      heading: "Packing for a change of climate",
      blocks: [
        p("It can be 35°C in Delhi and cool enough for a fleece in the evening at Shimla. Pack layers, a waterproof, walking shoes with grip, sun cream and a torch. Keep warm things in a bag you can reach from the seat rather than at the bottom of a suitcase."),
      ],
    },
    {
      heading: "Hotels, parking and the last few metres",
      blocks: [
        p("Hill town hotels are often up or down a flight of steps from the road. Before booking, ask: can a car reach the door, is there parking, who carries the bags, and is there a place for the driver? A porter is common and inexpensive."),
        p("Some towns restrict vehicles on central roads at certain hours. Arriving within those hours may mean waiting or walking."),
      ],
    },
    {
      heading: "Starting from the airport",
      blocks: [
        p("Heading to the hills directly from a London flight means a long sit on top of a long flight. Rishikesh by day is manageable; Manali is not advisable. Spend a night in Delhi and leave early. Our [airport taxi guide](/en-gb/delhi-airport-taxi-from-uk) covers arrival, and [Delhi day hire](/en-gb/delhi-taxi-service-for-uk-visitors) fills a spare day."),
      ],
    },
    {
      heading: "Booking from the UK",
      blocks: [
        ol(
          "Send your destinations and dates on [WhatsApp](" + WA + ").",
          "Give numbers, luggage and anyone with special needs.",
          "Get a written quote with the basis of charging.",
          "Pay the 15% advance.",
          "Receive driver and vehicle details before travel."
        ),
        p("We are 5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes in summer. See the [car and driver page for UK travellers](/en-gb/private-car-with-driver-delhi-india), our [Delhi to Himachal taxi](/taxi/delhi-to-himachal-taxi-service) page and the [terms and conditions](/terms-conditions)."),
      ],
    },
    {
      heading: "Keeping plans loose",
      blocks: [
        p("The mountains reward people who are not in a hurry. Book one or two nights in each place, keep a spare day before anything that cannot move and let weather have its say. A view that appears after two days of cloud is all the better for the wait."),
      ],
    },
  ],
  faqs: [
    { question: "What is the taxi price from Delhi to Himachal?", answer: "Outstation rates start at ₹11 per km in a sedan. The total depends on destination, days, the car's return and extras, confirmed in a written quote." },
    { question: "How long does it take from Delhi to Shimla?", answer: "Usually 7 to 9 hours for about 350 km." },
    { question: "How far is Manali from Delhi?", answer: "About 540 km, often 11 to 14 hours. Many travellers break the journey overnight." },
    { question: "Which is closer, Rishikesh or Shimla?", answer: "Rishikesh, at about 240 km against about 350 km for Shimla." },
    { question: "Is it safe to travel to the hills in the monsoon?", answer: "Landslides and closures are a real risk from July to mid-September. Check conditions and keep plans flexible." },
    { question: "Can we see snow from Delhi by car?", answer: "Higher places in winter often have snow, but it is never guaranteed and roads can close." },
    { question: "Does the driver stay with us in the hills?", answer: "On a round trip, yes. A driver allowance covers his meals and lodging as set out in the quote." },
    { question: "Can we book a one-way drop to Dharamshala?", answer: "Yes. The quote will show how the car's return distance is charged." },
    { question: "Is a sedan suitable for mountain roads?", answer: "For two people on main routes, generally yes. Families and long routes are more comfortable in an Innova Crysta." },
    { question: "Do I need a permit as a British visitor?", answer: "Popular hill stations do not normally need one. Some border and high-altitude areas do; check current rules before travel." },
    { question: "Can we take the Kalka–Shimla train and have the car meet us?", answer: "Yes. Book train seats early and tell us the service so the driver can plan." },
    { question: "Is Char Dham included in a Rishikesh trip?", answer: "No. It is a separate, longer journey with registration and seasonal opening." },
    { question: "What if a road is closed?", answer: "The driver will look for a safe alternative or wait. Changes in distance or days can change the fare." },
    { question: "Can we go straight from the airport to Rishikesh?", answer: "Yes on a daytime arrival. After an overnight flight, rest in Delhi first if you can." },
    { question: "Are tolls and state taxes included?", answer: "Only if your quote says so. They are often listed separately." },
    { question: "How many days do we need for Shimla?", answer: "Three to four days, including two driving days." },
    { question: "Can elderly parents manage the hills?", answer: "Choose lower destinations, a comfortable car, frequent breaks and hotels with level access." },
    { question: "Can we combine Amritsar and Dharamshala?", answer: "Yes, they pair well over about a week." },
    { question: "How do we pay from Britain?", answer: "A 15% advance confirms; rupee card payments are converted by your bank." },
    { question: "How early should we book for May and June?", answer: "Several weeks ahead is wise for both cars and rooms, as this is peak hill season." },
  ],
  related: ["delhi-to-punjab-taxi-from-uk", "delhi-airport-taxi-from-uk", "delhi-taxi-service-for-uk-visitors"],
}
