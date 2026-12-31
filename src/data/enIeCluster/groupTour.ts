import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type IePage } from "./shared"

// Checked 31 December 2026. Outstation day = 250 km x published rate + ₹500 (9 seats 5,500 / 12 seats 6,000 / 16 seats 6,750 / 20 seats 7,500 / 26 seats 8,500). €1 = ₹99.35.
// Delhi packages (8 hours, 80 km) and Urbania prices: src/data/blogExtras/bestCab.ts. Coach prices: /bus-rental-in-delhi. Taj ticket ₹1,300 as on the Taj Mahal page.
// Keywords: Google Ads Keyword Planner, Ireland, English, 31 Dec 2026 (2,314 ideas). golden triangle india 100 to 1k a month; india group tours, small group tours india,
// minibus hire delhi, bus hire delhi, mini bus hire in delhi, escorted tours india, escorted trips to india from ireland, group holidays to india, private tour india,
// india tours for solo travellers, women's travel group india, tempo traveller 12 seater, tempo traveller hire rates, luxury tempo traveller, 26 seater minibus: 10 to 100 each.
// RECHECK: Irish licence rules for people who sell group trips (Irish Aviation Authority) and the minibus rules in the old city of Jaipur.
export const groupTour: IePage = {
  slug: "india-group-tour-minibus-hire",
  navTitle: "India group tour and minibus hire",
  navNote: "Minibus with driver from Delhi for 6 to 50 people: 2027 rates in euro, routes and planning",
  metaTitle: "India Group Tours 2027: Minibus Hire Delhi with Driver",
  metaDescription: "India group tours from Ireland by private minibus: hire a 9 to 26-seater with driver in Delhi from €55 a day in 2027. Routes, rates, sizes and tips.",
  h1: "India Group Tours by Minibus",
  h1Tagline: "Minibus Hire Delhi with Driver",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "india group tours",
  ctaHeading: "Get a minibus price for your group",
  intro: "Most **India group tours** put you on a coach with strangers and a fixed plan. There is another way: bring your own people and hire the wheels. With **minibus hire in Delhi**, your club, class, parish or circle of friends gets a private vehicle with a driver, from 9 to 26 seats, and goes where it likes. Here are the 2027 rates in euro, the right size for your number, tested routes and the small things that keep a group happy.",
  quick: {
    q: "How much does it cost to hire a minibus with driver in Delhi?",
    a: "For tours outside the city, a 9-seater costs **₹5,500 (€55) a day**, a 12-seater **₹6,000 (€60)**, a 16-seater **₹6,750 (€68)** and a 26-seater **₹8,500 (€86)**. Each day holds 250 km and the driver's allowance. Twelve people in a 16-seater pay **about €6 each per day**. Toll, parking, state tax and GST are added to the bill.",
  },
  hero: img("/guest-photos/tour-group-with-garlands-beside-white-van.jpg", 1400, 1050, "A group with garlands before departure", "Eight travellers wearing orange marigold garlands in front of a long white minibus in India"),
  sections: [
    S("Minibus hire rates 2027 in euro: 9 to 26 seats",
      fleetTable("ie", [5, 10], "Whole vehicle with driver, 250 km a day on average, ₹500 driver allowance counted. €1 is about ₹99.35. Toll, parking, state tax and GST are extra."),
      "In India this vehicle is called a **Tempo Traveller**, and that is the name you will see on every quote. It is a tall minibus with rows of single and double seats, a centre aisle and a sliding or folding door at the side.",
      "Kilometres are added up over the tour. If you drive 380 km on Monday and stay in one town on Tuesday, both days share the 500 km between them. Only what goes beyond the total is charged, at the per-km rate of your vehicle."
    ),
    {
      ...S("Which size of minibus does your group need?",
        "Seats on paper and seats in comfort are two different numbers. Bags from Ireland are big, and most of these vehicles have only a small space behind the last row. Read the table from the left:",
        table(
          ["Your group", "Large bags", "Book this", "Free seats"],
          [
            ["6 to 7", "up to 7", "[9-seater](/9-seater-tempo-traveller-in-delhi)", "2 to 3"],
            ["8 to 10", "up to 10", "[12-seater](/12-seater-tempo-traveller-in-delhi)", "2 to 4"],
            ["11 to 14", "up to 13", "[16-seater](/16-seater-tempo-traveller-in-delhi)", "2 to 5"],
            ["15 to 18", "up to 16", "[20-seater](/20-seater-tempo-traveller-in-delhi)", "2 to 5"],
            ["19 to 24", "up to 20", "[26-seater](/26-seater-tempo-traveller-in-delhi)", "2 to 7"],
          ],
          "A guide for planning. Seat plan and boot differ from vehicle to vehicle, and we confirm both before you pay."
        ),
        "If your number falls on the edge, take the next size up. The step from a 12 to a 16-seater costs ₹750 (€8) a day for the whole group. That is the cheapest comfort you can buy in India."
      ),
      photo: img("/guest-photos/group-van-interior-tan-pushback-seats.jpg", 1200, 1600, "Inside a group van", "Tan leather recliner seats with cup holders and seat belts on both sides of the aisle in a group van"),
    },
    S("Small group tours in India: private minibus or escorted tour?",
      "People who look for **small group tours in India** usually find two products, and the brochures seldom explain the difference.",
      table(
        ["Point", "Escorted tour", "Your own minibus"],
        [
          ["Who travels with you?", "Strangers, often 12 to 20", "Only people you know"],
          ["Start date", "Fixed departures", "The day you choose"],
          ["Daily plan", "Printed months ahead", "Yours, changed over breakfast if need be"],
          ["Tour leader", "Included", "One of you, plus local guides by the hour"],
          ["Hotels", "Chosen by the operator", "Chosen by you"],
          ["Shopping stops", "Sometimes part of the deal", "Only if you ask"],
          ["Best for", "People who want no planning at all", "Groups with one good organiser"],
        ]
      ),
      "To be clear about our own part: Go India Cab supplies the **vehicle and the driver**. We do not sell flights, hotels or complete packages. If you want **escorted trips to India from Ireland** with a tour manager from Dublin, a licensed Irish operator is the right address. If you want freedom and a clear price for the road, read on."
    ),
    {
      ...S("India tour from Ireland for clubs, parishes and old friends",
        "Who hires a whole minibus? From what we see in enquiries, groups come in a few familiar shapes, and each has its own weak point.",
        table(
          ["Group", "What works", "What to watch"],
          [
            ["GAA or sports club", "Early starts, long days", "Someone must keep the kitty"],
            ["Choir or trad musicians", "Evening concerts in small halls", "Fragile cases need their own seat"],
            ["Parish or faith group", "Delhi, Agra, Amritsar, Varanasi", "Ask about Mass times in advance"],
            ["Book or history club", "Fewer places, good guides", "Everybody wants the front seat"],
            ["Three generations of one family", "Two nights in each hotel", "Naps and early dinners"],
            ["Work colleagues", "Four to six days", "Agree on cost before you go"],
          ]
        ),
        "A group of eight to fourteen is the sweet spot. You can sit round one table, hear one guide and still fit into a single vehicle."
      ),
      photo: img("/guest-photos/india-gate-delhi-tour-group.jpg", 1200, 900, "A small group at India Gate, Delhi", "Seven travellers in casual clothes standing on the avenue in front of India Gate in New Delhi"),
    },
    S("Minibus or several cars? The sums for 8, 12 and 18 people",
      table(
        ["People", "One minibus, per day", "Cars, per day", "You save"],
        [
          ["8", "12-seater: ₹6,000 (€60)", "2 Innova Crysta: ₹9,000 (€91)", "€30"],
          ["12", "16-seater: ₹6,750 (€68)", "3 Innova Crysta: ₹13,500 (€136)", "€68"],
          ["18", "20-seater: ₹7,500 (€75)", "4 Innova Crysta: ₹18,000 (€181)", "€106"],
        ],
        "Outstation day rates with 250 km per vehicle, before toll and taxes."
      ),
      "Money is only half of it. In one vehicle, stories are shared, nobody takes a wrong turn and the plan is explained once. Still, cars are the better choice when your group wants to split up every day, when half of you fly home earlier, or when most of the route runs through narrow hill roads.",
      "A mix is possible too. A minibus for the main party and one car for grandparents who like to go back to the hotel after lunch is a setup that keeps the peace."
    ),
    S("Bus hire in Delhi for one day: city tours and airport runs",
      "You may need the vehicle for a day in the capital only. For that there is a local package with **8 hours and 80 km**:",
      table(
        ["Vehicle", "8 hours, 80 km", "100 km package", "Extra km"],
        [
          ["Tempo Traveller, 12 seats", "₹5,500 (€55)", "₹6,000 (€60)", "₹25"],
          ["Tempo Traveller, 16 seats", "₹6,000 (€60)", "₹6,800 (€68)", "₹28"],
          ["Tempo Traveller, 20 seats", "₹7,800 (€79)", "₹8,500 (€86)", "₹40"],
        ],
        "Indicative starting prices within the city. Parking, night charges and GST are extra."
      ),
      "A good first day: Humayun's Tomb at nine, Lodhi Garden, lunch, the drive past India Gate, then the Bangla Sahib Gurdwara, where volunteers cook for thousands. Leave **Old Delhi** for a separate morning. The lanes round Chandni Chowk are far too tight for a minibus, so you get out at the edge and climb into cycle rickshaws, two by two.",
      "Traffic is heaviest from nine to eleven and again from five to eight. A group needs longer than a couple to get in and out, so plan three sights a day in Delhi, not five."
    ),
    {
      ...S("Tempo Traveller or Force Urbania: what is the difference?",
        "Both are built by the same Indian company, Force. The **Urbania** is the younger model, with bigger windows, a smoother ride and usually individual seats. It costs more.",
        table(
          ["In Delhi, 8 hours and 80 km", "Tempo Traveller", "Urbania"],
          [
            ["12 seats", "₹5,500 (€55)", "₹6,500 (€65)"],
            ["16 seats", "₹6,000 (€60)", "₹7,200 (€72)"],
            ["20 seats", "₹7,800 (€79)", "₹8,500 (€86)"],
          ],
          "Starting prices. For tours outside Delhi we quote the Urbania by route and date."
        ),
        "Our honest view: for four or five days on good highways the standard Traveller is fine. For ten days, or with several people over sixty, the Urbania earns its extra cost. There are fewer of them, so ask early from November to March.",
        "Those who search for a **luxury Tempo Traveller** will also meet names such as Maharaja or 1x1. That means fewer, wider armchairs in the same body. A vehicle with 16 normal seats may have only nine or ten of these."
      ),
      photo: img("/tempo/white-urbania-group-van-parked-city-road.jpg", 1600, 1200, "A white Force Urbania", "White Force Urbania minibus with large side windows parked at the side of a wide city road"),
    },
    S("Groups of 27 to 50: coach hire in India",
      "Above 26 people you need a real bus. Mini coaches with 27 to 35 seats cost about **₹8,000 to ₹10,000 (€81 to €101) a day**, and full-size coaches with 40 to 50 seats about **₹11,000 to ₹13,000 (€111 to €131)**. These are guide prices, and the exact one depends on date and route.",
      "A coach has a proper luggage hold, which a minibus lacks. On the other hand it may not enter many old towns, it needs a place to turn and it is slower on country roads. For 30 people we often suggest **two 16 or 20-seaters** instead. One can leave early with the photographers, the other after a long breakfast.",
      "Sizes and conditions are listed under [bus rental in Delhi](/bus-rental-in-delhi)."
    ),
    S("Golden Triangle India for groups: 6 days by minibus",
      "Delhi, Agra and Jaipur form the **Golden Triangle**, one of the most searched India routes in Ireland, and for a first group trip it is hard to beat. The roads are good and no drive is longer than six hours.",
      table(
        ["Day", "Morning", "Afternoon"],
        [
          ["1", "Land in Delhi, rest", "Short walk, early dinner together"],
          ["2", "New Delhi by minibus", "Old Delhi by rickshaw"],
          ["3", "Drive to Agra", "Agra Fort, sunset over the river"],
          ["4", "Taj Mahal at opening time", "Fatehpur Sikri, on to Jaipur"],
          ["5", "Amber Fort", "Block printing class or bazaar"],
          ["6", "City Palace", "Back to Delhi, night flight"],
        ]
      ),
      "Fourteen friends in a 16-seater pay ₹40,500 (€408) for the six days, which is **€29 each**. Tickets, dates and other versions of the loop are in our guide to the [Golden Triangle tour by taxi](/en-ie/golden-triangle-tour-from-ireland)."
    ),
    {
      ...S("Taj Mahal with a group: how to avoid losing an hour",
        "Twenty people at a ticket window are no fun for anyone. Buy all tickets online the evening before. For foreign guests the entry with the mausoleum costs **₹1,300 (€13)**, and children under 15 go free with proof of age. The monument is shut every Friday.",
        ol(
          "Hand out tickets on the bus, not at the gate.",
          "Leave food, tripods, big bags and lighters on board. Security sends people back for them.",
          "Take the group photo first, while the light is soft and everyone is still there.",
          "Then split up for ninety minutes and meet at a fixed point, for example the red gate.",
          "Give every person a card with the driver's number and the name of the parking area."
        ),
        "The bus stops well short of the monument, because fuel engines are kept away from the marble. Battery carts cover the last stretch. A day trip from Delhi and back is about 470 km, or roughly ₹12,250 (€123) in a 16-seater. More on opening hours is in the [Delhi to Taj Mahal taxi](/en-ie/delhi-to-taj-mahal-taxi) guide, and vehicles are on the [Delhi to Agra Tempo Traveller](/delhi-to-agra-tempo-traveller) page."
      ),
      photo: img("/guest-photos/taj-mahal-agra-group-tour.jpg", 1200, 900, "Everyone in one picture at the Taj Mahal", "Around thirty travellers in two rows on the red stone path with the white Taj Mahal behind them"),
    },
    S("10-day North India tour for groups: three routes that work",
      table(
        ["Route", "Overnight stops", "Good for", "Longest drive"],
        [
          ["Forts and tigers", "Delhi, Agra, Ranthambore, Jaipur, Pushkar", "Mixed groups, families", "6 hours"],
          ["Faith and mountains", "Delhi, Agra, Haridwar, Rishikesh, Amritsar", "Parishes, yoga classes", "8 hours"],
          ["Palaces and lakes", "Delhi, Jaipur, Jodhpur, Udaipur, flight back", "Clubs that like history", "7 hours"],
        ],
        "All start and end in Delhi, with two nights in at least three of the places."
      ),
      "Ten days in a 16-seater cost **₹67,500 (€679)**, with 2,500 km in the price. Shared by twelve, that is about €57 a head for all the driving of the holiday.",
      "Do you have two weeks? Then the full circle through the desert is possible. It is described in our [Rajasthan tour with driver](/en-ie/rajasthan-tour-with-driver) guide. For the mountain route, read [Delhi to Rishikesh taxi](/en-ie/delhi-to-himalayas-rishikesh-taxi), and for the Golden Temple the [Delhi to Punjab taxi](/en-ie/delhi-to-punjab-taxi-from-ireland) page."
    ),
    {
      ...S("Jaipur and Rajasthan by minibus: where the bus must wait",
        "Forts were built to keep large vehicles out, and they still do it well. At **Amber** the minibus parks in the village below, and you go up on foot or by shared jeep. In the walled city of Jaipur stopping is limited. In Udaipur, Jaisalmer and old Jodhpur the lanes belong to scooters and cows.",
        "So choose hotels by one question: **can a 20-seat vehicle stop at the door?** If not, ask how the luggage gets there. Many heritage hotels send a small van or porters, but they need to know that sixteen suitcases are coming, not two.",
        "Good news for walkers: once you are out of the bus, these old towns are best on foot anyway."
      ),
      photo: img("/guest-photos/amber-fort-jaipur-steps-group.jpg", 960, 1280, "A group on the steps of Amber Fort", "Large tour group sitting and standing on the wide yellow steps below a gate of Amber Fort near Jaipur"),
    },
    {
      ...S("Varanasi and South India: when a group should fly",
        "Varanasi is more than 800 km from Delhi. You can do it by road with a night on the way, but most groups are better off with a flight or a train and a local minibus at the other end. The evening boat ride on the Ganges is worth every cent. One wooden boat takes the whole party.",
        "The same is true for **Kerala, Goa and the rest of South India**. A **South India group tour** is a fine idea, only not from a base in Delhi. Fly to Kochi and hire there.",
        "What about both in one trip? With 16 days it works: nine in the north by minibus, one flight, six in the south."
      ),
      photo: img("/guest-photos/varanasi-ganga-boat-ride-group-of-travellers.jpg", 1600, 1068, "One boat for everybody, Varanasi", "About twenty-five young travellers sitting close together in a wooden boat on the Ganges in Varanasi"),
    },
    {
      ...S("School tours and transition-year trips to India",
        "A trip to India can be the best week of transition year, and the one with the longest checklist. The transport part is the piece we can help with.",
        table(
          ["Question from parents", "What to settle"],
          [
            ["Is there a seat belt for each pupil?", "Ask us in writing. Not every older minibus has belts in all rows, so it must be part of the order."],
            ["Who sits with them?", "At least one teacher in the front row and one in the last."],
            ["Do they travel at night?", "No. Plan arrival before dark, every day."],
            ["Who can reach the bus?", "Two teachers have the driver's number, and our office is on call."],
            ["What if a pupil is ill?", "A spare car can be sent, if you name this need early."],
          ]
        ),
        "Your school's own rules on ratios, insurance and vetting come first, of course. Ask your insurer whether the policy covers India and all planned activities. Tell us the ages, so that we can plan breaks every two hours."
      ),
      photo: img("/guest-photos/taj-mahal-agra-youth-group.jpg", 1200, 900, "A youth group in Agra", "More than fifty young people posing in rows on the lawn in front of the Taj Mahal"),
    },
    S("Senior group tours: India at an easy pace",
      "Active retirement groups are often the most curious guests and the best at being on time. They do need a plan with air in it.",
      ol(
        "**One big sight before lunch,** and something light after a rest.",
        "**No more than four hours of driving** on a normal day.",
        "**A folding step** for the bus door. The first step of a Tempo Traveller is high, so mention this when you order.",
        "**Hotels with a lift,** or rooms on the ground floor.",
        "**Seats that rotate,** so that everybody has a turn at the front.",
        "**A doctor's letter** for each regular medicine, kept in the hand luggage."
      ),
      "Wheelchairs can travel folded in the back. A vehicle with a ramp is rare in India. Please ask well in advance, and do not rely on it until it is confirmed in writing. Speak to your GP about vaccinations six to eight weeks before you leave."
    ),
    {
      ...S("India tours for solo travellers: how to fill a minibus",
        "Many Irish people search for **group tours for solo travellers** because friends do not have the time or the nerve. We should be honest here: we do not match strangers or sell single seats. A minibus is hired as a whole.",
        "What you can do is build your own group. Six people make a 9-seater affordable at about €9 a day each. Good places to find them are a hiking club, an evening class, a yoga studio or your workplace. Meet twice before you book. Talk about money, bedtimes and snoring, in that order.",
        "If you would rather join a ready-made party, look for an operator with a policy for **single travellers**, and ask what the single room costs. For one or two people who prefer to go alone, a car with driver is the better choice. See [private taxi in India for Irish visitors](" + HUB + ")."
      ),
      photo: img("/tempo/young-friends-with-snacks-beside-grey-group-van.jpg", 1280, 960, "Six friends, one van", "Six young people holding snack packets beside a grey group van with large windows"),
    },
    S("Women's travel groups in India",
      "A private minibus suits a **women's travel group** very well. You arrive together, you know the driver, and nobody waits alone at a station. Some habits make it easier still: book hotels with a reception that is open all night, arrive by daylight, and keep one phone in the group charged and switched on.",
      "Ask for a female guide in Delhi or Jaipur if you prefer one. There are good ones, though they are booked early. Women drivers for large vehicles are still very rare, and we would not promise you one.",
      "There is a fine Irish reason to come in 2027. **Margaret Cousins** from Boyle in County Roscommon, a suffragist who went to prison for the cause in London and in Ireland, helped to found the All India Women's Conference in **1927**. A hundred years on, that makes a good toast on the last evening."
    ),
    S("What a 10-day group holiday in India costs per person",
      table(
        ["Item", "Each, in a group of 12"],
        [
          ["16-seat minibus with driver, 10 days", "€57"],
          ["Toll, state tax, parking (allowance)", "€10 to €14"],
          ["Nine nights, sharing a good mid-range room", "€225 to €350"],
          ["Entrance fees", "€80 to €110"],
          ["Meals and water", "€110 to €160"],
          ["Local guides, shared", "€15 to €25"],
          ["Tips", "€15 to €20"],
          ["**On the ground in India**", "**€512 to €736**"],
        ],
        "The minibus is our price. All other lines are estimates for planning. Flights, visa, insurance and shopping are not included."
      ),
      "Notice how small the first line is. That is why it makes little sense to save on the vehicle by choosing one that is too small. A single room adds about the same again to the hotel line, so ask early who is willing to share."
    ),
    S("How to organise a group trip to India: a calendar",
      table(
        ["Before departure", "What to do"],
        [
          ["9 to 12 months", "Find out who is really coming. Take a deposit, not a promise."],
          ["7 to 9 months", "Fix the dates and ask airlines for a group fare. Many count ten people as a group."],
          ["5 to 6 months", "Book hotels, then reserve the minibus for the same dates."],
          ["2 to 3 months", "Vaccination talk, travel insurance, second payment."],
          ["4 to 5 weeks", "Everybody applies for the visa and sends you a copy."],
          ["2 weeks", "Final list to us: names, flights, hotel addresses, phone of the leader."],
          ["2 days", "Message group with the driver's name and number plate."],
        ]
      ),
      "Every traveller needs a separate visa, children included. The steps, the photo rules and the fee are in our [India visa from Ireland](/en-ie/india-visa-from-ireland) guide.",
      h3("A word on Irish law"),
      "Organising a trip among friends is one thing. Selling flights and hotels together to the public is another, and it can require a **travel trade licence** and protection for the customers' money. If you collect payments for a larger group, ask the **Irish Aviation Authority** first whether the rules apply to you."
    ),
    {
      ...S("On the road: breaks, meals and who sits where",
        "A full minibus runs on three things: toilets, tea and fairness. We plan a stop roughly every two hours at a highway restaurant with clean washrooms. Order as soon as you sit down, because a table of fourteen takes the kitchen by surprise.",
        "**Seats:** change places each morning, one row forward. The back bench bounces most, so give it to the young and the brave. The place beside the driver is lovely for views, but it is not for the person who falls asleep.",
        "**Meals:** choose two or three dishes to share for every four people. Vegetarian food is the safe and tasty choice on the road. Write allergies in capital letters on a card and show it.",
        "**Time:** say 8:45 when you want to leave at nine. After day two, everybody knows, and it still works."
      ),
      photo: img("/guest-photos/family-group-with-force-urbania-at-highway-dhaba.jpg", 1400, 946, "Tea stop at a roadside dhaba", "Eight people of different ages in front of a white Urbania minibus outside a highway restaurant"),
    },
    S("Your driver, the working day and tipping",
      "The person at the wheel of a minibus holds a licence for commercial vehicles and drives these routes week in, week out. They look after the vehicle, know the parking places and speak enough English for daily matters. They are not a guide, and at monuments only licensed guides may lead a group.",
      "A normal day is eight to ten hours from first start to last stop. If you have an early sunrise visit, keep the evening free, so that the driver gets a full night's sleep. That is a safety matter for all of you, not a courtesy.",
      "**Tips** are voluntary. For a group, one envelope at the end is the simplest way. Many groups give between ₹500 and ₹1,000 a day in total if they were pleased, handed over by the leader with a few words of thanks."
    ),
    S("Best months for group tours to India",
      table(
        ["When", "Weather in the north", "For groups"],
        [
          ["Mid-October to November", "Dry, 25 to 33°C", "First choice. Diwali is on 29 October 2027"],
          ["December to mid-January", "Mild days, cold nights, fog", "Fine, but allow for late starts and full hotels"],
          ["Late January to mid-March", "20 to 30°C, clear", "Excellent. Holi is on 22 March 2027"],
          ["April to June", "35 to 45°C", "Only for the mountains"],
          ["July to September", "Hot, humid, heavy showers", "Cheaper, greener, slower roads"],
        ],
        "Festival dates follow the moon and are confirmed later in the year."
      ),
      "Schools can only travel in the holidays. For them the **October mid-term** and **Easter** are the best windows. Minibuses are scarce in November and December, so reserve three to four months ahead for those."
    ),
    S("Arriving in Delhi as a group: from belt to bus in one go",
      "Everyone on the same flight? Then agree on one meeting point after baggage reclaim, count, walk out together and count again. The driver or a colleague stands in the arrivals hall with the name of your group.",
      "If you land on two or three flights, the gap decides. Up to an hour and a half, one bus waits for all. Beyond that, a car for the first arrivals is cheaper than a tired group on airport chairs.",
      "After a night flight, go to the hotel. Ask for early check-in when you book, or arrange breakfast and a room for the bags. The first long drive should wait until the next morning. Meeting points and fares for single cars are on our [Delhi airport taxi from Ireland](/en-ie/delhi-airport-taxi-from-ireland) page."
    ),
    S("What to check before you pay for a minibus",
      ol(
        "**Photos of the real vehicle,** inside and outside, not a catalogue picture.",
        "**Year of the vehicle** and the number of working seat belts.",
        "**Air conditioning** with outlets in every row.",
        "**Permits** for each state on your route.",
        "**Kilometres** in the price and the rate for extra ones.",
        "**Everything that is not included,** as a list: toll, tax, parking, night charge, GST.",
        "**What happens after a breakdown.** The answer should be a replacement vehicle.",
        "**Cancellation terms,** because in a group somebody always drops out."
      ),
      "Compare two offers only when both answer all eight points. The cheaper one often leaves out the state tax, which for a minibus is far higher than for a car."
    ),
    S("How to book a minibus with driver from Ireland",
      ol(
        "Count your people and their large bags.",
        "Write down the places and nights, even if the order is still open.",
        "Send both to us on [WhatsApp](" + WA + "), with the month or the exact dates.",
        "We suggest a size, check distances and driving hours, and send a written price in rupees.",
        "Pay 15% to reserve. The balance follows during the tour.",
        "Send the final list two weeks before you fly, and receive the driver's details shortly before the start."
      ),
      "One contact person is enough, and it makes everything quicker. More pictures and seat plans are on the [Tempo Traveller hire in Delhi](/tempo-traveller-on-rent-in-delhi) page."
    ),
  ],
  faqs: [
    Q("What is a Tempo Traveller?", "It is the common Indian name for a tall minibus with 9 to 26 seats, air conditioning and a driver. If you ask for a minibus in Delhi, this is what you get."),
    Q("How much is a 12-seater minibus in Delhi per day?", "₹5,500 (€55) for 8 hours and 80 km in the city, or ₹6,000 (€60) for a tour day with 250 km outside it."),
    Q("What does a 26-seater minibus cost?", "₹8,500 (€86) a day with 250 km and driver allowance. Extra kilometres are charged at ₹32."),
    Q("Can I hire a minibus in India without a driver?", "We do not offer it. All our vehicles come with a driver, which is also what we would advise for a group."),
    Q("How many people make a small group tour?", "Usually 6 to 16. Below six, a large car is cheaper. Above sixteen, meals and museum visits become slower."),
    Q("Do you sell seats on a shared group tour?", "No. You hire the whole vehicle for your own party. We do not combine separate travellers."),
    Q("Do you arrange escorted tours of India from Ireland?", "No. We provide minibus and driver. For a package with flights and a tour manager, contact a licensed Irish travel company."),
    Q("Is a guide included in the minibus price?", "No. Hire licensed local guides in each city. One guide for the whole group costs each person very little."),
    Q("Is there room for luggage?", "Some, behind the last row or under the seats, depending on the model. Leave two to four seats free, or book the next size."),
    Q("Does the minibus have a toilet?", "No. Vehicles of this size in India do not have one. We stop about every two hours."),
    Q("Is there Wi-Fi or a charging point on board?", "Charging points are common, Wi-Fi is not. Bring a power bank, and share data from one phone with an Indian SIM card."),
    Q("Can we play our own music?", "Yes. Most vehicles have Bluetooth or a cable. The driver needs to hear the traffic, so keep the volume moderate."),
    Q("May we drink alcohol on the bus?", "No. Rules on alcohol differ from state to state, and drinking in a vehicle can lead to a fine. Keep it for the hotel."),
    Q("Can the minibus take us to the Taj Mahal and back in one day?", "Yes, with a start at about five in the morning. It is a long day of twelve to fourteen hours, so one night in Agra is better for older guests."),
    Q("Can a minibus go to Shimla or Manali?", "Yes, up to about 20 seats is sensible. Some hotels in the hills have no parking for large vehicles, and drives take longer than by car."),
    Q("Which is better for ten people, a minibus or two cars?", "The minibus. It costs €60 a day instead of €91 and keeps you together. Take two cars if you want to split up often."),
    Q("Can we change the route during the tour?", "Yes, if hotels and permits allow it. Our office tells you the extra cost before you decide."),
    Q("What if one person has to go home early?", "We can arrange a separate car to the nearest airport at the normal fare."),
    Q("Do children pay less?", "The price is for the vehicle, so there is no fare per child. Every child needs a seat, and you should bring child seats from home."),
    Q("How do we split the cost fairly?", "Divide the vehicle by the number of people at the start and collect it before departure. An app for shared expenses helps with meals and tickets."),
    Q("How far ahead should we book a minibus?", "Three to four months for October to March, and four to six weeks in the other months. Urbania and luxury models need longer."),
    Q("What happens if the minibus breaks down?", "The driver calls our office, and we arrange a repair or another vehicle. Ask us to put this into your written quote."),
    Q("Can we pay in euro?", "The price is in rupees. If you pay by card, your bank converts it. The euro figures on this page are a guide at about ₹99.35 to the euro."),
  ],
}
