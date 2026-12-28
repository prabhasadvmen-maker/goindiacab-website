import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, WA, range } from "./shared"
import { GT_IMG } from "./pillar"
import { privateCar } from "./privateCar"

/* ───────────────────────── FOREIGN TOURISTS ───────────────────────── */
const foreignTourists: GTPage = {
  slug: "golden-triangle-taxi-for-foreign-tourists",
  group: "international",
  keyword: "golden triangle taxi for foreign tourists",
  secondary: ["golden triangle taxi from usa", "golden triangle taxi uk travellers", "golden triangle india taxi for tourists"],
  label: "Golden Triangle Taxi for Foreign Tourists",
  metaTitle: "Golden Triangle Taxi for Foreign Tourists | USA, UK, AU",
  metaDescription:
    "Golden Triangle taxi for foreign tourists from the USA, UK, Canada and Australia: airport pickup, prices in INR, paying from abroad and planning tips.",
  h1: "Golden Triangle Taxi for Foreign Tourists",
  intro: [
    "Visiting India from the USA, UK, Canada or Australia? A **Golden Triangle taxi for foreign tourists** with Go India Cab is a private car and driver that meets you at Delhi Airport and takes you to Delhi, Agra and Jaipur on your own schedule, with a written price in Indian rupees agreed before you travel.",
    "This page covers what international visitors ask us most: arrival, pricing and paying from abroad, how the driver works, and what to know at the monuments.",
  ],
  image: { src: GT_IMG.agra.src, alt: "Taj Mahal and Agra Fort with Go India Cab taxis for visitors on the Golden Triangle" },
  facts: [
    ["Arrive at", "Delhi Airport T3"],
    ["Book from", "USA, UK, Canada, Australia"],
    ["Prices", "INR, written quote"],
    ["Contact", "WhatsApp, phone, email"],
  ],
  form: { trip: "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)", pickup: "Delhi Airport (IGI)", drop: "Delhi Airport", flight: true },
  sections: [
    {
      h2: "The Golden Triangle by Taxi: What Visitors Should Know",
      blocks: [
        {
          t: "p",
          text: "The Golden Triangle is about 750 km of road between Delhi, Agra and Jaipur. Most visitors from abroad take 5 or 6 days, starting and ending at Delhi's Indira Gandhi International Airport. A private taxi is the most flexible way to do it: your luggage stays in the car, you leave when you are ready, and you can add stops such as Fatehpur Sikri or the Abhaneri stepwell.",
        },
        {
          t: "p",
          text: "Start with the [Golden Triangle 6 days](/golden-triangle-6-days) plan if you are arriving on a long-haul flight; it begins with an easy arrival day.",
        },
      ],
    },
    {
      h2: "International Airport Pickup",
      blocks: [
        {
          t: "p",
          text: "Long-haul flights from North America, Europe and Australia land at **Terminal 3** of Delhi Airport. Share your flight number when booking and the driver tracks it. After immigration, baggage and customs (usually 45–90 minutes), message or call the driver and you are guided to the pickup point outside arrivals.",
        },
        {
          t: "ul",
          items: [
            "Fill in the [e-Arrival Card for India](/blog/india-e-arrival-card) and the Air Suvidha health form at home. Both are free.",
            "Give us a number that works on WhatsApp while you are in India; the driver contacts you there.",
            "Late-night arrival? Many visitors spend the first night at an Aerocity hotel next to the airport and start the circuit next morning.",
            "Details on terminals, waiting time and luggage are on the [Golden Triangle airport transfer](/golden-triangle-airport-transfer) page.",
          ],
        },
      ],
    },
    {
      h2: "Transparent Pricing in Indian Rupees",
      blocks: [
        {
          t: "p",
          text: `The fare is the distance driven multiplied by the car's per-km rate: ₹${RATE.sedan} for a sedan, ₹${RATE.ertiga} for an Ertiga and ₹${RATE.crysta} for an Innova Crysta. A 5-day trip of about 880–960 km comes to roughly ${range(880, 960, RATE.sedan)} in a sedan before extras.`,
        },
        EXTRAS_NOTE,
        {
          t: "p",
          text: "Quotes are in Indian rupees (INR). We do not convert to dollars or pounds, because your bank sets the exchange rate on the day you pay. Use a currency converter for a rough figure in your own currency.",
        },
      ],
    },
    {
      h2: "Booking and Paying from Abroad",
      blocks: [
        {
          t: "ol",
          items: [
            "Send your flight details, dates, hotels and group size through the form on this page, [WhatsApp](" + WA + ") or email.",
            "We reply with a written quote in INR. Ask any questions before you confirm.",
            "Pay as the quote states, for example online through our [Pay Now](/paynow) page. The payment options shown there depend on your card and bank.",
            "If your card from the USA, UK, Canada or Australia is declined, message us on WhatsApp and we will help you find another way to pay.",
          ],
        },
        { t: "p", text: "Cancellation terms are in our [Terms & Conditions](/terms-conditions); read them before you pay." },
      ],
    },
    {
      h2: "Your Driver and Language",
      blocks: [
        {
          t: "p",
          text: "Our booking team works in English and Hindi. Drivers speak Hindi and varying levels of English: enough for timings and directions in most cases. If fluent English matters to you, tell us when booking. You receive the driver's name, phone number and car number before the trip, and our support line is available 24x7.",
        },
        {
          t: "p",
          text: "The driver is not a tour guide. At the Taj Mahal, Agra Fort and Amber Fort you can hire licensed guides at the entrance. Tipping the driver at the end of the trip is your choice and not part of the fare.",
        },
      ],
    },
    {
      h2: "At the Monuments",
      blocks: [
        TAJ_NOTE,
        {
          t: "ul",
          items: [
            "Foreign nationals pay a higher entry fee than Indian citizens at Archaeological Survey of India (ASI) monuments. Buying tickets online saves queueing.",
            "Security at the Taj Mahal is strict and many items are not allowed inside. Carry only essentials and leave the rest locked in the car.",
            "Dress modestly at the Jama Masjid and other religious sites; shoulders and knees covered is a safe rule.",
            "Monument timings and closing days change from time to time. Check the official site the day before.",
          ],
        },
      ],
    },
    {
      h2: "When to Visit and How Long to Stay",
      blocks: [
        {
          t: "table",
          head: ["Season", "Months", "What to expect"],
          rows: [
            ["Cool and dry", "October – March", "The most popular time. Early mornings in December and January can be foggy."],
            ["Hot", "April – June", "Daytime heat often above 40°C; sightsee early and late."],
            ["Monsoon", "July – September", "Green and less crowded; expect showers and occasional delays."],
          ],
        },
        {
          t: "p",
          text: "Five or six days is the comfortable length for most visitors. The [4-day plan](/golden-triangle-4-days) works if you are short on time; the 5- and 6-day plans give Jaipur two nights.",
        },
      ],
    },
    {
      h2: "Planning Pages for Your Country",
      blocks: [
        {
          t: "p",
          text: "We also have pages written for visitors from each of these countries, covering Delhi airport arrival, prices and paying from home:",
        },
        {
          t: "ul",
          items: [
            "[Private car with driver in India for US travellers](/en-us/private-car-with-driver-delhi-india)",
            "[Private car with driver in India for UK travellers](/en-gb/private-car-with-driver-delhi-india)",
            "[Private car with driver in India for Canadian travellers](/en-ca/private-car-with-driver-delhi-india)",
            "[Private car with driver in India for Australian travellers](/en-au/private-car-with-driver-delhi-india)",
          ],
        },
      ],
    },
    {
      h2: "Money and Staying Connected",
      blocks: [
        { t: "ul", items: ["**Cash:** ATMs are easy to find in Delhi, Agra and Jaipur. Small shops and highway dhabas often prefer cash, so keep some rupees in small notes.", "**Cards:** hotels and larger restaurants usually accept international cards; ask before you order if you plan to pay by card.", "**Phone and data:** an eSIM or local SIM makes WhatsApp contact with the driver simple. Hotel Wi-Fi is common but not always reliable.", "**Time zone:** India Standard Time is UTC+5:30. When messaging us before you travel, expect replies in Indian daytime."] },
      ],
    },
  ],
  faqs: [
    { question: "Can I contact Go India Cab before I travel?", answer: "Yes. Message us on WhatsApp or call +91-9792-000-555 from abroad. Our booking team replies in English." },
    { question: "Is a taxi a good way for foreign tourists to do the Golden Triangle?", answer: "Yes. A private car with driver is the most flexible option: no luggage handling between cities, your own timings and stops, and a driver who knows the roads." },
    { question: "Can I book from the USA, UK, Canada or Australia?", answer: "Yes. Book through the form, WhatsApp or email; you receive a written quote in INR and can pay online before you travel." },
    { question: "How do I pay from abroad?", answer: "Pay as your quote states, for example online on our Pay Now page. Your bank converts INR to your currency and may charge a foreign transaction fee. If a card is declined, message us on WhatsApp." },
    { question: "Do the drivers speak English?", answer: "Our booking team does. Drivers speak Hindi and varying levels of English; tell us when booking if you need good English." },
    { question: "Will the driver meet me at Delhi Airport?", answer: "Yes. Share your flight number; the driver tracks the flight and contacts you once you are out of arrivals, usually at Terminal 3 for international flights." },
    { question: "Should I tip the driver?", answer: "Tipping is your choice and is not part of the fare." },
  ],
  related: ["golden-triangle-private-car-with-driver", "golden-triangle-airport-transfer", "golden-triangle-6-days", EXISTING.airportAgra.slug, "delhi-airport-to-jaipur-taxi", "golden-triangle-innova-crysta-taxi"],
  conclusion:
    "For visitors from the USA, UK, Canada and Australia, a Golden Triangle taxi is the simplest way to see Delhi, Agra and Jaipur: met at the airport, a private car throughout and a written rupee price agreed before you fly. Send your flight details and dates, and we reply with a quote and the next steps.",
}

export const internationalPages: GTPage[] = [privateCar, foreignTourists]
