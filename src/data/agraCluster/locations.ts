import type { ClusterPage } from "./types"
import { RATE, est, TOLL, MAIN } from "./facts"

const AGRA_IMG = "/popular-outstation/agra.jpg.webp"

export const locationPages: ClusterPage[] = [
  /* ───────────────────────── 10. DELHI AIRPORT ───────────────────────── */
  {
    slug: "delhi-airport-to-agra-taxi",
    kind: "location",
    keyword: "delhi airport to agra taxi",
    label: "Delhi Airport to Agra Taxi",
    metaTitle: "Delhi Airport to Agra Taxi – Flight-Tracked IGI Pickup",
    metaDescription: "Book a Delhi Airport to Agra taxi from IGI T1, T2 or T3. The driver tracks your flight and meets you at arrivals; 240 km in about 4 hours. Open 24x7.",
    h1: "Delhi Airport to Agra Taxi: Direct Transfer from IGI",
    intro: [
      "Land at Indira Gandhi International Airport and head straight to Agra without going into central Delhi. The driver tracks your flight, meets you at arrivals and drives about 240 km to your Agra hotel, usually in four to four and a half hours.",
    ],
    image: { src: "/guest-photos/delhi-airport-welcome-sign-guests-with-driver.jpg", alt: "Go India Cab driver welcoming guests with a name sign at Delhi Airport before the transfer to Agra", position: "50% 18%" },
    facts: [
      ["Pickup", "IGI T1 / T2 / T3"],
      ["Distance", "≈ 235–250 km"],
      ["Drive time", "4–4.5 hours"],
      ["Available", "24 hours"],
    ],
    sections: [
      {
        h2: "Which terminal are you landing at?",
        blocks: [
          { t: "table", head: ["Terminal", "Typical use", "Pickup notes"], rows: [
            ["Terminal 3", "All international flights and many domestic flights", "Meet outside arrivals at the designated pillar; the driver shares the pillar number on call"],
            ["Terminal 2", "Domestic flights of select airlines", "Close to T3; same meeting process"],
            ["Terminal 1", "Domestic flights of low-cost airlines", "Separate building on the other side of the airfield; allow the driver extra time if your terminal changes"],
          ] },
          { t: "note", text: "Airlines occasionally move flights between terminals. Check your boarding pass or the airline app on the day and tell us if it changes." },
        ],
      },
      {
        h2: "How the airport pickup works",
        blocks: [
          { t: "ol", items: [
            "Share your flight number, date and terminal when booking.",
            "The day before, you receive the driver's name, phone number and car number.",
            "The driver tracks your flight and adjusts for early or late arrival.",
            "After baggage claim, call or message the driver; he guides you to the meeting point.",
            "Load luggage, and the driver heads out of the airport towards Agra.",
          ] },
          { t: "p", text: "International passengers usually need 45 to 90 minutes for immigration, baggage and customs. We plan the driver's arrival around that." },
        ],
      },
      {
        h2: "Waiting time and flight delays",
        blocks: [
          { t: "p", text: "Because the driver tracks the flight, a delayed landing does not use up your waiting time. Waiting is counted from the actual landing. A reasonable free waiting period for baggage and immigration is included. Waiting beyond it, or a flight delayed by several hours, may be charged at the rate stated in your booking. Read the exact terms on your confirmation." },
          { t: "p", text: "Airport parking fees while the driver waits are charged as per the receipt." },
        ],
      },
      {
        h2: "Route from the airport to Agra",
        blocks: [
          { t: "p", text: "From IGI the driver heads east across south Delhi, typically via Mahipalpur, the Outer Ring Road and Kalindi Kunj into Noida, then down the Noida–Greater Noida Expressway to join the Yamuna Expressway at Pari Chowk. After about 165 km on the expressway the car enters Agra." },
          { t: "table", head: ["Leg", "Approx. km", "Approx. time"], rows: [
            ["IGI Airport → Kalindi Kunj / Noida", "30–35", "45–70 min"],
            ["Noida → Pari Chowk", "25–30", "30–40 min"],
            ["Yamuna Expressway", "≈ 165", "1 h 45 min – 2 h"],
            ["Expressway end → Agra hotel", "10–20", "20–40 min"],
          ] },
          { t: "p", text: "A late-night arrival makes the city section quick. An evening arrival can add an hour of traffic. For the full route see [Delhi to Agra route map](/delhi-to-agra-route-map)." },
          { t: "p", text: "Continuing to Jaipur after Agra? The same car can carry on for the whole [Golden Triangle taxi](/golden-triangle-taxi) trip, and if you would rather start in Rajasthan, see the [Delhi Airport to Jaipur taxi](/delhi-airport-to-jaipur-taxi) or our [airport transfers for the Golden Triangle](/golden-triangle-airport-transfer)." },
        ],
      },
      {
        h2: "Choosing a car for airport luggage",
        blocks: [
          { t: "p", text: "International travellers often carry two large suitcases each. Use this guide:" },
          { t: "table", head: ["Travellers + bags", "Recommended"], rows: [
            ["1–2 people, up to 2 large bags", "[Sedan](/delhi-to-agra-sedan-taxi)"],
            ["2–3 people, 3–4 large bags", "[Ertiga](/delhi-to-agra-ertiga-taxi) with third row folded"],
            ["4–5 people, 5+ large bags", "[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)"],
            ["Group of 9 or more", "[Tempo Traveller](/delhi-to-agra-tempo-traveller)"],
          ] },
        ],
      },
      {
        h2: "Airport to Agra fare",
        blocks: [
          { t: "p", text: "Because the airport is in south-west Delhi, the trip is a little longer than from central Delhi. Expect around 240 km one way." },
          { t: "table", head: ["Vehicle", "Rate", "One way estimate (~240 km)"], rows: [
            ["Sedan", `₹${RATE.sedan}/km`, est(240, RATE.sedan)],
            ["Ertiga", `₹${RATE.suv}/km`, est(240, RATE.suv)],
            ["Innova Crysta", `₹${RATE.crysta}/km`, est(240, RATE.crysta)],
          ], caption: `Plus airport parking, expressway toll (about ₹${TOLL.totalCar} for a car), night charge if applicable and GST.` },
          { t: "p", text: "All vehicles and trip types are on the [taxi fare](/delhi-to-agra-taxi-fare) page." },
        ],
      },
      {
        h2: "Arriving at night",
        blocks: [
          { t: "p", text: "Many international flights land between midnight and 5 AM. A night transfer has empty roads and reaches Agra in under four hours, but a night charge applies for driving between 10 PM and 6 AM. If you are tired, consider a short rest at an Aerocity hotel and an early-morning departure instead. Tell us and we will schedule it." },
        ],
      },
      {
        h2: "Why travellers book airport transfers with us",
        blocks: [
          { t: "ul", items: [
            "Flight tracking so you are not charged for airline delays.",
            "Driver details shared in advance, with a call on landing.",
            "Cars sized for international luggage.",
            "24x7 support line in case of last-minute changes.",
            "Direct drive to Agra, so there's no need to go into Delhi first.",
          ] },
        ],
      },
      {
        h2: "Tips for your first drive in India",
        blocks: [
          { t: "ul", items: [
            "Withdraw some rupees at the airport ATM for tolls, snacks and tips.",
            "Buy a local SIM or eSIM at arrivals so the driver can reach you.",
            "Keep your passport handy; Agra hotels need it at check-in.",
            "Book your Taj Mahal ticket online; foreign nationals pay a separate rate.",
          ] },
          { t: "p", text: "Planning your days in Agra? Read the [Delhi to Agra travel guide](/delhi-to-agra-travel-guide)." },
        ],
      },
    ],
    faqs: [
      { question: "How far is Agra from Delhi Airport?", answer: "About 235–250 km by road, depending on your Agra hotel. The drive usually takes four to four and a half hours." },
      { question: "Can the driver meet me inside the terminal?", answer: "Drivers wait at the designated arrivals pickup area outside the terminal and guide you there by phone." },
      { question: "What if my flight is delayed?", answer: "The driver tracks your flight, so the pickup is adjusted. Free waiting is counted from actual landing." },
      { question: "Is a night pickup from the airport available?", answer: "Yes, 24 hours. A night charge applies to driving between 10 PM and 6 AM." },
      { question: "Which car is best for two people with four large suitcases?", answer: "An Ertiga with the third row folded, or an Innova Crysta for more comfort." },
      { question: "Can I stop in Delhi on the way to Agra?", answer: "Yes. Mention the stop when booking so the route and fare are adjusted." },
    ],
    related: ["delhi-to-agra-innova-crysta-taxi", "delhi-to-agra-one-way-taxi", "delhi-to-agra-taxi-fare", "delhi-to-agra-route-map", "delhi-to-agra-travel-guide", "gurgaon-to-agra-taxi"],
    conclusion: `A direct Delhi Airport to Agra taxi saves you a night in Delhi and a second transfer. Share your flight number, pick a car that fits your bags and the driver will be waiting when you land. For all other pickups, see our main [Delhi to Agra cab service](${MAIN.href}).`,
  },

  /* ───────────────────────── 11. NOIDA ───────────────────────── */
  {
    slug: "noida-to-agra-taxi",
    kind: "location",
    keyword: "noida to agra taxi",
    label: "Noida to Agra Taxi",
    metaTitle: "Noida to Agra Taxi – Direct via Yamuna Expressway from Any Sector",
    metaDescription: `Book a Noida to Agra taxi from any sector or Greater Noida. Direct expressway access, about 200 km and 3–3.5 hours. Sedan from about ${est(200, RATE.sedan)} one way.`,
    h1: "Noida to Agra Taxi",
    intro: [
      "Noida is the closest part of the National Capital Region to Agra. From most sectors you reach the Yamuna Expressway in under 40 minutes, so a taxi from Noida to the Taj City is shorter, quicker and a little cheaper than a ride starting in Delhi.",
    ],
    image: { src: "/popular-outstation/noida.jpg.webp", alt: "Noida city skyline, pickup point for a taxi to Agra" },
    facts: [
      ["Distance", "≈ 185–210 km"],
      ["Drive time", "3–3.5 hours"],
      ["Expressway entry", "Pari Chowk / Zero Point"],
      ["Sedan one way", est(200, RATE.sedan)],
    ],
    sections: [
      {
        h2: "Why Noida is the easiest starting point for Agra",
        blocks: [
          { t: "p", text: "The Noida–Greater Noida Expressway feeds directly into the Yamuna Expressway at Zero Point near Pari Chowk. There is no need to cross the Yamuna or deal with Delhi's Ring Road, which is where most delays on the Delhi–Agra route happen. For many Noida residents the drive to Agra takes about as long as a cross-town trip to Gurugram in peak traffic." },
        ],
      },
      {
        h2: "Pickup areas we cover in Noida and Greater Noida",
        blocks: [
          { t: "table", head: ["Area", "Examples", "Approx. km to Agra"], rows: [
            ["Central Noida", "Sector 18, Atta Market, Sector 15, 16, 27", "200–210"],
            ["Noida Expressway belt", "Sectors 44, 50, 75–79, 93, 104, 137, 150", "185–200"],
            ["Noida Extension", "Greater Noida West, Gaur City", "195–205"],
            ["Greater Noida", "Pari Chowk, Alpha, Knowledge Park, Gaur Sports City", "165–180"],
          ] },
          { t: "p", text: "Corporate pickups from office towers along the Noida Expressway and residential pickups from gated societies are both common. Give us your tower or gate number to save time." },
        ],
      },
      {
        h2: "The route from Noida",
        blocks: [
          { t: "ol", items: [
            "Leave your sector and join the Noida–Greater Noida Expressway.",
            "Continue to Zero Point, where the Yamuna Expressway begins.",
            "Drive about 165 km on the Yamuna Expressway past Jewar and the Mathura interchange.",
            "Exit at the Agra end and cross into the city to your drop point.",
          ] },
          { t: "p", text: `A car pays about ₹${TOLL.totalCar} on the Yamuna Expressway, the same as from Delhi. See [Delhi to Agra toll charges](/delhi-to-agra-toll-charges) for the plaza-wise split.` },
        ],
      },
      {
        h2: "Travel time from Noida",
        blocks: [
          { t: "p", text: "Without traffic the drive takes about three hours from the Noida Expressway belt and around three and a half hours from central Noida. Weekday evening traffic between Sector 18 and the expressway can add 30 to 45 minutes. Leaving before 7 AM is the most reliable plan." },
        ],
      },
      {
        h2: "Noida to Agra taxi fare",
        blocks: [
          { t: "table", head: ["Vehicle", "One way (~200 km)", "Same-day return (~440 km)"], rows: [
            ["[Sedan](/delhi-to-agra-sedan-taxi)", est(200, RATE.sedan), est(440, RATE.sedan)],
            ["[Ertiga](/delhi-to-agra-ertiga-taxi)", est(200, RATE.suv), est(440, RATE.suv)],
            ["[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)", est(200, RATE.crysta), est(440, RATE.crysta)],
          ], caption: "Base fare at published per-km rates; tolls, parking, driver allowance on return trips and GST are extra." },
        ],
      },
      {
        h2: "Who books a Noida to Agra cab",
        blocks: [
          { t: "ul", items: [
            "IT and corporate teams planning a weekend outing to the Taj.",
            "Families from the high-rise societies of Noida Extension visiting relatives in Agra.",
            "Students from Knowledge Park colleges heading home to Agra, Firozabad or Etawah.",
            "Visitors staying in Noida hotels who want a same-day Taj trip.",
          ] },
        ],
      },
      {
        h2: "Trip types available",
        blocks: [
          { t: "p", text: "Book a [one way drop](/delhi-to-agra-one-way-taxi), a [same day return](/delhi-to-agra-same-day-return-taxi) to see the Taj and come back, or a longer [round trip](/delhi-to-agra-round-trip-taxi) with Mathura and Vrindavan. Noida residents can also reach Mathura and Vrindavan quickly through the same expressway." },
        ],
      },
      {
        h2: "Tips for Noida travellers",
        blocks: [
          { t: "ul", items: [
            "Gated societies may need the driver's name for gate entry; we share it a day ahead.",
            "If you are near Greater Noida West, the route via Kisan Chowk to Pari Chowk is often quicker.",
            "Fog is common on the expressway near Jewar in winter mornings; allow extra time.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "How far is Agra from Noida?", answer: "About 185–210 km depending on your sector. Greater Noida is closer, at about 165–180 km." },
      { question: "How long does a Noida to Agra taxi take?", answer: "Around three to three and a half hours in normal traffic." },
      { question: "What is the Noida to Agra taxi fare?", answer: `A sedan one way is about ${est(200, RATE.sedan)} base for roughly 200 km, plus toll, night charge if any, and GST.` },
      { question: "Is the toll different from Delhi to Agra?", answer: "No. The Yamuna Expressway toll is the same; you only save the Delhi city section." },
      { question: "Can I get picked up from Greater Noida West?", answer: "Yes. Share your society and tower number." },
      { question: "Can I book a same-day return from Noida?", answer: "Yes. Leaving by 6:30 AM usually gets you home by about 9:30 PM." },
    ],
    related: ["ghaziabad-to-agra-taxi", "delhi-to-agra-same-day-return-taxi", "delhi-to-agra-sedan-taxi", "delhi-to-agra-toll-charges", "delhi-to-agra-route-map"],
    conclusion: `From Noida, Agra is just a straight expressway run away. Share your sector or society, choose your car and you will be at the Taj in about three hours. If you are starting elsewhere in the capital, see our [Delhi to Agra cab service](${MAIN.href}).`,
  },

  /* ───────────────────────── 12. GURGAON ───────────────────────── */
  {
    slug: "gurgaon-to-agra-taxi",
    kind: "location",
    keyword: "gurgaon to agra taxi",
    label: "Gurgaon to Agra Taxi",
    metaTitle: "Gurgaon to Agra Taxi – Cab from Gurugram to Taj Mahal",
    metaDescription: "Book a Gurgaon to Agra taxi from Cyber City, Golf Course Road, Sohna Road or any sector. About 240–260 km and 4–4.5 hours. Sedan, Ertiga, Innova Crysta and Tempo Traveller.",
    h1: "Gurgaon to Agra Taxi",
    intro: [
      "Gurugram sits on the far side of Delhi from Agra, so the choice of route matters more here than from anywhere else in NCR. Our drivers pick between the Noida–Yamuna Expressway route and the Palwal–Mathura route based on traffic at the time you leave.",
    ],
    image: { src: AGRA_IMG, alt: "Taj Mahal, destination of a taxi ride from Gurgaon to Agra" },
    facts: [
      ["Distance", "≈ 235–260 km"],
      ["Drive time", "4–4.5 hours"],
      ["Routes", "Via Noida or via Palwal"],
      ["Sedan one way", est(250, RATE.sedan)],
    ],
    sections: [
      {
        h2: "Two routes from Gurugram to Agra",
        blocks: [
          { t: "h3", text: "Route A: through Delhi to the Yamuna Expressway" },
          { t: "p", text: "Gurugram → MG Road / Mehrauli → Badarpur → Kalindi Kunj → Noida → Pari Chowk → Yamuna Expressway → Agra. This uses the fast, toll-controlled expressway for most of the distance but crosses south Delhi, which can be slow in peak hours." },
          { t: "h3", text: "Route B: south via Sohna and Palwal" },
          { t: "p", text: "Gurugram → Sohna Road → the KMP (Kundli–Manesar–Palwal) Expressway → Palwal → NH-19 via Kosi Kalan and Mathura → Agra. This avoids Delhi traffic entirely and can be quicker from south Gurugram, but NH-19 passes through more towns." },
          { t: "table", head: ["", "Route A (via Noida)", "Route B (via Palwal)"], rows: [
            ["Approx. distance", "≈ 250–260 km", "≈ 235–250 km"],
            ["City traffic", "South Delhi stretch", "Minimal"],
            ["Highway type", "Access-controlled expressway", "National highway with towns"],
            ["Usually better from", "Cyber City, MG Road, Old Gurugram", "Sohna Road, Golf Course Ext., New Gurugram"],
          ] },
          { t: "note", text: "Your driver decides the route on the day based on live traffic. Tolls and kilometres differ slightly between the two; the quote covers the route planned." },
        ],
      },
      {
        h2: "Pickup points in Gurugram",
        blocks: [
          { t: "ul", items: [
            "Cyber City, Udyog Vihar and Golf Course Road office towers.",
            "Sohna Road, Golf Course Extension and Southern Peripheral Road residences.",
            "DLF Phases 1–5, Sushant Lok and South City.",
            "Old Gurugram, Sadar Bazaar and Palam Vihar.",
            "New Gurugram sectors along the Dwarka Expressway.",
            "Hotels near IFFCO Chowk, Cyber Hub and Aerocity border.",
          ] },
        ],
      },
      {
        h2: "Journey time from Gurgaon",
        blocks: [
          { t: "p", text: "Plan on four to four and a half hours door to door. Leaving before 6:30 AM avoids Gurugram's own morning jams on Golf Course Road and at Rajiv Chowk. Returning on a Sunday evening, the Delhi stretch of Route A can be slow, which is a good reason to choose Route B for the return." },
        ],
      },
      {
        h2: "Gurgaon to Agra taxi fare",
        blocks: [
          { t: "table", head: ["Vehicle", "One way (~250 km)", "Same-day return (~540 km)"], rows: [
            ["[Sedan](/delhi-to-agra-sedan-taxi)", est(250, RATE.sedan), est(540, RATE.sedan)],
            ["[Ertiga](/delhi-to-agra-ertiga-taxi)", est(250, RATE.suv), est(540, RATE.suv)],
            ["[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)", est(250, RATE.crysta), est(540, RATE.crysta)],
            ["[Tempo Traveller 12](/delhi-to-agra-tempo-traveller)", est(250, RATE.tempo12), est(540, RATE.tempo12)],
          ], caption: "Base fare; tolls on the chosen route, parking, driver allowance on returns and GST are extra." },
        ],
      },
      {
        h2: "Popular trips from Gurugram",
        blocks: [
          { t: "ul", items: [
            "Corporate team outings: many Gurugram companies book a [Tempo Traveller](/delhi-to-agra-tempo-traveller) for a Saturday Taj trip.",
            "Visiting clients: an [Innova Crysta](/delhi-to-agra-innova-crysta-taxi) for overseas guests staying in Gurugram hotels.",
            "Weekend getaways: Agra with an overnight stay and Fatehpur Sikri the next morning.",
            "Golden Triangle starts: Gurugram → Agra → Jaipur → Gurugram over four or five days.",
          ] },
        ],
      },
      {
        h2: "Why book from Gurgaon with us",
        blocks: [
          { t: "ul", items: [
            "Drivers based on the Gurugram side who know both routes.",
            "Quote shared before you book, with the planned route and tolls.",
            "Early-morning pickups from gated condos and office campuses.",
            "Support available through the trip.",
          ] },
        ],
      },
      {
        h2: "Tips for Gurgaon travellers",
        blocks: [
          { t: "ul", items: [
            "Share your tower and gate details; many condos need advance driver registration.",
            "For a same-day trip, a 5:30 AM start is strongly recommended from Gurugram.",
            "Ask the driver about Route B for the return on weekend evenings.",
          ] },
          { t: "p", text: "Starting near the airport instead? See [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi)." },
        ],
      },
    ],
    faqs: [
      { question: "How far is Agra from Gurgaon by road?", answer: "About 235–260 km depending on the route and your starting sector." },
      { question: "Which is the best route from Gurgaon to Agra?", answer: "Via Noida and the Yamuna Expressway when Delhi traffic is light; via Sohna, the KMP Expressway and Palwal when it is heavy. The driver chooses on the day." },
      { question: "How long does the drive take?", answer: "Around four to four and a half hours." },
      { question: "What is the Gurgaon to Agra cab fare?", answer: `A sedan one way is about ${est(250, RATE.sedan)} base for roughly 250 km, plus tolls on the chosen route and GST.` },
      { question: "Can a Gurgaon office book multiple cars for a team outing?", answer: "Yes. We can schedule several cars or a Tempo Traveller with one coordinator." },
      { question: "Can I return to a different place, such as Delhi Airport?", answer: "Yes. Tell us the drop point for the return leg when booking." },
    ],
    related: ["delhi-airport-to-agra-taxi", "faridabad-to-agra-taxi", "delhi-to-agra-tempo-traveller", "delhi-to-agra-innova-crysta-taxi", "delhi-to-agra-same-day-return-taxi", "delhi-to-agra-route-map"],
    conclusion: `From Gurugram, the right route can save you an hour, and our drivers know both. Book early, start early and let us handle the road. For pickups in other parts of NCR, visit [Delhi to Agra taxi booking](${MAIN.href}).`,
  },

  /* ───────────────────────── 13. GHAZIABAD ───────────────────────── */
  {
    slug: "ghaziabad-to-agra-taxi",
    kind: "location",
    keyword: "ghaziabad to agra taxi",
    label: "Ghaziabad to Agra Taxi",
    metaTitle: "Ghaziabad to Agra Taxi – Indirapuram, Raj Nagar, Vaishali Pickup",
    metaDescription: "Ghaziabad to Agra taxi from Indirapuram, Vaishali, Raj Nagar Extension, Crossings Republik and more. About 210–235 km, 3.5–4 hours. One way and same-day return cabs.",
    h1: "Ghaziabad to Agra Taxi",
    intro: [
      "Ghaziabad residents can reach Agra without entering Delhi at all. Depending on where you live, the driver heads through Noida to the Yamuna Expressway or takes the Eastern Peripheral Expressway, which connects with the Yamuna Expressway further south.",
    ],
    image: { src: "/outstation-images/Uttar-Pradesh-Taxi-Services.jpg.webp", alt: "Uttar Pradesh highway on the Ghaziabad to Agra taxi route" },
    facts: [
      ["Distance", "≈ 210–235 km"],
      ["Drive time", "3.5–4 hours"],
      ["Main access", "Noida or Eastern Peripheral"],
      ["Sedan one way", est(220, RATE.sedan)],
    ],
    sections: [
      {
        h2: "Ghaziabad localities we pick up from",
        blocks: [
          { t: "table", head: ["Zone", "Localities", "Usual route"], rows: [
            ["Trans-Hindon", "Indirapuram, Vaishali, Vasundhara, Kaushambi", "Via Noida to Pari Chowk"],
            ["NH-24 / NH-9 belt", "Crossings Republik, Siddharth Vihar, Vijay Nagar", "Via Noida or Eastern Peripheral"],
            ["North Ghaziabad", "Raj Nagar, Raj Nagar Extension, Govindpuram, Kavi Nagar", "Eastern Peripheral to Yamuna Expressway"],
            ["Industrial areas", "Sahibabad, Loni Road", "Via Noida"],
          ] },
        ],
      },
      {
        h2: "Route options explained",
        blocks: [
          { t: "h3", text: "Through Noida" },
          { t: "p", text: "From Indirapuram or Vaishali, the car crosses into Noida, takes the Noida–Greater Noida Expressway to Pari Chowk and joins the Yamuna Expressway. This is the most familiar route and works well outside office rush hours." },
          { t: "h3", text: "Via the Eastern Peripheral Expressway" },
          { t: "p", text: "From north Ghaziabad, the Eastern Peripheral Expressway (EPE) bypasses Noida's city traffic and links with the Yamuna Expressway near Greater Noida. It adds a few kilometres but often saves time." },
          { t: "p", text: "Whichever route is used, about 165 km of the journey is on the Yamuna Expressway. Plaza-wise toll is on the [toll charges](/delhi-to-agra-toll-charges) page." },
        ],
      },
      {
        h2: "Time and distance",
        blocks: [
          { t: "p", text: "Expect 210 to 235 km and three and a half to four hours. Trans-Hindon pickups are on the shorter end; Raj Nagar Extension and Govindpuram on the longer end. Morning school-hour traffic on the NH-9 service roads is the main thing to avoid. Leave before 7 AM." },
        ],
      },
      {
        h2: "Ghaziabad to Agra fare",
        blocks: [
          { t: "table", head: ["Vehicle", "One way (~220 km)", "Same-day return (~480 km)"], rows: [
            ["[Sedan](/delhi-to-agra-sedan-taxi)", est(220, RATE.sedan), est(480, RATE.sedan)],
            ["[Ertiga](/delhi-to-agra-ertiga-taxi)", est(220, RATE.suv), est(480, RATE.suv)],
            ["[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)", est(220, RATE.crysta), est(480, RATE.crysta)],
          ], caption: "Base fare at per-km rates; tolls, parking, allowance on returns and GST extra." },
        ],
      },
      {
        h2: "Why Ghaziabad families book with us",
        blocks: [
          { t: "ul", items: [
            "Pickups from apartment societies with driver details shared for gate entry.",
            "Family-size [Ertigas](/delhi-to-agra-ertiga-taxi) and [Innova Crystas](/delhi-to-agra-innova-crysta-taxi) available.",
            "Routes chosen to avoid both Delhi and Noida rush hours.",
            "Clear fare with tolls explained before booking.",
          ] },
        ],
      },
      {
        h2: "Common trips from Ghaziabad",
        blocks: [
          { t: "ul", items: [
            "Taj Mahal [same-day return](/delhi-to-agra-same-day-return-taxi) for visiting relatives.",
            "Mathura–Vrindavan–Agra weekend pilgrimage as a [round trip](/delhi-to-agra-round-trip-taxi).",
            "One way drops for students and job-seekers moving to Agra.",
            "Wedding travel to Agra and Firozabad.",
          ] },
        ],
      },
      {
        h2: "Practical tips",
        blocks: [
          { t: "ul", items: [
            "Share the exact society and tower; Ghaziabad's large townships have several gates.",
            "Carry cash or UPI for parking at Agra monuments.",
            "If returning late, ask the driver to use the EPE to avoid city traffic.",
          ] },
          { t: "p", text: "Live in Noida instead? See the [Noida to Agra taxi](/noida-to-agra-taxi) page." },
        ],
      },
    ],
    faqs: [
      { question: "What is the distance from Ghaziabad to Agra?", answer: "About 210–235 km depending on your locality and route." },
      { question: "How long is the drive from Ghaziabad to Agra?", answer: "Three and a half to four hours in normal traffic." },
      { question: "Which route does the taxi take?", answer: "Through Noida to the Yamuna Expressway, or via the Eastern Peripheral Expressway from north Ghaziabad." },
      { question: "What is the Ghaziabad to Agra taxi fare?", answer: `A sedan one way is about ${est(220, RATE.sedan)} base for roughly 220 km, plus tolls and GST.` },
      { question: "Can I book a cab from Raj Nagar Extension?", answer: "Yes. Share your society name and tower." },
      { question: "Is a same-day Taj trip possible from Ghaziabad?", answer: "Yes, with a 6 AM start." },
    ],
    related: ["noida-to-agra-taxi", "delhi-to-agra-ertiga-taxi", "delhi-to-agra-round-trip-taxi", "delhi-to-agra-same-day-return-taxi", "delhi-to-agra-toll-charges", "delhi-to-agra-distance"],
    conclusion: `Ghaziabad's location east of the Yamuna means you can skip Delhi's traffic altogether on the way to Agra. Tell us your locality and we will plan the quickest route. For other pickups, see our [Delhi to Agra cab service](${MAIN.href}).`,
  },

  /* ───────────────────────── 14. FARIDABAD ───────────────────────── */
  {
    slug: "faridabad-to-agra-taxi",
    kind: "location",
    keyword: "faridabad to agra taxi",
    label: "Faridabad to Agra Taxi",
    metaTitle: "Faridabad to Agra Taxi – Direct via NH-19 Palwal & Mathura",
    metaDescription: "Book a Faridabad to Agra taxi from NIT, Sector 15, Greater Faridabad or Ballabgarh. About 180–200 km via NH-19 through Palwal and Mathura, 3.5–4 hours.",
    h1: "Faridabad to Agra Taxi",
    intro: [
      "Faridabad lies right on NH-19, the old Delhi–Agra highway, so the taxi heads straight south through Ballabgarh, Palwal and Mathura without entering Delhi or Noida. It is one of the shortest pickups in NCR for an Agra trip.",
    ],
    image: { src: AGRA_IMG, alt: "Taj Mahal reached by taxi from Faridabad via NH-19" },
    facts: [
      ["Distance", "≈ 180–200 km"],
      ["Drive time", "3.5–4 hours"],
      ["Highway", "NH-19 via Mathura"],
      ["Sedan one way", est(190, RATE.sedan)],
    ],
    sections: [
      {
        h2: "The NH-19 route from Faridabad",
        blocks: [
          { t: "stops", title: "Main points on the way", stops: [
            { name: "Faridabad (NIT / Sector 15)", km: "0 km", note: "Pickup and join NH-19 southbound." },
            { name: "Ballabgarh", km: "≈ 10 km", note: "Industrial town; traffic eases after the bypass." },
            { name: "Palwal", km: "≈ 35 km", note: "KMP Expressway junction; fuel and food available." },
            { name: "Hodal", km: "≈ 65 km", note: "Last Haryana town before Uttar Pradesh." },
            { name: "Kosi Kalan", km: "≈ 80 km", note: "Entry into UP." },
            { name: "Mathura", km: "≈ 125 km", note: "Option to visit Krishna Janmabhoomi or Vrindavan." },
            { name: "Agra", km: "≈ 180–190 km", note: "Enter via Sikandra; Akbar's Tomb is on the way in." },
          ] },
          { t: "p", text: "Distances are approximate and measured from central Faridabad." },
        ],
      },
      {
        h2: "NH-19 or the Yamuna Expressway?",
        blocks: [
          { t: "p", text: "From Faridabad, NH-19 is the natural route. It is shorter in distance and does not require crossing the Yamuna. The Yamuna Expressway is faster per kilometre, but reaching it from Faridabad means driving to Noida through Kalindi Kunj, which can take longer than the time saved." },
          { t: "table", head: ["", "NH-19 direct", "Via Noida + Yamuna Expressway"], rows: [
            ["Distance", "≈ 180–200 km", "≈ 220–235 km"],
            ["Road type", "Six-lane national highway with towns", "Access-controlled expressway"],
            ["Good for", "Most Faridabad pickups; Mathura stop", "When NH-19 has roadworks or holiday traffic"],
          ] },
          { t: "note", text: "Tolls differ by route. NH-19 has national highway plazas; the Yamuna Expressway has three plazas of about ₹" + TOLL.totalCar + " total for a car. Your quote reflects the planned route." },
        ],
      },
      {
        h2: "Pickup areas in Faridabad",
        blocks: [
          { t: "ul", items: [
            "NIT 1–5 and the old city.",
            "Sectors 14, 15, 16, 21 and 28 near the Mathura Road.",
            "Greater Faridabad (Neharpar) sectors 75–89.",
            "Ballabgarh and Sector 55–65 industrial areas.",
            "Surajkund and Badkhal hotels.",
          ] },
        ],
      },
      {
        h2: "Faridabad to Agra taxi fare",
        blocks: [
          { t: "table", head: ["Vehicle", "One way (~190 km)", "Same-day return (~420 km)"], rows: [
            ["[Sedan](/delhi-to-agra-sedan-taxi)", est(190, RATE.sedan), est(420, RATE.sedan)],
            ["[Ertiga](/delhi-to-agra-ertiga-taxi)", est(190, RATE.suv), est(420, RATE.suv)],
            ["[Innova Crysta](/delhi-to-agra-innova-crysta-taxi)", est(190, RATE.crysta), est(420, RATE.crysta)],
          ], caption: "Base fare; tolls, parking, driver allowance on returns and GST extra." },
        ],
      },
      {
        h2: "Make it a Mathura–Agra trip",
        blocks: [
          { t: "p", text: "Because NH-19 passes right through Mathura, Faridabad travellers can add Krishna Janmabhoomi, Dwarkadhish Temple and Vrindavan with very little detour. A two-day [round trip](/delhi-to-agra-round-trip-taxi) covering Mathura, Vrindavan and Agra is a favourite with Faridabad families." },
        ],
      },
      {
        h2: "Why book from Faridabad with us",
        blocks: [
          { t: "ul", items: [
            "Pickups across old and Greater Faridabad.",
            "Drivers familiar with NH-19 towns and food stops.",
            "Transparent quotes that match the route you take.",
            "One way, same-day and multi-day options.",
          ] },
        ],
      },
      {
        h2: "Tips for the NH-19 drive",
        blocks: [
          { t: "ul", items: [
            "Leave by 6:30 AM to clear Ballabgarh before factory traffic starts.",
            "Festival days in Mathura and Vrindavan (Janmashtami, Holi) bring very heavy traffic; plan around them.",
            "Keep FASTag-compatible payment ready; our cars carry FASTag, and tolls are settled as per your quote.",
          ] },
          { t: "p", text: "See how the routes compare on the [Delhi to Agra route map](/delhi-to-agra-route-map)." },
        ],
      },
    ],
    faqs: [
      { question: "How far is Agra from Faridabad?", answer: "About 180–200 km via NH-19, depending on your pickup sector." },
      { question: "How long does a Faridabad to Agra taxi take?", answer: "Around three and a half to four hours." },
      { question: "Does the taxi use the Yamuna Expressway from Faridabad?", answer: "Usually not. NH-19 through Palwal and Mathura is shorter from Faridabad. The expressway is used only if NH-19 is congested." },
      { question: "What is the Faridabad to Agra taxi fare?", answer: `A sedan one way is about ${est(190, RATE.sedan)} base for roughly 190 km, plus tolls and GST.` },
      { question: "Can I stop at Mathura on the way?", answer: "Yes. The highway passes through Mathura, so the detour is small." },
      { question: "Is pickup available from Greater Faridabad?", answer: "Yes, from all Neharpar sectors." },
    ],
    related: ["gurgaon-to-agra-taxi", "delhi-to-agra-route-map", "delhi-to-agra-round-trip-taxi", "delhi-to-agra-sedan-taxi", "delhi-to-agra-one-way-taxi", "delhi-to-agra-distance"],
    conclusion: `Faridabad's position on NH-19 makes it one of the most convenient NCR starting points for Agra, with Mathura right on the way. Share your sector, pick a car and get a written fare. For pickups elsewhere, see our [Delhi to Agra cab service](${MAIN.href}).`,
  },
]
