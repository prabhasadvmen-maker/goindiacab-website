import type { GTPage } from "../types"
import { EXISTING, WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "./helpers"

const D1 = "Day 1: Delhi Arrival and Old Delhi"
const D2 = "Day 2: Delhi to Agra"
const D3 = "Day 3: Agra to Jaipur by Way of Fatehpur Sikri"
const D4 = "Day 4: Jaipur Sightseeing and the Return to Delhi"
const D5 = "Day 5: Delhi to Amritsar"
const D6 = "Day 6: Golden Temple, Jallianwala Bagh and Wagah"
const D7 = "Day 7: Amritsar to Delhi"

export const amritsar: GTPage = {
  slug: "golden-triangle-with-amritsar-cab",
  group: "extension",
  keyword: "7 day golden triangle tour with amritsar",
  secondary: ["private golden triangle tour with amritsar from delhi","golden triangle with amritsar by car with driver","golden triangle and amritsar 7 days itinerary","delhi agra jaipur amritsar tour package","golden temple and wagah border tour","golden triangle with punjab"],
  label: "Golden Triangle with Amritsar Cab Service",
  metaTitle: "7-Day Private Golden Triangle Tour with Amritsar by Car",
  metaDescription:
    "7-day Golden Triangle tour with Amritsar by private car with driver: Delhi, Agra, Jaipur, Golden Temple and Wagah border. Itinerary, map and fare estimates.",
  h1: "7-Day Golden Triangle Tour with Amritsar: Private Car and Driver to the Golden Temple",
  intro: [
    "The Golden Temple is one of the most welcoming sacred places in India, and a visit to Amritsar adds the north-west to a trip that usually stays east and south of Delhi. The **7-day Golden Triangle tour with Amritsar** is a seven-day plan: the classic loop first, then a drive north through Haryana and Punjab to the Sikh holy city.",
    "The route covers about 1,850–2,000 km, and the Amritsar leg alone is about 450 km each way. This page gives the day-by-day plan, the Golden Temple etiquette that surprises first-time visitors, how Wagah border ceremony timing works, a fare table for each car and the answers to what people ask before they book.",
  ],
  image: hero("bangla-sahib-gurdwara-delhi-guests", "Couple standing outside the white marble and gold-domed Gurdwara Bangla Sahib in Delhi, a first taste of Sikh heritage before Amritsar", "50% 50%"),
  photos: [
    photo(D1, "jama-masjid-delhi-lit-up-at-dusk", "Jama Masjid in Old Delhi lit with strings of lights at dusk", "Jama Masjid in Old Delhi at dusk, beside the Red Fort"),
    photo(D2, "taj-mahal-agra-group-with-folded-hands", "Group of travellers greeting the camera with folded hands in front of the Taj Mahal in Agra", "A namaste in front of the Taj Mahal on the Agra day"),
    photo(D4, "jal-mahal-jaipur-man-sagar-lake", "Jal Mahal palace standing in Man Sagar Lake with hills behind in Jaipur", "Jal Mahal on Man Sagar Lake, on the road to Amber Fort"),
    photo(D6, "gurdwara-community-kitchen-langar-guests", "Guests visiting a large gurdwara community kitchen where free langar meals are cooked for visitors", "A gurdwara community kitchen, where langar is cooked for thousands each day"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Delhi – Amritsar – Delhi"],
    ["Duration", "7 days, 6 nights"],
    ["Total distance", "≈1,850–2,000 km"],
    ["Longest drive", "≈450 km (Delhi ↔ Amritsar)"],
  ],
  form: { trip: "Golden Triangle with Amritsar (Delhi – Agra – Jaipur – Delhi – Amritsar – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Jaipur", "Delhi", "Amritsar", "Wagah Border", "Delhi"],
  sections: [
    {
      h2: "Why Add Amritsar to the Golden Triangle",
      blocks: [
        P("The Golden Triangle is a story of emperors and maharajas. Amritsar is a story of devotion and community. The Golden Temple, called Harmandir Sahib, floats in a sacred pool and welcomes everyone, and its free kitchen serves tens of thousands of meals every day. Visitors of every faith leave with the same word: peace."),
        P("The city also offers history, from the Jallianwala Bagh memorial to the Partition Museum, and a border ceremony that many travellers remember for years. It is one of the best food cities in India, so the evening meal is part of the reason to go."),
        P("The honest trade-off is distance. Amritsar is about 450 km from Delhi, so this extension adds two long driving days. If you prefer a shorter spiritual stop, compare [Haridwar](/golden-triangle-with-haridwar-cab) and [Rishikesh](/golden-triangle-with-rishikesh-cab). If you want to stay with the cities alone, the [Golden Triangle 4 days](/golden-triangle-4-days) plan is the classic version."),
      ],
    },
    {
      h2: "7-Day Golden Triangle Tour with Amritsar: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Delhi arrival, Old Delhi", "Local", "Delhi"],
            ["2", "Delhi to Agra, Taj Mahal and fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, Agra to Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort, then Jaipur to Delhi", "≈280 km", "Delhi"],
            ["5", "Delhi to Amritsar, evening at the Golden Temple", "≈450 km", "Amritsar"],
            ["6", "Jallianwala Bagh, Partition Museum, Wagah ceremony", "Local, ≈60 km round trip to the border", "Amritsar"],
            ["7", "Amritsar to Delhi, or a train or flight", "≈450 km", "Home or onward"],
          ],
          "Approximate road distances; the Amritsar road is a fast highway.",
        ),
        MAP("Golden Triangle with Amritsar route: Delhi, Agra, Jaipur, Delhi, Amritsar and back to Delhi", "New Delhi", "New Delhi", "Agra to:Jaipur to:New Delhi to:Amritsar"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("After the airport pickup, the best first sight is Old Delhi, where the Red Fort rises beside the Jama Masjid and Chandni Chowk fills with food stalls and spice shops. An early dinner is wise, because the drive to Agra starts next morning."),
        { t: "p", text: "Old Delhi is at its best in the morning, when the lanes are cool and the shops are just opening. Walk from the Jama Masjid through the spice market and ask the driver to wait on the main road, since the lanes are too narrow for cars. If you are hungry, try a plate of parathas in the famous lane near Chandni Chowk. Return to the hotel by early afternoon to rest before dinner, because the next days involve long drives." },
      ],
    },
    {
      h2: D2,
      blocks: [
        P("The expressway to Agra takes about four hours. Visit the Taj Mahal in the afternoon, and Agra Fort afterwards. Agra's main monument rests on Fridays, so we choose the order of stops after you tell us your dates. For the road and tickets, read our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page."),
        { t: "p", text: "The Yamuna Expressway is fast and smooth, with a few rest areas, so you can reach Agra by late morning. Many guests prefer to visit the fort first and the Taj Mahal in the late afternoon. If you want a calmer evening, take a short walk in the Mehtab Bagh garden at sunset to see the Taj across the river. Dinner in the old market area offers good Mughlai food." },
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Stop at Fatehpur Sikri and then drive to Jaipur, about 240 km. In the evening, walk through the old city bazaars and look at the Hawa Mahal facade. Our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page explains the road."),
        { t: "p", text: "Fatehpur Sikri is best seen in the morning light, when the red sandstone glows. Spend about two hours with a guide, who can explain how the capital worked and why it was abandoned. Then drive on to Jaipur, stopping for lunch at a roadside restaurant with clean toilets. Arrive in Jaipur by late afternoon and take an evening walk near the Hawa Mahal before an early dinner." },
        { t: "p", text: "Keep small notes handy for guides and parking fees, since cards are not accepted everywhere on this road." },
      ],
    },
    {
      h2: D4,
      blocks: [
        P("See Amber Fort at opening time, then leave for Delhi by late morning, a drive of about 280 km. You reach the capital by late afternoon. If you need a day to rest before the 450 km north, this is the night to relax."),
        P("For the return road in detail, see our [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) page."),
        { t: "p", text: "Amber Fort's morning light and relative quiet make it the best first stop, and a short elephant-free jeep ride is available from the base if you prefer not to walk. After you finish, have lunch in Jaipur and begin the drive to Delhi by about 12:30 PM. The road is mostly a national highway with a few toll plazas, and the driver will pace the day so that you arrive before the evening rush. If the Delhi traffic is heavy, he will tell you in advance." },
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Leave Delhi by 7 AM. The route follows the grand highway north through Panipat, Karnal, Ambala and Ludhiana, and on to Amritsar, about 450 km and eight hours with breaks. Stop at a clean highway dhaba for parathas and lassi, the classic Punjab meal."),
        P("In the evening, visit the Golden Temple. It stays open all day, and the evening light on the gold dome and the pool is worth the walk. The driver waits at the parking area, and you walk or take a cart through the heritage lanes."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Begin early at the Golden Temple, when the pool is calm and the singing begins. Then visit Jallianwala Bagh, a walled garden that commemorates the 1919 massacre, and the Partition Museum nearby, which tells the story of 1947 through letters and objects."),
        P("In the afternoon, drive to the Attari-Wagah border, about 28–30 km from the city, for the Beating Retreat ceremony, a daily display of drill, marching and flag lowering by the two border forces. Arrive early to find a seat, because it fills quickly."),
        UL("Cover your head at the Golden Temple; scarves are available at the entrance.", "Remove shoes and wash your feet before entering.", "Keep your bags light for Wagah, where security checks are strict.", "Check current timings for the ceremony and entry rules before you go."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Drive back to Delhi, about 450 km. Start by 7:30 AM and break for lunch in Karnal or Panipat. You reach Delhi by late afternoon, and the car takes you to the airport or hotel. If you prefer, a fast train or flight from Amritsar saves a day, and we plan the car around the drop."),
        P("To time an airport drop, see our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page."),
      ],
    },
    {
      h2: "Distances and Drive Times to Amritsar",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3.5–4 h"], ["Agra to Jaipur", "≈240 km", "4.5–5 h"], ["Jaipur to Delhi", "≈270–290 km", "4.5–6 h"], ["Delhi to Amritsar", "≈450 km", "8 h"], ["Amritsar to Delhi", "≈450 km", "8 h"]],
          "Typical times without long stops.",
        ),
        P("The published Delhi to Amritsar distance on our [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service) page is about 450 km."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Amritsar: Private Car Fare Estimates",
      blocks: [
        P("The full seven days cover about 1,850–2,000 km. Below, that range is priced for each car at its published rate."),
        FARES(1850, 2000, "Fare from kilometres and rate only. Night allowance, tolls, parking, state levies and GST show up when we send the quote."),
        NOTE("Entry to the Golden Temple is free, and the border ceremony has no ticket. Hotels, meals and museum fees are not part of the car fare."),
      ],
    },
    {
      h2: "Choosing a Car for the Punjab Highway",
      blocks: [
        P("The Delhi to Amritsar highway is smooth and fast. A [sedan](/golden-triangle-sedan-taxi), about " + sedanRange(1850, 2000) + ", works for a couple. An [Ertiga](/golden-triangle-ertiga-taxi), about " + ertigaRange(1850, 2000) + ", suits a family, and an [Innova Crysta](/golden-triangle-innova-crysta-taxi), about " + crystaRange(1850, 2000) + ", gives elders the most comfort on the two 450 km days."),
      ],
    },
    {
      h2: "Golden Temple Etiquette in Brief",
      blocks: [
        UL("Cover your head with a scarf or bandana; men and women both do this.", "Take off your shoes and socks and leave them at the free shoe counter.", "Do not carry tobacco, alcohol or meat inside the complex.", "Join the langar, the free community meal, if you wish; sit in the row, eat what you are served and place your plate where volunteers show you."),
        P("Photography is allowed in the outer areas but not inside the sanctum. Check signs and ask a volunteer if you are not sure."),
      ],
    },
    {
      h2: "What to Eat in Amritsar",
      blocks: [
        P("Amritsar eats well. The Amritsari kulcha, a stuffed bread served with chole, is the city's signature, and a glass of lassi served in a tall steel tumbler comes with it. Fish fried in a spiced batter is another local favourite, and sweet lovers can try jalebi and kheer."),
        UL("Breakfast on a kulcha with chole in the old city; arrive before 10 AM.", "Try lassi after your temple visit; it is thick and often topped with cream.", "Have an early dinner after the Golden Temple; the lanes close by 10 PM.", "Choose stalls that are busy and cook in front of you."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Amritsar",
      blocks: [
        TABLE(
          ["Season", "Months", "Amritsar", "The cities"],
          [["Cool", "October to March", "Pleasant, but foggy mornings in December and January", "Comfortable"], ["Hot", "April to June", "Very hot afternoons", "Hot; start early"], ["Monsoon", "July to September", "Humid, with occasional heavy showers", "Humid"]],
          "General patterns; check the forecast before you travel.",
        ),
        P("November has the Guru Nanak Jayanti festival, when the temple is lit and visitors are many. Book the car and hotels early if you travel then."),
      ],
    },
    {
      h2: "Other Sights in Amritsar Worth Your Time",
      blocks: [
        P("Beyond the Golden Temple and the memorial, Amritsar has several places that fit into a free afternoon. The old walled city has narrow lanes with sweet shops and bangle stalls, and a heritage walk is the best way to see it. Gobindgarh Fort, a restored fort, offers short shows and a museum, and the Durgiana Temple, with its silver doors, echoes the style of the Golden Temple."),
        TABLE(
          ["Place", "What it offers", "Time to allow"],
          [["Jallianwala Bagh", "A memorial garden with a preserved wall and a gallery", "45 minutes"], ["Partition Museum", "Personal stories, letters and objects from 1947", "1.5–2 hours"], ["Gobindgarh Fort", "Restored fort with shows and craft stalls", "1.5 hours"], ["Durgiana Temple", "A Hindu temple with a pool and silver doors", "45 minutes"]],
          "Opening times change; check them on the day.",
        ),
        P("If you have time for only one museum, choose the Partition Museum. It explains why the border ceremony exists."),
      ],
    },
    {
      h2: "Practical Tips for the 450 km Highway",
      blocks: [
        UL("Leave Delhi before 7 AM to beat the traffic near the outer ring road.", "Take a break in Karnal or Ambala for lunch, where large highway restaurants serve fresh food.", "Carry a light jacket in winter, because Punjab mornings are cold.", "Keep your passport and ID in your day bag; you need them at Wagah and at hotels."),
        P("The highway is fast, but fog between December and January can slow it. If you travel then, tell us and we plan the day with extra time."),
      ],
    },
    {
      h2: "Combining Amritsar with Other Punjab Stops",
      blocks: [
        P("The drive north passes Kurukshetra and Ambala, and with a spare half day you can add Chandigarh and its Rock Garden, or visit Anandpur Sahib. If you want to continue to the hills, our [Chandigarh to Shimla cab](/chandigarh-to-shimla-cab-service) and [Chandigarh to Manali cab](/chandigarh-to-manali-cab-service) pages describe the roads that begin there."),
        P("These add-ons change the kilometres, and the written quote shows the difference before you decide."),
      ],
    },
    {
      h2: "A Note on Pacing the Seven Days",
      blocks: [
        P("The week has two kinds of days: the sightseeing days in the cities and the highway days to and from Amritsar. Protect the day in between. On day six you have the temple, a memorial, a museum and a ceremony, so plan a long lunch and a short rest at the hotel before the border."),
        P("Families with children usually prefer to take the Wagah ceremony as the last event, with an early dinner after. Elders can skip the border and spend the afternoon at the Partition Museum instead, then see the Golden Temple lit up after dinner."),
      ],
    },
    {
      h2: "More Ways to Extend the Golden Triangle",
      blocks: [
        P("From Chandigarh, travellers can also visit Amritsar via our [Chandigarh to Amritsar cab](/chandigarh-to-amritsar-cab-service) page, and local sightseeing is covered on the [cab service in Amritsar](/cab-service-in-amritsar) page. For other add-ons, see [Pushkar](/golden-triangle-with-pushkar-cab), [Udaipur](/golden-triangle-with-udaipur-cab) and [Varanasi](/golden-triangle-with-varanasi-cab). The [Golden Triangle taxi](/golden-triangle-taxi) page covers the basic circuit."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Amritsar",
      blocks: [
        OL(
          "Send your dates, group size and whether you prefer to drive, fly or take a train back from Amritsar, by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555.",
          "Our written rupee quote names the car, the distance and each charge, so nothing is hidden.",
          "Confirm and send the advance it requests.",
          "The driver's name and car details are shared with you ahead of the trip.",
        ),
        P("Read the [private car with driver](/golden-triangle-private-car-with-driver) page for what to expect from your chauffeur, and the [Terms & Conditions](/terms-conditions) for the cancellation policy."),
      ],
    },
  ],
  faqs: [
    FAQ("What length of trip suits Amritsar with the Golden Triangle?", "Seven days works: four for the triangle, a travel day, a full day in Amritsar and the return."),
    FAQ("How far is Amritsar from Delhi?", "About 450 km, roughly eight hours by road."),
    FAQ("Can I fly or take a train from Amritsar instead of driving back?", "Yes. Many guests fly or take a fast train from Amritsar. Tell us when you request the quote."),
    FAQ("Is the Golden Temple free to enter?", "Yes. Entry is free, and the community meal is free too. Dress modestly and cover your head."),
    FAQ("What time is the Wagah border ceremony?", "It takes place in the late afternoon, and timings change with the season. Check the current schedule and arrive early."),
    FAQ("How far is the Wagah border from Amritsar?", "About 28–30 km, a drive of 45 minutes to an hour."),
    FAQ("What does the trip cost in a sedan?", `Distance fare in A sedan is about ${sedanRange(1850, 2000)}. Driver allowance, tolls, parking and GST come on top.`),
    FAQ("What does it cost in an Innova Crysta?", `An Innova Crysta costs roughly ${crystaRange(1850, 2000)} for the distance, with allowance, tolls, parking and GST quoted separately.`),
    FAQ("What is the best time to visit Amritsar?", "October to March. Winters are pleasant, though mornings can be foggy."),
    FAQ("Can we visit Amritsar first and then the Golden Triangle?", "Yes. Tell us your arrival point and we plan the loop in either order."),
    FAQ("Is the Golden Temple open at night?", "Yes. It stays open through the night, and the lit dome is beautiful after dark."),
    FAQ("Does the driver stay with us throughout?", "Yes, the driver you meet on day one is the one who drops you off."),
  ],
  related: ["golden-triangle-4-days", "golden-triangle-5-days", "jaipur-to-delhi-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-with-haridwar-cab", "golden-triangle-with-rishikesh-cab", "golden-triangle-with-pushkar-cab", EXISTING.delhiAgra.slug],
  conclusion: "Amritsar brings the Golden Temple to the Golden Triangle: seven days, one car and driver, about 1,850–2,000 km and an evening in the most welcoming shrine in India. Share your travel dates and group size to receive a written quote.",
}
