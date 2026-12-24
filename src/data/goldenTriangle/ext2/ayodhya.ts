import type { GTPage } from "../types"
import { WA } from "../shared"
import { FAQ, FARES, MAP, NOTE, OL, P, TABLE, UL, ertigaRange, hero, photo, sedanRange, crystaRange } from "../ext/helpers"

const D1 = "Day 1: Delhi Arrival and First Look"
const D2 = "Day 2: Delhi to Jaipur Along the Highway"
const D3 = "Day 3: Amber Fort and Jaipur, then to Agra"
const D4 = "Day 4: Agra and the Taj Mahal"
const D5 = "Day 5: Agra to Lucknow by Expressway"
const D6 = "Day 6: Lucknow to Ayodhya, Ram Janmabhoomi and the Saryu"
const D7 = "Day 7: Ayodhya Temples and the Onward Journey"

export const ayodhya: GTPage = {
  slug: "golden-triangle-with-ayodhya-cab",
  group: "extension",
  keyword: "7 day golden triangle tour with ayodhya",
  secondary: ["golden triangle with ayodhya ram mandir by car", "private golden triangle tour with ayodhya from delhi", "delhi jaipur agra lucknow ayodhya tour", "golden triangle and ayodhya 7 days itinerary", "agra to ayodhya by car", "ayodhya taxi from lucknow"],
  label: "Golden Triangle with Ayodhya Cab Service",
  metaTitle: "7-Day Private Golden Triangle Tour with Ayodhya by Car",
  metaDescription:
    "7-day private Golden Triangle tour with Ayodhya by car and driver from Delhi: Jaipur, Agra, Lucknow and the Ram temple town. Day plan, route map and fares.",
  h1: "7-Day Golden Triangle Tour with Ayodhya: Private Car and Driver from Delhi to the Ram Temple and the Saryu",
  intro: [
    "Ayodhya, on the banks of the Saryu river in Uttar Pradesh, is one of the seven holiest cities in Hinduism and the birthplace of Lord Ram in tradition. Since the new Ram temple opened in January 2024, it has become one of the most visited pilgrimage towns in India. The **7-day Golden Triangle tour with Ayodhya** links the capital, Jaipur and Agra with this sacred city through the Agra–Lucknow Expressway.",
    "The route covers roughly 1,150–1,300 km by car. It runs Delhi, Jaipur, Agra, Lucknow and Ayodhya, so you finish in the east of the state, where flights and trains home are frequent. Below you will find the day plan, travel advice for the temple, fares for each car and the facts you need about crowds, security and etiquette.",
  ],
  image: hero("ayodhya-saryu-ghats-lit-up-at-night", "Saryu river ghats in Ayodhya lit in orange and pink at night with reflections on the water", "50% 50%"),
  photos: [
    photo(D1, "lotus-temple-delhi-guests-in-the-gardens", "Two travellers smiling in front of the white petal-shaped Lotus Temple in Delhi", "The Lotus Temple in Delhi, a calm stop on arrival day"),
    photo(D4, "taj-mahal-agra-friends-group-on-the-lawn", "Group of friends standing together on the lawn in front of the Taj Mahal in Agra", "The Taj Mahal on the Agra day"),
    photo("Planning Your Ram Mandir Visit", "ayodhya-ram-temple-at-sunset", "Ram temple in Ayodhya at sunset with a flag on the spire and flower-decked steps", "The Ram temple in Ayodhya at sunset"),
  ],
  facts: [
    ["Route", "Delhi – Jaipur – Agra – Lucknow – Ayodhya"],
    ["Duration", "7 days, 6 nights"],
    ["Total distance", "≈1,150–1,300 km"],
    ["Ayodhya leg", "≈135–140 km from Lucknow"],
  ],
  form: { trip: "Golden Triangle with Ayodhya (Delhi – Jaipur – Agra – Lucknow – Ayodhya)", pickup: "Delhi", drop: "Ayodhya or Lucknow" },
  itinerary: ["Delhi", "Jaipur", "Agra", "Lucknow", "Ayodhya"],
  sections: [
    {
      h2: "Why Combine the Golden Triangle with Ayodhya",
      blocks: [
        P("Most visitors treat the Golden Triangle as a Mughal and Rajput circuit, but the same highways lead east into the heart of Uttar Pradesh. Pilgrims who want to visit Ayodhya often fly to Lucknow or Ayodhya airport, yet a road route lets you see Agra, Jaipur and Lucknow on the way without extra flights."),
        P("The route also suits families that include older relatives. The Agra–Lucknow Expressway is a fast, wide road, so the longest day is smoother than a typical Indian highway day. Compare the other eastern options on our [Varanasi](/golden-triangle-with-varanasi-cab) and [Lucknow](/golden-triangle-with-lucknow-cab) pages."),
        P("Starting out? See the [Golden Triangle taxi service](/golden-triangle-taxi) first for the classic circuit."),
      ],
    },
    {
      h2: "7-Day Golden Triangle Tour with Ayodhya: Itinerary at a Glance",
      blocks: [
        TABLE(
          ["Day", "Plan", "Drive", "Night"],
          [
            ["1", "Arrive in Delhi, rest and short sightseeing", "Local", "Delhi"],
            ["2", "Delhi to Jaipur, evening in the old city", "≈270 km", "Jaipur"],
            ["3", "Amber Fort, City Palace, drive to Agra", "≈240 km", "Agra"],
            ["4", "Taj Mahal sunrise, Agra Fort, rest", "Local", "Agra"],
            ["5", "Agra to Lucknow by expressway", "≈330 km", "Lucknow"],
            ["6", "Lucknow to Ayodhya, Saryu aarti", "≈135–140 km", "Ayodhya"],
            ["7", "Temple visits, onward by car, train or flight", "Local", "Home or onward"],
          ],
          "Approximate road distances; temple queues can add waiting time on day six and seven.",
        ),
        MAP("Golden Triangle with Ayodhya route: Delhi, Jaipur, Agra, Lucknow and Ayodhya", "New Delhi", "Ayodhya, Uttar Pradesh", "Jaipur to:Agra to:Lucknow"),
      ],
    },
    {
      h2: D1,
      blocks: [
        P("Your driver is at arrivals to meet you. The first day is for rest, a good meal and a short visit to somewhere close, such as Humayun's Tomb or the Lodhi Garden. If you are travelling with elders, the quiet start helps them recover before the long road."),
        P("Because this trip heads east into Uttar Pradesh, share your onward plans with us early. If you will fly home from Lucknow or Ayodhya, we can end the car trip there."),
        P("Keep valid photo identity handy for temple security, and check the temple authority's current guidance on registration before you travel."),
      ],
    },
    {
      h2: D2,
      blocks: [
        P("The drive from Delhi to Jaipur takes five to six hours along the national highway. The route passes through Gurugram, Manesar and Shahpura, with a convenient lunch stop near Neemrana. You arrive in Jaipur by mid-afternoon."),
        P("Check in, rest, then walk through the old city to the Hawa Mahal and the colourful bazaars at dusk. A thali dinner is the traditional end to the day."),
        P("The [Delhi to Jaipur cab](/delhi-to-jaipur-cab-service) page lists distances and stops."),
      ],
    },
    {
      h2: D3,
      blocks: [
        P("Visit Amber Fort early for its painted gateways and mirrored hall, then see the City Palace and Jantar Mantar. After lunch, drive east towards Agra, about 240 km, stopping at Fatehpur Sikri if time allows."),
        P("You arrive in Agra in the evening. A quiet dinner and early sleep prepare you for the Taj Mahal at dawn."),
        P("Our [Agra to Jaipur taxi](/agra-to-jaipur-taxi) page explains the road in reverse."),
      ],
    },
    {
      h2: D4,
      blocks: [
        P("Enter the Taj Mahal at sunrise, when the marble is rosy and the queues short, then return to the hotel for breakfast. After a rest, visit Agra Fort and, if you like, the Itimad-ud-Daulah tomb on the riverbank."),
        P("Note that the Taj Mahal is closed on Fridays, so we shuffle the order of the first days to suit your dates. Read more about the city on the [cab service in Agra](/popular-routes/cab-service-in-agra) page."),
        P("Leave the afternoon free for shopping and rest."),
      ],
    },
    {
      h2: D5,
      blocks: [
        P("Leave Agra early for Lucknow, about 330 km on the six-lane Agra–Lucknow Expressway. The road is fast and straight, with rest areas every 50 km or so, and the drive takes about four and a half to five hours."),
        P("Arrive in Lucknow by early afternoon, check in and enjoy the Nawabi city. The Bara Imambara and Rumi Darwaza are within a short drive of each other, and Hazratganj is the place for an evening stroll."),
        P("The [Lucknow extension](/golden-triangle-with-lucknow-cab) explains the food and heritage you can fit into a longer stay."),
      ],
    },
    {
      h2: D6,
      blocks: [
        P("Depart Lucknow after breakfast for Ayodhya, about 135–140 km and three hours by road. You reach the town in the late morning and, depending on your registration and queue time, the driver drops you near the designated drop point."),
        P("Because the old town has restricted vehicle access on busy days, you may walk the last part or take a shuttle. The Saryu ghats come alive in the evening, with lamps floating on the water and bells ringing."),
        P("Spend the night in Ayodhya, ideally booking a hotel within the allowed zone."),
      ],
    },
    {
      h2: D7,
      blocks: [
        P("Start early for darshan at the Ram temple, since queues build up by mid-morning. Afterwards, visit Hanuman Garhi, the hilltop shrine, and Kanak Bhawan, a palace temple with a golden sanctum. You can also walk along the Saryu in daylight."),
        P("The car then takes you on to Lucknow for flights or trains, to the Ayodhya station or airport, or onward to Varanasi, about 200 km away. If you want to extend further, see the [Varanasi plan](/golden-triangle-with-varanasi-cab)."),
        P("Because plans change, ask us to leave a flexible window at the end."),
      ],
    },
    {
      h2: "Distances and Drive Times to Ayodhya",
      blocks: [
        TABLE(
          ["Leg", "Distance", "Typical time"],
          [["Delhi to Jaipur", "≈270 km", "5–6 h"], ["Jaipur to Agra", "≈240 km", "4.5-5 hours"], ["Agra to Lucknow", "≈330 km", "4.5-5 hours"], ["Lucknow to Ayodhya", "≈135–140 km", "3 h"], ["Ayodhya to Varanasi (optional)", "≈200 km", "4–4.5 h"]],
          "Rough hours at the wheel, not counting breaks.",
        ),
        P("The published Delhi to Ayodhya distance is much longer by road, as the [Delhi to Ayodhya cab](/delhi-to-ayodhya-cab-service) page shows, which is why this plan breaks it into manageable days."),
      ],
    },
    {
      h2: "Golden Triangle Tour with Ayodhya: Private Car Fare Estimates",
      blocks: [
        P("Plan on 1,150–1,300 km behind the wheel from first pickup to last drop. Multiply by the listed per-km rate and you get the estimates shown here."),
        FARES(1150, 1300, "Kilometre-based estimates. The final quote shows allowance, highway tolls, parking, state levy and GST on their own lines."),
        NOTE("Car fare only: lodging, sightseeing tickets and meals do not form part of it."),
      ],
    },
    {
      h2: "Choosing a Car for the Journey",
      blocks: [
        P("A [sedan](/golden-triangle-sedan-taxi), at about " + sedanRange(1150, 1300) + ", is enough for two. An [Ertiga](/golden-triangle-ertiga-taxi), at about " + ertigaRange(1150, 1300) + ", suits a family of five or six. An [Innova Crysta](/golden-triangle-innova-crysta-taxi), at roughly " + crystaRange(1150, 1300) + ", is the comfortable choice for elders on the long expressway day."),
      ],
    },
    {
      h2: "Best Time for a Golden Triangle Tour with Ayodhya",
      blocks: [
        TABLE(
          ["Season", "Months", "Ayodhya", "The cities"],
          [["Winter", "October to February", "Pleasant, with fog on some mornings", "Comfortable"], ["Summer", "April to June", "Very hot, long queues in the sun", "Very hot"], ["Monsoon", "July to September", "Humid, river high", "Humid"]],
          "General patterns only.",
        ),
        P("Festival periods such as Ram Navami and Diwali bring very large crowds and may restrict traffic. If you can travel outside them, queues are shorter and hotels easier to find."),
      ],
    },
    {
      h2: "Planning Your Ram Mandir Visit",
      blocks: [
        P("Entry to the Ram temple is regulated by the temple trust, which publishes timings, aarti slots and registration steps. These rules change, so check the official channels in the weeks before you travel rather than relying on old blog posts."),
        UL("Carry government photo identity for every adult.", "Leave bags, phones and cameras as per current rules; lockers exist at the entrance.", "Wear modest clothing and be ready to remove shoes.", "Plan about two to three hours for the visit, longer on busy days."),
        P("Elders and children are sometimes eligible for special entry arrangements, so ask the temple authorities on arrival."),
      ],
    },
    {
      h2: "Other Temples and Ghats in Ayodhya",
      blocks: [
        P("Besides the main shrine, Hanuman Garhi is a fortress-like temple reached by about 76 steps, where devotees pray to Hanuman before visiting the Ram temple. Kanak Bhawan, built by a queen of Orchha, has beautiful gilded images. Nageshwarnath Temple and the Treta Ke Thakur temple are among the older shrines."),
        P("The Saryu river ghats, especially Ram Ki Paidi, host an evening aarti where lamps and flowers float on the water."),
      ],
    },
    {
      h2: "A Sample Day in Ayodhya",
      blocks: [
        P("Start with an early breakfast and go to the designated entry point for the Ram temple, allowing time for security checks and queues. After darshan, take a rickshaw to Hanuman Garhi and then Kanak Bhawan. Lunch is simple and vegetarian, usually in a small restaurant near the old town."),
        P("In the afternoon, rest, then visit the Saryu ghats for the evening aarti. The river glows with lamps, and the mood is calm. The day is full, so plan an unhurried pace."),
      ],
    },
    {
      h2: "Reaching Ayodhya from Lucknow by Road",
      blocks: [
        P("The highway from Lucknow to Ayodhya is a well-kept national road with a few toll plazas and busy towns. Traffic can thicken near Barabanki and Faizabad, especially on festival days, so the driver leaves early and keeps buffer time."),
        P("Fuel and food stops are available along the route, and the driver will choose a clean restaurant if you wish to take a break. If you want to stay near the temple, ask your hotel about parking and the nearest permitted drop point."),
      ],
    },
    {
      h2: "Dress, Etiquette and Photography",
      blocks: [
        P("Temple visits call for modest clothing. Cover shoulders and knees, and carry a scarf if you need one. Remove shoes at the entrance, and expect to leave bags, phones and cameras in lockers. Photography rules differ from place to place, so follow signs and ask a guard if unsure."),
        P("Speak softly and follow the line. For many visitors, the visit is an act of faith, and a respectful attitude is appreciated."),
      ],
    },
    {
      h2: "Choosing Where to Stay",
      blocks: [
        P("Hotels range from simple guesthouses near the old town to larger properties on the outskirts. Staying close to the temple saves time but may be busy, while staying outside the centre is quieter and often cheaper. Book early for festival periods and check whether your room has air conditioning, since summers are hot."),
        P("Ask the hotel about vehicle access. Some areas restrict cars, and a short walk or shuttle ride may be needed."),
      ],
    },
    {
      h2: "Planning for Crowds and Queues",
      blocks: [
        P("Ayodhya receives large numbers of visitors, especially at weekends and festivals. Start early, carry water and a small umbrella for sun, and be prepared for queues. Elders and children may need breaks, so choose a hotel with easy access and ask about wheelchair help."),
        P("If you can, visit on a weekday, and keep your schedule flexible, as security rules can change at short notice."),
      ],
    },
    {
      h2: "Other Ways to Extend the Golden Triangle",
      blocks: [
        P("From Ayodhya, [Varanasi](/golden-triangle-with-varanasi-cab) is the natural next stop. For temples in the plains, see [Khajuraho](/golden-triangle-with-khajuraho-cab). For the river towns of the north, read about [Haridwar](/golden-triangle-with-haridwar-cab) and [Rishikesh](/golden-triangle-with-rishikesh-cab)."),
      ],
    },
    {
      h2: "How to Book the Golden Triangle Tour with Ayodhya",
      blocks: [
        OL(
          "Send your dates and the size of your party through the form, WhatsApp or +91-9792-000-555.",
          "A quote in writing comes back, showing the car, total kilometres and separate extras.",
          "Say yes and pay the advance to reserve the vehicle.",
          "You get the driver's contact and the car number ahead of time.",
        ),
        P("Our [private car with driver](/golden-triangle-private-car-with-driver) page describes how it runs, and the [Terms & Conditions](/terms-conditions) list the cancellation policy."),
      ],
    },
  ],
  faqs: [
    FAQ("How far is Ayodhya from Lucknow?", "About 135–140 km, a drive of around three hours."),
    FAQ("Can we reach Ayodhya by car from Delhi in one day?", "It is a very long road drive. This plan splits it over Jaipur, Agra and Lucknow."),
    FAQ("Do we need to register for the Ram temple?", "Rules are set by the temple trust and change; check the official channels before you travel."),
    FAQ("What does the trip cost in a sedan?", `On distance alone, a sedan is around ${sedanRange(1150, 1300)}, before extras.`),
    FAQ("What does it cost in an Ertiga?", `About ${ertigaRange(1150, 1300)} on distance alone.`),
    FAQ("Can we end the trip at Lucknow airport?", "Yes, and the quote then reflects that end point."),
    FAQ("Can we add Varanasi?", "Yes. It is about 200 km from Ayodhya."),
    FAQ("Is the trip suitable for elders?", "Yes, but temple queues involve standing, so plan breaks and ask about assisted entry."),
    FAQ("When are the crowds least?", "Weekdays outside major festivals."),
    FAQ("Can we reverse the route?", "Yes. We can start with Lucknow and Ayodhya and finish at Delhi."),
    FAQ("Is the Taj open on Fridays?", "No. We plan Agra around that."),
    FAQ("Does the driver stay for the whole trip?", "Yes, you will travel with a single driver and a single car."),
  ],
  related: ["golden-triangle-5-days", "golden-triangle-6-days", "golden-triangle-with-lucknow-cab", "golden-triangle-with-varanasi-cab", "agra-to-jaipur-taxi", "golden-triangle-innova-crysta-taxi", "golden-triangle-private-car-with-driver", "golden-triangle-airport-transfer"],
  conclusion: "Ayodhya adds a pilgrimage to the Golden Triangle through a fast eastern expressway: seven days, one car and driver, about 1,150–1,300 km and the Saryu aarti at the end. Give us your travel dates and group size, and a written quote follows.",
}
