import type { GTPage } from "../types"
import { EXISTING, WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "./helpers"

const D1 = "Day 1: Delhi Arrival and Sightseeing"
const D2 = "Day 2: Delhi to Agra and the Taj Mahal"
const D3 = "Day 3: Agra to Ranthambore"
const D4 = "Day 4: Tiger Safari and Ranthambore Fort"
const D5 = "Day 5: Ranthambore to Jaipur"
const D6 = "Day 6: A Full Day in Jaipur"
const D7 = "Day 7: Jaipur to Delhi"

export const ranthambore: GTPage = {
  slug: "golden-triangle-with-ranthambore-cab",
  group: "extension",
  keyword: "7 day golden triangle tour with ranthambore",
  secondary: ["private golden triangle tour with ranthambore from delhi","golden triangle with ranthambore by car with driver","golden triangle and ranthambore 7 days itinerary","delhi agra jaipur ranthambore tour package","ranthambore tiger safari tour from delhi","golden triangle with wildlife safari"],
  label: "Golden Triangle with Ranthambore Cab Service",
  metaTitle: "7-Day Private Golden Triangle Tour with Ranthambore by Car",
  metaDescription:
    "Plan a 7-day private Golden Triangle tour with Ranthambore: Delhi, Agra, Jaipur and tiger safari days by car with driver. Route map, itinerary and fares.",
  h1: "7-Day Golden Triangle Tour with Ranthambore: Private Car, Driver and Tiger Safari from Delhi",
  intro: [
    "Add India's best-known tiger reserve to the classic circuit and the **7-day Golden Triangle tour with Ranthambore** becomes a seven-day loop: Delhi, Agra, Ranthambore National Park, Jaipur and back to Delhi. One private car and driver stay with you throughout, so the safari days never depend on a bus timetable.",
    "The route runs about 1,150–1,250 km. Instead of returning from Agra to Jaipur along the usual highway, the car turns south-west to Sawai Madhopur, the town beside the park, and reaches Jaipur from the south. This page gives the day-by-day plan, the drive times, how safari booking works, the fare for each car and the answers to what travellers ask before they book.",
  ],
  image: hero("ranthambore-tiger-walking-through-golden-grass", "Bengal tiger walking through dry golden grass in Ranthambore National Park, the main draw of a Golden Triangle tour with Ranthambore", "50% 45%"),
  photos: [
    photo(D2, "taj-mahal-agra-reflection-across-the-yamuna", "Taj Mahal reflected in the Yamuna river at sunset, seen from the Mehtab Bagh side in Agra", "The Taj Mahal across the Yamuna, the Mehtab Bagh view"),
    photo(D4, "ranthambore-lake-pavilion-and-spotted-deer", "Spotted deer standing in a lake beside a ruined pavilion inside Ranthambore National Park", "A lake pavilion and spotted deer inside Ranthambore National Park"),
    photo("Ranthambore Safari: How to Plan It", "ranthambore-tiger-by-misty-lake-and-ruined-pavilion", "Tiger walking along a misty lake shore with a ruined fort pavilion in Ranthambore", "A misty morning by a lake in Ranthambore"),
    photo(D5, "hawa-mahal-jaipur-pink-facade", "Pink sandstone facade of the Hawa Mahal in Jaipur with its rows of small windows", "The Hawa Mahal in Jaipur, a first look on arrival"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Ranthambore – Jaipur – Delhi"],
    ["Duration", "7 days, 6 nights"],
    ["Total distance", "≈1,150–1,250 km"],
    ["Longest drive", "≈280 km (Jaipur → Delhi)"],
  ],
  form: { trip: "Golden Triangle with Ranthambore (Delhi – Agra – Ranthambore – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Ranthambore National Park", "Ranthambore Fort", "Jaipur", "Delhi"],
  sections: [
    {
      h2: "Why Add Ranthambore to the Golden Triangle",
      blocks: [
        P("Delhi, Agra and Jaipur give you palaces, forts and tombs. Ranthambore gives you something the three cities cannot: a morning in a dry deciduous forest where wild tigers hunt around lakes and the ruins of a medieval fort. Many travellers call it the day that made the whole trip memorable."),
        P("The park sits near Sawai Madhopur in eastern Rajasthan, roughly halfway between Agra and Jaipur if you take the southern road. That position is what makes the plan efficient. You do not backtrack. The car simply replaces the direct Agra–Jaipur highway with a longer, quieter route through Bharatpur and Karauli, and you gain two nights beside the forest."),
        P("If you prefer to stay with the three cities only, our [Golden Triangle 5 days by car](/golden-triangle-5-days) plan covers them without the park. If you want the park and a still longer Rajasthan loop, compare this page with [Golden Triangle with Pushkar](/golden-triangle-with-pushkar-cab) and [Golden Triangle with Udaipur](/golden-triangle-with-udaipur-cab)."),
      ],
    },
    {
      h2: "7-Day Golden Triangle Tour with Ranthambore: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Delhi arrival and sightseeing", "Local", "Delhi"],
            ["2", "Delhi to Agra, Taj Mahal and Agra Fort", "≈230 km", "Agra"],
            ["3", "Agra to Ranthambore, afternoon at leisure", "≈260 km", "Ranthambore"],
            ["4", "Morning safari, Ranthambore Fort, optional second safari", "Local", "Ranthambore"],
            ["5", "Ranthambore to Jaipur, evening bazaar walk", "≈180 km", "Jaipur"],
            ["6", "Amber Fort, City Palace, Hawa Mahal", "Local", "Jaipur"],
            ["7", "Jaipur to Delhi, airport or hotel drop", "≈280 km", "Home or onward"],
          ],
          "Distances are approximate road figures; hotels and side stops move them slightly.",
        ),
        MAP("Golden Triangle with Ranthambore route: Delhi, Agra, Ranthambore National Park, Jaipur and back to Delhi", "New Delhi", "New Delhi", "Agra to:Ranthambore National Park to:Jaipur"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Your driver meets you at the airport or the hotel and the first day stays light. Spend the morning in Old Delhi, where the Red Fort and Jama Masjid sit near the crowded lanes of Chandni Chowk, then move to the wide avenues of the capital for Humayun's Tomb, India Gate and the Qutub Minar."),
        P("Jet lag is the real planning issue on day one. If you landed overnight, ask for a late start and choose two or three sights instead of six. Because the car and driver are yours alone, nothing is lost by moving the schedule."),
        { t: "p", text: "Delhi's weather and traffic change by season, so check the day's conditions with the driver before you choose the route. In winter a morning mist can hide the monuments until about 10 AM, which makes the afternoon the better time for open-air sights, and in summer the order reverses." },
      ],
    },
    {
      h2: D2,
      blocks: [
        P("Leave Delhi after breakfast and take the Yamuna Expressway to Agra, about 230 km and roughly four hours with a break. Check in, rest briefly and visit the Taj Mahal in the soft afternoon light, then see Agra Fort. The tomb is shut on Fridays, so share your dates early and we set the order of the days to suit."),
        P("For the full detail on this leg, see our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page. The evening is free for the Mehtab Bagh viewpoint across the river or a walk through the market near the fort."),
        { t: "p", text: "Aim to reach Agra by lunchtime. That gives you a rest before the Taj, and the sandstone gate and long garden paths feel easier in the cooler late afternoon. If you want to avoid queues, buy tickets online before you arrive and carry the same photo ID that you used when booking." },
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Start early if you can. The road from Agra leaves through Fatehpur Sikri country, passes Bharatpur and runs on to Karauli and Sawai Madhopur, about 260 km and five to six hours including a lunch stop. Fatehpur Sikri adds only a small detour if you want its red sandstone city, and the [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page explains that stop in detail."),
        P("You usually reach the hotel by late afternoon. If your safari booking is for the evening session, the driver will take you straight to the park gate with a short break to freshen up. Otherwise rest, and enjoy the lawns of your lodge."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Safaris run in two sessions, one in the early morning and one in the afternoon. Park authorities assign a zone and a seat on the day, so the exact route differs for each group. The forest is not a zoo: sightings are never guaranteed, and the best guides read alarm calls and pugmarks rather than promise a tiger on demand."),
        P("After the morning drive, many guests visit the fort, which stands on a hill inside the park and holds the Trinetra Ganesh temple, ruined palaces and wide views over the lakes. An afternoon safari is optional if you want a second chance at a sighting, and the driver waits for you each time."),
        UL("Carry government photo ID or your passport for every passenger; the park checks identity at the gate.", "Wear muted greens, browns and greys, and bring a scarf for dust.", "Fix the safari mode early: a jeep-type gypsy holds six, while a larger canter holds about twenty.", "Keep camera lenses and phone chargers in your day bag, not in the boot."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("After breakfast, drive to Jaipur, about 180 km and three and a half to four hours. This is the shortest day of the trip and leaves time for a first look at the Pink City: the walled Old City bazaars, the Hawa Mahal front and a tea stop where the lanes narrow."),
        P("If you want a local lunch, ask the driver to stop at a roadside dhaba on the Dausa side rather than a tourist restaurant, and he will choose a clean place that serves dal baati or simple thali."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Reach Amber Fort when it opens, because tour buses arrive by mid-morning and the courtyards fill. Then see the City Palace, the Jantar Mantar observatory and the Hawa Mahal, and keep the late afternoon for the markets, where block-printed fabric, leather shoes and silver jewellery are the usual buys."),
        P("Because this is the last full sightseeing day, plan your shopping now. A folded rug or a stack of bedspreads is easy to carry in an Ertiga or an Innova Crysta, and our [Golden Triangle 6 days](/golden-triangle-6-days) page describes how guests pace Jaipur when they stay longer."),
        { t: "p", text: "A good rhythm is fort at the opening hour, a long lunch, then the city in the cooler part of the day. Many guests who spent two mornings at a tiger reserve prefer a slower Jaipur afternoon, with a rickshaw ride through the old city and a tea stop, instead of racing between palaces." },
      ],
    },
    {
      h2: D7,
      blocks: [
        P("The drive back to Delhi is about 280 km and takes five to six hours. Leave after breakfast if you fly in the evening, and allow a buffer for traffic near Gurugram. The driver can drop you at any hotel, railway station or airport terminal."),
        P("Airport drops need extra planning when the flight is early. See our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page for how to time the drive."),
      ],
    },
    {
      h2: "Distances and Drive Times on the Ranthambore Loop",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time", "Road"],
          [
            ["Delhi to Agra", "≈230 km", "3.5–4 h", "Yamuna Expressway"],
            ["Agra to Ranthambore", "≈260 km", "5–6 h", "Via Bharatpur and Karauli"],
            ["Ranthambore to Jaipur", "≈180 km", "3.5–4 h", "Via Dausa"],
            ["Jaipur to Delhi", "≈270–290 km", "4.5–6 h", "NH-48"],
          ],
          "Typical times without long stops.",
        ),
        P("The longest day is the move to Ranthambore, not the return to Delhi. Starting before 8 AM keeps you ahead of the heat and gets you to the lodge in good light."),
      ],
    },
    {
      h2: "Ranthambore Safari: How to Plan It",
      blocks: [
        P("Safaris are booked through the forest department's official online system, and good zones for weekends and holidays sell out weeks ahead. We recommend you tell us your dates when you ask for a quote so that we can pencil in the right days. We do not sell safari seats, and you pay the park fees separately."),
        TABLE(
          ["Choice", "Gypsy", "Canter"],
          [
            ["Seats", "About 6", "About 20"],
            ["Feel", "Private, flexible stops", "Shared, fixed route"],
            ["Suits", "Families and photographers", "Larger groups and tight budgets"],
          ],
          "Confirm current seat numbers and rules on the official booking page.",
        ),
        P("The park closes for the monsoon, roughly July to September, and zone timings shift between winter and summer. Check the dates on the day you book, because rules change."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Ranthambore",
      blocks: [
        TABLE(
          ["Months", "Safari", "Cities"],
          [
            ["October to February", "Open; crisp mornings, dress warmly in the open jeep", "Pleasant for sightseeing"],
            ["March to June", "Open; heat rises, animals gather near water", "Hot afternoons, so start early"],
            ["July to September", "Park closed for the monsoon", "Green but humid; the loop turns into a three-city trip"],
          ],
          "Dates of closure are set by the forest department each year.",
        ),
        P("Many travellers pick November to March for comfort. If tiger sightings matter most to you, April to June draws animals to waterholes, though you pay for it with strong heat."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Ranthambore: Private Car Fare Estimates",
      blocks: [
        P("The distance for the full seven-day loop is about 1,150–1,250 km. Multiply it by the per-km rate of the car you choose and you have the base fare, which the table below shows for each car."),
        FARES(1150, 1250, "Kilometres multiplied by the published rate; chauffeur allowance, tolls, parking, state levies and GST are priced in the quote."),
        NOTE("Safari fees, fort tickets, hotels and meals are not part of the car fare. The quote shows what the car, driver and road costs include, and you approve it before anything is booked."),
      ],
    },
    {
      h2: "Which Car Suits a Ranthambore Trip",
      blocks: [
        P("Two couples sharing a sedan can manage a 7-day loop with soft bags, since safari days need only a day pack. A family of four or five with a child tends to prefer an [Ertiga](/golden-triangle-ertiga-taxi), which has more shoulder room for the longer 260 km day. An [Innova Crysta](/golden-triangle-innova-crysta-taxi) is the most comfortable car for the road from Agra to Sawai Madhopur, where the highway has more stretches of two-lane traffic."),
        P("For the sedan option, see the [Golden Triangle sedan taxi](/golden-triangle-sedan-taxi) page, and for large groups ask about a Tempo Traveller at ₹26 per km."),
        { t: "p", text: "Luggage is the other deciding factor. Safari days need only a small day bag, but you carry the main bags for the whole week, so a boot with space for two large suitcases per couple makes the long highway days far more relaxed." },
      ],
    },
    {
      h2: "Stay and Food Tips Around the Park",
      blocks: [
        UL("Book a lodge close to the park gates, not in the town, so that the morning drive is short.", "Ask whether breakfast can be packed for an early safari; many lodges do this for guests.", "In the cities, eat where the driver eats; he knows which restaurants serve fresh vegetarian thali and which keep the kitchen clean.", "Drink bottled water throughout, and carry some into the safari vehicle."),
        P("The driver is not asked to stay at your lodge: he is housed separately and the allowance in the quote covers it."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("Ranthambore is one of ten add-ons we plan around the three cities. If you love forts, the [Jodhpur extension](/golden-triangle-with-jodhpur-cab) and [Jaisalmer extension](/golden-triangle-with-jaisalmer-cab) go deeper into Rajasthan. For a spiritual stop, look at [Pushkar](/golden-triangle-with-pushkar-cab), [Haridwar](/golden-triangle-with-haridwar-cab) and [Rishikesh](/golden-triangle-with-rishikesh-cab). Temples and heritage lovers may prefer [Khajuraho](/golden-triangle-with-khajuraho-cab), and travellers who want a lake city can compare [Udaipur](/golden-triangle-with-udaipur-cab)."),
        P("To start from the basics, the [Golden Triangle taxi service](/golden-triangle-taxi) page explains the standard circuit and the private-car terms."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Ranthambore",
      blocks: [
        OL(
          "Tell us your arrival date, the number of travellers and bags, and whether you want a gypsy or canter safari, by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555.",
          "We reply with a written rupee quote that names the car, the estimated kilometres and each extra charge.",
          "Confirm the plan and pay the advance mentioned in the quote.",
          "Book the safari seats on the official portal for the date we agree, and send us the confirmation.",
        ),
        P("Cancellation terms are in our [Terms & Conditions](/terms-conditions), and the [private car with driver](/golden-triangle-private-car-with-driver) page explains what the driver does each day."),
      ],
    },
  ],
  faqs: [
    FAQ("How many days do you need for the Golden Triangle with Ranthambore?", "Seven days is the comfortable minimum: one in Delhi, one for Agra, a travel day, a full safari day, a move to Jaipur, one Jaipur day and the drive back."),
    FAQ("How far is Ranthambore from Agra by road?", "About 260 km, which takes five to six hours by car via Bharatpur and Karauli."),
    FAQ("How far is Ranthambore from Jaipur?", "About 180 km, roughly three and a half to four hours by road."),
    FAQ("Can I see a tiger on the safari?", "Tigers are wild, so sightings cannot be promised. Booking two safaris on different days improves your chances."),
    FAQ("Is the park open all year?", "No. It closes in the monsoon months, roughly July to September. Check the current dates when you book."),
    FAQ("Do you book the safari for us?", "No, safari seats are booked on the forest department's official portal. We time the trip around your confirmed dates."),
    FAQ("Which is better for Ranthambore, a sedan or an Ertiga?", `A sedan, about ${sedanRange(1150, 1250)}, suits two or three people. An Ertiga, about ${ertigaRange(1150, 1250)}, is better for families.`),
    FAQ("What is the fare in an Innova Crysta for this loop?", `For the kilometres alone, An Innova Crysta is around ${crystaRange(1150, 1250)}. The quote adds allowance, tolls, parking and GST.`),
    FAQ("Can I do Ranthambore as a day trip from Jaipur?", "It is possible but tiring: roughly seven hours of driving plus the safari. Staying one or two nights is far better."),
    FAQ("Can children join the safari?", "Rules on minimum age and seating are set by the park. Confirm them on the official booking page for your date."),
    FAQ("Can we reverse the route and visit Jaipur first?", "Yes. Delhi, Jaipur, Ranthambore, Agra and Delhi works equally well, and the fare stays about the same."),
    FAQ("Does the driver stay with us throughout?", "Yes. The same driver and car stay with you from the first pickup to the last drop."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "agra-to-jaipur-taxi", "golden-triangle-ertiga-taxi", "golden-triangle-with-pushkar-cab", "golden-triangle-with-udaipur-cab", "golden-triangle-with-jodhpur-cab", EXISTING.delhiJaipur.slug],
  conclusion: "A Golden Triangle with Ranthambore trip adds a forest to the forts: seven days, one car and driver, about 1,150–1,250 km and two nights beside the park. Send your dates and passenger count and we reply with a written quote that names every charge.",
}
