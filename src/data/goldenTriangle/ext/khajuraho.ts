import type { GTPage } from "../types"
import { EXISTING, WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "./helpers"

const D1 = "Day 1: Delhi Orientation"
const D2 = "Day 2: Delhi to Jaipur"
const D3 = "Day 3: Jaipur's Palaces and Bazaars"
const D4 = "Day 4: Jaipur to Agra by Way of Fatehpur Sikri"
const D5 = "Day 5: Agra to Gwalior and Orchha"
const D6 = "Day 6: Orchha to Khajuraho"
const D7 = "Day 7: Khajuraho Temples and Departure"

export const khajuraho: GTPage = {
  slug: "golden-triangle-with-khajuraho-cab",
  group: "extension",
  keyword: "7 day golden triangle tour with khajuraho",
  secondary: ["private golden triangle tour with khajuraho from delhi","golden triangle with khajuraho by car with driver","golden triangle and khajuraho 7 days itinerary","delhi agra jaipur khajuraho tour package","khajuraho temples and orchha tour","golden triangle with unesco temples"],
  label: "Golden Triangle with Khajuraho Cab Service",
  metaTitle: "7-Day Private Golden Triangle Tour with Khajuraho by Car",
  metaDescription:
    "7-day private Golden Triangle tour with Khajuraho by car and driver from Delhi, via Jaipur, Agra, Gwalior and Orchha. Day plan, route map and fares.",
  h1: "7-Day Golden Triangle Tour with Khajuraho: Private Car with Driver via Agra, Gwalior and Orchha",
  intro: [
    "Khajuraho's temples, built a thousand years ago by the Chandela rulers, are among the finest stone carving in India. The **7-day Golden Triangle tour with Khajuraho** reverses the usual order: Delhi, Jaipur, then Agra, and on south-east through Gwalior and Orchha to the temples, in seven days with one driver.",
    "The route is about 1,150–1,300 km, and it is the best way to reach central India without backtracking. Below you will find the plan day by day, the stops at Gwalior and Orchha that make the long drive worthwhile, the ways to get home from Khajuraho, the fares and the advice that helps first-time visitors.",
  ],
  image: hero("khajuraho-guests-looking-up-at-carved-temple-wall", "Travellers in sun hats looking up at the carved sandstone walls of a Khajuraho temple", "50% 40%"),
  photos: [
    photo(D3, "city-palace-jaipur-courtyard-guest", "Guest in a printed dress standing in a courtyard of the City Palace in Jaipur", "A courtyard of the City Palace in Jaipur"),
    photo(D4, "taj-mahal-agra-four-guests-in-the-gardens", "Four travellers standing together in the gardens of the Taj Mahal in Agra", "The Taj Mahal gardens before the drive south to Gwalior"),
    photo(D7, "khajuraho-temple-sculpted-figures-close-up", "Close view of sculpted figures carved in rows on a Khajuraho temple wall", "Carved figures on the Western Group temples at Khajuraho"),
    photo("How to See the Khajuraho Temples", "khajuraho-visitors-reading-the-temple-carvings", "Group of visitors shading their eyes to read the carvings high on a Khajuraho temple", "Visitors reading the carvings; a local guide makes them easier to follow"),
  ],
  facts: [
    ["Route", "Delhi – Jaipur – Agra – Gwalior – Orchha – Khajuraho"],
    ["Duration", "7 days, 6 nights"],
    ["Total distance", "≈1,150–1,300 km"],
    ["Longest drive", "≈250 km (Agra → Orchha)"],
  ],
  form: { trip: "Golden Triangle with Khajuraho (Delhi – Jaipur – Agra – Gwalior – Orchha – Khajuraho)", pickup: "Delhi", drop: "Khajuraho" },
  itinerary: ["Delhi", "Jaipur", "Fatehpur Sikri", "Agra", "Gwalior", "Orchha", "Khajuraho"],
  sections: [
    {
      h2: "Why Combine the Golden Triangle with Khajuraho",
      blocks: [
        P("Delhi, Agra and Jaipur are the north's showpieces. Khajuraho belongs to a different India: a small village in Madhya Pradesh with a group of sandstone temples whose walls are covered in carved dancers, gods, animals and scenes of daily life. Many people know the site for its sculpture of couples, but the carvings also show musicians, warriors and gardens, all in a fine, flowing style."),
        P("The reversal of the usual circuit is what makes the plan work. Going Delhi, Jaipur, Agra puts you in Agra at the right moment to turn south-east, and you end the loop at Khajuraho instead of retracing the road. The journey also passes two worthwhile stops, the fort at Gwalior and the riverside palaces of Orchha, so the long drive becomes part of the trip."),
        P("If you prefer a spiritual route, the [Golden Triangle with Varanasi](/golden-triangle-with-varanasi-cab) plan heads east along the Ganga. If you want to stay in Rajasthan, see [Ranthambore](/golden-triangle-with-ranthambore-cab)."),
      ],
    },
    {
      h2: "7-Day Golden Triangle Tour with Khajuraho: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Delhi orientation and sightseeing", "Local", "Delhi"],
            ["2", "Delhi to Jaipur", "≈280 km", "Jaipur"],
            ["3", "Amber Fort, City Palace, Hawa Mahal", "Local", "Jaipur"],
            ["4", "Jaipur to Agra via Fatehpur Sikri, Taj Mahal at sunset", "≈240 km", "Agra"],
            ["5", "Agra to Gwalior Fort, on to Orchha", "≈250 km", "Orchha"],
            ["6", "Orchha palaces, then Orchha to Khajuraho", "≈180 km", "Khajuraho"],
            ["7", "Western Group temples; flight, train or onward drive", "Local", "Home or onward"],
          ],
          "Approximate road distances; the trip ends at Khajuraho unless you choose to return by car.",
        ),
        MAP("Golden Triangle with Khajuraho route: Delhi, Jaipur, Agra, Gwalior, Orchha and Khajuraho", "New Delhi", "Khajuraho", "Jaipur to:Agra to:Gwalior to:Orchha"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("The driver meets you at the airport and the first afternoon is for orientation. Humayun's Tomb, India Gate and a walk in Lodhi Garden show the capital without exhausting you. A seven-day plan with a long final stretch rewards a rested start."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("Drive to Jaipur by the national highway, about 280 km and five to six hours. The road passes Gurugram, Neemrana and Shahpura, and you reach the Pink City by late afternoon. A walk near the City Palace gate or a rooftop dinner finishes the day. The road is described on our [Delhi to Jaipur cab](" + EXISTING.delhiJaipur.href + ") page."),
        { t: "p", text: "The route passes Gurugram and then follows the national highway through Neemrana, Behror and Shahpura. Neemrana's fort-palace is a famous heritage hotel and a pleasant place for a coffee stop, and the road is mostly four-lane. If you start by 8 AM, you reach Jaipur by mid-afternoon, with time for a walk to the old city's pink walls before dinner." },
        { t: "p", text: "Take a book or music: this is the first of several long drives, and the car has charging points for your phone." },
      ],
    },
    {
      h2: D3,
      blocks: [
        P("See Amber Fort when it opens, the City Palace and Jantar Mantar later in the morning, and the bazaars in the afternoon. This is your only full day in Rajasthan, so choose the sights that matter to you."),
        P("If you want a second day, see how guests pace it on the [Golden Triangle 5 days](/golden-triangle-5-days) page."),
        { t: "p", text: "The City Palace, still the home of the royal family, has a museum with costumes, carpets and armour. Hawa Mahal is best seen from the street cafe opposite at mid-morning, and Jantar Mantar is easy to cover in an hour. If you like crafts, visit a block-printing workshop in the afternoon. Because the next day is a long drive, a quiet evening with an early dinner is sensible." },
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Drive east on the highway to Agra, about 240 km. Stop at Fatehpur Sikri in the late morning for two hours, then reach Agra in the afternoon. Visit the Taj Mahal at sunset, when the marble glows. The details of the drive are on our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page, which you follow in the opposite direction."),
        { t: "p", text: "The road east passes Dausa and Bharatpur, and many guests stop at Abhaneri's step well, about 90 km from Jaipur, where a thousand-year-old stone stepwell drops thirteen storeys into the ground. Fatehpur Sikri follows, and you reach Agra by late afternoon. If time allows, a quick look at Agra Fort in the morning light adds a second Mughal highlight before you turn south-east." },
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Leave Agra early after breakfast. The road runs south to Gwalior, about 120 km. The fort stands on a long rock above the city, and its Man Mandir palace has painted tiles and carved screens. The Sas-Bahu temples, a pair of 11th-century shrines, are a short walk. Allow two hours."),
        P("After lunch, drive on to Orchha, about 120 km, passing Jhansi on the way. Orchha is small and calm, and you arrive in time for a sunset walk beside the Betwa River, where royal cenotaphs stand along the bank."),
        { t: "p", text: "Gwalior's fort is one of the largest in central India, and the Gujari Mahal museum inside holds sculpture from nearby sites. If you have time, the Teli ka Mandir, a tall 8th-century temple, is a good example of early north Indian architecture. On the road to Orchha you cross the Betwa River, and the town appears with its tall temple spires beside the water." },
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Morning is for Orchha's palaces. The Raja Mahal and Jahangir Mahal show Bundela architecture at its best, and the Chaturbhuj Temple rises over the town. Stop at the Ram Raja Temple, where the god is worshipped as a king, and leave by noon."),
        P("Drive to Khajuraho, about 180 km and three and a half to four hours, and check in. The evening light and sound show at the Western Group, if it is running that night, introduces the temples."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Visit the Western Group early. The Kandariya Mahadeva Temple, the largest, has a tall spire carved with hundreds of figures. The Lakshmana and Vishvanatha temples are smaller and perfect in detail. Hire a local guide, who can point out the details that are easy to miss."),
        P("After lunch, the Eastern Group and Jain temples show a different style, and Panna National Park, about an hour away, is an option if you want a short wildlife visit. Then your car ends the trip, or takes you to the airport or station."),
      ],
    },
    {
      h2: "Distances and Drive Times to Khajuraho",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Jaipur", "≈280 km", "5–6 h"], ["Jaipur to Agra", "≈240 km", "4.5–5 h"], ["Agra to Gwalior", "≈120 km", "2–2.5 h"], ["Gwalior to Orchha", "≈120 km", "2.5 h"], ["Orchha to Khajuraho", "≈180 km", "3.5–4 h"]],
          "Typical times without long stops.",
        ),
        P("Agra to Khajuraho is about 400 km in total. Because the stops at Gwalior and Orchha divide it so naturally, we suggest two days rather than one."),
      ],
    },
    {
      h2: "Getting Home from Khajuraho",
      blocks: [
        P("Khajuraho is remote, and the way home deserves a plan. The options below are common, but flight and train timetables change, so check the schedules for your date."),
        TABLE(
          ["Option", "Approx. effort", "Notes"],
          [["Flight from Khajuraho", "Under two hours to Delhi", "Limited schedule; book early"], ["Train from Jhansi", "About 175 km by road to Jhansi, then a train", "Many daily trains; the car drops you at the station"], ["Return by car", "≈650 km, 11–12 hours", "Two days with an overnight; quoted with the return distance"]],
          "Check current timetables before booking.",
        ),
        P("Whichever you choose, tell us at booking. The written quote shows the car distance and how the return is handled for your option."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Khajuraho: Private Car Fare Estimates",
      blocks: [
        P("The car covers about 1,150–1,300 km from Delhi to Khajuraho, including local sightseeing. The table shows the distance fare for each of the three cars."),
        FARES(1150, 1300, "Calculated on distance alone, with driver allowance, tolls, parking, any state levy and GST (plus any return charge for a one-way drop) added in the quote."),
        NOTE("Temple entry, guides, hotels and meals are not in the car fare. We list each car-related charge in the quote and nothing is booked until you accept it."),
      ],
    },
    {
      h2: "Choosing a Car for Central India Roads",
      blocks: [
        P("The road south-east from Agra is good in parts and busy in others. A [sedan](/golden-triangle-sedan-taxi), about " + sedanRange(1150, 1300) + ", suits a couple. An [Ertiga](/golden-triangle-ertiga-taxi), about " + ertigaRange(1150, 1300) + ", is more comfortable for families. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), about " + crystaRange(1150, 1300) + ", is the best for elders and heavy bags."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Khajuraho",
      blocks: [
        TABLE(
          ["Season", "Months", "What to expect"],
          [["Cool", "October to March", "Best for the temples and the road; the Khajuraho Dance Festival is held in the cool months, usually in February"], ["Hot", "April to June", "Very hot in central India; sightseeing is only comfortable early in the morning"], ["Monsoon", "July to September", "Green and quiet, but heavy rain can slow the drive"]],
          "General patterns; confirm festival dates for the year.",
        ),
      ],
    },
    {
      h2: "How to See the Khajuraho Temples",
      blocks: [
        UL("Start with the Western Group; it has the largest and best-known temples.", "Hire a local guide at the gate for the first hour; the carvings make more sense when explained.", "Come back at sunset if you have time, when the stone turns warm.", "Wear comfortable shoes and cover your shoulders, since the temples are still places of worship."),
        P("The carvings are famous for their sensuous figures, but guides often point out that they make up only a small part of the whole, which also shows daily life, music and ritual."),
      ],
    },
    {
      h2: "Gwalior and Orchha: The Stops That Make the Drive",
      blocks: [
        P("Between Agra and Khajuraho you cross the old kingdoms of the Tomar and Bundela rulers. Two stops are worth planning: the fort at Gwalior, which stands on a long sandstone rock above the city, and Orchha, a small town of palaces and temples beside a river that has barely changed in centuries."),
        TABLE(
          ["Stop", "What to see", "Time to allow"],
          [["Gwalior Fort", "Man Mandir palace with tiled walls, Sas-Bahu temples, Teli ka Mandir, views of the city", "2 hours"], ["Orchha", "Raja Mahal, Jahangir Mahal, Chaturbhuj Temple, cenotaphs by the Betwa River", "Half a day"], ["Jhansi Fort", "A hill fort associated with Rani Lakshmibai, on the way if you have an extra hour", "1 hour"]],
          "Opening hours change, so check on the day.",
        ),
        P("If you prefer a shorter day, skip Jhansi and keep Gwalior and Orchha."),
      ],
    },
    {
      h2: "Tips for the Long Central India Drive",
      blocks: [
        UL("Leave Agra by 7:30 AM; the road is slower than the Yamuna Expressway.", "Eat lunch at a clean restaurant in Gwalior rather than on the road.", "Keep cash for small tolls and entry fees at the smaller sites.", "Charge your phone in the car; network coverage can be patchy between Jhansi and Khajuraho."),
        P("If anyone in your group tires easily, tell us at booking and we add a night at Gwalior to shorten the day."),
      ],
    },
    {
      h2: "Local Food and Souvenirs Near the Temples",
      blocks: [
        P("The village around the Western Group has several rooftop restaurants with views of the temple spires. Menus mix north Indian curries with Bundelkhand dishes, including bafla, a baked wheat ball served with dal, and poha for breakfast. Sweets are made with khoya, a milk-based sweet."),
        UL("Stone and marble carvings: ask where the piece was made, and choose small items that travel well.", "Dokra metal figurines and tribal handicrafts: look for the maker's name on the base.", "Wall hangings and bags with local embroidery: pack them flat.", "Cashew and spice packets from the main market: buy sealed packs."),
        P("The driver can wait at the main parking or accompany you to the market lane, and he can also advise on fair prices."),
      ],
    },
    {
      h2: "More Ways to Extend the Golden Triangle",
      blocks: [
        P("If Khajuraho is too far, the [Pushkar](/golden-triangle-with-pushkar-cab) and [Jodhpur](/golden-triangle-with-jodhpur-cab) extensions stay inside Rajasthan. Travellers who want rivers instead can read about [Haridwar](/golden-triangle-with-haridwar-cab) and [Rishikesh](/golden-triangle-with-rishikesh-cab). The [Golden Triangle taxi](/golden-triangle-taxi) page is the main page for the standard circuit."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Khajuraho",
      blocks: [
        OL(
          "Share your dates, group size and your preferred way home from Khajuraho by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555.",
          "A rupee quote comes back showing the car, the distance to Khajuraho and every other charge.",
          "Agree to it and pay the stated advance.",
          "You will have the driver's name, mobile number and car details before departure.",
        ),
        P("For how the service runs, see the [private car with driver](/golden-triangle-private-car-with-driver) page. Refund rules sit in the [Terms & Conditions](/terms-conditions)."),
      ],
    },
  ],
  faqs: [
    FAQ("How many days does a Khajuraho trip take?", "Seven days is a comfortable plan, with nights in Delhi, Jaipur (two), Agra, Orchha and Khajuraho."),
    FAQ("How far is Khajuraho from Agra?", "About 400 km, which most guests split over two days with a stop at Gwalior and Orchha."),
    FAQ("How far is Khajuraho from Delhi?", "About 650 km by road. This plan reaches it through Jaipur and Agra, so the car distance is longer."),
    FAQ("Is Orchha worth the stop?", "Yes. It is a small, quiet town of palaces and temples beside a river, and it breaks the journey well."),
    FAQ("What is the best time to visit Khajuraho?", "October to March, when the weather is mild. Summer is very hot."),
    FAQ("How long should we spend at the temples?", "Two to three hours for the Western Group with a guide, plus extra time for the Eastern Group."),
    FAQ("What does the trip cost in a sedan?", `A sedan is priced at about ${sedanRange(1150, 1300)} for the kilometres, and the quote shows each additional charge.`),
    FAQ("What does it cost in an Innova Crysta?", `An Innova Crysta is about ${crystaRange(1150, 1300)} on kilometres only; you see allowance, tolls, parking and GST listed separately.`),
    FAQ("Can we fly home from Khajuraho?", "Yes, when flights are scheduled. Check the current timetable and tell us when you book."),
    FAQ("Can the driver return us to Delhi by car?", "Yes. It is about 650 km and two days with an overnight stop. The quote includes the return distance."),
    FAQ("Can we visit Panna National Park?", "Yes, if you add time. It lies about an hour from Khajuraho."),
    FAQ("Can we do this trip in the order Delhi, Agra, Jaipur?", "The plan works best as Delhi, Jaipur, Agra, because Agra is closest to Gwalior and Orchha."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-4-days", "agra-to-jaipur-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-with-varanasi-cab", "golden-triangle-with-ranthambore-cab", "golden-triangle-with-pushkar-cab", EXISTING.delhiJaipur.slug],
  conclusion: "Khajuraho adds a thousand years of sculpture to the Golden Triangle: seven days, one car and driver, about 1,150–1,300 km and stops at Gwalior and Orchha on the way. Send the dates and the number of travellers and we answer with a written quote.",
}
