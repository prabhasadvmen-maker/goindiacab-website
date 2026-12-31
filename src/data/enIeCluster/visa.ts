import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type IePage } from "./shared"

// Read 31 December 2026: indianvisaonline.gov.in/evisa/tvoa.html (instructions, FAQ, checkpost list) and its e-Tourist fee list (Ireland: US$10/25/40/200).
// Embassy of India, Dublin: address, counter hours and postal rule as quoted by search results from its tourist visa page; the site itself blocks automated reading. RECHECK by hand.
// Euro figures: US$1 = ₹92.9, €1 = ₹99.35 (src/lib/fx.tsx).
export const visa: IePage = {
  slug: "india-visa-from-ireland",
  navTitle: "India visa from Ireland",
  navNote: "e-Visa fee in euro, photo rules, Indian Embassy Dublin, OCI and your Delhi airport taxi",
  metaTitle: "India Visa from Ireland 2027: e-Visa Fee & Delhi Taxi",
  metaDescription: "India visa from Ireland in 2027: e-Visa fee for Irish citizens, photo size, documents, Indian Embassy Dublin, OCI, and a Delhi airport taxi with rates.",
  h1: "India Visa from Ireland 2027",
  h1Tagline: "e-Visa Fee and Delhi Taxi",
  h1Stacked: true,
  h1Plain: true,
  guide: true,
  primaryKeyword: "india visa ireland",
  ctaHeading: "Visa granted? Book your Delhi taxi",
  intro: "Irish citizens need a visa for India, and most holidaymakers can get one online without visiting an office. This guide covers the **India visa from Ireland** in plain steps: the e-Visa fee, the photo size, the documents, the Indian Embassy in Dublin, OCI cards, and the taxi that meets you when you land in Delhi.",
  quick: {
    q: "What is the India visa fee for an Irish passport?",
    a: "Yes. The **e-Tourist Visa for an Irish passport costs US$25 for 30 days** (US$10 if you arrive in April, May or June), **US$40 for one year** and **US$200 for five years**. A card payment adds 3%. Apply at **indianvisaonline.gov.in**, no later than **4 days** and no earlier than **120 days** before you arrive.",
  },
  hero: img("/guest-photos/delhi-airport-arrival-guests-with-goindiacab-sign.jpg", 946, 946, "Four guests outside Delhi Airport", "Four smiling women waving in front of Delhi Airport with a car-shaped GoIndiaCab sign, bags and suitcases"),
  sections: [
    S("India visa cost for Irish citizens in 2027",
      "The fee depends on your passport, not on where you live. These are the figures in the Ireland row of the official list.",
      table(
        ["India tourist visa", "Government fee", "With 3% card charge", "Roughly in euro"],
        [
          ["30 days, arriving April to June", "US$10", "US$10.30", "€10"],
          ["30 days, arriving July to March", "US$25", "US$25.75", "€24"],
          ["1 year", "US$40", "US$41.20", "€39"],
          ["5 years", "US$200", "US$206", "€193"],
        ],
        "Official e-Tourist fee list, read on 31 December 2026. Euro amounts are our own estimate; your bank sets the final rate."
      ),
      "Paying by PayPal costs a little more, as the site lists a 4% charge for it. There is nothing else to pay at the airport. You pay for the application, not for the result, so a cancelled trip or a refusal does not bring the money back.",
      "**Our business is taxis, not visas.** Go India Cab drives visitors around North India from Delhi and does not fill in visa forms. We wrote this page because the same questions reach our taxi desk every week."
    ),
    S("Delhi taxi rates 2027 for after you land",
      "Once the visa is settled, the next cost is the road. This is the price of a private taxi with a driver for trips outside Delhi:",
      fleetTable("ie", [3, 7], "2027 rates per vehicle with 250 km a day and ₹500 a day for the driver. €1 is about ₹99.35. Tolls, parking, state tax and GST are extra."),
      "You can book the cab before the visa is approved. Tell us that you are still waiting, and send the final landing date when you have it. All routes from the capital are on our page for a [private taxi in India for Irish visitors](" + HUB + ")."
    ),
    S("30 days, 1 year or 5 years: which India e-Visa to choose",
      h3("India 30 day visa"),
      "The 30 days begin when you first enter India, not when the email arrives. You can leave and come back within that time. For one holiday, such as Delhi, Agra and Rajasthan, this is enough.",
      h3("India 1 year visa"),
      "The clock starts with the approval, not with your flight. It suits anyone with two trips in mind, for example family in February and a tour in November. The gap in price is only US$15 for most of the year.",
      h3("India 5 year visa"),
      "At US$200 it equals five separate one-year visas. You save the paperwork, not the money. Check that your passport has several years left before you pay for this one.",
      "With the one-year and five-year visas, your days in India may not pass **180 in one calendar year**. None of the three can be extended or changed into another type after arrival."
    ),
    S("How to apply for an India e-Visa from Ireland",
      ol(
        "Open **indianvisaonline.gov.in/evisa** and choose the tab for a new e-Visa application.",
        "Select Ireland as nationality, the airport where you will land and your arrival date.",
        "Write down the temporary application number. You can save the form and finish it later.",
        "Copy your name, passport number and date of birth exactly from the passport.",
        "Fill in your parents' details, your job, an address in India and a contact at home.",
        "Upload the photo and the passport page.",
        "Read every line again, then pay by card or PayPal.",
        "Wait for the email. Look up the status on the same site and do not travel until the word **GRANTED** appears.",
        "Print the approval, called an ETA, and keep it with your passport."
      ),
      "The site says the form takes 10 to 15 minutes. Allow an hour the first time, mostly for the photo files. For the address in India, use your first hotel. For a contact in India, the hotel's phone number is usually enough.",
      "If money has left your account but the page still shows no payment, wait two hours and press the Verify Payment button before you try again."
    ),
    S("Questions on the India visa form that confuse people",
      "Most of the form is simple. These are the lines where Irish applicants stop and wonder.",
      table(
        ["Question", "What to write"],
        [
          ["Surname and given name", "As in the passport. If your Irish and English names differ, use the passport version"],
          ["Visible identification mark", "A mole, scar or birthmark that can be seen. Write \"none\" if you have none"],
          ["Religion", "Choose from the list; there is an option for others"],
          ["Places to be visited", "The main towns, for example Delhi, Agra, Jaipur"],
          ["Countries visited in the last 10 years", "List them as well as you can remember"],
          ["Reference in India", "Your first hotel, or the relative you will stay with"],
          ["Reference in Ireland", "A family member or friend who is not travelling with you"],
        ]
      ),
      "Fadas can cause trouble. If the form refuses a letter such as é or ó, type it without the accent, in the same way as the two printed lines at the bottom of your passport page. The towns you name are a plan, not a promise. You can still change your taxi route later."
    ),
    S("India visa photo size and passport scan",
      "Unclear files are a common reason for delay, so prepare them before you open the form.",
      table(
        ["File", "Format", "Size", "Rules"],
        [
          ["Your photo", "JPEG", "10 KB to 1 MB", "Square, white or light plain background, no border"],
          ["Passport photo page", "PDF", "10 KB to 300 KB", "All four corners visible, every letter sharp"],
          ["Extra letter, if asked", "PDF", "10 KB to 300 KB", "In English, on headed paper"],
        ],
        "From the instructions on the official e-Visa website."
      ),
      "Look straight at the camera with your eyes open. **Take off your glasses**, even if you wear them in your passport picture. The whole head must be in the frame, from hair to chin, with no shadow on the wall behind.",
      "A photo made for an Irish passport is not square, so do not upload it as it is. Crop it to equal height and width first. If the passport scan is too heavy, save it in grey or at a lower resolution, then zoom in to check that the numbers can still be read."
    ),
    S("India visa requirements and documents checklist",
      ol(
        "An **Irish passport book** with at least six months left and two empty pages. The passport card does not work for India.",
        "A return ticket or a ticket onward to another country.",
        "Enough money for your stay. A recent bank statement is useful if someone asks.",
        "A digital photo and a scan of the passport page.",
        "For a short yoga, cooking or language course: a letter from the school.",
        "For unpaid voluntary work of up to one month: a letter from the organisation.",
        "Your first address in India and the phone number there."
      ),
      "Visits to family and friends count as tourism, so you do not need a different visa to stay with relatives in Punjab or Kerala. A paid job, journalism and work for an NGO are not covered by any e-Visa."
    ),
    S("India visa processing time: when should you apply?",
      "The latest moment is **four days before arrival**, and the fee must be paid by then too. The official site does not promise a number of days. Many approvals come quickly, but a rejected photo can cost you a day or more, so do not plan around the minimum.",
      table(
        ["Before you fly", "What to do"],
        [
          ["3 months", "Check passport dates and compare flights from Dublin"],
          ["6 to 8 weeks", "Ask your GP or travel clinic about vaccines"],
          ["3 to 4 weeks", "Send the e-Visa application"],
          ["2 weeks", "Confirm the visa is granted and book your Delhi taxi"],
          ["3 days", "Complete the e-Arrival Card"],
          ["1 day", "Send us your flight number and first address"],
        ]
      ),
      "If something is wrong with a file, the site says you should normally hear within 24 hours. The message goes to the email address in your form. Look in the spam folder as well, and use the Reupload Data button to send a better copy."
    ),
    {
      ...S("Urgent India visa: is there an express service?",
        "**No. The Government of India does not sell an emergency or express e-Visa.** This is written on the official page. A website that offers a same-day e-Visa for a large fee is an agent, and it cannot move your form ahead of others.",
        "What can you do if you must travel this week? Apply online at once if at least four days remain. If fewer are left, call the Embassy of India in Dublin and explain the reason. A death or serious illness in the family is different from a cheap flight, and only the embassy can tell you what is possible.",
        "Do not fly in the hope of solving it at the counter. The airline will normally refuse to board you without a valid visa. If your date moves, tell our taxi desk early and we will move the pickup."
      ),
      photo: img("/tempo/guest-with-bouquet-and-luggage-beside-white-coach.jpg", 960, 1280, "A night arrival with flowers", "Woman with curly hair holding a red bouquet beside two suitcases and a man in a white shirt in front of a white coach at night"),
    },
    S("Indian Embassy Dublin: when you need a paper visa",
      "Most tourists never need to go there. The **Indian Embassy in Ireland** matters when the online route is closed to you, or when your trip is not a simple holiday.",
      table(
        ["Embassy of India, Dublin", "Details"],
        [
          ["Address", "69 Merrion Road, Ballsbridge, Dublin 4"],
          ["Visa papers accepted", "Monday to Friday, 9:30 am to 12:30 pm, except holidays"],
          ["How to submit", "At the counter with an appointment, or by post"],
          ["Website", "indianembassydublin.gov.in"],
        ],
        "As published on the embassy's tourist visa page. Hours and rules change, so check the website before you travel to Dublin."
      ),
      "For a paper visa you still start on the internet. Fill in the regular visa form on indianvisaonline.gov.in, print it, sign it and send it with your passport, photo and fee. Anyone using the post must include a registered envelope for the return of the passport.",
      h3("Who should ask the embassy?"),
      ol(
        "People with a Pakistani passport, or whose parents or grandparents were born in or lived permanently in Pakistan. The e-Visa is not open to them.",
        "Travellers who want to work, report news or work for an NGO.",
        "Holders of a diplomatic, official or refugee travel document.",
        "Anyone who plans to stay longer than an e-Visa allows."
      )
    ),
    {
      ...S("OCI card Ireland: for people with Indian roots",
        "An **OCI card** is for foreign citizens of Indian origin, and in some cases for their husbands and wives. With a valid card you do not need a visa at all. If your family visits India every year, compare the cost of one OCI application with many visas.",
        "The **OCI card application** begins on the Government of India's OCI services website. You then send or bring the papers to the embassy in Dublin. It takes far longer than an e-Visa, so do not start it a month before a flight. Use an e-Visa for this year's trip and apply for the card when you are home.",
        "Already have a card? Look at two things. Is it linked to your present passport? And is the name the same on both? Children and people who renewed a passport are the ones who most often forget. For **OCI renewal in Ireland**, follow the current rules on the embassy's website, since they changed more than once.",
        "OCI holders fill in the e-Arrival Card too. Our drivers regularly meet older parents who fly home on an OCI card. Tell us if someone needs a wheelchair at the airport, and we will keep the taxi close to the exit."
      ),
      photo: img("/ie/couple-garlands-bouquet-white-taxi.webp", 960, 1280, "An older couple welcomed with garlands", "Older couple in yellow marigold garlands receiving flowers from a man in a white shirt beside a white sedan taxi"),
    },
    S("Indian passport renewal in Ireland and trips home",
      "Indian citizens living in Dublin, Cork, Galway or Limerick do not need a visa for India. They need a valid Indian passport. For **Indian passport renewal in Ireland**, apply through the Passport Seva portal for Indian missions and follow the embassy's instructions on photos, papers and appointments.",
      "Renew before you book. Many Gulf and European airlines check the expiry date at the desk. Before you leave Ireland, also look at your Irish residence card. If it runs out while you are away, coming back can be harder than getting to India.",
      "If you have become an Irish citizen, you can no longer travel on your old Indian passport. Ask the embassy about surrendering it, then use an e-Visa or an OCI card."
    ),
    {
      ...S("Children and families: one visa each",
        "Every child needs a passport and a visa, even a baby. A child cannot travel on a parent's application. The photo rules are the same for infants: face to the front, eyes open and no hand or toy in the picture. Lay the baby on a white sheet and take the photo from above.",
        "Fill in the forms one after another and keep the same hotel, dates and airport on all of them. Then check each approval, not just the first one. It is easy to miss one wrong letter among five forms.",
        "If a child travels with one parent, or has a different surname, bring the birth certificate and a signed letter from the other parent. India may not ask, but an airline or border officer on the way might.",
        "For the taxi, count people and bags. Two adults, two children and four cases fit best in an Ertiga or Innova Crysta. Indian cabs rarely carry child seats, so pack your own."
      ),
      photo: img("/guest-photos/child-with-white-flowers-family-airport-welcome.jpg", 1200, 1600, "White flowers for the youngest traveller", "Boy in red holding white flowers with five adults and an older child around him in the airport arrivals area"),
    },
    {
      ...S("Group trips from Ireland: visas for clubs and parishes",
        "There is no single group e-Visa for a club, school or parish. Each traveller applies alone. It helps to name one organiser who keeps a list with four columns: passport expiry, application number, visa status and flight.",
        "Set your own deadline of four weeks before departure. Someone will always have an expired passport or a photo that is refused, and you want to find out then, not at the airport.",
        "Send us the final number of people when the visas are in. With a Tempo Traveller of 9 to 26 seats, the whole club leaves the airport together. Rates and routes are on our [minibus hire for India group tours](/en-ie/india-group-tour-minibus-hire) page. Look at the [Tempo Traveller with driver in Delhi](/tempo-traveller-on-rent-in-delhi) for seats and sizes."
      ),
      photo: img("/guest-photos/large-family-seniors-pink-bouquet-under-tree.jpg", 1600, 899, "A large family group with a welcome bouquet", "Ten people of different ages under a tree, with a woman in a blue sari receiving a pink bouquet beside a white car"),
    },
    S("e-Business and e-Medical visa for India",
      "Choose the type that matches your main reason for the trip. A tourist visa is wrong for a sales meeting or planned surgery.",
      table(
        ["Visa", "For", "Extra paper"],
        [
          ["e-Business", "Meetings, trade fairs, buying goods", "Business card, plus an invitation if you have one"],
          ["e-Medical", "Planned treatment in India", "Letter from the Indian hospital with a likely admission date"],
          ["e-Medical Attendant", "Up to two people with the patient", "Passport page and the patient's visa details"],
          ["e-Student", "A full course", "Admission letter and proof of funds"],
        ],
        "The fee for these types is on a separate list on the official website."
      ),
      "Doing business for three days and visiting the [Taj Mahal](/en-ie/delhi-to-taj-mahal-taxi) on the fourth is fine on an e-Business Visa. Our taxis take visitors to offices in Gurugram and Noida, wait during meetings and then drive on to Agra."
    ),
    S("Irish or British passport? Northern Ireland and dual citizens",
      "Many people on the island of Ireland can hold two passports. For India the choice makes a difference in price. The five-year e-Tourist Visa is listed at US$200 for Ireland and US$484 for the United Kingdom. The 30-day and one-year fees are the same.",
      "Apply with the passport you will travel on, and use that one from check-in to your return. Where the form asks about another nationality, answer honestly. Friends who use a British passport can read our [India visa guide for UK citizens](/en-gb/india-visa-for-uk-citizens).",
      "Living in Ireland on a different passport? Your nationality decides the rules and the fee. A Brazilian or Polish resident of Dublin applies as a citizen of Brazil or Poland, not of Ireland."
    ),
    S("India visa on arrival and entry by land",
      "**India has no visa on arrival for Irish citizens.** The official website limits it to nationals of Japan, South Korea and, with conditions, the UAE. You need the approval in your hand before you board.",
      "An e-Visa is accepted at the main international airports, including Delhi, Mumbai, Amritsar, Jaipur, Goa, Kochi, Varanasi and Chandigarh, and at listed seaports for cruise passengers.",
      "Land borders need care. The website's question page says you cannot enter by land with an e-Visa, while its list of checkposts now names several land points such as Attari and Raxaul. If you plan to come by road from Nepal, write to the e-Visa helpdesk and get a clear answer first. Flying from Kathmandu to Delhi avoids the problem."
    ),
    S("Cheapest month for an India visa, and the best month to travel",
      "The US$10 fee from April to June looks attractive, but it matches the hottest season in Delhi, Agra and Rajasthan. Days above 40°C are common. The lower price makes sense if you are heading for the hills: a taxi from Delhi reaches Shimla in eight or nine hours, and the air there is far cooler. Routes and fares are in our [Rishikesh and Himalayas taxi](/en-ie/delhi-to-himalayas-rishikesh-taxi) guide.",
      "For the Taj Mahal and a [Rajasthan tour with driver](/en-ie/rajasthan-tour-with-driver), pay the extra US$15 and come between October and March. Flights and hotels cost much more than the visa, so do not let the fee choose your dates.",
      "**Holi is on 22 March 2027 and Diwali on 29 October 2027.** Many families living in Ireland fly home for these days. Apply well ahead, and reserve the airport cab when you buy the ticket, because cars are scarce that week."
    ),
    S("e-Arrival Card India: the second form",
      "The **India arrival card** is now filled in online. It is free, and it is separate from the visa. You complete it within **72 hours before landing** on the immigration website, the visa website or the official Su-Swagatam app.",
      "Have your passport number, flight number and hotel address beside you. If a page asks for money, close it: you are on the wrong site. Take a screenshot of the last page. Our step-by-step [e-Arrival Card guide](/blog/india-e-arrival-card) shows each screen."
    ),
    S("India visa scams: how to spot a fake website",
      "The Government of India says there is **only one website** for the e-Visa, and that no agent is needed. Search results often show others first, with flags, crests and names that look official.",
      ol(
        "The address must end in **.gov.in**. Names with .com, .org or .ie are private companies.",
        "The price for 30 days should be US$10 or US$25 before the bank charge. A page that asks €80 is adding its own fee.",
        "Words like express, priority or guaranteed are a warning sign.",
        "Nobody from the visa office will ask for payment by bank transfer or gift card.",
        "Never send your passport by WhatsApp to a person you do not know."
      ),
      "If you paid a private site, check whether a real application exists by looking up the number on the government page. If not, call your bank at once and ask it to stop the payment."
    ),
    S("India visa rejected or full of mistakes: what now?",
      "**A wrong letter or number.** If the approval shows an error in your name, nationality, passport number or birth date, contact the e-Visa support centre at least 24 hours before the flight. The official page gives the address indian-evisa@gov.in and the number +91 11 24300666.",
      "**A new passport after approval.** You may still enter on the new one if you also carry the old passport that the visa was issued on. The website also has a service to move an approval to a new passport.",
      "**A refusal.** The fee is gone, and the email may not explain why. Read your answers again. Look at the photo, the purpose of the visit and the question about earlier trips. Then ask the embassy in Dublin before you send a second form.",
      "**Forgotten details of an old visa.** The form accepts \"not available\" if you no longer have the number."
    ),
    {
      ...S("Landing in Delhi with an e-Visa: immigration to taxi",
        ol(
          "Follow the signs for foreign passports or e-Visa.",
          "Show your passport, the printed approval and the arrival card.",
          "Give fingerprints and look into the camera. This is normal for e-Visa visitors.",
          "Look at the stamp and the date before you leave the desk.",
          "Collect your bags and walk through customs.",
          "Message our team. You will already have the taxi details from us on your phone."
        ),
        "The queue can take twenty minutes or more than an hour. We follow your flight, so tell us only if something unusual happens, such as a missing bag. Before you get in, compare the number plate with the message.",
        "A flight from Dublin often lands at night or very early. If your room is not ready until the afternoon, use the hours well: go straight to Agra with the [Delhi airport to Agra taxi](/delhi-airport-to-agra-taxi), or let the [Delhi airport taxi](/en-ie/delhi-airport-taxi-from-ireland) take you to a hotel that offers early check-in."
      ),
      photo: img("/ie/airport-welcome-sign-flowers.webp", 1200, 1600, "Flowers and a name sign in the arrivals hall", "Man in a dark vest with flowers beside a smiling grey-haired guest holding a GoIndiaCab sign, with a suitcase next to them"),
    },
    {
      ...S("Where to go on a 30-day India visa",
        "Thirty days is generous. These plans leave free days for rest, and every one starts with a taxi from Delhi.",
        table(
          ["Time", "Route by taxi", "Sedan, approx."],
          [
            ["1 day", "Delhi to Agra and back for the Taj Mahal", "₹6,048 (€61)"],
            ["3 days", "Rishikesh and Haridwar on the Ganges", "₹9,750 (€98)"],
            ["5 days", "Delhi, Agra and Jaipur", "₹16,250 (€164)"],
            ["7 days", "Shimla and Manali in the Himalayas", "₹22,750 (€229)"],
            ["14 days", "Agra, Jaipur, Jodhpur and Udaipur", "₹45,500 (€458)"],
          ],
          "For the whole car. Tolls, parking, state tax and GST are extra."
        ),
        "Visiting family in Punjab first? The [Delhi to Punjab taxi](/en-ie/delhi-to-punjab-taxi-from-ireland) stops in Ludhiana or Jalandhar on the way. For sightseeing, the [Golden Triangle tour by taxi](/en-ie/golden-triangle-tour-from-ireland) is the easiest first loop. A [same-day taxi to Agra](/delhi-to-agra-same-day-return-taxi) works even on a short stay.",
        "Some places need a special permit besides the visa, including parts of Ladakh, Sikkim and Arunachal Pradesh. The visa website also asks foreigners to get a permit before they visit a Tibetan settlement. Ask your hotel about this if you plan to stay in one near Dharamshala."
      ),
      photo: img("/guest-photos/senior-guests-garlands-bouquet-from-driver-innova.jpg", 1600, 1200, "Four guests with their driver and Innova Crysta", "Driver in a white shirt handing a bouquet to four guests in orange garlands beside a white Toyota Innova Crysta taxi"),
    },
    S("Vaccines, insurance and money before you go",
      "No vaccine is checked for the visa when you fly straight from Ireland. Your health is another matter. Book your GP or a travel clinic six to eight weeks ahead and tell them which regions you will visit.",
      "Buy travel insurance on the day you pay for the flights, so that a cancelled trip is covered too. Look for medical care, a flight home and any activity you plan, such as rafting in Rishikesh. The insurer may ask you to follow the official Irish travel advice, so read the India page on ireland.ie.",
      "Bring two bank cards and keep them apart. Get rupees in India, not in Ireland, and carry small notes for tea stops, parking and tips. Your taxi balance can be paid as agreed in the booking, so you do not need to arrive with a large amount of cash."
    ),
    S("Overstay, lost passport and leaving India",
      "Count your days. Staying past the date can mean a fine, a missed flight and trouble with the next visa. In case of illness, speak to the foreigners' registration office while the visa is still valid.",
      "If you lose your passport, report it to the police and keep the paper they give you. Then contact the **Embassy of Ireland in New Delhi**, at C-17 Malcha Marg, Chanakyapuri. You will need a new travel document and, normally, exit permission from the Indian authorities. Scans of both documents in your email make every step faster.",
      "On the last day, leave your hotel early. Delhi traffic is heavy, and only passengers with a ticket may enter the terminal. We suggest being at the airport three hours before an international flight, and we plan the taxi from that time backwards."
    ),
    S("Book a Delhi airport taxi before you fly",
      ol(
        "Send your flight, landing date, number of people and bags on [WhatsApp](" + WA + ").",
        "We answer with the right cab and a written fare.",
        "Pay 15% to confirm. The rest is paid as written in your booking.",
        "Before landing you receive the driver's name, number and number plate."
      ),
      "Need a car only in the city? See [cab service in Delhi](/cab-service-in-delhi). For rates, routes and travel tips made for Irish visitors, go back to the [main page for Ireland](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Do Irish citizens need a visa for India?", "Yes. An Irish passport does not give visa-free entry. Most tourists use the online e-Tourist Visa."),
    Q("How much is an India visa from Ireland?", "US$25 for 30 days, or US$10 for arrivals in April, May and June. One year is US$40 and five years US$200. Card payments add 3%."),
    Q("How long does an Indian visa take from Ireland?", "The official site gives no fixed time. Apply three to four weeks ahead, and never later than four days before arrival."),
    Q("How early can I apply for the India e-Visa?", "Up to 120 days before the date you plan to arrive."),
    Q("What is the official India visa website?", "indianvisaonline.gov.in/evisa. It is the only government website for e-Visas."),
    Q("What is the photo size for an India e-Visa?", "A square JPEG between 10 KB and 1 MB, with a plain light background and no glasses."),
    Q("Is there an India visa on arrival for Irish people?", "No. You must have an approved visa before you fly."),
    Q("Where is the Indian Embassy in Dublin?", "At 69 Merrion Road, Ballsbridge, Dublin 4. Book an appointment through its website before you go."),
    Q("Do I have to visit the Indian Embassy for a tourist visa?", "Not if you qualify for the e-Visa. The full process is online, and there is no interview for most tourists."),
    Q("Does VFS handle India visas in Dublin?", "The embassy's own page describes applications at its counter or by post. Check that page for any change before you book with anyone else."),
    Q("Is my Irish passport card valid for India?", "No. You need the passport book, with six months left and two blank pages."),
    Q("Can I extend a 30-day India visa?", "No. If you may stay longer, choose the one-year visa before you travel."),
    Q("Do I need a visa if I have an OCI card?", "No. Carry the OCI card and your current passport, and fill in the e-Arrival Card."),
    Q("Does my baby need an Indian visa?", "Yes. Make a separate application for the baby, using the baby's own Irish passport."),
    Q("Can I work remotely in India on a tourist visa?", "The official list of tourist purposes does not mention it. Ask the embassy before you plan a working stay."),
    Q("Can I volunteer in India on an e-Tourist Visa?", "Yes, for unpaid work of up to one month, with a letter from the organisation."),
    Q("How do I check my India visa status?", "Use \"Check your Visa Status\" on the e-Visa website with your application number and passport number."),
    Q("Should I print the visa?", "Yes. The website tells travellers to carry a copy of the approval."),
    Q("Which vaccines do I need for an Indian visa?", "None are needed for the form when you come straight from Ireland. A yellow fever certificate is required if you arrive from a country on India's yellow fever list. Ask your GP about health advice."),
    Q("Can Go India Cab get me a visa?", "No. We provide taxis with drivers. We can send a written booking that shows your pickup and route."),
    Q("Will the taxi wait if immigration is slow?", "Yes, the driver follows your flight and stays in touch. Message us if you are delayed inside."),
    Q("Can I book a Delhi taxi before my visa is approved?", "Yes. Send the plan now and confirm the date once the visa is granted."),
  ],
}
