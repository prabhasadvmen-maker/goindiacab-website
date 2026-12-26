import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ol, table, WA } from "./helpers"

// Extra sections for the New Zealand page. Visa fees checked on 26 December 2026 against the official
// e-Tourist fee list dated 8 September 2026 (indianvisaonline.gov.in).
type Section = InternationalPage["sections"][number]
const sec = (heading: string, ...paras: string[]): Section => ({ kind: "other", heading, blocks: paras.map((t) => p(t)) })

export const quickAnswers: Section = sec(
  "Quick answers for New Zealanders",
  "**How much is a private driver in India?** Outside the city it is ₹11 per km in a sedan, ₹14 in an Ertiga and ₹16 in an Innova Crysta. Driver allowance, tolls, parking, state tax and GST are written into your quote.",
  "**Do New Zealanders need a visa for India?** Yes. The official 30 day e-Tourist Visa is US$25 (US$10 from April to June), one year is US$40 and five years US$200, plus a 3% bank charge.",
  "**Can a driver meet a late flight at Delhi Airport?** Yes. Send your flight number on [WhatsApp](" + WA + ") and confirm with a 15% advance. The driver follows the arrival time."
)

export const moreSections: Section[] = [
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
          ["Mussoorie (290 km)", "about ₹3,190", "about ₹4,640"],
          ["Amritsar (460 km)", "about ₹5,060", "about ₹7,360"],
          ["Manali (540 km)", "about ₹5,940", "about ₹8,640"],
        ],
        "One-way distance multiplied by ₹11 or ₹16, for comparison only. The car's return, driver allowance, tolls, parking, taxes and GST are extra."
      ),
      p("A one-way booking costs more than the distance alone suggests, because the empty car has to get back to Delhi. Published examples: **Delhi to Agra one way ₹3,774**, a same-day return from **₹5,311**, and **Delhi to Amritsar one way ₹8,896** in a sedan."),
      p("When you compare companies, put the same items side by side. A low figure without tolls, state tax and the return leg is not a cheaper fare."),
    ],
  },
  {
    kind: "other",
    heading: "India visa from New Zealand: fees and timing",
    blocks: [
      table(
        ["e-Tourist Visa", "Official fee"],
        [["30 days, July to March", "US$25"], ["30 days, April to June", "US$10"], ["1 year", "US$40"], ["5 years", "US$200"]],
        "Official list dated 8 September 2026, plus a 3% bank charge. Checked on 26 December 2026. Fees are not refunded."
      ),
      p("Apply on [indianvisaonline.gov.in](https://indianvisaonline.gov.in/evisa/tvoa.html) at least four days before you arrive, and sooner if you can. Your passport should have six months of validity left. Read the New Zealand government's current travel advice as well. We are a taxi company and do not arrange visas."),
    ],
  },
  sec("Ten days, two weeks or three weeks",
    "With **10 days**, keep to Delhi, Agra and Jaipur and add Rishikesh. You will see mountains rising behind the river without spending days on hairpins.",
    "With **two weeks**, the monuments-then-mountains plan on this page works well. With **three weeks**, add Manali or Dharamshala, or go west into Rajasthan. Count honestly: the arrival day after a long flight and the departure day are not full touring days."),
  sec("Golden Triangle from New Zealand",
    "The classic loop of Delhi, Agra and Jaipur is about **750 km**, roughly ₹8,250 in sedan kilometres or ₹12,000 in an Innova Crysta before the extras and city running.",
    "Five or six days is comfortable. Avoid being in Agra on a Friday, when the Taj Mahal is closed. See the [Golden Triangle with private car](/golden-triangle-private-car-with-driver), the [5 day route](/golden-triangle-5-days) or the [6 day route](/golden-triangle-6-days)."),
  sec("Punjab and Amritsar for Indian-Kiwi families",
    "Many families fly Auckland to Delhi and finish the journey by road. **Chandigarh is about 260 km** and **Amritsar about 460 km**. A door-to-door car avoids a domestic check-in with six suitcases.",
    "Tell us the village or sector, the number of bags and who is travelling. An Innova Crysta suits grandparents and luggage; larger family groups can take a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi). See [Delhi to Amritsar](/delhi-to-amritsar-cab-service) and [Delhi to Chandigarh](/delhi-to-chandigarh-cab)."),
  sec("Rajasthan for a second week",
    "If forts and desert appeal more than mountains, turn west. Jaipur, Pushkar, Jodhpur and Udaipur make a clear line, with Jaisalmer for those who have extra days.",
    "Limit driving to about 300 km a day. Finishing in Udaipur and flying back to Delhi saves a long road day, although the car's return is still part of the quote. Winter is the pleasant season; from April the desert is very hot."),
  sec("Is self-drive a good idea?",
    "New Zealanders are used to road trips and campervans, and traffic keeps left in India too. The similarity ends there. Lanes are treated loosely, cattle and tractors share highways, and night driving brings unlit vehicles.",
    "We rent cars only **with a driver**. Once you add insurance, deposits, fuel and navigation stress to a self-drive plan, the difference is often smaller than expected, and you get to look out of the window."),
  sec("Late arrivals and the first night",
    "After one or two connections, you may land at midnight. Arrange the car and a hotel before you leave home. Aerocity, next to Terminal 3, is convenient if you want to sleep first.",
    "Ignore anyone who says your hotel has closed or a road is shut and offers to take you elsewhere. Check the number plate against the one we sent and ring your hotel yourself if in doubt."),
  sec("When to go, by New Zealand holidays",
    "**April school holidays** are hot in the plains but good for the hills. **July holidays** fall in the monsoon, so build in spare days and avoid tight mountain plans.",
    "**September and October holidays** are a fine window as the rains ease. **December and January** are pleasant for Agra and Rajasthan, though morning fog can slow the roads around Delhi and higher passes are often closed."),
  sec("Travelling with children",
    "Keep drives near four hours and stop every two. Forts, cycle rickshaws and riverbanks usually go down better than long museum visits.",
    "Child seats are not standard in Indian taxis, so bring a booster and tell us the ages. Pick a hotel with a pool now and then. A rest afternoon keeps everyone cheerful for the next stretch."),
  sec("Health and safety on the road",
    "See a travel doctor six to eight weeks before departure. Drink sealed or filtered water, carry rehydration salts and keep medicines in your hand luggage.",
    "Wear seat belts front and back, leave nothing valuable on show in a parked car and save the Indian emergency number **112**. If the driving style worries you, say so at once; a good driver will ease off."),
  sec("Money, phone and power",
    "Cash machines are common in cities; if one offers to charge you in New Zealand dollars, choose rupees. Small stalls and rickshaws prefer cash.",
    "An eSIM or local SIM keeps maps and WhatsApp working. India uses 230 volts, like New Zealand, but the sockets are different, so pack an adaptor."),
  {
    kind: "other",
    heading: "Questions to ask before you book",
    blocks: [
      h3("Get the answers in writing"),
      ol(
        "Is there a minimum number of kilometres per day?",
        "Are tolls, parking, state entry tax and GST included?",
        "What is the driver's daily allowance and night charge?",
        "What happens if we change the route mid-trip?",
        "Who do we call if something goes wrong?"
      ),
      p("Our conditions are set out in the [terms and conditions](/terms-conditions)."),
    ],
  },
  sec("Your first full day in Delhi",
    "Start gently with Humayun's Tomb in the morning, a drive past India Gate and a relaxed lunch. In the afternoon, choose the Qutub Minar or Gurdwara Bangla Sahib, where visitors are welcome.",
    "Old Delhi takes energy, so go in the morning, use a cycle rickshaw and agree where the car will collect you. The Red Fort and the Lotus Temple are closed on Mondays."),
  sec("Visiting the Taj Mahal",
    "Staying overnight in Agra lets you go at sunrise. Carry your passport and a small bag; food, tripods and many other items are not allowed inside.",
    "Cars stop at a distance from the gates, and you walk or take an electric cart for the last part. In winter the dome can be hidden by mist at first, so do not rush away."),
  sec("Working well with your driver",
    "Show your itinerary and hotel list on the first morning, say when you like to start and whether you want shopping stops. Confirm the next day each evening.",
    "Give the driver time to eat and sleep; a rested driver matters more than any extra sight. For a late night out, a local taxi back is sometimes the kinder choice."),
]

