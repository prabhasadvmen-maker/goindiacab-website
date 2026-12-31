import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type AePage } from "./shared"

// Fares: published Delhi to Ajmer fares of Go India Cab. ₹25.30 per AED. Urs: follows Rajab (moon sighting); flag ceremony 6 Dec 2026 per newsonair.gov.in.
// The official dargah site could not be opened on 29 December 2026, so opening hours are given as a guide only.
// Keywords: Google Keyword Planner, United Arab Emirates, December 2026.
export const ajmer: AePage = {
  slug: "ajmer-sharif-from-dubai",
  navTitle: "Ajmer Sharif from Dubai",
  navNote: "Ziyarat plan by road from Jaipur or Delhi, fares, Urs dates and Pushkar",
  metaTitle: "Ajmer Sharif Taxi 2027 from Delhi: Ziyarat Trip from Dubai",
  metaDescription: "Ajmer Sharif from Dubai in 2027: taxi via Delhi or Jaipur, Urs notes, dargah manners, and a cab rate list in AED for couples, families and groups.",
  h1: "Ajmer Sharif Dargah Taxi",
  h1Tagline: "Ziyarat by Cab from Delhi",
  h1Stacked: true,
  primaryKeyword: "ajmer sharif",
  ctaHeading: "Book your car for Ajmer Sharif",
  intro: "This guide to **Ajmer Sharif Dargah** is for families and friends in the UAE. You can travel from **Dubai to Ajmer** in two ways: fly to Jaipur and drive about 135 km, or fly to Delhi and continue by private car. Here are the routes, fares in dirhams, **Ajmer Dargah** timings, Urs dates, etiquette and hotels for a calm **ziyarat**.",
  quick: {
    q: "How do I reach Ajmer Sharif from Dubai?",
    a: "There are two good ways. Fly to **Jaipur** and drive about **135 km, 2.5 to 3 hours**. Or fly to **Delhi** and drive about **471 km, 7 to 9 hours**. A sedan from Delhi to Ajmer costs **₹9,217 (AED 364) one way** or **₹13,488 (AED 533) for a two-day return**, driver allowance and GST included, tolls and parking extra. Stay **at least one night**.",
  },
  hero: img("visitor-palace-courtyard-rajasthan", 1242, 828, "A visitor in a palace courtyard in Rajasthan", "Young woman in a printed long dress and a colourful head wrap in the sunny courtyard of a yellow palace in Rajasthan"),
  sections: [
    S("Dubai to Ajmer Sharif: two routes compared",
      table(
        ["", "Via Jaipur", "Via Delhi"],
        [
          ["Flight from the UAE", "Some direct flights", "Many flights each day"],
          ["Road to Ajmer", "about 135 km", "about 471 km"],
          ["Driving time", "2.5–3 hours", "7–9 hours"],
          ["Shortest sensible trip", "2 nights", "3 nights"],
          ["Good for", "Elderly parents, a short visit", "Families, groups, adding the Taj Mahal"],
        ],
        "Flight timetables change with the season. Check the airline's website."
      ),
      "If your parents tire easily, the Jaipur route is worth a slightly higher air fare. The road is straight and wide, and you reach your hotel before lunch.",
      "If you are a group of eight or ten, Delhi is usually more practical. More seats are available on the planes, and everybody can meet at one airport. You can also visit the dargah of **Nizamuddin Auliya** in Delhi before or after Ajmer."
    ),
    S("Ziyarat cab service from Delhi: 2027 rates by car",
      "Our taxi service brings you from Delhi to Ajmer, waits while you pray, and drives on to Pushkar or Jaipur if you wish. You pay for the car and not per head.",
      fleetTable("ae", [2, 3], "2027 rates per car with 250 km a day and ₹500 a day for the driver. AED 1 is about ₹25.30. Tolls, parking, state tax and GST are extra."),
      "Families often travel with elders, so ask for a car with a higher seat. During the Urs, book early: roads near the dargah close and drivers are in short supply."
    ),
    S("Delhi to Ajmer: car fares in rupees and dirhams",
      table(
        ["Car", "One way", "Two-day return"],
        [
          ["Sedan, up to 4 people", "₹9,217 (AED 364)", "₹13,488 (AED 533)"],
          ["Ertiga, up to 6 people", "₹10,206 (AED 403)", "₹16,456 (AED 650)"],
          ["Innova Crysta, 6–7 people", "₹12,184 (AED 482)", "₹21,401 (AED 846)"],
        ],
        "Published fares per car with driver allowance and GST. Tolls, parking and Rajasthan entry tax are extra. Dirhams at about ₹25.30."
      ),
      "Compare the two columns. Two single drops in a sedan would cost ₹18,434, while the return with the same car is ₹13,488. If your return date is fixed, book the **round trip**.",
      "Shared between four people, the two-day return is about ₹3,372 each, or AED 133. Six people in an Ertiga pay about ₹2,743 each.",
      "The pickup can be at Delhi Airport, a hotel or a relative's home. More route detail is on our [Delhi to Ajmer cab](/delhi-to-ajmer-cab-service) page. From Jaipur Airport or for a tour of three days and more, ask for a written quote."
    ),
    S("Ajmer Sharif tour from Dubai via Delhi: three nights",
      ol(
        "**Night 1:** fly to Delhi and sleep near the airport. Do not start a nine-hour drive at 3 am.",
        "**Day 1:** leave at 7 am. Lunch near Jaipur, arrival in Ajmer around 4 pm. Rest, refresh yourself, and visit the dargah in the evening, when qawwali is often heard in the courtyard.",
        "**Day 2:** return for a quiet morning visit. Then see Ana Sagar lake and Adhai Din Ka Jhonpra. Spend the late afternoon in Pushkar or with your family at the hotel.",
        "**Day 3:** drive to Delhi, with a stop in Jaipur for lunch. Fly home at night."
      ),
      "If you do not want nine hours of road on two days out of three, sleep in **Jaipur** on the way back. It costs one more day but changes the mood of the trip completely. Our [Jaipur trip guide](/en-ae/jaipur-trip-from-dubai) tells you what to see in half a day."
    ),
    S("Short Ajmer Sharif tour via Jaipur",
      "Land in Jaipur, meet the car and drive to Ajmer. You can be at the dargah on the afternoon of the first day. Stay two nights in Ajmer, or one night in Ajmer and one in Jaipur.",
      "This plan is good for a **long weekend**. Leave after work on Thursday or Friday and be home on Sunday or Monday. Direct flights do not run at every hour, so look at the flight home first and plan the rest around it.",
      "Give yourself at least five hours between leaving Ajmer and the departure of your flight in Jaipur. The road is usually quick, but trucks and city traffic near the airport are not under anybody's control."
    ),
    S("Ajmer Sharif Dargah: what to expect on your first visit",
      "The shrine stands in the old city. Cars cannot reach the gate. Your driver stops at a permitted place, and you walk the last part through a lively bazaar or take an **e-rickshaw**. The walk can take ten minutes on a quiet morning and half an hour on a Friday.",
      "You enter through the tall **Nizam Gate**. Further inside you see the **Buland Darwaza** and two enormous cooking pots, called degs, in which food is prepared for the poor. The tomb itself lies under a white dome in an inner courtyard.",
      ol(
        "Leave your shoes with a stall at the entrance and keep the token.",
        "Cover your head. Men can buy a simple cap, women use a scarf.",
        "Bring flowers or a chadar if you wish. It is not required.",
        "Move with the queue and hold children by the hand.",
        "Find a corner in the courtyard afterwards. Many visitors say this quiet time is what they remember."
      ),
      "Everyone is welcome, whatever their faith. There is no entry ticket for the shrine."
    ),
    S("Ajmer Dargah timings, prayers and busiest hours",
      "Travel guides give similar hours: from about **4 am to 10 pm in summer** and **5 am to 9 pm in winter**. The inner chamber closes for a short time in the afternoon for cleaning, usually around 3 pm. We could not confirm these times on the official website, so please ask your hotel on the day.",
      table(
        ["Time", "How busy it usually is"],
        [
          ["Early morning on a weekday", "Calm, good for elderly visitors"],
          ["Midday", "Moderate, hot in summer"],
          ["Thursday evening", "Very busy, much qawwali"],
          ["Friday around midday prayer", "Extremely busy"],
          ["Urs and long holidays", "Full from morning to night"],
        ]
      ),
      "If you want peace, choose a Tuesday or Wednesday morning. If you want music and shared emotion, come on Thursday evening and be patient with the crowd."
    ),
    S("Urs in Ajmer: dates and what changes",
      "The **Urs** marks the passing of Khwaja Moinuddin Chishti. It is held in the first days of the Islamic month of **Rajab**, and the sixth of Rajab is the most important day. The dates move about eleven days earlier each year and depend on the moon.",
      "In 2026 the flag ceremony took place on 6 December, before the start of Rajab. By our own calendar estimate, the next Urs should fall around the **beginning of December 2027**. Treat this as a rough guide and wait for the announcement.",
      "During the Urs, everything works differently. Roads near the old city are closed, parking moves far outside, and room prices rise steeply. Book the car and hotel several weeks ahead, sleep outside the centre and accept that you will walk.",
      "For a first visit with small children or a parent in a wheelchair, we suggest **another month**. The blessing of the place does not depend on the crowd."
    ),
    { photo: img("visitor-with-local-women-colourful-scarves", 1266, 844, "A visitor with local women in bright scarves", "Smiling curly-haired visitor in a red shawl between two Indian women with yellow and pink scarves over their hair"), ...S("What to wear and how to behave at the dargah",
      "Loose clothes that cover arms and legs are right for men and women. An **abaya or kandura** is completely suitable. In winter, bring a warm layer, because mornings in Ajmer can be cold.",
      "Colour is welcome. Rajasthan is a place of yellow, pink and red scarves, and nobody expects you to come in black. A large cotton scarf is the most useful item: it covers your head at the shrine and your shoulders in the car.",
      "Keep your voice low near the tomb. Put your phone on silent, and do not film people while they pray. Photography is restricted in the inner area, and rules may be stricter on busy days. Follow what the staff tell you.",
      "Women visit the dargah in large numbers, alone and with family. If the crowd becomes too tight, step to the side and wait. There is always a calmer moment.",
      "Friendly conversation comes quickly here. Share a smile, and keep your valuables in a closed bag in front of your body."
    ) },
    S("Offerings, khadims and money: stay relaxed",
      "At the entrance, people may offer to guide you. Some are **khadims**, members of families that have served the shrine for generations. Others are simply looking for business. It is polite to listen and just as polite to say no.",
      ol(
        "A donation is **voluntary**. No amount is fixed, whatever you are told.",
        "Decide on a sum before you enter and keep it in a separate pocket.",
        "Ask for a receipt if you give a larger amount.",
        "Do not hand over your passport or phone as a guarantee.",
        "If you want to sponsor food for the poor, ask at the official office inside."
      ),
      "This advice is not meant to spread distrust. Most visitors have a warm experience. Clear limits simply let you concentrate on your prayer."
    ),
    S("Hotels in Ajmer near the dargah, or a room further out?",
      "**Hotel in Ajmer near dargah** is one of the most frequent related searches in the UAE. It sounds ideal, but think about the lanes. The nearest guest houses are simple, noisy and often without car access.",
      table(
        ["Area", "Good", "Less good"],
        [
          ["Next to the dargah", "Walk to every prayer", "No car at the door, crowds, basic rooms"],
          ["Around Ana Sagar lake", "Views, better hotels, parking", "Short ride to the shrine"],
          ["Near the railway station", "Many choices, short distance", "Traffic and noise"],
          ["Pushkar", "Garden hotels, quiet evenings", "About 15 km over a hill road"],
        ]
      ),
      "For parents over 65, we would choose a proper hotel near the lake with a lift, and take an e-rickshaw to the shrine. Ask about hot water in winter and whether the car can park overnight.",
      "We do not book rooms. Send us the address, and the driver plans the shortest walk for you."
    ),
    S("Travelling to Ajmer with elderly parents",
      "Many trips from the UAE have one purpose: a mother or father has wished to see Ajmer for years. Plan the trip around that person and not around the map.",
      ol(
        "Choose an **Innova Crysta**. The seat height is comfortable for knees and hips.",
        "Stop every two hours. We build this into the plan if you tell us.",
        "Carry medicine for the whole trip plus three days, with the prescription.",
        "Request airline wheelchair help when you book the flight.",
        "At the dargah, visit early in the morning and let one strong family member lead the way.",
        "Keep the evening of the travel day free."
      ),
      "Wheelchair access in the old city is difficult, because the lanes are uneven and full. Two relatives should go with the chair, and quiet hours are essential."
    ),
    { photo: img("visitor-with-decorated-camel-rajasthan", 1100, 800, "Meeting a decorated camel in Rajasthan", "Smiling man in a white shirt beside a tall camel with colourful tassels and a blue canopy cart"), ...S("Pushkar: a different world 15 km away",
      "A short hill road leads from Ajmer to **Pushkar**, a small town around a holy Hindu lake. The change is striking: white houses, slow streets, sand at the edge of town and camels with painted harnesses.",
      "It is a pleasant place for an evening walk, a rooftop meal and shopping for textiles and silver. The town is vegetarian. At the lake, take off your shoes and do not photograph people who are bathing.",
      "Camel cart rides are offered on the sandy side of town. Agree on price and duration first, and choose an owner whose animals look healthy. Children from the UAE usually enjoy the cart more than the ride itself.",
      "Someone may put a flower in your hand near the lake and lead you to a ceremony with a request for money. If you do not want this, return the flower and walk on.",
      "Every autumn, the **Pushkar camel fair** fills the town and all hotels around it. It is a wonderful sight, but not a quiet time for a ziyarat. For fares, see [Delhi to Pushkar](/delhi-to-pushkar-cab-service)."
    ) },
    S("Other places to see in Ajmer",
      ol(
        "**Adhai Din Ka Jhonpra:** an early mosque with beautifully carved arches, a few minutes on foot from the shrine.",
        "**Ana Sagar:** a wide lake with marble pavilions, lovely before sunset.",
        "**Akbari Fort and Museum:** a compact stop for people who enjoy history. Emperor Akbar travelled to Ajmer many times.",
        "**Taragarh Fort:** a hill above the city with a dargah of its own and a wide view. The road is steep.",
        "**Soniji ki Nasiyan:** a Jain temple with a golden model of a mythical city."
      ),
      "Two of these fill a relaxed half day. For trips inside the city, see our [cab service in Ajmer](/cab-service-in-ajmer)."
    ),
    { photo: img("travellers-palace-garden-selfie-rajasthan", 1280, 853, "A selfie in a palace garden in Rajasthan", "Man taking a selfie with two women in the green garden courtyard of a yellow stone palace"), ...S("Add Jaipur, Agra or the dargahs of Delhi",
      "Ajmer combines well with other places, as long as you do not turn a ziyarat into a race.",
      "**Jaipur** is the natural partner. It lies on the way, and one night there gives you a palace garden, a hill fort and good shopping. Families with teenagers appreciate this mix, because everyone gets something from the trip.",
      "**Agra** comes next. From Jaipur you reach the Taj Mahal in five to six hours and pass Fatehpur Sikri, where **Salim Chishti**, a saint of the same Sufi order, is buried in a white marble tomb. This makes the [Golden Triangle route](/en-ae/golden-triangle-tour-from-dubai) meaningful as well as beautiful.",
      "**Delhi** has the dargah of **Nizamuddin Auliya**, famous for Thursday evening qawwali, and the shrine of Qutbuddin Bakhtiyar Kaki in Mehrauli, a disciple of the saint of Ajmer. Our page on [places to visit in Delhi](/en-ae/places-to-visit-in-delhi) helps you fit them in.",
      "A full Sufi route of Delhi, Agra, Fatehpur Sikri, Jaipur and Ajmer takes about **six to seven days**. In a sedan, seven days cost about ₹22,750 before tolls and taxes."
    ) },
    S("Food on the road and in Ajmer",
      "Around the dargah you find plenty of **halal** food: biryani, kebabs, slow-cooked nihari and fresh naan. Pick busy places where food moves quickly. A local sweet called **sohan halwa** is the classic present to take home and survives the flight well.",
      "On the highway from Delhi, many large restaurants serve vegetarian food only. They are clean, with family washrooms, and good for a break. If you need a prayer stop, tell the driver before you set off, so he can plan a suitable place.",
      "During **Ramadan**, traffic near the shrine peaks before iftar. Arrive early, bring dates and water, and expect a wonderful atmosphere and little space."
    ),
    S("Best time to visit Ajmer Sharif",
      table(
        ["Months", "Weather in Ajmer", "Advice"],
        [
          ["October to March", "Mild days, cold nights in winter", "Best months. Watch for fog near Delhi"],
          ["April to June", "38–43°C by day", "Visit the shrine before 9 am and after sunset"],
          ["July to September", "Warm, some rain, greener hills", "Comfortable car, umbrella for the walk"],
        ]
      ),
      "School holidays in the UAE fall mostly in the hot months. It can still work well: a cool hotel, two short visits per day and no sightseeing at noon."
    ),
    S("Visa, documents and payments",
      "Indian passport holders in the UAE need no visa. Others need an e-Visa or a regular visa, depending on nationality. Pakistani passport holders have special rules and must apply for a regular visa with time to spare. Our [India visa guide for UAE residents](/en-ae/india-visa-for-uae-residents) explains each case.",
      "Hotels copy your passport and visa at check-in, so keep both ready. Bring rupees in small notes for shoes, e-rickshaws, flowers and donations. Mobile payment apps used in India may not work with a UAE bank account."
    ),
    S("A quiet plan for one evening and one morning at the shrine",
      "If you stay only one night, two short visits give you more than one long one.",
      h3("The evening"),
      "Arrive at the hotel by four, wash and rest for an hour. Go to the dargah before sunset. The marble cools down, lamps are lit, and singers may sit in the courtyard. Stay for as long as it feels right. Eat afterwards in one of the simple restaurants in the bazaar.",
      h3("The morning"),
      "Return soon after the morning prayer. The lanes are being swept, shopkeepers unpack their flowers, and you can stand near the tomb without being pushed. Many visitors use this hour for personal prayers, for a list of names from home, or for silence.",
      "Leave Ajmer around ten. With this rhythm, you carry the calm of the morning with you on the road.",
      "Agree with your family before you enter how long you want to stay. One person may need ten minutes and another an hour. A fixed meeting point near the gate helps everyone to relax, because phones are hard to hear in the crowd."
    ),
    S("Who was Khwaja Moinuddin Chishti?",
      "Moinuddin Chishti came to Ajmer around the end of the 12th century, after long journeys through Central Asia and the Middle East. He belonged to the **Chishti order**, which is known for love, service to the poor and devotional music.",
      "People called him **Gharib Nawaz**, the one who is kind to the poor. The large cooking pots and the free food at the shrine continue this idea today. You will meet farmers, film stars, students and ministers in the same queue.",
      "The Mughal emperors honoured the place as well. **Akbar** travelled here many times, partly on foot, and gave one of the great cooking pots. **Shah Jahan**, who built the Taj Mahal, added a mosque of white marble inside the complex.",
      "Knowing this before you arrive changes the visit. You no longer see only a crowded building but a line of guests that has not been broken for about 800 years. Tell the story to your children in the car. The road from Jaipur is exactly long enough."
    ),
    S("Ajmer with a group from the UAE",
      "Friends, colleagues and mosque communities often travel together. Eight people or more should think about a **Tempo Traveller**. The rate is ₹22 per km with at least 250 km per day, plus ₹500 driver allowance, so three days cost about ₹18,000, or AED 711, before tolls and taxes. Shared by ten, that is about AED 71 each.",
      ol(
        "Choose **one leader** who has everybody's phone number and the hotel list.",
        "Collect passport and visa copies before you travel. Hotels need them for each guest.",
        "Walk to the shrine in small groups of four or five, each with a meeting time.",
        "Put older people in the first group, before the lanes fill up.",
        "Order dinner ahead. A table for twelve is rare in the old bazaar."
      ),
      "A large vehicle cannot enter the old city. It waits at a permitted parking area, and e-rickshaws cover the last kilometre. Keep small notes ready for them. More about seats and sizes is on the page for [Tempo Travellers in Delhi](/tempo-traveller-on-rent-in-delhi)."
    ),
    S("What to bring back, and what to leave behind",
      "The bazaar around the dargah sells rose petals, attar, prayer beads, caps, printed scarves and sweets. Small gifts from Ajmer mean a lot to relatives who could not travel.",
      ol(
        "**Sohan halwa** in a sealed tin travels well.",
        "**Attar** belongs in checked baggage if the bottle is over 100 ml.",
        "**Scarves and caps** weigh nothing. Buy a few more than you planned.",
        "**Blessed food or petals** should be packed dry. Check the UAE rules for fresh plants and food."
      ),
      "Leave expensive jewellery and large sums of cash in the hotel safe. Crowds attract pickpockets everywhere in the world, and Ajmer is no exception. A small shoulder bag worn in front is enough for a phone, some money and tissues.",
      "If a shop near the gate offers to keep your shoes for free in exchange for a purchase, you may decline and use a paid stall. The fee is tiny, and you stay free."
    ),
    S("Common planning mistakes for Ajmer",
      ol(
        "**Landing in Delhi at 3 am and driving on.** Nine hours of road without sleep is not safe for anybody.",
        "**Arriving on a Friday at noon.** This is the fullest hour of a normal week.",
        "**Booking a room \"100 metres from the dargah\" for a grandmother.** Ask about stairs, lift and car access first.",
        "**Leaving Pushkar for the last hour.** The hill road is short but slow in the evening.",
        "**Forgetting the return traffic.** Sunday afternoon towards Jaipur and Delhi is busy.",
        "**Expecting an exact Urs date a year ahead.** Wait for the moon and the official announcement."
      ),
      "None of these spoils a trip on its own. Two together make a tired family. If you send us your plan in advance, we check it for exactly these points and tell you what we would change."
    ),
    S("After the ziyarat: ideas for families who want to see more",
      "Some guests want to go straight home after Ajmer, and that is a good choice too. If you have more time, think about what your family needs now.",
      ol(
        "**Rest and cool air:** a week in [Shimla and Manali](/en-ae/shimla-manali-tour-from-dubai), best from April to June.",
        "**Relatives in the north:** a [taxi from Delhi Airport to Punjab](/en-ae/delhi-airport-to-punjab-taxi) for the second part of the holiday.",
        "**A first look at the Taj Mahal:** our [Taj Mahal guide for Dubai travellers](/en-ae/taj-mahal-tour-from-dubai) explains tickets and the Friday closing.",
        "**Still open:** the overview of an [India trip from Dubai](/en-ae/india-trip-from-dubai) compares routes by number of days."
      ),
      "Tell us which part of the journey is the most important to you. We plan that part first and let everything else follow."
    ),
    S("How to arrange the car from the UAE",
      "Write to us on [WhatsApp](" + WA + ") and tell us who is travelling, not only how many. A plan for four friends is different from a plan for a grandmother with two daughters.",
      ol(
        "Your arrival airport and flight number.",
        "The day on which you want to be at the dargah.",
        "One night or two nights in Ajmer.",
        "Any stop in Jaipur, Pushkar, Agra or Delhi.",
        "The number of large bags."
      ),
      "We answer with a car, a timetable and a written fare. A **15% advance** confirms it. Our page about the [Delhi airport taxi](/en-ae/delhi-airport-taxi-from-dubai) explains the meeting point, and the main page for [car rental in Delhi](" + HUB + ") lists all rates."
    ),
  ],
  faqs: [
    Q("Can I join an Ajmer Sharif tour package from Dubai?", "Travel agents sell them. We provide only the car and driver, which suits families who book flights and hotels themselves."),
    Q("Which airport is closest to Ajmer Sharif?", "Kishangarh Airport is nearest, with a few domestic flights. For travellers from the UAE, Jaipur, about 135 km away, is the practical choice, followed by Delhi."),
    Q("How long is the drive from Delhi to Ajmer?", "Seven to nine hours for about 471 km, including breaks."),
    Q("How much is a taxi from Delhi to Ajmer?", "₹9,217 one way in a sedan, about AED 364. A two-day return costs ₹13,488, about AED 533. Tolls, parking and entry tax are extra."),
    Q("Can I visit Ajmer from Delhi in one day?", "It is more than 900 km of driving, and we advise against it. Stay at least one night."),
    Q("Is there an entry fee for the dargah?", "No. Donations and offerings are voluntary."),
    Q("Can non-Muslims visit Ajmer Sharif?", "Yes. People of all faiths come. Cover your head, take off your shoes and behave quietly."),
    Q("Can women enter the shrine?", "Women visit the dargah every day. Follow the directions of the staff in the inner area, especially during crowded hours."),
    Q("When is the Urs in 2027?", "It follows the month of Rajab. We estimate the beginning of December 2027. The exact dates depend on the moon and the official announcement."),
    Q("What time does Ajmer Dargah open?", "Guides mention about 4 am in summer and 5 am in winter, with evening closing around 9 or 10 pm. Confirm locally, because times change on special days."),
    Q("On which day can I hear qawwali?", "Often in the evening, and especially on Thursdays."),
    Q("Can the car drop us at the dargah gate?", "No. The lanes are too narrow and restricted. You walk or take an e-rickshaw for the last part."),
    Q("Are mobile phones allowed?", "Rules differ between areas and days. Keep the phone silent, do not film near the tomb and follow the signs."),
    Q("Is one night in Ajmer enough?", "Yes, for one evening and one morning visit. Two nights are better with elderly parents or for Pushkar."),
    Q("Where can I find halal food?", "Many restaurants around the dargah serve halal meat. Ask about it in hotels and on the highway."),
    Q("Can we combine Ajmer with the Taj Mahal?", "Yes. Plan at least five days for Ajmer, Jaipur and Agra, and do not put the Taj Mahal on a Friday."),
    Q("Which car is best for eight people?", "A Tempo Traveller. Two sedans are possible, but one vehicle keeps the family together."),
    Q("Can you arrange a khadim or hotel for us?", "No. We provide the car and driver. Hotels and services at the shrine are your own choice."),
  ],
}
