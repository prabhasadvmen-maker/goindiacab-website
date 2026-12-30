import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { TaxiRich } from "./uttarakhand"
import { CAR_OUT, DRIVER_ALLOWANCE, est } from "@/src/data/delhiCluster/rates"

const tour = (name: string, days: string, km: number) => [name, days, `about ${km.toLocaleString("en-IN")} km`, est(km, CAR_OUT.sedan), est(km, CAR_OUT.suv), est(km, CAR_OUT.crysta)]

const GUESTS: GuestPhoto = { src: "/uttarakhand-photos/guests-and-driver-beside-white-toyota-go-india-cab.jpg", width: 800, height: 1067, caption: "Guests with a Go India Cab driver before setting out", alt: "Two guests beside their driver and a white Toyota with Go India Cab lettering, ready for a road trip" }
const SEATS: GuestPhoto = { src: "/hyderabad-photos/urbania-interior-cream-leather-seats-mood-lighting.jpg", width: 800, height: 1067, caption: "Group van seating for long hill journeys", alt: "Cream reclining seats inside a group van, a comfortable choice for families and offices on long hill journeys" }
const VAN: GuestPhoto = { src: "/hyderabad-photos/force-urbania-white-group-van-sunset.jpg", width: 1000, height: 750, caption: "A white group van at sunset", alt: "White group van parked at sunset, an option for larger parties travelling from Delhi to the Himachal hills" }
const SHIMLA: GuestPhoto = { src: "/tour-photos/shimla-hillside-town-under-blue-sky.jpg", width: 447, height: 447, caption: "Shimla, the nearest big hill station from Delhi", alt: "Colourful houses of Shimla on a forested hillside, about 350 km from Delhi by taxi" }
const MANALI: GuestPhoto = { src: "/tour-photos/manali-snow-valley-with-visitors-and-mountains.jpg", width: 738, height: 414, caption: "Snow near Manali in winter", alt: "Visitors on a snow slope near Manali with Himalayan peaks, a popular stop on a Delhi to Himachal cab tour" }
const WELCOME: GuestPhoto = { src: "/guest-photos/family-welcomed-with-marigold-garlands-tempo-traveller.jpg", width: 1600, height: 900, caption: "A family welcomed with marigold garlands", alt: "Family with three children wearing marigold garlands beside a Go India Cab tourist van before a road trip" }
const CRYSTA: GuestPhoto = { src: "/guest-photos/guests-with-driver-in-white-uniform-innova-crysta.jpg", width: 1200, height: 1500, caption: "Guests with their driver and Innova Crysta", alt: "Two guests standing with their driver in white uniform in front of a white Toyota Innova Crysta taxi" }
const GROUP: GuestPhoto = { src: "/guest-photos/eight-guests-with-marigold-garlands-beside-group-van.jpg", width: 1200, height: 900, caption: "Eight guests, one van, luggage on the roof", alt: "Eight guests with marigold garlands beside a white group van with luggage tied on the roof" }
const DHABA: GuestPhoto = { src: "/guest-photos/family-group-with-force-urbania-at-highway-dhaba.jpg", width: 1400, height: 946, caption: "A break at a highway dhaba", alt: "Family group beside a white Force Urbania during a stop at a highway dhaba" }

