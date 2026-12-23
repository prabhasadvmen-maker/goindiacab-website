import type { GTPage } from "../types"
import { EXISTING, WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "./helpers"

const D1 = "Day 1: Delhi Welcome"
const D2 = "Day 2: Agra and the Taj Mahal"
const D3 = "Day 3: Fatehpur Sikri and Jaipur"
const D4 = "Day 4: Amber Fort and the Pink City"
const D5 = "Day 5: Jaipur to Jodhpur"
const D6 = "Day 6: Mehrangarh Fort and the Blue City"
const D7 = "Day 7: Jodhpur to Mandawa"
const D8 = "Day 8: Mandawa to Delhi"

export const jodhpur: GTPage = {
  slug: "golden-triangle-with-jodhpur-cab",
  group: "extension",
  keyword: "8 day golden triangle tour with jodhpur",
  secondary: ["private golden triangle tour with jodhpur from delhi","golden triangle with jodhpur by car with driver","golden triangle and jodhpur 8 days itinerary","delhi agra jaipur jodhpur tour package","mehrangarh fort tour from delhi","golden triangle with royal rajasthan"],
  label: "Golden Triangle with Jodhpur Cab Service",
  metaTitle: "8-Day Private Golden Triangle Tour with Jodhpur by Car",
  metaDescription:
    "Book an 8-day Golden Triangle tour with Jodhpur by private car with driver. Delhi, Agra, Jaipur, the Blue City and Mandawa, with a route map and fare estimates.",
  h1: "8-Day Golden Triangle Tour with Jodhpur: Private Car and Driver Through Agra, Jaipur and the Blue City",
  intro: [
    "Jodhpur is the gateway to the Thar Desert and home to Mehrangarh, one of India's largest forts, rising above a maze of blue-painted houses. The **8-day Golden Triangle tour with Jodhpur** takes the usual three cities and continues west by road, then returns to Delhi through the painted havelis of Shekhawati.",
    "The route covers about 1,600–1,750 km in eight days, and one driver keeps the schedule steady the whole way. You will find the plan for each day, the long drives, the sights worth the time in Jodhpur, the Mandawa stop on the way home and a fare table for each car.",
  ],
  image: hero("jodhpur-mehrangarh-cannon-over-the-blue-city", "Old cannon on the ramparts of Mehrangarh Fort looking over the blue houses of Jodhpur", "50% 55%"),
  photos: [
    photo(D4, "amber-fort-jaipur-guests-golden-hour", "Two guests posing with Amber Fort on the hill behind them in warm evening light", "Amber Fort in Jaipur, best visited early"),
    photo("What to Eat and Buy in Jodhpur", "jodhpur-blue-lane-seen-from-above", "Narrow lane of blue and orange painted houses in the old city of Jodhpur seen from a rooftop", "The blue lanes of Jodhpur's old city"),
    photo(D6, "mehrangarh-fort-phool-mahal-jodhpur", "Painted and gilded hall with stained glass windows inside Mehrangarh Fort in Jodhpur", "Inside the palace rooms of Mehrangarh Fort"),
    photo("More to See Around Jodhpur", "jodhpur-mehrangarh-and-umaid-bhawan-at-dusk", "Mehrangarh Fort and Umaid Bhawan Palace lit up at dusk above Jodhpur", "Mehrangarh Fort above the city at dusk, with Umaid Bhawan Palace below"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Jodhpur – Mandawa – Delhi"],
    ["Duration", "8 days, 7 nights"],
    ["Total distance", "≈1,600–1,750 km"],
    ["Longest drive", "≈350 km (Jodhpur → Mandawa)"],
  ],
  form: { trip: "Golden Triangle with Jodhpur (Delhi – Agra – Jaipur – Jodhpur – Mandawa – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Jaipur", "Jodhpur", "Mandawa", "Delhi"],
  sections: [
    {
      h2: "Why Take the Golden Triangle on to Jodhpur",
      blocks: [
        P("Agra and Jaipur show Rajasthan at its most polished. Jodhpur shows it at its most dramatic: a fortress on a 120-metre rock, a market built around a clock tower and a quarter of tightly packed blue houses below. It feels older, rougher and more local than the cities that come before it."),
        P("The route home is where this plan separates itself from other Rajasthan tours. Instead of returning along the busy Jaipur highway, the car heads north through the Shekhawati region, a district of merchant towns whose mansions are covered in painted murals. Mandawa is the best-known, and a night in a restored haveli is a treat after the highway."),
        P("For a shorter trip, compare the [Golden Triangle with Pushkar](/golden-triangle-with-pushkar-cab). For a longer desert journey, the [Golden Triangle with Jaisalmer](/golden-triangle-with-jaisalmer-cab) continues west past Jodhpur."),
      ],
    },
    {
      h2: "8-Day Golden Triangle Tour with Jodhpur: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Delhi welcome and sightseeing", "Local", "Delhi"],
            ["2", "Delhi to Agra with Taj Mahal and Agra Fort visits", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, Agra to Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort, City Palace, markets", "Local", "Jaipur"],
            ["5", "Jaipur to Jodhpur via Ajmer", "≈335 km", "Jodhpur"],
            ["6", "Mehrangarh Fort, Jaswant Thada, old city", "Local", "Jodhpur"],
            ["7", "Jodhpur to Mandawa, painted havelis", "≈350 km", "Mandawa"],
            ["8", "Mandawa to Delhi", "≈270 km", "Home or onward"],
          ],
          "Approximate road distances; the return leg through Shekhawati avoids the highway you used on the way out.",
        ),
        MAP("Golden Triangle with Jodhpur route: Delhi, Agra, Jaipur, Jodhpur, Mandawa and back to Delhi", "New Delhi", "New Delhi", "Agra to:Jaipur to:Jodhpur to:Mandawa"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Meet the driver at the airport or hotel and keep the first day light. A mid-afternoon visit to Humayun's Tomb and a stroll along Rajpath is enough, with dinner near the hotel. The next seven days include long drives, so the best thing you can do on day one is rest."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("The expressway to Agra takes about four hours, so you arrive in time for lunch and an afternoon at the Taj Mahal. Visit Agra Fort afterwards, and keep sunset for the Mehtab Bagh viewpoint if the light is clear. Note that Friday is the Taj's weekly closure; give us your calendar and we place Agra on another day."),
        P("More detail on the first drive is in our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") guide."),
        { t: "p", text: "Aim to leave Delhi by 8 AM so that you reach Agra for a late lunch. The Taj Mahal is open from sunrise to sunset on most days, and entry tickets are cheaper online. Remember that shoe covers, a small bag and a bottle of water are all you need inside, since larger bags go to the cloakroom. Agra Fort, a red sandstone fortress on the river, makes a good second visit before the evening." },
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Stop at Fatehpur Sikri on the way west and allow about two hours. Then drive to Jaipur, about 240 km. The highway passes Bharatpur and Dausa, and the [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page lists food stops and fuel points."),
        { t: "p", text: "Fatehpur Sikri sits about 40 km from Agra, close enough to visit in the morning before you start the westward drive. Walk through the Buland Darwaza, one of the tallest gateways in India, and the royal courtyards where Akbar held court. Lunch is easy in the town, and the rest of the drive to Jaipur takes about three hours along a good highway. Keep an hour in hand for photographs at the gateway, because the light there is lovely in the morning." },
      ],
    },
    {
      h2: D4,
      blocks: [
        P("The morning is for Amber Fort and its mirror palace, and the afternoon for the City Palace and the observatory of Jantar Mantar. Take time in the bazaars for textiles and silver. Jodhpur has more leather and spices, so save money for there."),
        { t: "p", text: "Amber Fort is best before 10 AM when it is cool and quieter. You can walk up the ramp or take a jeep, and the mirrored palace inside is the highlight. In the afternoon, the City Palace and the Jantar Mantar give you the royal side of Jaipur. If you have energy in the evening, walk through Johari Bazaar for jewellery and textiles. Because Jodhpur has its own markets, buy only what you love here." },
      ],
    },
    {
      h2: D5,
      blocks: [
        P("The road to Jodhpur is about 335 km, five and a half to six hours via Ajmer and Beawar. It crosses dry, open country, with temples and small towns along the way. Stop in Ajmer or near Beawar for lunch, and arrive in Jodhpur by late afternoon."),
        P("If you want to add Pushkar to this day, the lake is a short detour from Ajmer; see the [Pushkar extension](/golden-triangle-with-pushkar-cab) for the details."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Start at Mehrangarh Fort when it opens. The audio guide is good, the museum holds palanquins and howdahs, and the ramparts have the finest view over the blue houses. Nearby, Jaswant Thada is a white marble memorial with a quiet garden."),
        P("In the afternoon, walk the old city around the Clock Tower and Sardar Market, where spices, textiles and handicrafts are sold. Try the pyaaz kachori and a glass of makhaniya lassi. Umaid Bhawan Palace has a museum for visitors, and part of it is a luxury hotel."),
        UL("Use the lift or walk down from the fort; the climb is steep in the heat.", "Photograph the Blue City from the ramparts at the end of the afternoon.", "Allow time for a stop at the Mandore gardens if you like cenotaphs.", "Bargain gently in the market, but pay what feels fair for craftwork."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Leave early for Mandawa, about 350 km and six to seven hours, through Nagaur and the Shekhawati plains. In the afternoon, walk the lanes of Mandawa, where merchant havelis are covered in painted murals of trains, gods and colonial figures. Many havelis are open to visitors for a small fee, and some are restored as hotels."),
      ],
    },
    {
      h2: D8,
      blocks: [
        P("The final drive is about 270 km to Delhi, five to six hours. If you want to visit another painted town, Nawalgarh and Fatehpur are close to Mandawa and can be added without changing the schedule much. Aim for Delhi by mid-afternoon if you have an evening flight."),
        P("For airport drops, see the [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page."),
      ],
    },
    {
      h2: "Distances and Drive Times to Jodhpur",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3.5–4 h"], ["Agra to Jaipur", "≈240 km", "4.5–5 h"], ["Jaipur to Jodhpur", "≈335 km", "5.5–6 h"], ["Jodhpur to Mandawa", "≈350 km", "6–7 h"], ["Mandawa to Delhi", "≈270 km", "5–6 h"]],
          "Typical times without long stops.",
        ),
        P("Delhi to Jodhpur direct is about 600 km, as our [Delhi to Jodhpur cab](/delhi-to-jodhpur-cab-service) page shows, but the loop above includes the Golden Triangle cities on the way."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Jodhpur: Private Car Fare Estimates",
      blocks: [
        P("The full loop covers about 1,600–1,750 km. Each row in the table multiplies that range by the car's per-km rate."),
        FARES(1600, 1750, "These are distance figures. The driver's night allowance, tolls, parking, any levy at state borders and GST are extra."),
        NOTE("Entry tickets, hotels and meals are your own spending. The car fare covers the driver and vehicle, and the quote shows each extra charge before you confirm."),
      ],
    },
    {
      h2: "Choosing a Car for the Jodhpur Loop",
      blocks: [
        P("The eight days include four drives of more than 300 km. A [sedan](/golden-triangle-sedan-taxi), about " + sedanRange(1600, 1750) + ", is suitable for a couple with light bags. An [Ertiga](/golden-triangle-ertiga-taxi), about " + ertigaRange(1600, 1750) + ", is better for a family. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), about " + crystaRange(1600, 1750) + ", is the choice for elders or heavy luggage."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Jodhpur",
      blocks: [
        TABLE(
          ["Season", "Months", "What to expect"],
          [["Winter", "October to March", "Dry, sunny and cool; ideal for the fort and the markets"], ["Summer", "April to June", "Very hot; Jodhpur is on the edge of the desert, so start early"], ["Monsoon", "July to September", "Light rain, fewer visitors and clear air after showers"]],
          "General patterns; weather varies each year.",
        ),
        P("Jodhpur also hosts the Rajasthan International Folk Festival in the cool season, which fills hotels, so reserve early if your dates coincide."),
      ],
    },
    {
      h2: "What to Eat and Buy in Jodhpur",
      blocks: [
        P("Jodhpur's street food is among the best in Rajasthan. Look for mirchi bada, a stuffed green chilli fritter, and the pyaaz kachori at Sardar Market. A glass of lassi at a shop beside the Clock Tower is a local tradition. Sweet lovers should try mawa kachori and makhaniya lassi."),
        UL("Spices and tea blends: buy sealed packets so they stay fresh.", "Leather jootis (embroidered shoes): try them on and check the sole.", "Tie-dye scarves and cotton quilts: easy to pack.", "Antique-style furniture: ask about shipping before you buy, because the car cannot carry large pieces."),
      ],
    },
    {
      h2: "Shekhawati and the Painted Havelis of Mandawa",
      blocks: [
        P("Shekhawati was a trading region on caravan routes, and its merchants built large mansions with painted courtyards and gateways. Mandawa has the best-preserved street, and the small fort at its centre is now a hotel. A guide from the town can show you the best murals in about two hours."),
        P("If you prefer to return by the usual highway, tell us and we change day seven to the Jodhpur–Jaipur–Delhi road. See the [Golden Triangle 5 days](/golden-triangle-5-days) page for how guests pace the three cities on that stretch."),
      ],
    },
    {
      h2: "More to See Around Jodhpur",
      blocks: [
        P("If you have an extra half day, the countryside around Jodhpur is worth exploring. Mandore, a few kilometres north, holds the garden of royal cenotaphs and an old temple complex. Osian, about 65 km away, has an early temple group and, at the edge of the dunes, camel rides that give a short taste of the desert before Jaisalmer."),
        TABLE(
          ["Place", "Approx. distance from Jodhpur", "Why go"],
          [["Mandore Gardens", "≈9 km", "Cenotaphs of the Marwar rulers and a quiet garden"], ["Umaid Bhawan Palace museum", "≈5 km", "Palace rooms and a vintage car display"], ["Osian temples", "≈65 km", "Ancient temples and a desert edge for camel rides"], ["Bishnoi village visit", "≈25 km", "Rural crafts, wildlife and a village meal"]],
          "Distances are approximate; ask the driver to confirm opening times.",
        ),
        P("A village visit with a local guide is a good way to see how the desert communities live, and it adds a little over 50 km to the day."),
      ],
    },
    {
      h2: "Driving Tips for the Western Rajasthan Leg",
      blocks: [
        UL("Expect more trucks on the Ajmer–Beawar–Jodhpur road, so the driver may take a little longer than the map suggests.", "Fuel stops thin out beyond Ajmer. The driver tops up in advance, so you never worry about it.", "Carry water, a hat and sunscreen; roadside shade can be far apart.", "Keep a light jacket for winter evenings, which turn cold after sunset in the desert."),
        P("If you tire easily on long drives, tell us at booking and we space the days with an extra hotel night rather than a long push."),
      ],
    },
    {
      h2: "Pacing the Eight Days Sensibly",
      blocks: [
        P("The loop has two short days and four long ones. The short days are Delhi on day one and the sightseeing days in Jaipur and Jodhpur, and these are where you recover. If you are travelling with elders, protect them: choose the second-row seat, take the lift at Mehrangarh, and build in a long lunch on the day you drive from Jaipur."),
        P("Photographers should plan the fort for the first hour after it opens and the blue lanes at the end of the afternoon. Families with children can break the 350 km drive to Mandawa at a roadside restaurant with a play area, and the driver knows the best ones."),
      ],
    },
    {
      h2: "Other Rajasthan Extensions to Compare",
      blocks: [
        P("If a lake city appeals more than a desert fort, see the [Udaipur extension](/golden-triangle-with-udaipur-cab). For wildlife, look at [Ranthambore](/golden-triangle-with-ranthambore-cab). Travellers who want a Ganga stop on the return can read about [Haridwar](/golden-triangle-with-haridwar-cab). The main [Golden Triangle taxi](/golden-triangle-taxi) page covers the standard circuit."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Jodhpur",
      blocks: [
        OL(
          "Tell us your dates, group size and luggage by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555.",
          "Expect a written quote in rupees listing the vehicle, the route distance and all extras.",
          "Say yes and pay the advance it mentions.",
          "You get your driver's name and contact number before the trip begins.",
        ),
        P("Before you book, you may want to read the [private car with driver](/golden-triangle-private-car-with-driver) page and the [Terms & Conditions](/terms-conditions)."),
      ],
    },
  ],
  faqs: [
    FAQ("How many days should I plan for Jodhpur on this route?", "Eight days is a comfortable plan for the full loop by road. Seven days work if you drop Mandawa and return by the Jaipur highway."),
    FAQ("How far is Jodhpur from Jaipur?", "About 335 km, five and a half to six hours by road."),
    FAQ("How far is Jodhpur from Delhi?", "About 600 km by the direct road, which takes around eleven hours."),
    FAQ("Is Mandawa worth including?", "Yes, if you like art and architecture. Its painted havelis are unlike anything in Agra or Jaipur."),
    FAQ("What is the best time to visit Jodhpur?", "October to March is cool and dry. Summer is very hot."),
    FAQ("Can I fly home from Jodhpur?", "Yes. Many guests drive to Jodhpur and fly to Delhi. Tell us and we plan the car for a drop at the airport."),
    FAQ("What does this loop cost in a sedan?", `For the kilometres alone, A sedan is around ${sedanRange(1600, 1750)}. The quote adds allowance, tolls, parking and GST.`),
    FAQ("What does it cost in an Innova Crysta?", `An Innova Crysta is priced at about ${crystaRange(1600, 1750)} for the kilometres, and the quote shows each additional charge.`),
    FAQ("Is Mehrangarh Fort easy for older travellers?", "A lift and paved ramps make the fort manageable. Wear comfortable shoes and use the lift for the climb."),
    FAQ("Can we add Pushkar on the way?", "Yes. Pushkar is a short detour from Ajmer on the Jaipur–Jodhpur road, and we add it for an extra night."),
    FAQ("Can we include Jaisalmer?", "Yes, but it adds about two days. See our Golden Triangle with Jaisalmer page for that plan."),
    FAQ("Does the driver stay with us throughout?", "Yes, a single driver is assigned and remains with you until the end."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "agra-to-jaipur-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-with-jaisalmer-cab", "golden-triangle-with-pushkar-cab", "golden-triangle-with-udaipur-cab", EXISTING.delhiJaipur.slug],
  conclusion: "Jodhpur adds a desert fortress and a blue city to the Golden Triangle: eight days, one car and driver, about 1,600–1,750 km and a return through the painted havelis of Shekhawati. Give us your dates and number of travellers and we will quote in writing.",
}
