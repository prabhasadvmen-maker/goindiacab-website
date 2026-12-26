// Delhi → Amritsar, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiAmritsarDoc: RouteDocContent = {
  destination: "Amritsar",
  state: "Punjab",
  h1: "Delhi to Amritsar Taxi for Golden Temple Darshan",
  tagline: "Harmandir Sahib, Wagah Border and Punjab Food Trips by Private Car",
  metaTitle: "Delhi to Amritsar Cab Service | Taxi Fare from ₹8,896",
  metaDescription: "Delhi to Amritsar cab: 454 km, 7 to 9 hours. One way sedan ₹8,896, two day round trip ₹13,024. Golden Temple, Wagah Border plan, Innova Crysta, FAQs.",
  metaKeywords: [
    "delhi to amritsar cab", "delhi to amritsar taxi", "delhi to amritsar cab service", "delhi to amritsar taxi fare", "delhi to amritsar one way cab",
    "delhi to amritsar round trip taxi", "delhi to amritsar distance by road", "delhi to amritsar travel time", "delhi to amritsar by car",
    "golden temple taxi from delhi", "delhi amritsar wagah border tour", "delhi to amritsar innova crysta", "delhi to amritsar tempo traveller",
    "amritsar tour package from delhi by car", "delhi airport to amritsar taxi", "gurgaon to amritsar cab", "noida to amritsar taxi",
    "faridabad to amritsar cab", "ghaziabad to amritsar taxi",
  ],
  updated: "2026-12-25",
  distance: "About 454 km",
  travelTime: "7 to 9 hours",
  roads: [
    "Delhi → Sonipat → Panipat → Karnal → Ambala → Ludhiana → Jalandhar → Amritsar",
    "Delhi → Kurukshetra → Ambala → Sirhind → Ludhiana → Phagwara → Amritsar",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹8,896", roundTrip: "₹13,024", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹9,849", roundTrip: "₹15,884", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹11,756", roundTrip: "₹20,651", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Amritsar cab** travels about **454 km** and takes **7 to 9 hours** with breaks. The **Delhi to Amritsar taxi fare** is **₹8,896** one way in a sedan and **₹13,024** for a two day round trip, including driver allowance and GST. Toll, parking and Punjab entry charges are extra.

Amritsar draws pilgrims to the Golden Temple, families to Jallianwala Bagh, crowds to the border ceremony at Attari and food lovers to its lanes. The road from the capital is one of the easier long drives in the north, with frequent places to eat. This guide gives the price list, route, darshan advice, a two day plan, onward trips to Himachal, car choices and booking steps.`,
  sections: [
    h2("What Is the Delhi to Amritsar Taxi Fare and Distance?", `• **Distance:** about 454 km by road.
• **Travel time:** 7 to 9 hours.
• **One way sedan:** ₹8,896.
• **Two day round trip sedan:** ₹13,024.
• **Suggested stay:** one or two nights.
• **Advance:** 15%.
• **Call or WhatsApp:** +91-9792-000-555.`),

    h2("Delhi to Amritsar Cab Price List", `The amounts below came from our booking system on 25 December 2026. The return column covers two days with the same car and driver. Pickup address, travel date, extra days and side trips can change the total, so your confirmed quote is final.`),
    { title: "One way and round trip fares by car", level: 3, content: "", fareTable: true },
    h3("Should you take a one way drop or a return?", `A one way taxi is right if you are flying back, returning by train or heading onward to Himachal. A return suits families who want the car for the Wagah visit and the drive home.

Two one way sedan bookings would cost ₹17,792, so the two day return at ₹13,024 is the better value when your dates are fixed.`),
    h3("Which charges are not included?", `• Highway toll.
• Parking.
• State entry charges.
• Night charge where applicable.
• Extra kilometres and days.
• Hotel, meals, guides and entry tickets.`),
    h3("How much is it per person?", `On the two day return, four in a sedan pay about ₹3,256 each before tolls. Six in an Ertiga pay about ₹2,647 and six in an Innova Crysta about ₹3,442.`),

    h2("Which Route Does the Taxi Take?", `The drive follows the old Grand Trunk Road corridor, now NH-44 for most of the way.`),
    h3("Sonipat, Karnal, Ambala, Ludhiana and Jalandhar", `Leaving north from Delhi you pass Sonipat, Panipat, Karnal and Kurukshetra, cross into Punjab after Ambala and continue by Sirhind, Ludhiana, Phagwara and Jalandhar. The road is wide, though city edges can be slow.`),
    h3("Where can you stop to eat?", `Murthal is famous for parathas and is the usual breakfast halt. Karnal and the Ambala stretch have many family restaurants. Carry water and ask for extra breaks with children or elders.`),
    h3("What time should you start?", `Leave around 5 am to reach by early afternoon. That leaves time for a border visit or an evening at the temple. In December and January, dense morning fog can add hours.`),

    h2("Golden Temple Darshan", `Harmandir Sahib stands in the middle of a sacred pool and is open to people of every faith.`),
    h3("What should you wear and do?", `Cover your head, and remove shoes and socks at the free shoe counter. Wash your feet at the entrance. Dress modestly, and do not carry tobacco or alcohol. Sit quietly and follow the sevadars.`),
    h3("When is the best time to visit?", `Early morning is peaceful and the night view is beautiful. Weekends, gurpurabs and holidays bring long queues for the inner sanctum, so allow a few hours then.`),
    h3("Langar", `The community kitchen serves a free meal to everyone, seated together on the floor. Take only what you can finish. Those who wish may join in service such as washing plates.`),
    h3("Can the car reach the temple?", `The streets around the temple are restricted and crowded. The driver drops you at the nearest permitted point or parking, and you walk or take an e-rickshaw.`),

    h2("Attari Wagah Border Ceremony", `Each evening soldiers perform a flag lowering ceremony at the border about 30 km from the city.`),
    h3("How should you plan it?", `Leave Amritsar a few hours before the ceremony, as parking fills and there is a walk to the stands. Timings change with the season. Check the current status before travelling, because the ceremony can be altered or closed for security reasons.`),
    h3("What should you carry?", `Photo identity, water in summer and a cap. Large bags are generally not allowed. Foreign visitors should carry passports.`),

    h2("Other Places to See in Amritsar", `A second day allows a slower look at the city.`),
    h3("Jallianwala Bagh", `The memorial garden of the 1919 massacre, a short walk from the Golden Temple. Visit in a respectful mood.`),
    h3("Partition Museum", `Personal stories and objects from 1947, in the old town hall area. Check the weekly closing day.`),
    h3("Durgiana Temple and Ram Tirath", `Durgiana is a Hindu temple set in water, and Ram Tirath outside the city is linked with the Ramayana.`),
    h3("Gobindgarh Fort", `A restored fort with shows and food stalls, pleasant in the evening.`),

    h2("Amritsar Food and Shopping", `Try Amritsari kulcha with chole, a tall glass of lassi, jalebi and, if you eat it, the local fried fish. Vegetarian travellers are very well served. Popular purchases are phulkari dupattas, Punjabi juttis, papad and wadiyan. Eat at busy places, and pace yourself before a long drive.`),

    h2("Two Day Amritsar Plan", `The plan most families follow.`),
    h3("Day one", `• **5 am:** leave Delhi.
• **1 pm:** reach Amritsar, lunch and check in.
• **Afternoon:** Attari Wagah border.
• **Night:** Golden Temple.`),
    h3("Day two", `• **Dawn:** darshan and langar.
• **Morning:** Jallianwala Bagh and Partition Museum.
• **Noon:** kulcha lunch and shopping.
• **Afternoon:** drive back to Delhi.`),
    h3("Is one day enough?", `No. A same day return means more than fourteen hours on the road, which leaves no real time for darshan and tires the driver. Keep at least one night.`),

    h2("Trips Beyond Amritsar", `Many travellers continue into the hills or visit other Punjab cities.`),
    h3("Himachal from Amritsar", `Dharamshala and Dalhousie are popular next stops: [Delhi to Dharamshala cab](/delhi-to-dharamshala-cab-service) and [Delhi to Dalhousie cab](/delhi-to-dalhousie-cab-service). The wider list is on [Himachal taxi service from Delhi](/taxi/delhi-to-himachal-taxi-service).`),
    h3("Punjab cities", `On the way or nearby: [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab), [Delhi to Ludhiana cab](/delhi-to-ludhiana-cab-service) and [Delhi to Jalandhar cab](/delhi-to-jalandhar-cab-service). See all on [Punjab taxi service from Delhi](/taxi/punjab-taxi-service-from-delhi).`),
    h3("Jammu and Katra", `Vaishno Devi pilgrims often combine both: [Delhi to Katra cab](/delhi-to-katra-cab-service) and [Delhi to Jammu cab](/delhi-to-jammu-cab-service).`),

    h2("Which Car Should You Book?", `Choose by people and bags.`),
    h3("Sedan", `Couples and up to three adults with two or three bags.`),
    h3("Ertiga or Carens", `Families of five or six with light luggage.`),
    h3("Innova Crysta", `Elders, NRI families and anyone with many suitcases.`),
    h3("Tempo Traveller", `Sangat groups, wedding parties and office tours: [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),

    h2("Delhi Airport to Amritsar for NRI Families", `Many families land at IGI Airport and travel straight to Punjab. Share the flight number, terminal, passenger count and suitcase count. Large luggage often needs an Innova Crysta even for four people.

After a long flight, consider a night in Delhi or a meal stop early on the road. Read about [cabs for NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),

    h2("Pickup Across Delhi NCR", `We pick up from homes, hotels, stations and the airport in Delhi, Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad. North and West Delhi are closest to the highway. Gurugram, Faridabad and Noida pickups cross the city first, which adds time and may change the fare. Send a map pin and a landmark.`),

    h2("Cab, Train or Flight to Amritsar?", `Fast trains and flights connect Delhi with Amritsar, and a solo traveller will often find them quicker and cheaper. A private taxi suits families, groups, elders who prefer door to door travel, people with heavy bags and anyone who wants the car for Wagah or onward hill travel.`),

    h2("Seasons and Festivals", `October to March is comfortable, with cold nights and foggy mornings in winter. April to June is hot, so visit the temple early or late, since the marble heats up. The monsoon is humid. Baisakhi, Diwali and Guru Nanak Jayanti are moving times to visit and very crowded, so book rooms and the car early.`),

    h2("Seniors and Children", `Plan a comfortable car, halts every two to three hours and a hotel near the temple that a vehicle can reach. Ask about wheelchair help at the temple. Hold children near the pool and in crowds. At the border, arrive early enough that nobody has to hurry.`),

    h2("What to Pack", `A head scarf, easy slip on footwear, modest clothes, warm layers in winter, identity proof, basic medicines and a small bag that fits crowd rules. Leave space for food and textiles on the way home.`),

    h2("Where Should You Stay?", `Hotels near the Golden Temple let you walk for dawn darshan but may have narrow access and no parking. Hotels on Mall Road and Ranjit Avenue are easier for cars. Gurdwara guest houses exist for pilgrims, with their own rules and limited rooms. Confirm parking, check in time and the walking distance before paying.`),

    h2("A Short History of Amritsar", `The city grew around the pool that gives it its name, often translated as the pool of nectar. Guru Ram Das founded the settlement in the sixteenth century, and Guru Arjan Dev had the Harmandir Sahib built in its midst. The gold covering that visitors admire was added later, in the time of Maharaja Ranjit Singh.

The city has seen both great devotion and great sorrow, from the shooting at Jallianwala Bagh to the upheaval of Partition. Knowing this before you arrive gives the walk between the temple, the garden and the museum a deeper meaning.`),

    h2("Temple Etiquette in More Detail", `Photography is allowed from the parikrama but not inside the sanctum. Do not sit with your feet towards the shrine or the pool, and keep your voice low. Mobile phones are best kept in pockets.

Those who wish to bathe in the sarovar use the marked places and keep their heads covered in the required manner. Karah prasad may be taken as an offering and is received with both hands.

If you are unsure of a custom, watch for a moment or ask a sevadar. Visitors who show respect are helped with great kindness.`),

    h2("A Heritage Walk Around the Temple", `The broad heritage street leading to the temple is pleasant to walk, with uniform building fronts and statues. From it you can reach Jallianwala Bagh in minutes.

Beyond, narrow bazaars such as Katra Jaimal Singh sell cloth and shoes. Go with a local guide if you want stories of the old city. Keep an eye on pockets in crowds and set a meeting point for the group.`),

    h2("Preparing for the Border Ceremony", `The drive out is through farmland and takes under an hour in normal traffic. The car stops at the parking area and visitors continue on foot, sometimes with a shuttle.

Carry only what you need. Seats fill early on weekends and national holidays, and there may be little shade. After the programme everyone leaves at once, so the return is slow. Do not fix a tight dinner booking. Parents should agree a landmark in case children get separated.`),

    h2("Travelling in Winter Fog", `The plains of Haryana and Punjab are known for thick morning fog from late December into January. Vehicles move slowly and visibility can fall sharply.

Starting after the fog thins is often safer than starting at dawn. Keep the first day free of fixed commitments and never ask the driver to speed. If a flight or train at either end depends on the drive, add a wide margin.`),

    h2("Wedding and Family Visits to Punjab", `Many passengers are going to weddings, family homes or village ceremonies around Amritsar, Tarn Taran and Jalandhar. Send the village name with a map pin, since rural addresses can be hard to find.

Mention gift boxes, clothes in covers and any second drop. If the car is needed for local functions, book it as a multi day trip so that the driver and fare are arranged correctly.`),

    h2("Pilgrimage Circuits with Amritsar", `Devotees often add other gurdwaras. Tarn Taran Sahib is a short drive from the city, Goindwal lies beyond it and Anandpur Sahib is in the hill foothills on a different side. Fatehgarh Sahib is near Sirhind on the highway.

Decide which ones matter most and give them time. A list sent before booking allows us to work out distance, days and a realistic order.`),

    h2("How Is the Quote Prepared?", `The car class and distance form the base. Driver allowance is added for each day and tax is applied. Toll, parking and state charges are paid as they arise.

Side trips such as Tarn Taran, a hill station or an extra night add to the total. Ask for the new figure before the change, not after it.`),

    h2("Mistakes Visitors Often Make", `• Planning to return the same night.
• Reaching Wagah just before the ceremony.
• Forgetting identity proof.
• Booking a lane hotel without checking car access.
• Visiting the temple barefoot at noon in peak summer without planning.
• Fixing a Delhi flight for the evening of return.

A short plan avoids all of these.`),

    h2("Accessibility and Health", `The temple complex has ramps and help for visitors with limited mobility at some entrances; ask on arrival. Carry regular medicines, and tell the driver about any need for frequent halts. In summer drink water often, and in winter protect the chest and feet.`),

    h2("Group and Corporate Travel", `For a sangat or office group, one coordinator should hold the passenger list, hotel details and payments. Agree departure times in writing. A larger vehicle cannot enter narrow streets, so plan a drop point and a time to regroup.`),

    h2("What If Your Plan Changes?", `If you want to stay one more night or continue to the hills, tell the driver and call our booking number. We confirm whether the car is free and what it will cost before anything changes. If someone falls ill, see a doctor first and sort out the itinerary afterwards.`),

    h2("Amritsar With Children", `Children usually enjoy the langar, the water around the temple and the marching at the border. Explain the head covering and quiet voice before you arrive, so that nothing comes as a surprise.

Plan short visits with rest between them. Jallianwala Bagh and the Partition Museum carry heavy stories, so decide what suits their age. Carry wipes, water and a spare set of clothes, and write your phone number on a slip in a small child's pocket in crowded places.`),

    h2("The Food Stops Worth Planning", `The journey itself is part of the eating. Breakfast at Murthal, tea near Karnal or Ambala and a late lunch in Amritsar make a comfortable rhythm on the way up. On the return, eat a proper lunch before leaving and keep dinner light.

Tell the driver if anyone needs vegetarian only places, Jain food or a quick stop with clean washrooms. Small requests are easy to meet when they are made early.`),

    h2("A Last Check Before Departure", `The night before, confirm the pickup time, save the driver's number and place identity cards, medicines and head scarves where you can reach them. Charge your phones, check the hotel booking and leave some room in the boot for what you will bring home.`),

    h2("Is One Night or Two Better?", `One night covers the temple, the border and a quick look at the garden, provided you leave Delhi early and the road is clear. Two nights allow dawn darshan without sleepy children, a proper visit to the museum and time for the bazaars. Families with elders usually find the second night well worth it, since the long drives are then separated by a full day of rest.`),

    h2("How Do You Book a Delhi to Amritsar Cab?", `1. Call or WhatsApp **+91-9792-000-555**, or search on this page.
2. Give pickup address, date and number of days.
3. Tell us passengers, seniors, children and bags.
4. Mention Wagah, Himachal or other stops.
5. Read the written fare and pay the 15% advance.
6. Note the car number and driver contact.`),
    h3("Cancellation", `A cancellation 24 hours before pickup is refunded apart from payment gateway charges; later ones carry a fee. See the [terms and conditions](/terms-conditions).`),

    h2("What You See on the Grand Trunk Road", `This road has carried travellers for centuries. Today it shows you flour mills, university campuses, roadside dhabas with bright signs and then the open fields of Punjab: wheat in winter, paddy after the rains, mustard in yellow patches.

Kurukshetra is remembered as the land of the Mahabharata, Sirhind carries deep meaning in Sikh history and Ludhiana is known for hosiery and industry. A few words about each place make the hours pass pleasantly for children.`),

    h2("Can You Stop at Kurukshetra or Anandpur Sahib?", `Kurukshetra lies close to the highway and can be added with a short detour for Brahma Sarovar. Anandpur Sahib is a bigger diversion and needs extra hours, so it is better on a longer tour.

Tell us about such stops while booking. They affect the distance, the arrival time and sometimes the fare.`),

    h2("Arriving in Amritsar", `Reach the hotel, wash and eat before doing anything else. Ask the reception how to get to the temple and whether cars can stop at the door. Fix a time and meeting point with the driver for the border visit.

If you arrive late because of fog or traffic, skip the ceremony and keep it for the next day. A peaceful evening at the temple is a fine beginning.`),

    h2("Visiting the Golden Temple at Night", `After dark the lit shrine is reflected in the pool and the singing of hymns carries across the marble walkway. It is often a calm time for a slow parikrama.

Carry socks only for the walk to the entrance, keep your head covered throughout and hold on to your shoe token. In winter the floor is very cold, so keep young children and elders on the carpeted strips where available.`),

    h2("The Drive Home", `Settle the hotel bill in the morning and keep bags packed before breakfast. Leaving by early afternoon brings you to the capital at night. Entering Delhi can be slow, so do not fix a flight or important meeting for the same evening.

Count food parcels and shopping, check seats and the boot and keep the receipt or booking message for your records.`),

    h2("Questions to Ask Before Confirming", `• How many days does the fare include?
• Is driver allowance counted?
• What toll and entry charges are likely?
• Is the Wagah trip included in the distance?
• Which car class will come?
• When is the balance due?

Clear written answers prevent confusion later.`),

    h2("Booking for Parents or Relatives", `If you are booking from another city or from abroad, give both numbers, the hotel address and the person who may approve changes. Ask them to message at Murthal and on arrival. Choose a comfortable car and an unhurried plan for the temple.`),

    h2("Why Travel by Private Car?", `The car waits at your door, halts when you are hungry, carries whatever you buy and takes you to the border without bargaining for a second taxi. For a family pilgrimage that simplicity is worth a great deal, provided you give the trip at least one night.`),
  ],
  faqs: [
    { question: "What is the taxi fare from Delhi to Amritsar?", answer: "A one way sedan is ₹8,896, an Ertiga ₹9,849 and an Innova Crysta ₹11,756, including GST and driver allowance. Toll, parking and entry charges are extra." },
    { question: "How much is a two day round trip?", answer: "₹13,024 by sedan, ₹15,884 by Ertiga and ₹20,651 by Innova Crysta, excluding toll, parking and entry charges." },
    { question: "How far is Amritsar from Delhi by road?", answer: "About 454 km." },
    { question: "How long does the drive take?", answer: "Usually 7 to 9 hours with breaks; fog can add more in winter." },
    { question: "Can we see Wagah and the Golden Temple in one visit?", answer: "Yes. With an early start, see the border in the afternoon and the temple at night, subject to the ceremony being open." },
    { question: "Is a same day return possible?", answer: "It is not advised. Keep at least one night." },
    { question: "Is there any entry fee for the Golden Temple?", answer: "No. Darshan, shoe keeping and langar are free." },
    { question: "Do we need to cover our head?", answer: "Yes, men, women and children cover their heads inside." },
    { question: "How far is Wagah Border from Amritsar?", answer: "About 30 km." },
    { question: "Is one way taxi available?", answer: "Yes, from ₹8,896 in a sedan." },
    { question: "Can I book from IGI Airport?", answer: "Yes. Share your flight number and terminal." },
    { question: "Which car suits an NRI family with luggage?", answer: "An Innova Crysta." },
    { question: "Can Dharamshala or Dalhousie be added?", answer: "Yes. Add days and ask for a revised fare." },
    { question: "Is toll included?", answer: "No." },
    { question: "How much advance is needed?", answer: "15% of the fare." },
    { question: "What is the best time to visit?", answer: "October to March." },
  ],
}
