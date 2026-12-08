import type { ClusterPage } from "./types"
import { RATE, ONE_WAY_KM, SAME_DAY_KM, est, TOLL, fareRows, FARE_HEAD, MAIN } from "./facts"

const AGRA_IMG = "/popular-outstation/agra.jpg.webp"

export const bookingPages: ClusterPage[] = [
  /* ───────────────────────── 1. ONE WAY ───────────────────────── */
  {
    slug: "delhi-to-agra-one-way-taxi",
    kind: "booking",
    keyword: "delhi to agra one way taxi",
    label: "Delhi to Agra One Way Taxi",
    metaTitle: "Delhi to Agra One Way Taxi – Pay Single Side Only | Go India Cab",
    metaDescription: `Book a Delhi to Agra one way taxi and pay only for the drop. Sedan from ${est(ONE_WAY_KM, RATE.sedan)}, Ertiga and Innova Crysta available, 24x7 pickups across Delhi NCR.`,
    h1: "Delhi to Agra One Way Taxi",
    intro: [
      `Moving to Agra for work, catching a train from Agra Cantt, or continuing to Jaipur after the Taj? A one way taxi drops you at your Agra address and ends the trip there, so you never pay for a car that has to drive back empty with you. Fares start at about ${est(ONE_WAY_KM, RATE.sedan)} in a sedan.`,
    ],
    image: { src: AGRA_IMG, alt: "Taj Mahal in Agra, the end point of a one way taxi ride from Delhi" },
    facts: [
      ["Trip type", "Single drop, no return"],
      ["Distance", "≈ 230 km"],
      ["Drive time", "3.5–4 hours"],
      ["Sedan fare from", est(ONE_WAY_KM, RATE.sedan)],
    ],
    sections: [
      {
        h2: "What a one way taxi from Delhi to Agra actually means",
        blocks: [
          { t: "p", text: "With a one way booking you are charged for the distance you travel in one direction plus the usual extras, and the trip closes the moment you are dropped. The car and driver are then free to pick up another passenger heading back to Delhi, which is why the operator can price the drop lower than half of a round trip would suggest." },
          { t: "p", text: "This is different from booking a round trip and simply not using the return. In a round trip the car stays with you, a driver allowance is charged for every day, and you are billed for the return kilometres whether you sit in the car or not. If you have no plan to come back with the same vehicle, the one way option is almost always cheaper." },
          { t: "h3", text: "Who usually books a one way drop" },
          { t: "ul", items: [
            "Families relocating to Agra, or students joining a college in the city.",
            "Travellers on the Golden Triangle who will continue from Agra to Jaipur by another car or train.",
            "People flying out of Agra Airport (Kheria) or catching a train from Agra Cantt or Agra Fort station.",
            "Guests attending a wedding or function in Agra who will return days later with relatives.",
            "Business visitors to the leather and footwear units around Agra who already have local transport arranged.",
          ] },
        ],
      },
      {
        h2: "How the one way booking works",
        blocks: [
          { t: "ol", items: [
            "Share your exact pickup point in Delhi NCR and the full drop address in Agra, such as a hotel near Taj East Gate or a house in Kamla Nagar.",
            "Tell us the date, time and number of passengers along with the size and count of bags.",
            "Receive a written quote that names the vehicle class and lists the fare, toll treatment and any night charge.",
            "Confirm the booking. Driver name, mobile number and car number reach you before pickup.",
            "Pay as agreed and get dropped at the door. The booking ends at the drop point.",
          ] },
          { t: "note", text: "One way fares are destination-specific. A drop in central Agra and a drop at a resort on the Fatehpur Sikri road are priced differently, so always give the exact address rather than just \"Agra\"." },
        ],
      },
      {
        h2: "Route, distance and time for the drop",
        blocks: [
          { t: "p", text: "Almost every one way cab takes the six-lane Yamuna Expressway. From central Delhi the car crosses into Noida, joins the expressway at Pari Chowk in Greater Noida and runs about 165 km south-east to the Agra end near Etmadpur, before crossing the Yamuna into the city. Door to door this is roughly 230 km." },
          { t: "table", head: ["Leg", "Approx. distance", "Typical time"], rows: [
            ["Central Delhi → Pari Chowk (expressway start)", "45–55 km", "60–80 min"],
            ["Pari Chowk → Agra expressway end", "≈ 165 km", "1 h 45 min – 2 h"],
            ["Expressway end → Agra city drop", "10–20 km", "20–40 min"],
          ] },
          { t: "p", text: "Morning departures before 7 AM usually finish in about three and a half hours. A drive that starts in Delhi's evening rush can take closer to five, mostly because of the city section. For a fuller look at the road see the [Delhi to Agra distance and travel time](/delhi-to-agra-distance) page." },
        ],
      },
      {
        h2: "Pickup and drop points we cover",
        blocks: [
          { t: "p", text: "Pickups are available from any address in Delhi as well as from Noida, Ghaziabad, Gurugram and Faridabad. Common drop points in Agra include:" },
          { t: "ul", items: [
            "Hotels on Fatehabad Road and the Taj Ganj area near the East and West Gates.",
            "Agra Cantt railway station, Agra Fort station and Raja Ki Mandi station.",
            "Agra Airport (Kheria) for onward flights.",
            "Residential colonies such as Kamla Nagar, Dayal Bagh, Sikandra and Shahganj.",
            "Industrial and office areas along the Agra–Mathura highway.",
          ] },
          { t: "p", text: "Starting from the airport? The [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi) page explains terminal pickups and flight tracking." },
        ],
      },
      {
        h2: "Vehicles available for a one way drop",
        blocks: [
          { t: "p", text: "Choose the car by how many people and how much luggage are travelling. Relocations and long stays usually carry more bags than a sightseeing trip, so size up if in doubt." },
          { t: "table", head: ["Vehicle", "Best for", "One way estimate"], rows: [
            [`[Sedan](/delhi-to-agra-sedan-taxi)`, "1–3 people, two big suitcases", est(ONE_WAY_KM, RATE.sedan)],
            [`[Ertiga](/delhi-to-agra-ertiga-taxi)`, "Families of 4–5 with luggage", est(ONE_WAY_KM, RATE.suv)],
            [`[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)`, "5–6 adults, elders, heavy bags", est(ONE_WAY_KM, RATE.crysta)],
            [`[Tempo Traveller](/delhi-to-agra-tempo-traveller)`, "Groups of 9 to 26", "Quoted by seats"],
          ] },
        ],
      },
      {
        h2: "One way fare: how it is calculated",
        blocks: [
          { t: "p", text: `The estimate is the approximate one-direction distance multiplied by the vehicle's per-kilometre rate. For a sedan at ₹${RATE.sedan}/km over about ${ONE_WAY_KM} km that comes to roughly ${est(ONE_WAY_KM, RATE.sedan)}. The final quote then adds or clarifies:` },
          { t: "ul", items: [
            `**Expressway toll** – about ₹${TOLL.totalCar} for a car across the three Yamuna Expressway plazas.`,
            "**City tolls or entry fees** that apply to your particular pickup route.",
            "**Night charge** when driving falls between 10 PM and 6 AM.",
            "**Parking** at the drop point, if any is levied.",
            "**GST** where applicable.",
          ] },
          { t: "p", text: "For every vehicle and both trip types side by side, see the [Delhi to Agra taxi fare](/delhi-to-agra-taxi-fare) page." },
        ],
      },
      {
        h2: "One way or round trip: which one should you book?",
        blocks: [
          { t: "table", head: ["Your plan", "Better choice"], rows: [
            ["Staying in Agra two or more nights", "One way now, another one way when you return"],
            ["Visiting the Taj and coming back the same day", "[Same day return taxi](/delhi-to-agra-same-day-return-taxi)"],
            ["Agra plus Mathura, Vrindavan or Fatehpur Sikri over 2–3 days", "[Round trip taxi](/delhi-to-agra-round-trip-taxi)"],
            ["Agra and then onward to Jaipur", "One way to Agra, separate cab onward"],
          ] },
          { t: "p", text: "Two separate one way bookings give you full freedom on return dates. A round trip makes sense when you want the same car and driver for local sightseeing in between." },
        ],
      },
      {
        h2: "Why book your one way drop with Go India Cab",
        blocks: [
          { t: "ul", items: [
            "A written fare with tolls and night charges spelled out before you confirm.",
            "Drivers who run the Yamuna Expressway regularly and know where to stop for clean washrooms and food.",
            "Commercially registered, AC vehicles with tourist permits for crossing into Uttar Pradesh.",
            "24x7 phone support if your plans or pickup time change on the day.",
            "Pickups from every part of Delhi NCR, not just central Delhi.",
          ] },
        ],
      },
      {
        h2: "Tips for a smooth one way ride",
        blocks: [
          { t: "ul", items: [
            "If you have a train to catch in Agra, keep at least a 90-minute buffer over the expected drive time.",
            "In December and January, fog on the expressway can slow traffic before 9 AM; plan accordingly.",
            "Keep water and snacks handy; there are food courts on the expressway, but long stretches between them.",
            "Share live location with family if you are travelling alone; the driver details on your confirmation help too.",
            "Carry ID for every passenger if you will check into a hotel on arrival.",
          ] },
        ],
      },
      {
        h2: "More drops from Delhi",
        blocks: [
          { t: "p", text: "Not going to Agra after all? One way taxis also run to [Mathura](/delhi-to-mathura-cab-service), [Vrindavan](/delhi-to-vrindavan-cab-service), [Jaipur](/delhi-to-jaipur-cab) and [Lucknow](/delhi-to-lucknow-cab-service). Every Agra option, including round trips, is listed on the main [Delhi to Agra cab service](" + MAIN.href + ") page." },
        ],
      },
    ],
    faqs: [
      { question: "How much is a one way taxi from Delhi to Agra?", answer: `A sedan one way costs about ${est(ONE_WAY_KM, RATE.sedan)}, an Ertiga about ${est(ONE_WAY_KM, RATE.suv)} and an Innova Crysta about ${est(ONE_WAY_KM, RATE.crysta)} for roughly 230 km. Expressway toll, night charges and GST are confirmed in the written quote.` },
      { question: "Do I pay for the return journey on a one way booking?", answer: "No. A one way booking is billed for the drop only. The trip ends when you reach your Agra address." },
      { question: "Can I add a stop on the way, such as Mathura?", answer: "Yes, but it changes the route and the waiting time, so it is quoted separately. Mention the stop at booking." },
      { question: "Is a one way cab available late at night?", answer: "Yes, pickups run 24 hours. A night charge applies if driving falls between 10 PM and 6 AM, and it is shown in the quote." },
      { question: "Can I book a one way taxi from Agra back to Delhi later?", answer: "Yes. Book it as a separate one way trip with your Agra pickup address and date." },
      { question: "How early should I book?", answer: "A day ahead is usually enough for sedans. For weekends, long holidays and Tempo Travellers, booking three to five days ahead gives the best choice of vehicles." },
    ],
    related: ["delhi-to-agra-round-trip-taxi", "delhi-to-agra-taxi-fare", "delhi-to-agra-sedan-taxi", "delhi-airport-to-agra-taxi", "delhi-to-agra-distance", "delhi-to-agra-toll-charges"],
    conclusion: `A one way taxi is the simplest and most economical way to get from Delhi to Agra when you are not coming back with the same car. Give us the exact pickup and drop addresses, pick the vehicle that fits your bags, and you will have a written fare before you commit. For return trips and every other option, visit our [Delhi to Agra taxi booking](${MAIN.href}) page.`,
  },

  /* ───────────────────────── 2. ROUND TRIP ───────────────────────── */
  {
    slug: "delhi-to-agra-round-trip-taxi",
    kind: "booking",
    keyword: "delhi to agra round trip taxi",
    label: "Delhi to Agra Round Trip Taxi",
    metaTitle: "Delhi to Agra Round Trip Taxi – Same Car & Driver Both Ways",
    metaDescription: "Delhi to Agra round trip taxi with the same car and driver for the whole trip. Multi-day plans, Mathura–Vrindavan add-ons, clear per-km billing and driver allowance.",
    h1: "Delhi to Agra Round Trip Taxi",
    intro: [
      "A round trip keeps one car and one driver with you from the moment you leave Delhi until you are back home. It suits travellers who want to explore Agra at their own pace, add Mathura, Vrindavan or Fatehpur Sikri, and not worry about finding a cab for the return.",
    ],
    image: { src: AGRA_IMG, alt: "Taj Mahal viewed on a Delhi to Agra round trip taxi tour" },
    facts: [
      ["Trip type", "Return with same car"],
      ["Typical length", "1–3 days"],
      ["Billing", "Per km + driver allowance"],
      ["Sedan rate", `₹${RATE.sedan}/km`],
    ],
    sections: [
      {
        h2: "How a round trip booking is different",
        blocks: [
          { t: "p", text: "On a round trip the car is reserved for you for the full duration. You decide when to leave each place, where to stop, and when to head back. Billing follows the total kilometres the car runs, with a daily minimum distance and a daily driver allowance, so the quote reflects how many days you keep the vehicle rather than just the distance between the two cities." },
          { t: "p", text: "If you only want to see the Taj and return the same evening, the dedicated [same day return taxi](/delhi-to-agra-same-day-return-taxi) page is a better fit. This page is about trips that stretch across one or more nights, or that include extra towns." },
        ],
      },
      {
        h2: "Popular round trip itineraries",
        blocks: [
          { t: "h3", text: "Two days: Agra at an easy pace" },
          { t: "p", text: "Day one: leave Delhi by 7 AM, check in, visit Agra Fort after lunch and watch sunset at Mehtab Bagh across the river. Day two: enter the Taj Mahal at opening time, breakfast, then Itimad-ud-Daulah (the Baby Taj) and head back to Delhi by mid-afternoon." },
          { t: "h3", text: "Two days: Mathura, Vrindavan and Agra" },
          { t: "p", text: "Exit the expressway for Mathura and Vrindavan on the way down, spend the afternoon at Krishna Janmabhoomi, Banke Bihari temple and ISKCON, then continue to Agra for the night. Spend the second morning at the Taj and Agra Fort before returning." },
          { t: "h3", text: "Three days: Agra with Fatehpur Sikri and Bharatpur" },
          { t: "p", text: "Add Fatehpur Sikri, about 40 km west of Agra, and the Keoladeo bird sanctuary at Bharatpur, which is particularly good from November to February. The extra day lets you avoid rushing either site." },
          { t: "note", text: "Monument entry tickets, guide fees and bird sanctuary rickshaws are never part of the cab fare. Budget for them separately." },
        ],
      },
      {
        h2: "Distance you can expect to be billed",
        blocks: [
          { t: "table", head: ["Itinerary", "Approx. total km"], rows: [
            ["Delhi – Agra – Delhi, 2 days", "500–560 km"],
            ["Delhi – Mathura – Vrindavan – Agra – Delhi", "540–600 km"],
            ["Delhi – Agra – Fatehpur Sikri – Bharatpur – Delhi", "620–700 km"],
          ] },
          { t: "p", text: "These ranges include local driving in Agra. Your quote applies the daily minimum, so a short two-day trip may be billed slightly above the kilometres actually driven." },
        ],
      },
      {
        h2: "Round trip fare structure",
        blocks: [
          { t: "p", text: "A round trip quote is built from four parts. Ask for each one in writing:" },
          { t: "ol", items: [
            `**Kilometres × rate** – ₹${RATE.sedan}/km sedan, ₹${RATE.suv}/km Ertiga, ₹${RATE.crysta}/km Innova Crysta.`,
            "**Daily minimum distance** – the floor that applies to each calendar day of the booking.",
            "**Driver allowance** – a fixed amount per day (and per night if the driver stays over) covering the driver's meals and stay.",
            `**Tolls, parking and state charges** – including about ₹${TOLL.totalCar} each way on the Yamuna Expressway for a car.`,
          ] },
          { t: "table", head: ["Vehicle", "Rate", "Estimate for ~550 km"], rows: [
            ["[Sedan](/delhi-to-agra-sedan-taxi)", `₹${RATE.sedan}/km`, est(550, RATE.sedan)],
            ["[Ertiga](/delhi-to-agra-ertiga-taxi)", `₹${RATE.suv}/km`, est(550, RATE.suv)],
            ["[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)", `₹${RATE.crysta}/km`, est(550, RATE.crysta)],
          ], caption: "Estimates exclude driver allowance, tolls, parking and GST." },
        ],
      },
      {
        h2: "Waiting time and return scheduling",
        blocks: [
          { t: "p", text: "Because the car is yours for the trip, waiting at monuments and hotels is part of the booking rather than an extra. Drivers usually wait at the designated tourist parking, since private vehicles cannot go up to the Taj gates. From the Taj parking at Shilpgram or the East Gate lot, electric buses and golf carts take visitors to the entrance." },
          { t: "ul", items: [
            "Fix a rough return time on your last day so the driver can rest and plan fuel.",
            "Tell the driver the night before if you want an early start for the Taj sunrise entry.",
            "If you extend the trip by a day, call support so the booking and allowance are updated.",
          ] },
        ],
      },
      {
        h2: "Driver stay and night arrangements",
        blocks: [
          { t: "p", text: "On multi-day trips the driver arranges his own stay; this is what the night allowance covers. You don't need to book a room for him. Most hotels in Agra have parking and a driver's waiting area. Let us know the hotel name in advance so the driver can confirm parking." },
        ],
      },
      {
        h2: "Benefits of a round trip with Go India Cab",
        blocks: [
          { t: "ul", items: [
            "Same car and driver throughout, so your bags can stay locked in the boot between stops.",
            "Freedom to change the order of sightseeing on the day.",
            "Clear billing based on kilometres, allowance and actual tolls with no hidden extras.",
            "Option to add Mathura, Vrindavan, Fatehpur Sikri or Bharatpur without rebooking.",
            "Drivers familiar with Agra's parking rules and monument timings.",
          ] },
        ],
      },
      {
        h2: "Practical tips for round trips",
        blocks: [
          { t: "ul", items: [
            "The Taj Mahal is closed to general visitors on Fridays, so build your plan around it.",
            "Keep the hotel and driver's numbers saved; network can be weak inside some monuments.",
            "Note the odometer at start and end. It keeps the kilometre billing transparent for both sides.",
            "Settle toll receipts as you go, or confirm that tolls are already in your quote.",
          ] },
          { t: "p", text: "For detailed toll figures see [Delhi to Agra toll charges](/delhi-to-agra-toll-charges)." },
        ],
      },
      {
        h2: "Related routes",
        blocks: [
          { t: "p", text: "A round trip can also cover [Mathura](/delhi-to-mathura-cab-service) and [Vrindavan](/delhi-to-vrindavan-cab-service), or extend into Rajasthan with [Delhi to Jaipur](/delhi-to-jaipur-cab). For single drops, see the [one way taxi](/delhi-to-agra-one-way-taxi) option." },
        ],
      },
    ],
    faqs: [
      { question: "How is a Delhi to Agra round trip taxi charged?", answer: "By total kilometres driven at the vehicle's per-km rate, subject to a daily minimum, plus a daily driver allowance, tolls, parking and GST." },
      { question: "Can the same car take me to Mathura and Vrindavan too?", answer: "Yes. Add them when booking; the route and total kilometres are adjusted in your quote." },
      { question: "Do I need to arrange the driver's hotel?", answer: "No. The driver's night allowance covers his stay and meals." },
      { question: "What if I want to stay one more day?", answer: "Call support. The booking is extended and the extra day's minimum and allowance are added." },
      { question: "Is the round trip cheaper than two one way trips?", answer: "For one or two nights with local sightseeing, usually yes, because you also get the car in Agra. For longer stays without much local driving, two one way bookings can work out cheaper." },
      { question: "Are monument tickets included?", answer: "No. Entry tickets, guides and battery-vehicle fares at monuments are always paid separately." },
    ],
    related: ["delhi-to-agra-one-way-taxi", "delhi-to-agra-same-day-return-taxi", "delhi-to-agra-taxi-fare", "delhi-to-agra-innova-crysta-taxi", "delhi-to-agra-travel-guide", "delhi-to-agra-toll-charges"],
    conclusion: `A round trip gives you one dependable car and driver for the whole Agra holiday, with room to add Mathura, Vrindavan or Fatehpur Sikri. Ask for the kilometre estimate, daily minimum and driver allowance in writing and you will know your cost upfront. Compare every option on the [Delhi to Agra cab service](${MAIN.href}) page.`,
  },

  /* ───────────────────────── 3. FARE ───────────────────────── */
  {
    slug: "delhi-to-agra-taxi-fare",
    kind: "booking",
    keyword: "delhi to agra taxi fare",
    label: "Delhi to Agra Taxi Fare",
    metaTitle: "Delhi to Agra Taxi Fare – Price List & Per Km Rates",
    metaDescription: `Delhi to Agra taxi fare by vehicle: sedan ₹${RATE.sedan}/km (one way from ${est(ONE_WAY_KM, RATE.sedan)}), Ertiga ₹${RATE.suv}/km, Innova Crysta ₹${RATE.crysta}/km, Tempo Traveller. Tolls and extras explained.`,
    h1: "Delhi to Agra Taxi Fare",
    intro: [
      "This page breaks down exactly how much a taxi from Delhi to Agra costs, vehicle by vehicle, for one way and same-day return trips, and which extras are added on top. Use it to budget before you request a quote, or to check a quote you already have.",
    ],
    image: { src: "/hero_white_sedan.webp", alt: "White sedan taxi used for Delhi to Agra fare comparison" },
    facts: [
      ["Sedan", `₹${RATE.sedan}/km`],
      ["Ertiga", `₹${RATE.suv}/km`],
      ["Innova Crysta", `₹${RATE.crysta}/km`],
      ["12-seat Tempo", `₹${RATE.tempo12}/km`],
    ],
    sections: [
      {
        id: "fare-table",
        h2: "Delhi to Agra taxi fare by vehicle",
        blocks: [
          { t: "p", text: `Estimates use about ${ONE_WAY_KM} km for a one way drop and about ${SAME_DAY_KM} km for a same-day Delhi–Agra–Delhi trip that includes local driving in Agra.` },
          { t: "table", head: FARE_HEAD, rows: fareRows(), caption: "Base fare estimates. Tolls, parking, night charges, driver allowance on round trips and GST are added in the quote." },
          { t: "h3", text: "Larger Tempo Travellers" },
          { t: "table", head: ["Seats", "Rate", "One way (~230 km)", "Same-day return (~500 km)"], rows: [
            ["9 seater", `₹${RATE.tempo9}/km`, est(ONE_WAY_KM, RATE.tempo9), est(SAME_DAY_KM, RATE.tempo9)],
            ["16 seater", `₹${RATE.tempo16}/km`, est(ONE_WAY_KM, RATE.tempo16), est(SAME_DAY_KM, RATE.tempo16)],
            ["20 seater", `₹${RATE.tempo20}/km`, est(ONE_WAY_KM, RATE.tempo20), est(SAME_DAY_KM, RATE.tempo20)],
            ["26 seater", `₹${RATE.tempo26}/km`, est(ONE_WAY_KM, RATE.tempo26), est(SAME_DAY_KM, RATE.tempo26)],
          ] },
        ],
      },
      {
        h2: "How the per-kilometre rate becomes your fare",
        blocks: [
          { t: "p", text: "The calculation is the same for every vehicle:" },
          { t: "p", text: "**Fare = billable kilometres × rate per km + driver allowance (round trips) + tolls + parking + night charge (if any) + GST**" },
          { t: "p", text: `For example, a sedan same-day trip of about ${SAME_DAY_KM} km at ₹${RATE.sedan}/km gives a base of roughly ${est(SAME_DAY_KM, RATE.sedan)}. Add about ₹${TOLL.totalCar * 2} in expressway tolls for both directions, Agra parking, and a day's driver allowance to reach your total.` },
          { t: "p", text: "Billable kilometres start from your pickup point, so a pickup in Rohini or Dwarka is billed slightly more than one in South Delhi, which is closer to the Noida side." },
        ],
      },
      {
        h2: "One way fare vs round trip fare",
        blocks: [
          { t: "table", head: ["", "One way", "Round trip / same-day return"], rows: [
            ["What you pay for", "The drop distance only", "All kilometres driven, with a daily minimum"],
            ["Driver allowance", "Not charged separately", "Charged per day"],
            ["Return kilometres", "Not charged", "Charged"],
            ["Car waits for you", "No", "Yes, throughout"],
            ["Best for", "Staying in Agra or moving on", "Sightseeing and coming back"],
          ] },
          { t: "p", text: "Read more on the [one way taxi](/delhi-to-agra-one-way-taxi), [round trip taxi](/delhi-to-agra-round-trip-taxi) and [same day return taxi](/delhi-to-agra-same-day-return-taxi) pages." },
        ],
      },
      {
        h2: "Charges added on top of the base fare",
        blocks: [
          { t: "h3", text: "Toll tax" },
          { t: "p", text: `The Yamuna Expressway has three toll plazas for cars: Jewar (₹${TOLL.jewar}), Mathura (₹${TOLL.mathura}) and Agra (₹${TOLL.agra}) per the expressway authority's published car rates, about ₹${TOLL.totalCar} one way. Larger vehicles pay higher rates. Details are on the [toll charges](/delhi-to-agra-toll-charges) page.` },
          { t: "h3", text: "Parking" },
          { t: "p", text: "Monument and hotel parking in Agra is paid as per actual receipts. The Taj Mahal's official parking lots are some distance from the gates, and visitors cover the last stretch by electric vehicle." },
          { t: "h3", text: "Driver allowance" },
          { t: "p", text: "Applies to round trips and same-day returns. It covers the driver's meals and, on overnight trips, stay. The amount is stated in your quote." },
          { t: "h3", text: "Night charge" },
          { t: "p", text: "Applies when driving takes place between 10 PM and 6 AM. Starting at 5 AM or returning after 10 PM can trigger it." },
          { t: "h3", text: "GST" },
          { t: "p", text: "Added as per government rules for passenger transport." },
        ],
      },
      {
        h2: "What changes the fare",
        blocks: [
          { t: "ul", items: [
            "**Pickup location:** Gurugram and West Delhi pickups add kilometres compared with Noida or South-East Delhi.",
            "**Extra stops:** Mathura, Vrindavan or Fatehpur Sikri add distance and waiting time.",
            "**Season and dates:** long weekends and festivals affect availability, especially for Innova Crysta and Tempo Travellers.",
            "**Timing:** very early or late drives may carry a night charge.",
            "**Vehicle choice:** each step up in size raises the per-km rate.",
          ] },
        ],
      },
      {
        h2: "Fare by vehicle: where to read more",
        blocks: [
          { t: "ul", items: [
            "[Delhi to Agra sedan taxi](/delhi-to-agra-sedan-taxi): Dzire and Etios for up to 4 passengers.",
            "[Delhi to Agra Ertiga taxi](/delhi-to-agra-ertiga-taxi): 6-seat family MPV.",
            "[Delhi to Agra Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi): premium 7-seater.",
            "[Delhi to Agra Tempo Traveller](/delhi-to-agra-tempo-traveller): 9 to 26 seats for groups.",
          ] },
        ],
      },
      {
        h2: "How to get an exact fare",
        blocks: [
          { t: "ol", items: [
            "Enter pickup, destination, date and passengers in the booking form at the top of this page, or call us.",
            "Choose the vehicle and say whether it is one way or return.",
            "Receive a written fare that lists base fare, tolls, parking treatment, allowance and GST.",
            "Confirm only when every line is clear to you.",
          ] },
        ],
      },
      {
        h2: "Ways to keep the fare down",
        blocks: [
          { t: "ul", items: [
            "Book a sedan if you are three or fewer with normal luggage. It is the lowest per-km rate.",
            "Start after 6 AM and return before 10 PM to avoid night charges.",
            "Combine Mathura and Agra in one round trip instead of two separate trips.",
            "If you will stay in Agra for several days without local driving, book two one way trips instead of a long round trip.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "What is the Delhi to Agra taxi fare for a sedan?", answer: `About ${est(ONE_WAY_KM, RATE.sedan)} one way and about ${est(SAME_DAY_KM, RATE.sedan)} for a same-day return (base fare at ₹${RATE.sedan}/km), plus tolls, parking, driver allowance on return trips and GST.` },
      { question: "What is the per km rate for an Innova Crysta to Agra?", answer: `₹${RATE.crysta} per km. A one way drop works out to about ${est(ONE_WAY_KM, RATE.crysta)} before extras.` },
      { question: "Is toll included in the Delhi to Agra taxi fare?", answer: `The per-km fare does not include toll. Your written quote either adds it (about ₹${TOLL.totalCar} one way for a car) or states that it is paid as per receipts.` },
      { question: "Why is a round trip more than double the one way fare?", answer: "Because it adds a daily driver allowance and local driving in Agra, and the car is reserved for you all day." },
      { question: "Is there a fixed fare for a same-day Agra trip?", answer: "The quote is fixed once you confirm the vehicle, pickup point and plan. Extra kilometres or hours beyond the plan are charged at the stated rates." },
      { question: "Are monument tickets part of the taxi fare?", answer: "No. Monument entry, guides and battery vehicles are separate." },
    ],
    related: ["delhi-to-agra-sedan-taxi", "delhi-to-agra-ertiga-taxi", "delhi-to-agra-innova-crysta-taxi", "delhi-to-agra-tempo-traveller", "delhi-to-agra-toll-charges", "delhi-to-agra-one-way-taxi"],
    conclusion: `Delhi to Agra taxi fares are straightforward once you separate the per-km base from tolls, parking, allowance and tax. Use the tables above to budget, then ask for a written quote for your exact pickup and plan. To book, head to our [Delhi to Agra cab service](${MAIN.href}) page or call us any time.`,
  },

  /* ───────────────────────── 4. SAME DAY RETURN ───────────────────────── */
  {
    slug: "delhi-to-agra-same-day-return-taxi",
    kind: "booking",
    keyword: "delhi to agra same day return taxi",
    label: "Delhi to Agra Same Day Return Taxi",
    metaTitle: "Delhi to Agra Same Day Return Taxi – Taj Mahal Day Trip by Cab",
    metaDescription: `Same day return taxi from Delhi to Agra: early pickup, Taj Mahal and Agra Fort, back in Delhi by night. Sedan from about ${est(SAME_DAY_KM, RATE.sedan)} base for ~500 km.`,
    h1: "Delhi to Agra Same Day Return Taxi",
    intro: [
      "See the Taj Mahal and be back in Delhi the same night. A same day return taxi picks you up early, waits while you explore Agra, and drives you home after sunset, with one car and one driver for the full day.",
    ],
    image: { src: AGRA_IMG, alt: "Taj Mahal visited on a same day return taxi trip from Delhi" },
    facts: [
      ["Total distance", "≈ 500 km"],
      ["Day length", "14–16 hours"],
      ["Time in Agra", "6–7 hours"],
      ["Sedan base", est(SAME_DAY_KM, RATE.sedan)],
    ],
    sections: [
      {
        h2: "Is a same day return to Agra realistic?",
        blocks: [
          { t: "p", text: "Yes, and it is one of the most common trips we run. The expressway makes each direction about three and a half to four hours, leaving six to seven hours in Agra if you leave Delhi by 6 AM. That is enough for the Taj Mahal, Agra Fort, lunch and one more stop without rushing." },
          { t: "p", text: "What you cannot do comfortably in one day is add Fatehpur Sikri and Mathura as well. If those are on your list, the [round trip taxi](/delhi-to-agra-round-trip-taxi) page covers two- and three-day plans." },
        ],
      },
      {
        h2: "Sample timeline for the day",
        blocks: [
          { t: "table", head: ["Time", "Plan"], rows: [
            ["5:30–6:00 AM", "Pickup from your Delhi address"],
            ["7:30 AM", "Breakfast stop at an expressway food court"],
            ["9:30 AM", "Reach Agra; head to the Taj parking"],
            ["9:45 AM – 12:30 PM", "Taj Mahal visit including the main mausoleum"],
            ["12:45 – 1:45 PM", "Lunch in Taj Ganj or Fatehabad Road"],
            ["2:00 – 3:30 PM", "Agra Fort"],
            ["3:45 – 4:45 PM", "Itimad-ud-Daulah, or shopping for marble inlay and petha"],
            ["5:00 – 5:30 PM", "Mehtab Bagh for the Taj at sunset (seasonal timing)"],
            ["6:00 PM", "Start back to Delhi"],
            ["9:30–10:00 PM", "Drop at home"],
          ] },
          { t: "note", text: "The Taj Mahal opens 30 minutes before sunrise and closes 30 minutes before sunset, and is closed to general visitors on Fridays. Do not plan a same-day trip on a Friday." },
        ],
      },
      {
        h2: "Choosing your pickup time",
        blocks: [
          { t: "p", text: "Leaving earlier is the single biggest improvement you can make. A 5:30 AM start avoids Delhi traffic, gets you to the Taj before the late-morning crowds and the heat, and leaves room for a relaxed lunch. If you want to see the Taj at sunrise, plan a 3:30 AM departure, though a night charge may then apply." },
          { t: "p", text: "In winter, fog can slow early expressway driving. From mid-December to January a 6:30 AM start is often more comfortable." },
        ],
      },
      {
        h2: "Fare for a same day return",
        blocks: [
          { t: "p", text: `A same-day trip runs roughly ${SAME_DAY_KM} km including driving around Agra. The base estimate is kilometres × rate, plus one day's driver allowance, toll both ways (about ₹${TOLL.totalCar} each direction for a car), parking and GST.` },
          { t: "table", head: ["Vehicle", "Rate", "Base for ~500 km"], rows: [
            ["[Sedan](/delhi-to-agra-sedan-taxi)", `₹${RATE.sedan}/km`, est(SAME_DAY_KM, RATE.sedan)],
            ["[Ertiga](/delhi-to-agra-ertiga-taxi)", `₹${RATE.suv}/km`, est(SAME_DAY_KM, RATE.suv)],
            ["[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)", `₹${RATE.crysta}/km`, est(SAME_DAY_KM, RATE.crysta)],
            ["[Tempo Traveller 12](/delhi-to-agra-tempo-traveller)", `₹${RATE.tempo12}/km`, est(SAME_DAY_KM, RATE.tempo12)],
          ] },
          { t: "p", text: "See the full [Delhi to Agra taxi fare](/delhi-to-agra-taxi-fare) breakdown for larger groups." },
        ],
      },
      {
        h2: "While you are inside the monuments",
        blocks: [
          { t: "p", text: "Petrol and diesel vehicles are not allowed right up to the Taj Mahal. The driver drops you at the official parking area and you continue on the electric shuttle. He waits at the parking and you call him when you are back. At Agra Fort, the parking is close to the Amar Singh Gate entrance." },
          { t: "ul", items: [
            "Leave large bags in the car; the Taj has strict rules on what can be carried inside.",
            "Keep your phone charged and save the driver's number.",
            "Tell the driver your expected exit time, so he can be ready with the AC running in summer.",
          ] },
        ],
      },
      {
        h2: "Who this trip suits",
        blocks: [
          { t: "ul", items: [
            "Visitors to Delhi with just one free day for Agra.",
            "Families with children who prefer to sleep in their own beds.",
            "Business travellers fitting in the Taj between meetings.",
            "Overseas guests on a short India stopover.",
          ] },
          { t: "p", text: "For a detailed sightseeing order, see our [Delhi to Agra one day trip guide](/delhi-to-agra-one-day-trip-guide)." },
        ],
      },
      {
        h2: "Why book your day trip with us",
        blocks: [
          { t: "ul", items: [
            "Drivers who know the Taj parking system and can suggest the best gate for your timing.",
            "A written quote showing kilometres, allowance and tolls.",
            "Support available through the night for late returns.",
            "Sedans for couples, Crystas for elders, Tempo Travellers for groups.",
          ] },
        ],
      },
      {
        h2: "Make the most of the day",
        blocks: [
          { t: "ul", items: [
            "Buy Taj tickets online in advance to skip the ticket counter queue.",
            "Wear comfortable shoes; there is a lot of walking on marble and stone.",
            "Carry a hat and water from April to June, when afternoons are very hot.",
            "Book lunch near the Taj to save driving time.",
          ] },
          { t: "p", text: "Not sure which month to go? Read [best time to visit the Taj Mahal from Delhi](/best-time-to-visit-taj-mahal-from-delhi)." },
        ],
      },
    ],
    faqs: [
      { question: "Can I do Delhi to Agra and back in one day by taxi?", answer: "Yes. Leaving Delhi by 6 AM gives you six to seven hours in Agra and gets you home by about 10 PM." },
      { question: "What is the same day return taxi fare from Delhi to Agra?", answer: `The base is about ${est(SAME_DAY_KM, RATE.sedan)} for a sedan for roughly 500 km, plus driver allowance, tolls both ways, parking and GST.` },
      { question: "What time should the cab pick me up?", answer: "Between 5:30 and 6 AM for most of the year, and around 6:30 AM in foggy winter months." },
      { question: "Can I visit the Taj Mahal on a Friday?", answer: "No. The Taj is closed to general visitors on Fridays, so choose another day." },
      { question: "Will the driver wait while I sightsee?", answer: "Yes, the car stays with you all day and waits at monument parking." },
      { question: "Can I add Mathura on the same day?", answer: "It is possible but makes the day very long. A two-day round trip is more comfortable." },
    ],
    related: ["delhi-to-agra-one-day-trip-guide", "delhi-to-agra-round-trip-taxi", "delhi-to-agra-taxi-fare", "best-time-to-visit-taj-mahal-from-delhi", "delhi-to-agra-private-cab", "delhi-to-agra-sedan-taxi"],
    conclusion: `A same day return taxi turns the Taj Mahal into an easy day out from Delhi. Start early, skip Fridays, and let one driver handle the whole day. To book, call us or use our [GO INDIA CAB Delhi to Agra taxi](${MAIN.href}) page.`,
  },

  /* ───────────────────────── 5. PRIVATE CAB ───────────────────────── */
  {
    slug: "delhi-to-agra-private-cab",
    kind: "booking",
    keyword: "delhi to agra private cab",
    label: "Delhi to Agra Private Cab",
    metaTitle: "Delhi to Agra Private Cab – Car & Driver Just for You",
    metaDescription: "Book a Delhi to Agra private cab: a car and driver only for your group, no sharing, your own timing and stops. Ideal for families, couples, elders and overseas guests.",
    h1: "Delhi to Agra Private Cab",
    intro: [
      "A private cab is a car and a driver booked only for you. No co-passengers, no fixed bus schedule and no group tour timetable. You leave when you want, stop where you like and spend as long as you need at each place in Agra.",
    ],
    image: { src: "/hero_white_sedan.webp", alt: "Private cab with driver for a Delhi to Agra journey" },
    facts: [
      ["Sharing", "None, your group only"],
      ["Timing", "You choose"],
      ["Stops", "On request"],
      ["Vehicles", "Sedan to Tempo Traveller"],
    ],
    sections: [
      {
        h2: "Private cab vs other ways to reach Agra",
        blocks: [
          { t: "table", head: ["Option", "Door to door?", "Fixed timing?", "Privacy"], rows: [
            ["Private cab", "Yes", "No, you choose", "Full"],
            ["Train (Gatimaan / Shatabdi)", "No, station to station", "Yes", "Shared coach"],
            ["Volvo bus", "No", "Yes", "Shared"],
            ["Group coach tour", "Sometimes", "Yes", "Shared with strangers"],
          ] },
          { t: "p", text: "Trains are fast between stations, but you still need cars at both ends and must work around departure times. A private cab is the only option that starts at your door and adapts to your day." },
        ],
      },
      {
        h2: "Who benefits most from a private car",
        blocks: [
          { t: "h3", text: "Families with young children" },
          { t: "p", text: "Stop whenever a child needs a break, carry a stroller in the boot, and leave nappies, snacks and spare clothes in the car while you sightsee." },
          { t: "h3", text: "Senior citizens" },
          { t: "p", text: "No platforms, no stairs and no hauling bags. An Innova Crysta's higher seats make getting in and out easier, and the driver can drop you as close to the entrance as rules allow." },
          { t: "h3", text: "Couples and honeymooners" },
          { t: "p", text: "Plan a quiet sunset at Mehtab Bagh or a late dinner without watching the clock for a train." },
          { t: "h3", text: "Overseas visitors" },
          { t: "p", text: "A driver who knows the city takes care of navigation and parking. Request an English-speaking driver at booking if you need one." },
          { t: "h3", text: "Photographers" },
          { t: "p", text: "Reach the Taj for first light or wait for the evening glow without depending on anyone else's plan." },
        ],
      },
      {
        h2: "What privacy and comfort look like on the road",
        blocks: [
          { t: "ul", items: [
            "Only the passengers you book travel in the car.",
            "You control the AC, music and stops.",
            "Bags stay locked in the boot while you visit monuments.",
            "Phone calls and work can carry on in a quiet car.",
            "The driver's details are shared before pickup, and support is available throughout.",
          ] },
        ],
      },
      {
        h2: "Booking flexibility",
        blocks: [
          { t: "p", text: "A private cab can be booked as a [one way drop](/delhi-to-agra-one-way-taxi), a [same day return](/delhi-to-agra-same-day-return-taxi) or a multi-day [round trip](/delhi-to-agra-round-trip-taxi). You can also:" },
          { t: "ul", items: [
            "Add Mathura and Vrindavan, or Fatehpur Sikri.",
            "Arrange a pickup from a Delhi hotel, home, the airport or a railway station.",
            "Change your return time on the day, subject to the driver's legal driving hours.",
            "Upgrade the vehicle when you book if your group size changes.",
          ] },
        ],
      },
      {
        h2: "Route and travel time",
        blocks: [
          { t: "p", text: "Your private cab takes the Yamuna Expressway, about 230 km and three and a half to four hours from central Delhi. If you want to stop in Mathura or Vrindavan, the driver leaves the expressway at the Mathura exit. Read the [route map](/delhi-to-agra-route-map) page for each stretch." },
        ],
      },
      {
        h2: "Vehicle choices for a private trip",
        blocks: [
          { t: "table", head: ["Vehicle", "Ideal for", "Rate"], rows: [
            ["[Sedan](/delhi-to-agra-sedan-taxi)", "Couples or 3 friends", `₹${RATE.sedan}/km`],
            ["[Ertiga](/delhi-to-agra-ertiga-taxi)", "Family of 4–5", `₹${RATE.suv}/km`],
            ["[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)", "Elders, premium comfort", `₹${RATE.crysta}/km`],
            ["[Tempo Traveller](/delhi-to-agra-tempo-traveller)", "9–26 people", "From ₹" + RATE.tempo9 + "/km"],
          ] },
        ],
      },
      {
        h2: "Private cab pricing",
        blocks: [
          { t: "p", text: `You pay for the car, not per seat. A sedan one way drop is about ${est(ONE_WAY_KM, RATE.sedan)} and a same-day return about ${est(SAME_DAY_KM, RATE.sedan)} base, before tolls, parking, driver allowance (return trips) and GST. Splitting a car between four people is often cheaper than four AC train tickets plus taxis at both ends.` },
          { t: "p", text: "For every vehicle and trip type see [Delhi to Agra taxi fare](/delhi-to-agra-taxi-fare)." },
        ],
      },
      {
        h2: "How to book your private cab",
        blocks: [
          { t: "ol", items: [
            "Tell us who is travelling: adults, children, seniors, and any special needs such as a wheelchair or child seat.",
            "Share your pickup address and your plan in Agra.",
            "Pick a vehicle and get a written quote.",
            "Confirm and receive driver details.",
          ] },
          { t: "note", text: "Child seats are limited. Ask at booking if you need one." },
        ],
      },
      {
        h2: "Tips for a comfortable private journey",
        blocks: [
          { t: "ul", items: [
            "Mention any motion sickness so the driver can keep a steady pace and plan breaks.",
            "Keep a light bag with water, sunscreen and tickets; leave the rest in the boot.",
            "Agree on meal stops at the start of the day.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is a private cab shared with other passengers?", answer: "Never. Only the people in your booking travel in the car." },
      { question: "Can I choose my own pickup time and stops?", answer: "Yes. That is the main point of a private cab. Just share the plan when booking." },
      { question: "Is a private cab more expensive than the train?", answer: "For one person, usually yes. For three or four people, the cost per person is often similar once you add taxis at both stations." },
      { question: "Can I get an English-speaking driver?", answer: "Request it at booking and we will try to assign one." },
      { question: "Can a private cab take a wheelchair?", answer: "A folding wheelchair fits in the boot of an Ertiga or Innova Crysta. Tell us in advance." },
      { question: "Is the driver's food and stay my responsibility?", answer: "No. On return trips it is covered by the driver allowance in your quote." },
    ],
    related: ["delhi-to-agra-innova-crysta-taxi", "delhi-to-agra-sedan-taxi", "delhi-to-agra-same-day-return-taxi", "delhi-to-agra-round-trip-taxi", "delhi-to-agra-travel-guide", "delhi-airport-to-agra-taxi"],
    conclusion: `A private cab gives you full control over your Agra journey, including who travels with you, when you leave and how long you stay. Choose the car that fits your group and ask for a written fare. To book, visit [Book a taxi from Delhi to Agra](${MAIN.href}).`,
  },
]
