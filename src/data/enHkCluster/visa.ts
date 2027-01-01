import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, hkd, img, type HkPage } from "./shared"

// Checked 1 January 2027 on cgihk.gov.in: visa service page, General Instructions (5 to 7 working days, biometrics, residents only), holiday list 2027, Photo_specifications.pdf (50 x 50 mm). No fee in HK$ is shown there.
// e-Visa: list of 175 places and fee PDF dated 8 September 2026 on indianvisaonline.gov.in. Hong Kong and China are not on it.
// Keyword Planner, Hong Kong, a month. 1k to 10k: indian consulate hong kong, india consulate hong kong, indian embassy hong kong, consulate general of india hong kong.
// 100 to 1k: india visa, india visa hong kong, india visa application (hong kong), india visa online, india e visa, indian consulate hong kong appointment, e arrival card india, india arrival card, bls hong kong, united centre admiralty, hksar passport visa free countries.
// 10 to 100: india tourist visa, india business visa, visa to india, apply india visa, india visa fee hong kong, india visa photo size, india visa processing time, india visa requirements, india visa on arrival, bno passport india visa, oci card hong kong.
export const visa: HkPage = {
  slug: "india-visa-hong-kong-cab",
  navTitle: "India visa for Hong Kong 2027",
  navNote: "Indian Consulate in Admiralty, papers, photo, biometrics, e-Visa rules, and your Delhi cab",
  metaTitle: "India Visa Hong Kong 2027: Consulate, Papers & Delhi Cab",
  metaDescription: "India visa for Hong Kong residents: Indian Consulate appointment in Admiralty, papers, photo size, 5 to 7 working days, e-Visa rules and your Delhi cab.",
  h1: "India Visa 2027 for Hong Kong",
  h1Tagline: "Visa steps and Delhi cab booking",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "india visa hong kong",
  ctaHeading: "Visa in hand? Book your Delhi cab",
  intro: "An **India visa in Hong Kong** takes one visit to the **Indian Consulate** in Admiralty and about a week of waiting, if your papers are right. This page shows the steps, the photo rule, and who can use the e-Visa. When your visa is ready, we have a **cab with a driver** ready in Delhi. We do not sell visas. We help you plan the trip around one.",
  quick: {
    q: "How do I get an India visa in Hong Kong?",
    a: "Fill in the form at **indianvisaonline.gov.in**, book a time at **appointment.cgihk.gov.in**, and go in person to the **Consulate General of India, 16/F, United Centre, 95 Queensway, Admiralty**. Papers are taken **Monday to Friday, 9:30 am to 12:30 pm**. The standard time is **5 to 7 working days**. HKSAR passport holders **cannot use the e-Visa**.",
  },
  hero: img("/tour-photos/india-gate-delhi-at-sunset.jpg", 1400, 875, "India Gate, New Delhi", "India Gate in New Delhi under an orange sunset sky with visitors on the avenue"),
  sections: [
    S("India visa Hong Kong: which visa do you need?",
      "Your **passport** decides the visa, not your home address. Find your line in this table first.",
      table(
        ["Your passport", "Visa for a holiday in India", "Where you apply"],
        [
          ["HKSAR passport", "Paper tourist visa", "Consulate in Admiralty"],
          ["Chinese (PRC) passport", "Paper tourist visa, more papers", "Consulate in Admiralty"],
          ["BN(O) passport", "Ask the Consulate first", "Consulate in Admiralty"],
          ["British, Australian, Canadian, US, EU", "e-Tourist Visa", "Online"],
          ["Philippine or Indonesian", "e-Tourist Visa", "Online"],
          ["Indian passport", "No visa", "Not needed"],
          ["OCI card holder", "No visa", "Carry the card and passport"],
        ],
        "e-Visa list read on indianvisaonline.gov.in on 1 January 2027."
      ),
      "Many Hong Kong families hold two kinds of passport. In that case each person follows their own line. A mother with a British passport can apply online, while her son with an HKSAR passport must visit the Consulate. Plan around the slower one.",
      "**One more rule:** the person must be a resident of Hong Kong or Macau. Visitors who only pass through the city can ask, but the Consulate says it decides such cases one by one."
    ),
    S("Indian Consulate Hong Kong: address, hours and appointment",
      "People also search for the **Indian embassy in Hong Kong**. There is no embassy here, because Hong Kong is not a capital. The **Consulate General of India** does the same visa work, for Hong Kong and Macau.",
      table(
        ["Detail", "What the Consulate says"],
        [
          ["Address", "Unit A, 16th Floor, United Centre, 95 Queensway, Admiralty"],
          ["Nearest MTR", "Admiralty station"],
          ["Hand in visa papers", "Monday to Friday, 9:30 am to 12:30 pm"],
          ["Collect the visa", "4:30 pm to 5:30 pm"],
          ["Appointment", "Needed: appointment.cgihk.gov.in"],
          ["Telephone", "(852) 3970 9900"],
          ["Email", "inf.hongkong@mea.gov.in"],
        ],
        "From cgihk.gov.in on 1 January 2027. Look again on the day before your visit."
      ),
      h3("How to book the appointment"),
      ol(
        "Finish the online visa form first. You get an application number.",
        "Open the appointment page and enter that number.",
        "Choose a morning. Early times leave room if a paper is missing.",
        "Print the form and the appointment page.",
        "Arrive ten minutes early. United Centre has office lifts that are busy at 9:30 am."
      ),
      "Some websites still talk about a BLS visa centre in Hong Kong. The Consulate's own visa page tells people to hand in visa papers **at the Consulate**. Follow the official page."
    ),
    S("India visa application: step by step from Hong Kong",
      ol(
        "**Check your passport.** It must be valid for at least 180 more days, with two blank pages side by side.",
        "**Fill in the form** at indianvisaonline.gov.in. Choose the regular visa, not the e-Visa, and choose Hong Kong as the mission.",
        "**Write names exactly** as in the passport. Put the full name in the right order, and do not leave out your Chinese given name.",
        "**List past trips** to Pakistan or any family links there, if the form asks. Be honest. A wrong answer causes more delay than a true one.",
        "**Print and sign** the form.",
        "**Book the appointment** and visit in person for fingerprints and a photo.",
        "**Keep the receipt.** You need it to collect the passport.",
        "**Read the visa sticker** before you leave the counter: name, passport number, dates and number of entries."
      ),
      "The form asks for an address and a contact in India. Your first hotel is fine for the address. For the contact, write the hotel name and phone number. If you have already booked a cab with us, we can send you a booking note with the route and dates. It supports your travel plan, but it does not replace a hotel booking.",
      "**Save the number.** The web form can close if you stop halfway. The temporary number lets you return to it."
    ),
    S("India visa requirements: papers for a tourist visa",
      table(
        ["Paper", "Tip"],
        [
          ["Printed visa form", "Signed, same signature as in the passport"],
          ["Original passport", "180 days of validity, two blank pages together"],
          ["Copy of the passport photo page", "If you hold two nationalities, copy both passports"],
          ["Copy of Hong Kong or Macau ID", "Or a copy of your valid Hong Kong visa"],
          ["Travel plan", "One page with dates and cities is enough"],
          ["Return or onward ticket", "Choose one that can be changed"],
          ["Latest local bank statement", "With your name on it"],
          ["Proof of your stay", "Hotel booking, or a letter and ID from your host in India"],
          ["Form II, Form III and Form IV", "Download them from the Consulate's visa page"],
        ],
        "Our summary of the tourist visa list on the Consulate's page. Bring the originals too."
      ),
      h3("Extra papers for Chinese passport holders"),
      "The Consulate asks for the original **household register (hukou)** with an English translation, and a **notarised certificate of no criminal record**. Both take time to get from the mainland. Start two to three months before the trip.",
      h3("Staying with friends or family in India"),
      "Ask your host for a signed letter, proof of address and a copy of an Indian ID. The names and the address must match your form."
    ),
    S("India visa photo size and biometrics",
      "**The photo must be 2 x 2 inches, or 50 x 50 mm.** This is not the Hong Kong ID size. Tell the photo shop \"India visa\", and check the print before you pay.",
      ol(
        "Colour photo, with a plain light background.",
        "Full face from the front, eyes open, natural expression.",
        "The whole head in the picture, from hair to chin, and the shoulders.",
        "No shadow on the face or on the wall.",
        "No hat or scarf, except for religious reasons, and the whole face must still be clear.",
        "Ordinary glasses are shown as fine in the sample, but without reflection."
      ),
      "**Fingerprints:** every applicant comes in person, because the Consulate takes biometric data. There are two exceptions. A legal guardian may hand in papers for a child **under 12**. A representative with a signed letter may do it for a person **over 70**.",
      "This matters for families. Grandmother can stay at home if she is over 70, but a 13-year-old must miss a morning of school."
    ),
    S("India visa processing time: when should you apply?",
      "**The Consulate gives 5 to 7 working days as the standard time.** Some kinds of visa can take one or two months. Weekends and holidays do not count as working days.",
      table(
        ["You fly in", "Apply by", "Reason"],
        [
          ["February, Lunar New Year", "Mid-December", "Full appointment book, long holiday"],
          ["Late March, Easter", "Early February", "School families apply at the same time"],
          ["July and August", "Late May", "Summer holiday"],
          ["October, National Day", "Mid-August", "Peak season begins in India"],
          ["December, Christmas", "Late October", "Diwali and year-end holidays"],
        ],
        "Our advice, with a safety margin. It is not an official deadline."
      ),
      "Do not apply too early either. Ask at the counter whether your visa starts on the day it is issued or on the day you arrive. If it starts on the issue date, a visa made in May may not help you in November.",
      "**Last-minute work trip?** Call the Consulate and explain. Nobody else can promise you a faster visa, and we would not trust anyone who does."
    ),
    S("Indian Consulate holidays in 2027",
      "The Consulate closes on Hong Kong holidays and on some Indian ones. Mark these days before you choose an appointment.",
      table(
        ["Month", "Closed on"],
        [
          ["January", "1 January, 26 January (Republic Day)"],
          ["February", "8 February (Lunar New Year)"],
          ["March", "23 March (Holi), 26 March (Good Friday)"],
          ["May", "17 May, 20 May (Buddha Purnima)"],
          ["July", "1 July (HKSAR Establishment Day)"],
          ["October", "1 and 4 October (National Day), 29 October (Diwali)"],
        ],
        "Weekday closures from the Consulate's 2027 holiday list. Weekend dates are left out."
      ),
      "Note the small differences from the Hong Kong calendar. The Consulate's list has 4 October, but it does not show Easter Monday, Ching Ming or Chung Yeung. If your appointment is on such a day, phone first."
    ),
    S("India visa fee in Hong Kong",
      "**We found no fee in Hong Kong dollars on the Consulate's public pages.** Prices on travel blogs differ a lot, so we do not repeat them. Ask by phone or email, and ask how you can pay. Bring cash and a card to be safe.",
      "For passports that can use the e-Visa, the fee is public. These are the official prices in US dollars:",
      table(
        ["Passport", "30 days, April to June", "30 days, July to March", "1 year", "5 years"],
        [
          ["United Kingdom", "$10", "$25", "$40", "$484"],
          ["Australia, Canada, France", "$10", "$25", "$40", "$200"],
          ["United States", "$10", "$25", "$40", "$160"],
          ["Singapore", "$10", "$25", "$25", "$200"],
          ["Philippines, Thailand, Malaysia", "Free", "Free", "$40", "$200"],
          ["Indonesia", "Free", "Free", "Free", "Free"],
          ["Japan", "$10", "$25", "$25", "$25"],
          ["Taiwan, South Korea", "$10", "$25", "$40", "$200"],
        ],
        "Official e-Tourist Visa fee list dated 8 September 2026. The bank adds 3%."
      ),
      "US$25 is about HK$195. If an agent asks for HK$1,000 for a 30-day e-Visa, you are paying mostly for the agent."
    ),
    {
      ...S("India e-Visa: who in Hong Kong can use it?",
        "The **India e-Visa** is open to 175 countries and regions. **Hong Kong, Macau and China are not among them.** This surprises people, because Taiwan is on the list, and because older articles say that Hong Kong was added years ago. The list today is what counts at the airport.",
        h3("If your passport is on the list"),
        ol(
          "Use only **indianvisaonline.gov.in**. Many websites look official and charge extra.",
          "Apply at least four days before you land. Two weeks is safer.",
          "Upload a square photo and a clear scan of the passport page.",
          "Pay by card, and wait for the email that says \"granted\".",
          "Print it. You get the stamp when you arrive in Delhi."
        ),
        "**Visa on arrival:** do not plan on it. Without a visa or an approved e-Visa, the airline in Hong Kong will not let you board."
      ),
      photo: img("/guest-photos/family-with-bouquet-and-suitcases-beside-white-suv.jpg", 1400, 854, "Guests with their bags beside the cab", "Four people with a bouquet and three suitcases standing next to a silver SUV"),
    },
    S("BN(O) passport and India visa",
      "BN(O) is the most unclear case, so we want to be careful. The e-Visa list names the **United Kingdom**, and gives no line for British National (Overseas). Some people read this as a yes, and others as a no.",
      ol(
        "Email the Consulate and ask which passport you should use. Keep the reply.",
        "If you also have an HKSAR passport, a paper visa in that passport is the simple way.",
        "Use one passport for the visa, the flight and the hotel. Do not mix them.",
        "If you hold full British citizenship, use that passport and apply online."
      ),
      "Do not test it at the airport. A refused boarding costs you the flight, the first hotel night and the cab. If that happens, call us at once, so we can try to move your dates under the terms of your booking."
    ),
    S("India business visa from Hong Kong",
      "For meetings, buying trips and trade fairs you need a **business visa**, not a tourist visa. The paper list is longer, because two companies must write letters.",
      table(
        ["From your Hong Kong company", "From the company in India"],
        [
          ["Letter with purpose and dates of the visit", "Invitation letter with purpose and dates"],
          ["Company profile", "Company profile"],
          ["Business registration", "Certificate of incorporation"],
          ["Your business card", "PAN card, and ID of the person who signs"],
        ],
        "In addition to the form, passport, Hong Kong ID, Form II and Form III."
      ),
      "Ask your partner in India for the papers first. They are usually the slow part. Both letters should give the same dates, and the same spelling of your name.",
      `For the trip itself, a cab for eight hours and 80 km in Delhi, Gurugram or Noida costs ${fare(2000)} for a sedan, and ${fare(3500)} for an Innova Crysta. Airport pickup and meeting plans are on our page for the [Delhi airport cab](` + L.airport + ")."
    ),
    S("Children, grandparents and groups: one plan for all visas",
      "Every traveller needs a visa, even a baby. These hints save a second trip to Admiralty:",
      ol(
        "**Child under 12:** the legal guardian can hand in the papers. Bring the birth certificate and both parents' ID.",
        "**Teenager:** comes in person. Book the same morning as the parents.",
        "**Parent over 70:** a signed letter lets a family member go. Add a copy of that person's ID.",
        "**Helper travelling with the family:** a Philippine or Indonesian passport can use the e-Visa, and the 30-day version is free.",
        "**Group of ten or more:** ask the Consulate how to send a group. Make one list with names, passport numbers and expiry dates."
      ),
      "The group leader should give everyone the same travel plan to attach. If one person writes Jaipur and another writes Goa, the counter will ask questions.",
      "For the road, a minibus keeps the group together. Seats and prices per person are on our [Hong Kong main page](" + HUB + ")."
    ),
    S("The morning at the Consulate: what happens inside",
      "Most people are nervous for no reason. The visit is short if the papers are in order.",
      ol(
        "Take the office lift in United Centre, and allow time for the queue in the lobby.",
        "Show your appointment page and identity card.",
        "Wait for your turn. Keep the papers in the same order as the Consulate's list.",
        "The officer checks the form against the passport. Small mistakes may mean a new printout.",
        "Fingerprints and a photo are taken for the biometric record.",
        "You pay the fee, if it is due then, and get a receipt with a collection date."
      ),
      "Bring a pen, one extra photo, a glue stick and copies of everything. There are print shops around Admiralty and Wan Chai, but running to one can cost you the slot.",
      "Collection is late in the afternoon, from 4:30 pm. If your office is in Central or Admiralty, this fits well after work. Check the sticker before you step back into the lift."
    ),
    S("Common mistakes that delay an India visa",
      table(
        ["Mistake", "What to do"],
        [
          ["Chinese name in the wrong box", "Surname and given name exactly as in the passport"],
          ["Photo at Hong Kong ID size", "Print 50 x 50 mm"],
          ["Passport ends in five months", "Renew it first, then apply"],
          ["Blank pages are not side by side", "Ask about it before you book the ticket"],
          ["e-Visa form filled in by an HKSAR holder", "Use the regular visa form"],
          ["Tourist visa for a trade fair", "Apply for a business visa"],
          ["Single entry for India and Nepal", "Ask for multiple entry"],
          ["No printout of the form", "Print two copies at home"],
        ]
      ),
      "Check each other's forms at the kitchen table. A second pair of eyes finds most errors in five minutes."
    ),
    S("Nepal, Bhutan or Sri Lanka in the same trip",
      "Many Hong Kong travellers join India with Kathmandu, or visit **Lumbini** on a Buddhist journey. Each time you leave India, one entry is used. To return, you need another.",
      ol(
        "Write the whole route on your travel plan, with dates for both countries.",
        "Ask for a **multiple-entry visa** at the counter.",
        "Read the number of entries on the sticker when you collect it.",
        "Check Nepal's own visa rule for your passport. It is a separate visa."
      ),
      "**Only changing planes in India?** If you stay inside the transit area with one ticket, ask your airline. If you must collect your bags or change terminals, you may need a **transit visa**. The Consulate lists it as its own type, and it is not for sightseeing."
    ),
    S("e-Arrival Card for India: after the visa, before the flight",
      "The visa is step one. The **e-Arrival Card** is step two. It replaces the paper card at the airport, and it is free.",
      ol(
        "Open the official page during the three days before you land.",
        "Enter passport, flight number and your first address in India.",
        "Save the QR code as a picture, as airport Wi-Fi can be slow.",
        "Show it at immigration with your passport."
      ),
      "It is not a visa, and it does not replace one. Pictures of each screen are in our [e-Arrival Card guide](/blog/india-e-arrival-card).",
      "Pack these in your hand luggage: passport, printed visa papers, hotel address, return ticket, our WhatsApp number and a pen."
    ),
    S("Before you pay for flights: a safe order for booking",
      "The usual advice is to have the visa before you buy the ticket. But the Consulate asks for a ticket with the papers. Here is an order that works:",
      table(
        ["Week", "Do this", "Cost at risk"],
        [
          ["8 weeks before", "Choose dates, check passports", "None"],
          ["7 weeks before", "Book hotels with free cancellation", "None"],
          ["6 weeks before", "Hold a ticket that can be changed", "Small fee"],
          ["5 weeks before", "Visit the Consulate", "Visa fee"],
          ["4 weeks before", "Visa arrives, confirm the cab", "15% advance"],
          ["3 days before", "Fill in the e-Arrival Card", "None"],
        ]
      ),
      "We can hold a plan and a price for you while you wait for the visa. Please pay the advance only when the visa is in your hand."
    ),
    {
      ...S("After the visa: your first trip by cab from Delhi",
        "Now the nice part. These are the plans that Hong Kong visitors ask for most:",
        table(
          ["Trip", "Days", "Sedan for the whole cab"],
          [
            ["Taj Mahal and back", "1", fare(6048)],
            ["Taj Mahal with one night in Agra", "2", fare(6500)],
            ["Delhi, Agra and Jaipur", "4", fare(13000)],
            ["Jaipur, Jodhpur and Udaipur", "8", fare(26000)],
          ],
          "Driver and fuel included. Tolls, parking, state tax and GST are extra."
        ),
        "A 30-day visa is more than enough for all of these. Full plans are on our pages for the [Taj Mahal tour by cab](" + L.taj + ") and the [Rajasthan trip by private cab](" + L.rajasthan + ").",
        `Travelling alone? The day rate of ${hkd(3250)} is for the cab, so a friend makes the trip half the price.`
      ),
      photo: img("/tour-photos/taj-mahal-agra-young-travellers-by-the-pool.jpg", 1024, 682, "Young travellers at the Taj Mahal", "Group of about fifteen young people smiling in front of the pool and the Taj Mahal in Agra"),
    },
    S("All cabs with fares in Hong Kong dollars",
      fleetTable("hk", [4, 7], "Price per vehicle. HK$1 is about ₹11.93. Each day has 250 km and the driver allowance. Tolls, parking, state tax and GST are extra."),
      "Put the number of people on your visa list into this table. Choose one size bigger if everyone carries a large suitcase."
    ),
    S("Cancelled or refused visa: what about your cab?",
      "It is rare, but a visa can be refused or arrive late. Tell us as soon as you know. Changes and refunds follow the terms in your booking, so read them before you pay the advance. If you only need new dates, we look for a free cab on those days.",
      "**If the visa is late,** ask the Consulate for the status with your application number. Then move the flight first, the hotel second and the cab last. The cab is the easiest part to change.",
      "**If it is refused,** ask whether you may apply again and with which papers. Do not send the same papers through an agent. Travel insurance often does not pay for a refused visa, so check that line in your policy."
    ),
    S("India tourist visa or another type? Check your purpose",
      "The tourist visa covers more than sightseeing. Look at the real reason for your trip, and choose before you fill in the form, because the type cannot be changed later in India.",
      table(
        ["You want to", "Visa type"],
        [
          ["See the Taj Mahal, forts and temples", "Tourist"],
          ["Visit friends or relatives", "Tourist"],
          ["Join a short yoga course", "Tourist"],
          ["Climb a high Himalayan peak with an expedition", "Mountaineering, a tourist sub-type"],
          ["Meet suppliers or visit a trade fair", "Business"],
          ["Speak at or attend a conference", "Conference, with extra approval"],
          ["Study for a term", "Student"],
          ["Change planes and leave the same day", "Transit"],
        ],
        "Simplified from the Consulate's visa page."
      ),
      "The Consulate writes that tourist visas are in most cases **not extendable**. If you think you need five weeks, do not ask for four. Leave India at least one day before the last date, as a cancelled flight is no excuse at the counter."
    ),
    S("How to fill in the India visa form with a Hong Kong name",
      "The form was made for names with a first name and a surname. Hong Kong names need a little care.",
      table(
        ["Box in the form", "Example for CHAN Tai Man, Peter"],
        [
          ["Surname", "CHAN"],
          ["Given name", "TAI MAN PETER, if all of it is printed in the passport"],
          ["Changed your name?", "Yes, if you have used another legal name"],
          ["Town of birth", "As printed in the passport"],
          ["National ID number", "Your Hong Kong identity card number"],
          ["Nationality by birth", "Be exact, above all if you were born elsewhere"],
          ["Places to visit", "DELHI, AGRA, JAIPUR"],
          ["Port of arrival and exit", "DELHI"],
        ],
        "An invented name, used only as an example."
      ),
      "An English name that is not in the passport does not belong in the form. Use the same spelling for the flight, the hotel and the cab. Then every list matches when a guard checks you at the door.",
      "The form also asks about your parents, your job and your employer. Retired? Write it, and add your old job. Students write the school. Empty boxes are the most common reason why people are sent away to print again."
    ),
    S("A travel plan you can attach to the visa papers",
      "The plan does not need design or long text. One page is enough. Here is a sample for a seven-day trip that you can copy and change:",
      table(
        ["Day", "City", "Plan", "Night"],
        [
          ["1", "Delhi", "Arrive from Hong Kong, airport cab to hotel", "Delhi"],
          ["2", "Delhi", "India Gate, Humayun's Tomb, Qutub Minar", "Delhi"],
          ["3", "Agra", "Cab from Delhi, Agra Fort", "Agra"],
          ["4", "Jaipur", "Taj Mahal at sunrise, Fatehpur Sikri, drive on", "Jaipur"],
          ["5", "Jaipur", "Amber Fort, City Palace, Hawa Mahal", "Jaipur"],
          ["6", "Delhi", "Cab back to Delhi, shopping", "Delhi"],
          ["7", "Hong Kong", "Flight home", "None"],
        ]
      ),
      `Put the hotel name beside each night and your flight number at the top. Days 3 to 6 are the famous Golden Triangle. With a private sedan those four days cost ${fare(13000)} for the whole cab.`,
      "Small changes after you get the visa are normal. Nobody checks at a hotel whether you moved Jaipur by a day. But do not write a plan that you never mean to follow."
    ),
    S("Living in Hong Kong with a foreign passport",
      "Hong Kong is full of people with passports from elsewhere. If your country is on the e-Visa list, apply online, and you never need to visit Admiralty. If it is not, the Consulate accepts residents who show a valid Hong Kong visa or ID card.",
      ol(
        "**Work visa holders:** copy the visa page or the e-visa notice, and the front and back of your ID card.",
        "**Students:** add the student card and a letter from your university.",
        "**Dependants:** add the sponsor's ID and proof of the relationship.",
        "**Passport of Pakistan, or family origin there:** more forms are needed, and it takes much longer. Ask before you plan anything.",
        "**Two passports:** show both. Hiding one causes trouble."
      ),
      "**Macau residents** use the same Consulate. Ask by email whether an officer visits Macau in the month you need, before you buy a ferry ticket."
    ),
    S("OCI card in Hong Kong: do you still need a visa?",
      "Hong Kong has an old Indian community, and many families hold foreign passports with an **OCI card**. An OCI holder does not need a tourist visa. Carry the card together with the valid passport. If you have renewed the passport since the card was made, read the rule about updating your details on the official OCI website before you fly.",
      "At monuments, take the OCI card with you and ask at the ticket window which price applies. Your friends with HKSAR passports pay the price for foreign visitors.",
      "OCI cards are a service of the Consulate, like visas and Indian passports. Use the same appointment website and choose the correct service, because a visa slot does not help you with an OCI question."
    ),
    S("Places in India that need more than a visa",
      "A tourist visa opens almost the whole country. Some border areas need an extra permit as well:",
      table(
        ["Region", "What to know"],
        [
          ["Delhi, Agra, Rajasthan, Varanasi, Rishikesh", "Visa only"],
          ["Leh town in Ladakh", "Visa only, permits for lakes and high valleys"],
          ["Sikkim", "Permit for foreign visitors"],
          ["Arunachal Pradesh", "Special permit, apply early"],
          ["Andaman Islands", "Visa, with some closed islands"],
        ],
        "General guide. Rules can change, and some passports have stricter rules."
      ),
      "Our cabs start in Delhi and serve the north. If your dream is Ladakh in summer, tell us early, so the permit, the height and the days of rest can be part of the plan."
    ),
    S("How to book your cab while you wait for the visa",
      ol(
        "Send your dates and the names of the places on [WhatsApp](" + WA + ").",
        "Get a route, a cab and a written fare.",
        "Use the route for the travel plan in your visa papers.",
        "Tell us when the visa is ready, and pay 15% to confirm.",
        "Receive the driver's name, phone number and number plate before you fly."
      ),
      "We are a cab company in Delhi, not a visa agent. Nobody from our team will ask for your passport password, bank code or visa fee. If a message asks for that in our name, please call us."
    ),
  ],
  faqs: [
    Q("Do Hong Kong people need a visa for India?", "Yes. HKSAR passport holders need a visa before they travel. India is not one of the visa-free places for the HKSAR passport."),
    Q("Can HKSAR passport holders apply for an India e-Visa?", "No. Hong Kong is not on the official list of 175 countries and regions. Apply for a paper visa at the Consulate in Admiralty."),
    Q("Where is the Indian Consulate in Hong Kong?", "Unit A, 16th Floor, United Centre, 95 Queensway, Admiralty. It is close to Admiralty MTR station."),
    Q("Do I need an appointment at the Indian Consulate?", "Yes. Complete the visa form first, then book at appointment.cgihk.gov.in with your application number."),
    Q("How long does an India visa take in Hong Kong?", "The Consulate gives 5 to 7 working days as the standard time. Some visas take one to two months."),
    Q("How much is an India visa in Hong Kong?", "The Consulate's public pages show no price in Hong Kong dollars. Call (852) 3970 9900 or send an email to ask."),
    Q("What is the photo size for an India visa?", "50 x 50 mm, in colour, with a plain light background and your full face from the front."),
    Q("Can someone else hand in my visa papers?", "Only in two cases: a legal guardian for a child under 12, and a representative with a letter for a person over 70. Everyone else goes in person for biometrics."),
    Q("How long must my passport be valid?", "At least 180 days more, with two blank pages side by side."),
    Q("Can I use my BN(O) passport for India?", "The e-Visa list does not mention BN(O). Ask the Consulate in writing before you apply or book a flight."),
    Q("Do I need a visa for India if I live in Hong Kong with a British passport?", "Yes, but you can get it online. The 30-day e-Tourist Visa costs US$10 from April to June and US$25 from July to March."),
    Q("Does a Philippine helper need a visa to travel with us?", "Yes. She or he can apply for the e-Visa online, and the 30-day version has no fee for Philippine passports."),
    Q("Is the India e-Arrival Card the same as a visa?", "No. It is a free online form that you complete during the three days before you land. You still need a visa."),
    Q("Can I attend a trade fair in Delhi with a tourist visa?", "No. Meetings, buying and trade fairs need a business visa with letters from both companies."),
    Q("Can Go India Cab get me a visa?", "No. We provide the cab and driver. We can give you a route and booking note for your travel plan."),
    Q("Should I book the cab before I have the visa?", "Ask for the fare early, and pay the 15% advance after the visa is issued. This is the safest order."),
  ],
}
