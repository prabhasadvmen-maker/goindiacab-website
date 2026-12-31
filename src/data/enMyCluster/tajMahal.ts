import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type MyPage } from "./shared"

// Tickets, hours and rules: tajmahal.gov.in, checked 29 December 2026. Fares: published Go India Cab rates. ₹22.40 per ringgit (rate of 29 December 2026).
// Keywords: Google Keyword Planner, Malaysia, December 2026.
export const tajMahal: MyPage = {
  slug: "taj-mahal-tour-from-malaysia",
  navTitle: "Taj Mahal tour from Malaysia",
  navNote: "Tickets, hours, history, Agra stops and the car from Delhi in ringgit",
  metaTitle: "Taj Mahal by Cab 2027 from Malaysia: Tickets and Fares",
  metaDescription: "Taj Mahal by cab in 2027 for Malaysians: Delhi to Agra and back from ₹6,048 (RM270) per car. Ticket price, timings, history, car list and FAQs.",
  h1: "Taj Mahal from Malaysia",
  h1Tagline: "Agra Day Trip by Taxi",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "taj mahal",
  ctaHeading: "Get your Agra day trip price",
  intro: "The **Taj Mahal in Agra, India** is about 230 km from Delhi, so a trip from Malaysia means a flight from KL to Delhi and four hours by road. This guide gives you the **Taj Mahal ticket price** in ringgit, opening hours, the closed day, a one-day plan, the history of the building and the cost of a private car.",
  quick: {
    q: "How do I visit the Taj Mahal from Malaysia?",
    a: "Fly from **Kuala Lumpur to Delhi**, about five and a half to six hours. The Taj Mahal is in **Agra, about 230 km from Delhi**, or 3.5 to 4.5 hours by car. A same-day return by private car costs **₹6,048 (about RM270) for a sedan** and ₹9,576 (RM428) for an Innova Crysta, plus tolls and parking. Foreign visitors pay **₹1,100 entry**, and ₹200 more for the mausoleum. It is **closed every Friday**.",
  },
  hero: img("tour-group-front-of-taj-mahal-agra", 1200, 900, "A tour group in front of the Taj Mahal, Agra", "Large group of travellers of different ages standing and kneeling on the stone path in front of the Taj Mahal"),
  sections: [
    S("Taj Mahal location: where in India is it?",
      "The **Taj Mahal location** is Agra, in the state of Uttar Pradesh, on the bank of the Yamuna river. There is no direct flight from Malaysia to Agra, so Delhi is your entry point.",
      table(
        ["Part of the journey", "Distance", "Time"],
        [
          ["Kuala Lumpur to Delhi by air", "about 3,900 km", "about 5.5 to 6 hours"],
          ["Delhi Airport to Agra by car", "about 230 km", "3.5 to 4.5 hours"],
          ["Taj Mahal to Agra Fort", "about 2.5 km", "10 minutes"],
          ["Agra to Jaipur", "about 240 km", "5 to 6 hours"],
        ],
        "Typical values. Fog and city traffic can add an hour or more."
      ),
      "Most of the road is the **Yamuna Expressway**, wide and straight like a quiet part of the PLUS highway. The slow part is leaving Delhi. A start at 6 am saves more time than any fast car."
    ),
    S("Taj Mahal and more: 2027 cab rates for two to four days",
      "Add a night in Agra, or continue to Fatehpur Sikri and Jaipur. Your cab and driver stay the same, only the number of days changes.",
      fleetTable("my", [2, 4], "2027 rates per car with 250 km a day and ₹500 a day for the driver. RM1 is about ₹22.40. Tolls, parking, state tax and GST are extra."),
      "Prayer stops and halal lunch are easy to plan by car. Tell the driver in the morning, and he will choose a stop on the way."
    ),
    S("Taj Mahal ticket price for Malaysians",
      table(
        ["Ticket", "Price", "In ringgit"],
        [
          ["Entry, foreign adult", "₹1,100", "about RM49"],
          ["Main mausoleum, optional", "₹200", "about RM9"],
          ["Children under 15", "Free entry", "RM0"],
          ["Night visit, foreign adult", "₹750", "about RM33"],
          ["Agra Fort, foreign adult", "₹650, or ₹600 with a Taj Mahal ticket", "about RM29 or RM27"],
        ],
        "Prices from tajmahal.gov.in, checked on 29 December 2026. RM1 = ₹22.40."
      ),
      "We recommend the mausoleum ticket. You have flown for six hours, and RM9 decides whether you see the carved marble screen or only the outside.",
      "The foreign ticket includes a small bottle of water, shoe covers and the battery bus from the car park. Buying online saves ₹50 and a queue. Use only the links on the [official ticket page](https://www.tajmahal.gov.in/ticketing.aspx), and choose the date after you have checked the weekday."
    ),
    S("Taj Mahal opening hours and the Friday rule",
      "The monument opens **30 minutes before sunrise** and closes **30 minutes before sunset**. Ticket windows shut 45 minutes before sunset. In January the gates open around 6.45 am, in June long before 6 am.",
      "On **Friday it is closed** to visitors. Only local worshippers may enter the mosque for the noon prayer. If you land on a Thursday night, use Friday for Delhi and drive to Agra on Saturday.",
      ol(
        "**First hour:** soft light and room to breathe. You need a night in Agra or a 3 am start from Delhi.",
        "**10 am to 1 pm:** typical for day trips. Lively, bright, good in winter.",
        "**Late afternoon:** golden marble, tired crowds, but a late drive home."
      ),
      "Weekends and Indian public holidays are the busiest. A Tuesday or Wednesday feels like a different place."
    ),
    S("Private car from Delhi to Agra: what you pay",
      table(
        ["Car", "Same-day return", "In ringgit", "Per person when full"],
        [
          ["Sedan, up to 4", "₹6,048", "RM270", "about RM68"],
          ["Ertiga, up to 6", "₹7,371", "RM329", "about RM55"],
          ["Innova Crysta, 6", "₹9,576", "RM428", "about RM71"],
        ],
        "Published fares per car. Tolls, parking and state entry tax are extra."
      ),
      "The fare is for the **whole car**. A couple and a family of four pay the same for a sedan. The expressway toll adds roughly ₹830 for both directions.",
      "Do you want to sleep in Agra? Then we count two days with 250 km each. That is about **₹6,500 (RM290) in a sedan, ₹8,000 (RM357) in an Ertiga and ₹9,000 (RM402) in an Innova Crysta**, including the driver allowance. A one-way drop in a sedan is ₹4,284, or RM191.",
      "Other details are on our pages for the [Delhi to Agra cab](/delhi-to-agra-cab-service) and the [same-day return taxi](/delhi-to-agra-same-day-return-taxi)."
    ),
    S("One-day Taj Mahal tour from Delhi",
      ol(
        "**6.00 am:** pickup at the hotel. Bring breakfast or eat on the expressway.",
        "**10.00 am:** Agra. Park at Shilpgram and take the battery bus to the East Gate.",
        "**10.30 am to 1 pm:** the gate, the garden, the platform and the tomb.",
        "**1.15 pm:** lunch, and prayer if you wish.",
        "**2.30 pm:** Agra Fort, where the emperor spent his last years.",
        "**4.30 pm:** start back.",
        "**8.30 pm:** dinner in Delhi."
      ),
      "This is a full day with about eight hours on the road. It works for fit adults and for children who sleep in cars. With older parents, stay one night in Agra instead.",
      "Going straight from the plane? The [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi) avoids the city centre. After a midnight landing, rest first. You and the driver both need it."
    ),
    { photo: img("tour-group-great-gate-taj-mahal-agra", 1200, 900, "In front of the great gate of the Taj Mahal", "Tour group with a guide kneeling in front, standing before the red sandstone gate with white inlay at the Taj Mahal in Agra"), ...S("The Great Gate of the Taj Mahal: your first look",
      "You do not see the Taj Mahal from the street. First comes a courtyard, and then a red sandstone gate as high as a ten-storey building. Koran verses in black stone run around the arch. The letters grow larger towards the top, so that they look equal from below.",
      "Walk into the dark passage and stop. The white dome appears in the arch, small at first. Take three steps forward, and it seems to move away from you. Take three steps back, and it grows. Architects planned this effect almost four hundred years ago.",
      "Everyone wants a photo here, so be quick and polite. Stand at the side, let a group pass, and wait ten seconds for a gap. Behind the gate, turn around once. The back is just as beautiful, and nobody looks at it.",
      "Groups should agree here on a meeting time. Phone signals get weak when thousands of people upload the same picture."
    ) },
    S("Who built the Taj Mahal, and who was Mumtaz Mahal?",
      "**Mumtaz Mahal** was the wife of the Mughal emperor **Shah Jahan**. Her birth name was Arjumand Banu Begum. She travelled with him even on campaigns and died in 1631 after the birth of their fourteenth child.",
      "The emperor ordered a tomb such as no one had seen. Work began around 1632. The main building took more than ten years, and the whole complex about twenty. Some 20,000 people worked on it, with marble from Makrana in Rajasthan and coloured stones from across Asia.",
      ol(
        "**1631:** Mumtaz Mahal dies in Burhanpur.",
        "**1632:** construction starts in Agra.",
        "**About 1653:** the complex is complete.",
        "**1658:** Shah Jahan's son Aurangzeb takes power and keeps his father in Agra Fort.",
        "**1666:** Shah Jahan is buried beside his wife.",
        "**1983:** UNESCO lists the Taj Mahal as World Heritage."
      ),
      "Tell your children this **sejarah Taj Mahal** in the car. Then ask them to find the only thing that breaks the symmetry. It is the emperor's own tomb, placed next to hers."
    ),
    { photo: img("visitor-touching-marble-flowers-taj-mahal", 1400, 788, "Carved marble flowers on the wall of the Taj Mahal", "Visitor leaning over a railing beside a white marble wall with large carved flowers at the Taj Mahal"), ...S("Taj Mahal marble: flowers made of stone",
      "From far away the building is white. From one metre it is a garden. Lilies, tulips and poppies are carved into the lower walls so finely that the leaves seem to bend.",
      "Higher up you find **pietra dura**: thin pieces of coloured stone set into the marble. A single small flower can hold dozens of parts. In the afternoon, some of the red stones glow when a guide holds a light against them.",
      "Please look with your eyes. Millions of hands wear the surface down, and skin oil leaves marks. Stay behind the railings where they exist.",
      "Inside the tomb, photos are not allowed and voices echo. Stand still for a minute. The two stones you see are copies, while the real graves lie in a closed room below.",
      "The same craft lives on in Agra. Workshops sell small boxes and coasters with inlay work. If you want one, compare prices, test the stone for scratches and remember your luggage weight. You never have to buy."
    ) },
    S("Security, bags and what to wear",
      "Cars with engines may not come close to the monument. From the car park you ride a battery bus or walk for ten to fifteen minutes. At the gate there are separate lines for women and men.",
      table(
        ["Bring", "Leave in the car"],
        [
          ["Passport and ticket", "Food, sweets and chewing gum"],
          ["Phone and small camera", "Tripod, drone and big power bank"],
          ["Water and medicine", "Lighter, knife and tobacco"],
          ["Hat, sunscreen, light scarf", "Large backpack"],
        ]
      ),
      "There is no dress code, but remember that this is a tomb with a mosque beside it. A baju kurung, a tudung or long trousers with a T-shirt are all perfect, and bright colours look wonderful against the marble.",
      "Wear shoes that open easily. In winter the stone is cold, in May it burns, so socks are a small luxury."
    ),
    S("Prayer and halal food in Agra",
      "Agra was a Mughal capital, and its kitchen shows it. Around the old city and Tajganj you find biryani, kebabs and slow-cooked meat. Ask **\"halal hai?\"** and look for Muslim-owned places. Many hotels serve chicken and mutton only, but they may not hold a certificate, so ask if this is important to you.",
      ol(
        "**Safe choice for everyone:** a clean vegetarian restaurant with dal, paneer and fresh roti.",
        "**On the expressway:** food plazas have clean toilets, tea and simple meals.",
        "**Sweet souvenir:** petha, a clear candy made from white pumpkin."
      ),
      "For prayer, the driver can stop at a mosque in the city. The mosque inside the Taj Mahal complex is part of the monument, so follow the staff's directions there. Agra time is two and a half hours behind Malaysia, which feels strange for your first Subuh. A prayer app set to Agra helps."
    ),
    { photo: img("couple-ramp-agra-fort", 1400, 1050, "On the ramp of Agra Fort", "Young couple in light clothes leaning on the wall of the red sandstone ramp at Agra Fort under a blue sky"), ...S("Agra Fort: the second half of the Taj Mahal story",
      "Many day trippers leave after the Taj Mahal and miss the place where the story ends. In **Agra Fort**, Shah Jahan was held by his own son for the last eight years of his life. From a marble balcony he could see the tomb of his wife across the river bend.",
      "The fort is a red city with palaces, courts and gardens. Enter through the Amar Singh Gate, walk up the long ramp and take about 90 minutes. The ramp was built at an angle with turns, so that attacking elephants could not run.",
      "Look for the **Khas Mahal**, the octagonal tower **Musamman Burj** and the wide hall where the emperor heard petitions. Monkeys live here too. Hold your snacks and sunglasses.",
      "If you show your Taj Mahal ticket of the same day, the foreign ticket for the fort is ₹50 cheaper. Keep the paper."
    ) },
    S("Places to visit in Agra, sorted by time",
      table(
        ["Place", "Foreign ticket", "Time", "Choose it if"],
        [
          ["Itimad-ud-Daulah", "₹310, or ₹300 with a Taj Mahal ticket", "45 minutes", "You love fine inlay and quiet places"],
          ["Mehtab Bagh", "₹300", "45 minutes", "You want the sunset view across the river"],
          ["Fatehpur Sikri", "₹610, or ₹600 with a Taj Mahal ticket", "2 hours", "You continue to Jaipur"],
        ],
        "Prices from tajmahal.gov.in, 29 December 2026."
      ),
      "On a day trip, pick one. **Mehtab Bagh** only makes sense if you sleep in Agra, because the best light comes just before closing.",
      "**Fatehpur Sikri**, with the white tomb of Salim Chishti, belongs to the road to Jaipur. Our [Golden Triangle guide for Malaysians](/en-my/golden-triangle-tour-from-malaysia) shows how to fit it in."
    ),
    S("Taj Mahal by moonlight",
      "On five nights each month, around the full moon, a few hundred people may enter between 8 pm and midnight. You go in groups of up to 50 and stay for 30 minutes. There are no night visits on Fridays and none during Ramadan. In 2027, that affects most of February and early March.",
      "Foreign adults pay ₹750. Children from 3 to 15 pay ₹500. Phones are not allowed, and you must arrive half an hour early for the check at Shilpgram.",
      "You see the tomb from a distance and mostly in silver-grey. It is a quiet extra for people who already have a daytime ticket, and not a replacement. Book the night first and plan flight and hotel around it."
    ),
    S("Best month to visit the Taj Mahal",
      table(
        ["Months", "Weather in Agra", "Our view"],
        [
          ["October, November", "Warm days, clear evenings", "Excellent"],
          ["December, January", "8 to 20°C, thick fog possible", "Good after 11 am"],
          ["February, March", "Mild and dry, flowers in the garden", "Excellent"],
          ["April to June", "Up to 42°C and more", "Only at opening time"],
          ["July to September", "Hot, humid, heavy showers", "Green, fewer foreign visitors"],
        ]
      ),
      "Malaysians handle the humid months better than most guests. What surprises them is **January**: 8 degrees at dawn, no heating in simple hotels and fog that hides the dome until late morning. Pack a real jacket.",
      "The year-end school break is popular for this trip. In December, plan the visit for noon and keep a free day before the flight home. Fog can close the expressway for hours."
    ),
    { photo: img("tour-group-marble-wall-taj-mahal", 1200, 900, "Resting in the shade of the marble wall", "Group of travellers sitting and standing on marble steps in front of a tall arched screen at the Taj Mahal"), ...S("For families, grandparents and tour groups",
      "The path from the gate to the platform is flat and about 300 metres long. After that there are steps. Marble benches and shady walls give grandparents a place to wait while the young ones hunt for photos.",
      ol(
        "**Wheelchairs:** the monument office gives help and first aid. Its number on the official site is 0562-2330498.",
        "**Toilets:** use the ones near the gate before you go in.",
        "**Children:** under 15 enter free. Bring a passport copy for tall teenagers.",
        "**Groups of ten and more:** a [tempo traveller](/tempo-traveller-on-rent-in-delhi) keeps everybody together, and one person should hold all tickets.",
        "**Surau or prayer break:** plan it before the entrance, because re-entry is not possible with the same ticket."
      ),
      "A licensed guide is worth the money for groups. Ask to see the official card, agree on the price and say clearly that you do not want shopping stops."
    ) },
    S("Total cost for a family: an example in ringgit",
      table(
        ["Item", "Two adults, two children under 15"],
        [
          ["Ertiga, same-day return", "₹7,371"],
          ["Expressway toll, both ways", "about ₹830"],
          ["Taj Mahal with mausoleum, two adults", "₹2,600"],
          ["Agra Fort, two adults", "₹1,200"],
          ["Lunch and tea", "about ₹2,000"],
          ["Total", "about ₹14,000, or RM625"],
        ],
        "Our estimate for foreign passport holders. Children's mausoleum tickets, parking, entry tax and a guide are extra."
      ),
      "A **Taj Mahal tour package** from an agency can be good value if it includes a licensed guide, tickets and lunch. Ask whether the mausoleum is part of the price, how many people share the vehicle and how long you stay at the monument. Ninety minutes is too short."
    ),
    S("Agra as a stopover on a longer route",
      "The Taj Mahal does not have to be a return trip. Agra lies at a crossing, and a one-way route can save a full day.",
      ol(
        "**Delhi, Agra, Jaipur:** the classic loop. Sleep one night in Agra and continue west after breakfast.",
        "**Delhi, Agra, Lucknow, Ayodhya:** the expressway to Lucknow starts near Agra. Good for families who combine the monument with temples.",
        "**Jaipur, Agra, Delhi Airport:** the same loop backwards. Leave Agra by 1 pm for a night flight to KL.",
        "**Delhi, Mathura, Agra:** a short temple stop on the way, about 60 km before Agra."
      ),
      "Tell us the full route before we quote. Two one-way bookings with different companies often cost more than one car that stays with you, and your suitcases never change hands."
    ),
    S("Taj Mahal photos without a tripod",
      "You do not need a big camera. You need a plan and ten quiet minutes.",
      ol(
        "**Clean the lens.** Sunscreen on a phone makes the marble look foggy.",
        "**Go to the pool first** and hold the phone low, just above the water.",
        "**Use the side paths.** Trees frame the dome, and few people stand there.",
        "**Wear one strong colour.** Turquoise, red or mustard stands out against white and green.",
        "**Turn away from the building.** The gate, the garden and the faces of your family tell the story too.",
        "**Wait for a cloud.** At noon, a thin cloud works like a soft lamp."
      ),
      "Ask another family to take your group photo and offer the same. That is faster and friendlier than a selfie stick, which may be refused at security. Then put the phone away for a while. The best memory of the day is usually one that nobody recorded."
    ),
    S("Taj Mahal scams that visitors fall for",
      ol(
        "**\"The gate is closed today.\"** Someone in the street wants to take you to a shop. Check the weekday and walk on.",
        "**\"I am an official photographer.\"** Real ones have a badge. Agree on the number of prints and the price first.",
        "**A free rickshaw ride.** It ends at a marble showroom.",
        "**Cheap tickets from a tout.** They are fake or meant for Indian citizens, and you pay twice."
      ),
      "If you like a souvenir, buy it after the visit and not before. You walk without a bag, you know what similar pieces cost, and you are no longer in a hurry. Ask for a paper bill with the name of the shop. For marble, a small box with real inlay work feels cool, heavy and smooth, while soapstone scratches with a coin. Leave the coin test to the seller and watch the face: a proud craftsman does it gladly.",
      "None of this is dangerous. A friendly \"no, thank you\" and a steady walk solve it. Your driver waits at the car park and can tell you what a rickshaw or a bottle of water should cost."
    ),
    S("Taj Mahal, India: ten quick facts",
      "For readers who only want the basics about the **Taj Mahal in India**:",
      ol("It stands in **Agra**, in the state of Uttar Pradesh, on the bank of the Yamuna.", "It is a tomb, not a palace.", "Emperor Shah Jahan built it for his wife Mumtaz Mahal, who died in 1631.", "The white stone is marble from Makrana in Rajasthan.", "The four towers lean slightly outward.", "UNESCO listed it as a World Heritage Site in 1983.", "It is closed to visitors on Fridays, except for people attending the midday prayer at the mosque.", "The mausoleum has a separate ticket on top of the entry ticket.", "Photos are not allowed inside the main tomb chamber.", "The nearest big international airport for flights from Malaysia is Delhi."),
      "Teachers and parents can use this list as a small quiz in the car. The drive from Delhi is long enough."
    ),
    S("Taj Mahal Agra: sunrise, afternoon or sunset?",
      "Every visit to the **Taj Mahal, Agra** feels different depending on the hour.",
      table(["Time","Light","Crowd","Good for"], [["Sunrise","Soft, sometimes foggy in winter","Lowest","Photos, quiet visitors"],["Late morning","Bright and white","High","Day trips from Delhi"],["Afternoon","Warm, hot in summer","High","People who combine it with Agra Fort"],["Before closing","Golden","Medium to high","A second look after resting"]], "General pattern. Weekends and public holidays are busier at every hour."),
      "For a sunrise visit, sleep in Agra. Leaving Delhi at two in the morning saves a hotel night, but nobody enjoys the rest of that day."
    ),
    S("Taj Mahal tour package from Malaysia or private car?",
      "A **Taj Mahal tour** sold in Malaysia normally includes flights, Delhi and Jaipur as well. That is sensible if you want one bill and a leader who speaks Malay. It is less useful if you are already in Delhi for work or family.",
      "In that case a car for the day is enough. You choose the starting time, see two or three places and go back to your own hotel. Buy the entry tickets yourself on the official website, so you know exactly what you paid.",
      "Check one thing in every offer: does the program put Agra on a **Friday**? It still happens, and then you see the monument only from across the river."
    ),
    S("What to do in Agra after the Taj Mahal",
      "Most groups leave Agra too soon. If you have two more hours, choose one of these:",
      ol("**Itimad-ud-Daulah**, a small marble tomb with fine stone inlay and few visitors.", "**Mehtab Bagh**, a garden on the opposite bank for the view back to the Taj Mahal.", "**Marble workshops**, where craftsmen show how the inlay is made. Look, learn and buy only if you want to.", "**Petha**, the local sweet made from ash gourd. Families from Malaysia often compare it with halwa.")
    ),
    S("Agra with small children: a workable plan",
      "Children enjoy the **Taj Mahal** more when they know the story before they arrive. Tell them about the emperor, the queen and the thousands of craftsmen. Then give them a task: find a flower made from red stone, count the towers, look for the river.",
      "Bring a hat, water and a small snack for the car, since food is not allowed inside. Toilets are near the entrance area, so use them before security. When the little ones are tired, leave. An hour of joy is better than three hours of tears.",
      "For the drive, choose a car with one seat more than you need. A child who can stretch out usually sleeps all the way back to Delhi."
    ),
    S("Before and after Agra",
      "A flight of almost six hours deserves more than one monument. Think about the days around it.",
      ol(
        "**Before:** check the [India visa rules for Malaysians](/en-my/india-visa-for-malaysians). The free offer has an end date.",
        "**The day before:** sleep and eat well in the capital with our [Delhi trip guide](/en-my/delhi-trip-from-malaysia).",
        "**After Agra, going west:** Jaipur and, if you wish, Ajmer.",
        "**After Agra, going east:** the ghats of the Ganga in our [Varanasi and Ayodhya guide](/en-my/varanasi-ayodhya-tour-from-malaysia).",
        "**In hot months:** the cooler [hills of Manali and Shimla](/en-my/manali-shimla-tour-from-malaysia)."
      ),
      "The general rates for all cars are on the page [private car with driver for Malaysian travellers](" + HUB + "). For a quote, send your date, number of people and hotel on [WhatsApp](" + WA + "). A 15% advance confirms the car."
    ),
  ],
  faqs: [
    Q("Is the Taj Mahal, India worth a trip from Malaysia?", "Yes, but combine it. With Delhi and Jaipur it becomes a full five-day journey instead of a long flight for one building."),
    Q("Where is the Taj Mahal located?", "In Agra, Uttar Pradesh, India, about 230 km from Delhi on the bank of the Yamuna river."),
    Q("Can I fly from Kuala Lumpur directly to Agra?", "No regular direct flight exists. Fly to Delhi and continue by car or train."),
    Q("How much is the Taj Mahal ticket for Malaysians?", "₹1,100 per adult, about RM49, plus ₹200 for the main mausoleum. Children under 15 enter free."),
    Q("Is the Taj Mahal closed on Friday?", "Yes, every Friday. All other days of the week it is open for visitors."),
    Q("What are the Taj Mahal opening hours?", "From 30 minutes before sunrise to 30 minutes before sunset."),
    Q("How much is a car from Delhi to the Taj Mahal and back?", "From ₹6,048 for a sedan, about RM270 for the whole car, plus tolls, parking and entry tax."),
    Q("How many hours do I need at the Taj Mahal?", "Plan two to two and a half hours. With Agra Fort and lunch, the stop in Agra takes six hours."),
    Q("Who is buried in the Taj Mahal?", "Mumtaz Mahal and her husband, the Mughal emperor Shah Jahan."),
    Q("Can Muslims pray at the Taj Mahal mosque?", "On Fridays the mosque is reserved for local worshippers. On other days, follow the staff's directions or use a mosque in the city."),
    Q("Is it better to stay in Agra or return to Delhi?", "Return the same day if you are short of time. Stay one night for sunrise, for older parents or during the foggy season."),
    Q("Can I bring a stroller?", "Yes, on the paths. You need to carry it up the steps of the platform."),
    Q("Is the Taj Mahal open during Ramadan and Hari Raya?", "Day visits usually continue, except on Fridays. Night visits stop during Ramadan. Check the official website for Raya."),
    Q("Can I take a train to Agra instead?", "Yes, fast trains exist and sell out early. For three or more people, a car is often similar in price and goes door to door."),
    Q("Are tickets and a guide included in the car price?", "No. The price covers the car and the driver. You choose tickets and guide yourself."),
    Q("Can the driver wait while we visit?", "Yes. The driver stays with the car at the parking area and meets you when you call."),
  ],
}
