import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type AePage } from "./shared"

// Tickets, hours and rules: tajmahal.gov.in, checked 29 December 2026. Fares: published Go India Cab rates.
// Dirham figures: ₹25.30 per AED. Keywords: Google Keyword Planner, United Arab Emirates, December 2026.
const AE = (n: string, width: number, height: number, caption: string, alt: string) => ({ src: `/uae/${n}.webp`, width, height, caption, alt })

export const tajMahal: AePage = {
  slug: "taj-mahal-tour-from-dubai",
  navTitle: "Taj Mahal tour from Dubai",
  navNote: "Weekend plan, ticket prices, Delhi to Agra by car and the full cost in dirhams",
  metaTitle: "Taj Mahal Tour from Dubai 2027: Delhi Agra Taxi Fare",
  metaDescription: "Taj Mahal tour from Dubai in 2027: Delhi to Agra taxi and back the same day from ₹6,048 (AED 239) per car. Tickets, timings, weekend plan and car list.",
  h1: "Taj Mahal Tour from Dubai",
  h1Tagline: "Delhi Agra Taxi Fare 2027",
  h1Stacked: true,
  primaryKeyword: "taj mahal tour",
  ctaHeading: "Book your car for the Taj Mahal",
  intro: "A **Taj Mahal tour from Dubai** fits into one weekend: fly to Delhi on Friday evening, drive to Agra on Saturday and be back at your desk on Monday. This guide covers the flight, the **Delhi to Agra** road, the **Taj Mahal ticket price**, timings and the total budget in dirhams. One rule first: **the Taj Mahal is closed on Fridays**.",
  quick: {
    q: "How do I visit the Taj Mahal from Dubai?",
    a: "Fly to **Delhi**, a little over three hours, and continue by car to **Agra**, about 230 km or 3.5 to 4.5 hours. A same-day return by private sedan costs **from ₹6,048 (about AED 239) per car**, plus tolls and parking. The **Taj Mahal ticket** is ₹1,100 for foreign visitors, plus ₹200 for the main mausoleum. Plan **two nights in Delhi** for a relaxed weekend.",
  },
  hero: AE("women-in-saris-taj-mahal-agra", 1080, 720, "A group of friends in saris at the Taj Mahal, Agra", "Group of nine women in colourful saris posing in front of the Taj Mahal in Agra"),
  sections: [
    S("Taj Mahal location: where it is and how far from Delhi",
      "The Taj Mahal stands in **Agra**, in the state of Uttar Pradesh, on the bank of the Yamuna river. It is not in Delhi, although many flight searches make it look that way. For travellers from the UAE, Delhi is the practical gateway because of its many direct flights.",
      table(
        ["Leg", "Distance", "Time"],
        [
          ["Dubai to Delhi, by air", "about 2,200 km", "a little over 3 hours"],
          ["Delhi Airport to Agra, by car", "about 230 km", "3.5–4.5 hours"],
          ["Agra to Jaipur, by car", "about 240 km", "5–6 hours"],
          ["Taj Mahal to Agra Fort", "about 2.5 km", "10 minutes"],
        ],
        "Approximate values. Fog, holidays and city traffic change the driving time."
      ),
      "The **Delhi to Agra distance** depends on your starting point. From Noida or Greater Noida you reach the Yamuna Expressway quickly. From Gurgaon or the airport, crossing the city can take an hour in the evening. That is why an early start matters more than a fast car."
    ),
    S("Longer than one day? Delhi Agra Jaipur cab rates 2027",
      "The same-day fare covers Agra only. If you sleep there or go on to Jaipur, your taxi is charged by the day.",
      fleetTable("ae", [2, 4], "2027 rates per car with 250 km a day and ₹500 a day for the driver. AED 1 is about ₹25.30. Tolls, parking, state tax and GST are extra."),
      "A two-day sedan at ₹6,500 costs only ₹452 more than the same-day return. For that you get the Taj Mahal at sunrise and a calm dinner."
    ),
    S("Taj Mahal trip from Dubai: day trip, weekend or longer?",
      table(
        ["Plan", "Nights in India", "Good for", "Honest view"],
        [
          ["Overnight dash", "0", "People with one free day", "Possible, but very tiring"],
          ["Weekend trip", "2", "Couples, friends, families", "Our recommendation"],
          ["Long weekend with sunrise", "3, one in Agra", "Photographers, older parents", "The most relaxed"],
        ]
      ),
      h3("The overnight dash"),
      "Take a late flight, land in Delhi around 3 am, drive to Agra and arrive when the gates have opened. After the visit, you drive back and take an evening flight home. It works only if both flights are on time. Do not choose it in December or January, when morning fog can close the plan before it starts.",
      h3("The weekend trip"),
      "Two nights in Delhi give you a full Saturday for Agra and a Sunday for the city. You sleep in one hotel and carry only a day bag to the monument.",
      h3("The long weekend"),
      "Spend one night in Agra and see the building in two kinds of light. You also avoid eight hours of driving in one day, which helps with small children and grandparents."
    ),
    { photo: AE("tour-group-taj-mahal-lawn-agra", 774, 516, "A tour group on the lawn of the Taj Mahal", "Eight travellers sitting and standing together with the Taj Mahal behind them in Agra"), ...S("Weekend Taj Mahal tour from Dubai: hour by hour",
      ol(
        "**Friday, 7–10 pm:** fly from Dubai or Sharjah. India is 1.5 hours ahead, so you land after midnight. Your driver follows the flight number.",
        "**Saturday, 7 am:** leave the Delhi hotel after a short sleep. Have tea and breakfast at a rest area on the expressway.",
        "**11 am:** arrive in Agra, park, and go to the East Gate.",
        "**11.30 am–2 pm:** visit the Taj Mahal.",
        "**2 pm:** lunch, then Agra Fort.",
        "**5 pm:** start back. You reach Delhi at about 9 pm.",
        "**Sunday:** a slow breakfast, Humayun's Tomb or some shopping, and an evening flight home."
      ),
      "Can you get an earlier flight on Friday? Then sleep properly and leave Delhi at 5 am on Saturday. The first hours after opening are the calmest, and in summer they are also the only cool ones."
    ) },
    S("Taj Mahal ticket price for UAE residents",
      table(
        ["Visitor", "Entry", "Main mausoleum, optional"],
        [
          ["Foreign passport", "₹1,100 (AED 43)", "₹200 (AED 8)"],
          ["SAARC or BIMSTEC passport, such as Sri Lanka, Nepal or Bangladesh", "₹540 (AED 21)", "₹200 (AED 8)"],
          ["Indian citizen", "₹50 (AED 2)", "₹200 (AED 8)"],
          ["Children under 15", "Free", "Ask at the counter"],
        ],
        "Source: tajmahal.gov.in, checked on 29 December 2026. Dirham figures are rounded."
      ),
      "The **Taj Mahal entry fee** depends on your passport. An Emirates ID does not change the price. If you are an Indian living in the UAE or an **OCI card holder**, read this carefully: the official website lists OCI holders with Indian visitors at ₹50 on one page, but another table puts NRIs next to foreigners. Bring your passport and OCI card, and ask at the counter before you pay.",
      "The foreign ticket also covers a half-litre bottle of water, shoe covers, a city map and the battery bus from the car park. Buying a **Taj Mahal ticket online** saves ₹50 for foreign visitors and, more important, one queue. Use only the sites named on the [official ticket page](https://www.tajmahal.gov.in/ticketing.aspx). Choose the date with care, because your car and flight depend on it."
    ),
    S("Taj Mahal timings, Friday closing and the best hour",
      "The gates open **30 minutes before sunrise** and close **30 minutes before sunset**. Ticket windows open an hour before sunrise and stop 45 minutes before sunset. The clock time therefore moves through the year: a summer opening is before 6 am, a January opening closer to 7 am.",
      "**Every Friday the monument is closed** to visitors. This is the most common mistake in trips from the Gulf, because Friday looks like the natural start of a weekend. Fly on Friday, visit on Saturday or Sunday.",
      ol(
        "**Sunrise:** soft light, fewer people and cool stone. You need a night in Agra for this.",
        "**Late morning:** bright white marble and strong shadows. Busy, but fine in winter.",
        "**Last two hours:** warm colours and tired crowds. Good if you stay overnight."
      ),
      "Saturday and Sunday are popular with Indian families. If you can choose freely, a normal working day is usually calmer."
    ),
    S("Delhi Agra tour by car: fares for your group",
      table(
        ["Car", "Same-day return", "About in AED", "Per person when full"],
        [
          ["Sedan, up to 4 people", "₹6,048", "AED 239", "₹1,512"],
          ["Ertiga, up to 6 people", "₹7,371", "AED 291", "₹1,229"],
          ["Innova Crysta, 6 people", "₹9,576", "AED 378", "₹1,596"],
        ],
        "Published same-day fares per car. Tolls, parking and state entry tax are extra. Your written quote is the final price."
      ),
      "Only going one way? **Delhi to Agra one way** is ₹4,284 in a sedan, about AED 169. That is useful if you continue to Jaipur with another booking or take a train back.",
      "If you stay one night, we calculate two days with at least 250 km per day. In a sedan that is 500 km x ₹11, plus ₹1,000 driver allowance, so **₹6,500**. An Ertiga comes to ₹8,000 and an Innova Crysta to ₹9,000, before tolls and taxes. The driver arranges his own room.",
      "Compare details on our pages for the [Delhi to Agra cab](/delhi-to-agra-cab-service), the [same-day return taxi](/delhi-to-agra-same-day-return-taxi) and the direct [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi)."
    ),
    S("What a Taj Mahal tour costs in total",
      table(
        ["Item", "Couple, sedan", "Parents and two children under 15, Ertiga", "Six adults, Innova Crysta"],
        [
          ["Car, same-day return", "₹6,048", "₹7,371", "₹9,576"],
          ["Expressway toll, both ways", "about ₹830", "about ₹830", "about ₹830"],
          ["Taj Mahal with mausoleum", "₹2,600", "₹2,600", "₹7,800"],
          ["Agra Fort after the Taj Mahal", "₹1,200", "₹1,200", "₹3,600"],
          ["Total", "about ₹10,680", "about ₹12,000", "about ₹21,810"],
          ["In dirhams", "about AED 422", "about AED 474", "about AED 862"],
        ],
        "For foreign passport holders. Parking, entry tax, lunch, a guide, flights and hotels are not included."
      ),
      "This table is the reason many UAE families choose a car over a **Taj Mahal tour package** sold per person. The car costs the same for one passenger or four. A package can still be right if you want a guide, lunch and tickets arranged by somebody else. In that case, ask which monuments are included and whether the mausoleum ticket is part of the price."
    ),
    { photo: AE("family-with-children-taj-mahal-agra", 1400, 1000, "A family at the Taj Mahal, Agra", "Family of five in white clothes in the gardens in front of the Taj Mahal in Agra"), ...S("Visiting the Taj Mahal with children and parents",
      "Agra is easier with a family than it looks. Children under 15 enter free, lawns give them space, and the walk from the gate to the marble platform is flat. Plan about two hours. After that, small legs and patience are finished.",
      "Bring a **hat, sunscreen and a light scarf**. Food is not allowed inside, so let the children eat in the car before the security check. Water is fine. A folding stroller works on the paths but not on the steps of the platform. Child seats are not standard in Indian taxis, so bring one and tell us in advance.",
      "Does a parent walk slowly? Use the battery bus from the car park and enter through the East Gate. The official site gives the number **0562-2330498** for wheelchairs and first aid at the monument office. Agree on a meeting point and a time, because phone reception can be poor in a crowd.",
      "For a longer day, choose an Ertiga or an Innova Crysta instead of a full sedan. The extra legroom matters most on the way home."
    ) },
    S("At the gate: security, bags and rules",
      "Petrol and diesel cars must stay at least 500 metres away. Your driver parks at **Shilpgram** for the East Gate or at the West Gate car park, and the battery bus takes you the rest of the way. The South Gate is only an exit.",
      ol(
        "**Carry:** passport, ticket, phone, a small camera, water and medicine.",
        "**Leave in the car or hotel:** food, sweets, tobacco, lighters, knives, chargers, headphones and tripods.",
        "**Drones:** strictly forbidden in and around the monument.",
        "**Big bags:** they slow down the security check. Cloakrooms are available at the gates.",
        "**Inside the mausoleum:** no photos, quiet voices, and shoe covers or bare feet."
      ),
      "There are separate queues for foreign and Indian visitors, and for women and men at the check. Keep valuables with you and hide shopping bags in the boot. The driver stays near the car, and you call when you are ready."
    ),
    S("What you see inside the Taj Mahal complex",
      "The Mughal emperor Shah Jahan built the Taj Mahal in the 17th century as a tomb for his wife Mumtaz Mahal. It has been a UNESCO World Heritage Site since 1983. Take your time, because it is a whole complex and not one building.",
      ol(
        "**The great gate:** the first view through the dark arch is the one people remember. Step to the side, let others pass and look again.",
        "**The garden and pool:** four green squares divided by water. The reflection is best when there is no wind.",
        "**The marble bench:** everyone wants this picture. Go there first or accept a short queue.",
        "**The platform:** look closely at the flowers made of coloured stone, set into the marble.",
        "**The mosque and the guest house:** two red sandstone buildings on the sides, with shade and an unusual angle for photos."
      ),
      "The minarets lean slightly outward. Guides explain that this protects the tomb if a tower ever falls. From the back of the platform you look over the Yamuna towards Mehtab Bagh."
    ),
    S("Places to visit in Agra after the Taj Mahal",
      table(
        ["Place", "Foreign ticket", "Time needed", "Why go"],
        [
          ["Agra Fort", "₹650, or ₹600 after the Taj Mahal", "90 minutes", "Red walls, palaces and a view of the Taj Mahal"],
          ["Itimad-ud-Daulah", "₹310, or ₹300 after the Taj Mahal", "45 minutes", "Small, finely decorated marble tomb"],
          ["Mehtab Bagh", "₹300", "45 minutes", "The Taj Mahal from across the river at sunset"],
          ["Fatehpur Sikri", "₹610, or ₹600 after the Taj Mahal", "2 hours", "Red sandstone city, about 37 km from Agra"],
        ],
        "Prices for foreign visitors from tajmahal.gov.in, checked on 29 December 2026."
      ),
      "On a day trip, choose **Agra Fort** and, if the traffic is kind, one more stop. Four **Agra tourist places** in one day sound efficient but feel like a race. Fatehpur Sikri fits better on the way to Jaipur. The dargah of Salim Chishti stands in its courtyard and means a lot to many visitors from the Gulf.",
      "For lunch, Agra is known for Mughlai dishes, kebabs and the sweet called petha. Ask the restaurant whether the meat is halal if this is important to you."
    ),
    { photo: AE("travellers-looking-up-carved-stone-temple", 1080, 720, "Looking up at stone carvings on a sightseeing stop in India", "Travellers shading their eyes to look up at a richly carved stone temple in India"), ...S("Do you need a guide?",
      "You can enjoy the Taj Mahal alone with an audio app and a little reading. A good guide, however, makes you look up. They point out the calligraphy that seems the same size from top to bottom, and the tiny stones in a single flower.",
      "Hire only a **licensed guide**. They carry an official card with a photo. Agree on the price, the language and the time before you begin. Arabic-speaking guides exist, but there are few, so ask several days ahead through your hotel or a travel agency.",
      "Many people near the car parks will offer help, a faster line or a cheap souvenir. A simple \"no, thank you\" is enough. If a guide insists on a marble shop, remind them that you booked a monument visit. You decide where the car stops, and your driver will not take you shopping unless you ask."
    ) },
    S("What to wear for photos and for the weather",
      "There is no strict dress code, but the Taj Mahal is a tomb with a mosque beside it. Covered shoulders and knees are respectful, and they protect you from the sun. An abaya or a kandura is perfectly fine. Colours such as red, blue and yellow look wonderful against white marble, and many visitors wear a sari or a scarf for their pictures.",
      ol(
        "**November to February:** mornings are cold, often below 10°C. Wear layers. UAE visitors usually underestimate this.",
        "**March and October:** light clothes and a scarf for the evening.",
        "**April to June:** loose cotton, a hat and plenty of water. Afternoons can pass 42°C.",
        "**July to September:** a small umbrella and shoes that dry quickly."
      ),
      "Wear shoes that come off easily. If the morning is foggy, do not leave at once. The building often appears slowly out of the mist, and those can be the best photos of the day."
    ),
    S("Taj Mahal at night: full moon visits",
      "On **five nights a month** the Taj Mahal opens in the evening: the full moon night, two nights before it and two after. Visits run from 8 pm to midnight in small groups of up to 50 people, and each group has 30 minutes. There are no night visits on **Fridays or during Ramadan**.",
      "The official adult price is ₹750 for foreign visitors and ₹510 for Indian visitors. Children from 3 to 15 pay ₹500. You report at Shilpgram 30 minutes earlier for the security check and bring your ID. Mobile phones are not allowed at night.",
      "You see the tomb from a distance, in quiet and low light. It is special, but it does not replace a daytime visit. Because dates and places are limited, book the night ticket first, then the flight, and plan a hotel in Agra."
    ),
    S("Hotel near the Taj Mahal or hotel in Delhi?",
      "For a same-day trip, stay in **Delhi**. A hotel in South Delhi or near the airport saves time on both Friday night and Sunday evening. You unpack once, and nobody has to carry suitcases to Agra.",
      "Choose a **hotel near the Taj Mahal** if you want a **Taj Mahal sunrise tour**. Look for a place close to the East Gate, so that you can walk or take a short electric ride before dawn. Read recent reviews about breakfast times, because many visitors return hungry at 9 am. If a hotel promises a \"Taj view\", ask from which room and floor.",
      ol(
        "**Couples:** one night in Agra, with sunset at Mehtab Bagh and sunrise at the monument.",
        "**Families with small children:** two nights in the same Delhi hotel and a day trip.",
        "**Groups of six or more:** compare one large car with two sedans, and count the suitcases as well as the people.",
        "**Older parents:** a night in Agra, so that no day has more than four hours of driving."
      )
    ),
    S("Mistakes that spoil a Taj Mahal trip from the UAE",
      ol(
        "**Landing on Thursday and planning Agra for Friday.** The gates stay closed. Use Friday for Delhi and go to Agra on Saturday.",
        "**Booking the flight home too early.** Keep at least five hours between leaving Agra and your departure from Delhi, plus the airline's check-in time.",
        "**Leaving Delhi at 10 am.** You meet the city traffic, the midday sun and the largest crowd together.",
        "**Comparing fares without the extras.** Ask whether tolls, parking, entry tax and driver allowance are in the price.",
        "**Buying tickets from a stranger.** Use the official website or the ticket window only.",
        "**Carrying everything.** A small bag gets through security much faster than a backpack."
      ),
      "One more tip for winter: ask us the evening before how the fog looks. Leaving two hours later is often safer, and it costs you less time than sitting in a slow line of cars."
    ),
    S("Car, train or tour bus from Delhi to Agra",
      table(
        ["Option", "Strong point", "Weak point"],
        [
          ["Private car", "Door to door, own timetable, stops for children and prayer", "Traffic when leaving Delhi"],
          ["Fast train", "Quick and comfortable", "Fixed times, station transfers, seats sell out"],
          ["Tour bus", "Low price for one person", "Slow, many pickups and shopping stops"],
        ]
      ),
      "For one traveller, a fast train may be cheaper. For three or more, the car is often equal in price and much simpler, because you do not need taxis at both ends. On the road we can also stop for prayer or a meal at a time that suits you. Tell the driver in the morning."
    ),
    S("More days? Add Jaipur or stay in the hills",
      "If you have four or five days, do not drive back to Delhi after Agra. Continue through Fatehpur Sikri to **Jaipur** and complete the Golden Triangle. In a sedan, four days cost about ₹13,000 including driver allowance, before tolls and taxes. See the [Golden Triangle taxi](/golden-triangle-taxi) page and the [four-day route](/golden-triangle-4-days).",
      "In the hot months, combine the Taj Mahal with [Shimla](/delhi-to-shimla-cab) or [Manali](/delhi-to-manali-cab). Visit Agra first, very early in the day, and then go north to cooler air. All rates for UAE travellers are on our main page, [car rental in Delhi](" + HUB + ")."
    ),
    { photo: img("visitor-reflecting-pool-taj-mahal-agra", 1400, 933, "At the reflecting pool of the Taj Mahal, Agra", "Woman in sunglasses leaning on a marble edge beside the blue water, with the Taj Mahal and its cypress trees behind her"), ...S("Where to stand: five views of the Taj Mahal",
      "Most visitors take the same picture from the same step. Walk a little, and the building shows you other faces.",
      ol(
        "**The main gate:** stop in the dark arch and let the white dome grow in the frame.",
        "**The long pool:** kneel down at the edge for a full reflection on a day without wind.",
        "**The raised marble bench in the middle:** famous, and with a queue after 8 am.",
        "**The mosque side:** red arches as a frame, and shade at noon.",
        "**Mehtab Bagh:** a garden across the river with its own ticket, best before sunset."
      ),
      "Go first to the place that matters most to you. In the first 20 minutes after opening, the paths are nearly empty. Later you share them with thousands of people.",
      "Light clothes look good against the marble. White on white can disappear, so soft colours are better. Tripods and drones are not allowed without permission.",
      "Then put the camera away. Sit on the grass side for ten minutes and look at the stone. It is grey, cream, rose and gold within one morning, and no photo has ever shown that properly."
    ) },
    { photo: img("parents-and-children-taj-mahal-agra", 1400, 1000, "Parents and children at the Taj Mahal, Agra", "Man, woman, teenage boy and a girl with a flower headband in front of the Taj Mahal, its gardens and the long pool"), ...S("Build the Taj Mahal into a longer family trip",
      "A flight for four people is a serious expense. If you can add two or three days, the journey becomes a real holiday and not only a long excursion.",
      ol(
        "**One extra day:** see the city with our list of [places to visit in Delhi](/en-ae/places-to-visit-in-delhi).",
        "**Two extra days:** continue to Rajasthan on the [Golden Triangle from Dubai](/en-ae/golden-triangle-tour-from-dubai), or give the time to a [Jaipur trip](/en-ae/jaipur-trip-from-dubai).",
        "**Three extra days:** drive on to [Ajmer Sharif](/en-ae/ajmer-sharif-from-dubai).",
        "**A full week:** put the [hills of Shimla and Manali](/en-ae/shimla-manali-tour-from-dubai) after Agra.",
        "**A family visit in the north:** book the [Delhi Airport to Punjab taxi](/en-ae/delhi-airport-to-punjab-taxi) for the second half."
      ),
      "With children, put Agra near the beginning. Everybody is still curious, and you have time to recover from the early start. Remember that 6 am in Agra feels like 4.30 am to a child from Dubai.",
      "Tell the love story in the car, but keep it short: an emperor, a queen, a promise and about twenty years of work. Ask the children to find the one thing that is **not** symmetrical. It is the emperor's own tomb, placed beside hers.",
      "The arrival is explained step by step in the [Delhi airport taxi guide](/en-ae/delhi-airport-taxi-from-dubai), and all routes are compared in [India trip from Dubai](/en-ae/india-trip-from-dubai)."
    ) },
    S("Delhi Agra tour: one long day or a night in Agra?",
      "A **Taj Mahal day trip** from Delhi works for healthy adults who land rested. Families who arrive from Dubai at night should sleep first. One night in Agra gives you sunrise at the monument, a relaxed breakfast and a daylight drive back."
    ),
    S("Checklist before you fly from Dubai",
      ol(
        "Is your visit day **not a Friday**?",
        "Does everyone have the right visa? Read the [India visa guide for UAE residents](/en-ae/india-visa-for-uae-residents).",
        "Is your passport valid for six more months?",
        "Have you sent the free [e-Arrival Card](/blog/india-e-arrival-card), if you need it?",
        "Did you buy the Taj Mahal ticket for the correct date?",
        "Does your driver have the flight number and the hotel name?",
        "Do you have roaming or an eSIM, and some rupees for small costs?"
      ),
      "To book the car, send your flight, the number of adults and children, and your preferred start time on [WhatsApp](" + WA + "). You receive a written fare. A **15% advance** confirms the booking."
    ),
  ],
  faqs: [
    Q("Can I do a Taj Mahal day trip from Delhi?", "Yes. The drive is about 230 km each way. Leave early, visit the Taj Mahal and Agra Fort, and return in the evening."),
    Q("Can I visit the Taj Mahal from Dubai in one day?", "It is possible with a night flight to Delhi and an evening flight home, but you spend about eight hours in the car. Two nights in Delhi are much more comfortable."),
    Q("Is there a direct flight from Dubai to Agra?", "Most travellers fly to Delhi and continue by road. Check current schedules, but do not count on a direct flight."),
    Q("How much is a Taj Mahal tour by car from Delhi?", "A same-day return starts at ₹6,048 for a sedan, about AED 239 per car. Tolls, parking, entry tax and tickets are extra."),
    Q("What is the Taj Mahal ticket price for foreigners?", "₹1,100 per adult, plus ₹200 if you want to enter the main mausoleum. Children under 15 enter free."),
    Q("Do UAE residents with an Indian passport pay ₹50?", "The Indian ticket is ₹50, but one official table groups NRIs with foreign visitors. Carry your passport and ask at the counter before you pay."),
    Q("Which day is the Taj Mahal closed?", "Every Friday. It is open on Saturday and Sunday."),
    Q("What are the Taj Mahal timings?", "From 30 minutes before sunrise to 30 minutes before sunset. Ticket windows close 45 minutes before sunset."),
    Q("How far is the Taj Mahal from Delhi Airport?", "About 230 km. The drive takes 3.5 to 4.5 hours, depending on city traffic and fog."),
    Q("How long should I spend at the Taj Mahal?", "Two to two and a half hours are enough for the garden, the platform and the mausoleum."),
    Q("Can I wear an abaya or kandura at the Taj Mahal?", "Yes. Choose shoes that are easy to take off and be ready for a security check."),
    Q("Can I take photos inside?", "Photos are allowed in the gardens and on the platform. They are not allowed inside the main mausoleum. Tripods and drones are forbidden."),
    Q("Which gate is best?", "The East Gate is recommended for shorter queues. Cars park at Shilpgram, and a battery bus runs to the gate."),
    Q("Is the Taj Mahal open during Ramadan and Eid?", "Daytime visits continue, except on Fridays. Night viewing stops during Ramadan. Check the official website for Eid days."),
    Q("What is the best month for the Taj Mahal?", "October, November, February and March. December and January are cool, but fog can delay the drive."),
    Q("Can the driver take us straight from the airport to Agra?", "Yes. For landings between midnight and 3 am, we suggest some rest near the airport first, for your comfort and for safety on the road."),
    Q("Are tickets included in your fare?", "No. Our fare is for the car and driver. You buy the monument tickets yourself, online or at the gate."),
  ],
}
