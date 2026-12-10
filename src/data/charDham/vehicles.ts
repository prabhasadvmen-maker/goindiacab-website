// Vehicle pages: which vehicle suits which group on the Char Dham roads, with trip estimates per vehicle.
import type { Block, CharDhamPage } from "./types"
import { KM, type KmKey, fareRange, RATE, TEMPO_DRIVER_ALLOWANCE, REGISTRATION_NOTE, PILLAR } from "./shared"
import { T } from "@/src/lib/fareZones"

const SEDAN_IMG = "/hero_white_sedan.webp"
const UK = "/outstation-images/Uttarakhand-Taxi-Services.jpg.webp"
const DEHRADUN = "/popular-outstation/dehradun.jpg.webp"
const HARIDWAR = "/popular-outstation/Haridhar.webp"

const TRIPS: { key: KmKey; label: string; days: string }[] = [
  { key: "delhiCircuit", label: "[Char Dham from Delhi](/delhi-to-char-dham-yatra-taxi)", days: "10–12" },
  { key: "haridwarCircuit", label: "[Char Dham from Haridwar](/haridwar-to-char-dham-yatra-taxi)", days: "8–10" },
  { key: "delhiDoDham", label: "Do Dham (Kedarnath + Badrinath) from Delhi", days: "6–7" },
  { key: "delhiKedarnath", label: "[Kedarnath from Delhi](/delhi-to-kedarnath-taxi)", days: "4–5" },
  { key: "delhiBadrinath", label: "[Badrinath from Delhi](/delhi-to-badrinath-taxi)", days: "4–5" },
]

/** Estimates for one vehicle across the common trips. */
function vehicleTable(rate: number, caption: string): Block {
  return {
    t: "table",
    head: ["Trip", "Days", "Approx. km", `Estimate at ₹${T.rate(rate)}/km`],
    rows: TRIPS.map((t) => {
      const [lo, hi] = KM[t.key]
      return [t.label, t.days, `${lo.toLocaleString("en-IN")}–${hi.toLocaleString("en-IN")}`, fareRange(lo, hi, rate)]
    }),
    caption,
  }
}

const CAR_CAPTION = "Estimate = approximate km × rate, rounded to ₹100. Driver allowance, tolls, parking, Uttarakhand state tax and GST are extra and shown in the written quote."

