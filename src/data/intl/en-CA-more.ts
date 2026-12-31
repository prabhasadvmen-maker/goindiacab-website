import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ol, table, WA } from "./helpers"

// Extra sections for the Canada page. Visa facts checked on 26 December 2026 against
// travel.gc.ca/destinations/india, indianvisaonline.gov.in/evisa/tvoa.html and the e-Tourist fee list dated 8 September 2026.
export const quickAnswers: InternationalPage["sections"][number] = {
  kind: "other",
  heading: "Quick answers: India taxi booking from Canada",
  blocks: [
    p("**Can I book an India taxi from Canada before I fly?** Yes. Send your flight number, travel date and destination on [WhatsApp](" + WA + "). You receive a written fare in Indian rupees, and a 15% advance confirms the car."),
    p("**What does an NRI taxi from Delhi to Punjab cost?** A Delhi to Amritsar one-way sedan is published at ₹8,896. Other Punjab towns are quoted on distance, with rates from ₹11 per km in a sedan and ₹16 per km in an Innova Crysta."),
    p("**Will someone meet me at Delhi Airport?** Yes. The driver follows your flight and meets you at Terminal 3 arrivals with a name sign or by phone."),
  ],
}

export const moreSections: InternationalPage["sections"] = [
  {
    kind: "other",
    heading: "NRI taxi for Canadians: what the words actually mean",
    blocks: [
      p("People in Brampton, Surrey or Calgary often search for an **NRI taxi** when they plan a visit home. It is not a special category of vehicle. It means a car and driver arranged from abroad, usually to collect a family at [Delhi Airport](/en-ca/delhi-airport-taxi-from-canada) and drive them straight to their town in Punjab, Haryana or Himachal."),
      p("What makes such a booking different from hailing a cab is the planning. The flight number is known, the number of suitcases is counted, the village is located on a map and somebody in India is ready to receive the travellers. When those four things are settled in advance, a long journey becomes a quiet one."),
      p("Many of the passengers are not tourists at all. They are grandparents flying for the winter, parents bringing children to meet relatives, or a son coming at short notice because someone is unwell. Tell us the reason if it affects timing, and we will plan around it."),
    ],
  },
  {
    kind: "other",
    heading: "NRI taxi Delhi to Punjab: price list and how to read it",
    blocks: [
      table(
        ["From Delhi Airport", "Sedan", "Crysta"],
        [
          ["Chandigarh / Mohali (260 km)", "about ₹2,860", "about ₹4,160"],
          ["Patiala (260 km)", "about ₹2,860", "about ₹4,160"],
          ["Ludhiana (320 km)", "about ₹3,520", "about ₹5,120"],
          ["Jalandhar / Phagwara (380 km)", "about ₹4,180", "about ₹6,080"],
          ["Hoshiarpur (400 km)", "about ₹4,400", "about ₹6,400"],
          ["Amritsar (460 km)", "about ₹5,060", "about ₹7,360"],
        ],
        "Approximate one-way distance multiplied by ₹11 per km (sedan) or ₹16 per km (Innova Crysta), for orientation. It is not a final fare: the car's return, driver allowance, tolls, state taxes and parking are added in the quote."
      ),
      p("A one-way drop uses one direction of your journey but two of the car's, because it must come back to Delhi. That is why a quoted one-way fare is higher than the mileage column. The published Delhi to Amritsar one-way sedan fare is **₹8,896**, and a two-day round trip is **₹13,024**."),
      p("Ask every company the same questions before comparing: is the return included, are tolls included, is state tax included and what happens if the flight is late?"),
    ],
  },
  {
    kind: "other",
    heading: "Taxi service in Jalandhar, Ludhiana and the Doaba villages",
    blocks: [
      p("Once you reach Punjab, the need changes from one long drive to many short ones: shopping for a wedding, a hospital appointment for a parent, a morning at the passport or revenue office, lunch with an aunt two villages away. Canadians searching for a **taxi service in Jalandhar** usually want exactly this."),
      p("You can keep a car from Delhi for several days, with the driver's allowance and the daily minimum kilometres shown in the quote, or arrange a local car for particular days. Say which suits you. Local pages for [Jalandhar](/cab-service-in-jalandhar), [Ludhiana](/cab-service-in-ludhiana) and [Amritsar](/cab-service-in-amritsar) give more detail."),
      p("Village addresses deserve care. Send a map pin as well as the written address, the name of a nearby gurdwara or bus stand and the mobile number of the relative who will be waiting. House numbers alone are rarely enough after dark."),
    ],
  },
  {
    kind: "other",
    heading: "Chandigarh and Mohali: fly there or drive from Delhi?",
    blocks: [
      p("Chandigarh and Amritsar both have international airports, and some Canadians connect onward by air from Delhi. Compare the whole journey, not the flying time: the wait between flights, the baggage rules on a domestic ticket, the chance of winter fog and the drive from the arrival airport to the house."),
      p("For a family with eight large suitcases, one vehicle from Delhi is often the simpler answer. For a single traveller with a cabin bag, a domestic flight may win. We can also quote a pickup at Chandigarh and local use afterwards; see [local taxi service in Chandigarh](/local-taxi-service-in-chandigarh)."),
    ],
  },
  {
    kind: "other",
    heading: "Delhi taxi service for the days you spend in the capital",
    blocks: [
      p("Many visits begin or end with two days in Delhi for shopping, medical check-ups or documents. A **Delhi taxi** booked by the day keeps one driver with you, so bags stay in the boot between stops."),
      table(
        ["Delhi day hire", "8 hrs / 80 km", "10 hrs / 100 km"],
        [
          ["Sedan", "₹2,000", "₹2,400"],
          ["Ertiga", "₹2,500", "₹3,000"],
          ["Innova Crysta", "₹3,500", "₹4,000"],
        ],
        "Published local packages. Extra hours, extra kilometres, tolls, parking and GST as stated in your quote."
      ),
      p("For wedding shopping, start at Chandni Chowk when it opens, move to Karol Bagh after lunch and leave Lajpat Nagar or South Delhi for the evening. Check weekly market closing days before you fix the order. See [cab service in Delhi](/cab-service-in-delhi)."),
    ],
  },
  {
    kind: "other",
    heading: "India visa for Canadians before you book anything",
    blocks: [
      p("Canadian citizens need a visa for India unless they hold a valid **OCI card**. Canada is on the Indian government's list of countries eligible for the **e-Visa**, and most holiday visitors apply online."),
      table(
        ["e-Tourist Visa for Canadians", "Official fee"],
        [
          ["30 days (July to March)", "US$25"],
          ["30 days (April to June)", "US$10"],
          ["1 year", "US$40"],
          ["5 years", "US$200"],
        ],
        "From the official fee list dated 8 September 2026, plus a 3% bank charge. Checked 26 December 2026; fees change."
      ),
      p("Your passport should be valid for six months from your date of entry and have two blank pages. Apply at least four days before arrival, and far earlier around December. Canada's government advice also asks travellers to complete India's **e-Arrival Card** online within 72 hours before arrival; it is not a visa."),
      p("The same advice says a stay on a tourist visa is limited to 180 consecutive days, even when the visa is valid longer. Check [Government of Canada travel advice for India](https://travel.gc.ca/destinations/india) and the [official e-Visa site](https://indianvisaonline.gov.in/evisa/tvoa.html) before you apply. We are a taxi company and do not process visas."),
    ],
  },
  {
    kind: "other",
    heading: "Golden Temple Amritsar from Delhi by road",
    blocks: [
      p("Sri Harmandir Sahib is the reason many families make the long drive north. Amritsar is about 460 km from Delhi Airport, a full day with stops. Going and returning on the same day is not sensible; allow at least one night."),
      p("Visit once in the evening when the gold glows over the water, and again before dawn if you can rise. Cover your head, remove shoes, wash your feet at the entrance and leave tobacco and alcohol behind entirely. Photography rules apply inside."),
      p("Sit for **langar**, the free community meal, and help with service if you wish. Jallianwala Bagh is a few minutes' walk, and the Wagah border ceremony is a short drive west. Cars cannot reach the temple gate, so your driver will drop you at the nearest permitted point."),
    ],
  },
  {
    kind: "other",
    heading: "Agra, Rishikesh and the hills as side trips",
    blocks: [
      p("A **Delhi to Agra cab** makes the [Taj Mahal](/en-ca/golden-triangle-tour-from-canada) possible in one long day; a one-way sedan is ₹3,774 and a same-day return starts at ₹5,311. See [Delhi to Agra cab service](/delhi-to-agra-cab-service), and remember the monument is closed on Fridays."),
      p("A **Delhi to Rishikesh cab** takes five to seven hours and suits a two or three night break by the Ganges. Haridwar is on the way for families with rites to perform. Shimla and Dharamshala are reachable from Punjab towns more easily than from Delhi, which makes them natural outings during a long stay."),
    ],
  },
  {
    kind: "other",
    heading: "Seniors flying alone from Canada",
    blocks: [
      p("Older parents often travel by themselves while their children stay at work in Canada. Book airline wheelchair assistance, save the driver's number in the phone before departure and write it on paper too. Give us the number of a child in Canada and of a relative in India."),
      ol(
        "The child shares the flight number and arrival time.",
        "We send driver and car details before the flight leaves Canada.",
        "The driver waits at the arrivals pickup area and calls on landing.",
        "He handles the luggage and stops when asked.",
        "The family is messaged when the passenger reaches home."
      ),
      p("Ask for the last step when booking so that it is noted. Carry medicines for the first days in the cabin bag, along with a light snack and water for the road."),
    ],
  },
  {
    kind: "other",
    heading: "Peak season: December to February",
    blocks: [
      p("This is when Punjab fills with visitors from Canada. Flights are full, wedding halls are booked and large cars are spoken for early. Send your dates as soon as tickets are issued, especially if you need a Crysta or a Tempo Traveller."),
      p("It is also the fog season. A six hour drive can take nine, and a careful driver may pause until visibility improves. Do not plan a ceremony a few hours after landing, and on the way back leave Punjab the day before an early flight."),
      p("Pack warm layers in the cabin bag. Nights in rural Punjab are cold and many homes are not centrally heated."),
    ],
  },
  {
    kind: "other",
    heading: "Luggage: the question that decides your vehicle",
    blocks: [
      table(
        ["Party", "Checked bags", "Sensible choice"],
        [
          ["1–2 adults", "2–4", "Sedan for two bags; Ertiga for four"],
          ["3–4 adults", "6–8", "Innova Crysta with roof carrier"],
          ["Family of five or six", "8–12", "Crysta plus a second car, or Tempo Traveller"],
          ["Wedding party", "Many", "Tempo Traveller and a luggage plan"],
        ],
        "Big Canadian-size suitcases take more room than the seat count suggests."
      ),
      p("Send a count and, if something is unusual, a photograph: a stroller, a wheelchair, a boxed television or a sports kit. It is far easier to change the car on a message than at the kerb at two in the morning."),
    ],
  },
  {
    kind: "other",
    heading: "Fare, payment and receipts in plain terms",
    blocks: [
      p("All fares are in rupees. Your Canadian bank or card sets the exchange rate and may add a foreign transaction fee. We do not promise a dollar figure that we cannot control."),
      p("A written confirmation should name the car type, date, pickup, destination, fare, what is included and the advance paid. Keep it, and keep the receipt for the balance. If your plan changes, message us before the travel day; the [terms and conditions](/terms-conditions) explain cancellations."),
      h3("What is normally extra"),
      p("Tolls, parking, state entry taxes, driver allowance on overnight trips, night charges and GST can each appear separately. Monument tickets, meals and hotels are never part of a car fare."),
    ],
  },
  {
    kind: "other",
    heading: "Safety and comfort on a long drive",
    blocks: [
      p("Wear seat belts, including in the back. Indian rules and habits differ from Canadian ones, so do not assume a child seat is provided; bring your own and check with us that it can be fitted."),
      p("Ask the driver to slow down or stop whenever you wish. A break every two or three hours helps both of you. Keep passports and jewellery on your person at stops, and share the car registration with family."),
      p("In an emergency dial **112**. Canadians can register with the Government of Canada's service for citizens abroad before travelling and should keep the contact details of the High Commission of Canada in New Delhi."),
    ],
  },
]

