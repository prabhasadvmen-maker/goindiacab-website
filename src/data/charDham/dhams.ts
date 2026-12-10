// Individual Dham pages: the yatra at each Dham, its base towns and what the taxi does there.
import type { CharDhamPage } from "./types"
import { rateCard, REGISTRATION_NOTE, KEDARNATH_NOTE } from "./shared"

const UK = "/outstation-images/Uttarakhand-Taxi-Services.jpg.webp"
const ROAD = "/offer_scenic_road.webp"
const DEHRADUN = "/popular-outstation/dehradun.jpg.webp"

export const yamunotriDham: CharDhamPage = {
  slug: "yamunotri-yatra-taxi-service",
  group: "dham",
  keyword: "Yamunotri Yatra Taxi Service",
  secondary: ["Yamunotri Taxi Booking", "Barkot to Janki Chatti Taxi", "Yamunotri Dham Cab", "Taxi for Yamunotri Darshan"],
  label: "Yamunotri Yatra Taxi",
  metaTitle: "Yamunotri Yatra Taxi Service | Barkot & Janki Chatti Cab",
  metaDescription:
    "Yamunotri yatra taxi from Dehradun, Haridwar, Rishikesh or Barkot to Janki Chatti, the road head for the 6 km walk to the temple. Rates from ₹{{r:11}}/km.",
  h1: "Yamunotri Yatra Taxi Service",
  intro: [
    "The Yamunotri yatra is a short drive and a steep walk: the taxi takes you from your base to **Janki Chatti**, and the last 6 km to the temple of Goddess Yamuna are on foot, pony or palki. Go India Cab runs Yamunotri taxis as part of the Char Dham circuit or as a trip on its own.",
  ],
  image: { src: DEHRADUN, alt: "Dehradun and Rishikesh, the usual starting points for a Yamunotri yatra taxi, with Go India Cab vehicles" },
  facts: [
    ["Base town", "Barkot"],
    ["Road head", "Janki Chatti"],
    ["Walk", "≈6 km, 3–4 hours up"],
    ["Temple altitude", "≈3,235 m"],
  ],
  pickup: "Dehradun",
  trip: "Yamunotri only",
  itinerary: ["Barkot", "Hanuman Chatti", "Janki Chatti", "Yamunotri"],
  sections: [
    {
      h2: "Quick Answer: Taxi for the Yamunotri Yatra",
      blocks: [
        {
          t: "p",
          text: "Your taxi drives to **Janki Chatti**, about 45 km (1.5–2 hours) from Barkot, the usual night halt. From Janki Chatti the temple is about **6 km** on a paved but steep path, 3 to 4 hours up on foot, or by pony, palki or pithu from the prepaid counters. The driver waits at Janki Chatti and drives you back to Barkot or on towards Uttarkashi for [Gangotri](/gangotri-yatra-taxi-service). Yamunotri is the first Dham of the [Char Dham Yatra taxi](/char-dham-yatra-taxi-service) circuit.",
        },
      ],
    },
    {
      h2: "Getting to Barkot",
      blocks: [
        {
          t: "table",
          head: ["From", "Route", "Approx. distance"],
          rows: [
            ["Dehradun", "Mussoorie, Kempty Falls, Naugaon", "135–140 km"],
            ["Haridwar", "Dehradun and Mussoorie, or Rishikesh and Chamba", "175–230 km"],
            ["Rishikesh", "Chamba and Dharasu", "about 200 km"],
            ["Delhi", "Expressway to Dehradun, then Mussoorie", "350–390 km"],
          ],
          caption: "Approximate road distances; the driver picks the route on the day.",
        },
        {
          t: "p",
          text: "From Delhi, see the [Delhi to Yamunotri taxi](/delhi-to-yamunotri-taxi) page for a 3–4 day plan. From Dehradun airport or city, the [Dehradun to Char Dham taxi](/dehradun-to-char-dham-yatra-taxi) starts with exactly this drive.",
        },
      ],
    },
    {
      h2: "The Day of Darshan",
      blocks: [
        {
          t: "ol",
          items: [
            "**Leave Barkot early**, by 5–6 am. The Janki Chatti parking and the prepaid counters get busy by mid-morning in May and June.",
            "**Book a pony, palki or pithu at the prepaid counter** if you need one. Rates are fixed by the Uttarkashi district administration; do not deal with touts on the road.",
            "**Walk up** past the small shops and rest points. Keep a rain jacket handy; weather changes quickly in the afternoon.",
            "**At the temple**, cook rice or potatoes tied in cloth in the **Surya Kund** hot spring, as prasad, and pray at the **Divya Shila** before entering for darshan.",
            "**Come down** by mid-afternoon. The driver is waiting at Janki Chatti; you are back in Barkot by evening.",
          ],
        },
      ],
    },
    {
      h2: "Places Around Yamunotri",
      blocks: [
        {
          t: "ul",
          items: [
            "**Kharsali**, across the river from Janki Chatti: the winter home of Goddess Yamuna, with an old Shani Dev temple.",
            "**Hanuman Chatti**, the old road head where the Hanuman Ganga meets the Yamuna, a few km before Janki Chatti.",
            "**Barkot**, the base town, with hotels in every budget and views of the Bandarpunch range on clear days.",
          ],
        },
      ],
    },
    {
      h2: "Yamunotri for Elders and Children",
      blocks: [
        {
          t: "p",
          text: "Yamunotri has the shortest trek of the two trekking Dhams, but it is steep. Elders usually go by palki, children by pithu with a parent walking alongside. Book the palki early in the morning, carry glucose and water, and keep the evening free for rest at Barkot. If someone feels unwell at altitude, come down; the temple is at about 3,235 m.",
        },
        {
          t: "p",
          text: "A larger vehicle helps a family on this day: the Barkot road and the Janki Chatti parking are tight, but an [Innova Crysta](/char-dham-yatra-innova-crysta-taxi) gives elders room to rest on the way back.",
        },
      ],
    },
    {
      h2: "Yamunotri Taxi Rates",
      blocks: [
        rateCard(),
        {
          t: "p",
          text: "Per-km rates apply from your pickup point. A Yamunotri-only trip from Dehradun is about 360–380 km round trip; from Delhi about 850–900 km. All Char Dham estimates are on the [taxi fare](/char-dham-yatra-taxi-fare) page.",
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "Where does the taxi stop for Yamunotri?",
      answer:
        "At Janki Chatti, about 45 km from Barkot. From there the temple is about 6 km on foot, or by pony, palki or pithu.",
    },
    {
      question: "How long is the Yamunotri trek?",
      answer:
        "About 6 km each way from Janki Chatti. Most walkers take 3 to 4 hours up and 2 to 3 hours down; on a pony it is quicker.",
    },
    {
      question: "Can we do Yamunotri in one day from Dehradun?",
      answer:
        "It is very long: about 180 km each way plus the walk. Stay the night before in Barkot and do the darshan the next morning.",
    },
    {
      question: "What is Surya Kund at Yamunotri?",
      answer:
        "A hot spring next to the temple. Pilgrims tie rice or potatoes in cloth and cook them in its water to take home as prasad.",
    },
    {
      question: "Where is Goddess Yamuna worshipped in winter?",
      answer:
        "At Kharsali (Khushimath), the village across the river from Janki Chatti, while the Yamunotri temple is closed from around Bhai Dooj until Akshaya Tritiya.",
    },
  ],
  related: ["delhi-to-yamunotri-taxi", "gangotri-yatra-taxi-service", "dehradun-to-char-dham-yatra-taxi", "char-dham-yatra-route-map", "char-dham-yatra-travel-guide"],
  conclusion:
    "For Yamunotri the taxi takes you from Barkot to Janki Chatti and waits while you walk or ride the last 6 km to the temple. Start early, use the prepaid counters for ponies and palkis, and continue to Uttarkashi for Gangotri the next day. Ask us for a quote from Dehradun, Haridwar, Rishikesh or Delhi.",
}

export const gangotriDham: CharDhamPage = {
  slug: "gangotri-yatra-taxi-service",
  group: "dham",
  keyword: "Gangotri Yatra Taxi Service",
  secondary: ["Gangotri Taxi Booking", "Uttarkashi to Gangotri Taxi", "Gangotri Dham Cab", "Taxi for Gangotri Darshan"],
  label: "Gangotri Yatra Taxi",
  metaTitle: "Gangotri Yatra Taxi Service | Uttarkashi to Gangotri Cab",
  metaDescription:
    "Gangotri yatra taxi from Uttarkashi, Rishikesh, Haridwar or Barkot right to Gangotri town. Harsil, Gangnani and Gaumukh options; rates from ₹{{r:11}}/km.",
  h1: "Gangotri Yatra Taxi Service",
  intro: [
    "Gangotri is the easiest Dham to reach: the road runs up the Bhagirathi valley to Gangotri town, and the temple is a short walk from the parking. Go India Cab provides **Gangotri yatra taxis** from Uttarkashi, Rishikesh, Haridwar or Barkot, alone or as the second stop of the Char Dham circuit.",
  ],
  image: { src: ROAD, alt: "Winding Himalayan road similar to the Bhagirathi valley road to Gangotri" },
  facts: [
    ["Base town", "Uttarkashi or Harsil"],
    ["Uttarkashi to Gangotri", "≈100 km, 3–4 hours"],
    ["Trek", "None for darshan"],
    ["Temple altitude", "≈3,415 m"],
  ],
  pickup: "Uttarkashi",
  trip: "Gangotri only",
  itinerary: ["Uttarkashi", "Gangnani", "Harsil", "Bhaironghati", "Gangotri"],
  sections: [
    {
      h2: "Quick Answer: Taxi for the Gangotri Yatra",
      blocks: [
        {
          t: "p",
          text: "A Gangotri taxi drives from **Uttarkashi to Gangotri town (about 100 km, 3–4 hours)**, waits while you have darshan, and brings you back to Uttarkashi or Harsil for the night. No trek is needed. In the [Char Dham Yatra taxi](/char-dham-yatra-taxi-service) circuit, Gangotri comes after Yamunotri and before Kedarnath; the drive from Barkot to Uttarkashi is about 82–100 km.",
        },
      ],
    },
    {
      h2: "Bases for Gangotri: Uttarkashi and Harsil",
      blocks: [
        {
          t: "p",
          text: "**Uttarkashi** is the main base: a busy town with hotels, ATMs and pharmacies, the old **Kashi Vishwanath temple** and the Shakti temple with its great trident. Most families stay here two nights, before and after Gangotri.",
        },
        {
          t: "p",
          text: "**Harsil**, about 25 km before Gangotri, is the quiet alternative: apple orchards, pine forest and the Bhagirathi running beside the village. Staying here cuts the Gangotri day short and suits elders. Across the river is **Mukhba**, where Goddess Ganga is worshipped in winter.",
        },
      ],
    },
    {
      h2: "On the Road from Uttarkashi",
      blocks: [
        {
          t: "stops",
          title: "Uttarkashi → Gangotri",
          stops: [
            { name: "Uttarkashi", km: "0 km", note: "Leave after breakfast; earlier in peak season." },
            { name: "Bhatwari", km: "≈30 km", note: "A known slide zone in heavy rain." },
            { name: "Gangnani", km: "≈45 km", note: "Hot spring (Rishi Kund) beside the road." },
            { name: "Harsil", km: "≈75 km", note: "Orchards and riverside stays." },
            { name: "Bhaironghati", km: "≈90 km", note: "Bhairon temple, traditionally visited before Gangotri." },
            { name: "Gangotri", km: "≈100 km", note: "Parking in town; short walk to the temple." },
          ],
        },
        {
          t: "note",
          text: "The upper Bhagirathi valley is prone to landslides and flash floods in the monsoon; in August 2025 a flash flood hit Dharali, near Harsil. Check the district administration's road updates before travelling in July–September, and let the driver decide when to move.",
        },
      ],
    },
    {
      h2: "At Gangotri",
      blocks: [
        {
          t: "ul",
          items: [
            "**Gangotri temple**, on the bank of the Bhagirathi; the Ganga is called Bhagirathi here.",
            "**Bhagirath Shila**, the rock where King Bhagirath is believed to have meditated to bring the Ganga to earth.",
            "**Surya Kund and Gauri Kund**, waterfalls a short walk from the temple.",
            "**Gaumukh**, the source glacier, about 18 km on foot. Permits are issued by Gangotri National Park (150 a day), and the trek needs an extra day or two; the car waits in Gangotri.",
          ],
        },
      ],
    },
    {
      h2: "Gangotri With Yamunotri or the Full Circuit",
      blocks: [
        {
          t: "p",
          text: "Most pilgrims combine Gangotri with Yamunotri (the two western Dhams, about 6 days from Delhi) or do all four. From Uttarkashi the circuit continues to Guptkashi for Kedarnath, a long day of about 190–210 km. See the [Delhi to Gangotri taxi](/delhi-to-gangotri-taxi) for the single-Dham trip, and the [route map](/char-dham-yatra-route-map) for the whole circuit.",
        },
      ],
    },
    {
      h2: "Gangotri Taxi Rates",
      blocks: [
        rateCard(),
        {
          t: "p",
          text: "A Gangotri-only trip from Rishikesh is about 520–540 km round trip; from Delhi about 1,000–1,050 km. Compare all estimates on the [Char Dham taxi fare](/char-dham-yatra-taxi-fare) page.",
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "Can a taxi reach Gangotri temple?",
      answer:
        "Yes. Gangotri is connected by road; taxis park in Gangotri town and the temple is a few minutes' walk away.",
    },
    {
      question: "How far is Gangotri from Uttarkashi?",
      answer:
        "About 100 km, usually 3 to 4 hours by car, through Gangnani, Harsil and Bhaironghati.",
    },
    {
      question: "Where should we stay for Gangotri?",
      answer:
        "Uttarkashi has the most hotels and is the usual base. Harsil, about 25 km before Gangotri, is quieter and shortens the darshan day. There are also simple stays in Gangotri town.",
    },
    {
      question: "Is a permit needed for Gaumukh?",
      answer:
        "Yes. Gaumukh is inside Gangotri National Park; permits are limited to 150 a day and issued by the park authorities. The trek is about 18 km each way from Gangotri.",
    },
    {
      question: "Where is Goddess Ganga worshipped in winter?",
      answer:
        "At Mukhba village near Harsil, after the Gangotri temple closes for winter around Diwali.",
    },
  ],
  related: ["delhi-to-gangotri-taxi", "yamunotri-yatra-taxi-service", "kedarnath-yatra-taxi-service", "char-dham-yatra-distance-guide", "best-time-for-char-dham-yatra"],
  conclusion:
    "A Gangotri yatra taxi drives you right to the temple town, about 100 km from Uttarkashi, with stops at Gangnani, Harsil and Bhaironghati. No trek is needed for darshan; Gaumukh is an optional 18 km walk with a permit. Send your dates and base town for a quote.",
}

export const kedarnathDham: CharDhamPage = {
  slug: "kedarnath-yatra-taxi-service",
  group: "dham",
  keyword: "Kedarnath Taxi Service",
  secondary: ["Kedarnath Taxi Booking", "Guptkashi to Sonprayag Taxi", "Kedarnath Yatra Cab", "Taxi for Kedarnath Helipad"],
  label: "Kedarnath Yatra Taxi",
  metaTitle: "Kedarnath Yatra Taxi Service | Sonprayag & Helipad Drops",
  metaDescription:
    "Kedarnath yatra taxi to Sonprayag or the Phata, Sersi and Guptkashi helipads. The car waits during your 16 km trek or flight; rates from ₹{{r:11}}/km.",
  h1: "Kedarnath Yatra Taxi Service",
  intro: [
    "The Kedarnath yatra is the most demanding of the four, and the taxi part of it is about timing: reaching Sonprayag early, or your helipad on time, and being there when you come back down. Go India Cab runs **Kedarnath taxis** from Haridwar, Rishikesh, Dehradun and Delhi, and for the base-town days around the trek.",
  ],
  image: { src: UK, alt: "Kedarnath temple under snow peaks, with Badrinath and Haridwar, in a Go India Cab Uttarakhand taxi collage" },
  facts: [
    ["Taxi goes to", "Sonprayag"],
    ["Shuttle", "Sonprayag → Gaurikund ≈5 km"],
    ["Trek", "≈16 km from Gaurikund"],
    ["Temple altitude", "≈3,580 m"],
  ],
  pickup: "Rishikesh",
  trip: "Kedarnath only",
  itinerary: ["Guptkashi", "Sitapur", "Sonprayag", "Gaurikund", "Kedarnath"],
  sections: [
    {
      h2: "Quick Answer: Taxi for the Kedarnath Yatra",
      blocks: [
        KEDARNATH_NOTE,
        {
          t: "p",
          text: "Your taxi takes you to **Sonprayag** (or the helipad) and waits at Sonprayag or your hotel in Sitapur or Guptkashi until you return, usually the next day. Kedarnath is the third Dham of the [Char Dham Yatra taxi](/char-dham-yatra-taxi-service) circuit, after Gangotri and before Badrinath.",
        },
      ],
    },
    {
      h2: "Choosing Your Base: Guptkashi, Phata, Sitapur or Sonprayag",
      blocks: [
        {
          t: "table",
          head: ["Base", "Distance to Sonprayag", "Good for"],
          rows: [
            ["Guptkashi", "about 28–30 km", "Most hotels; Guptkashi helipad; temples of Ardhnarishwar and Vishwanath"],
            ["Phata", "about 15 km", "Phata helipads; quieter stays"],
            ["Sersi", "about 10 km", "Sersi helipad"],
            ["Sitapur", "about 2–3 km", "Closest hotels to the trek; earliest start"],
            ["Sonprayag", "0 km", "Parking for outside vehicles; shuttle to Gaurikund"],
          ],
          caption: "Approximate road distances along the Mandakini valley road.",
        },
        {
          t: "p",
          text: "Walkers do best staying in Sitapur or Sonprayag the night before, to start up at dawn. Helicopter passengers stay near their helipad. The driver plans the morning around whichever you choose.",
        },
      ],
    },
    {
      h2: "The Trek, Day by Day",
      blocks: [
        {
          t: "ol",
          items: [
            "**Early morning:** drive to Sonprayag, show your registration at the checkpoint and take the shuttle to Gaurikund.",
            "**The climb:** about 16 km on a paved path through Jungle Chatti, Bhimbali and Lincholi. Most people take 6 to 8 hours; ponies, palkis and pithus are available.",
            "**Evening:** reach Kedarnath, check in to your stay and attend the evening aarti.",
            "**Next morning:** darshan, then walk down (usually 4 to 6 hours).",
            "**Afternoon:** shuttle back to Sonprayag, where the driver is waiting, and drive to Guptkashi or on towards [Badrinath](/badrinath-yatra-taxi-service).",
          ],
        },
        {
          t: "note",
          text: "Kedarnath is at about 3,580 m. Walk at your own pace, drink plenty of water and stop if you get a headache, breathlessness or dizziness; going down is the best remedy. Medical posts are set up along the route in season.",
        },
      ],
    },
    {
      h2: "Helicopter Days",
      blocks: [
        {
          t: "p",
          text: "Helicopter shuttles fly from **Phata, Sersi and Guptkashi**, and tickets are sold only on **IRCTC HeliYatra** (heliyatra.irctc.co.in) after yatra registration. Beware of other websites selling 'Kedarnath helicopter' seats. Flights stop in bad weather and usually pause in the monsoon months, so keep the trek as a backup plan.",
        },
        {
          t: "p",
          text: "Give us your flight date, time and helipad. The taxi drops you at the helipad on time and waits for your return flight, then continues with your itinerary.",
        },
      ],
    },
    {
      h2: "Near Kedarnath: Triyuginarayan, Ukhimath and Chopta",
      blocks: [
        {
          t: "ul",
          items: [
            "**Triyuginarayan**, a short drive from Sonprayag, where Shiva and Parvati are believed to have married, with a fire said to burn since then.",
            "**Ukhimath**, across the valley from Guptkashi: the Omkareshwar temple, where Lord Kedarnath is worshipped in winter.",
            "**Chopta and Tungnath**, on the road from Ukhimath towards Badrinath: Tungnath is reached by a walk of a few km from Chopta and is a popular add-on in good weather.",
          ],
        },
      ],
    },
    {
      h2: "Kedarnath Taxi Rates",
      blocks: [
        rateCard(),
        {
          t: "p",
          text: "A Kedarnath-only trip from Rishikesh is about 420–450 km round trip; from Delhi about 900–1,000 km, explained on the [Delhi to Kedarnath taxi](/delhi-to-kedarnath-taxi) page.",
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "Is a private taxi available for Kedarnath?",
      answer:
        "Yes, up to Sonprayag. Private and outside taxis are not allowed beyond Sonprayag; a local shuttle runs to Gaurikund, where the 16 km trek to the temple begins.",
    },
    {
      question: "Which is the best base for the Kedarnath trek?",
      answer:
        "Sitapur or Sonprayag for an early start on foot; Guptkashi if you want more hotel choice; Phata, Sersi or Guptkashi if you are flying, depending on your helipad.",
    },
    {
      question: "How long does the Kedarnath trek take?",
      answer:
        "About 6 to 8 hours up and 4 to 6 hours down for most walkers on the 16 km path from Gaurikund. Most people stay a night at Kedarnath.",
    },
    {
      question: "Where do we book the Kedarnath helicopter?",
      answer:
        "Only on IRCTC HeliYatra (heliyatra.irctc.co.in), after registering for the yatra. Flights leave from Phata, Sersi and Guptkashi.",
    },
    {
      question: "Where is Lord Kedarnath worshipped in winter?",
      answer:
        "At the Omkareshwar temple in Ukhimath, after the Kedarnath temple closes on Bhai Dooj.",
    },
  ],
  related: ["delhi-to-kedarnath-taxi", "badrinath-yatra-taxi-service", "gangotri-yatra-taxi-service", "char-dham-yatra-travel-guide", "char-dham-yatra-innova-crysta-taxi"],
  conclusion:
    "A Kedarnath yatra taxi gets you to Sonprayag or your helipad early and waits until you are back down; no taxi reaches the temple. Choose Sitapur or Sonprayag for an early trek start, book any helicopter seat only on IRCTC HeliYatra, and send us your dates for a quote.",
}

export const badrinathDham: CharDhamPage = {
  slug: "badrinath-yatra-taxi-service",
  group: "dham",
  keyword: "Badrinath Taxi Service",
  secondary: ["Badrinath Taxi Booking", "Joshimath to Badrinath Taxi", "Badrinath Yatra Cab", "Badrinath Mana Village Taxi"],
  label: "Badrinath Yatra Taxi",
  metaTitle: "Badrinath Yatra Taxi Service | Joshimath, Mana & Badrinath",
  metaDescription:
    "Badrinath yatra taxi to Badrinath town and Mana village, from Rishikesh, Haridwar, Guptkashi or Joshimath. Road all the way, no trek; rates from ₹{{r:11}}/km.",
  h1: "Badrinath Yatra Taxi Service",
  intro: [
    "Badrinath, the abode of Lord Vishnu on the Alaknanda, is the last Dham of the circuit and the easiest for elders: the road goes into the town. Go India Cab provides **Badrinath taxis** for the drive in, darshan days, Mana village and the long road home.",
  ],
  image: { src: UK, alt: "Colourful Badrinath temple facade, with Kedarnath and Haridwar, in a Go India Cab Uttarakhand collage" },
  facts: [
    ["Road head", "Badrinath town"],
    ["Last big town", "Joshimath (Jyotirmath)"],
    ["Mana village", "≈3 km away"],
    ["Temple altitude", "≈3,130 m"],
  ],
  pickup: "Rishikesh",
  trip: "Badrinath only",
  itinerary: ["Joshimath", "Vishnuprayag", "Govindghat", "Pandukeshwar", "Badrinath", "Mana"],
  sections: [
    {
      h2: "Quick Answer: Taxi for the Badrinath Yatra",
      blocks: [
        {
          t: "p",
          text: "A Badrinath taxi drives right into **Badrinath town**; the temple is a short walk from the parking. From Rishikesh it is about 295–300 km (9–11 hours, usually split at Joshimath or Pipalkoti); from Guptkashi, after Kedarnath, about 185–195 km. The car also takes you to **Mana village**, about 3 km away. Badrinath completes the [Char Dham Yatra taxi](/char-dham-yatra-taxi-service) circuit.",
        },
      ],
    },
    {
      h2: "Two Roads to Badrinath After Kedarnath",
      blocks: [
        {
          t: "table",
          head: ["Route", "Via", "Notes"],
          rows: [
            ["Chopta route", "Ukhimath, Chopta, Mandal, Gopeshwar, Chamoli", "Shorter and scenic through forest; narrow in places, best in daylight and good weather"],
            ["Rudraprayag route", "Rudraprayag, Karnaprayag, Chamoli", "Wider highway; used when the Chopta road is closed or icy"],
          ],
          caption: "Both join the Badrinath highway near Chamoli and continue via Pipalkoti and Joshimath.",
        },
      ],
    },
    {
      h2: "In Badrinath",
      blocks: [
        {
          t: "ul",
          items: [
            "**Tapt Kund**, the hot spring below the temple where pilgrims bathe before darshan.",
            "**Badrinath temple**, with its brightly painted facade facing the Alaknanda; queues are shortest very early in the morning.",
            "**Brahma Kapal**, the riverside platform where pind daan for ancestors is performed.",
            "**Neelkanth peak**, which rises behind the town and catches the first light on clear mornings.",
          ],
        },
      ],
    },
    {
      h2: "Mana Village and Beyond",
      blocks: [
        {
          t: "p",
          text: "Mana, about 3 km from Badrinath near the Tibet border, is an easy add-on by car. Walk to **Vyas Gufa** and **Ganesh Gufa**, cross **Bhim Pul** over the Saraswati river, and have tea in the village. Fit walkers continue a few km to **Vasudhara falls**. Allow half a day.",
        },
        {
          t: "p",
          text: "On the way to Badrinath you pass **Govindghat**, the starting point for the Hemkund Sahib and Valley of Flowers treks, and **Pandukeshwar** with the Yogadhyan Badri temple. Joshimath's **Narsingh temple** is where Lord Badri is worshipped in winter.",
        },
      ],
    },
    {
      h2: "Badrinath from Haridwar or Rishikesh: a 4-Day Taxi Plan",
      blocks: [
        {
          t: "ol",
          items: [
            "**Day 1:** Haridwar or Rishikesh to Joshimath or Pipalkoti (about 255–280 km), with stops at Devprayag and Rudraprayag.",
            "**Day 2:** On to Badrinath (about 45 km from Joshimath), Tapt Kund and darshan, Mana village in the afternoon.",
            "**Day 3:** Early darshan, then drive down to Rudraprayag or Srinagar (Garhwal).",
            "**Day 4:** Back to Rishikesh or Haridwar by lunch.",
          ],
        },
        {
          t: "p",
          text: "From Delhi add a day at each end; see the [Delhi to Badrinath taxi](/delhi-to-badrinath-taxi) page for that plan.",
        },
      ],
    },
    {
      h2: "Staying Near Badrinath",
      blocks: [
        {
          t: "p",
          text: "Badrinath town has hotels and dharamshalas for every budget and is the best place to stay for early darshan. **Joshimath (Jyotirmath)** has had land-subsidence problems since 2023, so follow the administration's advice; **Pipalkoti** and **Chamoli** are other halts on the highway. The [12-day itinerary](/char-dham-yatra-itinerary-12-days) includes a night in Badrinath.",
        },
      ],
    },
    {
      h2: "Badrinath Taxi Rates",
      blocks: [
        rateCard(),
        {
          t: "p",
          text: "A Badrinath-only trip from Rishikesh is about 600–620 km round trip; from Delhi about 1,050–1,100 km, explained on the [Delhi to Badrinath taxi](/delhi-to-badrinath-taxi) page.",
        },
        REGISTRATION_NOTE,
      ],
    },
  ],
  faqs: [
    {
      question: "Is a private taxi available for Badrinath?",
      answer:
        "Yes. Badrinath is road-connected and private taxis drive into the town. The temple is a short walk from the parking.",
    },
    {
      question: "How far is Badrinath from Kedarnath by road?",
      answer:
        "From Guptkashi, the base for Kedarnath, Badrinath is about 185–195 km by road via Chopta or via Rudraprayag, usually 7 to 8 hours.",
    },
    {
      question: "How far is Mana village from Badrinath?",
      answer:
        "About 3 km. The car can take you there and back, and you can see Vyas Gufa, Ganesh Gufa and Bhim Pul in a couple of hours.",
    },
    {
      question: "Can elders do the Badrinath yatra easily?",
      answer:
        "It is the easiest of the four for elders, since there is no trek. Badrinath is at about 3,130 m, so walk slowly, keep warm and rest after arriving.",
    },
    {
      question: "Where is Lord Badrinath worshipped in winter?",
      answer:
        "At the Narsingh temple in Joshimath (Jyotirmath) and at Pandukeshwar, after the Badrinath temple closes in November.",
    },
    {
      question: "How far is Badrinath from Rishikesh?",
      answer: "About 295–300 km by road, usually 9 to 11 hours of driving. Most travellers split it with a night at Joshimath, Pipalkoti or Rudraprayag.",
    },
  ],
  related: ["delhi-to-badrinath-taxi", "kedarnath-yatra-taxi-service", "char-dham-yatra-itinerary-12-days", "char-dham-yatra-route-map", "char-dham-yatra-tempo-traveller"],
  conclusion:
    "A Badrinath yatra taxi drives you into Badrinath town and on to Mana village, with no trek needed. Reach it from Guptkashi via Chopta or Rudraprayag, or straight from Rishikesh with a night at Joshimath or Pipalkoti. Ask us for a quote with your dates and pickup point.",
}

export const dhamPages: CharDhamPage[] = [yamunotriDham, gangotriDham, kedarnathDham, badrinathDham]
