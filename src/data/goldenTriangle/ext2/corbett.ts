import type { GTPage } from "../types"
import { WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "../ext/helpers"

const D1 = "Day 1: Delhi Welcome and First Sights"
const D2 = "Day 2: Delhi to Agra, Taj Mahal at Sunset"
const D3 = "Day 3: Agra, Fatehpur Sikri and Jaipur"
const D4 = "Day 4: Jaipur Palaces and the Drive Back to Delhi"
const D5 = "Day 5: Delhi to Jim Corbett National Park"
const D6 = "Day 6: Tiger Country, Safari Day at Corbett"
const D7 = "Day 7: Corbett to Delhi"

export const corbett: GTPage = {
  slug: "golden-triangle-with-corbett-cab",
  group: "extension",
  keyword: "7 day golden triangle tour with jim corbett",
  secondary: ["golden triangle with corbett national park by car", "private golden triangle tour with corbett from delhi", "delhi agra jaipur corbett tiger safari tour", "golden triangle and jim corbett 7 days itinerary", "delhi to jim corbett by car with driver", "corbett jeep safari booking from delhi"],
  label: "Golden Triangle with Corbett Cab Service",
  metaTitle: "7-Day Private Golden Triangle Tour with Corbett by Car",
  metaDescription:
    "7-day private Golden Triangle tour with Jim Corbett by car and driver from Delhi: Agra, Jaipur, then tiger safari zones. Day plan, route map and fares.",
  h1: "7-Day Golden Triangle Tour with Corbett: Private Car and Driver from Delhi to India's Oldest Tiger Reserve",
  intro: [
    "Jim Corbett National Park, set in the foothills of the Himalaya beside the Ramganga river, is the oldest national park in India and one of the best places in the country to look for a wild tiger. The **7-day Golden Triangle tour with Corbett** puts the Taj Mahal, the forts of Jaipur and a jeep safari into one week, with the same driver and car throughout.",
    "The trip covers roughly 1,350–1,450 km. Four days follow the classic Delhi, Agra and Jaipur loop. After a night back in the capital you drive north-east to the park gate near Ramnagar, spend a full day on safari and return. The sections below explain each day, how safari permits and zones work, what the road is like and what each car costs.",
  ],
  image: hero("bengal-tiger-walking-on-rocky-ground", "Bengal tiger walking across rocky ground, the big cat that visitors hope to spot on a jeep safari in a Himalayan-foothill tiger reserve", "50% 50%"),
  photos: [
    photo(D1, "delhi-airport-arrival-guests-with-goindiacab-sign", "Guests holding a welcome sign with the driver at Delhi Airport on arrival", "Meeting the driver at Delhi Airport"),
    photo(D2, "taj-mahal-agra-guests-on-bench", "Two travellers sitting on the marble bench facing the Taj Mahal in Agra", "On the Taj Mahal bench, late afternoon"),
    photo(D3, "fatehpur-sikri-palace-courtyard-guests", "Travellers walking through a red sandstone palace courtyard at Fatehpur Sikri", "A courtyard stop at Fatehpur Sikri"),
    photo(D4, "hawa-mahal-jaipur-guests-golden-triangle-car-tour", "Guests in front of the pink Hawa Mahal facade in Jaipur", "Hawa Mahal, Jaipur"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Delhi – Corbett – Delhi"],
    ["Duration", "7 days, 6 nights"],
    ["Total distance", "≈1,350–1,450 km"],
    ["Corbett leg", "≈250–270 km each way"],
  ],
  form: { trip: "Golden Triangle with Corbett (Delhi – Agra – Jaipur – Delhi – Corbett – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Jaipur", "Delhi", "Corbett", "Delhi"],
  sections: [
    {
      h2: "Why Add Corbett to the Golden Triangle",
      blocks: [
        P("A week of monuments is wonderful, but many visitors leave India wishing they had also seen wildlife. Corbett fills that gap without a flight. It lies in Uttarakhand, about 250 km from Delhi, and its sal forests, grassland and river valleys hold tigers, elephants, leopards, crocodiles and more than 600 kinds of birds."),
        P("The park is also easier to reach than most reserves. You drive out on a good highway, sleep in a lodge near the gate and enter in the cool of the morning. If you would rather watch tigers in Rajasthan, our [Ranthambore extension](/golden-triangle-with-ranthambore-cab) places the safari on the Jaipur side of the circuit, while the [Bharatpur plan](/golden-triangle-with-bharatpur-cab) suits birdwatchers."),
        P("For a classic circuit with no detour, start from the [Golden Triangle taxi service](/golden-triangle-taxi)."),
      ],
    },
    {
      h2: "7-Day Golden Triangle Tour with Corbett: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Arrive in Delhi, Humayun's Tomb or India Gate", "Local", "Delhi"],
            ["2", "Yamuna Expressway to Agra, Taj Mahal at sunset", "≈230 km", "Agra"],
            ["3", "Agra Fort, Fatehpur Sikri, drive to Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort, City Palace, return to Delhi", "≈280 km", "Delhi"],
            ["5", "Delhi to the Corbett gateway at Ramnagar", "≈250–270 km", "Corbett"],
            ["6", "Safari in the morning, rest, optional second drive", "Local", "Corbett"],
            ["7", "Corbett to Delhi, airport or hotel drop", "≈250–270 km", "Home or onward"],
          ],
          "Approximate road distances. Safari timings depend on the zone you hold a permit for.",
        ),
        MAP("Golden Triangle with Corbett route: Delhi, Agra, Jaipur, Delhi, Ramnagar and back", "New Delhi", "New Delhi", "Agra to:Jaipur to:New Delhi to:Ramnagar, Uttarakhand"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Your driver is waiting in the arrivals hall with your name on a board. The drive to the hotel is short, and after you check in the rest of the day is yours. If you land early, Humayun's Tomb, the garden mausoleum that inspired the Taj, makes a gentle first visit."),
        P("In the evening, many guests like to see India Gate lit up and then eat a relaxed dinner near the hotel. Remember that the next two days involve a lot of driving, so an early night is a good investment."),
        P("Keep your passport and printed or saved booking details in your day bag. Safari permits are issued against ID, so it helps to check now that the names on the permits match the passports."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("Leave Delhi after breakfast and take the Yamuna Expressway, which is wide, fast and usually empty of town traffic. Agra is about four hours away with a tea stop. After a late lunch and rest, go to the Taj Mahal in the last hours of daylight, when the marble shifts from white to peach."),
        P("The monument is closed on Fridays, so we plan the order of the week around your dates. Read more on the [Delhi to Agra cab](/delhi-to-agra-cab-service) page, or on [cab service in Agra](/popular-routes/cab-service-in-agra) for a longer stay."),
        P("Dinner in the old market area near the fort is a good chance to try Agra's famous petha sweets and a plate of Mughlai kebabs."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Spend the morning at Agra Fort, the red sandstone citadel on the river, then drive west to Fatehpur Sikri for a guided tour of the abandoned Mughal city. The road continues through Bharatpur and Dausa to Jaipur, about 240 km, and you arrive in time for an evening walk in the old city."),
        P("Our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page lists food stops and the best order of sights on this road. If birds interest you, ask the driver to pause at Bharatpur, the wetland reserve that sits almost on the route."),
        P("Check into your hotel and keep dinner light. Tomorrow is a long day."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Reach Amber Fort when the gates open to enjoy the courtyards and mirrored palace with few other visitors, then see the City Palace and the Jantar Mahal observatory. After lunch, drive back to Delhi, about 280 km, and settle in for a quiet evening."),
        P("Ask the driver to take the road that suits your hotel, since the Delhi approach varies by neighbourhood. If you want more time in Jaipur, the [Golden Triangle 5 days](/golden-triangle-5-days) plan adds a second night there."),
        P("Repack tonight so that only a small bag goes to the forest, and leave the rest of your luggage at the hotel if you are returning to the same one."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("The journey to Corbett heads east through Ghaziabad, Garhmukteshwar, Moradabad and Kashipur to Ramnagar, about 250–270 km and five to six hours depending on traffic. The countryside turns greener as you approach the hills, and the last stretch passes small farms and mango orchards."),
        P("Check in at a lodge near the park gate, rest, and in the afternoon take a short nature walk or visit the Corbett Museum near Kaladhungi, the former home of the hunter-turned-conservationist whose name the reserve carries."),
        P("Dinner is early, since safaris leave at dawn. Pack warm clothing for the open jeep and keep colours muted, such as green, brown and grey."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Wake before sunrise for the morning safari. Your jeep and the forest department's naturalist enter the zone listed on your permit, and the guide scans paw prints, alarm calls and the grass for movement. Sightings are never guaranteed, but the ride itself, with mist on the river and peacocks on the track, is memorable."),
        P("Return to the lodge for breakfast and a long rest, since the afternoon is for sleeping, birdwatching or a swim. If your permit covers an afternoon drive, the light is softer and animals come to the water."),
        UL("Hold your passport copy and permit at the gate.", "Do not wear bright colours, strong perfume or loud sounds.", "Keep your voice low and your hands inside the jeep.", "Follow the guide's instructions at every stop."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("After breakfast, start the drive back to Delhi, again 250–270 km. The driver stops for lunch near Moradabad and delivers you to your hotel, the airport or a railway station by evening."),
        P("If you are flying out the same night, leave at 7 AM so that the afternoon traffic near Ghaziabad does not push you late. Our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page explains the airport drop."),
      ],
    },
    {
      h2: "Distances and Drive Times to Corbett",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3.5 to 4 hrs"], ["Agra to Jaipur", "≈240 km", "4.5 to 5 hrs"], ["Jaipur to Delhi", "≈270–290 km", "4.5 to 6 hrs"], ["Delhi to Ramnagar (Corbett)", "≈250–270 km", "5–6 h"], ["Ramnagar to Delhi", "≈250–270 km", "5–6 h"]],
          "Typical times on a normal day, stops excluded.",
        ),
        P("The published Delhi to Corbett distance on our [Delhi to Jim Corbett cab](/delhi-to-jim-corbett-cab-service) page matches this range. Roads can slow in the Moradabad belt, so the driver leaves early."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Corbett: Private Car Fare Estimates",
      blocks: [
        P("Expect about 1,350–1,450 km over the whole trip, local running included. Each car's published per-km rate applied to that range gives the totals below."),
        FARES(1350, 1450, "Distance-only estimates; the written quote adds the driver's allowance, tolls, parking, state levy and GST."),
        NOTE("Hotels, tickets and meals are paid for separately from the car fare."),
      ],
    },
    {
      h2: "Choosing a Car for the Week",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), at about " + sedanRange(1350, 1450) + ", is ample for two people with two suitcases. An [Ertiga](/golden-triangle-ertiga-taxi), around " + ertigaRange(1350, 1450) + ", gives a family of five or six room for forest gear and shopping. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), roughly " + crystaRange(1350, 1450) + ", is the most comfortable for the long Moradabad road."),
        P("Safaris run in park jeeps, so your own car waits at the lodge while you are in the forest."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Corbett",
      blocks: [
        TABLE(
          ["Season", "Months", "Corbett", "The cities"],
          [["Winter", "November to February", "Cold mornings, good sightings, long jeep rides in wool", "Pleasant days"], ["Spring", "March to April", "Warm, with animals near water", "Warming up"], ["Summer", "May to mid-June", "Hot, but tigers visit waterholes", "Very hot"], ["Monsoon", "July to September", "Core zones closed, heavy rain", "Humid"]],
          "General patterns only; check current notices.",
        ),
        P("The main tourist zones of Corbett are closed for the monsoon, roughly from the middle of June to the middle of November, while one buffer zone stays open for much of the year. Dates change with the weather, so confirm with the forest department before you commit to a travel date."),
      ],
    },
    {
      h2: "Safari Zones and Permits at Corbett",
      blocks: [
        P("The reserve is divided into zones such as Bijrani, Jhirna, Dhikala, Durga Devi, Dhela and Sitabani, each with its own landscape and quota of vehicles. Bijrani and Jhirna are the most popular for day safaris from the Ramnagar side, while Dhikala involves an overnight stay inside the park."),
        P("Permits are issued online by the forest authority and sell out quickly in winter. Book them as soon as your dates are fixed, then share the names and ID numbers of everyone travelling. If a permit is not available for a zone, ask for another; sightings do not depend on one zone alone."),
        TABLE(
          ["Zone", "Character", "Suits"],
          [["Bijrani", "Grassland and river, close to Ramnagar", "First-time visitors"], ["Jhirna", "Forest with a long season", "Visitors outside winter"], ["Dhikala", "Open valley with rest houses", "Overnight stays"], ["Durga Devi", "Hills and river", "Birders and quiet drives"]],
          "Zone rules and quotas are set by the forest authority.",
        ),
      ],
    },
    {
      h2: "Where to Stay Near the Park",
      blocks: [
        P("Most travellers stay in the Ramnagar and Dhikuli belt, which has everything from simple guesthouses to resorts beside the river. The driver can stay in the town, and if you choose a lodge on the Kosi river you will often hear elephants at night."),
        UL("Pick a property within a short drive of your zone gate, because dawn starts are early.", "Ask whether the lodge arranges the jeep, guide and breakfast box.", "Confirm that the meals suit your diet; vegetarian food is easy to find.", "Choose a room with a heater in winter."),
      ],
    },
    {
      h2: "What to Pack for a Tiger Safari",
      blocks: [
        UL("A warm jacket, scarf and gloves for winter dawns", "Muted clothes in green, brown or grey", "A hat, sunscreen and sunglasses for midday heat", "Binoculars and a camera with a long lens", "Small bags only, as jeeps have limited room"),
        P("A power bank and a spare memory card save the day, since there is no charging in the forest. Leave drones and loud equipment at home, because they are not permitted."),
      ],
    },
    {
      h2: "Wildlife and Birds You May See",
      blocks: [
        P("Corbett is best known for its tigers, but the forest also shelters Asian elephants, spotted deer, sambar, barking deer, wild boar, leopards, sloth bears and the long-snouted gharial in the Ramganga. Birders come for the Himalayan species that winter here, from the spotted forktail to Pallas's fish eagle."),
        P("Even without a tiger, a safari rewards patient watching. Learn the calls the guide points out, such as the alarm bark of a deer, and you will begin to read the forest."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("For a hill stay, the [Golden Triangle with Shimla](/golden-triangle-with-shimla-cab) and [Manali](/golden-triangle-with-manali-cab) pages show colder alternatives. For a spiritual ending, see [Haridwar](/golden-triangle-with-haridwar-cab) and [Rishikesh](/golden-triangle-with-rishikesh-cab), which share the northern highway with Corbett. If you prefer a short stay, [Neemrana](/golden-triangle-with-neemrana-cab) is quicker."),
        P("Heading to Nainital after Corbett? See [Delhi to Nainital cab](/delhi-to-nainital-cab-service) for that mountain road."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Corbett",
      blocks: [
        OL(
          "Write to us with your dates, group size and car choice via the form, [WhatsApp](" + WA + ") or +91-9792-000-555.",
          "We answer with a written quote that names the car, the kilometres and every extra.",
          "Approve the plan and pay the booking advance.",
          "The driver's name, number and car registration reach you before the trip.",
        ),
        P("How a chauffeur-driven trip works is on the [private car with driver](/golden-triangle-private-car-with-driver) page; cancellation rules sit in the [Terms & Conditions](/terms-conditions)."),
      ],
    },
  ],
  faqs: [
    FAQ("How many days do I need for Corbett after the Golden Triangle?", "Three days work well: one for the drive up, one for the safari, one for the drive back."),
    FAQ("How far is Corbett from Delhi by road?", "About 250–270 km to Ramnagar, which takes five to six hours."),
    FAQ("Can I see a tiger for certain?", "No. Sightings depend on luck and season; guides tell you which zones and times suit you best."),
    FAQ("Do I need to book safari permits in advance?", "Yes. Permits are issued online and often sell out in winter, so book once your dates are fixed."),
    FAQ("Is Corbett open all year?", "The main zones close for the monsoon, and one zone usually stays open. Check current notices before you plan."),
    FAQ("What is the cost of the trip in a sedan?", `On distance alone, a sedan comes to around ${sedanRange(1350, 1450)}, before the extras listed in the quote.`),
    FAQ("What does an Innova Crysta cost for the week?", `Distance alone comes to about ${crystaRange(1350, 1450)}; other charges are itemised in your written quote.`),
    FAQ("Is the Corbett leg suitable for children?", "Yes, from a reasonable age. Check minimum ages with your lodge, and plan rest breaks on the road."),
    FAQ("Do I need warm clothes?", "In winter, yes, especially for dawn safaris. In summer, bring light cotton and a hat."),
    FAQ("Can we choose Ranthambore instead?", "Yes. The Ranthambore page places the tiger safari on the Jaipur side, so the drive is shorter."),
    FAQ("Will the same driver stay with us?", "Yes, the same driver and car stay with you the whole way."),
    FAQ("Can we start with Corbett and finish in Agra?", "Yes. We can reverse the order if your flight schedule needs it."),
  ],
  related: ["golden-triangle-4-days", "golden-triangle-5-days", "golden-triangle-with-ranthambore-cab", "golden-triangle-with-haridwar-cab", "golden-triangle-with-rishikesh-cab", "golden-triangle-with-bharatpur-cab", "golden-triangle-innova-crysta-taxi", "jaipur-to-delhi-taxi"],
  conclusion: "Corbett adds a wild week-end to the Golden Triangle: seven days, one car and driver, around 1,350–1,450 km and a tiger safari at the end. Send your dates and group size, and a written quote comes back to you.",
}
