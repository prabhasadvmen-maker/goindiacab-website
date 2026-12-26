import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ol, table, WA } from "./helpers"

// Extra sections for the Australia page. Visa fees checked on 26 December 2026 against the official
// e-Tourist fee list dated 8 September 2026 (indianvisaonline.gov.in).
export const quickAnswers: InternationalPage["sections"][number] = {
  kind: "other",
  heading: "Quick answers for Australians",
  blocks: [
    p("**How much is a private driver in India?** Outstation rates are ₹11 per km in a sedan, ₹14 in an Ertiga and ₹16 in an Innova Crysta. Driver allowance, tolls, parking, state tax and GST are shown in your written quote."),
    p("**Do Australians need a visa for India?** Yes. The official 30 day e-Tourist Visa is US$25 (US$10 from April to June), one year is US$40 and five years US$200, plus a 3% bank charge."),
    p("**Can a driver meet me at Delhi Airport?** Yes. Send your flight number on [WhatsApp](" + WA + ") and confirm with a 15% advance; the driver follows the arrival time."),
  ],
}

export const moreSections: InternationalPage["sections"] = [
  {
    kind: "other",
    heading: "Delhi taxi price list for popular trips",
    blocks: [
      table(
        ["From Delhi", "Sedan", "Crysta"],
        [
          ["Agra (230 km)", "about ₹2,530", "about ₹3,680"],
          ["Rishikesh (240 km)", "about ₹2,640", "about ₹3,840"],
          ["Chandigarh (260 km)", "about ₹2,860", "about ₹4,160"],
          ["Jaipur (280 km)", "about ₹3,080", "about ₹4,480"],
          ["Ludhiana (320 km)", "about ₹3,520", "about ₹5,120"],
          ["Shimla (350 km)", "about ₹3,850", "about ₹5,600"],
          ["Amritsar (460 km)", "about ₹5,060", "about ₹7,360"],
          ["Manali (540 km)", "about ₹5,940", "about ₹8,640"],
        ],
        "Approximate one-way distance multiplied by ₹11 or ₹16 per km, for comparison only. It is not the final fare: the car's return, driver allowance, tolls, taxes and parking are added."
      ),
      p("A one-way booking still brings the car back to Delhi, so the quoted fare is higher than the mileage figure. Published examples are **Delhi to Agra ₹3,774 one way**, a same-day Agra return from **₹5,311**, and **Delhi to Amritsar ₹8,896 one way** or ₹13,024 as a two-day round trip in a sedan."),
      p("When comparing companies, put the same items side by side: return, tolls, state tax, driver nights, parking and GST. A price that leaves them out is not cheaper."),
    ],
  },
  {
    kind: "other",
    heading: "India visa for Australians: fees and steps",
    blocks: [
      table(
        ["e-Tourist Visa", "Official fee"],
        [
          ["30 days, July to March", "US$25"],
          ["30 days, April to June", "US$10"],
          ["1 year", "US$40"],
          ["5 years", "US$200"],
        ],
        "Official list dated 8 September 2026, plus a 3% bank charge. Checked 26 December 2026; fees are not refunded."
      ),
      ol(
        "Check your passport has six months' validity from arrival and two blank pages.",
        "Apply at [indianvisaonline.gov.in](https://indianvisaonline.gov.in/evisa/tvoa.html), at least four days before arrival and preferably weeks ahead.",
        "Upload a recent photograph and your passport's photo page.",
        "Pay, save the application ID and print the approval.",
        "Complete the e-Arrival Card online within 72 hours before you land."
      ),
      p("Look for **.gov.in** in the address; many look-alike sites charge extra. Read the current advice on Smartraveller before you book flights. Go India Cab is a taxi company and does not process visas."),
    ],
  },
  {
    kind: "other",
    heading: "Which visa suits your trip",
    blocks: [
      p("A two or three week holiday fits the 30 day visa. Long independent travellers who plan to go into Nepal and come back, or who expect to return for a wedding later in the year, often prefer the one year visa. It costs little more than a single 30 day approval in the July to March period."),
      p("Each visa type has its own stay limits and conditions, so read your approval. The 30 day visa cannot be extended. If any part of your journey is work, study, research or journalism, a tourist visa is the wrong category; ask the High Commission of India before applying."),
    ],
  },
  {
    kind: "other",
    heading: "Golden Triangle tour from Australia by private car",
    blocks: [
      p("For a first visit, Delhi, Agra and Jaipur make the classic **Golden Triangle**. The loop is about **750 km**, which is roughly ₹8,300 of sedan mileage or ₹12,000 in an Innova Crysta before the extras. Give it five or six days if you can."),
      table(
        ["Day", "Plan"],
        [
          ["1", "Old and New Delhi"],
          ["2", "Drive to Agra, Agra Fort at sunset"],
          ["3", "Taj Mahal at sunrise, Fatehpur Sikri, on to Jaipur"],
          ["4", "Amber Fort, City Palace, Jantar Mantar"],
          ["5", "Hawa Mahal and bazaars, return to Delhi"],
        ],
        "A sample five day route. Keep Friday out of Agra."
      ),
      p("We supply the car and driver, not a package: you book hotels, tickets and guides. See [Golden Triangle with a private car](/golden-triangle-private-car-with-driver), the [5 day route](/golden-triangle-5-days) and the [6 day route](/golden-triangle-6-days)."),
    ],
  },
  {
    kind: "other",
    heading: "India tour packages from Australia, or your own plan?",
    blocks: [
      p("Searches for India tour packages from Australia bring up escorted trips with flights, hotels and a guide in one price. They suit travellers who want everything arranged and like company. The trade-off is fixed departure times and stops picked by someone else."),
      p("The other way is to book your own flights and rooms and hire a car with driver. You decide when to leave, how long to stay at the fort and whether to skip the shop. It takes more planning, and there is no package protection from us, so buy good travel insurance and choose flexible room rates."),
      p("A middle path works for many: plan the first and last nights yourself, send us a rough list of places and let us suggest the order and the driving days."),
    ],
  },
  {
    kind: "other",
    heading: "Rajasthan beyond Jaipur",
    blocks: [
      p("With ten days or more, continue from Jaipur to Pushkar, Jodhpur and Udaipur, or push west to Jaisalmer and the desert. Distances are long, so each new city is most of a day in the car with a stop for lunch."),
      p("A sensible loop avoids backtracking: enter Rajasthan by Jaipur and leave from Udaipur by air, or return through Pushkar. We price the road sections only, and you fly the long leg if that suits. Winter is the comfortable season; from April the desert is fierce."),
    ],
  },
  {
    kind: "other",
    heading: "Delhi to Amritsar and Chandigarh",
    blocks: [
      p("Indian-Australian families often head north from the airport. **Chandigarh** is about four and a half to five and a half hours away, **Ludhiana** around six and **Amritsar** eight to nine, longer in winter fog. See [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab), [Delhi to Ludhiana cab](/delhi-to-ludhiana-cab-service) and [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service)."),
      p("Send the village, district and a map pin for rural addresses, with the number of a relative who will be waiting. For the Golden Temple, stay at least one night; a same-day dash from Delhi means eighteen hours on the road."),
    ],
  },
  {
    kind: "other",
    heading: "Delhi to Rishikesh and the yoga trail",
    blocks: [
      p("Rishikesh draws Australians for yoga courses, ashram stays and rafting. The drive from Delhi is usually six to seven hours. Haridwar, about half an hour short of it, holds the evening Ganga Aarti at Har Ki Pauri, which is easy to include on the way."),
      p("Meat and alcohol are not served in the holy areas of these towns. If you stay a fortnight on a course, book a drop and a later pickup rather than keeping a car waiting. See [Delhi to Haridwar taxi](/delhi-to-haridwar-cab-service) and [Delhi to Rishikesh](/delhi-to-rishikesh-cab)."),
    ],
  },
  {
    kind: "other",
    heading: "Delhi Airport taxi: avoiding the common tricks",
    blocks: [
      p("Arrivals can be confronted by touts who say a hotel has closed, a road is blocked or your booking was cancelled, and then steer them elsewhere. A pre-booked car gives you a name, a phone number and a registration to check against."),
      ol(
        "Ignore unsolicited offers inside and outside the terminal.",
        "Match the number plate with the one sent to you.",
        "If told your hotel is shut, phone it yourself.",
        "Keep your passport with you.",
        "Message us if anything does not match."
      ),
      p("Flights from Australia often land late. Your driver tracks the arrival time, and Aerocity hotels near Terminal 3 make an easy first night."),
    ],
  },
  {
    kind: "other",
    heading: "Private driver in India: what to check before you book",
    blocks: [
      p("Travellers usually look for reviews before trusting a driver for a fortnight, and they should. Read for detail: punctuality, how the car was maintained, whether extra charges appeared and how the company responded when something went wrong."),
      h3("Questions worth asking"),
      ol(
        "Is the car commercially registered for tourists, and how old is it?",
        "What is the minimum distance charged per day?",
        "Which items are outside the fare?",
        "Can the plan change on the road, and at what cost?",
        "Who do I call if there is a problem with the driver?"
      ),
      p("Ask for answers in writing. It is far easier to settle a question from a message than from memory at the end of a trip."),
    ],
  },
  {
    kind: "other",
    heading: "What your driver does and does not do",
    blocks: [
      p("Your driver drives, looks after the car, helps with bags and suggests places to stop. He knows the roads and the parking at most monuments. He is not a licensed guide and normally waits outside while you explore."),
      p("Say early if you would rather not visit shops, since some traders reward drivers for bringing visitors. Agree each evening on the next day's start, and give him time for meals and rest. A tired driver is a risk to everyone in the car."),
    ],
  },
  {
    kind: "other",
    heading: "Tipping and daily costs",
    blocks: [
      p("Tipping is optional. Many travellers hand the driver something at the end of a multi-day trip, choosing an amount according to the service. Small notes are useful for porters, shoe keepers and guides."),
      p("Beyond the car, budget for rooms, meals, monument tickets, guides, flights within India and a margin for surprises. Cards work at larger hotels and shops; carry cash for small towns and highway stalls."),
    ],
  },
  {
    kind: "other",
    heading: "Health and safety on the road",
    blocks: [
      p("See a travel doctor six to eight weeks before departure about vaccinations. Drink sealed or filtered water and eat food cooked fresh. Carry any prescriptions in your hand luggage, along with motion sickness tablets if hill roads bother you."),
      p("Wear seat belts front and back, avoid long highway drives after dark and keep valuables out of sight in the parked car. The emergency number in India is **112**."),
    ],
  },
  {
    kind: "other",
    heading: "Booking from Australia: timing and payment",
    blocks: [
      p("A message sent from Sydney or Melbourne in your afternoon reaches our morning. Perth is closest to Indian time. Book once flights are issued; December, January and the school holidays fill early."),
      p("Fares are in rupees. Your bank sets the Australian dollar amount and may add an international transaction fee, so check your card's terms. Read our [terms and conditions](/terms-conditions) for changes and cancellations."),
    ],
  },
  {
    kind: "other",
    heading: "A sample first day after landing",
    blocks: [
      p("Suppose your flight arrives in the evening. The driver takes you to your hotel and you sleep. Next morning starts gently at Humayun's Tomb, followed by India Gate and lunch, with Gurdwara Bangla Sahib or the Qutub Minar in the afternoon."),
      p("Keep long drives for the second or third day. Delhi's traffic is slow and monuments are spread out, so four stops in a day are plenty. Several major sights close on Mondays; we check the order against your dates."),
    ],
  },
  {
    kind: "other",
    heading: "Packing for a North India road trip",
    blocks: [
      p("Take light cotton for the plains, a warm layer for winter mornings and the hills, shoes that slip off easily at temples and a scarf to cover your head. India uses 230 volts, like Australia, but the sockets are different, so bring an adapter."),
      p("Soft bags pack more easily into a boot than rigid cases. Keep water, sunscreen, tissues and a phone charger within reach in the cabin, and leave room for what you buy in Jaipur."),
    ],
  },
  {
    kind: "other",
    heading: "Travelling with children or older parents",
    blocks: [
      p("Plan shorter days, with a break every two hours. Forts involve slopes and steps, so ask about vehicle access at Amber and wheelchairs at the Taj Mahal. An Innova Crysta gives more room to stretch."),
      p("We cannot promise a child seat. Bring your own and tell us its type. Older parents travelling alone to see relatives can be met at arrivals; give us their names and a family contact in India."),
    ],
  },
  {
    kind: "other",
    heading: "What to send us for a quote",
    blocks: [
      p("A useful first message holds your arrival date and flight, the number of travellers, the number of large bags, the places you want to see and roughly how many days you have. Add anything that matters to you, such as no early starts, a driver comfortable in English or a slower pace for an older parent."),
      p("From that we can suggest a car, an order of cities and a fare with the inclusions listed. Nothing is fixed until you have read it and paid the advance, so ask as many questions as you like before then."),
    ],
  },
]

