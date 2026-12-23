import type { GTPage } from "../types"
import { WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "../ext/helpers"

const D1 = "Day 1: Delhi Arrival"
const D2 = "Day 2: Delhi to Agra and the Taj Mahal"
const D3 = "Day 3: Agra to Jaipur Through Fatehpur Sikri"
const D4 = "Day 4: Jaipur Palaces, then Back to Delhi"
const D5 = "Day 5: Delhi to Chandigarh, First Leg North"
const D6 = "Day 6: Chandigarh to Manali Along the Beas"
const D7 = "Day 7: A Full Day in Manali"
const D8 = "Day 8: Manali to Chandigarh"
const D9 = "Day 9: Chandigarh to Delhi"

export const manali: GTPage = {
  slug: "golden-triangle-with-manali-cab",
  group: "extension",
  keyword: "9 day golden triangle tour with manali",
  secondary: ["golden triangle with manali by car", "private golden triangle tour with manali from delhi", "delhi agra jaipur manali tour package", "golden triangle and manali 9 days itinerary", "delhi to manali by car with driver", "manali sightseeing by taxi"],
  label: "Golden Triangle with Manali Cab Service",
  metaTitle: "9-Day Private Golden Triangle Tour with Manali by Car",
  metaDescription:
    "9-day private Golden Triangle tour with Manali by car and driver from Delhi: Agra, Jaipur, Chandigarh and the Kullu valley. Day plan, route map and fares.",
  h1: "9-Day Golden Triangle Tour with Manali: Private Car and Driver from the Taj Mahal to the Himalayan Valley",
  intro: [
    "Manali sits at about 2,050 m in the Kullu valley of Himachal Pradesh, with the Beas river, deodar forests and snow peaks around it. It is one of India's favourite hill resorts, and an easy way to add mountains to a holiday that begins with the Taj Mahal and the forts of Jaipur. The **9-day Golden Triangle tour with Manali** covers both in a single trip, using one car and one driver.",
    "The route runs about 1,950–2,150 km. It follows the classic four days, then splits the long journey to the mountains over two days with a night in Chandigarh. Below you will find the daily plan, honest notes about mountain roads and passes, fares for each car and advice on timing.",
  ],
  image: hero("manali-snow-valley-with-visitors-and-mountains", "Snow-covered valley near Manali with visitors on the white slopes and Himalayan peaks behind", "50% 50%"),
  photos: [
    photo(D4, "jaipur-city-lights-at-night-from-the-hill-wall", "Jaipur city lights at night seen from a hilltop fort wall", "Jaipur at night, seen from the hills above the city"),
    photo("Rohtang Pass, Atal Tunnel and Solang Valley", "manali-snow-visitor-in-orange-suit-over-the-valley", "Visitor in an orange snow suit and woolly hat looking over a busy snow field in the mountains near Manali", "Snow fun in the mountains near Manali, with warm layers"),
    photo("Food in the Kullu Valley", "mountain-lodge-lawn-dinner-with-bonfire", "Lawn dinner tables beside a bonfire at a wooden mountain lodge among tall trees at dusk", "A lawn dinner by a bonfire at a mountain lodge"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Delhi – Chandigarh – Manali – Delhi"],
    ["Duration", "9 days, 8 nights"],
    ["Total distance", "≈1,950–2,150 km"],
    ["Manali leg", "≈310 km from Chandigarh, ≈540 km from Delhi"],
  ],
  form: { trip: "Golden Triangle with Manali (Delhi – Agra – Jaipur – Delhi – Chandigarh – Manali – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Jaipur", "Delhi", "Chandigarh", "Manali", "Delhi"],
  sections: [
    {
      h2: "Why Add Manali to the Golden Triangle",
      blocks: [
        P("A visit to India often begins in the hot plains. Manali is the contrast: pine-scented air, cold rivers, apple orchards and views of snow. A few days here reset the body after a busy week of monuments, and the scenery is different from every other stop."),
        P("It is a long drive from Delhi, about 540 km, so we recommend splitting it across two days, with a stop in Chandigarh. That makes the trip nine days in total, a comfortable pace. For a shorter hill option, see the [Golden Triangle with Shimla](/golden-triangle-with-shimla-cab) page, and for the gateway city, the [Chandigarh plan](/golden-triangle-with-chandigarh-cab)."),
        P("Starting from scratch? The [Golden Triangle taxi service](/golden-triangle-taxi) page covers the classic circuit."),
      ],
    },
    {
      h2: "9-Day Golden Triangle Tour with Manali: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Arrive in Delhi, rest", "Local", "Delhi"],
            ["2", "Delhi to Agra, Taj Mahal and Agra Fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, then Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort, City Palace, back to Delhi", "≈280 km", "Delhi"],
            ["5", "Delhi to Chandigarh, Sukhna Lake", "≈250 km", "Chandigarh"],
            ["6", "Chandigarh to Manali via Mandi and Kullu", "≈310 km", "Manali"],
            ["7", "Hadimba Temple, Old Manali, Solang valley", "Local", "Manali"],
            ["8", "Manali to Chandigarh", "≈310 km", "Chandigarh"],
            ["9", "Chandigarh to Delhi", "≈250 km", "Home or onward"],
          ],
          "Approximate road distances; mountain driving takes longer than the distance suggests.",
        ),
        MAP("Golden Triangle with Manali route: Delhi, Agra, Jaipur, Delhi, Chandigarh, Manali and back", "New Delhi", "New Delhi", "Agra to:Jaipur to:New Delhi to:Chandigarh to:Manali"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Your driver meets you at arrivals and takes you to the hotel. Use the day to recover from the flight, with a light dinner and plenty of water."),
        P("Because this trip includes high mountains, mention any health concerns, especially for altitude, so that we can plan the days comfortably."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("Take the expressway to Agra and arrive for a late lunch. The Taj Mahal is best in the afternoon, followed by Agra Fort at sunset if you have the energy. The tomb is closed on Fridays, so tell us your arrival date."),
        P("See the [Delhi to Agra cab](/delhi-to-agra-cab-service) page for details on the road."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Spend the morning at Fatehpur Sikri with a guide, then continue to Jaipur, about 240 km. You arrive in the late afternoon in time for a walk through the old city."),
        P("The [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page shows the stops on this road."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Reach Amber Fort when it opens, then see the City Palace and the Jantar Mantar. After lunch, drive back to Delhi, about 280 km, and stay near the north side of town if you can, as tomorrow begins your journey to the hills."),
        P("See the [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) page for details."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Drive north on the national highway through Panipat, Karnal and Ambala to Chandigarh, about 250 km. Rest in the afternoon, then visit Sukhna Lake at sunset and stroll through Sector 17 for dinner."),
        P("This overnight stop splits the Manali journey and gives you a fresh start in the morning. The [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab-service) page covers the road."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Leave Chandigarh early for Manali, about 310 km and seven to eight hours. The highway climbs through Kiratpur and the long tunnels near Bilaspur, then follows the Beas river from Mandi through Kullu. The river is a constant companion, with rapids, apple orchards and pine slopes."),
        P("Make a stop at Pandoh Dam or at one of the roadside cafes for trout and tea. You reach Manali by late afternoon and can walk along the Mall for dinner."),
        P("The [Chandigarh to Manali cab](/chandigarh-to-manali-cab-service) page explains this road in detail."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Begin with the Hadimba Temple, a wooden shrine in a cedar forest, then walk through Old Manali's cafes and bridges. In the afternoon, drive to the Solang valley, about 14 km away, where adventure activities such as paragliding and zorbing run in season, and in winter the slopes are covered with snow."),
        P("Rohtang Pass, famous for its snow, requires a permit and is open only in certain months, so ask us about the current rules. The Atal Tunnel carries traffic to Lahaul all year, and the drive to Sissu or beyond is an alternative."),
        UL("Dress in layers, since temperatures change fast.", "Book adventure activities with licensed operators.", "Carry water and snacks.", "Check Rohtang rules and weather with the hotel."),
      ],
    },
    {
      h2: D8,
      blocks: [
        P("Start early and retrace the Beas valley to Chandigarh, about 310 km. Roadworks and weekend traffic can add time, so keep dinner flexible."),
        P("If you prefer, you can fly from Chandigarh on day nine instead of driving back to Delhi."),
      ],
    },
    {
      h2: D9,
      blocks: [
        P("Drive south to Delhi, about 250 km and four and a half to five hours. The driver takes you to your hotel, the airport or the station. If you have a night flight, you can enjoy a slow morning in Chandigarh first."),
        P("For airport drops, read the [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page."),
      ],
    },
    {
      h2: "Distances and Drive Times to Manali",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3h 30m–4h"], ["Agra to Jaipur", "≈240 km", "4h 30m–5h"], ["Jaipur to Delhi", "≈270–290 km", "4h 30m–6h"], ["Delhi to Chandigarh", "≈250 km", "4h 30m–5h"], ["Chandigarh to Manali", "≈310 km", "7–8 h"], ["Manali to Chandigarh", "≈310 km", "7–8 h"]],
          "Indicative durations before adding rest stops.",
        ),
        P("The direct Delhi to Manali distance is about 540 km, as the [Delhi to Manali cab](/delhi-to-manali-cab-service) page shows. We split it for comfort."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Manali: Private Car Fare Estimates",
      blocks: [
        P("The whole journey comes to 1,950–2,150 km on the odometer. These estimates use the same published per-km rates that appear across our site."),
        FARES(1950, 2150, "A distance-only guide; the quote lists the allowance, tolls, parking and tax charges separately."),
        NOTE("Note that accommodation, tickets and meals are not part of what we quote."),
      ],
    },
    {
      h2: "Choosing a Car for the Mountains",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), at about " + sedanRange(1950, 2150) + ", is enough for two. An [Ertiga](/golden-triangle-ertiga-taxi), around " + ertigaRange(1950, 2150) + ", suits a family. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), around " + crystaRange(1950, 2150) + ", is steadier and more comfortable on hairpin bends."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Manali",
      blocks: [
        TABLE(
          ["Season", "Months", "Manali", "The cities"],
          [["Winter", "December to February", "Snow, very cold, some roads closed", "Pleasant"], ["Spring", "March to May", "Cool and green, apple blossom", "Hot by May"], ["Summer", "May to June", "Peak season, busy roads", "Very hot"], ["Monsoon", "July to September", "Heavy rain, landslide risk", "Humid"], ["Autumn", "October to November", "Clear, crisp air", "Comfortable"]],
          "General patterns only.",
        ),
        P("For comfortable cities and mountains together, March to June and October work well. In winter, check road conditions and Rohtang rules. In the monsoon, expect delays due to landslides."),
      ],
    },
    {
      h2: "Rohtang Pass, Atal Tunnel and Solang Valley",
      blocks: [
        P("Rohtang Pass, at about 3,980 m, is the classic snow trip from Manali, but it is regulated and often closed outside summer. Permits are issued by the authorities, and vehicle numbers are limited. Rules change, so check the latest advice before you go."),
        P("The Atal Tunnel, a long highway tunnel under the Rohtang range, links Manali to Lahaul and the Spiti road. Many visitors drive to Sissu or Atal Tunnel's north portal for views of snowy peaks. Solang valley, nearer to Manali, has easy slopes for first-timers."),
      ],
    },
    {
      h2: "Altitude, Health and Safe Driving",
      blocks: [
        UL("Manali's altitude is mild, but Rohtang can cause headaches for some visitors; drink water and move slowly.", "Carry motion-sickness tablets if you are prone to car sickness.", "Pack warm clothing and waterproof shoes.", "Avoid night driving on mountain roads."),
        P("Mountain roads demand skill and patience. Our drivers are used to these gradients, but weather, landslides and traffic can cause delays, so we keep a day's buffer at the end."),
      ],
    },
    {
      h2: "A Sample Day in Manali",
      blocks: [
        P("After breakfast, visit the Hadimba Temple while it is quiet, then walk through the Manu Temple area and Old Manali. In the afternoon, drive up to the Solang valley, where you can try the ropeway, short walks or simple activities. Return to the town for dinner on the Mall Road."),
        P("Because the air is thinner than in the plains, you may tire sooner. Rest in the afternoon, drink water and avoid heavy exercise on the first day."),
      ],
    },
    {
      h2: "Adventure Activities and Safety",
      blocks: [
        P("Manali offers paragliding, river rafting, zorbing and skiing in winter, and many operators compete for visitors. Choose licensed companies, check that equipment is in good condition and follow all safety instructions. If you have a health condition, ask your doctor before trying anything strenuous."),
        P("Weather in the mountains changes quickly, and activities may be cancelled. Keep your schedule flexible."),
      ],
    },
    {
      h2: "Food in the Kullu Valley",
      blocks: [
        P("The valley is famous for trout, apples and Himachali dishes such as siddu and madra. Cafes in Old Manali serve a mix of Indian, Israeli and continental food, and the Mall Road has many restaurants. Vegetarians will find plenty of choices."),
        P("Drink bottled water, and eat freshly cooked food. Carry snacks for the drive."),
      ],
    },
    {
      h2: "Winter Travel Considerations",
      blocks: [
        P("Between December and February, snow can fall in Manali and on the road beyond. The main highway is usually open, but delays are possible, and some passes close. Check weather and road reports before departure, carry warm clothing and allow extra time."),
        P("If you plan to see snow, consider travelling in January or February, but stay flexible. Our drivers are experienced in winter conditions and will advise if roads become unsafe."),
      ],
    },
    {
      h2: "Packing List for the Mountains",
      blocks: [
        P("Pack warm layers, a windproof jacket, gloves and a hat, along with sturdy shoes. Sunscreen and sunglasses are essential at altitude, and a reusable water bottle is useful. Bring any prescribed medicines and a small first-aid kit. A power bank helps when charging points are scarce."),
      ],
    },
    {
      h2: "Respecting the Mountain Environment",
      blocks: [
        P("The Himalaya are fragile. Carry your waste with you, avoid single-use plastic bottles where possible and stay on marked paths. Do not feed monkeys or other animals, and follow local rules at temples and viewpoints."),
        P("Choose operators that care about the environment, and support small family-run cafes and shops where you can."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("For a shorter hill break, see [Shimla](/golden-triangle-with-shimla-cab). For forests, see [Corbett](/golden-triangle-with-corbett-cab). For the river towns, see [Rishikesh](/golden-triangle-with-rishikesh-cab). You can also explore the [Chandigarh to Shimla and Manali tour package](/chandigarh-to-shimla-manali-tour-package) for a mountain-only trip."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Manali",
      blocks: [
        OL(
          "Ask for a quote with your dates, party size and car type, by phone, form or WhatsApp.",
          "The reply is a written estimate with all charges shown one by one.",
          "Confirm the booking and pay the advance.",
          "The driver and vehicle details follow before you travel.",
        ),
        P("Details of the chauffeur service are on the [private car with driver](/golden-triangle-private-car-with-driver) page. Cancellation rules appear in the [Terms & Conditions](/terms-conditions)."),
      ],
    },
  ],
  faqs: [
    FAQ("How far is Manali from Delhi?", "About 540 km, a drive of twelve to fourteen hours, which we split over two days."),
    FAQ("Why stay in Chandigarh on the way?", "It breaks the journey and avoids a very long day on the road."),
    FAQ("What does the trip cost in a sedan?", `On distance alone, a sedan is around ${sedanRange(1950, 2150)}, before extras.`),
    FAQ("What does it cost in an Innova Crysta?", `About ${crystaRange(1950, 2150)} on distance alone.`),
    FAQ("When is the best time to visit Manali?", "March to June and October to November for comfortable weather; December to February for snow."),
    FAQ("Is Rohtang Pass open all year?", "No. It is often closed in winter and needs a permit when open."),
    FAQ("Is Manali suitable for elders?", "Yes, but plan a gentle pace and avoid high passes if you have heart or breathing issues."),
    FAQ("Can we reduce the trip to seven days?", "Yes, by skipping Chandigarh nights, though the road days become long."),
    FAQ("Can we fly out of Chandigarh?", "Yes, and the quote then ends there."),
    FAQ("Are adventure sports safe?", "Use licensed operators and follow safety rules."),
    FAQ("Is the Taj closed on Fridays?", "Yes. We plan Agra around that."),
    FAQ("Does the driver stay for the whole trip?", "Yes. One driver covers the full itinerary in the same car."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "golden-triangle-with-shimla-cab", "golden-triangle-with-chandigarh-cab", "golden-triangle-with-corbett-cab", "jaipur-to-delhi-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-airport-transfer"],
  conclusion: "Manali gives the Golden Triangle a Himalayan ending: nine days, one car and driver, about 1,950–2,150 km and a day among the pines of the Kullu valley. Tell us the dates and the size of your group, and expect a written quote.",
}
