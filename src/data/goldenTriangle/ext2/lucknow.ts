import type { GTPage } from "../types"
import { WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "../ext/helpers"

const D1 = "Day 1: Delhi Landing and a Slow Evening"
const D2 = "Day 2: Delhi to Jaipur by Highway"
const D3 = "Day 3: Pink City Forts and the Evening Bazaars"
const D4 = "Day 4: Jaipur to Agra by Way of Fatehpur Sikri"
const D5 = "Day 5: Taj Mahal Morning, then Lucknow by Expressway"
const D6 = "Day 6: Nawabi Lucknow, Imambaras and Kebabs"
const D7 = "Day 7: Lucknow to Delhi"

export const lucknow: GTPage = {
  slug: "golden-triangle-with-lucknow-cab",
  group: "extension",
  keyword: "7 day golden triangle tour with lucknow",
  secondary: ["golden triangle with lucknow nawabi city by car", "private golden triangle tour with lucknow from delhi", "delhi jaipur agra lucknow tour package", "golden triangle and lucknow 7 days itinerary", "agra to lucknow expressway taxi", "lucknow food and heritage tour"],
  label: "Golden Triangle with Lucknow Cab Service",
  metaTitle: "7-Day Private Golden Triangle Tour with Lucknow by Car",
  metaDescription:
    "7-day private Golden Triangle tour with Lucknow by car and driver from Delhi: Jaipur, Agra, then Nawabi heritage and kebabs. Itinerary, route map and fares.",
  h1: "7-Day Golden Triangle Tour with Lucknow: Private Car with Driver, Nawabi Heritage and the Agra Expressway",
  intro: [
    "Lucknow is the capital of Uttar Pradesh and the city of the Nawabs of Awadh, who built grand imambaras, gardens and gates and left a food tradition that is famous across India. The **7-day Golden Triangle tour with Lucknow** brings the Taj Mahal and the palaces of Jaipur together with this courteous, delicious city, using the fast Agra–Lucknow Expressway.",
    "The trip covers about 1,400–1,550 km and ends with a day-long drive back to Delhi, or you can finish at Lucknow airport or station. This page lists the daily plan, what to eat and see, fares for each car and practical notes about the expressway.",
  ],
  image: hero("rumi-darwaza-lucknow-side-view-at-golden-hour", "Rumi Darwaza and the arcaded wall beside it in Lucknow glowing in golden evening light", "50% 50%"),
  photos: [
    photo(D1, "lotus-temple-delhi-couple-in-the-grounds", "Couple smiling in the gardens in front of the white Lotus Temple in Delhi", "The Lotus Temple gardens in Delhi, a gentle first evening"),
    photo(D5, "taj-mahal-agra-guest-touching-marble-inlay", "Guest touching the carved and inlaid white marble wall of the Taj Mahal in Agra", "Inlaid marble at the Taj Mahal, best seen in the morning"),
    photo(D6, "rumi-darwaza-lucknow-gate-with-traffic", "Front view of the tall carved Rumi Darwaza gate in Lucknow with rickshaws and bikes passing through", "The Rumi Darwaza, Lucknow's best-known gate"),
  ],
  facts: [
    ["Route", "Delhi – Jaipur – Agra – Lucknow – Delhi"],
    ["Duration", "7 days, 6 nights"],
    ["Total distance", "≈1,400–1,550 km"],
    ["Expressway", "Agra to Lucknow ≈330 km, about 4.5–5 hours"],
  ],
  form: { trip: "Golden Triangle with Lucknow (Delhi – Jaipur – Agra – Lucknow – Delhi)", pickup: "Delhi", drop: "Delhi or Lucknow" },
  itinerary: ["Delhi", "Jaipur", "Agra", "Lucknow", "Delhi"],
  sections: [
    {
      h2: "Why Add Lucknow to the Golden Triangle",
      blocks: [
        P("Lucknow offers something the classic triangle lacks: a living city of manners, music and food. The Nawabs of Awadh invested in architecture and poetry, and their city still values both. Walk down an old lane and you may hear a shopkeeper greet you with the words 'pehle aap', meaning 'you first'."),
        P("It is also a practical gateway. If you want to continue to Ayodhya or Varanasi, Lucknow is the junction, and flights from here reach most Indian cities. Read the [Ayodhya extension](/golden-triangle-with-ayodhya-cab) or the [Varanasi plan](/golden-triangle-with-varanasi-cab) if your holiday has a spiritual side."),
        P("Starting from the beginning? Open the [Golden Triangle taxi service](/golden-triangle-taxi) page."),
      ],
    },
    {
      h2: "7-Day Golden Triangle Tour with Lucknow: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Arrive in Delhi, rest", "Local", "Delhi"],
            ["2", "Delhi to Jaipur", "≈270 km", "Jaipur"],
            ["3", "Amber Fort, City Palace, bazaars", "Local", "Jaipur"],
            ["4", "Jaipur to Agra via Fatehpur Sikri", "≈240 km", "Agra"],
            ["5", "Taj Mahal, then expressway to Lucknow", "≈330 km", "Lucknow"],
            ["6", "Bara Imambara, Rumi Darwaza, old city food", "Local", "Lucknow"],
            ["7", "Lucknow to Delhi by road, or fly or take a train", "≈550 km", "Home or onward"],
          ],
          "Approximate road distances; day seven can be replaced by a flight or train.",
        ),
        MAP("Golden Triangle with Lucknow route: Delhi, Jaipur, Agra, Lucknow and back to Delhi", "New Delhi", "New Delhi", "Jaipur to:Agra to:Lucknow"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Your driver meets you at the terminal and takes you to the hotel. After resting, take a stroll through Lodhi Garden or visit Humayun's Tomb, which sets the Mughal tone for the days to come."),
        P("Eat a quiet dinner and sleep early, because a long highway drive begins in the morning."),
        P("Let us know if anyone in the group has food preferences. Lucknow's cuisine is rich in meat, but vegetarians are also well served, and your driver can recommend suitable restaurants."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("Leave Delhi by 8 AM to beat the Gurugram traffic. The highway is four to six lanes, and the driver takes a tea break at a clean roadside stop. You reach Jaipur in the early afternoon."),
        P("After lunch, check in and rest, then walk to the old city gates as the sandstone glows. For distance and stops, read the [Delhi to Jaipur cab](/delhi-to-jaipur-cab-service) page."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Spend the day among Jaipur's royal sights. Begin with Amber Fort, whose mirrored hall dazzles in candlelight. Visit the City Palace for its textiles and weapons, then the Jantar Mantar's giant sundials."),
        P("In the late afternoon, shop in Johari Bazaar and Bapu Bazaar for jewellery, block-printed fabric and leather shoes, and eat a Rajasthani thali. Since you travel on to Lucknow, buy light things that do not break."),
        P("If you want a gentler pace, our [Golden Triangle 5 days](/golden-triangle-5-days) page shows how to split a Jaipur stay."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Drive east to Agra with a long stop at Fatehpur Sikri, where you can see the palace complex and the mosque courtyard with a guide. The red sandstone city is the easiest way to understand how Akbar planned his capital."),
        P("You reach Agra by evening and rest. The [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page lists the road in reverse."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Reach the Taj Mahal at sunrise for soft light and thin crowds. After breakfast at the hotel, leave Agra by late morning for Lucknow along the expressway, which is six lanes wide and mostly empty."),
        P("The road passes Firozabad, Etawah and Kannauj. Fuel and rest stops are every 50 km or so, and the driver pauses when you wish. Expect to arrive in the late afternoon."),
        P("Check into your hotel in Hazratganj or Gomti Nagar, and walk to a nearby restaurant for dinner."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Tour Lucknow's heritage, starting with the Bara Imambara, a massive hall built without iron or wooden beams and topped by a maze known as the Bhul Bhulaiya. The Rumi Darwaza next door is a 60-foot gate that has become the city's emblem."),
        P("After lunch, visit the Chhota Imambara and the Picture Gallery, then cross town to see the Residency, whose ruins preserve the memory of 1857. In the evening, wander through Aminabad or Chowk for chikankari embroidery and attar."),
        P("A kebab dinner brings the day to a close."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("If you return to Delhi by road, leave by 7 AM. The distance is about 550 km via the Agra–Lucknow Expressway and the Yamuna Expressway, and takes eight to nine hours with breaks."),
        P("Many travellers prefer to take a flight or a Shatabdi train from Lucknow, and the driver can drop you at the airport or Charbagh station. If so, the quote ends at Lucknow."),
        P("For onward Ayodhya or Varanasi trips, see the [Ayodhya](/golden-triangle-with-ayodhya-cab) and [Varanasi](/golden-triangle-with-varanasi-cab) pages."),
      ],
    },
    {
      h2: "Distances and Drive Times to Lucknow",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Jaipur", "≈270 km", "5–6 h"], ["Jaipur to Agra", "≈240 km", "4.5 to 5 hrs"], ["Agra to Lucknow", "≈330 km", "4.5 to 5 hrs"], ["Lucknow to Delhi", "≈550 km", "8–9 h"]],
          "Usual travel times without sightseeing pauses.",
        ),
        P("The [Delhi to Lucknow cab](/delhi-to-lucknow-cab-service) page explains the direct road, which is longer than the expressway route through Agra."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Lucknow: Private Car Fare Estimates",
      blocks: [
        P("From arrival to departure the driver covers 1,400–1,550 km, so the following estimates apply each car's per-km rate to that range."),
        FARES(1400, 1550, "Distance estimate only; allowance, tolls, parking, levy and GST come on top and are spelled out in the quote."),
        NOTE("Hotel rooms, monument tickets and restaurant bills are not in the car fare."),
      ],
    },
    {
      h2: "Choosing a Car for the Long Days",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), around " + sedanRange(1400, 1550) + ", fits two. An [Ertiga](/golden-triangle-ertiga-taxi), around " + ertigaRange(1400, 1550) + ", suits a family. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), around " + crystaRange(1400, 1550) + ", gives elders the best seating for the expressway."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Lucknow",
      blocks: [
        TABLE(
          ["Season", "Months", "Lucknow", "The cities"],
          [["Winter", "October to March", "Cool and comfortable, fog on some mornings", "Pleasant"], ["Summer", "April to June", "Very hot, with loo winds", "Very hot"], ["Monsoon", "July to September", "Humid, with heavy showers", "Humid"]],
          "General patterns only.",
        ),
        P("Winter is ideal, but dense fog on the expressway can delay mornings in December and January, so we plan buffer time."),
      ],
    },
    {
      h2: "What to Eat in Lucknow",
      blocks: [
        P("Lucknow's cooking is slow, gentle and aromatic. Galouti kebabs, so soft they are said to melt in the mouth, are a point of pride, along with kakori kebab, nihari with kulcha, biryani and sheermal bread. Vegetarians enjoy chaat, kachori and the rich sweets of the old city, including malai makhan in winter."),
        UL("Try a plate of kebabs in the old city, with a rumali roti.", "Finish with kulfi falooda or a pan.", "Choose busy stalls where food turns over quickly.", "Carry bottled water and wipes."),
      ],
    },
    {
      h2: "Chikankari and Shopping",
      blocks: [
        P("Chikankari, the white-on-white embroidery of Lucknow, is the best-known craft. You will find kurtas, sarees, scarves and fabric in shops across Hazratganj, Chowk and Aminabad. Ask about the stitch types, such as tepchi, bakhiya and murri, and check the fabric and finishing."),
        P("Attar perfumes, zardozi work and inlaid brasswork are other local buys. Haggle gently, since prices rise at the biggest tourist stalls."),
      ],
    },
    {
      h2: "Heritage Walk in the Old City",
      blocks: [
        P("Begin at the Bara Imambara complex in the morning, walk across to the Rumi Darwaza and carry on towards the clock tower at Husainabad. Between these landmarks lie narrow lanes, old mosques and small workshops where artisans work on embroidery, gold thread and perfumes."),
        P("A local guide makes the walk richer, because many buildings have stories about the Nawabs and the 1857 uprising. Wear comfortable shoes, carry water and plan for two to three hours."),
      ],
    },
    {
      h2: "Food Stops Worth Planning Around",
      blocks: [
        P("Plan your day around meals. Breakfast of kachori and sabzi or nihari with kulcha is a classic start. Lunch could be biryani in the old city, and tea time is perfect for chaat. Dinner offers kebabs, sheermal and rich curries, followed by kulfi or a sweet dish of the season."),
        P("Choose busy restaurants, ask for small portions so that you can try more dishes and bring wipes. If someone in your group has dietary rules, tell the driver, who can suggest suitable places."),
      ],
    },
    {
      h2: "Gardens, Museums and Quiet Corners",
      blocks: [
        P("If you need a break from the crowds, visit the Sikandar Bagh gardens or the State Museum. The Residency, with its ruined walls and lawns, is peaceful in the late afternoon. The Ambedkar Memorial Park and the Gomti riverfront offer open space for a walk."),
        P("These places are good alternatives for elders or children who tire quickly."),
      ],
    },
    {
      h2: "Making the Long Return Easier",
      blocks: [
        P("If you return to Delhi by road, start early and plan the stops in advance. The Agra–Lucknow Expressway and the Yamuna Expressway are both fast, and the driver takes a lunch break near Agra. Carry water, snacks and a neck pillow, and charge your phone before you leave."),
        P("If you prefer a shorter day, ask us to end the trip in Lucknow and book a flight or a train home. The quote adjusts to the new end point."),
      ],
    },
    {
      h2: "Etiquette and the Tehzeeb of Lucknow",
      blocks: [
        P("Lucknow prides itself on tehzeeb, or refined manners. Greet shopkeepers politely, accept tea when it is offered and bargain with a smile. Dress modestly at the imambaras, cover your head at religious places and remove shoes where asked."),
        P("These small courtesies are noticed and often returned with warmth, advice and sometimes a discount."),
      ],
    },
    {
      h2: "Seasonal Considerations for the Expressway",
      blocks: [
        P("Winter fog can reduce visibility on the Agra–Lucknow Expressway, and the authorities sometimes limit speeds. In summer, tyre safety matters in the heat, and the driver checks the car before a long stretch. In the monsoon, heavy rain can slow traffic."),
        P("Because of this, we plan buffer time on the Agra to Lucknow day and advise leaving by mid-morning rather than late afternoon."),
      ],
    },
    {
      h2: "Where to Stay in Lucknow",
      blocks: [
        P("Hazratganj is the classic central district, with older hotels, cafes and shops within walking distance. Gomti Nagar is newer and quieter, with modern hotels and wide roads, while the old city has small guesthouses close to the imambaras. Choose by priority: heritage, comfort or convenience."),
        P("Book early in winter and during wedding season, and ask whether the hotel has parking that suits your car."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("From Lucknow, [Ayodhya](/golden-triangle-with-ayodhya-cab) is a short drive, and [Varanasi](/golden-triangle-with-varanasi-cab) lies further east. Prefer a hill escape? See [Shimla](/golden-triangle-with-shimla-cab). For wildlife, look at [Corbett](/golden-triangle-with-corbett-cab)."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Lucknow",
      blocks: [
        OL(
          "Begin by messaging us your travel window, headcount and vehicle choice on WhatsApp, by form or by phone.",
          "We reply with a clear written quote.",
          "Confirm by paying the advance.",
          "Details of the driver and car are sent before pickup.",
        ),
        P("More on how the service works: [private car with driver](/golden-triangle-private-car-with-driver). Cancellation policy: [Terms & Conditions](/terms-conditions)."),
      ],
    },
  ],
  faqs: [
    FAQ("How far is Lucknow from Agra?", "About 330 km on the Agra–Lucknow Expressway, which takes four and a half to five hours."),
    FAQ("Can we end the trip in Lucknow?", "Yes. Many guests fly or take a train from Lucknow, and the quote ends there."),
    FAQ("What does the full road trip cost in a sedan?", `On distance alone, a sedan is around ${sedanRange(1400, 1550)}, before extras.`),
    FAQ("And in an Innova Crysta?", `About ${crystaRange(1400, 1550)} on distance alone.`),
    FAQ("When is the best time to visit Lucknow?", "From October to March."),
    FAQ("Is Lucknow good for vegetarians?", "Yes. Chaat, kachori, sweets and dishes of the old city suit vegetarians."),
    FAQ("What is the Bhul Bhulaiya?", "A maze of narrow passages built into the roof of the Bara Imambara."),
    FAQ("Can we add Ayodhya?", "Yes. It is about three hours from Lucknow."),
    FAQ("Is the expressway safe at night?", "We avoid night driving where we can and plan arrival before dark."),
    FAQ("Can children enjoy the imambaras?", "Yes. The maze and the gates are popular, though there are steps."),
    FAQ("Can we start with Lucknow?", "Yes, we can reverse the route."),
    FAQ("Does the driver stay for the whole trip?", "Yes, nobody is swapped mid-trip: one driver, one car."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "golden-triangle-with-ayodhya-cab", "golden-triangle-with-varanasi-cab", "agra-to-jaipur-taxi", "golden-triangle-ertiga-taxi", "agra-to-delhi-taxi", "golden-triangle-airport-transfer"],
  conclusion: "Lucknow adds Nawabi grace and kebabs to the Golden Triangle: seven days, one car and driver, about 1,400–1,550 km by road or less if you fly home. Share your dates and we send a written quote.",
}