export const moreFaqs: InternationalPage["faqs"] = [
  { question: "How much is the India visa for New Zealanders?", answer: "US$25 for 30 days (US$10 from April to June), US$40 for one year and US$200 for five years, plus a 3% bank charge." },
  { question: "What does a Golden Triangle trip cost for transport?", answer: "About ₹8,250 in sedan kilometres or ₹12,000 in an Innova Crysta for 750 km, before driver allowance, tolls and taxes." },
  { question: "How far is Amritsar from Delhi?", answer: "About 460 km, usually eight to nine hours." },
  { question: "Can you drive us from Delhi Airport to a village in Punjab?", answer: "Yes. Send the village, the number of passengers and bags, and your flight number." },
  { question: "Can I hire a car without a driver?", answer: "Not from us. Our cars come with a driver." },
  { question: "How much is the advance?", answer: "15% confirms the booking." },
  { question: "Are the July school holidays a good time?", answer: "It is monsoon season. The trip can work with spare days and a plan that does not depend on mountain roads." },
  { question: "Do I need a power adaptor?", answer: "Yes. The voltage is similar, but the sockets differ." },
  { question: "Is two weeks enough for monuments and mountains?", answer: "Yes, if you keep to one hill area such as Rishikesh and Mussoorie." },
  { question: "Do you operate in South India?", answer: "We are based in Delhi and focus on Delhi and North India." },
  { question: "Can the driver meet a flight that lands at 2 am?", answer: "Yes. Send the flight number so the driver can follow the arrival time." },
]
