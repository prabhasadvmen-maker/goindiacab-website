// Delhi → Jalandhar, hand written. Fares are the booking system's figures on 25 December 2026 (driver allowance and GST included).
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export const delhiJalandharDoc: RouteDocContent = {
  destination: "Jalandhar",
  state: "Punjab",
  h1: "Delhi to Jalandhar Taxi for Doaba Homecomings",
  tagline: "NRI Airport Pickups, Wedding Travel and Business Trips to Punjab",
  metaTitle: "Delhi to Jalandhar Cab Service | Taxi Fare from ₹7,081",
  metaDescription: "Delhi to Jalandhar cab: 358 km, 6 to 7 hours. One way sedan ₹7,081, round trip ₹10,403. IGI Airport pickup, Innova Crysta for NRI luggage, FAQs.",
  metaKeywords: [
    "delhi to jalandhar cab", "delhi to jalandhar taxi", "delhi to jalandhar cab service", "delhi to jalandhar taxi fare", "delhi to jalandhar one way cab",
    "delhi to jalandhar round trip taxi", "delhi to jalandhar distance by road", "delhi to jalandhar travel time", "delhi to jalandhar by car",
    "delhi airport to jalandhar taxi", "igi airport to jalandhar cab", "delhi to jalandhar innova crysta", "delhi to jalandhar tempo traveller",
    "nri taxi delhi to jalandhar", "gurgaon to jalandhar cab", "noida to jalandhar taxi", "faridabad to jalandhar cab", "ghaziabad to jalandhar taxi",
    "jalandhar to delhi airport taxi",
  ],
  updated: "2026-12-25",
  distance: "About 358 km",
  travelTime: "6 to 7 hours",
  roads: [
    "Delhi → Sonipat → Panipat → Karnal → Ambala → Ludhiana → Phagwara → Jalandhar",
    "Delhi → Kurukshetra → Ambala → Rajpura → Sirhind → Ludhiana → Jalandhar",
  ],
  fareTable: [
    { carType: "Sedan (Dzire / Etios)", capacity: "4", oneWay: "₹7,081", roundTrip: "₹10,403", extraKm: "₹15–18 per km" },
    { carType: "SUV (Ertiga / Carens)", capacity: "6", oneWay: "₹7,833", roundTrip: "₹12,659", extraKm: "₹16–20 per km" },
    { carType: "Innova Crysta", capacity: "6–7", oneWay: "₹9,337", roundTrip: "₹16,418", extraKm: "₹21–24 per km" },
  ],
  intro: `A **Delhi to Jalandhar cab** covers about **358 km** in **6 to 7 hours**. The **Delhi to Jalandhar taxi fare** is **₹7,081** one way by sedan and **₹10,403** for a two day round trip, with driver allowance and GST. Toll, parking and Punjab entry charges are extra.

Jalandhar is the heart of the Doaba, the fertile land between the Beas and Sutlej rivers. A great many families here have relatives abroad, so a large share of travellers on this road are coming from or going to Delhi's international airport. Others travel for weddings, sports goods and leather trade, education and temple visits. Here you will find the price list, the route, airport pickup advice, luggage guidance, places to see and booking steps.`,
  sections: [
    h2("How Much Is a Delhi to Jalandhar Cab?", `• **Distance:** about 358 km.
• **Journey time:** 6 to 7 hours.
• **Sedan one way:** ₹7,081.
• **Sedan two day return:** ₹10,403.
• **IGI Airport pickup:** available, share your flight number.
• **Advance:** 15%.
• **Booking number:** +91-9792-000-555.`),

    h2("Jalandhar Taxi Rate Chart from Delhi", `The figures below are from our booking system on 25 December 2026. The return fare covers two days with one car and driver. Your pickup point, date, extra stops and extra days can change the total, and the written confirmation is what counts.`),
    { title: "Fare by car for one way and return", level: 3, content: "", fareTable: true },
    h3("Is a one way drop enough?", `Most airport arrivals only need a one way taxi to their village or house. Choose a round trip when you want the same car for a wedding, shopping or the ride back.

Booking two one way sedans separately would cost ₹14,162, so a two day return at ₹10,403 saves money when the dates are close.`),
    h3("What is charged separately?", `• Highway toll.
• Parking, including airport parking.
• State entry charges.
• Night charges if they apply.
• Additional kilometres and days.
• Food and hotel.`),
    h3("What is the share per person?", `On the return fare, four in a sedan pay about ₹2,601 each before tolls. Six in an Ertiga pay about ₹2,110 and six in a Crysta about ₹2,736.`),

    h2("Which Road Goes from Delhi to Jalandhar?", `The journey follows NH-44 almost the whole way.`),
    h3("Through Panipat, Karnal, Ambala and Ludhiana", `From Delhi the car heads north past Sonipat, Panipat and Karnal, crosses into Punjab after Ambala, passes Sirhind and Ludhiana, then Phagwara and into Jalandhar. It is a wide highway with plenty of fuel stations.`),
    h3("Where are the good halts?", `Murthal for breakfast, Karnal or Kurukshetra for tea and the Ambala to Rajpura stretch for a meal are common. After a long flight, one proper stop is worth it.`),
    h3("Which part is slow?", `Leaving Delhi in office hours and passing Ludhiana can both take longer than expected. Winter fog on the plains can also delay the morning.`),
    h3("When should you leave?", `For a daytime arrival, start between 5 and 7 am. For flights landing late at night, you may travel straight away or rest near the airport and leave at dawn.`),

    h2("IGI Airport to Jalandhar Taxi for NRI Families", `This is one of the commonest journeys we are asked about.`),
    h3("What should you send before landing?", `• Flight number and arrival time.
• Terminal.
• Number of adults and children.
• Count of large and small bags.
• Home address with a map pin.
• A contact number that works in India.`),
    h3("How do you meet the driver?", `Switch on your phone after immigration, message us and collect your bags. The driver shares a meeting point outside the arrival area. If your flight is delayed, keep us informed so the timing can be adjusted.`),
    h3("Which car holds the luggage?", `Two travellers with four suitcases may fit a sedan poorly. An Ertiga helps, but an Innova Crysta or a car with a roof carrier is safer for four people with international baggage. Say how many bags you have honestly.`),
    h3("Going back to the airport", `For the return flight, leave with a generous margin. International departures need you at the terminal hours early, and traffic into Delhi is unpredictable. A night departure from Jalandhar is common for morning flights.`),

    h2("Door to Door Drop in Doaba Villages", `Many drops are not in the city at all. Phagwara, Nakodar, Kartarpur, Adampur, Phillaur, Banga, Nawanshahr and Hoshiarpur side villages are frequent destinations. Send the village name, the post office or gurdwara nearby and a live location. Distances beyond the city may change the fare, so give the full address while booking.`),

    h2("Places to Visit in Jalandhar", `If you have a free day, the city and its surroundings offer a good deal.`),
    h3("Devi Talab Mandir", `An old and well loved temple to the Goddess set beside a tank, busy at Navratri and in December festival days.`),
    h3("Gurdwara Chhevin Patshahi and others", `The city and nearby towns have historic gurdwaras connected with the Sikh Gurus.`),
    h3("Wonderland and city markets", `An amusement park is popular with children. Rainak Bazaar and the model town markets are good for clothes and sweets.`),
    h3("Kartarpur memorial", `The Jang-e-Azadi memorial near Kartarpur tells the story of Punjab's part in the freedom struggle. Check opening days.`),

    h2("Jalandhar for Trade and Study", `The city is known across the world for sports goods, and also for hand tools, leather and hospital care. Universities and colleges along the Phagwara road bring students and parents. Business travellers should share factory addresses and meeting times, and ask about billing documents before confirming.`),

    h2("Punjabi Weddings", `Wedding season between October and February fills the highway. Families carry outfits, gifts and many bags. For several guests arriving on different flights, give one coordinator the list of names, flights and addresses. A Tempo Traveller suits a group: see [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi).`),

    h2("Continue to Amritsar, Himachal or Katra", `Jalandhar is a useful starting point for more travel.`),
    h3("Amritsar", `The Golden Temple is under two hours onward in normal traffic. Read [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service).`),
    h3("Other Punjab cities", `Stops on the same highway: [Delhi to Ludhiana cab](/delhi-to-ludhiana-cab-service) and [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab). All routes are on [Punjab taxi service from Delhi](/taxi/punjab-taxi-service-from-delhi).`),
    h3("Hills and pilgrimage", `Families often go on to [Dharamshala](/delhi-to-dharamshala-cab-service), [Dalhousie](/delhi-to-dalhousie-cab-service) or, for Vaishno Devi, [Katra](/delhi-to-katra-cab-service) and [Jammu](/delhi-to-jammu-cab-service).`),

    h2("Which Car Should You Choose?", `• **Sedan:** one to three people with normal bags.
• **Ertiga or Carens:** five or six with light bags, or four with more.
• **Innova Crysta:** NRI families, elders and heavy luggage.
• **Tempo Traveller:** wedding parties and large families.`),

    h2("Pickup from Delhi NCR", `Besides the airport, we collect from New Delhi, Old Delhi and Nizamuddin stations, hotels and homes in Delhi, Gurugram, Noida, Ghaziabad and Faridabad. Areas in North Delhi are nearest the highway. Others add time and sometimes distance. Overseas travellers can also read about [cabs for NRIs and foreign tourists](/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists).`),

    h2("Cab, Train or Flight to Jalandhar?", `Trains run frequently and Adampur airport serves the area with limited flights. A single passenger with a small bag will often find the train good value. A taxi is preferred after an international flight, when bags are heavy, when the destination is a village and when elders do not want to change vehicles.`),

    h2("Comfort After a Long Flight", `Passengers who have flown for many hours are often more tired than they realise. Drink water, eat lightly and let one adult stay awake if possible. Keep passports, jewellery and money in the cabin. Ask for the temperature you like and for a halt when your legs feel stiff.`),

    h2("Safety Habits for the Road", `Check the car number against the confirmation before loading. Wear seat belts, keep children in the back and share your live location with family. Do not ask the driver to speed, especially in fog. If anything worries you, call our booking number.`),

    h2("Why Is Jalandhar So Connected to the World?", `For more than a century, families from the Doaba have travelled abroad to work and study, to Britain, Canada, the Gulf, Europe, America and Australia. Many keep a house, land or parents here and return every winter.

That is why the road between Delhi's airport and Jalandhar stays busy, especially at night, when long haul flights arrive. It also shapes what travellers need: room for large suitcases, a driver who is punctual and a plan that works across time zones.

If you are visiting for the first time in years, expect changes. New highways, flyovers and housing areas can make old landmarks hard to recognise, so a current map location is better than memory.`),

    h2("Planning a Night Arrival", `Flights that land late leave two choices. You can drive at once and reach home by breakfast, or sleep at an airport hotel and travel in daylight.

Driving immediately suits adults who slept on board and are eager to get home. Resting first suits families with infants, elders and anyone who has had a very long connection. In winter fog, daylight travel is usually the wiser option.

Whichever you choose, tell us when booking, so that the driver is rested and ready at the right hour.`),

    h2("Packing the Car for International Baggage", `Count every piece before leaving the trolley: check in bags, cabin bags, duty free parcels and anything bulky such as a stroller or wheelchair. Send that count to us in advance.

Heavy cases go in the boot first and soft bags on top. A roof carrier is only possible if it is fitted and arranged beforehand, so ask early. Never let luggage block the rear window or sit loose beside passengers.

Keep passports, gold, cash and electronics with you inside the cabin at all times, including at meal halts.`),

    h2("Money, Phone and Network on Arrival", `Visitors often land without a working Indian connection. Use airport wifi to send a first message, or arrange roaming or a local SIM through official counters. Give us a relative's Indian number as a backup.

Keep some rupees for tolls, tea and small purchases. Confirm how the balance fare can be paid before you travel, so that nobody is searching for a cash machine at midnight.`),

    h2("Visiting Gurdwaras and Temples Nearby", `Many returning families make a point of paying respects soon after arriving. Options around the district and beyond include gurdwaras at Sultanpur Lodhi, linked with Guru Nanak Dev, and at Kartarpur, as well as Devi Talab in the city.

Cover your head in a gurdwara, remove shoes and dress modestly. If the visit is some distance from home, book the car for that day in advance rather than expecting it on the spot.`),

    h2("A One Day Outing from Jalandhar", `With a spare day, leave after breakfast for Sultanpur Lodhi, spend the morning at the gurdwara and return by way of Kapurthala, a town known for its old royal buildings and a mosque built in Moorish style.

Lunch on the way, shop a little in the city on return and be home by evening. Families who prefer a lighter day can choose just one of the two towns.`),

    h2("Shopping Before Flying Back", `Visitors often leave with phulkari, juttis, suits stitched to measure, sweets and sports goods. Give tailors enough days, check the airline baggage allowance and ask which food items may be carried into your destination country.

Pack sweets and pickles carefully. Customs rules differ between countries, so check the official list instead of relying on what a shopkeeper says.`),

    h2("Medical Visits and Hospital Trips", `Jalandhar has many hospitals that patients travel to, and others come to Delhi for treatment. For a patient, choose a comfortable car, allow extra halts and keep reports and medicines in the cabin.

A taxi is not an ambulance. Anyone who needs monitoring, oxygen or must lie down should travel in a proper medical vehicle. Please tell us honestly about health needs before booking.`),

    h2("Students and Parents", `Admission season brings families to colleges along the highway. A round trip allows you to complete formalities, settle a hostel room and drive home. Carry original documents in a separate folder, note the reporting time and leave a margin for traffic.

A student moving alone should share the car details with home and send a message on arrival.`),

    h2("How the Final Amount Is Worked Out", `The car class and the distance set the base. Driver allowance is added for each day and tax applies. Toll, parking and state charges are paid as they come.

A village drop beyond the city, a second address, a night halt or a side trip changes the figure. Listing all of these when you book gives a quote you can rely on.`),

    h2("Mistakes Travellers Make on This Route", `• Saying two bags and arriving with five.
• Giving only a village name with no landmark.
• Forgetting to share a changed flight time.
• Leaving for the return flight with no margin.
• Driving through thick fog to save a few hours.
• Keeping valuables in the boot.

A two minute message before travel prevents most of them.`),

    h2("What If the Flight Is Delayed or Cancelled?", `Message us as soon as the airline informs you. With notice, the pickup time can be moved. A very long delay may affect the driver's schedule or the charge, and we will say so plainly.

If baggage is missing, file the report with the airline before leaving the airport, note the reference and give them your Punjab address for delivery.`),

    h2("Women and Solo Travellers", `Share the car number with family before you start, keep your phone charged and send your location at the meal halt. Ask the driver to stop only at busy places. A daytime journey is preferable if you have the choice. Should anything feel uncomfortable, ring our booking number at once.`),

    h2("Why a Single Car from Terminal to Doorstep Helps", `After a long flight, the last thing anyone wants is to drag cases to a station, wait on a platform and then find an auto in the dark. One car takes the bags once and puts them down once, at your own gate.

That is the plain reason so many Doaba families book in advance.`),

    h2("Planning the Weeks Before Your Visit", `A visit home goes smoothly when the travel is settled early. Once flights are fixed, list the dates on which you need a car: arrival, any family function, a shopping day, a temple or gurdwara visit and the return to the airport.

Send that list together. It is easier to arrange vehicles and drivers for a known set of days than to find one at short notice in the busy season. Note which days are still uncertain, and confirm them as soon as you can.`),

    h2("Family Functions and Local Running", `During a wedding or a housewarming, a car is often needed for short trips: to the tailor, the sweet shop, the banquet hall or the station to collect a relative. These are not part of an outstation drop, so ask for them to be quoted separately.

Say how many days, the likely hours and whether the driver needs to stay overnight. Clear terms keep the celebration free of small disputes.`),

    h2("When Relatives Are Booking for You", `Parents or cousins in Punjab often arrange the airport pickup. Ask them to give your flight number, your name as it should appear on the placard or message and an email or WhatsApp number that works abroad.

Agree who pays the balance and how, so that you are not surprised at the door after a sleepless journey.`),

    h2("The Last Evening Before You Return", `Weigh the suitcases at home, keep passports and tickets in one pouch, charge your phone and confirm the pickup time with the driver. Set an alarm with time to spare for farewells, which in Punjabi homes are rarely short. Leaving calmly is worth more than a few extra minutes of packing.`),

    h2("Is Jalandhar a Good Base for Exploring Punjab?", `Yes. It sits near the middle of the state's northern half, with Amritsar to one side, Ludhiana to the other and the Himachal foothills a few hours away. Families who keep a house here often make day trips and return to their own beds, which is easier on children and elders than changing hotels. Plan no more than one long outing in a day, and leave a free day between them.`),

    h2("How to Book a Delhi to Jalandhar Taxi", `1. Call or WhatsApp **+91-9792-000-555**, or search on this page.
2. Give pickup place, date, time and flight number if any.
3. Tell us passengers and bags.
4. Give the full drop address.
5. Read the written fare and pay the 15% advance.
6. Note the driver and car details.`),
    h3("Cancellation and changes", `Cancellation 24 hours before pickup is refunded apart from payment gateway charges; later ones carry a fee. See the [terms and conditions](/terms-conditions).`),

    h2("What You Pass on the Way", `The first hour is the spreading edge of the capital. Then come Haryana's dhaba towns, the rice and wheat fields around Karnal and the cantonment city of Ambala. Entering Punjab you notice large farmhouses, water tanks shaped like aeroplanes or footballs on village roofs and wedding halls along the road.

Those rooftop tanks are a Doaba speciality and children love spotting them. Ludhiana brings factories and busy flyovers, and soon after Phagwara you are in Jalandhar.`),

    h2("Arriving Home in the Night", `Late arrivals are common. Ask someone at home to keep a phone nearby and a light on at the gate, and send the live location half an hour before you reach. Unload, then check the boot, roof carrier and seat pockets before the driver leaves. Keep the booking message until every bag is accounted for.`),

    h2("Travelling with Elderly Parents", `Choose a car that is easy to step into, seat them away from the rear row and plan two short halts. Keep medicines and a shawl within reach. If parents are travelling alone from the airport, share both numbers, a photo of the address and ask the driver to call the family on departure and arrival.`),

    h2("Children on the Journey", `Carry snacks, water, wipes and a small pillow. A stop at an open dhaba lets them stretch. If you need a child seat, ask while booking so that we can tell you honestly whether it can be arranged.`),

    h2("Seasons on this Route", `Winter is wedding and NRI season, with the heaviest demand in December and January, so book early. Summer is hot and needs good cooling and water. The monsoon can flood some village roads, so ask family about the approach before the car turns in.`),

    h2("Questions Worth Asking Before You Book", `• Is the fare one way or for two days?
• Is the driver allowance included?
• Is airport parking extra?
• Will my bags fit the car offered?
• Is the village drop covered?
• When is the balance paid?

A written reply settles each of these.`),

    h2("Booking from Abroad", `You can arrange a car before you fly. Message us on WhatsApp with your travel details, keep a relative's Indian number as a second contact and confirm a day before departure. Check the time in India when you read our messages, and tell us at once if the airline changes your flight.`),
  ],
  faqs: [
    { question: "What is the taxi fare from Delhi to Jalandhar?", answer: "A one way sedan is ₹7,081, an Ertiga ₹7,833 and an Innova Crysta ₹9,337, including GST and driver allowance. Toll, parking and entry charges are extra." },
    { question: "How much is a two day round trip?", answer: "₹10,403 by sedan, ₹12,659 by Ertiga and ₹16,418 by Innova Crysta, excluding toll, parking and entry charges." },
    { question: "How far is Jalandhar from Delhi?", answer: "About 358 km by road." },
    { question: "How long does the drive take?", answer: "Usually 6 to 7 hours with a break." },
    { question: "Do you pick up from IGI Airport?", answer: "Yes. Send your flight number, terminal and passenger details." },
    { question: "Can you drop at a village near Jalandhar?", answer: "Yes. Give the full address while booking, as extra distance may change the fare." },
    { question: "Which car suits heavy NRI luggage?", answer: "An Innova Crysta, with a carrier if needed and available." },
    { question: "Is one way taxi available?", answer: "Yes, from ₹7,081 in a sedan." },
    { question: "Can I book a cab from Jalandhar to Delhi Airport?", answer: "Call us with the date and pickup address and we will quote for it." },
    { question: "Is toll included?", answer: "No." },
    { question: "What is the advance?", answer: "15% of the fare." },
    { question: "Can we add Amritsar?", answer: "Yes. Ask for a revised fare and an extra day if needed." },
    { question: "Is night travel available?", answer: "Yes, though fog in winter may make a dawn start wiser." },
    { question: "Can I book from Gurgaon or Noida?", answer: "Yes, from anywhere in Delhi NCR." },
    { question: "Which car is best for a wedding group?", answer: "A Tempo Traveller or two Innova Crystas, depending on numbers and bags." },
    { question: "How early should I book in December?", answer: "As soon as your flight is fixed, since it is the busiest season." },
  ],
}
