import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO } from "@/src/data/enUsCluster/photos"
import { WA } from "@/src/data/enUsCluster/shared"

// Visa facts and fees checked on 26 Dec 2026 against indianvisaonline.gov.in (instructions page and e-Tourist Visa fee PDF).
export const visa: ClusterPage = {
  slug: "india-visa-first-trip-guide-for-singaporeans",
  navTitle: "India visa and first trip guide for Singaporeans",
  navNote: "e-Visa fee, documents, timing and what to plan before you fly",
  metaTitle: "India Visa for Singaporeans 2026: e-Visa Fee & Steps",
  metaDescription: "India e-Visa for Singapore citizens: fees from US$10, documents, 4-day rule, e-Arrival card and first trip tips. Checked on the official portal.",
  h1: "India Visa for Singaporeans",
  h1Tagline: "e-Visa Fees, Steps and First Trip Guide",
  ctaHeading: "Visa sorted? Arrange your car in Delhi",
  primaryKeyword: "india visa for singaporean",
  intro: "Singapore passport holders need a visa before flying to India, and most leisure visitors use the online **e-Tourist Visa**. This guide explains the fee, the documents, the timing and the small steps people forget, then covers what to do once you land. Planning the ground part already? [Message us on WhatsApp](" + WA + ") with your dates.",
  quick: {
    q: "Do Singaporeans need a visa to visit India?",
    a: "**Yes.** Singapore citizens need a visa before travel. You can apply online for an **e-Tourist Visa** at indianvisaonline.gov.in, at least **4 days before you arrive**. The government fee for Singapore is **US$25** for the 30-day visa from July to March and **US$10** from April to June, plus a bank charge of about 3%. Your passport needs **six months of validity**.",
  },
  photos: [PHOTO.indiaGateIntl, PHOTO.airportSign, PHOTO.tajFamily],
  photoAt: [4, 9],
  sections: [
    {
      heading: "Who needs an India visa, and which one",
      blocks: [
        p("If you travel on a Singapore passport, you cannot simply arrive in India and get stamped in. You need permission before you board, and for holidays, family visits and short sightseeing trips the usual route is the electronic visa. You apply from home, pay online and receive an **Electronic Travel Authorisation (ETA)** by email. The actual visa is stamped in your passport by immigration when you land."),
        p("The e-Visa system has several categories. Most readers of this page need the tourist version. A [business visitor](/en-sg/delhi-business-travel-airport-transfer) attending meetings should apply for the e-Business Visa instead, because the purpose you declare should match what you will actually do. There are separate categories for medical treatment, conferences, students and transit. If your reason for travel is unusual, read the official instructions before choosing."),
        p("Two groups should stop and check further. Holders of an **OCI card** do not need a new tourist visa, though they still have an arrival form to complete. Singapore permanent residents who hold another country's passport are assessed by that passport, not by their Singapore residency, so the fee and even the eligibility may differ from what you read here."),
        table(
          ["Your situation", "What usually applies"],
          [
            ["Singapore citizen on holiday", "e-Tourist Visa (30 days, 1 year or 5 years)"],
            ["Visiting family or attending a wedding", "e-Tourist Visa"],
            ["Business meetings", "e-Business Visa"],
            ["OCI card holder", "No new tourist visa; travel on your OCI and passport"],
            ["Singapore PR with another passport", "Rules of your passport's country"],
          ],
          "General guide only. The official portal decides which category fits your trip."
        ),
      ],
    },
    {
      heading: "India e-Visa fee for Singapore passport holders",
      blocks: [
        p("The Indian government sets a different e-Visa fee for each nationality. The table below shows the e-Tourist Visa amounts listed for **Singapore** in the official fee schedule when we checked it on 26 December 2026. Fees are quoted in US dollars."),
        table(
          ["e-Tourist Visa", "Government fee for Singapore", "Entries"],
          [
            ["30 days, arriving April to June", "US$10", "Multiple"],
            ["30 days, arriving July to March", "US$25", "Multiple"],
            ["1 year", "US$25", "Multiple"],
            ["5 years", "US$200", "Multiple"],
          ],
          "Bank transaction charges of about 3% are added. Fees are not refunded. Confirm the current amount on indianvisaonline.gov.in before paying."
        ),
        h3("The one-year visa is worth a second look"),
        p("At the time of checking, the one-year e-Tourist Visa for Singapore cost the same as the 30-day visa in the July to March period. If there is any chance you will return within twelve months, for a second wedding, a parent's birthday or a trip you keep postponing, the longer option deserves a look. Note one difference in how the dates are counted: the one-year visa runs from the **date it is granted**, while the 30-day visa runs from your **first entry** into India."),
        h3("Beware of look-alike websites"),
        p("Search results for an India visa are crowded with private agencies whose pages look official. Some add a large service charge to the government fee, and a few promise an \"emergency\" or \"express\" approval. The government portal states plainly that it does not charge any extra fee for faster processing. If you prefer to pay an agent for help, that is your choice, but know that it is optional. The official address ends in **gov.in**."),
      ],
    },
    {
      heading: "How to apply for the India e-Visa from Singapore",
      blocks: [
        p("The form is not difficult, but it is long and unforgiving about small errors. Set aside twenty to thirty quiet minutes, have your passport beside you, and do it on a laptop rather than a phone if you can."),
        ol(
          "Open **indianvisaonline.gov.in** and choose the e-Visa application.",
          "Select your nationality, passport type, port of arrival, date of birth, email address and expected arrival date.",
          "Choose the visa type: e-Tourist (30 days, 1 year or 5 years) or e-Business.",
          "Fill in personal, passport and family details exactly as they appear on your documents.",
          "Upload a recent photograph and a clear scan of your passport's bio page in the formats the site asks for.",
          "Pay the fee by card or the listed payment method and note your application ID.",
          "Wait for the status email, then check that it says **GRANTED** before you travel.",
          "Print the ETA and carry it with your passport."
        ),
        h3("Timing: the 4-day rule and the 120-day window"),
        p("For e-Tourist applications the official instructions ask you to apply **at least 4 days before your arrival**, and you may apply as early as **120 days** ahead. Four days is a floor, not a target. If a scan is rejected, you will be asked to upload it again, and that costs time. We suggest applying two to four weeks before you fly, which also leaves room around public holidays."),
        h3("Common mistakes that delay approval"),
        ol(
          "Typing the passport number with a letter O where it should be a zero.",
          "Entering names in a different order from the passport.",
          "Uploading a photo with a shadow, a patterned background or glasses glare.",
          "Scanning the passport page with the bottom code lines cut off.",
          "Choosing an arrival airport that is not on the authorised list, then changing flights."
        ),
      ],
    },
    {
      heading: "Documents and passport checks before you apply",
      blocks: [
        p("Check the passport first. It must have at least **six months of validity** when you apply and **two blank pages** for immigration stamps. A passport that expires seven months from now may pass today and fail after a postponed trip, so renew early if you are close."),
        table(
          ["Item", "Why you need it"],
          [
            ["Passport with 6+ months validity", "Required at the time of application"],
            ["Two blank pages", "For immigration stamps"],
            ["Passport-style photo (digital)", "Uploaded with the form"],
            ["Scan of passport bio page", "Uploaded with the form"],
            ["Return or onward ticket", "Travellers are expected to hold one"],
            ["Printed ETA", "Shown at check-in and at Indian immigration"],
            ["Hotel or host address in India", "Asked on the form and on arrival"],
          ],
          "Based on the official e-Visa instructions; the portal may ask for more for some categories."
        ),
        p("Each traveller needs a separate application and a separate passport, including children. A child listed only on a parent's passport cannot use the e-Visa. Diplomatic and official passport holders are not eligible for this route."),
      ],
    },
    {
      heading: "What the e-Visa allows, and what it does not",
      blocks: [
        p("A 30-day e-Tourist Visa gives you thirty days counted from your first entry, with multiple entries. That suits a Delhi trip with a side visit to a neighbouring country and a return. The one-year and five-year versions also allow multiple entries, with a condition: the total time spent in India should not exceed **180 days in a calendar year**."),
        p("An e-Visa cannot be extended and cannot be converted into a different visa inside India. It is also not valid for visiting **protected, restricted or cantonment areas**. Ordinary tourist places such as Delhi, Agra, Jaipur, Amritsar, Rishikesh and Varanasi are not a concern (see our [Golden Temple guide](/en-sg/golden-temple-amritsar-trip) and [Char Dham guide](/en-sg/char-dham-yatra-from-singapore)), but some border regions need extra permits, so ask before planning a remote mountain route."),
        p("On arrival, immigration officers capture your biometrics. Queues are longest when several international flights land together, often late at night. Keep your printed ETA, return ticket and first address within easy reach rather than at the bottom of a cabin bag."),
      ],
    },
    {
      heading: "The e-Arrival card: a separate step many people miss",
      blocks: [
        p("The visa and the arrival card are two different things. Foreign visitors and OCI card holders can complete the **e-Arrival card** online within **72 hours before arrival** in India, on the government sites or the official Indian Visa Su-Swagatam app. It records arrival information and does not replace a visa."),
        ol(
          "Apply for the e-Visa weeks ahead.",
          "Receive the granted ETA and print it.",
          "Within 72 hours of landing, fill in the e-Arrival card.",
          "Board with passport, printed ETA and return ticket.",
          "At Delhi Terminal 3, clear immigration, collect bags and walk out to meet your driver."
        ),
        p("India now also asks every passenger for the free **Air Suvidha** health form. Our [India e-Arrival Card walkthrough](/blog/india-e-arrival-card) covers both forms field by field."),
        p("A simple habit helps: set a phone reminder for three days before departure that says \"e-Arrival card and send flight number to driver\". Both take a few minutes and remove two sources of stress at once."),
      ],
    },
    {
      heading: "Flights from Changi to Delhi and the time difference",
      blocks: [
        p("Delhi is served directly from Singapore, with a flight of roughly five and a half to six hours. India runs **2 hours 30 minutes behind Singapore**. An evening flight therefore feels short on the clock and lands late at night in Delhi, when your body thinks it is even later. Morning departures arrive around midday and give you a gentle first afternoon."),
        table(
          ["When it is", "Time in Delhi"],
          [
            ["8:00 AM in Singapore", "5:30 AM"],
            ["12:00 noon in Singapore", "9:30 AM"],
            ["6:00 PM in Singapore", "3:30 PM"],
            ["11:00 PM in Singapore", "8:30 PM"],
          ],
          "India does not change its clocks for summer, so the gap stays the same all year."
        ),
        p("Jet lag is mild from Singapore, which is one reason a long weekend works. The bigger risk is planning an early Taj Mahal start the morning after a midnight landing. If your flight arrives after 11 PM, keep the first morning free."),
      ],
    },
    {
      heading: "Best time to visit India from Singapore",
      blocks: [
        p("Singapore residents are used to warmth and humidity all year. North India swings much further, from foggy winter mornings to fierce early summer heat. Choose the month according to what you can comfortably wear and walk in."),
        table(
          ["Months", "North India weather", "Good for"],
          [
            ["October to early November", "Warm days, pleasant evenings", "First visits, Golden Triangle, weddings"],
            ["Mid November to January", "Cool to cold, fog and smog possible", "Sightseeing with layers; allow for delays"],
            ["February to March", "Mild and clear", "Taj Mahal, Rajasthan, gardens"],
            ["April to June", "Very hot, often above 40°C", "Hill stations; lower 30-day visa fee"],
            ["July to September", "Monsoon, humid, green", "Fewer crowds; check mountain roads"],
          ],
          "General seasonal pattern; actual weather varies year to year."
        ),
        p("School holidays shape many Singapore family trips. June holidays fall in the hottest part of the Indian year, so plan outdoor sights for early mornings or head to the hills. The year-end break is popular but cold in Delhi at night, around 5 to 8°C, which surprises children who own no warm clothes. Pack a proper jacket and closed shoes."),
      ],
    },
    {
      heading: "Health, money and phone: first-trip basics",
      blocks: [
        h3("Health"),
        p("Speak to a doctor or travel clinic a few weeks before you go about vaccinations and your own medical history. Drink sealed or filtered water, be choosy about raw food on the first days and carry any regular medicine in its original packaging with a prescription. Buy travel insurance that covers hospital treatment."),
        h3("Money"),
        p("The currency is the Indian rupee. Large hotels and many shops take international cards, and UPI is everywhere, though setting it up as a visitor takes extra steps. Carry small notes for tips, parking attendants and roadside tea. Tell your bank you are travelling so that a card payment in India is not blocked."),
        h3("Phone and internet"),
        p("A roaming plan from your Singapore provider is the simplest option for a short trip. Local SIM cards need identification and may take some hours to activate. Whichever you choose, make sure **WhatsApp** works when you land, because drivers and hotels in India rely on it. Delhi Airport offers Wi-Fi, but do not count on it for your first message."),
        h3("Electricity"),
        p("India mostly uses round-pin plugs (types C, D and M) at 230 V. Singapore's square three-pin type G plugs will not fit many sockets, so bring an adapter."),
      ],
    },
    {
      heading: "Getting around after you land",
      blocks: [
        p("The first ninety minutes set the tone of a trip. You have just cleared immigration, your phone may still be searching for a network, and people outside arrivals are offering rides. This is why many visitors from Singapore, used to orderly taxi queues at Changi, book a car before flying."),
        table(
          ["Option", "Works well for", "Watch out for"],
          [
            ["Pre-booked car with driver", "Late arrivals, families, luggage, multi-day trips", "Book in advance and share your flight number"],
            ["Airport prepaid taxi", "Simple solo trip to one address", "Queues at busy hours; vehicle varies"],
            ["App cab", "Travellers with data and an Indian-friendly payment method", "Pickup point can be confusing at night"],
            ["Metro Airport Express", "Light luggage, daytime, central Delhi", "Does not run all night"],
          ],
          "Choose by arrival time and luggage as much as by price."
        ),
        p("For a private car, our [airport taxi in Delhi](/airport-taxi-in-delhi) page explains pickups, and the [Delhi taxi with driver for Singapore travellers](/en-sg/private-car-with-driver-delhi-india) page covers hourly and outstation rates in full."),
      ],
    },
    {
      heading: "A sample first trip: five days from Singapore",
      blocks: [
        p("Here is a realistic outline for a first visit built around one long weekend and two days of leave. It avoids back-to-back long drives and keeps the Taj Mahal away from Friday, when it is closed."),
        table(
          ["Day", "Plan", "Drive"],
          [
            ["1", "Land in Delhi, transfer to hotel, rest", "30–60 minutes"],
            ["2", "Old Delhi, Humayun's Tomb, India Gate", "Local, 8 hours"],
            ["3", "Early start to Agra: Taj Mahal and Agra Fort, stay overnight or return", "3–4 hours each way"],
            ["4", "Qutub Minar, shopping, family visit or a free afternoon", "Local"],
            ["5", "Departure transfer to Terminal 3", "Allow extra time"],
          ],
          "A suggested plan, not a fixed package. Move days around your flights and the Friday closure."
        ),
        p("With more time, add Jaipur to complete the classic loop: see our [Golden Triangle guide for Singapore travellers](/en-sg/golden-triangle-tour-with-driver-from-singapore). If the Taj Mahal is your only must-see, read the [Delhi to Taj Mahal day trip guide](/en-sg/taj-mahal-day-trip-from-delhi). To understand what the car costs before you commit, see [private driver cost in India](/en-sg/private-driver-in-india-cost)."),
      ],
    },
    {
      heading: "Singaporeans of Indian origin: family trips and OCI",
      blocks: [
        p("Many journeys from Singapore to India are not holidays in the usual sense. There is a cousin's wedding, a temple visit a grandparent has waited years for, or paperwork at a family home. These trips carry their own planning questions."),
        p("If you hold an **OCI card**, travel with both the card and the passport it is linked to, and check that your details are current with the authorities after renewing a passport. If you do not have OCI and are visiting relatives, the e-Tourist Visa is the usual route for a social visit; do not use it for work."),
        p("Wedding weeks in Delhi NCR involve several venues and late finishes. A car kept on standby is easier than calling a cab after each function, and elders appreciate a driver who knows where to wait. For long drives to Punjab, Uttar Pradesh or [Rajasthan](/en-sg/jaipur-rajasthan-road-trip), the same car and driver can stay with you from start to finish."),
      ],
    },
    {
      heading: "If something goes wrong with your visa",
      blocks: [
        p("Most applications pass without trouble, but it helps to know what to do when one does not. The first rule is to check your email and the status page before assuming the worst. A request to re-upload a photo or passport scan is common and easy to fix, provided you notice it in time."),
        table(
          ["Problem", "What to do"],
          [
            ["Asked to re-upload a document", "Use the re-upload option on the portal and send a sharper file"],
            ["Payment deducted but status unpaid", "Wait a couple of hours, then use the verify payment option before paying again"],
            ["Status still under process close to travel", "Check the portal and contact the e-Visa helpdesk listed there"],
            ["Typo noticed after submitting", "Contact the helpdesk; do not assume immigration will overlook it"],
            ["New passport after visa was granted", "Look at the portal's ETA transfer service and carry both passports if advised"],
            ["Application refused", "Read the reason and check with the Indian High Commission in Singapore"],
          ],
          "Keep your application ID and payment receipt until you are home."
        ),
        p("Do not buy non-refundable hotels for a trip that starts in a few days until the visa shows as granted. If your flights are already fixed, apply the same day you book them. The visa fee is paid for processing, so it is not returned if you cancel your journey or if the application is refused."),
        p("For our part, a car booking can usually be moved to new dates if you tell us early. Ask for the change and cancellation terms in writing when you book, so that a delayed visa does not turn into a second problem."),
      ],
    },
    {
      heading: "Travelling with children and older parents",
      blocks: [
        p("Family groups from Singapore often span three generations. The visa steps are the same for each person, but the practical planning is different."),
        h3("Children"),
        p("Apply separately for every child, using the child's own passport. Check expiry dates carefully, because children's passports may run for a shorter period than you remember. On the road, plan a break every two to three hours, carry snacks they already know and ask for a car with enough room that nobody sits with a suitcase at their feet."),
        h3("Older parents"),
        p("Elders may find the arrival queue and the first long drive the hardest parts. Request a wheelchair from the airline in advance if walking through Terminal 3 will be difficult. For the road, a higher vehicle such as the Innova Crysta is easier to step into than a low sedan. Keep medicines, prescriptions and a doctor's note in hand luggage, not in the trunk."),
        p("If part of the family arrives on a different flight, send us both flight numbers. Separate pickups timed to each landing are simpler than asking the first group to wait for hours at the airport."),
      ],
    },
    {
      heading: "Before you fly: a one-page checklist",
      blocks: [
        ol(
          "Passport valid for six months or more, with two blank pages.",
          "e-Visa status shows GRANTED and the ETA is printed.",
          "e-Arrival card completed within 72 hours of landing.",
          "Return ticket and first night's address saved offline.",
          "Travel insurance bought and policy number noted.",
          "Roaming or SIM plan arranged; WhatsApp working.",
          "Plug adapter, warm layer for winter, sun protection for summer.",
          "Flight number sent to your driver; pickup point confirmed."
        ),
      ],
    },
  ],
  faqs: [
    { question: "Is there visa on arrival in India for Singaporeans?", answer: "Do not plan on it. The usual route for a Singapore citizen is to apply online for an e-Visa before flying. Check the official portal and the Indian High Commission for any special arrangement that may apply to you." },
    { question: "How much is the India visa for a Singaporean?", answer: "For the 30-day e-Tourist Visa, US$25 for July to March and US$10 for April to June. One year is US$25 and five years is US$200, plus about 3% bank charges. These were the official figures on 26 December 2026." },
    { question: "How long does India e-Visa processing take?", answer: "The official instructions ask you to apply at least 4 days before arrival. Allow two to four weeks so that a rejected photo or scan does not put your trip at risk." },
    { question: "How early can I apply for the India e-Visa?", answer: "You can apply up to 120 days before your proposed date of travel." },
    { question: "Does the 30-day e-Visa start from the date of issue?", answer: "No. The official FAQ states that the 30-day e-Tourist Visa is valid for 30 days from your first arrival in India. Your first arrival must fall between the date of issue and expiry of the ETA. The one-year and five-year visas count from the date of grant." },
    { question: "Can I extend an India e-Visa?", answer: "No. The e-Visa cannot be extended or converted into another visa inside India." },
    { question: "Do children need their own India visa?", answer: "Yes. Every traveller needs a separate application and passport. The e-Visa is not available to a child endorsed only on a parent's passport." },
    { question: "Can I use a tourist e-Visa for business meetings?", answer: "Choose the e-Business Visa for business activity. The purpose on your application should match what you do in India." },
    { question: "What is the time difference between Singapore and India?", answer: "India is 2 hours 30 minutes behind Singapore all year." },
    { question: "Do you help with the visa application?", answer: "No. Go India Cab is a Delhi taxi company and does not process visas. Apply on the official government portal; we take care of the car and driver." },
  ],
  related: ["golden-triangle-tour-with-driver-from-singapore", "taj-mahal-day-trip-from-delhi", "private-driver-in-india-cost"],
}
