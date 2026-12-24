import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { TaxiRich } from "./uttarakhand"

const GUESTS: GuestPhoto = { src: "/uttarakhand-photos/guests-and-driver-beside-white-toyota-go-india-cab.jpg", width: 800, height: 1067, caption: "Guests with a Go India Cab driver before setting out", alt: "Two guests beside their driver and a white Toyota with Go India Cab lettering, ready for a road trip" }
const SEATS: GuestPhoto = { src: "/hyderabad-photos/urbania-interior-cream-leather-seats-mood-lighting.jpg", width: 800, height: 1067, caption: "Group van seating for long hill journeys", alt: "Cream reclining seats inside a group van used for family trips from Delhi to Himachal Pradesh" }
const VAN: GuestPhoto = { src: "/hyderabad-photos/force-urbania-white-group-van-sunset.jpg", width: 1000, height: 750, caption: "A white group van at sunset", alt: "White group van parked at sunset, an option for larger parties travelling from Delhi to the Himachal hills" }

export const himachalRich: TaxiRich = {
  slug: "delhi-to-himachal-taxi-service",
  state: "Himachal Pradesh",
  fare: { mode: "docs", perKmDoc: "manali-cab", slugs: ["shimla-cab", "manali-cab", "dharamshala-cab-service", "mcleodganj-cab", "dalhousie-cab-service", "kullu-cab", "kasol-cab-service", "chamba-cab-service", "palampur-cab-service", "spiti-valley-cab-service"] },
  description:
    "Hire a car with a driver from Delhi for Shimla, Manali, Dharamshala, Dalhousie, Kullu, Kasol and the quieter valleys. Compare the 2027 price list by destination and vehicle, plan your route and see the full fare breakup before you book.",
  metaTitle: "Delhi to Himachal Taxi Fare 2027: Price List & Routes",
  metaDescription:
    "Delhi to Himachal taxi for Shimla, Manali, Dharamshala, Dalhousie and more. 2027 price list by car, per km rates, itineraries and hill road tips.",
  photos: { 4: GUESTS, 8: SEATS, 13: VAN },
  sections: [
    {
      heading: "What does a Delhi to Himachal taxi booking give you?",
      blocks: [
        p("Himachal Pradesh is a state of valleys, and almost every one of them is a different holiday. Shimla is colonial avenues and toy train nostalgia. Manali is rivers, snow and orchards. Dharamshala blends a Tibetan town with a cricket ground under the Dhauladhar. Dalhousie and Chamba are slower and older. A car with a driver lets you reach any of these from your own door without fitting your family around a bus or train timetable."),
        p("You can take a **one way drop** when you are staying on or returning by another route, a **return booking** when you want the same car throughout, or a **circuit** that joins two or three places. Collection is possible from Delhi, Noida, Ghaziabad, Gurugram, Faridabad, IGI Airport and the main railway stations."),
        p("This page is the starting point for the whole state. Use it to compare destinations and fares, then open the individual route page for the town you choose, where the road, sights and questions are covered in far more detail."),
      ],
    },
    {
      heading: "Delhi to Himachal taxi price list 2027",
      slot: "fares",
      blocks: [
        p("The table shows distance, driving time and indicative fares from Delhi for each destination. Where a range appears, the final figure follows your dates, pickup area, halt nights and sightseeing. Where it says on request, that car is priced individually for your journey."),
      ],
    },
    {
      heading: "Per kilometre rate list for extra running",
      slot: "perkm",
      blocks: [
        p("The fare covers the journey that is written into your quote. Side trips, detours and added days are charged by distance. The rates below are those of the Manali route and give a fair idea; the figure for your own destination is shown on its route page and in your quote."),
      ],
    },
    {
      heading: "What is included in the fare and what is extra?",
      blocks: [
        p("Two quotes that look alike can differ by a large sum once the extras are added. Ask for each item to be marked as included or payable."),
        ol(
          "**Basic hire and distance.** The car, the kilometres covered and the number of days.",
          "**Driver allowance.** Charged per day where the driver stays out overnight.",
          "**Toll plazas.** On the plains highways and on newer hill stretches and tunnels.",
          "**State entry tax.** Levied on vehicles entering Himachal and, on some routes, other states.",
          "**Parking.** Often paid and scarce in hill towns, especially near malls and temples.",
          "**Night running.** Late evening and early hours may carry a charge.",
          "**GST.** Added where applicable."
        ),
        p("Activities such as ropeway rides, paragliding, rafting and forest entry are paid by you to the operator. So are local union taxis in places where an outside vehicle is not allowed to go further."),
      ],
    },
    {
      heading: "One way, return or circuit: which booking suits you?",
      blocks: [
        p("A one way drop is not half of a return fare, because the car often climbs for a full day and comes back empty. It still makes sense when you plan a long stay, a trek that ends elsewhere or a flight home from the hills."),
        p("A return booking suits holidays. The driver stays with you, luggage can remain in the car between hotels and local sightseeing does not depend on finding a taxi each morning. A circuit, such as Shimla, Manali and back, is priced as one plan and avoids repeating any road."),
        p("If you are unsure, send us your dates and the places you have in mind. Comparing the two figures side by side takes a few minutes and usually settles the question."),
      ],
    },
    {
      heading: "Destination guide: Shimla, Kasauli and Nahan",
      blocks: [
        h3("Delhi to Shimla taxi"),
        p("The nearest of the big hill stations, about 340 to 350 km away. It suits a long weekend. The Ridge, Christ Church, Jakhoo and the old mall are walkable, while Kufri and Mashobra need the car. Peak season brings queues at the town entry, so choose a hotel with clear vehicle access. Full details are on the [Delhi to Shimla cab](/delhi-to-shimla-cab) page."),
        h3("Delhi to Kasauli cab"),
        p("A small cantonment town roughly 290 km from Delhi, known for pine walks, the Gilbert Trail and sunset views towards the plains. It is a good first hill trip for elderly parents because the distance is manageable and the pace is gentle. Ask for a quote with your hotel location."),
        h3("Delhi to Nahan"),
        p("Around 250 km away, Nahan is a quiet town in the lower hills, often used as the way to Renuka lake and its temple. It suits pilgrims and families who want greenery without a very long drive."),
      ],
    },
    {
      heading: "Destination guide: Manali, Kullu and Kasol",
      blocks: [
        h3("Delhi to Manali taxi"),
        p("About 530 to 540 km, a full day on the road. Hadimba temple, Old Manali and Solang are the usual outings. Rohtang side travel is controlled by permits and weather, and often needs a local vehicle. See the [Delhi to Manali cab](/delhi-to-manali-cab) page."),
        h3("Delhi to Kullu cab"),
        p("Roughly 480 to 520 km. Kullu is calmer than Manali, with the Raghunath temple, Naggar across the river and a famous week of Dussehra. Read the [Delhi to Kullu cab](/delhi-to-kullu-cab) guide."),
        h3("Delhi to Kasol taxi"),
        p("Around 500 to 520 km into the Parvati valley, popular with young travellers and walkers. Manikaran is close by. The last stretch from Bhuntar is narrow. Details are on the [Delhi to Kasol cab](/delhi-to-kasol-cab-service) page."),
      ],
    },
    {
      heading: "Destination guide: Dharamshala, McLeodganj and Palampur",
      blocks: [
        h3("Delhi to Dharamshala taxi"),
        p("About 470 to 480 km through Pathankot or by way of Una. Visitors come for the stadium, Norbulingka, Kangra fort and temple visits. The [Delhi to Dharamshala cab](/delhi-to-dharamshala-cab-service) page covers it fully."),
        h3("Delhi to McLeodganj cab"),
        p("The Tibetan upper town sits above Dharamshala, with monasteries, cafés and the start of the Triund walk. Lanes are tight, so check where the car can stop. See [Delhi to McLeodganj cab](/delhi-to-mcleodganj-cab)."),
        h3("Delhi to Palampur taxi"),
        p("Tea gardens, streams and village stays, about 500 to 550 km out, with Baijnath and Bir within reach. The [Delhi to Palampur cab](/delhi-to-palampur-cab-service) page has plans and fares."),
      ],
    },
    {
      heading: "Destination guide: Dalhousie, Chamba and Spiti",
      blocks: [
        h3("Delhi to Dalhousie taxi"),
        p("Roughly 560 to 580 km. Churches, level walks and the meadow of Khajjiar make it a favourite with couples. Read the [Delhi to Dalhousie cab](/delhi-to-dalhousie-cab-service) guide."),
        h3("Delhi to Chamba cab"),
        p("An old temple town on the Ravi, about 580 to 650 km away, with the Chaugan, a museum of hill painting and the Minjar fair. See [Delhi to Chamba cab](/delhi-to-chamba-cab-service)."),
        h3("Delhi to Spiti Valley taxi"),
        p("A high, dry and remote region that needs more days, careful acclimatisation and a suitable vehicle. Some approaches close for months in winter. Start with the [Delhi to Spiti Valley cab](/delhi-to-spiti-valley-cab-service) page and confirm road status before fixing leave."),
      ],
    },
    {
      heading: "How do I pick the right Himachal destination?",
      blocks: [
        p("Begin with the number of days you have, then the kind of holiday you want. Distance matters more than it looks on a map, because hill kilometres are slow."),
        table(
          ["If you want", "Consider", "Sensible nights"],
          [
            ["A short weekend", "Kasauli, Nahan or Shimla", "1 to 2"],
            ["Snow and adventure", "Manali", "3 to 4"],
            ["Monasteries and cafés", "McLeodganj", "3"],
            ["Tea gardens and quiet", "Palampur", "3"],
            ["Old churches and forest walks", "Dalhousie", "3 to 4"],
            ["Temples and local heritage", "Chamba", "3 or more"],
            ["River valley walks", "Kasol and Kullu", "3"],
            ["High altitude road journey", "Spiti", "8 or more"],
          ],
          "A planning guide, not a rule."
        ),
      ],
    },
    {
      heading: "Vehicle list: which car for the hills?",
      blocks: [
        table(
          ["Vehicle", "Travellers", "Why choose it", "Watch out for"],
          [
            ["Hatchback", "2", "Lowest fare, easy on narrow lanes", "Small boot, firm ride on long days"],
            ["Sedan", "2 to 3", "Comfortable highway car with a separate boot", "Low clearance on broken patches"],
            ["Ertiga", "4 to 5", "Family seating with flexible luggage space", "Tight boot when all seats are used"],
            ["Innova Crysta", "4 to 6", "Most restful for elders and long routes", "Higher fare"],
            ["Tempo Traveller", "9 and above", "Keeps a group together", "Cannot enter every hill lane"],
          ],
          "Comfortable numbers with luggage, which are lower than the seat count."
        ),
        p("Count bags as carefully as people. Six adults with six large suitcases will not be comfortable in a six seat car. For groups, see [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      heading: "Which roads do cabs take from Delhi to Himachal?",
      blocks: [
        p("Nearly every journey starts north through Sonipat, Panipat, Karnal and Ambala. From there the roads part according to where you are heading."),
        h3("Towards Shimla and Kasauli"),
        p("The route passes the Chandigarh side and climbs through Parwanoo and Solan. It is the shortest entry into the hills."),
        h3("Towards Kullu, Manali and Kasol"),
        p("Cars head through Kiratpur, Bilaspur and Mandi, then follow the Beas. Newer tunnels and wider stretches help, though monsoon slides can still stop traffic."),
        h3("Towards Kangra, Dalhousie and Chamba"),
        p("Drivers go by Ludhiana, Jalandhar and Pathankot, or by Una, depending on the town and the day's traffic. The Chandigarh and Pathankot approaches suit different destinations, so trust the driver's choice on the morning."),
      ],
    },
    {
      heading: "When is the best time to travel to Himachal?",
      blocks: [
        table(
          ["Months", "Conditions", "Advice"],
          [
            ["March to June", "Pleasant days, heavy tourist traffic in May and June", "Book rooms and car early"],
            ["July to September", "Monsoon, landslides and fog", "Keep spare days or choose another time"],
            ["October to November", "Clear skies and apple or harvest season in places", "A very good window"],
            ["December to February", "Cold, snow at height, icy stretches", "Travel by day and check road status"],
          ],
          "Weather varies from valley to valley and year to year."
        ),
        p("Check official advisories a day or two before leaving in the wet and snow months. No fare or booking can open a road that the authorities have closed."),
      ],
    },
    {
      heading: "Sample itineraries from Delhi by car",
      blocks: [
        ol(
          "**Three days, Shimla.** Drive up, spend a day at the Ridge and Kufri, return on the third.",
          "**Five days, Shimla and Manali.** One night in Shimla, two in Manali, with long drives in between.",
          "**Four days, Dharamshala and McLeodganj.** Temple complex, Bhagsu, Norbulingka and a gentle return.",
          "**Six days, Dharamshala and Dalhousie.** Two hill towns with Khajjiar on a day out.",
          "**Five days, Kullu and Kasol.** Raghunath temple, Naggar, Manikaran and riverside time."
        ),
        p("Treat these as outlines. Add a day if you travel with small children or older relatives, and avoid plans that need more than about ten hours of driving in a single day."),
      ],
    },
    {
      heading: "Safety and comfort on mountain roads",
      blocks: [
        p("Seat belts apply in the back as well as the front. Do not press the driver to overtake on bends or to drive on through a storm. A meal break and a tea stop are part of a safe day, not a delay in it."),
        p("For motion sickness, eat lightly, sit forward, look ahead and keep fresh air coming. Carry regular medicines in the cabin and speak to a doctor before travelling with heart or breathing conditions, especially for high regions."),
        p("Save 112 for emergencies, share your hotel details with someone at home and keep the phone charged. Mobile signal is patchy in side valleys, so download maps beforehand."),
      ],
    },
    {
      heading: "Honeymoon, family, pilgrimage and group trips",
      blocks: [
        h3("Couples"),
        p("Pick one base rather than three, ask for a room with a view and keep a day free. A sedan is usually enough."),
        h3("Families with elders"),
        p("Choose an Innova, a hotel the car can reach and a night halt on very long routes. Shimla, Palampur and Kasauli are gentle choices."),
        h3("Pilgrims"),
        p("Jwala Ji, Chamunda Devi, Baijnath, Manikaran and the Chamba temples can be planned into Kangra, Kullu or Chamba tours. Festival days are crowded."),
        h3("Office and college groups"),
        p("Fix the headcount, appoint a coordinator and confirm where a large vehicle can park near the stay."),
      ],
    },
    {
      heading: "Common mistakes when planning a Himachal road trip",
      blocks: [
        p("The most frequent one is trying to see too much. Shimla, Manali and Dharamshala in four days means living in the car. Another is judging time by distance, forgetting that the last hundred kilometres can take as long as the first two hundred."),
        p("Others include arriving in peak season without a room, carrying only summer clothes, relying on cards where networks drop and leaving no spare day before a flight or an examination. A short conversation at booking time removes most of these."),
      ],
    },
    {
      heading: "Travelling from the airport, station or NCR towns",
      blocks: [
        p("If you are landing at IGI, send the flight number so that a delay is noticed. An early morning arrival allows you to reach the nearer hill towns the same day; a night arrival is a good reason to sleep first and start at dawn."),
        p("Gurugram and Faridabad travellers should allow extra time to cross the city. Noida and Ghaziabad riders often leave by the eastern side. Share a map pin and one landmark, and agree a single meeting point if several households are travelling together."),
      ],
    },
    {
      heading: "What should you check before paying an advance?",
      blocks: [
        p("A few minutes of checking protects both sides. Keep the answers in writing."),
        ol(
          "Which vehicle model is promised, and what happens if it is unavailable.",
          "Whether the fare is for a drop, a return or a circuit, and for how many days.",
          "The kilometres covered and the rate after them.",
          "Which of toll, tax, parking, night charge and GST are included.",
          "How cancellation and date changes are handled.",
          "When the driver's name, phone and car number will be sent."
        ),
      ],
    },
    {
      heading: "What should you pack for a Himachal road trip?",
      blocks: [
        p("Pack by layers, because one journey can begin in heat and end in a chilly evening. A light fleece, a warm jacket from October, shoes that grip on wet slopes and a small umbrella cover most of the year. In deep winter add gloves, caps and thick socks."),
        p("Keep one cabin bag with identity cards, medicines, chargers, a power bank, water and snacks. Put heavy cases at the bottom of the boot and soft bags on top. If you are carrying a stroller, a wheelchair, trekking gear or a musical instrument, say so while booking, so that a car with room is sent."),
        p("Carry a modest amount of cash for parking, tea stalls, ponies and small homestays. Phone payments are common in larger towns and unreliable in narrow valleys."),
      ],
    },
    {
      heading: "Where should you halt on the way to the hills?",
      blocks: [
        p("Murthal, about an hour or more out of Delhi, is the traditional breakfast pause. Karnal and Ambala have plentiful places for tea. For the Shimla side, the Chandigarh area or Solan makes a natural break. For Kullu and Manali, travellers often stop near Bilaspur or Mandi. For Kangra and Chamba, Pathankot or Una serve the purpose."),
        p("For very long routes, an overnight halt is worth considering. It keeps the mountain section in daylight, rests the driver and spares children a twelve hour sitting. Tell us while booking, since a halt changes the number of days and the driver allowance on your quote."),
      ],
    },
    {
      heading: "How should you budget a Himachal holiday by car?",
      blocks: [
        p("The fare is the largest single line but not the only one. Before fixing the plan, write down every cost so that nobody in the group is surprised on the last day."),
        ol(
          "**Car hire** as quoted, for a drop, a return or a circuit.",
          "**Road charges:** toll, state entry tax and parking.",
          "**Driver allowance** for each night away.",
          "**Rooms,** including any halt on the way.",
          "**Food** on the highway and in town.",
          "**Activities** and local vehicles where outside cars are stopped.",
          "**A reserve** for one extra night if the weather holds you."
        ),
        p("To compare cars fairly, divide the total by the number of travellers. A larger vehicle shared by five often costs less per person than a small one shared by two. Travelling on weekdays usually brings calmer roads and a wider choice of rooms, which matters more than a small difference in fare."),
      ],
    },
    {
      heading: "Responsible travel in the Himachal hills",
      blocks: [
        p("Hill towns have little space for waste and limited water in the busy months. Carry a refillable bottle, take wrappers back to a bin, avoid needless honking and keep music low near villages, monasteries and temples. Ask before photographing people."),
        p("Do not stop the car on a bend for a photograph; wait for a wide shoulder. Give way to uphill traffic on narrow stretches and let the driver follow local parking rules, even when it means a short walk. Buying shawls, tea, fruit products and crafts from local cooperatives leaves some of your holiday money in the valley you came to enjoy."),
      ],
    },
    {
      heading: "How do you book your Delhi to Himachal cab?",
      blocks: [
        ol(
          "Send your travel dates, pickup address and destination.",
          "Say whether you need a drop, a return or a circuit, and list the stops.",
          "Tell us the number of travellers and bags.",
          "Choose a vehicle from the list above.",
          "Read the written fare and confirm.",
          "Receive driver and vehicle details before departure."
        ),
        p("Use the form on this page, call us or send your plan on WhatsApp. Summer weekends, the Christmas and New Year week and festival periods in Kullu and Chamba should be booked well ahead."),
      ],
    },
  ],
  faqs: [
    { question: "What is the taxi fare from Delhi to Himachal Pradesh?", answer: "It depends on the town. Shimla starts around ₹4,500, Manali and Dharamshala around ₹6,500, Kullu around ₹8,000 and Dalhousie around ₹8,500 one way. The price list above shows each route." },
    { question: "Which is the nearest hill station in Himachal from Delhi by road?", answer: "Among the popular ones, Kasauli at about 290 km and Shimla at about 350 km are the closest. Nahan, a quieter lower hill town, is about 250 km away." },
    { question: "Which Himachal destination is best for a two day trip?", answer: "Kasauli or Nahan works for two days. Shimla is possible but feels rushed without a third." },
    { question: "Can one taxi cover Shimla and Manali in a single trip?", answer: "Yes. It is booked as a circuit with a night or more in each place, and priced as one plan." },
    { question: "Is a one way taxi to Himachal available?", answer: "Yes, a drop can be booked to most towns. Some high or remote places are quoted only as a full tour." },
    { question: "Are toll and Himachal entry tax included in the fare?", answer: "Usually not. They are shown separately unless your written quote says they are included." },
    { question: "Which car is best for a family trip to Himachal?", answer: "An Innova Crysta is the most comfortable for elders and long routes. An Ertiga suits a family of four or five with moderate luggage." },
    { question: "Can a sedan go to Manali and Dharamshala?", answer: "Yes, both are reached on proper roads that sedans use. High passes and rough tracks need a different vehicle." },
    { question: "Is it safe to drive to Himachal in the monsoon?", answer: "Travel is possible but carries a real risk of slides and delays. Keep spare days and check official advisories." },
    { question: "Where can we see snow in Himachal by road?", answer: "Higher areas around Manali, Shimla and Dalhousie can have snow in winter. It is never guaranteed on a particular date." },
    { question: "Can I be picked up from Delhi Airport for a Himachal trip?", answer: "Yes, send your flight details and the driver will meet you at arrivals." },
    { question: "How many days are needed for Spiti from Delhi?", answer: "Plan at least eight to nine days to allow for long drives and acclimatisation, and confirm that the route is open." },
    { question: "Do you arrange a Tempo Traveller to Himachal?", answer: "Yes, for groups. The fare depends on seats, days and route, and parking limits near your stay should be checked." },
    { question: "Can we change the destination after booking?", answer: "Ask as early as possible. A new town changes distance and days, so the fare is calculated again and confirmed in writing." },
    { question: "Does the driver stay with us on a return trip?", answer: "Yes, the same car and driver usually remain for the booked days. The driver's allowance and rest hours are part of the plan." },
    { question: "Which Himachal town is easiest for elderly travellers?", answer: "Kasauli, Shimla and Palampur are comparatively gentle. Choose a stay with road access and few steps." },
    { question: "How early should a Himachal taxi be booked?", answer: "One to two weeks ahead for ordinary dates, and three to four weeks for peak summer and year end." },
  ],
}