export const moreFaqs: InternationalPage["faqs"] = [
  { question: "What is an NRI taxi?", answer: "A car with driver booked from abroad, typically for pickup at Delhi Airport and a drive to the family's town in Punjab or nearby states." },
  { question: "What is the NRI taxi fare from Delhi to Jalandhar?", answer: "It is quoted on about 380 km from Delhi Airport at ₹11 per km for a sedan or ₹16 for an Innova Crysta, plus the car's return, tolls, taxes and allowance." },
  { question: "What is the Delhi to Amritsar taxi fare?", answer: "A one-way sedan is published at ₹8,896 and a two-day round trip at ₹13,024." },
  { question: "Do you provide taxi service in Jalandhar during our stay?", answer: "Yes, either a car kept with you from Delhi for several days or a local car for chosen days. Both are quoted in writing." },
  { question: "How do I book an India taxi from Toronto?", answer: "Send flight number, date, destination, passengers and bags on WhatsApp, receive a written quote and pay a 15% advance." },
  { question: "Do Canadians need a visa for India?", answer: "Yes, unless they hold a valid OCI card. Canada is eligible for the Indian e-Visa." },
  { question: "How much is the India e-Visa for Canadians?", answer: "The official tourist fees are US$25 for 30 days (US$10 April to June), US$40 for one year and US$200 for five years, plus a 3% bank charge." },
  { question: "What is the India e-Arrival Card?", answer: "An online arrival form completed within 72 hours before you reach India. It is separate from the visa." },
  { question: "Can my parents travel to Punjab alone by taxi?", answer: "Yes. Give us contacts in Canada and India, and the driver details are shared before the flight." },
  { question: "Should I fly from Delhi to Amritsar or drive?", answer: "Flying can suit a solo traveller with little luggage. Families with many bags often find one car from Delhi simpler." },
  { question: "How much is a Delhi taxi for one day?", answer: "A sedan is ₹2,000 and an Innova Crysta ₹3,500 for 8 hours and 80 km, with extras as stated in your quote." },
  { question: "When should we book for a December visit?", answer: "As soon as your flights are issued, particularly for larger vehicles." },
  { question: "Is night travel from Delhi to Punjab possible?", answer: "Yes. In winter fog the drive is slower, and resting near the airport first can be the better choice." },
  { question: "Do you provide child seats?", answer: "Do not assume one is available. Bring your own and ask us to confirm it can be fitted." },
  { question: "Can we stop at gurdwaras on the way?", answer: "Yes. Name them when booking so that the extra distance and time are included." },
  { question: "Can we keep the same driver for the whole visit?", answer: "We plan multi-day bookings with one driver where possible; it is confirmed in your booking." },
  { question: "Is GST included in the fare?", answer: "Only if your written quote says so." },
]
