import type { InternationalPage } from "@/src/data/internationalPages"
import { fleetTable } from "./fleet"
import { p, h3, ul, ol, table, localRates, EN_RATES, WA } from "./helpers"

// Checked 31 December 2026. e-Tourist Visa fee: Ireland row of the fee list on indianvisaonline.gov.in. Keyword data: Keyword Planner, location Ireland.
// €1 = ₹99.35 (same as src/lib/fx.tsx). Trip fares: km x published rate (min. 250 km a day) + ₹500 driver allowance a day.
export const enIE: InternationalPage = {
  locale: "en-IE",
  code: "ie",
  country: "Ireland",
  short: "Ireland",
  flag: "🇮🇪",
  lang: "en",
  inlineLinks: true,
  related: ["en-GB", "fr-FR", "de-DE", "en-AU"],
  h1: "Private Taxi in India",
  h1Tagline: "With Driver for Irish Visitors",
  h1Stacked: true,
  metaTitle: "Private Taxi in India from Ireland 2027: Car with Driver",
  metaDescription:
    "Private taxi in India with driver for Irish visitors: Delhi airport pickup, Agra, Jaipur and Punjab, 2027 cab rates in euro, e-visa fee and weather.",
  metaDescriptionShort: "Delhi taxi with driver, cab rates in euro and trip advice for Irish visitors",
  primaryKeyword: "private taxi India",
  secondaryKeywords: [
    "taxi in India", "India taxi service", "cab service India", "private driver India", "car with driver India", "driver in India", "Delhi airport taxi",
    "Delhi to Agra taxi", "Delhi to Jaipur taxi", "Golden Triangle India", "India holidays from Ireland", "India visa Ireland", "Dublin to Delhi flights",
    "time difference Ireland and India", "group tours to India",
  ],
  intro:
    "Flying from Dublin, Cork or Shannon? Book a **private taxi in India** with a driver for the airport, one day in Agra or your whole holiday. Your cab fare is written down before you travel. Search above or [send your plan on WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "India taxi service for visitors from Ireland",
      blocks: [
        p("**Go India Cab runs private taxis with drivers from Delhi.** We send a car and a driver to the airport, to your hotel, or to the door of the family you are visiting. You can hire the cab for one transfer, for a day of sightseeing, or for two weeks through Rajasthan and the hills."),
        p("The car is yours alone for the time you book. Nobody else shares it, and nobody rushes you from stop to stop. You choose the towns and the hotels. Our driver looks after the road, the parking and the toll plazas."),
        p("We do not sell flights, hotel rooms or guide services. That keeps the bill simple: you pay for a taxi with a driver, and you can compare our fare with any other cab service in India line by line."),
      ],
    },
    {
      kind: "other",
      heading: "India taxi price: 2027 cab rates in euro",
      blocks: [
        p("This is our full taxi rate list for trips outside Delhi. A day on the road is counted as at least 250 km, plus ₹500 for the driver's food and bed."),
        fleetTable("ie", [7, 14], "2027 rates per vehicle, not per person. €1 is about ₹99.35 (25 December 2026). Tolls, parking, state tax and GST are extra."),
        p("Look at the price per head before you choose. Two people in a sedan pay about €16 each for a day. Four friends in an Innova Crysta pay about €11 each. A dozen seats cost more per day, yet ten people sharing a Tempo Traveller pay only about €6 each."),
        p("The euro figure moves with the exchange rate. The rupee fare in your written quote does not."),
      ],
    },
    {
      kind: "other",
      heading: "What your cab fare covers",
      blocks: [
        table(
          ["Item", "In the fare?", "What to know"],
          [
            ["Car, fuel and driver", "Yes", "For the agreed kilometres and days"],
            ["Driver's meals and bed", "Yes, as ₹500 a day", "You do not book a room for the driver"],
            ["Road tolls", "Extra", "Paid as charged on the route"],
            ["Parking", "Extra", "Small amounts at forts, markets and hotels"],
            ["State entry tax", "Extra", "Applies when the taxi crosses into another state"],
            ["GST", "Extra", "Shown as its own line in the quote"],
            ["Monument tickets and guides", "No", "You pay these yourself at the gate"],
          ],
          "Ask for every line in writing before you pay the advance, whichever taxi company you use."
        ),
        p("To see how tolls build up on a real trip, read our list of [Delhi to Agra toll charges](/delhi-to-agra-toll-charges)."),
      ],
    },
    {
      kind: "why",
      heading: "Why hire a private driver in India?",
      blocks: [
        ol(
          "**You do not have to drive.** Traffic is dense, signs vary by state, and cattle and carts use the same road as lorries.",
          "**One driver for the whole trip.** The same person knows your plan, your luggage and your pace.",
          "**The price is settled first.** There is no bargaining at the kerb after a long flight.",
          "**Door to door.** The taxi picks you up at the hotel and waits while you visit.",
          "**Room for your bags.** Cases stay with the car, not on your shoulder in a crowded station.",
          "**Help in English.** Our team answers calls and WhatsApp messages at any hour."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Dublin to Delhi flights and your airport taxi",
      blocks: [
        p("Most trips from Dublin to Delhi involve one change of plane, often in the Gulf, Istanbul or a European hub. Total travel time is commonly between 13 and 20 hours, depending on the wait. From Cork or Shannon you may need an extra hop. Schedules change each season, so check the airline before you plan the first day."),
        p("Many of these flights land in Delhi late at night or before dawn. This is when a **Delhi airport taxi** booked from home is most useful. With your flight number, our desk can see a delay as it happens and move the pickup."),
        ol(
          "In the three days before landing, complete the free e-Arrival Card online. Our [India e-Arrival Card guide](/blog/india-e-arrival-card) shows each step.",
          "Clear immigration with your passport and printed visa approval.",
          "Pick up your cases and get some rupees for the first day.",
          "Message us on WhatsApp. We send the driver's name, phone number and car number.",
          "Check the number plate, then get in."
        ),
        p("The drive to central or south Delhi usually takes 30 to 60 minutes. You can also skip the city and go straight on: see the [Delhi airport to Agra taxi](/delhi-airport-to-agra-taxi) and the [Delhi airport to Jaipur taxi](/delhi-airport-to-jaipur-taxi). Fares, meeting point and night arrivals are explained in our guide to the [Delhi airport taxi from Ireland](/en-ie/delhi-airport-taxi-from-ireland)."),
      ],
    },
    {
      kind: "other",
      heading: "Time difference between Ireland and India",
      blocks: [
        p("**The time in India is 5½ hours ahead of Irish time in winter and 4½ hours ahead in summer.** India time stays the same all year. Ireland moves to summer time on 28 March 2027 and back on 31 October 2027."),
        table(
          ["Time in Ireland", "India time, winter", "India time, summer"],
          [
            ["8:00 am", "1:30 pm", "12:30 pm"],
            ["12 noon", "5:30 pm", "4:30 pm"],
            ["6:00 pm", "11:30 pm", "10:30 pm"],
            ["10:00 pm", "3:30 am next day", "2:30 am next day"],
          ]
        ),
        p("Be careful with pickup dates. A flight that leaves Dublin on Friday afternoon may land in Delhi on Saturday morning. Always give us the **landing date in India**, not the day you leave home. Our taxi desk works around the clock, so you can message us in the evening Irish time."),
      ],
    },
    {
      kind: "other",
      heading: "India visa for Irish citizens",
      blocks: [
        p("**Yes, you need a visa for India with an Irish passport.** Most holidaymakers apply for the e-Tourist Visa online. The passport should be valid for at least six months, and an Irish passport card cannot be used for this trip."),
        table(
          ["e-Tourist Visa", "Official fee for Ireland"],
          [
            ["30 days, arriving April to June", "US$10"],
            ["30 days, arriving July to March", "US$25"],
            ["1 year", "US$40"],
            ["5 years", "US$200"],
          ],
          "Fee list on indianvisaonline.gov.in, read on 31 December 2026. A 3% bank charge is added."
        ),
        p("Apply only at **indianvisaonline.gov.in**. Many sites look official but add their own fee. For a paper visa, an OCI card or a question about your case, use the website of the Embassy of India in Dublin. Photo rules, OCI and every step are in our [India visa from Ireland](/en-ie/india-visa-from-ireland) guide."),
        p("We cannot apply for the visa on your behalf. We can send you a written booking for your taxi and route if you want one for your papers."),
      ],
    },
    {
      kind: "outstation",
      heading: "Delhi to Agra taxi for the Taj Mahal",
      blocks: [
        p("Agra is about 230 km from Delhi. By taxi on the Yamuna Expressway it takes around four hours each way, so a day trip is realistic if you leave early. Our sedan fare starts at **₹4,284 (€43) one way** and **₹6,048 (€61) for a return trip on the same day**."),
        table(
          ["Time", "A day trip to the Taj Mahal"],
          [
            ["5:30 am", "Taxi leaves your Delhi hotel"],
            ["9:30 am", "Arrive in Agra and visit the Taj Mahal"],
            ["12:30 pm", "Lunch near the monument"],
            ["2:00 pm", "Agra Fort"],
            ["4:00 pm", "Start back to Delhi"],
            ["8:30 pm", "Drop at your hotel"],
          ]
        ),
        p("**Taj Mahal opening times:** you can enter from half an hour before sunrise, and the last visitors leave half an hour before sunset. On Fridays it stays shut. **Taj Mahal ticket price:** foreign visitors pay ₹1,100, and ₹200 more to enter the main mausoleum."),
        p("If you would rather see it at sunrise, sleep in Agra the night before. The cab stays with you. Tickets, dress code and a full day plan are in our guide to the [Delhi to Taj Mahal taxi](/en-ie/delhi-to-taj-mahal-taxi). Compare fares on the [same-day return taxi to Agra](/delhi-to-agra-same-day-return-taxi) page, and the [best time to visit the Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi) page compares seasons."),
        h3("Three Taj Mahal facts to know before you go"),
        ul(
          "The emperor Shah Jahan had it built as a tomb for his wife Mumtaz Mahal in the 17th century.",
          "Petrol and diesel cars stop short of the gates. You finish on foot or in a small electric vehicle.",
          "Large bags and food are not allowed inside, so leave them in the locked taxi."
        ),
      ],
    },
    {
      kind: "outstation",
      heading: "Golden Triangle India tour by taxi",
      blocks: [
        p("The **Golden Triangle** links Delhi, Agra and Jaipur. The loop is roughly 720 km, and it suits a first visit because the drives are short enough to leave time for the sights."),
        table(
          ["Day", "Golden Triangle itinerary", "By road"],
          [
            ["1", "Delhi: Old Delhi, India Gate, Humayun's Tomb", "In the city"],
            ["2", "Delhi to Agra, Taj Mahal before sunset", "230 km, about 4 hours"],
            ["3", "Agra to Jaipur, stop at Fatehpur Sikri", "240 km, 5 to 6 hours"],
            ["4", "Jaipur: Amber Fort, City Palace, bazaars", "In the city"],
            ["5", "Jaipur to Delhi or the airport", "270 km, 5 to 6 hours"],
          ]
        ),
        p("For these five days the taxi costs about **₹16,250 (€164) in a sedan**, ₹20,000 (€201) in an Ertiga or ₹22,500 (€226) in an Innova Crysta. That is the total for the car. Avoid placing the Agra day on a Friday."),
        p("Day plans, ticket prices and the best 2027 dates are in our guide to the [Golden Triangle tour from Ireland](/en-ie/golden-triangle-tour-from-ireland). The [Golden Triangle taxi](/golden-triangle-taxi) page lists shorter and longer versions. With one more night you can add tigers: see the [Golden Triangle with Ranthambore cab](/golden-triangle-with-ranthambore-cab)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Rajasthan itinerary: two weeks by car with a driver",
      blocks: [
        p("For an **India 2 week itinerary**, Rajasthan is hard to beat by road. The towns are three to six hours apart, each with a fort or palace, and railway links between some of them are awkward."),
        table(
          ["Days", "Route by taxi", "Main reason to stop"],
          [
            ["1 to 2", "Delhi", "Rest, then a city tour"],
            ["3", "Delhi to Agra", "Taj Mahal and Agra Fort"],
            ["4 to 6", "Agra to Jaipur", "Amber Fort, City Palace, block printing"],
            ["7", "Jaipur to Pushkar", "Lake, temples, a quiet evening"],
            ["8 to 9", "Pushkar to Jodhpur", "Mehrangarh Fort and the blue lanes"],
            ["10 to 12", "Jodhpur to Udaipur via Ranakpur", "Marble temple, then the lakes"],
            ["13 to 14", "Udaipur to Delhi", "Two days by road, or fly"],
          ],
          "Fourteen taxi days cost about ₹45,500 (€458) in a sedan or ₹63,000 (€634) in an Innova Crysta, up to 3,500 km."
        ),
        p("The first two days are in Delhi, so you can take a cheaper local package there and start the outstation taxi on day three. If you fly home from Udaipur, the car still has to drive back. We show that cost in the quote so you can compare both options."),
        p("Routes for 7, 10 and 14 days, desert camps and festival dates are in our guide to a [Rajasthan tour with driver](/en-ie/rajasthan-tour-with-driver). Read more about each road: [Delhi to Jaipur cab](/delhi-to-jaipur-cab), [Delhi to Pushkar](/delhi-to-pushkar-cab-service), [Delhi to Jodhpur](/delhi-to-jodhpur-cab-service) and [Delhi to Udaipur](/delhi-to-udaipur-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi to Jaipur taxi: one day or two?",
      blocks: [
        p("Jaipur is about 270 km from Delhi, five to six hours each way by cab. You can do it in one day if you leave before 6 am, but half of that day is spent in the car. **Two days are better.** Arrive for a late lunch, see the City Palace, and climb to Amber Fort next morning before the heat."),
        p("A two-day return in a sedan comes to about ₹6,940 (€70), based on 540 km and two days of driver allowance. Extra sightseeing kilometres in the city are added at the same rate. If you only want to go one way, tell us, because the fare is worked out differently."),
      ],
    },
    {
      kind: "city",
      heading: "Taxi service in Delhi for sightseeing",
      blocks: [
        p("For a **Delhi tour**, book a cab by the hour. The driver drops you at each gate, parks and comes back when you call. These are the published packages:"),
        localRates(EN_RATES),
        p("A sedan for eight hours is about €20 and for ten hours about €24. A good first day starts with Humayun's Tomb while you are fresh. Continue to India Gate and Lodhi Garden, stop for lunch, then see Qutub Minar in the softer light. Keep Old Delhi for the second morning. Its lanes are too narrow for a car, so your taxi waits outside and you go in by cycle rickshaw."),
        p("Three places that need a plan: the Red Fort is closed on Mondays, Akshardham does not allow phones or cameras inside, and Jama Masjid closes to visitors at prayer times. See [cab service in Delhi](/cab-service-in-delhi) for more city packages."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi to Punjab taxi: Amritsar and family visits",
      blocks: [
        p("Many people living in Ireland have family in Punjab and go straight from Delhi airport to Jalandhar, Ludhiana, Chandigarh or Amritsar. A private taxi saves the change to a train or a second flight with heavy cases, and it stops at your own front door."),
        table(
          ["From Delhi to", "Distance", "Time by taxi"],
          [
            ["Chandigarh", "about 250 km", "4 to 5 hours"],
            ["Ludhiana", "about 297 km", "5 to 6 hours"],
            ["Jalandhar", "about 358 km", "6 to 7 hours"],
            ["Amritsar", "about 454 km", "7 to 8 hours"],
          ]
        ),
        p("In Amritsar, the **Golden Temple** never closes and there is no ticket. Cover your head, take off your shoes and wash your feet at the gate. The community kitchen serves a free meal to everyone. Our [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service) page has fares and stops. For village drops, night arrivals and parents who travel alone, see the [Delhi to Punjab taxi](/en-ie/delhi-to-punjab-taxi-from-ireland) guide."),
        p("After an overnight flight, bring something warm for the car in winter. Fog on the Punjab highway can be thick in late December and January, and the driver may wait for it to lift."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh, Shimla and the Himalayas by cab",
      blocks: [
        p("**Rishikesh** is about 240 km from Delhi, five to six hours by taxi. People come for yoga schools, river rafting and the evening prayer on the Ganges. A three-day trip costs about ₹9,750 (€98) in a sedan. **Haridwar** is on the way."),
        p("**Shimla and Manali** need more time. Allow a week for both, with a night on the way back if you have an early flight home. Seven days cost about ₹22,750 (€229) in a sedan or ₹31,500 (€317) in an Innova Crysta, up to 1,750 km. The larger car is worth the difference on long climbs."),
        p("**Dharamshala** and McLeod Ganj, home of the Dalai Lama's temple, are about 480 km from Delhi. Plan at least four or five days. For tigers closer to the capital, **Jim Corbett** National Park is around 250 km away."),
        p("Day plans, hill routes, yoga and rafting are in our guide to the [Delhi to Rishikesh taxi](/en-ie/delhi-to-himalayas-rishikesh-taxi)."),
        p("Compare the routes: [Delhi to Rishikesh cab](/delhi-to-rishikesh-cab), [Delhi to Shimla cab](/delhi-to-shimla-cab), [Delhi to Manali cab](/delhi-to-manali-cab), [Delhi to Dharamshala](/delhi-to-dharamshala-cab-service) and [Delhi to Jim Corbett](/delhi-to-jim-corbett-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Jodhpur, Udaipur or Pushkar: where to add a night",
      blocks: [
        p("**Jodhpur** is the choice for people who love forts. Mehrangarh stands on a cliff above the old town, and the houses below are painted blue. Give it two nights, because the drive from Jaipur takes most of a day. The taxi can reach the fort gate, but the old market is best on foot."),
        p("**Udaipur** is slower and greener, built around lakes. It suits the end of a trip. A boat ride before sunset and one morning in the City Palace are enough; the rest of the day can be free. On the road from Jodhpur, stop at the marble Jain temple in Ranakpur. Visitors who are not praying are usually let in from about midday, so there is no need to rush in the morning."),
        p("**Pushkar** is a small holy town around a lake. One night is plenty. Meat and alcohol are not served there, and photographs are not welcome at the bathing steps. Your driver parks outside the centre, and most hotels are a short walk away."),
        p("Short of time? Choose Udaipur if you will fly out, and Jodhpur if you will return to Delhi by car."),
      ],
    },
    {
      kind: "other",
      heading: "India in 10 days: which route should you choose?",
      blocks: [
        table(
          ["You want", "Best 10-day route by taxi", "Pace"],
          [
            ["Famous sights", "Delhi, Agra, Ranthambore, Jaipur", "Easy"],
            ["Forts and lakes", "Delhi, Agra, Jaipur, Udaipur, fly back", "Medium"],
            ["Mountains", "Delhi, Shimla, Manali, Chandigarh", "Slow roads"],
            ["Yoga and rivers", "Delhi, Agra, Haridwar, Rishikesh", "Easy"],
            ["Family and faith", "Delhi, Amritsar, Punjab, Agra", "Medium"],
          ]
        ),
        p("Pick one line and stay with it. The most common mistake is adding a sixth or seventh stop, which turns a holiday into a list of hotel check-ins. As a rule, keep driving to four or five hours on a normal day and leave one full day in every third town."),
        p("Varanasi does not fit a ten-day road loop. It is about 820 km from Delhi, so fly there and use a [cab in Varanasi](/popular-routes/cab-service-in-varanasi) for the ghats and Sarnath. Kerala and Goa are also flights away. They are lovely, but they are not reached by taxi from Delhi in a short holiday."),
      ],
    },
    {
      kind: "other",
      heading: "Group tours to India: minibus with driver",
      blocks: [
        p("For **group tours to India** from Ireland, you have two choices. An escorted tour gives you a guide and a fixed timetable. A private minibus gives a club, school, parish or extended family its own vehicle and its own timetable. We provide the second."),
        table(
          ["Group size with bags", "Vehicle", "One day", "Per person"],
          [
            ["6", "Tempo Traveller, 9 seats", "₹5,500 (€55)", "about €9"],
            ["10", "Tempo Traveller, 12 seats", "₹6,000 (€60)", "about €6"],
            ["14", "Tempo Traveller, 16 seats", "₹6,750 (€68)", "about €5"],
            ["18", "Tempo Traveller, 20 seats", "₹7,500 (€75)", "about €4"],
            ["24", "Tempo Traveller, 26 seats", "₹8,500 (€86)", "about €4"],
          ],
          "250 km and driver allowance included. Tolls, parking, state tax and GST are extra."
        ),
        p("Do not fill every seat if everyone has a large case. A small group tour of eight is far more comfortable in a 12-seater. Name one person to speak to the driver, agree the start time each evening, and collect tips in one envelope at the end. Routes, sizes and a planning calendar are in our guide to [India group tours by minibus](/en-ie/india-group-tour-minibus-hire). See [Tempo Traveller hire in Delhi](/tempo-traveller-on-rent-in-delhi) for seats and photos."),
      ],
    },
    {
      kind: "other",
      heading: "Private taxi, train or flight in India?",
      blocks: [
        table(
          ["Choice", "Works best for", "Weak point"],
          [
            ["Private taxi", "Towns up to six hours apart, families, heavy bags", "Slow on very long routes"],
            ["Train", "One long direct journey, for example overnight", "Popular dates sell out early"],
            ["Domestic flight", "Varanasi, Goa, Kerala, or the return from Udaipur", "Bag limits and airport time"],
            ["Cab booked by app", "Short rides inside a city", "Not suited to a trip of several days"],
          ]
        ),
        p("You can mix them. A common plan for Irish visitors is taxi for Delhi, Agra and Rajasthan, then one flight at the end. Tell us your train or flight number and the cab will meet you at the station or airport. When you compare prices, count the whole door-to-door cost: two train tickets plus four local taxis can come close to the fare for one private car."),
      ],
    },
    {
      kind: "other",
      heading: "Which cab should you book?",
      blocks: [
        ul(
          "**Sedan (Dzire or Etios):** right for two people with two cases. The cheapest private taxi for long trips.",
          "**Ertiga or Carens:** three or four people. The last row folds to make space for bags.",
          "**Innova Crysta:** four or five people, tall passengers, or anyone facing long days in Rajasthan and the hills.",
          "**Tempo Traveller:** six people or more who want to travel in one vehicle."
        ),
        p("Every cab on the list has air conditioning. Indian taxis rarely carry a child seat, so families should pack a light one from home. If someone in the group finds a high step difficult, tell us and we will suggest the easier car."),
      ],
    },
    {
      kind: "other",
      heading: "Best time to visit India and weather by month",
      blocks: [
        p("**For a taxi trip in North India, choose a date between October and March.** Days are dry and mild. If you are used to Irish summers, April to June on the plains will feel extreme."),
        table(
          ["Months", "Delhi weather", "Good for", "Watch out for"],
          [
            ["January", "About 7 to 20°C", "Rajasthan, city walks", "Morning fog, cold evenings"],
            ["February and March", "Mild, then warm", "Almost everywhere", "Busy hotels around Holi"],
            ["April to June", "Often above 40°C", "Shimla, Manali", "Heat on the plains"],
            ["July to September", "Hot, humid, rain", "Green Rajasthan", "Landslides in the hills"],
            ["October and November", "Warm and dry", "Golden Triangle", "Haze in Delhi, Diwali traffic"],
            ["December", "About 8 to 23°C", "Forts and markets", "Fog, holiday prices"],
          ]
        ),
        p("**Holi 2027** is on 22 March, only days after St Patrick's Day, so one trip can cover both. **Diwali 2027** is on 29 October. The **Pushkar camel fair** normally falls in late October or November. Book your taxi and rooms early for all three."),
      ],
    },
    {
      kind: "other",
      heading: "India trip cost from Ireland: what to budget",
      blocks: [
        p("Your flight will probably be the largest bill. On the ground, India is good value, and a car with a driver costs less than many visitors expect. Here is the taxi share of three typical trips for two people in a sedan:"),
        table(
          ["Trip", "Taxi for two", "Each"],
          [
            ["Two days in Delhi and one day in Agra", "₹10,048 (€101)", "about €51"],
            ["Golden Triangle, 5 days", "₹16,250 (€164)", "about €82"],
            ["Rajasthan and Agra, 14 days", "₹45,500 (€458)", "about €229"],
          ],
          "Tolls, parking, state tax and GST are extra. Flights, rooms, meals and tickets are not included."
        ),
        p("Add the visa fee, travel insurance, vaccines, monument tickets and tips. Entry to big monuments is far higher for foreign visitors than for Indians, so it is worth listing the ones you really want to see. For **India currency**, carry some rupees for small shops and rural stops. Cards work in most hotels and larger restaurants."),
      ],
    },
    {
      kind: "other",
      heading: "Health, vaccines and avoiding Delhi belly",
      blocks: [
        p("Speak to your GP or a travel clinic about **vaccinations for India** well ahead, ideally six to eight weeks before you fly. They know your medical history; we do not."),
        ul(
          "Drink sealed bottled water or properly filtered water, and use it to brush your teeth.",
          "Eat food that is cooked fresh and served hot. Busy places are a good sign.",
          "Go easy on salads, cut fruit and ice for the first few days.",
          "Carry hand gel, rehydration sachets and your regular medicine in its original box.",
          "Tell the driver at once if you feel unwell. A stop is never a problem."
        ),
        p("Buy travel insurance that covers medical treatment and a flight home. Keep the policy number on paper as well as on your phone."),
      ],
    },
    {
      kind: "other",
      heading: "Indian food on the road: where the taxi stops",
      blocks: [
        p("On highways, drivers stop at a **dhaba**, a simple roadside restaurant that cooks all day. Ask for one with clean toilets and a busy kitchen. Good first orders are dal, rice, plain curd and hot flatbread. If you do not like heat, say \"less spicy\" when you order, and ask again when the plate arrives."),
        p("Vegetarians have an easy time in North India, as many kitchens cook no meat at all. Coeliacs need more care. Wheat flatbread comes with nearly every meal, so carry a printed card in Hindi that explains what you cannot eat, and keep gluten-free snacks in the car. Rice, dal and grilled paneer are often safe choices, but ask about flour in the sauce."),
        p("Tea is served sweet and milky. A cup at a stall is a nice way to meet people, and it gives the driver a rest as well."),
      ],
    },
    {
      kind: "other",
      heading: "India packing list for a car trip",
      blocks: [
        ul(
          "**Soft bags** instead of hard cases. They fit a taxi boot much more easily.",
          "**A light scarf.** It covers shoulders at temples and keeps dust or cold air off.",
          "**Slip-on shoes and spare socks,** because shoes come off at every temple.",
          "**A warm layer** from November to February. Delhi evenings surprise many people from Ireland.",
          "**Sun cream and a hat,** even in winter.",
          "**A plug adapter.** Irish three-pin plugs do not fit most Indian sockets.",
          "**A power bank and a car charger,** so your phone lasts through a long drive.",
          "**Paper copies** of your passport, visa, insurance and taxi booking."
        ),
        p("Leave space for the way home. Block-print cotton from Jaipur and tea from Delhi weigh more than you think."),
      ],
    },
    {
      kind: "other",
      heading: "Is India safe to travel? Advice for solo women and families",
      blocks: [
        p("Read the official **India travel advice** on ireland.ie before you book and again in the week you leave. It names any region to avoid. The routes on this page stay on busy, well-used roads in North India."),
        ul(
          "**Check the car.** The number plate and driver's name must match the message we sent.",
          "**Share your trip.** Send the car number and live location to someone at home.",
          "**Solo women:** book a hotel with a staffed reception, plan to arrive before dark and sit in the back seat.",
          "**Say no to detours.** You never have to visit a shop or a different hotel. Call us if anyone insists.",
          "**Keep numbers handy.** Dial 112 for emergencies in India. The Embassy of Ireland is at C-17 Malcha Marg, Chanakyapuri, New Delhi; its phone number is on ireland.ie."
        ),
        p("With children or grandparents, shorter days work best. Ask for a break every two hours and a ground-floor room where you can."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling with a driver in India: everyday tips",
      blocks: [
        ul(
          "**Agree tomorrow tonight.** Fix the start time and first stop before you go up to your room.",
          "**Leave early.** Getting out of Delhi before 7 am can save an hour in traffic.",
          "**Avoid highways after dark.** Lorries, poor lighting and winter fog make night drives slow.",
          "**The driver is not a guide.** Hire a licensed guide at the monument if you want the history.",
          "**Tipping is your choice.** Many guests give one amount at the end if they were happy.",
          "**Speak up.** If you would like less music, cooler air or a slower drive, just say so."
        ),
        p("Expect 50 to 60 km an hour on ordinary roads, including breaks. The Yamuna Expressway to Agra is quicker. Village roads in Rajasthan and mountain roads in Himachal are slower than any map suggests."),
      ],
    },
    {
      kind: "other",
      heading: "How to book a private taxi in India from Ireland",
      blocks: [
        ol(
          "Send your dates, number of people, bags and rough route by [WhatsApp](" + WA + "), or use the search box for a single trip.",
          "We reply with a written fare in rupees for the car that fits.",
          "Compare the lines: kilometres, driver allowance, tolls, tax.",
          "Pay a 15% advance to confirm the cab.",
          "Before pickup we send the driver's name, phone number and number plate."
        ),
        p("You pay the balance as stated in your confirmation. An Irish bank card is charged in rupees, and your bank may add a foreign payment fee. Plans change, so tell us early if your flight or route does."),
        p("Visitors from other countries can start at our [international taxi service](/international-cab-service) page. Coming with friends from Britain? Send them the page for [UK travellers](/en-gb/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Book your taxi in India",
      blocks: [
        p("Tell us when you land, how many of you are coming and which towns are on your list. We reply with the right cab, a day-by-day route and a written fare in rupees."),
      ],
    },
  ],
  faqs: [
    { question: "How much does a private taxi in India cost per day?", answer: "A sedan with driver costs ₹3,250 (about €33) a day for up to 250 km outside Delhi. An Ertiga is ₹4,000 (€40) and an Innova Crysta ₹4,500 (€45). Tolls, parking, state tax and GST are extra." },
    { question: "How much is a Delhi to Agra taxi?", answer: "Our sedan fare starts at ₹4,284 (€43) one way and ₹6,048 (€61) for a same-day return." },
    { question: "How long does a taxi from Delhi to Agra take?", answer: "About four hours for 230 km on the Yamuna Expressway. Leave before 6 am to miss the Delhi traffic." },
    { question: "Can I book a Delhi airport taxi from Ireland?", answer: "Yes. Send your flight number and landing date on WhatsApp. We follow the flight and send the driver's name and car number before pickup." },
    { question: "Are there direct flights from Dublin to Delhi?", answer: "Most itineraries have one stop, often in the Gulf, Istanbul or a European city. Check the airlines for the current schedule." },
    { question: "What is the time difference between Ireland and India?", answer: "Five and a half hours in winter, four and a half in summer, with India always ahead. Noon in Dublin in January is 5:30 pm in Delhi." },
    { question: "Do Irish citizens need a visa for India?", answer: "Yes. Most tourists apply online for an e-Tourist Visa at indianvisaonline.gov.in, between 4 and 120 days before arrival." },
    { question: "How much is the India e-visa for Irish passport holders?", answer: "A 30-day visa is US$25 for most of the year and US$10 for arrivals in April, May or June. The one-year visa is US$40 and the five-year visa US$200. The bank adds 3%." },
    { question: "Can I use an Irish passport card to enter India?", answer: "No. You need a full passport, valid for at least six months, and a visa." },
    { question: "Can I hire a car and drive myself in India?", answer: "It is possible in some cities, but we do not recommend it to visitors. We only offer cars with a driver." },
    { question: "Does the driver speak English?", answer: "Drivers usually speak basic English for times, places and stops. For anything longer, our office team helps in English by phone or WhatsApp." },
    { question: "Where does the driver sleep on a long trip?", answer: "The driver arranges that. The ₹500 daily allowance covers food and a bed, so you do not book a second room." },
    { question: "How many days should we give the Golden Triangle?", answer: "Five days is comfortable for Delhi, Agra and Jaipur. Four is possible with early starts, and six gives you a slower pace." },
    { question: "Is two weeks enough for India?", answer: "It is enough for one region. Delhi, Agra and Rajasthan by car fill two weeks well. Do not try to add Kerala or the Himalayas to the same trip." },
    { question: "What is the best month to visit India from Ireland?", answer: "February, March, October and November suit most routes in North India. January is good too, but mornings can be foggy." },
    { question: "When are Holi and Diwali in 2027?", answer: "Holi is on 22 March 2027 and Diwali is on 29 October 2027. Taxis and hotels fill early around both." },
    { question: "What is the Taj Mahal ticket price for Irish visitors?", answer: "₹1,100 for entry and ₹200 more for the main mausoleum. The Taj Mahal is closed on Fridays." },
    { question: "Can you take us from Delhi airport to Punjab?", answer: "Yes. We drive from the airport to Chandigarh, Ludhiana, Jalandhar, Amritsar and nearby towns. Amritsar is about 450 km, or seven to eight hours." },
    { question: "Do you have a minibus for a group from Ireland?", answer: "Yes. Tempo Travellers have 9 to 26 seats and cost from ₹5,500 (€55) to ₹8,500 (€86) a day with 250 km and driver allowance." },
    { question: "Is it safe to take a taxi in India as a solo woman?", answer: "Book in advance, check the number plate and driver's name, share your live location and plan to arrive before dark. Our team can be reached at any hour." },
    { question: "Can I pay for the taxi in euro?", answer: "We quote and charge in Indian rupees. With an Irish card, the bank works out the euro amount on the day." },
    { question: "How much advance do I pay to book a cab?", answer: "15% confirms the booking. The balance is paid as written in your confirmation." },
  ],
}
