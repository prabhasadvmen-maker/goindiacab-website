import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO } from "@/src/data/enUsCluster/photos"
import { WA } from "@/src/data/enUsCluster/shared"

// Visa rules and fees checked on 26 December 2026 against gov.uk/foreign-travel-advice/india/entry-requirements,
// indianvisaonline.gov.in/evisa/tvoa.html and the e-Tourist fee list dated 8 September 2026.
export const visa: ClusterPage = {
  slug: "india-visa-for-uk-citizens",
  navTitle: "India visa for UK citizens",
  navNote: "e-Visa types, official fees, documents, the e-arrival card and common errors",
  metaTitle: "India e-Visa for UK Citizens: US$25 Fee & Steps",
  metaDescription:
    "India visa for UK citizens: 30-day e-Visa US$25 (US$10 April–June), 1-year US$40, plus 3%. Documents, how to apply, e-arrival card and FAQs.",
  h1: "How British Citizens Get an India e‑Visa",
  ctaHeading: "Visa sorted? Now sort the car",
  primaryKeyword: "india visa for uk citizens",
  intro:
    "British citizens cannot simply turn up in India. You need a **visa**, or a valid **OCI card** if you qualify for one. Most holidaymakers apply online for an **e-Visa**. This guide sets out the types, the official fees and the small mistakes that cause large problems. It was last checked on **26 December 2026**; rules change, so confirm on the official pages before you pay.",
  quick: {
    q: "Do UK citizens need a visa for India, and what does it cost?",
    a: "**Yes**, unless you hold an OCI card. The official e-Tourist Visa fee for UK nationals is **US$25 for 30 days (US$10 if the April–June rate applies), US$40 for one year and US$484 for five years**, plus a **3% bank charge**. Apply at **indianvisaonline.gov.in at least 4 days before arrival**, and ideally several weeks ahead.",
  },
  photos: [PHOTO.indiaGateIntl, PHOTO.airportWelcome, PHOTO.redStone],
  photoAt: [3, 13],
  sections: [
    {
      heading: "Who needs what",
      blocks: [
        table(
          ["Traveller", "What is normally needed"],
          [
            ["British citizen on holiday", "e-Visa or a visa from an Indian mission"],
            ["British citizen with a valid OCI card", "No visa; travel with OCI and valid British passport"],
            ["British national of Pakistani origin", "Regular visa from an Indian mission, not an e-Visa"],
            ["Journalism, research or missionary work", "A different visa or special permission"],
          ],
          "Summary only. Your own circumstances may differ."
        ),
        p("Children need their own passport and their own visa or OCI card. A baby cannot travel on a parent's application."),
        p("Go India Cab is a taxi company in Delhi. We do not issue, process or advise on individual visa cases. For anything unusual in your history, ask the High Commission of India or the official visa service."),
      ],
    },
    {
      heading: "The three tourist e-Visas",
      blocks: [
        table(
          ["e-Tourist Visa", "Validity", "Entries", "Official fee (UK)"],
          [
            ["30 days", "30 days from first entry", "Multiple", "US$25, or US$10 April–June"],
            ["1 year", "365 days from grant", "Multiple", "US$40"],
            ["5 years", "5 years from grant", "Multiple", "US$484"],
          ],
          "Plus 3% bank charge. Fee list dated 8 September 2026. Fees are not refunded."
        ),
        p("Notice when the clock starts. The **30-day** visa counts from the day you first enter India. The **one-year** and **five-year** visas count from the day they are granted, so applying very early eats into them."),
        p("For the one-year and five-year types, the official site limits your total stay to **180 days in a calendar year**. Read the conditions printed with your approval, since these are what immigration will apply."),
      ],
    },
    {
      heading: "Which one should you choose?",
      blocks: [
        p("For a single holiday of under a month, the **30-day** visa is the obvious choice. If you expect to visit two or three times in the coming year, for a wedding and then a family Christmas, the **one-year** visa costs little more and saves repeat applications."),
        p("The **five-year** visa is much dearer for British passport holders than for many other nationalities. Compare it with how often you truly travel. Five yearly applications of US$40 cost less than one payment of US$484, though they take more of your time."),
        p("If your family history may make you eligible for OCI, look into it separately. It is a longer process but removes the need for visas."),
      ],
    },
    {
      heading: "What you need before you start",
      blocks: [
        ol(
          "A passport valid for at least **six months** beyond your arrival, with at least **two blank pages**.",
          "A recent digital photograph meeting the size and background rules on the site.",
          "A scan of the passport's photo page, sharp and complete.",
          "Your address in the UK and a first address in India.",
          "Travel dates and arrival airport.",
          "Details of parents, employment and previous visits to India, as the form requests.",
          "A payment card."
        ),
        p("Gather these first. The form times out, and hunting for a parent's place of birth while it does is maddening."),
      ],
    },
    {
      heading: "Applying, step by step",
      blocks: [
        ol(
          "Go directly to **indianvisaonline.gov.in** and choose the e-Visa application.",
          "Select your nationality as United Kingdom and the visa type.",
          "Fill in details exactly as in your passport.",
          "Upload the photograph and passport scan.",
          "Answer the questions about travel history and addresses truthfully.",
          "Pay the fee and keep the application ID.",
          "Check the status online and print the approval, known as the ETA, when granted."
        ),
        p("Carry the printed approval. A phone screenshot is a poor substitute when a battery fails at check-in."),
      ],
    },
    {
      heading: "Watch for look-alike websites",
      blocks: [
        p("Search for an India visa and you will find many sites that look official and charge far more than the government fee. Some are agencies that submit for you; some are worse. The government address ends in **.gov.in**."),
        p("The official fee list shows US$40 for a one-year tourist e-Visa. A page asking several times that is adding its own charge. Do not send passport scans to a site you cannot identify, and report a suspected fraud to your bank and to Action Fraud."),
      ],
    },
    {
      heading: "How long does it take?",
      blocks: [
        p("The official rule is to apply **at least four days before arrival**. Treat that as a floor, not a plan. Approvals can take longer around holidays, or if a photograph is rejected or a detail needs checking. Two to four weeks ahead is comfortable for a 30-day visa."),
        p("Do not book non-refundable arrangements that depend on approval by a particular day. British nationals of Pakistani origin should expect substantially longer processing through the mission route."),
      ],
    },
    {
      heading: "The e-arrival card is separate",
      blocks: [
        p("The UK government's advice says foreign nationals must complete an **online e-arrival card** before reaching immigration, and that it can be done up to **72 hours** before arrival. It is **not a visa**, and having one does not replace the other."),
        p("The same advice also mentions a health **self-declaration** through the Air Suvidha portal, up to 24 hours before arrival, while the portal itself says up to 72 hours. Requirements of this kind change quickly, so read the current gov.uk entry page in the week you fly. Our guide shows [how to complete the India e-Arrival Card](/blog/india-e-arrival-card) and the health form."),
      ],
    },
    {
      heading: "Where an e-Visa can be used",
      blocks: [
        p("e-Visa holders must enter through **designated airports and seaports**. Delhi's international airport is one; land borders are not covered in the same way. If your trip includes Nepal or Bhutan by road, check how you will re-enter before you apply."),
        p("Departure can be through authorised immigration checkpoints. Keep your entry stamp safe in your passport; you need it on the way out."),
      ],
    },
    {
      heading: "OCI cardholders",
      blocks: [
        p("If you hold a valid **Overseas Citizen of India** card and a valid British passport, you do not need a visa. The UK advice notes that an electronic **e-OCI** was introduced in June 2026, so some holders no longer need to carry a physical card. Check what applies to yours, particularly after renewing a passport, since records may need updating."),
        p("OCI holders also complete the e-arrival card. Certain activities, such as research, missionary work and journalism, need special permission even with OCI."),
      ],
    },
    {
      heading: "British Pakistanis and family connections",
      blocks: [
        p("The rules differ and are stricter. Official guidance says applicants holding a Pakistani passport or of Pakistani origin should apply for a regular visa at an Indian mission, and that processing takes substantially longer. British-Pakistani dual nationals must apply on the Pakistani passport. If Pakistani nationality has been given up, documentary proof is required."),
        p("Start many weeks, ideally months, ahead and do not buy inflexible tickets until the visa is in hand."),
      ],
    },
    {
      heading: "Common mistakes",
      blocks: [
        h3("Names that do not match"),
        p("Enter the name exactly as printed in the passport, including middle names. Tickets should match too."),
        h3("Wrong passport number"),
        p("A zero typed as the letter O can stop you at check-in. Read it back twice."),
        h3("A passport about to expire"),
        p("Renew before applying. A visa tied to an old passport causes trouble."),
        h3("Bad photograph"),
        p("Shadows, a patterned wall or the wrong dimensions lead to rejection. Follow the specification."),
        h3("Choosing tourism for another purpose"),
        p("Business meetings, study and treatment have their own categories. Using the wrong one can have serious consequences."),
      ],
    },
    {
      heading: "If your application stalls or is refused",
      blocks: [
        p("Check the status page with your application ID. If documents are requested, send them promptly. Do not file several overlapping applications in the hope one passes. If refused, contact the mission to understand the options; the e-Visa fee is not returned."),
        p("Tell anyone travelling with you early. A family can split a booking or move dates far more easily three weeks out than at the airport."),
      ],
    },
    {
      heading: "At Delhi immigration",
      blocks: [
        p("Have the passport, printed approval, e-arrival confirmation and hotel address ready. Follow signs for e-Visa where shown. Biometric details may be taken. Queues vary; allow up to an hour or more."),
        p("Before leaving the desk, check the stamp and the date permitted. Then collect bags and meet your car: our [Delhi airport taxi guide](/en-gb/delhi-airport-taxi-from-uk) explains that part."),
      ],
    },
    {
      heading: "Staying longer and leaving",
      blocks: [
        p("Never overstay. It can bring fines, delays at departure and difficulty with future visas. A tourist e-Visa is generally not extendable. The UK advice says those staying beyond 180 days without OCI have registration duties with the foreigners' office."),
        p("Hotels record foreign guests' details, so expect to show passport and visa at check-in. Keep copies separate from the originals."),
      ],
    },
    {
      heading: "If you lose your passport",
      blocks: [
        p("Report it to the police, contact the British High Commission in New Delhi for an emergency travel document and ask the Indian authorities what you need to leave the country, which can include an exit permit. A photocopy of your passport and visa speeds every step."),
      ],
    },
    {
      heading: "Health, insurance and travel advice",
      blocks: [
        p("A visa says nothing about health. See a GP or travel clinic six to eight weeks ahead about vaccinations and malaria advice. Travellers arriving from countries with yellow fever have certificate rules."),
        p("Buy insurance with medical cover before you go, and read the current **UK foreign travel advice for India**, including areas where the government advises against travel. Insurance may not cover you there."),
      ],
    },
    {
      heading: "A timeline that works",
      blocks: [
        table(
          ["Before departure", "Do this"],
          [
            ["3 months", "Check passport validity; look into OCI if relevant"],
            ["4–6 weeks", "Book flights on flexible terms; see a travel clinic"],
            ["2–4 weeks", "Apply for the e-Visa"],
            ["1 week", "Print approval; arrange your airport car"],
            ["72 hours", "Complete the e-arrival card"],
            ["24 hours", "Check any current health declaration"],
          ],
          "Allow longer for complex cases."
        ),
      ],
    },
    {
      heading: "Planning the trip around your visa",
      blocks: [
        p("With permission in hand, the pleasant part begins. A 30-day visa is ample for the [golden triangle](/en-gb/golden-triangle-tour-from-uk), a few days in the [hills](/en-gb/delhi-to-himachal-uttarakhand-taxi) and time with [family in Punjab](/en-gb/delhi-to-punjab-taxi-from-uk). For a single day out, see the [Delhi to Agra taxi](/en-gb/delhi-to-agra-taxi-for-uk-travellers)."),
      ],
    },
    {
      heading: "Official pages to check",
      blocks: [
        p("Use the [UK government entry requirements for India](https://www.gov.uk/foreign-travel-advice/india/entry-requirements) and the [Indian e-Visa portal](https://indianvisaonline.gov.in/evisa/tvoa.html). Where this page and an official source differ, the official source is right."),
      ],
    },
    {
      heading: "After the visa: your car and driver",
      blocks: [
        p("Send us your flight and first address on [WhatsApp](" + WA + ") and we will quote the airport pickup and any onward journey. All UK options are on the [car and driver page for UK travellers](/en-gb/private-car-with-driver-delhi-india), and the [Delhi taxi service](/en-gb/delhi-taxi-service-for-uk-visitors) page covers days in the city."),
      ],
    },
  ],
  faqs: [
    { question: "Do UK citizens need a visa for India?", answer: "Yes, unless you hold a valid OCI card along with a valid British passport." },
    { question: "How much is an India e-Visa for UK citizens?", answer: "Official tourist fees are US$25 for 30 days (US$10 at the April–June rate), US$40 for one year and US$484 for five years, plus a 3% bank charge." },
    { question: "How long before travel should I apply?", answer: "At least four days before arrival by rule; two to four weeks ahead is more comfortable." },
    { question: "Can I get an India visa on arrival with a British passport?", answer: "Do not rely on it. Arrange an e-Visa or a mission visa before you travel." },
    { question: "How long must my passport be valid?", answer: "At least six months beyond your date of arrival, with at least two blank pages." },
    { question: "Is the 30-day e-Visa single or multiple entry?", answer: "The official e-Visa page lists it as multiple entry, valid for 30 days from first entry." },
    { question: "Can I extend a tourist e-Visa?", answer: "The 30-day e-Tourist Visa is non-extendable and non-convertible. Plan your stay within it." },
    { question: "What is the e-arrival card?", answer: "An online arrival form for foreign nationals, completed within 72 hours before arrival. It is not a visa." },
    { question: "Do children need their own visa?", answer: "Yes. Each child needs their own passport and visa or OCI card." },
    { question: "Is the fee refunded if refused?", answer: "No. e-Visa fees are not refundable once submitted." },
    { question: "Can British Pakistanis apply for an e-Visa?", answer: "No. Official guidance directs applicants of Pakistani origin to apply for a regular visa at an Indian mission, with longer processing." },
    { question: "Do OCI cardholders need anything else?", answer: "Carry a valid British passport with your OCI or e-OCI and complete the e-arrival card." },
    { question: "Can I enter India by land on an e-Visa?", answer: "e-Visas are accepted at designated airports and seaports. Check carefully before planning a land crossing." },
    { question: "How many days can I stay on a one-year visa?", answer: "The official site limits total stay to 180 days in a calendar year." },
    { question: "Which website is official?", answer: "indianvisaonline.gov.in. Treat other sites as private agents at best." },
    { question: "Does Go India Cab arrange visas?", answer: "No. We provide cars and drivers in India only." },
    { question: "Do I need to print the e-Visa?", answer: "Yes, carry a printed copy of the approval along with your passport." },
    { question: "Can I use an e-Visa for business meetings?", answer: "Not a tourist one. Business visits need the business category." },
    { question: "Does the five-year visa save money?", answer: "Only if convenience matters more than price. At US$484 it costs more than several one-year visas." },
    { question: "What if my passport changes after approval?", answer: "Do not assume the approval transfers. Check official guidance and apply again if required." },
  ],
  related: ["golden-triangle-tour-from-uk", "delhi-airport-taxi-from-uk", "delhi-to-agra-taxi-for-uk-travellers"],
}
