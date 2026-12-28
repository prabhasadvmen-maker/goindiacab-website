import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** Fare row: place, one-way km, and the return distance charge for sedan, SUV and Crysta. */
const fare = (place: string, km: number) => [place, `${km} km`, rupees(km * 22), rupees(km * 32), rupees(km * 40)]
/** The verdict that opens every section. */
const verdict = (word: string, why: string) => p(`**Verdict: ${word}.** ${why}`)

const HILL_ROAD: GuestPhoto = {
  src: "/guest-photos/couple-with-go-india-cab-sedan-roof-luggage-hill-road.jpg", width: 1086, height: 1357,
  caption: "A sedan with a roof carrier, ready for a hill road",
  alt: "Couple with a white Go India Cab sedan and suitcases on the roof carrier beside a hill road, the kind of car booked for a Palanpur to Mount Abu taxi",
}
const AIRPORT_SIGN: GuestPhoto = {
  src: "/guest-photos/go-india-cab-guests-with-backpacks-and-suitcases.jpg", width: 960, height: 960,
  caption: "Our name board makes the driver easy to find",
  alt: "Two guests with backpacks and suitcases holding a Go India Cab board at an airport car park, as on our airport cab pickups for Palanpur",
}
const FORT_DRIVER: GuestPhoto = {
  src: "/guest-photos/amber-fort-jaipur-guests-with-go-india-cab-driver.jpg", width: 720, height: 960,
  caption: "Guests and their driver at Amber Fort, Jaipur, on a Rajasthan tour",
  alt: "Father and small child with their Go India Cab driver in front of Amber Fort in Jaipur during a Rajasthan road trip",
}

const GROUP_VAN: GuestPhoto = {
  src: "/guest-photos/friends-receiving-bouquet-beside-group-van-hill-town.jpg", width: 591, height: 1280,
  caption: "One van, one group: friends greeted with a bouquet in the hills",
  alt: "Driver handing a bouquet to a group of friends beside a dark grey group van in a hill town, the kind of van suited to a Palanpur to Mount Abu group trip",
}

