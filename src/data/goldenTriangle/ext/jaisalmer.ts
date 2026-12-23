import type { GTPage } from "../types"
import { EXISTING, WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "./helpers"

const D1 = "Day 1: Delhi Arrival"
const D2 = "Day 2: Delhi to Agra"
const D3 = "Day 3: Agra to Jaipur by Way of Fatehpur Sikri"
const D4 = "Day 4: Jaipur at Leisure"
const D5 = "Day 5: Jaipur to Jodhpur"
const D6 = "Day 6: Jodhpur Fort and the Drive to Jaisalmer"
const D7 = "Day 7: Jaisalmer Fort and the Sam Sand Dunes"
const D8 = "Day 8: Jaisalmer to Bikaner"
const D9 = "Day 9: Bikaner to Delhi"

export const jaisalmer: GTPage = {
  slug: "golden-triangle-with-jaisalmer-cab",
  group: "extension",
  keyword: "9 day golden triangle tour with jaisalmer",
  secondary: ["private golden triangle tour with jaisalmer from delhi","golden triangle with jaisalmer by car with driver","golden triangle and jaisalmer 9 days itinerary","delhi agra jaipur jaisalmer tour package","thar desert camel safari tour","golden triangle with desert rajasthan"],
  label: "Golden Triangle with Jaisalmer Cab Service",
  metaTitle: "9-Day Private Golden Triangle Tour with Jaisalmer by Car",
  metaDescription:
    "9-day private Golden Triangle tour with Jaisalmer by car and driver from Delhi: Jaipur, Jodhpur, the desert fort and Bikaner. Itinerary, route map and fares.",
  h1: "9-Day Golden Triangle Tour with Jaisalmer: Private Car and Driver for the Rajasthan Desert Loop",
  intro: [
    "Jaisalmer is the golden city on the edge of the Thar Desert, a sandstone fort still lived in, havelis carved like lace and dunes where the day ends with a camel ride. The **9-day Golden Triangle tour with Jaisalmer** adds it to Delhi, Agra and Jaipur by way of Jodhpur, then returns through Bikaner.",
    "It is the longest of our extensions, about 2,150–2,300 km over nine days, so it suits travellers who want the full width of Rajasthan. This page gives the day plan, the long drives, the desert night, honest advice about heat and fatigue, and fare estimates for each car.",
  ],
  image: hero("jaisalmer-sandstone-rooftops-and-guests", "Guests relaxing on a sandstone rooftop terrace among the golden havelis of Jaisalmer", "50% 50%"),
  photos: [
    photo(D1, "qutub-minar-delhi-red-sandstone-tower", "Red sandstone tower of the Qutub Minar with ruined arches and lawns in Delhi", "Qutub Minar in Delhi, one monument on an easy first day"),
    photo(D2, "taj-mahal-agra-guest-on-marble-platform", "Guest sitting on a marble platform with the Taj Mahal behind in Agra", "The Taj Mahal from the marble platform"),
    photo(D4, "amber-fort-jaipur-courtyard-guests", "Three travellers in the gardens of Amber Fort in Jaipur", "Amber Fort's garden courtyard in Jaipur"),
    photo(D7, "jaisalmer-golden-city-rooftops-at-dusk", "Golden sandstone rooftops of Jaisalmer at dusk seen from the fort wall", "Jaisalmer's rooftops at dusk from the fort"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Jodhpur – Jaisalmer – Bikaner – Delhi"],
    ["Duration", "9 days, 8 nights"],
    ["Total distance", "≈2,150–2,300 km"],
    ["Longest drive", "≈470 km (Bikaner → Delhi)"],
  ],
  form: { trip: "Golden Triangle with Jaisalmer (Delhi – Agra – Jaipur – Jodhpur – Jaisalmer – Bikaner – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Jaipur", "Jodhpur", "Jaisalmer", "Sam Sand Dunes", "Bikaner", "Delhi"],
  sections: [
    {
      h2: "Why Go from the Golden Triangle to Jaisalmer",
      blocks: [
        P("By the time you reach Jaisalmer you have seen marble, red sandstone and pink walls. The city is the last colour on the palette: honey-yellow stone that glows at sunset, surrounded by flat desert. It is far from everything else, and that distance is part of the charm."),
        P("The route is a loop, not a line. You go west by Jodhpur, which breaks the long journey into manageable stages, and you return through Bikaner, a desert city with a great fort and a temple of rats at nearby Deshnok. The extra stop makes the drive home shorter than a straight road back from Jaisalmer would be, and it adds a fort worth seeing."),
        P("Compare it with the shorter [Golden Triangle with Jodhpur](/golden-triangle-with-jodhpur-cab) if you have a week and not ten days."),
      ],
    },
    {
      h2: "9-Day Golden Triangle Tour with Jaisalmer: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Delhi arrival", "Local", "Delhi"],
            ["2", "Delhi to Agra, Taj Mahal, Agra Fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, Agra to Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort, City Palace, Hawa Mahal", "Local", "Jaipur"],
            ["5", "Jaipur to Jodhpur", "≈335 km", "Jodhpur"],
            ["6", "Mehrangarh Fort, then Jodhpur to Jaisalmer", "≈285 km", "Jaisalmer"],
            ["7", "Jaisalmer Fort, havelis, Sam dunes at sunset", "Local, ≈90 km round trip to the dunes", "Jaisalmer or desert camp"],
            ["8", "Jaisalmer to Bikaner", "≈330 km", "Bikaner"],
            ["9", "Bikaner Fort, then Bikaner to Delhi", "≈470 km", "Home or onward"],
          ],
          "Approximate road distances; the last day is long and starts early.",
        ),
        MAP("Golden Triangle with Jaisalmer route: Delhi, Agra, Jaipur, Jodhpur, Jaisalmer, Bikaner and back to Delhi", "New Delhi", "New Delhi", "Agra to:Jaipur to:Jodhpur to:Jaisalmer to:Bikaner"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Your driver collects you at the airport or hotel. Keep this day short: a visit to one monument and an early dinner leave you fresh for a nine-day journey. If you arrive overnight, ask for a late hotel check-in or a rest day before the drive."),
        P("The Qutub Minar is a good single stop for a first afternoon. The fluted red sandstone tower rises about 73 metres, it dates from the end of the 12th century, and the complex around it is a UNESCO World Heritage Site. Walk slowly past the carved verses on the shaft, the ruined arches of the old mosque and the ancient iron pillar that stands in the courtyard. Allow about an hour and a half, and note that visitors cannot climb inside the tower."),
        P("Delhi is warm for most of the year, so go in the late afternoon, when the stone turns amber and the lawns fill with families. Carry a water bottle, a hat and a light scarf, and keep your passport or photo ID with you for the ticket counter. Your driver can wait close to the gate, so there is no need to hunt for a taxi when you leave."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("The expressway to Agra is about 230 km. After lunch, visit the Taj Mahal, which turns from white to pink as the sun lowers, then see Agra Fort. The marble tomb stays closed every Friday, so your arrival date decides which city comes first."),
        P("For the road, tolls and rules at the monument, see our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page."),
        { t: "p", text: "Because this is a long trip, treat the early days as a warm-up. Leave Delhi at a relaxed hour and stop for tea at the halfway point of the expressway. In Agra, the Taj Mahal is the main event, but a quiet stroll in the Mehtab Bagh garden across the river is a calm way to end the day. Keep dinner simple and sleep early, because the road west begins in two days." },
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Leave early, stop at Fatehpur Sikri for two hours and take the highway on to Jaipur, about 240 km. By evening you are in the Pink City, ready for dinner near the old walls."),
        { t: "p", text: "Fatehpur Sikri is a good place to stretch your legs before the highway. A guide can explain how the city was planned and why it was left, and the courtyard of the mosque is peaceful in the late morning. After lunch, the road to Jaipur crosses flat farmland, and the driver will break the drive whenever you like. Reach your hotel by evening and settle in, since you stay two nights." },
        { t: "p", text: "Carry a small cooler bag with water and fruit; the highway stretches between towns can be long." },
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Day four is the buffer day of the trip. Use it for Amber Fort in the morning, the City Palace and observatory after lunch, and shopping in the evening. Jodhpur, Jaisalmer and Bikaner all have markets, but Jaipur is best for gemstones, printed fabric and blue pottery."),
        P("For a fuller picture of two days in the city, read our [Golden Triangle 5 days](/golden-triangle-5-days) page."),
        { t: "p", text: "Day four is deliberately light so that your body adjusts before the desert. Start with Amber Fort when it opens, then see the City Palace and the Jantar Mantar observatory. After lunch, rest at the hotel, then shop in the bazaars, where block-printed cotton, leather shoes and silver are good value. A thali dinner at a rooftop restaurant finishes the day, and the early night is worth it because Jodhpur is a long drive away." },
      ],
    },
    {
      h2: D5,
      blocks: [
        P("The road west is about 335 km and takes around six hours via Ajmer. This is the first drive into the dry country, with fewer towns and more empty land. Lunch in Ajmer or Beawar is wise, and you arrive in Jodhpur by late afternoon."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Visit Mehrangarh Fort when it opens, an hour and a half is enough if you are pressed, and leave the city around noon. The road to Jaisalmer is about 285 km and takes four and a half to five hours, through desert scrub with wind turbines and the occasional camel. You reach the golden city in the evening and can walk to the fort wall for sunset."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Morning belongs to Jaisalmer Fort, a living fort where families still run shops and guesthouses inside the walls. Stop at the Jain temples, then walk to Patwon Ki Haveli, a cluster of carved mansions, and Nathmal Ki Haveli. Gadisar Lake, a short drive away, is good in the afternoon."),
        P("In the late afternoon, drive to the Sam Sand Dunes, about 40–45 km west, for a camel ride at sunset. Some guests stay in a desert camp overnight with folk music and a campfire; others return to the city. The driver waits at the camp entrance."),
        UL("Book camp nights in advance in winter; they sell out.", "Wear closed shoes and carry a scarf for blowing sand.", "Dunes are cold after dark between November and February, so bring a jacket.", "Ask for a clear price for the camel ride before you climb on."),
      ],
    },
    {
      h2: D8,
      blocks: [
        P("The drive to Bikaner is about 330 km and takes around six hours, through open desert and a few small towns. Reach the city by late afternoon and spend the evening in the old city, where the havelis have fine stone work."),
      ],
    },
    {
      h2: D9,
      blocks: [
        P("Visit Junagarh Fort in the morning, one of the few forts in Rajasthan not built on a hill. If you like, add Deshnok's Karni Mata temple, about 30 km away, where thousands of rats live and are fed by worshippers. Then begin the 470 km drive to Delhi, about eight to nine hours. Leave by noon at the latest."),
        P("If you fly late at night, the [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page explains how we time the drop."),
      ],
    },
    {
      h2: "Distances and Drive Times to Jaisalmer",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3.5–4 h"], ["Agra to Jaipur", "≈240 km", "4.5–5 h"], ["Jaipur to Jodhpur", "≈335 km", "5.5–6 h"], ["Jodhpur to Jaisalmer", "≈285 km", "4.5–5 h"], ["Jaisalmer to Bikaner", "≈330 km", "5.5–6 h"], ["Bikaner to Delhi", "≈470 km", "8–9 h"]],
          "Typical times without long stops.",
        ),
        P("Delhi to Jaisalmer direct is about 780 km, which our [Delhi to Jaisalmer cab](/delhi-to-jaisalmer-cab-service) page covers. This loop goes the long way round on purpose."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Jaisalmer: Private Car Fare Estimates",
      blocks: [
        P("The whole nine-day loop covers about 2,150–2,300 km, including local sightseeing and the run to the dunes. Multiply the distance by the rate and you get the figures below."),
        FARES(2150, 2300, "Rate times kilometres. The final quote also lists driver allowance, toll plazas, parking, state taxes and GST."),
        NOTE("Camp nights, camel rides, tickets and meals are paid by you. The written quote names every car-related charge before you decide."),
      ],
    },
    {
      h2: "Which Car for a 9-Day Rajasthan Drive",
      blocks: [
        P("A trip of more than 2,000 km deserves a comfortable car. A [sedan](/golden-triangle-sedan-taxi), at about " + sedanRange(2150, 2300) + ", suits a couple. An [Ertiga](/golden-triangle-ertiga-taxi), at about " + ertigaRange(2150, 2300) + ", is more comfortable for families. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), at about " + crystaRange(2150, 2300) + ", is best for elders or six people. A larger group may prefer a Tempo Traveller at ₹26 per km."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Jaisalmer",
      blocks: [
        TABLE(
          ["Season", "Months", "Desert", "Cities"],
          [["Winter", "November to February", "Best weather; cold nights in camp", "Comfortable and busy"], ["Spring", "March", "Warm and clear", "Pleasant"], ["Summer", "April to June", "Very hot, over 40 degrees", "Hot; start early"], ["Monsoon", "July to September", "Light rain, hazy dunes", "Humid"]],
          "General patterns; check the forecast before you travel.",
        ),
        P("Jaisalmer's Desert Festival falls in the cool season, usually in February, and brings folk music and a turban competition to the dunes. Hotels fill quickly, so book early."),
      ],
    },
    {
      h2: "Staying Safe and Comfortable in the Desert",
      blocks: [
        UL("Drink more water than you think you need; dry heat dehydrates quietly.", "Wear a hat and sunglasses, and use sunscreen even in winter.", "Choose camp operators with good reviews and a clear price; confirm that the camp has a toilet and a hot meal.", "Do not leave valuables in a tent."),
        P("The driver carries bottled water on long desert stretches. Ask him to stop whenever you need a break."),
      ],
    },
    {
      h2: "What to Buy in Jaisalmer and Bikaner",
      blocks: [
        P("Jaisalmer's shops sell mirror-work textiles, camel-leather bags and silver, and the lanes below the fort are good for browsing. Bikaner is known for namkeen snacks, especially bhujia, and for sweets such as rasgulla. Both cities are great places to pick up gifts that pack flat."),
        UL("Mirror-work cushion covers and bedspreads: check the stitching.", "Camel-leather bags and belts: smell and feel the leather before you buy.", "Bikaneri bhujia and sweets: buy sealed packs for the flight.", "Rajasthani wall hangings: roll them, do not fold."),
      ],
    },
    {
      h2: "More to See Around Jaisalmer",
      blocks: [
        P("With a spare morning, the area around the city has several quiet places. Bada Bagh, a short drive north, holds the royal cenotaphs in golden stone and looks best in the late afternoon. Kuldhara, about 18 km away, is a village that was abandoned long ago and still stands, roofless, in the sun."),
        TABLE(
          ["Place", "Approx. distance from Jaisalmer", "What to expect"],
          [["Bada Bagh cenotaphs", "≈6 km", "Carved memorials and a view over wind turbines"], ["Kuldhara village", "≈18 km", "Ruined village, best in the morning"], ["Gadisar Lake", "≈2 km", "A lake with small temples and boats"], ["Sam Sand Dunes", "≈40–45 km", "Camel rides and a sunset over the sand"]],
          "Entry rules and times change; check them on the day.",
        ),
      ],
    },
    {
      h2: "Bikaner Highlights Before the Long Drive Home",
      blocks: [
        P("Bikaner is easy to underrate. Its Junagarh Fort has palaces with painted ceilings, mirrors and gilded halls, and the old city has red sandstone havelis with carved balconies. The National Research Centre on Camels, a little outside the city, offers a camel milk tasting and a short visit for curious guests."),
        UL("Reach Junagarh Fort when it opens; it is a flat walk with few steps.", "Sample the sweets and namkeen at a shop in the old city before you leave.", "If you plan to visit Deshnok, wear socks, as shoes are not allowed in the temple.", "Fill up on water and snacks; the road to Delhi has fewer rest stops than the highways near Jaipur."),
        P("If the 470 km drive feels too much, tell us and we add a night at Mandawa or Jhunjhunu on the way, and the written quote reflects the change."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("If this plan is longer than your holiday, the [Pushkar extension](/golden-triangle-with-pushkar-cab) or the [Ranthambore extension](/golden-triangle-with-ranthambore-cab) is a shorter way to add Rajasthan. For a lake city, see [Udaipur](/golden-triangle-with-udaipur-cab). To start from the basics, visit the [Golden Triangle taxi service](/golden-triangle-taxi) page."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Jaisalmer",
      blocks: [
        OL(
          "Send your dates, the number of travellers and bags, and whether you want a desert camp night, by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555.",
          "We send a rupee quote that names the car, the total kilometres and each extra charge.",
          "Once you agree, pay the advance given in the quote.",
          "Your driver's name, number and car details arrive before you leave.",
        ),
        P("The [private car with driver](/golden-triangle-private-car-with-driver) page covers how the chauffeur works, and the [Terms & Conditions](/terms-conditions) cover changes and refunds."),
      ],
    },
  ],
  faqs: [
    FAQ("How many days are needed for the Golden Triangle with Jaisalmer?", "Nine days is the comfortable minimum for the full loop by road. If you fly out of Jaisalmer or Jodhpur, you can shorten it."),
    FAQ("How far is Jaisalmer from Jodhpur?", "About 285 km, a drive of four and a half to five hours."),
    FAQ("How far is Jaisalmer from Delhi?", "About 780 km by the direct road, roughly fourteen hours. This loop reaches it through the three cities, so it takes much longer."),
    FAQ("How far are the Sam Sand Dunes from Jaisalmer?", "About 40–45 km, usually a 45-minute drive."),
    FAQ("What is the best month for Jaisalmer?", "November to February is the best weather, though desert nights are cold."),
    FAQ("Do we need a desert camp?", "It is optional. A camp night gives you folk music and star gazing, but you can also return to Jaisalmer after the dunes."),
    FAQ("What does the loop cost in a sedan?", `A sedan works out near ${sedanRange(2150, 2300)} for the distance. Tolls, parking, allowance and GST are separate lines.`),
    FAQ("What does it cost in an Innova Crysta?", `Distance fare in An Innova Crysta is about ${crystaRange(2150, 2300)}. Driver allowance, tolls, parking and GST come on top.`),
    FAQ("Is Bikaner worth the stop?", "Yes. Junagarh Fort is a fine fort and the havelis are rich, and the stop breaks the long trip home."),
    FAQ("Can we fly back from Jaisalmer?", "Yes. Many guests fly from Jaisalmer or Jodhpur. Tell us when you request the quote and we plan the drop."),
    FAQ("Is this trip suitable for older travellers?", "Yes, with a comfortable car and extra rest days, but the long drives and desert heat need planning."),
    FAQ("Does the driver stay with us throughout?", "Yes. The same chauffeur and vehicle accompany you for the entire journey."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "agra-to-jaipur-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-with-jodhpur-cab", "golden-triangle-with-udaipur-cab", "golden-triangle-with-pushkar-cab", EXISTING.delhiJaipur.slug],
  conclusion: "Jaisalmer completes a grand Rajasthan loop: nine days, one car and driver, about 2,150–2,300 km and a night on the edge of the desert. Write to us with your dates and headcount and we reply with a written quote.",
}
