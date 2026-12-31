import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"
import { quickAnswers, moreSections, moreFaqs } from "./en-AU-more"

export const enAU: InternationalPage = {
  locale: "en-AU",
  code: "au",
  country: "Australia",
  short: "Australia",
  flag: "🇦🇺",
  lang: "en",
  inlineLinks: true,
  related: ["en-NZ", "en-SG", "en-FJ", "en-GB"],
  h1: "Private Driver in India for Australians",
  h1Tagline: "",
  metaTitle: "Private Driver in India for Australians – ₹11/km",
  metaDescription: "Private driver in India for Australians: Delhi Airport pickup, Golden Triangle, Rishikesh and Punjab by car from ₹11/km, price list, visa fees and FAQs.",
  metaDescriptionShort: "Car and driver for Australian travellers in North India",
  primaryKeyword: "private driver India",
  secondaryKeywords: ["Golden Triangle tour from Australia","India visa for Australians","Delhi airport taxi","Delhi to Agra taxi","India tour from Australia"],
  intro:
    "Flying from Sydney, Melbourne, Brisbane or Perth to Delhi? Hire a private driver for the airport, the Taj Mahal, a Rajasthan loop or a trip into the Himalaya, with the fare agreed before you arrive. See fares above or [WhatsApp us](" + WA + ").",
  sections: [
    quickAnswers,
    {
      kind: "intro",
      heading: "North India by car for Australians",
      blocks: [
        p("Australians tend to travel India independently and for longer than many visitors: three or four weeks, a mix of monuments, mountains and spiritual towns, often with a few days in Rishikesh or the Himalaya. Many Indian-Australian families also return to Delhi, [Punjab](/en-au/delhi-airport-to-punjab-chandigarh-taxi) or Gujarat to visit relatives. Whatever the plan, distances are long and roads are busy, and driving yourself is not something we recommend."),
        p("Traffic keeps to the left, as in Australia, but highway behaviour is very different: overtaking on any side, slow tractors, livestock and constant horn use. A **private driver** handles all of that while you look out of the window."),
        p("**Go India Cab** is a Delhi taxi company. We provide the car, a professional driver and a written fare. We do not sell tours or hotels; you plan the route. Our team works in English and Hindi, and drivers' English varies, so tell us if you need a driver with good English."),
      ],
    },
    {
      kind: "why",
      heading: "Why hire a car and driver",
      blocks: [
        ul(
          "**Go at your own pace** – no tour bus timetable.",
          "**Transparent pricing** – per-kilometre rate, driver allowance, tolls, parking and state taxes shown separately.",
          "**Pickup at Delhi Airport** with flight tracking.",
          "**Bags stay in the car** while you explore.",
          "**One driver for the whole trip**, who knows your plan.",
          "**24/7 support** by phone and WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arriving in Delhi",
      blocks: [
        p("Flights from Australia arrive at **Terminal 3, Indira Gandhi International Airport**, either nonstop or via Singapore, Kuala Lumpur, Bangkok or the Gulf. Share your flight number when you book; the driver tracks the arrival and waits at the arrivals pickup area."),
        p("India is **4 hours 30 minutes behind Sydney and Melbourne** on standard time (5 hours 30 minutes during Australian daylight saving), and **2 hours 30 minutes behind Perth**. That makes the jet lag milder than from Europe or the US."),
        p("Going straight to Agra? See [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "city",
      heading: "Highlights",
      blocks: [
        h3("Delhi"),
        p("Humayun's Tomb, Qutub Minar, the Red Fort, Jama Masjid and Chandni Chowk. See [cab service in Delhi](/cab-service-in-delhi)."),
        h3("Agra"),
        p("About 230 km from Delhi. **The Taj Mahal is closed on Fridays.** Foreign visitors pay ₹1,100 plus ₹200 for the main mausoleum. See the [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide)."),
        h3("Jaipur and Rajasthan"),
        p("Jaipur's forts and bazaars, then [Pushkar](/delhi-to-pushkar-cab-service), [Jodhpur](/delhi-to-jodhpur-cab-service) and [Udaipur](/delhi-to-udaipur-cab-service) for a longer loop."),
        h3("Rishikesh"),
        p("About 240 km north of Delhi. Beyond the yoga ashrams, Rishikesh is known for **white-water rafting** on the Ganges, generally run outside the monsoon months; check with operators for current season dates. See [Delhi to Rishikesh](/delhi-to-rishikesh-cab)."),
        h3("The Himalaya"),
        p("For mountain air: [Mussoorie](/delhi-to-mussoorie-cab-service) (about 290 km), [Nainital](/delhi-to-nainital-cab-service) (about 310 km), [Manali](/delhi-to-manali-cab) (about 540 km) and [McLeod Ganj](/delhi-to-mcleodganj-cab) near Dharamshala (about 480 km)."),
        h3("Varanasi"),
        p("About 820 km from Delhi, so most visitors fly and use a local car for the ghats and Sarnath; see [cab service in Varanasi](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "A three-week route: plains, mountains and the Ganges",
      blocks: [
        table(
          ["Days", "Route", "Approx. driving"],
          [
            ["1–2", "Delhi", "City only"],
            ["3–4", "Delhi → Agra", "230 km, ~4 hrs"],
            ["5–7", "Agra → Jaipur via Fatehpur Sikri", "240 km, ~5–6 hrs"],
            ["8–9", "Jaipur → Delhi", "280 km, ~5–6 hrs"],
            ["10–13", "Delhi → Rishikesh", "240 km, ~6–7 hrs"],
            ["14–17", "Rishikesh → Mussoorie", "~80 km, ~3 hrs uphill"],
            ["18", "Mussoorie → Delhi", "~290 km, ~7–8 hrs"],
            ["19–21", "Fly to Varanasi, local car", "—"],
          ],
          "Approximate; we tailor the order to your dates."
        ),
        p("The same driver stays with you on the road sections, and his daily allowance covers his meals and lodging. Breaking the trip into sections, rather than keeping the car through rest days, often keeps costs down; we will suggest what makes sense."),
        outstationRates(EN_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Seasons for Australians",
      blocks: [
        p("India's seasons line up neatly with Australian holidays. The **Australian summer holidays (December–January)** fall in North India's winter: perfect for the [Taj Mahal](/en-au/golden-triangle-tour-from-australia) and Rajasthan, though Delhi can be cold and foggy in the mornings, and hill towns may see snow. The **June–July school holidays** are monsoon time on the plains; this is better for mountain destinations, but landslides can close hill roads, so keep a few flexible days."),
        ul(
          "**October–November:** clear skies, Diwali lights, busy hotels around the festival.",
          "**December–January:** cool days, cold nights near 5–8°C, morning fog.",
          "**February–March:** pleasant and colourful, with Holi.",
          "**April–June:** very hot on the plains; head for the hills.",
          "**July–September:** monsoon; green landscapes, slower travel."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Delhi local packages",
      blocks: [
        localRates(EN_RATES),
        p("Local packages also suit Indian-Australian families visiting relatives across Delhi NCR: one car for the day, waiting at each stop."),
      ],
    },
    {
      kind: "other",
      heading: "Choosing a vehicle",
      blocks: [
        ul(
          "**Sedan (Dzire or Etios):** two travellers with two big packs or suitcases.",
          "**Ertiga or Carens:** up to six; good for friends sharing costs.",
          "**Innova Crysta:** best on long days and hill roads; see [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 to 26 seats for groups; see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("For winding hill roads, a higher, heavier car like the Innova Crysta is more comfortable than a small sedan, especially for anyone prone to motion sickness."),
      ],
    },
    {
      kind: "other",
      heading: "Prices and payment",
      blocks: [
        p("Fares are in **Indian rupees**; your bank converts card payments to Australian dollars. **Included:** car, fuel, driver and quoted kilometres. **Separate:** driver allowance, tolls, parking, state entry taxes, night charges and GST unless stated. See [Delhi to Agra toll charges](/delhi-to-agra-toll-charges)."),
        p("Pay a small advance to confirm; the balance is paid as agreed in your confirmation. The booking page shows the available payment methods. If your card is declined, [WhatsApp us](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Practical tips",
      blocks: [
        ul(
          "**Visa:** Australians need a [visa](/en-au/india-visa-for-australians); use only the official e-Visa portal, indianvisaonline.gov.in, and check current rules.",
          "**Tipping:** not compulsory; a tip for the driver after a multi-day trip is common if you are happy.",
          "**Water:** bottled or filtered only.",
          "**Dress:** cover shoulders and knees at temples, mosques and gurdwaras.",
          "**Travel insurance:** check that it covers adventure activities such as rafting and high-altitude trekking.",
          "**Night driving:** we plan routes to arrive in daylight; trucks and fog make highways risky after dark."
        ),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Enter pickup, destination and date above, or send your itinerary on WhatsApp.",
          "Choose the car and check the fare breakdown.",
          "Pay the advance to confirm.",
          "Receive the driver's name, phone number and registration before the trip."
        ),
        p("More on the [international travellers page](/international-cab-service), or see the [New Zealand page](/en-nz/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Getting to Delhi from Australia",
      blocks: [
        p("Flights from Sydney, Melbourne, Brisbane, Adelaide and Perth reach Delhi either direct (on some routes and seasons) or via Singapore, Kuala Lumpur, Bangkok or the Gulf. Check current schedules with airlines, as routes change. Many connections arrive late at night, so a pre-booked car saves negotiating with taxi touts after a long day of travel."),
        p("India is **4 hours 30 minutes behind Sydney and Melbourne** in the Australian winter and 5 hours 30 minutes behind during Australian daylight saving; it is 2 hours 30 minutes behind Perth. Jet lag is milder than on European trips, but a light first day in Delhi still helps."),
      ],
    },
    {
      kind: "other",
      heading: "What surprises Australians on Indian roads",
      blocks: [
        ul(
          "**Same side, different rules:** India drives on the left like Australia, but lane discipline is loose and horns are used constantly to signal presence, not anger.",
          "**Distances take longer:** 300 km can take six hours or more; on hill roads the average drops to 25–35 km/h.",
          "**Animals on the road:** cows, dogs and goats are common, even on highways near villages.",
          "**Seat belts:** rear belts exist in our cars; use them, especially on highways.",
          "**Toll plazas:** most highways use electronic tolling; toll amounts appear on your quote.",
          "**Night driving:** we avoid long highway drives after dark because of trucks, poor lighting and winter fog."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Cricket, food and markets",
      blocks: [
        p("If you are in Delhi when a match is on, **Arun Jaitley Stadium** is in central Delhi; traffic around it is heavy on match days, so leave extra time and agree a pickup point with the driver away from the gates. For food, Old Delhi's lanes near Chandni Chowk are famous for street snacks, and markets such as Khan Market and Dilli Haat are easy half-day stops with a local package."),
      ],
    },
    {
      kind: "other",
      heading: "Combining India with a stopover",
      blocks: [
        p("Because many routes from Australia connect through Singapore, Kuala Lumpur or Bangkok, some travellers add a few days there on the way home. If you plan that, end your India trip in Delhi so the car can take you straight to Terminal 3 for the onward flight. Allow at least three hours before an international departure, more in winter when fog can slow roads in the early morning."),
      ],
    },
    ...moreSections,
    {
      kind: "book",
      heading: "Book your private car and driver in India",
      blocks: [
        p("Send your dates and rough route. We reply with a written fare in rupees and a suggested plan you can change as much as you like."),
      ],
    },
  ],
  faqs: [
    ...moreFaqs,
    { question: "How much does a private driver cost in India?", answer: "₹11 per km for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta on outstation trips, plus driver allowance, tolls and taxes listed separately." },
    { question: "What is the time difference between Australia and India?", answer: "India is 4 hours 30 minutes behind Sydney and Melbourne on standard time (5 hours 30 minutes in daylight saving) and 2 hours 30 minutes behind Perth." },
    { question: "Is December a good time to visit?", answer: "Yes for the plains and Rajasthan: cool, clear days, though mornings in Delhi can be foggy and nights cold." },
    { question: "Can you take us from Delhi to Rishikesh?", answer: "Yes. It is about 240 km, usually 6 to 7 hours." },
    { question: "Is the Taj Mahal open on Fridays?", answer: "No. It is closed to visitors on Fridays." },
    { question: "Can I pay in Australian dollars?", answer: "Fares are in Indian rupees; your bank converts card payments." },
    { question: "Does India drive on the left like Australia?", answer: "Yes, traffic keeps left, but driving conditions are very different, so hiring a driver is recommended." },
    { question: "Where does the driver stay on multi-day trips?", answer: "His daily allowance covers food and lodging; many hotels have drivers' rooms." },
    { question: "Can we fly one section and drive another?", answer: "Yes. We price only the road sections, such as Delhi–Agra–Jaipur, and you fly the long legs like Delhi–Varanasi." },
    { question: "Is there a direct flight from Australia to Delhi?", answer: "Some routes and seasons have direct flights; others connect via Southeast Asia or the Gulf. Check current airline schedules." },
    { question: "Can we rent a car and drive ourselves?", answer: "We only provide cars with a driver. With heavy, unpredictable traffic, most visitors find this much easier." },
    { question: "How much should we tip the driver?", answer: "Tipping is optional. If you are happy after a multi-day trip, a tip is customary; the amount is up to you." },
    { question: "Is Delhi safe for first-time visitors?", answer: "Most visits are trouble-free. Use pre-booked transport from the airport, keep valuables out of sight in crowded markets, and agree prices before buying." },
    { question: "Can we watch a cricket match in Delhi?", answer: "Yes, if one is scheduled. Arun Jaitley Stadium is in central Delhi; leave extra time for match-day traffic and agree a pickup point with the driver." },
  ],
}
