import type { GTPage } from "../types"
import { WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "../ext/helpers"

const D1 = "Day 1: Delhi Landing and Humayun's Tomb"
const D2 = "Day 2: Delhi to Agra, Taj at Sunset"
const D3 = "Day 3: Agra Fort at Dawn, then a Long Morning at Fatehpur Sikri"
const D4 = "Day 4: Abhaneri Stepwell and Jaipur's Royal Sights"
const D5 = "Day 5: Jaipur to Delhi"

export const fatehpurSikri: GTPage = {
  slug: "golden-triangle-with-fatehpur-sikri-cab",
  group: "extension",
  keyword: "5 day golden triangle tour with fatehpur sikri",
  secondary: ["golden triangle with fatehpur sikri guided visit by car", "private golden triangle tour with fatehpur sikri from delhi", "delhi agra fatehpur sikri jaipur tour", "fatehpur sikri half day tour from agra", "agra to fatehpur sikri taxi", "fatehpur sikri and abhaneri tour by car"],
  label: "Golden Triangle with Fatehpur Sikri Cab Service",
  metaTitle: "5-Day Private Golden Triangle Tour with Fatehpur Sikri",
  metaDescription:
    "5-day private Golden Triangle tour with a full Fatehpur Sikri morning, by car and driver from Delhi: Agra, Abhaneri and Jaipur. Itinerary, route map and fares.",
  h1: "5-Day Golden Triangle Tour with Fatehpur Sikri: Private Car with Driver and a Slow Morning in Akbar's Ghost City",
  intro: [
    "Fatehpur Sikri is the red sandstone capital that Emperor Akbar built and left within about fifteen years, because the water supply failed. What remains is one of the best preserved Mughal cities: a vast mosque, a gateway taller than a twelve-storey building, palaces for each of his queens and the white marble tomb of a Sufi saint. The **5-day Golden Triangle tour with Fatehpur Sikri** gives this UNESCO site the time it deserves.",
    "Most tours rush through in an hour on the way to Jaipur. In this plan you arrive early, with a licensed guide, then continue to Abhaneri's stepwell and on to Jaipur. The route covers about 900–1,000 km. Below you will find the daily plan, a guide to the monuments, advice on guides and touts, and fares for each car.",
  ],
  image: hero("fatehpur-sikri-buland-darwaza-guests-selfie-with-guide", "Guests and their guide taking a selfie in front of the Buland Darwaza at Fatehpur Sikri", "50% 40%"),
  photos: [
    photo(D1, "red-fort-delhi-guests-golden-triangle", "Guests in front of the red sandstone walls of the Red Fort in Delhi", "The Red Fort in Delhi, a short drive from the city hotels"),
    photo(D2, "taj-mahal-agra-family-on-the-garden-path", "Family in white tunics standing on the garden path with the Taj Mahal behind in Agra", "A family in the Taj Mahal gardens before sunset"),
    photo(D3, "fatehpur-sikri-panch-mahal-guests-with-driver-guide", "Group of guests with their guide in front of the five-storey Panch Mahal at Fatehpur Sikri", "In front of the Panch Mahal, the five-storey pavilion at Fatehpur Sikri"),
    photo("A Walk Through Akbar's City", "fatehpur-sikri-palace-pavilion-guests-on-the-bench", "Guests sitting on a red sandstone bench in the palace courtyard at Fatehpur Sikri with a two-storey pavilion behind", "In the palace courtyard at Fatehpur Sikri, a pause during the walk"),
  ],
  facts: [
    ["Route", "Delhi – Agra – Fatehpur Sikri – Abhaneri – Jaipur – Delhi"],
    ["Duration", "5 days, 4 nights"],
    ["Total distance", "≈900–1,000 km"],
    ["Fatehpur Sikri", "≈40 km from Agra, ≈235 km to Jaipur"],
  ],
  form: { trip: "Golden Triangle with Fatehpur Sikri (Delhi – Agra – Fatehpur Sikri – Abhaneri – Jaipur – Delhi)", pickup: "Delhi", drop: "Delhi" },
  itinerary: ["Delhi", "Agra", "Fatehpur Sikri", "Abhaneri", "Jaipur", "Delhi"],
  sections: [
    {
      h2: "Why Give Fatehpur Sikri a Full Morning",
      blocks: [
        P("Fatehpur Sikri was built between roughly 1571 and 1585 to celebrate a prophecy. After the saint Salim Chishti told Akbar he would have a son, the emperor moved his court to the village where the saint lived. The city that followed is a catalogue of ideas: Hindu, Persian and Islamic styles combined in one set of courtyards."),
        P("Within a few years the court left, and the buildings, empty, have survived with astonishing completeness. Spending a morning here lets you notice the details a quick stop misses, such as carved brackets, tiny balconies and the placement of the pools."),
        P("If birds interest you, the [Bharatpur plan](/golden-triangle-with-bharatpur-cab) lies a short drive away. For the standard circuit, see the [Golden Triangle taxi service](/golden-triangle-taxi) page."),
      ],
    },
    {
      h2: "5-Day Golden Triangle Tour with Fatehpur Sikri: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Arrive in Delhi, Humayun's Tomb", "Local", "Delhi"],
            ["2", "Delhi to Agra, Taj Mahal at sunset", "≈230 km", "Agra"],
            ["3", "Agra Fort, then Fatehpur Sikri, then Abhaneri", "≈40 km, then onward", "Jaipur"],
            ["4", "Amber Fort, City Palace, bazaars", "Local", "Jaipur"],
            ["5", "Jaipur to Delhi", "≈280 km", "Home or onward"],
          ],
          "Approximate road distances; the long Fatehpur Sikri visit is the heart of day three.",
        ),
        MAP("Golden Triangle with Fatehpur Sikri route: Delhi, Agra, Fatehpur Sikri, Jaipur and back to Delhi", "New Delhi", "New Delhi", "Agra to:Fatehpur Sikri to:Jaipur"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("The driver meets you at arrivals and takes you to your hotel. If you land in the morning, walk through Humayun's Tomb, the garden tomb that inspired the Taj Mahal. It is a good first lesson in Mughal design, with its charbagh layout and double dome. If you still have energy, the Red Fort, built by Shah Jahan, is another Mughal landmark in Delhi and a short drive away."),
        P("Dinner nearby and an early night prepare you for the road. Tell the driver if you would like a tour guide arranged for Fatehpur Sikri, and we will help you find a licensed one."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("The Yamuna Expressway takes you to Agra in about four hours. After lunch and a rest, visit the Taj Mahal when the light turns warm. The marble changes colour through the hour before sunset, so allow extra time."),
        P("Because the Taj is closed on Fridays, plan your dates with care. See the [Delhi to Agra cab](/delhi-to-agra-cab-service) page for details, or [cab service in Agra](/popular-routes/cab-service-in-agra) if you stay longer."),
        P("Go to bed early, since day three starts at dawn."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Begin with Agra Fort at opening time, when the red walls and marble halls are quiet. Then drive about 40 km west to Fatehpur Sikri, arriving by mid-morning. With a licensed guide, walk through the palace area and the great mosque."),
        P("Take your time at the Panch Mahal, the five-storey pavilion of columns; the Diwan-i-Khas, whose central pillar holds a carved throne platform; and the Jodha Bai palace. Finish at the mosque courtyard and the white marble tomb of Salim Chishti, where visitors tie threads and make wishes."),
        P("Leave the Buland Darwaza for last; its giant steps and arch make a dramatic exit. After lunch, the road continues to Abhaneri and then Jaipur."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Early in the morning, see Amber Fort's courtyards, with the Ganesh Pol gateway and the mirrored hall. Then visit the City Palace, the Jantar Mantar and the Hawa Mahal facade from the street opposite."),
        P("If you stopped at Abhaneri yesterday, you will have seen a stepwell. Jaipur offers another at Panna Meena Kund near Amber Fort, which makes a rewarding comparison. The [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page helps you plan this road."),
        P("Dinner in the old city completes the day."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Leave after breakfast for Delhi, about 280 km and five to six hours. The road is wide and well kept, with fuel and food stops at regular intervals."),
        P("The driver can drop you at your hotel, the airport or the railway station. For flight timing, read our [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page and the [Jaipur to Delhi taxi](/jaipur-to-delhi-taxi) page."),
      ],
    },
    {
      h2: "Distances and Drive Times to Fatehpur Sikri",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Agra", "≈230 km", "3.5-4 hours"], ["Agra to Fatehpur Sikri", "≈40 km", "1 h"], ["Fatehpur Sikri to Abhaneri", "≈110 km", "2 h"], ["Abhaneri to Jaipur", "≈95 km", "1.5–2 h"], ["Jaipur to Delhi", "≈270–290 km", "4.5-6 hours"]],
          "Normal driving times with no lengthy stops.",
        ),
        P("The Abhaneri detour adds about an hour to the drive, but it fits comfortably into the long day."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Fatehpur Sikri: Private Car Fare Estimates",
      blocks: [
        P("Allow 900–1,000 km for the complete trip. Applying each vehicle's listed per-km rate to it produces the three estimates below."),
        FARES(900, 1000, "Figures cover kilometres only. The written quote adds allowance, tolls, parking, state levy and GST in separate lines."),
        NOTE("The quote is limited to the car and driver; hotels, tickets and meals are not included."),
      ],
    },
    {
      h2: "Choosing a Car for Five Days",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), at about " + sedanRange(900, 1000) + ", suits two. An [Ertiga](/golden-triangle-ertiga-taxi), at about " + ertigaRange(900, 1000) + ", suits a family. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), at about " + crystaRange(900, 1000) + ", is the most comfortable on the highway."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Fatehpur Sikri",
      blocks: [
        TABLE(
          ["Season", "Months", "At Fatehpur Sikri", "The cities"],
          [["Winter", "October to March", "Mild, sunny, best for walking", "Pleasant"], ["Summer", "April to June", "Very hot, little shade at midday", "Very hot"], ["Monsoon", "July to September", "Humid, sandstone glows after rain", "Humid"]],
          "General patterns only.",
        ),
        P("Whatever the season, arrive when the gates open. The courtyards are cooler and quieter, and the light is better for photographs."),
      ],
    },
    {
      h2: "A Walk Through Akbar's City",
      blocks: [
        TABLE(
          ["Building", "What to look for"],
          [["Buland Darwaza", "A giant gateway about 54 m high, built to mark a military victory"], ["Jama Masjid", "A huge congregational mosque with a courtyard for thousands"], ["Tomb of Salim Chishti", "Delicate marble lattice screens and a place of wishes"], ["Panch Mahal", "A five-storey pavilion with open columns and no walls"], ["Diwan-i-Khas", "A hall with a carved central pillar and four bridges to the throne"], ["Jodha Bai Palace", "The largest residence, with courtyards and carved screens"], ["Birbal Bhawan", "A small, elegant house with fine carving"], ["Hiran Minar", "A tower said to commemorate a favourite elephant"]],
          "Ticketing and access to individual buildings can change.",
        ),
        P("The mosque and the tomb are active places of worship. Dress modestly, remove shoes where asked and speak softly."),
      ],
    },
    {
      h2: "Guides, Touts and Honest Prices",
      blocks: [
        P("Fatehpur Sikri has a reputation for pushy touts, so it helps to arrive with a plan. Hire a guide at the official ticket counter or through your hotel, agree the fee and the duration before you start, and ignore anyone who approaches you in the car park."),
        UL("Ask to see the guide's licence.", "Agree the fee in rupees before you begin.", "Keep your wallet and phone in a zipped pocket.", "Decline souvenir offers politely; you can shop later at fixed-price shops."),
        P("The driver stays with the car and can meet you at the exit gate, which saves a long walk in the heat."),
      ],
    },
    {
      h2: "Abhaneri and the Chand Baori Stepwell",
      blocks: [
        P("About 95 km from Jaipur, the village of Abhaneri holds Chand Baori, one of the deepest and most photogenic stepwells in India. Thirteen levels of symmetrical steps descend to the water, and the pattern looks like a geometric puzzle. The neighbouring Harshat Mata temple is worth a few minutes."),
        P("The detour takes about an hour on top of the drive, and the light is best in the morning or late afternoon."),
      ],
    },
    {
      h2: "Reading the Layout of the City",
      blocks: [
        P("The palace complex follows a plan based on function. The public court, where Akbar met his subjects, lies at the entrance. Beyond it are the private halls and the residences of the queens, then the quarters for servants and the stables. The mosque and tomb lie on a ridge to the south, set apart from the palaces by a grand stair."),
        P("If you understand this order, you can walk the site almost like a tour of a working court."),
      ],
    },
    {
      h2: "Photography Tips",
      blocks: [
        P("The red sandstone changes colour through the day. It glows orange in the early morning and late afternoon and looks flat at noon. The Buland Darwaza is best photographed from the courtyard side with the sun behind you. The Panch Mahal catches the light at mid-morning."),
        P("Avoid the busiest hours between 11 and 1 if you want clean frames. A small tripod is not allowed in some areas, so check the rules at the gate."),
      ],
    },
    {
      h2: "Heat, Water and Comfort",
      blocks: [
        P("The site has little shade, and the stone floors can be hot. Carry water, wear a hat and light clothing and use sunscreen. In summer, start at opening time and finish by 11 AM. In winter, the morning is cool and the midday is pleasant."),
        P("Shoes that are easy to remove are useful because you walk barefoot or in socks at the mosque and tomb."),
      ],
    },
    {
      h2: "What to Eat Nearby",
      blocks: [
        P("The area around Fatehpur Sikri has several simple restaurants and tea stalls. Look for freshly made puri-sabzi, parathas and lassi. For a sit-down lunch, ask the driver to recommend a clean, busy place."),
        P("Bottled water is widely sold, and fruit stalls offer seasonal produce. Avoid eating from stalls that look unhygienic, and carry hand sanitiser."),
      ],
    },
    {
      h2: "How This Plan Differs From a Quick Stop",
      blocks: [
        P("A normal Golden Triangle day gives Fatehpur Sikri an hour from a car park. This plan assigns a whole morning, with a guide, an unhurried walk and time for the mosque and tomb. You still reach Jaipur the same day, thanks to an early start and a driver who knows the road."),
        P("If you have one more day in hand, add Bharatpur and give the landscape around the city a second look."),
      ],
    },
    {
      h2: "Footwear, Clothing and Respect",
      blocks: [
        P("Shoes come off at the tomb and in parts of the mosque, so wear socks and slip-on shoes. Cover shoulders and knees, and carry a light scarf. Women may be asked to cover their heads in the tomb."),
        P("Behave quietly in the sacred areas, and avoid pointing your feet towards the shrine."),
      ],
    },
    {
      h2: "Fatehpur Sikri Beyond the Monuments",
      blocks: [
        P("The modern town of Sikri, beside the ruins, is a working village with small shops, tea stalls and markets selling marble, brass and embroidered cloth. Walking a few lanes shows how people live beside a World Heritage Site. Be polite if you take photographs and ask before photographing people."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("Add [Bharatpur](/golden-triangle-with-bharatpur-cab) for birds, [Ranthambore](/golden-triangle-with-ranthambore-cab) for tigers, [Pushkar](/golden-triangle-with-pushkar-cab) for the holy lake or [Neemrana](/golden-triangle-with-neemrana-cab) for a fort stay. For the longer routes, see the [Golden Triangle 6 days](/golden-triangle-6-days) page."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Fatehpur Sikri",
      blocks: [
        OL(
          "Reach us through the form, WhatsApp or +91-9792-000-555 and describe the trip you want.",
          "We prepare a written quote naming the car, the kilometres and the extras.",
          "When you are happy, pay the booking advance.",
          "We give you the driver's name, number and car registration in advance.",
        ),
        P("See [private car with driver](/golden-triangle-private-car-with-driver) for the service itself and the [Terms & Conditions](/terms-conditions) for cancellations."),
      ],
    },
  ],
  faqs: [
    FAQ("How far is Fatehpur Sikri from Agra?", "About 40 km, around an hour by road."),
    FAQ("How long should I spend at Fatehpur Sikri?", "Two to three hours for the main buildings, with a guide."),
    FAQ("When was Fatehpur Sikri built?", "Between about 1571 and 1585, during Akbar's reign."),
    FAQ("Why was it abandoned?", "The water supply is thought to have failed, and the court returned to Agra and Lahore."),
    FAQ("Is the site open on Fridays?", "The site is usually open, but the mosque has prayer times. The Taj Mahal, by contrast, is closed on Fridays."),
    FAQ("What does the tour cost in a sedan?", `On distance alone, a sedan is around ${sedanRange(900, 1000)}, before extras.`),
    FAQ("And in an Innova Crysta?", `About ${crystaRange(900, 1000)} on distance alone.`),
    FAQ("Do I need a guide?", "It is not compulsory, but a licensed guide makes the visit richer."),
    FAQ("Can we visit as a day trip from Agra?", "Yes. A half-day trip from Agra is common."),
    FAQ("Is Abhaneri worth the detour?", "Yes, if you enjoy photography or architecture. It adds about an hour."),
    FAQ("What should I wear?", "Modest, comfortable clothes and shoes that are easy to remove."),
    FAQ("Does the driver stay for the whole trip?", "Yes, the driver you meet on day one drives you to the end."),
  ],
  related: ["golden-triangle-3-days", "golden-triangle-4-days", "agra-to-jaipur-taxi", "golden-triangle-with-bharatpur-cab", "golden-triangle-with-pushkar-cab", "golden-triangle-with-ranthambore-cab", "golden-triangle-sedan-taxi", "agra-to-delhi-taxi"],
  conclusion: "A full morning at Fatehpur Sikri makes the Golden Triangle richer: five days, one car and driver, about 900–1,000 km and a guided walk through Akbar's red sandstone city. Share your plan and we send a written quote with every charge shown.",
}
