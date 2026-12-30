import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type AePage } from "./shared"

// City transfers are quoted to the address; day packages and route fares are the approved, published rates. ₹25.30 per AED.
// Keywords: Google Keyword Planner, United Arab Emirates, December 2026.
export const airport: AePage = {
  slug: "delhi-airport-taxi-from-dubai",
  navTitle: "Delhi airport taxi for Dubai travellers",
  navNote: "Terminal 3 step by step, night arrivals, onward fares and airport tips",
  metaTitle: "Delhi Airport Taxi 2027 for Dubai Flights: Terminal 3 Cab",
  metaDescription: "Delhi Airport taxi 2027 for flights from Dubai: Terminal 3 pickup, cab fares to hotels, Agra and Jaipur, and a full car list with day rates in AED.",
  h1: "Delhi Airport Taxi 2027",
  h1Tagline: "for Dubai to Delhi Flights",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "delhi airport taxi",
  ctaHeading: "Reserve your airport pickup",
  intro: "Need a **Delhi airport taxi** after a **Dubai to Delhi** flight? Book the car before you fly, and a driver waits at Terminal 3, even at night. This guide explains **Delhi airport pickup** step by step, compares prepaid taxi, metro and private **airport transfer**, and lists fares to the city, Agra, Jaipur, Chandigarh and Punjab.",
  quick: {
    q: "How do I book a taxi from Delhi Airport before leaving Dubai?",
    a: "Send your **flight number, landing date, address, passengers and bags** on WhatsApp. You get a written fare, pay a **15% advance** and receive the driver's name, phone and car number. Most flights from Dubai use **Terminal 3**. Allow **45 to 90 minutes** from landing to the exit. A car for a full day in Delhi costs **₹2,000 (AED 79)** for 8 hours and 80 km.",
  },
  hero: img("travellers-garland-welcome-with-luggage", 1400, 1000, "Arrival with flower garlands and red suitcases", "Four travellers with orange marigold garlands and red suitcases standing at a kerb after arrival"),
  sections: [
    S("Dubai to Delhi flight: times and the date trap",
      "A non-stop flight takes a little over three hours. India is **one and a half hours ahead** of the UAE. That small number is behind a very common booking mistake.",
      table(
        ["You leave Dubai", "You land in Delhi", "Pickup date to write down"],
        [
          ["Friday 10.00 am", "Friday about 2.40 pm", "Friday"],
          ["Friday 4.30 pm", "Friday about 9.10 pm", "Friday"],
          ["Friday 10.00 pm", "Saturday about 2.40 am", "**Saturday**"],
          ["Saturday 3.00 am", "Saturday about 7.40 am", "Saturday"],
        ],
        "Examples with a flight of 3 hours 10 minutes. Your ticket shows the exact local time."
      ),
      "Always send the **landing date and time in India**. If you only write \"Friday night flight\", the driver could wait 24 hours too early. We check the flight number as well, but clear words are the best protection."
    ),
    S("Keep the airport cab for your whole trip: 2027 day rates",
      "Many Dubai guests land on a Thursday night and do not want a new driver every morning. The same airport cab can stay with you, and then these day rates apply.",
      fleetTable("ae", [3, 5], "2027 rates per car with 250 km a day and ₹500 a day for the driver. AED 1 is about ₹25.30. Tolls, parking, state tax and GST are extra."),
      "Two people with cabin bags are fine in a sedan. If you are bringing gifts for half the family, take the Innova and save yourself the roof-rack debate."
    ),
    S("Delhi Airport Terminal 3 and the other terminals",
      "**Delhi Airport Terminal 3** is the main international terminal, and most flights from Dubai, Abu Dhabi and Sharjah arrive there. The other terminals are used mainly for domestic traffic. Airlines move from time to time, so look at the terminal on your ticket and check again on the day before departure.",
      ol(
        "**International arrival:** Terminal 3, ground level.",
        "**Onward domestic flight:** this may leave from another terminal. Allow at least four hours.",
        "**Returning to Dubai:** normally the departure level of Terminal 3."
      ),
      "The terminals are not next to each other. A transfer by road between Terminal 3 and Terminal 1 can take 20 to 40 minutes. If your parents have a domestic connection, tell us, and we can plan a car for that short but annoying ride."
    ),
    S("From the aircraft door to your car: ten steps",
      ol(
        "Follow the signs for **Immigration**. The walk is long, and there are moving walkways.",
        "Have your passport, visa and hotel address ready. Foreign passport holders also need the confirmation of the [e-Arrival Card](/blog/india-e-arrival-card).",
        "Choose the correct queue: Indian passports, foreign passports or e-Visa.",
        "Collect your bags. The screens show the belt number.",
        "Exchange a small amount of money, enough for the first day.",
        "Go through customs. Use the red channel if you have something to declare.",
        "Connect to the airport Wi-Fi or switch on roaming.",
        "Send your driver a message: \"Bags collected, coming out now\".",
        "Leave through the exit named in your confirmation and look for the agreed meeting point.",
        "**Compare the car number** with the message before you get in."
      ),
      "With cabin bags only, this can take 40 minutes. With five suitcases on a Friday night, 90 minutes is normal. We plan the pickup around your actual landing time."
    ),
    { photo: img("family-garlands-beside-car", 900, 1600, "A family with garlands beside their car", "Man, woman and two girls next to a white car in bright sunshine, three of them with yellow marigold garlands"), ...S("Delhi airport pickup: how the driver finds you",
      "You receive three pieces of information before the trip: the **driver's name, phone number and car registration number**. Save them as a screenshot, because the airport network can be slow.",
      "If you are travelling with a family, stay together at one place outside the exit and let one adult call. A photo of where you stand, with a pillar or gate number, is faster than ten minutes of explanations. The driver may be moving between the parking area and the pickup lane, because cars are not allowed to stand at the kerb for long.",
      "A common situation: the driver calls, the line is bad, and a stranger offers to \"help\" by talking to him. Say thank you and do it yourself. Send a text message in simple English, such as \"Gate 4, pillar 12, blue shirt\".",
      "A name board is possible. Ask for it when you book, and tell us the name you want to see on it. Elderly parents find this very helpful.",
      "Flower garlands, as in the photo, are a lovely Indian welcome. They are not part of a normal pickup. If you want to surprise your guests, ask us in advance if it can be arranged.",
      "Child seats are not standard in Indian taxis. Bring your own seat, and write us its type.",
      "Then take a breath. The bags are in the boot, the air conditioning is on and the difficult part is over."
    ) },
    S("Delhi airport taxi prices: city and long distance",
      "For a transfer **inside Delhi NCR**, we quote the fare to your exact address. Aerocity is five minutes away, Greater Noida is an hour and a half, so one flat price would be unfair to somebody.",
      "For everything else, you can calculate with published fares:",
      table(
        ["From Delhi, sedan", "Distance", "Published fare", "About in AED"],
        [
          ["Full day in Delhi, 8 hours, 80 km", "80 km", "₹2,000", "AED 79"],
          ["Agra, one way", "about 230 km", "₹4,284", "AED 169"],
          ["Chandigarh, one way", "about 250 km", "from ₹3,000", "from AED 119"],
          ["Jaipur, one way", "about 280 km", "₹3,500–₹5,000", "AED 138–198"],
          ["Rishikesh, one way", "about 240 km", "₹5,000–₹6,500", "AED 198–257"],
          ["Amritsar, one way", "about 454 km", "₹8,896", "AED 352"],
        ],
        "Tolls, airport parking and state tax are extra unless your quote includes them."
      ),
      "The day package in an Ertiga costs ₹2,500 and in an Innova Crysta ₹3,500. If you land in the morning and want to see the city before check-in, this is often better value than two separate transfers."
    ),
    S("Prepaid counter, app cab, metro or booked car?",
      table(
        ["Option", "Good for", "Think about"],
        [
          ["Booked private car", "Families, night landings, long routes", "Needs your details in advance"],
          ["Prepaid taxi counter", "One or two people, city address", "Queue, simple cars, small boots"],
          ["App-based cab", "Light luggage, local phone number", "Payment, pickup zone, changing prices"],
          ["Airport metro", "Solo travellers to New Delhi station", "Stairs and no service late at night"],
          ["Hotel car", "Comfort", "Usually the highest price"],
        ]
      ),
      "We earn money with the first option, so here is our honest view: a single traveller with a backpack who lands at 11 am can take the **metro**. It is fast and cheap. A mother with two children, four suitcases and a landing time of 3 am should have a car waiting.",
      "App-based services may ask for an Indian phone number or a card that accepts foreign payments. Test this before you rely on it."
    ),
    S("Night arrivals from the UAE",
      "Many flights from the UAE land between 11 pm and 5 am. The airport is open and busy all night, and so are we. A few choices make these hours easier.",
      h3("Hotel near the airport"),
      "**Aerocity** is a group of hotels a few minutes from Terminal 3. You are in bed 20 minutes after leaving the building. If your real plan starts the next morning, this is the best place in Delhi.",
      h3("Straight to the family"),
      "Homes in Gurgaon, Dwarka, Noida or Ghaziabad are quick to reach at night. Tell your relatives your expected time and ask them to inform the gate guard, because many housing societies register each car.",
      h3("Straight out of the city"),
      "Agra can work for people who sleep well in a car. Mountains should wait for daylight. For the north, read the page on the [Delhi Airport to Punjab taxi](/en-ae/delhi-airport-to-punjab-taxi).",
      h3("Women travelling alone"),
      "Share the car number and your live location with someone, sit in the back and keep your phone charged. If anything feels wrong, call our office number, which is on every page."
    ),
    { photo: img("travellers-garland-welcome-at-night", 1400, 1000, "Night arrival with a warm welcome", "Three women and a man with marigold garlands in a brightly lit parking area after dark"), ...S("If your flight is late, early or cancelled",
      "Delays are part of travel, above all in **December and January**, when fog covers North India. Dubai has storms and full runways too. This is how we handle it.",
      "**Late flight:** we watch the flight number and move the pickup. For a long delay, we may send another driver, because safety rules for rest apply to drivers as well. You receive the new name and car number.",
      "**Early landing:** this happens often on the short route from the Gulf. Message us from the baggage belt. If the driver is still on the way, use the waiting time to change money.",
      "**Diverted flight:** in thick fog, planes are sometimes sent to Jaipur, Lucknow or Ahmedabad. Stay with the airline first, since it is responsible for bringing you to Delhi. Then tell us what they have decided.",
      "**Cancelled or missed flight:** write as soon as you know. The sooner we hear from you, the more we can do. The terms for changes and refunds are in our [terms and conditions](/terms-conditions).",
      "Parking and waiting costs at the airport can rise if you leave the terminal much later than planned. Ask how your quote deals with this. It is better to know before the trip than to discuss it at 3 am."
    ) },
    S("Which car should wait for you?",
      table(
        ["Car", "Comfortable for", "Large suitcases"],
        [
          ["Sedan, such as Dzire or Etios", "1–3 people", "2, plus cabin bags"],
          ["Ertiga", "3–5 people", "3–4"],
          ["Innova Crysta", "4–6 people", "4–6, depending on seats used"],
          ["Tempo Traveller", "7–12 people", "many"],
          ["Bigger tempo or coach", "13–26 people", "many, tell us the number"],
        ],
        "The number of seats and the number of suitcases cannot both be at their maximum."
      ),
      "UAE airlines are generous with baggage, and Indian CNG cars lose part of the boot to the gas tank. This is why we ask about suitcases every time. Write the real number, including the box with the air fryer for your aunt."
    ),
    S("First 24 hours in Delhi after a Dubai flight",
      ol(
        "**Sleep** until 9 or 10 am if you landed at night.",
        "Buy a **local SIM or eSIM**. You need your passport.",
        "Take out cash at a bank machine inside a branch.",
        "Start with one calm sight, such as **Humayun's Tomb** or Lodhi Garden.",
        "Eat something light. Save the big street-food tour for day two.",
        "Go to bed early if Agra is next."
      ),
      "The page about [places to visit in Delhi](/en-ae/places-to-visit-in-delhi) gives you two complete days by area. The same car can take you from the airport to breakfast, to two sights and to the hotel when your room is ready."
    ),
    S("Delhi Airport to Agra, Jaipur and other cities by taxi",
      "You do not need to enter Delhi at all. The airport lies in the south-west of the city, close to the highways towards Jaipur and, with a little patience, towards Agra.",
      ol(
        "**Agra:** 3.5 to 4.5 hours. Ideal after a morning landing. Read the [Taj Mahal tour from Dubai](/en-ae/taj-mahal-tour-from-dubai).",
        "**Jaipur:** 5 to 6 hours. The airport is on the right side of Delhi for this route. Read the [Jaipur trip guide](/en-ae/jaipur-trip-from-dubai).",
        "**Ajmer:** 7 to 9 hours, better after a night's rest. Read about [Ajmer Sharif from Dubai](/en-ae/ajmer-sharif-from-dubai).",
        "**Shimla and Manali:** start at 6 am, not at midnight. See the [hill tour guide](/en-ae/shimla-manali-tour-from-dubai).",
        "**All three classics:** the [Golden Triangle tour](/en-ae/golden-triangle-tour-from-dubai) starts at the airport exit."
      )
    ),
    { photo: img("sightseeing-government-quarter-new-delhi", 1400, 1000, "A photo stop in the government quarter, New Delhi", "Three visitors beside a wide road in New Delhi, one with a camera, as a white Innova passes by"), ...S("A long layover? See Delhi and be back in time",
      "Some travellers from Dubai change planes in Delhi with eight or ten hours in between. If your passport and visa allow you to leave the airport, you can use the time well.",
      "Count honestly. Subtract 90 minutes for arrival and **three to four hours** before the next international departure. From ten hours, about four to five remain for the city.",
      "A good short loop is Humayun's Tomb, a drive past **India Gate** and the government quarter, a photo stop, and lunch on the way back. Everything lies on one side of the city. Do not try Old Delhi or the Qutub Minar as well, because one traffic jam would cost you the flight.",
      "Leave large bags at the airport if the airline has checked them through, or keep them in the locked car with the driver. Take passports, medicine and money with you.",
      "A sedan for 8 hours and 80 km costs ₹2,000, about AED 79. Write \"layover\" in your message and send **both flight numbers**. We tell you frankly if the time is too short."
    ) },
    S("Money, phone and language on arrival",
      "**Rupees:** you can change dirhams at the airport, but the rate is usually weaker than in the city. Change about AED 100 and do the rest later.",
      "**Cards:** hotels, malls and larger restaurants accept them. Small shops prefer cash or Indian payment apps.",
      "**Phone:** check your UAE roaming pack. WhatsApp messages work on airport Wi-Fi, but the login may need a code by SMS.",
      "**Language:** drivers speak Hindi, and many understand simple English. Arabic is rare. Short sentences and a map pin solve most problems.",
      "**Tips:** they are welcome and never compulsory. For a friendly driver after a night pickup, ₹100 to ₹200 is a nice gesture."
    ),
    S("Seven Delhi airport taxi tricks and the right answer",
      table(
        ["What you hear", "What to do"],
        [
          ["\"Your driver has gone, come with me\"", "Call the number in your confirmation"],
          ["\"Your hotel is closed\"", "Call the hotel yourself"],
          ["\"Official taxi, sir\", inside the hall", "Walk on. Real pickups are agreed in advance"],
          ["\"Pay the parking to me in cash\"", "Ask for the printed slip"],
          ["\"Roads are blocked, we need another hotel\"", "Open your own map and call us"],
          ["\"Give me your passport for the entry form\"", "Never outside an official counter"],
          ["\"I carry your bag\"", "Say no, or agree on a price first"],
        ]
      ),
      "None of this should make you nervous. Thousands of people arrive every night without any problem. A booked car simply takes these conversations away."
    ),
    S("Business travellers from Dubai and Abu Dhabi",
      "Many visitors fly in for one meeting in **Gurgaon or Noida** and leave the same evening. For this, book the car for the day instead of single rides. The driver waits, your laptop bag stays in the car, and you are not looking for a cab at 6 pm in Cyber City.",
      "Gurgaon is 30 to 60 minutes from the airport, Noida 60 to 90. In the evening rush, add half an hour. If your programme includes both, plan them for different halves of the day.",
      "Ask for a tax invoice when you book and send the company name and GST number, if you have one."
    ),
    S("Going home: Delhi to Dubai without stress",
      ol(
        "Leave Central Delhi **four hours** before departure, South Delhi three and a half hours before.",
        "At the terminal door, security checks your passport and ticket. Keep a printed or saved copy.",
        "Finish liquids, coconuts and pickles before security. Some spices and seeds may not be allowed into the UAE.",
        "Return the local SIM if it was borrowed, and check that nothing stays in the car.",
        "In fog season, look at the airline's app before you leave the hotel, but go to the airport unless the airline tells you otherwise."
      ),
      "Book the return pickup together with the arrival. It takes one message, and you do not need to think about it during the holiday."
    ),
    S("Taxi to every part of Delhi NCR: times from Terminal 3",
      table(
        ["Your address", "Quiet road", "Rush hour"],
        [
          ["Aerocity and Mahipalpur", "10 min", "20 min"],
          ["Vasant Kunj, Dwarka", "20–25 min", "40 min"],
          ["Gurgaon, Cyber City", "25–30 min", "60 min"],
          ["Connaught Place, New Delhi station", "35–40 min", "75 min"],
          ["South Delhi, Saket", "30–40 min", "70 min"],
          ["Old Delhi, Jama Masjid", "50 min", "90 min"],
          ["Noida", "55–60 min", "100 min"],
          ["Ghaziabad, Greater Noida", "75–90 min", "2 hours and more"],
        ],
        "Our estimates by car. Rain, events and VIP movements can change them."
      ),
      "Use the second column if you land between 8 and 11 am or between 5 and 9 pm. A hotel in **Central Delhi** looks close on the map, but the last three kilometres can take longer than the first fifteen.",
      "Housing complexes in Noida and Gurgaon have several gates. Ask your relatives for the gate number and the tower, and send it with the address. This saves a second round in the dark."
    ),
    S("Families with children: a calmer arrival",
      "After a night flight, small problems feel big. A few minutes of preparation in Dubai help a lot.",
      ol(
        "Pack one bag with pyjamas, wipes, a snack and a favourite toy, and keep it with you.",
        "Tell the airline at the gate if you need your **stroller** at the aircraft door.",
        "Go to the washroom before immigration. The queue afterwards can be long.",
        "One adult looks after documents, the other after children. Do not change roles in the middle.",
        "Ask us for a car with working belts for your own child seat."
      ),
      "In the car, let the children drink water and close their eyes. The first view of India can wait until morning. If your hotel is more than an hour away, a night in Aerocity is often the kinder decision.",
      "Teenagers want Wi-Fi more than sleep. Tell them that the airport network needs a phone number or a coupon from an information desk. That alone prevents three questions."
    ),
    S("Pickup for elderly parents and guests who travel alone",
      "Perhaps you stay in Dubai, and your parents fly without you. Then the pickup must work without your help on the spot.",
      ol(
        "Book **wheelchair assistance** with the airline. The helper brings your parents all the way to the exit.",
        "Send us a recent photo, the seat number if you know it, and the colour of the suitcases.",
        "Write the driver's name, phone and car number in large letters on paper.",
        "Add your own number and the number of a relative in India.",
        "Ask for a name board in the language your parents read best."
      ),
      "We send you a message when they are in the car. Agree with your parents on one simple rule: they go with nobody except the person whose name is on the paper.",
      "For business guests of your company, the same system works. Send the guest's name, flight and hotel, and tell us who pays."
    ),
    S("Airport transfer only, or a car for the whole trip?",
      "Many travellers book the airport transfer first and think about the rest later. Sometimes that is right. Often it costs more.",
      table(
        ["Situation", "Better choice"],
        [
          ["One hotel in Delhi, only meetings nearby", "Single transfer, then local rides"],
          ["Sightseeing on the first day", "Day package from the airport"],
          ["Agra or Jaipur within 24 hours", "One outstation booking from the airport"],
          ["Three cities in five days", "The same car and driver for all days"],
          ["Two weeks with family", "Transfer in, transfer out"],
        ]
      ),
      "For trips with several cities, you pay by the day: at least 250 km and ₹500 driver allowance. In a sedan this is **₹3,250 per day**, about AED 128, before tolls and taxes. The airport pickup is then simply the start of day one.",
      "If you do not know your plans yet, book the pickup and ask for a second quote for the tour. You can decide after breakfast on the first morning. Ideas for every length of stay are in our guide to an [India trip from Dubai](/en-ae/india-trip-from-dubai)."
    ),
    S("What the driver can and cannot do for you",
      "Clear expectations make both sides happy. Your driver can load the bags, stop for water or a SIM card, wait in front of a pharmacy, and suggest a clean place for breakfast. He knows which road is blocked and which gate of your hotel is open at night.",
      "He **cannot** enter the baggage hall, help with customs or keep the car at the kerb for half an hour. He may not carry parcels from strangers. He should not drive faster because you are late, and he will not take more passengers than the car has seats.",
      "He is also not a tour guide. For monuments, hire a licensed guide at the entrance or book one in advance. A driver who explains traffic, food and cricket is still very good company.",
      "If something is not right, such as a dirty car, a missing belt or an unfriendly tone, call our office **during** the trip. A problem that we hear about at once can be solved. A complaint after your return to Dubai can only be regretted."
    ),
    S("Two minutes of preparation on the plane",
      "The best time to get ready is the last half hour before landing. Your hands are free, and nobody pushes a trolley into your heels.",
      ol(
        "Open the screenshot with the driver's name and car number.",
        "Put passports, visa print and hotel address into one pocket.",
        "Set your watch forward by one and a half hours.",
        "Drink some water and refill the bottle later, after security is behind you.",
        "Agree on who carries which bag.",
        "Charge your phone if the seat has a socket."
      ),
      "Then look out of the window. At night, Delhi is a carpet of yellow lights that does not seem to end. A minute later the wheels touch the ground, everybody stands up too early, and your trip begins. You already know where to go."
    ),
    S("How to book your Delhi airport taxi from Dubai",
      "Copy this list into [WhatsApp](" + WA + ") and fill it in:",
      ol(
        "Name of the main traveller and a phone number that works in India.",
        "Flight number and landing date and time in Delhi.",
        "Adults, children and their ages.",
        "Large suitcases and special items, such as a wheelchair or stroller.",
        "Full address or map pin.",
        "Plans for the next days, if you want one quote for everything."
      ),
      "You receive a written fare. After the **15% advance**, the pickup is confirmed. For general information about cars and rates, visit our page on [car rental in Delhi for UAE travellers](" + HUB + ") or the main [Delhi airport taxi](/airport-taxi-in-delhi) page. If you still need a visa, start with the [India visa guide](/en-ae/india-visa-for-uae-residents)."
    ),
  ],
  faqs: [
    Q("How long is a Delhi airport transfer to the city centre?", "Usually 30 to 60 minutes to New Delhi hotels. In the evening rush, plan more."),
    Q("Can I book a Delhi airport pickup from Dubai?", "Yes. Send your flight number, passengers, bags and drop address on WhatsApp. You receive the driver's name and car number before arrival."),
    Q("Which terminal do flights from Dubai use in Delhi?", "Most use Terminal 3. Check your ticket, because airlines can change terminals."),
    Q("How long does it take to get out of Delhi Airport?", "Usually 45 to 90 minutes after landing, depending on queues and baggage."),
    Q("How much is a taxi from Delhi Airport to a hotel?", "We quote it to your exact address and time. For a whole day in the city, a sedan costs ₹2,000 for 8 hours and 80 km."),
    Q("Can I book a pickup at 3 am?", "Yes, day and night, with advance booking."),
    Q("What if my flight is delayed?", "We follow the flight number and move the pickup. Please also send a short message when you know about a delay."),
    Q("Where will I meet the driver?", "At the point named in your confirmation, normally outside the arrivals exit. Message him when you have your bags."),
    Q("Is it safe to take a taxi at night in Delhi?", "Choose a car booked in advance, check the number plate and share your trip with someone. Do not follow people who approach you in the hall."),
    Q("Can I pay in dirhams?", "Please plan to pay in rupees. We tell you the accepted payment methods when you book."),
    Q("Can I go directly from the airport to the Taj Mahal?", "Yes. Agra is about 230 km away. Do not plan it for a Friday, when the monument is closed."),
    Q("Do you provide a name board?", "Yes, on request. Tell us the name when you book."),
    Q("Is there a metro from Terminal 3?", "Yes, the Airport Express line runs to New Delhi station. It does not run all night."),
    Q("How early should I be at the airport for a flight to Dubai?", "Three hours before departure at the terminal, four in holiday periods or fog season."),
    Q("Do I need an e-Arrival Card for India?", "Foreign passport holders and OCI card holders should complete it online before landing. Indian passport holders do not need it."),
    Q("Can one car take seven people with bags?", "For seven people with suitcases, a Tempo Traveller or two cars are more comfortable than one Innova Crysta."),
    Q("Can I keep the same driver for my whole trip?", "Yes, if you book the trip as one plan. For short city transfers, the driver may change."),
    Q("What if I cannot find the driver?", "Stay at the exit, call the driver and then our office at +91-9792-000-555. Do not leave with someone else."),
    Q("Can you pick up from Sharjah or Abu Dhabi flights as well?", "Yes. We need the flight number and landing time, whatever city you leave from."),
  ],
}
