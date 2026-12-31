import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type IePage } from "./shared"

// Checked 31 December 2026. Return fares ₹6,048 / ₹7,371 / ₹9,576 and one way ₹4,284 are the published Agra fares.
// Two-day fares: 540 km x rate (11 / 14 / 16 / 22) + 2 x ₹500. Monument fees come from travel guides, not ASI: RECHECK in 2027. Ramadan 2027 about 8 Feb to 9 Mar.
// Euro figures: €1 = ₹99.35 (src/lib/fx.tsx).
export const tajMahal: IePage = {
  slug: "delhi-to-taj-mahal-taxi",
  navTitle: "Delhi to Taj Mahal taxi",
  navNote: "Day trip and sunrise plans, 2027 cab fares in euro, ticket price, Friday closing and what to wear",
  metaTitle: "Delhi to Taj Mahal Taxi 2027: Day Trip Fare in Euro",
  metaDescription: "Delhi to Taj Mahal taxi for Irish visitors: same-day return from ₹6,048 (€61), 2027 cab rates, ticket price, opening times, sunrise plan and Agra Fort.",
  h1: "Delhi to Taj Mahal Taxi",
  h1Tagline: "Agra Day Trip by Private Cab",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "delhi to taj mahal taxi",
  ctaHeading: "Get your Taj Mahal cab fare",
  intro: "The Taj Mahal is not in Delhi, and that surprises many people who have just booked a flight from Dublin. It stands in Agra, a drive of about four hours. A **Delhi to Taj Mahal taxi** takes you from your hotel door to the monument and back on the same day, with your own driver and no train to catch. Here are the fares, the timings and the small rules that decide whether the day goes well.",
  quick: {
    q: "How much is a taxi from Delhi to the Taj Mahal?",
    a: "A same-day return by sedan starts at **₹6,048 (€61) for the car**, an Ertiga at **₹7,371 (€74)** and an Innova Crysta at **₹9,576 (€96)**. One way by sedan starts at **₹4,284 (€43)**. The Taj Mahal ticket for a foreign visitor is a separate **₹1,300 (€13)** with the mausoleum. The gates are **closed on Fridays**.",
  },
  hero: img("/tour-photos/taj-mahal-agra-couple-in-the-gardens.jpg", 1280, 853, "In the Taj Mahal gardens", "Couple in sunglasses smiling in the gardens with the white dome of the Taj Mahal behind them"),
  sections: [
    S("Delhi to Taj Mahal taxi fare 2027",
      table(
        ["Trip", "Sedan, up to 4", "Ertiga, up to 6", "Innova Crysta, up to 6"],
        [
          ["Same-day return", "₹6,048 (€61)", "₹7,371 (€74)", "₹9,576 (€96)"],
          ["Two days, night in Agra", "₹6,940 (€70)", "₹8,560 (€86)", "₹9,640 (€97)"],
          ["One way, drop in Agra", "from ₹4,284 (€43)", "on request", "on request"],
        ],
        "Starting fares for one car. Two-day figures assume 540 km. Not included: toll, parking, state tax, GST."
      ),
      "Look at the first two lines again. A second day adds only **₹892 (€9) in a sedan**, because the distance is nearly the same. If you can spare the night, you pay a little more for the cab and see the marble at sunset and again at dawn.",
      "Expressway tolls are paid by the driver through an electronic tag. We list the individual plazas on the page about [Delhi to Agra toll charges](/delhi-to-agra-toll-charges)."
    ),
    S("What the whole day costs per person",
      table(
        ["Who travels", "Taxi", "Taj Mahal and Agra Fort tickets", "Total", "Each"],
        [
          ["One person, sedan", "₹6,048", "₹1,900", "₹7,948 (€80)", "€80"],
          ["Two people, sedan", "₹6,048", "₹3,800", "₹9,848 (€99)", "€50"],
          ["Four people, Innova Crysta", "₹9,576", "₹7,600", "₹17,176 (€173)", "€43"],
        ],
        "Tickets counted at ₹1,300 for the Taj Mahal with mausoleum and ₹600 for the fort on the same day. Tolls, tax, lunch and a guide are not included."
      ),
      "Solo travellers feel the price of the car most. If you meet other guests at your hotel who want to go on the same date, share the cab. We do not mind who sits in it, as long as we know the number of people."
    ),
    S("How far is the Taj Mahal from Delhi?",
      "**The Delhi to Taj Mahal distance is about 230 km**, a little less than Dublin to Cork. By car, count on **about four hours**, or a little less if you start before the city wakes up.",
      table(
        ["Pickup point", "Distance to the Taj Mahal", "Usual time"],
        [
          ["Noida", "about 200 km", "3 to 3½ hours"],
          ["South Delhi", "about 225 km", "3½ to 4 hours"],
          ["Connaught Place", "about 230 km", "4 hours"],
          ["Delhi airport or Aerocity", "about 235 km", "4 to 4½ hours"],
          ["Gurugram", "about 240 km", "4 to 4½ hours"],
        ]
      ),
      "The first 40 minutes decide everything. Leave central Delhi at 5:30 am and you float through. Leave at 8:30 am and you may need an hour and a half just to reach the start of the expressway."
    ),
    {
      ...S("Delhi to Taj Mahal day trip: a plan by the clock",
        table(
          ["Clock", "Where you are"],
          [
            ["5:30 am", "Cab at your hotel. Bring a pillow"],
            ["7:45 am", "Tea and toilets at a service area on the expressway"],
            ["9:45 am", "Agra. The guide joins you if you booked one"],
            ["10:00 am", "Inside the Taj Mahal"],
            ["12:45 pm", "Lunch in an air-conditioned restaurant"],
            ["2:00 pm", "Agra Fort"],
            ["3:30 pm", "Marble workshop, sweets or the riverside garden"],
            ["4:30 pm", "Start of the drive back"],
            ["9:00 pm", "Your hotel in Delhi"],
          ]
        ),
        "It is a day of fifteen hours, of which about eight are on the road. That sounds like a lot. In practice most guests sleep on the way there and look at photos on the way back. What spoils it is adding too much: two monuments and a good lunch are a full programme."
      ),
      photo: img("/tour-photos/agra-fort-gate-couple-on-the-ramp.jpg", 1400, 1050, "On the ramp of Agra Fort", "Couple in light summer clothes leaning on a red sandstone wall at Agra Fort under a blue sky"),
    },
    S("Taj Mahal sunrise tour from Delhi",
      "The first hour after opening is the quietest and, for many, the most beautiful. The stone goes from grey to pink to cream. You have two ways to be there.",
      ol(
        "**Drive through the night.** The taxi leaves Delhi at about 2:30 am. You arrive before the gates open and are back in Delhi by mid-afternoon. It saves a hotel but costs you a night's sleep.",
        "**Sleep in Agra.** Drive down after lunch the day before, watch sunset from the garden across the river, and walk to the gate in the morning. This is what we suggest to most guests."
      ),
      "From mid-December to the end of January we advise against the night drive. Fog on the expressway can bring the traffic down to walking pace, and the dome itself may stay hidden until ten. In those weeks a late-morning visit is the better bet."
    ),
    S("Taj Mahal opening times and Friday closing",
      "Entry starts **30 minutes before sunrise**, and the monument closes **30 minutes before sunset**. Here is what that means in four typical months:",
      table(
        ["Month", "Sun rises at about", "Sun sets at about", "Best arrival by taxi"],
        [
          ["January", "7:10 am", "5:45 pm", "10:00 am, after the fog"],
          ["April", "6:00 am", "6:40 pm", "6:00 am, before the heat"],
          ["July", "5:35 am", "7:15 pm", "7:00 am, or after rain"],
          ["October", "6:20 am", "5:50 pm", "6:30 am or 3:30 pm"],
        ],
        "Rounded times for Agra."
      ),
      "**Is the Taj Mahal closed on Friday?** Yes, every week, because the mosque inside the grounds is used for prayers. Look at your calendar before you pay for anything in Agra. If Friday is your only day, swap it with a day in Delhi or Jaipur. The gates can also shut for a few hours when a president or prime minister visits, and that is announced late."
    ),
    S("Taj Mahal ticket price for Irish visitors",
      table(
        ["Ticket", "Foreign visitor", "In euro"],
        [
          ["Entry to the gardens and platform", "₹1,100", "€11"],
          ["Extra for the main mausoleum", "₹200", "€2"],
          ["Agra Fort", "₹650, or ₹600 on the day of your Taj visit", "about €6"],
          ["Fatehpur Sikri", "₹610", "€6"],
          ["Children under 15", "Free with proof of age", "€0"],
        ],
        "Prices reported by travel guides in late 2026. Check the official ticket site for the day of your visit."
      ),
      "Do you need the extra ₹200? Yes, if this is your only visit. Without it you see the outside and walk the garden, but you cannot step into the chamber under the dome.",
      "Buy on the official Archaeological Survey of India website the night before. A foreign card sometimes fails there, so keep cash or a second card for the counter. Each ticket is valid for about three hours inside. If your family holds **OCI cards**, take them along, and ask at the counter which rate applies."
    ),
    {
      ...S("Which gate should the taxi take you to?",
        "Petrol and diesel cars are not allowed near the monument, to protect the marble from smoke. Your driver stops at a parking area, and electric carts or a walk of ten to fifteen minutes cover the rest.",
        ol(
          "**East Gate:** the usual choice when you come from Delhi on the expressway. Easy parking, many hotels.",
          "**West Gate:** closer to Agra Fort and the old town, often busier in the morning.",
          "**Your meeting point:** take a photo of the parking sign and save the driver's number before you leave the car."
        ),
        "Inside, both paths lead to the same forecourt and to the **Great Gate**, a red building that hides the Taj until the last step. Stop there for a moment. It is the best surprise of the day, and people behind you will wait."
      ),
      photo: img("/guest-photos/taj-mahal-gate-agra-tour-group.jpg", 1200, 900, "Visitors in front of the Great Gate", "Group of travellers standing before the red sandstone Great Gate of the Taj Mahal"),
    },
    S("What to wear to the Taj Mahal and what to leave in the cab",
      "Nobody checks a **Taj Mahal dress code** at the gate. Still, people are buried here and others pray next door, so covered shoulders and knees are polite, and light cotton keeps you cooler than bare skin in the sun. Wear shoes that slip off, or use the covers that come with your ticket when you climb onto the marble.",
      table(
        ["Take with you", "Leave in the taxi"],
        [
          ["Passport and ticket", "Food, sweets and chewing gum"],
          ["Phone and small camera", "Tripod, drone, large lenses"],
          ["Water bottle", "Cigarettes, lighter, vape"],
          ["Hat, sunglasses, sun cream", "Pocket knife and tools"],
          ["Small shoulder bag", "Rucksack and shopping"],
        ]
      ),
      "Men and women queue separately for the body check. If you travel as a couple, agree on where to meet on the other side. Irish skin and an Indian April do not mix well, so put on sun cream before you leave the car."
    ),
    {
      ...S("Inside the Taj Mahal: what you will see",
        "Most photos show the outside, so visitors often ask what is **inside the Taj Mahal**. The answer is one tall, dim room with eight sides. In the middle stand two stone memorials behind a screen of carved marble, cut so finely that light falls through it like lace.",
        "The real graves lie in a plain room below and are not open. You walk around the screen in one direction, in near silence, and you are outside again after five to ten minutes. Photography is not allowed in the chamber.",
        "Take longer over the outer walls. The flowers are not painted. Thin pieces of coloured stone were cut to shape and set into the marble, and a single blossom can hold dozens of them. Shine your phone light on one and the red ones glow."
      ),
      photo: img("/tour-photos/taj-mahal-agra-guest-touching-marble-inlay.jpg", 1400, 788, "Carved flowers on the marble wall", "Visitor beside large carved marble flowers on a wall of the Taj Mahal"),
    },
    S("Taj Mahal history: who built it, and why?",
      "**Who built the Taj Mahal?** Shah Jahan, the fifth Mughal emperor. **Why was the Taj Mahal built?** As a tomb for Mumtaz Mahal, the wife he had lost in 1631, shortly after she gave birth to their fourteenth child. Work began about a year later and went on for some twenty years, with thousands of masons, carvers and elephants.",
      "The story ends sadly. Shah Jahan was locked up by his own son in Agra Fort and could look at the tomb only from a distance, across a bend in the river. When he died, he was placed beside Mumtaz. His memorial is the one thing in the building that breaks the perfect symmetry.",
      "If you have been to **Newgrange**, you know a tomb that is about 4,800 years older and just as clever with the light at dawn. It is a nice comparison to make while you wait for the sun."
    ),
    S("Taj Mahal facts for the drive",
      table(
        ["Question", "Answer"],
        [
          ["Where is the Taj Mahal?", "Agra, Uttar Pradesh, beside the Yamuna river"],
          ["How tall is it?", "About 73 metres, some 14 metres taller than Liberty Hall in Dublin"],
          ["What is it made of?", "Brick, covered with white marble from Rajasthan"],
          ["Is it one of the Wonders of the World?", "Yes, on the list of New Seven Wonders chosen in 2007"],
          ["Since when is it a World Heritage Site?", "1983"],
          ["Why do the towers lean?", "They tilt slightly outward, so that they would fall away from the tomb"],
        ]
      ),
      "Read these out in the cab if you travel with children. Then let them count how many turn out to be visible: the leaning towers are the favourite."
    ),
    S("Taj Mahal photos: five places to stand",
      ol(
        "**Under the arch of the Great Gate**, with the dark frame around the white dome.",
        "**At the long pool**, low down, for the reflection. Early, before the wind.",
        "**At the raised pond halfway**, where you find the bench on which **Princess Diana** sat alone in February 1992. There is usually a queue.",
        "**By the red building on the east side**, for a view from the corner with trees.",
        "**Across the river in Mehtab Bagh**, at sunset and with few people."
      ),
      "Men with cameras will offer to take your picture. It is your choice, but fix the price and the number of photos first. Your phone and a friendly stranger do the same job. Strong colours, such as red, yellow or green, look better against the marble than white or beige."
    ),
    {
      ...S("Agra Fort and other things to do in Agra",
        table(
          ["Place", "Time needed", "Why go"],
          [
            ["Agra Fort", "1½ hours", "Red walls outside, marble palaces inside, view to the Taj"],
            ["Itimad-ud-Daulah, the \"Baby Taj\"", "45 minutes", "Small, calm, with the finest stone patterns"],
            ["Mehtab Bagh", "45 minutes", "Garden opposite the Taj, best before sunset"],
            ["Fatehpur Sikri", "2 hours and 80 km of driving", "Deserted royal town of red stone"],
            ["Old market lanes", "1 hour", "Spices, shoes and petha, a sweet made from pumpkin"],
          ]
        ),
        "On a day trip choose **one** of these after the Taj Mahal. The fort is the natural partner. If crowds tire you, take the Baby Taj instead: you may share it with a gardener and some parrots."
      ),
      photo: img("/tour-photos/itimad-ud-daulah-agra-guests-on-the-garden-path.jpg", 1400, 933, "The Baby Taj", "Four friends on a wide stone path leading to a small marble tomb with four towers, the Baby Taj in Agra"),
    },
    {
      ...S("Fatehpur Sikri: is the detour worth it?",
        "Emperor Akbar built a capital here around 1571 and gave it up after about fifteen years. What is left is a whole palace town without shops or traffic. It lies 40 km west of Agra, **on the road to Jaipur**.",
        "That tells you when to go. If the taxi continues to Jaipur, it is a perfect stop. If you return to Delhi the same evening, it adds two hours of driving in the wrong direction, and we would leave it out. Men near the car park may say that a guide is compulsory. It is not."
      ),
      photo: img("/tour-photos/fatehpur-sikri-panch-mahal-guests-with-driver-guide.jpg", 1400, 1867, "At Panch Mahal, Fatehpur Sikri", "Group of guests in front of the five-storey Panch Mahal pavilion at Fatehpur Sikri"),
    },
    S("Taxi, train or bus from Delhi to the Taj Mahal?",
      table(
        ["Way", "Door to door, one way", "Good for", "Watch out"],
        [
          ["Private taxi", "about 4 hours", "Two or more people, luggage, own timing", "Traffic when leaving Delhi late"],
          ["Fast train", "about 3½ hours", "Solo travellers who like trains", "Tickets sell out, cabs needed at both ends"],
          ["Coach tour", "5 to 6 hours", "Tight budgets", "Many pickups, fixed stops at shops"],
        ]
      ),
      "The best-known **Delhi to Agra train** is the **Gatimaan Express**. It leaves Hazrat Nizamuddin station shortly after 8 am and takes about 1 hour 40 minutes. It does not run on Fridays, which suits the Taj. You still need a cab to the station, another in Agra and a third in the evening.",
      "A nice mix: go down by train, let our driver meet you at Agra Cantt station and return by road when you like. **Flights to Agra** exist from a few Indian cities, but from Delhi they make no sense for a day trip."
    ),
    S("The road to Agra: Yamuna Expressway",
      "The road has three lanes on each side and runs through flat farmland. Stops are possible only at the service areas, so say early if somebody needs a toilet. There you find coffee, toasted sandwiches, Indian breakfast and clean bathrooms.",
      "Drivers must keep to the speed limit, since cameras measure the time between toll plazas. A cab that promises Delhi to Agra in two and a half hours is a cab you should not enter. Seat belts are for the back seat as well.",
      "Before the last toll you may see signs for **Mathura and Vrindavan**, towns linked with Lord Krishna. A stop there takes three hours or more. It belongs in a two-day plan, not in a day trip."
    ),
    S("Which cab should you book for Agra?",
      table(
        ["Car", "Comfortable for", "Our view for the Agra road"],
        [
          ["Sedan (Dzire, Etios)", "2 or 3 adults", "Fine for a day trip with small bags"],
          ["Ertiga", "4 adults", "More room for legs, third row suits children"],
          ["Innova Crysta", "4 or 5 adults", "Softest ride, best for older guests"],
          ["Tempo Traveller", "9 or more", "Tall, with an aisle and big windows"],
        ]
      ),
      "The price table says \"up to\", and that is the legal number of seats, not the pleasant one. Eight hours on the road in one day are long for the person in the middle of a back seat. Four tall adults should not try it in a Dzire. Take the next size up and arrive in a good mood.",
      "Every car has air conditioning. If you feel sick on long drives, ask for the front seat and tell the driver to keep a steady speed."
    ),
    S("What the taxi fare includes, and what it does not",
      table(
        ["In the starting fare", "Paid on top"],
        [
          ["The car for your group only", "Expressway toll and parking"],
          ["Driver and fuel", "State tax and GST"],
          ["Pickup at one address in Delhi", "Monument tickets and guide"],
          ["Agreed stops in Agra", "Food, drinks and tips"],
          ["Return to Delhi, if booked", "Extra kilometres and hours beyond the quote"],
        ]
      ),
      "Two questions save the most trouble: how many kilometres are in the price, and until what hour does the day run? Have both answers in the message before you pay the advance. If you add Fatehpur Sikri on the spot, the day becomes 80 km longer, and it is fair that the bill changes too."
    ),
    S("Two days by taxi: Taj Mahal at sunset and sunrise",
      h3("Day one"),
      "Leave Delhi at 10 am, after the office traffic. Eat lunch on the way or at the hotel in Agra. At 3 pm visit the fort while the walls glow in the afternoon sun. From there it is a short ride over the river to Mehtab Bagh, where you see the back of the Taj Mahal across the water as the day ends.",
      h3("Day two"),
      "Be at the East Gate before opening time and spend two and a half hours inside. Go back for a late breakfast and a shower. Stop at the Baby Taj at about 11 am, then start for Delhi or Jaipur after lunch.",
      "This plan has no alarm at four, no driving in the dark and three different views of the same building. It is the version most guests wish they had chosen when they meet the day-trippers at noon."
    ),
    S("Seven mistakes to avoid on a Taj Mahal trip",
      ol(
        "Booking the monument for a Friday.",
        "Leaving Delhi after 8 am and blaming the taxi for the traffic.",
        "Forgetting the passport at the hotel.",
        "Planning a flight home on the evening of the day trip. One slow lorry can cost you the plane.",
        "Carrying a big rucksack to the gate and walking back to the car with it.",
        "Trying to fit the Taj, the fort, Fatehpur Sikri and shopping into one day.",
        "Skipping water in the heat because toilets are few. There are toilets near the entrance, so drink."
      )
    ),
    S("Straight from Delhi airport to the Taj Mahal",
      "Some guests land from Dublin and want to see the Taj first, before the big city. It works if you land between midnight and noon and have slept on the plane. Drop your bags at a hotel in Agra, rest, and visit when the light turns gold.",
      "It does not work if you land at 7 pm, or if you plan the monument for the same Friday. For the pickup itself, see the [Delhi airport taxi from Ireland](/en-ie/delhi-airport-taxi-from-ireland)."
    ),
    S("One night in Agra: hotels near the Taj Mahal",
      table(
        ["Area", "Character", "For whom"],
        [
          ["Taj East Gate Road", "Modern hotels, close to the entrance", "Sunrise visitors"],
          ["Taj Ganj", "Guest houses, roof cafés with a view", "Backpackers and students"],
          ["Fatehabad Road", "Large hotels with pool and parking", "Families and groups"],
          ["Cantonment", "Green and quiet, further away", "People with an early train"],
        ]
      ),
      "Be careful with the words \"Taj view\". It can mean a full window or a white dot between two water tanks. Look at guests' photos of the actual room. In Taj Ganj the lanes are narrow, so the cab stops at the edge and you walk the last few minutes.",
      "You do not have to find a room for the driver. The daily allowance in your fare covers food and a bed."
    ),
    S("Taj Mahal at night",
      "On the full moon, two nights before it and two nights after it, small groups may enter for half an hour in the evening. Fridays and the month of Ramadan are left out, which in 2027 means from about 8 February to 9 March. Travel guides give ₹750 (about €8) for a foreign visitor.",
      "Is it magic? On a clear autumn night, yes. In winter mist you may stand in front of a grey wall of air. You look from the entrance side and do not go up to the tomb. So treat it as an extra and keep a daytime ticket as your main visit. You need a night in Agra for it, and the tickets are sold a day ahead."
    ),
    S("Best time to visit the Taj Mahal",
      table(
        ["Season", "Weather in Agra", "Honest advice"],
        [
          ["October to mid-December", "15 to 32°C, dry", "Top choice, book the cab early"],
          ["Mid-December to January", "7 to 20°C, fog", "Visit late in the morning, allow extra time"],
          ["February and March", "12 to 32°C, flowers", "Lovely, with a festival crowd at Holi"],
          ["April to June", "Up to 45°C", "Be at the gate at opening, leave by 9:30 am"],
          ["July to September", "Hot, showers", "Green gardens, fewer visitors, bring a poncho"],
        ]
      ),
      "Irish school holidays do not fit India's best season very well. The October mid-term break is the exception and ideal for Agra. For Christmas, plan two days instead of one, so that fog cannot take the whole visit from you.",
      "**Best time of day:** opening time for calm, late afternoon for warm light. Avoid 11 am to 2 pm in the hot months, and avoid weekends if you can."
    ),
    S("Guides, shops and a polite no",
      "A licensed guide makes sense for the first visit. Ask to see the badge, agree the price for the group and the length, and say that you do not want to go shopping. A good guide needs about two hours.",
      ol(
        "**\"Free\" shoe covers, bottles or photos** at the gate are rarely free.",
        "**\"The ticket office is closed\"** is a story. Walk to the counter and look.",
        "**Marble shops** show real craft, but prices start high. Real marble inlay does not scratch with a key, soapstone does. Let the seller test it.",
        "**Camel and horse carts** quote per person at the end. Ask first, or take the electric cart."
      ),
      "Tell our driver in the morning which shops you want, or that you want none. No visit to a shop is part of the fare."
    ),
    S("Taj Mahal with children, parents or a wheelchair",
      "**Children** enjoy the space more than the history. Give them a job: count the leaning towers, find a parrot, spot the bench. Prams can go through the garden but not onto the platform. Take snacks for the car, because food is not allowed inside.",
      "**Older visitors** should ask for the electric cart from the car park and rest on the garden benches. The walk from the gate to the tomb is about 300 metres on flat stone. The mausoleum itself has steep steps.",
      "**Wheelchairs** can usually be borrowed near the entrances against a deposit, and there are ramps in the gardens. Bringing your own? Give us its folded size, and we pick a car with enough boot space and an easy step in."
    ),
    {
      ...S("Taj Mahal tour from Delhi for groups",
        "Colleges, choirs, GAA clubs and big families travel better in one vehicle. From nine people upward a **Tempo Traveller** costs less per seat than several cars, and nobody gets lost between two toll plazas. Seats, routes and advice for organisers are under [India group tours by minibus](/en-ie/india-group-tour-minibus-hire).",
        fleetTable("ie", [1, 2], "Daily hire in 2027 with 250 km and ₹500 for the driver, €1 at about ₹99.35. Agra and back is about 460 km, so ask for the exact day-trip price. Toll, parking and taxes are separate."),
        "Buy all tickets online in one go and bring a printed list of names and passport numbers. Agree on a meeting time at the vehicle that is fifteen minutes earlier than you really need. Vehicles are shown on the [Delhi to Agra Tempo Traveller](/delhi-to-agra-tempo-traveller) page."
      ),
      photo: img("/tour-photos/taj-mahal-agra-large-group-at-the-gardens.jpg", 841, 561, "A tour group at the Taj Mahal", "Around twenty travellers standing and sitting close together with the Taj Mahal right behind them"),
    },
    S("Going on from Agra: Jaipur, Ranthambore or Varanasi",
      "Many trips do not turn back at the Taj Mahal. The same taxi can take you onward:",
      ol(
        "**Jaipur, 240 km:** five to six hours with Fatehpur Sikri on the way. Together with Delhi it forms the [Golden Triangle](/en-ie/golden-triangle-tour-from-ireland).",
        "**Ranthambore, about 270 km:** a long half day, then a tiger safari the next morning.",
        "**Gwalior, 120 km:** a huge hill fort and very few tourists.",
        "**Varanasi:** too far for one comfortable day by road. Take a train or a flight from here.",
        "**The mountains:** go back to Delhi first, then north with a [Delhi to Rishikesh taxi](/en-ie/delhi-to-himalayas-rishikesh-taxi)."
      ),
      "If you plan more than two days, a day rate is better value than single trips. You find the full list under [private taxi in India for Irish visitors](" + HUB + ")."
    ),
    S("How to book a Taj Mahal taxi from Ireland",
      ol(
        "Choose a date that is not a Friday, and a second date in reserve if you travel in fog season.",
        "Send us the hotel, the number of people and the start time on [WhatsApp](" + WA + ").",
        "Say what you want: day trip, sunrise, night in Agra or onward to Jaipur.",
        "Compare our written price with this page and ask what is not included.",
        "Confirm with 15% of the fare. The driver's name and car number follow before the trip."
      ),
      "Have you got your entry papers yet? Read how the [India visa from Ireland](/en-ie/india-visa-from-ireland) works and what it costs. You will need the passport at the Taj Mahal gate too, so do not leave it in the hotel safe in Delhi."
    ),
  ],
  faqs: [
    Q("Is a Delhi to Taj Mahal day trip realistic?", "Yes. Leave at about 5:30 am and you are back at around 9 pm, with some three hours at the Taj Mahal and time for the fort."),
    Q("How long does it take from New Delhi to the Taj Mahal by car?", "About four hours including a short break, a little more from Gurugram or the airport."),
    Q("What is the cheapest cab from Delhi to the Taj Mahal?", "The sedan, from ₹6,048 (€61) for the return trip on one day. Shared by three, that is about €20 each before tolls and tickets."),
    Q("Is the Taj Mahal ticket part of the taxi price?", "No. You buy it online or at the counter, so you always pay the official rate."),
    Q("On which day is the Taj Mahal closed?", "On Friday. All other days are open, including Sundays and most public holidays."),
    Q("What time does the Taj Mahal open?", "Half an hour before sunrise. That means about 5 am in June and about 6:40 am in January."),
    Q("How long do you need at the Taj Mahal?", "Two to three hours. One hour is enough only for the main photo and a quick look inside."),
    Q("Is it better to visit at sunrise or sunset?", "Sunrise is calmer. Sunset light is warmer but the gardens are fuller, and the gates close before the sun is down."),
    Q("Does the driver come into the monument with us?", "No, the driver waits with the car. For explanations inside, book a licensed guide."),
    Q("Can we leave suitcases in the car?", "Yes, they stay locked in the boot while the driver waits. Keep passports, money and electronics with you."),
    Q("Are mobile phones allowed in the Taj Mahal?", "Yes, phones and small cameras are allowed in the grounds. In the main chamber you may not take pictures."),
    Q("Can I wear shorts at the Taj Mahal?", "Nobody will send you away, but clothes that cover the knees are more respectful and protect you from the sun."),
    Q("Is there a direct bus from Delhi to the Taj Mahal?", "There are coaches to Agra. They stop at a bus stand, and you need a local ride from there."),
    Q("Can we fly from Dublin to the Taj Mahal?", "There is no direct flight. You fly to Delhi with one change and continue by road or rail."),
    Q("What is the difference between Agra Fort and the Red Fort?", "Agra Fort is in Agra, the Red Fort is in Delhi. Both are Mughal, and Agra Fort has the better preserved palaces."),
    Q("Is Agra worth more than one day?", "One night is ideal: sunset from the river garden, the Taj Mahal at opening time and the fort before lunch."),
    Q("Where can we eat in Agra?", "Hotels and restaurants on Fatehabad Road serve mild Indian and simple Western dishes. Tell the driver if you prefer something local."),
    Q("Can I change the plan during the day?", "Small changes are fine. If a new stop adds distance or hours, ask our office for the extra cost before you agree."),
    Q("Is the trip safe for a woman travelling alone?", "Many solo travellers do it. We send the driver's name and number plate beforehand, so you can pass them on to someone at home."),
    Q("Can the taxi drop us in Agra and not return?", "Yes. A one-way sedan starts at ₹4,284 (€43)."),
    Q("What happens if the expressway is closed by fog?", "We start later or use the older highway, which takes longer. Stay in contact with us the evening before."),
    Q("How early should we book?", "Two or three days is enough in most months. For October, Christmas and New Year, book two weeks ahead."),
  ],
}
