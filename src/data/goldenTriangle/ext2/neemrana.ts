import type { GTPage } from "../types"
import { WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "../ext/helpers"

const D1 = "Day 1: Delhi Arrival and Mughal Landmarks"
const D2 = "Day 2: Delhi to Agra, Taj Mahal and the Fort"
const D3 = "Day 3: Agra to Jaipur by Fatehpur Sikri"
const D4 = "Day 4: Jaipur Forts and the Road to Neemrana"
const D5 = "Day 5: Neemrana Fort Morning and Return to Delhi"

export const neemrana: GTPage = {
  slug: "golden-triangle-with-neemrana-cab",
  group: "extension",
  keyword: "5 day golden triangle tour with neemrana fort palace",
  secondary: ["golden triangle with neemrana fort stay by car", "private golden triangle tour with neemrana from delhi", "delhi agra jaipur neemrana tour package", "neemrana fort palace weekend from delhi", "jaipur to neemrana taxi", "delhi to neemrana cab"],
  label: "Golden Triangle with Neemrana Cab Service",
  metaTitle: "5-Day Private Golden Triangle Tour with Neemrana by Car",
  metaDescription:
    "5-day private Golden Triangle tour with Neemrana by car and driver from Delhi: Agra, Jaipur and a night in a hill-fort palace. Itinerary, route map and fares.",
  h1: "5-Day Golden Triangle Tour with Neemrana: Private Car and Driver, Ending with a Night in a Hilltop Fort Palace",
  intro: [
    "Neemrana is a 15th-century hill fort that has been restored as a heritage hotel and sits on the Delhi–Jaipur highway, about 120 km from the capital. The **5-day Golden Triangle tour with Neemrana** turns the long drive home from Jaipur into a highlight: you break the journey for a night among terraces, courtyards and views that stretch across the Aravalli plain.",
    "The route follows Delhi, Agra, Jaipur and Neemrana before the short run back to Delhi, covering roughly 800–900 km. The sections below give the day plan, explain how to enjoy a fort stay, list distances and fares, and suggest how to fit the trip around a flight.",
  ],
  image: hero("neemrana-fort-palace-infinity-pool-above-the-plain", "Hilltop Neemrana fort-palace with a long blue pool, terraces and the plain stretching below", "50% 50%"),
  photos: [
    photo(D2, "taj-mahal-agra-couple-in-the-gardens", "Couple posing in the gardens of the Taj Mahal in Agra with the marble tomb behind", "The Taj Mahal gardens on the Agra day"),
    photo("A Sample Evening at the Fort", "neemrana-fort-palace-lit-up-at-night", "Neemrana fort-palace on its hillside lit with strings of lights at night, with an amphitheatre-style courtyard below", "The fort lit up for the evening, with terraces for dinner"),
    photo(D5, "neemrana-fort-courtyard-pool-with-pink-pavilions", "Courtyard of the Neemrana fort-palace with a blue pool, green trees and pink jharokha balconies on the old stone wall", "A lower courtyard at Neemrana Fort, best in the morning light"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Neemrana – Delhi"],
    ["Duration", "5 days, 4 nights"],
    ["Total distance", "≈800–900 km"],
    ["Neemrana", "≈150 km from Jaipur, ≈120 km from Delhi"],
  ],
  form: { trip: "Golden Triangle with Neemrana (Delhi – Agra – Jaipur – Neemrana – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Jaipur", "Neemrana", "Delhi"],
  sections: [
    {
      h2: "Why End the Golden Triangle at Neemrana",
      blocks: [
        P("The last day of a Golden Triangle tour is usually a long motorway drive. Neemrana changes that. Instead of arriving in Delhi exhausted, you stop halfway, check into a fort whose terraces open onto sunsets, and spend an evening on rooftops lit by lamps."),
        P("The fort palace is built in layers up a hill, with nearly a dozen levels of courtyards, pavilions and passageways. Many rooms have jharokha windows and carved ceilings. It is as close as most visitors get to living inside a Rajasthani fort, and it needs only one night."),
        P("If you prefer a stay in the desert, compare our [Jodhpur](/golden-triangle-with-jodhpur-cab) or [Jaisalmer](/golden-triangle-with-jaisalmer-cab) pages. For a painted-haveli town on the same side of Jaipur, see [Mandawa](/golden-triangle-with-mandawa-cab)."),
      ],
    },
    {
      h2: "5-Day Golden Triangle Tour with Neemrana: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Arrive in Delhi, Humayun's Tomb and Qutub Minar", "Local", "Delhi"],
            ["2", "To Agra: Taj Mahal and Agra Fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, then Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort and City Palace, then the fort at Neemrana", "≈150 km", "Neemrana"],
            ["5", "Fort morning, drive to Delhi", "≈120 km", "Home or onward"],
          ],
          "Approximate road distances; the last two days are short and relaxed.",
        ),
        MAP("Golden Triangle with Neemrana route: Delhi, Agra, Jaipur, Neemrana and back to Delhi", "New Delhi", "New Delhi", "Agra to:Jaipur to:Neemrana, Rajasthan"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Your driver meets you after landing and takes you to the hotel. If you have the energy, spend the afternoon at the Qutub Minar, a tall sandstone tower from the 12th century, and walk through the lawns of Humayun's Tomb as the sun lowers."),
        P("Delhi traffic peaks in the evening, so aim to be back at the hotel by sunset. Eat nearby and sleep early."),
        P("Mention any dietary needs now, since fort kitchens like to know in advance."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("Start at 8 AM for Agra along the expressway, with a tea stop at a quiet rest area. After checking in, rest through the heat of the day and visit the Taj Mahal when the light is gentle. Cover your shoulders if you visit the main tomb and keep your bag small."),
        P("Agra Fort is the second great monument, with courtyards of marble and sandstone that look over the river. For planning tips, see [cab service in Agra](/popular-routes/cab-service-in-agra) and the [Delhi to Agra cab](/delhi-to-agra-cab-service) page."),
        P("Dinner by the fort lets you taste Agra's old-city Mughlai cooking."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("After an early breakfast, drive to Fatehpur Sikri and spend a couple of hours there with a guide. You walk through courtyards, palaces and the white-marble tomb of Salim Chishti, then continue to Jaipur, about 240 km. The road is straight and well maintained."),
        P("Arrive in Jaipur in the late afternoon. If time permits, visit a block-printing workshop or sit in a rooftop cafe to watch the Hawa Mahal glow. The [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page lists sights on the road."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Enter Amber Fort early to enjoy the courtyards before the buses arrive, then see the City Palace and Jantar Mantar. After lunch, drive north-east on the Jaipur–Delhi highway, about 150 km and three hours, to Neemrana."),
        P("You will reach the fort by late afternoon. Walk up through the levels, find a terrace with a view and order tea before dinner. Many rooms look across the plain towards Alwar, and the fort often holds music evenings."),
        P("If you like adventure, ask about the zip-line course near the fort, which runs across the ravines at the foot of the hill."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Wake slowly and have breakfast on a terrace. Walk the lower courtyards, where the carved stone and painted ceilings look best in morning light, and buy a few crafts from the shop. Check-out is generally late morning."),
        P("The drive to Delhi is about 120 km, roughly two and a half hours, and your driver drops you at your hotel, airport or station. For airport timing, read the [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page."),
      ],
    },
    {
      h2: "Distances and Drive Times to Neemrana",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3½–4 h"], ["Agra to Jaipur", "≈240 km", "4½–5 h"], ["Jaipur to Neemrana", "≈150 km", "2.5–3 h"], ["Neemrana to Delhi", "≈120 km", "2.5–3 h"]],
          "Times assume steady traffic and no long breaks.",
        ),
        P("Neemrana is close enough to Delhi that guests often visit for a night even without the Golden Triangle. Your driver can also bring you from Delhi in a single morning."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Neemrana: Private Car Fare Estimates",
      blocks: [
        P("Over the five days the car runs roughly 800–900 km; here is what that costs in each vehicle at its published per-km rate."),
        FARES(800, 900, "These are kilometre-based figures; extra charges such as allowance, tolls and tax appear separately in your quote."),
        NOTE("Rooms, entry fees and meals are outside the car fare and are not quoted by us."),
      ],
    },
    {
      h2: "Choosing a Car for Five Days",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), about " + sedanRange(800, 900) + ", suits a couple. An [Ertiga](/golden-triangle-ertiga-taxi), around " + ertigaRange(800, 900) + ", is better for a family of five. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), about " + crystaRange(800, 900) + ", adds comfort for older travellers on the longest days."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Neemrana",
      blocks: [
        TABLE(
          ["Season", "Months", "At the fort", "The cities"],
          [["Winter", "October to March", "Cool evenings, open terraces, popular weekends", "Pleasant"], ["Summer", "April to June", "Hot, with good indoor spaces and a pool", "Very hot"], ["Monsoon", "July to September", "Green hills and cooler air", "Humid, with showers"]],
          "General patterns only.",
        ),
        P("Winter weekends are busiest, so book the fort room early. In the monsoon, the Aravalli hills turn green and the fort feels wonderfully quiet."),
      ],
    },
    {
      h2: "Life Inside a Fort Palace",
      blocks: [
        P("Neemrana's rooms are named after the people, clans or periods that shaped the fort. Some are cave-like and cool, others open into airy balconies. Because the fort is built on a slope, you walk steps and ramps between levels, so pack shoes with grip."),
        UL("Ask for a room with a view if you prefer light and air.", "Choose a lower-level room if you find stairs difficult.", "Dine on a terrace when the weather permits.", "Look at the old frescoes and stonework in the shaded passages."),
        P("The restoration of the fort is one of the best-known heritage projects in India, and guided tours explain how ruins became rooms."),
      ],
    },
    {
      h2: "Things to Do Near Neemrana",
      blocks: [
        P("Besides the fort itself, the area has a few other attractions. A step well in the village of Neemrana is a short drive away, and the old market sells simple crafts and sweets. Adventure seekers can try zip-lining, while others prefer to rest by the pool."),
        P("If you have extra time, a drive towards Alwar leads to the Sariska reserve, a tiger habitat, though a separate day is needed."),
      ],
    },
    {
      h2: "Fitting Neemrana Around Your Flight",
      blocks: [
        P("Because Neemrana is only 120 km from Delhi, it works well when your flight leaves in the evening. Leave the fort after breakfast and reach the airport by mid-afternoon. For night flights, you can enjoy the fort until lunch."),
        P("Give yourself a margin of three hours at the airport and tell your driver your terminal. Delhi's outer roads can be slow in the late afternoon."),
      ],
    },
    {
      h2: "A Sample Evening at the Fort",
      blocks: [
        P("Arrive in time for tea and spend the late afternoon exploring the levels with a guide or on your own. Climb to the highest terrace for the view, where the plain turns amber and the hills fade into haze. As darkness falls, lamps and candles light the passages, and the fort takes on a theatrical glow."),
        P("Dinner is often served in a courtyard or on a terrace, and on some evenings there is live folk music. Keep a shawl nearby, since the breeze on the hill can be cool even in the warm months."),
      ],
    },
    {
      h2: "Which Room to Ask For",
      blocks: [
        P("Because the fort is built in tiers, rooms differ widely. Upper rooms catch the breeze and the view but need more steps. Lower rooms are quicker to reach and tend to be cooler in summer. Some have private terraces, and some share courtyards. Share your priorities when you book, whether that is a view, easy access or quiet, and the hotel can match you to a suitable room."),
        P("If anyone in your group has difficulty with stairs, say so in advance, and ask whether a lift or a ground-level room is available."),
      ],
    },
    {
      h2: "Packing for a Fort Stay",
      blocks: [
        P("Pack light cotton for the day and a layer for the evening. Wear shoes with grip, since the stone steps can be worn and uneven. Bring a torch or your phone light for the passages at night, and a small day bag for camera and water."),
        P("If you plan to use the pool or spa, bring swimwear and sunscreen. Because the fort is far from big shops, carry any medicines you need."),
      ],
    },
    {
      h2: "Why the Delhi–Jaipur Highway Suits a Stop",
      blocks: [
        P("The highway between Jaipur and Delhi is one of the busiest roads in the country, and the last stretch near Gurugram can be slow. Breaking the journey halfway lets you avoid the afternoon peak, arrive in Delhi on a clear road the next morning and enjoy a restful evening instead of a long drive."),
        P("Drivers also appreciate the stop, since a shorter final day means better rest and a safer drive. It is a sensible plan for anyone who has flown a long way and will fly home soon."),
      ],
    },
    {
      h2: "Money, Signal and Practical Matters",
      blocks: [
        P("Card payment is accepted at the fort, but carry some cash for tips, crafts and small purchases in the village. Mobile signal is generally good on the highway but can weaken in the courtyards, so download any maps you need in advance."),
        P("Ask the reception about luggage handling, since porters carry bags up the slopes, and agree on tips discreetly."),
      ],
    },
    {
      h2: "Combining Neemrana with a Short Delhi Break",
      blocks: [
        P("Some guests arrive in Delhi a day early to sleep off the flight and visit the fort first, then begin the Golden Triangle from there. Because Neemrana lies on the Jaipur road, the driver can pick you up from the airport in the morning, spend the evening at the fort and carry on to Jaipur the next day."),
        P("This reversed plan suits those who fly in late and want a gentle first night rather than a hotel in the capital."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("Add a wildlife stop with [Ranthambore](/golden-triangle-with-ranthambore-cab) or [Bharatpur](/golden-triangle-with-bharatpur-cab). For hills, see [Shimla](/golden-triangle-with-shimla-cab). For a Himalayan finish, see [Rishikesh](/golden-triangle-with-rishikesh-cab)."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Neemrana",
      blocks: [
        OL(
          "Tell us the travel dates, the number of guests and the car you prefer, by form, WhatsApp or phone.",
          "Read the quote we send back: it lists the car, the kilometres and each charge.",
          "Confirm and pay the advance.",
          "Driver and car details arrive before your departure.",
        ),
        P("The [private car with driver](/golden-triangle-private-car-with-driver) page explains the service, and the [Terms & Conditions](/terms-conditions) cover changes and cancellations."),
      ],
    },
  ],
  faqs: [
    FAQ("Where is Neemrana?", "On the Delhi–Jaipur highway in Rajasthan, about 120 km from Delhi and 150 km from Jaipur."),
    FAQ("Is one night enough?", "Yes. One night gives you an evening and a morning, which is how most visitors enjoy the fort."),
    FAQ("Is it suitable for elders?", "The fort has many steps, so ask for a lower-level room and move at a gentle pace."),
    FAQ("What does the trip cost in a sedan?", `Distance alone is around ${sedanRange(800, 900)}, plus the extras in the quote.`),
    FAQ("And in an Innova Crysta?", `Roughly ${crystaRange(800, 900)} on distance alone.`),
    FAQ("Can we visit Neemrana as a day trip from Delhi?", "Yes, though most people prefer a night to enjoy the evening light."),
    FAQ("Do we have to book the hotel ourselves?", "Yes. We provide the car and driver; you book hotels, or ask us for suggestions."),
    FAQ("What is the best month to go?", "From October to March, the weather suits terraces and open courtyards."),
    FAQ("Can we combine this with Ranthambore?", "Yes, but it adds days. See the Ranthambore page for a seven-day plan."),
    FAQ("Is there a zip-line?", "Adventure activities operate near the fort; ask the hotel for current details and age limits."),
    FAQ("Does the driver stay for the whole trip?", "Yes, one driver and the same car accompany you throughout."),
    FAQ("Can we reverse the route?", "Yes. You can go to Neemrana first and finish in Agra."),
  ],
  related: ["golden-triangle-4-days", "golden-triangle-5-days", "jaipur-to-delhi-taxi", "golden-triangle-with-mandawa-cab", "golden-triangle-with-bharatpur-cab", "golden-triangle-with-jodhpur-cab", "golden-triangle-sedan-taxi", "golden-triangle-airport-transfer"],
  conclusion: "Neemrana turns the last day of the Golden Triangle into a stay in a hill fort: five days, one car and driver, about 800–900 km and a night above the Aravalli plain. Share when you want to go and with whom; we answer with a written quote.",
}
