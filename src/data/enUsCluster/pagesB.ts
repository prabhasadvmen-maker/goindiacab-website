import { p, h3, ol, table, type ClusterPage } from "./types"
import { PHOTO, TPH } from "./photos"
import { WA, outstationRatesTable } from "./shared"

export const pagesB: ClusterPage[] = [
  // 3 ─────────────────────────────────────────────────────────────
  {
    slug: "golden-triangle-private-driver-for-us-travelers",
    navTitle: "Golden Triangle private driver",
    navNote: "A six-day Delhi, Agra and Jaipur loop with one driver, plus shorter and longer versions",
    metaTitle: "Golden Triangle Private Driver for US Travelers – 4, 6 and 8 Days",
    metaDescription: "Plan a Golden Triangle trip by private car: a six-day route through Delhi, Agra and Jaipur with distances, timing, costs and tips for US travelers.",
    h1: "Golden Triangle Private Driver for US Travelers",
    h1Tagline: "Delhi, Agra and Jaipur",
    ctaHeading: "Plan your Golden Triangle with one driver",
    primaryKeyword: "Golden Triangle private driver",
    intro: "Delhi, Agra and Jaipur form a loop of about 750 km that most first-time visitors choose, because it packs the Red Fort, the Taj Mahal and Amber Fort into one trip. With a private driver you set the pace, keep your luggage in the car and avoid the fixed schedule of a bus tour. This guide lays out a six-day plan and shows how to shorten or stretch it.",
    quick: {
      q: "How many days do I need for the Golden Triangle?",
      a: "Most travelers from the US take **five to six days**: two in Delhi, one for Agra and the Taj Mahal, and two in Jaipur, with a final drive to the airport. Four days is possible but rushed, and eight days lets you add Fatehpur Sikri, Pushkar or Ranthambore. The loop is roughly **750 km** of highway driving plus local sightseeing.",
    },
    photos: [TPH.tajFountain, TPH.humayun, TPH.amberLake],
    photoAt: [3, 6],
    sections: [
      {
        heading: "What the Golden Triangle covers",
        blocks: [
          p("The name comes from the shape on a map. Delhi is the capital and the usual arrival point, Agra is home to the Taj Mahal, and Jaipur, the Pink City, is the gateway to Rajasthan. Each corner is about four to six hours from the next, which is why the loop suits a driver so well. You leave in the morning, stop when you want and arrive with daylight left."),
          p("For visitors from the United States, the loop has another advantage: it starts and ends at Delhi Airport, so one booking can cover your arrival, the whole circuit and your ride home. Our [Delhi airport taxi guide for US travelers](/en-us/delhi-airport-taxi-for-us-travelers) covers the first step in detail."),
          p("We cover the same route in other pages on this site, including our [Golden Triangle private car with driver](/golden-triangle-private-car-with-driver) page and the [six-day Golden Triangle itinerary](/golden-triangle-6-days). This page is written for travelers who are crossing many time zones and want a plan that respects jet lag."),
        ],
      },
      {
        heading: "A six-day plan that works for first-time visitors",
        blocks: [
          ol(
            "**Day 1, Delhi:** Land, meet your driver and go to the hotel. Do nothing else. Sleep if you can.",
            "**Day 2, Delhi sightseeing:** Humayun's Tomb, India Gate, Qutub Minar, Lodhi Gardens and a rickshaw ride in Old Delhi. Use an 8-hour or 10-hour local package so the car waits for you. The Red Fort and Akshardham are closed on Mondays, so adjust the order if your day falls on one.",
            "**Day 3, Delhi to Agra:** Leave after breakfast on the Yamuna Expressway. Visit Agra Fort in the afternoon and watch the sun set over the Taj Mahal from Mehtab Bagh across the river.",
            "**Day 4, Taj Mahal to Jaipur:** See the Taj Mahal at opening time, then drive about five hours to Jaipur via Fatehpur Sikri. Arrive in time for dinner.",
            "**Day 5, Jaipur:** Amber Fort in the morning, City Palace and Jantar Mantar after lunch, the bazaars in the evening. A longer rest in the afternoon helps.",
            "**Day 6, Jaipur to Delhi or the airport:** Drive about 280 km back. If your flight leaves in the evening, the driver can take you straight to Terminal 3."
          ),
          p("This pace gives you one real rest day and avoids driving long distances right after landing. If your flight arrives late at night, treat the first morning as a buffer."),
        ],
      },
      {
        heading: "Distances and driving times",
        blocks: [
          table(
            ["Leg", "Distance (approx.)", "Driving time", "Good to know"],
            [
              ["Delhi → Agra", "210–230 km / 130–145 mi", "3.5–4.5 hrs", "Expressway; the Taj Mahal is closed Fridays"],
              ["Agra → Fatehpur Sikri", "40 km / 25 mi", "1 hr", "On the way to Jaipur"],
              ["Fatehpur Sikri → Jaipur", "205 km / 128 mi", "4–4.5 hrs", "A mix of highway and town roads"],
              ["Agra → Jaipur (direct)", "240 km / 150 mi", "5–6 hrs", "Add an hour for stops"],
              ["Jaipur → Delhi", "280 km / 175 mi", "5–6 hrs", "Busy with trucks; can end at the airport"],
            ],
            "Approximate; depends on exact pickup and drop points, traffic and weather."
          ),
          p("Average speeds in India are lower than on US interstates. Outside the expressway, plan on 30 to 37 mph including breaks. A 175-mile day in India feels closer to a 250-mile day at home. That is why the plan above never asks for more than six hours of driving in a day."),
        ],
      },
      {
        heading: "Delhi: what to see and what to skip",
        blocks: [
          p("Delhi can fill two days easily. The essentials are Humayun's Tomb, a quiet garden tomb that predates the Taj Mahal, India Gate and the government quarter, the Qutub Minar and its ruins, and the old city around Jama Masjid and Chandni Chowk. Akshardham temple is worth the time if you like architecture, though phones and cameras must be left outside."),
          p("If you only have one day, choose Humayun's Tomb, India Gate and the Qutub Minar, and give the old city a short evening visit. Our [cab service in Delhi](/cab-service-in-delhi) page explains the local packages. The photo at the top of this page shows a group at India Gate, a popular first stop."),
          p("Traffic is the main challenge. A driver who knows the city picks the right order, because distances look short on a map but can take an hour in the afternoon. Ask to start early, take a long lunch and return to the hotel before the evening rush."),
        ],
      },
      {
        heading: "Agra and the Taj Mahal inside the loop",
        blocks: [
          p("Agra deserves a night, not a stop. If you arrive on Day 3, you can see Agra Fort in the afternoon and sleep near the Taj Mahal, then visit the monument at opening time when the light is soft and the crowds are thin. The Taj Mahal is closed on Fridays, so count the days backward from your flight and avoid placing Agra on a Friday."),
          p("Foreign visitors pay a higher ticket price than Indian citizens, and the main mausoleum costs extra. Our [Delhi to Taj Mahal day trip guide](/en-us/delhi-to-taj-mahal-day-trip-for-us-travelers) explains tickets, security rules and what you can carry. If you are comparing a day trip with an overnight stay, that guide includes a timetable for both."),
        ],
      },
      {
        heading: "Fatehpur Sikri on the road to Jaipur",
        blocks: [
          p("Fatehpur Sikri is the best use of a morning between Agra and Jaipur. It was the capital of the emperor Akbar for about fourteen years and then abandoned, and the red sandstone palaces are still standing. Buland Darwaza, the tall southern gateway, is one of the largest in the world, and the white marble tomb of Salim Chishti lies in the courtyard of the Jama Masjid."),
          p("Allow about 90 minutes inside. You will remove shoes in the mosque, so wear socks you do not mind getting dusty. Your driver waits at the parking area, and a licensed guide can be arranged at the gate if you want the history explained. Some guides push shops; you can decline politely."),
        ],
      },
      {
        heading: "Jaipur: the Pink City",
        blocks: [
          p("Jaipur is the most walkable stop of the three, and many travelers say it is the one they would stay longer in. Amber Fort sits on a hill about 11 km from the center; you can climb from the parking area or take a jeep. The City Palace, Jantar Mantar observatory and Hawa Mahal front are all in the old city, close enough to see in an afternoon."),
          p("Bazaars such as Johari Bazaar and Bapu Bazaar sell jewelry, block-printed textiles and shoes. Prices are negotiable. If you are traveling on to the desert cities, our [Rajasthan road trip guide for US travelers](/en-us/rajasthan-road-trip-with-driver-for-us-travelers) picks up where this itinerary ends."),
          p("For a one-day Delhi to Jaipur visit that does not include Agra, see the [Delhi Jaipur same-day tour](/delhi-jaipur-same-day-tour). It is long but possible when you are short of time."),
        ],
      },
      {
        heading: "Shorter and longer versions of the loop",
        blocks: [
          h3("Four days"),
          p("Land in Delhi on Day 1, drive to Agra on Day 2 and see the Taj Mahal, continue to Jaipur on Day 3 and return to Delhi on Day 4. Delhi gets only an evening, so choose this version if you have already visited the capital."),
          h3("Eight days"),
          p("Add a second night in Agra or Jaipur, a day in Pushkar, or a wildlife stop at Ranthambore National Park, which is about 180 km from Jaipur. The extra time also allows a morning at Abhaneri's stepwell, the stepped well about 90 km from Jaipur."),
          h3("Ten days or more"),
          p("Continue into western Rajasthan to Jodhpur, Jaisalmer and Udaipur. That is a different trip with long drives, and we cover it in the Rajasthan guide linked above."),
        ],
      },
      {
        heading: "One driver for the whole trip",
        blocks: [
          p("On a multi-day trip, the same driver stays with you from the first morning to the last day. His daily driver allowance covers his meals and lodging, so you do not need to book a room or pay for his food. This is shown in the fare breakup instead of as a surprise at the end."),
          p("He is not a tour guide. Drivers know the roads, parking and good restaurants, but monument history comes from licensed guides at the sites. Our drivers speak Hindi and varying levels of English, so tell us when you book if good English is important to you."),
          p("Drivers stop every two to three hours on long days, and we plan routes to reach your hotel before dark. Night highway driving is best avoided in India because of unlit trucks and animals on the road."),
        ],
      },
      {
        heading: "Cost, vehicle and booking",
        blocks: [
          p("A Golden Triangle round trip is priced by the kilometer, and a round trip is cheaper than three separate rides. The loop is about 750 km of highway plus local driving, so at the sedan rate of ₹11 per km the base is roughly ₹8,000 to ₹10,000 before the driver allowance, tolls, parking and taxes. Take that as a ballpark; your written quote shows the exact total."),
          outstationRatesTable(),
          p("For two or three travelers, a sedan is enough. A family of four with large suitcases is more comfortable in an Ertiga or an Innova Crysta. See [our guide to choosing a vehicle](/en-us/sedan-innova-or-tempo-traveller-for-us-groups-in-india), and read the [cost and payment guide](/en-us/private-driver-in-india-cost-for-us-travelers) for what is included."),
          ol(
            "Send your arrival date, your flight home and the number of travelers on WhatsApp, or use the search box at the top of this page.",
            "Choose the vehicle and review the fare breakup.",
            "Pay the advance to confirm.",
            "Receive your driver's name, phone number and car plate before you fly."
          ),
          p("You can also message us on [WhatsApp](" + WA + ") with a draft itinerary, and we will suggest changes."),
        ],
      },
    ],
    faqs: [
      { question: "How many days do I need for the Golden Triangle?", answer: "Five or six days suits most first-time visitors. Four days is rushed, and eight days lets you add Fatehpur Sikri, Pushkar or Ranthambore." },
      { question: "How far is the Golden Triangle loop?", answer: "The loop from Delhi to Agra to Jaipur and back to Delhi is roughly 750 km of highway driving, plus local sightseeing in each city." },
      { question: "Is the same driver with us for the whole Golden Triangle trip?", answer: "Yes. One driver stays with you throughout. His daily allowance covers his meals and lodging, so you do not need to book anything for him." },
      { question: "Which day should we avoid for Agra?", answer: "Avoid Fridays. The Taj Mahal is closed every Friday. Also note that the Red Fort and Akshardham in Delhi are closed on Mondays." },
      { question: "Can the trip end at Delhi Airport?", answer: "Yes. After Jaipur, the driver can take you directly to Terminal 3, which works well for an evening international flight." },
      { question: "Is a private driver better than a tour bus for the Golden Triangle?", answer: "A private driver gives you your own schedule, flexible stops and luggage that stays in the car. A bus tour has a fixed timetable and shared seating." },
      { question: "What is the best time of year for the Golden Triangle?", answer: "October to March is the most comfortable. December and January bring fog in the mornings, and April to June is very hot." },
      { question: "How much does a Golden Triangle private driver cost?", answer: "Outstation trips are priced per kilometer, from ₹11 per km for a sedan, with driver allowance, tolls and taxes shown separately. The loop is about 750 km plus local driving." },
    ],
    related: ["delhi-to-taj-mahal-day-trip-for-us-travelers", "rajasthan-road-trip-with-driver-for-us-travelers", "private-driver-in-india-cost-for-us-travelers", "delhi-airport-taxi-for-us-travelers"],
  },
  // 4 ─────────────────────────────────────────────────────────────
  {
    slug: "rajasthan-road-trip-with-driver-for-us-travelers",
    navTitle: "Rajasthan road trip with a driver",
    navNote: "Jaipur, Pushkar, Jodhpur, Jaisalmer and Udaipur by road, with real drive times",
    metaTitle: "Rajasthan Road Trip with a Private Driver – Guide for US Travelers",
    metaDescription: "Plan a Rajasthan road trip with a driver: Jaipur, Jodhpur, Jaisalmer, Udaipur and Pushkar, with drive times, a 10-day route and costs for US travelers.",
    h1: "Rajasthan Road Trip with a Private Driver",
    h1Tagline: "US Traveler Guide",
    ctaHeading: "Get a quote for your Rajasthan road trip",
    primaryKeyword: "Rajasthan road trip with driver",
    intro: "Rajasthan is the part of India where distances grow, and the sights are spread across a desert state larger than many US states. Fort cities, camel country and lake palaces sit hundreds of kilometers apart, so a car with a driver is the most practical way to travel between them. This guide shows realistic routes, drive times and the choices that make a long trip comfortable.",
    quick: {
      q: "What is the best route for a Rajasthan road trip?",
      a: "The classic route runs **Delhi, Jaipur, Jodhpur, Jaisalmer, Udaipur and back to Delhi** or onward by air. It takes about **10 to 12 days** by road with one night in most cities. Drives between cities range from about three hours (Jaipur to Pushkar) to six or seven hours (Jaipur to Udaipur). Travel between October and March for the best weather.",
    },
    photos: [TPH.amberLake, TPH.itimad, TPH.rickshaw],
    photoAt: [2, 7],
    sections: [
      {
        heading: "Why a driver makes sense in Rajasthan",
        blocks: [
          p("Rajasthan has trains and domestic flights, but the best places are often outside the stations. Forts stand on hilltops, desert camps are an hour from the nearest town and villages with step wells or temples lie off the main road. A private car lets you stop for photos, a roadside lunch or a market without checking a timetable."),
          p("Self-driving is not recommended for visitors. Highways are shared with trucks, tractors, camels and cattle, and driving after dark is risky. Our drivers know the roads and the safe stopping places, and they keep a steady pace instead of racing. If you are new to India, read our [first trip to India guide for Americans](/en-us/first-trip-to-india-guide-for-americans) before you plan the route."),
        ],
      },
      {
        heading: "The main stops and what each is known for",
        blocks: [
          table(
            ["City", "Known for", "Plan to stay"],
            [
              ["Jaipur", "Amber Fort, City Palace, Hawa Mahal, bazaars", "2 nights"],
              ["Pushkar", "A sacred lake, temples and an easygoing market town", "1 night"],
              ["Jodhpur", "Mehrangarh Fort and the blue houses of the old city", "1–2 nights"],
              ["Jaisalmer", "A golden sandstone fort and the Thar Desert", "2 nights"],
              ["Udaipur", "Lake Pichola, the City Palace and hillside views", "2 nights"],
              ["Ranthambore", "Tiger safaris in a national park", "1–2 nights"],
            ],
            "Typical stays for a relaxed pace."
          ),
          p("Not every traveler has the time for all six. If you have a week, combine Jaipur, Pushkar and Jodhpur, or Jaipur and Udaipur. If you have two weeks, add Jaisalmer and Ranthambore."),
        ],
      },
      {
        heading: "A 10-day route from Delhi",
        blocks: [
          ol(
            "**Day 1:** Arrive in Delhi, rest and meet your driver in the morning.",
            "**Day 2:** Drive to Jaipur (about 280 km, 5 to 6 hours). Visit the bazaars in the evening.",
            "**Day 3:** Amber Fort, City Palace and Jantar Mantar.",
            "**Day 4:** Drive to Pushkar (about 145 km, three hours) and walk by the lake at sunset.",
            "**Day 5:** Drive to Jodhpur (about 190 km from Pushkar, 3.5 to 4 hours). Visit Mehrangarh Fort in the afternoon.",
            "**Day 6:** Drive to Jaisalmer (about 285 km, 4.5 to 5 hours) and see the fort at sunset.",
            "**Day 7:** Desert day: dunes, a camel ride and an overnight camp or hotel on the edge of the sands.",
            "**Day 8:** Drive back to Jodhpur or on toward Udaipur (a full day, about 8 hours from Jaisalmer).",
            "**Day 9:** Udaipur: the City Palace, a boat ride on Lake Pichola and evening at the ghats.",
            "**Day 10:** Fly from Udaipur to Delhi, or drive back (about 660 km) over a long day."
          ),
          p("The itinerary uses one-way cars for the longest legs and flights for the way home. If you want a car all the way, we quote a round trip with the return clearly shown."),
        ],
      },
      {
        heading: "Drive times between the main cities",
        blocks: [
          table(
            ["Route", "Distance (approx.)", "Driving time"],
            [
              ["Delhi → Jaipur", "280 km / 175 mi", "5–6 hrs"],
              ["Jaipur → Pushkar", "145 km / 90 mi", "3 hrs"],
              ["Jaipur → Ranthambore", "180 km / 112 mi", "3.5–4 hrs"],
              ["Pushkar → Jodhpur", "190 km / 118 mi", "3.5–4 hrs"],
              ["Jodhpur → Jaisalmer", "285 km / 177 mi", "4.5–5 hrs"],
              ["Jodhpur → Udaipur", "255 km / 158 mi", "4.5–5 hrs"],
              ["Jaipur → Udaipur", "400 km / 250 mi", "6.5–7 hrs"],
              ["Udaipur → Delhi", "660 km / 410 mi", "10–11 hrs"],
            ],
            "Approximate; roadworks, festivals and weather can add time."
          ),
          p("These distances look short to someone used to American interstates, but average speeds are lower because of towns, level crossings and slow trucks. A 250-mile day in Rajasthan is a long day. Plan the longest driving days early in the trip and keep the final days lighter."),
        ],
      },
      {
        heading: "Desert days around Jaisalmer",
        blocks: [
          p("The Thar Desert is the reason many travelers come to western Rajasthan. Sam and Khuri are two dune areas near Jaisalmer where you can ride a camel at sunset, watch folk music at a camp and sleep under a wide sky. Camps range from basic tents to comfortable lodges with private bathrooms. Choose based on what you will enjoy, not on the photos."),
          p("The photo here shows a decorated camel, the classic image of the Thar Desert. Camel rides are short and slow, and your driver waits nearby. Winter nights in the desert are cold, often near freezing in December and January, so pack a warm layer even if the day is sunny."),
          p("Jaisalmer's fort is a living fort, with shops and homes inside its walls. Walk through the lanes in the morning and avoid the middle of the day in summer. Pay attention to your water intake in the dry air, and use sunscreen even in winter because the desert sun is strong."),
        ],
      },
      {
        heading: "Jodhpur, Udaipur and Pushkar in short",
        blocks: [
          p("**Jodhpur** is dominated by Mehrangarh Fort, one of the largest in India. From the ramparts you look over blue-painted houses that stretch to the horizon. Take the audio guide, then walk down through the old city markets."),
          p("**Udaipur** is the most romantic of the three, with lakes, palaces and rooftop restaurants. The City Palace complex is large, so allow two to three hours. Boat rides on Lake Pichola run at sunset."),
          p("**Pushkar** is small and sacred. Visitors walk barefoot around the lake and may be approached by priests offering a blessing; politely decline if you do not want it, or agree a price first. Alcohol and meat are restricted around the lake."),
        ],
      },
      {
        heading: "Eating, drinking and staying well on a long drive",
        blocks: [
          p("Rajasthani food is a pleasure for most visitors. Dal baati churma, laal maas for meat eaters and the vegetarian thali plates served at small restaurants are all worth trying. Spice levels can be high, so ask for food mild if you are unsure, and eat at busy places where the food is cooked fresh. Your driver can point you to clean restaurants near each sight."),
          p("Drink only bottled or filtered water, including when you brush your teeth. Carry a large bottle in the car, because long drives are dry, and keep hand sanitizer and basic stomach medicine in your day bag. A day-long drive in a warm car can leave you drained, so build in rest afternoons at your hotel."),
          p("Roadside stops are frequent. A good driver pauses at a reliable highway restaurant every two to three hours, and you can ask for a break at any moment. Tell him if you prefer a quiet stop to a tourist plaza with souvenir shops."),
        ],
      },
      {
        heading: "Shopping stops, guides and wildlife",
        blocks: [
          p("Rajasthan is known for block-printed cloth, jewelry, leather shoes and miniature paintings, and bargaining is normal. Some guides and drivers across India steer visitors toward shops that pay commissions. Tell us at the start of your trip if you do not want shopping stops, and we will keep the schedule to sights and meals."),
          p("Licensed guides at forts and palaces add real value because the history is complex. Pay the official rate at the ticket counter and agree on the price before the tour starts. If you want to see tigers at Ranthambore, book safari seats well ahead, and remember that a sighting is never guaranteed."),
          p("Think about animal welfare when you choose activities. At Amber Fort you can climb on foot or by jeep, and camel rides in the desert are short and gentle. Avoid anything that looks cruel, such as performing animals or tied-up monkeys on the road."),
        ],
      },
      {
        heading: "Weather, season and what to wear",
        blocks: [
          p("October to March is the best window. Days are warm and dry, evenings are cool and the desert is comfortable. From April to June daytime temperatures often exceed 40°C (104°F), and the monsoon from July to September is humid but green and quiet."),
          p("Dress modestly at temples and in smaller towns. Cover shoulders and knees, and remove shoes at religious sites. A scarf or shawl is useful for the sun, the dust and visits to temples. Comfortable walking shoes matter because forts have uneven steps and cobbled lanes."),
          p("Festivals such as Pushkar Camel Fair, which falls in November, and the Jaisalmer Desert Festival in winter bring crowds and higher hotel prices. Book rooms early if your dates match."),
        ],
      },
      {
        heading: "Cost and how the driver is paid",
        blocks: [
          p("Long trips are priced by the kilometer with a daily driver allowance for the nights he spends away from home. The allowance, tolls, parking and state entry taxes are shown separately in your written fare. Rajasthan has several state border taxes, so the final bill depends on your route."),
          outstationRatesTable(),
          p("A ten-day loop of about 2,500 to 3,000 km at the sedan rate comes to roughly ₹27,500 to ₹33,000 before allowance, tolls and taxes. That is a ballpark for planning only. Send us your route and we will return a written quote. For more on how fares are built, see our [cost guide for US travelers](/en-us/private-driver-in-india-cost-for-us-travelers)."),
        ],
      },
      {
        heading: "How to book a Rajasthan trip",
        blocks: [
          ol(
            "Decide your cities and the number of nights in each. Our [Golden Triangle guide](/en-us/golden-triangle-private-driver-for-us-travelers) covers the first leg to Jaipur.",
            "Send the plan and your travel dates on WhatsApp, or use the search box on this page for one leg at a time.",
            "Choose the vehicle and review the fare breakup.",
            "Pay the advance to confirm, then receive the driver's name, phone number and car plate."
          ),
          p("Message us on [WhatsApp](" + WA + ") if you are unsure about drive times or hotel locations. We can suggest where to break a long drive."),
        ],
      },
    ],
    faqs: [
      { question: "How many days do I need for a Rajasthan road trip?", answer: "A comfortable loop through Jaipur, Jodhpur, Jaisalmer and Udaipur takes about 10 to 12 days. A shorter trip with Jaipur, Pushkar and Jodhpur works in a week." },
      { question: "How far is Jaipur from Udaipur by road?", answer: "About 400 km (250 miles), roughly 6.5 to 7 hours of driving." },
      { question: "What is the best time for a Rajasthan road trip?", answer: "October to March has the best weather. April to June is very hot, and the monsoon from July to September is humid." },
      { question: "Is it safe to drive at night in Rajasthan?", answer: "Night driving is best avoided because of unlit trucks, animals and poor visibility. We plan routes to arrive at your hotel before dark." },
      { question: "Can I take a camel ride near Jaisalmer?", answer: "Yes. Camel rides at sunset in the Sam and Khuri dunes are common. Your driver waits nearby while you ride." },
      { question: "Do I pay for the driver's meals and hotel on a multi-day trip?", answer: "No. A daily driver allowance, shown in your fare breakup, covers his meals and lodging." },
      { question: "Can I fly one way and drive the other?", answer: "Yes. Many travelers drive out and fly back from Udaipur or Jodhpur. We quote one-way cars as well as round trips." },
      { question: "How much does a Rajasthan road trip with a driver cost?", answer: "Outstation rates start at ₹11 per km for a sedan. A ten-day loop of about 2,500 to 3,000 km is roughly ₹27,500 to ₹33,000 before allowance, tolls and taxes." },
    ],
    related: ["golden-triangle-private-driver-for-us-travelers", "sedan-innova-or-tempo-traveller-for-us-groups-in-india", "private-driver-in-india-cost-for-us-travelers", "first-trip-to-india-guide-for-americans"],
  },
]