export const PALANPUR: CityPageData = {
  path: "/cab-service-in-palanpur",
  name: "Palanpur",
  state: "Gujarat",
  metaTitle: "Taxi Service in Palanpur: Mount Abu, Ahmedabad Cab ₹11/km",
  metaDescription:
    "Palanpur taxi service for Mount Abu (81 km), Ambaji (58 km), Ahmedabad and its airport. Sedan ₹11, SUV ₹16, Crysta ₹20 per km. Call 9792-000-555.",
  keywords: [
    "taxi service in palanpur",
    "palanpur taxi service",
    "taxi service in palanpur gujarat",
    "palanpur taxi",
    "cab service in palanpur",
    "palanpur to mount abu taxi",
    "palanpur to ahmedabad taxi",
    "palanpur to ambaji taxi",
    "palanpur to ahmedabad airport cab",
    "palanpur to udaipur taxi",
  ],
  heroHeading: "Palanpur Taxi Service: Mount Abu, Ambaji & Ahmedabad Cab",
  h1: "Taxi Service in Palanpur for Abu, Ambaji and Ahmedabad",
  h1Tagline: "Thirty things people say about travelling from here, tested one by one",
  intro:
    "Ask five people in Palanpur how long Mount Abu takes and you will get six answers. So we collected the things travellers commonly believe about roads, fares and sights around Banaskantha, and put each one to the test. Every part of this page starts with a claim and a plain verdict: true, false or partly true. The reason, the distance and the fare come straight after.",
  quick: {
    q: "What is the Palanpur to Mount Abu taxi fare?",
    a: "Mount Abu is about **81 km** from Palanpur, or **two to two and a half hours**. For the return trip, the distance charge is about **₹1,782 by sedan** at ₹11 per km, ₹2,592 by SUV and ₹3,240 by Innova Crysta. Rajasthan state tax, toll, parking and any daily minimum are added. Call or WhatsApp **+91-9792-000-555** for the final figure.",
  },
  hero: HILL_ROAD,
  photos: { 4: AIRPORT_SIGN, 9: FORT_DRIVER, 21: GROUP_VAN },
  layout: "route",
  route: {
    badge: "Gateway to Abu and Ambaji – Palanpur",
    cover: { src: HILL_ROAD.src, alt: HILL_ROAD.alt },
    newFleet: true,
    moreHref: "/cab-service-in-mount-abu",
    moreLabel: "Mount Abu cab service",
    ctaLabel: "Check My Palanpur Fare",
  },
  vehiclesTitle: "Palanpur taxis: pick by people, not by price",
  faqTitle: "Palanpur taxi facts in one line each",
  offers: ["Palanpur to Mount Abu taxi", "Palanpur to Ambaji taxi", "Palanpur to Ahmedabad airport cab", "Palanpur to Udaipur taxi", "Local hire in Palanpur"],
  related: [
    { label: "Cab service in Mount Abu", href: "/cab-service-in-mount-abu", note: "81 km, up in the Aravallis" },
    { label: "Cab service in Mehsana", href: "/cab-service-in-mehsana", note: "69 km south, for Modhera" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "146 km, city and airport" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "203 km, the lake city" },
  ],
  sections: [
    {
      heading: "Claim: \"Nobody tells you the fare before you call\"",
      blocks: [
        verdict("false", "Here it is, before you call."),
        table(
          ["From Palanpur to", "One way", "Sedan", "SUV", "Crysta"],
          [
            fare("Ambaji", 58),
            fare("Mehsana", 69),
            fare("Mount Abu", 81),
            fare("Gandhinagar", 127),
            fare("Ahmedabad airport", 142),
            fare("Ahmedabad city", 146),
            fare("Nadabet", 148),
            fare("Udaipur", 203),
            fare("Nathdwara", 230),
            fare("Jodhpur", 299),
          ],
          "Return kilometres at ₹11, ₹16 and ₹20. Toll, parking, state tax, driver allowance and daily minimum running are not included."
        ),
        p("What a table cannot know is your pickup lane, your waiting time or your bags. That is why the final price still comes in a message made for you."),
      ],
    },
    {
      heading: "Claim: \"Palanpur to Mount Abu is just a one hour drive\"",
      blocks: [
        verdict("false", "It is 81 km, and the last 25 or so climb the mountain. Two hours is a good run. On a holiday weekend it can be three and a half."),
        p("The road is easy as far as Abu Road. After that, bends begin, buses swing wide and everybody wants a photograph with the monkeys. Please do not feed them. They remember, and they check the next car."),
        table(
          ["Leave Palanpur", "What to expect"],
          [
            ["6 am", "Clear road, breakfast in Abu, parking available"],
            ["9 am", "Fine on weekdays, slow on Saturdays"],
            ["Noon", "Hot climb, late lunch, crowded lake"],
            ["After 5 pm", "Pretty light, but a dark return"],
          ],
          "In the monsoon, add half an hour for mist on the upper bends."
        ),
        p("A Palanpur to Mount Abu taxi waits while you see the lake, Dilwara temples and Guru Shikhar. Visitors who are not there to worship are normally let into the Dilwara temples from around noon, so do the viewpoints first."),
      ],
    },
    {
      heading: "Claim: \"You can finish Ambaji before lunch\"",
      blocks: [
        verdict("true", "On an ordinary weekday, if you leave by seven."),
        p("Ambaji is 58 km away, about an hour and a quarter by way of Danta. The Palanpur to Ambaji taxi for the return costs ₹1,276 by sedan, ₹1,856 by SUV and ₹2,320 by Crysta for distance."),
        p("There is a catch in 2027. The Gabbar hill ropeway is reported to be closed **from 1 January 2027** while a new one is built. If your plan includes the hill, somebody has to climb the steps, and lunch will be late. The main temple in the town is not affected."),
        p("On full moon days and around Bhadarvi Poonam, forget the word lunch. Lakhs of pilgrims walk in, roads are diverted and patience is the only fuel that works."),
      ],
    },
    {
      heading: "Claim: \"A Palanpur to Ahmedabad taxi takes two hours\"",
      blocks: [
        verdict("partly true", "Two hours and a quarter is possible to the northern edge of the city. To the centre, count on three."),
        table(
          ["Going to", "Realistic time"],
          [
            ["Chandkheda or Motera", "2 hours 15 minutes"],
            ["SG Highway hospitals", "2 hours 40 minutes"],
            ["Kalupur station", "3 hours"],
            ["Narol or Vatva", "3 hours 15 minutes"],
          ],
          "Mid morning, in dry weather, with one short stop."
        ),
        p("The distance is 146 km and the return works out at ₹3,212 by sedan, ₹4,672 by SUV and ₹5,840 by Crysta. If you have a single errand, start at six and you can be home for a late lunch. If you have three errands, take the car for the whole day and stop looking at the clock."),
        p("City addresses, parking and local hire are covered on the [Ahmedabad page](/cab-service-in-ahmedabad)."),
      ],
    },
    {
      heading: "Claim: \"There is a flight from Deesa now, so no need for Ahmedabad airport\"",
      blocks: [
        verdict("false, for now", "Early in 2026, reports said that Deesa's air force station had in-principle approval for civilian use. We found no scheduled passenger flights. Until that changes, Ahmedabad is your airport."),
        p("A Palanpur to Ahmedabad airport cab covers 142 km in about two and three quarter hours. For distance, both ways, that is ₹3,124 by sedan, ₹4,544 by SUV and ₹5,680 by Crysta."),
        table(
          ["Flight", "Leave Palanpur"],
          [
            ["Domestic at 9 am", "4.00 am"],
            ["Domestic at 7 pm", "1.45 pm"],
            ["International at 2 am", "7.45 pm the evening before"],
            ["International at 10 pm", "3.30 pm"],
          ],
          "Based on reaching two hours early for domestic and three for international flights."
        ),
        p("For arrivals, send the flight number. The driver follows the landing time and meets you with a board. When a wheelchair or a small child is involved, tell us, and we will ask the driver to wait at the nearest permitted point."),
      ],
    },
    {
      heading: "Claim: \"The train is always better than a taxi\"",
      blocks: [
        verdict("partly true", "For one person going to Ahmedabad, Jaipur or Delhi, take the train. We mean it."),
        p("Palanpur Junction is a serious railway station, on the main line between Ahmedabad and Rajasthan, with another line running west towards Kutch. But no train climbs Mount Abu, and none will carry your grandmother to the door of a clinic."),
        table(
          ["Choose the train when", "Choose a cab when"],
          [
            ["You are alone or a couple", "You are three or more"],
            ["The trip is over 300 km", "The place has no station, such as Ambaji or Mount Abu"],
            ["Your bag fits under a seat", "You carry airport luggage"],
            ["Your time is flexible", "You must arrive by a fixed hour"],
          ],
          "Many of our guests do both: train to Palanpur, then a car for the hills."
        ),
      ],
    },
    {
      heading: "Claim: \"Drivers do not wait if the train is late\"",
      blocks: [
        verdict("false", "Not when they know which train it is."),
        p("Give the train number and coach while booking. Our driver follows the running status and comes when you do. Long distance trains reach Palanpur at odd hours, and a car arranged beforehand is worth far more than a search outside the station at 3 am."),
        p("Ask how much waiting is free. If the train is several hours behind, ring us. Sometimes it is better to send the car for another trip and bring it back, and it may cost you less."),
      ],
    },
    {
      heading: "Claim: \"Palanpur has nothing to see\"",
      blocks: [
        verdict("false", "It has a modest amount to see and does not boast about it."),
        ol(
          "**Kirti Stambh**, a tall commemorative tower near the station, built in 1918 by the Nawab in honour of his father.",
          "**Pallaviya Parshwanath**, a Jain temple closely tied to the town's origins.",
          "**The old gates and bazaar**, where you can still ask for attar, the oil-based scent Palanpur is fond of.",
          "**Balaram**, about 25 km out, with a riverside Shiva temple and the Nawab's former hunting lodge, now a hotel."
        ),
        p("The town's most famous export is less visible. Palanpuri Jain families became leading names in the world diamond trade, from Mumbai to Antwerp. The boy who sold you tea may have an uncle in Belgium."),
        p("Four hours is right for the town alone. Add Balaram and take the car for eight."),
      ],
    },
    {
      heading: "Claim: \"You will certainly see a bear at Jessore\"",
      blocks: [
        verdict("false", "Nobody can promise that, and be careful of anyone who does."),
        p("The **Jessore Sloth Bear Sanctuary** covers dry Aravalli hills north of Palanpur. Depending on the gate, it is some 35 to 45 km away. Sloth bears live here, along with leopards, nilgai, wild boar and many birds. Bears prefer dusk, night and their own company."),
        p("Go in winter, take permission from the forest office and walk only with a guide. What you will certainly get is silence, thorn forest and a wide view. Wear closed shoes and dull colours, and leave the speaker at home."),
        p("The last stretch suits an SUV. We ask drivers to return before dark."),
      ],
    },
    {
      heading: "Claim: \"A Gujarat taxi cannot go into Rajasthan\"",
      blocks: [
        verdict("false", "It can, with a tourist permit and the state tax paid."),
        p("The border is only an hour from Palanpur, so crossing it is routine for us. A **Palanpur to Udaipur taxi** covers 203 km in about four hours, for ₹4,466 by sedan, ₹6,496 by SUV or ₹8,120 by Crysta both ways, before tax and toll."),
        table(
          ["Rajasthan trip", "Days", "Comfortable plan"],
          [
            ["Mount Abu", "1 or 2", "Dilwara, lake, Guru Shikhar"],
            ["Udaipur with Nathdwara", "3", "City Palace, Shrinathji darshan"],
            ["Ranakpur and Udaipur", "3", "Marble temple, then the lakes"],
            ["Jodhpur by way of Sirohi", "3", "Mehrangarh and the old city"],
          ],
          "Overnight trips include a daily minimum and the driver's allowance."
        ),
        p("One thing that may not cross back: alcohol. Gujarat is a dry state, and vehicles are checked at the border. Please do not put the driver in a difficult position."),
      ],
    },
    {
      heading: "Claim: \"The cheapest quote wins\"",
      blocks: [
        verdict("false", "The cheapest final bill wins, and that is a different piece of paper."),
        p("Suppose one operator says ₹2,400 for Mount Abu and another says ₹3,100. The first adds tax, parking, waiting and driver food at the end. The second has already counted them. Which one was cheaper?"),
        ol(
          "Ask what is included, item by item.",
          "Ask how many hours and kilometres the price allows.",
          "Ask the model of the car, not only \"AC sedan\".",
          "Ask for all of it in writing.",
          "Then compare."
        ),
        p("If the other quote is still better, take it. You will have spent five minutes and saved real money."),
      ],
    },
    {
      heading: "Claim: \"Six people and their bags fit in any SUV\"",
      blocks: [
        verdict("false", "Six people fit. Their bags would like a word."),
        table(
          ["Car", "People in comfort", "Suitcases then left room for", "Rate from"],
          [
            ["Sedan", "3", "2", "₹11 per km"],
            ["Ertiga or Carens", "4 to 5", "2 or 3", "₹16 per km"],
            ["Innova Crysta", "5 to 6", "3", "₹20 per km"],
            ["Tempo Traveller", "9 to 16", "Ask for the layout", "₹24 per km"],
          ],
          "A roof carrier helps, if you request it while booking."
        ),
        p("For Mount Abu, comfort matters more than on the plains. In the last row, bends feel sharper. Put the people who get carsick in the middle row, by a window, and give them the good view as compensation."),
      ],
    },
    {
      heading: "Claim: \"Nadabet is open every day\"",
      blocks: [
        verdict("false", "The border viewing point is listed as closed on **Mondays**."),
        p("**Nadabet**, on the edge of the Rann, lets visitors see life at the India and Pakistan border, with a museum, displays and a Border Security Force parade before sunset. It is 148 km from Palanpur, three hours each way across flat, empty country."),
        p("Leave at eleven, arrive by two and stay for the parade, which takes place roughly half an hour before the sun goes down. Bring a photo identity card for each adult, water and a scarf for the dust. Fill the tank in Tharad, as pumps become rare after it."),
        p("You will be home around ten at night. With small children, consider staying nearer and returning in the morning."),
      ],
    },
    {
      heading: "Claim: \"Local taxis charge for a full day even for two hours\"",
      blocks: [
        verdict("false", "Shorter hire exists. You only have to ask for it."),
        table(
          ["Hire", "Good match"],
          [
            ["4 hours", "Bank, hospital, two or three visits in town"],
            ["8 hours", "Balaram and Dantiwada, or factories and offices"],
            ["12 hours", "Ambaji with Kumbhariya, or a day in Patan"],
          ],
          "Each comes with its own kilometre limit. Ask for the price of an extra hour as well."
        ),
        p("We pick up from Abu Highway, Deesa Highway, Aroma Circle, Gathaman Gate, Delhi Gate, the station area and Jagana, and from villages around the town."),
      ],
    },
    {
      heading: "Claim: \"Business visitors only come for milk\"",
      blocks: [
        verdict("partly true", "Milk is the giant here. **Banas Dairy** has its headquarters in Palanpur and a large plant at Jagana, a few kilometres from town."),
        p("But visitors also come for Deesa's potatoes and cold stores, for marble units near Ambaji, for seed companies and for the agricultural university at Dantiwada. Their days share a pattern: a train at dawn, three meetings, one long lunch and a return by night."),
        p("For such days, one car is simpler than four autos. We provide a bill in the company's name, a trip sheet with timings and, for repeated visits, the same driver whenever he is free."),
      ],
    },
    {
      heading: "Claim: \"Summer is a bad time to travel here\"",
      blocks: [
        verdict("partly true", "Bad on the plains at two in the afternoon. Lovely in Mount Abu at seven in the evening."),
        table(
          ["Months", "Verdict", "Best use"],
          [
            ["November to February", "Excellent", "Jessore, Nadabet, Balaram, long tours"],
            ["March", "Good", "Udaipur and Ambaji"],
            ["April to June", "Hot", "Escape to Abu; travel before nine"],
            ["July to September", "Green", "Waterfalls, with slower hill roads"],
            ["October", "Festive", "Navratri nights; book cars early"],
          ],
          "In late December, hotels in Abu fill first and cars second."
        ),
        p("In hot weather, ask for the car ten minutes early so that it is cool when the elders get in. It costs nothing and is remembered for years."),
      ],
    },
    {
      heading: "Claim: \"Patan is too far for one day\"",
      blocks: [
        verdict("false", "It is 63 km. You could go, be amazed and come back for dinner."),
        p("Start with **Rani ki Vav** in the morning, when the carvings catch side light. See a patola loom at work. On the way home, stop in **Siddhpur**, 32 km from Palanpur, for its rows of Bohra mansions."),
        p("If you want the Sun Temple at Modhera also, leave by six and take a 12 hour hire. Avoid Wednesday, when Patan's city museum is listed as closed. Our [Mehsana guide](/cab-service-in-mehsana) describes that circuit from A to Z."),
      ],
    },
    {
      heading: "Claim: \"Kumbhariya is just another name for Ambaji\"",
      blocks: [
        verdict("false", "It is a separate place, very close, and most pilgrims drive straight past it."),
        p("**Kumbhariya** has a group of medieval Jain temples in white marble, with ceilings that remind people of Dilwara. The crowd is a fraction of Abu's. If your knees or your calendar rule out the mountain, this is a graceful substitute."),
        p("Ask the driver to add it after Ambaji. It takes an hour. Carry a cloth bag for leather belts and wallets if the temple staff ask you to leave them outside."),
      ],
    },
    {
      heading: "Claim: \"Night travel on this route is unsafe\"",
      blocks: [
        verdict("partly true", "The highway to Ahmedabad is busy all night. The hill road to Mount Abu is a different matter, and we prefer daylight there."),
        p("Trucks form most of the night traffic, and in winter there may be fog. A rested driver, working lights and an extra half hour solve most problems. We will not send a driver out at midnight who has been on the road since morning."),
        ol(
          "Compare the number plate with your message.",
          "Send your live location to one person who is awake.",
          "Stop only at lit pumps or busy dhabas.",
          "Dial 112 in an emergency, and 108 for an ambulance."
        ),
      ],
    },
    {
      heading: "Claim: \"A cab can replace an ambulance\"",
      blocks: [
        verdict("false", "Never. Call **108** when somebody is seriously ill."),
        p("What a taxi does well is the planned visit: a scan in Ahmedabad, dialysis in town, an eye operation in Mehsana. Book the car to wait, because hospital hours stretch. Take the older file, a water bottle, a shawl and a phone charger."),
        p("After an operation, ask the doctor when a road journey is allowed. Then choose an SUV, since stepping up slightly is easier than bending down into a low seat."),
      ],
    },
    {
      heading: "Claim: \"One way costs exactly half\"",
      blocks: [
        verdict("false", "It would be, if cars could fly home by themselves."),
        p("A driver who drops you in Ahmedabad has to return. If another booking is waiting there, your price can drop. If not, part of the empty run is in the fare. So a one-way Palanpur taxi is usually more than half the return price and less than the whole of it."),
        p("Flexible by a few hours? Tell us. It is the easiest discount to give, because it costs nobody anything."),
      ],
    },
    {
      heading: "Claim: \"Groups should always take two cars\"",
      blocks: [
        verdict("false", "From nine people upwards, one Tempo Traveller is usually simpler and often cheaper."),
        p("Compare two Crystas to Mount Abu, about ₹6,480 for distance, with one Tempo Traveller from ₹24 per km, about ₹3,888. The van also keeps the songs, the snacks and the person with the hotel booking in one place."),
        p("Two cars win in one case: when half of the group wants to leave early. Think about your own relatives and decide honestly."),
        p("For a temple tour, a sensible order is Ambaji, Kumbhariya, Mount Abu for the night and home the next evening."),
      ],
    },
    {
      heading: "Claim: \"Dantiwada is only a dam\"",
      blocks: [
        verdict("partly true", "There is a dam, on the Banas river, and in a good monsoon it is a fine sight."),
        p("There is also Gujarat's well-known agricultural university, usually written as SDAU. It is about 26 km from Palanpur. Parents bringing students should come on a weekday before noon, when offices are open. A sedan holds one student, one trunk and two emotional adults."),
        p("From there, Balaram makes a pleasant stop on the way back. Do not swim near the dam or in the river; the current is stronger than it looks."),
      ],
    },
    {
      heading: "Claim: \"You must bargain or you will be cheated\"",
      blocks: [
        verdict("partly true", "Outside a station at midnight, perhaps. With a written quote, there is nothing left to fight about."),
        p("Our starting rates are on this page. The quote lists what is in and what is out. If your plan changes, the change is priced before the car moves. Extra kilometres can be checked against the meter photo from the start of the trip, so take one."),
        p("Tips are your own choice. A kind word and a cup of tea are always accepted."),
      ],
    },
    {
      heading: "Claim: \"Children hate the road to Abu\"",
      blocks: [
        verdict("partly true", "They hate it when they are hungry, hot or squeezed."),
        p("Feed them lightly an hour before the climb. Keep a window slightly open. Hide the phone, since staring at a screen on a bend is the quickest route to trouble. Play \"count the hairpins\" instead."),
        p("Pack a spare shirt for each child and one for yourself. If you need a child seat, bring your own and tell us, so that we send a car in which it can be fixed."),
      ],
    },
    {
      heading: "Claim: \"Delhi by taxi is a good idea\"",
      blocks: [
        verdict("false, mostly", "It is over 800 km. The overnight train does it while you sleep."),
        p("A car makes sense only as a journey in its own right: Palanpur, Udaipur, Jaipur and Delhi over five or six days, with a night in each city. Then the road is the holiday. For a family moving house with elderly parents, it can also be the gentler option, with halts."),
        p("If you only need to be in Delhi tomorrow, book a berth. We will happily drop you at the station."),
      ],
    },
    {
      heading: "Claim: \"All advance payments are risky\"",
      blocks: [
        verdict("partly true", "Pay nothing to anyone who will not give you a name, an office number and a written fare."),
        p("We ask for 15% to hold a car, after you have approved the price. You receive a confirmation, and later the driver's name and vehicle number. Pay only on the details shared from our official number, and never tell anybody your OTP or card PIN. No genuine taxi office needs them."),
        p("Before you pay, ask what happens if you cancel. The answer should be in the same message."),
      ],
    },
    {
      heading: "Claim: \"Booking a taxi in Palanpur, Gujarat takes too many calls\"",
      blocks: [
        verdict("false", "It takes one message, if the message is complete."),
        h3("Send this to +91-9792-000-555"),
        ol(
          "Pickup place and landmark.",
          "Destination, and any stops on the way.",
          "Date, time, and whether you will return.",
          "How many people and big bags.",
          "Train or flight number, if there is one."
        ),
        p("Example: \"Aroma Circle to Mount Abu, Saturday 6 am, back Sunday evening, 5 people, 3 bags.\" That is all we need to suggest a car and send a price."),
        p("For a car within two hours, telephone. We would rather tell you no at once than keep you hoping."),
      ],
    },
    {
      heading: "Claim: \"You can only book this cab service in Palanpur itself\"",
      blocks: [
        verdict("false", "Many trips begin somewhere else and end here."),
        table(
          ["Coming from", "Distance to Palanpur", "Typical traveller"],
          [
            ["Ahmedabad airport", "142 km", "Families returning from abroad"],
            ["Abu Road station", "54 km", "Passengers whose train skips Palanpur"],
            ["Mount Abu", "81 km", "Tourists heading for a night train"],
            ["Udaipur", "203 km", "Road trippers finishing in Gujarat"],
          ],
          "Times are the same as in the other direction, except that evening traffic slows the way out of Ahmedabad."
        ),
        p("You can also book for somebody else. A son in Mumbai may arrange a car for his parents in Vadgam, for example. Give us their phone number as well as yours, and say who will pay the balance. We send the driver's details to both numbers, so nobody has to explain anything at the gate."),
        p("If the older person does not use WhatsApp, we ring them the evening before in Gujarati or Hindi."),
      ],
    },
    {
      heading: "Final claim: \"I still do not know which trip to choose\"",
      blocks: [
        verdict("true for many people", "So here is a short answer."),
        table(
          ["If you have", "And you like", "Go to"],
          [
            ["Half a day", "Quiet and water", "Balaram"],
            ["One day", "Temples", "Ambaji and Kumbhariya"],
            ["One day", "History", "Patan and Siddhpur"],
            ["One long day", "Something unusual", "Nadabet, except on Monday"],
            ["Two days", "Cool air", "Mount Abu"],
            ["Three days", "Palaces and lakes", "Udaipur and Nathdwara"],
          ],
          "Still undecided? Ring and tell us who is travelling. Ages matter more than distances."
        ),
      ],
    },
  ],
  faqs: [
    { question: "How can I book a taxi service in Palanpur?", answer: "Send one complete message to +91-9792-000-555 with route, date, time, people and bags. You get a written fare, and 15% advance confirms the car." },
    { question: "How far is Mount Abu from Palanpur by taxi?", answer: "About 81 km. The drive takes two to two and a half hours, of which the final climb from Abu Road is the slowest part." },
    { question: "What is the taxi fare from Palanpur to Ahmedabad?", answer: "For 292 km both ways, distance costs about ₹3,212 by sedan, ₹4,672 by SUV and ₹5,840 by Innova Crysta. Toll and parking are extra." },
    { question: "How much does a Palanpur to Ahmedabad airport cab cost?", answer: "Around ₹3,124 by sedan, ₹4,544 by SUV and ₹5,680 by Crysta on a return basis. One-way airport transfers are quoted separately." },
    { question: "How long does Palanpur to Ambaji take?", answer: "About an hour and a quarter for 58 km. On full moon days and during Bhadarvi Poonam, it can take several hours." },
    { question: "Is the Gabbar ropeway at Ambaji working?", answer: "It is reported to be closed from 1 January 2027 for replacement. Steps remain the way up, and darshan at the main Ambaji temple does not need the ropeway." },
    { question: "Is there an airport in Palanpur or Deesa?", answer: "Neither has scheduled passenger flights that we could find. Civilian use of Deesa was reported as approved in principle in 2026. Ahmedabad airport is 142 km away." },
    { question: "What is the Palanpur to Udaipur taxi fare?", answer: "For 406 km both ways, about ₹4,466 by sedan, ₹6,496 by SUV and ₹8,120 by Crysta, plus Rajasthan tax, toll and driver allowance." },
    { question: "Can I hire a Palanpur taxi for only four hours?", answer: "Yes. A four hour hire suits errands and visits in town. Eight and twelve hour packages cover places nearby." },
    { question: "On which day is Nadabet closed?", answer: "Monday, according to most listings. Check visitnadabet.com before a long drive, and carry photo identity." },
    { question: "Can I visit Ambaji and Mount Abu in one trip?", answer: "Yes. Two days with a night in Mount Abu is ideal. Doing both in one day is possible but leaves little time at either." },
    { question: "Do you have a van for groups in Palanpur?", answer: "Yes, a Tempo Traveller from ₹24 per km for about 9 to 16 people, subject to booking in advance." },
    { question: "Is a cab service in Palanpur available at night?", answer: "Yes, for trips arranged beforehand, such as station pickups and airport drops. For the hill road to Mount Abu, we suggest travelling in daylight." },
    { question: "Is Rajasthan tax included in the Mount Abu fare?", answer: "Not in the per kilometre rates shown here. Your written quote will say clearly whether it has been added." },
  ],
}
