import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO } from "@/src/data/enUsCluster/photos"
import { WA, outstationRatesTable } from "@/src/data/enUsCluster/shared"

export const jaipur: ClusterPage = {
  slug: "jaipur-rajasthan-road-trip",
  navTitle: "Jaipur and Rajasthan road trip",
  navNote: "Delhi to Jaipur by car, forts, bazaars and longer Rajasthan loops",
  metaTitle: "Jaipur & Rajasthan Road Trip from Delhi – ₹11/km",
  metaDescription: "Road trip from Delhi to Jaipur and Rajasthan for Singapore travellers: drive times, 2 to 10 day routes, car rates from ₹11/km and fort tips.",
  h1: "Jaipur and Rajasthan Road Trip",
  h1Tagline: "Forts, Palaces and Open Road from Delhi",
  ctaHeading: "Plan your Rajasthan drive",
  primaryKeyword: "rajasthan tour with private driver",
  intro: "Rajasthan is the India of hill forts, painted gateways, camel carts and bright turbans, and it begins only a few hours from Delhi. With your own car and driver you can spend a long weekend in **Jaipur** or ten days crossing the desert. [Tell us your dates](" + WA + ") and we will shape the route.",
  quick: {
    q: "How long does it take to drive from Delhi to Jaipur?",
    a: "Delhi to Jaipur is about **280 km** and usually takes **5 to 6 hours**, longer in peak traffic. A private car is billed from **₹11 per km** for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta, with tolls, parking, state tax and driver allowance listed separately. **Two nights** in Jaipur is a good first visit.",
  },
  photos: [PHOTO.amberSteps, PHOTO.turban, PHOTO.camel],
  photoAt: [3, 9],
  sections: [
    {
      heading: "Why Rajasthan works for a trip from Singapore",
      blocks: [
        p("Singapore is compact, green and modern. Rajasthan is nearly the opposite: huge distances, dry hills, forts that took generations to build and old cities painted in one colour. That contrast is why it rewards even a short visit."),
        p("It also works practically. The flight to Delhi is under six hours, Jaipur is a comfortable drive from there and the time difference of two and a half hours causes little jet lag. A three-night extension to a [business trip](/en-sg/delhi-business-travel-airport-transfer) is enough to see the capital of the state."),
        p("Travellers with more leave can string together **Jaipur, Pushkar, Jodhpur, Jaisalmer and Udaipur**, keeping one driver throughout and sleeping somewhere different every night or two."),
      ],
    },
    {
      heading: "Delhi to Jaipur: the drive",
      blocks: [
        table(
          ["Stage", "Roughly", "Notes"],
          [
            ["Delhi to Gurgaon exit", "45–90 minutes", "Heaviest traffic of the day"],
            ["Highway through Haryana", "1.5–2 hours", "Breakfast or lunch stop"],
            ["Across Rajasthan to Jaipur", "2–2.5 hours", "Hills appear near Amber"],
          ],
          "About 280 km in total. A newer expressway route may be faster depending on your start point."
        ),
        p("Start before 7 AM and you reach Jaipur by lunch. Ask your driver which road he prefers that day; congestion and roadworks change the answer. For the published route page, see [Delhi to Jaipur cab](/delhi-to-jaipur-cab)."),
        h3("Coming from the airport"),
        p("If you land in the morning, you can drive straight to Jaipur from Terminal 3. If you land at night, stay in Delhi or Aerocity and leave after breakfast. A tired arrival is a poor moment for a long drive."),
      ],
    },
    {
      heading: "Car rates and a worked estimate",
      blocks: [
        outstationRatesTable(),
        p("A round trip to Jaipur is about **560 km** before local running. At the base rate that is roughly **₹6,200** in a sedan, **₹7,800** in an Ertiga and **₹9,000** in an Innova Crysta. Add local sightseeing distance, driver allowance, tolls, parking, state entry tax and GST. A daily minimum distance may apply on multi-day hire."),
        p("Ask for the whole trip in one written quote. It is easier to compare than a low per-km figure followed by surprises. Our [private driver cost guide](/en-sg/private-driver-in-india-cost) explains every charge."),
      ],
    },
    {
      heading: "Two days in Jaipur",
      blocks: [
        table(
          ["When", "Plan"],
          [
            ["Day 1 morning", "Amber Fort early, before heat and crowds"],
            ["Day 1 afternoon", "Jal Mahal viewpoint, Nahargarh or Jaigarh"],
            ["Day 1 evening", "Sunset over the city, dinner"],
            ["Day 2 morning", "City Palace and Jantar Mantar"],
            ["Day 2 afternoon", "Hawa Mahal, Albert Hall, bazaars"],
            ["Day 2 evening", "Cultural village dinner or a quiet rooftop"],
          ],
          "Check weekly closing days and current ticket prices before visiting."
        ),
        p("**Amber Fort** is the highlight for most visitors: gates, courtyards, a mirrored hall and views over the walls that climb the ridges. Wear shoes with grip, as ramps are steep in places. A licensed guide brings the palace rooms to life."),
        p("In the old city, the **City Palace**, the stone instruments of **Jantar Mantar** and the latticed face of **Hawa Mahal** are close together. Your driver drops you at one end and collects you at the other, which saves retracing your steps in the sun."),
      ],
    },
    {
      heading: "Jaipur's bazaars and shopping",
      blocks: [
        table(
          ["Buy", "Where to look", "Check"],
          [
            ["Block-printed cotton", "Old city bazaars and Sanganer", "Colour fastness"],
            ["Blue pottery", "Craft stores", "Packing for the flight"],
            ["Jewellery and gemstones", "Established shops with invoices", "Certification; be cautious of \"investment\" offers"],
            ["Mojari footwear", "Bazaar stalls", "Fit; they soften slowly"],
            ["Quilts", "Textile shops", "Weight and volume in your luggage"],
          ],
          "Prices are often negotiable in bazaars."
        ),
        p("A common scheme in tourist cities asks visitors to carry gems abroad for a promised profit. It is a scam. Decline any such offer. Buy what you like, keep receipts and check what you may bring into Singapore."),
        p("Tell your driver if you do not want shop visits. Our bookings do not require any."),
      ],
    },
    {
      heading: "Stops between Jaipur and elsewhere",
      blocks: [
        table(
          ["From Jaipur to", "Distance", "Drive", "Worth knowing"],
          [
            ["Pushkar and Ajmer", "about 150 km", "3 hours", "Lake town and the Ajmer Sharif dargah"],
            ["Ranthambore", "about 160 km", "3–4 hours", "Tiger safaris in season, permits needed"],
            ["Agra", "about 240 km", "4–5 hours", "Fatehpur Sikri on the way"],
            ["Jodhpur", "about 340 km", "5–6 hours", "Mehrangarh Fort, blue lanes"],
            ["Udaipur", "about 400 km", "6–7 hours", "Lakes and palaces"],
            ["Jaisalmer", "about 560 km", "9–10 hours", "Desert; break at Jodhpur"],
          ],
          "Approximate road distances."
        ),
        p("Route pages for further legs include [Delhi to Pushkar](/delhi-to-pushkar-cab-service), [Delhi to Jodhpur](/delhi-to-jodhpur-cab-service) and [Delhi to Udaipur](/delhi-to-udaipur-cab-service)."),
      ],
    },
    {
      heading: "Longer itineraries: 5, 7 and 10 days",
      blocks: [
        h3("Five days: Jaipur and Pushkar"),
        table(
          ["Day", "Route"],
          [
            ["1", "Delhi to Jaipur"],
            ["2", "Jaipur sightseeing"],
            ["3", "Jaipur to Pushkar, via Ajmer"],
            ["4", "Pushkar morning, return to Jaipur"],
            ["5", "Jaipur to Delhi"],
          ]
        ),
        h3("Seven days: Jaipur, Jodhpur and Udaipur"),
        table(
          ["Day", "Route"],
          [
            ["1", "Delhi to Jaipur"],
            ["2", "Jaipur"],
            ["3", "Jaipur to Jodhpur"],
            ["4", "Jodhpur"],
            ["5", "Jodhpur to Udaipur via Ranakpur"],
            ["6", "Udaipur"],
            ["7", "Fly from Udaipur to Delhi, or drive on"],
          ]
        ),
        h3("Ten days: add Jaisalmer"),
        p("Insert Jaisalmer after Jodhpur, with two nights for the living fort, the merchant mansions and an evening on the dunes. This is the version for people who enjoy the road; some days are five hours or more behind the windscreen."),
      ],
    },
    {
      heading: "Choosing a vehicle for Rajasthan",
      blocks: [
        table(
          ["Group", "Car", "Note"],
          [
            ["2 travellers", "Sedan", "Fine on main highways"],
            ["3–4 with big bags", "Ertiga", "More boot flexibility"],
            ["Family with elders", "Innova Crysta", "Best comfort over many days"],
            ["Extended family", "Tempo Traveller", "Everyone together"],
          ],
          "On a week-long tour, the extra comfort matters more than on a single day."
        ),
        p("All long-distance days are easier with strong air-conditioning and space to stretch. If you are choosing between two sizes, take the larger one."),
      ],
    },
    {
      heading: "Seasons: when to go",
      blocks: [
        table(
          ["Months", "Conditions", "Verdict"],
          [
            ["October to March", "Pleasant days; cold desert nights in mid-winter", "Best time"],
            ["April to June", "Severe heat, often above 40°C", "Only with early starts and indoor afternoons"],
            ["July to September", "Monsoon; greener south, humid", "Udaipur can be lovely"],
          ],
          "General patterns."
        ),
        p("The Singapore year-end holiday falls in peak season, so book hotels and car early. June holidays coincide with the hottest weeks; if that is your only window, keep sightseeing to mornings and evenings."),
      ],
    },
    {
      heading: "Heritage stays and where to sleep",
      blocks: [
        p("Part of the pleasure of Rajasthan is sleeping in converted havelis and palaces, from modest family-run houses to grand hotels. They add character that a standard room cannot."),
        ol(
          "Check whether a car can reach the door; old lanes can be too narrow.",
          "Ask about stairs, lifts and hot water.",
          "Confirm cancellation terms before paying.",
          "Tell us the hotel names so overnight parking and pickups are planned."
        ),
        p("In Jaipur, a stay near the old city puts bazaars within reach, while properties on the Amber road are quieter and nearer the fort."),
      ],
    },
    {
      heading: "Food, including for special diets",
      blocks: [
        p("Rajasthani cooking is hearty: dal baati churma, gatte ki sabzi, ker sangri and sweets such as ghevar. Meat dishes such as laal maas are fiery even by Singapore standards. Vegetarian and Jain meals are widely available, and halal restaurants can be found in the larger cities and around Ajmer."),
        p("Eat hot, freshly cooked food on the road and carry sealed water. Ask your driver to stop at established highway restaurants rather than the first stall."),
      ],
    },
    {
      heading: "Safety and good sense on a multi-day tour",
      blocks: [
        ol(
          "Wear seat belts, front and back.",
          "Avoid driving after dark on rural highways.",
          "Keep passports and cash with you, not in the parked car overnight.",
          "Agree the next day's start time before the driver leaves.",
          "Be firm and polite with touts at fort entrances.",
          "Save the helpline and the driver's number."
        ),
        p("Drivers need proper rest on a long tour. An itinerary that finishes by early evening is safer and more enjoyable than one that squeezes in an extra town."),
      ],
    },
    {
      heading: "Weddings in Rajasthan",
      blocks: [
        p("Palace weddings in Jaipur, Udaipur and Jodhpur draw guests from Singapore. Guests often need airport pickups timed to different flights and transfers between hotel and venue."),
        p("Send the event schedule and guest numbers. We can arrange several cars or Tempo Travellers, and quote sightseeing days before or after the celebrations. Carry your venue's exact name and map pin; many properties have similar names."),
      ],
    },
    {
      heading: "Jaipur beyond the usual list",
      blocks: [
        p("If you have a third day, or have visited before, the city has quieter pleasures that fit easily around a car."),
        table(
          ["Place", "What it is", "Best time"],
          [
            ["Panna Meena ka Kund", "A geometric stepwell near Amber", "Early morning"],
            ["Galtaji", "Temple tanks in a rocky gorge", "Late afternoon"],
            ["Sisodia Rani Garden", "Terraced garden with painted pavilions", "Cool hours"],
            ["Sanganer", "Block printing and handmade paper workshops", "Working hours"],
            ["Nahargarh", "Ridge fort with a wide city view", "Sunset"],
          ],
          "Access rules and timings vary; check locally."
        ),
        p("Cooking classes, block-printing sessions and early morning walks through the flower market are popular with families who prefer doing to looking. Book these directly and tell us the address and time."),
      ],
    },
    {
      heading: "Travelling with children and grandparents",
      blocks: [
        p("Rajasthan is kind to children who like stories of kings and hard on those who are asked to walk in the midday sun. Plan one major sight each morning and something lighter later."),
        ol(
          "Carry hats, sunscreen and refillable water bottles.",
          "Let children choose one activity each day, such as a puppet show or a camel cart.",
          "Use the permitted vehicle drop at forts to cut climbing for elders.",
          "Choose hotels with a pool or garden for the afternoon break.",
          "Keep a small medical kit in the car."
        ),
        p("Animal rides are offered at several places. Many families now prefer to skip elephant rides for welfare reasons and walk or take a vehicle up to the fort. Decide as a family before you arrive at the foot of the hill."),
      ],
    },
    {
      heading: "What to pack for a desert and fort trip",
      blocks: [
        table(
          ["Item", "Why"],
          [
            ["Closed, grippy shoes", "Steep ramps and worn stone"],
            ["Light long sleeves", "Sun protection and temple visits"],
            ["Warm layer", "Desert nights in winter are cold"],
            ["Scarf", "Dust, sun and head covering"],
            ["Plug adapter", "Indian sockets differ from Singapore's"],
            ["Soft bag for purchases", "Jaipur has a way of filling suitcases"],
          ],
          "Laundry is available at most hotels, so pack modestly."
        ),
      ],
    },
    {
      heading: "A day with your driver on tour",
      blocks: [
        p("On a multi-day trip the driver becomes a steady part of the journey. He manages the route, parking and timing, and can suggest where to stop for lunch. He is not a monument guide, and he usually does not enter the forts with you."),
        p("Each evening, agree the next start time and the first destination. Each morning, check that bags are loaded and nothing is left in the room. If you want to change the plan, say so early; adding a town changes the distance and possibly the fare, and you should hear the new figure before agreeing."),
        p("Arrange your own dinner outings with a clear return time. A driver who has been on the road since dawn should not be waiting outside a restaurant at midnight and then driving six hours the next day."),
      ],
    },
    {
      heading: "Before you book: visa, money and flights",
      blocks: [
        p("Apply for your e-Visa in good time using our [India visa guide for Singaporeans](/en-sg/india-visa-first-trip-guide-for-singaporeans). Carry some rupees in small notes for tips and entry counters that prefer cash."),
        p("Decide early whether you return to Delhi by road or fly out of Jaipur or Udaipur. An open-jaw plan saves a long drive, but check baggage allowances on domestic connections, which are often lower than on your international ticket."),
        p("If time allows only one extra stop, add the [Taj Mahal](/en-sg/taj-mahal-day-trip-from-delhi): the [Golden Triangle guide](/en-sg/golden-triangle-tour-with-driver-from-singapore) joins Delhi, Agra and Jaipur."),
      ],
    },
    {
      heading: "How to book your road trip",
      blocks: [
        ol(
          "Send arrival and departure details and the number of travellers.",
          "List the towns you want, or how many days you have.",
          "Receive a day-by-day route with a written fare basis.",
          "Adjust the plan, then pay the advance.",
          "Receive driver and car details before travel."
        ),
        p("For airport pickups and local packages in Delhi, see the [Delhi taxi with driver for Singapore travellers](/en-sg/private-car-with-driver-delhi-india) page."),
      ],
    },
  ],
  faqs: [
    { question: "How far is Jaipur from Delhi?", answer: "About 280 km by road, usually 5 to 6 hours." },
    { question: "How much is a car from Delhi to Jaipur and back?", answer: "Distance charges are about ₹6,200 in a sedan for 560 km, before local running, allowance, tolls, parking, state tax and GST. Ask for a written quote." },
    { question: "How many days do I need for Rajasthan?", answer: "Three for Jaipur, seven for Jaipur, Jodhpur and Udaipur, and ten or more to include Jaisalmer." },
    { question: "Can I visit Jaipur in one day from Delhi?", answer: "It is possible but means ten to twelve hours on the road. Stay at least one night." },
    { question: "Is Rajasthan safe for families?", answer: "Generally yes, with normal care: use a reliable driver, avoid night drives and ignore touts." },
    { question: "What is the best month to visit?", answer: "November and February are especially comfortable." },
    { question: "Can one driver stay for the whole tour?", answer: "Yes. Multi-day bookings normally keep the same car and driver." },
    { question: "Do I need to arrange the driver's room?", answer: "Outstation driver allowance covers this unless your quote says otherwise." },
    { question: "Can the trip end in Udaipur or Jodhpur?", answer: "Yes. Ask for a one-way arrangement and check your onward flight." },
    { question: "Are hotels and tickets included?", answer: "No. The fare covers the car and driver." },
    { question: "Is a guide necessary at Amber Fort?", answer: "Not necessary, but a licensed guide adds a lot. Agree the fee first." },
    { question: "Can we stop in Ajmer on the way?", answer: "Yes. Ajmer pairs naturally with Pushkar; add the stop to your quote." },
  ],
  related: [],
}
