import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type IePage } from "./shared"

// Checked 31 December 2026. One-way fares are the published ones also used on the UAE airport guide. City transfers are quoted per address (no public price).
// Metro time and fare, Wi-Fi and exchange counters: travel guides, not the operator. Noida airport: press reports of late 2026 expect international flights in early 2027. RECHECK.
// Euro figures: €1 = ₹99.35 (src/lib/fx.tsx).
export const airport: IePage = {
  slug: "delhi-airport-taxi-from-ireland",
  navTitle: "Delhi airport taxi from Ireland",
  navNote: "Dublin to Delhi flights, Terminal 3 pickup, cab fares in euro and drives to Agra, Jaipur and Punjab",
  metaTitle: "Delhi Airport Taxi from Ireland 2027: T3 Pickup & Fares",
  metaDescription: "Book a Delhi airport taxi from Ireland: Terminal 3 pickup after your Dublin to Delhi flight, 2027 cab fares in euro, night arrivals, Agra and Punjab.",
  h1: "Delhi Airport Taxi from Ireland",
  h1Tagline: "T3 Pickup and Cab Fares",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "delhi airport taxi",
  ctaHeading: "Tell us your flight, we send the cab",
  intro: "You have changed planes once, slept badly and landed at three in the morning. A **Delhi airport taxi** booked from Ireland means that one thing is already done: a driver knows your name, your flight and your hotel. This page explains the pickup at Terminal 3, the cab fares and the best way onward to Agra, Jaipur or Punjab.",
  quick: {
    q: "How do I book a taxi from Delhi airport before I leave Ireland?",
    a: "Message us your **flight number, landing date in India, address, people and bags**. We reply with a written fare. A **15% advance** confirms the cab, and you receive the driver's name, phone and number plate before you land. A full day with a sedan in Delhi costs **₹2,000 (€20)**, and a one-way sedan to Agra starts at **₹4,284 (€43)**.",
  },
  hero: img("/guest-photos/delhi-airport-innova-guests.jpg", 960, 1200, "Guests with their cases beside the taxi", "Four travellers with suitcases smiling and giving a thumbs up behind a white Go India Cab car on a sunny day"),
  sections: [
    S("Delhi airport taxi fares in 2027",
      "Inside Delhi NCR we quote for your exact address, because a hotel in Aerocity is a few minutes away and a house in Noida can be over an hour. For longer drives, these are our published one-way prices for a sedan:",
      table(
        ["From Delhi to", "Distance", "One-way sedan", "In euro"],
        [
          ["Agra", "about 230 km", "from ₹4,284", "from €43"],
          ["Chandigarh", "about 250 km", "from ₹3,000", "from €30"],
          ["Jaipur", "about 280 km", "₹3,500 to ₹5,000", "€35 to €50"],
          ["Rishikesh", "about 240 km", "₹5,000 to ₹6,500", "€50 to €65"],
          ["Amritsar", "about 454 km", "₹8,896", "€90"],
        ],
        "€1 is about ₹99.35. The sedan fare leaves out tolls, airport parking, state tax and GST, so ask us to add them to your quote."
      ),
      "The price is for the cab, not for each person. Three friends sharing a sedan to Agra pay about €15 each. Ask for the total in writing, with the airport parking shown on its own line."
    ),
    S("Dublin to Delhi flights: which landing time suits you?",
      "Most **flights from Dublin to Delhi** have one stop. Etihad, Emirates, Qatar Airways and Turkish Airlines sell tickets through Abu Dhabi, Dubai, Doha and Istanbul. Other routes go through London or a city in mainland Europe. Expect 13 to 20 hours from door to door of the two airports, depending on the wait in between.",
      table(
        ["Landing in Delhi", "Good side", "Weak side", "Our advice"],
        [
          ["Midnight to 5 am", "Empty roads", "Hotel room may not be ready", "Book the night before, or drive on at sunrise"],
          ["6 am to 10 am", "Whole day ahead", "Morning traffic begins", "Breakfast, then a light city tour"],
          ["11 am to 4 pm", "Room is ready on arrival", "Half the day is gone", "Rest, short evening walk"],
          ["5 pm to 11 pm", "Straight to bed", "Heavy traffic until about 9 pm", "Stay close to the airport"],
        ]
      ),
      "When two tickets cost nearly the same, choose the one that lands in daylight. It makes the first drive nicer, and you see something on the way. Timetables change in spring and autumn, so check the airline before you decide."
    ),
    S("The date mistake Irish travellers make",
      "India is ahead of Ireland by 5½ hours in winter and 4½ hours in summer. Add a long journey, and the landing date is almost always the next day. This is the most common mistake in the bookings we receive from Ireland.",
      table(
        ["You leave Dublin", "Journey", "You land in Delhi"],
        [
          ["Friday 8 pm, January", "16 hours", "Saturday 5:30 pm"],
          ["Friday 2 pm, January", "14 hours", "Saturday 9:30 am"],
          ["Monday 2 pm, July", "14 hours", "Tuesday 8:30 am"],
          ["Monday 9 pm, July", "20 hours", "Tuesday 9:30 pm"],
        ],
        "Examples to show the sum, not real flights."
      ),
      "The easy way: copy the arrival line from your ticket, since airlines print it in Indian time. Send us a picture of that line, and nobody has to calculate anything."
    ),
    {
      ...S("Delhi Airport Terminal 3 arrivals: from the plane to the cab",
        "International passengers use **Terminal 3** at **Indira Gandhi International Airport**, also called IGI Airport or DEL. This is the order of things:",
        ol(
          "A long walk or a moving walkway to immigration.",
          "Passport, printed visa and [e-Arrival Card](/blog/india-e-arrival-card) at the desk for foreign visitors.",
          "Fingerprints and a photo if you travel on an e-Visa.",
          "Baggage hall. The screens list the belt under the number of your **second** flight, not the one from Dublin.",
          "Customs. Most people walk through the green channel.",
          "Arrivals hall, where you find exchange counters, SIM shops and toilets.",
          "The exit, where our team tells you the exact meeting point."
        ),
        "Use the toilet and change money before you go out, because coming back into the building is not always allowed. If you are still missing a paper, start with our guide to the [India visa from Ireland](/en-ie/india-visa-from-ireland)."
      ),
      photo: img("/guest-photos/overseas-couple-red-bouquet-international-arrivals.jpg", 1086, 1448, "Welcomed in the international arrivals hall", "Woman with red flowers and man with a backpack between two hosts in the international arrivals hall, with a loaded trolley"),
    },
    S("Delhi airport immigration time: when will you be outside?",
      "Plan for **one to one and a half hours** between landing and the car. It can be forty minutes on a quiet afternoon. It can be two hours when several big aircraft land together, which often happens after midnight.",
      "Three things slow people down: a form that is not filled in, a suitcase on the last trolley and a group that waits for one person. Fill in the arrival card at home. Put a bright ribbon on black cases. In a group, let everyone meet at the baggage belt, not at the desk.",
      "Your driver sees the landing time and does not expect you at once. Send one message when you have your bags. That is the best moment for the car to leave the parking area."
    ),
    S("How to find your driver at Delhi airport",
      "Many drivers and hotel staff wait outside the exit, and at night the crowd can feel like a wall. A simple routine helps.",
      ol(
        "Walk past the first people who speak to you. Do not stop to explain.",
        "Find a clear spot near a numbered gate or pillar.",
        "Open the message with the driver's name and call or text that number.",
        "Say the gate number and the colour of your jacket.",
        "Compare the number plate and the name before you hand over a bag.",
        "Sit down, close the doors, then text your family that you have arrived."
      ),
      "No contact after ten minutes? Call our office on the number in your booking. Somebody is at the desk day and night, and we can see where the car is. Do not accept a different car because a stranger says your driver has sent it."
    ),
    {
      ...S("Landing at night: is Delhi airport safe?",
        "**Is Delhi safe at night?** The terminal is bright, guarded and busy at all hours. The weak moment is the pavement outside, where tired visitors look for a ride. With a cab already booked, you skip that moment.",
        "On the road, night has one advantage. A drive to Connaught Place that takes an hour at 6 pm can take half an hour at 3 am. Ask your hotel to note a late check-in, and give us the phone number of the reception in case the gate is locked.",
        "**Women travelling alone** can ask for a few extra steps. Send the car number and your live location to someone at home. Sit in the back. Keep your phone charged. Tell us if you would like our office to stay in touch until you reach the hotel."
      ),
      photo: img("/jp/night-arrival-garlands.webp", 1400, 1000, "Garlands for a night arrival", "Four travellers wearing orange garlands in a lit car park at night"),
    },
    S("Delhi airport to the city centre: taxi, prepaid cab or metro",
      table(
        ["Way into the city", "Choose it if", "Skip it if"],
        [
          ["Private taxi booked ahead", "You land at night, have children or carry big cases", "You like to decide at the last minute"],
          ["Prepaid taxi counter", "You are one or two people with a simple address", "You need a large car or a receipt with details"],
          ["App cab", "Your phone works and your card is accepted", "You have no mobile data yet"],
          ["Airport metro", "It is daytime and you carry one small bag", "Your hotel is far from a station"],
        ]
      ),
      "The **Delhi airport metro**, called the Airport Express, runs from below Terminal 3 to New Delhi station in 20 to 25 minutes. Travel guides put the ticket at under one euro. It starts at around 5 am and stops at around 11 pm. From New Delhi station you will still need a cab to most hotels, and the area around it is a hard place for a first hour in India.",
      "The **prepaid taxi** is an honest choice for a short ride. Pay at the counter, keep the slip and give it to the driver only when you arrive."
    ),
    S("Delhi airport to your hotel: distance and time",
      table(
        ["Area", "From Terminal 3", "Quiet hours", "Rush hours"],
        [
          ["Aerocity", "about 5 km", "10 minutes", "20 minutes"],
          ["Gurugram", "about 15 to 20 km", "30 minutes", "60 minutes"],
          ["South Delhi", "about 15 km", "30 minutes", "60 minutes"],
          ["Connaught Place", "about 17 km", "35 minutes", "70 minutes"],
          ["Paharganj and Karol Bagh", "about 17 km", "35 minutes", "75 minutes"],
          ["Old Delhi", "about 22 km", "45 minutes", "90 minutes"],
          ["Noida", "about 30 km", "50 minutes", "90 minutes"],
        ],
        "Rough figures for planning. Rain, fog and road closures add time."
      ),
      "Where should you sleep on the first night? **Aerocity** is right for a late landing or an early start to Agra. **South Delhi** is greener and calmer. **Connaught Place** puts you in the middle of the sights. Old Delhi is exciting by day, but many lanes are too narrow for a taxi, so you may have to walk the last part with your bags."
    ),
    S("Private taxi rates by the day: keep the airport cab",
      "Many Irish visitors book the airport pickup first and the rest later. If you already know your route, ask for one price for everything. The same car then waits at the airport and stays for the whole trip.",
      fleetTable("ie", [5, 10], "2027 rates per vehicle with 250 km a day and ₹500 a day for the driver. €1 is about ₹99.35. Tolls, parking, state tax and GST are extra."),
      "For routes and longer tours, see our [private taxi in India for Irish visitors](" + HUB + ")."
    ),
    S("Landed early? Use the taxi for a day in Delhi",
      "If your room is ready at 2 pm and you land at 7 am, there are seven hours to fill. A day package costs little more than a transfer, and your cases stay locked in the car.",
      table(
        ["Delhi package", "8 hours, 80 km", "10 hours, 100 km"],
        [
          ["Sedan", "₹2,000 (€20)", "₹2,400 (€24)"],
        ],
        "An Ertiga for eight hours costs ₹2,500 (€25) and an Innova Crysta ₹3,500 (€35)."
      ),
      ol(
        "**8:30 am:** breakfast at a café in South Delhi.",
        "**10 am:** Humayun's Tomb, with lawns and shade.",
        "**11:30 am:** India Gate and Kartavya Path, seen from the car.",
        "**12:30 pm:** early lunch.",
        "**2 pm:** check in and sleep."
      ),
      "Do not plan Old Delhi, a museum and a market for this day. The body thinks it is the middle of the night. One garden, one monument and a good meal are enough. More ideas are on our [cab service in Delhi](/cab-service-in-delhi) page."
    ),
    S("Delhi airport to Agra taxi: straight to the Taj Mahal",
      "Agra is the most popular first stop for visitors who do not want to begin in a big city. Count on roughly four hours, most of them on the smooth Yamuna Expressway.",
      ol(
        "**Landing before 5 am:** drive at once and reach Agra by mid-morning. Sleep, then see the Taj Mahal in the late afternoon.",
        "**Landing at midday:** arrive in the evening and go to the gate at sunrise.",
        "**Landing after 7 pm:** stay in Aerocity and start next morning."
      ),
      "Our guide to the [Delhi to Taj Mahal taxi](/en-ie/delhi-to-taj-mahal-taxi) has tickets, timings and a day plan. Two warnings. The Taj Mahal is closed on **Fridays**. And from late December to January, fog can shut or slow the expressway before 9 am, so a dawn start may not save time. Cars, stops and fares are on our [Delhi airport to Agra taxi](/delhi-airport-to-agra-taxi) page."
    ),
    S("Delhi airport to Jaipur taxi",
      "You do not cross Delhi for this trip, because the Jaipur highway starts close to the airport. Allow five to six hours with a lunch stop. A morning landing works well: you reach the Pink City in time for tea on a roof terrace.",
      "Do not start this drive at 10 pm after a flight from Dublin. The highway is full of lorries at night. Sleep near the airport and leave at six. If you plan to return to Delhi by way of Agra, you have the [Golden Triangle](/en-ie/golden-triangle-tour-from-ireland), and one car can do the whole circle. Read about the [Delhi airport to Jaipur taxi](/delhi-airport-to-jaipur-taxi)."
    ),
    {
      ...S("Delhi airport to Punjab: Ludhiana, Jalandhar and Amritsar",
        "There are families in Dublin, Cork and Limerick whose journey ends in a village in Punjab. For them the airport is only the halfway point. A taxi carries the presents, the pram and the grandparents to the front door.",
        table(
          ["From Delhi airport to", "Distance", "Time with one stop"],
          [
            ["Chandigarh", "about 250 km", "5 hours"],
            ["Ludhiana", "about 297 km", "6 hours"],
            ["Jalandhar", "about 358 km", "7 hours"],
            ["Amritsar", "about 454 km", "8 hours"],
          ]
        ),
        "Is it better to fly on? **Flights from Dublin to Amritsar** also need a change, and some tickets change twice. Compare the full time, the baggage limit on the last flight and the drive from Amritsar airport to your village. For places near Ludhiana or Chandigarh, the road from Delhi is often just as quick.",
        "A map pin of the village helps most, together with the number of a cousin who can direct the driver through the last lanes. Fares, route and village tips are in our guide to the [Delhi to Punjab taxi](/en-ie/delhi-to-punjab-taxi-from-ireland)."
      ),
      photo: img("/guest-photos/nri-family-welcome-delhi-t3.jpg", 1000, 1333, "A family welcomed at Terminal 3", "Four family members with orange garlands, a pink bouquet and black suitcases below a T3 sign at Delhi Airport"),
    },
    S("Delhi airport to Rishikesh, Dehradun and the hills",
      "**Rishikesh** is five to six hours away, and **Dehradun** about the same. If a yoga school expects you on a fixed day, arrive in Delhi the day before. That leaves room for a late flight. Hill routes and yoga stays are in our [Delhi to Rishikesh taxi](/en-ie/delhi-to-himalayas-rishikesh-taxi) guide.",
      "For **Shimla or Manali**, never begin right after landing. Mountain roads need a rested driver and rested passengers, and the last hours should be in daylight. Stay a night in Delhi or Chandigarh. The [Delhi to Rishikesh cab](/delhi-to-rishikesh-cab) and [Delhi to Shimla cab](/delhi-to-shimla-cab) pages show the usual stops."
    ),
    {
      ...S("Which taxi fits your people and suitcases?",
        "Airport trips need more boot space than city rides. Two large cases per person is normal on tickets from Ireland, so count bags first and seats second.",
        table(
          ["You are", "Large cases", "Car to book"],
          [
            ["1 or 2 people", "2", "Sedan (Dzire or Etios)"],
            ["3 people", "3 or 4", "Ertiga"],
            ["4 or 5 people", "4 or 5", "Innova Crysta"],
            ["6 to 10 people", "8 to 12", "Tempo Traveller, 12 seats"],
            ["11 to 20 people", "15 or more", "Tempo Traveller, 16 to 26 seats"],
          ]
        ),
        "Golf clubs, a surfboard or a folding wheelchair? Say so when you book. An extra bag can go on a roof carrier if the car has one, but only if we know in advance. A driver cannot put a case on a passenger's knees for four hours, and you would not want it."
      ),
      photo: img("/guest-photos/guests-with-driver-in-white-uniform-innova-crysta.jpg", 1200, 1500, "Two guests, their driver and an Innova Crysta", "Driver dressed in white with folded arms between two smiling guests, a white Innova Crysta behind them"),
    },
    {
      ...S("Groups and clubs: one minibus from the airport",
        "A choir, a school, a yoga class or three families on the same flight can leave together in one **Tempo Traveller**. It saves the confusion of four drivers looking for four parts of one group. Rates by size are in our guide to [minibus hire in Delhi for groups](/en-ie/india-group-tour-minibus-hire).",
        "Name a leader who has our number. Count heads at the baggage belt and again at the vehicle. If some of you land on another flight, compare the times: a gap under ninety minutes is fine for one bus, while a longer gap is kinder with two cars. Seats and photos are on the [Tempo Traveller hire](/tempo-traveller-on-rent-in-delhi) page."
      ),
      photo: img("/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", 960, 1280, "A group ready to board", "Group of travellers with garlands and flowers beside a white Tempo Traveller at night"),
    },
    S("Phones, Wi-Fi and SIM cards at Delhi airport",
      "India is outside the EU, so the free roaming you know from Spain or France does not apply. Ask your Irish network for its India price, or switch off mobile data before landing.",
      "The airport has free Wi-Fi, but it usually sends a code by text message, and that can fail with a foreign number. So prepare for the case that you are offline:",
      ol(
        "Save our booking message as a screenshot.",
        "Write the driver's number and hotel address on paper.",
        "Buy an eSIM at home, or a tourist SIM in the arrivals hall. For a SIM you need your passport and visa.",
        "Set up WhatsApp before you leave, because it needs your Irish number to confirm the account."
      ),
      "If nothing works, go to the information desk and ask them to call us. We would rather receive ten calls than leave one guest waiting."
    ),
    S("Money at Delhi airport: what to change and what to keep",
      "**Delhi airport money exchange** counters in the arrivals hall are open around the clock, but their rate is weaker than in the city. Change €30 to €50 for the first day, or use a bank machine. Choose to be charged in rupees when the screen asks.",
      "You need small notes for water, a snack and a tip if you wish to give one. The taxi itself is settled as agreed in your booking, so you do not have to carry the full fare in cash. Count the money at the counter, and ask for notes of ₹100 and ₹200, since nobody can change ₹500 at a tea stall at dawn."
    ),
    S("Delhi airport scams and how to answer them",
      table(
        ["What you may hear", "What to do"],
        [
          ["\"Your hotel is closed tonight.\"", "Call the hotel yourself, on the number from its website"],
          ["\"Your driver has gone home, come with me.\"", "Call our office. We never send a new car without a message"],
          ["\"There is a riot, the road is blocked.\"", "Stay in the terminal and check with us"],
          ["\"Official tourist office, this way.\"", "Walk on. You do not need to register your trip anywhere"],
          ["\"Pay the airport fee in cash.\"", "Say no. Parking and tolls are on your written quote"],
        ]
      ),
      "People who use these lines depend on hurry. Slow down, step back inside if you can and make one phone call. In an emergency dial **112**."
    ),
    S("Parents, babies and guests who need help",
      "**Wheelchair assistance** is free with most airlines, but you must ask for it when you book the ticket or at least two days before the flight. The helper takes the passenger through immigration and customs to the exit. Tell us as well, and the car will come as near as the traffic police allow.",
      "**Babies and small children:** keep one bag with nappies, milk, wipes and a change of clothes for the drive. Indian taxis do not normally have child seats. Bring one that fits with an ordinary seat belt.",
      "**Parents who travel alone from Ireland:** give us two phone numbers, one in India and one at home. We confirm to both when they are in the car. Put the address in their pocket on paper, in English and in the local language if you can."
    ),
    S("Flight delayed, cancelled or changed: what about the cab?",
      ol(
        "**Late by an hour or two:** no action needed. The driver goes by the new landing time.",
        "**Missed your connection:** send the new flight number as soon as the airline prints it. If you are asleep on a bench in Doha, a photo of the boarding pass is enough.",
        "**Arriving a day later:** tell us at once, so the car can serve someone else and be free for you tomorrow.",
        "**Suitcase lost:** make the report at the airline desk before leaving the hall and message us that you need more time.",
        "**Trip cancelled:** the terms are in your booking confirmation. The earlier we know, the easier it is."
      ),
      "How is waiting time charged? It depends on the car and the delay, so ask for that line in the quote. We prefer that you read it in Dublin and not in the car park."
    ),
    S("Changing to a domestic flight: Terminal 1, 2 or 3",
      "Flying on to Goa, Kochi, Leh or Varanasi? International flights use Terminal 3, but domestic flights leave from **all three terminals**. IndiGo and Air India use more than one, and the split has changed several times. Look at the terminal printed on the second ticket the day before.",
      "Terminals 2 and 3 are within walking distance of each other. **Terminal 1 is a road trip of 20 to 40 minutes.** If your two flights are on separate tickets, you must collect the bags, leave the building and check in again. Allow at least four hours. We can drive you between terminals, and it is a small job that saves a lot of worry.",
      "**Noida International Airport** near Jewar opened in June 2026 with domestic flights. Press reports at the end of 2026 expected international flights there in early 2027. If your ticket shows the code DXN instead of DEL, tell us, because it is on the far side of the city."
    ),
    S("Delhi layover: a few hours between two flights",
      "Leaving the airport on a layover makes sense only if you have a visa that allows you to enter India and at least **eight hours** between flights. Take away an hour and a half for arrival, three hours for the next check-in and an hour each way on the road. What remains is time for one or two sights.",
      ol(
        "**8 to 10 hours:** Humayun's Tomb or Qutub Minar and a meal in South Delhi.",
        "**10 to 14 hours:** add India Gate, Lodhi Garden and some shopping.",
        "**More than 16 hours by day:** Agra is possible, but tight. Do not try it in the fog season."
      ),
      "Book a sedan for the eight-hour package and tell us the time of your next flight first. The driver plans the day backwards from it."
    ),
    S("Taxi to Delhi airport for the flight back to Dublin",
      "**Delhi to Dublin flights** often leave in the middle of the night. A departure at 4 am on Sunday means a taxi on **Saturday evening**. Check that date twice.",
      table(
        ["You are staying in", "Leave this long before the flight"],
        [
          ["Aerocity", "3½ hours"],
          ["South Delhi or Connaught Place", "4½ to 5 hours"],
          ["Old Delhi or Noida", "5 to 5½ hours"],
          ["Agra", "9 hours"],
          ["Jaipur", "11 hours"],
        ],
        "Three hours for check-in and security are already counted, plus some spare time on the road."
      ),
      "Guards at the door ask for a ticket and passport, so keep both in your hand. Family members who come to say goodbye normally stay outside. Spend your last rupees on tea or spices, and keep liquids out of your hand luggage if you change planes on the way."
    ),
    S("Weather at Delhi airport: what to wear on arrival",
      table(
        ["Month", "When you step outside", "For the taxi"],
        [
          ["December and January", "Cold nights, 6 to 10°C, often foggy", "Keep a jacket in your hand luggage"],
          ["February and March", "Fresh mornings, warm days", "One light layer"],
          ["April to June", "Hot even at night", "Ask for the air conditioning before you load"],
          ["July to September", "Humid, sudden rain", "Slip-on shoes and a small umbrella"],
          ["October and November", "Pleasant, sometimes hazy", "A mask if your chest is sensitive"],
        ]
      ),
      "Fog is the one that matters most for flights. In the worst weeks, planes are held or sent to another city. If you travel then, leave your first day in India without fixed plans."
    ),
    {
      ...S("Three sample arrivals from Ireland",
        h3("A couple from Galway, first time in India"),
        "They land at 9:30 am on a Tuesday in February. A sedan takes them to Connaught Place with a stop at India Gate. On Wednesday the same car leaves for Agra. Five days with the taxi come to about ₹16,250 (€164).",
        h3("A family of five from Cork, visiting Jalandhar"),
        "They land at 2 am in December with nine cases. An Innova Crysta with a roof carrier would be tight, so we suggest a 12-seat Tempo Traveller. They leave at once, stop for breakfast near Ambala and arrive before lunch.",
        h3("Eleven friends from Dublin on a yoga trip"),
        "They land at 5 pm, sleep in Aerocity and drive to Rishikesh at seven next morning in a 16-seater. The day rate is ₹6,750 (€68), about €6 each."
      ),
      photo: img("/my/travellers-marigold-garlands-suitcases-india.webp", 1400, 1000, "Travellers with garlands after landing", "Four travellers in orange marigold garlands standing on a pavement with red suitcases behind them"),
    },
    S("How to book your airport cab from Ireland",
      ol(
        "Send the flight number, landing date, address, people and bags on [WhatsApp](" + WA + ").",
        "Check our written fare and question any line you do not understand.",
        "Pay the 15% advance.",
        "Save the driver's details, which arrive before your landing.",
        "Message us from the baggage belt."
      ),
      "Book two or three days ahead if you can, and a week ahead for Christmas, Holi and Diwali. Last-minute requests are welcome too, but the choice of cars is smaller. The [airport taxi in Delhi](/airport-taxi-in-delhi) page covers pickups for guests from every country."
    ),
  ],
  faqs: [
    Q("What does a cab from Delhi airport into town cost?", "It depends on the address, the car and the hour, so we quote each trip in writing. For comparison, eight hours with a sedan and driver in Delhi cost ₹2,000 (€20)."),
    Q("What is the Delhi airport to Agra taxi fare?", "A one-way sedan starts at ₹4,284 (€43). Tolls, parking and taxes are listed separately."),
    Q("Can I fly from Dublin to Delhi without a stop?", "Do not count on one. Most tickets have a stop, and airline schedules change, so search with the \"non-stop\" filter for your dates."),
    Q("How long is the flight from Dublin to Delhi?", "With one stop, the whole journey takes about 13 to 20 hours."),
    Q("Which terminal do flights from Ireland use in Delhi?", "Terminal 3, as all international flights to Indira Gandhi International Airport do."),
    Q("Will the driver hold a sign with my name?", "Tell us if you would like one. In any case you receive the driver's number and the number plate, which are the surest way to find each other."),
    Q("Can I book a cab for 3 am?", "Yes. We work day and night, and many guests from Ireland land at that hour."),
    Q("What if my plane is late?", "The driver follows the flight number. Only a new flight or a new date needs a message from you."),
    Q("Is a prepaid taxi at Delhi airport safe?", "The official counters are a fair choice for a short city ride. Use the counter itself, not a person who offers to take you there."),
    Q("Is there a metro from Delhi airport?", "Yes, the Airport Express runs from Terminal 3 to New Delhi station in about 20 to 25 minutes. It does not run through the night."),
    Q("Can I drive from Delhi airport to Amritsar on arrival?", "Yes. It takes about eight hours with a stop. After a tiring flight, some guests prefer a night in Delhi first."),
    Q("Do you have child seats?", "Not as standard. Please bring a seat that works with a normal seat belt."),
    Q("How many suitcases fit in a sedan?", "Two large ones and two small bags. For more, choose an Ertiga or an Innova Crysta."),
    Q("Can I pay the driver in euro?", "Fares are in rupees. If you pay by an Irish card, your bank does the conversion."),
    Q("Should I tip the airport driver?", "There is no fixed rule. Many guests give a small amount if the driver helped with heavy bags."),
    Q("Can you collect my parents who fly alone?", "Yes. We keep in touch with them and with you, and confirm when they are in the car."),
    Q("Can the same taxi stay with us after the airport?", "Yes. Ask for a day rate. A sedan costs ₹3,250 (€33) a day outside Delhi with 250 km included."),
    Q("Is Delhi airport to Jaipur too far after a flight?", "It is five to six hours. It is fine after a morning landing, but we do not advise it late at night."),
    Q("How long should I allow between two flights in Delhi?", "At least four hours if you change from an international to a domestic flight on separate tickets."),
    Q("Can I leave the airport during a layover?", "Only with a visa that lets you enter India. Eight hours or more is a sensible minimum."),
    Q("When should the taxi collect me for the Dublin flight?", "Early enough to reach the terminal three hours before departure. From central Delhi that means leaving 4½ to 5 hours ahead."),
    Q("How much do I pay to reserve the taxi?", "15% in advance. The confirmation shows when the rest is due."),
  ],
}
