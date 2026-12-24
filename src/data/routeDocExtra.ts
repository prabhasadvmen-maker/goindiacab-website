import type { RouteDocContent } from "@/src/types"
import { delhiDehradunDoc } from "@/src/data/delhiDehradunDoc"

/**
 * Hand-written route docs for destinations that are not in the generated
 * routeDocContent.ts (which must not be edited by hand). Merged in lib/routePages.ts.
 *
 * Fares: the one-way "from" fare is the starting fare the old route page showed;
 * round-trip figures are the basic Delhi–destination–Delhi distance at the published
 * per-km rates (sedan ₹11, SUV ₹14, Innova Crysta ₹16, 12 seater Tempo Traveller ₹26).
 */
export const routeDocExtra: Record<string, RouteDocContent> = {
  "dehradun-cab-service": delhiDehradunDoc,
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
      { question: "Is a one-way Delhi to Manali taxi available?", answer: "Yes. A sedan drop to Manali begins at ₹6,500, and larger cars are priced when you enquire." },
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
  "chandigarh-cab": {
    destination: "Chandigarh",
    state: "Punjab",
    region: "Chandigarh",
    tagline: "One Way & Round Trip Taxi to the City Beautiful",
    intro: `Chandigarh sits at the end of an easy road journey from the capital. You head north on the old Grand Trunk Road corridor, roughly 250 km of wide, well-surfaced carriageway, and leave it only near Zirakpur, where a short link road brings you into the city's numbered sectors. Plan on four and a half to five and a half hours behind the wheel. **Go India Cab** runs Delhi to Chandigarh taxis in sedans, SUVs, the Innova Crysta and Tempo Travellers, for business meetings, family visits, airport connections and weekend breaks.

This page covers the route and travel time, the fare for each vehicle, where to stop on the way, how drops work across Chandigarh, Mohali, Panchkula and Zirakpur, and how to carry on from Chandigarh to the hills or to Punjab.`,
    distance: "250 km",
    travelTime: "4.5–5.5 hours",
    roads: [
      "Delhi → Sonipat (Murthal) → Panipat → Karnal → Kurukshetra (Pipli) → Ambala → Zirakpur → Chandigarh",
    ],
    sections: [
      {
        title: "Delhi to Chandigarh Distance, Route and Travel Time",
        level: 2,
        content: `• **Distance:** about 250 km from central Delhi to central Chandigarh; a little more or less depending on your pickup and drop.
• **Driving time:** 4.5–5.5 hours with one short break. Leaving Delhi in office hours, or arriving on a Friday evening, can add an hour.
• **Main route:** Delhi → Sonipat (Murthal) → Panipat → Karnal → Kurukshetra (Pipli) → Ambala → Zirakpur → Chandigarh.

For nearly the whole distance you stay on NH-44, which follows the historic Grand Trunk Road and is now a divided highway with service lanes on both sides. Near Ambala, vehicles bound for Chandigarh peel off onto the Ambala–Zirakpur stretch, and the road reaches the city from the south. Two places eat most of the delay: the exit from Delhi towards the Singhu border, and the last few kilometres at Zirakpur, where traffic for Mohali, Panchkula, the airport and the hills all squeezes together.`,
      },
      {
        title: "Best Time to Leave Delhi",
        level: 3,
        content: `For a morning meeting in Chandigarh, leave by 5–6 am; you reach by about 10–11 am, with time for breakfast on the way. For a relaxed family trip, a 7 am start avoids the worst city traffic and gets you in by lunch. On the way back, leaving Chandigarh by 3 pm usually brings you into Delhi before the late-evening rush near Kundli. In December and January, dense morning fog is common on NH-44 in Haryana; on such days the driver may suggest starting a little later and driving at a safe speed.`,
      },
      {
        title: "Pickup from Gurgaon, Noida or Delhi Airport",
        level: 3,
        content: `Pickups are available across Delhi NCR. A car leaving [Gurgaon](/taxi-service-in-gurgaon) normally uses the KMP Expressway and meets the highway at the northern edge of Delhi, so the city centre is skipped altogether, and the run is close to 270 km. Passengers starting in Noida or [Ghaziabad](/taxi-service-in-ghaziabad) can use the Eastern Peripheral Expressway for the same bypass. For airport pickups at IGI, share your flight number so the pickup is planned around your arrival, and hotels in [Aerocity](/cab-service-in-aerocity) are an easy start for early departures.`,
      },
      {
        title: "Delhi to Chandigarh Taxi Fare",
        level: 2,
        content: `One-way sedan drops start at ₹3,000. Round trips are charged per km for the whole distance driven, including any local running in Chandigarh or side trips to Pinjore, Kasauli or Morni Hills.`,
      },
      {
        title: "Price Table – Delhi to Chandigarh Cab Fare",
        level: 3,
        content: "",
        fareTable: true,
      },
      {
        title: "How the Round-Trip Fare Is Worked Out",
        level: 3,
        content: `The round-trip figures cover the basic Delhi–Chandigarh–Delhi distance of about 500 km at the per-km rate: sedan ₹11, SUV ₹14, Innova Crysta ₹16 and 12 seater Tempo Traveller ₹26. Local driving and side trips add kilometres. Pinjore Gardens lies a little over 20 km out, Morni Hills roughly twice that, and Kasauli around 60 km, so decide early which of them you want and we can price the extra distance.

Driver allowance per day, tolls, parking and any state taxes are shown separately in the quote, and driving between 10 pm and 6 am carries a night charge. Example: a 2-day trip with local sightseeing and Pinjore, about 560 km in all, comes to about ₹6,160 in a sedan or ₹7,840 in an SUV for kilometres.`,
      },
      {
        title: "One Way, Round Trip or Same-Day Return",
        level: 2,
        content: `**One way:** best when you are moving to Chandigarh, staying for several days, or flying out of Chandigarh airport. You pay for the one-way drop only.

**Same-day return:** popular for business meetings, court and passport-office visits, and hospital appointments. The car waits in Chandigarh while you finish your work and brings you back the same evening. About 500 km in one day is a long but normal day for our drivers; keep the city part of the day to five or six hours so you are back in Delhi at a reasonable hour.

**Multi-day round trip:** the car and driver stay with you, which suits family visits, weddings and holidays that combine Chandigarh with Kasauli, Shimla or Amritsar. Kilometres are counted from Delhi and back to Delhi.`,
      },
      {
        title: "Choosing a Car for Delhi to Chandigarh",
        level: 2,
        content: `**Sedan (Dzire/Etios):** comfortable for up to four people with medium luggage; the highway is smooth, so a sedan is the most economical choice. See [sedan car rental in Delhi](/delhi/sedan-car-rental).

**SUV (Ertiga/Carens):** for five or six people, or four with large suitcases. See [Ertiga cab service](/delhi/ertiga-cab-service).

**Innova Crysta:** the preferred car for business travellers, elders and long same-day returns, thanks to its roomier seats and smoother ride. See [Innova Crysta cab service](/delhi/innova-crysta-cab-service).

**Tempo Traveller:** for weddings, office offsites and group visits of 9 to 16 people. See [Tempo Traveller for outstation trips](/delhi/tempo-traveller-for-outstation).`,
      },
      {
        title: "Food and Rest Stops on NH-44",
        level: 2,
        content: `• **Murthal (about 50 km from Delhi):** the highway dhabas here are famous for stuffed parathas with white butter and are the classic breakfast stop.
• **Panipat and Karnal:** plenty of highway restaurants and fuel stations with clean restrooms, useful for a mid-way tea break.
• **Pipli, near Kurukshetra:** a common lunch stop. Brahma Sarovar and the Kurukshetra Panorama and Science Centre are a short detour if you have an hour to spare.
• **Ambala and Zirakpur:** last stops before the city, with cafes and food courts.

Tell the driver in advance if you want to stop at a particular place; a meal break or two is a normal part of the drive.`,
      },
      {
        title: "Drops in Chandigarh, Mohali, Panchkula and Zirakpur",
        level: 2,
        content: `Chandigarh, Mohali (in Punjab) and Panchkula (in Haryana) are together called the Tricity, and the one-way fare is quoted to your exact address in any of them. Chandigarh is divided into numbered sectors, so sharing the sector and house number gets you dropped at the door. Zirakpur, on the way into the city, has many hotels and housing societies and is often the nearest drop for people travelling on to Panchkula or the airport.

Chandigarh International Airport (Shaheed Bhagat Singh International Airport) is on the southern edge of the Tricity, reached through Zirakpur or Mohali. If you are catching a flight, tell us the departure time; we plan the start from Delhi with a buffer for traffic at Zirakpur.`,
      },
      {
        title: "Places to Visit in Chandigarh",
        level: 2,
        content: `Chandigarh was planned in the 1950s by the architect Le Corbusier and is known for its green belts, wide roads and modernist buildings. With a car and driver you can cover the main sights in a day:

• **Rock Garden (Sector 1):** Nek Chand's sculpture garden built from broken tiles, bangles and industrial waste.
• **Sukhna Lake (Sector 1):** a lakeside promenade for morning walks, boating and sunsets.
• **Capitol Complex:** the High Court, Secretariat, Assembly and Open Hand Monument, part of the UNESCO World Heritage listing of Le Corbusier's works. Visits are by guided tour; check timings and ID requirements before you go.
• **Zakir Hussain Rose Garden (Sector 16):** a large rose garden that is at its best from February to March.
• **Government Museum and Art Gallery (Sector 10):** art, sculpture and the story of how the city was planned.
• **Sector 17 Plaza and Elante Mall:** for shopping, cafes and an evening out.

For a full day of city travel, see our [local cab service in Chandigarh](/popular-routes/cab-service-in-chandigarh).`,
      },
      {
        title: "Around Chandigarh: Pinjore, Panchkula and Morni Hills",
        level: 2,
        content: `• **Pinjore Gardens (Yadavindra Gardens):** a terraced Mughal-style garden on the Kalka road, about 20–25 km away; easy to add on the way to or from the hills.
• **Mansa Devi Temple and Gurudwara Nada Sahib, Panchkula:** two of the region's best-known places of worship, both within a short drive of the city.
• **Morni Hills:** a forested ridge above Panchkula, some 40 km from the city, with small lakes and lookout points. It suits a relaxed half-day outing.`,
      },
      {
        title: "Suggested 2-Day Delhi–Chandigarh Trip",
        level: 2,
        content: `• **Day 1:** Leave Delhi by 7 am, breakfast at Murthal, reach Chandigarh by early afternoon. Rock Garden after check-in, then sunset at Sukhna Lake.
• **Day 2:** Capitol Complex tour or Rose Garden in the morning, Pinjore Gardens before lunch, and start back for Delhi by 3 pm.

With a third day, add Kasauli or Morni Hills. The car stays with you throughout, and only the kilometres driven are charged.`,
      },
      {
        title: "Going Beyond Chandigarh: Hills and Punjab",
        level: 2,
        content: `Because Chandigarh opens onto both Himachal Pradesh and Punjab, many visitors treat it as the first halt of a bigger journey. Onward options include:

• **Kasauli:** a calm cantonment town on the hill above Dharampur, around an hour and a half from Chandigarh.
• **Shimla:** the state capital of Himachal, a little over 100 km uphill; see [Delhi to Shimla cab](/delhi-to-shimla-cab).
• **Manali:** a long mountain drive of about 300 km through Bilaspur and Mandi; see [Delhi to Manali cab](/delhi-to-manali-cab).
• **Dharamshala:** about 240 km; see [Delhi to Dharamshala cab](/delhi-to-dharamshala-cab-service).
• **Ludhiana and Amritsar:** about 100 km and 230 km; see [Delhi to Ludhiana cab](/delhi-to-ludhiana-cab-service) and [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service).
• **Anandpur Sahib:** a major Sikh pilgrimage town, reached in under two hours.

For every hill destination, see [Delhi to Himachal taxi service](/taxi/delhi-to-himachal-taxi-service); for Punjab cities, see [Punjab taxi service from Delhi](/taxi/punjab-taxi-service-from-delhi).`,
      },
      {
        title: "Business Travel and Corporate Trips",
        level: 2,
        content: `Chandigarh and Mohali host government offices, the High Court, IT parks and many company offices, so the route sees a steady flow of business travellers. For these trips we can arrange an early pickup, a car that waits through the meetings, and a same-day return. Companies booking regular trips or several cars for a team can ask for one consolidated quote. Groups going to an offsite can use a [Tempo Traveller for corporate trips](/delhi/tempo-traveller-for-corporate-trips).`,
      },
      {
        title: "Cab, Train or Flight to Chandigarh?",
        level: 2,
        content: `• **Train:** the Shatabdi trains take about 3.5 hours station to station and are the cheapest option for one or two people travelling light. You still need transport at both ends, and seats sell out on weekends and holidays.
• **Flight:** about an hour in the air, but with airport check-in and city transfers the door-to-door time is often four hours or more.
• **Cab:** door to door in about five hours, with no luggage limits, stops wherever you like, and one fare for the whole car. For families of three or more, elders, or anyone carrying a lot of luggage, the cab is usually the simplest and often the cheapest way to go.`,
      },
      {
        title: "Best Time to Visit Chandigarh",
        level: 2,
        content: `**October to March:** pleasant days and cool nights, the most comfortable time for sightseeing; carry warm clothes from December to February, and expect morning fog on the highway in peak winter.

**April to June:** hot afternoons, with May and June the hottest months; plan sightseeing for mornings and evenings.

**July to September:** monsoon showers make the city green and Sukhna Lake full; carry an umbrella and allow extra time on the highway after heavy rain.`,
      },
      {
        title: "Travel Tips for Delhi to Chandigarh",
        level: 2,
        content: `• Leave early on Fridays and holiday weekends, when traffic towards Chandigarh and the hills is heaviest.
• Chandigarh enforces traffic rules strictly; wear seat belts in every seat.
• Share the exact sector, house number or hotel name for a doorstep drop.
• If you are flying out of Chandigarh, keep at least an hour of buffer for the Zirakpur traffic.
• Keep a small amount of cash for parking at sights such as the Rock Garden and Sukhna Lake.`,
      },
      {
        title: "Why Book Your Delhi to Chandigarh Cab with Go India Cab",
        level: 2,
        content: `• Published starting fare and per-km rates for every vehicle type.
• Itemised quotes, with kilometres, driver allowance, tolls and taxes listed separately.
• Pickups across Delhi, Gurgaon, Noida, Faridabad and Ghaziabad, including IGI Airport.
• One-way drops, same-day returns and multi-day trips that continue to the hills or Punjab.
• Sedans for couples, SUVs and the Innova Crysta for families, and Tempo Travellers for groups, booked through one contact.`,
      },
    ],
    fareTable: [
      { carType: "Sedan (Dzire/Etios)", capacity: "4 Seater", oneWay: "₹3,000", roundTrip: "₹5,500", extraKm: "₹11/km" },
      { carType: "SUV (Ertiga/Carens)", capacity: "6 Seater", oneWay: "On request", roundTrip: "₹7,000", extraKm: "₹14/km" },
      { carType: "Innova Crysta", capacity: "6 Seater", oneWay: "On request", roundTrip: "₹8,000", extraKm: "₹16/km" },
      { carType: "Tempo Traveller", capacity: "12 Seater", oneWay: "On request", roundTrip: "₹13,000", extraKm: "₹26/km" },
    ],
    faqs: [
      { question: "What is the Delhi to Chandigarh cab fare?", answer: "One-way sedan fares start at ₹3,000. For a round trip, the basic 500 km is about ₹5,500 in a sedan, ₹7,000 in an SUV and ₹8,000 in an Innova Crysta, plus driver allowance, tolls and parking." },
      { question: "How far is Chandigarh from Delhi by road?", answer: "About 250 km from central Delhi, via Sonipat, Panipat, Karnal, Ambala and Zirakpur. From Gurgaon it is about 270 km." },
      { question: "How long does a Delhi to Chandigarh taxi take?", answer: "Usually 4.5–5.5 hours with one short break. Rush-hour traffic leaving Delhi or around Zirakpur can add up to an hour." },
      { question: "Can I do a same-day Delhi–Chandigarh–Delhi trip?", answer: "Yes. The car waits while you finish your work in Chandigarh and brings you back the same day. The fare is per km for about 500 km plus any city running, and driving after 10 pm carries a night charge." },
      { question: "Do you drop in Mohali, Panchkula and Zirakpur?", answer: "Yes. The one-way fare is quoted to your exact address anywhere in the Tricity, including Mohali, Panchkula, Zirakpur and Chandigarh airport." },
      { question: "Where can we stop for breakfast on the way?", answer: "Murthal, about 50 km from Delhi, is the best-known breakfast stop for its parathas. Panipat, Karnal and Pipli also have good highway restaurants." },
      { question: "Can I book a cab from Delhi airport to Chandigarh?", answer: "Yes. Share your flight number and terminal so the pickup at IGI Airport is planned around your arrival time." },
      { question: "Is a sedan comfortable for Delhi to Chandigarh?", answer: "Yes. The highway is smooth, and a sedan suits up to four people with medium luggage. For five or six people, or for elders on a same-day return, an SUV or Innova Crysta is more comfortable." },
      { question: "Are tolls included in the Delhi to Chandigarh fare?", answer: "No. Tolls, parking and any state taxes are charged as per actual and shown separately in the quote, along with driver allowance." },
      { question: "Can we continue from Chandigarh to Shimla or Manali?", answer: "Yes. Shimla is about 115 km and Manali about 300 km from Chandigarh. Keep the same car and driver, and the whole trip is charged per km from Delhi and back." },
      { question: "Is Chandigarh in Punjab or Haryana?", answer: "Neither. Chandigarh is a Union Territory and the shared capital of Punjab and Haryana. Mohali, next door, is in Punjab, and Panchkula is in Haryana." },
      { question: "Do you offer Tempo Travellers from Delhi to Chandigarh?", answer: "Yes. A 12 seater is ₹26 per km; the basic round trip is about ₹13,000 for kilometres, plus allowance and tolls." },
      { question: "Is a one-way Delhi to Chandigarh taxi available?", answer: "Yes. One-way sedan fares start at ₹3,000; SUV, Innova Crysta and Tempo Traveller one-way fares are quoted on request." },
    ],
  },
  "nainital-cab-service": {
    destination: "Nainital",
    state: "Uttarakhand",
    tagline: "One Way & Round Trip Taxi from Delhi, Priced in Writing",
    metaTitle: "Delhi to Nainital Cab from ₹11/km | One Way & Round Trip Taxi",
    metaDescription: "Book a Delhi to Nainital cab from ₹11/km: one-way and round-trip taxi, 287 km, about 6 to 7 hours. Sedan, Ertiga, Innova Crysta, live rate list, written fare.",
    h1: "Delhi to Nainital Cab: One Way and Round Trip Taxi Service",
    heroImage: { src: "/guest-photos/nainital-lake-view-hotel-terrace-at-dusk.jpg", alt: "Naini Lake and the hills of Nainital at dusk, the destination of a Delhi to Nainital cab trip", position: "center 55%" },
    intro: "Looking for a **Delhi to Nainital cab** that is booked in minutes and priced in writing before you pay? Go India Cab runs **one-way and round-trip Delhi to Nainital taxi service** every day, with sedan, Ertiga and Innova Crysta cars, drivers who know the Haldwani and Kathgodam ghat roads, and doorstep pickup anywhere in Delhi NCR. The distance is about 287 km and the drive takes around six to seven hours, so a morning start puts you beside Naini Lake by the afternoon.\n\nThis page covers the **Delhi to Nainital distance and route**, the **taxi fare** and what it includes, the right vehicle for your group, a one-way versus round-trip comparison, a day plan, Nainital sightseeing, nearby day trips and the best time to go. Book on the form, or call +91-9792-000-555.",
    distance: "287 km",
    travelTime: "6 to 7 hours",
    roads: ["Delhi → Ghaziabad → Hapur → Moradabad → Rampur → Haldwani → Nainital"],
    sections: [
      {
        title: "Delhi to Nainital Cab Service: One Way, Round Trip and Packages",
        level: 2,
        content: "A private cab is the easiest way to reach Nainital. There is no train that runs door to door, the bus is slow and crowded in season, and a self-drive on the ghat roads is tiring after a long highway stretch. A booked car with a driver gives you a fixed pickup time, a comfortable seat for six hours and a driver who handles the last, twisting climb.\n\nWe offer three ways to book.\n\n• **One-way Delhi to Nainital taxi:** the car drops you in Nainital and returns empty, so you pay only for the drop. Best when you are staying for several days or leaving by train from Kathgodam\n• **Round-trip Delhi to Nainital taxi:** the same car and driver take you up, stay with you for the trip and bring you back. Best for a weekend or a family holiday with local sightseeing\n• **Delhi to Nainital package with sightseeing:** a multi-day plan that adds Bhimtal, Naukuchiatal, Kainchi Dham or Jim Corbett, with the car and driver kept for the whole trip\n\nPickups are from any address in Delhi, Gurugram, Noida, Ghaziabad and Faridabad, the airport and the railway stations. Tell us the address and time, and we confirm the vehicle and the fare in writing.",
      },
      {
        title: "Delhi to Nainital Distance, Route and Travel Time",
        level: 2,
        content: "The road distance from Delhi to Nainital is about **287 km**, and the drive takes around **six to seven hours** in normal traffic, plus breaks. The usual route is **Delhi, Ghaziabad, Hapur, Moradabad, Rampur, Haldwani and Nainital**. The highway is wide and fast until Haldwani. After that, the road climbs into the hills through Kathgodam, Bhowali and the final ghat stretch to Nainital.\n\n1. **Delhi to Hapur (about 60 to 70 km):** city and expressway driving, the slowest part on a weekday morning because of NCR traffic\n2. **Hapur to Moradabad and Rampur:** a fast highway stretch, with good places for a breakfast stop\n3. **Rampur to Haldwani:** the plains road to the foothills, where traffic thickens near the towns\n4. **Haldwani to Kathgodam:** the gateway to the Kumaon hills and the railway terminus for Nainital\n5. **Kathgodam to Nainital:** a mountain road with bends and a steady climb, about 35 km that takes an hour or more\n\nLeave Delhi by 5 or 6 in the morning to avoid the NCR rush and to reach Nainital before the afternoon traffic. In winter, fog on the plains can slow the road before Moradabad, and a drive after dark on the ghat section is best avoided. Always ask the driver about road conditions in the monsoon, when landslides and slow traffic can affect the hill stretch.",
      },
      {
        title: "Delhi to Nainital Taxi Fare",
        level: 2,
        fareTable: true,
        content: "Our published per-km rates are **₹11 for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta**, and **₹26 per km for a Tempo Traveller**. The table below shows indicative one-way and two-day round-trip fares from our booking system for the 287 km Delhi to Nainital route, and the live rate list further down is calculated at the time you open the page.\n\nThe final fare depends on the vehicle, the trip type, the travel date and the exact pickup and drop points. You always receive the total in writing, with the kilometres and the inclusions, before you pay a 15% advance. Season matters, too: May and June, long weekends and the festival weeks are the busiest, so book early for those dates.",
      },
      {
        title: "What the Delhi to Nainital Cab Fare Includes",
        level: 2,
        content: "Ask for these points on your quote, so that you know the final amount before the trip.\n\n1. **Base fare and driver allowance:** whether the allowance is included, and what applies per extra day on a round trip\n2. **Fuel and GST:** included in the fare shown by our booking system\n3. **Tolls and parking:** whether they are in the quote or paid as per actual along the way\n4. **State entry tax and local entry fees:** any charges for entering Uttarakhand or Nainital are listed separately\n5. **Night driving:** whether a night charge applies for pickups or drops late at night\n6. **Waiting and extra kilometres:** how many hours and kilometres are included, and the rate after that\n\nHotel stays, boat tickets, ropeway tickets and entry fees at tourist places are not part of the quote. We provide the car and the driver.",
      },
      {
        title: "Choose the Right Vehicle for Your Delhi to Nainital Trip",
        level: 2,
        content: "The hill road from Kathgodam is steep and winding, so the right car matters as much as the right driver. Pick the vehicle by the number of people and the amount of luggage, and tell us if you are travelling with elders or small children.\n\n• **Sedan (₹11 per km):** best for one to three people with light luggage, such as a couple or a small family\n• **Ertiga (₹14 per km):** best for a family of four to six with more luggage, with good legroom for a long day\n• **Innova Crysta (₹16 per km):** the most comfortable choice for the hill drive, for elders and for families who want extra space\n• **Tempo Traveller (₹26 per km):** for groups, friends and corporate outings, with room for a bigger party and its luggage\n\nNainital's roads fill quickly in season, so a larger vehicle can be harder to park near the lake. Tell the driver your hotel's location when you book, and we confirm the best stopping point.",
      },
      {
        title: "One Way vs Round Trip Delhi to Nainital Taxi",
        level: 2,
        content: "Choose a **one-way taxi** if you are going to Nainital and plan to return by train from Kathgodam or by another route, or if you will stay for a week and arrange local transport yourself. You pay for the Delhi to Nainital drop and not for the empty return.\n\nChoose a **round-trip taxi** if you want the same car and driver for the whole holiday. This works well for a weekend, because the driver waits with the car, and for a longer family holiday with sightseeing and day trips. On a round trip, the driver allowance is counted per day, and the extra kilometres for local sightseeing are charged as per the quote.\n\nIf you are unsure, ask for both quotes. For a stay of two to three days with local sightseeing, a round trip is usually easier than hiring local cabs every day, because the driver already knows your plan.",
      },
      {
        title: "Delhi to Nainital Taxi: A Simple Day Plan",
        level: 2,
        content: "A morning start gives you the best of the day. Here is a plan that works for most families.\n\n1. **5:00 to 6:00 am:** pickup from your home or hotel in Delhi NCR\n2. **8:30 to 9:00 am:** breakfast halt near Hapur or Moradabad, with a short stop for the driver\n3. **11:30 am to 12:30 pm:** reach Haldwani and Kathgodam, and start the hill climb\n4. **1:00 to 2:00 pm:** arrive in Nainital, with a stop at the designated parking and the walk or short transfer to your hotel\n5. **Late afternoon:** a boat ride on Naini Lake and a walk on Mall Road\n6. **Evening:** dinner near the lake and an early night, because the morning plan starts early\n\nThe same plan reversed works for the return. Leave Nainital by 7 or 8 in the morning for a daylight drive down the ghat road and a comfortable evening arrival in Delhi.",
      },
      {
        title: "Nainital Sightseeing Cab: Naini Lake, Mall Road and Snow View Point",
        level: 2,
        photo: {"src":"/guest-photos/nainital-naini-lake-yellow-boats-in-the-lake.jpg","alt":"Rows of yellow boats on Naini Lake under a blue sky with forested hills around Nainital","caption":"Naini Lake boating: the lake is a short walk from the main parking area","portrait":true},
        content: "The old town of Nainital is built around the pear-shaped **Naini Lake**, and most sightseeing is within a short distance. A car with a driver is useful for the spread-out points and for the day trips, while the lake and Mall Road are best explored on foot.\n\n• **Naini Lake:** boating on paddle, row and sail boats, with the Mall Road along its edge\n• **Mall Road and the Tibetan market:** the main promenade, with shops, cafes and street food\n• **Snow View Point:** reached by a ropeway, with a wide view of the Himalayan peaks on a clear day\n• **Tiffin Top (Dorothy's Seat) and Land's End:** short drives and walks to viewpoints above the town\n• **Eco Cave Gardens and Himalaya Darshan:** family-friendly stops in the hills around the town\n• **Naina Devi Temple:** at the northern end of the lake, a major pilgrimage stop\n\nBook a full-day local package if you want to see several of these in one day. Ask the driver about the best order, because traffic near the lake builds up quickly on weekends.\n\nFor more hill stations on the same trip, see our [Delhi to Dehradun cab](/delhi-to-dehradun-cab-service) and [Delhi to Mussoorie cab](/delhi-to-mussoorie-cab-service) pages.",
      },
      {
        title: "Temples and Spiritual Stops Near Nainital",
        level: 2,
        photo: {"src":"/guest-photos/nainital-temple-stop-with-prayer-threads.jpg","alt":"Visitor with folded hands beside a red hill temple and prayer threads tied along a railing near Nainital","caption":"A hill temple stop, with prayer threads tied along the railing","portrait":true},
        content: "Many families combine a lake holiday with a visit to the temples in the area. **Naina Devi Temple** stands beside the lake and is the best-known stop in town. **Hanuman Garhi** sits above the town and is known for its sunset views. **Kainchi Dham**, about 17 km from Nainital on the Almora road, draws large crowds, especially on certain days of the year, and the roads around it can be congested.\n\nOn busy days, vehicles are held at a parking area some distance away, and the last stretch is covered on foot. Your driver will confirm the best drop point and a meeting time, because mobile networks in the hills can be slow. Plan a visit on a weekday if you can, and start early.\n\nTemple timings and entry rules change, so check the current schedule before you go. Dress modestly and carry only what you need.",
      },
      {
        title: "Day Trips from Nainital: Bhimtal, Naukuchiatal, Ranikhet and Jim Corbett",
        level: 2,
        content: "Nainital is a good base for the lakes and hill stations of Kumaon. The distances below are approximate, from Nainital, and the drive times depend on traffic and weather.\n\n1. **Bhimtal (about 22 km):** a quieter lake with an island aquarium and a walk along the shore\n2. **Naukuchiatal (about 26 km):** a deep lake with nine corners, popular for boating and paragliding\n3. **Sattal (about 23 km):** a group of lakes in an oak forest, good for a calm half day\n4. **Mukteshwar (about 50 km):** a hill village with orchards and wide Himalayan views\n5. **Ranikhet (about 60 km):** a cantonment town with pine forests and a golf course\n6. **Jim Corbett (about 60 km):** a national park and tiger reserve, reached via Kaladhungi\n\nOur [Delhi to Jim Corbett cab](/delhi-to-jim-corbett-cab-service) page explainss how to add a safari day to the trip. If you want to see more of the state, read our [Uttarakhand taxi service from Delhi](/taxi/uttarakhand-taxi-service-from-delhi) page, and for a pilgrimage in the same trip see [Delhi to Haridwar](/delhi-to-haridwar-cab-service) and [Delhi to Rishikesh](/delhi-to-rishikesh-cab).",
      },
      {
        title: "Kathgodam Railway Station and Pantnagar Airport to Nainital Taxi",
        level: 2,
        content: "Many visitors take a train from Delhi to **Kathgodam**, the railway gateway to Nainital, about 35 km below the lake town, and then hire a taxi for the hill drive. Others fly to **Pantnagar Airport**, roughly 65 to 70 km away, and take a taxi from there. In both cases, a pre-booked car saves the wait for a shared ride and the hunt for space on the road in the busy season.\n\nTell us the train number or flight number when you book, and we track the arrival. The driver waits at the station or at the airport with a name board, and takes you to your hotel with the luggage in the boot.\n\nFor the return, confirm the pickup time the night before, and allow time for the ghat road and the traffic near Haldwani, especially on weekends and in the peak season.",
      },
      {
        title: "Best Time to Visit Nainital",
        level: 2,
        photo: {"src":"/guest-photos/nainital-misty-morning-boats-on-naini-lake.jpg","alt":"Boats lined up on Naini Lake on a misty winter morning with clouds over the hills in Nainital","caption":"A misty winter morning on Naini Lake, when the nights are cold and the days are clear","portrait":true},
        content: "**March to June** is the peak season, with pleasant days and cool nights, and it is the best time for families escaping the plains. Weekends, May and June are crowded, and hotels and cars book early.\n\n**July to September** is the monsoon. The hills are green, the lake is full and the crowds are smaller, but landslides can block the hill road, and rain can slow the drive. Check the road and weather before you leave, and keep a flexible plan.\n\n**October to February** is cooler and clear, with the best views of the snow peaks. December and January can bring very cold nights and, in some years, snowfall at higher points such as Snow View and Mukteshwar. Fog on the plains in winter can slow the highway, so leave Delhi early and avoid driving the ghat road after dark.\n\nIf you want fewer crowds, choose a weekday in April or October. For snow, plan for January and check the weather before you go.",
      },
      {
        title: "Where to Stay, Where the Car Stops and What to Expect on Arrival",
        level: 2,
                content: "Nainital is a small town with steep lanes, and parking is limited, especially around the lake and Mall Road. In season, traffic near the lake can be heavy, and some stretches are restricted for vehicles. Your driver will tell you where the car can stop and where the last stretch is on foot.\n\nBefore you book, share your hotel's name and location, and ask the hotel about its parking, the nearest drop point and any luggage help. Hotels near the lake are walkable, while those on the hillsides may need a short transfer.\n\nPlan to check in by mid-afternoon, since the late arrival, the slow evening traffic and the unlit hill roads make a long final drive tiring. If you are arriving late, call the hotel and the driver in advance, so that you know where to stop.",
      },
      {
        title: "Travel Tips for the Delhi to Nainital Road Trip",
        level: 2,
        content: "1. **Start early.** A 5 or 6 am departure avoids the NCR rush and gets you to the hills in daylight\n2. **Carry water, a light jacket and motion-sickness medicine.** The last stretch has many bends\n3. **Take a break at Moradabad or Rampur.** A 20-minute stop breaks the journey\n4. **Keep your phone charged.** Mobile networks can be weak in parts of the hills\n5. **Check the weather and the road in the monsoon.** Landslides can delay the drive\n6. **Carry cash and a valid ID.** Some places in the hills do not take cards\n7. **Book your hotel early in season.** Weekends and holidays fill quickly\n8. **Avoid driving the ghat road after dark.** The driver will advise on timing\n\nOur drivers know the road and the stops, and they plan the journey around your timing and your group.",
      },
      {
        title: "Why Book Your Delhi to Nainital Cab with Go India Cab",
        level: 2,
        content: "Our guests rate us **4.9 on Google from more than 500 reviews**, and the reasons are simple: a written fare, a driver who arrives on time, a clean car and a phone that someone answers.\n\n• **A written fare before you pay,** with kilometres, hours and inclusions\n• **A 15% advance** to confirm, with the balance as agreed\n• **Driver details shared in advance,** so you know who is coming\n• **Sedan, Ertiga, Innova Crysta and Tempo Traveller** for every group size\n• **24×7 support on call and WhatsApp** from the booking until the drop\n\nIf your trip covers more than Nainital, we plan one car for the whole journey, which is usually simpler and cheaper than changing vehicles. Browse our [cab service in Delhi](/cab-service-in-delhi), the [Delhi to Dehradun cab](/delhi-to-dehradun-cab-service) page and the [Delhi to Jim Corbett cab](/delhi-to-jim-corbett-cab-service) page for related trips.",
      },
      {
        title: "How to Book a Delhi to Nainital Cab",
        level: 2,
        content: "1. **Share the trip details:** pickup address, date, time, number of passengers and luggage\n2. **Choose a vehicle:** sedan, Ertiga, Innova Crysta or Tempo Traveller\n3. **Choose one way or round trip:** and tell us how many days you want the car\n4. **Check the written fare:** distance, hours and what is included\n5. **Pay the 15% advance** to confirm the booking\n6. **Receive the driver details** before the trip, including name, number and car number\n\nYou can call or message us on [+91-9792-000-555](https://wa.me/919792000555) or use the booking form on this page. For May, June and long weekends, book at least a few days ahead.",
      },
    ],
    fareTable: [
      { carType: "Sedan (Dzire/Etios)", capacity: "4 Seater", oneWay: "₹6,041", roundTrip: "₹8,465", extraKm: "As per quote" },
      { carType: "Ertiga", capacity: "6 Seater", oneWay: "₹6,643", roundTrip: "₹10,273", extraKm: "As per quote" },
      { carType: "Innova Crysta", capacity: "6 Seater", oneWay: "₹7,849", roundTrip: "₹13,287", extraKm: "As per quote" },
      { carType: "Tempo Traveller", capacity: "12 Seater", oneWay: "On request", roundTrip: "On request", extraKm: "₹26/km" },
    ],
    faqs: [
      { question: "What is the Delhi to Nainital taxi fare?", answer: "Our published rates are ₹11 per km for a sedan, ₹14 per km for an Ertiga, ₹16 per km for an Innova Crysta and ₹26 per km for a Tempo Traveller. For the 287 km route, our booking system shows indicative one-way fares of about ₹6,041 for a sedan, ₹6,643 for an Ertiga and ₹7,849 for an Innova Crysta. You always get the final fare in writing before paying." },
      { question: "What is the distance from Delhi to Nainital by road?", answer: "About 287 km by the route used on our site, via Hapur, Moradabad, Rampur, Haldwani and Kathgodam." },
      { question: "How long does it take to drive from Delhi to Nainital?", answer: "Around six to seven hours in normal traffic, plus breaks. A 5 or 6 am start from Delhi usually puts you in Nainital by early afternoon." },
      { question: "Is a one-way Delhi to Nainital cab available?", answer: "Yes. A one-way taxi drops you in Nainital, and you pay for the drop and not the empty return. It suits travellers who return by train from Kathgodam or plan a long stay." },
      { question: "Which is better, a one-way or a round-trip taxi to Nainital?", answer: "A one-way cab suits a drop-only journey. A round trip suits a weekend or holiday where you want the same car and driver for sightseeing. Ask for both quotes if you are unsure." },
      { question: "Which car is best for the Delhi to Nainital hill drive?", answer: "A sedan suits two or three people, an Ertiga suits a family of four to six, and an Innova Crysta gives extra comfort on the ghat road for elders and long days." },
      { question: "Do you offer Tempo Traveller from Delhi to Nainital?", answer: "Yes. A Tempo Traveller is ₹26 per km and suits groups, friends and corporate outings. Tell us the group size and the dates for a written quote." },
      { question: "Are tolls, parking and driver allowance included in the fare?", answer: "This depends on the booking and the trip type, so we write what is included on your quote. Ask before you confirm. Hotel stays, boat tickets and entry fees are not included." },
      { question: "Can I book a taxi from Kathgodam railway station to Nainital?", answer: "Yes. Kathgodam is about 35 km below Nainital. Share your train number and we track the arrival and send the driver to the station." },
      { question: "Do you provide taxi from Pantnagar airport to Nainital?", answer: "Yes. Pantnagar is roughly 65 to 70 km from Nainital. Share your flight details and we arrange the pickup." },
      { question: "What is the best time to visit Nainital?", answer: "March to June is the peak season, October to February is cool and clear with good snow views, and July to September is the monsoon, which can bring landslides on the hill road." },
      { question: "Can I visit Bhimtal, Naukuchiatal or Jim Corbett from Nainital by cab?", answer: "Yes. Bhimtal is about 22 km, Naukuchiatal about 26 km and Jim Corbett about 60 km from Nainital. A round-trip booking or a local full-day package covers these day trips." },
      { question: "Is it safe to drive from Delhi to Nainital at night?", answer: "We recommend leaving early and reaching the hills in daylight. The ghat road after Kathgodam has bends and little lighting, so avoid arriving late at night." },
      { question: "How do I book a Delhi to Nainital cab?", answer: "Call or WhatsApp +91-9792-000-555, or use the booking form on this page with your pickup, date, time and group size. A 15% advance confirms the booking." },
      { question: "Can I get a cab from Delhi to Nainital the same day I book?", answer: "It depends on availability. Call us on +91-9792-000-555 for a same-day request, and book a few days ahead for May, June and long weekends." },
    ],
  },
}
