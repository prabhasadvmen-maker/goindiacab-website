import type { GTPage } from "../types"
import { EXISTING, WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "./helpers"

const D1 = "Day 1: Arrive in Delhi"
const D2 = "Day 2: Drive from Delhi to Agra"
const D3 = "Day 3: Agra, Fatehpur Sikri and the Road to Jaipur"
const D4 = "Day 4: Jaipur Morning, Pushkar by Evening"
const D5 = "Day 5: A Full Day at Pushkar Lake"
const D6 = "Day 6: Pushkar to Delhi"

export const pushkar: GTPage = {
  slug: "golden-triangle-with-pushkar-cab",
  group: "extension",
  keyword: "6 day golden triangle tour with pushkar",
  secondary: ["private golden triangle tour with pushkar from delhi","golden triangle with pushkar by car with driver","golden triangle and pushkar 6 days itinerary","delhi agra jaipur pushkar tour package","pushkar lake and brahma temple tour","golden triangle with pushkar camel fair"],
  label: "Golden Triangle with Pushkar Cab Service",
  metaTitle: "6-Day Private Golden Triangle Tour with Pushkar by Car",
  metaDescription:
    "6-day Golden Triangle tour with Pushkar by private car and driver from Delhi. See the Agra, Jaipur and Pushkar itinerary, route map, drive times and fares.",
  h1: "6-Day Golden Triangle Tour with Pushkar: Private Car with Driver from Delhi, Agra and Jaipur",
  intro: [
    "Pushkar is the quiet, holy town that sits beside a lake in the Rajasthan hills, and it fits neatly onto the end of the usual circuit. The **6-day Golden Triangle tour with Pushkar** takes you from Delhi to Agra, on to Jaipur and then west to Pushkar, in six days with one car and one driver.",
    "The route is about 1,200–1,300 km. You see the Taj Mahal, Fatehpur Sikri and the Amber Fort first, then swap palaces for temple bells and lake steps. Below are the day plans, drive times, the cultural rules that matter in a pilgrim town, the Camel Fair calendar and the fare for each car.",
  ],
  image: hero("pushkar-decorated-camel-and-guest", "Smiling traveller standing beside a decorated camel with hills behind in Pushkar, Rajasthan", "50% 45%"),
  photos: [
    photo(D1, "humayuns-tomb-delhi-guests", "Group of friends posing in front of Humayun's Tomb in Delhi, a gentle first-day sight", "Humayun's Tomb in Delhi on a light first day"),
    photo(D2, "taj-mahal-agra-guest-by-the-fountain-pool", "Guest posing beside the fountain pool with the Taj Mahal behind in Agra", "The Taj Mahal gardens on the Agra day"),
    photo(D4, "amber-fort-jaipur-guests-beside-maota-lake", "Two guests beside Maota Lake with Amber Fort on the hill behind in Jaipur", "Amber Fort above Maota Lake, the Jaipur morning stop"),
    photo(D5, "rajasthan-temple-doorway-guest-with-local-women", "Traveller smiling with two local women in bright saris at a temple doorway in Rajasthan", "Meeting local women at a temple doorway, a friendly moment in a pilgrim town"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Pushkar – Delhi"],
    ["Duration", "6 days, 5 nights"],
    ["Total distance", "≈1,200–1,300 km"],
    ["Longest drive", "≈400 km (Pushkar → Delhi)"],
  ],
  form: { trip: "Golden Triangle with Pushkar (Delhi – Agra – Jaipur – Pushkar – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Jaipur", "Pushkar", "Delhi"],
  sections: [
    {
      h2: "Why Combine the Golden Triangle with Pushkar",
      blocks: [
        P("The three big cities are loud, bright and busy. Pushkar is the reverse. It is a small town of white-washed lanes around a sacred lake, with more than fifty bathing ghats, hundreds of temples and a slow evening rhythm. After three days of monuments, many guests say the lake is the part that helps them breathe."),
        P("The extension is also cheap in kilometres. Jaipur to Pushkar is only about 145 km, so the change adds one night and one long drive home rather than a second week. If you have a few extra days, the [Golden Triangle with Udaipur](/golden-triangle-with-udaipur-cab) plan passes Pushkar on its return, and the [Jodhpur extension](/golden-triangle-with-jodhpur-cab) reaches the Blue City by a road that skirts Ajmer."),
        P("For a shorter trip without the lake, the [Golden Triangle 4 days](/golden-triangle-4-days) plan keeps to the three cities."),
      ],
    },
    {
      h2: "6-Day Golden Triangle Tour with Pushkar: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Delhi arrival, light sightseeing", "Local", "Delhi"],
            ["2", "Delhi to Agra; Taj Mahal and the fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, Agra to Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort and City Palace, then Jaipur to Pushkar", "≈145 km", "Pushkar"],
            ["5", "Pushkar Lake, Brahma Temple, Savitri hill, bazaar", "Local", "Pushkar"],
            ["6", "Pushkar to Delhi, hotel, station or airport", "≈400 km", "Home or onward"],
          ],
          "Approximate road distances; the final day is the longest.",
        ),
        MAP("Golden Triangle with Pushkar route: Delhi, Agra, Jaipur, Pushkar and back to Delhi", "New Delhi", "New Delhi", "Agra to:Jaipur to:Pushkar"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Meet your driver at the airport or the hotel and spend the afternoon on whatever suits your energy. Humayun's Tomb and the Lodhi Garden are the gentlest options, while the old city lanes around Jama Masjid reward an early morning. Dinner near the hotel is enough for the first night."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("The Yamuna Expressway makes this an easy morning drive of about 230 km. The Taj Mahal is best in late afternoon, once the day tours have thinned. Visit the tomb, then Agra Fort. Fridays are a closed day at the Taj, which is why we ask for your dates first and then fix the sequence of cities."),
        P("Our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page covers tickets, timings and rules at the gates in more depth."),
        { t: "p", text: "Because the first day was light, you can leave Delhi by 8:30 AM without rushing. The expressway has good rest areas around the halfway point, and the driver will stop for tea or a washroom break whenever you wish. Reach Agra by about 1 PM, check in, and plan the Taj for later in the afternoon, when the stone changes colour and the crowds ease. Agra Fort follows the next morning if you are tired." },
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Check out after an early breakfast and stop at Fatehpur Sikri, the red sandstone city Akbar built and abandoned. Give it about two hours. Then continue by the highway to Jaipur, roughly 240 km. You reach the Pink City by late afternoon, in time for a walk near Hawa Mahal or a rooftop dinner."),
        { t: "p", text: "Fatehpur Sikri works best as a calm morning stop. Hire a registered guide at the entrance for the Jama Masjid and the royal courtyards, and keep the Salim Chishti tomb for the end, when you can sit in the marble screen's shade. After that, the highway to Jaipur is fast, with fuel and food stops about every hour. Reaching the Pink City before sunset gives you light for a first walk." },
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Spend the morning at Amber Fort, which looks best when it opens and before the crowds arrive. Add the City Palace if you want a longer visit. After lunch, drive south-west to Pushkar, about 145 km and two and a half to three hours, through Ajmer. If you arrive for sunset, walk to the lake and watch the evening aarti from the steps."),
        P("The shorter drive makes this the best day to shop in Jaipur before you leave. The [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page explains the previous day's road, and our [Golden Triangle 5 days](/golden-triangle-5-days) plan describes a full second day in Jaipur if you can spare it."),
        { t: "p", text: "Because the evening drive to Pushkar takes under three hours, you can enjoy Amber Fort without a hurry. Keep your bags in the car while you visit, and ask the driver to bring the car to the exit so that you do not walk back uphill." },
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Walk the ghats early, while the water is still and the temple bells are the loudest sound. Visit the Brahma Temple, one of the very few in India dedicated to the creator, then climb or ride the ropeway to Savitri Mata Temple for the view over the lake and dunes. Afternoons suit the bazaar, where silver jewellery, rose products and printed textiles fill the narrow lane."),
        UL("Remove shoes at the ghats and keep shoulders and knees covered.", "Be polite but firm with priests who offer a flower ritual; agree nothing you do not want, and never hand over money by the water.", "Plan a camel or jeep ride into the dunes at sunset if you are not in a hurry.", "Pushkar is traditionally vegetarian and alcohol-free within the town, so book meals accordingly."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("The drive to Delhi is about 400 km and takes eight hours or more with stops, so leave soon after breakfast. The road passes Ajmer, then runs along the main Jaipur highway to Delhi. If your flight is in the evening, make the airport the last stop, and if it is early the next morning, we suggest a night in Delhi."),
        P("Details on timing a drop are on our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page."),
      ],
    },
    {
      h2: "Pushkar Camel Fair and Festival Dates",
      blocks: [
        P("Pushkar becomes a different town during the annual Camel Fair, held around the full moon of the Hindu month of Kartik, usually in late October or November. Thousands of herders, camels and pilgrims fill the grounds, hotels double in price and the roads slow down."),
        TABLE(
          ["Period", "What to expect", "Planning tip"],
          [
            ["Camel Fair week", "Crowds, colour, higher prices", "Book car and hotels months ahead"],
            ["Kartik Purnima", "Holy dip at the lake", "Expect road closures near the ghats"],
            ["Rest of the year", "Quiet lanes, easy walking", "Any weekday works"],
          ],
          "Exact festival dates change each year; check the official calendar when you plan.",
        ),
      ],
    },
    {
      h2: "Distances and Drive Times to Pushkar",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3.5–4 h"], ["Agra to Jaipur", "≈240 km", "4.5–5 h"], ["Jaipur to Pushkar", "≈145 km", "2.5–3 h"], ["Pushkar to Delhi", "≈400 km", "7.5–8.5 h"]],
          "Typical times without long stops; traffic varies by season.",
        ),
        P("The last leg is long, so we advise guests with elders or children to plan an overnight in Jaipur or Delhi on the way home if the schedule allows."),
      ],
    },
    {
      h2: "Ajmer Sharif and Other Add-On Stops",
      blocks: [
        P("Ajmer, about 15 km from Pushkar, is home to the Ajmer Sharif dargah, which draws pilgrims of every faith. Cover your head, carry little and keep to the pace of the queue. Other worthwhile stops near this route are Sambhar Lake on the Jaipur side, and the Ana Sagar lakeside in Ajmer."),
        P("If you would rather spend the extra time inside a forest, look at the [Ranthambore extension](/golden-triangle-with-ranthambore-cab) instead."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Pushkar: Private Car Fare Estimates",
      blocks: [
        P("Add the legs above and the local running, and the full six days come to about 1,200–1,300 km. The table shows what each car costs for the distance alone."),
        FARES(1200, 1300, "Distance only. Allowance for the driver, road tolls, parking, any state entry fee and GST appear as separate lines in your quote."),
        NOTE("Hotel rooms, monument tickets, meals and ropeway fares are separate. The written quote lists each car-related charge before you confirm."),
      ],
    },
    {
      h2: "Choosing a Car for the Pushkar Extension",
      blocks: [
        P("For the final day of about 400 km, space matters. A [sedan](/golden-triangle-sedan-taxi) is fine for a couple, but a family will want the wider seats of an [Ertiga](/golden-triangle-ertiga-taxi) or an [Innova Crysta](/golden-triangle-innova-crysta-taxi). Sedans run roughly " + sedanRange(1200, 1300) + " for the distance, Ertigas " + ertigaRange(1200, 1300) + " and Crystas " + crystaRange(1200, 1300) + "."),
      ],
    },
    {
      h2: "Respectful Travel in a Pilgrim Town",
      blocks: [
        UL("Dress modestly near the lake and temples.", "Ask before you photograph worshippers, and never photograph people bathing.", "Do not bring meat, eggs or alcohol into the town; the rule is part of its sacred status.", "Keep valuables in your hotel safe when you walk the ghats."),
        P("The driver can wait at a parking point outside the busiest lanes, because cars do not enter the narrow market street."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Pushkar",
      blocks: [
        TABLE(
          ["Season", "Months", "How the trip feels"],
          [
            ["Cool and clear", "October to March", "The easiest weather for forts, ghats and long drives; mornings can be misty in December and January"],
            ["Hot and dry", "April to June", "Strong heat in Agra and Jaipur; start early and rest at midday, and the lake stays calmer than the cities"],
            ["Rainy", "July to September", "Fewer visitors, green hills around Pushkar and heavy showers that sometimes slow the highway"],
          ],
          "General patterns only; weather changes from year to year.",
        ),
        P("Winter is also the season of the Camel Fair and many weddings, so rooms and cars sell out earlier. If you can choose, a week in February or March gives mild weather with fewer crowds."),
      ],
    },
    {
      h2: "What to Eat and Buy in Pushkar",
      blocks: [
        P("The food in Pushkar is vegetarian, simple and often excellent. Look for malpua, a fried sweet pancake soaked in syrup, and for fresh kachori served with chutney. Rooftop cafes along the lake serve thali, pasta and fruit lassi, and most close early."),
        UL("Rose products: Pushkar is known for its roses, and shops sell rose water, gulkand and rose tea.", "Silver jewellery and anklets: compare prices in two or three shops before you buy.", "Block-printed cotton and Rajasthani puppets: easy to pack and light to carry.", "Brass bells and small camel figures: the quality varies, so look at the weight and the finish."),
        P("If you shop in Jaipur and Pushkar, leave room in the car. A bigger vehicle such as the [Innova Crysta](/golden-triangle-innova-crysta-taxi) carries rolled textiles more easily."),
      ],
    },
    {
      h2: "Practical Tips for the Last Long Drive",
      blocks: [
        UL("Eat a proper lunch in Ajmer or Beawar so that the afternoon drive is calm.", "Keep passports, tickets and medicines in the cabin.", "Charge phones in the car; the driver carries standard cables.", "If the flight leaves late at night, ask the driver to plan the arrival around Delhi traffic rather than the shortest map time."),
        P("Because the final leg is the longest of the whole circuit, a Pushkar loop works best with an early breakfast and a start by 8 AM."),
      ],
    },
    {
      h2: "More Ways to Extend Your Golden Triangle",
      blocks: [
        P("Pushkar pairs well with the [Jodhpur add-on](/golden-triangle-with-jodhpur-cab) or the [Jaisalmer add-on](/golden-triangle-with-jaisalmer-cab) if you want to go deeper into the desert. The [Haridwar](/golden-triangle-with-haridwar-cab) and [Rishikesh](/golden-triangle-with-rishikesh-cab) pages suit travellers who want a Ganga stop after the cities, and [Varanasi](/golden-triangle-with-varanasi-cab) adds a longer spiritual journey. Browse the full [Golden Triangle taxi service](/golden-triangle-taxi) page for the standard options."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Pushkar",
      blocks: [
        OL(
          "Share your dates, group size and luggage by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555.",
          "Within a short time you receive a rupee quote showing the car, the likely distance and every extra charge.",
          "Approve it and pay the advance shown in the quote.",
          "Before travel, the driver's name, number and car details reach you on WhatsApp.",
        ),
        P("To see how our drivers work, read the [private car with driver](/golden-triangle-private-car-with-driver) guide; refunds and changes are in the [Terms & Conditions](/terms-conditions)."),
      ],
    },
  ],
  faqs: [
    FAQ("How many days should I allow for the Golden Triangle with Pushkar?", "Six days is a comfortable plan: Delhi, Agra, Jaipur, a night and a day in Pushkar, and the drive back."),
    FAQ("How far is Pushkar from Jaipur?", "About 145 km, a drive of two and a half to three hours via Ajmer."),
    FAQ("How far is Pushkar from Delhi by road?", "About 400 km, which takes around eight hours with stops."),
    FAQ("Is Pushkar worth adding to the Golden Triangle?", "Yes, if you want a calmer, spiritual stop after the three cities. It adds one night and little extra distance."),
    FAQ("What is the best time to visit Pushkar?", "October to March is cool and pleasant. The Camel Fair falls around the full moon of Kartik, usually in late October or November."),
    FAQ("Is alcohol allowed in Pushkar?", "The town is traditionally alcohol-free and vegetarian. Respect the rule, and plan meals and drinks before you arrive."),
    FAQ("Can I visit Ajmer Sharif from Pushkar?", "Yes. Ajmer is about 15 km away. Allow two to three hours, cover your head and keep valuables light."),
    FAQ("What does the Pushkar loop cost in a sedan?", `On distance alone, A sedan comes to about ${sedanRange(1200, 1300)}; other charges are listed in your written quote.`),
    FAQ("What does it cost in an Innova Crysta?", `An Innova Crysta works out near ${crystaRange(1200, 1300)} for the distance. Tolls, parking, allowance and GST are separate lines.`),
    FAQ("Can the car go into Pushkar's market lanes?", "Cars stop at a parking area near the lake and you walk the last stretch. The driver waits for you."),
    FAQ("Can we do Pushkar as a day trip from Jaipur?", "It is possible, but a night at the lake lets you see the ghats at sunrise and sunset, which is the best part."),
    FAQ("Can I start from Jaipur or Udaipur instead of Delhi?", "Yes. Tell us your starting city and we plan the loop around it."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-4-days", "agra-to-jaipur-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-with-udaipur-cab", "golden-triangle-with-jodhpur-cab", "golden-triangle-with-ranthambore-cab", EXISTING.delhiJaipur.slug],
  conclusion: "Pushkar turns the Golden Triangle into a loop that ends beside a lake: six days, one car and driver, about 1,200–1,300 km and a night in a pilgrim town. Send your dates and the size of your group and we reply with a written quote.",
}
