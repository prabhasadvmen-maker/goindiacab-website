import type { GTPage } from "../types"
import { WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "../ext/helpers"

const D1 = "Day 1: Delhi Arrival and Old Capital Sights"
const D2 = "Day 2: Delhi to Agra and the Taj Mahal"
const D3 = "Day 3: Agra to Bharatpur and Keoladeo Bird Sanctuary"
const D4 = "Day 4: Bharatpur to Jaipur, City of Palaces"
const D5 = "Day 5: Jaipur Sightseeing and Delhi Return"

export const bharatpur: GTPage = {
  slug: "golden-triangle-with-bharatpur-cab",
  group: "extension",
  keyword: "5 day golden triangle tour with bharatpur bird sanctuary",
  secondary: ["golden triangle with keoladeo national park by car", "private golden triangle tour with bharatpur from delhi", "delhi agra bharatpur jaipur tour", "golden triangle with birdwatching", "agra to bharatpur taxi", "bharatpur to jaipur cab"],
  label: "Golden Triangle with Bharatpur Cab Service",
  metaTitle: "5-Day Private Golden Triangle Tour with Bharatpur by Car",
  metaDescription:
    "5-day private Golden Triangle tour with Bharatpur by car and driver from Delhi: Taj Mahal, Keoladeo bird sanctuary and Jaipur. Itinerary, route map and fares.",
  h1: "5-Day Golden Triangle Tour with Bharatpur: Private Car with Driver and a Morning at Keoladeo Bird Sanctuary",
  intro: [
    "Bharatpur is the smallest and easiest of the Golden Triangle extensions. The town sits on the main road between Agra and Jaipur, only 55 km from the Taj Mahal, and it hides a UNESCO World Heritage wetland where painted storks, pelicans and hundreds of other birds nest and feed. The **5-day Golden Triangle tour with Bharatpur** lets you add a bird sanctuary to the usual route at almost no extra distance.",
    "The plan below covers roughly 800–900 km. It follows Delhi, Agra, Bharatpur, Jaipur and back, with a calm half day among the lakes and a longer afternoon on the road to Rajasthan. You will find the day-wise plan, how the sanctuary works, fares for each car and advice for photographers and first-time birders.",
  ],
  image: hero("sarus-cranes-red-headed-in-a-field", "Flock of tall red-headed sarus cranes standing in a field, a bird often seen near Bharatpur's Keoladeo wetland", "50% 40%"),
  photos: [
    photo(D1, "india-gate-delhi-at-sunset", "India Gate in Delhi glowing orange and pink at sunset with birds in the sky", "India Gate at sunset, a good first-evening stop in Delhi"),
    photo(D2, "taj-mahal-agra-guest-relaxing-by-the-pool", "Guest relaxing on a marble bench beside the reflecting pool with the Taj Mahal behind in Agra", "The Taj Mahal gardens on the Agra day"),
    photo("Birds and Wildlife to Look For", "grey-herons-landing-on-a-wetland", "Two grey herons with wings spread, one landing on the water of a wetland", "Grey herons on the water, a common sight on a wetland morning"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Bharatpur – Jaipur – Delhi"],
    ["Duration", "5 days, 4 nights"],
    ["Total distance", "≈800–900 km"],
    ["Bharatpur detour", "≈55 km from Agra, ≈185 km to Jaipur"],
  ],
  form: { trip: "Golden Triangle with Bharatpur (Delhi – Agra – Bharatpur – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Bharatpur", "Jaipur", "Delhi"],
  sections: [
    {
      h2: "Why Add Bharatpur to the Golden Triangle",
      blocks: [
        P("Most Golden Triangle plans drive straight from Agra to Jaipur and stop only at Fatehpur Sikri. Bharatpur lies exactly on that road, so you can turn a long transfer into a day with a purpose. Keoladeo National Park, once a royal duck-shooting preserve, is now a protected wetland where cycle rickshaws carry visitors between pools, causeways and tall trees."),
        P("The add-on suits anyone who enjoys quiet mornings. It also works well for children, because rickshaw riders double as naturalists. If you would like a bigger wildlife encounter, compare the [Corbett plan](/golden-triangle-with-corbett-cab) or the [Ranthambore plan](/golden-triangle-with-ranthambore-cab), both of which add tigers."),
        P("Starting from scratch? The [Golden Triangle taxi service](/golden-triangle-taxi) page covers the standard circuit."),
      ],
    },
    {
      h2: "5-Day Golden Triangle Tour with Bharatpur: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Arrive in Delhi, Humayun's Tomb, India Gate", "Local", "Delhi"],
            ["2", "Expressway to Agra, Taj Mahal and Agra Fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, then Keoladeo sanctuary at Bharatpur", "≈55–95 km", "Bharatpur or Jaipur"],
            ["4", "Bharatpur to Jaipur, Hawa Mahal and bazaars", "≈185 km", "Jaipur"],
            ["5", "Amber Fort, drive to Delhi", "≈280 km", "Home or onward"],
          ],
          "Approximate road distances; the bird walk happens in the early morning.",
        ),
        MAP("Golden Triangle with Bharatpur route: Delhi, Agra, Bharatpur, Jaipur and back to Delhi", "New Delhi", "New Delhi", "Agra to:Bharatpur, Rajasthan to:Jaipur"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("After your driver collects you at the airport, spend the first day gently. Humayun's Tomb, a calm garden complex in red sandstone, is a good first monument, and India Gate with its surrounding lawns is lovely in the late afternoon."),
        P("Because tomorrow starts early, keep dinner simple. If you arrive late at night, simply sleep, as the driver will confirm the morning's pickup time before you part."),
        P("Take a moment to review your binoculars, camera battery and walking shoes if you plan to birdwatch later in the trip."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("The Yamuna Expressway carries you to Agra in about four hours, and you reach the Taj Mahal in the afternoon, when the crowds thin. After a walk through the gardens and a quiet moment at the central platform, tour Agra Fort, whose halls overlook the river that the Taj was built beside."),
        P("The Taj Mahal is closed on Fridays, so we plan the order of days around your dates. For details, see the [Delhi to Agra cab](/delhi-to-agra-cab-service) page."),
        P("Dinner and an early night prepare you for tomorrow's dawn start."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Leave Agra by 6:30 AM for Fatehpur Sikri, about 40 km away, where the red sandstone city is quiet at that hour. Walk through the Buland Darwaza and the royal courtyards with a licensed guide, then continue about 20 km to Bharatpur."),
        P("At Keoladeo, vehicles stop at the gate, and you continue by cycle rickshaw, bicycle or on foot along shaded tracks. Painted storks nest in the acacias in the monsoon and early winter, spoonbills and ibises feed in the shallows, and kingfishers flash across the pools. A rickshaw puller with a spotting scope often finds an owl that you would walk past."),
        P("Lunch in town, a look at Lohagarh Fort, and the afternoon drive to Jaipur complete the day."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("If you spent the night at Bharatpur, take a second early walk through the park before breakfast, when the mist lifts and the light is best for photographs. Then leave for Jaipur, about 185 km and three and a half to four hours."),
        P("Arrive in time for lunch and an afternoon in the old city. The Hawa Mahal facade, the City Palace and the Jantar Mantar observatory fit comfortably before the bazaars light up. Our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page explains the road and the stops."),
        P("Dinner on a rooftop restaurant gives a view over the floodlit fort walls."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Reach Amber Fort at opening time for the quiet courtyards and the mirrored hall, then leave for Delhi by late morning. The drive is about 280 km, and you reach the capital in the afternoon, in time for an evening flight or train."),
        P("If you would like to stay longer in Jaipur, switch to the [Golden Triangle 5 days](/golden-triangle-5-days) plan or the six-day version on the [Golden Triangle 6 days](/golden-triangle-6-days) page."),
      ],
    },
    {
      h2: "Distances and Drive Times to Bharatpur",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "about 4 hours"], ["Agra to Fatehpur Sikri", "≈40 km", "1 h"], ["Fatehpur Sikri to Bharatpur", "≈20–25 km", "35–45 min"], ["Bharatpur to Jaipur", "≈185 km", "about 4 hours"], ["Jaipur to Delhi", "≈270–290 km", "5 to 6 hours"]],
          "Approximate driving times; add time for meals and photo stops.",
        ),
        P("Because Bharatpur sits on the Agra–Jaipur highway, it adds very little to the published Agra to Jaipur distance."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Bharatpur: Private Car Fare Estimates",
      blocks: [
        P("Across the full plan the car travels roughly 800–900 km. The figures below are that distance priced at the published rate for each vehicle."),
        FARES(800, 900, "Based on distance alone. Driver allowance, tolls, parking, state taxes and GST are itemised later in the quote."),
        NOTE("The fare covers the car and driver only; stays, entry tickets and food are your own costs."),
      ],
    },
    {
      h2: "Choosing a Car for Five Days",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), about " + sedanRange(800, 900) + ", suits two or three travellers with a camera bag. An [Ertiga](/golden-triangle-ertiga-taxi), around " + ertigaRange(800, 900) + ", gives families space for luggage and a picnic. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), roughly " + crystaRange(800, 900) + ", is the plush choice for elders."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Bharatpur",
      blocks: [
        TABLE(
          ["Season", "Months", "Sanctuary", "The cities"],
          [["Winter", "November to February", "Peak migratory season, cold mornings", "Pleasant"], ["Spring", "March", "Fewer visitors, resident birds", "Warm"], ["Summer", "April to June", "Dry and hot; many pools shrink", "Very hot"], ["Monsoon", "July to September", "Nesting storks and egrets, green landscape", "Humid"]],
          "General patterns only; water levels vary from year to year.",
        ),
        P("For the greatest number of birds, travel from late October to February. For nesting colonies and a green wetland, the monsoon months are fascinating, though some tracks may be waterlogged."),
      ],
    },
    {
      h2: "How the Keoladeo Sanctuary Works",
      blocks: [
        P("The park covers about 29 square kilometres of marsh, woodland and grassland, laid out with raised causeways that visitors follow by bicycle, cycle rickshaw or on foot. Entry tickets are bought at the gate, and a registered guide is optional but worthwhile."),
        UL("Enter at opening time, when the water is calm and birds are active.", "Walk quietly and keep to marked tracks.", "Carry water, because shops inside are few.", "Rent a bicycle if you like exercise, or choose a rickshaw so you can focus on the birds."),
        P("Because vehicles cannot go beyond the gate, the driver waits in the car park while you explore."),
      ],
    },
    {
      h2: "Birds and Wildlife to Look For",
      blocks: [
        P("Residents include painted storks, sarus cranes, darters, cormorants, spoonbills, purple swamp hens and Indian grey hornbills. In winter, the wetland receives ducks, geese and waders that travel from Central Asia and Europe. Beyond birds, spotted deer, nilgai and jackals appear on the tracks and the occasional python sunbathes on a rock."),
        P("A pair of binoculars matters more than a big lens. Guides bring scopes and will happily share them."),
      ],
    },
    {
      h2: "Other Sights Around Bharatpur",
      blocks: [
        P("If you have extra time, Lohagarh Fort, a rare Rajput fortress said never to have fallen to a long siege, gives a picture of the town's history. Deeg Palace, with its fountains and gardens about 35 km away, makes a fine half-day excursion for those who enjoy architecture. You can also see Fatehpur Sikri again from a new angle on the way, as the [Golden Triangle with Fatehpur Sikri](/golden-triangle-with-fatehpur-sikri-cab) page explains."),
      ],
    },
    {
      h2: "Photography Tips for the Wetland",
      blocks: [
        UL("Shoot with the sun behind you for clean colours on feathers.", "Use a monopod or beanbag for steadier long-lens shots.", "Switch off the flash, as it disturbs nesting birds.", "Keep your camera ready, since sightings last seconds."),
        P("Ask your rickshaw puller to pause rather than follow a bird, which often flies away."),
      ],
    },
    {
      h2: "A Sample Morning at Keoladeo",
      blocks: [
        P("Reach the gate shortly after it opens, when the air is cool and the first light slants across the water. Hire a rickshaw and ask the puller to take you along the main causeway first, since the pools beside it fill with herons and storks soon after sunrise."),
        P("By mid-morning, move to the quieter side tracks, where owls roost in the branches and snakes bask on the path. Rest at the small tea stall inside, then return to the gate by noon, before the heat builds. The driver meets you at the car park and takes you to lunch."),
      ],
    },
    {
      h2: "Cycle, Rickshaw or On Foot",
      blocks: [
        P("Each way of moving suits a different traveller. A bicycle gives independence and lets you stop where you like, but you need to be comfortable riding for two or three hours. A rickshaw costs a little more and gives you an experienced spotter, which matters if you are new to birds. Walking is quiet and rewarding on the short trails, but the park is large, and the distances add up."),
        P("Whichever you choose, wear a hat, carry water and keep your phone silent. Birds notice sudden noise, and a patient visitor often sees far more than a hurried one."),
      ],
    },
    {
      h2: "Pairing Bharatpur with Fatehpur Sikri and Deeg",
      blocks: [
        P("Because Fatehpur Sikri lies only 20 km away, many travellers combine the two on the same morning, starting with the sandstone city and finishing with the wetland. If you have an extra day, Deeg Palace, with its water gardens and fountains, is about 35 km away and shows a different side of the region's royal taste."),
        P("Plan these stops with the driver the night before. The order depends on the season, since the wetland is best at dawn in winter, while the monuments are pleasanter in the early morning in summer."),
      ],
    },
    {
      h2: "Beginners, Families and Children",
      blocks: [
        P("You do not need to know the names of birds to enjoy the park. Ask the guide to point out three or four species that are easy to recognise, such as the painted stork, the kingfisher and the peacock, and look for them again on the way back. Children enjoy the rickshaw ride and the small game of counting colours."),
        P("Pack snacks, sun hats and insect repellent, and keep voices low. The experience is gentle, and most families find that the half day passes quickly."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("If you want a royal hotel on the way, read about the [Neemrana fort stay](/golden-triangle-with-neemrana-cab). For painted towns, see [Mandawa](/golden-triangle-with-mandawa-cab). For a longer Rajasthan loop, the [Udaipur](/golden-triangle-with-udaipur-cab) and [Jodhpur](/golden-triangle-with-jodhpur-cab) pages show what a week or more can include."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Bharatpur",
      blocks: [
        OL(
          "Use the enquiry form, WhatsApp or the number +91-9792-000-555 to share when you travel and how many of you there are.",
          "Our written quote follows, with the vehicle, the distance and each add-on shown separately.",
          "Once you agree, pay the advance to hold the car.",
          "A few days ahead we send details of your driver and vehicle.",
        ),
        P("Read about the service on the [private car with driver](/golden-triangle-private-car-with-driver) page and check the [Terms & Conditions](/terms-conditions) before you pay."),
      ],
    },
  ],
  faqs: [
    FAQ("Is Bharatpur on the way from Agra to Jaipur?", "Yes. It lies about 55 km from Agra and 185 km from Jaipur, almost directly on the highway."),
    FAQ("How much time do I need at the bird sanctuary?", "Three to four hours in the early morning is enough for most visitors; keen birders stay all day."),
    FAQ("Can the car enter the sanctuary?", "No. Vehicles stop at the gate, and you continue by cycle, rickshaw or on foot."),
    FAQ("What is the best month for birds?", "From late October to February, when migratory species fill the wetland."),
    FAQ("What does the trip cost in a sedan?", `Distance alone comes to around ${sedanRange(800, 900)}, before the extras listed in the written quote.`),
    FAQ("What does it cost in an Ertiga?", `On distance alone, an Ertiga is about ${ertigaRange(800, 900)}.`),
    FAQ("Is the sanctuary suitable for children and elders?", "Yes. Rickshaw riders make it easy, and the tracks are flat."),
    FAQ("Do I need a guide?", "It is optional, but a naturalist finds birds you would otherwise miss."),
    FAQ("Can we stay overnight in Bharatpur?", "Yes. Lodges near the gate make an early walk easy, and we adjust the route."),
    FAQ("Can we skip Fatehpur Sikri?", "You can, but it is only 20 km from Bharatpur and worth the stop."),
    FAQ("Is the Taj closed on any day?", "Yes, on Fridays, so we plan the sequence of days around your travel dates."),
    FAQ("Can we add a second night in Jaipur?", "Yes. See the five- and six-day Golden Triangle pages for longer plans."),
  ],
  related: ["golden-triangle-4-days", "golden-triangle-5-days", "agra-to-jaipur-taxi", "golden-triangle-with-fatehpur-sikri-cab", "golden-triangle-with-corbett-cab", "golden-triangle-with-ranthambore-cab", "golden-triangle-ertiga-taxi", "jaipur-to-delhi-taxi"],
  conclusion: "Bharatpur adds a wetland morning to the Golden Triangle with hardly any extra driving: five days, one car and driver, about 800–900 km and a UNESCO bird sanctuary. Tell us your dates and how many travel, and we reply in writing.",
}
