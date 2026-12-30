import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type AePage } from "./shared"

// Checked on 29 December 2026 against indembassyuae.gov.in (visa on arrival, general guidelines, notice of 5 July 2026),
// cgidubai.gov.in, indianvisaonline.gov.in/evisa/tvoa.html and the e-Tourist fee list dated 8 September 2026.
// Dirham figures: US$1 = AED 3.6725; ₹25.30 per AED.
// Keywords: Google Keyword Planner, United Arab Emirates, December 2026.
export const visa: AePage = {
  slug: "india-visa-for-uae-residents",
  navTitle: "India visa for UAE residents",
  navNote: "Who needs a visa, official fees in dirhams, e-Visa steps and visa on arrival for Emiratis",
  metaTitle: "India Visa for UAE Residents 2027: Fees, e-Visa and Cab",
  metaDescription: "India visa from the UAE in 2027: e-Visa fees, documents, visa on arrival for Emiratis, and a Delhi airport cab rate list for your first day in India.",
  h1: "India Visa from Dubai 2027",
  h1Tagline: "Fees and Delhi Airport Cab",
  h1Plain: true,
  h1Stacked: true,
  guide: true,
  primaryKeyword: "india visa for uae residents",
  ctaHeading: "Visa ready? Book your car in Delhi",
  intro: "Applying for an **India visa from Dubai**? Your Emirates ID does not decide the rule, your **passport** does. This guide explains the **Indian visa for UAE residents** and for Emiratis: who needs one, the **India e-Visa**, visa on arrival, fees in dirhams, documents and steps. We checked it against official sources on **29 December 2026**.",
  quick: {
    q: "Do UAE residents need a visa for India?",
    a: "**Indian passport holders do not. Most other UAE residents do.** Many nationalities can apply online for an **e-Tourist Visa: US$25 for 30 days, or US$10 from April to June**, plus a 3% bank charge. **UAE nationals** who already held an Indian visa in the past can also get a **visa on arrival for ₹2,000**. Apply at least **4 days before you land**, only at **indianvisaonline.gov.in**.",
  },
  hero: {
    src: "/uae/couple-taj-mahal-agra-flower-garden.webp", width: 1400, height: 1000,
    caption: "A visit to the Taj Mahal, Agra",
    alt: "Couple holding hands in front of the flower garden and the Taj Mahal in Agra",
  },
  sections: [
    S("Indian visa for UAE residents: find your passport",
      table(
        ["Your passport or status", "What you need for a holiday"],
        [
          ["Indian passport", "No visa and no e-Arrival Card"],
          ["Foreign passport with a valid OCI card", "No visa. Carry both documents"],
          ["UAE passport, held an Indian visa before", "Visa on arrival or e-Visa"],
          ["UAE passport, never held an Indian visa", "e-Visa or regular visa"],
          ["Philippines, UK, Jordan, South Africa, USA and many more", "e-Visa or regular visa"],
          ["A passport that is not on the e-Visa list", "Regular (paper) visa"],
          ["Pakistani passport or Pakistani origin", "Regular visa only, with a longer check"],
        ],
        "A general guide. Officers decide each case, so confirm yours on the official websites."
      ),
      "Read the table by **nationality**, not by where you live. A Filipino nurse in Sharjah and a Filipino teacher in Manila follow the same e-Visa rules. Living in the UAE matters mainly for one thing: it lets you hand in a **regular visa** application here instead of in your home country.",
      "Go India Cab is a taxi company in Delhi. We do not issue, sell or process visas, and we earn nothing from any link to an official site on this page."
    ),
    S("Visa approved: book a Delhi cab with these 2027 rates",
      "Once the e-Visa is in your inbox, the next question is who meets you at Terminal 3. Our taxi service covers the airport, Delhi city and trips across North India.",
      fleetTable("ae", [3, 5], "2027 rates per car with 250 km a day and ₹500 a day for the driver. AED 1 is about ₹25.30. Tolls, parking, state tax and GST are extra."),
      "We do not process visas and never ask for a card PIN. Send only your flight number, the number of people and your route."
    ),
    S("India visa fees for UAE nationals and residents",
      table(
        ["Visa", "Official fee", "About in dirhams"],
        [
          ["e-Tourist, 30 days, July to March", "US$25", "AED 92"],
          ["e-Tourist, 30 days, April to June", "US$10", "AED 37"],
          ["e-Tourist, 1 year", "US$40", "AED 147"],
          ["e-Tourist, 5 years", "US$200", "AED 735"],
          ["Visa on arrival, UAE nationals only", "₹2,000", "AED 79"],
        ],
        "Fees for UAE passport holders from the official list dated 8 September 2026. A 3% bank charge is added to e-Visa fees. Dirham figures are our own conversion."
      ),
      "The same list shows that the **Indian visa price** changes with the passport. These are examples for nationalities with large communities in the UAE:",
      table(
        ["Passport", "30 days (Jul–Mar)", "1 year", "5 years"],
        [
          ["Philippines", "Free", "US$40", "US$200"],
          ["South Africa", "Free", "US$25", "US$25"],
          ["Russia", "Free", "US$40", "US$120"],
          ["Sri Lanka", "US$25", "US$25", "US$25"],
          ["Jordan, Kenya, Morocco", "US$25", "US$40", "US$200"],
          ["France, Germany, Canada", "US$25", "US$40", "US$200"],
          ["United States", "US$25", "US$40", "US$160"],
          ["United Kingdom", "US$25", "US$40", "US$484"],
        ],
        "Source: country-wise e-Tourist fee list, indianvisaonline.gov.in, 8 September 2026."
      ),
      "The fee is not refunded, even if the visa is refused or you cancel the trip. If a website asks for AED 300 or more for a 30-day tourist visa, you are looking at an agent's service charge and not at the government fee."
    ),
    S("Indian visa on arrival for UAE nationals",
      "Emirati citizens have an option that most of the world does not have. **Visa on arrival** is available at Delhi Airport, with one important condition: you must have held an Indian **e-Visa or paper visa before**. According to the Embassy of India in Abu Dhabi, it does not matter whether you actually travelled on that earlier visa.",
      ol(
        "**Purpose:** tourism, business, conference or medical visit.",
        "**Stay:** up to 60 days, with two entries inside that period.",
        "**Fee:** ₹2,000 per person or the same value in foreign currency. Children pay too.",
        "**Passport:** at least six months of validity and two blank pages.",
        "**Also have ready:** a return ticket, your hotel address and proof that you can pay for your stay.",
        "**How often:** the embassy states no yearly limit on the number of times."
      ),
      "It cannot be extended in India or changed to another visa type. It is also not open to a UAE national who was born in Pakistan or lived there permanently, or whose parent or grandparent did. In that case, apply for a regular visa.",
      "**Which airports?** The embassy lists nine: Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Kochi, Calicut and Ahmedabad. The national visa portal still showed only the first six when we checked. Delhi is on both lists. If you plan to land in Kochi, Calicut or Ahmedabad, ask your airline or the embassy first."
    ),
    S("What a family pays: three examples in dirhams",
      table(
        ["Who travels", "Visa choice", "Total"],
        [
          ["Emirati family of four, December", "e-Tourist, 30 days", "US$103, about AED 378"],
          ["The same family, May", "e-Tourist, 30 days", "US$41.20, about AED 151"],
          ["The same family, all held Indian visas before", "Visa on arrival", "₹8,000, about AED 316"],
          ["The same family, several trips in a year", "e-Tourist, 1 year", "US$164.80, about AED 605"],
          ["British couple, December", "e-Tourist, 30 days", "US$51.50, about AED 189"],
        ],
        "Our own calculation from the official fees. The e-Visa totals include the 3% bank charge."
      ),
      "Travelling in April, May or June saves money on the visa, but Delhi and Agra are very hot in those months. The lower fee makes most sense if you are heading for the hills, or if you plan early mornings and quiet afternoons."
    ),
    S("e-Visa or visa on arrival: which is better for Emiratis",
      table(
        ["Question", "e-Visa", "Visa on arrival"],
        [
          ["When do you get it?", "Before you fly", "At the airport in India"],
          ["Who can use it?", "First-time and repeat visitors", "Only if you held an Indian visa before"],
          ["Cost for one short trip", "US$25, or US$10 from April to June, plus 3%", "₹2,000"],
          ["Best for", "Families, night arrivals, first trips", "Sudden trips with little notice"],
          ["Main risk", "Typing errors in the form", "Extra waiting time after landing"],
        ]
      ),
      "The price is nearly the same, so choose by comfort. With an e-Visa you know the answer before you leave home. With children or a 3 am landing, that is worth a few minutes of typing. Visa on arrival is useful when a meeting or a family matter comes up and four days are not available."
    ),
    S("Indian e-Visa: types and how long you can stay",
      table(
        ["Type", "Valid for", "Use it for"],
        [
          ["e-Tourist 30 days", "30 days from first arrival, multiple entries", "One holiday"],
          ["e-Tourist 1 year", "365 days from approval, multiple entries", "Two or more trips"],
          ["e-Tourist 5 years", "5 years from approval, multiple entries", "Regular visitors"],
          ["e-Business", "1 year from approval", "Meetings, trade fairs, buying goods"],
          ["e-Medical and attendant", "1 year from arrival", "Hospital treatment in India"],
        ],
        "On one-year and five-year tourist visas you may stay at most 180 days in a calendar year."
      ),
      "The clock starts at different moments, and this catches many people. A **30-day visa** starts when you first enter India. A **one-year visa** starts when it is approved. If you apply in January for a trip in December, almost the whole year has gone before you land.",
      "Do you fly to India more than once a year? The one-year visa costs only US$15 more than the 30-day one. From Dubai, where a long weekend is enough for a trip, it often pays for itself on the second visit."
    ),
    S("How to apply for an India visa from Dubai, step by step",
      ol(
        "Open **[indianvisaonline.gov.in/evisa](https://indianvisaonline.gov.in/evisa/tvoa.html)**. Type the address yourself, because paid adverts for agents often appear above it in search results.",
        "Choose your nationality, passport type, arrival airport and visa type. For this guide that is Delhi and e-Tourist.",
        "Copy your name, passport number and dates exactly as they are printed in the passport. Many UAE residents have long names, so do not shorten them.",
        "Enter your UAE address and phone number, your parents' details, and a contact in India. Your hotel can be the contact.",
        "Upload the photo and the passport scan, then check every line once more.",
        "Pay by card. If the payment page fails, wait and check the status before you pay again.",
        "Save the application number. Look up the status on the same site until it says **GRANTED**.",
        "Print the approval (ETA) and also keep a copy on your phone."
      ),
      "The official advice is to apply **at least four days before arrival**. We suggest two weeks, so that a wrong photo or a spelling mistake does not cost you the flight. Do not book tickets that cannot be changed until the status is GRANTED."
    ),
    S("Documents for the Indian visa application",
      table(
        ["Item", "e-Visa", "Regular visa in the UAE"],
        [
          ["Passport", "6 months valid, two blank pages", "6 months valid, two blank pages"],
          ["Photo", "Square JPEG, 10 KB to 1 MB, white background, no glasses", "Two prints, 51 x 51 mm, white background"],
          ["Passport copy", "PDF of the photo page, 10 KB to 300 KB", "Original passport and old passports"],
          ["UAE status", "Your address in the form", "Copy of Emirates ID or residence visa"],
          ["Travel plan", "Arrival airport and date", "Itinerary or hotel booking"],
        ],
        "Business and medical visas need more papers, such as an invitation or a hospital letter."
      ),
      "Most delays come from the photo. Take it in daylight against a white wall, with no shadow and the whole head in the frame. Remove glasses. If you wear a head covering for religious reasons, keep the full face visible from chin to forehead.",
      "Did you renew your passport after the visa was approved? You can still travel on the e-Visa, but you must carry the **old passport** as well."
    ),
    S("India e-Business and e-Medical visa from the UAE",
      "Many trips between the Gulf and Delhi are not holidays. The Indian government has separate e-Visa types for them, and using the right one avoids questions at the counter.",
      h3("Business visitors"),
      "The **e-Business visa** is meant for meetings, buying and selling goods, trade fairs and similar visits. It is valid for one year, and one stay can last up to 180 days. Have your business card and an invitation letter from the Indian company ready as PDF files. It does not allow you to take up a job in India.",
      h3("Patients and relatives"),
      "The **e-Medical visa** is for treatment in India. You upload a letter from the hospital with the planned date of admission. A relative who travels along uses the **e-Medical Attendant visa**, not a tourist visa. Ask the hospital's international desk for the letter first, because the form cannot be finished without it.",
      "Both types follow the same rule of at least four days before arrival. Hospitals often change dates, so leave more time than that. If you need a car between hotel, clinic and airport, an hourly package keeps the same driver with you. We do not run ambulances."
    ),
    S("Regular Indian visa: Abu Dhabi embassy and Dubai consulate",
      "You need the paper route if your country is not on the e-Visa list, if you are of Pakistani origin, or if your purpose does not fit an e-Visa. Egypt and Lebanon, for example, did not appear on the e-Tourist fee list we checked.",
      ol(
        "Fill in the regular visa form at indianvisaonline.gov.in and print it.",
        "Book an appointment at **book.passportindiauae.com**, the portal named in the embassy's notice of 5 July 2026.",
        "Go in person with the form, photos, passports and copies. Fingerprints may be taken.",
        "Pay the fee in **cash**. The notice asks for the exact amount."
      ),
      "Abu Dhabi applicants use the embassy on Al Safarat Street. In Dubai, passport and visa applicants enter the consulate through Gate 2. The notice also gives a toll-free number, **800 46342**, for questions. Arrangements for visa services in the UAE have changed more than once, so check the embassy website on the day you plan to go.",
      "Plan ahead. No fixed processing time is promised. For Pakistani nationals and people of Pakistani origin, the Dubai consulate speaks of about **60 days on average**. A regular visa also counts from its **issue date**, not from the day you enter India."
    ),
    S("Indian passport, OCI card and mixed families in the UAE",
      "A large part of the traffic between Dubai and Delhi is family traffic, and one family often carries two or three kinds of passport. Check each person separately.",
      h3("Indian passport holders"),
      "You are going home, so there is no visa. Look at two dates before you book: the expiry of your Indian passport and the expiry of your UAE residence. You need the second one to come back.",
      h3("OCI card holders"),
      "You do not need a visa. Travel with your **OCI card and your current foreign passport**. If you received a new passport, look at the OCI website to see whether you should upload the new details. OCI holders do complete the e-Arrival Card.",
      h3("Husband, wife or child with another nationality"),
      "Marriage to an Indian citizen does not replace a visa. Your spouse needs an e-Visa, a regular visa or an OCI card. Every child needs a passport and, if it is not Indian, a visa. A baby born in Dubai to Indian parents needs an Indian passport before the first flight."
    ),
    S("India e-Arrival Card: the free form people forget",
      "Since the old paper slip went online, foreign passport holders and OCI card holders fill in the **India e-Arrival Card** before they land. You can send it within **72 hours before arrival** at indianvisaonline.gov.in/earrival or in the Su-Swagatam app. It is free, and it is not a visa.",
      "The easiest moment is the evening before your flight, when you know your seat and your hotel. You need the passport number, the flight number and an address in India. Indian passport holders do not fill it in. Our [India e-Arrival Card guide](/blog/india-e-arrival-card) shows each step."
    ),
    { photo: { src: "/uae/travellers-with-women-in-saris-garden-path.webp", width: 1400, height: 1000, caption: "Meeting local visitors on a garden path", alt: "Three travellers standing with local women in colourful saris on a garden path in India" }, ...S("What you may and may not do on an India tourist visa",
      "A tourist visa covers holidays, sightseeing and visits to friends and relatives. You can travel from state to state, join a short yoga course and meet people everywhere you go.",
      "You may **not** take a job, run a business, report as a journalist or do missionary work. For meetings with suppliers in Noida or a trade fair at Pragati Maidan, choose the **e-Business visa**. For an operation or tests at a hospital, choose the **e-Medical visa**, and an attendant visa for the relative who comes along.",
      "Some places need a separate permit even if your visa is valid. These are mostly border and protected areas, plus military cantonments. Delhi, Agra, Jaipur, Amritsar, Shimla and Manali town are normal tourist destinations.",
      "If plans change, you cannot turn an e-Tourist Visa into another type inside India, and you cannot extend it. Leave on time. Staying too long can mean a fine and trouble with your next application."
    ) },
    S("Seven mistakes that delay an Indian visa online application",
      ol(
        "**Using a copycat website.** The real one ends in **.gov.in**.",
        "**Choosing the wrong nationality** because you picked the country where you live.",
        "**Leaving out a second name** that is printed in the passport.",
        "**Mixing up day and month** in the date of birth.",
        "**Hiding a past refusal** or a Pakistani parent or grandparent. Answer honestly.",
        "**Paying twice** because the bank message came late. Check the payment status first.",
        "**Flying with \"applied\" status.** The airline needs to see GRANTED."
      ),
      "If the form rejects your file, the size is usually the reason. Reduce the photo below 1 MB and the passport PDF below 300 KB, then try again in another browser."
    ),
    { photo: { src: "/uae/sightseeing-government-quarter-new-delhi.webp", width: 1400, height: 1000, caption: "Sightseeing in the government quarter of New Delhi", alt: "Three visitors taking photos beside the road in the government quarter of New Delhi" }, ...S("Landing in Delhi: immigration, fingerprints and your car",
      "At Terminal 3, follow the signs for foreign passports and look for the e-Visa or visa on arrival desks. Officers take your **fingerprints and a photo**. Keep these four things in your hand: passport, printed visa, e-Arrival Card and hotel address.",
      "Allow 45 to 90 minutes from landing to the exit, and a little more with visa on arrival, because you fill in a form and pay before you join the queue. Several flights from the Gulf arrive close together at night, so do not promise anyone an exact time.",
      "This is where we can help. Send us your flight number and your driver follows the arrival time. When you have your bags, message the driver and meet outside arrivals. A quiet transfer to your hotel is a good first hour in India. The next morning, the same car can show you India Gate, the government quarter and Old Delhi.",
      "Inside Delhi, a sedan with driver costs **₹2,000 for 8 hours and 80 km**, about AED 79. See the [Delhi airport taxi](/airport-taxi-in-delhi) page or our [car rental in Delhi for UAE travellers](" + HUB + ") for all rates."
    ) },
    { photo: { src: "/uae/travellers-palace-pavilion-hills.webp", width: 1400, height: 1000, caption: "Travellers in a palace pavilion above the hills", alt: "Five travellers in a carved palace pavilion with dry hills behind them" }, ...S("Choose the visa by the trip you want to make",
      "Plan the trip first and pick the visa second. A **weekend** for the [Taj Mahal from Dubai](/en-ae/taj-mahal-tour-from-dubai), or five days for the **Golden Triangle** of Delhi, Agra and Jaipur, fits easily into a 30-day visa. So does a week in Shimla and Manali when the Gulf summer is at its hottest. If you travel between April and June, you also pay the lower fee.",
      "Two trips in one year, for example Diwali with friends and a spring tour of Rajasthan, speak for the one-year visa. People with a second home, relatives or regular hospital visits should compare five years with the cost of applying again and again.",
      "Then count your days honestly. The Taj Mahal is closed on Fridays, so arrive on Friday and go to Agra on Saturday. Jaipur deserves at least one night. Mountain roads are slow, and Manali needs five or six days in total.",
      "For routes and prices, see [Delhi to Agra](/delhi-to-agra-cab-service), [Delhi to Jaipur](/delhi-to-jaipur-cab), [Delhi to Manali](/delhi-to-manali-cab) and the [Golden Triangle taxi](/golden-triangle-taxi) page. For Ajmer Sharif, look at [Delhi to Ajmer](/delhi-to-ajmer-cab-service)."
    ) },
    S("Your timeline: from idea to boarding pass",
      table(
        ["When", "What to do"],
        [
          ["4 weeks before", "Check passport validity and your UAE residence. Read the travel advice"],
          ["3 weeks before", "Compare flights. For a regular visa, start much earlier"],
          ["2 weeks before", "Apply for the e-Visa and save the application number"],
          ["1 week before", "Check for GRANTED, print it and confirm the car"],
          ["Up to 72 hours before", "Send the free e-Arrival Card"],
          ["Travel day", "Passport, visa, return ticket, hotel address and some cash"],
        ]
      ),
      "Foreign residents should also think about the way **back** to the UAE. Make sure that your residence permit stays valid for the whole trip, and ask the UAE authorities if you plan to be away for many months.",
      "Travellers who come from or passed through certain countries in Africa or South America may be asked for a **yellow fever** certificate. If you visited one of them shortly before India, check the rule early."
    ),
    S("If your e-Visa is refused or still pending",
      "Do not send a second application on the same evening. First read the status page and your email, including the spam folder. Sometimes the office only asks for a clearer photo or a better passport scan.",
      ol(
        "**Status pending two days before the flight:** write to the official help address with your application number and ask your airline about changing the date.",
        "**Asked for more documents:** upload them the same day, in the exact format and size.",
        "**Refused:** the fee is lost. Correct the mistake and apply again, or use the regular visa route at the embassy.",
        "**Wrong name or passport number on the approval:** do not travel on it. A visa that does not match the passport can stop you at check-in."
      ),
      "Nobody outside the government can speed up or guarantee a visa. Be careful with anyone who promises that for extra money. If your dates move, tell us the new flight and we will change the pickup as well."
    ),
    { photo: img("two-visitors-lotus-temple-gardens-delhi", 1400, 911, "Two visitors at the Lotus Temple gardens, Delhi", "Man in a red football shirt and woman in a checked dress in front of the white Lotus Temple and its gardens in Delhi"), ...S("Visa approved? Six trips you can plan now",
      "The visa is the dry part. Now you can choose the reason for the journey. These guides are written for travellers who fly in from the Emirates, with car prices in rupees and dirhams.",
      ol(
        "**Two free days:** the 15 best [places to visit in Delhi](/en-ae/places-to-visit-in-delhi), including the gardens of the Lotus Temple.",
        "**Four or five days:** the [Golden Triangle from Dubai](/en-ae/golden-triangle-tour-from-dubai) with Delhi, Agra and Jaipur.",
        "**A long weekend in Rajasthan:** the [Jaipur trip](/en-ae/jaipur-trip-from-dubai).",
        "**A journey of faith:** [Ajmer Sharif from Dubai](/en-ae/ajmer-sharif-from-dubai).",
        "**A summer escape:** [Shimla and Manali](/en-ae/shimla-manali-tour-from-dubai).",
        "**A family visit:** the [Delhi Airport to Punjab taxi](/en-ae/delhi-airport-to-punjab-taxi)."
      ),
      "Still undecided? Compare all routes in the guide to an [India trip from Dubai](/en-ae/india-trip-from-dubai). When your flight is booked, read how the [Delhi airport taxi](/en-ae/delhi-airport-taxi-from-dubai) pickup works.",
      "Match the length of the trip with your visa and count the day of arrival. Leave one spare day before the visa ends, because fog or a cancelled flight can delay your departure.",
      "Keep a printed copy of the approval in your hand luggage during the whole trip. Hotels ask for it at check-in, and a phone with an empty battery is not a document. Couples and families should carry separate copies for each person."
    ) },
    S("Who to contact when something goes wrong",
      ol(
        "**e-Visa status or technical problem:** use the contacts on indianvisaonline.gov.in. The embassy does not handle e-Visas.",
        "**Regular visa in the UAE:** toll-free 800 46342 or pbsk.dubai@mea.gov.in.",
        "**Urgent e-Visa concern in Dubai:** the consulate gives the address visasec.dubai@mea.gov.in. It also says that no agent is authorised to charge a fee for an express e-Visa.",
        "**Payment taken but no confirmation:** contact the payment provider shown on your receipt, with the application number."
      ),
      "For everything on the road after you land, message us on [WhatsApp](" + WA + "). Tell us your flight, dates and places, and you will get a written price in rupees."
    ),
  ],
  faqs: [
    Q("Is the India e-Visa the same as a sticker visa?", "No. The e-Visa is approved online and checked at a listed airport. A sticker visa is placed in the passport by the Indian mission or its visa centre."),
    Q("Do UAE residents need a visa for India?", "It depends on the passport. Indian citizens and OCI card holders do not. Most other nationalities living in the UAE need an e-Visa or a regular visa."),
    Q("Can UAE nationals visit India without a visa?", "No. Emiratis need an e-Visa, a regular visa or a visa on arrival. Visa on arrival is only for those who held an Indian visa before."),
    Q("How much is an India tourist visa from Dubai?", "For a UAE passport, US$25 for 30 days, or US$10 from April to June. One year costs US$40 and five years US$200. A 3% bank charge is added."),
    Q("How long does an Indian e-Visa take?", "No exact time is guaranteed. The official rule is to apply at least four days before arrival. We suggest two weeks."),
    Q("What is the official website for an Indian visa online?", "indianvisaonline.gov.in. Government addresses in India end in .gov.in. Other websites are private agents."),
    Q("Can a first-time Emirati visitor get a visa on arrival in Delhi?", "No. First-time visitors should get an e-Visa or a regular visa before they fly."),
    Q("How much is the Indian visa on arrival for UAE nationals?", "₹2,000 per person, about AED 79. Children pay the same. You pay before the visa is issued."),
    Q("Do Filipinos in the UAE need a visa for India?", "Yes. They can apply for an e-Visa. The official list of September 2026 shows no fee for the 30-day e-Tourist Visa and US$40 for one year."),
    Q("Can I apply for a paper visa in Dubai if I am not an Emirati?", "Yes, if you live in the UAE and can show a valid Emirates ID or residence visa. Visitors on a short stay should apply in their home country."),
    Q("Does an OCI card holder need an e-Visa?", "No. Travel with the OCI card and your valid foreign passport, and fill in the e-Arrival Card."),
    Q("Is the India e-Arrival Card the same as an e-Visa?", "No. The card is a free arrival form for foreign and OCI travellers. It does not replace a visa."),
    Q("How many blank pages should my passport have?", "Two, and at least six months of validity."),
    Q("Can I extend my e-Visa in India?", "No. An e-Visa cannot be extended or changed to another type. Leave before your permitted stay ends."),
    Q("Can I attend business meetings on a tourist visa?", "Choose the e-Business visa for meetings, trade fairs and buying goods."),
    Q("Does my baby need a visa?", "Yes, if the baby has a foreign passport and no OCI card. Each child needs a separate passport and visa."),
    Q("Can Go India Cab get me a visa?", "No. We are a taxi company in Delhi. We can collect you at the airport and drive you, but the visa comes only from the Indian authorities."),
  ],
}
