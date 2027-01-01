import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, hkd, img, type HkPage } from "./shared"

// Checked 1 January 2027. Non-stop HKG to DEL: Cathay Pacific (CX 679, CX 695), Air India (AI 315), IndiGo (6E 1708), about 28 flights a week (route listings, late December 2026). Air India gives 5 h 35 min, Cathay Pacific 6 to 7 hours.
// IndiGo 6E 1708: 09:35 to 13:40 from 25 October 2026 (one timetable site). Other times change by season, so the page shows no exact hours for them.
// City fares (₹600 to ₹1,100) are the guide prices in src/data/blogExtras/bestCab.ts. Agra one way ₹4,284 and the day rates are the published fares.
// Keyword Planner, Hong Kong, a month. 1k to 10k: hong kong to delhi flight, flights from hong kong to delhi, delhi, new delhi, connaught place, india time. 10k to 100k: india time now, hkd to inr (searched mostly for other reasons).
// 100 to 1k: hong kong to delhi, hkg to del, cathay pacific hong kong to delhi, indigo hong kong, hong kong to india flight, delhi airport, indira gandhi international airport, delhi time, hong kong india time difference, gurgaon, gurugram, noida.
// 10 to 100: delhi airport taxi, delhi airport pick up, delhi airport transfer, delhi airport to city, delhi airport terminal 3, delhi airport hotel, indigo hong kong to delhi, india sim card, india esim.
export const airport: HkPage = {
  slug: "delhi-airport-cab-hong-kong-flights",
  navTitle: "Delhi airport cab for Hong Kong flights",
  navNote: "Hong Kong to Delhi flights, Terminal 3 pickup, fares to each area, time difference and first night",
  metaTitle: "Hong Kong to Delhi Flight & Delhi Airport Cab: HK$ Fares",
  metaDescription: "Hong Kong to Delhi flight with Cathay Pacific, Air India or IndiGo? Book a Delhi airport cab: Terminal 3 pickup, fares in HK$, time difference and hotels.",
  h1: "Delhi Airport Cab for Hong Kong Flights",
  h1Tagline: "Terminal 3 pickup with a private driver",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "hong kong to delhi flight",
  ctaHeading: "Book your Delhi airport cab",
  intro: "Your **Hong Kong to Delhi flight** takes about six hours. The next hour decides how the trip starts. A booked **Delhi airport cab** means no queue, no price talk and no wrong hotel. The driver follows your flight, meets you at **Terminal 3**, and takes you to **New Delhi**, Gurugram, Noida or straight to the Taj Mahal.",
  quick: {
    q: "How much is a cab from Delhi airport?",
    a: `A cab from Delhi airport costs about **₹600 to ₹800 (${hkd(600)} to ${hkd(800)}) to Connaught Place**, **₹700 to ₹1,000 to Gurugram** and **₹800 to ₹1,100 to Noida**. A one-way sedan to Agra costs **${fare(4284)}**. Non-stop flights from Hong Kong take about **6 hours**, and Delhi is **2 hours 30 minutes behind** Hong Kong.`,
  },
  hero: img("/guest-photos/airport-night-pickup-toyota-guests-with-garlands.jpg", 1135, 1070, "Night pickup at the airport", "Two guests with marigold garlands and a driver beside a white Toyota cab outside an airport at night"),
  sections: [
    S("Delhi airport cab fares to every area",
      table(
        ["From Terminal 3 to", "Distance", "Fare, one way", "Drive time"],
        [
          ["Aerocity hotels", "About 5 km", "Ask with the hotel name", "10 to 20 minutes"],
          ["Connaught Place, New Delhi", "About 15 km", `₹600 to ₹800 (${hkd(600)} to ${hkd(800)})`, "35 to 70 minutes"],
          ["Gurugram (Gurgaon)", "15 to 20 km", `₹700 to ₹1,000 (${hkd(700)} to ${hkd(1000)})`, "30 to 75 minutes"],
          ["Noida", "About 35 km", `₹800 to ₹1,100 (${hkd(800)} to ${hkd(1100)})`, "1 to 2 hours"],
          ["Agra", "About 235 km", fare(4284), "4 to 4½ hours"],
        ],
        "Guide prices for a sedan. Airport parking, tolls, state tax and GST may be added, and your quote shows them."
      ),
      "The price depends on the address, the hour and the cab. Send the hotel name and we reply with one exact number. You will not have to work it out at midnight.",
      "**Compare it with home:** the ride from Chek Lap Kok to Central is about 35 km. Delhi airport is much closer to its city centre, but the traffic is slower. Trust the minutes in the table, and not the kilometres."
    ),
    S("Hong Kong to Delhi flights: airlines and flight time",
      "Three airlines are listed with **non-stop flights from Hong Kong to Delhi** (HKG to DEL). Together they fly about 28 times a week.",
      table(
        ["Airline", "Flight numbers seen", "Good to know"],
        [
          ["Cathay Pacific", "CX 679, CX 695", "The airline gives 6 to 7 hours"],
          ["Air India", "AI 315", "The airline gives about 5 hours 35 minutes"],
          ["IndiGo", "6E 1708", "Listed this winter as a morning flight, landing about 1:40 pm"],
        ],
        "From airline and route pages, read on 1 January 2027. Times change in late March and late October."
      ),
      h3("How to choose your flight"),
      ol(
        "**Landing before 3 pm** is best for a first visit. You see the city in daylight and sleep on time.",
        "**An evening flight** saves a day of leave. You land late at night, so book the hotel and the cab before you go.",
        "**With parents,** pay more for a non-stop flight. A change in Bangkok or Singapore adds three to six hours.",
        "**With shopping plans,** compare the free baggage on the way home, and not only the ticket price."
      ),
      "On the way back to Hong Kong the wind helps, and the flight is often shorter. Because you lose two and a half hours on the clock, a night flight from Delhi lands in the morning."
    ),
    S("India time now: Hong Kong and Delhi time difference",
      "**Delhi time is 2 hours 30 minutes behind Hong Kong.** India has one time zone, and neither place changes its clocks.",
      table(
        ["Hong Kong", "Delhi", "What it means"],
        [
          ["7:00 am", "4:30 am", "Your boss is awake, your driver is not"],
          ["9:30 am", "7:00 am", "Good time for a Delhi breakfast"],
          ["1:00 pm", "10:30 am", "Best hour for calls in both cities"],
          ["6:00 pm", "3:30 pm", "Hong Kong goes home, Delhi still works"],
          ["11:00 pm", "8:30 pm", "Dinner time in India"],
          ["1:30 am", "11:00 pm", "The day before in Delhi"],
        ]
      ),
      "**Be careful with the date.** If you leave Hong Kong at 9 pm, you still land on the same night in Delhi. Give your hotel and our team the date in India, and say \"night of 5 March\" if you arrive close to midnight.",
      "You will wake up early on the first two days. Use it. At 6 am the parks are cool and the roads are free."
    ),
    {
      ...S("Terminal 3: from the plane to your cab",
        "International flights use **Terminal 3** of **Indira Gandhi International Airport**. It is big, but the way out is one line.",
        ol(
          "**Walk to immigration.** It can take ten minutes. There are moving walkways and toilets on the way.",
          "**Choose the right counter.** With a visa sticker, go to the counters for foreign passports. The e-Visa has its own sign.",
          "**Give your fingerprints** and show the e-Arrival Card.",
          "**Collect your bags.** The screen shows the belt number.",
          "**Customs.** Walk through green if you have nothing to declare.",
          "**Money and SIM counters** are in the hall. Use one and keep walking.",
          "**Message the driver** before you go outside. Most of the airport doors do not let you back in."
        ),
        "From landing to the cab, allow 60 to 90 minutes. In peak hours it can be longer.",
        "The driver waits at the meeting point written in your message. Check three things: his name, the number plate and the last digits of his phone number. Then hand over your bags."
      ),
      photo: img("/guest-photos/go-india-cab-guests-thumbs-up-with-sign-and-luggage.jpg", 946, 946, "Two guests in the airport car park", "Woman and man with suitcases holding a GoIndiaCab sign in an airport car park"),
    },
    S("Landing time and what to do next",
      table(
        ["You land", "You are in the cab", "A good first day"],
        [
          ["Early morning", "About 90 minutes later", "Breakfast, leave bags at the hotel, one easy sight"],
          ["Around 2 pm", "3:30 pm", "Check in, walk at India Gate at sunset, early dinner"],
          ["Around 6 pm", "7:30 pm", "Heavy traffic. Eat near the hotel"],
          ["Around 10 pm", "11:30 pm", "Free roads. Straight to bed"],
          ["After midnight", "About 2 am", "Choose an Aerocity hotel and sleep late"],
        ]
      ),
      "**Our tip for late flights:** do not drive to Agra or Jaipur at night. It looks like you save a hotel, but the road is dark, trucks are many, and your first day is lost to sleep.",
      "For a landing before 11 am, going straight to Agra works well. You rest in the cab, reach the hotel in the afternoon and see the Taj Mahal the next morning."
    ),
    S("Booked cab, app cab, prepaid counter or metro?",
      table(
        ["Way into the city", "Good for", "Think about"],
        [
          ["Booked private cab", "First visit, family, late night, several bags", "Needs your flight number in advance"],
          ["App cab", "One or two people with a working phone", "Long walk to the pickup, price rises at busy times"],
          ["Prepaid counter", "No phone, daytime", "Queue, older cars, keep the slip until the end"],
          ["Airport Express metro", "Light bags, hotel near New Delhi station", "Does not run all night"],
        ]
      ),
      "The Airport Express is quick, about 20 to 25 minutes to New Delhi station. Hong Kong people will feel at home in it. The hard part is the last kilometre with suitcases, as the streets around the station are crowded.",
      "**A man says your hotel is closed?** Or that your driver has left? This is an old trick. Do not follow him. Call the number in our message, and wait inside the hall."
    ),
    S("Gurugram, Noida or New Delhi: where should you stay?",
      table(
        ["Area", "Who should stay here", "From the airport"],
        [
          ["Aerocity", "Late arrivals, one-night stops", "Very close"],
          ["Connaught Place", "First-time visitors, shopping, metro", "Medium"],
          ["South Delhi", "Good food, parks, quiet streets", "Medium"],
          ["Gurugram", "Business with IT and finance firms", "Close"],
          ["Noida", "Factories, media, trade fairs", "Far"],
          ["Old Delhi and Paharganj", "Low budget, strong nerves", "Medium, narrow lanes"],
        ]
      ),
      "**Delhi hotels ask for the original passport** at check-in, with the visa page. Have it ready for each person, children included.",
      "If you have a meeting in Gurugram and sightseeing in Delhi, stay near the meeting first, then move. The cab carries your bags, so changing hotels is no work."
    ),
    S("From Delhi airport straight to Agra, Jaipur or Rishikesh",
      table(
        ["Destination", "Distance", "Drive time", "Best landing time"],
        [
          ["Agra, Taj Mahal", "235 km", "4 to 4½ hours", "Before 2 pm"],
          ["Jaipur", "270 km", "5 to 6 hours", "Before 1 pm"],
          ["Rishikesh", "260 km", "6 to 7 hours", "Before 11 am"],
          ["Mathura and Vrindavan", "170 km", "3 to 4 hours", "Before 3 pm"],
          ["Chandigarh", "260 km", "5 to 6 hours", "Before 1 pm"],
        ],
        "Approximate road distances and normal traffic."
      ),
      `Agra is the most popular choice. The sedan costs ${fare(4284)} one way. If you keep the cab for the tour, the day rate starts at ${fare(3250)} with 250 km. All car sizes and day plans are on our page for the [Taj Mahal tour by cab](` + L.taj + ").",
      "Going west to the forts and the desert? The first stop is Jaipur, and the whole route is on our [Rajasthan trip by private cab](" + L.rajasthan + ") page. Booking details for single transfers are on [Delhi airport to Agra](/delhi-airport-to-agra-taxi) and [Delhi airport to Jaipur](/delhi-airport-to-jaipur-taxi)."
    ),
    {
      ...S("Families, older parents and groups at the airport",
        "Delhi airport is tiring for a grandmother who does not read English. Small steps help a lot:",
        ol(
          "**Ask the airline for a wheelchair** when you book. It is free, and it usually brings the whole family through a shorter line.",
          "**Bring snacks.** The queue at immigration has no shop.",
          "**Dress in layers.** The plane is cold, the car park may be 40°C in May or 8°C in January.",
          "**Count bags twice,** once at the belt and once at the cab.",
          "**Child seat:** bring your own. Cabs in India do not normally have one."
        ),
        "**Six people or more** should book one minibus and not two cabs, so nobody waits alone. The driver needs a few more minutes to reach the pickup lane with a large vehicle. Agree on one leader with a working phone."
      ),
      photo: img("/guest-photos/family-welcomed-with-flowers-at-airport-arrivals.jpg", 1200, 1050, "A family group at the airport", "Eight people of different ages with flowers and bags standing together at an airport"),
    },
    S("Fog, typhoon and delay: what happens to your pickup?",
      "**Winter fog in Delhi:** from mid-December to late January, flights can land hours late, or go to another city. Morning arrivals suffer most. In this season, choose a flight that lands in the afternoon.",
      "**Typhoons in Hong Kong:** from June to October, a signal No. 8 can stop flights for half a day or more. Tell us as soon as the airline changes your flight. A new flight number is all we need.",
      table(
        ["Situation", "What you do", "What we do"],
        [
          ["Flight is two hours late", "Nothing", "Watch the flight and move the driver"],
          ["Flight is on the next day", "Send the new number", "Plan the pickup again"],
          ["Plane lands in Jaipur or Lucknow", "Stay with the airline, message us", "Wait for news from you"],
          ["Bag is missing", "File a report at the desk, message us", "Driver waits, extra waiting may cost"],
          ["You miss the flight", "Call before the pickup time", "Apply the terms of your booking"],
        ]
      ),
      "Keep one free day at the end of a winter trip. An important meeting in Hong Kong should not be on the morning you land."
    ),
    S("HKD to INR: money for your first day",
      "**HK$1 was about ₹11.93 on 1 January 2027.** You do not need much cash on day one.",
      table(
        ["First-day cost", "Rupees", "Hong Kong dollars"],
        [
          ["Bottle of water", "₹20", hkd(20)],
          ["Coffee at a city café", "₹250", hkd(250)],
          ["Simple lunch", "₹300 to ₹500", `${hkd(300)} to ${hkd(500)}`],
          ["Dinner in a good restaurant", "₹1,200", hkd(1200)],
          ["Tip for the hotel porter", "₹50 to ₹100", `${hkd(50)} to ${hkd(100)}`],
        ],
        "Rough prices for planning."
      ),
      "Take out ₹5,000 from a bank machine in the arrivals hall, and ask for small notes at the hotel. Exchange counters in Hong Kong may sell rupees at a weak rate, and there are limits on carrying rupees into India. A Visa or Mastercard works in hotels and larger shops. Indian phone payments called UPI are everywhere, but they are not made for short visitors."
    ),
    S("India SIM card or eSIM after landing",
      "You need data in the first ten minutes, to find the driver. Do not leave it to chance.",
      ol(
        "**Roaming from your Hong Kong provider** works as soon as you land. Buy a day pass before the trip.",
        "**An India eSIM** bought online is cheaper for a week. Install it at home on Wi-Fi.",
        "**A local SIM card** needs your passport, visa and a photo. It may take some hours to start working.",
        "**Airport Wi-Fi** sends a code by text message, so keep your Hong Kong SIM active."
      ),
      "WhatsApp is the normal way to talk to drivers and hotels in India. WeChat and Signal are not common. Save our number before you fly, and save a picture of the hotel's address.",
      "Hong Kong plugs do not fit Indian sockets. Carry one adapter with round pins in your hand luggage, so the phone never dies."
    ),
    S("Delhi airport for business travellers from Hong Kong",
      "Landing at 2 pm with a meeting at 5 pm in Gurugram is possible. Landing at 2 pm for 4 pm in Noida is not. Use this table to plan the first day:",
      table(
        ["First meeting in", "Earliest safe time after landing"],
        [
          ["Aerocity", "2 hours"],
          ["Gurugram, Cyber City", "2½ to 3 hours"],
          ["Connaught Place", "3 hours"],
          ["Okhla and South Delhi", "3 hours"],
          ["Noida and Greater Noida", "4 hours"],
        ]
      ),
      `Book the cab for the whole day, and not only for the airport. Eight hours with 80 km cost ${fare(2000)} for a sedan and ${fare(3500)} for an Innova Crysta. You can leave a laptop case in the cab while you eat, as long as the driver stays with it.`,
      "**Remember the visa.** Meetings need a business visa. The letters that your company and your partner must write are listed on our [India visa for Hong Kong](" + L.visa + ") page."
    ),
    S("Changing to a flight inside India",
      "Going on to Varanasi, Udaipur, Kashmir or Goa? You collect your bags in Delhi and check in again, unless the airline says otherwise.",
      ol(
        "Look at the terminal on your second ticket. Domestic flights use **Terminal 1, 2 or 3**.",
        "Terminals 2 and 3 are next to each other. **Terminal 1 is several kilometres away**, and you need a shuttle or a cab.",
        "Leave at least four hours between flights on separate tickets.",
        "In fog season, sleep one night in Delhi and fly the next noon."
      ),
      "A cab is useful here too. With six free hours, you can put the bags in the boot, see Qutub Minar and have lunch, then return for the evening flight. Tell us the time of the second flight, and we plan backwards from it."
    ),
    S("Flying home: Delhi airport to Hong Kong",
      table(
        ["Your flight leaves", "Leave Connaught Place", "Leave Agra"],
        [
          ["10:00 am", "5:45 am", "Sleep in Delhi the night before"],
          ["3:00 pm", "10:45 am", "7:00 am"],
          ["8:00 pm", "3:15 pm", "11:30 am"],
          ["11:30 pm", "6:30 pm", "3:00 pm"],
        ],
        "Based on arriving at the airport about three hours before departure."
      ),
      "Guards at the door check your **ticket and passport**, so keep both in your hand. Power banks go in the cabin bag. Spices and tea are fine in checked luggage when sealed. Meat products are not welcome in Hong Kong without papers.",
      "Use your last rupees for the driver's tip or a coffee, because few places in Hong Kong buy back small amounts."
    ),
    S("Which cab fits your luggage?",
      fleetTable("hk", [2, 3], "Day rates for trips outside Delhi, with 250 km and the driver allowance. A single airport transfer has its own fare. Tolls, parking, state tax and GST are extra."),
      table(
        ["Cab", "Large suitcases", "Notes"],
        [
          ["Sedan", "2", "Some sedans have a gas tank in the boot, so ask"],
          ["Ertiga", "2 to 3", "Only with the last row folded"],
          ["Innova Crysta", "3 to 4", "Best for four adults"],
          ["Tempo Traveller", "One per person, if you book one size up", "Bags go at the back"],
        ]
      ),
      "Golf bag, drone case, baby pram or a box of samples? Send a photo on WhatsApp. It takes ten seconds and avoids a problem at the kerb."
    ),
    S("Safe arrival at night: simple rules",
      ol(
        "Share your live location with a friend in Hong Kong when the cab starts.",
        "Sit in the back, and keep your phone and passport with you.",
        "Keep the hotel's phone number ready. A night guard may have to open the gate.",
        "Do not accept a \"better hotel\" from anyone on the way.",
        "Pay only what is written in your confirmation.",
        "Emergency number in India: **112**."
      ),
      "Women who land alone after 10 pm often choose Aerocity for the first night, and move to the city after breakfast. It costs a little more, and it takes away the worry.",
      "Your first view of Delhi may be dust, horns and a cow on the road. Give it one night. In the morning, the same city has tea, gardens and birds."
    ),
    S("Three arrivals from Hong Kong, and what we would do",
      h3("Couple, landing at 1:40 pm on a Saturday"),
      "Sedan to Connaught Place, short rest, India Gate at dusk. On Sunday at 5 am, the same cab goes to the Taj Mahal and comes back. Monday morning is free for shopping.",
      h3("Family of five with grandparents, landing at 9 pm"),
      "Innova Crysta to an Aerocity hotel, wheelchair booked through the airline. Start at 9:30 am the next day for Agra, with one tea stop. No early alarm and no night driving.",
      h3("Buyer with sample cases, landing in the early morning"),
      "Crysta to Gurugram, two hours of sleep and a shower. Cab for ten hours to three offices. Dinner at the hotel, then a factory visit in Panipat the next day at the outstation rate."
    ),
    S("Delhi traffic by the hour: when is the cab fast?",
      "Hong Kong measures a trip in MTR stops. In Delhi the clock decides. The same road to **Connaught Place** can take half an hour or more than one hour.",
      table(
        ["Time in Delhi", "Traffic", "Airport to Connaught Place"],
        [
          ["5 am to 7:30 am", "Light", "About 35 minutes"],
          ["8:30 am to 11 am", "Heavy, office hours", "60 to 70 minutes"],
          ["12 noon to 4 pm", "Medium", "45 to 55 minutes"],
          ["5 pm to 9 pm", "Heaviest", "60 to 80 minutes"],
          ["10 pm to 4 am", "Light, but trucks on the ring road", "35 to 40 minutes"],
        ],
        "Normal days. Rain, big sports events and state visits make it slower."
      ),
      "Around **26 January**, Republic Day, some central roads close for the parade and its practice runs. On the evening of **Diwali, 29 October 2027**, smoke and late traffic slow everything down. On Holi, 22 March, most people stay at home until the afternoon, so an early cab is wise."
    ),
    S("Long stop in Delhi: what can you see by cab?",
      "Some flights from Hong Kong to Europe, Nepal or other Indian cities leave you with many hours in Delhi. You need a visa to leave the airport. A transit visa is not meant for sightseeing, so check yours before you plan this.",
      table(
        ["Free hours in total", "Possible plan", "Honest view"],
        [
          ["Under 6", "Stay in the terminal", "Immigration eats the time"],
          ["7 to 8", "Qutub Minar and lunch in South Delhi", "Good, close to the airport"],
          ["9 to 10", "India Gate, Humayun's Tomb, Khan Market", "Good on a Sunday"],
          ["12 or more", "Old Delhi, Red Fort, food walk, garden", "A full day, nicely paced"],
          ["16 or more", "Taj Mahal and back", "Possible, but hard after a night flight"],
        ]
      ),
      `The cab for eight hours and 80 km costs ${fare(2000)} in a sedan. Your bags stay in the boot with the driver. Monuments have different closing days: the **Red Fort is closed on Monday** and the **Taj Mahal on Friday**.`,
      "We plan the last stop so that you are back at the terminal three hours before the next flight."
    ),
    S("Your first morning in New Delhi with the same driver",
      "The day after arrival is the best day to go slowly. Your body is still on Hong Kong time, so you will be awake before the city. This plan uses that:",
      ol(
        "**7:00 am: Lodhi Garden.** Old tombs, joggers, green parrots and cool air.",
        "**8:30 am: breakfast.** South Indian dosa or a hotel buffet, whatever your stomach prefers.",
        "**9:30 am: Humayun's Tomb.** It was built before the Taj Mahal and helps you to understand it.",
        "**11:30 am: India Gate and the government avenue.** Fifteen minutes for photos.",
        "**12:30 pm: lunch** in Khan Market or Connaught Place.",
        "**2:30 pm: Gurudwara Bangla Sahib.** A Sikh temple with a pool and a free kitchen. Cover your head.",
        "**4:00 pm: back to the hotel,** before the evening traffic."
      ),
      "By then you know the driver, he knows your pace, and the long road to Agra on the next day feels easy. A half-day version works for children and for grandparents.",
      "**Tea break tip:** Indian chai is closer to Hong Kong milk tea than you expect. It is sweeter and has ginger. Order it \"less sugar\" and drink it hot."
    ),
    S("Hong Kong holidays 2027: when airport cabs are busy",
      "On long weekends half of the plane seems to be from the same office. Flights, hotels and large cabs sell out first. These are the dates to watch:",
      table(
        ["Holiday in Hong Kong", "Dates in 2027", "What you find in Delhi"],
        [
          ["Lunar New Year", "6, 8 and 9 February", "Cool, clear, high season"],
          ["Easter", "26 to 29 March", "Warm and dry, just after Holi"],
          ["Buddha's Birthday", "13 May", "Very hot, 40°C and more"],
          ["HKSAR Day and summer", "1 July to August", "Rain, humid, low hotel prices"],
          ["National Day", "1 October", "Rain is over, green and pleasant"],
          ["Chung Yeung", "8 October", "Very good travel weather"],
          ["Christmas", "25 and 27 December", "Cold mornings, risk of fog"],
        ]
      ),
      "For a sedan, one week of notice is normally fine. For a **Tempo Traveller at Lunar New Year or in October**, write to us a month or two before. Two families who share one van save money and have more fun than in two cabs."
    ),
    S("Hong Kong to Mumbai or Delhi: which city should you fly to?",
      "Some travellers compare **Hong Kong to Mumbai** and Hong Kong to Delhi flights, and choose the cheaper one. Look at the map before you do. Mumbai is about 1,400 km from Delhi by road.",
      table(
        ["You want to see", "Better airport"],
        [
          ["Taj Mahal, Jaipur, Rajasthan", "Delhi"],
          ["Himalaya, Rishikesh, Amritsar, Dharamsala", "Delhi"],
          ["Varanasi and the Buddhist places", "Delhi, then a domestic flight"],
          ["Goa, film studios, Ajanta caves", "Mumbai"],
          ["Kerala", "Mumbai or a southern airport, then onward"],
        ]
      ),
      "Our cabs and drivers are based in Delhi and the north. A good mix is to fly into Delhi, drive through Agra and Rajasthan, and take a domestic flight from Udaipur to Mumbai for the way home. You see more and never use the same road twice."
    ),
    S("Small phrases and messages that help on arrival",
      "Most drivers understand simple English. Short messages work better than long ones. You can copy these:",
      table(
        ["Moment", "Message to send"],
        [
          ["After landing", "Landed. Now going to immigration."],
          ["At the belt", "Waiting for bags. 20 minutes."],
          ["Ready", "I am inside, near the exit. Where are you?"],
          ["Cannot find him", "Please send your photo and live location."],
          ["In the cab", "AC lower, please. One toilet stop, please."],
        ]
      ),
      "**Bhaiya** means brother, and it is a polite way to call a driver. **Dhanyavaad** or simply \"thank you\" makes people smile. The Indian head shake from side to side normally means yes or okay, and not no.",
      "Cantonese is not spoken by drivers in Delhi. A translation app with the Hindi pack saved on your phone is enough for everything else."
    ),
    S("Seasons in Delhi: what to wear when you leave Terminal 3",
      "You step out of a cool plane into very different air, depending on the month. Pack one layer in your hand luggage.",
      table(
        ["Month", "Delhi by day", "At night", "For the cab ride"],
        [
          ["December and January", "18 to 21°C", "7 to 9°C", "Jacket, fog in the morning"],
          ["February and March", "24 to 30°C", "11 to 16°C", "Light jumper"],
          ["April to June", "37 to 41°C", "22 to 29°C", "Water, sunglasses, strong AC"],
          ["July to September", "34 to 36°C", "25 to 28°C", "Umbrella, wet roads"],
          ["October and November", "28 to 33°C", "13 to 20°C", "T-shirt, mask if the air is poor"],
        ],
        "Typical values."
      ),
      "**Air quality** is poor on many days from late October to January. If you have asthma, carry your medicine in the cabin bag, bring good masks, and leave the city for Agra or Jaipur early in your trip."
    ),
    S("Airport cab booking: what to send us",
      ol(
        "Flight number and the date in India.",
        "Names, number of people and number of bags.",
        "Hotel name or full address, with phone number.",
        "A WhatsApp number that works on arrival.",
        "Your plan for the next day, if you want to keep the cab."
      ),
      "Send it on [WhatsApp](" + WA + ") at least two days before the flight. We reply with the fare and, after the 15% advance, with the driver's details.",
      "For rates, group minibuses and holiday dates, see the main page: [cab in India from Hong Kong](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("How long is the flight from Hong Kong to Delhi?", "About six hours without a stop. Air India gives 5 hours 35 minutes, and Cathay Pacific gives 6 to 7 hours."),
    Q("Which airlines fly direct from Hong Kong to Delhi?", "Cathay Pacific, Air India and IndiGo are listed with non-stop flights. Check the airline's website, as schedules change twice a year."),
    Q("What is the time difference between Hong Kong and India?", "India is 2 hours 30 minutes behind Hong Kong all year."),
    Q("Which terminal do Hong Kong flights use in Delhi?", "International flights use Terminal 3 of Indira Gandhi International Airport. Your ticket shows the terminal."),
    Q("How much is a cab from Delhi airport to Connaught Place?", `About ₹600 to ₹800, or ${hkd(600)} to ${hkd(800)}, for a sedan. We confirm the exact fare for your address.`),
    Q("How much is a cab from Delhi airport to Gurugram?", `About ₹700 to ₹1,000, or ${hkd(700)} to ${hkd(1000)}. The drive takes 30 to 75 minutes.`),
    Q("Can I book a cab from Delhi airport to the Taj Mahal?", `Yes. A sedan costs ${fare(4284)} one way, and the drive takes 4 to 4½ hours.`),
    Q("What happens if my flight is late?", "We follow the flight number and move the pickup. If you change to another flight, send us the new number."),
    Q("Where will the driver meet me?", "At the meeting point written in your WhatsApp message. You also get his name, phone number and number plate."),
    Q("Is it safe to take a cab from Delhi airport at night?", "A booked cab with a known driver and number plate is a sensible choice. Share your location, sit in the back and go straight to the hotel."),
    Q("How long does it take to leave Delhi airport?", "Plan 60 to 90 minutes from landing to the cab. Immigration can be slow when several flights land together."),
    Q("Can I use Octopus or AlipayHK in a Delhi cab?", "No. Use your bank card for the advance and rupees or the payment method in your confirmation for the rest."),
    Q("Is there a metro from Delhi airport?", "Yes. The Airport Express reaches New Delhi station in about 20 to 25 minutes, but it does not run all night."),
    Q("Should I change HKD to INR before I fly?", "A small amount is enough. Bank machines at Delhi airport give rupees, and hotels accept cards."),
    Q("Can one cab take five people with luggage?", "An Innova Crysta can take five people with medium bags. With five large suitcases, choose a 9-seat minibus."),
    Q("How early should I be at Delhi airport for my flight to Hong Kong?", "About three hours before departure. Add more time in fog season and on Friday evenings."),
  ],
}
