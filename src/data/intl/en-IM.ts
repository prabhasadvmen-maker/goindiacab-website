import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enIM: InternationalPage = {
  locale: "en-IM",
  code: "im",
  country: "Isle of Man",
  short: "Isle of Man",
  flag: "🇮🇲",
  lang: "en",
  inlineLinks: true,
  related: ["en-GB", "en-IE", "en-BM", "en-LU", "de-LI"],
  h1: "Swap the Mountain Course for the Grand Trunk Road",
  h1Tagline: "Manx travellers ride in India with a local driver",
  metaTitle: "India Car with Driver for Isle of Man Travellers 2027",
  metaDescription:
    "Visiting India from the Isle of Man? Private car and driver for Delhi arrivals, Golden Triangle, hill stations and Rajasthan. See vehicles and rates.",
  metaDescriptionShort: "Car and driver in India for Isle of Man travellers",
  primaryKeyword: "India car with driver Isle of Man",
  secondaryKeywords: ["Isle of Man to India", "private driver India", "Delhi airport transfer", "Himalaya road trip with driver", "Golden Triangle from Douglas"],
  intro:
    "Setting out from Douglas, Ramsey or Peel? Your Indian driver can be booked before you pack. Check fares above or [send a WhatsApp message](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Road lovers, meet a very different road",
      blocks: [
        p("The Island takes roads seriously. In India the pleasure is of another kind: not speed but spectacle. Painted lorries, roadside tea, camel carts and temple processions share the way, and the best seat is the one without a steering wheel."),
        p("**Go India Cab** is a Delhi taxi operator. We provide **cars with drivers** for airport runs, city days and tours of several weeks. You describe the journey, we price it in writing, and you decide. Flights, rooms and guides stay in your hands."),
        p("We will say this plainly to keen motorists and bikers: we do not rent self drive cars or motorcycles. If a riding holiday is your aim, look for a specialist; if you want to see North India comfortably, read on."),
      ],
    },
    {
      kind: "why",
      heading: "Why booking ahead pays off",
      blocks: [
        ul(
          "**Met on arrival** instead of queueing after a night in the air.",
          "**One vehicle and one driver** for your circuit.",
          "**Written fare parts** so you can budget in pounds.",
          "**Your own timetable**, with halts when you want them.",
          "**No obligation to shop** anywhere.",
          "**A phone number that answers** if plans change."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "From Ronaldsway to Delhi",
      blocks: [
        p("From **Ronaldsway** you will connect through England, usually London or Manchester, sometimes with a second change in the Gulf or Europe. Island fog can upset the first hop, so leave a generous margin, or travel the evening before and stay near the long haul airport."),
        p("The Sea-Cat or ferry to Liverpool or Heysham followed by rail is another way to reach the departure airport. Whichever you choose, send us the flight that actually lands in Delhi."),
        p("Delhi's **Indira Gandhi International Airport** is where we meet you. After immigration and bags, message the driver and join them at the arrivals pickup point. India is **5 hours 30 minutes ahead** in the Manx winter and 4 hours 30 minutes in summer."),
        h3("Visas"),
        p("Check entry requirements against your own passport on the official Indian e-Visa portal. Apply only through official channels and do it in good time."),
      ],
    },
    {
      kind: "city",
      heading: "The Golden Triangle, stop by stop",
      blocks: [
        h3("Delhi"),
        p("Allow one full day at least: the Qutub Minar, Humayun's Tomb, India Gate and the old city around the Red Fort and Jama Masjid. Traffic is dense, so an hourly car package is practical; see [cab service in Delhi](/cab-service-in-delhi)."),
        h3("Delhi to Agra"),
        p("Some 230 km on the Yamuna Expressway, about four hours. The Taj Mahal shuts on Fridays. Sunrise entry is worth the early alarm, and Agra Fort deserves two hours."),
        h3("Agra to Jaipur"),
        p("Around 240 km, with the old Mughal city of Fatehpur Sikri on the route. In Jaipur see Amber Fort, the City Palace and the Hawa Mahal."),
        h3("Jaipur back to Delhi"),
        p("About 280 km and five to six hours. Start early if you fly home the same night."),
      ],
    },
    {
      kind: "outstation",
      heading: "Great drives from Delhi for people who love scenery",
      blocks: [
        table(
          ["Drive", "Distance from Delhi", "What it gives"],
          [
            ["Rishikesh", "about 240 km", "River, bridges, foothills"],
            ["Nainital", "about 300 km", "Lake ringed by wooded hills"],
            ["Shimla", "about 350 km", "Colonial hill capital"],
            ["Udaipur", "about 660 km", "Lakes and palaces, best in two days"],
            ["Manali", "about 540 km", "High valley and snow peaks"],
          ],
          "Approximate road distances; mountain legs take far longer than the figures suggest."
        ),
        h3("Gentle hills"),
        p("[Nainital](/delhi-to-nainital-cab-service) and [Rishikesh](/delhi-to-rishikesh-cab) are manageable first tastes of the mountains."),
        h3("Higher ground"),
        p("[Shimla](/delhi-to-shimla-cab) and [Manali](/delhi-to-manali-cab) reward patience. Bends are continuous and landslips are possible in the rains."),
        h3("Palace country"),
        p("[Udaipur](/delhi-to-udaipur-cab-service) pairs naturally with Jodhpur over a week in Rajasthan."),
      ],
    },
    {
      kind: "other",
      heading: "Heritage, railways and old engineering",
      blocks: [
        p("Those who enjoy the Island's vintage railways may like India's hill lines. The narrow gauge route between Kalka and Shimla is a favourite: your driver can drop you at one end and collect you at the other. Rail tickets sell out and are booked separately."),
        p("In Delhi the National Rail Museum makes a pleasant half day, and Jaipur's Jantar Mantar shows astronomy built in masonry on a grand scale."),
      ],
    },
    {
      kind: "other",
      heading: "Cars we offer",
      blocks: [
        h3("Sedan"),
        p("Comfortable for two with two cases."),
        h3("Ertiga"),
        p("Higher seating and useful boot flexibility."),
        h3("Innova Crysta"),
        p("The long distance favourite; see the [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi)."),
        h3("Tempo Traveller"),
        p("For clubs, choirs or a large family; see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "City packages and prices",
      blocks: [p("Prices are quoted in rupees; your bank converts to sterling."), localRates(EN_RATES)],
    },
    {
      kind: "other",
      heading: "Touring prices per kilometre",
      blocks: [
        outstationRates(EN_RATES),
        p("Tours usually have a daily kilometre minimum, and an empty return to Delhi may be charged. Your quote should set these out. We ask 15% in advance."),
      ],
    },
    {
      kind: "other",
      heading: "Fitting India around the Manx calendar",
      blocks: [
        ul(
          "**TT fortnight:** if the Island is too busy for you, note it is very hot in India's plains; head for the hills.",
          "**October half term:** good weather and festivals.",
          "**Christmas:** popular, foggy at dawn, book early.",
          "**February half term:** among the best weeks of the year.",
          "**Summer holidays:** monsoon; keep plans flexible."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Comfort on long days",
      blocks: [
        p("Plan no more than six hours of driving on most days. Stop every two or three hours to stretch. Keep water, sunscreen and a light layer inside the cabin, since air conditioning can feel cool after the heat."),
        p("Wear a seat belt in the back as well as the front. If overtaking makes you uneasy, ask the driver to take it easier; it is your holiday."),
      ],
    },
    {
      kind: "other",
      heading: "Health and insurance",
      blocks: [
        p("Seek travel health advice well before departure, as some vaccinations take weeks. Confirm that your insurance covers India, hill travel and any existing condition. Stick to sealed water and freshly cooked meals."),
        p("Pack medicines in your hand luggage with a list of their generic names."),
      ],
    },
    {
      kind: "other",
      heading: "Cash, cards and courtesies",
      blocks: [
        p("Manx banknotes and coins cannot usually be exchanged abroad, so take sterling notes issued by a recognised UK bank or simply withdraw rupees on arrival. Carry small notes for porters and shoe stands. A tip for good driving is customary but your choice."),
        p("Dress modestly at places of worship, remove shoes where asked and ask permission for portraits."),
      ],
    },
    {
      kind: "other",
      heading: "Small groups and club tours",
      blocks: [
        p("Walking groups, photography circles and congregations sometimes travel together. Name one organiser, send a passenger list with luggage count and agree the daily timetable. Larger groups may need two vehicles, which can be priced side by side."),
        p("Ask about deposit and cancellation terms for the group as a whole, so that one person dropping out does not cause confusion."),
      ],
    },
    {
      kind: "other",
      heading: "Wildlife and quiet places",
      blocks: [
        p("After days of forts, a forest is welcome. [Jim Corbett](/delhi-to-jim-corbett-cab-service) in the Himalayan foothills and Ranthambore in Rajasthan run jeep safaris through separate permits that can sell out. Sightings are never guaranteed. Parks may close zones during the monsoon."),
        p("For pure rest, smaller hill places such as [Lansdowne](/delhi-to-lansdowne-cab-service) or [Kausani](/delhi-to-kausani-cab-service) offer pine walks and long views with little to do, which is the point."),
      ],
    },
    {
      kind: "other",
      heading: "Visiting the holy cities",
      blocks: [
        p("[Amritsar](/delhi-to-amritsar-cab-service) and its Golden Temple welcome visitors of every background; cover your head and wash your feet before entering. Varanasi is best reached by air or overnight train, followed by a local car. At [Haridwar](/delhi-to-haridwar-cab-service) the evening ceremony on the river draws large crowds, so arrive early and agree where the car will wait."),
        p("Pilgrim towns restrict vehicles in their centres. Expect a walk or a short cycle rickshaw ride from the drop point."),
      ],
    },
    {
      kind: "other",
      heading: "Eating well on the road",
      blocks: [
        p("Highway dhabas serve fresh bread, lentils and tea, and your driver usually knows cleaner ones. Say if you prefer a sit down restaurant with washrooms. Mild dishes are always available if you ask. Keep hand sanitiser and tissues in the door pocket."),
        p("Vegetarian food is excellent and widespread. In some holy towns meat and alcohol are not sold at all."),
      ],
    },
    {
      kind: "other",
      heading: "Handling changes",
      blocks: [
        p("If an island flight is cancelled, contact us at once with the new Delhi arrival. Hotels and safaris need their own messages. Where a road closes, the driver and office will propose another way; any effect on price is agreed in writing first."),
        p("If something about the service disappoints, raise it during the trip so that it can be put right."),
      ],
    },
    {
      kind: "other",
      heading: "What to pack",
      blocks: [
        p("The plains are warm by day for most of the year, so pack breathable clothes that cover well. For winter mornings add a jumper and a warm jacket; for the hills add proper layers and a waterproof. Island walkers will be glad of broken in shoes, preferably ones that slip off easily at temple doors."),
        p("Soft holdalls sit better in a boot than rigid trunks. Keep passports, chargers, medicines and valuables in a small day bag that leaves the car with you. A spare phone battery and printed hotel addresses cover you when signal or power fails."),
      ],
    },
    {
      kind: "other",
      heading: "Five steps to a confirmed booking",
      blocks: [
        ol(
          "Share your dates, stops and number of travellers.",
          "Add the arrival and departure flights.",
          "Choose the car.",
          "Review the written quote and terms.",
          "Pay the advance and receive driver details."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Life on an Indian highway",
      blocks: [
        p("Indian highways reward a watchful passenger. Lorries carry hand painted slogans asking you to sound your horn, herds cross without warning and fruit sellers set up at speed breakers. Toll plazas punctuate the long roads, and roadside temples appear where you least expect them."),
        p("Ask your driver about what you see. Many enjoy explaining crops, villages and customs when the road allows. Save long conversations for quiet stretches, as concentration matters more than commentary."),
      ],
    },
    {
      kind: "other",
      heading: "Two nights that are better than one",
      blocks: [
        p("Visitors often regret moving every day. Two nights in Jaipur let you see Amber Fort early and the bazaars late. Two in Udaipur give a lake morning with nothing planned. Two in Jodhpur allow the old blue lanes below Mehrangarh to be explored on foot."),
        p("If your total leave is short, drop a city rather than shave every stay. A slower route costs less in fuel and kilometres and leaves better memories."),
      ],
    },
    {
      kind: "other",
      heading: "Fatehpur Sikri, step wells and lesser stops",
      blocks: [
        p("On the Agra to Jaipur road, **Fatehpur Sikri** preserves the courts of a short lived Mughal capital. Nearer Jaipur, the **Chand Baori** step well at Abhaneri drops in a geometry of stairs that photographers love. Both are sensible breaks if you leave early."),
        p("Smaller sites have few facilities, so carry water and small notes. Unofficial guides may approach; agree a fee first or decline politely."),
      ],
    },
    {
      kind: "other",
      heading: "Walking tours and markets",
      blocks: [
        p("The car gets you to the edge of the old quarters; your feet do the rest. Guided heritage walks run in Old Delhi and Jaipur, and are booked directly with the walk organiser. Arrange a clear pickup point and time, because narrow lanes are confusing on a first visit."),
        p("In crowds, keep your phone and wallet in front pockets. Carry the hotel card so that any auto driver can read the address if you decide to make your own way back."),
      ],
    },
    {
      kind: "other",
      heading: "Weekends from Delhi for returning visitors",
      blocks: [
        p("If you have seen the Triangle before, try something else. [Neemrana](/golden-triangle-with-neemrana-cab) has a restored hill fort a few hours away. Mathura and [Vrindavan](/delhi-to-mathura-cab-service) are busy with devotion and colour. [Alwar](/taxi/rajasthan-taxi-service-from-delhi) offers palaces and access to the Sariska reserve."),
        p("Each can be done with one night away. Temple towns have dress and footwear customs, and monkeys there are bold, so hold on to spectacles and snacks."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling later in life",
      blocks: [
        p("Many Islanders choose India after retiring. Ask for a ground floor or lift access room, keep stages under five hours and plan a rest day every third or fourth day. An Innova is easier for stretching out, though its step is higher than a sedan's."),
        p("Bring a list of medicines, your doctor's contact and insurance details. Some forts offer electric carts or wheelchairs; ask at the gate. Do not feel obliged to climb everything."),
      ],
    },
    {
      kind: "other",
      heading: "Sending news home",
      blocks: [
        p("Hotel wifi is usually enough for messages and calls. Evening in India is early afternoon on the Island, a convenient time to ring. A local SIM or eSIM helps with maps and reaching the driver."),
        p("Leave a copy of your itinerary with someone at home, including the driver's name and number once you receive them. It costs nothing and reassures everyone."),
      ],
    },
    {
      kind: "other",
      heading: "Money matters on the road",
      blocks: [
        p("Agree at the outset what your payment covers. Monument tickets, camera fees, guides, safari permits, meals and rooms are separate from the car. Keep receipts for tolls and parking when they are billed at actuals."),
        p("Check the running total halfway through a long tour rather than at the end. Any extra day or detour should be priced before it happens, and written in a message you can refer to."),
      ],
    },
    {
      kind: "other",
      heading: "The journey home",
      blocks: [
        p("For a night departure, keep the final drive short and reach Delhi by afternoon. Fog in winter can slow the plains and delay flights, so add margin both on the road and between connections in England."),
        p("Repack at the hotel, check weight limits for every airline on your ticket and keep medicines and chargers in the cabin. Before the driver leaves, look through door pockets and under seats."),
      ],
    },
    {
      kind: "other",
      heading: "A sample twelve day plan from the Island",
      blocks: [
        p("Days one and two in Delhi, day three to Agra, day four through Fatehpur Sikri to Jaipur, days five and six there, day seven north again, days eight to ten in Rishikesh, and days eleven and twelve back in the capital before flying. It mixes monuments with river and hills."),
        p("Swap the river for Udaipur if palaces interest you more, using an internal flight for the return. Treat the outline as a starting point; we price whatever you settle on."),
      ],
    },
    {
      kind: "other",
      heading: "Old Delhi by cycle rickshaw",
      blocks: [
        p("Cars cannot thread the tightest lanes of Chandni Chowk. The driver drops you at an agreed gate and you continue on foot or by cycle rickshaw, seeing spice stalls, wedding goods and sweet shops at close quarters. Agree the rickshaw fare and the duration before climbing in."),
        p("Morning on a weekday is calmer than a weekend afternoon. Note the meeting point in your phone and on paper, as one gateway looks much like another."),
      ],
    },
    {
      kind: "other",
      heading: "Weather shocks for Islanders",
      blocks: [
        p("The Island's mild damp climate is little preparation for a Rajasthan April, when midday heat can be overpowering. Start early, rest after lunch and resume near sunset. In winter the reverse applies, and unheated rooms in the hills can feel very cold at night."),
        p("Sun cream, a wide hat and regular sips of water matter more than you may expect. Dizziness or headache is a signal to get into the shade."),
      ],
    },
    {
      kind: "other",
      heading: "Insurance and documents",
      blocks: [
        p("Confirm that your travel policy treats the Isle of Man as your residence and covers India for the whole stay. Some policies written for the UK need checking on this point. Keep the emergency number with your passport."),
        p("Carry photocopies and a phone scan of passport, visa and tickets. Hotels in India ask to see identity documents at check in, so keep them accessible rather than buried in a suitcase."),
      ],
    },
    {
      kind: "other",
      heading: "Plugs, chargers and photos",
      blocks: [
        p("Indian sockets take round pins, so bring an adapter; British three pin plugs will not fit many of them. Voltage is similar to home. Power cuts happen in smaller towns, and a charged power bank is handy."),
        p("Back up photographs each evening if you can. A lost phone is far easier to bear when the pictures are already stored elsewhere."),
      ],
    },
    {
      kind: "other",
      heading: "Choosing where to sleep",
      blocks: [
        p("Heritage hotels offer character, budget hotels offer value and both vary widely. Read recent reviews, ask about hot water and check whether a car can reach the entrance. On hill stations, parking may be some distance from the rooms, with porters available for a fee."),
        p("Send us the names once booked so that drop points and departure times can be planned around them."),
      ],
    },
    {
      kind: "other",
      heading: "Couples, friends and solo riders",
      blocks: [
        p("A couple can manage happily in a sedan and spend the saving on a better room in Udaipur. Three friends with full size cases should move up to an Ertiga or Innova, or luggage will end up on laps. Agree how you will split the fare before leaving home."),
        p("Solo travellers should share the driver's details and the number plate with someone on the Island, sit in the back and aim to reach new towns by daylight. Stop in a busy place and ring the office if anything feels amiss."),
        p("Nobody is obliged to chat, shop or explain their plans in detail to people met on the way. A polite refusal is perfectly normal. For evenings out, book the hours in advance and confirm where the car will be waiting."),
      ],
    },
    {
      kind: "other",
      heading: "Coming back for more",
      blocks: [
        p("Many first time visitors leave with a list of places they missed. A second journey might take in the painted havelis of Shekhawati, the camel country near Bikaner or the quiet lakes around Nainital. These routes are slower and less busy than the classic circuit."),
        p("Tell us what you saw before and how you liked the pace. If six hour days felt long, we will suggest shorter stages; if you want more variety, we can add a flight to the far end of the route and drive back."),
        p("Either way you receive a written quote listing the car, the distance and the extras, so the decision can be made at home in your own time. There is no charge for asking."),
      ],
    },
    {
      kind: "book",
      heading: "Plan your India drive from the Isle of Man",
      blocks: [p("Send us your outline and we will return a clear written quote.")],
    },
  ],
  faqs: [
    { question: "Is drinking water provided in the car?", answer: "Ask the driver when booking, or buy sealed bottles before setting off and top up before long rural stages, especially in hot weather." },
    { question: "Can I book only an airport pickup?", answer: "Yes. A single transfer from Delhi airport to your hotel is possible without booking a tour. Send the flight number and address." },
    { question: "Will I receive the driver's details in advance?", answer: "Yes, the name, phone number and registration are sent before pickup so you can save them offline." },
    { question: "Is smoking allowed in the car?", answer: "Please do not smoke inside. The driver will happily stop at a suitable place for a break." },
    { question: "How do I pay the advance?", answer: "The method is stated on your written quote. Pay only to the details shown there and keep the confirmation." },
    { question: "Is it good value for one person?", answer: "It costs more per head than trains or app taxis, but buys flexibility and a dependable contact." },
    { question: "Who pays for the driver's room?", answer: "The driver allowance covers it, so you book nothing extra for the driver." },
    { question: "Can Isle of Man residents book a car in India in advance?", answer: "Yes, by form, WhatsApp or phone, with a written quote before payment." },
    { question: "How much does a driver cost in India?", answer: "The fare covers car and driver: from ₹11 per km outstation for a sedan, plus driver allowance, tolls and taxes." },
    { question: "Can I hire a motorbike or drive myself?", answer: "Not through us. We provide cars with drivers only." },
    { question: "What is the time difference?", answer: "5 hours 30 minutes in winter and 4 hours 30 minutes in summer." },
    { question: "Can I pay with Manx pounds?", answer: "No. Pay by card or in rupees; Manx notes are generally not exchangeable in India." },
    { question: "Which car is best for two people touring?", answer: "A sedan is enough; an Innova Crysta adds comfort on long stages." },
    { question: "Is Shimla possible as a day trip?", answer: "No. Allow at least two nights." },
    { question: "Will someone meet me if I land at 3am?", answer: "Yes, provided we have your flight number." },
    { question: "How far ahead should I book for Christmas?", answer: "Six to eight weeks ahead." },
  ],
}
