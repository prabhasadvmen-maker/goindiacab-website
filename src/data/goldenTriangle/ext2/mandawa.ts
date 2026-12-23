import type { GTPage } from "../types"
import { WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "../ext/helpers"

const D1 = "Day 1: Delhi Arrival and Old City Evening"
const D2 = "Day 2: Delhi to Agra and the Taj Mahal"
const D3 = "Day 3: Agra to Jaipur with Fatehpur Sikri"
const D4 = "Day 4: A Full Day in Jaipur"
const D5 = "Day 5: Jaipur to Mandawa, the Painted Town"
const D6 = "Day 6: Shekhawati Havelis and the Drive to Delhi"

export const mandawa: GTPage = {
  slug: "golden-triangle-with-mandawa-cab",
  group: "extension",
  keyword: "6 day golden triangle tour with mandawa shekhawati",
  secondary: ["golden triangle with mandawa havelis by car", "private golden triangle tour with mandawa from delhi", "delhi agra jaipur mandawa shekhawati tour", "mandawa painted havelis from jaipur", "jaipur to mandawa taxi", "shekhawati haveli tour by car"],
  label: "Golden Triangle with Mandawa Cab Service",
  metaTitle: "6-Day Private Golden Triangle Tour with Mandawa by Car",
  metaDescription:
    "6-day private Golden Triangle tour with Mandawa by car and driver from Delhi: Agra, Jaipur and the painted havelis of Shekhawati. Itinerary, map and fares.",
  h1: "6-Day Golden Triangle Tour with Mandawa: Private Car with Driver and the Painted Havelis of Shekhawati",
  intro: [
    "Mandawa is a small town in the Shekhawati region of Rajasthan, famous for merchant mansions whose walls and gateways are covered in painted murals. Gods, trains, soldiers and British officials all appear in colour, and the effect is that of an open-air gallery. The **6-day Golden Triangle tour with Mandawa** gives you the monuments of the classic route and then a gentle, rural finish.",
    "The route covers roughly 1,000–1,100 km. It follows Delhi, Agra and Jaipur and then turns north to Shekhawati before returning to the capital. Below you will find the day plan, what to look for in the havelis, notes on distances and fares, and advice for photographers and heritage-hotel guests.",
  ],
  image: hero("mandawa-haveli-courtyard-with-marigold-decor", "Painted haveli courtyard in Shekhawati with carved balconies, frescoed walls and marigold garlands", "50% 55%"),
  photos: [
    photo(D1, "old-delhi-cycle-rickshaw-ride-guests", "Two guests riding together in a cycle-rickshaw on a Delhi street", "A cycle-rickshaw ride, an easy way to see the lanes of Old Delhi"),
    photo(D2, "taj-mahal-agra-guest-with-open-hands", "Guest smiling with open hands in front of the Taj Mahal in Agra", "The Taj Mahal on the Agra day"),
    photo("What the Paintings Tell You", "shekhawati-haveli-room-with-painted-portraits", "Haveli room in Shekhawati with painted portraits and floral frescoes on the walls and ceiling", "Painted portraits and frescoes inside a Shekhawati haveli"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Jaipur – Mandawa – Delhi"],
    ["Duration", "6 days, 5 nights"],
    ["Total distance", "≈1,000–1,100 km"],
    ["Mandawa leg", "≈170–190 km from Jaipur, ≈260 km to Delhi"],
  ],
  form: { trip: "Golden Triangle with Mandawa (Delhi – Agra – Jaipur – Mandawa – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Jaipur", "Mandawa", "Delhi"],
  sections: [
    {
      h2: "Why Add Mandawa to the Golden Triangle",
      blocks: [
        P("After palaces and forts, Mandawa shows a quieter side of Rajasthan. In the 18th and 19th centuries, traders on the Silk Route grew rich and spent their money on mansions called havelis. Their courtyards, doors and outer walls were decorated with murals, and many are still visible."),
        P("A visit here also gives you the feel of a Rajasthan village town without the travel time to Jodhpur or Udaipur. You see the Thar fringe, wide farm fields and camel carts, and you can stay in a restored haveli. Compare the long loops on our [Jodhpur](/golden-triangle-with-jodhpur-cab) and [Udaipur](/golden-triangle-with-udaipur-cab) pages."),
        P("If you prefer a fort stay on the way home, the [Neemrana option](/golden-triangle-with-neemrana-cab) is even shorter. For the classic circuit alone, open the [Golden Triangle taxi service](/golden-triangle-taxi) page."),
      ],
    },
    {
      h2: "6-Day Golden Triangle Tour with Mandawa: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Arrive in Delhi, evening in the old city", "Local", "Delhi"],
            ["2", "Delhi to Agra, Taj Mahal and Agra Fort", "≈230 km", "Agra"],
            ["3", "Fatehpur Sikri, then Jaipur", "≈240 km", "Jaipur"],
            ["4", "Amber Fort, City Palace, bazaars", "Local", "Jaipur"],
            ["5", "Jaipur to Mandawa, havelis at sunset", "≈170–190 km", "Mandawa"],
            ["6", "Haveli walk, drive to Delhi", "≈260 km", "Home or onward"],
          ],
          "Approximate road distances; the Mandawa days are unhurried.",
        ),
        MAP("Golden Triangle with Mandawa route: Delhi, Agra, Jaipur, Mandawa and back to Delhi", "New Delhi", "New Delhi", "Agra to:Jaipur to:Mandawa, Rajasthan"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("A driver meets you at arrivals and takes you to your hotel. If you have the energy, the lanes of Old Delhi around Chandni Chowk are a feast for the senses, with spice stalls, sweet shops and the great Jama Masjid. Leave the car on the main road and walk the lanes with a rickshaw if the crowds bother you."),
        P("Eat a light dinner, because tomorrow starts early with the expressway to Agra."),
        P("Tell the driver about any health needs, so that he can plan stops and keep water and snacks in the car."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("The Yamuna Expressway makes the drive to Agra an easy four hours. By afternoon you can be inside the Taj Mahal, which glows in late light. Agra Fort, a short drive away, shows the Mughal rulers' life in sandstone and marble."),
        P("The Taj is closed on Fridays, and we arrange the days to suit. See our [Delhi to Agra cab](/delhi-to-agra-cab-service) page for practical notes."),
        P("In the evening, a walk through the old market is a pleasant chance to buy marble inlay souvenirs."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Fatehpur Sikri is your morning stop, with its mosque, palaces and the white tomb of a Sufi saint. A guide helps you find the Panch Mahal and the quiet courtyards. After lunch you head west to Jaipur, arriving in the late afternoon."),
        P("Visit the Hawa Mahal from the street in the evening and have dinner in the old city. The [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page lists good restaurants and viewpoints on the route."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Reach Amber Fort when it opens for photographs in soft light, then take in the City Palace, the Jantar Mantar and the lake palace at Jal Mahal. After lunch, take an hour for the bazaars, where block-printed cloth, silver and leather are popular buys."),
        P("Since you will visit painted havelis tomorrow, notice the paintings in Jaipur's palaces and compare their styles. The [Golden Triangle 6 days](/golden-triangle-6-days) page offers further ideas for a Jaipur day."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Leave Jaipur after breakfast and head north through Chomu and Nawalgarh, about 170–190 km and three and a half to four hours. The scenery changes to flat farmland, small villages, camel carts and fields of mustard in winter."),
        P("Check into your haveli or heritage hotel in Mandawa and spend the afternoon walking through the lanes. Late light turns the painted walls golden, and the hush of the town in the evening is a treat."),
        P("Dinner is often a simple Rajasthani meal on a courtyard roof."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("After breakfast, see the best of the town's havelis in daylight, entering courtyards whose doors open on painted scenes. Ask the caretakers for permission and a small donation; they usually show you the upper rooms."),
        P("The drive to Delhi is about 260 km and takes five hours or a little more. Your driver takes you to your hotel, the airport or the station. If you have a night flight, keep a generous margin for the outer ring road."),
      ],
    },
    {
      h2: "Distances and Drive Times to Mandawa",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3h 30m–4h"], ["Agra to Jaipur", "≈240 km", "4h 30m–5h"], ["Jaipur to Mandawa", "≈170–190 km", "3h 30m–4h"], ["Mandawa to Delhi", "≈260 km", "5–5.5 h"]],
          "Driving times only; plan extra for stops along the way.",
        ),
        P("A day trip to nearby Nawalgarh adds about 25 km each way, so it fits easily into the morning."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Mandawa: Private Car Fare Estimates",
      blocks: [
        P("The itinerary runs 1,000–1,100 km in total. We price that stretch at each vehicle's published rate in the table that follows."),
        FARES(1000, 1100, "Estimates reflect kilometres only. Tolls, parking, driver allowance and GST are added line by line in the written quote."),
        NOTE("Our quote is for the car and driver. Accommodation, tickets and meals are arranged and paid separately."),
      ],
    },
    {
      h2: "Choosing a Car for Six Days",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), at about " + sedanRange(1000, 1100) + ", suits two travellers with modest luggage. An [Ertiga](/golden-triangle-ertiga-taxi), around " + ertigaRange(1000, 1100) + ", suits a family of five. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), about " + crystaRange(1000, 1100) + ", is the best for long highway days."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Mandawa",
      blocks: [
        TABLE(
          ["Season", "Months", "Mandawa", "The cities"],
          [["Winter", "October to March", "Cool and sunny, best for walking", "Pleasant"], ["Summer", "April to June", "Very hot, walks only early or late", "Very hot"], ["Monsoon", "July to September", "Short showers, green fields", "Humid"]],
          "General patterns only.",
        ),
        P("November to February is the best period. Mornings are cold in the open desert, so carry a jacket for early walks."),
      ],
    },
    {
      h2: "What to Look For in a Painted Haveli",
      blocks: [
        P("Start with the outer gateway, where a pair of elephants or a floral border often sets the style. Inside, the courtyard walls show gods such as Krishna and Ganesh, scenes from the Ramayana and local legends. Later paintings show trains, cars, aeroplanes and European gentlemen, since artists in the 19th century painted whatever amazed them."),
        UL("Look up to find the best paint on ceilings and upper balconies.", "Compare the older vegetable-dye colours with later chemical ones.", "Notice the carved wooden doors and brass fittings.", "Ask for a short story from the caretaker, who often knows the family."),
      ],
    },
    {
      h2: "Other Towns in Shekhawati",
      blocks: [
        P("Nawalgarh, about 25 km away, has well-kept havelis including a museum-style mansion, and Fatehpur Shekhawati has the huge Haveli Nadine Le Prince, restored by a French artist. Jhunjhunu is the district town and has a temple complex. You can fit one or two extra towns if you stay a night."),
        P("Many of these towns lie on small roads, and the driver will plan a route that avoids rough patches."),
      ],
    },
    {
      h2: "Staying in a Haveli",
      blocks: [
        P("Several havelis in Mandawa and Nawalgarh have been converted to hotels, with courtyards, painted ceilings and simple local food. Rooms vary, so ask for photographs of the room, the bathroom and the dining area before you book."),
        UL("Book early for winter and the Holi season.", "Check whether the haveli has air conditioning in summer.", "Ask about a guide who knows the town.", "Dress modestly out of respect for local custom."),
      ],
    },
    {
      h2: "A Slow Evening Walk Through Mandawa",
      blocks: [
        P("Late afternoon is the best time to wander the lanes. The sun lights the painted fronts at an angle, the shopkeepers begin to relax and children play outside the gates. Start at the main square, where a few havelis face each other, and walk slowly, looking up at the balconies and across at the facing walls."),
        P("Stop at a small shop for tea, and ask the owner about the family who built the neighbouring mansion. Many are happy to tell a story, and some invite you to see an inner courtyard."),
      ],
    },
    {
      h2: "What the Paintings Tell You",
      blocks: [
        P("The murals are a record of daily life and imagination. Early panels show gods, battles and flowers painted with natural pigments. Later panels, from the late 19th and early 20th centuries, add European figures, trains and early motor cars, painted by local artists who were curious about the modern world."),
        P("Look for small details: a woman at a mirror, a soldier with a rifle, a train with smoke. They give each haveli its own character, and they are what make the town worth a night."),
      ],
    },
    {
      h2: "Shopping for Crafts",
      blocks: [
        P("Mandawa sells traditional Rajasthani goods, including puppets, painted wooden boxes, block-printed cloth, leather juttis and small copies of the town's murals. Prices are usually negotiable, and you will find quieter shops away from the main square."),
        P("If you buy something fragile, ask the shop to pack it well, and keep it in the cabin of the car rather than the boot. Because the drive to Delhi is long, buy items that travel easily."),
      ],
    },
    {
      h2: "Respecting Private Homes",
      blocks: [
        P("Some havelis are still family homes, and others are guesthouses or museums. Ask before you enter or photograph, offer a small donation if a caretaker opens a door for you and follow any rules about shoes and flash. A polite approach often earns a warmer welcome and a longer tour."),
        P("Travel quietly in the narrow lanes, avoid blocking doorways and keep children close, since motorbikes and carts share the road."),
      ],
    },
    {
      h2: "Getting Around Shekhawati",
      blocks: [
        P("Roads between the towns are narrow but paved, and traffic is light. A car with a driver is far easier than public transport, because havelis are spread across lanes that buses do not reach. Your driver knows where to park and which lanes to walk."),
        P("Allow extra time for photographs, since each haveli has its own character, and keep small notes for caretaker donations."),
      ],
    },
    {
      h2: "What to Eat in Shekhawati",
      blocks: [
        P("Meals in the region are simple and hearty. Expect dal, bajra roti, kadhi, seasonal vegetables and sweets such as ghevar in the monsoon. Haveli hotels often cook in a courtyard kitchen and serve dinner on a rooftop."),
        P("Ask for less spice if you are not used to it, and drink bottled water."),
      ],
    },
    {
      h2: "Making the Most of One Night",
      blocks: [
        P("Arrive by mid-afternoon to leave time for a long walk before dusk. Eat dinner early, and sleep well, since the countryside is quiet. In the morning, rise early for the soft light and visit two or three more havelis before breakfast."),
        P("With this schedule, you see the best of the town and still reach Delhi comfortably by evening."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("If you like Rajasthan's quieter sides, [Pushkar](/golden-triangle-with-pushkar-cab) and [Bharatpur](/golden-triangle-with-bharatpur-cab) are simple add-ons. For the desert, see [Jaisalmer](/golden-triangle-with-jaisalmer-cab). The [Jodhpur extension](/golden-triangle-with-jodhpur-cab) also visits Mandawa as a stop."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Mandawa",
      blocks: [
        OL(
          "Contact us on [WhatsApp](" + WA + "), by phone or through the form with your plan and group size.",
          "We send an itemised written quote.",
          "Accept it and pay the advance amount.",
          "Before you fly in, we share who your driver is and which car he drives.",
        ),
        P("For the working of a hired car with chauffeur, see [private car with driver](/golden-triangle-private-car-with-driver); for refunds, see the [Terms & Conditions](/terms-conditions)."),
      ],
    },
  ],
  faqs: [
    FAQ("Where is Mandawa?", "In the Shekhawati region of Rajasthan, about 170–190 km north of Jaipur."),
    FAQ("What is Mandawa famous for?", "Its merchant mansions, called havelis, covered in painted murals."),
    FAQ("How long should I stay in Mandawa?", "One night is enough, with an evening and a morning to explore."),
    FAQ("What does the tour cost in a sedan?", `On distance alone, a sedan is around ${sedanRange(1000, 1100)}, before the extras in the quote.`),
    FAQ("What about an Innova Crysta?", `About ${crystaRange(1000, 1100)} on distance alone.`),
    FAQ("Is Mandawa suitable for elders?", "Yes, though walking in lanes needs comfortable shoes."),
    FAQ("When is the best time to visit?", "From October to March, when the weather is pleasant."),
    FAQ("Can we see Nawalgarh too?", "Yes. It is about 25 km away and adds an hour."),
    FAQ("Can we photograph the murals?", "Usually yes, but ask the caretaker, as some havelis charge a small fee."),
    FAQ("Is there a direct road from Mandawa to Delhi?", "Yes, and the drive takes around five hours."),
    FAQ("Does the driver stay for the whole trip?", "Yes. The same chauffeur drives you for the entire trip."),
    FAQ("Can we combine Mandawa with Jodhpur?", "Yes. See the Jodhpur page for a longer loop with Mandawa included."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "jaipur-to-delhi-taxi", "golden-triangle-with-neemrana-cab", "golden-triangle-with-jodhpur-cab", "golden-triangle-with-pushkar-cab", "golden-triangle-ertiga-taxi", "agra-to-jaipur-taxi"],
  conclusion: "Mandawa closes the Golden Triangle with painted walls and quiet lanes: six days, one car and driver, about 1,000–1,100 km and a night in Shekhawati. Share your dates and group size, and we send a written quote.",
}
