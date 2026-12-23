import type { GTPage } from "../types"
import { WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "../ext/helpers"

const D1 = "Day 1: Delhi Arrival and an Easy Evening"
const D2 = "Day 2: Delhi to Agra, Taj Mahal and Agra Fort"
const D3 = "Day 3: Fatehpur Sikri, then Jaipur"
const D4 = "Day 4: Jaipur Sightseeing and Return to Delhi"
const D5 = "Day 5: Delhi to Chandigarh, the Planned City"
const D6 = "Day 6: Rock Garden, Sukhna Lake and Departure"

export const chandigarh: GTPage = {
  slug: "golden-triangle-with-chandigarh-cab",
  group: "extension",
  keyword: "6 day golden triangle tour with chandigarh",
  secondary: ["golden triangle with chandigarh rock garden by car", "private golden triangle tour with chandigarh from delhi", "delhi agra jaipur chandigarh tour package", "golden triangle and chandigarh 6 days itinerary", "delhi to chandigarh by car with driver", "chandigarh sightseeing taxi"],
  label: "Golden Triangle with Chandigarh Cab Service",
  metaTitle: "6-Day Private Golden Triangle Tour with Chandigarh by Car",
  metaDescription:
    "6-day private Golden Triangle tour with Chandigarh by car and driver from Delhi: Agra, Jaipur, Rock Garden and Sukhna Lake. Itinerary, route map and fares.",
  h1: "6-Day Golden Triangle Tour with Chandigarh: Private Car and Driver, Ending in India's Planned City",
  intro: [
    "Chandigarh is unlike any other Indian city. Designed in the 1950s by the Swiss-French architect Le Corbusier, it is laid out in numbered sectors with wide avenues, tree-lined parks and concrete buildings that are now a UNESCO World Heritage listing. The **6-day Golden Triangle tour with Chandigarh** adds this orderly modern city to the old Mughal and Rajput circuit, and gives you a stepping stone to the Himalaya.",
    "The route runs about 1,300–1,400 km, with four classic days and two days north. You will find the day plan, details of the Rock Garden and the Capitol Complex, fares for each car and practical advice about the highway from Delhi.",
  ],
  image: hero("virasat-e-khalsa-anandpur-sahib-aerial-view", "Aerial view of the Virasat-e-Khalsa museum at Anandpur Sahib with white roofs, a bridge and pools among green trees, a day trip from Chandigarh", "50% 50%"),
  photos: [
    photo(D2, "taj-mahal-agra-large-group-at-the-gardens", "Large group of travellers posing together in the gardens of the Taj Mahal in Agra", "A group at the Taj Mahal on the Agra day"),
    photo(D6, "rock-garden-chandigarh-arched-colonnade-at-dusk", "Arched colonnade with sculpted figures on top at the Rock Garden in Chandigarh at dusk", "The arched walkways of the Rock Garden"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Delhi – Chandigarh – Delhi"],
    ["Duration", "6 days, 5 nights"],
    ["Total distance", "≈1,300–1,400 km"],
    ["Chandigarh leg", "≈250 km each way"],
  ],
  form: { trip: "Golden Triangle with Chandigarh (Delhi – Agra – Jaipur – Delhi – Chandigarh – Delhi)", pickup: "Delhi", drop: "Delhi or Chandigarh" },
  itinerary: ["Delhi", "Agra", "Jaipur", "Delhi", "Chandigarh", "Delhi"],
  sections: [
    {
      h2: "Why Add Chandigarh to the Golden Triangle",
      blocks: [
        P("The old cities of the Golden Triangle show India's past. Chandigarh shows its ambition. After independence, the new Punjab capital was planned from scratch, and its clean grid, ample green belts and modernist architecture reward anyone who enjoys design. The Capitol Complex, with its High Court, Secretariat and Open Hand monument, is the main attraction."),
        P("It is also the gateway to the hills. From Chandigarh, roads climb towards Shimla and Manali, so the trip pairs well with the [Golden Triangle with Shimla](/golden-triangle-with-shimla-cab) and [Manali](/golden-triangle-with-manali-cab) plans. For direct local routes, see [Chandigarh to Shimla cab](/chandigarh-to-shimla-cab-service)."),
        P("If you want only the classic circuit, use the [Golden Triangle taxi service](/golden-triangle-taxi) page."),
      ],
    },
    {
      h2: "6-Day Golden Triangle Tour with Chandigarh: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Arrive in Delhi, easy evening", "Local", "Delhi"],
            ["2", "To Agra: Taj Mahal and Agra Fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, then Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort, City Palace, return to Delhi", "≈280 km", "Delhi"],
            ["5", "Delhi to Chandigarh, Sukhna Lake at sunset", "≈250 km", "Chandigarh"],
            ["6", "Rock Garden, Capitol Complex, then onward", "Local, then ≈250 km", "Home or onward"],
          ],
          "Approximate road distances; day six can end in Chandigarh or Delhi.",
        ),
        MAP("Golden Triangle with Chandigarh route: Delhi, Agra, Jaipur, Delhi, Chandigarh and back", "New Delhi", "New Delhi", "Agra to:Jaipur to:New Delhi to:Chandigarh"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("The driver greets you at arrivals and takes you to the hotel. A short walk in Lodhi Garden, with its 15th-century tombs, is a pleasant first outing if you have energy."),
        P("Sleep early, as tomorrow begins with a morning departure. If you are flying in from far away, you may prefer simply to rest."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("Leave Delhi after breakfast for Agra on the Yamuna Expressway. After checking in, visit the Taj Mahal in the afternoon, then Agra Fort. If you have the time, the tomb of Itimad-ud-Daulah on the river bank is a lesser-known gem."),
        P("The Taj is closed on Fridays, and we plan the order of days around your calendar. The [Delhi to Agra cab](/delhi-to-agra-cab-service) page describes the road."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Spend two hours at Fatehpur Sikri, where the red sandstone palaces and the Buland Darwaza gateway show Akbar's vision. After lunch, continue to Jaipur, about 240 km."),
        P("Arrive by late afternoon and take an evening walk near the Hawa Mahal and the old market. The [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page lists the best stops."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Reach Amber Fort when it opens to see the courtyards before the buses arrive. The City Palace and the Jantar Mantar observatory follow, and a quick walk around the Jal Mahal lake makes a good photo stop."),
        P("After lunch, drive back to Delhi, about 280 km, and rest. The [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) page explains the drive."),
        P("Repack your bags tonight so that you only take what you need to Chandigarh."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("The road to Chandigarh runs north on the national highway through Panipat, Karnal and Ambala, about 250 km and four and a half to five hours. Expect clean rest areas and food courts where you can try Haryana's famous parathas."),
        P("After checking in, drive to Sukhna Lake, a large man-made lake with a promenade, boats and a view of the Shivalik hills. In the evening, stroll around Sector 17, the central plaza with cafes and shops."),
        P("The [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab-service) page covers the same road in more detail."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Start at the Rock Garden, a 40-acre sculpture park made by Nek Chand from industrial and household waste. Winding pathways lead to courtyards of tiny figures, waterfalls and archways. Allow two hours."),
        P("Then see the Capitol Complex, where the Open Hand monument and the High Court stand in a vast plaza. Entry is regulated, so check current visitor rules and carry ID."),
        P("After lunch, you can drive back to Delhi, about 250 km, or continue to Shimla or Manali if you prefer. See the [Chandigarh sightseeing taxi](/chandigarh-sightseeing-taxi) page for local options."),
      ],
    },
    {
      h2: "Distances and Drive Times to Chandigarh",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "about 4 hours"], ["Agra to Jaipur", "≈240 km", "about 5 hours"], ["Jaipur to Delhi", "≈270–290 km", "5 to 6 hours"], ["Delhi to Chandigarh", "≈250 km", "about 5 hours"], ["Chandigarh to Delhi", "≈250 km", "about 5 hours"]],
          "Estimated times; traffic and weather can change them.",
        ),
        P("The published Delhi to Chandigarh distance is about 250 km, and the [Chandigarh to Delhi cab](/chandigarh-to-delhi-cab-service) page shows the return."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Chandigarh: Private Car Fare Estimates",
      blocks: [
        P("Our route estimate is 1,300–1,400 km with local movement included, and the table converts it into money for the sedan, the Ertiga and the Innova Crysta."),
        FARES(1300, 1400, "Priced on distance. Allowance for the driver, tolls, parking and taxes are listed separately when we send the quote."),
        NOTE("This fare covers the vehicle and driver. Hotels, tickets and food sit outside it."),
      ],
    },
    {
      h2: "Choosing a Car for Six Days",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), at about " + sedanRange(1300, 1400) + ", is enough for two. An [Ertiga](/golden-triangle-ertiga-taxi), around " + ertigaRange(1300, 1400) + ", suits a family. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), around " + crystaRange(1300, 1400) + ", is the most comfortable for long days."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Chandigarh",
      blocks: [
        TABLE(
          ["Season", "Months", "Chandigarh", "The cities"],
          [["Winter", "November to February", "Cold mornings, clear skies, fog on some days", "Pleasant"], ["Spring", "February to March", "Rose Garden in bloom", "Warm"], ["Summer", "April to June", "Hot, long days", "Very hot"], ["Monsoon", "July to September", "Humid with strong showers", "Humid"]],
          "General patterns only.",
        ),
        P("The best time is October to March. Many travellers like February, when the Rose Garden and the avenues are in bloom."),
      ],
    },
    {
      h2: "The Capitol Complex and Le Corbusier's City",
      blocks: [
        P("The Capitol Complex, a UNESCO site, includes the High Court, the Legislative Assembly and the Secretariat, grouped around open plazas. The Open Hand, a giant metal sculpture, symbolises peace and prosperity. Guided visits are available at set times, and security rules apply."),
        P("Elsewhere in the city, look for the sector layout, with each block planned to have its own market, school and park. Cycle tracks and green belts make Chandigarh one of the most walkable Indian cities."),
      ],
    },
    {
      h2: "Rock Garden, Sukhna Lake and Other Sights",
      blocks: [
        TABLE(
          ["Sight", "What it is", "Best time"],
          [["Rock Garden", "A sculpture park built from waste by Nek Chand", "Morning"], ["Sukhna Lake", "A man-made lake with boats and a promenade", "Sunset"], ["Rose Garden", "One of Asia's largest rose gardens", "Winter and spring"], ["Capitol Complex", "Le Corbusier's government buildings", "Morning"], ["Pinjore Gardens", "A Mughal-style garden near the city", "Afternoon"]],
          "Opening times change with the season.",
        ),
        P("If you have extra time, Pinjore Gardens and the Chhatbir zoo are within easy reach."),
      ],
    },
    {
      h2: "Onward to Shimla, Manali or Amritsar",
      blocks: [
        P("Chandigarh is a natural gateway. Shimla is about 115 km away, Manali about 310 km, and Amritsar about 230 km. If you wish to carry on, see the [Chandigarh to Shimla cab](/chandigarh-to-shimla-cab-service), [Chandigarh to Manali cab](/chandigarh-to-manali-cab-service) and [Chandigarh to Amritsar cab](/chandigarh-to-amritsar-cab-service) pages, or explore the [Himachal taxi tour](/chandigarh-to-himachal-taxi-tour)."),
      ],
    },
    {
      h2: "A Sample Day in Chandigarh",
      blocks: [
        P("Begin at the Rock Garden when it opens, since it gets crowded by late morning. Move on to the Capitol Complex for a guided visit, then have lunch at a restaurant in Sector 17. After a rest, visit Sukhna Lake in the late afternoon, when walkers, joggers and families gather along its promenade."),
        P("In the evening, shop at Elante or sit in a cafe. The relaxed pace and the clean streets make the city a calm place to end a long trip."),
      ],
    },
    {
      h2: "Chandigarh's Food and Cafe Culture",
      blocks: [
        P("Punjabi food is the heart of the local table. Butter chicken, dal makhani, stuffed parathas and lassi are everywhere, and the city also has a growing cafe scene. Sector 17 and Sector 35 hold busy dining streets, and the Sukhna Lake area has simple stalls."),
        P("Vegetarians do well here, since many Punjabi dishes are meat-free. Ask the driver for suggestions near your hotel."),
      ],
    },
    {
      h2: "The Rose Garden and Green Belts",
      blocks: [
        P("Zakir Hussain Rose Garden is the city's pride, with hundreds of rose varieties, fountains and shaded paths. It is at its best in February and March, when the Rose Festival is held. At other times, the paths are good for a stroll."),
        P("Chandigarh's green belts run between the sectors, and many roads are lined with trees. If you like walking or cycling, the city is one of the easiest in India to explore at a gentle pace."),
      ],
    },
    {
      h2: "Continuing to the Hills From Chandigarh",
      blocks: [
        P("If you have extra days, Chandigarh is the best base for the hills. Kasauli, a small cantonment town, is about an hour away. Shimla is a three-hour drive, and Manali a full day. Pinjore Gardens and the Morni hills are closer options."),
        P("A shorter option is Anandpur Sahib, roughly 80 km north-west of Chandigarh, where the Virasat-e-Khalsa museum stands among pools and gardens. It fits into a half day and is easy to add on the way to Amritsar."),
        P("Tell us at the time of booking whether you wish to continue, so that we can plan the route and the quote."),
      ],
    },
    {
      h2: "Local Transport and Walking",
      blocks: [
        P("Chandigarh has wide pavements, cycle tracks and a regular bus network, but a car with a driver is easiest for a short stay. The sectors are numbered and signposted, so the driver can follow them easily. You can also walk between nearby sights, such as Sector 17's plaza and the Rose Garden."),
        P("Keep in mind that the Rock Garden and Sukhna Lake are on opposite sides of the Capitol Complex, so group them to save time."),
      ],
    },
    {
      h2: "Shopping and Markets",
      blocks: [
        P("Sector 17 is the main market, with brand shops and street stalls. Sector 22 and Sector 19 are known for Punjabi suits, phulkari embroidery and juttis, while Sector 35 has cafes and boutiques. Elante is a large mall near the industrial area."),
        P("If you shop for textiles, look at the stitching and ask whether the dye is colourfast."),
      ],
    },
    {
      h2: "Weather and Packing",
      blocks: [
        P("Winters are cold, with temperatures dropping to single digits at night, and summers are very hot. Pack a jacket from December to February, light cotton for May and June and an umbrella for the monsoon. The air can be dusty in summer, so carry a scarf and sunglasses."),
      ],
    },
    {
      h2: "Where to Stay in Chandigarh",
      blocks: [
        P("Hotels cluster in Sector 17, Sector 35 and near the Industrial Area. Central hotels put you close to the shops and cafes, while those near Sukhna Lake are quieter. Many have airport pickup and good Punjabi restaurants."),
        P("Because the city is compact, almost any central hotel works, and the driver can reach the main sights in fifteen to twenty minutes."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("For the hills, choose [Shimla](/golden-triangle-with-shimla-cab) or [Manali](/golden-triangle-with-manali-cab). For rivers, see [Haridwar](/golden-triangle-with-haridwar-cab) and [Rishikesh](/golden-triangle-with-rishikesh-cab). For Punjab, read about [Amritsar](/golden-triangle-with-amritsar-cab)."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Chandigarh",
      blocks: [
        OL(
          "Fill in the form or ring +91-9792-000-555 with your dates and the number of travellers.",
          "Receive a quote that separates the fare from each extra charge.",
          "Agree to it and pay the advance.",
          "We then pass on the driver's name, phone and car registration.",
        ),
        P("To understand a chauffeur-driven trip, open [private car with driver](/golden-triangle-private-car-with-driver); the [Terms & Conditions](/terms-conditions) explain what happens if plans change."),
      ],
    },
  ],
  faqs: [
    FAQ("How far is Chandigarh from Delhi?", "About 250 km, a drive of four and a half to five hours."),
    FAQ("What is Chandigarh famous for?", "Its Le Corbusier plan, the Rock Garden, Sukhna Lake and the Capitol Complex."),
    FAQ("Can we end the trip in Chandigarh?", "Yes. You can fly home or continue to the hills."),
    FAQ("What does the tour cost in a sedan?", `On distance alone, a sedan is around ${sedanRange(1300, 1400)}, before extras.`),
    FAQ("What does it cost in an Ertiga?", `Roughly ${ertigaRange(1300, 1400)} on distance alone.`),
    FAQ("Is the Rock Garden worth a visit?", "Yes. It is one of India's most unusual art parks."),
    FAQ("Is the Capitol Complex open to everyone?", "Visits are regulated, so check current rules and carry photo ID."),
    FAQ("What is the best month?", "October to March, with February for flowers."),
    FAQ("Can we add Shimla?", "Yes. It is about 115 km from Chandigarh."),
    FAQ("Can we add Amritsar?", "Yes. It is about 230 km from Chandigarh."),
    FAQ("Is Chandigarh suitable for elders?", "Yes. The city is flat and easy to navigate."),
    FAQ("Does the driver stay for the whole trip?", "Yes. Your driver and vehicle remain unchanged during the trip."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "golden-triangle-with-shimla-cab", "golden-triangle-with-manali-cab", "golden-triangle-with-amritsar-cab", "jaipur-to-delhi-taxi", "golden-triangle-ertiga-taxi", "golden-triangle-airport-transfer"],
  conclusion: "Chandigarh adds a planned modern city and the gateway to the hills: six days, one car and driver, about 1,300–1,400 km and the Rock Garden at the end. Write to us with dates and group size to receive a written quote.",
}
