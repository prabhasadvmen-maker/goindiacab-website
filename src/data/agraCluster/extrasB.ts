import { RATE, est, TOLL } from "./facts"
import type { Extra } from "./extrasA"

export const extrasB: Record<string, Extra> = {
  "noida-to-agra-taxi": {
    sections: [
      {
        h2: "Sample same-day schedule from Noida",
        blocks: [
          { t: "table", head: ["Time", "Plan"], rows: [
            ["6:00 AM", "Pickup from your Noida sector"],
            ["6:40 AM", "Join the Yamuna Expressway at Zero Point"],
            ["7:45 AM", "Tea and breakfast stop"],
            ["9:15 AM", "Arrive at Taj parking"],
            ["9:30 AM – 12:30 PM", "Taj Mahal"],
            ["1:00 – 2:00 PM", "Lunch"],
            ["2:15 – 3:45 PM", "Agra Fort"],
            ["4:00 – 5:00 PM", "Mehtab Bagh or shopping"],
            ["5:15 PM", "Start back"],
            ["8:30 PM", "Home in Noida"],
          ] },
          { t: "p", text: "Starting from Noida saves about an hour over a central Delhi start, which you can spend in Agra or use to get home earlier." },
        ],
      },
      {
        h2: "Mathura and Vrindavan from Noida",
        blocks: [
          { t: "p", text: "The Mathura interchange is about 100 km down the expressway from Zero Point, so Noida families often combine Krishna Janmabhoomi, Banke Bihari temple and ISKCON Vrindavan with the Taj over a weekend. Remember that many Vrindavan temples close in the early afternoon and reopen in the evening. Visit in the morning, then drive to Agra for the afternoon." },
        ],
      },
      {
        h2: "Team outings from Noida offices",
        blocks: [
          { t: "p", text: "Companies on the Noida Expressway regularly organise Saturday Taj trips. A [12 or 16 seater Tempo Traveller](/delhi-to-agra-tempo-traveller) collects the team from the office campus, and several cars can be coordinated for larger teams. GST invoices are available." },
        ],
      },
      {
        h2: "Returning from Agra to Noida",
        blocks: [
          { t: "p", text: "The return reverses the route: Yamuna Expressway north to Zero Point, then the Noida–Greater Noida Expressway. On Sunday evenings expect slow traffic in the last 20 km near Pari Chowk and the Noida Expressway. A 4 PM departure from Agra generally avoids the worst of it." },
        ],
      },
    ],
    faqs: [
      { question: "Is there a pickup surcharge for Greater Noida?", answer: "No surcharge; fares are calculated on actual kilometres, and Greater Noida is closer to Agra." },
      { question: "Can a team book a Tempo Traveller from a Noida office?", answer: "Yes, with pickup from the office gate and a GST invoice." },
      { question: "Can I visit Vrindavan and Agra in one day from Noida?", answer: "It is possible but long. A two-day trip is more relaxed." },
    ],
  },

  "gurgaon-to-agra-taxi": {
    sections: [
      {
        h2: "Sample same-day schedule from Gurgaon",
        blocks: [
          { t: "table", head: ["Time", "Plan"], rows: [
            ["5:15 AM", "Pickup in Gurugram"],
            ["6:15 AM", "Through south Delhi or onto the KMP Expressway"],
            ["7:30 AM", "Breakfast stop"],
            ["9:30 AM", "Arrive at the Taj"],
            ["9:45 AM – 12:30 PM", "Taj Mahal"],
            ["1:00 – 2:00 PM", "Lunch"],
            ["2:15 – 3:45 PM", "Agra Fort"],
            ["4:00 PM", "Start back"],
            ["8:30–9:00 PM", "Home in Gurugram"],
          ] },
        ],
      },
      {
        h2: "Breakfast stops on each route",
        blocks: [
          { t: "p", text: "On the Noida–Yamuna Expressway route, the food courts on the expressway are the main options, about an hour after joining at Pari Chowk. On the Palwal–NH-19 route there are many dhabas and restaurant chains around Palwal and Kosi Kalan. Your driver will suggest a clean, quick stop on whichever route is used." },
        ],
      },
      {
        h2: "Corporate bookings from Gurugram",
        blocks: [
          { t: "p", text: "Gurugram's offices often book an [Innova Crysta](/delhi-to-agra-innova-crysta-taxi) for visiting executives or a [Tempo Traveller](/delhi-to-agra-tempo-traveller) for team outings. We can register drivers with your building security in advance, coordinate multiple vehicles, and issue consolidated GST invoices." },
        ],
      },
      {
        h2: "Golden Triangle from Gurugram",
        blocks: [
          { t: "p", text: "Gurugram is a convenient start for the Delhi–Agra–Jaipur circuit, as the Jaipur leg returns along NH-48 straight into the city. A typical plan is Gurugram to Agra on day one, the Taj and Fatehpur Sikri on day two with an evening drive to Jaipur, two nights in Jaipur, and a return to Gurugram. Book it as one [round trip](/delhi-to-agra-round-trip-taxi) with the same car throughout." },
        ],
      },
    ],
    faqs: [
      { question: "Can my building security pre-register the driver?", answer: "Yes. We share driver and vehicle details a day ahead." },
      { question: "Is a Golden Triangle trip possible from Gurgaon?", answer: "Yes. Gurugram → Agra → Jaipur → Gurugram is a popular four to five day round trip." },
      { question: "Is the Palwal route safe at night?", answer: "Yes, it is a busy national highway. Our drivers are familiar with it." },
    ],
  },

  "ghaziabad-to-agra-taxi": {
    sections: [
      {
        h2: "Sample same-day schedule from Ghaziabad",
        blocks: [
          { t: "table", head: ["Time", "Plan"], rows: [
            ["5:45 AM", "Pickup in Indirapuram, Vaishali or Raj Nagar"],
            ["6:30 AM", "On the Yamuna Expressway via Noida or the EPE"],
            ["7:45 AM", "Breakfast"],
            ["9:30 AM", "Taj Mahal parking"],
            ["9:45 AM – 12:30 PM", "Taj Mahal"],
            ["1:00 – 2:00 PM", "Lunch"],
            ["2:15 – 3:45 PM", "Agra Fort"],
            ["4:15 PM", "Start back"],
            ["8:30 PM", "Home in Ghaziabad"],
          ] },
        ],
      },
      {
        h2: "Pilgrimage plan: Mathura, Vrindavan and Agra",
        blocks: [
          { t: "p", text: "A two-day round trip suits Ghaziabad families visiting the Braj region:" },
          { t: "ol", items: [
            "Day 1: Leave early, visit Krishna Janmabhoomi in Mathura, then Banke Bihari, ISKCON and Prem Mandir in Vrindavan; stay overnight in Vrindavan or Mathura.",
            "Day 2: Drive to Agra (about 60 km), visit the Taj Mahal and Agra Fort, and return to Ghaziabad by evening.",
          ] },
          { t: "p", text: "Temple timings vary by season and include a midday closure; check them locally. Book this as a [round trip](/delhi-to-agra-round-trip-taxi)." },
        ],
      },
      {
        h2: "Pickup from Ghaziabad railway station",
        blocks: [
          { t: "p", text: "Arriving by train at Ghaziabad Junction? Share your train number and coach. The driver meets you outside the main exit and heads directly towards the expressway, avoiding a detour through Delhi." },
        ],
      },
      {
        h2: "Joint families and larger groups",
        blocks: [
          { t: "p", text: "Ghaziabad's joint families often travel eight or more together. Instead of two cars, a [9 or 12 seater Tempo Traveller](/delhi-to-agra-tempo-traveller) keeps everyone in one vehicle and is often cheaper than two Ertigas. For six or fewer with luggage, an [Innova Crysta](/delhi-to-agra-innova-crysta-taxi) is the comfortable choice." },
        ],
      },
      {
        h2: "Coming home late",
        blocks: [
          { t: "p", text: "If you return after 9 PM, the Eastern Peripheral route to north Ghaziabad is usually quicker than going through Noida. A night charge applies for driving after 10 PM." },
        ],
      },
    ],
    faqs: [
      { question: "Can I get picked up from Ghaziabad Junction railway station?", answer: "Yes. Share the train number and coach so the driver can meet you." },
      { question: "Is a Tempo Traveller cheaper than two Ertigas for 10 people?", answer: `Usually yes. A 12 seater is ₹${RATE.tempo12}/km against ₹${RATE.suv * 2}/km for two Ertigas combined.` },
      { question: "How far is Vrindavan from Ghaziabad?", answer: "About 150–170 km via the Yamuna Expressway, depending on your locality." },
    ],
  },

  "faridabad-to-agra-taxi": {
    sections: [
      {
        h2: "Sample same-day schedule from Faridabad",
        blocks: [
          { t: "table", head: ["Time", "Plan"], rows: [
            ["6:00 AM", "Pickup in Faridabad"],
            ["6:45 AM", "Past Palwal on NH-19"],
            ["7:30 AM", "Breakfast near Kosi Kalan"],
            ["9:30 AM", "Arrive at the Taj"],
            ["9:45 AM – 12:30 PM", "Taj Mahal"],
            ["1:00 – 2:00 PM", "Lunch"],
            ["2:15 – 3:45 PM", "Agra Fort"],
            ["4:00 PM", "Akbar's Tomb at Sikandra on the way out (optional)"],
            ["5:00 PM", "Start back on NH-19"],
            ["8:30–9:00 PM", "Home in Faridabad"],
          ] },
        ],
      },
      {
        h2: "Mathura temple timing note",
        blocks: [
          { t: "p", text: "If you plan to stop in Mathura or Vrindavan, remember that most major temples close from early afternoon to late afternoon. A morning stop on the way to Agra, or an evening stop on the way back, works best. Exact timings change with the season, so check before you go." },
        ],
      },
      {
        h2: "Business travel from Faridabad",
        blocks: [
          { t: "p", text: "Faridabad's manufacturing companies often send staff to suppliers in Agra and Mathura. A [sedan](/delhi-to-agra-sedan-taxi) is the economical choice for one or two people, and GST invoices are available. For multiple visits in a day, a round trip with the car waiting at each location is simpler than separate drops." },
        ],
      },
      {
        h2: "Driving back at night on NH-19",
        blocks: [
          { t: "p", text: "NH-19 carries heavy truck traffic after dark. Our drivers keep to the left lanes, take a break near Kosi Kalan if needed, and avoid unnecessary overtaking. A night charge applies for driving after 10 PM; leaving Agra by 5:30 PM avoids it for most Faridabad pickups." },
        ],
      },
    ],
    faqs: [
      { question: "Is NH-19 safe for families?", answer: "Yes. It is a wide, well-used highway; our drivers know it well." },
      { question: "Can I visit Akbar's Tomb on the way?", answer: "Yes. Sikandra is on NH-19 at the edge of Agra, so it is an easy stop." },
      { question: "Do you pick up from Palwal?", answer: "Yes. Palwal is on the way, and the fare is based on actual kilometres." },
    ],
  },

  "delhi-to-agra-distance": {
    sections: [
      {
        h2: "Distance from Delhi to Agra landmarks",
        blocks: [
          { t: "table", head: ["Destination in Agra", "From central Delhi (approx.)"], rows: [
            ["Taj Mahal", "230–235 km"],
            ["Agra Fort", "230 km"],
            ["Agra Cantt railway station", "235 km"],
            ["Agra Airport (Kheria)", "240 km"],
            ["Akbar's Tomb, Sikandra", "215 km via NH-19 / 230 km via expressway"],
            ["Fatehpur Sikri", "270–280 km"],
          ] },
        ],
      },
      {
        h2: "Onward distances from Agra",
        blocks: [
          { t: "table", head: ["From Agra to", "Approx. km", "Approx. time"], rows: [
            ["Mathura", "60", "1–1.5 h"],
            ["Fatehpur Sikri", "40", "1 h"],
            ["Bharatpur", "55", "1.5 h"],
            ["Jaipur", "240", "4–4.5 h"],
            ["Gwalior", "120", "2.5 h"],
            ["Lucknow (via Agra–Lucknow Expressway)", "335", "4.5–5 h"],
          ] },
        ],
      },
      {
        h2: "Speed limits and why they matter",
        blocks: [
          { t: "p", text: "The Yamuna Expressway's car speed limit is 100 km/h, and speed is monitored. During the winter fog season the authority may impose lower limits. These limits, rather than the distance, are what keep the drive at around two hours for the 165 km expressway stretch. Plan with that in mind instead of hoping to go faster." },
        ],
      },
    ],
    faqs: [
      { question: "How far is Fatehpur Sikri from Delhi?", answer: "About 270–280 km by road, via Agra." },
      { question: "How far is Agra from Jaipur?", answer: "About 240 km, or four to four and a half hours by road." },
      { question: "What is the Yamuna Expressway's length?", answer: "About 165 km, from Greater Noida to Agra." },
    ],
  },

  "delhi-to-agra-route-map": {
    sections: [
      {
        h2: "The return route: Agra to Delhi",
        blocks: [
          { t: "p", text: "Going back, you join the Yamuna Expressway at its Agra end and head north. The toll plazas are the same, and in the same order reversed: Agra, Mathura, then Jewar. At Zero Point, choose the Noida–Greater Noida Expressway for south and east Delhi, or the Eastern Peripheral for north Delhi and Ghaziabad. On Sunday evenings, the final 30 km into Noida and Delhi are usually the slowest part of the whole trip." },
        ],
      },
      {
        h2: "Route with a Mathura stop",
        blocks: [
          { t: "stops", title: "Delhi → Mathura → Agra", stops: [
            { name: "Delhi to Mathura interchange", km: "≈ 145 km", note: "Via Noida and the Yamuna Expressway." },
            { name: "Mathura city and Krishna Janmabhoomi", km: "≈ +15 km", note: "Allow two hours for temple visits." },
            { name: "Vrindavan (optional)", km: "≈ +12 km", note: "Banke Bihari, ISKCON, Prem Mandir." },
            { name: "Mathura to Agra", km: "≈ 60 km", note: "Via NH-19 or back on the expressway." },
          ] },
        ],
      },
      {
        h2: "Driving the route at night",
        blocks: [
          { t: "p", text: "The expressway is lit near interchanges and plazas but dark for long stretches. Trucks are heavier at night and fog is more likely in winter. Professional drivers handle this every week, but if you are driving yourself, take a break every two hours and avoid night travel in dense fog." },
        ],
      },
      {
        h2: "Common route mistakes",
        blocks: [
          { t: "ul", items: [
            "Missing the Zero Point entry and continuing into Greater Noida's city roads.",
            "Taking the Mathura exit by mistake when heading to Agra.",
            "Driving to the Taj gate instead of the designated parking.",
            "Running low on fuel between expressway service areas.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is the Yamuna Expressway safe at night?", answer: "Yes, with care. Watch for fog in winter and heavy vehicles at night." },
      { question: "Can I see the route on Google Maps?", answer: "Yes. Use the map above or tap 'Open in Google Maps' for turn-by-turn directions." },
      { question: "Where should I park near the Taj Mahal?", answer: "At the designated parking near the East or West Gate; fuel-engine vehicles cannot go closer." },
    ],
  },

  "delhi-to-agra-toll-charges": {
    sections: [
      {
        h2: "FASTag basics",
        blocks: [
          { t: "ul", items: [
            "FASTag is an RFID sticker on the windscreen linked to a prepaid wallet or bank account.",
            "Toll is deducted automatically as the vehicle passes the plaza lane.",
            "You receive an SMS for every deduction, which works as your receipt.",
            "Without a valid, funded FASTag, the toll is charged at double the normal rate.",
          ] },
        ],
      },
      {
        h2: "Toll by starting point",
        blocks: [
          { t: "table", head: ["Starting from", "Usual route", "Main tolls"], rows: [
            ["Central or South Delhi", "Noida → Yamuna Expressway", `Expressway plazas, ≈ ₹${TOLL.totalCar} (car)`],
            ["[Noida](/noida-to-agra-taxi) / Greater Noida", "Yamuna Expressway", `≈ ₹${TOLL.totalCar} (car)`],
            ["[Ghaziabad](/ghaziabad-to-agra-taxi)", "Noida or EPE → Yamuna Expressway", "Expressway plazas; EPE toll if used"],
            ["[Gurgaon](/gurgaon-to-agra-taxi)", "Via Noida, or KMP + NH-19", "Expressway plazas, or KMP and NH-19 plazas"],
            ["[Faridabad](/faridabad-to-agra-taxi)", "NH-19", "NH-19 plazas"],
          ] },
        ],
      },
      {
        h2: "How to check toll on your taxi bill",
        blocks: [
          { t: "ol", items: [
            "Check whether your quote says toll is included or charged at actuals.",
            "If at actuals, ask the driver for the FASTag SMS for each plaza.",
            "Match the amounts with the plazas crossed on your route.",
            "Raise any mismatch with support before settling the bill.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Can I pay toll in cash?", answer: "Toll lanes are FASTag-based. Vehicles without a working FASTag pay double." },
      { question: "Is there a toll on the Eastern Peripheral Expressway?", answer: "Yes, the EPE is a tolled expressway; the amount depends on the distance travelled on it." },
      { question: `Why might a quote show more than ₹${TOLL.totalCar} in toll?`, answer: "Because of a larger vehicle class, a return journey, a different route such as the EPE or KMP, or revised rates." },
    ],
  },

  "delhi-to-agra-one-day-trip-guide": {
    sections: [
      {
        h2: "Itinerary variant for families with children",
        blocks: [
          { t: "ul", items: [
            "Leave at 6:30 AM; let children sleep in the car.",
            "Do the Taj Mahal in two hours; skip the long mausoleum queue if it is very busy.",
            "Have an early, relaxed lunch with a rest.",
            "Choose one more sight: Agra Fort for history, or Mehtab Bagh for open space and the river view.",
            "Head back by 4:30 PM so children are home by bedtime.",
          ] },
        ],
      },
      {
        h2: "Itinerary variant for senior citizens",
        blocks: [
          { t: "ul", items: [
            "Leave at 7 AM in an [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
            "Use the Taj's electric shuttle and ask about wheelchairs at the gate.",
            "See the Taj gardens and mausoleum at a gentle pace.",
            "Have lunch and then return; add Mehtab Bagh only if energy allows.",
          ] },
        ],
      },
      {
        h2: "Photography tips",
        blocks: [
          { t: "ul", items: [
            "The classic reflection shot is from the central water channel, so arrive early before crowds.",
            "Photography is not allowed inside the main mausoleum chamber.",
            "Tripods and professional equipment may need permission; check rules before you go.",
            "Mehtab Bagh gives the best sunset angle from across the Yamuna.",
          ] },
        ],
      },
      {
        h2: "Budgeting the day",
        blocks: [
          { t: "p", text: `Main costs: transport (about ${est(500, RATE.sedan)} base for a sedan for the day, plus tolls, parking and allowance), Taj and Agra Fort tickets (see the table above), meals and shopping. Splitting a car between three or four people often costs about the same as train tickets plus local taxis.` },
        ],
      },
    ],
    faqs: [
      { question: "Is photography allowed at the Taj Mahal?", answer: "Yes in the grounds, but not inside the main mausoleum chamber." },
      { question: "Can I hire a guide at the Taj Mahal?", answer: "Yes. Choose an approved guide with an identity card at the official counters." },
      { question: "What should I skip if I'm short on time?", answer: "Itimad-ud-Daulah. Prioritise the Taj Mahal and Agra Fort." },
    ],
  },

  "best-time-to-visit-taj-mahal-from-delhi": {
    sections: [
      {
        h2: "Month-by-month guide",
        blocks: [
          { t: "table", head: ["Month", "What to expect"], rows: [
            ["January", "Cold; frequent morning fog; quieter after New Year week"],
            ["February", "Pleasant; Taj Mahotsav; good visibility"],
            ["March", "Warm days; clear skies; Holi brings holiday crowds"],
            ["April", "Hot afternoons; go at sunrise"],
            ["May", "Very hot; fewer visitors; sunrise only"],
            ["June", "Very hot, pre-monsoon humidity"],
            ["July", "Monsoon arrives; green gardens; wet marble"],
            ["August", "Monsoon; occasional heavy rain; fewer crowds"],
            ["September", "Rain tapers off; humid; improving visibility"],
            ["October", "Excellent weather; festival season crowds"],
            ["November", "Excellent; Diwali holidays busy"],
            ["December", "Cool to cold; fog begins; Christmas–New Year rush"],
          ] },
        ],
      },
      {
        h2: "Night viewing explained",
        blocks: [
          { t: "p", text: "Night viewing is permitted on the full moon night and the two nights before and after it, except Fridays and the month of Ramzan. Visitors enter in small, timed batches and view the Taj from a set distance. Tickets are issued in advance by the Archaeological Survey of India. The ASI lists night tickets at ₹510 for Indian visitors and ₹750 for foreign visitors. Check current availability on the official website." },
        ],
      },
      {
        h2: "Holiday crowd calendar",
        blocks: [
          { t: "ul", items: [
            "Very busy: Diwali week, Christmas to New Year, long weekends and Holi.",
            "Busy: every Saturday and Sunday between October and March.",
            "Quieter: Tuesday to Thursday in May, June, August and September.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is the Taj Mahal crowded in December?", answer: "Yes, especially between Christmas and New Year. Visit at opening time on a weekday." },
      { question: "How much is the night viewing ticket?", answer: "The ASI lists ₹510 for Indian visitors and ₹750 for foreign visitors. Confirm current rates and slots on the official site." },
      { question: "Does fog affect the drive from Delhi?", answer: "Yes. In late December and January, morning fog can slow the expressway considerably." },
    ],
  },

  "delhi-to-agra-travel-guide": {
    sections: [
      {
        h2: "Suggested two-day itinerary",
        blocks: [
          { t: "h3", text: "Day 1" },
          { t: "p", text: "Leave Delhi by 7 AM. Stop at Akbar's Tomb in Sikandra on the way in, check in, then visit Agra Fort after lunch. End with sunset at Mehtab Bagh and dinner in Taj Ganj." },
          { t: "h3", text: "Day 2" },
          { t: "p", text: "Enter the Taj at sunrise. After breakfast, drive 40 km to Fatehpur Sikri for Buland Darwaza and the palace complex. Return to Delhi by evening." },
          { t: "p", text: "Book this as a two-day [round trip](/delhi-to-agra-round-trip-taxi) so the same car handles everything." },
        ],
      },
      {
        h2: "Accessibility",
        blocks: [
          { t: "p", text: "The Taj Mahal complex has ramps on the main paths, and wheelchairs can be requested at the entry gates. The marble platform of the mausoleum involves some steps. Agra Fort has uneven stone surfaces and slopes. An [Innova Crysta](/delhi-to-agra-innova-crysta-taxi) or a car with a high seat makes transfers easier for people with limited mobility." },
        ],
      },
      {
        h2: "Rules inside the Taj Mahal",
        blocks: [
          { t: "ul", items: [
            "No food, tobacco, large bags, tripods without permission or drones.",
            "No photography inside the main mausoleum chamber.",
            "Shoe covers are given at the mausoleum platform.",
            "Security screening at every gate; queues can be long at peak times.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Are wheelchairs available at the Taj Mahal?", answer: "They can be requested at the entry gates. Confirm availability on arrival." },
      { question: "Can I take food into the Taj Mahal?", answer: "No. Eat before or after your visit." },
      { question: "Is two days enough for Agra and Fatehpur Sikri?", answer: "Yes. Two days covers the main monuments in and around Agra comfortably." },
    ],
  },
}
