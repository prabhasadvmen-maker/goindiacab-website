import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, TOURS, AIRPORT, TEMPLES, KRISHNA, RAJASTHAN, TAJ, TRIANGLE, GROUP, fare, img, type ZaPage } from "./shared"

// Read 1 January 2027: indianvisaonline.gov.in/evisa/tvoa.html and its e-Tourist fee list (South Africa: US$0 / 0 / 25 / 25);
// High Commission of India, Pretoria: visa fee list from 1 April 2026, jurisdiction page and OCI guidelines (descendants up to the 7th generation).
// Yellow fever: ihpoe.mohfw.gov.in country list (Ethiopia and Kenya listed, South Africa not). South Africa's own return rule is from travel sites only: RECHECK at nicd.ac.za.
export const visa: ZaPage = {
  slug: "india-visa-for-south-africans",
  navTitle: "India visa for South Africans",
  navNote: "Free 30-day e-Visa, photo rules, consulates, OCI card and your Delhi airport taxi",
  metaTitle: "India Visa for South Africans 2027: Free e-Visa & Taxi",
  metaDescription: "India visa for South Africans in 2027: the 30-day e-Visa is free. Steps, photo size, consulates, OCI card up to 7th generation and a Delhi airport taxi.",
  h1: "India Visa for South Africans 2027",
  h1Tagline: "Free e-Visa & Delhi Airport Taxi",
  h1Stacked: true,
  h1Plain: true,
  guide: true,
  primaryKeyword: "india visa for south africans",
  ctaHeading: "Visa approved? Book your Delhi airport taxi",
  intro: "You need a visa to enter India on a South African passport, but for a normal holiday it costs nothing. This page explains the **India visa for South Africans** from the first click to the immigration desk, and then the part we look after ourselves: the **Delhi airport taxi** that takes you to your hotel, to Agra or to your family.",
  quick: {
    q: "Do South Africans need a visa for India, and what does it cost?",
    a: "**Yes, a visa is required. The 30-day e-Tourist Visa is free for South African passport holders.** The one-year and the five-year e-Tourist Visa cost **US$25** each, plus a 3% bank charge. Apply on **indianvisaonline.gov.in** at least **4 days** before you arrive, with a passport that is valid for six months or more.",
  },
  hero: img("/guest-photos/delhi-airport-guests-goindiacab-sign-agra-transfer.jpg", 946, 946, "Guests outside Delhi airport", "Four smiling women waving outside Delhi airport with bags and a car-shaped GoIndiaCab sign"),
  sections: [
    S("India visa fee for South African passport holders",
      "Few nationalities are treated as well as yours. This is the South Africa line of the official fee list:",
      table(
        ["e-Tourist Visa", "Government fee", "Entries", "Longest stay"],
        [
          ["30 days", "US$0", "Multiple", "30 days from your first entry"],
          ["1 year", "US$25", "Multiple", "180 days in a calendar year"],
          ["5 years", "US$25", "Multiple", "180 days in a calendar year"],
        ],
        "Country fee list on indianvisaonline.gov.in, read on 1 January 2027. A 3% bank charge is added to paid visas."
      ),
      "Look at the last two lines. **Five years cost the same as one year.** If you think you will return, for example to see more temples or to visit relatives again, the five-year visa is the better buy. Your passport should then have enough years left to make use of it.",
      "The fee follows the passport, not the address. A British or Zimbabwean friend who lives in Cape Town pays the rate of their own country."
    ),
    S("Who can use the e-Visa, and who cannot?",
      "The online visa covers most private trips. You may use the e-Tourist Visa for sightseeing, for seeing friends and family, for a short yoga course and for unpaid voluntary work of up to one month.",
      table(
        ["Your trip", "Right visa"],
        [
          ["Holiday, Taj Mahal, Rajasthan", "e-Tourist Visa"],
          ["Temple visit or pilgrimage", "e-Tourist Visa"],
          ["Visit to relatives or an ancestral village", "e-Tourist Visa"],
          ["Yoga or cooking course without a formal certificate", "e-Tourist Visa"],
          ["Business meetings, trade fair, buying stock", "e-Business Visa"],
          ["Treatment in an Indian hospital", "e-Medical Visa"],
          ["Person who travels with the patient", "e-Medical Attendant Visa"],
          ["Paid work, long studies, journalism", "Paper visa through the consulate"],
        ]
      ),
      "Travellers with a Pakistani passport or of Pakistani origin cannot use the e-Visa. They apply for a regular visa at the Indian mission, and this can take much longer. Start early if it applies to someone in your party.",
      "The application asks about earlier visits to India and earlier refusals. Answer honestly, because old records are checked."
    ),
    S("How to apply for the India e-Visa from South Africa",
      "Set aside one quiet hour. A laptop is easier than a phone, because you have to upload two files.",
      ol(
        "Prepare the photo and the passport scan first. The rules are in the next section.",
        "Type **indianvisaonline.gov.in/evisa** into the address bar yourself. Do not click on an advert.",
        "Start a new application. Choose South Africa, your passport type, the airport of arrival and the date.",
        "Save the temporary number that appears. It lets you return to the form later.",
        "Enter your name exactly as it stands in the passport, including second and third names.",
        "Add your parents' names and birthplaces, your work, your hotel in India and one contact at home.",
        "Upload the files and check every line on the summary page.",
        "For the free visa, submit the form. For a one-year or five-year visa, pay by card.",
        "Watch your email. Check the status on the same website until it says **Granted**.",
        "Print two copies of the approval. Keep one in your hand luggage and one in your case."
      ),
      "The approval is called an ETA. It is not the visa itself. The officer in Delhi puts the stamp in your passport when you land, and takes your fingerprints and a photo."
    ),
    S("Photo and passport scan: the rules that cause most delays",
      table(
        ["File", "Type", "Size", "How it must look"],
        [
          ["Your photo", "JPEG", "10 KB to 1 MB", "Square, white or light background, no border"],
          ["Passport data page", "PDF", "10 KB to 300 KB", "Sharp, straight, all corners in view"],
        ],
        "From the instructions on the official e-Visa page."
      ),
      "A photo made for a South African ID or passport is taller than it is wide. **Crop it to a square** before you upload it. Keep your whole head in the picture, look at the camera and take off your glasses. A plain wall in daylight works well, as long as there is no shadow behind your ears.",
      "For the passport page, a phone scanning app is good enough. Turn off the flash, because the shiny film on the data page reflects it. If the PDF is too big, save it in black and white. Then open it once more and make sure that the numbers at the bottom can be read.",
      "If a file is refused, you get a request by email to send it again. That costs a day or two, so it is worth getting it right the first time."
    ),
    S("Form questions that South Africans ask us about",
      table(
        ["On the form", "What people usually enter"],
        [
          ["Surname", "Exactly as in the passport, even if you now use another name"],
          ["Previous name", "Maiden name, or a name changed later in life"],
          ["Citizenship or national ID number", "Your 13-digit South African ID number"],
          ["Visible marks", "A scar or mole, or the word none"],
          ["Did your parents or grandparents live in Pakistan?", "The truth, even if it was before 1947"],
          ["Places you will visit", "Main cities such as Delhi, Agra, Varanasi"],
          ["Reference in India", "Your first hotel, or the relative who expects you"],
          ["Reference in South Africa", "A friend or relative who stays at home"],
        ]
      ),
      "Indian surnames were often written in several ways over the years. Do not correct the spelling on the form to match a family tree. It has to match the passport and the air ticket, nothing else.",
      "The places you enter do not bind you. You may still add a town or change your cab route once you are in India."
    ),
    S("How early should you apply?",
      "The latest day is **four days before arrival**. The website does not promise a fixed processing time, so that is a limit and not a plan. We suggest this calendar:",
      table(
        ["Before the flight", "Task"],
        [
          ["3 months", "Check the passport. Renew at Home Affairs if it has less than a year left"],
          ["6 weeks", "Visit a travel clinic and compare flights"],
          ["2 to 3 weeks", "Send the e-Visa application"],
          ["10 days", "Check the status and book the taxi"],
          ["3 days", "Fill in the free e-Arrival Card"],
          ["1 day", "Send us your flight number on WhatsApp"],
        ]
      ),
      "If the form does not accept your travel date because it is too far away, wait and try again closer to the trip. Renew your passport first if you have to. A visa is linked to one passport number, and a new passport means a new application.",
      "The Indian government does not sell a fast-track e-Visa. A website that promises one within hours for a fee is not official."
    ),
    S("Fake India visa websites: how to spot them",
      "The High Commission of India in Pretoria published a warning about **fraudulent e-Visa websites** in July 2026. The trick is simple. The page looks like a government site, it appears high in the search results, and it asks for money for a visa that is free for you.",
      ol(
        "The real address ends in **.gov.in**. Nothing comes after it except a slash.",
        "A 30-day tourist visa for a South African passport has no government fee. A bill for it is a clear warning.",
        "The official site does not phone you or ask for payment on WhatsApp.",
        "Words such as urgent, express or guaranteed do not belong to the real site.",
        "If you have already paid a wrong site, call your bank at once and ask to dispute the payment."
      ),
      "A travel agent may charge you for help with the form. That is legal and can be useful for older travellers. Just make sure you know that you are paying for the service and not for the visa. Go India Cab does not handle visa forms. We are a taxi company, and we only tell you what we learn from our guests and from the official pages."
    ),
    {
      ...S("Delhi airport taxi: from immigration to your hotel",
        "With the printed approval in hand, arrival in Delhi is straightforward. International flights use Terminal 3.",
        ol(
          "Follow the signs to immigration and look for the e-Visa counters.",
          "Show the passport, the printed approval and your e-Arrival confirmation. Our [e-Arrival Card guide](/blog/india-e-arrival-card) shows how to fill it in.",
          "Give your fingerprints and wait for the stamp. Read the date on it before you walk on.",
          "Collect your bags, pass customs and draw some rupees.",
          "Connect to the airport Wi-Fi and open WhatsApp. You will find the driver's name, phone number and number plate there.",
          "Meet the driver, compare the plate, and go."
        ),
        "The queue at immigration can take ten minutes or more than an hour. The driver waits, because we follow your flight and know the usual delays. Fares, flight times and the steps at Terminal 3 are on our page for the [Delhi airport taxi from South Africa](" + AIRPORT + "). If you want to sleep near the Taj Mahal on the first night, book a [Delhi airport to Agra taxi](/delhi-airport-to-agra-taxi)."
      ),
      photo: img("/guest-photos/overseas-couple-red-bouquet-international-arrivals.jpg", 1086, 1448, "A welcome in the arrivals area", "Woman with a red bouquet and three men beside a luggage trolley in the arrivals area at Delhi airport"),
    },
    S("Taxi rates in rand for after you land",
      "Your visa is free, so the cab may be the first thing you pay for. This is our full list for trips outside Delhi, with driver:",
      fleetTable("za", [3, 7], "Price per vehicle, with 250 km a day and ₹500 a day for the driver. R1 is about ₹5.18. Tolls, parking, state tax and GST are extra."),
      `The most popular first trips are a day at the [Taj Mahal by taxi](${TAJ}) from ${fare(6048)} and the [Golden Triangle India tour](${TRIANGLE}) at ${fare(16250)} for five days in a sedan. Travelling with a temple society or a big family? Look at [India group tours by minibus](${GROUP}).`,
      `You can reserve the cab while the visa is still open. Tell us so, and send the final date when the approval arrives. All routes are on the page for a [taxi in India for South Africans](${HUB}).`
    ),
    S("Indian consulates in Johannesburg, Durban and Cape Town",
      "You need an office only for a paper visa, an OCI card or a special case. Which one depends on the province where you live:",
      table(
        ["Office", "Provinces"],
        [
          ["Consulate General of India, **Johannesburg**", "Gauteng, Limpopo, Mpumalanga, North West"],
          ["Consulate General of India, **Durban**", "KwaZulu-Natal, Free State, Eastern Cape"],
          ["Consulate General of India, **Cape Town**", "Western Cape, Northern Cape"],
          ["High Commission of India, **Pretoria**", "Diplomatic and official passports"],
        ],
        "From the jurisdiction page of the High Commission of India, Pretoria."
      ),
      "**Do not drive there without checking first.** Applications have been handled through VFS Global centres, and we found different reports about where Durban applicants hand in their papers since early 2026. The website of your consulate has the current address, hours and appointment rules.",
      "For a paper tourist visa, the High Commission lists short stays of up to 90 days as free for South African nationals. A service charge of the visa centre may still apply."
    ),
    S("OCI card for South Africans of Indian origin",
      "Many families in Durban, Pietermaritzburg, Johannesburg and Laudium have a stronger link to India than a tourist visa. The **OCI card** (Overseas Citizen of India) is a lifelong visa with multiple entries. It also lets you work, study and own a flat or house in India. It does not let you vote or buy farmland.",
      h3("Up to the seventh generation"),
      "There is a special rule for your country. The guidelines of the High Commission in Pretoria say that in South Africa, **descendants up to the 7th generation** of a person of Indian origin can apply. For most other countries the limit is the great-grandchild. So the grandchildren of people who were themselves born in Natal may have a chance.",
      h3("Papers to look for"),
      ol(
        "Birth certificates that link you to your parents, them to their parents, and so on.",
        "A record of the first ancestor that names India as the place of birth.",
        "The **ship list** entry, if the family arrived in Natal between 1860 and 1911. The South African National Archives can help you find it.",
        "Your passport, a photo and proof of your address in South Africa."
      ),
      "The application starts on **ociservices.gov.in**. Names were spelled freely in those years, so expect questions if the documents do not agree. The consulate decides each case and can tell you the current fee. If you travel soon, take the free e-Visa now and apply for the OCI card at home later."
    ),
    {
      ...S("Travelling as a family: children, elders and ancestral visits",
        "Each child needs a passport and an e-Visa of their own, even a baby. A parent fills in the form. If only one parent travels, ask Home Affairs and the airline which consent papers the child needs to leave South Africa.",
        "For older relatives, write medicines, allergies and the insurance number on one page and keep it in the cab. Ask the airline for a wheelchair in advance. Our driver cannot enter the arrivals hall to push it, but airport staff will bring your parent to the meeting point.",
        "If you are looking for the village of your great-grandparents in Bihar or Uttar Pradesh, the normal tourist visa is enough. Put the nearest city on the form, for example Varanasi or Patna. The section about [ancestral village trips by taxi](" + HUB + ") on our main page explains what to bring."
      ),
      photo: img("/tempo/family-group-four-children-marigold-garlands.jpg", 721, 900, "A family with welcome garlands", "Four adults and four children wearing orange marigold garlands in front of palm leaves"),
    },
    S("Yellow fever certificate: read this if you fly via Addis Ababa or Nairobi",
      "South Africa is not on India's yellow fever list. **Ethiopia and Kenya are.** This matters because some of the cheapest tickets to Delhi change planes there.",
      table(
        ["Your route", "What India's health page says"],
        [
          ["Direct connection in the Gulf", "No certificate for this reason"],
          ["Change in Addis Ababa or Nairobi, you stay in the transit area", "The rule names people who leave the transit area"],
          ["Stopover with a night in the city", "Certificate needed"],
          ["Safari in Kenya before India", "Certificate needed"],
        ],
        "From the list and transit rule of India's Ministry of Health, read on 1 January 2027."
      ),
      "Without the certificate you can be kept in quarantine for up to six days. South Africa has its own rule for people who come home through these countries, and a long wait of about 12 hours or more is often named as the limit. Ask a travel clinic before you buy the ticket. The vaccine has to be given at least ten days before it counts."
    ),
    S("Why India visa applications fail or get stuck",
      table(
        ["Problem", "How to avoid it"],
        [
          ["Name differs from the passport", "Copy it letter by letter"],
          ["Photo is not square or has a shadow", "Crop it, use a plain bright wall"],
          ["Passport expires within six months", "Renew it first"],
          ["Two applications for one person", "Send one, then wait for the answer"],
          ["Wrong passport number", "Compare the number 0 with the letter O"],
          ["Old visa refusal left out", "Mention it and explain briefly"],
          ["Email in the spam folder", "Check the status on the website every two days"],
        ]
      ),
      "A granted visa with a small typing mistake is still a problem. If your passport number or birth date is wrong, apply again. A free visa makes this easy, as long as you notice it in time.",
      "If you have a South African and a second passport, travel on the one you used for the visa, from check-in to the hotel reception."
    ),
    S("What you may bring into India from South Africa",
      "Customs in Delhi is usually quick. A few everyday things from home can still cause trouble, so check your bags before you leave for the airport.",
      table(
        ["Item", "What to know"],
        [
          ["Biltong and other meat", "Leave it at home. Meat products need permits"],
          ["Vapes and e-cigarettes", "Banned in India. Do not pack them"],
          ["Drone", "Needs permission in advance. Without it, customs may keep it"],
          ["Satellite phone", "Not allowed without a licence"],
          ["Cash in foreign currency", "Declare notes above US$5,000, or cash and cheques above US$10,000 together"],
          ["Gold jewellery", "Wear normal amounts. Photograph family pieces and keep proof that they are yours"],
          ["Ashes of a relative", "Carry the death and cremation certificates and ask the consulate about its letter"],
        ],
        "General guidance. Rules change, so read the Indian customs website before you fly."
      ),
      "The last line is there for a reason. Families sometimes carry ashes to Haridwar, Varanasi or Prayagraj. Ask the airline too, as each one has its own rule for the urn. Tell us in advance, and the driver will take you to the right ghat without hurry.",
      "Going home, South African customs has limits for new goods as well. Keep your receipts for jewellery, saris and electronics in one envelope."
    ),
    S("Rupees, SIM card and insurance on arrival day",
      h3("Money"),
      "You cannot buy large amounts of rupees in South Africa, and visitors may not freely bring them in. Draw cash from a bank machine at the airport or change a small sum there. R1 is worth about ₹5.18 on 1 January 2027. Tell your bank that you will be in India, or your card may be blocked at the first payment.",
      h3("Phone"),
      "An eSIM bought before the trip works as soon as you land. A local SIM is cheaper but needs your passport, a photo and some patience. Airport Wi-Fi normally sends a code by text message, so keep your South African number active for the first hour.",
      h3("Insurance"),
      "The visa form does not ask for travel insurance, but do not travel without it. Choose a policy that pays hospitals directly and covers a flight home. If you have a heart condition, diabetes or are over 70, declare it. Save the emergency number in your phone and give a copy to the person you travel with."
    ),
    S("After the stamp: rules while you are in India",
      ol(
        "**Count your days.** With the 30-day visa, the first day is the day you enter. Leave at least one day before the end, in case a flight is cancelled.",
        "**Do not overstay.** It leads to a fine, questions at the airport and problems with the next visa.",
        "**Show the passport at hotels.** Reception must register foreign guests and will copy the photo page and the visa.",
        "**Nepal or Sri Lanka in between?** The e-Tourist Visa allows more than one entry, but the 30 days keep running while you are away.",
        "**Protected areas** such as parts of the far north-east and some border zones need an extra permit. None of the routes on our website from Delhi to Agra, Jaipur, Varanasi or Rishikesh needs one.",
        "**Lost passport?** Report it to the police, then contact the South African High Commission in New Delhi. You will also need an exit permit from the Indian authorities."
      ),
      "Keep a photo of the passport, the visa stamp and the e-Visa approval in your email. If a bag goes missing, those three pictures save days."
    ),
    S("Where will your taxi take you? Distances from Delhi airport",
      "The form asks where you will go, and the calendar asks how long it takes. This table answers both.",
      table(
        ["From Delhi airport to", "Distance", "Time by cab", "Good for"],
        [
          ["Central Delhi", "about 15 km", "40 to 60 minutes", "Everybody's first night"],
          ["Agra", "about 235 km", "4 to 4½ hours", "Taj Mahal"],
          ["Vrindavan", "about 165 km", "3 to 3½ hours", "Krishna temples"],
          ["Jaipur", "about 260 km", "5 hours", "Forts and bazaars"],
          ["Haridwar", "about 230 km", "5 to 6 hours", "Ganges, aarti"],
          ["Amritsar", "about 460 km", "8 hours", "Golden Temple"],
          ["Lucknow", "about 560 km", "8 to 9 hours", "Gateway to Ayodhya"],
        ],
        "Approximate figures in normal traffic."
      ),
      "After an overnight flight, keep the first drive under five hours. For Varanasi, a domestic flight from the same airport is the easier choice.",
      "Each region has its own guide with day plans and fares: [Varanasi and Ayodhya temple tour](" + TEMPLES + "), [Vrindavan, Haridwar and Rishikesh by taxi](" + KRISHNA + ") and the [Rajasthan taxi tour](" + RAJASTHAN + "). Not sure yet? Compare 7, 10 and 14 days on [India tours from South Africa](" + TOURS + ")."
    ),
    S("Your first three days in India by taxi",
      "Visa done, flight booked: here is an easy start that leaves room for a tired body.",
      table(
        ["Day", "Plan", "Cab"],
        [
          ["1", "Land in Delhi, rest, dinner near the hotel", "Airport transfer"],
          ["2", "Humayun's Tomb, India Gate, Qutub Minar", "8-hour city package"],
          ["3", "Agra and the Taj Mahal, back in the evening", "Same-day return"],
        ]
      ),
      "Please note that the Taj Mahal is closed on Fridays. If day three is a Friday, swap it with day two. City packages with a driver start at ₹2,000 (R386) for eight hours and 80 km in a sedan, and you will find them on [cab service in Delhi](/cab-service-in-delhi).",
      "India is 3 hours 30 minutes ahead of South Africa, so jet lag is mild. The traffic is the bigger surprise. Let the driver deal with it and look out of the window.",
      "Send us your landing date and the number of people on [WhatsApp](" + WA + "). We reply with a written fare."
    ),
  ],
  faqs: [
    Q("Is the India visa free for South Africans?", "The 30-day e-Tourist Visa is free. The one-year and five-year versions cost US$25 each, and the bank adds 3%."),
    Q("Can South Africans get a visa on arrival in India?", "No. You apply online before you travel and carry the printed approval. The stamp is added at the airport."),
    Q("How long does an India e-Visa take for a South African passport?", "The website gives no guaranteed time. Apply two to three weeks before the trip, and never later than four days before arrival."),
    Q("Which India visa is best for South Africans who visit often?", "The five-year e-Tourist Visa. It costs US$25, the same as the one-year visa, and allows up to 180 days in each calendar year."),
    Q("Can I extend the 30-day e-Tourist Visa in India?", "No. It cannot be extended or changed into another type. Choose the one-year visa if you may stay longer than 30 days."),
    Q("Where is the Indian consulate for KwaZulu-Natal?", "In Durban. The same office serves the Free State and the Eastern Cape. Check its website for the address and appointment rules."),
    Q("Can South Africans of Indian descent get an OCI card?", "Often yes. The High Commission's guidelines allow descendants up to the 7th generation in South Africa, if they can prove the family link."),
    Q("Do I need to print my India e-Visa?", "Yes, print it. Airline staff and the immigration officer may ask for paper, and a phone battery can die on a long trip."),
    Q("Does a baby need an India visa?", "Yes. Every traveller needs a passport and a visa, whatever the age."),
    Q("Do South Africans need a yellow fever certificate for India?", "Not when you come directly from South Africa or through the Gulf. You need one if you have been in a listed country such as Kenya or Ethiopia outside the airport transit area."),
    Q("Can I land in Mumbai and leave from Delhi with an e-Visa?", "Yes. You must arrive at one of the airports on the e-Visa list, and both are on it. You may leave from another authorised point."),
    Q("Is the e-Arrival Card the same as the visa?", "No. It is a free form about your flight and address in India, completed in the last three days before landing. You need both."),
    Q("Can you book a Delhi airport taxi before my visa is approved?", "Yes. Give us the planned date and tell us that the visa is pending. We change the pickup if your date moves."),
    Q("Does Go India Cab apply for visas?", "No. We provide the taxi and the driver. Please apply yourself on indianvisaonline.gov.in."),
  ],
}
