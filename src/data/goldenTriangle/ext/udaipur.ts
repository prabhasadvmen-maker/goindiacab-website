import type { GTPage } from "../types"
import { EXISTING, WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "./helpers"

const D1 = "Day 1: Delhi and Your First Evening"
const D2 = "Day 2: Delhi to Agra by Expressway"
const D3 = "Day 3: Agra to Jaipur with Fatehpur Sikri"
const D4 = "Day 4: Jaipur's Forts and Palaces"
const D5 = "Day 5: Jaipur to Udaipur"
const D6 = "Day 6: Udaipur's Lakes and City Palace"
const D7 = "Day 7: Udaipur to Chittorgarh and Pushkar"
const D8 = "Day 8: Pushkar to Delhi"

export const udaipur: GTPage = {
  slug: "golden-triangle-with-udaipur-cab",
  group: "extension",
  keyword: "8 day golden triangle tour with udaipur",
  secondary: ["private golden triangle tour with udaipur from delhi","golden triangle with udaipur by car with driver","golden triangle and udaipur 8 days itinerary","delhi agra jaipur udaipur tour package","udaipur city palace and lake pichola tour","golden triangle with royal rajasthan"],
  label: "Golden Triangle with Udaipur Cab Service",
  metaTitle: "8-Day Private Golden Triangle Tour with Udaipur by Car",
  metaDescription:
    "8-day private Golden Triangle tour with Udaipur by car and driver: Delhi, Agra, Jaipur, the lake city and Chittorgarh. Day-wise plan, route map and fares.",
  h1: "8-Day Golden Triangle Tour with Udaipur: Private Car with Driver from Delhi to the Lake City",
  intro: [
    "Udaipur is the Rajasthan city travellers photograph most: white palaces reflected in Lake Pichola, hills on every side and a market of miniature paintings. The **8-day Golden Triangle tour with Udaipur** is an eight-day private-car journey that adds the lake city to Delhi, Agra and Jaipur, then returns through Chittorgarh and Pushkar.",
    "The loop runs about 1,800–1,900 km, so it is a trip for people who want Rajasthan at an unhurried pace. This page lays out the day plan, the long drive from Jaipur, the options for getting home, the fares by car and the practical details that make a lake city visit smooth.",
  ],
  image: hero("udaipur-lakeside-palace-pool-and-domes", "Lakeside palace hotel with a long pool and golden domes beside Lake Pichola in Udaipur", "50% 50%"),
  photos: [
    photo(D1, "humayuns-tomb-delhi-red-sandstone", "Red sandstone Humayun's Tomb with palm trees and lawns in Delhi", "Humayun's Tomb, a calm first-day stop in Delhi"),
    photo(D3, "city-palace-jaipur-peacock-gate-guests", "Two guests posing at the painted Peacock Gate of the City Palace in Jaipur", "The Peacock Gate at the City Palace, Jaipur"),
    photo(D2, "agra-fort-guests-on-red-sandstone-ramp", "Two guests on a red sandstone ramp inside Agra Fort", "Agra Fort, across the city from the Taj Mahal"),
    photo(D4, "jantar-mantar-jaipur-sundial", "Large stone sundial at the Jantar Mantar observatory in Jaipur", "Jantar Mantar's giant sundial in Jaipur"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Udaipur – Chittorgarh – Pushkar – Delhi"],
    ["Duration", "8 days, 7 nights"],
    ["Total distance", "≈1,800–1,900 km"],
    ["Longest drive", "≈395 km (Jaipur → Udaipur)"],
  ],
  form: { trip: "Golden Triangle with Udaipur (Delhi – Agra – Jaipur – Udaipur – Chittorgarh – Pushkar – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Jaipur", "Udaipur", "Chittorgarh", "Pushkar", "Delhi"],
  sections: [
    {
      h2: "Why Extend the Golden Triangle to Udaipur",
      blocks: [
        P("The classic circuit is built around Mughal and Rajput architecture. Udaipur adds a different mood: calm water, marble and hill-side havelis, a city made by the Mewar dynasty and still centred around its palace. Where Jaipur is a pink commercial capital, Udaipur feels like a lake town that happens to have palaces."),
        P("It is also a long way, and that shapes everything. Udaipur is about 395 km from Jaipur, a full day of driving, so the extension works best on an eight-day plan with at least two nights by the lake. Shorter alternatives are on our [Golden Triangle with Pushkar](/golden-triangle-with-pushkar-cab) and [Golden Triangle with Ranthambore](/golden-triangle-with-ranthambore-cab) pages."),
        P("If you already know the three cities, you can start with the [Golden Triangle 5 days](/golden-triangle-5-days) plan as the first half of this trip."),
      ],
    },
    {
      h2: "8-Day Golden Triangle Tour with Udaipur: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Delhi arrival and light sightseeing", "Local", "Delhi"],
            ["2", "Drive to Agra, then the Taj and Agra Fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, Agra to Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort, City Palace, Hawa Mahal", "Local", "Jaipur"],
            ["5", "Jaipur to Udaipur, evening at the lake", "≈395 km", "Udaipur"],
            ["6", "City Palace, boat ride, gardens and bazaars", "Local", "Udaipur"],
            ["7", "Udaipur to Chittorgarh Fort, on to Pushkar", "≈320 km", "Pushkar"],
            ["8", "Pushkar to Delhi", "≈400 km", "Home or onward"],
          ],
          "Approximate road distances; the Udaipur leg takes most of a day.",
        ),
        MAP("Golden Triangle with Udaipur route: Delhi, Agra, Jaipur, Udaipur, Chittorgarh, Pushkar and back to Delhi", "New Delhi", "New Delhi", "Agra to:Jaipur to:Udaipur to:Chittorgarh to:Pushkar"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Your driver meets you at the airport and drives you to the hotel. If you arrive in the morning, use the afternoon for Humayun's Tomb and the lanes of Old Delhi, and keep dinner light. An eight-day plan has long drives ahead, so a relaxed first day is worth protecting."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("Take the Yamuna Expressway to Agra, about 230 km. See the Taj Mahal in the late afternoon, when the marble turns gold, and visit the fort across the city. Because the Taj does not open on Fridays, we build the city order around the day you arrive."),
        P("Details of the road and the monument rules are on our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page."),
        { t: "p", text: "Plan lunch on the way. The expressway's food courts are clean and quick, but if you prefer a sit-down meal, tell the driver and he will pick a restaurant with parking near the exit for Agra. After you check in and rest, the Taj Mahal is best visited in the last two hours of daylight, and Agra Fort can wait for the next morning when you start the longer drive west. Evenings in Agra are quiet, so a rooftop dinner is an easy choice." },
      ],
    },
    {
      h2: D3,
      blocks: [
        P("After breakfast, drive to Fatehpur Sikri and explore the courtyards of Akbar's abandoned capital. Then take the national highway to Jaipur, about 240 km. If you check in by late afternoon, a short walk near the Hawa Mahal gives you a first sense of the Pink City."),
        { t: "p", text: "Fatehpur Sikri deserves a proper pause rather than a photo stop. Walk through the Diwan-i-Khas, the Panch Mahal and the Jama Masjid courtyard with a licensed guide, then have lunch at a restaurant near the gate. The remaining road to Jaipur is about three hours, and you arrive with enough daylight to walk to the old city gates. Because tomorrow is the main Jaipur day, an early dinner helps." },
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Reach Amber Fort when it opens, then see the City Palace and the observatory at Jantar Mantar. The afternoon belongs to the bazaars, where block-printed fabric and blue pottery are popular. Because the next day is the longest drive of the trip, an early dinner and a good night's sleep matter."),
        P("Our [Golden Triangle 6 days](/golden-triangle-6-days) page describes how guests pace two days in Jaipur if you want to add one."),
        { t: "p", text: "Allow the whole day for Jaipur because tomorrow's drive is the longest of the trip. Amber Fort opens in the morning and rewards an early start, with the sheesh mahal glowing as the sun enters. The City Palace has a museum of textiles and weapons, and Jantar Mantar's giant sundials are good for photographs. Finish at the bazaar in the old city for block-print fabric, and have dinner early so that you sleep before the 7:30 AM departure." },
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Leave Jaipur by 7:30 AM. The road to Udaipur is about 395 km and takes six and a half to seven hours, via Ajmer and the highway through Bhilwara or Chittorgarh, depending on conditions. Break the drive at a clean restaurant around Ajmer, and expect sections of heavy goods traffic."),
        P("Arrive at the lake in the late afternoon and walk along the waterfront as the palaces turn gold. A rooftop dinner facing the lake is the standard first night."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Begin with the City Palace complex, a series of courtyards and rooms that overlook Lake Pichola. Add the Jagdish Temple, a short walk away, and Saheliyon-ki-Bari, a garden with fountains. In the late afternoon take a boat on Lake Pichola, which usually passes Jag Mandir, then watch the sunset from the lakeside promenade."),
        UL("Reach the palace at opening time to avoid queues.", "Book the boat for the last hour before sunset; the light is the best of the day.", "Look for a short traditional folk performance in the evening, with puppets and dance.", "For a day with extra time, Ranakpur's Jain temples and Kumbhalgarh Fort lie about 85–95 km away, so ask us to plan them as an extra day."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Drive north-east to Chittorgarh, about 115 km, and spend two hours at its enormous hill fort, a UNESCO World Heritage site that holds the Vijay Stambh tower and the palaces of Rani Padmini. Then continue to Pushkar, roughly 200 km further, for a night beside the holy lake. The total for the day is about 320 km."),
        P("If you want a calmer day, you can skip Chittorgarh and go straight to Pushkar via Nathdwara, and we will rework the distance."),
      ],
    },
    {
      h2: D8,
      blocks: [
        P("The last day is the longest return leg, about 400 km to Delhi, taking about eight hours. Leave soon after breakfast, stop in Ajmer or near Kishangarh for lunch, and aim for the airport with a buffer of at least three hours before an international flight."),
        P("The [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page explains how drivers time airport drops."),
      ],
    },
    {
      h2: "Distances and Drive Times to Udaipur",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3.5–4 h"], ["Agra to Jaipur", "≈240 km", "4.5–5 h"], ["Jaipur to Udaipur", "≈395 km", "6.5–7 h"], ["Udaipur to Chittorgarh", "≈115 km", "2–2.5 h"], ["Chittorgarh to Pushkar", "≈200 km", "3.5–4 h"], ["Pushkar to Delhi", "≈400 km", "7.5–8.5 h"]],
          "Typical times without long stops.",
        ),
      ],
    },
    {
      h2: "Getting Home: By Road or by Air",
      blocks: [
        P("The round trip by road is about 1,800–1,900 km. Some guests prefer to end the tour in Udaipur and fly back to Delhi, which removes two long days of driving. Ask us for both versions, because the one-way plan is quoted for the distance to Udaipur and our written quote explains how the car's return is handled."),
        TABLE(
          ["Option", "Days", "Best for"],
          [["Full loop by road, back via Pushkar", "8", "Travellers who want Chittorgarh and Pushkar"], ["Drive to Udaipur, then fly to Delhi", "6", "Travellers short of time"], ["Drive to Udaipur, then continue to Jodhpur", "9 or more", "Desert and fort lovers"]],
          "Flight timetables change, so check current schedules before you plan.",
        ),
        P("For the desert option, our [Golden Triangle with Jodhpur](/golden-triangle-with-jodhpur-cab) and [Jaisalmer](/golden-triangle-with-jaisalmer-cab) pages show how the loop would run."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Udaipur: Private Car Fare Estimates",
      blocks: [
        P("The full eight-day loop covers about 1,800–1,900 km. Here is what each car costs for that distance."),
        FARES(1800, 1900, "Base fare from distance and rate. Overnight allowance, tolls, parking, state charges and GST are added when we quote."),
        NOTE("Hotels, boat tickets, palace entry and meals are not in the car fare. We list each car-related charge in the quote, and nothing is booked until you accept it."),
      ],
    },
    {
      h2: "Which Car for a Long Rajasthan Loop",
      blocks: [
        P("On eight days and nearly 1,900 km, comfort is not a luxury. A [sedan](/golden-triangle-sedan-taxi) at about " + sedanRange(1800, 1900) + " suits a couple with soft bags. An [Ertiga](/golden-triangle-ertiga-taxi) at about " + ertigaRange(1800, 1900) + " gives families more shoulder room, and an [Innova Crysta](/golden-triangle-innova-crysta-taxi) at about " + crystaRange(1800, 1900) + " is the preferred car for the long Jaipur–Udaipur day."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Udaipur",
      blocks: [
        TABLE(
          ["Season", "Months", "Udaipur", "The cities"],
          [
            ["Cool", "October to March", "Clear skies and full lakes after the monsoon", "Comfortable for walking"],
            ["Hot", "April to June", "Dry, hot afternoons; lakes lower", "Very hot; start early"],
            ["Monsoon", "July to September", "Green hills, misty lakes, fewer visitors", "Humid; showers can slow the highway"],
          ],
          "General patterns only.",
        ),
        P("Udaipur is lovely just after the monsoon, in September and October, when the lakes are full. Winter is the most popular season, so book the car and hotels early."),
      ],
    },
    {
      h2: "Lake City Tips from Our Drivers",
      blocks: [
        UL("Choose a hotel near the lake so that you can walk to the evening sights instead of driving.", "Ask the driver to wait at the main parking for the City Palace; some lanes near the lake are too narrow for cars.", "Carry a scarf; palace temples and some lakeside shrines expect covered shoulders.", "Do not buy gemstones or paintings from anyone who approaches you on the street."),
      ],
    },
    {
      h2: "Optional Day Trip: Ranakpur and Kumbhalgarh",
      blocks: [
        P("If you can add a ninth day, the hills north-west of Udaipur reward the drive. Ranakpur has a large Jain temple of carved white marble with more than a thousand pillars, and Kumbhalgarh Fort has one of the longest continuous walls in India. Both are roughly 85–95 km from the city and a return trip fits a long day."),
        TABLE(
          ["Stop", "Approx. distance from Udaipur", "Time to allow"],
          [["Kumbhalgarh Fort", "≈85 km", "2–3 hours"], ["Ranakpur Jain temple", "≈90–95 km", "1.5–2 hours"], ["Return to Udaipur", "Same road", "2–2.5 hours each way"]],
          "Opening times for temples differ for visitors and worshippers; check them for your date.",
        ),
        P("An extra day adds about 200 km to the loop, and the written quote shows the change before you confirm."),
      ],
    },
    {
      h2: "What to Eat and Buy in Udaipur",
      blocks: [
        P("Mewari food is hearty and often spicy. Try dal baati churma, a combination of baked wheat balls, lentils and sweet crumbled wheat, and look out for laal maas if you eat meat. Rooftop restaurants around the old city look over the lake, and many are small family places that close by 10 PM."),
        UL("Miniature paintings: ask the artist to explain the pigments and the paper, and agree the price first.", "Silver jewellery and tribal-style ornaments: compare prices between two shops.", "Bandhani scarves and block-printed bedspreads: pack well and ship large items if needed.", "Wooden toys and puppets from Rajasthani craft stalls: good for children."),
      ],
    },
    {
      h2: "More Add-On Ideas for Your Golden Triangle",
      blocks: [
        P("If you want to keep the trip shorter, try the [Pushkar extension](/golden-triangle-with-pushkar-cab). For a wildlife chapter, the [Ranthambore extension](/golden-triangle-with-ranthambore-cab) is a good fit. If heritage temples appeal more, see [Khajuraho](/golden-triangle-with-khajuraho-cab). For the standard circuit, the [Golden Triangle taxi](/golden-triangle-taxi) page is the best place to start."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Udaipur",
      blocks: [
        OL(
          "Send your dates, the number of travellers and the bags you carry by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555. Mention whether you want to fly back from Udaipur.",
          "Our quote follows in rupees, with the car type, kilometres and each additional charge on its own line.",
          "Accept it and pay the booking advance noted there.",
          "A few days before departure we send you the driver's details and the car number.",
        ),
        P("Our [private car with driver](/golden-triangle-private-car-with-driver) page describes the service in detail, and cancellations are covered in the [Terms & Conditions](/terms-conditions)."),
      ],
    },
  ],
  faqs: [
    FAQ("What is the right trip length for Udaipur and the Golden Triangle?", "Eight days is the comfortable minimum for a full loop by road. If you fly back from Udaipur, six days is enough."),
    FAQ("How far is Udaipur from Jaipur?", "About 395 km, a drive of six and a half to seven hours."),
    FAQ("How far is Udaipur from Delhi by road?", "Roughly 660 km, which takes around twelve hours of driving, so most guests split it across several days."),
    FAQ("Can I fly back from Udaipur instead of driving?", "Yes, many guests do. Tell us when you ask for the quote and we plan the car around the drop at Udaipur."),
    FAQ("Is Chittorgarh worth the stop?", "Yes, if you like forts. It is a very large hill fort with towers and palaces, and it sits on the way north from Udaipur."),
    FAQ("What is the best month for Udaipur?", "September to March. After the monsoon the lakes are full, and winter weather is mild."),
    FAQ("What does the loop cost in a sedan?", `Expect about ${sedanRange(1800, 1900)} in A sedan for the kilometres, plus the extras shown in the quote.`),
    FAQ("What does the loop cost in an Ertiga?", `About ${ertigaRange(1800, 1900)} for the distance, with other charges listed in the quote.`),
    FAQ("Is the drive from Jaipur to Udaipur tiring?", "It is the longest day of the loop. An early start, a lunch break and a comfortable car make it manageable."),
    FAQ("Can we visit Ranakpur or Kumbhalgarh?", "Yes. Both are about 85–95 km from Udaipur and can be added as an extra day."),
    FAQ("Can children travel on this loop?", "Yes. Plan shorter days and ask for a child seat in advance."),
    FAQ("Can we start the trip in Jaipur?", "Yes. If you land in Jaipur, we can plan the loop starting there and shorten the distance."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "agra-to-jaipur-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-with-pushkar-cab", "golden-triangle-with-jodhpur-cab", "golden-triangle-with-jaisalmer-cab", EXISTING.delhiJaipur.slug],
  conclusion: "Udaipur adds a lake to the forts: eight days, one car and driver, about 1,800–1,900 km and two nights in the City of Lakes. Send us your travel dates and the size of your group for a written quote.",
}
