import type { GTPage } from "../types"
import { WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "../ext/helpers"

const D1 = "Day 1: Delhi Arrival and Rest"
const D2 = "Day 2: Delhi to Agra and the Taj Mahal"
const D3 = "Day 3: Fatehpur Sikri and Jaipur's Old City"
const D4 = "Day 4: Jaipur to Delhi After Amber Fort"
const D5 = "Day 5: Delhi to Shimla, Up into the Pines"
const D6 = "Day 6: Mall Road, Jakhu Hill and Kufri"
const D7 = "Day 7: Shimla Down to Delhi"

export const shimla: GTPage = {
  slug: "golden-triangle-with-shimla-cab",
  group: "extension",
  keyword: "7 day golden triangle tour with shimla",
  secondary: ["golden triangle with shimla hill station by car", "private golden triangle tour with shimla from delhi", "delhi agra jaipur shimla tour package", "golden triangle and shimla 7 days itinerary", "delhi to shimla by car with driver", "shimla kufri sightseeing by taxi"],
  label: "Golden Triangle with Shimla Cab Service",
  metaTitle: "7-Day Private Golden Triangle Tour with Shimla by Car",
  metaDescription:
    "7-day private Golden Triangle tour with Shimla by car and driver from Delhi: Agra, Jaipur, then the Himalayan hill station. Itinerary, route map and fares.",
  h1: "7-Day Golden Triangle Tour with Shimla: Private Car with Driver from Delhi to the Colonial Hill Station",
  intro: [
    "Shimla, the former summer capital of British India, sits at about 2,200 m among deodar and pine forests in Himachal Pradesh. It offers cool air, a pedestrian Mall Road, a ridge with mountain views and a narrow-gauge toy train that is a UNESCO World Heritage railway. The **7-day Golden Triangle tour with Shimla** puts the heat and monuments of the plains first and the hills last.",
    "The route covers roughly 1,600–1,750 km. Four days follow Delhi, Agra and Jaipur, then you drive north through Haryana and the Shivalik foothills to Shimla and return. This page gives the day plan, advice on mountain driving and weather, fares for each car and ideas for Kufri and the toy train.",
  ],
  image: hero("shimla-snow-covered-hillside-houses-among-deodars", "Snow-covered hillside in Shimla with houses among tall deodar trees at dusk", "50% 50%"),
  photos: [
    photo("Walking Routes and Viewpoints", "shimla-hillside-town-under-blue-sky", "Colourful houses climbing a forested hillside in Shimla under a bright blue sky", "Shimla's hillside, best seen from the Ridge and the viewpoints"),
    photo(D2, "taj-mahal-agra-young-travellers-by-the-pool", "Group of young travellers posing beside the reflecting pool with the Taj Mahal behind in Agra", "The Taj Mahal on the Agra day"),
    photo(D3, "travellers-with-local-women-in-bright-saris", "Travellers standing with local women in bright saris on a stone courtyard", "A friendly meeting with local women in colourful saris"),
    photo(D6, "shimla-mall-road-corner-building-in-snow", "Snow-covered road in Shimla with walkers under umbrellas and a corner building with a small dome", "Snow on the road near the Mall in Shimla in winter"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Delhi – Shimla – Delhi"],
    ["Duration", "7 days, 6 nights"],
    ["Total distance", "≈1,600–1,750 km"],
    ["Shimla leg", "≈350 km each way"],
  ],
  form: { trip: "Golden Triangle with Shimla (Delhi – Agra – Jaipur – Delhi – Shimla – Delhi)", pickup: "Delhi", drop: "Delhi or Chandigarh" },
  itinerary: ["Delhi", "Agra", "Jaipur", "Delhi", "Shimla", "Delhi"],
  sections: [
    {
      h2: "Why Add Shimla to the Golden Triangle",
      blocks: [
        P("The Golden Triangle is at its best between October and March, but for much of the year the plains are hot. Shimla is the classic escape. A day on its ridge, with a view of snow peaks and a cup of tea, feels like a different country from the heat of Agra."),
        P("The town is also easy to reach. It is about 350 km from Delhi, a day's drive by a four-lane highway for most of the way, and from Chandigarh it is only 115 km. For a longer mountain holiday, see the [Golden Triangle with Manali](/golden-triangle-with-manali-cab) page, and for the gateway city, the [Golden Triangle with Chandigarh](/golden-triangle-with-chandigarh-cab) page."),
        P("Starting from scratch? See the [Golden Triangle taxi service](/golden-triangle-taxi) page."),
      ],
    },
    {
      h2: "7-Day Golden Triangle Tour with Shimla: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Arrive in Delhi, rest", "Local", "Delhi"],
            ["2", "To Agra: Taj Mahal and Agra Fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, then Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort, return to Delhi", "≈280 km", "Delhi"],
            ["5", "Delhi to Shimla via Chandigarh", "≈350 km", "Shimla"],
            ["6", "Mall Road, Ridge, Jakhu Hill, Kufri", "Local", "Shimla"],
            ["7", "Shimla to Delhi", "≈350 km", "Home or onward"],
          ],
          "Approximate road distances; the mountain road takes longer than the distance suggests.",
        ),
        MAP("Golden Triangle with Shimla route: Delhi, Agra, Jaipur, Delhi, Shimla and back to Delhi", "New Delhi", "New Delhi", "Agra to:Jaipur to:New Delhi to:Shimla"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("The driver meets you at the terminal. After checking in, rest and eat something light. If it is the evening, a short walk near the hotel will help you adjust to the time zone."),
        P("Because this trip ends in the mountains, pack a warm layer on top of your suitcase for day five. A fleece or light jacket is enough in autumn and spring, and a coat in winter."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("Use the expressway to Agra, about four hours, then visit the Taj Mahal in the soft light of the afternoon. Agra Fort and its river views follow, then a rest."),
        P("The Taj is closed on Fridays, so we arrange the days around your dates. For detail, see the [Delhi to Agra cab](/delhi-to-agra-cab-service) page."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Stop at Fatehpur Sikri for two hours, with its palace courtyards, mosque and the Buland Darwaza, then drive west to Jaipur. You arrive in time to stroll near the Hawa Mahal and the bazaars."),
        P("Our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page lists food and viewpoints on the road."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Reach Amber Fort when it opens for photographs in soft light, then continue to the City Palace and Jantar Mantar, with a short break at the Jal Mahal. After lunch, drive back to Delhi, about 280 km."),
        P("Tonight, repack for the hills. The [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) page explains the highway."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Start early for Shimla, since the full drive is about 350 km and takes seven to eight hours with breaks. The road runs through Panipat, Karnal and Ambala to Chandigarh, then climbs through Zirakpur, Kalka and Solan into the pine forests. The last stretch has hairpin bends, so the driver slows for comfort."),
        P("Arrive in the late afternoon. If you feel tired, order hot tea in your room and walk the Mall Road in the evening, when its lights come on."),
        P("The [Delhi to Shimla cab](/delhi-to-shimla-cab-service) page covers this road in detail."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Start with the Ridge, an open space with views of the Himalaya, and the neo-Gothic Christ Church. Stroll along the Mall Road, a car-free street of cafes and shops. After lunch, take a ride to Kufri, about 16 km away, where there are pony rides, a small zoo and in winter snow."),
        P("If you are fit, Jakhu Hill, topped by a Hanuman temple, rewards the climb with a view over the town. Beware of monkeys, which grab bags and food."),
        UL("Wear shoes with good grip, as pavements can be steep.", "Carry water, a hat and sunscreen even in winter.", "Keep food out of sight when walking near the temple."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Leave Shimla after breakfast for Delhi, about 350 km and seven to eight hours. The driver stops for lunch near Ambala and reaches Delhi in the evening."),
        P("If you prefer, you can end at Chandigarh and fly from there, or continue to [Manali](/golden-triangle-with-manali-cab). The [Chandigarh to Shimla cab](/chandigarh-to-shimla-cab-service) page explains the Shimla road from the other side."),
      ],
    },
    {
      h2: "Distances and Drive Times to Shimla",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3½–4 h"], ["Agra to Jaipur", "≈240 km", "4½–5 h"], ["Jaipur to Delhi", "≈270–290 km", "4½–6 h"], ["Delhi to Shimla", "≈350 km", "7–8 h"], ["Shimla to Delhi", "≈350 km", "7–8 h"]],
          "Times shown are for driving alone.",
        ),
        P("Weekends and holidays slow the Shimla road, especially around Solan and Kaithlighat."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Shimla: Private Car Fare Estimates",
      blocks: [
        P("Distance drives the car fare, and this itinerary spans 1,600–1,750 km. Below, that range is priced at the published rate for every vehicle we offer."),
        FARES(1600, 1750, "Approximate, distance-based figures. Other car-related charges are written out one by one in the quote you receive."),
        NOTE("Anything you spend on stays, admission tickets or meals is in addition to the car fare."),
      ],
    },
    {
      h2: "Choosing a Car for Plains and Hills",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), at about " + sedanRange(1600, 1750) + ", suits two travellers. An [Ertiga](/golden-triangle-ertiga-taxi), about " + ertigaRange(1600, 1750) + ", fits a family and the mountain luggage. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), about " + crystaRange(1600, 1750) + ", is steadier and more comfortable on hairpin bends."),
        P("If anyone gets carsick, ask for a front seat and plan stops on the winding section."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Shimla",
      blocks: [
        TABLE(
          ["Season", "Months", "Shimla", "The cities"],
          [["Winter", "December to February", "Cold, with occasional snow", "Pleasant"], ["Spring", "March to May", "Cool and green", "Hot by May"], ["Monsoon", "July to September", "Heavy rain, landslide risk", "Humid"], ["Autumn", "October to November", "Clear and crisp", "Comfortable"]],
          "General patterns only.",
        ),
        P("For snow, plan in January or February, but check road conditions. For a mix of heat relief and comfortable cities, March to June and October to November work well. Avoid the heaviest monsoon weeks because landslides can slow the road."),
      ],
    },
    {
      h2: "The Kalka–Shimla Toy Train",
      blocks: [
        P("The narrow-gauge line from Kalka to Shimla, about 96 km long, is a UNESCO World Heritage Site. It climbs through more than a hundred tunnels and hundreds of bridges, and the journey takes about five to six hours. Many travellers ride it for part of the way."),
        P("You can drive to Kalka, ride the train to Shimla and have the car meet you there, or ride down and be collected. Book tickets in advance, since seats are limited."),
      ],
    },
    {
      h2: "Day Trips Around Shimla",
      blocks: [
        P("Besides Kufri, the Chail and Naldehra areas lie within an hour or two. Naldehra has one of India's oldest golf courses, and Chail has a cricket ground said to be among the highest in the world. Mashobra and Fagu offer apple orchards and walks."),
        P("If you have a spare half day, these places make good alternatives to crowded Mall Road."),
      ],
    },
    {
      h2: "A Sample Day in Shimla",
      blocks: [
        P("Start slowly, since mountain air and a long drive can tire you. After breakfast, walk the Ridge and visit Christ Church, then stroll down the Mall Road for coffee. Lunch is a good time to try Himachali dishes such as siddu, a steamed bread, or dham, a traditional festive meal."),
        P("In the afternoon, take the drive to Kufri or the ropeway to Jakhu Hill if the weather is clear. Return before dark, since mountain roads are slower at night."),
      ],
    },
    {
      h2: "Mountain Driving and Motion Sickness",
      blocks: [
        P("The road up to Shimla has many curves, and some travellers feel queasy. Sit in the front seat if you are prone to sickness, avoid heavy meals before the climb and ask the driver to stop in a safe place if you need a break. Fresh air helps, so open a window when the road is clear."),
        P("Our drivers know the road well, and they drive smoothly. Still, allow extra time for fog, rain and weekend traffic."),
      ],
    },
    {
      h2: "Staying Warm and Dry",
      blocks: [
        P("Even in summer, the evenings in Shimla can be cool. Carry a fleece, and in winter bring a down jacket, gloves and a hat. Waterproof shoes are useful in the monsoon and after snowfall. A small umbrella is worth packing at any time of year."),
        P("If you plan to walk on the Mall Road, remember that it is a pedestrian area and your car will wait at a parking area. Keep your valuables with you."),
      ],
    },
    {
      h2: "Shopping and Local Crafts",
      blocks: [
        P("Himachal's woollens are famous. Look for shawls, caps and sweaters in the shops of the Mall and the Lakkar Bazaar, and for wooden handicrafts and apple products. Ask whether items are handmade, since machine-made goods are common."),
        P("Pack carefully, because apples and jars do not travel well on long drives. If you buy heavy items, ask the shop to ship them."),
      ],
    },
    {
      h2: "Walking Routes and Viewpoints",
      blocks: [
        P("The Ridge and Mall Road form a loop of about two kilometres. The Scandal Point end is the busiest, while the Christ Church end is calmer. For a quieter view, walk to the Viceregal Lodge in the Observatory Hill area, a stately building that now houses an institute and offers guided tours of its rooms and gardens."),
      ],
    },
    {
      h2: "Road Conditions and Safety",
      blocks: [
        P("Mountain roads can be affected by rain, fog and landslides. Our drivers check updates before departure and avoid driving at night when possible. Seat belts matter on bends, and children should sit in the back."),
        P("If a road is closed, the driver will discuss alternatives, and the quote's end point can be adjusted."),
      ],
    },
    {
      h2: "Where to Stay in Shimla",
      blocks: [
        P("Staying near the Mall Road puts you within walking distance of cafes and shops, but streets there can be steep and hotels may have narrow parking. Hotels in the hills above Chotta Shimla or towards Mashobra offer quieter views and easier parking, with a short drive into town."),
        P("Ask whether rooms have heating in winter, and whether the hotel arranges taxi parking."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("To see more of the hills, read about [Manali](/golden-triangle-with-manali-cab), which lies beyond Shimla by road through Mandi. For forests, see [Corbett](/golden-triangle-with-corbett-cab). For river towns, see [Rishikesh](/golden-triangle-with-rishikesh-cab). Travellers starting in Punjab can read the [Chandigarh to Himachal taxi tour](/chandigarh-to-himachal-taxi-tour) page."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Shimla",
      blocks: [
        OL(
          "Share the dates, the people travelling and your preferred car using any of our contact options, including [WhatsApp](" + WA + ").",
          "A written quote lists every car-related cost.",
          "Confirm and make the advance payment.",
          "Expect the driver's details shortly before you arrive.",
        ),
        P("You can read how we run these trips on the [private car with driver](/golden-triangle-private-car-with-driver) page, and the [Terms & Conditions](/terms-conditions) set out cancellations."),
      ],
    },
  ],
  faqs: [
    FAQ("How far is Shimla from Delhi?", "About 350 km, a drive of seven to eight hours."),
    FAQ("When is the best time to go to Shimla?", "March to June for cool air, and December to February for snow."),
    FAQ("Can we take the toy train?", "Yes. Many travellers ride part of the Kalka–Shimla line, and the car meets you at the other end."),
    FAQ("What does the trip cost in a sedan?", `On distance alone, a sedan is around ${sedanRange(1600, 1750)}, before extras.`),
    FAQ("And in an Innova Crysta?", `About ${crystaRange(1600, 1750)} on distance alone.`),
    FAQ("Is the road safe in winter?", "Usually, but snow or fog can slow it. Check weather and road updates before departing."),
    FAQ("Is Shimla suitable for elders?", "Yes, though the town is hilly. Choose a hotel near the Mall Road."),
    FAQ("Can cars go on Mall Road?", "No. It is a pedestrian street."),
    FAQ("Can we add Manali?", "Yes. See the Manali page for a longer mountain plan."),
    FAQ("Can we end in Chandigarh?", "Yes. It is about 115 km from Shimla."),
    FAQ("Is the Taj open on Fridays?", "No. We plan Agra around that."),
    FAQ("Does the driver stay for the whole trip?", "Yes, the car and its driver stay with your group until the end."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "golden-triangle-with-manali-cab", "golden-triangle-with-chandigarh-cab", "golden-triangle-with-corbett-cab", "jaipur-to-delhi-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-airport-transfer"],
  conclusion: "Shimla gives the Golden Triangle a cool-weather finish: seven days, one car and driver, about 1,600–1,750 km and pine forests above the plains. Share your dates and group size and we reply with a written quote.",
}
