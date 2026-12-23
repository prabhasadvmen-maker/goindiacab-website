import type { GTPage } from "../types"
import { EXISTING, WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "./helpers"

const D1 = "Day 1: Delhi Sightseeing"
const D2 = "Day 2: Delhi to Agra and the Taj Mahal"
const D3 = "Day 3: Agra to Jaipur and the Pink City"
const D4 = "Day 4: Jaipur to Delhi and the Journey East"
const D5 = "Day 5: Arrive in Varanasi and the Evening Aarti"
const D6 = "Day 6: Sunrise on the Ganga and the Old City"
const D7 = "Day 7: Sarnath and Departure"

export const varanasi: GTPage = {
  slug: "golden-triangle-with-varanasi-cab",
  group: "extension",
  keyword: "7 day golden triangle tour with varanasi",
  secondary: ["private golden triangle tour with varanasi from delhi","golden triangle with varanasi by car with driver","golden triangle and varanasi 7 days itinerary","delhi agra jaipur varanasi tour package","varanasi ganga aarti and sarnath tour","golden triangle with spiritual india"],
  label: "Golden Triangle with Varanasi Cab Service",
  metaTitle: "7-Day Private Golden Triangle Tour with Varanasi by Car",
  metaDescription:
    "7-day Golden Triangle tour with Varanasi: drive Delhi, Agra and Jaipur by private car, then Ganga aarti and Sarnath. Itinerary, two route maps and fares.",
  h1: "7-Day Golden Triangle Tour with Varanasi: Private Car with Driver and the Ganga at Dawn",
  intro: [
    "Varanasi is the oldest living city in India, a place where pilgrims bathe at dawn, funeral fires burn beside the river and temple bells ring until midnight. The **7-day Golden Triangle tour with Varanasi** pairs that river city with Delhi, Agra and Jaipur in a seven-day plan: four days by car on the classic loop, then three days beside the Ganga.",
    "Varanasi is far from the other three, about 820 km from Delhi, so how you travel between them shapes the trip. This page shows the standard plan with a flight or train for the long leg, a second map for travellers who prefer to drive the whole way via Lucknow, the day-by-day schedule, the fares and the cultural advice that makes the ghats a gentler experience.",
  ],
  image: hero("varanasi-ghats-at-sunset-from-the-ganga", "Stone ghats and temple spires of Varanasi glowing at sunset beside the Ganga", "50% 50%"),
  photos: [
    photo(D2, "taj-mahal-agra-couple-seated-in-the-gardens", "Two travellers seated on a bench in the Taj Mahal gardens in Agra on the way to Varanasi", "The Taj Mahal gardens on the Agra day"),
    photo(D3, "hawa-mahal-jaipur-crowd-below-the-facade", "Visitors gathered below the pink Hawa Mahal facade in Jaipur", "The Hawa Mahal in Jaipur, a walk for the late afternoon"),
    photo(D5, "ganga-aarti-priests-with-brass-lamps", "Priests lifting tiered brass lamps during the evening Ganga aarti beside the river", "The evening aarti on the Ganga, the first night's sight in Varanasi"),
    photo(D6, "varanasi-guests-on-a-boat-on-the-ganga", "Group of travellers sitting in a wooden boat on the Ganga in front of the Varanasi ghats", "A sunrise boat ride past the ghats of Varanasi"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Delhi, then Varanasi"],
    ["Duration", "7 days, 6 nights"],
    ["Car distance", "≈820–900 km (Golden Triangle loop)"],
    ["Varanasi leg", "Flight, train or by road"],
  ],
  form: { trip: "Golden Triangle with Varanasi (Delhi – Agra – Jaipur – Delhi, then Varanasi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Jaipur", "Delhi", "Varanasi", "Sarnath"],
  sections: [
    {
      h2: "Why Add Varanasi to the Golden Triangle",
      blocks: [
        P("The three cities show you the power of India's emperors and rajas. Varanasi shows you faith. Stand on the ghats at dawn and you see people bathing, praying, doing yoga, washing clothes and cremating their dead, all at once and without apology. Many travellers call it the most intense day of their trip, and not always the easiest."),
        P("It is also remarkably practical to combine. Because Delhi is linked to Varanasi by regular air and rail services, the long leg becomes a short hop, and a local car waits for you at the other end. If you would rather see the countryside, the Agra–Lucknow Expressway makes it possible to drive from Agra to Varanasi in two comfortable days."),
        P("If you only have time for the three cities, our [Golden Triangle 4 days](/golden-triangle-4-days) plan is a good place to start. If you prefer a shorter spiritual stop, compare [Haridwar](/golden-triangle-with-haridwar-cab) and [Rishikesh](/golden-triangle-with-rishikesh-cab)."),
      ],
    },
    {
      h2: "7-Day Golden Triangle Tour with Varanasi: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "How", "Night"],
          [
            ["1", "Delhi sightseeing", "Local car", "Delhi"],
            ["2", "Agra by expressway: Taj Mahal and Agra Fort", "≈230 km by car", "Agra"],
            ["3", "Fatehpur Sikri, Agra to Jaipur, evening in the Pink City", "≈240 km by car", "Jaipur"],
            ["4", "Amber Fort, then Jaipur to Delhi; evening flight or train to Varanasi", "≈280 km by car", "Delhi or Varanasi"],
            ["5", "Arrive in Varanasi, evening Ganga aarti", "Car in Varanasi", "Varanasi"],
            ["6", "Sunrise boat ride, old city, Kashi Vishwanath", "Local", "Varanasi"],
            ["7", "Sarnath, then airport or station", "≈10 km each way", "Home or onward"],
          ],
          "The car covers the Golden Triangle by road; Varanasi days use a local car and driver from the city.",
        ),
        MAP("Golden Triangle by car: Delhi, Agra, Jaipur and back to Delhi", "New Delhi", "New Delhi", "Agra to:Jaipur"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("The driver meets you at the airport or hotel and you spend the afternoon among Delhi's great Mughal monuments. Humayun's Tomb, India Gate and the Qutub Minar are good first-day sights. If you land late, choose the gentler option, Lodhi Garden, and save the rest for the final days."),
        { t: "p", text: "Choose your pace by how you arrived. If you landed in the morning, start with Humayun's Tomb, a quiet Mughal garden tomb that predates the Taj by decades, and then drive past India Gate and Rashtrapati Bhavan. If you landed late at night, rest until noon and see just one or two places. Delhi's traffic is heavy in the evening, so plan to be at the hotel before 6 PM, and keep the evening free for dinner and sleep." },
      ],
    },
    {
      h2: D2,
      blocks: [
        P("The Yamuna Expressway takes you to Agra in about four hours. After lunch, visit the Taj Mahal and the fort. One rule shapes the order: the Taj Mahal is closed on Fridays, and we schedule Agra to avoid that day. For more detail see our [Delhi to Agra cab](" + EXISTING.delhiAgra.href + ") page."),
        { t: "p", text: "A good start is after an early breakfast so that you reach Agra before lunch. The driver will take the Yamuna Expressway and stop once for tea. In Agra, check in, rest, and head for the Taj Mahal at about 4 PM, when the light softens and the queues shorten. You will need a photo ID, and the Taj is closed on Fridays, so tell us before booking. Agra Fort can fill the next morning if you prefer a slower day." },
      ],
    },
    {
      h2: D3,
      blocks: [
        P("After breakfast, stop at Fatehpur Sikri and then drive to Jaipur, about 240 km. In the late afternoon, walk to the old city for the Hawa Mahal facade and the bazaars. The [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page gives the road details."),
        { t: "p", text: "Spend the morning at Fatehpur Sikri, which is about 40 km along the road to Jaipur. A guide at the gate is worth hiring for the mosque and the palace buildings. After lunch, drive on to Jaipur through Bharatpur and Dausa. If you reach the city before sunset, walk past the Hawa Mahal, whose pink sandstone looks best in the evening light, and eat a Rajasthani meal such as dal baati for dinner." },
        { t: "p", text: "If you prefer a lighter evening, a cup of masala chai at a rooftop cafe near the palace walls is a pleasant way to end the day." },
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Reach Amber Fort when it opens, then drive to Delhi, about 280 km, arriving by late afternoon. You then have two choices: take an evening flight or train from Delhi to Varanasi, or stay in Delhi and fly the next morning. Flights between the two cities take about an hour and a half, and timetables change, so check the current schedule."),
        P("The car drops you at the airport or station. If you would rather not backtrack, see the by-road option in the next section."),
      ],
    },
    {
      h2: "Delhi to Varanasi: Flight, Train or Drive",
      blocks: [
        TABLE(
          ["Option", "Distance or time", "Best for"],
          [["Flight", "About 1.5 hours", "Most travellers; saves a full day"], ["Overnight or day train", "About 9–12 hours, depending on the train", "Travellers who like rail journeys"], ["Car via the expressways", "≈820 km, about 14 hours; two days with an overnight halt", "Those who want to see the countryside"]],
          "Check current flight and train timetables before you book.",
        ),
        P("The published Delhi to Varanasi road distance is about 820 km, as our [Delhi to Varanasi cab](/delhi-to-varanasi-cab-service) page shows. The fastest road route runs from Agra on the Agra–Lucknow Expressway to Lucknow and then eastwards."),
        MAP("Agra to Varanasi by road via Lucknow", "Agra", "Varanasi", "Lucknow"),
        P("From Agra, Lucknow is about 335 km and Lucknow to Varanasi about 300 km, so a night in Lucknow splits the drive well. That version replaces the Jaipur days, so tell us your dates and we plan a custom loop."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("A local driver meets you at the airport or station and takes you to the old city. The lanes near the river are too narrow for cars, so you walk the last stretch or take a short rickshaw ride. As the light fades, head to Dashashwamedh Ghat, where priests swing tall brass lamps in unison to the sound of bells, conch shells and chanting. The ritual repeats nightly and draws large crowds."),
        UL("Arrive early for the aarti to find a spot on the steps or in a boat.", "Keep bags close in the crowd and avoid carrying valuables.", "Ask your hotel for a trusted boatman rather than agreeing prices on the steps."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Take a boat at sunrise, when the river is quiet and the light turns the ghats gold. Your boatman rows past the bathing ghats, the burning ghats at a respectful distance, and the palaces built by old kings. Be discreet at the burning ghats: photography is not allowed there."),
        P("After breakfast, walk through the lanes to Kashi Vishwanath, the riverside shrine to Shiva that pilgrims regard as among the holiest in India. Security checks are thorough, the rules about phones and bags are strict and the queue can be long, so read the latest guidance before you go and carry very little. The afternoon is for the lanes, silk shops and sweet stalls."),
        { t: "p", text: "Two details help the boat ride go well. Ask your hotel to book a rowing boat rather than a motorised one for a quieter hour, and carry a light jacket, because the river air is cool at dawn. Photograph the ghats and the sky, not people bathing." },
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Sarnath lies roughly 10 km north of the river, in a green park that marks the spot of the Buddha's first teaching. Plan a calm morning among the Dhamek Stupa, the brick remains of old monasteries and a compact museum of carved stone. Afterwards, the car drives you to the airport or station for your onward journey."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Varanasi: Private Car Fare Estimates",
      blocks: [
        P("The car-by-road part of the plan, the Golden Triangle loop, covers about 820–900 km. Varanasi is arranged separately with a local car and driver, quoted for the sightseeing days and the airport transfers."),
        FARES(820, 900, "Estimates reflect kilometres at the published rate; everything else, from allowance to GST, is itemised in the written quote."),
        NOTE("Flights and train tickets, hotels, boat rides and meals are not part of the car fare. Varanasi local sightseeing is quoted on its own line in the written quote."),
      ],
    },
    {
      h2: "Choosing a Car for the Triangle and for Varanasi",
      blocks: [
        P("On the Triangle loop, a [sedan](/golden-triangle-sedan-taxi) costs about " + sedanRange(820, 900) + " for the distance, an [Ertiga](/golden-triangle-ertiga-taxi) about " + ertigaRange(820, 900) + " and an [Innova Crysta](/golden-triangle-innova-crysta-taxi) about " + crystaRange(820, 900) + ". In Varanasi the lanes are narrow, so a smaller car is often the more practical option for the city."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Varanasi",
      blocks: [
        TABLE(
          ["Season", "Months", "Varanasi", "The cities"],
          [["Cool", "October to March", "Pleasant; dense morning mist is common in winter", "Comfortable for sightseeing"], ["Hot", "April to June", "Very hot, up to the mid-forties", "Hot afternoons"], ["Monsoon", "July to September", "The Ganga rises, and some ghats are submerged", "Humid, with showers"]],
          "General patterns only.",
        ),
        P("Dev Deepawali, a festival of lights on the ghats in the month of Kartik, around November, is spectacular but crowded. Book early if you want to see it."),
      ],
    },
    {
      h2: "The Main Ghats and What Each One Offers",
      blocks: [
        P("Varanasi has more than eighty ghats along the western bank of the Ganga. A boat ride at sunrise passes most of them, but it helps to know the few that matter most."),
        TABLE(
          ["Ghat", "Known for", "Best time"],
          [["Dashashwamedh", "The nightly Ganga aarti and the busiest steps", "Dusk"], ["Assi", "The last ghat upstream, busy with students, yoga classes and an early ceremony", "Sunrise"], ["Manikarnika", "A cremation ghat; observe from a respectful distance on the water", "Any time, without photography"], ["Panchganga", "Five rivers legend and a tall temple tower", "Morning"]],
          "Names and rituals vary by guide; ask your boatman to explain each one.",
        ),
        P("If you have only one evening, choose Dashashwamedh for the aarti. If you have two, add Assi Ghat for its quieter morning ceremony."),
      ],
    },
    {
      h2: "What to Eat in Varanasi",
      blocks: [
        P("Meals in the old city are meat-free and lean heavily on sweets. A typical day might start with hot kachori and potato curry, move to spicy tamatar chaat at tea time, and end with a cup of thandai, the chilled milk drink flavoured with nuts and spices. From November to February, street vendors also sell malaiyo, a light milk-foam sweet that disappears by mid-morning. For a cooling drink, ask for lassi in a clay cup."),
        UL("Choose busy stalls where the food is fresh and prepared in front of you.", "Avoid raw salads and ice if your stomach is sensitive.", "Carry a small bottle of hand sanitiser for the ghats.", "Cash is useful in the lanes, so carry small notes."),
      ],
    },
    {
      h2: "Sarnath and a Quieter Side of the City",
      blocks: [
        P("Not everything in Varanasi is crowded. The Banaras Hindu University campus has a calm, tree-lined setting and a museum of Indian art. Ramnagar Fort, across the river, holds a collection of vintage carriages and royal weapons. A short afternoon visit to either gives you a break from the lanes."),
        P("Sarnath is the most peaceful stop of all. Allow three hours for the stupa, the monastery ruins and the museum, and a quiet walk through the park."),
      ],
    },
    {
      h2: "Respectful Travel on the Ghats",
      blocks: [
        UL("Dress modestly, with shoulders and knees covered.", "Do not photograph cremations, and ask before photographing people bathing.", "Be wary of anyone who offers to be a guide or priest on the steps; agree a clear price first or politely decline.", "Eat at busy, clean places and drink only bottled water."),
        P("Varanasi can be overwhelming at first. Build in a quiet hour in the afternoon and trust your pace."),
      ],
    },
    {
      h2: "More Ways to Extend the Golden Triangle",
      blocks: [
        P("If Varanasi is more than you need, the [Haridwar extension](/golden-triangle-with-haridwar-cab) is a shorter Ganga stop, and [Khajuraho](/golden-triangle-with-khajuraho-cab) adds temples and sculpture on a central Indian route. Rajasthan lovers should compare [Pushkar](/golden-triangle-with-pushkar-cab) and [Ranthambore](/golden-triangle-with-ranthambore-cab). The [Golden Triangle taxi](/golden-triangle-taxi) page covers the standard options."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Varanasi",
      blocks: [
        OL(
          "Tell us your dates, group size and whether you will fly, take a train or drive to Varanasi, by form, [WhatsApp](" + WA + ") or phone on +91-9792-000-555.",
          "We prepare two quotes in rupees: the car for the Golden Triangle loop and a local car for Varanasi.",
          "Agree to both and pay the advance each one states.",
          "You receive the driver's details before each leg of the journey.",
        ),
        P("See our [Delhi cab service](/cab-service-in-delhi) page for Delhi transfers, and the [Terms & Conditions](/terms-conditions) for cancellations."),
      ],
    },
  ],
  faqs: [
    FAQ("How much time does the Varanasi extension need?", "Seven days is a comfortable plan if you fly or take the train to Varanasi: four days for the triangle and three for the river city."),
    FAQ("How far is Varanasi from Delhi?", "About 820 km by road, around fourteen hours, which is why most travellers fly or take a train."),
    FAQ("Can I drive from Agra to Varanasi?", "Yes. It is about 635 km via Lucknow on expressways, usually split over two days with a night in Lucknow."),
    FAQ("What is the best time to see the Ganga aarti?", "Every evening at dusk at Dashashwamedh Ghat. Arrive early for a good place."),
    FAQ("Is the sunrise boat ride worth it?", "Yes. It is the most memorable hour in Varanasi, with soft light and quiet water."),
    FAQ("Is photography allowed at the ghats?", "Yes for scenery, but not at the cremation ghats. Ask before photographing people."),
    FAQ("What does the Golden Triangle loop cost in a sedan?", `Roughly ${sedanRange(820, 900)} in A sedan covers the distance; the written quote itemises everything else.`),
    FAQ("What does it cost in an Innova Crysta?", `In An Innova Crysta the distance costs around ${crystaRange(820, 900)}, before the extras that appear in the quote.`),
    FAQ("Do you provide a car in Varanasi?", "Yes. We arrange a local car and driver for the sightseeing days and the airport or station transfers."),
    FAQ("Is Sarnath worth the trip?", "Yes, if you like Buddhist history. It is about 10 km from the ghats and takes half a day."),
    FAQ("Can we add Khajuraho or Haridwar?", "Yes. Tell us your days and we plan the order. See the Khajuraho and Haridwar pages for those routes."),
    FAQ("Does the driver stay with us throughout?", "The same driver covers the Golden Triangle loop; a local driver takes over in Varanasi."),
  ],
  related: ["golden-triangle-4-days", "golden-triangle-5-days", "agra-to-delhi-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-with-khajuraho-cab", "golden-triangle-with-haridwar-cab", "golden-triangle-with-rishikesh-cab", EXISTING.delhiAgra.slug],
  conclusion: "Varanasi turns the Golden Triangle into a journey from palaces to pilgrimage: seven days, a private car on the triangle loop and a local driver at the river. Send your dates and travel choice and we reply with a written quote.",
}
