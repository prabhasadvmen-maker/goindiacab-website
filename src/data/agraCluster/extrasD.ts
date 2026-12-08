import { RATE, ONE_WAY_KM, SAME_DAY_KM, est } from "./facts"
import type { Extra } from "./extrasA"

export const extrasD: Record<string, Extra> = {
  "delhi-to-agra-taxi-fare": {
    sections: [
      {
        h2: "Fare for pickups outside central Delhi",
        blocks: [
          { t: "p", text: `Because fares are kilometre-based, your starting point shifts the total. A Noida pickup is roughly 30 km shorter than central Delhi, so a sedan one way comes to about ${est(200, RATE.sedan)}; Gurugram is about 20 km longer, around ${est(250, RATE.sedan)}. Use the [Noida](/noida-to-agra-taxi), [Gurgaon](/gurgaon-to-agra-taxi), [Ghaziabad](/ghaziabad-to-agra-taxi) and [Faridabad](/faridabad-to-agra-taxi) pages for local estimates.` },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-same-day-return-taxi": {
    sections: [
      {
        h2: "Same day return from other NCR cities",
        blocks: [
          { t: "p", text: `The plan works from anywhere in NCR; only the start time changes. Noida and Greater Noida riders can leave 30–45 minutes later than central Delhi. Gurugram and west Delhi riders should leave 30–45 minutes earlier. A same-day trip from Noida is about 440 km (sedan base about ${est(440, RATE.sedan)}), and from Gurugram about 540 km (about ${est(540, RATE.sedan)}).` },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-private-cab": {
    sections: [
      {
        h2: "Private cab for a special occasion",
        blocks: [
          { t: "p", text: "Anniversaries, proposals and milestone birthdays are often planned around the Taj Mahal. A private cab lets you time the arrival for the softer evening light at Mehtab Bagh, carry a change of clothes for photographs, and come back without rushing for a train. If you are planning a surprise, tell our team. We can schedule an early or late pickup and keep the plan discreet when we call to confirm." },
          { t: "p", text: "For a larger celebration, such as a family reunion or a small wedding party, consider two cars or a [Tempo Traveller](/delhi-to-agra-tempo-traveller) so everyone arrives together." },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-sedan-taxi": {
    sections: [
      {
        h2: "Sedan pickups across NCR",
        blocks: [
          { t: "p", text: `Sedans are available from every part of Delhi and from Noida, Ghaziabad, Gurugram and Faridabad. From Noida, a sedan one way to Agra is about ${est(200, RATE.sedan)}; from Faridabad via NH-19 about ${est(190, RATE.sedan)}; from Gurugram about ${est(250, RATE.sedan)}. Arriving by air? A sedan suits one or two passengers with up to two large suitcases on the [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi) route.` },
          { t: "p", text: "Sedans are also the usual choice for students heading to colleges in Agra and for solo travellers who just need a safe, comfortable drop. Mention the drop address precisely, because hostels and colleges in Agra are spread across the city." },
        ],
      },
    ],
    faqs: [
      { question: "Is a sedan good for a solo woman traveller?", answer: "Yes. Driver details are shared in advance, and 24x7 support is available throughout the trip." },
    ],
  },

  "delhi-to-agra-ertiga-taxi": {
    sections: [
      {
        h2: "Ertiga pickups across NCR",
        blocks: [
          { t: "p", text: `Ertigas are based across NCR, so a pickup in Noida, Ghaziabad, Gurugram or Faridabad is routine. From Noida, an Ertiga one way to Agra is about ${est(200, RATE.suv)}; from Ghaziabad about ${est(220, RATE.suv)}; from Gurugram about ${est(250, RATE.suv)}. Families in apartment societies should share the tower and gate number so the driver reaches the right entrance.` },
        ],
      },
      {
        h2: "Ertiga for pilgrim families",
        blocks: [
          { t: "p", text: "Many families combine Agra with Mathura, Vrindavan and Govardhan. The Ertiga's size is ideal for Braj's narrow temple lanes, where a larger vehicle struggles to park. Plan temple visits for the morning or evening, as most temples close in the early afternoon, and use the middle of the day for the drive to Agra and the Taj." },
        ],
      },
    ],
    faqs: [
      { question: "Can the Ertiga go to Govardhan as well?", answer: "Yes. Add it to a round trip; the route and fare are adjusted for the extra distance." },
    ],
  },

  "delhi-to-agra-innova-crysta-taxi": {
    sections: [
      {
        h2: "Crysta pickups across NCR",
        blocks: [
          { t: "p", text: `Crystas are available from Delhi and all NCR cities. From Gurugram, popular with corporate guests, an Innova Crysta one way to Agra is about ${est(250, RATE.crysta)}. From Noida it is about ${est(200, RATE.crysta)}, and from the airport about ${est(240, RATE.crysta)}. Hotel pickups are common: share the hotel name and the guest name so the driver can be announced at reception.` },
        ],
      },
      {
        h2: "Crysta for wedding and family events in Agra",
        blocks: [
          { t: "p", text: "Agra hosts many destination weddings and family functions. The Crysta is the usual pick for close family and elderly relatives, with a Tempo Traveller for the wider group. We can schedule several vehicles for arrivals over a day, keep one Crysta on standby for VIP guests, and arrange return trips after the event. Share the event venue and timings when booking." },
        ],
      },
    ],
    faqs: [
      { question: "Can a Crysta wait at a wedding venue in Agra?", answer: "Yes, on a round trip booking; waiting is part of the day." },
    ],
  },

  "delhi-to-agra-tempo-traveller": {
    sections: [
      {
        h2: "Tempo Traveller pickups across NCR",
        blocks: [
          { t: "p", text: "Group pickups are available from schools, offices, temples and community halls across Delhi, Noida, Ghaziabad, Gurugram and Faridabad. Because a Tempo Traveller is larger, the driver may need a wider road or a main-gate pickup rather than an internal lane. Choose a pickup point on a main road where the vehicle can stop safely and everyone can board quickly." },
          { t: "p", text: "Coming from several neighbourhoods? Two or three pickup points are usually manageable. More than that adds time and kilometres, which will reflect in the quote." },
        ],
      },
      {
        h2: "Wedding and event groups",
        blocks: [
          { t: "p", text: "For weddings in Agra, Tempo Travellers often run shuttles between hotels, the venue and the railway station. Share the guest list by arrival time, and we will plan the vehicle schedule around it, with [Innova Crystas](/delhi-to-agra-innova-crysta-taxi) for elderly relatives." },
        ],
      },
    ],
    faqs: [
      { question: "Can a Tempo Traveller enter narrow colony lanes?", answer: "Sometimes not. Choose a main-road pickup point for a quicker, safer boarding." },
    ],
  },

  "delhi-airport-to-agra-taxi": {
    sections: [
      {
        h2: "Groups and families arriving together",
        blocks: [
          { t: "p", text: "Families and tour groups arriving on the same flight can travel together in a [Tempo Traveller](/delhi-to-agra-tempo-traveller) or split across cars. For groups arriving on different flights, we can schedule separate pickups and meet everyone in Agra, or hold the vehicle until the last flight lands. The waiting terms are agreed at booking." },
        ],
      },
    ],
    faqs: [
      { question: "Can one car collect passengers from two terminals?", answer: "Yes, if timings allow. Terminal 1 is separate from Terminals 2 and 3, so allow extra time." },
    ],
  },

  "noida-to-agra-taxi": {
    sections: [
      {
        h2: "Noida to Agra for students and job seekers",
        blocks: [
          { t: "p", text: "Thousands of students from Agra, Firozabad, Etah and Mainpuri study in Noida and Greater Noida's Knowledge Park colleges. Many share a sedan home at the start of holidays, splitting the one way fare between three or four friends. If you are heading beyond Agra, tell us the final destination so we can quote the full route instead of an Agra drop." },
        ],
      },
      {
        h2: "Noida weekend escapes beyond the Taj",
        blocks: [
          { t: "p", text: "From Noida, the Yamuna Expressway makes several weekend ideas easy: Agra with a night at a Fatehabad Road hotel; Bharatpur's bird sanctuary in winter; or Agra followed by the Agra–Lucknow Expressway for a longer trip. Book these as a [round trip](/delhi-to-agra-round-trip-taxi) with the same car." },
        ],
      },
    ],
    faqs: [
      { question: "Can I book a Noida to Firozabad taxi via Agra?", answer: "Yes. Share the final destination and we will quote the full distance." },
    ],
  },

  "gurgaon-to-agra-taxi": {
    sections: [
      {
        h2: "Gurugram hotel pickups for overseas visitors",
        blocks: [
          { t: "p", text: "Gurugram's business hotels host many overseas visitors who want to see the Taj on a free day. A driver can collect you from the hotel lobby early in the morning, and drop you back by evening. Carry your passport for the foreign visitor ticket at the Taj. If your flight out is the same night, ask for a direct drop at [Delhi Airport](/delhi-airport-to-agra-taxi) on the way back instead of the hotel." },
        ],
      },
      {
        h2: "New Gurugram and Dwarka Expressway pickups",
        blocks: [
          { t: "p", text: "Residents of New Gurugram sectors along the Dwarka Expressway are closer to the airport side of the city. Depending on traffic, the driver may take the Dwarka Expressway towards Delhi and then cross south Delhi to Noida, or head south via the Southern Peripheral Road towards Sohna and the KMP. Your quote covers the planned route." },
        ],
      },
    ],
    faqs: [],
  },

  "ghaziabad-to-agra-taxi": {
    sections: [
      {
        h2: "Ghaziabad to Agra for business",
        blocks: [
          { t: "p", text: "Ghaziabad's industrial areas, such as Sahibabad, Meerut Road and Loni, have strong trade links with Agra's leather and footwear units and Firozabad's glass industry. For one or two travellers, a [sedan](/delhi-to-agra-sedan-taxi) on a round trip lets you visit several factories in a day while the car waits. GST invoices are available, and the same driver can be booked for repeat visits." },
        ],
      },
      {
        h2: "Return trips to Ghaziabad",
        blocks: [
          { t: "p", text: "On the way back, the driver chooses between Noida and the Eastern Peripheral based on your locality and the time. Trans-Hindon residents usually return via Noida; north Ghaziabad residents via the EPE. Leaving Agra by 4:30 PM avoids most of the evening traffic around Noida and NH-9." },
        ],
      },
      {
        h2: "Why book from Ghaziabad with us",
        blocks: [
          { t: "ul", items: [
            "Pickups from every Ghaziabad township and Ghaziabad Junction station.",
            "Route chosen to skip both Delhi and Noida peak traffic.",
            "Family vehicles and Tempo Travellers available.",
            "Written quote with tolls, parking and allowance shown.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Can I book a Ghaziabad to Firozabad taxi?", answer: "Yes. Firozabad is about 45 km beyond Agra; share the full address for a quote." },
    ],
  },

  "faridabad-to-agra-taxi": {
    sections: [
      {
        h2: "Faridabad families: weekend plans",
        blocks: [
          { t: "p", text: "For Faridabad residents, Agra is close enough for a relaxed weekend. A favourite plan is to leave on Saturday morning, visit Mathura's temples on the way, spend the afternoon at Agra Fort and Mehtab Bagh, see the Taj at sunrise on Sunday, and drive back after lunch. A [round trip](/delhi-to-agra-round-trip-taxi) keeps the same car and driver throughout, so luggage can stay in the boot." },
        ],
      },
      {
        h2: "Faridabad to Agra Cantt station",
        blocks: [
          { t: "p", text: "Some travellers use Agra Cantt for long-distance trains to Madhya Pradesh, Maharashtra and the south. A one way drop from Faridabad to Agra Cantt is quick via NH-19. Keep a buffer of at least 90 minutes for traffic near Mathura and the station approach." },
        ],
      },
      {
        h2: "School and college groups from Faridabad",
        blocks: [
          { t: "p", text: "Faridabad's schools and colleges run regular educational trips to Agra and Fatehpur Sikri. Because NH-19 starts right at the city, a group can be on the highway within minutes of boarding. Book a 20 or 26 seater Tempo Traveller, share the student and staff count, and keep the pickup at the school's main gate for quick, safe boarding." },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-distance": {
    sections: [
      {
        h2: "How far is Agra from Delhi for a day trip?",
        blocks: [
          { t: "p", text: `A full same-day return covers around ${SAME_DAY_KM} km including local driving in Agra. That is roughly seven and a half to eight hours of driving across the day, which is why a 6 AM start is important. If that feels like too much driving for one day, split it: drive down in the afternoon, stay the night and see the Taj at sunrise.` },
        ],
      },
      {
        h2: "Driving yourself vs being driven",
        blocks: [
          { t: "p", text: `The distance is easy for an experienced driver, but long straight expressway stretches can be tiring, especially on the way back after a full day of walking. A taxi lets everyone rest. A sedan costs about ${est(ONE_WAY_KM, RATE.sedan)} one way at ₹${RATE.sedan}/km; see [one way taxi](/delhi-to-agra-one-way-taxi) and [same day return](/delhi-to-agra-same-day-return-taxi) options.` },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-route-map": {
    sections: [
      {
        h2: "Using the route with a taxi",
        blocks: [
          { t: "p", text: "If you are travelling by taxi, the driver chooses the route based on your pickup point and the traffic that day. You can still use the map above to follow the trip and share your live location. Tell the driver if you want a particular stop, such as Mathura, a specific food court, or Akbar's Tomb at Sikandra, so it can be planned into the route rather than added as a detour." },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-toll-charges": {
    sections: [
      {
        h2: "Toll for Tempo Travellers and buses",
        blocks: [
          { t: "p", text: "Group vehicles are charged in higher classes than cars at every plaza. A 12 to 16 seat Tempo Traveller is usually billed as a light commercial vehicle or minibus, and full-size buses higher still. Our group quotes include the class-correct toll or list it as payable at actuals, so organisers can budget accurately. See [Delhi to Agra Tempo Traveller](/delhi-to-agra-tempo-traveller)." },
        ],
      },
      {
        h2: "Why tolls change",
        blocks: [
          { t: "p", text: "Expressway and national highway tolls are revised periodically by the operating authorities, often at the start of a financial year. That is why we show the published car rates as a guide and confirm the exact amount in each quote." },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-one-day-trip-guide": {
    sections: [
      {
        h2: "One day trip from other NCR cities",
        blocks: [
          { t: "p", text: "The same itinerary works from [Noida](/noida-to-agra-taxi), [Ghaziabad](/ghaziabad-to-agra-taxi), [Gurgaon](/gurgaon-to-agra-taxi) and [Faridabad](/faridabad-to-agra-taxi); adjust only the departure time. Noida riders can leave about 30 minutes later, Gurugram riders about 30 minutes earlier. Faridabad riders on NH-19 can add Akbar's Tomb at Sikandra on the way into Agra with almost no detour." },
        ],
      },
    ],
    faqs: [],
  },

  "best-time-to-visit-taj-mahal-from-delhi": {
    sections: [
      {
        h2: "Should you stay overnight?",
        blocks: [
          { t: "p", text: "If the sunrise is what you want, staying a night in Agra is the most comfortable way to get it. Drive down in the afternoon, see Agra Fort and Mehtab Bagh, sleep in Taj Ganj or on Fatehabad Road, and walk in at opening time. You avoid a 3 AM start, see the Taj in its best light, and still reach Delhi by early afternoon. A two-day [round trip](/delhi-to-agra-round-trip-taxi) covers this neatly." },
        ],
      },
      {
        h2: "Weather-proofing your visit",
        blocks: [
          { t: "p", text: "Check the forecast for Agra, not Delhi, the night before. Fog in Agra can persist even when Delhi is clear. If heavy fog is forecast, push the Taj visit to late morning and use the early hours for the drive. In summer, if a heatwave is forecast, enter at opening time and plan indoor sights such as Agra Fort's shaded halls for later." },
        ],
      },
    ],
    faqs: [],
  },

  "delhi-to-agra-travel-guide": {
    sections: [
      {
        h2: "Agra with children",
        blocks: [
          { t: "p", text: "Children under 15 enter the Taj Mahal and Agra Fort free. Keep the day short, with two main sights and a long lunch. The open lawns at Mehtab Bagh are a good place to let children run around. Carry snacks for the car, as food is not allowed inside the Taj, and plan a washroom stop before entering." },
        ],
      },
    ],
    faqs: [],
  },
}
