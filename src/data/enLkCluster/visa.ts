import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, img, type LkPage } from "./shared"

// All read 29 December 2026: indianvisaonline.gov.in e-Visa page and country fee list (Sri Lanka: US$10/25/25/25); press note of the High
// Commission of India, Colombo, 24 July 2026 (gratis pilgrim visa, five application centres). UPDATE when a rule changes.
export const visa: LkPage = {
  slug: "india-visa-for-sri-lankans",
  navTitle: "India visa for Sri Lankans",
  navNote: "e-Visa fee in LKR, the free pilgrim visa, land-border rule, documents and mistakes to avoid",
  metaTitle: "India Visa for Sri Lankans 2027: e-Visa Fee, Delhi Taxi",
  metaDescription: "India visa for Sri Lankans in 2027: e-Visa fee, free pilgrim visa, steps and photo rules, plus Delhi airport taxi service with a rate list in LKR.",
  h1: "India Visa for Sri Lankans",
  h1Tagline: "e-Visa 2027 and Delhi Taxi",
  h1Stacked: true,
  guide: true,
  primaryKeyword: "india visa for sri lankans",
  ctaHeading: "Visa in hand? Plan the road part",
  intro: "Yes, Sri Lankan passport holders need a visa for India. For a holiday, a pilgrimage or a family visit, most people apply online for the **India e-Visa**. This guide explains the **Indian visa for Sri Lankans** step by step: types, the visa fee, documents, the application form, the free visa for pilgrim groups and the rule at land borders.",
  quick: {
    q: "Do Sri Lankans need a visa for India, and how much is it?",
    a: "Yes. The **30-day e-Tourist Visa costs US$10 for arrivals from April to June and US$25 from July to March**. The **one-year and five-year e-Tourist Visas are listed at US$25 each**. Bank charges are added. Apply at **indianvisaonline.gov.in** between **4 and 120 days** before you arrive. **Pilgrim groups of ten or more** can receive a visa without a fee if the Ministry of Buddhasasana, Religious and Cultural Affairs recommends them.",
  },
  hero: img("jp/four-guests-airport-sign", 946, 946, "Four guests after landing at Delhi Airport", "Four cheerful women with bags waving and holding a GoIndiaCab sign shaped like a car outside the airport terminal"),
  sections: [
    S("India visa types for Sri Lankans at a glance",
      table(
        ["Visa", "Made for", "Government fee", "Apply"],
        [
          ["e-Tourist, 30 days", "One holiday or a short family visit", "US$10 (April to June), US$25 (July to March)", "Online"],
          ["e-Tourist, 1 year", "Two or more trips", "US$25", "Online"],
          ["e-Tourist, 5 years", "Frequent travellers", "US$25", "Online"],
          ["Pilgrim visa without fee", "Recommended groups of 10 or more", "None; a service fee applies", "Visa application centre"],
          ["e-Medical and attendant", "Treatment in an Indian hospital", "Shown in the form", "Online"],
          ["e-Business", "Meetings and trade fairs", "Shown in the form", "Online"],
          ["Regular sticker visa", "Land borders, long stays, special cases", "Ask the centre", "Visa application centre"],
        ],
        "Fees from the country list on the official visa website, read on 29 December 2026."
      ),
      "Look at the second and third rows again. From July to March, the 30-day, one-year and five-year visas have the same listed price for Sri Lanka. If there is any chance that you will return, the longer visa is simply better value.",
      "Go India Cab is a taxi company in Delhi. We do not sell visas, and we earn nothing from the links on this page."
    ),
    S("From visa to road: Delhi taxi service rates 2027",
      "Pilgrim visa or tourist visa, your road begins in Delhi. We send a taxi to the airport and stay with you to Sanchi, Agra or the hills if you wish.",
      fleetTable("lk", [3, 7], "2027 rates per vehicle with 250 km a day and ₹500 a day for the driver. ₹1 is about LKR 3.576. Tolls, parking, state tax and GST are extra."),
      "Visa forms are between you and the Indian High Commission. We need only your dates, the number of people and the places you want to see."
    ),
    S("30 days, one year or five years: which one should I pick?",
      h3("The 30-day visa"),
      "The count starts on the day you **first arrive** in India, not when the approval email lands in your inbox. You may enter more than once within those 30 days. It cannot be extended, and it cannot be changed into another visa.",
      h3("The one-year visa"),
      "Here the clock starts on the day the visa is **granted**. So do not apply four months early and lose four months. You may come and go, but your total stay in a calendar year must not pass 180 days.",
      h3("The five-year visa"),
      "The same idea, five times longer. It suits people who visit relatives in Chennai, shop in Delhi each season or plan the pilgrimage in stages. Check the validity of your passport first, because a visa granted on an old passport means carrying two books.",
      ol(
        "One Dambadiva trip by air, no return planned: 30 days.",
        "Delhi this year and Kerala next January: one year.",
        "A small trader who buys saris twice a year: ask about e-Business, since buying stock for a shop is not tourism.",
        "Parents who see a specialist in Delhi and then the Taj Mahal: e-Medical, because treatment is the main purpose."
      )
    ),
    S("Free India pilgrim visa: who qualifies and how it works",
      "There was confusion in the middle of 2026, when a new company took over the visa centres and the free pilgrim visa stopped for a while. On **24 July 2026** the [High Commission of India in Colombo](https://www.hcicolombo.gov.in/section/press-releases/clarification-of-press-queries-regarding-indian-visa-for-sri-lankan-pilgrims-to-india/) confirmed that it was being brought back.",
      "The main conditions in that press note are:",
      ol(
        "You travel for **pilgrimage**, for example to the Buddhist sites.",
        "The application comes as a **group of ten or more**.",
        "The **Ministry of Buddhasasana, Religious and Cultural Affairs** recommends and forwards the request.",
        "Members may visit the application centre together or one by one.",
        "There is no visa fee, but the centre charges a service fee. The July note named LKR 1,855 per person."
      ),
      "What does this mean in practice? Your temple or tour leader prepares the passenger list and asks the ministry for the letter. That takes time, so start eight to ten weeks before departure. A family of four cannot use this route alone, but it may join a larger group from the same temple.",
      "Do the sum before you begin. For a trip in May, an e-Visa costs US$10 and needs no letter. For ten elders who are not comfortable with online forms, or for a route that includes Nepal, the group visa is worth the effort."
    ),
    S("The land-border rule every pilgrim should know",
      "An e-Visa has a limit that is easy to miss. You can **enter India only through the airports and seaports on the official list**. The website answers the question directly: entry by a land border is not possible, even with a valid e-Visa. Leaving is easier, because you may depart from any immigration check post.",
      "Why does it matter? Because the birthplace of the Buddha is in Nepal, a short drive beyond the Indian border. Imagine a group that flies to Delhi on e-Visas, crosses to **Lumbini** by coach and wants to continue to Kushinagar. The way out works. The way back does not.",
      ol(
        "**Solution one:** put Lumbini at the end and fly home from Nepal.",
        "**Solution two:** fly from Nepal to a listed Indian airport, such as Delhi or Varanasi.",
        "**Solution three:** apply at the visa centre for a regular visa with multiple entries, and write the border crossing into the application."
      ),
      "Our [Dambadiva tour guide](" + L.dambadiva + ") has a route table that shows where each option fits."
    ),
    S("Which Indian airports accept an e-Visa?",
      "The list is long, and it covers every airport a visitor to the north is likely to use.",
      table(
        ["For this trip", "Enter through"],
        [
          ["Delhi, Agra, Jaipur, the hills", "Delhi or Jaipur"],
          ["Sarnath and Bodh Gaya", "Varanasi or Gaya"],
          ["Sravasti", "Lucknow"],
          ["Shimla and Manali", "Delhi or Chandigarh"],
          ["Tamil Nadu temples", "Chennai, Madurai or Tiruchirapalli"],
          ["Kerala", "Cochin, Trivandrum or Calicut"],
        ],
        "A selection. See the official page for the full list, which also names seaports."
      ),
      "You choose an arrival airport in the form. If a cheaper ticket later takes you to another airport on the list, that is not a disaster: the official FAQ covers changes of port. Read the answer there before you rebook, and carry a printout.",
      "With a connection in Chennai or Mumbai, you go through immigration at the **first** Indian airport. Collect your bags there, clear customs and check in again. Two hours is not enough; four is comfortable."
    ),
    S("Indian visa documents to collect before you apply",
      table(
        ["Item", "What to check"],
        [
          ["Sri Lankan passport", "At least six months left on arrival and two empty pages"],
          ["Scan of the photo page", "Sharp, complete, no fingers or shadows"],
          ["Face photo", "Square, recent, light plain background, eyes open"],
          ["First address in India", "Hotel or relative, with a phone number"],
          ["Two contact persons", "One in India and one in Sri Lanka"],
          ["Card for the payment", "Enabled for foreign online payments in US dollars"],
          ["Email", "One you can read during the trip"],
        ],
        "The form shows the current size limits for files."
      ),
      "The card deserves a phone call. Many Sri Lankan bank cards are blocked for foreign currency payments until you ask. Call the bank a day earlier, tell them the amount and the merchant country, and keep the call reference.",
      "The National Identity Card is not accepted for travel to India. Each child needs a passport and a visa of their own. A child whose name is only written in a parent's passport cannot use the e-Visa."
    ),
    S("How to apply for the India e-Visa online, screen by screen",
      ol(
        "Type **indianvisaonline.gov.in/evisa** by hand. The paid advertisements above the search results are not the government.",
        "Press **Apply here for e-Visa**. Choose Sri Lanka, your arrival airport and the visa service.",
        "Write down the **temporary application ID** shown at the top. Power cuts happen.",
        "Copy your name from the passport, letter by letter.",
        "Fill in parents' names, places of birth, work and earlier visits to India.",
        "Answer the security questions truthfully. Read each one, because a wrong click on \"yes\" creates a problem.",
        "Upload the photo and the passport page, then zoom in on the preview.",
        "Check everything a second time with another person beside you.",
        "Pay once. If the page hangs, check the payment status before you try again.",
        "Wait for the status **Granted**, then print the ETA, the electronic travel authorisation."
      ),
      "The earliest date is 120 days before arrival, and the latest is four days. We suggest three weeks. That leaves enough time for a new photo, a long weekend and a Poya day."
    ),
    S("Sri Lankan names and the boxes that do not fit them",
      "A form built around \"first name, last name\" has never met a man called W. M. S. Bandara Wijesekara Mudiyanselage. The rule is simple: **follow the passport, not your habit.**",
      ol(
        "**Surname box:** use exactly what the passport prints as the surname. For many people this is the long ge-name.",
        "**Given name box:** everything in the passport's other name line, without shortening.",
        "**Initials:** do not write \"K. A.\" if the passport spells the names out.",
        "**Tamil names with a father's name:** copy the order in the passport, even if you use another order at work.",
        "**After marriage:** the name in the passport counts. A new name on the ticket and an old one in the passport means trouble at check-in.",
        "**Monks:** use the name in the passport, which may be the ordained name with the village name."
      ),
      "If a name is too long for the box, fill it as far as it goes and keep the same spelling on the flight ticket. Ask the official help desk by email if you are unsure, and print the reply."
    ),
    { photo: img("my/couple-red-roses-delhi-arrivals-hall", 1086, 1448, "Welcomed in the arrivals hall in Delhi", "Woman with a bouquet of red roses and a man in a blue shirt standing with two greeters in the busy arrivals hall"), ...S("Delhi Airport immigration: the first forty minutes",
      "Carry three papers in one plastic sleeve: the printed ETA, the hotel booking and the return ticket. Phones run out of battery exactly when an officer asks a question.",
      ol(
        "Look for the counters marked **e-Visa** or foreign passports.",
        "The officer takes your fingerprints and a photo. This is done for every e-Visa holder.",
        "Answer in short sentences: pilgrimage, ten days, first night in Delhi.",
        "Check the date and the entry on the stamp before you step away.",
        "Collect your bags, walk through customs and send your family a message."
      ),
      "Elderly parents can ask the airline for a wheelchair when you book. It is free, and the helper usually takes the short queue. Tell your parents not to accept help from strangers in the hall, however kind they seem.",
      "Our driver watches the flight number and waits. From landing to the car, count sixty to ninety minutes in the evening. If the flight is late, you do not need to call anyone. When you are outside with your bags, a message is enough.",
      "Tired after a night flight? Take a hotel close to the airport and begin the trip at breakfast. The [Delhi trip guide](" + L.delhi + ") compares the areas.") },
    S("The e-Arrival Card is separate from the visa",
      "India also asks foreign visitors to fill in an online **e-Arrival Card**, which replaces the paper slip you may remember. It opens **72 hours before arrival** and costs nothing.",
      ol(
        "Have your passport, visa number, flight number and first address ready.",
        "Complete one card for each traveller, children included.",
        "Save the confirmation as a picture, so that you can show it without internet."
      ),
      "Any page that asks for a card payment for this form is not official. Our article about the [India e-Arrival Card](/blog/india-e-arrival-card) shows every field. If you use a one-year or five-year visa, you must fill in a new card before each visit."
    ),
    S("When you need a visa application centre instead",
      "The [High Commission's note](https://www.hcicolombo.gov.in/section/press-releases/clarification-of-press-queries-regarding-indian-visa-for-sri-lankan-pilgrims-to-india/) names Indian Consular Application Centres in **Colombo, Kandy, Jaffna, Hambantota and Batticaloa**. You still fill in the regular form online first, and then you hand in the papers there.",
      h3("Go to a centre if"),
      ol(
        "your pilgrimage enters or returns by land through Nepal,",
        "you apply with a temple group and a ministry letter,",
        "your e-Visa was refused for a technical reason,",
        "you hold a travel document that is not a normal passport, or",
        "you or your parents have a family connection with Pakistan, which usually means the regular process."
      ),
      "Before you travel from Trincomalee or Badulla to a centre, call or check its website for opening hours, appointment rules and the full cost. The new provider started only on 7 July 2026, so old blog posts may show an old address."
    ),
    S("India visa fee for Sri Lankans: what a family pays",
      table(
        ["Example", "Official fee", "About, in LKR"],
        [
          ["Couple, May, 30 days", "2 × US$10", "Under LKR 7,000"],
          ["Family of four, December, 30 days", "4 × US$25", "Around LKR 33,500"],
          ["Family of four, December, one year", "4 × US$25", "Around LKR 33,500"],
          ["Temple group of 20, recommended", "No visa fee, 20 service fees of LKR 1,855", "LKR 37,100"],
        ],
        "The rupee figures for dollar fees are rounded estimates and move with the exchange rate. Bank charges are extra."
      ),
      "Fees are not returned if a visa is refused or if you cancel the trip. Children pay the same as adults on the list we read. If a website shows you US$60, US$90 or more for a tourist visa, you are looking at an agency with a service charge, or at something worse."
    ),
    S("Fake India visa websites and how to avoid them",
      "Search for **evisa India** and count the flags. Dozens of private pages copy the colours of the government site. Some do submit your form and only charge too much. Others collect passport scans.",
      ol(
        "The real address ends in **.gov.in**, with nothing after it except a slash.",
        "There is no \"express\" or \"VIP\" version of the e-Visa on the official site.",
        "No officer will ask for payment by WhatsApp, eZ Cash or a personal bank account.",
        "A real approval can be checked with the application ID and passport number on the official status page."
      ),
      "An honest travel agent in your town is fine if you prefer help. Ask for the government fee and the service fee as two separate numbers, and insist on receiving your application ID. If you entered card details on a doubtful site, ask your bank to block the card at once."
    ),
    S("Visa pending or refused: what to do next",
      h3("Still pending after four days"),
      "Open the status page and look for a message about a new photo or scan. Check the spam folder too. Upload the file on the same day and wait.",
      h3("Refused"),
      "The email rarely gives a reason. Compare the form with the passport, line by line. A wrong digit, a blurred scan or an unanswered question is the usual cause. You may apply again with a new fee, or go to a visa centre.",
      h3("Granted, but with a mistake"),
      "If the passport number, name or date of birth is wrong, do not fly and hope. Apply again. Airline staff compare every letter, and they will not let you board.",
      "To protect your money, book flights that can be changed and rooms with free cancellation until the visa is granted. For the car, tell us that the visa is pending. We note it, and you can confirm the exact dates later."
    ),
    S("Medical, business and family visits",
      "Do not squeeze every purpose into a tourist visa. Hospitals and companies in India know the rules and may refuse to deal with the wrong type.",
      ol(
        "**Treatment:** the patient applies for an e-Medical Visa with a letter from the hospital. Up to two companions can apply as attendants.",
        "**Business:** e-Business needs a visiting card and a letter from the Indian company.",
        "**Conference:** the organiser gives you the event papers and approvals.",
        "**Study:** a short yoga or cooking class is different from a university course. Ask the institute which visa it accepts.",
        "**Indian relatives:** a tourist visa is normal for a visit. People of Indian origin may ask the High Commission about the OCI card."
      ),
      "For hospital days in Delhi, a car that waits is easier than finding a new taxi after each test. You will find the local packages on our [main page for Sri Lankan travellers](" + HUB + ")."
    ),
    { photo: img("jp/guests-suitcases-goindiacab", 960, 960, "Two guests with suitcases and our sign", "Man and woman with dark suitcases holding a car-shaped GoIndiaCab sign beside a white car in a parking garage"), ...S("What you may carry, and what to leave at home",
      "A visa opens the gate, and customs is the second gate. Most Sri Lankan travellers walk through the green channel without a question. A few items cause delays.",
      ol(
        "**Ceylon tea** as a gift is welcome. Keep it in sealed packets.",
        "**Homemade food** in jars can leak or be refused. Factory packets are safer.",
        "**Medicines** stay in their boxes, with a prescription in English.",
        "**E-cigarettes and vapes** are banned in India.",
        "**Large sums of foreign money** must be declared. Ask at the customs desk if you are unsure.",
        "**Gold jewellery** that you wear every day is normal. For more than that, read the customs limits first and carry photos or bills.",
        "**Power banks** belong in the cabin bag, never in the suitcase."
      ),
      "On the way home, the limits are set by Sri Lanka Customs. If you plan a serious shopping trip, look up the current passenger allowance before you fill two suitcases with saris. The airline's weight limit usually stops you first.",
      "Pack one change of clothes and all medicine in the cabin bag. Suitcases that miss a connection normally arrive a day later, and by then you may already be in Agra.") },
    S("Travel insurance for India: the paper nobody asks for",
      "India does not ask tourists for insurance at the airport, and so most people skip it. Think of your parents on a wet marble floor before you decide. A private hospital in Delhi wants a deposit first and questions later.",
      ol(
        "Declare diabetes, blood pressure and heart problems honestly, or the policy may be worthless.",
        "Check that the policy covers the whole trip, including the day you land back in Colombo.",
        "Carry the policy number and the 24-hour phone number on paper."
      )
    ),
    S("A visa timetable for your trip",
      table(
        ["Time before departure", "Task"],
        [
          ["10 weeks", "Pilgrim groups: list of names and request to the ministry"],
          ["8 weeks", "Check all passports; renew those with less than eight months left"],
          ["4 weeks", "Choose the visa type, take the photo, call the bank about the card"],
          ["3 weeks", "Apply online"],
          ["2 weeks", "Print the ETA, confirm the car, buy insurance"],
          ["3 days", "Fill in the e-Arrival Card"],
          ["Travel day", "Passport, ETA, card confirmation, hotel address, driver's number"],
        ],
        "The April New Year and the December school holidays are the busiest times, so add a week."
      ),
      "Put one person in charge of the whole family's papers. When everybody \"has it on the phone\", nobody has it at the counter."
    ),
    S("If something goes wrong in India",
      "Save these numbers before you leave. They cost nothing to store and a great deal to look up in a panic.",
      table(
        ["Contact", "Details"],
        [
          ["High Commission of Sri Lanka", "27 Kautilya Marg, Chanakyapuri, New Delhi 110021"],
          ["Telephone, office hours", "+91 11 2301 0201, 0202, 0203"],
          ["Police and all emergencies in India", "112"],
          ["e-Visa help desk", "+91 11 2430 0666"],
        ],
        "Listed numbers, December 2026. Confirm the High Commission's contacts on its own website before you travel."
      ),
      "**Lost passport?** Report it to the nearest police station and get a copy of the report. Then contact the High Commission for a travel document, and ask the local registration office, the FRRO, about your exit permit. A photo of the passport and visa in your email makes each of these steps shorter.",
      "**Ill and unable to fly before the visa ends?** Contact the FRRO before the last day, not after it. Overstaying brings fines and can close the door to future visas."
    ),
    S("India visa from Sri Lanka: three families, three choices",
      "The same rules lead to different answers. These examples are invented, but the questions behind them reach us often.",
      ol("**A couple from Kandy, five days in Delhi and Agra in February.** Both apply for an e-Tourist visa. The 30-day visa and the one-year visa have the same listed fee in that month, so the longer one is the better buy.", "**Fourteen devotees from a temple in Kurunegala.** They want Bodh Gaya, Kushinagar and Lumbini. The group is large enough to ask for the free pilgrim visa, and the Nepal border makes the regular visa safer than an e-Visa.", "**A mother who travels to a Delhi hospital with her son.** She needs a medical visa and he needs the attendant visa. A tourist visa is the wrong paper, even if they also plan to see the Lotus Temple."),
      "If your own case sits between two types, write down your main purpose in one sentence. Then compare it with the visa descriptions on the official website."
    ),
    S("India visa Sri Lanka: what to say in the interview questions",
      "Most people never face an interview, but an officer at the airport may ask two or three simple questions. Answer briefly and truthfully: why you came, where you sleep tonight and when you fly home.",
      "Keep these four things within reach, not in the checked suitcase: passport, printed visa approval, the first hotel's address and the return ticket. If older relatives do not speak English or Hindi, stand in the queue together and tell the officer that you are one family.",
      "If something in the visa does not match your passport, say so at the airline counter in Colombo. It is much easier to solve a spelling problem before the flight than after it."
    ),
    S("After the visa: where will you go?",
      "With the paperwork done, the pleasant part begins. These guides are written for travellers from Sri Lanka:",
      ol(
        "[Dambadiva Vandana](" + L.dambadiva + "): the sacred places, routes and vehicles.",
        "[Taj Mahal, Agra and Jaipur](" + L.taj + "): with the lower SAARC ticket prices.",
        "[Delhi trip](" + L.delhi + "): sights, markets and hotels.",
        "[Shimla and Manali](" + L.hills + "): snow and pine forests.",
        "[India tour packages and budget](" + L.cost + "): what a trip really costs in LKR."
      ),
      "Questions about cars and routes reach us on [WhatsApp](" + WA + "). For questions about your visa, please ask the official help desk, since only they can see your file."
    ),
  ],
  faqs: [
    Q("When should I apply for my India visa from Sri Lanka?", "For an e-Visa, two to three weeks before the flight is comfortable. For the free pilgrim visa, start eight to ten weeks before."),
    Q("How do I apply for an India visa in Sri Lanka?", "Use the official site indianvisaonline.gov.in for the e-Visa. For other visa types, go through the visa application centre."),
    Q("Can Sri Lankans get a visa on arrival in India?", "Do not plan on it. Apply for the e-Visa before you fly, at least four days before arrival."),
    Q("How long does the India e-Visa take?", "Many applications are answered within a few days, but there is no guarantee. Apply about three weeks before travel."),
    Q("How much is the India visa fee for Sri Lanka?", "US$10 for a 30-day e-Tourist Visa in April to June and US$25 in other months. One-year and five-year visas are listed at US$25, plus bank charges."),
    Q("Is the Indian visa free for Buddhist pilgrims?", "It can be, for groups of ten or more with a recommendation from the Ministry of Buddhasasana. The visa centre charges a service fee."),
    Q("Can I enter India from Nepal on an e-Visa?", "Not by land. You may enter only through the listed airports and seaports."),
    Q("Can I extend a 30-day e-Tourist Visa?", "No. It cannot be extended or converted. Choose the one-year visa if you need more time."),
    Q("Do children need their own visa?", "Yes. Each child needs a passport and a separate application."),
    Q("Where are the Indian visa centres in Sri Lanka?", "In Colombo, Kandy, Jaffna, Hambantota and Batticaloa, according to the High Commission's note of July 2026."),
    Q("Do I need a printed copy of the visa?", "Yes, carry a printed ETA. Airline staff may ask for it, and it helps when your phone has no battery."),
    Q("How much passport validity do I need?", "At least six months from the day you arrive in India, with two blank pages."),
    Q("Can I visit a hospital on a tourist visa?", "For planned treatment, use the e-Medical Visa. The hospital will tell you which letter you need."),
    Q("What if I change my arrival airport?", "Changes are covered in the official FAQ. The new airport must be on the list for e-Visa entry. Check the answer before you rebook."),
    Q("Is the e-Arrival Card the same as a visa?", "No. It is a free online form for arrival, filled in within 72 hours before landing. You need both."),
    Q("Can I pay the visa fee with a Sri Lankan debit card?", "Often yes, if the bank has enabled foreign online payments. Call the bank first, and keep a second card ready."),
    Q("Can Go India Cab help with the visa form?", "No. We provide cars with drivers. We can confirm your booking in writing if you need proof of travel plans."),
  ],
}
