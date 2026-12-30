import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type MyPage } from "./shared"

// Sources, all read 29 December 2026: High Commission of India KL press release (gratis e-Tourist visa to 31 Dec 2026),
// indianvisaonline.gov.in e-Visa page and country fee list dated 8 Sept 2026, Malaysian High Commission New Delhi website.
// UPDATE this page when India announces the rule for 2027. Keywords: Google Keyword Planner, Malaysia, December 2026.
export const visa: MyPage = {
  slug: "india-visa-for-malaysians",
  navTitle: "India visa for Malaysians",
  navNote: "e-Visa fee, the free 30-day visa and its end date, documents and arrival card",
  metaTitle: "India Visa for Malaysians 2027: Fees, Rules, Airport Taxi",
  metaDescription: "India visa for Malaysians in 2027: e-Visa fee, photo, arrival card and common mistakes, plus Delhi airport taxi service and cab rates in ringgit.",
  h1: "India Visa for Malaysians",
  h1Tagline: "2027 Fees and Airport Taxi",
  h1Stacked: true,
  guide: true,
  primaryKeyword: "india visa for malaysian",
  ctaHeading: "Visa ready? Plan your car in India",
  intro: "An **India visa for Malaysians** is required, and for most holidays the **India e-Visa** takes a phone, a passport scan and half an hour. The confusing part is the **fee**: the free visa for Malaysians has an end date. This guide explains costs, documents, photo rules, the application steps and the **India arrival card**, with links to the official sites.",
  quick: {
    q: "Is the India visa free for Malaysians?",
    a: "The **30-day e-Tourist visa with double entry is free for Malaysian citizens until 31 December 2026**, according to the High Commission of India in Kuala Lumpur. When we checked on 29 December 2026, no extension for 2027 had been published. A **1-year e-Tourist visa costs US$40** and a **5-year visa US$200**, plus a 3% bank charge. Apply only at **indianvisaonline.gov.in**, at least **four days before you land**.",
  },
  hero: img("travellers-marigold-garlands-suitcases-india", 1400, 1000, "Travellers welcomed with marigold garlands in India", "Man and three women wearing orange marigold garlands, standing on a kerb beside red suitcases"),
  sections: [
    S("India visa for Malaysian citizens: the options in one table",
      table(
        ["Visa", "Good for", "Official fee", "Where"],
        [
          ["e-Tourist, 30 days", "One holiday", "Free until 31 December 2026", "Online"],
          ["e-Tourist, 1 year", "Several trips in a year", "US$40", "Online"],
          ["e-Tourist, 5 years", "Frequent visitors", "US$200", "Online"],
          ["e-Business, e-Medical and other e-Visas", "Work meetings, treatment", "Shown in the application", "Online"],
          ["Regular paper visa", "Cases the e-Visa does not cover", "Prescribed fee", "Indian visa centres in Malaysia"],
        ],
        "Sources: High Commission of India, Kuala Lumpur, and the country fee list on indianvisaonline.gov.in dated 8 September 2026. A 3% bank charge is added to paid e-Visas."
      ),
      "For a trip to see the Taj Mahal, visit temples or enjoy the hills, the first row is what most Malaysians choose. If you go to India for family events every few months, compare it with the one-year visa.",
      "Go India Cab is a taxi company in Delhi. We do not sell or process visas, and nobody pays us for the links on this page."
    ),
    S("Airport taxi and cab service after your visa: 2027 rates",
      "With the visa done, sort out the first ride. We provide taxi service from Delhi Airport and a car with driver for the rest of the trip.",
      fleetTable("my", [5, 7], "2027 rates per car with 250 km a day and ₹500 a day for the driver. RM1 is about ₹22.40. Tolls, parking, state tax and GST are extra."),
      "We do not apply for visas. Use the official government site for that, and send us only your flight details and route."
    ),
    S("India visa fee: the free visa ends on 31 December 2026",
      "India started the free 30-day e-Tourist visa for Malaysians on 1 July 2024 and later extended it. The [notice of the High Commission of India](https://www.hcikl.gov.in/home/Visa-Consular/VISA-Information-Visa-Services/Gratis-e-Tourist-visa--30day-) names **31 December 2026** as the last day.",
      h3("What is confirmed"),
      ol(
        "Only the 30-day e-Tourist visa with double entry is free.",
        "Business, conference, medical, Ayush and other e-Visas are not part of the offer.",
        "Paper visas from the visa centres or the High Commission are not free either.",
        "The normal e-Visa rules still apply, including the documents and the four-day rule."
      ),
      h3("What is not confirmed"),
      "We found no public notice about 2027. The offer may be extended, changed or closed. The notice also does not say what happens if you apply in December for a trip in January. Do not guess: open the official form, choose Malaysia as your nationality and look at the fee on the payment page before you confirm.",
      "To give you a feeling for the size of the cost: for most other countries, the same 30-day visa is listed at US$25 from July to March and US$10 from April to June. If Malaysia returns to a paid visa, the official list will show the exact amount."
    ),
    S("Which visa is right for your trip?",
      ol(
        "**A week of sightseeing:** the 30-day e-Tourist visa.",
        "**Two holidays in one year:** compare two short applications with one 1-year visa for US$40.",
        "**Grandparents who visit relatives often:** the 5-year visa saves repeated paperwork.",
        "**A yatra to temples or a ziyarat to a dargah as a visitor:** normally a tourist visit. Preaching or religious work is a different matter and needs a different visa.",
        "**A meeting or trade fair:** e-Business or e-Conference, even if you add two days at the Taj Mahal.",
        "**Treatment in a Delhi hospital:** e-Medical for the patient and e-Medical Attendant for the companion."
      ),
      "Choose the visa by your **main purpose**. A tourist visa cannot be turned into another type after you arrive, and the 30-day version cannot be extended.",
      "If two purposes are equally important, ask the High Commission by email before you apply. A written answer is worth the wait."
    ),
    S("What you need before you start the India e-Visa form",
      "Put everything on the table first. The online form does not like long breaks.",
      table(
        ["Item", "Details"],
        [
          ["Malaysian passport", "Valid for at least six months from arrival, with two blank pages"],
          ["Passport scan", "The photo page as a PDF, all four corners visible"],
          ["Portrait photo", "Recent, square, plain light background, face straight to the camera"],
          ["Address in India", "Name and phone number of your first hotel or relative"],
          ["Contact in Malaysia", "One person who is not travelling with you"],
          ["Flight idea", "Arrival airport and expected date"],
          ["Email address", "One that you can open while travelling"],
        ],
        "The form shows the current file size limits. Check them there, because they can change."
      ),
      "MyKad is not a travel document for India. Every person needs a passport and a visa of their own, including babies. If a passport is renewed after the visa is granted, carry both the old and the new book and read the rule on the portal."
    ),
    S("How to apply for the India e-Visa, step by step",
      ol(
        "Type **indianvisaonline.gov.in/evisa** into your browser. Do not click on an advertisement.",
        "Choose **Apply here for e-Visa** and select Malaysia as nationality.",
        "Pick the arrival airport. For our trips this is Delhi.",
        "Enter your name exactly as in the passport, including bin, binti, a/l or a/p if they are printed there.",
        "Write down the **temporary application ID**. With it you can continue later.",
        "Fill in the family, travel and reference sections.",
        "Upload the photo and the passport page. Look at both once more in full size.",
        "Check the fee. Pay if a fee is shown, or finish the application if it is zero.",
        "Wait for the email and then check the status on the website yourself."
      ),
      "When the status changes to **Granted**, download the travel authorisation, called ETA. Print it and save a copy on your phone. The visa itself is stamped or recorded at the airport in India.",
      "Apply between four days and a few weeks before departure. A fast answer is common, but no one can promise it. If your flight leaves tomorrow, change the flight and not the truth on the form."
    ),
    { photo: img("couple-red-roses-delhi-arrivals-hall", 1086, 1448, "Welcome with red roses in the arrivals hall", "Woman holding a red bouquet and a man in a blue shirt between two greeters in an international arrivals hall, with a bag on a trolley"), ...S("Names, photos and other small mistakes that delay a visa",
      "Most problems are not about you. They are about a letter, a shadow or a number.",
      h3("Malaysian names"),
      "The Indian form asks for a surname and a given name. Many Malaysians do not have a family name. Follow the lines of the passport and use the option for no surname if it applies. Do not invent a split. The name on the flight ticket should match the passport too.",
      h3("The photo"),
      "A selfie with a lamp behind your head is a typical reason for a second request. Stand near a window, use a plain wall and remove glasses. A tudung is fine for religious reasons as long as the whole face, from chin to forehead, can be seen.",
      h3("The passport number"),
      "Compare the letter and all digits with the passport, not with an old visa. If you find an error after submission, use the correction option or apply again. An officer at the airport cannot repair a wrong number.",
      h3("Old connections"),
      "The form asks about parents, earlier visits and nationality at birth. Answer completely. People with family roots in Pakistan are usually directed to the regular visa and need more time."
    ) },
    S("India arrival card (e-Arrival Card): the second form",
      "The visa is not the only online step. India has replaced the old paper slip with an **e-Arrival Card**. Foreign visitors can send it within **72 hours before landing**. It is free and it is not a visa.",
      ol(
        "Open the official link from the Indian visa portal or the Bureau of Immigration.",
        "Enter passport number, flight number, last port and the address in India.",
        "Save the confirmation as a screenshot.",
        "Do it once for each traveller, children included."
      ),
      "**India arrival card** is searched thousands of times a month in Malaysia, and copies of the form that ask for money have appeared online. If a page wants a payment for the arrival card, close it. Our separate article on the [India e-Arrival Card](/blog/india-e-arrival-card) shows the fields one by one.",
      "Health forms have changed several times in recent years. We could not confirm the current requirement on an official page, so ask your airline at check-in or look at the High Commission's website in the week of travel."
    ),
    S("Thirty days, double entry: how to count",
      "The High Commission describes the free visa as **30 days with double entry**. The visa portal counts the 30 days from your first arrival in India. That means the clock starts when you land and not when the email arrives.",
      table(
        ["Your plan", "Does it fit?"],
        [
          ["Delhi, Agra and Jaipur in one week", "Yes"],
          ["India, three days in Nepal, back to India", "Yes, if you return inside the 30 days"],
          ["Two separate holidays, in March and in November", "No, plan a new visa or the 1-year version"],
          ["A stay of 35 days with relatives", "No, choose a longer visa"],
        ],
        "A guide only. The dates printed in your own authorisation decide."
      ),
      "The ETA email also contains a **last date for entry**. Read it. A person who postpones a trip by two months can hold a visa that is correct in every detail and still expired.",
      "Overstaying is expensive and can block future visas. If illness keeps you in India, contact the local registration office, called FRRO, before the last day."
    ),
    S("Flying with children, parents or a mixed-nationality family",
      "Every traveller has an own application, even a two-month-old baby. For children, the parent fills in the form. Photos of babies are easiest on a white bed sheet, from above, with open eyes.",
      ol(
        "**One parent travelling alone with a child:** carry the birth certificate and a letter of consent from the other parent. An airline may ask.",
        "**Grandparents without email:** use your own address and keep each application ID in a list.",
        "**A spouse with another passport:** look up that country's row in the fee list. The free offer is tied to Malaysian nationality and not to living in Malaysia.",
        "**Permanent residents with a red IC:** apply with the passport you hold.",
        "**OCI card holders:** you normally do not need a visa. Carry the card together with your passport."
      ),
      "Indonesian, Singaporean and Thai friends in your group have their own rules. Do not copy the fee from one person to the next. Check each passport once and note the result."
    ),
    S("e-Visa or a visa centre in Malaysia?",
      table(
        ["", "e-Visa", "Paper visa"],
        [
          ["How", "At home, online", "Form, documents and a visit"],
          ["Fee for 30-day tourism", "Free until 31 December 2026", "Prescribed fee applies"],
          ["Entry", "Listed airports and seaports, Delhi included", "All immigration posts"],
          ["Best for", "Simple holidays", "Long stays, special cases, some land borders"],
        ]
      ),
      "The High Commission works with **IVS Global** as its partner for paper applications, with centres in six Malaysian cities. Go there if your e-Visa was refused for a formal reason, if you plan to enter overland, or if you need a category that is not online.",
      "Take the printed form, passport, photos and copies, and ask for the total cost and the collection date before you pay. The partner's website is icacmalaysia.com, as named in the High Commission's press release."
    ),
    { photo: img("two-guests-luggage-goindiacab-car-park", 960, 960, "Two guests with their luggage and our car sign", "Man and woman holding a GoIndiaCab sign shaped like a car beside a white car, with two black bags in a parking garage"), ...S("From the plane to the car: your first hour in Delhi",
      "Keep three things in your hand luggage: passport, printed ETA and the arrival card confirmation. Add the hotel address on paper, because phone batteries like to die at counters.",
      ol(
        "Follow the signs for **e-Visa** or foreign passports.",
        "The officer takes fingerprints and a photo and asks simple questions: purpose, length of stay, hotel.",
        "Look at the stamp before you walk away. Is the date right?",
        "Collect your bags, pass customs and change a little money.",
        "Send us a message. Your driver knows the flight number and tells you where to meet."
      ),
      "From landing to the car, allow **60 to 90 minutes**. Late evening, when several long flights arrive together, is the slowest time.",
      "A hotel close to the airport is a good idea after a late flight. The next morning you can go into the city with our [Delhi trip guide](/en-my/delhi-trip-from-malaysia), or straight to Agra."
    ) },
    S("Fake visa websites and how to recognise them",
      "Search for **evisa India** and you will see polished pages with flags, seals and countdown clocks. Many are private agencies. Some are worse.",
      ol(
        "**Look at the end of the address.** The official site ends in **.gov.in**. A name such as india-evisa with .com or .org is not the government.",
        "**Look at the price.** Before the end date, a 30-day tourist visa for a Malaysian has no government fee. A site that asks for US$80 is selling a service.",
        "**Look at the data.** Nobody needs your card PIN, your online banking login or a TAC code for a visa.",
        "**Look at the promise.** No agency can guarantee approval in one hour."
      ),
      "Using an honest agent is not wrong if you prefer help. Ask for the service charge in writing and make sure that you receive the application ID. If you entered card details on a doubtful page, call your bank at once."
    ),
    S("What if the visa is refused or still pending?",
      "**Pending** often means that the photo or the scan was not clear. Read the status page and your spam folder. Upload the new file the same day.",
      "If you see **Rejected**, the reason is usually not explained. Compare the application with your passport line by line. If you find a mistake, a new application is possible. If you find none, ask the High Commission or use the paper route.",
      h3("Protect your money while you wait"),
      ol(
        "Book flights that can be changed until the visa is granted.",
        "Choose hotels with free cancellation.",
        "Tell your driver company early if dates may move. We note it with your booking.",
        "Buy travel insurance that covers medical care in India."
      ),
      "Try to apply two to three weeks before the trip. That leaves time for one correction and one weekend without stress."
    ),
    S("Travel advice, embassy contacts and staying safe",
      "On 26 December 2026, the [High Commission of Malaysia in New Delhi](https://www.kln.gov.my/web/ind_new-delhi/home) published an advisory about **mountain areas** in Jammu, Kashmir, Ladakh, Himachal Pradesh and Uttarakhand, after landslides and avalanches. It asks Malaysians to watch the weather, carry extra money and insurance, and consider waiting until winter has ended. Read it before you book a snow trip, and see our [Manali and Shimla page](/en-my/manali-shimla-tour-from-malaysia).",
      table(
        ["Contact", "Details"],
        [
          ["Address", "50-M, Satya Marg, Chanakyapuri, New Delhi 110021"],
          ["Office", "+91 11 2415 9300, Monday to Friday, 8.30 am to 4.30 pm"],
          ["After hours, emergencies", "+91 85955 50594"],
          ["Indian emergency number", "112"],
        ],
        "From the website of the Malaysian High Commission, read on 29 December 2026."
      ),
      "Save the numbers before you fly. If a passport is lost, report it to the police first, because you need the report for the emergency document. Then call the High Commission."
    ),
    S("Customs, money and medicine rules in short",
      "The visa opens the door. A few other rules decide how smoothly you walk through it.",
      ol(
        "**Cash:** large sums of foreign money must be declared on arrival. Ask at the customs desk if you are unsure.",
        "**Medicine:** keep tablets in the original box with a prescription. This matters most for sleeping pills and strong painkillers.",
        "**Vape and e-cigarettes:** they are banned in India. Leave them at home.",
        "**Drones and satellite phones:** do not bring them without a permit.",
        "**Food gifts:** sealed biscuits and coffee are usually no problem. Fresh fruit, meat and plants can be."
      ),
      "Exchange a small amount at the airport and the rest in the city. A Malaysian debit card works in many ATMs, if overseas use is switched on in your banking app. Small shops often want cash, because the Indian phone payment apps need a local setup."
    ),
    S("Visa timeline for a trip from Malaysia",
      table(
        ["When", "What to do"],
        [
          ["Six weeks before", "Check the passports. Renew any that end within six months of the trip"],
          ["Three weeks before", "Read the current fee and apply for the visa"],
          ["Two weeks before", "Status granted? Print the ETA and book the car"],
          ["One week before", "Check weather, advisories and insurance"],
          ["Three days before", "Send the e-Arrival Card"],
          ["On the day", "Passport, ETA, arrival card, hotel address, driver's number"],
        ]
      ),
      "School holidays are the busy period. In 2027 the year starts on 4 January, and the mid-year break is around the end of May. If the whole family travels then, start with the oldest passport in the drawer."
    ),
    S("Three Malaysian travellers, three visa choices",
      h3("Aisyah and her parents, seven days in March"),
      "One holiday, one entry, a clear plan. Each of them needs the 30-day e-Tourist visa. Because the trip is after 31 December 2026, Aisyah checks the fee in the official form in February instead of trusting an old blog post. She fills in all three forms on one evening and keeps the application IDs in a shared note.",
      h3("Mr Raj, who visits his sister three times a year"),
      "Three short visas mean three forms, three photos and three waiting periods. The one-year visa for US$40 plus the bank charge covers all visits. He still sends a new e-Arrival Card before every landing.",
      h3("Mei Ling, two meetings and one weekend in Agra"),
      "Her main purpose is business, so she applies for an e-Business visa. Sightseeing on the free weekend is no problem. The other way round, meetings on a tourist visa, could lead to awkward questions at the counter.",
      "Do you see yourself in one of these stories? If not, describe your case in two sentences and send it to the High Commission of India. Officers answer clear questions faster than long letters."
    ),
    S("India e-Visa for Malaysia: check these before you press submit",
      "The **India e-Visa for Malaysia** is usually delayed by small things. Compare the form with the passport, letter by letter:",
      ol("Passport number: is it the letter O or the number 0?", "Date of birth: day, month and year in the right order.", "Name: identical to the machine-readable lines at the bottom of the photo page.", "Nationality and country of birth: not always the same.", "Arrival airport: Delhi, if you start with us.", "Email address: send yourself a test message.", "Photo: plain background, no shadow, face in the middle.", "Passport validity: at least six months from arrival."),
      "Ask a second person to read it aloud. After payment or final submission, many fields cannot be changed, and a new application may be the only way out."
    ),
    S("India arrival card: what you fill in and when",
      "The **India arrival card** is now an online form, called the e-Arrival Card. It asks for passport details, flight number, address in India and the reason for the trip. It costs nothing on the official government website.",
      "Fill it in shortly before departure, once your flight and the first hotel are certain. The official page shows how many days in advance the form opens. Save the confirmation as a picture on your phone, because airport Wi-Fi can be slow.",
      "A family should check whether every traveller needs a separate entry in the form. If a website asks for a credit card for this step, close it: you are not on the government page."
    ),
    S("India visa fee: how Malaysians can plan the cost for 2027",
      "Until the end of 2026, the 30-day tourist visa costs nothing. For later trips, plan like this:",
      ol("**Check the official fee list** on the day you decide to travel, not months before.", "**Calculate per person.** Children and babies pay by the same list unless it says otherwise.", "**Add the bank charge** that applies to card payments.", "**Compare 30 days with one year** if a second trip is likely. The one-year e-Tourist visa is listed at US$40.", "**Do not hurry only to save the fee.** A visa has a start date and conditions. A free visa for the wrong dates is no saving."),
      "Agencies may offer to complete the form for you. Their service fee is separate from the government fee, so ask for both numbers in writing."
    ),
    S("India visa for a group from Malaysia",
      "Ten friends or a temple group still need ten visas. There is no single tourist e-Visa for a party.",
      ol("Collect passport scans and photos in one folder per person.", "Let one careful person check every form before it is submitted.", "Note each application ID in a shared list.", "Check the status on the official website, not only by email.", "Print all approvals and keep a second set with the group leader."),
      "Tell us the number of travellers and suitcases once the visas are granted. A Tempo Traveller is often simpler than three cars, and everybody hears the same meeting time."
    ),
    S("India eVisa Malaysia: what happens after approval",
      "Once the status shows Granted, open the document and compare it with your passport one last time. Save it offline, print it, and then book the parts of the trip that cannot be cancelled. Send your flight number to your driver after that, not before."
    ),
    S("After the visa: where most Malaysians go first",
      "A 30-day visa is generous, but most families have five to nine days. These are the trips we drive most often, each with its own guide:",
      ol(
        "**Agra and back:** the [Taj Mahal tour from Malaysia](/en-my/taj-mahal-tour-from-malaysia), with ticket prices and hours.",
        "**Three cities in a loop:** the [Golden Triangle from Malaysia](/en-my/golden-triangle-tour-from-malaysia), with Ajmer as an extra stop.",
        "**Temples and rivers:** [Varanasi, Ayodhya and Rishikesh](/en-my/varanasi-ayodhya-tour-from-malaysia).",
        "**Cool air:** [Manali and Shimla](/en-my/manali-shimla-tour-from-malaysia), with an honest look at winter roads."
      ),
      "All car prices and general tips for visitors from Malaysia are on our main page about a [private car with driver in India](" + HUB + ").",
      "If your plan is ready, send your dates and flight number on [WhatsApp](" + WA + "). We answer with a written fare. You can wait with the advance payment until your visa has been granted."
    ),
  ],
  faqs: [
    Q("Can I use the India e-Visa from Malaysia at every airport?", "No. It is valid for entry at listed airports and seaports. Delhi is on the list; check the official page for others."),
    Q("Is the India e-Visa for Malaysia free?", "The 30-day e-Tourist visa is free until 31 December 2026. Check the official fee list before you apply for a later date."),
    Q("Do Malaysians need a visa to visit India?", "Yes. Malaysian citizens need a visa before they fly. For a normal holiday, the online e-Tourist visa is enough."),
    Q("Is the India visa free for Malaysian citizens in 2027?", "The free 30-day e-Tourist visa is announced until 31 December 2026. We found no official notice for 2027 on 29 December 2026. Check the fee shown in the official form."),
    Q("How much is the India visa fee for Malaysians?", "US$40 for one year and US$200 for five years, plus a 3% bank charge. The 30-day tourist visa is free until 31 December 2026."),
    Q("How long does an India e-Visa take?", "Often a few days. The official rule is to apply at least four days before arrival. Two to three weeks is safer."),
    Q("Can I get a visa on arrival in Delhi with a Malaysian passport?", "Do not count on it. Apply for the e-Visa online before departure. The airline checks it at check-in."),
    Q("What is the official website for the India e-Visa?", "indianvisaonline.gov.in/evisa. Other addresses belong to agencies or to copycats."),
    Q("Can I enter India twice on the free visa?", "Yes. The High Commission describes it as double entry, inside the 30-day validity."),
    Q("Does a baby need an India visa?", "Yes. Every child needs a passport and a separate visa application."),
    Q("Can I extend the 30-day tourist visa?", "No. It cannot be extended or changed into another visa. Choose the 1-year visa if you need more time."),
    Q("Is the India e-Arrival Card the same as a visa?", "No. It is a free arrival form that you send within 72 hours before landing. You need the visa as well."),
    Q("Can I wear a tudung in the visa photo?", "Yes, for religious reasons, as long as the full face is visible and there are no shadows."),
    Q("Do I have to print the e-Visa?", "Carry a printed copy. A phone copy helps, but airline staff and officers may ask for paper."),
    Q("What if my name has no surname?", "Follow your passport and use the form's option for no surname. Do not split your name in a new way."),
    Q("Can Go India Cab apply for my visa?", "No. We provide cars with drivers. You apply yourself on the government website or through an agent you trust."),
    Q("Can I book the car before my visa is approved?", "Yes. Send your dates for a quote and wait with the advance until the visa is granted, if you prefer."),
  ],
}