export const himachalRich: TaxiRich = {
  slug: "delhi-to-himachal-taxi-service",
  state: "Himachal Pradesh",
  fare: { mode: "docs", roundTripTable: true, perKmDoc: "manali-cab", slugs: ["shimla-cab", "manali-cab", "dharamshala-cab-service", "mcleodganj-cab", "dalhousie-cab-service", "kullu-cab", "kasol-cab-service", "chamba-cab-service", "palampur-cab-service", "spiti-valley-cab-service"] },
  description:
    "Book a taxi from Delhi to Himachal Pradesh with a driver who knows hill roads. One way cabs to Shimla start from ₹4,500, to Manali and Dharamshala from ₹6,500. Compare fares, distance and travel time, then choose your car.",
  metaTitle: "Delhi to Himachal Taxi Service: Cab Fare from ₹4,500",
  metaDescription:
    "Delhi to Himachal taxi from ₹4,500 one way. Compare cab fares, distance in km and travel time for Shimla, Manali, Dharamshala, Dalhousie and Kasol.",
  updated: "2026-12-29",
  // Keys are section positions below, counted from 0.
  hero: WELCOME,
  photos: { 2: CRYSTA, 6: GUESTS, 7: SHIMLA, 8: MANALI, 15: VAN, 16: SEATS, 17: GROUP, 22: DHABA },
  sections: [
    {
      heading: "Delhi to Himachal distance: how far is it by car?",
      blocks: [
        p("**The distance from Delhi to Himachal Pradesh by road is about 250 to 650 km, depending on the town.** Nahan and Kasauli are the closest at about 250 and 290 km. Shimla is 340 to 350 km, Dharamshala 470 to 480 km and Manali 530 to 540 km. By car, Shimla takes 7 to 9 hours and Manali 10 to 12 hours. Remote Spiti is further still, at 730 km or more."),
        table(
          ["Delhi to", "Distance by road", "Time by car", "Sensible trip length"],
          [
            ["Nahan", "about 250 km", "about 5 to 6 hours", "2 days"],
            ["Kasauli", "about 290 km", "about 6 to 7 hours", "2 days"],
            ["Shimla", "340 to 350 km", "7 to 9 hours", "3 days"],
            ["Dharamshala", "470 to 480 km", "9 to 11 hours", "4 days"],
            ["McLeodganj", "480 to 500 km", "9 to 11 hours", "4 days"],
            ["Kullu", "480 to 520 km", "10 to 12 hours", "5 days"],
            ["Kasol", "500 to 520 km", "11 to 13 hours", "5 days"],
            ["Palampur", "500 to 550 km", "10 to 13 hours", "4 to 5 days"],
            ["Manali", "530 to 540 km", "10 to 12 hours", "5 days"],
            ["Dalhousie", "560 to 580 km", "10 to 12 hours", "5 days"],
            ["Chamba", "580 to 650 km", "11 to 14 hours", "5 days"],
            ["Spiti Valley", "730 to 850 km", "16 to 22 hours", "8 days or more"],
          ],
          "Distance from Delhi in km. Your pickup point, the route, traffic and weather change the time."
        ),
        p("Why is there no single figure? Himachal is a state, not a town, so a map search for the state shows only one point inside it. Use the row of the place where you will sleep. The first half of the drive, up to Ambala or Chandigarh, is quick highway; the hill section decides when you arrive."),
      ],
    },
    {
      heading: "Delhi to Himachal taxi price list 2027",
      slot: "fares",
      blocks: [
        p("**A Delhi to Himachal taxi starts from ₹4,500 one way for a sedan to Shimla.** Manali and Dharamshala start from ₹6,500 one way. For a round trip, a sedan starts from ₹7,700 to Shimla, ₹10,500 to Dharamshala and ₹11,900 to Manali."),
        p("The first table lists one way cab fares, the second round trip fares for sedan, Ertiga, Innova and Tempo Traveller. Where a range appears, the final figure follows your dates, pickup area, halt nights and sightseeing. On request means that the car is priced individually for your journey."),
      ],
    },
    {
      heading: "What do you get with a cab from Delhi to Himachal?",
      blocks: [
        p("A Delhi to Himachal cab service gives you a private car, a driver and a written fare. Himachal Pradesh is a state of valleys, and almost every one of them is a different holiday. Shimla is colonial avenues and toy train nostalgia. Manali is rivers, snow and orchards. Dharamshala blends a Tibetan town with a cricket ground under the Dhauladhar. Dalhousie and Chamba are slower and older. A car with a driver lets you reach any of these from your own door without fitting your family around a bus or train timetable."),
        p("You can take a **one way drop** when you are staying on or returning by another route, a **return booking** when you want the same car throughout, or a **circuit** that joins two or three places. Collection is possible from Delhi, Noida, Ghaziabad, Gurugram, Faridabad, IGI Airport and the main railway stations."),
        p("This page is the starting point for the whole state. Use it to compare destinations and fares, then open the individual route page for the town you choose, where the road, sights and questions are covered in far more detail."),
      ],
    },
    {
      heading: "Himachal cab package from Delhi: what does a tour cost?",
      blocks: [
        p("A **Himachal cab package** means one car and one driver for the whole tour, from your door in Delhi and back, with sightseeing on the way. Hotels, meals and entry tickets are not part of it. The running cost is simply the kilometres multiplied by the rate, so you can estimate it yourself."),
        table(
          ["Tour from Delhi", "Days", "Kilometres used", "Sedan", "Ertiga", "Innova Crysta"],
          [
            tour("Shimla and Kufri", "3", 800),
            tour("Manali and Solang", "4 to 5", 1150),
            tour("Shimla and Manali", "5 to 6", 1250),
          ],
          "Running cost only: sedan " + "₹" + CAR_OUT.sedan + ", Ertiga ₹" + CAR_OUT.suv + " and Innova Crysta ₹" + CAR_OUT.crysta + " per km. Estimates, not a quote."
        ),
        p("Toll, state entry tax, parking, GST and the driver allowance of " + DRIVER_ALLOWANCE + " are added. More days can mean a daily minimum distance, so ask for the total of your own plan. If you begin your holiday in Chandigarh instead, see the [Chandigarh to Himachal taxi tour](/chandigarh-to-himachal-taxi-tour) and the [Shimla Manali tour from Chandigarh](/chandigarh-to-shimla-manali-tour-package)."),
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
    { question: "What is the distance from Delhi to Himachal Pradesh?", answer: "It is about 250 to 650 km by road, depending on the town. Shimla is 340 to 350 km, Dharamshala 470 to 480 km and Manali 530 to 540 km from Delhi." },
    { question: "How many hours does it take from Delhi to Himachal by car?", answer: "Shimla takes about 7 to 9 hours, Dharamshala 9 to 11 hours and Manali 10 to 12 hours. Rain, snow and weekend traffic add time." },
    { question: "What is the taxi fare from Delhi to Himachal Pradesh?", answer: "It depends on the town. Shimla starts around ₹4,500, Manali and Dharamshala around ₹6,500, Kullu around ₹8,000 and Dalhousie around ₹8,500 one way. The price list above shows each route." },
    { question: "What is the round trip cab fare from Delhi to Himachal?", answer: "A sedan starts from ₹7,700 to Shimla, ₹10,500 to Dharamshala and ₹11,900 to Manali. An Innova Crysta starts from ₹11,200 to Shimla and ₹17,300 to Manali. Toll, taxes and driver allowance are extra." },
    { question: "What is included in a Himachal cab package from Delhi?", answer: "The car, fuel and driver for your agreed route and days. Hotels, meals and entry tickets are not included, and toll, parking, state tax, driver allowance and GST are listed separately." },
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
