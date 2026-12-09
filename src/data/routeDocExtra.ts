import type { RouteDocContent } from "@/src/types"

/**
 * Hand-written route docs for destinations that are not in the generated
 * routeDocContent.ts (which must not be edited by hand). Merged in lib/routePages.ts.
 *
 * Fares: the one-way "from" fare is the starting fare the old route page showed;
 * round-trip figures are the basic Delhi–destination–Delhi distance at the published
 * per-km rates (sedan ₹11, SUV ₹14, Innova Crysta ₹16, 12 seater Tempo Traveller ₹26).
 */
export const routeDocExtra: Record<string, RouteDocContent> = {
  "manali-cab": {
    destination: "Manali",
    state: "Himachal Pradesh",
    tagline: "One Way & Round Trip Taxi with Hill-Experienced Drivers",
    intro: `Delhi to Manali is the longest of the classic Himachal road trips, and the one where the right car and the right driver matter most. The road starts on the fast NH-44 to Ambala, crosses into the Shivalik foothills after Chandigarh, and then follows the Beas river through Mandi and the Kullu valley for the final hours. **Go India Cab** runs Delhi to Manali taxis in sedans, SUVs, the Innova Crysta and Tempo Travellers, with pickups anywhere in Delhi NCR.

This page explains the route, the travel time you should realistically plan for, the fare for each vehicle, the best months to go and what to see once you arrive, so you can book with clear expectations.`,
    distance: "530–540 km",
    travelTime: "11–13 hours",
    roads: [
      "Delhi → Panipat → Karnal → Ambala → Chandigarh → Kiratpur → Bilaspur → Mandi → Kullu → Manali",
    ],
    sections: [
      {
        title: "Delhi to Manali Distance, Route and Travel Time",
        level: 2,
        content: `• **Distance:** about 530–540 km from central Delhi, depending on your pickup point and where you stay in Manali.
• **Driving time:** 11–13 hours including meal and tea stops. Weekend traffic around Chandigarh and the hill section after Mandi can add more.
• **Main route:** Delhi → Panipat → Karnal → Ambala → Chandigarh → Kiratpur → Bilaspur → Mandi → Kullu → Manali.

The first 250 km to Chandigarh are on a wide divided highway. From Kiratpur the road climbs through Bilaspur and Sundernagar to Mandi, then runs along the Beas through Pandoh and the Aut tunnel into the Kullu valley. The last 40 km from Kullu to Manali pass orchards and river camps and are slow in peak season.`,
      },
      {
        title: "Should You Leave Early Morning or Overnight?",
        level: 3,
        content: `Most families leave Delhi between 4 am and 6 am. That gets you past Panipat and Karnal before the highway fills up, through Chandigarh before office traffic, and into the hill section in daylight, reaching Manali by early evening.

An overnight departure (around 9–10 pm) saves a hotel night, but the mountain stretch after Mandi is then driven in the early hours, when drivers are tired and visibility is poor. We recommend a morning start, or splitting the trip with a night halt in Chandigarh or Mandi if you are travelling with elders or small children.`,
      },
      {
        title: "Delhi to Manali Taxi Fare",
        level: 2,
        content: `The fare depends on the vehicle, whether the trip is one way or a round trip, and how many days the car stays with you. One-way drops are quoted on request because the car returns to Delhi empty. Round trips are charged per km for the full distance, including sightseeing around Manali.`,
      },
      {
        title: "Price Table – Delhi to Manali Cab Fare",
        level: 3,
        content: "",
        fareTable: true,
      },
      {
        title: "How the Round-Trip Fare Is Calculated",
        level: 3,
        content: `Round-trip figures in the table are the kilometre charge for the basic Delhi–Manali–Delhi distance of about 1,080 km. A typical 5-day trip with sightseeing to Solang, Kullu and Manikaran adds another 150–250 km.

• **Kilometre charge:** total km × per-km rate (sedan ₹11, SUV ₹14, Innova Crysta ₹16, 12 seater Tempo Traveller ₹26).
• **Driver allowance:** per day, shown in the quote.
• **Tolls, parking and Himachal entry tax:** charged as per actual.
• **Minimum daily running:** may apply on days when the car is not used much; it is written in the quote.

Example: a 5-day trip in an Innova Crysta covering 1,300 km is about ₹20,800 for kilometres, plus allowance, tolls and taxes.`,
      },
      {
        title: "Which Car Is Best for Delhi to Manali?",
        level: 2,
        content: `**Sedan (Dzire/Etios):** fine for two or three travellers with light luggage in summer. It is the cheapest option, but the low ground clearance is noticeable on broken patches and in snow.

**SUV (Ertiga/Carens):** good for families of five or six with moderate luggage. See our [Ertiga cab service](/delhi/ertiga-cab-service) page for seating and luggage details.

**Innova Crysta:** the most comfortable car for this 11–13 hour drive, with captain seats, a strong diesel engine and space for luggage. Read more on [Innova Crysta cab service in Delhi](/delhi/innova-crysta-cab-service).

**Tempo Traveller:** for groups of 9 to 16. A 12 seater keeps everyone together and is cheaper per person than two cars. See [Tempo Traveller for outstation trips](/delhi/tempo-traveller-for-outstation).`,
      },
      {
        title: "Best Time to Visit Manali",
        level: 2,
        content: `Manali is busy most of the year, but each season changes the trip.`,
      },
      {
        title: "March to June: Pleasant Weather and Peak Season",
        level: 3,
        content: `Days are pleasant and Solang Valley and the Atal Tunnel are usually open. This is the busiest period, especially May and June, so book the car and hotel early and expect traffic between Kullu and Manali.`,
      },
      {
        title: "July to September: Monsoon",
        level: 3,
        content: `The valley turns green, but heavy rain can cause landslides on the Mandi–Kullu stretch and close roads for hours. If you travel in these months, keep one buffer day and check road updates before leaving Delhi.`,
      },
      {
        title: "October to February: Autumn and Snow",
        level: 3,
        content: `October and November are clear and quieter. Snowfall usually comes between December and February; roads beyond Manali can close after fresh snow, and the last stretch may need snow chains. An SUV or Innova Crysta is the safer choice in winter.`,
      },
      {
        title: "Places to Visit in and Around Manali",
        level: 2,
        content: `• **Hadimba Devi Temple:** a wooden pagoda-style temple set in a cedar forest, a short drive from the Mall Road.
• **Old Manali and Manu Temple:** cafes, guesthouses and village lanes above the Manalsu stream.
• **Vashisht:** a village known for its hot springs and temple, across the Beas from town.
• **Solang Valley:** about 14 km from Manali, for paragliding, ropeway rides and snow in winter.
• **Atal Tunnel and Sissu:** the tunnel under the Rohtang range opens the road to Lahaul; Sissu has a waterfall and wide valley views.
• **Kullu and Manikaran:** river rafting near Kullu, and the gurudwara and hot springs at Manikaran on the way to [Kasol](/delhi-to-kasol-cab-service).`,
      },
      {
        title: "Permits and Local Rules in Manali",
        level: 3,
        content: `Rohtang Pass needs a vehicle permit, issued online in limited numbers, and is usually closed in winter. Some sightseeing stretches near Manali have local rules for outside taxis; where that applies, your driver will tell you in advance and a local taxi may be needed for that part. Ask us about the current position when you book, so the itinerary is realistic.`,
      },
      {
        title: "Suggested 5-Day Delhi–Manali Itinerary",
        level: 2,
        content: `• **Day 1:** Delhi to Manali (start early; lunch near Chandigarh or Bilaspur).
• **Day 2:** Hadimba Devi Temple, Old Manali, Vashisht and the Mall Road.
• **Day 3:** Solang Valley, and the Atal Tunnel to Sissu if the road is open.
• **Day 4:** Kullu, river rafting and Manikaran, or a relaxed day in town.
• **Day 5:** Manali to Delhi (leave early to cross the hills in daylight).

To extend the trip, add [Kasol](/delhi-to-kasol-cab-service) and the Parvati valley, or continue to [Spiti Valley](/delhi-to-spiti-valley-cab-service) in summer.`,
      },
      {
        title: "Travel Tips for the Delhi–Manali Road Trip",
        level: 2,
        content: `• Carry motion-sickness tablets; the Mandi–Kullu stretch has many bends.
• Keep warm clothes in the cabin, not the boot, even in May; evenings are cold.
• Mobile signal drops in parts of the hill section; download offline maps.
• Keep cash and a FASTag balance for tolls and the Himachal entry tax.
• Do not plan any hill driving after dark; ask the driver to stop for the night if you are running late.`,
      },
      {
        title: "Cab, Volvo Bus or Self-Drive to Manali?",
        level: 2,
        content: `Overnight Volvo buses are the cheapest way to reach Manali, but they arrive early in the morning at the bus stand, and you then need local transport for every sightseeing day. A private cab costs more, yet it starts from your door, stops wherever you want, and stays with you for Solang, Kullu and Manikaran, so there is no daily bargaining with local taxis.

For a group of four to six, a round-trip SUV or Innova Crysta often works out close to the combined cost of bus tickets plus local taxis, with far more comfort. For couples on a tight budget, the bus up and a cab for local sightseeing is a sensible mix; ask us for a local-only quote.`,
      },
      {
        title: "Manali Trips for Families with Elders and Children",
        level: 2,
        content: `Break the 12-hour drive with long stops at Murthal or near Chandigarh, and plan a gentle first day in Manali so elders can adjust to the altitude and cold. Choose hotels near the Mall Road or Aleo where the car can reach the gate. Children enjoy Solang's snow points and the Hadimba Devi forest; keep woollens, gloves and a spare set of clothes in the car on snow days.`,
      },
      {
        title: "Road Conditions on the Way to Manali",
        level: 2,
        content: `• **Delhi to Chandigarh (about 250 km):** a wide divided highway with food plazas at Murthal and Karnal; the fastest part of the trip.
• **Kiratpur to Mandi:** the newer four-lane highway with several tunnels has cut travel time, though some sections can still have works in progress.
• **Mandi to Kullu:** the road follows the Beas through a narrow gorge; this is the stretch most affected by landslides in the monsoon.
• **Kullu to Manali:** two roads run up the valley, the main highway on the right bank and a quieter road on the left bank through Naggar. In peak season the driver may use whichever is less congested.`,
      },
      {
        title: "Naggar Castle and the Left Bank Road",
        level: 2,
        content: `If you have a spare afternoon, take the left bank road between Kullu and Manali and stop at Naggar. Its castle, built in traditional stone-and-wood style, overlooks the valley, and the nearby Roerich Art Gallery displays the work of the Russian painter Nicholas Roerich. It is an easy addition to the Kullu day or the drive into Manali.`,
      },
      {
        title: "Group Travel to Manali by Tempo Traveller",
        level: 2,
        content: `For college groups, office outings and extended families of 9 to 16, a Tempo Traveller is usually the most economical option. Example: a 12 seater covering 1,300 km over five days is about ₹33,800 for kilometres at ₹26 per km, or roughly ₹3,400 per person for ten people, plus allowance, tolls and taxes. See [luxury Tempo Traveller](/delhi/luxury-tempo-traveller-on-rent) if your group wants 2×1 pushback seats for the long drive.`,
      },
      {
        title: "Why Book Your Delhi to Manali Cab with Go India Cab",
        level: 2,
        content: `• Fares listed by vehicle, with the kilometre charge, allowance, tolls and taxes shown separately.
• Drivers who regularly drive the Chandigarh–Manali highway.
• Pickups from homes, hotels, offices, railway stations and IGI Airport across Delhi, Gurgaon and Noida.
• Sedan, SUV, Innova Crysta and Tempo Traveller options, so families and groups can be quoted together.`,
      },
    ],
    fareTable: [
      { carType: "Sedan (Dzire/Etios)", capacity: "4 Seater", oneWay: "₹6,500", roundTrip: "₹11,900", extraKm: "₹11/km" },
      { carType: "SUV (Ertiga/Carens)", capacity: "6 Seater", oneWay: "On request", roundTrip: "₹15,100", extraKm: "₹14/km" },
      { carType: "Innova Crysta", capacity: "6 Seater", oneWay: "On request", roundTrip: "₹17,300", extraKm: "₹16/km" },
      { carType: "Tempo Traveller", capacity: "12 Seater", oneWay: "On request", roundTrip: "₹28,100", extraKm: "₹26/km" },
    ],
    faqs: [
      { question: "How much does a Tempo Traveller to Manali cost?", answer: "A 12 seater is ₹26 per km. A 5-day trip covering about 1,300 km is roughly ₹33,800 for kilometres, about ₹3,400 per person for ten people, plus allowance, tolls and taxes." },
      { question: "What is the Delhi to Manali taxi fare?", answer: "One-way sedan fares start at ₹6,500. For a round trip, the basic 1,080 km Delhi–Manali–Delhi distance is about ₹11,900 in a sedan, ₹15,100 in an SUV and ₹17,300 in an Innova Crysta, plus driver allowance, tolls and Himachal entry tax." },
      { question: "How far is Manali from Delhi by road?", answer: "About 530–540 km, via Panipat, Ambala, Chandigarh, Kiratpur, Bilaspur, Mandi and Kullu." },
      { question: "How long does Delhi to Manali take by cab?", answer: "Plan 11–13 hours including stops. Peak-season traffic between Kullu and Manali and weather on the hill section can add time." },
      { question: "Which car is best for Delhi to Manali?", answer: "An Innova Crysta is the most comfortable for families; an Ertiga suits budget trips for five or six; a sedan works for two or three people with light luggage in summer." },
      { question: "Is it safe to travel overnight from Delhi to Manali?", answer: "It is possible, but we recommend an early-morning start so the mountain section is driven in daylight." },
      { question: "Can the cab take us to Solang Valley and the Atal Tunnel?", answer: "Usually yes, when roads are open. Rohtang Pass needs a vehicle permit, and some local stretches have rules for outside taxis; we confirm the current position when you book." },
      { question: "Is a one-way Delhi to Manali taxi available?", answer: "Yes. One-way sedan fares start at ₹6,500; other vehicles are quoted on request." },
      { question: "When does it snow in Manali?", answer: "Usually between December and February. Roads beyond Manali can close after fresh snow, so keep a flexible plan." },
      { question: "Are tolls and state tax included in the fare?", answer: "No. Tolls, parking and the Himachal entry tax are charged as per actual and shown separately in the quote." },
      { question: "Can we break the journey on the way?", answer: "Yes. Many families stop for a night in Chandigarh or Mandi; the driver allowance for the extra day is added to the quote." },
    ],
  },

  "shimla-cab": {
    destination: "Shimla",
    state: "Himachal Pradesh",
    tagline: "One Way & Round Trip Taxi to the Queen of Hills",
    intro: `Shimla is the easiest hill station to reach from Delhi by road: a fast highway to Zirakpur, a four-lane climb past Kalka and Solan, and you are on the Ridge in about eight hours. **Go India Cab** runs Delhi to Shimla taxis in sedans, SUVs, the Innova Crysta and Tempo Travellers, for weekend breaks, family holidays and honeymoon trips.

Below you will find the route, realistic travel time, the fare for each vehicle, parking and Mall Road rules, and the best nearby places to add to your trip, such as Kufri, Chail and Narkanda.`,
    distance: "340–350 km",
    travelTime: "7–9 hours",
    roads: [
      "Delhi → Panipat → Karnal → Ambala → Zirakpur → Kalka → Parwanoo → Solan → Shimla",
    ],
    sections: [
      {
        title: "Delhi to Shimla Distance, Route and Travel Time",
        level: 2,
        content: `• **Distance:** about 340–350 km from central Delhi.
• **Driving time:** 7–9 hours with breakfast and lunch stops. Friday evening and Sunday afternoon traffic near Parwanoo and Shoghi can add one or two hours.
• **Main route:** Delhi → Panipat → Karnal → Ambala → Zirakpur → Kalka → Parwanoo → Solan → Shimla.

From Delhi to Zirakpur you are on NH-44, one of India's busiest highways. After Kalka the road climbs steadily through Parwanoo, Dharampur and Solan. The widened highway has made this section much faster than it used to be, but the last stretch into Shimla is still slow at weekends.`,
      },
      {
        title: "Recommended Departure Times",
        level: 3,
        content: `Leave Delhi by 5–6 am to reach Shimla by early afternoon, check in and walk the Mall Road in the evening. On Fridays, leaving after 10 am usually means joining the weekend rush at Parwanoo. For the return, start from Shimla by mid-morning to clear the hill section before evening traffic.`,
      },
      {
        title: "Delhi to Shimla Taxi Fare",
        level: 2,
        content: `Fares depend on the vehicle and the trip type. One-way sedan drops start at ₹4,500. Round trips are charged per km for the full distance, including sightseeing to Kufri, Chail or Narkanda.`,
      },
      {
        title: "Price Table – Delhi to Shimla Cab Fare",
        level: 3,
        content: "",
        fareTable: true,
      },
      {
        title: "How the Round-Trip Fare Is Worked Out",
        level: 3,
        content: `The round-trip figures cover the basic Delhi–Shimla–Delhi distance of about 700 km at the per-km rate (sedan ₹11, SUV ₹14, Innova Crysta ₹16, 12 seater Tempo Traveller ₹26). Sightseeing adds kilometres: Kufri is about 16 km from Shimla, Chail about 45 km and Narkanda about 60 km.

Driver allowance per day, tolls, parking and the Himachal entry tax are added as shown in the quote. Example: a 3-day trip in an Ertiga covering 850 km is about ₹11,900 for kilometres.`,
      },
      {
        title: "Choosing a Car for Shimla",
        level: 2,
        content: `**Sedan:** the most popular choice for couples and small families; the road to Shimla is good enough for any car in normal weather. See [sedan car rental in Delhi](/delhi/sedan-car-rental).

**SUV (Ertiga/Carens):** for five or six people, or four with a lot of luggage.

**Innova Crysta:** best for elders and for winter trips, when higher ground clearance and a stronger engine help on icy patches.

**Tempo Traveller:** for groups, office outings and family get-togethers of 9 to 16 people. See [Tempo Traveller for family trips](/delhi/tempo-traveller-for-family-trips).`,
      },
      {
        title: "Parking and the Mall Road in Shimla",
        level: 2,
        content: `Vehicles are restricted on the Mall Road and the Ridge, so your cab cannot drop you at the doorstep of most Mall Road hotels. The driver stops at the nearest permitted point on Cart Road or near the lift, and you walk or take the lift up. If your hotel is on the Mall, ask it in advance about porters for your bags. Hotels outside the core, on the Circular Road or in Chotta Shimla, Kufri or Mashobra, are usually reachable by car.`,
      },
      {
        title: "Best Time to Visit Shimla",
        level: 2,
        content: `**March to June:** pleasant days and cool evenings; the busiest season, with heavy weekend traffic.

**July to September:** monsoon rain and occasional landslides; fewer crowds and lower hotel rates, but keep a buffer day.

**October and November:** clear skies and mountain views, one of the best times for a road trip.

**December to February:** cold, with snowfall in good years, most often from late December to February. Kufri and Narkanda get snow more reliably than Shimla town. Drive in daylight and leave extra time.`,
      },
      {
        title: "Places to Visit in and Around Shimla",
        level: 2,
        content: `• **The Ridge and Mall Road:** Christ Church, the Gaiety Theatre and colonial-era buildings along a car-free promenade.
• **Jakhu Temple:** a hilltop Hanuman temple with a large statue and views over the town; watch your belongings around the monkeys.
• **Kalka–Shimla Railway:** the narrow-gauge toy train is part of the UNESCO-listed Mountain Railways of India; some travellers ride a section and meet the cab at a station.
• **Kufri:** about 16 km away, for horse rides, viewpoints and winter snow.
• **Chail:** a quiet hill town with the Chail Palace and one of the world's highest cricket grounds.
• **Narkanda:** about 60 km away, with apple orchards and the Hatu Peak viewpoint.
• **Solan and Barog:** easy stops on the way up for breakfast and views.`,
      },
      {
        title: "Suggested 3-Day Delhi–Shimla Itinerary",
        level: 2,
        content: `• **Day 1:** Delhi to Shimla; evening on the Ridge and Mall Road.
• **Day 2:** Kufri in the morning, Jakhu Temple in the afternoon, or a full day to Narkanda.
• **Day 3:** Chail or Solan on the way down, back in Delhi by night.

Combine Shimla with [Manali](/delhi-to-manali-cab) for a longer Himachal loop of 7–8 days, or with [Chandigarh](/delhi-to-chandigarh-cab) for a relaxed city stop on the way back.`,
      },
      {
        title: "Travel Tips for Delhi to Shimla",
        level: 2,
        content: `• Avoid Friday evening departures and Sunday afternoon returns if you can.
• Carry a light jacket even in summer, and full winter wear from November to February.
• Keep small cash for parking and the Himachal entry tax at Parwanoo.
• If anyone gets motion sickness, sit them in the front row and plan a stop at Dharampur or Solan.
• Book hotels close to where a car can reach if you are travelling with elders.`,
      },
      {
        title: "Toy Train or Cab: How to Combine Them",
        level: 2,
        content: `The Kalka–Shimla toy train takes about five hours for 96 km, with 100-plus tunnels and views that a highway cannot match. Many travellers ride the train one way and use the cab for the rest: the driver drops you at Kalka station in the morning, drives your luggage up, and meets you at Shimla station.

This works best for small groups with light bags. Train seats sell out in peak season, so book the train first, then the cab around its timings. The car charge is the same per-km rate; only the waiting time changes.`,
      },
      {
        title: "Shimla for Honeymoon Couples",
        level: 2,
        content: `Couples usually prefer a quieter base than the Mall Road: Mashobra, Naldehra, Kufri or Chail. A sedan is enough for two, and the flexible schedule lets you catch sunrise at Kufri or the Hatu Peak viewpoint near Narkanda. Tell us if you want the car decorated or a late-evening pickup after dinner on the Mall; night charges, if any, are written in the quote.`,
      },
      {
        title: "Shimla with Children and Elders",
        level: 2,
        content: `The drive is manageable for all ages, but the walk from the parking point up to the Mall Road and Ridge is steep. Use the public lift from Cart Road, and keep a light jacket handy even in summer. For elders, pick a hotel where the car can reach the entrance, and keep the sightseeing day short with long breaks.`,
      },
      {
        title: "Add Chandigarh or Pinjore on the Way",
        level: 2,
        content: `Chandigarh is roughly halfway, about 250 km from Delhi. On the way back, families often stop at the Rock Garden, Sukhna Lake or the Pinjore Gardens near Kalka for an hour or two. The extra kilometres are small, and the break makes the return drive easier. For a full Chandigarh trip, see [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab).`,
      },
      {
        title: "Road Conditions Stretch by Stretch",
        level: 2,
        content: `• **Delhi to Zirakpur:** about 250 km of NH-44, fast but busy with trucks; leave early to avoid the Panipat and Karnal traffic.
• **Zirakpur to Parwanoo:** a short plains section; Parwanoo is where Himachal begins and the entry tax is collected.
• **Parwanoo to Solan:** the widened highway climbs steadily with good views; Dharampur and Barog are common breakfast stops.
• **Solan to Shimla:** the final climb through Kandaghat and Shoghi; the slowest part on weekends, when queues can stretch for several kilometres.`,
      },
      {
        title: "Group Trips to Shimla in a Tempo Traveller",
        level: 2,
        content: `Shimla is a favourite for college trips, office outings and family reunions. A 12 seater covering 850 km over three days costs about ₹22,100 for kilometres at ₹26 per km, roughly ₹2,200 per person for ten people, plus allowance, tolls and taxes. Large vehicles cannot enter the Mall Road area and have limited parking near hotels in the core, so choose a hotel with space for the vehicle. See [Tempo Traveller for outstation trips](/delhi/tempo-traveller-for-outstation) for sizes and rates.`,
      },
      {
        title: "Winter Driving to Shimla, Kufri and Narkanda",
        level: 2,
        content: `After fresh snowfall, the roads beyond Shimla towards Kufri and Narkanda can be closed for some hours until they are cleared, and the police may allow only vehicles with snow chains or four-wheel drive on some stretches. Plan snow days with flexibility, start sightseeing after the roads are opened, and return to your hotel before dark, when melted snow freezes into black ice. An SUV or Innova Crysta is the safer choice for winter trips.`,
      },
      {
        title: "Shopping in Shimla",
        level: 2,
        content: `The Mall Road has woollens, Himachali caps and shawls, while the Lakkar Bazaar just below the Ridge is known for wooden handicrafts and souvenirs. Tibetan markets sell jackets and accessories at reasonable prices. Since cars cannot enter these areas, plan shopping on foot and ask the driver to meet you at the lift or Cart Road afterwards.`,
      },
      {
        title: "Why Book Your Delhi to Shimla Cab with Go India Cab",
        level: 2,
        content: `• Published starting fare and per-km rates for every vehicle type.
• Itemised quotes with kilometres, allowance, tolls and taxes listed separately.
• Pickups across Delhi, Gurgaon, Noida, Faridabad and Ghaziabad.
• Cars for couples, SUVs for families and Tempo Travellers for groups, booked through one contact.`,
      },
    ],
    fareTable: [
      { carType: "Sedan (Dzire/Etios)", capacity: "4 Seater", oneWay: "₹4,500", roundTrip: "₹7,700", extraKm: "₹11/km" },
      { carType: "SUV (Ertiga/Carens)", capacity: "6 Seater", oneWay: "On request", roundTrip: "₹9,800", extraKm: "₹14/km" },
      { carType: "Innova Crysta", capacity: "6 Seater", oneWay: "On request", roundTrip: "₹11,200", extraKm: "₹16/km" },
      { carType: "Tempo Traveller", capacity: "12 Seater", oneWay: "On request", roundTrip: "₹18,200", extraKm: "₹26/km" },
    ],
    faqs: [
      { question: "Is it better to go to Shimla by cab or toy train?", answer: "The cab is faster and door to door; the toy train from Kalka is slower but scenic. Many travellers combine them, riding the train one way while the cab carries the luggage." },
      { question: "Do roads to Kufri and Narkanda close in winter?", answer: "They can close for some hours after fresh snowfall until they are cleared, and snow chains may be required on some stretches. Keep the plan flexible on snow days." },
      { question: "Can we take the toy train one way and the cab the other?", answer: "Yes. The driver drops you at Kalka station and meets you at Shimla station with your luggage; only the waiting time changes in the quote." },
      { question: "What is the Delhi to Shimla cab fare?", answer: "One-way sedan fares start at ₹4,500. For a round trip, the basic 700 km is about ₹7,700 in a sedan, ₹9,800 in an SUV and ₹11,200 in an Innova Crysta, plus allowance, tolls and Himachal entry tax." },
      { question: "How far is Shimla from Delhi?", answer: "About 340–350 km by road via Panipat, Ambala, Zirakpur, Kalka and Solan." },
      { question: "How long is the drive from Delhi to Shimla?", answer: "Usually 7–9 hours with stops. Weekend traffic near Parwanoo and Shoghi can add time." },
      { question: "Can the cab drop us on the Mall Road?", answer: "No. Vehicles are restricted on the Mall Road and the Ridge; the driver drops you at the nearest permitted point on Cart Road or near the lift." },
      { question: "Is a sedan enough for Shimla?", answer: "Yes in normal weather for up to four people. In winter or with elders, an SUV or Innova Crysta is more comfortable." },
      { question: "When does Shimla get snow?", answer: "Usually from late December to February in good years. Kufri and Narkanda get snow more reliably than Shimla town." },
      { question: "Can we include Kufri and Chail in the trip?", answer: "Yes. Kufri is about 16 km from Shimla and Chail about 45 km; the extra kilometres are charged at the per-km rate." },
      { question: "Is a one-way Delhi to Shimla taxi available?", answer: "Yes. One-way sedan fares start at ₹4,500; other vehicles are quoted on request." },
      { question: "Do you offer Tempo Travellers to Shimla?", answer: "Yes. A 12 seater is ₹26 per km; the basic round trip is about ₹18,200 for kilometres." },
      { question: "Can we combine Shimla and Manali?", answer: "Yes. A Shimla–Manali loop from Delhi usually takes 7–8 days; we quote it per km for the full distance." },
    ],
  },

  "dharamshala-cab-service": {
    destination: "Dharamshala",
    state: "Himachal Pradesh",
    tagline: "One Way & Round Trip Taxi to Dharamshala and McLeodganj",
    intro: `Dharamshala sits on a spur of the Dhauladhar range in the Kangra valley, with the Tibetan town of McLeodganj just above it. The drive from Delhi is long but straightforward: highway through Haryana and Punjab, then a gentle climb into the Kangra hills. **Go India Cab** runs Delhi to Dharamshala taxis in sedans, SUVs, the Innova Crysta and Tempo Travellers, for holidays, cricket matches at the HPCA Stadium, monastery visits and treks to Triund.

This guide covers the two main routes, travel time, fares for each vehicle, the best season to go, and how to combine Dharamshala with McLeodganj, Palampur and Bir Billing.`,
    distance: "470–480 km",
    travelTime: "9–11 hours",
    roads: [
      "Delhi → Panipat → Karnal → Ambala → Ludhiana → Jalandhar → Pathankot → Kangra → Dharamshala",
      "Delhi → Ambala → Chandigarh → Kiratpur → Una → Kangra → Dharamshala",
    ],
    sections: [
      {
        title: "Delhi to Dharamshala Distance, Route and Travel Time",
        level: 2,
        content: `• **Distance:** about 470–480 km from central Delhi.
• **Driving time:** 9–11 hours with stops.
• **Route 1 (via Punjab):** Delhi → Panipat → Karnal → Ambala → Ludhiana → Jalandhar → Pathankot → Kangra → Dharamshala. Mostly highway, the most common choice.
• **Route 2 (via Una):** Delhi → Ambala → Chandigarh → Kiratpur → Una → Kangra → Dharamshala. Shorter hill section through Himachal; useful if you want a Chandigarh stop.

Your driver picks the better route on the day, depending on traffic and road work.`,
      },
      {
        title: "Dharamshala, McLeodganj or Both?",
        level: 3,
        content: `Lower Dharamshala (Kotwali Bazaar, the HPCA Stadium and government offices) and McLeodganj (the Dalai Lama's temple, monasteries, cafes) are about 10 km apart by road. Most visitors stay in McLeodganj or between the two and visit both. Tell us your hotel location; the drop is included in the trip. For a McLeodganj-focused page, see [Delhi to McLeodganj cab](/delhi-to-mcleodganj-cab).`,
      },
      {
        title: "Delhi to Dharamshala Taxi Fare",
        level: 2,
        content: `One-way sedan drops start at ₹6,500. Round trips are charged per km on the total distance, so sightseeing to Palampur, Bir or Kangra Fort is simply added to the kilometres.`,
      },
      {
        title: "Price Table – Delhi to Dharamshala Cab Fare",
        level: 3,
        content: "",
        fareTable: true,
      },
      {
        title: "Understanding the Round-Trip Fare",
        level: 3,
        content: `The round-trip figures cover the basic Delhi–Dharamshala–Delhi distance of about 950 km at sedan ₹11, SUV ₹14, Innova Crysta ₹16 and 12 seater Tempo Traveller ₹26 per km. A 4-day trip with McLeodganj, Palampur and Kangra usually adds 150–200 km.

Driver allowance per day, tolls, parking and the Himachal entry tax are added as shown in the quote. Example: a 4-day trip in an Innova Crysta covering 1,130 km is about ₹18,100 for kilometres.`,
      },
      {
        title: "Which Vehicle Suits the Dharamshala Trip?",
        level: 2,
        content: `**Sedan:** comfortable for two to four people; the roads to Dharamshala are good, and the climb to McLeodganj is short.

**SUV (Ertiga/Carens):** for families of five or six; see [Kia Carens cab service](/delhi/kia-carens-cab-service).

**Innova Crysta:** the best choice for a 10-hour drive with elders, and for side trips on narrower hill roads.

**Tempo Traveller:** for school trips, meditation retreats and group tours. McLeodganj's lanes are narrow, so large vehicles park at designated points and passengers walk a short distance. See [luxury Tempo Traveller](/delhi/luxury-tempo-traveller-on-rent) for premium groups.`,
      },
      {
        title: "Best Time to Visit Dharamshala",
        level: 2,
        content: `**March to June:** the best time for sightseeing and the Triund trek, with mild days and clear views of the Dhauladhar.

**July to September:** Dharamshala is one of the wettest places in Himachal; expect heavy rain, slippery roads and the occasional landslide.

**October to November:** crisp air and the clearest mountain views; a favourite season for photographers.

**December to February:** cold, with snow on the Dhauladhar peaks and occasionally in McLeodganj itself. Carry full winter wear.`,
      },
      {
        title: "Places to Visit in and Around Dharamshala",
        level: 2,
        content: `• **Tsuglagkhang Complex, McLeodganj:** the main temple and residence of the Dalai Lama, with the Tibet Museum nearby.
• **HPCA Cricket Stadium:** one of India's most scenic cricket grounds, with the Dhauladhar as a backdrop.
• **Bhagsunag Temple and Waterfall:** a short walk from McLeodganj.
• **Triund:** a popular day trek from McLeodganj with views of the snow peaks.
• **Norbulingka Institute:** a centre for Tibetan arts and crafts near Sidhbari.
• **Kangra Fort:** one of the oldest forts in the Himalayan region, about 20 km from Dharamshala.
• **Chamunda Devi Temple:** an important temple on the Palampur road.
• **Palampur and Bir Billing:** tea gardens in [Palampur](/delhi-to-palampur-cab-service), and paragliding at Bir Billing further east.`,
      },
      {
        title: "Suggested 4-Day Itinerary",
        level: 2,
        content: `• **Day 1:** Delhi to Dharamshala (early start, lunch near Ludhiana or Una).
• **Day 2:** McLeodganj: Tsuglagkhang, Bhagsunag and the market; Triund for trekkers.
• **Day 3:** Norbulingka, Chamunda Devi and Palampur tea gardens, or Bir Billing for paragliding.
• **Day 4:** Kangra Fort on the way out, back in Delhi by night.

For a longer trip, continue to [Dalhousie](/delhi-to-dalhousie-cab-service) and [Chamba](/delhi-to-chamba-cab-service), or stop at [Amritsar](/delhi-to-amritsar-cab-service) on the way home via Pathankot.`,
      },
      {
        title: "Train and Flight Travellers",
        level: 2,
        content: `If you reach the region by train at Pathankot, or by air at Kangra (Gaggal) Airport near Dharamshala, you can still book the cab for local sightseeing and the return to Delhi. Share the arrival details and we quote the trip from that point.`,
      },
      {
        title: "Travel Tips for the Dharamshala Road Trip",
        level: 2,
        content: `• Start before 6 am to clear Panipat and Ludhiana before traffic builds up.
• Book hotels with parking if you are driving into McLeodganj; space is limited.
• Carry rain gear from June to September.
• On match days at the HPCA Stadium, roads near the ground are crowded; plan drops early.
• Keep cash for parking and the Himachal entry tax.`,
      },
      {
        title: "Cricket Match Days at the HPCA Stadium",
        level: 2,
        content: `When the HPCA Stadium hosts an international or IPL match, hotels across Dharamshala and McLeodganj fill up weeks in advance, and roads near the ground are crowded from the morning. Book your cab as soon as you have match tickets, plan to reach Dharamshala the day before, and arrange a drop and pickup point with your driver away from the main gate. After the match, traffic takes an hour or more to clear; the driver waits at the agreed point.`,
      },
      {
        title: "Visiting McLeodganj: Etiquette and Practical Tips",
        level: 2,
        content: `McLeodganj is home to a large Tibetan community. At the Tsuglagkhang complex and monasteries, walk clockwise around prayer wheels and stupas, dress modestly and ask before photographing monks. The town centre has narrow one-way lanes and limited parking, so the driver may drop you at the main square and park lower down. Carry small change for donations and the many cafes and bookshops.`,
      },
      {
        title: "Triund Trek Logistics",
        level: 2,
        content: `Triund is a popular day hike starting from Galu Devi temple above Dharamkot, near McLeodganj. Your cab can drop you as close to the trailhead as the road allows early in the morning and pick you up in the afternoon. Start early, carry water and rain gear, and avoid the trek in heavy monsoon rain or after fresh snow. Trekkers who stay overnight at the top should tell the driver the return time a day in advance.`,
      },
      {
        title: "Day Trip to Bir Billing",
        level: 2,
        content: `Bir Billing, about 70 km east of Dharamshala, is one of India's best-known paragliding sites. A day trip by cab passes Palampur's tea gardens on the way, and many travellers combine both. Flights depend on the weather and are run by local operators, so book them separately; the cab simply takes you to the take-off and landing areas and back. The extra kilometres are charged at the per-km rate.`,
      },
      {
        title: "Food and Shopping in the Kangra Valley",
        level: 2,
        content: `McLeodganj is known for Tibetan food such as momos and thukpa, and for handicrafts, thangka paintings and woollens. Lower Dharamshala's Kotwali Bazaar has local Himachali produce, while Palampur is famous for Kangra tea. Ask the driver for a stop at a tea factory outlet on the way back if you want to carry some home.`,
      },
      {
        title: "Road Conditions on the Pathankot and Una Routes",
        level: 2,
        content: `• **Via Pathankot:** NH-44 through Ambala, Ludhiana and Jalandhar is a fast highway; the climb from Pathankot through Nurpur and Kangra is gentle and well paved.
• **Via Una:** after Kiratpur the road crosses into Himachal and passes Una and Dehra before reaching Kangra; it has more bends but less truck traffic.
• **Into McLeodganj:** the final 10 km from Dharamshala climbs steeply, with narrow sections near the main square.

In the monsoon, both routes can have slow patches after heavy rain. The driver checks conditions before choosing the route.`,
      },
      {
        title: "Group Tours and School Trips to Dharamshala",
        level: 2,
        content: `Schools, colleges and spiritual groups often travel to Dharamshala together. A 12 seater Tempo Traveller covering 1,130 km over four days costs about ₹29,400 for kilometres at ₹26 per km, roughly ₹2,900 per person for ten people, plus allowance, tolls and taxes. For bigger groups, see [AC Tempo Traveller on rent](/delhi/ac-tempo-traveller-on-rent) for 16 to 26 seat options.`,
      },
      {
        title: "Meditation, Retreats and Buddhist Study",
        level: 2,
        content: `Many visitors come to Dharamshala for retreats. The Tushita Meditation Centre in Dharamkot runs introductory courses, and the Library of Tibetan Works and Archives near Gangchen Kyishong offers classes in Buddhist philosophy. Course schedules and admission rules are set by the centres themselves, so check directly with them before you book the cab dates.`,
      },
      {
        title: "Winter Trips to Dharamshala",
        level: 2,
        content: `From December to February the Dhauladhar peaks are covered in snow, and McLeodganj can get light snowfall too. Roads to Dharamshala usually stay open, but higher spots such as Naddi and the Triund trail can be icy. Carry heavy woollens, check hotel heating, and plan sightseeing in daylight hours.`,
      },
      {
        title: "Why Book Your Delhi to Dharamshala Cab with Go India Cab",
        level: 2,
        content: `• Published starting fare and per-km rates for each vehicle.
• Itemised quotes with kilometres, allowance, tolls and taxes shown separately.
• Pickups across Delhi NCR, including Gurgaon, Noida and IGI Airport.
• One contact for families and groups booking cars and Tempo Travellers together.`,
      },
    ],
    fareTable: [
      { carType: "Sedan (Dzire/Etios)", capacity: "4 Seater", oneWay: "₹6,500", roundTrip: "₹10,500", extraKm: "₹11/km" },
      { carType: "SUV (Ertiga/Carens)", capacity: "6 Seater", oneWay: "On request", roundTrip: "₹13,300", extraKm: "₹14/km" },
      { carType: "Innova Crysta", capacity: "6 Seater", oneWay: "On request", roundTrip: "₹15,200", extraKm: "₹16/km" },
      { carType: "Tempo Traveller", capacity: "12 Seater", oneWay: "On request", roundTrip: "₹24,700", extraKm: "₹26/km" },
    ],
    faqs: [
      { question: "Where should we stay, Dharamshala or McLeodganj?", answer: "McLeodganj is better for monasteries, cafes and the Triund trek; lower Dharamshala is better for the cricket stadium and easier parking. Many visitors stay between the two and visit both." },
      { question: "How far is Bir Billing from Dharamshala?", answer: "About 70 km. A day trip by cab usually passes Palampur's tea gardens; paragliding is booked separately with local operators." },
      { question: "Can we visit Dharamshala for an IPL or international match?", answer: "Yes. Book the cab as soon as you have tickets, reach a day early, and agree a pickup point away from the stadium gate, because traffic takes over an hour to clear after the match." },
      { question: "Is Dharamshala good for a winter trip?", answer: "Yes, from December to February the Dhauladhar peaks are snow-covered and McLeodganj can get light snow. Carry heavy woollens and plan sightseeing in daylight." },
      { question: "What is the cost of a Tempo Traveller from Delhi to Dharamshala?", answer: "A 12 seater is ₹26 per km; a 4-day trip covering about 1,130 km is roughly ₹29,400 for kilometres, plus allowance, tolls and taxes." },
      { question: "Can the cab drop us for the Triund trek?", answer: "Yes. The driver drops you as close to the Galu Devi trailhead as the road allows and picks you up at the agreed time." },
      { question: "What is the Delhi to Dharamshala taxi fare?", answer: "One-way sedan fares start at ₹6,500. For a round trip, the basic 950 km is about ₹10,500 in a sedan, ₹13,300 in an SUV and ₹15,200 in an Innova Crysta, plus allowance, tolls and Himachal entry tax." },
      { question: "How far is Dharamshala from Delhi?", answer: "About 470–480 km by road, via Ambala, Ludhiana and Pathankot, or via Chandigarh and Una." },
      { question: "How long does Delhi to Dharamshala take by cab?", answer: "About 9–11 hours with stops, depending on the route and traffic." },
      { question: "How far is McLeodganj from Dharamshala?", answer: "About 10 km by road; the drop to a McLeodganj hotel can be included in your trip." },
      { question: "Which route is better, via Pathankot or via Una?", answer: "The Pathankot route is mostly highway; the Una route has a shorter hill section and suits a Chandigarh stop. The driver chooses based on the day's traffic." },
      { question: "Can a Tempo Traveller go to McLeodganj?", answer: "Yes, but the lanes are narrow, so it parks at designated points and passengers walk a short distance." },
      { question: "When is the best time to visit Dharamshala?", answer: "March to June and October to November. July to September brings very heavy rain." },
      { question: "Can we add Palampur and Bir Billing?", answer: "Yes. The extra kilometres are charged at the same per-km rate." },
      { question: "Is a one-way Delhi to Dharamshala cab available?", answer: "Yes. One-way sedan fares start at ₹6,500; other vehicles are quoted on request." },
      { question: "Are tolls and Himachal entry tax included?", answer: "No, they are charged as per actual and shown separately in the quote." },
    ],
  },
}