export const sedanPage: CharDhamPage = {
  slug: "char-dham-yatra-sedan-taxi",
  group: "vehicle",
  keyword: "Char Dham Yatra Sedan Taxi",
  secondary: ["Dzire Taxi for Char Dham", "Char Dham Yatra by Sedan Car", "Cheapest Char Dham Taxi", "Etios Taxi for Char Dham"],
  label: "Char Dham Sedan Taxi",
  metaTitle: "Char Dham Yatra Sedan Taxi | Dzire or Etios at ₹{{r:11}}/km",
  metaDescription:
    "Char Dham Yatra sedan taxi (Dzire or Etios) for up to 4 passengers at ₹{{r:11}}/km. Estimates for the full circuit, Do Dham and single Dham trips.",
  h1: "Char Dham Yatra Sedan Taxi",
  intro: [
    "A sedan is the most economical way to do the Char Dham Yatra by private car. A **Dzire or Etios from Go India Cab** carries up to four passengers with their bags, at **₹{{r:11}} per km**, with the same driver for the whole trip.",
  ],
  image: { src: SEDAN_IMG, alt: "White sedan taxi of the kind used for Char Dham Yatra trips" },
  facts: [
    ["Models", "Dzire / Etios"],
    ["Passengers", "Up to 4"],
    ["Rate", "₹{{r:11}}/km"],
    ["Delhi circuit", fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.sedan)],
  ],
  pickup: "Delhi",
  trip: "Char Dham (all four Dhams)",
  sections: [
    {
      h2: "Quick Answer: Is a Sedan Good for the Char Dham Yatra?",
      blocks: [
        {
          t: "p",
          text: `Yes, for a group of **up to four with moderate luggage**. The Char Dham roads are paved highways and hill roads that sedans use every day in season. At ₹{{r:11}}/km a full Delhi–Char Dham–Delhi circuit costs roughly **${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.sedan)}** in km charges, the lowest of any vehicle. Choose a bigger car if you are five or more, carry heavy luggage, or have elders who need more legroom for ten days.`,
        },
      ],
    },
    {
      h2: "Who Should Choose a Sedan",
      blocks: [
        {
          t: "ul",
          items: [
            "**Couples and small families** of two to four.",
            "**Friends travelling light**, with backpacks or soft bags.",
            "**Budget-focused pilgrims** who want a private car rather than a shared jeep or bus.",
            "**Single-Dham trips** such as [Delhi to Kedarnath](/delhi-to-kedarnath-taxi) or [Delhi to Badrinath](/delhi-to-badrinath-taxi), where the trip is short and luggage light.",
          ],
        },
        {
          t: "p",
          text: "Less suitable for: five or more passengers, large suitcases for every person, or elders with knee or back problems who will sit for 7–9 hours a day. For them, the [Innova Crysta](/char-dham-yatra-innova-crysta-taxi) is worth the extra ₹{{r:5}} per km.",
        },
      ],
    },
    {
      h2: "Sedan Fare for Common Char Dham Trips",
      blocks: [vehicleTable(RATE.sedan, CAR_CAPTION)],
    },
    {
      h2: "Luggage and Comfort in a Sedan",
      blocks: [
        {
          t: "p",
          text: "A sedan boot takes about two medium suitcases plus a few soft bags. For a 10-day yatra, pack one medium bag per two people, and keep a small daypack each for the Yamunotri and Kedarnath treks; the main bags stay in the car while you walk.",
        },
        {
          t: "ul",
          items: [
            "Sit the person most prone to motion sickness in front.",
            "In the hills you rarely need the AC; on long climbs the driver may switch it off to keep the engine cool.",
            "Ask for a break every two hours or so: there are dhabas and tea stalls along every stretch.",
          ],
        },
      ],
    },
    {
      h2: "A Sedan at Each Road Head",
      blocks: [
        {
          t: "ul",
          items: [
            "**Janki Chatti (Yamunotri):** the parking is small and fills by mid-morning; a sedan is the easiest vehicle to fit in.",
            "**Gangotri:** the car parks in town and you walk a few minutes to the temple.",
            "**Sonprayag (Kedarnath):** the car stays in the Sonprayag parking or at your Guptkashi hotel during the two trek days.",
            "**Badrinath:** the car drives into the town and on to Mana village.",
          ],
        },
        {
          t: "p",
          text: "Between Kedarnath and Badrinath the driver chooses between the Chopta road and the Rudraprayag highway; both are fine for a sedan in good weather. After heavy rain, broken stretches are slower in a low car, which is one more reason to keep a spare half-day in the monsoon.",
        },
      ],
    },
    {
      h2: "Sedan Cost per Person",
      blocks: [
        {
          t: "p",
          text: `For four people on the Delhi circuit, the km charge works out to roughly **₹{{k:4950}}–₹{{k:5775}} per person** (${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.sedan)} ÷ 4), before the driver allowance and other extras. Three people sharing pay about a third more each; at that point an Ertiga for a group of five or six can be similar per head.`,
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "How many people can travel in a sedan for the Char Dham Yatra?",
      answer: "Up to four passengers plus the driver. Four adults fit comfortably with soft bags; with large suitcases, three is more comfortable.",
    },
    {
      question: "What is the sedan fare for Char Dham from Delhi?",
      answer: "About ₹{{k:19800}}–₹{{k:23100}} in km charges for the 1,800–2,100 km circuit at ₹{{r:11}}/km. Driver allowance, tolls, parking, Uttarakhand state tax and GST are extra.",
    },
    {
      question: "Can a sedan handle the Char Dham hill roads?",
      answer: "Yes. The routes to Janki Chatti, Gangotri, Sonprayag and Badrinath are paved and used by sedans throughout the season. In heavy rain, any vehicle may have to wait for landslides to be cleared.",
    },
    {
      question: "Which sedan models do you provide?",
      answer: "Usually a Maruti Dzire or Toyota Etios, depending on availability for your dates. The model is confirmed in the quote.",
    },
    {
      question: "Is a sedan enough for a Do Dham trip to Kedarnath and Badrinath?",
      answer: "Yes. A Do Dham trip from Delhi is about 1,200–1,300 km over 6–7 days; in a sedan at ₹{{r:11}}/km the km charge is roughly ₹{{k:13200@kedarnath+badrinath}}–₹{{k:14300@kedarnath+badrinath}}, plus extras.",
    },
  ],
  related: ["char-dham-yatra-ertiga-taxi", "char-dham-yatra-innova-crysta-taxi", "char-dham-yatra-taxi-fare", "delhi-to-char-dham-yatra-taxi"],
  conclusion: `A Dzire or Etios sedan is the cheapest private car for the Char Dham Yatra, at ₹{{r:11}}/km for up to four passengers. Pack light, use the boot for main bags and carry daypacks on the treks. For larger families, compare the Ertiga and Innova Crysta, or go back to the [${PILLAR.label}](${PILLAR.href}) page to plan the whole trip.`,
}

export const ertigaPage: CharDhamPage = {
  slug: "char-dham-yatra-ertiga-taxi",
  group: "vehicle",
  keyword: "Char Dham Yatra Ertiga Taxi",
  secondary: ["Ertiga Taxi for Char Dham", "Carens Taxi for Char Dham", "6 Seater Taxi for Char Dham", "Char Dham SUV Taxi"],
  label: "Char Dham Ertiga Taxi",
  metaTitle: "Char Dham Yatra Ertiga Taxi | 6 Seater at ₹{{r:14}}/km",
  metaDescription:
    "Char Dham Yatra Ertiga or Carens taxi for families of 5–6 at ₹{{r:14}}/km. Fare estimates for the circuit, luggage tips and when to choose a Crysta instead.",
  h1: "Char Dham Yatra Ertiga Taxi",
  intro: [
    "The **Maruti Ertiga** (or Kia Carens) is the budget six-seater for families who do not fit in a sedan. Go India Cab provides Ertiga taxis for the Char Dham Yatra at **₹{{r:14}} per km**, with the same driver from pickup to drop.",
  ],
  image: { src: DEHRADUN, alt: "Go India Cab vehicles for Char Dham Yatra pickups from Dehradun and Rishikesh" },
  facts: [
    ["Models", "Ertiga / Carens"],
    ["Passengers", "Up to 6"],
    ["Rate", "₹{{r:14}}/km"],
    ["Delhi circuit", fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.ertiga)],
  ],
  pickup: "Delhi",
  trip: "Char Dham (all four Dhams)",
  sections: [
    {
      h2: "Quick Answer: Ertiga for the Char Dham Yatra",
      blocks: [
        {
          t: "p",
          text: `An Ertiga seats **six passengers** in three rows and costs **₹{{r:14}}/km**, so a Delhi–Char Dham–Delhi circuit is roughly **${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.ertiga)}** in km charges. It is the lowest-cost way to keep a family of five or six in one car. The trade-off is luggage space when all three rows are in use, and less legroom than an Innova Crysta.`,
        },
      ],
    },
    {
      h2: "Ertiga or Carens: What to Expect",
      blocks: [
        {
          t: "ul",
          items: [
            "**Seating:** 2 in the middle row and 2 in the third row are comfortable for adults; the third seat in the middle row suits a child or a slim adult.",
            "**Luggage:** with all rows up, the boot takes only soft bags. A roof carrier (ask when booking) takes suitcases; cover them for rain.",
            "**Ride:** fine on the paved Char Dham highways; on broken patches it is firmer than a Crysta.",
            "**Fuel-efficient**, which is why the rate is lower than a Crysta's.",
          ],
        },
      ],
    },
    {
      h2: "Ertiga Fare for Common Char Dham Trips",
      blocks: [vehicleTable(RATE.ertiga, CAR_CAPTION)],
    },
    {
      h2: "Ertiga vs Sedan vs Innova Crysta",
      blocks: [
        {
          t: "table",
          head: ["", "Sedan", "Ertiga / Carens", "Innova Crysta"],
          rows: [
            ["Passengers", "4", "6", "6–7"],
            ["Rate", "₹{{r:11}}/km", "₹{{r:14}}/km", "₹{{r:16}}/km"],
            ["Luggage (full car)", "2 medium bags + soft bags", "Soft bags; roof carrier for more", "More room behind the third row"],
            ["Best for", "Couples, small families", "Families of 5–6 on a budget", "Elders, long days, more comfort"],
          ],
        },
        {
          t: "p",
          text: "For five or six adults with elders, the extra ₹{{r:2}} per km for an [Innova Crysta](/char-dham-yatra-innova-crysta-taxi) is usually worth it over ten days. For four or fewer, a [sedan](/char-dham-yatra-sedan-taxi) is cheaper.",
        },
      ],
    },
    {
      h2: "Packing for Six in an Ertiga",
      blocks: [
        {
          t: "ul",
          items: [
            "Pack **one soft bag per two people** instead of a suitcase each; soft bags squeeze behind the third row.",
            "Keep a **small daypack per person** for the Yamunotri and Kedarnath treks; the main bags stay in the car.",
            "If you need a roof carrier, ask for it when you book and carry a plastic sheet or bag covers: afternoon rain is common in the hills.",
            "Keep medicines, water, snacks and warm layers in the cabin, not on the roof.",
            "Seat anyone prone to motion sickness in the middle row or in front; the third row feels the bends most.",
          ],
        },
      ],
    },
    {
      h2: "Ertiga Cost per Person",
      blocks: [
        {
          t: "p",
          text: `Six people sharing an Ertiga on the Delhi circuit pay roughly **₹{{k:4200}}–₹{{k:4900}} each** in km charges (${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.ertiga)} ÷ 6), less per head than four people in a sedan. Driver allowance, tolls, parking, state tax and GST are added in the quote.`,
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "How many people can sit in an Ertiga for the Char Dham Yatra?",
      answer: "Six passengers plus the driver. For six adults on a 10-day trip, keep luggage to soft bags or ask for a roof carrier.",
    },
    {
      question: "What is the Ertiga fare for Char Dham from Delhi?",
      answer: "About ₹{{k:25200}}–₹{{k:29400}} in km charges for the 1,800–2,100 km circuit at ₹{{r:14}}/km, plus driver allowance, tolls, parking, Uttarakhand state tax and GST.",
    },
    {
      question: "Is the Kia Carens the same price as the Ertiga?",
      answer: "Yes, we quote the Carens in the same ₹{{r:14}}/km class. The model you get depends on availability for your dates and is named in the quote.",
    },
    {
      question: "Ertiga or Innova Crysta for elders?",
      answer: "An Innova Crysta has more legroom, a softer ride and more luggage space, which matters on 7–9 hour hill days. An Ertiga is fine for younger families on a budget.",
    },
    {
      question: "Can we book an Ertiga from Haridwar or Rishikesh for Char Dham?",
      answer: "Yes. The same ₹{{r:14}}/km rate applies; starting in Haridwar the circuit is about 1,350–1,600 km, roughly ₹{{k:18900}}–₹{{k:22400}} in km charges.",
    },
  ],
  related: ["char-dham-yatra-innova-crysta-taxi", "char-dham-yatra-sedan-taxi", "char-dham-yatra-tempo-traveller", "haridwar-to-char-dham-yatra-taxi"],
  conclusion: `An Ertiga or Carens taxi carries six passengers on the Char Dham Yatra at ₹{{r:14}}/km, the cheapest way to keep a family of five or six together. Plan soft luggage or a roof carrier, and compare with the Innova Crysta if you have elders. Start planning on the [${PILLAR.label}](${PILLAR.href}) page.`,
}

export const crystaPage: CharDhamPage = {
  slug: "char-dham-yatra-innova-crysta-taxi",
  group: "vehicle",
  keyword: "Char Dham Yatra Innova Crysta Taxi",
  secondary: ["Innova Crysta for Char Dham", "Char Dham Yatra by Innova", "Innova Taxi for Kedarnath Badrinath", "7 Seater Taxi for Char Dham"],
  label: "Char Dham Innova Crysta Taxi",
  metaTitle: "Char Dham Yatra Innova Crysta Taxi | 7 Seater at ₹{{r:16}}/km",
  metaDescription:
    "Innova Crysta taxi for the Char Dham Yatra at ₹{{r:16}}/km: room for 6–7 passengers and luggage, ideal for elders on long hill days. Estimates by trip.",
  h1: "Char Dham Yatra Innova Crysta Taxi",
  intro: [
    "The **Toyota Innova Crysta** is the car most families pick for the Char Dham Yatra, and for good reason: room for six or seven, space for luggage, and a comfortable ride on long hill days. Go India Cab provides Crystas with a driver at **₹{{r:16}} per km**.",
  ],
  image: { src: HARIDWAR, alt: "White Innova and Tempo Traveller from Go India Cab with Har Ki Pauri, Haridwar, the gateway to Char Dham" },
  facts: [
    ["Model", "Toyota Innova Crysta"],
    ["Passengers", "6–7"],
    ["Rate", "₹{{r:16}}/km"],
    ["Delhi circuit", fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.crysta)],
  ],
  pickup: "Delhi",
  trip: "Char Dham (all four Dhams)",
  sections: [
    {
      h2: "Quick Answer: Why an Innova Crysta for Char Dham",
      blocks: [
        {
          t: "p",
          text: `An Innova Crysta carries **6–7 passengers** with more legroom, ground clearance and luggage space than an Ertiga, which makes 7–9 hour mountain days easier, especially for elders. At ₹{{r:16}}/km the Delhi circuit costs roughly **${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.crysta)}** in km charges. It is the vehicle we suggest for families of five to seven doing all [four Dhams](/char-dham-yatra-taxi-service).`,
        },
      ],
    },
    {
      h2: "What Makes the Crysta Suit the Hills",
      blocks: [
        {
          t: "ul",
          items: [
            "**Comfort on long days:** supportive seats and more legroom in the middle row; elders can stretch out on the way back from a trek.",
            "**Ground clearance:** handles broken patches and water crossings after rain better than a sedan or Ertiga.",
            "**Luggage:** space behind the third row for soft bags, plus a roof carrier for suitcases if needed.",
            "**Power on climbs:** it pulls steadily, even fully loaded, on the steep stretches to Gangotri, Sonprayag and Badrinath.",
          ],
        },
      ],
    },
    {
      h2: "Innova Crysta Fare for Common Char Dham Trips",
      blocks: [vehicleTable(RATE.crysta, CAR_CAPTION)],
    },
    {
      h2: "Travelling with Elders in a Crysta",
      blocks: [
        {
          t: "p",
          text: "Families with grandparents often choose the Crysta because the trek days are hard and the car becomes the place to rest. Give elders the middle-row seats, keep a small bag with medicines, a shawl and water within reach, and plan shorter driving days where possible. The [15-day Char Dham itinerary](/char-dham-yatra-itinerary-15-days) is built for exactly this kind of trip.",
        },
        {
          t: "p",
          text: "For Yamunotri and Kedarnath, elders usually go up by palki or pony, or by helicopter for Kedarnath. The car waits at Janki Chatti or Sonprayag, so they come back down to a comfortable seat.",
        },
      ],
    },
    {
      h2: "Innova Crysta for Do Dham and Single-Dham Trips",
      blocks: [
        {
          t: "p",
          text: "Not every family does all four Dhams. The Crysta is just as popular for shorter yatras, where its comfort matters on the long first and last days from Delhi:",
        },
        {
          t: "ul",
          items: [
            "**Do Dham (Kedarnath + Badrinath) from Delhi:** about 1,200–1,300 km, roughly ₹{{k:19200@kedarnath+badrinath}}–₹{{k:20800@kedarnath+badrinath}} in km charges.",
            "**[Kedarnath](/delhi-to-kedarnath-taxi) from Delhi:** about 900–1,000 km, roughly ₹{{k:14400@kedarnath}}–₹{{k:16000@kedarnath}}.",
            "**[Badrinath](/delhi-to-badrinath-taxi) from Delhi:** about 1,050–1,100 km, roughly ₹{{k:16800@badrinath}}–₹{{k:17600@badrinath}}.",
          ],
        },
        {
          t: "p",
          text: "Driver allowance, tolls, parking, Uttarakhand state tax and GST are added in the quote for every trip.",
        },
      ],
    },
    {
      h2: "Crysta Cost per Person",
      blocks: [
        {
          t: "p",
          text: `Six people on the Delhi circuit pay roughly **₹{{k:4800}}–₹{{k:5600}} each** in km charges (${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.crysta)} ÷ 6), only a little more per head than an Ertiga for noticeably more comfort. With seven people it is about ₹{{k:4100}}–₹{{k:4800}} each, before the driver allowance and other extras.`,
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "Which vehicle is best for the Char Dham Yatra?",
      answer: "For a family of five to seven, the Innova Crysta is the best balance of comfort, luggage space and cost. A sedan suits up to four on a budget; groups of nine or more do better in a Tempo Traveller.",
    },
    {
      question: "What is the Innova Crysta fare for Char Dham from Delhi?",
      answer: "About ₹{{k:28800}}–₹{{k:33600}} in km charges for the 1,800–2,100 km circuit at ₹{{r:16}}/km, plus driver allowance, tolls, parking, Uttarakhand state tax and GST.",
    },
    {
      question: "How many passengers fit in an Innova Crysta?",
      answer: "Six adults comfortably with luggage, or seven with lighter bags. The driver is in addition to these.",
    },
    {
      question: "Is the Crysta worth it over an Ertiga?",
      answer: "On a 10-day trip with long hill days, most families find the extra ₹{{r:2}} per km worth it for the legroom, ride comfort and luggage space, especially with elders.",
    },
    {
      question: "Can the Innova Crysta drop us at the Kedarnath helipad?",
      answer: "Yes. Share your IRCTC HeliYatra booking; the car drops you at the Phata, Sersi or Guptkashi helipad on time and waits for your return flight.",
    },
  ],
  related: ["char-dham-yatra-ertiga-taxi", "char-dham-yatra-tempo-traveller", "char-dham-yatra-itinerary-15-days", "kedarnath-yatra-taxi-service"],
  conclusion: `The Innova Crysta is the most comfortable car for the Char Dham Yatra, carrying 6–7 passengers with luggage at ₹{{r:16}}/km. It is the right choice for families with elders and for long hill days. Plan your route on the [${PILLAR.label}](${PILLAR.href}) page and ask us for a Crysta quote.`,
}

export const tempoPage: CharDhamPage = {
  slug: "char-dham-yatra-tempo-traveller",
  group: "vehicle",
  keyword: "Char Dham Yatra Tempo Traveller",
  secondary: ["Tempo Traveller for Char Dham", "12 Seater Tempo Traveller Char Dham", "Char Dham Group Tour Vehicle", "Tempo Traveller Hire for Char Dham Yatra"],
  label: "Char Dham Tempo Traveller",
  metaTitle: "Char Dham Yatra Tempo Traveller | 9 to 20 Seats, ₹{{r:24}}–{{r:30}}/km",
  metaDescription:
    "Tempo Traveller for the Char Dham Yatra: 9, 12, 16 or 20 seats at ₹{{r:24}}–₹{{r:30}}/km plus ₹500/day driver allowance. Group fares and per-person costs.",
  h1: "Char Dham Yatra Tempo Traveller",
  intro: [
    "For extended families, satsang groups and friends travelling together, a **Tempo Traveller** keeps everyone in one vehicle for the whole yatra, at the lowest cost per person. Go India Cab provides 9 to 20 seater Tempo Travellers with a driver for the Char Dham circuit.",
  ],
  image: { src: UK, alt: "Force Tempo Traveller and sedan from Go India Cab with Uttarakhand pilgrimage sites" },
  facts: [
    ["Sizes", "9, 12, 16, 20 seats"],
    ["Rates", "₹{{r:24}}–₹{{r:30}}/km"],
    ["Driver allowance", TEMPO_DRIVER_ALLOWANCE],
    ["12 seater, Delhi circuit", fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.tempo12)],
  ],
  pickup: "Delhi",
  trip: "Char Dham (all four Dhams)",
  sections: [
    {
      h2: "Quick Answer: Tempo Traveller for Char Dham",
      blocks: [
        {
          t: "p",
          text: `A Tempo Traveller for the Char Dham Yatra costs **₹{{r:24}}/km (9 seater), ₹{{r:26}}/km (12), ₹{{r:28}}/km (16) or ₹{{r:30}}/km (20)**, plus a driver allowance of **${TEMPO_DRIVER_ALLOWANCE}**. For a 12 seater on the Delhi circuit of about 1,800–2,100 km, the km charge is roughly **${fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.tempo12)}**. Shared by twelve people, that is far less per head than two or three cars.`,
        },
      ],
    },
    {
      h2: "Tempo Traveller Fares by Size",
      blocks: [
        {
          t: "table",
          head: ["Size", "Rate", "Delhi circuit (1,800–2,100 km)", "Haridwar circuit (1,350–1,600 km)"],
          rows: [
            ["9 seater", `₹${T.rate(RATE.tempo9)}/km`, fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.tempo9), fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], RATE.tempo9)],
            ["12 seater", `₹${T.rate(RATE.tempo12)}/km`, fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.tempo12), fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], RATE.tempo12)],
            ["16 seater", `₹${T.rate(RATE.tempo16)}/km`, fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.tempo16), fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], RATE.tempo16)],
            ["20 seater", `₹${T.rate(RATE.tempo20)}/km`, fareRange(KM.delhiCircuit[0], KM.delhiCircuit[1], RATE.tempo20), fareRange(KM.haridwarCircuit[0], KM.haridwarCircuit[1], RATE.tempo20)],
          ],
          caption: `Standard variant rates from our Tempo Traveller pages. Estimate = km × rate, rounded to ₹100. Driver allowance (${TEMPO_DRIVER_ALLOWANCE}), tolls, parking, Uttarakhand state tax and GST are extra.`,
        },
        {
          t: "p",
          text: "22 and 26 seat vehicles are available on quote. Luxury 2×1 seating layouts cost more; see our [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi) page for the standard and luxury variants.",
        },
      ],
    },
    {
      h2: "Cost per Person: an Example",
      blocks: [
        {
          t: "p",
          text: "Twelve pilgrims on an 11-day Delhi–Char Dham–Delhi trip in a 12 seater: km charge ₹{{k:46800}}–₹{{k:54600}}, plus driver allowance of about ₹5,500 (11 days × ₹500). That is roughly **₹{{pp:46800:5500:12}}–₹{{pp:54600:5500:12}} per person**, before tolls, parking, state tax and GST. The same group in two Innova Crystas would pay about ₹{{k:57600}}–₹{{k:67200}} in km charges alone.",
        },
      ],
    },
    {
      h2: "Planning a Group Yatra in a Tempo Traveller",
      blocks: [
        {
          t: "ul",
          items: [
            "**One group ID:** register everyone for the yatra under one group, and send us the list. The vehicle's trip card on the Uttarakhand Green Card portal is made with that group ID and passenger list.",
            "**Fixed departure times:** a group moves at the pace of its slowest member. Agree a wake-up time each evening; mountain stretches should be covered in daylight.",
            "**Trek days:** the vehicle waits at Janki Chatti and Sonprayag; plan a meeting time and point for coming back, since phones may not work on the trail.",
            "**Route choice:** larger vehicles generally take the Rudraprayag highway rather than the narrower Chopta road between Kedarnath and Badrinath.",
            "**Luggage:** the rear space and roof carrier take one bag per person; keep trek daypacks separate.",
          ],
        },
        {
          t: "p",
          text: "Plan day-wise stops with the [12-day itinerary](/char-dham-yatra-itinerary-12-days), which leaves room for a slower group pace.",
        },
      ],
    },
    {
      h2: "Pickups for a Group",
      blocks: [
        {
          t: "p",
          text: "Groups rarely live at one address. The Tempo Traveller can collect members from a few pickup points in Delhi NCR in an agreed order, or meet a group arriving by train at Haridwar or by flight at Jolly Grant. List all pickup points when you ask for a quote so the extra km are included, and agree a departure time that gets the vehicle out of the city before the morning traffic.",
        },
        {
          t: "p",
          text: "Starting the group yatra in Uttarakhand instead? See [Haridwar to Char Dham taxi](/haridwar-to-char-dham-yatra-taxi) and [Rishikesh to Char Dham taxi](/rishikesh-to-char-dham-yatra-taxi).",
        },
      ],
    },
    {
      h2: "Book a Tempo Traveller for Char Dham",
      blocks: [
        {
          t: "p",
          text: "Send the number of passengers, pickup city, dates and whether you want standard or luxury seating. The quote shows the per-km rate, estimated km, the driver allowance for the number of days, and tolls, parking and state tax separately.",
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "What is the Tempo Traveller fare for the Char Dham Yatra?",
      answer: "Standard rates are ₹{{r:24}}/km (9 seater), ₹{{r:26}}/km (12), ₹{{r:28}}/km (16) and ₹{{r:30}}/km (20), plus ₹500 per day driver allowance. A 12 seater on the 1,800–2,100 km Delhi circuit comes to about ₹{{k:46800}}–₹{{k:54600}} in km charges.",
    },
    {
      question: "Which Tempo Traveller size should we book?",
      answer: "Book a size with two or three seats spare for bags and comfort: a 12 seater for 9–10 people, a 16 seater for 12–14, and a 20 seater for 16–18.",
    },
    {
      question: "Can a Tempo Traveller go to Kedarnath and Badrinath?",
      answer: "It goes to Badrinath town and to Sonprayag for Kedarnath, like any other taxi. From Sonprayag a shuttle goes to Gaurikund, then the 16 km trek or a helicopter from a helipad.",
    },
    {
      question: "Is a Tempo Traveller cheaper than cars for a group?",
      answer: "Yes. For twelve people, one 12 seater costs about ₹{{pp:46800:5500:12}}–₹{{pp:54600:5500:12}} per person on the Delhi circuit including the driver allowance, less than splitting two or three cars.",
    },
  ],
  related: ["char-dham-yatra-innova-crysta-taxi", "char-dham-yatra-itinerary-12-days", "char-dham-yatra-taxi-fare", "haridwar-to-char-dham-yatra-taxi"],
  conclusion: `A Tempo Traveller keeps a group of 9 to 20 together on the Char Dham Yatra at ₹{{r:24}}–₹{{r:30}} per km plus ${TEMPO_DRIVER_ALLOWANCE} driver allowance, the lowest cost per person. Register everyone under one group ID, book a size with spare seats, and see the [${PILLAR.label}](${PILLAR.href}) page to plan the route.`,
}

export const vehiclePages: CharDhamPage[] = [sedanPage, ertigaPage, crystaPage, tempoPage]
