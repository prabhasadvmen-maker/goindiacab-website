import type { ClusterPage } from "./types"
import { RATE, ONE_WAY_KM, SAME_DAY_KM, est, TOLL, MAIN } from "./facts"

const AGRA_IMG = "/popular-outstation/agra.jpg.webp"
const ROAD_IMG = "/offer_scenic_road.webp"

export const infoPages: ClusterPage[] = [
  /* ───────────────────────── 15. DISTANCE ───────────────────────── */
  {
    slug: "delhi-to-agra-distance",
    kind: "info",
    keyword: "delhi to agra distance",
    label: "Delhi to Agra Distance & Travel Time",
    metaTitle: "Delhi to Agra Distance by Road – km & Travel Time",
    metaDescription: "Delhi to Agra distance is about 230 km by road via the Yamuna Expressway (3.5–4 hours) or about 210 km via NH-19 (4.5–5.5 hours). Compare routes, timings and what affects journey time.",
    h1: "Delhi to Agra Distance and Travel Time",
    intro: [
      "**Short answer:** Delhi to Agra is about **230 km by road** via the Yamuna Expressway and takes **3.5 to 4 hours** by car. The older NH-19 route through Faridabad and Mathura is about 210 km but usually takes longer, around 4.5 to 5.5 hours. By air the two cities are roughly 180 km apart.",
    ],
    image: { src: ROAD_IMG, alt: "Open highway similar to the Yamuna Expressway between Delhi and Agra" },
    facts: [
      ["By road (expressway)", "≈ 230 km"],
      ["By road (NH-19)", "≈ 210 km"],
      ["Straight-line", "≈ 180 km"],
      ["Drive time", "3.5–4 hours"],
    ],
    sections: [
      {
        h2: "Distance from different parts of Delhi NCR",
        blocks: [
          { t: "p", text: "The 230 km figure is measured from central Delhi. Where you start makes a real difference, because the city section can be anywhere from 10 to 60 km." },
          { t: "table", head: ["Starting point", "Approx. road distance", "Typical drive time"], rows: [
            ["Connaught Place / India Gate", "230–235 km", "3.5–4 h"],
            ["South Delhi (Saket, Nehru Place)", "220–230 km", "3.5–4 h"],
            ["West Delhi (Dwarka, Janakpuri)", "245–255 km", "4–4.5 h"],
            ["North Delhi (Rohini, Pitampura)", "250–260 km", "4–4.5 h"],
            ["Delhi Airport (IGI)", "235–250 km", "4–4.5 h"],
            ["[Noida](/noida-to-agra-taxi)", "185–210 km", "3–3.5 h"],
            ["[Ghaziabad](/ghaziabad-to-agra-taxi)", "210–235 km", "3.5–4 h"],
            ["[Gurgaon](/gurgaon-to-agra-taxi)", "235–260 km", "4–4.5 h"],
            ["[Faridabad](/faridabad-to-agra-taxi)", "180–200 km", "3.5–4 h"],
          ] },
        ],
      },
      {
        h2: "Route options compared",
        blocks: [
          { t: "h3", text: "Route 1: Yamuna Expressway (recommended)" },
          { t: "p", text: "Delhi → Noida → Greater Noida (Pari Chowk) → Yamuna Expressway → Agra. About 165 km of the trip is on a six-lane, access-controlled expressway with a car speed limit of 100 km/h. It is the fastest and most predictable route, and the one most taxis use." },
          { t: "h3", text: "Route 2: NH-19 (old Delhi–Agra highway)" },
          { t: "p", text: "Delhi → Badarpur → Faridabad → Palwal → Kosi Kalan → Mathura → Agra. Shorter on paper, but it passes through several towns and has more mixed traffic, so average speeds are lower. It makes sense from Faridabad, or if you want to stop in Mathura." },
          { t: "table", head: ["", "Yamuna Expressway", "NH-19"], rows: [
            ["Distance from central Delhi", "≈ 230 km", "≈ 210 km"],
            ["Typical time", "3.5–4 h", "4.5–5.5 h"],
            ["Road type", "Access-controlled expressway", "National highway through towns"],
            ["Food and fuel", "Food courts at intervals", "Frequent dhabas and pumps"],
            ["Car toll", `≈ ₹${TOLL.totalCar} on the expressway`, "National highway plazas"],
          ] },
          { t: "p", text: "See both routes drawn on the [Delhi to Agra route map](/delhi-to-agra-route-map)." },
        ],
      },
      {
        h2: "What affects your journey time",
        blocks: [
          { t: "ul", items: [
            "**Leaving time:** the Delhi and Noida stretch can take 40 minutes at 6 AM and well over an hour at 9 AM or 6 PM.",
            "**Fog:** from mid-December to January, dense morning fog lowers speeds; the expressway authority may reduce speed limits during the fog season.",
            "**Weekends and holidays:** Saturday mornings and Sunday evenings bring heavy traffic, especially near Greater Noida and at the Agra end.",
            "**Stops:** a breakfast break adds 20–30 minutes; a Mathura detour adds at least an hour.",
            "**Drop point in Agra:** the Taj Ganj area is quick to reach, while Sikandra or Dayal Bagh adds city driving.",
          ] },
        ],
      },
      {
        h2: "Other ways to cover the distance",
        blocks: [
          { t: "table", head: ["Mode", "Approx. time", "Notes"], rows: [
            ["Taxi via expressway", "3.5–4 h", "Door to door, flexible timing"],
            ["Gatimaan / Vande Bharat trains", "About 1 h 40 min – 2 h station to station", "Add travel to and from stations"],
            ["Shatabdi Express", "About 2 h station to station", "Early morning departure from New Delhi"],
            ["Volvo bus", "4–5 h", "Fixed stops, shared"],
          ] },
          { t: "p", text: "Train timings change; check the railway's official booking site before planning around a specific train." },
        ],
      },
      {
        h2: "Fuel and cost for the distance",
        blocks: [
          { t: "p", text: `If you are driving yourself, budget for fuel for about ${ONE_WAY_KM * 2} km for a return trip plus tolls of about ₹${TOLL.totalCar} each way on the expressway. If you prefer to be driven, a sedan taxi costs about ${est(ONE_WAY_KM, RATE.sedan)} one way at ₹${RATE.sedan}/km. See [Delhi to Agra taxi fare](/delhi-to-agra-taxi-fare) for every vehicle.` },
        ],
      },
      {
        h2: "Planning around the distance",
        blocks: [
          { t: "ul", items: [
            "For a same-day Taj visit, leave Delhi by 6 AM to get six to seven hours in Agra. See [one day trip guide](/delhi-to-agra-one-day-trip-guide).",
            "For a relaxed trip, stay one night so you can see the Taj at sunrise.",
            "If you are continuing to Jaipur, Agra to Jaipur is a further 240 km or so.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "What is the distance between Delhi and Agra by road?", answer: "About 230 km via the Yamuna Expressway and about 210 km via NH-19, measured from central Delhi." },
      { question: "How long does it take to drive from Delhi to Agra?", answer: "Three and a half to four hours via the Yamuna Expressway in normal traffic." },
      { question: "Which is the shortest route from Delhi to Agra?", answer: "NH-19 is shorter in kilometres, but the Yamuna Expressway is usually faster." },
      { question: "What is the aerial distance from Delhi to Agra?", answer: "Roughly 180 km in a straight line." },
      { question: "How far is the Taj Mahal from Delhi?", answer: "About 230–235 km by road from central Delhi to the Taj Mahal area." },
      { question: "Is the Delhi to Agra road good?", answer: "Yes. The Yamuna Expressway is a smooth six-lane expressway; NH-19 is a wide national highway with more town traffic." },
    ],
    related: ["delhi-to-agra-route-map", "delhi-to-agra-toll-charges", "delhi-to-agra-travel-guide", "delhi-to-agra-one-way-taxi", "delhi-to-agra-taxi-fare", "noida-to-agra-taxi"],
    conclusion: `Delhi to Agra is about 230 km and three and a half to four hours on the Yamuna Expressway, with your exact time depending on where you start and when you leave. If you would rather be driven, our [Delhi to Agra cab service](${MAIN.href}) covers every part of NCR.`,
  },

  /* ───────────────────────── 16. ROUTE MAP ───────────────────────── */
  {
    slug: "delhi-to-agra-route-map",
    kind: "info",
    keyword: "delhi to agra route map",
    label: "Delhi to Agra Route Map",
    metaTitle: "Delhi to Agra Route Map – Yamuna Expressway & NH-19 with Towns",
    metaDescription: "Interactive Delhi to Agra route map with the Yamuna Expressway and NH-19, major towns, interchanges, food stops and directions into Agra city.",
    h1: "Delhi to Agra Route Map",
    intro: [
      "Use the map below to see the road from Delhi to Agra, then follow the stop-by-stop guide for each section: where you join the expressway, where the toll plazas and food courts are, and how to get from the expressway into Agra city.",
    ],
    image: { src: ROAD_IMG, alt: "Expressway road representing the Delhi to Agra route" },
    facts: [
      ["Main highway", "Yamuna Expressway"],
      ["Alternative", "NH-19 via Mathura"],
      ["Expressway length", "≈ 165 km"],
      ["Toll plazas", "3 (expressway)"],
    ],
    sections: [
      {
        h2: "Interactive route map",
        blocks: [
          { t: "map", title: "Driving route from New Delhi to the Taj Mahal, Agra", origin: "Connaught Place, New Delhi", destination: "Taj Mahal, Agra" },
          { t: "p", text: "The map loads Google's live driving directions, so the suggested line may change with traffic. In most conditions it follows the Yamuna Expressway route described below." },
        ],
      },
      {
        h2: "Yamuna Expressway route, stop by stop",
        blocks: [
          { t: "stops", title: "Central Delhi to the Taj Mahal via the expressway", stops: [
            { name: "Central Delhi", km: "0 km", note: "Start; head east via Ring Road or Mathura Road." },
            { name: "DND Flyway or Kalindi Kunj", km: "≈ 15 km", note: "Cross the Yamuna into Noida." },
            { name: "Noida–Greater Noida Expressway", km: "≈ 20–45 km", note: "Six-lane city expressway past the Noida sectors." },
            { name: "Pari Chowk / Zero Point", km: "≈ 50 km", note: "Start of the Yamuna Expressway." },
            { name: "Jewar toll plaza", km: "≈ 85 km", note: "First plaza; Noida International Airport area nearby." },
            { name: "Mathura interchange / toll", km: "≈ 140–150 km", note: "Exit for Mathura and Vrindavan." },
            { name: "Agra toll plaza", km: "≈ 205 km", note: "Final plaza near the expressway's Agra end." },
            { name: "Agra city / Taj Mahal", km: "≈ 230 km", note: "Cross the Yamuna into the city; Taj Ganj and Fatehabad Road hotels." },
          ] },
          { t: "p", text: "Kilometre marks are approximate from Connaught Place. Plaza-wise rates are on the [toll charges](/delhi-to-agra-toll-charges) page." },
        ],
      },
      {
        h2: "NH-19 route, stop by stop",
        blocks: [
          { t: "stops", title: "Delhi to Agra via the old national highway", stops: [
            { name: "Badarpur border", km: "≈ 20 km", note: "Delhi–Haryana border on Mathura Road." },
            { name: "Faridabad and Ballabgarh", km: "≈ 30–40 km", note: "Industrial towns; frequent signals and service roads." },
            { name: "Palwal", km: "≈ 60 km", note: "Junction with the KMP Expressway." },
            { name: "Kosi Kalan", km: "≈ 105 km", note: "Entry into Uttar Pradesh." },
            { name: "Mathura", km: "≈ 150 km", note: "Bypass or city access for temples." },
            { name: "Sikandra", km: "≈ 200 km", note: "Akbar's Tomb on the edge of Agra." },
            { name: "Agra city", km: "≈ 210 km", note: "Continue to Agra Fort and the Taj area." },
          ] },
          { t: "p", text: "This route suits [Faridabad](/faridabad-to-agra-taxi) and [Gurgaon](/gurgaon-to-agra-taxi) pickups or a planned Mathura stop." },
        ],
      },
      {
        h2: "Major interchanges and connections",
        blocks: [
          { t: "ul", items: [
            "**Eastern Peripheral Expressway** links with the Yamuna Expressway near Greater Noida. It is useful from north Ghaziabad and Sonipat.",
            "**KMP Expressway** connects Gurugram and Manesar with NH-19 at Palwal.",
            "**Agra–Lucknow Expressway** begins near the Agra end of the Yamuna Expressway, if you are continuing east.",
            "**Mathura interchange** gives quick access to Mathura, Vrindavan and Govardhan.",
          ] },
        ],
      },
      {
        h2: "Food, fuel and rest stops",
        blocks: [
          { t: "p", text: "The Yamuna Expressway has food courts with clean washrooms, restaurants and fuel at intervals in both directions. Most drivers stop once, roughly midway near the Jewar–Tappal stretch or near the Mathura interchange. NH-19 has many dhabas and fuel pumps, particularly around Palwal, Hodal and Kosi Kalan." },
          { t: "note", text: "There are long gaps between services on the expressway. Do not wait until you are hungry or low on fuel to plan a stop." },
        ],
      },
      {
        h2: "Getting around once you reach Agra",
        blocks: [
          { t: "table", head: ["From the expressway end to…", "Approx. distance"], rows: [
            ["Taj Mahal East Gate / Shilpgram parking", "≈ 15 km"],
            ["Agra Fort", "≈ 15 km"],
            ["Itimad-ud-Daulah", "≈ 10 km"],
            ["Mehtab Bagh", "≈ 12 km"],
            ["Agra Cantt railway station", "≈ 20 km"],
            ["Fatehpur Sikri", "≈ 55 km"],
          ] },
          { t: "p", text: "Near the Taj, fuel-engine vehicles must stop at designated parking, and visitors continue by electric shuttle." },
        ],
      },
      {
        h2: "Route tips",
        blocks: [
          { t: "ul", items: [
            "Download offline maps; mobile signal can be patchy on parts of the expressway.",
            "Keep FASTag balance topped up if driving yourself; without FASTag, tolls are charged at double the rate.",
            "Respect the speed limits; sections are monitored by cameras.",
            "If you prefer not to drive, our [Delhi to Agra private cab](/delhi-to-agra-private-cab) drivers know every stretch.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Which highway connects Delhi and Agra?", answer: "The Yamuna Expressway is the main route. The older NH-19 through Faridabad and Mathura is the alternative." },
      { question: "Where does the Yamuna Expressway start?", answer: "At Zero Point near Pari Chowk in Greater Noida." },
      { question: "How many toll plazas are on the Delhi–Agra expressway route?", answer: "Three on the Yamuna Expressway: Jewar, Mathura and Agra." },
      { question: "Can I visit Mathura on the way to Agra?", answer: "Yes. Exit at the Mathura interchange on the expressway, or drive through Mathura on NH-19." },
      { question: "Are there food stops on the Yamuna Expressway?", answer: "Yes. There are food courts with washrooms and fuel at intervals, but there are long gaps between them." },
      { question: "Which route is best from Gurgaon?", answer: "Either via Noida and the expressway, or via the KMP Expressway and NH-19 at Palwal, depending on traffic." },
    ],
    related: ["delhi-to-agra-distance", "delhi-to-agra-toll-charges", "delhi-to-agra-travel-guide", "faridabad-to-agra-taxi", "delhi-to-agra-private-cab", "gurgaon-to-agra-taxi"],
    conclusion: `For most travellers the Delhi to Agra route is simple: cross into Noida, join the Yamuna Expressway at Pari Chowk and follow it for about 165 km. NH-19 is the alternative for Faridabad, Gurgaon and Mathura stops. To travel the route with an experienced driver, use our [Delhi to Agra taxi booking](${MAIN.href}).`,
  },

  /* ───────────────────────── 17. TOLL CHARGES ───────────────────────── */
  {
    slug: "delhi-to-agra-toll-charges",
    kind: "info",
    keyword: "delhi to agra toll charges",
    label: "Delhi to Agra Toll Charges",
    metaTitle: `Delhi to Agra Toll Charges – Yamuna Expressway Car Toll ≈ ₹${TOLL.totalCar}`,
    metaDescription: `Delhi to Agra toll charges explained: Yamuna Expressway car toll at Jewar ₹${TOLL.jewar}, Mathura ₹${TOLL.mathura}, Agra ₹${TOLL.agra} (≈ ₹${TOLL.totalCar} one way), FASTag rules, NH-19 and whether toll is in your taxi fare.`,
    h1: "Delhi to Agra Toll Charges",
    intro: [
      `**Quick answer:** a car pays about **₹${TOLL.totalCar} one way** on the Yamuna Expressway: ₹${TOLL.jewar} at Jewar, ₹${TOLL.mathura} at Mathura and ₹${TOLL.agra} at Agra, based on the expressway authority's published car rates. A return trip is about ₹${TOLL.totalCar * 2}. Larger vehicles such as Tempo Travellers pay more.`,
    ],
    image: { src: ROAD_IMG, alt: "Highway toll road between Delhi and Agra" },
    facts: [
      ["Car, one way", `≈ ₹${TOLL.totalCar}`],
      ["Car, return", `≈ ₹${TOLL.totalCar * 2}`],
      ["Plazas", "Jewar, Mathura, Agra"],
      ["Payment", "FASTag"],
    ],
    sections: [
      {
        h2: "Yamuna Expressway toll plazas and car rates",
        blocks: [
          { t: "table", head: ["Toll plaza", "Approx. location", "Car / jeep / van (one way)"], rows: [
            ["Jewar", "≈ 38 km from Greater Noida", `₹${TOLL.jewar}`],
            ["Mathura", "≈ 95 km from Greater Noida", `₹${TOLL.mathura}`],
            ["Agra", "≈ 150 km from Greater Noida", `₹${TOLL.agra}`],
            ["**Total**", "", `**₹${TOLL.totalCar}**`],
          ], caption: "Source: Yamuna Expressway Industrial Development Authority published car rates. Rates are revised from time to time; check the plaza boards or the authority's website for the latest figures." },
          { t: "p", text: "You pay only for the plazas you cross. A trip from Greater Noida to Mathura, for example, crosses Jewar and Mathura but not Agra." },
        ],
      },
      {
        h2: "How toll is calculated",
        blocks: [
          { t: "ul", items: [
            "**By vehicle class:** cars, jeeps and vans are one class; light commercial vehicles and minibuses (most Tempo Travellers) are charged higher; buses and trucks higher still.",
            "**By distance covered:** each plaza charges for the section of expressway it controls.",
            "**By payment method:** FASTag is mandatory. Vehicles without a valid FASTag are charged double.",
          ] },
          { t: "note", text: "Return-journey discounts, monthly passes and local-resident concessions exist under national toll rules, but they depend on the plaza and vehicle. Do not count on them for a one-off trip." },
        ],
      },
      {
        h2: "Tolls inside Delhi NCR",
        blocks: [
          { t: "p", text: "The city section from central Delhi into Noida via Kalindi Kunj or the DND Flyway, and the Noida–Greater Noida Expressway, do not have toll plazas for cars at the time of writing. So for most Delhi and Noida pickups, the Yamuna Expressway plazas are the only tolls on the trip." },
          { t: "p", text: "From [Gurgaon](/gurgaon-to-agra-taxi) via the KMP Expressway, or from [Faridabad](/faridabad-to-agra-taxi) via NH-19, you will pass different national highway plazas instead. Their rates are set by the highway authority and are shown at each plaza." },
        ],
      },
      {
        h2: "Toll on the NH-19 route",
        blocks: [
          { t: "p", text: "NH-19 between Delhi and Agra has its own national highway toll plazas. The total is broadly comparable to the expressway for a car, but the route is slower. We do not publish fixed NH-19 figures here because they are revised every year; your taxi quote will state the toll for the route planned." },
        ],
      },
      {
        h2: "Is toll included in your taxi fare?",
        blocks: [
          { t: "p", text: `Go India Cab's per-km rates (₹${RATE.sedan}/km for a sedan, ₹${RATE.suv}/km for an Ertiga, ₹${RATE.crysta}/km for an Innova Crysta) do **not** include toll. When you ask for a quote you will get one of two things in writing:` },
          { t: "ol", items: [
            "**Toll included:** the fare already includes the expected toll for your route and vehicle, so you pay nothing at the plazas.",
            "**Toll as per actuals:** the driver pays by FASTag and the exact amount is added to your bill.",
          ] },
          { t: "p", text: "Either way, it is spelled out before you confirm. See the full [Delhi to Agra taxi fare](/delhi-to-agra-taxi-fare) breakdown." },
        ],
      },
      {
        h2: "Toll by trip type: worked examples",
        blocks: [
          { t: "table", head: ["Trip", "Plazas crossed", "Car toll (approx.)"], rows: [
            ["[One way Delhi → Agra](/delhi-to-agra-one-way-taxi)", "Jewar, Mathura, Agra", `₹${TOLL.totalCar}`],
            ["[Same day return](/delhi-to-agra-same-day-return-taxi)", "All three, both directions", `₹${TOLL.totalCar * 2}`],
            ["Delhi → Mathura only", "Jewar, Mathura", `₹${TOLL.jewar + TOLL.mathura}`],
            ["Mathura → Agra on expressway", "Agra", `₹${TOLL.agra}`],
          ] },
        ],
      },
      {
        h2: "Tips to avoid toll surprises",
        blocks: [
          { t: "ul", items: [
            "Ask your taxi operator whether toll is included or charged extra before booking.",
            "If paying as per actuals, ask the driver to share the FASTag SMS or receipt.",
            "Self-drivers: recharge FASTag before leaving, as the expressway has limited recharge points.",
            "Tempo Traveller groups should budget a higher toll than car travellers.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "What is the Delhi to Agra toll for a car?", answer: `About ₹${TOLL.totalCar} one way on the Yamuna Expressway (₹${TOLL.jewar} Jewar + ₹${TOLL.mathura} Mathura + ₹${TOLL.agra} Agra), per published car rates.` },
      { question: "How many toll plazas are there between Delhi and Agra?", answer: "Three on the Yamuna Expressway. City roads in Delhi and Noida have no car toll plazas on the usual route." },
      { question: "Is FASTag compulsory on the Yamuna Expressway?", answer: "Yes. Without a valid FASTag, the toll is charged at double the rate." },
      { question: "Is toll included in the Delhi to Agra taxi fare?", answer: "Not in the per-km rate. Your written quote will either include it or list it as payable at actuals." },
      { question: "Is the toll higher for a Tempo Traveller?", answer: "Yes. Tempo Travellers usually fall in a higher class than cars." },
      { question: "Is there a toll on the DND Flyway?", answer: "The DND Flyway is currently toll-free for cars." },
    ],
    related: ["delhi-to-agra-taxi-fare", "delhi-to-agra-route-map", "delhi-to-agra-distance", "delhi-to-agra-tempo-traveller", "delhi-to-agra-same-day-return-taxi", "noida-to-agra-taxi"],
    conclusion: `For a car, Delhi to Agra tolls come to about ₹${TOLL.totalCar} each way on the Yamuna Expressway, and nothing on the usual city roads. Always confirm whether toll is inside or outside your taxi fare. Our quotes state it clearly. Book on the [Delhi to Agra cab service](${MAIN.href}) page.`,
  },

  /* ───────────────────────── 18. ONE DAY TRIP GUIDE ───────────────────────── */
  {
    slug: "delhi-to-agra-one-day-trip-guide",
    kind: "info",
    keyword: "delhi to agra one day trip",
    label: "Delhi to Agra One Day Trip Guide",
    metaTitle: "Delhi to Agra One Day Trip Guide – Itinerary, Timings & Tips",
    metaDescription: "Plan a Delhi to Agra one day trip: hour-by-hour itinerary, Taj Mahal and Agra Fort timings, time needed at each sight, lunch spots and return planning.",
    h1: "Delhi to Agra One Day Trip Guide",
    intro: [
      "Seeing Agra in a single day from Delhi is entirely doable with an early start and a sensible order of sights. This guide gives you a tested itinerary, how long to spend at each place, what to skip if you are short of time, and how to plan the drive back.",
    ],
    image: { src: AGRA_IMG, alt: "Taj Mahal, the highlight of a one day trip from Delhi to Agra" },
    facts: [
      ["Leave Delhi", "5:30–6:00 AM"],
      ["Time in Agra", "6–7 hours"],
      ["Must-see", "Taj Mahal, Agra Fort"],
      ["Avoid", "Fridays"],
    ],
    sections: [
      {
        h2: "Before you go: three rules for a good day trip",
        blocks: [
          { t: "ol", items: [
            "**Never go on a Friday.** The Taj Mahal is closed to general visitors on Fridays.",
            "**Leave early.** Every hour you leave after 6 AM costs you time in Agra and adds traffic.",
            "**Book tickets online.** Taj Mahal tickets bought online skip the ticket counter and carry a small discount.",
          ] },
        ],
      },
      {
        h2: "Hour-by-hour itinerary",
        blocks: [
          { t: "table", head: ["Time", "What to do", "Time needed"], rows: [
            ["5:30 AM", "Leave Delhi", ""],
            ["7:30 AM", "Breakfast at an expressway food court", "20–30 min"],
            ["9:15 AM", "Arrive at Taj parking (East or West Gate side); electric shuttle to the gate", "15 min"],
            ["9:30 AM – 12:15 PM", "Taj Mahal: gardens, main mausoleum, mosque and riverside terrace", "2.5–3 h"],
            ["12:30 – 1:30 PM", "Lunch near Taj Ganj or Fatehabad Road", "1 h"],
            ["1:45 – 3:15 PM", "Agra Fort: Diwan-i-Am, Diwan-i-Khas, Musamman Burj", "1.5 h"],
            ["3:30 – 4:30 PM", "Itimad-ud-Daulah (Baby Taj)", "45–60 min"],
            ["4:45 – 5:30 PM", "Mehtab Bagh for the Taj across the river, or shopping", "45 min"],
            ["5:45 PM", "Leave Agra", ""],
            ["9:30 PM", "Back in Delhi", ""],
          ] },
          { t: "note", text: "Sunset and closing times shift through the year. In winter, monuments close earlier; move Mehtab Bagh before Itimad-ud-Daulah if needed." },
        ],
      },
      {
        h2: "Sightseeing order explained",
        blocks: [
          { t: "h3", text: "Why the Taj Mahal first" },
          { t: "p", text: "Morning light is softer, the marble is cooler underfoot, and crowds build through the day. Doing the Taj first also means that if traffic delays you, you have not missed the main reason for the trip." },
          { t: "h3", text: "Agra Fort after lunch" },
          { t: "p", text: "Agra Fort is about 2.5 km from the Taj, so it slots in neatly after lunch. Its red sandstone courtyards have more shade than the Taj gardens, which helps in the afternoon heat." },
          { t: "h3", text: "Baby Taj and Mehtab Bagh to finish" },
          { t: "p", text: "Both are on the east bank of the Yamuna and close to each other. Mehtab Bagh offers the classic view of the Taj from across the river and is best in the late afternoon." },
        ],
      },
      {
        h2: "Tickets and entry at a glance",
        blocks: [
          { t: "table", head: ["Monument", "Indian visitors", "Foreign visitors"], rows: [
            ["Taj Mahal (entry)", "₹50", "₹1,100"],
            ["Taj Mahal main mausoleum", "+ ₹200", "+ ₹200"],
            ["Agra Fort", "₹50", "₹650"],
          ], caption: "As published by the Archaeological Survey of India. Children under 15 enter free. Online tickets carry a small discount. Rates can change; confirm on the official site." },
        ],
      },
      {
        h2: "If you have less time",
        blocks: [
          { t: "ul", items: [
            "Skip Itimad-ud-Daulah and see Mehtab Bagh only.",
            "Do the Taj gardens without the main mausoleum if queues are very long.",
            "Have lunch at your hotel or a restaurant inside the Taj Ganj area to save driving.",
          ] },
        ],
      },
      {
        h2: "If you have more time",
        blocks: [
          { t: "p", text: "Fatehpur Sikri, about 40 km from Agra, needs at least two to three hours including the drive. It does not fit comfortably into a same-day trip. Make it a two-day [round trip](/delhi-to-agra-round-trip-taxi) instead, or start before 5 AM and accept a late return." },
        ],
      },
      {
        h2: "Getting there and back",
        blocks: [
          { t: "p", text: `A taxi gives you door-to-door travel and a car waiting at each monument. A [same day return taxi](/delhi-to-agra-same-day-return-taxi) for about ${SAME_DAY_KM} km costs about ${est(SAME_DAY_KM, RATE.sedan)} base in a sedan, plus tolls, parking, driver allowance and GST. Trains are faster between stations but need local taxis in Agra and fixed departure times.` },
        ],
      },
      {
        h2: "What to carry",
        blocks: [
          { t: "ul", items: [
            "ID for every adult (foreign visitors: passport).",
            "Water bottle (one small bottle is usually allowed inside the Taj).",
            "Cap, sunglasses and sunscreen from March to October.",
            "Comfortable shoes; shoe covers are provided at the mausoleum.",
            "Minimal bags: large bags, food, tripods and many electronic items are not allowed inside the Taj. Leave them in the car.",
          ] },
        ],
      },
      {
        h2: "Food and shopping",
        blocks: [
          { t: "p", text: "Agra is known for petha (a translucent sweet made from ash gourd), Mughlai cooking and the bedai-and-jalebi breakfast of the old city. For shopping, look for marble inlay work (pietra dura), leather goods and carpets. Buy from fixed-price government emporiums or shops you have researched, and be cautious about guides who push particular shops." },
        ],
      },
    ],
    faqs: [
      { question: "Can I see Agra in one day from Delhi?", answer: "Yes. Leave by 6 AM and you will have six to seven hours for the Taj Mahal, Agra Fort and one or two more sights." },
      { question: "How much time is needed at the Taj Mahal?", answer: "Two and a half to three hours, including security, the gardens and the main mausoleum." },
      { question: "What is the best order to see Agra in a day?", answer: "Taj Mahal in the morning, Agra Fort after lunch, then Itimad-ud-Daulah and Mehtab Bagh." },
      { question: "Can I include Fatehpur Sikri in a day trip?", answer: "Only with a very early start and late return. A two-day trip is more comfortable." },
      { question: "Is the Taj Mahal open on Friday?", answer: "No. It is closed to general visitors on Fridays." },
      { question: "How much does a day trip by taxi cost?", answer: `About ${est(SAME_DAY_KM, RATE.sedan)} base for a sedan for roughly 500 km, plus tolls, parking, allowance and GST.` },
    ],
    related: ["delhi-to-agra-same-day-return-taxi", "best-time-to-visit-taj-mahal-from-delhi", "delhi-to-agra-travel-guide", "delhi-to-agra-distance", "delhi-to-agra-private-cab", "delhi-to-agra-tempo-traveller"],
    conclusion: `A one day Agra trip from Delhi works when you start early, see the Taj first and keep the afternoon realistic. Book your car in advance and let the driver handle parking and timing. Plan your day with the [Delhi to Agra cab service](${MAIN.href}).`,
  },

  /* ───────────────────────── 19. BEST TIME ───────────────────────── */
  {
    slug: "best-time-to-visit-taj-mahal-from-delhi",
    kind: "info",
    keyword: "best time to visit taj mahal from delhi",
    label: "Best Time to Visit Taj Mahal from Delhi",
    metaTitle: "Best Time to Visit Taj Mahal from Delhi – Season, Day & Hour",
    metaDescription: "When to visit the Taj Mahal from Delhi: best months (October–March), best time of day (sunrise), weather by season, Friday closure, night viewing and planning tips.",
    h1: "Best Time to Visit the Taj Mahal from Delhi",
    intro: [
      "**Short answer:** the best months are **October to March**, the best time of day is **sunrise**, and the best day is **any day except Friday**, when the Taj is closed to visitors. Below is a month-by-month look, plus how the time you leave Delhi changes your experience.",
    ],
    image: { src: AGRA_IMG, alt: "Taj Mahal in soft light, showing the best time to visit from Delhi" },
    facts: [
      ["Best months", "October–March"],
      ["Best hour", "Sunrise"],
      ["Closed", "Fridays"],
      ["Opens", "30 min before sunrise"],
    ],
    sections: [
      {
        h2: "Visiting hours to know first",
        blocks: [
          { t: "ul", items: [
            "The Taj Mahal opens **30 minutes before sunrise** and closes **30 minutes before sunset**.",
            "It is **closed on Fridays** to general visitors (open only for afternoon prayers at the mosque).",
            "**Night viewing** is allowed on select nights around the full moon, in limited slots, with tickets bought in advance.",
          ] },
          { t: "p", text: "Timings shift with the seasons because they follow sunrise and sunset. Check the official Taj Mahal website before you travel." },
        ],
      },
      {
        h2: "Season-by-season guide",
        blocks: [
          { t: "table", head: ["Months", "Weather in Agra", "Verdict"], rows: [
            ["October–November", "Warm days, cool evenings, clear skies", "Excellent"],
            ["December–January", "Cold, with dense morning fog on many days", "Good, but sunrise views can be hidden"],
            ["February–March", "Pleasant, sunny, fewer fog days", "Excellent"],
            ["April–June", "Very hot, often above 40°C in the afternoon", "Go only at sunrise"],
            ["July–September", "Monsoon; humid with heavy showers", "Fewer crowds, greener gardens, wet marble"],
          ] },
          { t: "h3", text: "October to March: peak season" },
          { t: "p", text: "Comfortable walking weather and clear light make this the most popular time. Expect larger crowds, especially on weekends, Diwali, Christmas and New Year. Book tickets and your [taxi](/delhi-to-agra-same-day-return-taxi) early." },
          { t: "h3", text: "Winter fog" },
          { t: "p", text: "In late December and January, fog can blanket both the Taj and the Yamuna Expressway in the early morning. Sunrise photographs may be impossible on those days, and the drive from Delhi slows down. A mid-morning visit is often the better plan." },
          { t: "h3", text: "Summer" },
          { t: "p", text: "From April to June the marble platform gets very hot by late morning. If you visit then, enter at opening time and leave by 10 AM." },
          { t: "h3", text: "Monsoon" },
          { t: "p", text: "Showers bring fewer visitors and dramatic skies. Carry an umbrella and wear shoes with grip; wet marble is slippery." },
        ],
      },
      {
        h2: "Best time of day",
        blocks: [
          { t: "table", head: ["Time", "Light and crowds"], rows: [
            ["Sunrise", "Soft pink and gold light, the smallest crowds, cooler marble"],
            ["Mid-morning", "Bright white marble, crowds building, tour groups arrive"],
            ["Afternoon", "Harsh light, peak crowds and heat"],
            ["Late afternoon", "Warm light; view from Mehtab Bagh across the river at sunset"],
          ] },
        ],
      },
      {
        h2: "How to time your trip from Delhi",
        blocks: [
          { t: "p", text: "To be at the gate at sunrise you need to leave Delhi about four hours earlier. That means a 2:30 to 3:30 AM departure, depending on the season." },
          { t: "ul", items: [
            "**Sunrise on a day trip:** leave around 3 AM. A night charge may apply to the taxi.",
            "**Sunrise without the early start:** drive down the evening before, stay overnight, and walk in at opening time.",
            "**Relaxed day trip:** leave at 6 AM and reach by about 9:30 AM. See our [one day trip guide](/delhi-to-agra-one-day-trip-guide).",
          ] },
        ],
      },
      {
        h2: "Best days of the week",
        blocks: [
          { t: "p", text: "Tuesday to Thursday are usually the quietest. Saturdays and Sundays are busiest, along with the day after a Friday closure. Avoid national holidays if you want a calm visit." },
        ],
      },
      {
        h2: "Events and festivals",
        blocks: [
          { t: "ul", items: [
            "**Taj Mahotsav** is a crafts, food and culture festival held near the Taj, usually in February.",
            "**Full moon nights** bring the limited night-viewing slots.",
            "**Eid** and the **Urs of Shah Jahan** draw large crowds and may change access arrangements.",
          ] },
        ],
      },
      {
        h2: "Practical tips by season",
        blocks: [
          { t: "ul", items: [
            "Winter: carry a warm layer for the early drive and the cold marble.",
            "Summer: water, cap and sunscreen; avoid noon.",
            "Monsoon: umbrella, quick-dry clothes, sandals with grip.",
            "Any season: book Taj tickets online and keep ID ready.",
          ] },
          { t: "p", text: "Travelling as a family or with elders? A [private cab](/delhi-to-agra-private-cab) lets you leave at whatever hour suits the season." },
        ],
      },
    ],
    faqs: [
      { question: "What is the best month to visit the Taj Mahal?", answer: "October, November, February and March offer the best mix of weather and visibility." },
      { question: "What is the best time of day to see the Taj Mahal?", answer: "Sunrise, for soft light and the smallest crowds." },
      { question: "Is the Taj Mahal open on Fridays?", answer: "No. It is closed to general visitors on Fridays." },
      { question: "What time should I leave Delhi to see the sunrise at the Taj?", answer: "Around 3 AM, or stay the night before in Agra." },
      { question: "Is it worth visiting the Taj Mahal in summer?", answer: "Yes, if you go at opening time and leave before the midday heat." },
      { question: "Can I see the Taj Mahal at night?", answer: "Yes, on select nights around the full moon, with advance tickets and limited slots." },
    ],
    related: ["delhi-to-agra-one-day-trip-guide", "delhi-to-agra-travel-guide", "delhi-to-agra-same-day-return-taxi", "delhi-to-agra-private-cab", "delhi-to-agra-distance", "delhi-to-agra-round-trip-taxi"],
    conclusion: `Visit between October and March, enter at sunrise and avoid Fridays, and you will see the Taj at its best. Plan your departure from Delhi around the season and the hour you want to arrive. When you are ready, book a ride through our [Delhi to Agra taxi booking](${MAIN.href}).`,
  },

  /* ───────────────────────── 20. TRAVEL GUIDE ───────────────────────── */
  {
    slug: "delhi-to-agra-travel-guide",
    kind: "info",
    keyword: "delhi to agra travel guide",
    label: "Delhi to Agra Travel Guide",
    metaTitle: "Delhi to Agra Travel Guide – Reach, See & Stay",
    metaDescription: "Complete Delhi to Agra travel guide: car, train and bus options, attractions beyond the Taj, where to stay, local food, safety and taxi booking tips.",
    h1: "Delhi to Agra Travel Guide",
    intro: [
      "Agra is the most visited side trip from Delhi, and for good reason: three UNESCO World Heritage Sites (the Taj Mahal, Agra Fort and Fatehpur Sikri) sit within an hour of each other. This guide covers how to get there, what to see, where to stay, what to eat and how to get around.",
    ],
    image: { src: AGRA_IMG, alt: "Taj Mahal, the centrepiece of a Delhi to Agra travel guide" },
    facts: [
      ["Distance", "≈ 230 km"],
      ["World Heritage Sites", "3"],
      ["Ideal stay", "1–2 days"],
      ["Best season", "October–March"],
    ],
    sections: [
      {
        h2: "How to get from Delhi to Agra",
        blocks: [
          { t: "h3", text: "By taxi" },
          { t: "p", text: `The most flexible option: door-to-door in three and a half to four hours via the Yamuna Expressway, with the car available for sightseeing. A sedan costs about ${est(ONE_WAY_KM, RATE.sedan)} one way at ₹${RATE.sedan}/km. Choose a [one way taxi](/delhi-to-agra-one-way-taxi), [same day return](/delhi-to-agra-same-day-return-taxi) or [round trip](/delhi-to-agra-round-trip-taxi).` },
          { t: "h3", text: "By train" },
          { t: "p", text: "Premium trains such as the Gatimaan Express, Vande Bharat and Shatabdi take about one hour forty minutes to two hours between Delhi and Agra Cantt. You will need local transport at both ends." },
          { t: "h3", text: "By bus" },
          { t: "p", text: "State and private AC buses run from Delhi's interstate terminals to Agra. They are cheap but slower, and drop you at bus stands away from the monuments." },
          { t: "h3", text: "Driving yourself" },
          { t: "p", text: `Straightforward on the expressway. Carry an active FASTag, and budget about ₹${TOLL.totalCar} in tolls each way. See [route map](/delhi-to-agra-route-map) and [toll charges](/delhi-to-agra-toll-charges).` },
        ],
      },
      {
        h2: "Top attractions in and around Agra",
        blocks: [
          { t: "table", head: ["Attraction", "Why go", "Time needed"], rows: [
            ["Taj Mahal", "Shah Jahan's white marble mausoleum for Mumtaz Mahal", "2.5–3 h"],
            ["Agra Fort", "Red sandstone Mughal fort with palaces and audience halls", "1.5–2 h"],
            ["Itimad-ud-Daulah", "Delicate marble tomb often called the Baby Taj", "45 min"],
            ["Mehtab Bagh", "Riverside garden facing the Taj, best at sunset", "45 min"],
            ["Akbar's Tomb, Sikandra", "Emperor Akbar's tomb in a large garden on the Delhi side of Agra", "1 h"],
            ["Fatehpur Sikri", "Akbar's abandoned capital, about 40 km away", "2–3 h incl. drive"],
            ["Kinari Bazaar", "Busy old-city market near Jama Masjid", "1 h"],
          ] },
          { t: "p", text: "For timing and order, see the [one day trip guide](/delhi-to-agra-one-day-trip-guide)." },
        ],
      },
      {
        h2: "Where to stay",
        blocks: [
          { t: "ul", items: [
            "**Taj Ganj and the East Gate area:** walk to the Taj at sunrise; ranges from guesthouses to luxury hotels.",
            "**Fatehabad Road:** the main hotel strip, with international chains and restaurants; a short drive to the Taj.",
            "**Sadar Bazaar and Cantonment:** central, close to Agra Cantt station and markets.",
          ] },
          { t: "p", text: "Staying a night lets you see the Taj at sunrise without a 3 AM start from Delhi." },
        ],
      },
      {
        h2: "Local food to try",
        blocks: [
          { t: "ul", items: [
            "**Petha:** Agra's famous translucent sweet, in plain and flavoured versions.",
            "**Bedai with aloo sabzi and jalebi:** the classic old-city breakfast.",
            "**Mughlai dishes:** kebabs, biryani and rich curries.",
            "**Dalmoth:** a spicy lentil snack that travels well.",
          ] },
        ],
      },
      {
        h2: "Getting around Agra",
        blocks: [
          { t: "p", text: "If you arrive by taxi, keep the same car for local sightseeing. It is simpler than negotiating autos between monuments. Near the Taj, fuel-engine vehicles stop at designated parking and visitors take electric shuttles or golf carts to the gates. Cycle-rickshaws are useful in the lanes of Taj Ganj." },
        ],
      },
      {
        h2: "Combining Agra with other destinations",
        blocks: [
          { t: "ul", items: [
            "**Mathura and Vrindavan:** on the way from Delhi; add half a day. See [Delhi to Mathura cab](/delhi-to-mathura-cab-service).",
            "**Golden Triangle:** Delhi → Agra → Jaipur → Delhi in four to six days. See [Delhi to Jaipur cab](/delhi-to-jaipur-cab).",
            "**Bharatpur bird sanctuary:** about 55 km from Agra; excellent in winter.",
            "**Lucknow:** via the Agra–Lucknow Expressway, about 330 km further east.",
          ] },
        ],
      },
      {
        h2: "Safety and etiquette",
        blocks: [
          { t: "ul", items: [
            "Use official ticket counters or the online portal; ignore touts offering skip-the-line access.",
            "Hire only ASI-approved guides, who carry identity cards.",
            "Dress modestly at the Taj's mosque and in temples in Mathura and Vrindavan.",
            "Keep valuables in the car's locked boot rather than carrying them through security.",
            "Stay hydrated and avoid the midday sun in summer.",
          ] },
        ],
      },
      {
        h2: "Booking a taxi for your Agra trip",
        blocks: [
          { t: "p", text: "Choose the vehicle by group size: a [sedan](/delhi-to-agra-sedan-taxi) for up to three, an [Ertiga](/delhi-to-agra-ertiga-taxi) for families, an [Innova Crysta](/delhi-to-agra-innova-crysta-taxi) for comfort and luggage, or a [Tempo Traveller](/delhi-to-agra-tempo-traveller) for groups. Arriving by air? Book a [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi)." },
        ],
      },
    ],
    faqs: [
      { question: "How many days are enough for Agra?", answer: "One full day covers the main sights; two days let you add Fatehpur Sikri and a sunrise Taj visit." },
      { question: "What is the best way to travel from Delhi to Agra?", answer: "A taxi for door-to-door flexibility, or a premium train if you are comfortable arranging local transport." },
      { question: "Where should I stay in Agra?", answer: "Taj Ganj for walking access to the Taj, or Fatehabad Road for larger hotels." },
      { question: "What is Agra famous for apart from the Taj Mahal?", answer: "Agra Fort, Fatehpur Sikri, marble inlay work, leather goods and the sweet called petha." },
      { question: "Is Agra safe for tourists?", answer: "Yes, with normal precautions: use official tickets and guides and avoid touts." },
      { question: "Can I combine Agra and Jaipur?", answer: "Yes. Agra to Jaipur is about 240 km, forming the Golden Triangle with Delhi." },
    ],
    related: ["delhi-to-agra-one-day-trip-guide", "best-time-to-visit-taj-mahal-from-delhi", "delhi-to-agra-distance", "delhi-to-agra-route-map", "delhi-to-agra-round-trip-taxi", "delhi-airport-to-agra-taxi"],
    conclusion: `Agra rewards a little planning: travel early, see the Taj first, and give yourself enough time for the Fort and the riverside gardens. Whether you go for a day or a weekend, a taxi keeps the trip simple. Book through [GO INDIA CAB Delhi to Agra taxi](${MAIN.href}).`,
  },
]
