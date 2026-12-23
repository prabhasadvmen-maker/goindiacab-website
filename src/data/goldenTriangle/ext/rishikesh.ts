import type { GTPage } from "../types"
import { EXISTING, WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "./helpers"

const D1 = "Day 1: Delhi to Rishikesh"
const D2 = "Day 2: Yoga, Ghats and Bridges in Rishikesh"
const D3 = "Day 3: Rishikesh to Delhi"
const D4 = "Day 4: Delhi to Agra"
const D5 = "Day 5: Agra to Jaipur"
const D6 = "Day 6: A Day in Jaipur"
const D7 = "Day 7: Jaipur to Delhi"

export const rishikesh: GTPage = {
  slug: "golden-triangle-with-rishikesh-cab",
  group: "extension",
  keyword: "7 day golden triangle tour with rishikesh",
  secondary: ["private golden triangle tour with rishikesh from delhi","golden triangle with rishikesh by car with driver","golden triangle and rishikesh 7 days itinerary","delhi agra jaipur rishikesh tour package","rishikesh yoga and ganga tour from delhi","golden triangle with himalayan foothills"],
  label: "Golden Triangle with Rishikesh Cab Service",
  metaTitle: "7-Day Private Golden Triangle Tour with Rishikesh by Car",
  metaDescription:
    "7-day private tour with Rishikesh and the Golden Triangle by car and driver: Himalayan foothills, Agra and Jaipur. Itinerary, route map and fare estimates.",
  h1: "7-Day Golden Triangle Tour with Rishikesh: Private Car and Driver, Himalayan Foothills to Jaipur",
  intro: [
    "Rishikesh is the yoga capital of the world, a river town where the Ganga runs green and fast between forested hills. The **7-day Golden Triangle tour with Rishikesh** turns the usual order around: you go north first, to the quiet of the river, and come back to Delhi for the busy cities, Agra and Jaipur, which then feel like an adventure rather than a rush.",
    "The loop covers about 1,450–1,600 km in seven days. Starting in the hills is a good choice for people who arrive tired from a long flight and want a gentle introduction to India. This page gives the day plan, the activities worth your time in Rishikesh, honest notes about rafting seasons and crowds, and a fare table for each car.",
  ],
  image: hero("laxman-jhula-rishikesh-bridge-over-the-ganga", "Laxman Jhula suspension bridge over the green Ganga with Rishikesh and forested hills behind", "50% 50%"),
  photos: [
    photo(D1, "evening-aarti-fire-lamps-at-the-river-rishikesh", "Priests offering fire lamps to the river during the evening aarti at the Ganga in Rishikesh", "The evening aarti on the Ganga, the first night in Rishikesh"),
    photo("Things to Do in Rishikesh in Two Days", "white-water-rafting-guests-on-the-ganga-rishikesh", "Four travellers in life jackets and helmets on a raft on the green Ganga near Rishikesh", "White-water rafting on the Ganga near Rishikesh"),
    photo(D4, "taj-mahal-agra-guest-in-red-dress", "Traveller in a red dress seated in the gardens of the Taj Mahal in Agra", "The Taj Mahal on the Agra day"),
    photo(D6, "amber-fort-jaipur-guests-in-carved-arches", "Four travellers under carved white arches at Amber Fort in Jaipur", "Amber Fort in Jaipur on the sixth day"),
  ],
  facts: [
    ["Route", "Delhi – Rishikesh – Delhi – Agra – Jaipur – Delhi"],
    ["Duration", "7 days, 6 nights"],
    ["Total distance", "≈1,450–1,600 km"],
    ["Rishikesh leg", "≈250 km each way"],
  ],
  form: { trip: "Golden Triangle with Rishikesh (Delhi – Rishikesh – Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Rishikesh", "Delhi", "Agra", "Jaipur", "Delhi"],
  sections: [
    {
      h2: "Why Start the Golden Triangle in Rishikesh",
      blocks: [
        P("Most itineraries save the spiritual stop for the end. We suggest the opposite. Rishikesh sits in the foothills, with cool air, forested ridges and a river you can hear from your room. After a night flight into Delhi, two quiet days there reset your body clock far better than a first day among the capital's traffic."),
        P("The route also keeps the Triangle fresh. By the time you reach Agra and Jaipur, you are rested and curious, and the long highway days seem lighter. The car works as a base throughout, and Delhi is the hinge, where the second half of the trip begins."),
        P("If you prefer the pilgrim town of the plains, see [Golden Triangle with Haridwar](/golden-triangle-with-haridwar-cab), which is 25 km south and a lighter stay. If you are looking for a longer journey, the [Varanasi](/golden-triangle-with-varanasi-cab) page covers the Ganga further east."),
      ],
    },
    {
      h2: "7-Day Golden Triangle Tour with Rishikesh: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Delhi pickup, drive to Rishikesh, evening aarti", "≈250 km", "Rishikesh"],
            ["2", "Yoga, Laxman Jhula, Beatles Ashram, river activities", "Local", "Rishikesh"],
            ["3", "Rishikesh to Delhi, short city visit", "≈250 km", "Delhi"],
            ["4", "Delhi to Agra for the Taj and the fort", "≈230 km", "Agra"],
            ["5", "Fatehpur Sikri, Agra to Jaipur", "≈240 km", "Jaipur"],
            ["6", "Amber Fort, City Palace, Hawa Mahal", "Local", "Jaipur"],
            ["7", "Jaipur to Delhi, airport or hotel drop", "≈280 km", "Home or onward"],
          ],
          "Approximate road distances. The hills come first, and the plains follow.",
        ),
        MAP("Rishikesh and Golden Triangle route: Delhi, Rishikesh, Delhi, Agra, Jaipur and back to Delhi", "New Delhi", "New Delhi", "Rishikesh to:New Delhi to:Agra to:Jaipur"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Your driver meets you at the airport or hotel in the morning. The road to Rishikesh runs north through Meerut, Muzaffarnagar and Roorkee, about 250 km and five to six hours, and reaches the foothills in the afternoon. After you check in, walk to the river for the evening aarti at Triveni Ghat, or at the Parmarth Niketan ashram, where lamps and chants fill the dusk."),
        P("If you land at night, start the drive after a few hours of sleep in Delhi rather than push through, and tell us when you book."),
        { t: "p", text: "Leave by 7 AM to avoid the heaviest traffic out of Delhi. Expect a stop for breakfast near Meerut or Muzaffarnagar, and another for lunch near Roorkee, where the canal and the old engineering college are worth a glance. The last stretch climbs gently into the foothills, so the air cools and the scenery turns green." },
      ],
    },
    {
      h2: D2,
      blocks: [
        P("Begin with a morning yoga or meditation class at an ashram, many of which welcome drop-in visitors. Walk across the Laxman Jhula and Ram Jhula, suspension bridges that give views over the river, and visit the Beatles Ashram, where the band stayed in 1968. In the afternoon, choose between a river activity and a quiet stroll along the ghats."),
        UL("Rafting runs on the stretch above the town and has a season; check which months operate and which grade of rapids suits you.", "Wear quick-dry clothes and carry a change if you raft.", "Alcohol and meat are not sold in the main town, so plan meals accordingly.", "Bring a light jacket for the cooler evenings."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Leave after breakfast and drive back to Delhi, about 250 km. Have lunch near Roorkee, and reach the capital by late afternoon. In the evening, visit India Gate or the lanes of Connaught Place and rest before the next three days."),
        P("The longest drive of the plains starts tomorrow, so go to bed early."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("The expressway to Agra takes about four hours. Visit the Taj Mahal in the afternoon, and Agra Fort afterwards. Friday is the one day the tomb is closed, and our plans are arranged to keep Agra away from it. See our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page for more on the road."),
        { t: "p", text: "After two nights in the hills, the plains can feel hot, so keep water handy. Leave Delhi by 8 AM on the Yamuna Expressway and reach Agra for a late lunch. The Taj Mahal looks best in the afternoon, and Agra Fort offers a view of the monument across the river. Dinner in the old city, with a plate of Mughlai kebabs or a simple thali, completes a long day." },
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Stop at Fatehpur Sikri on the way, then continue to Jaipur by the highway, about 240 km. Arrive by late afternoon and walk to the old city for the Hawa Mahal. Our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page explains the stops."),
        { t: "p", text: "Fatehpur Sikri is the best stop of the day, so give it two hours with a guide, who can show the secret corners that tourists often miss. The highway to Jaipur is smooth, and the driver stops for lunch around Bharatpur. If you reach Jaipur before sunset, take a short rickshaw ride through the old city to see the pink buildings in the evening glow." },
        { t: "p", text: "If anyone feels the heat after the hills, ask the driver to run the air conditioning on the highest setting and stop for a cold drink." },
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Reach Amber Fort early, then see the City Palace and the Jantar Mantar observatory. Spend the afternoon in the bazaars for textiles, pottery and silver, and treat yourself to a Rajasthani thali for dinner. For a fuller look at two days in the city, see our [Golden Triangle 6 days](/golden-triangle-6-days) page."),
        { t: "p", text: "Amber Fort is the highlight, so reach it by 9 AM. The sheesh mahal, a hall covered with mirror mosaics, reflects a candle into hundreds of stars. After lunch, visit the City Palace and Jantar Mantar, and spend the late afternoon at a textile market for block-print fabrics and leather shoes. The final dinner of the trip is a good time to try a full Rajasthani thali." },
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Drive back to Delhi, about 280 km and five to six hours. Leave after breakfast if you fly in the evening, and the driver drops you at the airport or hotel. Details on timing are on our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page."),
      ],
    },
    {
      h2: "Distances and Drive Times with Rishikesh",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Rishikesh", "≈250 km", "5–6 h"], ["Rishikesh to Delhi", "≈250 km", "5–6 h"], ["Delhi to Agra", "≈230 km", "3.5–4 h"], ["Agra to Jaipur", "≈240 km", "4.5–5 h"], ["Jaipur to Delhi", "≈270–290 km", "4.5–6 h"]],
          "Typical times without long stops.",
        ),
        P("The published Delhi to Rishikesh distance is about 250 km, as our [Delhi to Rishikesh cab](/delhi-to-rishikesh-cab-service) page shows."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Rishikesh: Private Car Fare Estimates",
      blocks: [
        P("The full week covers about 1,450–1,600 km. Distance times rate gives the figures in this table."),
        FARES(1450, 1600, "Kilometres times the per-km rate. Your quote spells out the driver's allowance, tolls, parking, any state levy and GST."),
        NOTE("Yoga classes, rafting, hotels, tickets and meals are not part of the car fare. The written quote names every car-related charge."),
      ],
    },
    {
      h2: "Which Car for the Hills and the Plains",
      blocks: [
        P("The roads to Rishikesh are straight and fast, but the lanes in town are narrow. A [sedan](/golden-triangle-sedan-taxi), about " + sedanRange(1450, 1600) + ", is practical for two travellers. An [Ertiga](/golden-triangle-ertiga-taxi), about " + ertigaRange(1450, 1600) + ", works for families. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), about " + crystaRange(1450, 1600) + ", gives elders extra comfort on the long plains days."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Rishikesh",
      blocks: [
        TABLE(
          ["Season", "Months", "Rishikesh", "The cities"],
          [["Cool", "October to March", "Pleasant days, cold nights, and the best yoga weather", "Comfortable"], ["Hot", "April to June", "Warm but livelier for rafting; the river is cool", "Very hot"], ["Monsoon", "July to September", "Heavy rain, rafting usually stops and landslides can close roads", "Humid"]],
          "General patterns; check the forecast and local advisories before you travel.",
        ),
        P("Rishikesh also hosts an international yoga festival in the spring, which fills ashrams and hotels. If you plan to go then, book your car and rooms early."),
      ],
    },
    {
      h2: "Yoga, Meditation and Ashram Stays",
      blocks: [
        P("Rishikesh has hundreds of ashrams and yoga schools, from silent retreats to drop-in classes. For a two-day stay, drop-in morning classes are the simplest. Check what is on offer, and what the dress code is, and book in advance in winter."),
        UL("Choose a class level that matches your experience; beginners are welcome at most schools.", "Bring a light scarf for temples and a mat if you prefer your own.", "Respect silence rules and photography limits at ashrams.", "If you want a longer retreat, tell us, and we adjust the plan so that the Golden Triangle follows."),
      ],
    },
    {
      h2: "Things to Do in Rishikesh in Two Days",
      blocks: [
        TABLE(
          ["Activity", "Where", "Notes"],
          [["Evening aarti", "Triveni Ghat or Parmarth Niketan", "Lamps and chanting at dusk; arrive early"], ["Yoga or meditation class", "Ashrams along the river", "Drop-in classes in the morning"], ["Laxman Jhula and Ram Jhula", "North of the main town", "Pedestrian suspension bridges with river views"], ["Beatles Ashram", "Near Laxman Jhula", "A ruined ashram covered in murals"], ["Neelkanth Mahadev Temple", "About 30 km from town", "A hill temple reached by a winding road"], ["River rafting", "Upstream stretches", "Seasonal; choose a licensed operator"]],
          "Check opening times and seasons on the day.",
        ),
        P("Two days is enough for the highlights. If you want a retreat or a deeper yoga programme, add days and we shorten the plains section."),
      ],
    },
    {
      h2: "Eating and Shopping in Rishikesh",
      blocks: [
        P("The restaurants by the river serve vegetarian food from many countries: Israeli breakfasts, Italian pasta, Indian thalis and fresh fruit juices. Small cafes near the bridges are lively in the evening, and many close by 10 PM."),
        UL("Try fresh juice and a thali at a rooftop cafe with a view of the river.", "Buy rudraksha malas, Himalayan herbal teas and handmade soaps near the bridges.", "Carry a refillable water bottle; many cafes refill it.", "Avoid street food if your stomach is sensitive, and drink only bottled water."),
      ],
    },
    {
      h2: "Packing for the Hills and the Plains",
      blocks: [
        P("Because the trip crosses two climates, pack in layers. The foothills are cool in the morning and evening for most of the year, while Agra and Jaipur are hot in spring and summer."),
        UL("Light cotton clothes and a warm layer for the river evenings.", "Comfortable walking shoes and sandals that slip off easily for temples.", "A scarf for covering shoulders or heads in sacred places.", "Sunscreen, a hat and a refillable bottle for the highway days.", "Any medicines in your hand luggage, not in the boot."),
        P("Because the car stays with you, you can leave a second bag in the boot while you spend two nights in the hills, and unpack only what you need."),
      ],
    },
    {
      h2: "Why the Delhi Stop in the Middle Works",
      blocks: [
        P("Returning to Delhi after Rishikesh may look like backtracking, but it makes the trip easier. You can repack, wash clothes, reorganise luggage and sleep one night in a familiar hotel before the expressway to Agra. If you landed from abroad, the second Delhi night is also the best moment for sightseeing in the capital, which you can do in a relaxed afternoon."),
        P("The same logic helps with domestic flights: a guest who needs to join or leave mid-trip can do so from Delhi without losing a day on the road."),
      ],
    },
    {
      h2: "Rishikesh as the Gateway to the Himalaya",
      blocks: [
        P("The town is also the main entry to the Char Dham pilgrimage and to the Garhwal hills. If you want to continue north, our [Rishikesh to Char Dham Yatra taxi](/rishikesh-to-char-dham-yatra-taxi) page explains the options. Travellers starting from Chandigarh can read about the [Chandigarh to Rishikesh cab](/chandigarh-to-rishikesh-cab-service) route."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("If you would rather stay on the plains, see the [Haridwar extension](/golden-triangle-with-haridwar-cab) for a lighter river stop. For Rajasthan, the [Pushkar](/golden-triangle-with-pushkar-cab) and [Ranthambore](/golden-triangle-with-ranthambore-cab) pages show shorter add-ons. The main [Golden Triangle taxi](/golden-triangle-taxi) page describes the standard circuit."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Rishikesh",
      blocks: [
        OL(
          "Send your dates, the number of travellers and any yoga or rafting plans by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555.",
          "A detailed rupee quote follows, naming the car, the distance and every additional line.",
          "Agree and pay the advance it states.",
          "Your driver's details come through before you set out.",
        ),
        P("Our [Terms & Conditions](/terms-conditions) set out cancellations, and the [private car with driver](/golden-triangle-private-car-with-driver) page shows how each day with the driver runs."),
      ],
    },
  ],
  faqs: [
    FAQ("How many days does the Rishikesh plan need?", "Seven days is a comfortable plan: two in Rishikesh, a day to return, then Agra, Jaipur and the final drive."),
    FAQ("How far is Rishikesh from Delhi?", "About 250 km, a drive of five to six hours."),
    FAQ("Why start with Rishikesh instead of ending there?", "The quiet start helps you recover from a long flight, and the cities feel easier afterwards."),
    FAQ("Is rafting available all year?", "No. It usually stops in the monsoon months, and the season and grades change. Ask us or the operator for current dates."),
    FAQ("Is alcohol allowed in Rishikesh?", "The main town is largely vegetarian and alcohol-free. Plan meals and drinks accordingly."),
    FAQ("Can we stay in an ashram?", "Many ashrams take guests, some with rules about silence and meals. Book ahead, and tell us if you want us to coordinate your pickup times."),
    FAQ("What does the trip cost in a sedan?", `A sedan is about ${sedanRange(1450, 1600)} on kilometres only; you see allowance, tolls, parking and GST listed separately.`),
    FAQ("What does it cost in an Innova Crysta?", `Expect about ${crystaRange(1450, 1600)} in An Innova Crysta for the kilometres, plus the extras shown in the quote.`),
    FAQ("Can we visit Haridwar as well?", "Yes. Haridwar is about 25 km away and can be added to the second Rishikesh day."),
    FAQ("What is the best time to visit Rishikesh?", "October to March for yoga and sightseeing, and September to June for rafting, subject to river conditions."),
    FAQ("Can we continue to the Char Dham after the trip?", "Yes. Rishikesh is a main starting point for the Char Dham Yatra. See our taxi pages for that route."),
    FAQ("Does the driver stay with us throughout?", "Yes, you keep one chauffeur and one car for the full trip."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "agra-to-jaipur-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-with-haridwar-cab", "golden-triangle-with-varanasi-cab", "golden-triangle-with-pushkar-cab", EXISTING.delhiAgra.slug],
  conclusion: "Rishikesh opens the Golden Triangle with a river and a yoga class: seven days, one car and driver, about 1,450–1,600 km and a gentle start before the cities. Message us your dates and group size and we put the quote in writing.",
}