export const moreFaqs: InternationalPage["faqs"] = [
  { question: "Do Australians need a visa for India?", answer: "Yes, unless they hold a valid OCI card. Most tourists apply for the e-Visa online." },
  { question: "How much is an India visa for Australians?", answer: "US$25 for 30 days (US$10 April to June), US$40 for one year and US$200 for five years, plus a 3% bank charge." },
  { question: "What is the taxi fare from Delhi to Agra?", answer: "A published one-way sedan fare is ₹3,774, and a same-day return starts at ₹5,311." },
  { question: "How much is a Golden Triangle trip by private car?", answer: "About 750 km, so roughly ₹8,300 of sedan mileage, plus local driving, driver allowance, tolls, taxes and GST." },
  { question: "Do you sell India tour packages from Australia?", answer: "No. We provide a car and driver; you book flights, hotels and tickets." },
  { question: "What is the taxi rate per km in Delhi for outstation trips?", answer: "₹11 for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta." },
  { question: "How long is the drive from Delhi to Jaipur?", answer: "Usually five to six hours." },
  { question: "How long is the drive from Delhi to Amritsar?", answer: "Usually eight to nine hours, longer in fog." },
  { question: "Can you collect us from Delhi Airport late at night?", answer: "Yes. Share the flight number and the driver tracks the arrival." },
  { question: "Is a child seat available?", answer: "Do not assume so. Bring your own and tell us its type." },
  { question: "How much advance is needed?", answer: "15% confirms the booking." },
  { question: "Do you operate in Mumbai, Goa or Kerala?", answer: "Our company is based in Delhi and focuses on Delhi and North India. Ask before planning a trip elsewhere." },
]
