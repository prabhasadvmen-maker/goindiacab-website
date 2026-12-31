import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type AePage } from "./shared"

// Fares: published Go India Cab route fares (Chandigarh, Ludhiana, Jalandhar, Amritsar). ₹25.30 per AED.
// Keywords: Google Keyword Planner, United Arab Emirates, December 2026.
export const punjab: AePage = {
  slug: "delhi-airport-to-punjab-taxi",
  navTitle: "Delhi Airport to Punjab taxi",
  navNote: "Fares to Chandigarh, Ludhiana, Jalandhar and Amritsar for families from the UAE",
  metaTitle: "Delhi Airport to Punjab Taxi 2027: Cab Fares for UAE",
  metaDescription: "Delhi Airport to Punjab taxi 2027: cab fares to Amritsar, Ludhiana, Jalandhar and villages, luggage advice and a car rate list in AED for UAE families.",
  h1: "Delhi Airport to Punjab",
  h1Tagline: "Taxi to Amritsar, Ludhiana",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "delhi airport taxi to punjab",
  ctaHeading: "Get your fare to Punjab",
  intro: "A **Delhi to Punjab taxi** takes your family from Terminal 3 to the front door without another check-in. We drive from **Delhi Airport to Chandigarh, Ludhiana, Jalandhar, Amritsar** and to villages in between. Here you find fares in rupees and dirhams, driving times, luggage advice and tips for night arrivals from Dubai, Sharjah and Abu Dhabi.",
  quick: {
    q: "How much is a taxi from Delhi Airport to Punjab?",
    a: "Our published one-way sedan fares from Delhi are **₹3,000 to Chandigarh (AED 119)**, **₹5,928 to Ludhiana (AED 234)**, **₹7,081 to Jalandhar (AED 280)** and **₹8,896 to Amritsar (AED 352)**. Tolls, parking and state tax are extra. The drive takes **4 to 9 hours**. For a village address, send a map pin and get a written fare.",
  },
  hero: img("couple-gurudwara-bangla-sahib-delhi", 1400, 1050, "Visitors at Gurudwara Bangla Sahib, Delhi", "Couple with covered heads in front of the white building and golden dome of Gurudwara Bangla Sahib in Delhi"),
  sections: [
    S("Delhi to Punjab taxi fares by city",
      table(
        ["Destination", "Distance", "Driving time", "Sedan one way", "Two-day return"],
        [
          ["Chandigarh", "about 250 km", "4–5 hours", "₹3,000 (AED 119)", "₹5,500 (AED 217)"],
          ["Ludhiana", "about 297 km", "5–6 hours", "₹5,928 (AED 234)", "₹8,738 (AED 345)"],
          ["Jalandhar", "about 358 km", "6–7 hours", "₹7,081 (AED 280)", "₹10,403 (AED 411)"],
          ["Amritsar", "about 454 km", "7–9 hours", "₹8,896 (AED 352)", "₹13,024 (AED 515)"],
        ],
        "Published sedan fares from Delhi, per car. Ludhiana, Jalandhar and Amritsar include driver allowance and GST. Tolls, parking and state tax are extra. Your written quote is final."
      ),
      "An Ertiga or an Innova Crysta costs more than a sedan. For a family with airport luggage it is still often the cheaper answer, because the alternative is two cars.",
      "City pages with more detail: [Delhi to Chandigarh](/delhi-to-chandigarh-cab), [Delhi to Ludhiana](/delhi-to-ludhiana-cab-service), [Delhi to Jalandhar](/delhi-to-jalandhar-cab-service) and [Delhi to Amritsar](/delhi-to-amritsar-cab-service)."
    ),
    S("Car for a longer family visit in Punjab: taxi rates 2027",
      "Two weeks at home, five villages to visit and a shopping day in Ludhiana? Keep the taxi, and your cousin does not have to drive.",
      fleetTable("ae", [3, 7], "2027 rates per car with 250 km a day and ₹500 a day for the driver. AED 1 is about ₹25.30. Tolls, parking, state tax and GST are extra."),
      "If the car would stand still for days, book two one-way rides instead. We say so before you ask, because a parked car still costs its daily minimum."
    ),
    S("Patiala, Moga, Hoshiarpur, Bathinda and village addresses",
      "Most homes are not in the four big cities. They are in Phagwara, Nakodar, Nawanshahr, Khanna, Malerkotla, Tarn Taran or a village that no airline has heard of. That is normal work for us.",
      ol(
        "Send the **live location** or a map pin of the house, not only the village name. Many villages in Punjab share the same name.",
        "Add the name of the nearest town and one landmark, such as the gurdwara or the main gate.",
        "Give us a phone number of a relative who is awake at your arrival time.",
        "Tell us if the last road is narrow. A Tempo Traveller cannot turn everywhere."
      ),
      "We measure the road, choose the sensible route and send one fare to the door. You do not pay a surprise amount because the house is \"ten minutes further\"."
    ),
    S("Taxi, direct flight, train or bus?",
      table(
        ["Way to travel", "Works well when", "Watch out for"],
        [
          ["Direct flight to Amritsar", "It operates on your date and you live nearby", "Few departures, price peaks in holidays"],
          ["Domestic flight from Delhi", "You travel light", "Second check-in, lower baggage allowance"],
          ["Train", "You land in the morning and like trains", "Station transfer, stairs, seat bookings"],
          ["Airport bus", "One or two people with small bags", "Fixed stops, not at your door"],
          ["Private taxi", "Family, luggage, night arrival, village address", "Traffic and winter fog"],
        ]
      ),
      "Be fair in the comparison. If a direct flight from Sharjah or Dubai to **Amritsar** fits your day and you live in Tarn Taran, take it. If you live in Ludhiana or Patiala, the drive from Delhi and the drive from Amritsar are not so different, and Delhi gives you many more flights.",
      "The hidden cost of a connection is time. Collecting bags, changing terminals, checking in again and waiting often takes five hours. In that time, a car has reached Ludhiana."
    ),
    { photo: img("travellers-garland-welcome-at-night", 1400, 1000, "A garland welcome after a night arrival", "Four travellers with orange marigold garlands standing in a lit car park at night"), ...S("Landing at 2 am: drive on or rest first?",
      "Late flights from the UAE are cheap for a reason. You land at the worst hour for a long drive. Here is how we decide it with our guests.",
      h3("Drive on at once"),
      "This is reasonable to **Chandigarh, Ambala or Patiala**, if the car was booked for that hour and the driver has slept in the afternoon. Roads are empty, and you reach home for breakfast. In clear weather it can be the fastest solution.",
      h3("Rest first"),
      "For **Amritsar, Jalandhar and beyond**, we recommend a hotel near the airport until 7 or 8 am. The driver is fresh, the children have slept, and you arrive in the afternoon looking like yourself.",
      h3("In December and January"),
      "Dense fog often lies over Haryana and Punjab between midnight and 9 am. Please do not push the driver to go faster. Waiting two hours is the best decision of the whole trip.",
      "Whatever you choose, tell us when you book. The driver's working hours depend on it."
    ) },
    S("How much luggage fits in the car?",
      "Families returning to Punjab carry more than any other guests. A flight allowance of 30 or 40 kg per person becomes eight large suitcases for four people, and a sedan cannot take them.",
      table(
        ["Car", "People", "Large suitcases, realistic", "Good for"],
        [
          ["Sedan", "2–3", "2 large and 2 cabin bags", "A couple"],
          ["Ertiga", "3–4", "3–4 large", "Parents with one or two children"],
          ["Innova Crysta", "4–5", "5–6 large", "A family with airline allowance"],
          ["Tempo Traveller", "6–12", "10 and more", "Two families together"],
        ],
        "If you use every seat, luggage space becomes much smaller. A roof carrier depends on the car, so ask for it."
      ),
      "Count your bags **before** you book and add one. Television boxes, gift cartons and a baby stroller belong in the message as well. Send a photo if you are not sure."
    ),
    S("The road from Delhi to Punjab",
      "Your car leaves the airport and joins **NH-44**, the old Grand Trunk Road. It passes Sonipat, Panipat, Karnal, Kurukshetra and Ambala. After Ambala the ways divide: north-east to Chandigarh, straight on to Ludhiana, Jalandhar and Amritsar.",
      "The first hour is the slowest. Between 8 and 11 am and again between 5 and 9 pm, crossing Delhi can take longer than the next hundred kilometres. A start before 6 am or after 9 pm saves real time.",
      "The highway has dhabas with clean washrooms, coffee chains and fuel stations every few kilometres. **Murthal** is famous for stuffed parathas with white butter. For many people from the UAE, that is where the holiday begins.",
      "Farmers' protests or local events sometimes block parts of the road. The driver then uses another route through Haryana, which can add an hour. We tell you when we know about it."
    ),
    S("Delhi to Amritsar taxi and the Golden Temple",
      "Many families add two nights in **Amritsar** to the home visit. The **Golden Temple**, or Harmandir Sahib, is open to everyone. The best hours are before sunrise and after dark, when the gold is mirrored in the water.",
      ol(
        "Cover your head. Scarves are available at the entrance.",
        "Leave shoes and socks at the free counter and wash your feet.",
        "Wear clothes that cover shoulders and legs.",
        "Do not smoke or carry tobacco anywhere near the complex.",
        "Sit down for **langar**, the free community meal. Take only what you can finish."
      ),
      "Nearby are **Jallianwala Bagh** and the old bazaars with papads, juttis and phulkari cloth. The evening ceremony at the **Attari border** draws large crowds. Its format can change, so ask your hotel if and when it takes place.",
      "**Hotels in Amritsar near the Golden Temple** are a common search among travellers in the UAE. Cars cannot reach many of them, because the streets around the temple are for walkers. Ask the hotel for its nearest drop point and send it to us."
    ),
    { photo: img("visitors-gurudwara-community-kitchen", 1400, 933, "Visitors in the community kitchen of a gurdwara", "Couple with covered heads standing beside the large hot plates and workers in a gurdwara kitchen"), ...S("Show your children where langar comes from",
      "Children who grow up in Dubai know food courts. A gurdwara kitchen shows them something else: hundreds of people eating together, on the floor, for free, whoever they are.",
      "You do not need to wait for Amritsar. **Gurudwara Bangla Sahib** in central Delhi is about 40 minutes from the airport in light traffic. It has a golden dome, a large pool and a kitchen where visitors can often help to roll bread. Many families stop there first, before the road north.",
      "Ask politely before you enter the kitchen area, cover your head and wash your hands. Volunteers normally show you what to do. A simple task, like turning rotis, is something a ten-year-old will talk about for weeks.",
      "If you land early in the morning, this stop also solves a practical problem. You wait out the rush hour in a peaceful place and leave Delhi when the roads are moving again."
    ) },
    S("Delhi Airport to Chandigarh taxi and Mohali",
      "**Delhi to Chandigarh** is the simplest journey on this page: a good highway, four to five hours and a planned city with numbered sectors. The published sedan fare starts at ₹3,000 one way.",
      "Give us the sector and house number, or the project name in Mohali, Zirakpur or Panchkula. New housing areas grow faster than the maps, so a pin helps.",
      "If you have a free day, see the **Rock Garden** and walk along Sukhna Lake at sunset. For trips on the spot, see our page for a [local taxi in Chandigarh](/local-taxi-service-in-chandigarh). From here, the hills are close: Shimla is about 115 km away. Our [Shimla and Manali guide](/en-ae/shimla-manali-tour-from-dubai) shows how to add them."
    ),
    S("One way or keep the car for a few days?",
      "Think about the first three days after your arrival. There is a grandmother in one village, an uncle in another, and a bank appointment in the city. Asking relatives for lifts sounds easy, but it eats time.",
      table(
        ["Your plan", "What we suggest"],
        [
          ["Three weeks at home, family has a car", "One-way drop, second booking for the way back"],
          ["Four or five days with visits in several towns", "Keep the car and driver"],
          ["Emergency visit, 24 to 48 hours", "Return trip with waiting"],
          ["Home visit plus Amritsar and the hills", "Outstation tour by the day"],
        ]
      ),
      "By the day, you pay at least 250 km plus ₹500 driver allowance: **₹3,250 in a sedan, ₹4,000 in an Ertiga and ₹4,500 in an Innova Crysta**, before tolls and taxes. The driver looks after his own meals and room, so your family does not have to host him, although many insist on tea."
    ),
    S("The trip back to the airport",
      "The return is more stressful than the arrival, because a plane does not wait. Work backwards from the departure time:",
      ol(
        "Be at Terminal 3 **four hours** before an international flight in the holiday season.",
        "Add the driving time to your town from the table above.",
        "Add **one hour** for Delhi traffic and one more hour in fog season.",
        "Add 30 minutes for goodbyes. Everyone underestimates this one."
      ),
      "Example: flight from Delhi at 9 pm, home in Jalandhar. Be at the airport at 5 pm. With seven hours of road and one extra hour, leave at 9 am. In January, leave the day before and sleep near the airport.",
      "Weigh your bags at home. Pickles, sweets and wheat flour are heavy, and airline desks have heard every excuse. Check what you may bring into the UAE, above all medicines and food."
    ),
    S("Parents travelling alone from or to Punjab",
      "Often it is not you who travels, but your mother, who has never been in Delhi Airport by herself. We can make this easier with a few details.",
      ol(
        "Send her photo or a description of her clothes on the travel day.",
        "Book **wheelchair assistance** with the airline, even if she walks well. The helper brings her through immigration to the exit.",
        "Write the driver's number and car number on paper and put it in her handbag.",
        "Share the relative's number in Punjab with us.",
        "Agree on one person in Dubai who receives updates on WhatsApp."
      ),
      "Punjabi and Hindi are close enough for a relaxed conversation with the driver. Tell us about diabetes, back pain or the need for frequent stops, so that the plan fits her and not the clock."
    ),
    S("Peak seasons for travellers from the UAE",
      "Prices for flights and demand for cars rise at the same moments every year.",
      ol(
        "**Mid-December to mid-January:** school holidays and fog. Book three to four weeks ahead.",
        "**Vaisakhi in April:** many families travel for a long weekend.",
        "**July and August:** summer holidays, hot and humid, with heavy rain.",
        "**Diwali and Gurpurab in autumn:** full trains, full roads and beautiful lights."
      ),
      "Outside these weeks, two or three days of notice are often enough. For an emergency, call us. We will tell you honestly whether a car is available."
    ),
    S("Avoid the usual tricks at the airport",
      "After a night flight, a friendly voice with a \"cheap Punjab taxi\" sounds attractive. Please think about the next seven hours of road.",
      ol(
        "Do not follow anybody who approaches you inside the terminal.",
        "Never accept a price \"per person\" for a private car without a written total.",
        "Compare the **number plate** with the one in our message before you load the bags.",
        "Do not let a stranger change your plan with a story about closed roads. Call us first.",
        "Pay only what is written in your confirmation, plus agreed extras with a receipt."
      ),
      "Our wider guide to the [Delhi airport taxi for travellers from Dubai](/en-ae/delhi-airport-taxi-from-dubai) describes the way from the plane to the car in detail."
    ),
    S("Documents and customs for the family",
      "Family members with Indian passports need no visa. Children often have a different nationality, and this is where trips fail at the check-in desk. A child with a foreign passport needs an **OCI card or a visa**, even as a baby. Read the [India visa guide for UAE residents](/en-ae/india-visa-for-uae-residents) well before you travel.",
      "Gold, cash and electronics have limits when you enter India. The rules change, so check the website of Indian Customs, keep the bills of jewellery and declare what must be declared. Your driver cannot help you inside customs, and he should not be asked to carry anything for you."
    ),
    S("Add a small holiday to the home visit",
      "You have already paid for the flight. Two or three extra days can turn a duty visit into a holiday for the children.",
      ol(
        "**Taj Mahal:** one day from Delhi before your flight home. See the [Taj Mahal plan for Dubai travellers](/en-ae/taj-mahal-tour-from-dubai).",
        "**Delhi:** a relaxed day between arrival and the drive north, with our list of [places to visit in Delhi](/en-ae/places-to-visit-in-delhi).",
        "**Dharamshala or Dalhousie:** mountains about three to four hours beyond Pathankot.",
        "**A wider route:** ideas for one to two weeks are in the guide to an [India trip from Dubai](/en-ae/india-trip-from-dubai)."
      )
    ),
    S("Three real-life plans for a Punjab arrival",
      h3("A couple with a baby, home near Ludhiana"),
      "Landing at 1 am. They take a room at the airport, sleep until eight and leave at nine, after the worst traffic towards the city. With two breaks they are home by four. An Ertiga gives the child seat its own place and leaves room for a folded pram.",
      h3("Four brothers going to a family event in Jalandhar"),
      "Landing at 10 pm with cabin bags. A sedan would be possible, but six hours with four broad pairs of shoulders is a long time. An Innova Crysta costs more and saves four friendships.",
      h3("Grandparents with five suitcases, home in a village near Amritsar"),
      "Landing at 7 am, wheelchair booked with the airline. The driver waits at the exit, and they stop every two hours. The son in Sharjah follows the trip on WhatsApp. They arrive before dark, which matters on small roads without lights.",
      "Your trip will look different, but the questions are the same: when do you land, how many bags do you have, and who needs the most rest?"
    ),
    S("Delhi Airport to Amritsar by road: where to stop",
      "Seven to nine hours pass faster with good breaks. These are natural places on the way, with approximate distances from Delhi.",
      table(
        ["Stop", "From Delhi", "Good for"],
        [
          ["Murthal", "50 km", "Parathas, tea, washrooms"],
          ["Karnal", "125 km", "Coffee chains, a walk by the lake"],
          ["Kurukshetra", "160 km", "Temples and museums, a longer pause"],
          ["Ambala", "200 km", "Fuel, sweets, change of road for Chandigarh"],
          ["Ludhiana", "297 km", "Lunch or dinner, a break with relatives"],
          ["Jalandhar", "358 km", "Last large stop before Amritsar"],
        ]
      ),
      "Tell the driver what you need before you set off. \"We want a clean toilet in one hour\" is a perfectly normal sentence. So is a request for a quiet place to feed a baby.",
      "At highway restaurants, order fresh, hot dishes and choose sealed water. After a night flight, a light meal is better than the famous white butter. Save that for the way back.",
      "Prayer breaks are possible too. Let us know in advance, and the driver looks for a mosque or a calm corner along the route."
    ),
    S("Small towns: how your fare is calculated",
      "A price for \"Punjab\" cannot be exact, because the state is large. We look at four things when you send an address.",
      ol(
        "**Distance to the door.** The last 40 km on small roads count like the first 40 on the highway.",
        "**Type of car.** Sedan, Ertiga, Innova Crysta or Tempo Traveller.",
        "**One way or return.** On a single drop, the driver goes home without guests, and the fare takes this into account.",
        "**Extras.** Tolls, parking and state tax are listed as included or not included."
      ),
      "Let us take an example. You live 30 km beyond Jalandhar. The published sedan fare to the city is ₹7,081. Your quote will be higher, because the car drives further, but you see the full number before you pay the advance. There is no discussion in the dark in front of the gate.",
      "If two families live in different villages, send both pins. A second drop is often much cheaper than a second car. Give us the order in which you would like to arrive, and mention if somebody has to be home first."
    ),
    S("Winter fog: how to plan between December and February",
      "Fog is the most important subject on this road in winter. On a bad morning, you may see only the lights of the car in front of you.",
      ol(
        "Choose a flight that lands **in the late morning or afternoon** if you can.",
        "Avoid the road between midnight and 9 am on foggy days.",
        "Keep a jacket, a blanket, snacks and water inside the car, not in the boot.",
        "Do not promise relatives an exact arrival time.",
        "For the trip back, travel to Delhi **one day earlier**."
      ),
      "Flights are affected as well. Planes can be delayed by hours or sent to another city. A direct flight to Amritsar does not solve this, because Punjab has fog too.",
      "If the driver says that he wants to wait, please support him. He has driven this road many times, and he also wants to get home. A warm tea at a dhaba is a cheap insurance.",
      "Midday is normally clear enough for normal speed. That is why a 10 am start is the winter standard for long routes."
    ),
    S("After you arrive: a short list for the first day at home",
      "The bags are in the hall, and thirty relatives want to talk. A few tasks are easier on the first day.",
      ol(
        "Count the suitcases and look under the seats before the car leaves.",
        "Save the driver's number for the way back.",
        "Book the **return pickup** while you still remember the travel time.",
        "Put passports, OCI cards and Emirates IDs in one safe place.",
        "Check the validity of your UAE residence if you plan a long stay.",
        "Change money at a bank or a licensed exchange, not with a friend of a friend."
      ),
      "Children need a day to adjust to the food, the noise and the dogs. Plan the big family lunch for day two. Your aunt will understand, at least in theory.",
      "If you want to use the car on the next day for visits, tell the driver in the evening. The minimum of 250 km per day covers many village rounds."
    ),
    S("Shopping and food to look forward to in Punjab",
      "Part of the joy of coming home is the list of things that Dubai does not have, or not in the same way.",
      ol(
        "**Phulkari:** hand-embroidered scarves in strong colours. Look at the back of the cloth. Handwork is never perfectly even.",
        "**Juttis from Patiala or Amritsar:** leather shoes that need two days to become your friends.",
        "**Woollens from Ludhiana:** pullovers and shawls at factory prices, useful before a trip to the hills.",
        "**Papad and wadiyan from Amritsar:** light, dry and easy to pack.",
        "**Fresh food:** kulcha for breakfast, sarson ka saag in winter and lassi in a glass as tall as a child's arm."
      ),
      "Keep bills for expensive clothes, and check the airline weight before the last shopping day."
    ),
    S("Travelling on from Punjab or back through Rajasthan",
      "If you have more than a week, you do not have to return to Delhi on the same road with the same thoughts. Families often add one of these trips at the end.",
      ol(
        "A [Golden Triangle tour](/en-ae/golden-triangle-tour-from-dubai) for children who have never seen Agra and Jaipur.",
        "Only the Pink City, with our [Jaipur trip guide](/en-ae/jaipur-trip-from-dubai).",
        "A visit to [Ajmer Sharif](/en-ae/ajmer-sharif-from-dubai), about 135 km beyond Jaipur."
      ),
      "In all three cases, one night in Delhi between the two halves makes the journey easier. Tell us early, so that the same car can be planned where possible."
    ),
    S("Delhi Airport to Ludhiana taxi: fare and time",
      "A **Delhi Airport to Ludhiana taxi** covers about 297 km in five to six hours. The published sedan fare is **₹5,928, about AED 234**, one way, with driver allowance and GST. Tolls, parking and state tax are extra.",
      "Ludhiana is a natural halfway point for families from Moga, Khanna and Jagraon. Give us the exact village name and a phone number at home, because maps do not always know the last lane. For more people or more suitcases, ask for an Ertiga or an Innova Crysta."
    ),
    S("How to book a Delhi to Punjab taxi from the UAE",
      "One message on [WhatsApp](" + WA + ") is enough: flight number, date, number of adults and children, suitcases and the map pin of the house. Write the date of **landing**, not of departure. After a late flight, these are two different days.",
      "You receive the car type and a complete fare. A **15% advance** confirms the car, and the driver's name, phone and car number follow before the trip. For more about our work, open the [Punjab taxi from Delhi](/taxi/punjab-taxi-service-from-delhi) page or the main page for [car rental in Delhi](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Can one car serve Chandigarh taxi and Amritsar taxi drops together?", "Yes, as one planned route with stops. Tell us both addresses, so that the distance and the fare are written correctly."),
    Q("How much is a taxi from Delhi Airport to Punjab?", "Published sedan fares start at ₹3,000 for Chandigarh, ₹5,928 for Ludhiana and ₹8,896 for Amritsar, before tolls, parking and state tax."),
    Q("How much is a taxi from Delhi Airport to Ludhiana?", "The published sedan fare is ₹5,928 one way, about AED 234, with driver allowance and GST. Tolls, parking and state tax are extra."),
    Q("How long does the drive from Delhi to Amritsar take?", "Seven to nine hours for about 454 km. Fog and city traffic can make it longer."),
    Q("Can you drop us in a village?", "Yes. Send a map pin and a local phone number. We quote the full distance to the house."),
    Q("Is a taxi available at night?", "Yes, with advance booking. For long routes, we may suggest a rest until morning for safety."),
    Q("What is the fare from Delhi to Chandigarh?", "From ₹3,000 one way in a sedan, about AED 119. A round trip starts at ₹5,500."),
    Q("Will the driver wait if our flight is late?", "We follow the flight number and adjust the pickup. Tell us at once if you miss the flight or change it."),
    Q("Can four people with eight suitcases use one car?", "Not in a sedan. Ask for an Innova Crysta with a carrier or for a Tempo Traveller, and send us the bag sizes."),
    Q("Is there a direct flight from the UAE to Amritsar?", "Airlines have offered direct flights from Dubai and Sharjah. Check the current timetable, because days and seasons change."),
    Q("Is the bus cheaper than a taxi?", "For one or two people, yes. For a family with luggage and a village address, the car saves transfers and time."),
    Q("Do the drivers speak Punjabi?", "Many understand it, and all speak Hindi. Tell us if Punjabi is important for your parents."),
    Q("Can we stop for food at Murthal?", "Of course. Short meal stops are part of the journey."),
    Q("Can the car stay with us in Punjab?", "Yes. By the day it costs from ₹3,250 in a sedan, before tolls and taxes, with up to 250 km per day."),
    Q("Do you provide child seats?", "They are not standard. Bring your own and tell us in advance, so that the car has suitable belts and space."),
    Q("Can we visit the Golden Temple on the way?", "If your home is near Amritsar, Jalandhar or Tarn Taran, yes. Allow three hours for the visit and the walk from the parking."),
    Q("Can I book for my parents while I am in Dubai?", "Yes. You can pay the advance and receive the updates, and the driver meets your parents."),
    Q("What happens in heavy fog?", "The driver slows down or waits. Please plan extra hours in December and January and avoid tight connections."),
    Q("Do you also take us back to Delhi Airport?", "Yes. Book the return together with the arrival or a few days before your flight."),
  ],
}
