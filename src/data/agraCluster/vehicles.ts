import type { ClusterPage } from "./types"
import { RATE, ONE_WAY_KM, SAME_DAY_KM, est, TOLL, MAIN } from "./facts"

const SEDAN_IMG = "/hero_white_sedan.webp"
const UP_IMG = "/outstation-images/Uttar-Pradesh-Taxi-Services.jpg.webp"

export const vehiclePages: ClusterPage[] = [
  /* ───────────────────────── 6. SEDAN ───────────────────────── */
  {
    slug: "delhi-to-agra-sedan-taxi",
    kind: "vehicle",
    keyword: "delhi to agra sedan taxi",
    label: "Delhi to Agra Sedan Taxi",
    metaTitle: `Delhi to Agra Sedan Taxi – Dzire / Etios at ₹${RATE.sedan}/km`,
    metaDescription: `Book a Delhi to Agra sedan taxi (Swift Dzire, Toyota Etios or similar) for up to 4 passengers. One way from about ${est(ONE_WAY_KM, RATE.sedan)}, AC, verified drivers, 24x7 pickup.`,
    h1: "Delhi to Agra Sedan Taxi",
    intro: [
      `The sedan is the go-to car for couples, solo travellers and small families heading from Delhi to Agra. It is the most economical AC option at ₹${RATE.sedan} per km, comfortable on the smooth Yamuna Expressway, and easy to park near Agra's monuments.`,
    ],
    image: { src: SEDAN_IMG, alt: "White Dzire-class sedan taxi for Delhi to Agra trips" },
    facts: [
      ["Models", "Dzire, Etios or similar"],
      ["Seats", "4 + driver"],
      ["Luggage", "2 large suitcases"],
      ["Rate", `₹${RATE.sedan}/km`],
    ],
    sections: [
      {
        h2: "Is a sedan the right car for your Agra trip?",
        blocks: [
          { t: "p", text: "A sedan works best when your group is small and your bags are moderate. It seats four adults, but four tall adults on a four-hour drive will find the back seat snug. Three passengers ride far more comfortably, with one in front and two in the back." },
          { t: "table", head: ["Your group", "Sedan suitable?"], rows: [
            ["1–2 people, any luggage", "Yes, very comfortable"],
            ["3 adults with 2 suitcases", "Yes"],
            ["4 adults with small bags only", "Yes, but snug in the back"],
            ["4 adults with 3–4 suitcases", "No, choose an [Ertiga](/delhi-to-agra-ertiga-taxi)"],
            ["5 or more people", "No, choose an Ertiga or [Innova Crysta](/delhi-to-agra-innova-crysta-taxi)"],
          ] },
        ],
      },
      {
        h2: "Sedan models and what to expect inside",
        blocks: [
          { t: "p", text: "Our sedans are Maruti Swift Dzire, Toyota Etios or an equivalent compact sedan. You can expect:" },
          { t: "ul", items: [
            "Air conditioning that keeps up with Agra's summer heat.",
            "A boot of roughly 370–380 litres, enough for two large check-in suitcases plus soft bags.",
            "Seat belts in the front and the back; please wear them on the expressway.",
            "Mobile charging point (bring your own cable).",
            "A commercially registered vehicle with permit to enter Uttar Pradesh.",
          ] },
          { t: "p", text: "A specific model cannot always be promised. If you have a preference, mention it and we will try to arrange it." },
        ],
      },
      {
        h2: "Luggage tips for sedan travellers",
        blocks: [
          { t: "p", text: "Luggage space, not seats, is usually what decides whether a sedan is enough. Pack with the boot in mind:" },
          { t: "ul", items: [
            "Two large hard-shell suitcases fill most of the boot; add soft duffels around them.",
            "Keep a small daypack in the cabin with water, tickets and medicines.",
            "Strollers and folding wheelchairs fit, but take up the space of one big suitcase.",
            "Roof carriers are not used on our sedans, so plan luggage within the boot.",
          ] },
        ],
      },
      {
        h2: "Sedan fare from Delhi to Agra",
        blocks: [
          { t: "table", head: ["Trip type", "Approx. km", "Base fare"], rows: [
            ["[One way drop](/delhi-to-agra-one-way-taxi)", `${ONE_WAY_KM}`, est(ONE_WAY_KM, RATE.sedan)],
            ["[Same day return](/delhi-to-agra-same-day-return-taxi)", `${SAME_DAY_KM}`, est(SAME_DAY_KM, RATE.sedan)],
            ["2-day [round trip](/delhi-to-agra-round-trip-taxi)", "≈ 550", est(550, RATE.sedan)],
          ], caption: "Plus toll, parking, driver allowance on return trips, night charge if any, and GST." },
          { t: "p", text: `A car pays about ₹${TOLL.totalCar} one way on the Yamuna Expressway. Compare every vehicle on the [Delhi to Agra taxi fare](/delhi-to-agra-taxi-fare) page.` },
        ],
      },
      {
        h2: "The drive in a sedan",
        blocks: [
          { t: "p", text: "The Yamuna Expressway has a car speed limit of 100 km/h, a smooth concrete surface and few sharp curves, which suits a sedan well. Our drivers keep within the limit, since the expressway is speed-monitored, and plan one break at a food court roughly halfway." },
          { t: "p", text: "Inside Agra, a sedan's smaller size makes it easier to move through the narrow lanes of Taj Ganj and Kinari Bazaar than a larger SUV." },
        ],
      },
      {
        h2: "Booking a sedan",
        blocks: [
          { t: "ol", items: [
            "Enter your pickup, Agra destination and date in the form above or call us.",
            "Select the sedan category and tell us the number of bags.",
            "Get a written quote with toll and allowance details.",
            "Confirm and receive driver and car details.",
          ] },
        ],
      },
      {
        h2: "Why book a sedan with Go India Cab",
        blocks: [
          { t: "ul", items: [
            "Lowest per-km rate of any AC vehicle we offer.",
            "Clean cars checked before every outstation run.",
            "Drivers experienced on the Delhi–Agra corridor.",
            "Transparent fare with no surprise extras.",
          ] },
        ],
      },
      {
        h2: "When to upgrade from a sedan",
        blocks: [
          { t: "p", text: "Upgrade if anyone in the group is over 6 feet tall and sitting in the back, if you have elderly passengers who find low seats hard to get out of, or if you are carrying more than two large suitcases. The [Ertiga](/delhi-to-agra-ertiga-taxi) costs a little more per km but gives a third row and more boot space when the last row is folded." },
        ],
      },
    ],
    faqs: [
      { question: "How many people can travel in a Delhi to Agra sedan taxi?", answer: "Up to four passengers plus the driver. Three adults travel most comfortably." },
      { question: "What is the sedan fare from Delhi to Agra?", answer: `About ${est(ONE_WAY_KM, RATE.sedan)} one way and about ${est(SAME_DAY_KM, RATE.sedan)} for a same-day return (base at ₹${RATE.sedan}/km), plus tolls, parking, allowance and GST.` },
      { question: "Which sedan models do you use?", answer: "Swift Dzire, Toyota Etios or an equivalent compact sedan. A specific model can be requested but not always guaranteed." },
      { question: "How much luggage fits in a sedan?", answer: "Two large suitcases plus a couple of soft bags." },
      { question: "Is a sedan comfortable for a same-day Agra trip?", answer: "Yes, for up to three adults. With four adults the back seat is tight over eight hours of driving." },
      { question: "Can I book a sedan from Noida or Gurgaon?", answer: "Yes. Pickups are available across Delhi NCR." },
    ],
    related: ["delhi-to-agra-taxi-fare", "delhi-to-agra-ertiga-taxi", "delhi-to-agra-one-way-taxi", "delhi-to-agra-same-day-return-taxi", "delhi-to-agra-private-cab", "noida-to-agra-taxi"],
    conclusion: `For up to three or four travellers with sensible luggage, a sedan is the most economical and practical way to get from Delhi to Agra. Book it as a one way drop, day trip or round trip, and get a written fare first. Find every other option on the [Delhi to Agra cab service](${MAIN.href}) page.`,
  },

  /* ───────────────────────── 7. ERTIGA ───────────────────────── */
  {
    slug: "delhi-to-agra-ertiga-taxi",
    kind: "vehicle",
    keyword: "delhi to agra ertiga taxi",
    label: "Delhi to Agra Ertiga Taxi",
    metaTitle: `Delhi to Agra Ertiga Taxi – 6 Seater Family Cab at ₹${RATE.suv}/km`,
    metaDescription: `Delhi to Agra Ertiga taxi for families of up to 6. Three rows, flexible luggage space, AC. One way from about ${est(ONE_WAY_KM, RATE.suv)}. Kia Carens available on request.`,
    h1: "Delhi to Agra Ertiga Taxi",
    intro: [
      "The Maruti Ertiga is a three-row family car that seats six passengers without the cost of a full-size SUV. It is the most popular choice for families travelling from Delhi to see the Taj Mahal, and for groups of friends who want to share one car.",
    ],
    image: { src: UP_IMG, alt: "Family taxi travelling on the Delhi to Agra route in Uttar Pradesh" },
    facts: [
      ["Model", "Ertiga or Kia Carens"],
      ["Seats", "6 + driver"],
      ["Rows", "3"],
      ["Rate", `₹${RATE.suv}/km`],
    ],
    sections: [
      {
        h2: "Why families pick the Ertiga for Agra",
        blocks: [
          { t: "p", text: "The Ertiga's biggest strength is flexibility. With all three rows in use it carries six people; fold half of the last row and you trade one seat for a lot more boot space. Parents usually put children in the third row and keep the middle row for adults or grandparents." },
          { t: "ul", items: [
            "Rear AC vents reach the second and third rows, which matters in the summer.",
            "A higher seating position than a sedan makes getting in and out easier.",
            "Running costs are close to a sedan's, which keeps the per-km rate reasonable.",
          ] },
        ],
      },
      {
        h2: "Seating and luggage combinations",
        blocks: [
          { t: "table", head: ["Passengers", "Seat layout", "Luggage"], rows: [
            ["4", "Third row folded", "3–4 large suitcases"],
            ["5", "Half of third row folded", "2–3 medium suitcases"],
            ["6", "All rows up", "Soft bags and 1 small suitcase"],
          ] },
          { t: "note", text: "Six adults with full-size suitcases will not fit. For that, choose an [Innova Crysta](/delhi-to-agra-innova-crysta-taxi) or a [Tempo Traveller](/delhi-to-agra-tempo-traveller)." },
        ],
      },
      {
        h2: "Ertiga or Kia Carens?",
        blocks: [
          { t: "p", text: "Both are six-to-seven-seat MPVs of similar size, billed at the same rate. The Carens has slightly more cabin width, while the Ertiga is more widely available. We assign whichever is free for your date. If you have a preference, mention it at booking." },
        ],
      },
      {
        h2: "Ertiga fare from Delhi to Agra",
        blocks: [
          { t: "table", head: ["Trip type", "Approx. km", "Base fare"], rows: [
            ["[One way](/delhi-to-agra-one-way-taxi)", `${ONE_WAY_KM}`, est(ONE_WAY_KM, RATE.suv)],
            ["[Same day return](/delhi-to-agra-same-day-return-taxi)", `${SAME_DAY_KM}`, est(SAME_DAY_KM, RATE.suv)],
            ["2-day [round trip](/delhi-to-agra-round-trip-taxi)", "≈ 550", est(550, RATE.suv)],
          ], caption: `At ₹${RATE.suv}/km. Plus tolls (about ₹${TOLL.totalCar} one way for this class), parking, allowance on return trips and GST.` },
          { t: "p", text: "Split six ways, an Ertiga day trip often costs less per head than AC train tickets plus station taxis. See the complete [Delhi to Agra taxi fare](/delhi-to-agra-taxi-fare) list." },
        ],
      },
      {
        h2: "Family-friendly travel tips",
        blocks: [
          { t: "ul", items: [
            "Pack snacks and a change of clothes for children in a bag that stays in the cabin.",
            "The expressway food courts have washrooms; ask the driver to stop at one around the halfway point.",
            "Children below 15 enter the Taj Mahal free, but they still need to go through security.",
            "Carry a light shawl in winter; early morning AC can feel cold in the third row.",
          ] },
        ],
      },
      {
        h2: "Routes and stops that work well in an Ertiga",
        blocks: [
          { t: "p", text: "A family Ertiga trip often combines Agra with Mathura and Vrindavan on the way. The car's higher ground clearance handles the crowded temple lanes of Vrindavan better than a low sedan. Plan this as a two-day [round trip](/delhi-to-agra-round-trip-taxi), or see [Delhi to Mathura cab](/delhi-to-mathura-cab-service) for a separate trip." },
        ],
      },
      {
        h2: "Availability and booking",
        blocks: [
          { t: "p", text: "Ertigas are in steady supply on weekdays. On long weekends, Diwali, Christmas and New Year, demand from families jumps. Book three to five days ahead to be sure." },
          { t: "ol", items: [
            "Share your pickup, date and number of adults and children.",
            "Tell us the number and size of bags.",
            "Confirm the quote and receive driver details.",
          ] },
        ],
      },
      {
        h2: "Why book the Ertiga with us",
        blocks: [
          { t: "ul", items: [
            "Clean three-row cars with working rear AC.",
            "Drivers who are patient with family stops.",
            "Clear per-km billing with allowance and toll shown.",
            "Pickups across Delhi, Noida, Gurugram, Ghaziabad and Faridabad.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "How many people fit in a Delhi to Agra Ertiga taxi?", answer: "Six passengers plus the driver. With luggage, five is more comfortable." },
      { question: "What is the Ertiga fare from Delhi to Agra?", answer: `About ${est(ONE_WAY_KM, RATE.suv)} one way and about ${est(SAME_DAY_KM, RATE.suv)} for a same-day return (base at ₹${RATE.suv}/km), plus extras.` },
      { question: "Can I request a Kia Carens instead?", answer: "Yes, it is billed at the same rate and assigned when available." },
      { question: "Does the Ertiga have AC in the back?", answer: "Yes, roof-mounted vents serve the second and third rows." },
      { question: "Is the Ertiga good for elderly passengers?", answer: "Yes for the middle row. For several elderly travellers, the Innova Crysta's captain seats are more comfortable." },
      { question: "How much luggage fits with six people?", answer: "Only soft bags and one small suitcase. Fold part of the third row for more space." },
    ],
    related: ["delhi-to-agra-taxi-fare", "delhi-to-agra-sedan-taxi", "delhi-to-agra-innova-crysta-taxi", "delhi-to-agra-round-trip-taxi", "delhi-to-agra-same-day-return-taxi", "ghaziabad-to-agra-taxi"],
    conclusion: `For families of five or six heading to the Taj Mahal, the Ertiga offers the best balance of space and cost. Tell us how many bags you are bringing so we can confirm the seat layout. Book now from our [Delhi to Agra taxi booking](${MAIN.href}) page.`,
  },

  /* ───────────────────────── 8. INNOVA CRYSTA ───────────────────────── */
  {
    slug: "delhi-to-agra-innova-crysta-taxi",
    kind: "vehicle",
    keyword: "delhi to agra innova crysta taxi",
    label: "Delhi to Agra Innova Crysta Taxi",
    metaTitle: `Delhi to Agra Innova Crysta Taxi – Premium 7 Seater at ₹${RATE.crysta}/km`,
    metaDescription: `Hire an Innova Crysta from Delhi to Agra: captain seats, big boot, smooth highway ride. One way from about ${est(ONE_WAY_KM, RATE.crysta)}. Ideal for elders, corporate guests and families.`,
    h1: "Delhi to Agra Innova Crysta Taxi",
    intro: [
      "The Toyota Innova Crysta is the car most travellers ask for when comfort matters more than cost. Its supportive seats, quiet cabin and generous boot make the four-hour drive to Agra feel shorter, especially for older passengers and overseas guests.",
    ],
    image: { src: UP_IMG, alt: "Innova Crysta style premium taxi on the road from Delhi to Agra" },
    facts: [
      ["Seats", "6 (captain) or 7"],
      ["Luggage", "4–5 bags"],
      ["Best for", "Elders, VIP, families"],
      ["Rate", `₹${RATE.crysta}/km`],
    ],
    sections: [
      {
        h2: "What makes the Innova Crysta a premium choice",
        blocks: [
          { t: "ul", items: [
            "**Captain seats** in the middle row (on 6-seat versions) with armrests and an easy walk-through to the back.",
            "**Body-on-frame build** that soaks up speed breakers and rough patches in Agra's older streets.",
            "**Strong diesel engine** that cruises the expressway at the 100 km/h car limit without strain.",
            "**Higher seating** that is easier on knees and backs than a low sedan.",
            "**Larger boot** that takes several suitcases even with the third row in use.",
          ] },
        ],
      },
      {
        h2: "Seating configuration options",
        blocks: [
          { t: "table", head: ["Version", "Layout", "Ideal group"], rows: [
            ["6-seater", "2 front + 2 captain + 2 rear bench", "Four adults with elders in captain seats"],
            ["7-seater", "2 front + 3 bench + 2 rear bench", "Six adults sharing"],
          ] },
          { t: "p", text: "Captain seats are the more comfortable layout for long journeys. Request them at booking; availability depends on the date." },
        ],
      },
      {
        h2: "Luggage capacity",
        blocks: [
          { t: "p", text: "With all seats in use, the Crysta takes roughly three medium suitcases plus soft bags. Fold one side of the third row and you can carry four or five large suitcases while still seating five passengers. That makes it the usual choice for airport-to-Agra transfers with international luggage. See [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi)." },
        ],
      },
      {
        h2: "Innova Crysta fare from Delhi to Agra",
        blocks: [
          { t: "table", head: ["Trip type", "Approx. km", "Base fare"], rows: [
            ["[One way](/delhi-to-agra-one-way-taxi)", `${ONE_WAY_KM}`, est(ONE_WAY_KM, RATE.crysta)],
            ["[Same day return](/delhi-to-agra-same-day-return-taxi)", `${SAME_DAY_KM}`, est(SAME_DAY_KM, RATE.crysta)],
            ["2-day [round trip](/delhi-to-agra-round-trip-taxi)", "≈ 550", est(550, RATE.crysta)],
          ], caption: `At ₹${RATE.crysta}/km. Tolls, parking, driver allowance (return trips), night charges and GST are extra.` },
          { t: "p", text: "Compare with the sedan and Ertiga on the [Delhi to Agra taxi fare](/delhi-to-agra-taxi-fare) page." },
        ],
      },
      {
        h2: "Who should book the Crysta",
        blocks: [
          { t: "h3", text: "Senior citizens" },
          { t: "p", text: "Easy step-in height, captain seats and a smooth ride reduce fatigue on a long day." },
          { t: "h3", text: "Corporate guests and delegations" },
          { t: "p", text: "A presentable vehicle for visiting clients or partners, with room to work on a laptop." },
          { t: "h3", text: "Families with heavy luggage" },
          { t: "p", text: "The boot handles suitcases that would overflow an Ertiga." },
          { t: "h3", text: "Overseas tourists" },
          { t: "p", text: "A familiar, comfortable vehicle after a long-haul flight." },
        ],
      },
      {
        h2: "Availability",
        blocks: [
          { t: "p", text: "Innova Crystas are in high demand during the October to March tourist season and on Indian holidays. Book at least three days in advance in that period, and a week ahead for Diwali, Christmas and New Year. Off-season availability is usually good with a day's notice." },
        ],
      },
      {
        h2: "Booking an Innova Crysta",
        blocks: [
          { t: "ol", items: [
            "Share pickup, date, passengers and luggage.",
            "Choose the 6-seat captain or 7-seat layout.",
            "Receive a written quote and confirm.",
            "Driver and vehicle details arrive before pickup.",
          ] },
        ],
      },
      {
        h2: "Comfort tips for the journey",
        blocks: [
          { t: "ul", items: [
            "Ask the driver to set the rear AC before elders get in during summer.",
            "Keep medicines in the cabin, not the boot.",
            "Use the captain seats' recline on the return leg; most passengers nap.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "What is the Innova Crysta fare from Delhi to Agra?", answer: `About ${est(ONE_WAY_KM, RATE.crysta)} one way and about ${est(SAME_DAY_KM, RATE.crysta)} for a same-day return (base at ₹${RATE.crysta}/km), plus extras.` },
      { question: "How many people can travel in an Innova Crysta?", answer: "Six in the captain-seat version or seven in the bench version, plus the driver." },
      { question: "Can I request captain seats?", answer: "Yes. Mention it at booking; it depends on availability for your date." },
      { question: "Is the Crysta better than the Ertiga for Agra?", answer: "For comfort, luggage and elderly passengers, yes. For pure budget, the Ertiga is cheaper per km." },
      { question: "Is an Innova Crysta suitable for airport pickups?", answer: "Very much so. It carries international-size luggage easily." },
      { question: "Do you also have the Innova Hycross?", answer: "Hycross can be arranged on request in Delhi at a different rate. Ask when booking." },
    ],
    related: ["delhi-to-agra-taxi-fare", "delhi-to-agra-ertiga-taxi", "delhi-to-agra-tempo-traveller", "delhi-airport-to-agra-taxi", "delhi-to-agra-private-cab", "gurgaon-to-agra-taxi"],
    conclusion: `If comfort for elders, clients or tired travellers is the priority, the Innova Crysta is worth the extra per-km cost. Book early in the tourist season and ask for captain seats. See all vehicles and trip types on the [Delhi to Agra cab service](${MAIN.href}) page.`,
  },

  /* ───────────────────────── 9. TEMPO TRAVELLER ───────────────────────── */
  {
    slug: "delhi-to-agra-tempo-traveller",
    kind: "vehicle",
    keyword: "delhi to agra tempo traveller",
    label: "Delhi to Agra Tempo Traveller",
    metaTitle: "Delhi to Agra Tempo Traveller – 9 to 26 Seater Group Hire",
    metaDescription: `Hire a Tempo Traveller from Delhi to Agra for groups of 9 to 26. Pushback seats, luggage carrier, AC. 12 seater at ₹${RATE.tempo12}/km. Schools, offices, weddings and pilgrims.`,
    h1: "Delhi to Agra Tempo Traveller",
    intro: [
      "When the group is too big for two cars, a Tempo Traveller keeps everyone together. With 9 to 26 seats, AC and room for luggage, it is how schools, offices, wedding parties and extended families travel from Delhi to the Taj Mahal.",
    ],
    image: { src: UP_IMG, alt: "Tempo Traveller for group travel from Delhi to Agra" },
    facts: [
      ["Seat options", "9, 12, 16, 20, 26"],
      ["12 seater rate", `₹${RATE.tempo12}/km`],
      ["Luggage", "Rear space + roof carrier"],
      ["Best for", "Groups of 9+"],
    ],
    sections: [
      {
        h2: "Seat configurations and rates",
        blocks: [
          { t: "table", head: ["Size", "Passengers", "Rate", "One way (~230 km)", "Same-day (~500 km)"], rows: [
            ["9 seater", "Up to 9", `₹${RATE.tempo9}/km`, est(ONE_WAY_KM, RATE.tempo9), est(SAME_DAY_KM, RATE.tempo9)],
            ["12 seater", "Up to 12", `₹${RATE.tempo12}/km`, est(ONE_WAY_KM, RATE.tempo12), est(SAME_DAY_KM, RATE.tempo12)],
            ["16 seater", "Up to 16", `₹${RATE.tempo16}/km`, est(ONE_WAY_KM, RATE.tempo16), est(SAME_DAY_KM, RATE.tempo16)],
            ["20 seater", "Up to 20", `₹${RATE.tempo20}/km`, est(ONE_WAY_KM, RATE.tempo20), est(SAME_DAY_KM, RATE.tempo20)],
            ["26 seater", "Up to 26", `₹${RATE.tempo26}/km`, est(ONE_WAY_KM, RATE.tempo26), est(SAME_DAY_KM, RATE.tempo26)],
          ], caption: "Base fare only. Tolls for this vehicle class are higher than for cars; parking, driver allowance and GST are extra." },
          { t: "p", text: "Delhi-based group hire details are on the [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi) page." },
        ],
      },
      {
        h2: "Choosing the right size",
        blocks: [
          { t: "p", text: "Count heads, then count bags. A Tempo Traveller filled to every seat has limited space for large suitcases, so for a multi-day trip with heavy luggage it is often worth taking the next size up." },
          { t: "ul", items: [
            "**Day trip, light bags:** book the size that matches your headcount.",
            "**Overnight trip, one bag each:** leave two or three seats spare, or use the roof carrier.",
            "**Wedding or relocation luggage:** discuss with us; a separate small car for bags may be cheaper.",
          ] },
        ],
      },
      {
        h2: "Comfort features",
        blocks: [
          { t: "ul", items: [
            "Individual pushback seats in most configurations.",
            "Roof AC ducts across the cabin.",
            "Reading lights and a PA system or music in many vehicles.",
            "A rear luggage area and a covered roof carrier.",
            "High roof, so most adults can walk inside without stooping.",
          ] },
          { t: "p", text: "Features vary by vehicle; confirm what matters to you when booking. The [12 seater](/12-seater-tempo-traveller-in-delhi) and [16 seater](/16-seater-tempo-traveller-in-delhi) pages show typical layouts." },
        ],
      },
      {
        h2: "Group trips we commonly run to Agra",
        blocks: [
          { t: "h3", text: "School and college excursions" },
          { t: "p", text: "Early start, Taj Mahal and Agra Fort, packed lunch, and back by evening. Teachers often book a 20 or 26 seater." },
          { t: "h3", text: "Corporate offsites" },
          { t: "p", text: "Team day out to the Taj with a lunch booking at a Fatehabad Road hotel." },
          { t: "h3", text: "Wedding guests" },
          { t: "p", text: "Ferrying relatives between Delhi and a venue in Agra; multiple trips can be scheduled." },
          { t: "h3", text: "Pilgrim groups" },
          { t: "p", text: "Mathura, Vrindavan and Agra in two days, with a stop at Gokul or Govardhan on request." },
        ],
      },
      {
        h2: "Tolls and parking for larger vehicles",
        blocks: [
          { t: "p", text: `Expressway tolls are charged by vehicle class. A car pays about ₹${TOLL.totalCar} one way across the three plazas; a Tempo Traveller usually falls into a higher class and pays more. Your quote will specify the exact amount or state that it is paid as per receipt. More detail on the [toll charges](/delhi-to-agra-toll-charges) page.` },
          { t: "p", text: "At the Taj Mahal, buses and Tempo Travellers use designated coach parking, and the group continues by electric shuttle." },
        ],
      },
      {
        h2: "How to book a group vehicle",
        blocks: [
          { t: "ol", items: [
            "Share total passengers, number of bags and any elderly or disabled travellers.",
            "Give the pickup point (or several pickup points) and your Agra plan.",
            "Receive a quote for the best-fitting size.",
            "Confirm with an advance. Driver details are shared before the trip.",
          ] },
          { t: "note", text: "For groups above 26, we can combine vehicles or arrange a bus; see [bus rental in Delhi](/bus-rental-in-delhi)." },
        ],
      },
      {
        h2: "Tips for group organisers",
        blocks: [
          { t: "ul", items: [
            "Collect everyone at one or two pickup points to save time and kilometres.",
            "Buy Taj tickets online in advance for the whole group.",
            "Share the driver's number with a second coordinator.",
            "Keep a headcount sheet; the Taj's security queue can split a group.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "What sizes of Tempo Traveller are available for Agra?", answer: "9, 12, 16, 20 and 26 seater vehicles." },
      { question: "What is the 12 seater Tempo Traveller fare from Delhi to Agra?", answer: `About ${est(ONE_WAY_KM, RATE.tempo12)} one way or about ${est(SAME_DAY_KM, RATE.tempo12)} for a same-day return (base at ₹${RATE.tempo12}/km), plus tolls, parking, allowance and GST.` },
      { question: "Is the toll higher for a Tempo Traveller?", answer: "Yes. It is usually charged in a higher vehicle class than a car." },
      { question: "Can a Tempo Traveller go up to the Taj Mahal gate?", answer: "No vehicle with a fuel engine can. Groups park in the coach parking and take the electric shuttle." },
      { question: "Can we pick up from multiple locations?", answer: "Yes, within reason. Extra pickup points add kilometres and time, which will be reflected in the quote." },
      { question: "How early should we book?", answer: "One to two weeks ahead for weekends and school trips; longer in peak season." },
    ],
    related: ["delhi-to-agra-taxi-fare", "delhi-to-agra-innova-crysta-taxi", "delhi-to-agra-same-day-return-taxi", "delhi-to-agra-round-trip-taxi", "delhi-to-agra-toll-charges", "delhi-to-agra-one-day-trip-guide"],
    conclusion: `A Tempo Traveller is the simplest way to move a large group from Delhi to Agra and back while keeping everyone together. Choose the size by headcount and luggage, book early, and get a written group quote. For smaller groups, see the cars on our [Delhi to Agra cab service](${MAIN.href}) page.`,
  },
]
