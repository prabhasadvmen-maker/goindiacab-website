import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO } from "@/src/data/enUsCluster/photos"
import { WA } from "@/src/data/enUsCluster/shared"

// Fares are the published Delhi–Amritsar route fares used on /delhi-to-amritsar-cab-service.
export const amritsar: ClusterPage = {
  slug: "golden-temple-amritsar-trip",
  navTitle: "Golden Temple Amritsar trip",
  navNote: "Car, train or flight, temple etiquette, langar and the border ceremony",
  metaTitle: "Golden Temple Amritsar Trip from Delhi – ₹8,896",
  metaDescription: "Singapore visitors: plan a Golden Temple trip. Delhi–Amritsar car from ₹8,896, 3-day plan, temple etiquette, langar and Attari border tips.",
  h1: "Golden Temple Amritsar Trip",
  h1Tagline: "A Singapore Family's Guide by Road from Delhi",
  ctaHeading: "Arrange your Amritsar car",
  primaryKeyword: "golden temple amritsar",
  intro: "**Sri Harmandir Sahib**, known around the world as the Golden Temple, draws Sikhs and visitors of every background. Singapore's Sikh and Punjabi families often build a whole journey around it. Here is how to reach it from Delhi, what to do on arrival and how to behave with respect. [Message us your dates](" + WA + ").",
  quick: {
    q: "How do I visit the Golden Temple from Singapore?",
    a: "Fly to **Delhi** or directly towards Amritsar where a flight suits you. From Delhi, Amritsar is about **454 km**, **7 to 9 hours** by road. A one-way sedan is **₹8,896** and a two-day round trip **₹13,024**. Entry to the Golden Temple is free for everyone; cover your head and remove your shoes.",
  },
  photos: [PHOTO.besideCar, PHOTO.airportWelcome, PHOTO.airportTempo],
  photoAt: [2, 10],
  sections: [
    {
      heading: "Why the Golden Temple draws visitors",
      blocks: [
        p("The gurdwara sits in the middle of a broad sacred pool, the Amrit Sarovar, from which the city takes its name. A causeway leads to the sanctum, where the Guru Granth Sahib is attended with continuous kirtan. People walk the marble path around the water slowly, sit on the steps and listen."),
        p("Its doors are open to all, a principle shown by entrances on every side. You need no ticket, no invitation and no particular faith. What you do need is the willingness to follow a few simple rules of respect."),
        p("For many Sikh families from Singapore, the visit marks a wedding, a new child, a recovery or simply a homecoming to roots. For other travellers, it is often the most calming morning of an India trip."),
      ],
    },
    {
      heading: "Getting there: car, train or flight",
      blocks: [
        table(
          ["Way", "Time from Delhi", "Good", "Less good"],
          [
            ["Private car", "7–9 hours", "Door to door, stops as you like, luggage stays with you", "A long day"],
            ["Fast train", "About 6 hours plus transfers", "Comfortable, no driving fatigue", "Seats sell out; transfers at both ends"],
            ["Domestic flight", "About 1 hour in the air", "Fastest", "Airport time; fares vary"],
            ["Overnight bus", "Around 9 hours", "Cheap", "Poor sleep; not ideal for elders"],
          ],
          "Some international and regional flights also reach Amritsar. Check current schedules from Singapore."
        ),
        p("If Amritsar is your only destination and you can fly straight there, do that and hire a local car. If you are landing in Delhi, have family on the way in Punjab or Haryana, or travel with elders and many bags, the car is often the least tiring choice despite the hours."),
      ],
    },
    {
      heading: "Delhi to Amritsar car fares",
      blocks: [
        table(
          ["Vehicle", "One way", "Two-day round trip"],
          [
            ["Sedan", "₹8,896", "₹13,024"],
            ["Ertiga", "₹9,849", "₹15,884"],
            ["Innova Crysta", "₹11,756", "₹20,651"],
          ],
          "Published route fares. Check what is included in your written quote; tolls, parking, state entry tax and night charges may be extra."
        ),
        p("A one-way fare is more than half the round trip because the car has to return. If you are coming back to Delhi within a couple of days, the round trip is usually the better value. If you fly home or onward from Amritsar, book one way."),
        p("Route details are on our [Delhi to Amritsar cab service](/delhi-to-amritsar-cab-service) page. For local use inside a longer trip, see [private driver cost in India](/en-sg/private-driver-in-india-cost)."),
      ],
    },
    {
      heading: "The drive: route and stops",
      blocks: [
        p("The road runs north out of Delhi through Haryana and across Punjab, passing Panipat, Karnal, Ambala, Ludhiana and Jalandhar. It is a major national highway with frequent places to eat. The well-known roadside dhabas around Murthal and along the Punjab stretch are a treat in themselves."),
        table(
          ["Stage", "Roughly", "Possible break"],
          [
            ["Delhi to Karnal", "2.5 hours", "Breakfast paratha at a highway dhaba"],
            ["Karnal to Ambala", "1.5 hours", "Short tea stop"],
            ["Ambala to Ludhiana", "2 hours", "Lunch"],
            ["Ludhiana to Amritsar", "2.5 hours", "Stretch near Jalandhar"],
          ],
          "Approximate; city edges and roadworks can add time."
        ),
        p("Leave by 6 or 7 AM to reach Amritsar in the afternoon and see the temple at dusk the same day. In December and January, morning fog in Haryana and Punjab can slow the start considerably."),
        h3("Stops on the way for Sikh families"),
        p("Some families stop at historic gurdwaras along the route, or make a detour to Anandpur Sahib on the return. Each detour adds hours and kilometres, so mention them when you ask for a quote."),
      ],
    },
    {
      heading: "A three-day plan from Delhi",
      blocks: [
        table(
          ["Day", "Morning", "Afternoon and evening"],
          [
            ["1", "Leave Delhi early", "Arrive, rest, evening at the Golden Temple"],
            ["2", "Early darshan and langar; Jallianwala Bagh", "Attari border ceremony"],
            ["3", "Partition Museum or old city food walk", "Drive back to Delhi"],
          ],
          "With two days only, drop day three's sights and leave after breakfast."
        ),
        p("A four-day plan is kinder to elders: it leaves a free afternoon and allows a visit to Tarn Taran or relatives in nearby villages. Families with a Punjabi home village often use the same car for that day."),
      ],
    },
    {
      heading: "Golden Temple etiquette",
      blocks: [
        ol(
          "Cover your head at all times inside the complex. Scarves are available if you forget.",
          "Remove shoes and socks and leave them at the free shoe counter.",
          "Wash your hands and walk through the shallow foot bath at the entrance.",
          "Dress modestly, with shoulders and legs covered.",
          "Carry no tobacco or alcohol, and do not arrive under their influence.",
          "Sit cross-legged on the floor where seating is on the ground; do not point feet towards the sanctum.",
          "Photograph only where permitted, and never inside the sanctum."
        ),
        p("Volunteers will gently correct a mistake. Take it in the spirit it is offered. Children are welcome; explain the rules to them on the drive so that the visit is relaxed."),
        h3("Karah parshad"),
        p("Visitors may receive karah parshad, a sweet offered in the gurdwara. Accept it with both hands cupped. It is shared without distinction, which is rather the point."),
      ],
    },
    {
      heading: "Langar and seva",
      blocks: [
        p("The langar at the Golden Temple serves a free vegetarian meal to enormous numbers of people every day, seated together in rows regardless of wealth, faith or background. It is one of the most memorable experiences of the visit."),
        p("Take only what you will eat, wait for others in your row and return your plate to the washing area. If you wish to help, volunteers can join in serving, washing or preparing food for a while. Seva is not a photo opportunity; put the phone away while you take part."),
        p("A donation is never required. Those who wish to give can do so at the official counters."),
      ],
    },
    {
      heading: "When to go inside: day, night and crowds",
      blocks: [
        table(
          ["Time", "Atmosphere"],
          [
            ["Before sunrise", "Cool, devotional, opening ceremonies"],
            ["Morning", "Bright gold and reflections; queue to the sanctum grows"],
            ["Midday", "Hot marble in summer; walk on the mats"],
            ["Evening and night", "The temple glows over the water; many visitors' favourite"],
          ],
          "Sundays, holidays and Gurpurab days are far busier."
        ),
        p("The queue along the causeway can take from several minutes to more than an hour. Elderly or disabled visitors should ask volunteers about assistance. If time is short, you can still walk the parikrama around the pool and listen to the kirtan without joining the queue."),
      ],
    },
    {
      heading: "Jallianwala Bagh and the Partition Museum",
      blocks: [
        p("A short walk from the temple, **Jallianwala Bagh** is the garden where British-led troops fired on a crowd in April 1919. It is now a memorial. Visit quietly; the bullet marks on the walls need no commentary."),
        p("The **Partition Museum** nearby records the division of 1947 through letters, objects and the voices of those who lived through it. Many families in Singapore with Punjabi roots find a connection here. Check opening days before you go, as museums usually close one day a week."),
      ],
    },
    {
      heading: "The Attari border ceremony",
      blocks: [
        p("About 30 km from the city, at the Attari–Wagah border with Pakistan, the daily retreat ceremony draws large crowds to watch soldiers lower the flags. The atmosphere is loud and patriotic."),
        p("The start time changes with the season, and arrangements have been altered at times for security reasons. Confirm that the ceremony is running and at what hour on the day, with your hotel or driver. Plan to reach well in advance to get a seat, carry your **passport**, and expect restrictions on bags."),
        table(
          ["Tip", "Why"],
          [
            ["Leave Amritsar early in the afternoon", "Parking and security queues are long"],
            ["Carry passports", "Foreign visitors may be asked for them"],
            ["Travel light", "Large bags are not permitted"],
            ["Take water and a hat", "Open seating in the sun"],
            ["Agree a meeting point with the driver", "Thousands leave at once"],
          ],
          "Rules are set by the border authorities and can change."
        ),
      ],
    },
    {
      heading: "What to eat in Amritsar",
      blocks: [
        p("Amritsar takes food seriously. Stuffed kulcha with chickpeas, thick lassi, jalebi and, for those who eat meat, the city's fish and chicken dishes are all popular. Vegetarians are exceptionally well served."),
        p("Choose busy places where food is cooked in front of you, drink sealed water and go easy on the first day, especially if you have just arrived from Singapore. Your driver will know a few reliable addresses, though you are free to choose your own."),
      ],
    },
    {
      heading: "Weather and what to wear",
      blocks: [
        p("Punjab has sharper seasons than anything Singapore offers. Winter mornings can be close to freezing and foggy, and marble underfoot feels icy. Summer afternoons can pass 40°C, when the same marble burns. October to March is the usual visiting season."),
        ol(
          "A head scarf or patka for everyone, including children.",
          "Layers and warm socks for winter; remove socks at the entrance.",
          "Loose cotton clothes and sunscreen for summer.",
          "Slip-on shoes, since you will take them off often.",
          "A small cloth bag to carry wet or spare items."
        ),
      ],
    },
    {
      heading: "Where to stay near the temple",
      blocks: [
        p("Staying within walking distance lets you return for the early morning or late night without a car. The lanes near the complex restrict vehicles, so ask your hotel where guests are dropped."),
        table(
          ["Area", "Good for", "Consider"],
          [
            ["Walking distance of the temple", "Early and late visits", "Narrow lanes, limited parking"],
            ["Ranjit Avenue and newer areas", "Modern hotels, easy parking", "A short drive each visit"],
            ["Near the airport", "Early flights", "Far from the old city"],
          ],
          "The temple also runs sarais (pilgrim rest houses); ask at the official counters about current rules for foreign visitors."
        ),
        p("Tell us the hotel name in advance so that the driver can plan the drop and the overnight parking."),
      ],
    },
    {
      heading: "Visiting family in Punjab",
      blocks: [
        p("Many Singaporeans of Punjabi origin combine the temple with a few days among relatives in Jalandhar, Ludhiana, Hoshiarpur, Moga or villages between. One car and one driver for the whole loop avoids arranging transport in each place."),
        p("Send the villages or addresses and the days you want to spend at each. We quote by distance and days. See also [Delhi to Jalandhar](/delhi-to-jalandhar-cab-service) and [Delhi to Ludhiana](/delhi-to-ludhiana-cab-service)."),
        p("If relatives are lending you their home, mention that there is no need for a hotel for those nights, but tell us where the driver may park."),
      ],
    },
    {
      heading: "Visas and arrival",
      blocks: [
        p("Singapore citizens need an Indian visa before flying. The fee, timing and arrival card are covered in our [India visa guide for Singaporeans](/en-sg/india-visa-first-trip-guide-for-singaporeans). OCI card holders travel with their card and linked passport."),
        p("Check that your port of entry is on the e-Visa list before booking a flight that enters India at an airport other than Delhi. On a late-night arrival in Delhi, sleep before setting off; an eight-hour drive straight after a flight is hard on everyone."),
      ],
    },
    {
      heading: "Elders, children and wheelchairs",
      blocks: [
        p("The complex is welcoming, but it involves bare feet, wet patches, steps at the entrances and long stretches of standing. A few arrangements make a large difference."),
        ol(
          "Ask volunteers about wheelchair help and the assisted entrance to the sanctum queue.",
          "Visit early in the morning or later at night when crowds are thinner.",
          "Hold hands near the pool; the marble edge can be slippery.",
          "Let elders rest under the covered walkways while others queue.",
          "Plan the drive with a stop every two to three hours."
        ),
        p("For travellers with limited mobility, the Innova Crysta is easier to get into than a low sedan. If a grandparent finds nine hours in a car too much, consider a flight for them and a car for the rest with the luggage."),
      ],
    },
    {
      heading: "Gurpurab and festival visits",
      blocks: [
        p("On Guru Nanak's birth anniversary, Vaisakhi and Diwali, which Sikhs also mark as Bandi Chhor Divas, the temple is lit and decorated and the city fills. It is unforgettable and very crowded."),
        p("If you want to be there on such a day, fix flights, rooms and the car months ahead, expect road restrictions near the old city and be ready to walk the last stretch. If you want quiet, choose an ordinary weekday instead. Festival dates follow the religious calendar, so check them for your year before booking."),
      ],
    },
    {
      heading: "Mistakes to avoid",
      blocks: [
        ol(
          "Planning Delhi to Amritsar and back in a single day.",
          "Arriving on a major festival without a room booked.",
          "Assuming the border ceremony time from an old blog.",
          "Forgetting passports on the day of the border visit.",
          "Leaving fog delay out of a winter schedule.",
          "Booking a flight home too close to the drive back."
        ),
        p("A spare half day solves most of these. If you have one free day in Delhi and wish to stay closer, the [Taj Mahal day trip](/en-sg/taj-mahal-day-trip-from-delhi) is the more practical outing."),
      ],
    },
    {
      heading: "Combining Amritsar with other journeys",
      blocks: [
        p("From Amritsar some travellers continue to the hills of Himachal, such as Dharamshala, or return through Anandpur Sahib and Chandigarh. Others add [Haridwar](/en-sg/char-dham-yatra-from-singapore) and Rishikesh, or end with the [Golden Triangle](/en-sg/golden-triangle-tour-with-driver-from-singapore). Each addition changes the distance and days, so send the full wish list and we will say what fits."),
      ],
    },
    {
      heading: "How to book",
      blocks: [
        ol(
          "Send travel dates, number of travellers and bags.",
          "Say whether you need one way or a return, and any stops.",
          "Receive a written fare with inclusions.",
          "Pay the advance to confirm.",
          "Get driver and car details before pickup."
        ),
        p("Our main [Delhi taxi with driver for Singapore travellers](/en-sg/private-car-with-driver-delhi-india) page covers airport pickups and local packages."),
      ],
    },
  ],
  faqs: [
    { question: "Is the Golden Temple open to non-Sikhs?", answer: "Yes. People of every faith and nationality are welcome. Follow the rules on head covering, footwear and conduct." },
    { question: "Is there an entry fee?", answer: "No. Entry, the shoe counter and the langar are free." },
    { question: "How far is Amritsar from Delhi?", answer: "About 454 km by road, usually 7 to 9 hours." },
    { question: "What is the taxi fare from Delhi to Amritsar?", answer: "A sedan is ₹8,896 one way and ₹13,024 for a two-day round trip. Ertiga and Innova Crysta cost more." },
    { question: "Can I visit Amritsar in one day from Delhi?", answer: "Not comfortably by road. It needs at least one night. A day trip is possible only with suitable flights." },
    { question: "What should I wear?", answer: "Modest clothes with shoulders and legs covered, and a head covering for everyone." },
    { question: "Can I take photos?", answer: "Photography is allowed in parts of the outer complex but not inside the sanctum. Follow signs and volunteers." },
    { question: "How long should I spend at the temple?", answer: "At least two to three hours, including langar. Many visitors return at night." },
    { question: "Is the Attari ceremony held every day?", answer: "It is normally daily, but timing and arrangements can change. Confirm on the day." },
    { question: "Can elderly parents manage the drive?", answer: "Usually, with an Innova Crysta and regular breaks. Flying may be better for anyone who cannot sit for long." },
    { question: "Is the food at langar vegetarian?", answer: "Yes. It is a simple vegetarian meal served to all." },
    { question: "Can the same driver take us to our village?", answer: "Yes. Share the addresses when you ask for a quote and we include the distance and days." },
  ],
  related: [],
}
