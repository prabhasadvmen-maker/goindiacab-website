import type { GTPage } from "../types"
import { EXISTING, WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "./helpers"

const D1 = "Day 1: Delhi Arrival"
const D2 = "Day 2: Delhi to Agra and the Taj Mahal"
const D3 = "Day 3: Agra to Jaipur"
const D4 = "Day 4: Jaipur to Delhi"
const D5 = "Day 5: Delhi to Haridwar and the Ganga Aarti"
const D6 = "Day 6: Temples and Ghats of Haridwar"
const D7 = "Day 7: Haridwar to Delhi"

export const haridwar: GTPage = {
  slug: "golden-triangle-with-haridwar-cab",
  group: "extension",
  keyword: "7 day golden triangle tour with haridwar",
  secondary: ["private golden triangle tour with haridwar from delhi","golden triangle with haridwar by car with driver","golden triangle and haridwar 7 days itinerary","delhi agra jaipur haridwar tour package","har ki pauri ganga aarti tour","golden triangle with spiritual north india"],
  label: "Golden Triangle with Haridwar Cab Service",
  metaTitle: "7-Day Private Golden Triangle Tour with Haridwar by Car",
  metaDescription:
    "7-day private Golden Triangle tour with Haridwar by car and driver from Delhi: Agra, Jaipur, then the Har Ki Pauri aarti. Day-wise plan, route map and fares.",
  h1: "7-Day Golden Triangle Tour with Haridwar: Private Car and Driver from Delhi to the Ganga Aarti",
  intro: [
    "Haridwar is where the Ganga leaves the Himalaya and enters the plains, and its evening aarti is one of the most moving rituals in India. The **7-day Golden Triangle tour with Haridwar** gives you four days of palaces and forts, then a drive north to the river for three days of temples, ghats and calm.",
    "The route covers about 1,400–1,500 km, with the final leg only 220 km from Delhi, so the extension adds a full pilgrimage town without a punishing drive. Below you will find the plan for every day, how the aarti and the ropeways work, the fare for each car, the gateway to the Char Dham and the practical advice that helps first-time visitors.",
  ],
  image: hero("har-ki-pauri-haridwar-clock-tower-by-day", "Pilgrims bathing at Har Ki Pauri in Haridwar with the clock tower and the red bridge behind", "50% 50%"),
  photos: [
    photo(D2, "taj-mahal-agra-guest-in-yellow-dress", "Guest in a yellow dress seated on a marble platform with the Taj Mahal behind in Agra", "The Taj Mahal on the Agra day"),
    photo(D4, "amber-fort-jaipur-lit-up-at-night", "Amber Fort in Jaipur lit up with golden lights at night", "Amber Fort in Jaipur, the stop before the drive back to Delhi"),
    photo(D5, "ganga-aarti-flame-held-by-priest", "Close view of a priest holding a flaming brass lamp during the Ganga aarti in Haridwar", "The Ganga aarti in Haridwar, the first evening on the river"),
    photo(D6, "har-ki-pauri-haridwar-ganga-at-night", "Haridwar ghats at night with lamps lit along the Ganga and the clock tower in the distance", "The ghats of Haridwar at night, with lamps along the water"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Delhi – Haridwar – Delhi"],
    ["Duration", "7 days, 6 nights"],
    ["Total distance", "≈1,400–1,500 km"],
    ["Haridwar leg", "≈220 km each way"],
  ],
  form: { trip: "Golden Triangle with Haridwar (Delhi – Agra – Jaipur – Delhi – Haridwar – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Jaipur", "Delhi", "Haridwar", "Delhi"],
  sections: [
    {
      h2: "Why Add Haridwar to the Golden Triangle",
      blocks: [
        P("After the monuments of the plains, the river is a change of pace. At Haridwar, whose name means the gateway to the divine, pilgrims bathe at Har Ki Pauri, bells ring from the temples and the Ganga runs fast and clear, still carrying cold water from the mountains. Many travellers find that a quiet evening here helps them absorb everything they have seen."),
        P("It is also the easiest spiritual add-on from Delhi. At 220 km, Haridwar is a half-day drive on a good road, so you do not spend half your holiday in the car, as you would for Varanasi or Amritsar. Compare the longer journeys on our [Varanasi](/golden-triangle-with-varanasi-cab) and [Amritsar](/golden-triangle-with-amritsar-cab) pages."),
        P("If you want mountains and yoga on top of the river, the [Golden Triangle with Rishikesh](/golden-triangle-with-rishikesh-cab) page covers the town 25 km further north. For a classic circuit only, start with the [Golden Triangle taxi service](/golden-triangle-taxi)."),
      ],
    },
    {
      h2: "7-Day Golden Triangle Tour with Haridwar: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Delhi arrival and rest", "Local", "Delhi"],
            ["2", "To Agra: Taj Mahal, Agra Fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, Agra to Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort, then Jaipur to Delhi", "≈280 km", "Delhi"],
            ["5", "Delhi to Haridwar, evening Ganga aarti", "≈220 km", "Haridwar"],
            ["6", "Mansa Devi, Chandi Devi, Kankhal, ghats", "Local", "Haridwar"],
            ["7", "Haridwar to Delhi", "≈220 km", "Home or onward"],
          ],
          "Approximate road distances; the Haridwar days are short and restful.",
        ),
        MAP("Golden Triangle with Haridwar route: Delhi, Agra, Jaipur, Delhi, Haridwar and back to Delhi", "New Delhi", "New Delhi", "Agra to:Jaipur to:New Delhi to:Haridwar"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("The driver meets you after you land, and the day stays easy. Eat a simple dinner, sleep well and prepare for a week of road. If you arrive in the morning, a short visit to Humayun's Tomb or a walk through Lodhi Garden is enough."),
        { t: "p", text: "Rest is the best plan after a flight. Have a light meal, drink plenty of water and go to bed early. If you want to see something, choose Lodhi Garden, a calm park with tombs from the 15th and 16th centuries, which is a gentle introduction to the capital. Keep your passport and the booking confirmation handy, and tell the driver your plans for the next morning." },
        { t: "p", text: "The driver can also arrange a SIM card or currency exchange stop if you need one on arrival." },
      ],
    },
    {
      h2: D2,
      blocks: [
        P("The expressway makes the drive to Agra a smooth four hours. Visit the Taj Mahal in the afternoon, when the light softens, and Agra Fort afterwards. The Taj is not open on Fridays. We always ask for travel dates first so that Agra never falls on that day. See the [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page for details."),
        { t: "p", text: "Plan to leave Delhi by 8:30 AM, and the Yamuna Expressway will take you to Agra by lunchtime. The Taj Mahal is open from sunrise to sunset except on Fridays, and the afternoon is a good time because the white marble turns soft gold. If you want a calmer visit, keep Agra Fort for the next morning. A walk through the market near the fort gives you a taste of local crafts, especially marble inlay and leather goods." },
      ],
    },
    {
      h2: D3,
      blocks: [
        P("After breakfast, stop at Fatehpur Sikri and drive on to Jaipur, about 240 km. Spend the evening in the walled city around the Hawa Mahal, and eat a Rajasthani thali for dinner. Our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page lists the best stops on the way."),
        { t: "p", text: "Start with Fatehpur Sikri, a deserted red sandstone capital, and spend around two hours there with a guide. Then drive to Jaipur along the highway, with a lunch stop near Bharatpur. If you arrive early enough, visit the Albert Hall Museum or the Birla Temple at dusk. Otherwise, rest, and have dinner at a restaurant near the old city, where you can try dal baati churma." },
        { t: "p", text: "If you have time for one more place, ask the driver about the Albert Hall Museum in Jaipur, which is lit beautifully at night." },
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Visit Amber Fort when it opens, and drive back to Delhi in the late morning, about 280 km, arriving by late afternoon. If you want a longer Jaipur stay, our [Golden Triangle 5 days](/golden-triangle-5-days) page shows a plan with two nights there."),
        { t: "p", text: "The fort looks best in the early morning, when the yellow stone shines and few tour buses have arrived. After the visit, a quick stop at the Panna Meena Kund step well, a short walk from the fort, makes a good photograph. Drive back to Delhi with lunch on the highway. The route is straight and the driver avoids the busiest roads near Gurugram, so you reach the hotel with time to repack for the Ganga trip." },
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Leave Delhi after breakfast. The road runs north-east through Meerut, Muzaffarnagar and Roorkee, about 220 km and four and a half to five hours. You reach Haridwar by early afternoon, check in near the river and rest."),
        P("At sunset, walk to Har Ki Pauri for the Ganga aarti. Priests hold large oil lamps, bells ring and hundreds of small leaf boats with flowers and candles float away on the current. Arrive early to find a place on the steps, and keep shoes and bags with a trusted shopkeeper or in the car."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Start at Mansa Devi Temple on the Bilwa hill, which you reach by ropeway or on foot. The view over the town and river is the best in Haridwar. Chandi Devi Temple, on the opposite hill, has a ropeway too, and a visit to the Daksha Mahadev Temple in Kankhal, a short drive south, adds another pilgrimage stop."),
        P("In the afternoon, rest, then return to the ghats for a quiet evening. A simple dinner of aloo puri, kachori or thali is the local way."),
        UL("Reach the ropeway early to avoid queues; times change on festival days.", "Keep your phone and wallet in a closed bag when you bathe or walk the crowded steps.", "Take a bath at Har Ki Pauri only where it is permitted and the water is not too fast.", "Check the weather: the Ganga can be cold and fast, even in summer."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Leave after breakfast for Delhi, about 220 km and four and a half to five hours, and the driver drops you at your hotel, airport or station. If you want a last bath at sunrise, rise early and leave by 8:30 AM."),
        P("For airport drops, read our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page."),
      ],
    },
    {
      h2: "Distances and Drive Times to Haridwar",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3.5–4 h"], ["Agra to Jaipur", "≈240 km", "4.5–5 h"], ["Jaipur to Delhi", "≈270–290 km", "4.5–6 h"], ["Delhi to Haridwar", "≈220 km", "4.5–5 h"], ["Haridwar to Delhi", "≈220 km", "4.5–5 h"]],
          "Typical times without long stops.",
        ),
        P("The published Delhi to Haridwar distance is about 220 km, as our [Delhi to Haridwar cab](/delhi-to-haridwar-cab-service) page shows."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Haridwar: Private Car Fare Estimates",
      blocks: [
        P("The whole week comes to about 1,400–1,500 km, including local running. The table below multiplies that range by each car's published rate."),
        FARES(1400, 1500, "Distance-based estimates; the quote then adds allowance for the driver, expressway and highway tolls, parking, state levy and GST."),
        NOTE("Ropeway tickets, hotels and meals are not included. The written quote lists every car-related charge before you confirm."),
      ],
    },
    {
      h2: "Choosing a Car for the Week",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), about " + sedanRange(1400, 1500) + ", is enough for two travellers. An [Ertiga](/golden-triangle-ertiga-taxi), about " + ertigaRange(1400, 1500) + ", suits a family. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), about " + crystaRange(1400, 1500) + ", gives elders the most comfort, which matters for the hill-side ropeways and the time spent in the car."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Haridwar",
      blocks: [
        TABLE(
          ["Season", "Months", "Haridwar", "The cities"],
          [["Cool", "October to March", "Pleasant; cold mornings by the river", "Comfortable"], ["Hot", "April to June", "Hot, but the river is cool; pilgrim crowds are large", "Very hot"], ["Monsoon", "July to September", "The river is high, and some ghats close; heavy rain on the road", "Humid"]],
          "General patterns only.",
        ),
        P("Haridwar hosts the Kumbh Mela on a long cycle, with the next large gathering expected in 2027. Authorities announce dates and traffic plans, and crowds and prices rise sharply, so book far ahead and check current advisories if you plan to travel then."),
      ],
    },
    {
      h2: "Main Sights in Haridwar at a Glance",
      blocks: [
        TABLE(
          ["Sight", "What it is", "Best time"],
          [["Har Ki Pauri", "The main bathing ghat and the site of the evening aarti", "Dusk, with an early arrival"], ["Mansa Devi Temple", "Hill temple reached by ropeway or footpath, with a wide view", "Morning"], ["Chandi Devi Temple", "A hill temple across the river, also with a ropeway", "Late morning"], ["Daksha Mahadev, Kankhal", "An old temple linked to the story of Sati", "Morning"], ["Bharat Mata Mandir", "A multi-storey temple with floors devoted to different themes", "Afternoon"], ["Maya Devi Temple", "One of the oldest shrines in the town", "Afternoon"]],
          "Opening times and ropeway schedules change on festival days.",
        ),
        P("Most visitors see Har Ki Pauri and one of the hill temples. If you have a full day, add Kankhal and the Bharat Mata Mandir, and rest after lunch."),
      ],
    },
    {
      h2: "Practical Advice for the River Days",
      blocks: [
        UL("Choose a hotel within walking distance of Har Ki Pauri, so you can go to the aarti on foot.", "Take cash in small notes for temples, boats and snacks; card machines are rare.", "In winter, pack a warm layer for the river evenings; in summer, carry sunscreen and a hat.", "Wear sandals that are easy to remove, because you leave shoes outside many temples."),
        P("The driver stays in Haridwar and is on call, so you can ask him to drive you to any temple or to the railway station. If you plan to bathe, leave valuables in the hotel safe."),
      ],
    },
    {
      h2: "Haridwar as the Gateway to the Char Dham",
      blocks: [
        P("Many pilgrims use Haridwar as the starting point for the Char Dham Yatra to Yamunotri, Gangotri, Kedarnath and Badrinath. If you want to go on to the mountains after the Golden Triangle, our [Haridwar to Char Dham Yatra taxi](/haridwar-to-char-dham-yatra-taxi) page explains how the route works, and the [Char Dham Yatra taxi service](/char-dham-yatra-taxi-service) page covers fares and plans."),
        P("This pairing suits travellers who have more than two weeks and want to see both the plains and the high Himalaya."),
      ],
    },
    {
      h2: "Respectful Travel in a Pilgrim Town",
      blocks: [
        UL("Dress modestly, with shoulders and knees covered.", "Do not bring meat, eggs or alcohol into the main pilgrim areas; many hotels in the old town are vegetarian.", "Ask before you photograph worshippers, and follow signs at the ghats.", "Agree a price in advance before hiring a priest or buying flowers and lamps for the river."),
        P("The driver can wait at the nearest parking area, since cars cannot enter the lanes around Har Ki Pauri."),
      ],
    },
    {
      h2: "Local Food and Things to Buy in Haridwar",
      blocks: [
        P("Haridwar's food is vegetarian. Look for aloo puri for breakfast, kachori with spicy chutney, and sweet lassi. Pilgrims often take home Ganga water in small brass or copper containers, rudraksha beads, Ayurvedic herbs, and small idols, so shops near the ghats stock all of these."),
        UL("Buy rudraksha beads only from shops with a good reputation, and compare prices.", "Ayurvedic and herbal products are sold widely; choose sealed packs with labels.", "Take a small container for Ganga water, which is easy to carry on the road.", "Pack carefully, since glass bottles do not travel well in a car."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("If you prefer yoga and the hills, the [Rishikesh extension](/golden-triangle-with-rishikesh-cab) is the next step. For Rajasthan, see [Pushkar](/golden-triangle-with-pushkar-cab) or [Ranthambore](/golden-triangle-with-ranthambore-cab). If you start from Chandigarh, our [Chandigarh to Haridwar cab](/chandigarh-to-haridwar-cab-service) page explains that road."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Haridwar",
      blocks: [
        OL(
          "Send your dates, the number of travellers and the bags you carry by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555.",
          "You will receive a quote in rupees that lists the car, the total kilometres and each extra.",
          "Confirm it and pay the advance specified.",
          "Ahead of the trip, we send the driver's name, number and registration.",
        ),
        P("How a chauffeur-driven trip works is explained on the [private car with driver](/golden-triangle-private-car-with-driver) page; the [Terms & Conditions](/terms-conditions) list the cancellation rules."),
      ],
    },
  ],
  faqs: [
    FAQ("How long does the Haridwar extension take?", "Seven days is a comfortable plan: four for the triangle and three for the drive, the river and the drive back."),
    FAQ("How far is Haridwar from Delhi?", "About 220 km, a drive of four and a half to five hours."),
    FAQ("What time is the Ganga aarti at Har Ki Pauri?", "It takes place at sunset, so the time changes with the season. Arrive an hour early."),
    FAQ("Can we visit Rishikesh from Haridwar?", "Yes. Rishikesh is about 25 km away, and a day trip is easy. See our Rishikesh page for a plan."),
    FAQ("Is Haridwar vegetarian?", "The old town is vegetarian and does not sell alcohol in many areas. Plan your meals accordingly."),
    FAQ("What does the trip cost in a sedan?", `In A sedan the distance costs around ${sedanRange(1400, 1500)}, before the extras that appear in the quote.`),
    FAQ("What does it cost in an Innova Crysta?", `On distance alone, An Innova Crysta comes to about ${crystaRange(1400, 1500)}; other charges are listed in your written quote.`),
    FAQ("When is the Kumbh Mela in Haridwar?", "The next large gathering is expected in 2027. Dates are announced by the authorities, so check before you plan."),
    FAQ("Are there ropeways to the hill temples?", "Yes. Both Mansa Devi and Chandi Devi have ropeways, and times change on festival days."),
    FAQ("Can we do the Char Dham from Haridwar after this trip?", "Yes. Many pilgrims start the Char Dham from Haridwar. See our Char Dham Yatra taxi pages."),
    FAQ("Can we reverse the plan and start with Haridwar?", "Yes. Delhi to Haridwar first, then the Golden Triangle, works just as well. See our Rishikesh page for a plan that starts in the hills."),
    FAQ("Does the driver stay with us throughout?", "Yes. One driver, one car, the whole week."),
  ],
  related: ["golden-triangle-4-days", "golden-triangle-5-days", "jaipur-to-delhi-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-with-rishikesh-cab", "golden-triangle-with-varanasi-cab", "golden-triangle-with-amritsar-cab", EXISTING.delhiAgra.slug],
  conclusion: "Haridwar adds a Ganga evening to the Golden Triangle: seven days, one car and driver, about 1,400–1,500 km and the aarti at Har Ki Pauri. Tell us when you travel and with how many people, and we reply with a quote in writing.",
}
