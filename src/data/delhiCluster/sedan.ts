import type { DelhiClusterPage } from "./types"
import { carLocalTable, est, CAR_LOCAL, CAR_OUT, inr, WA } from "./rates"

const R = CAR_OUT.sedan
const L = CAR_LOCAL[0]
const E = CAR_LOCAL[1]

export const sedanRental: DelhiClusterPage = {
  slug: "sedan-car-rental",
  group: "car",
  main: { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  keyword: "Sedan Cab Service in Delhi",
  secondary: ["Sedan Taxi", "Sedan Cab", "Delhi Car Hire with Driver", "Car Rental with Driver in Delhi", "Sedan Car Rental in Delhi", "Sedan Taxi Per Km Rate", "Toyota Etios Taxi"],
  label: "Sedan Cab Service in Delhi",
  metaTitle: "Sedan Cab Service in Delhi | Taxi with Driver ₹11/km",
  metaDescription:
    "Book a sedan cab in Delhi with driver. Dzire or Etios taxi at ₹2,000 for 8 hours / 80 km and ₹11/km outstation. Airport, local and highway trips.",
  h1: "Sedan Cab Service in Delhi: Car Hire with Driver",
  intro: [
    "Need a clean, comfortable car for up to four people without paying for space you will not use? A **sedan cab** is the lowest-priced car in our outstation range, and it comes with a driver who handles the traffic, parking and navigation.",
    "**Go India Cab** runs Dzire and Etios class sedan taxis across Delhi NCR. Local hire starts at **₹2,000 for 8 hours / 80 km** and outstation trips are **₹11 per km**.",
  ],
  image: { src: "/white-dzire-tour-s-sedan-cab-delhi.webp", alt: "White Maruti Suzuki Dzire Tour S sedan cab, the type of taxi booked for Delhi local and outstation trips", width: 861, height: 528 },
  facts: [
    ["Cars", "Dzire / Etios class"],
    ["Passengers", "Up to 4"],
    ["Local hire", "₹2,000 (8 hrs/80 km)"],
    ["Outstation", "₹11/km"],
  ],
  sections: [
    {
      h2: "How much does a sedan cab cost in Delhi?",
      blocks: [
        { t: "p", text: "A sedan cab with driver in Delhi costs **₹2,000 for 8 hours / 80 km** or **₹2,400 for 10 hours / 100 km**. Extra local kilometres are ₹12 each. For outstation travel the sedan taxi rate is **₹11 per km**, with driver allowance, tolls, parking and state taxes added separately." },
        {
          t: "table",
          head: ["Type of hire", "Sedan fare", "Good for"],
          rows: [
            ["Local, 8 hours / 80 km", inr(L.p80), "Meetings, shopping, a sightseeing day"],
            ["Local, 10 hours / 100 km", inr(L.p100), "A long day across Delhi NCR"],
            ["Extra local km", `₹${L.extra}/km`, "Distance beyond the package"],
            ["Outstation", `₹${R}/km`, "Agra, Jaipur, Haridwar, Chandigarh"],
            ["Airport transfer", "Fare on request", "One pickup, one drop"],
            ["Monthly hire", "Fare on request", "Regular office or project travel"],
          ],
          caption: "Tolls, parking, state entry tax, night charges and GST are extra unless your quote says otherwise.",
        },
      ],
    },
    {
      h2: "What is included when you hire a car with driver in Delhi?",
      blocks: [
        { t: "p", text: "The basic fare covers three things: the air-conditioned car, its fuel for the kilometres in your plan, and the driver's time for the hours booked. You do not pay for a car alone and then search for someone to drive it." },
        {
          t: "table",
          head: ["Part of the bill", "In the basic fare?", "How it is charged"],
          rows: [
            ["Car and fuel", "Yes", "Within the package km or the per km rate"],
            ["Driver for the booked hours", "Yes", "Local packages of 8 or 10 hours"],
            ["Driver allowance", "No", "Per day on outstation trips, shown in the quote"],
            ["Highway tolls", "No", "As paid on the road"],
            ["Parking and airport entry", "No", "As per the slip"],
            ["State entry tax", "No", "When the car leaves Delhi"],
            ["GST", "No", "Added unless the quote says it is included"],
          ],
        },
        { t: "p", text: "Ask for all of these in one written message before you confirm. If a price looks much lower than others, the missing part is normally one of the last five rows." },
      ],
    },
    {
      h2: "Which cars come in the sedan taxi category?",
      blocks: [
        { t: "p", text: "In Delhi, a sedan taxi almost always means a compact sedan with a separate boot. Ours are **Maruti Suzuki Dzire** and **Toyota Etios** class cars. The Dzire Tour S in the photo above is the taxi version of the Dzire that you see at airports and stations across the city." },
        { t: "h3", text: "Maruti Suzuki Dzire" },
        { t: "p", text: "The Dzire is short enough for narrow colony lanes and simple to park in a crowded market. If you want this exact model, read our [Dzire cab service](/delhi/dzire-cab-service) page and mention it while booking." },
        { t: "h3", text: "Toyota Etios" },
        { t: "p", text: "The Toyota Etios taxi has a wide rear bench and a deep boot. Toyota has stopped making it, so fewer of them are on the road each year. We can check for one on your date, but please treat it as a request and not a promise." },
        { t: "note", text: "The car you get depends on availability for your date. If a particular model matters to you, ask us to confirm it in writing before you pay any advance." },
      ],
    },
    {
      h2: "How many people and bags fit in a sedan?",
      blocks: [
        { t: "p", text: "A sedan legally seats four passengers and the driver. In practice, comfort depends on the length of the drive and the number of suitcases." },
        {
          t: "table",
          head: ["Your group", "Bags", "Will a sedan work?"],
          rows: [
            ["1 or 2 people", "2 large suitcases", "Yes, with room to spare in the cabin"],
            ["3 adults", "2 large and 1 small", "Yes, including long drives"],
            ["2 adults and 2 children", "2 large and soft bags", "Yes, for most trips"],
            ["4 adults", "Small bags only", "Fine in the city, tight beyond 3 hours"],
            ["4 adults", "4 large suitcases", "No, choose an [Ertiga](/delhi/ertiga-cab-service)"],
            ["5 or more people", "Any", "No, choose a larger car"],
          ],
        },
        { t: "p", text: "Many taxi sedans in Delhi run on CNG. The gas cylinder sits in the boot, so a CNG car takes about one large suitcase and a few soft bags. Send us your bag count and we will match the car to it." },
      ],
    },
    {
      h2: "Local sedan cab packages for Delhi NCR",
      blocks: [
        carLocalTable(["Dzire / Etios (sedan)"], "Local package covers Delhi NCR running. Tolls, parking, night charges and GST are extra unless your quote says otherwise."),
        { t: "p", text: "A local package keeps one car and one driver with you between stops. You can leave shopping or files in the car, change the order of your visits and avoid booking a new ride each time." },
        { t: "h3", text: "8 hours or 10 hours: which one saves money?" },
        { t: "p", text: `Decide by time, not by distance. Suppose you use the car for 8 hours and drive 100 km. The smaller package comes to ${inr(L.p80)} plus 20 extra km at ₹${L.extra}, which is **${inr(L.p80 + 20 * L.extra)}**. That is still less than the ${inr(L.p100)} package. If your day will run to 10 hours, the bigger package is the safer choice because extra hours are charged too.` },
        { t: "p", text: "Ask from which point the clock and the meter start. Some operators count from their garage, and that can add an hour to a short day." },
      ],
    },
    {
      h2: "What is the sedan taxi per km rate for outstation trips?",
      blocks: [
        { t: "p", text: "Our outstation sedan rate is **₹11 per km**. On a round trip you multiply this by the total distance, not by the one-way distance, because the car and driver stay with you and bring you back." },
        {
          t: "table",
          head: ["Route from Delhi", "One way", "Round trip km cost"],
          rows: [
            ["[Mathura](/delhi-to-mathura-cab-service)", "about 180 km", est(360, R)],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "about 220 km", est(440, R)],
            ["[Agra](/delhi-to-agra-sedan-taxi)", "about 230 km", est(460, R)],
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "about 240 km", est(480, R)],
            ["[Chandigarh](/delhi-to-chandigarh-cab)", "about 250 km", est(500, R)],
            ["[Dehradun](/delhi-to-dehradun-cab-service)", "about 260 km", est(520, R)],
            ["[Jaipur](/delhi-to-jaipur-cab)", "about 280 km", est(560, R)],
          ],
          caption: "Distance × ₹11, rounded. Local running at the destination, driver allowance, tolls, parking and taxes are extra.",
        },
        { t: "p", text: "Trips of more than one day can carry a minimum daily distance. If you plan to rest at one place for two days, tell us first so the quote reflects it." },
      ],
    },
    {
      h2: "How do you work out a sedan fare yourself?",
      blocks: [
        { t: "p", text: "You can check any quote in two minutes. Here is the method, using a same-day Agra return as the example." },
        {
          t: "ol",
          items: [
            "**Find the total distance.** Delhi to Agra and back is about 460 km.",
            `**Multiply by the rate.** 460 × ₹${R} is ${inr(460 * R)}.`,
            "**Add local running.** Hotel, lunch and monument stops inside the city add to the meter.",
            "**Add road costs.** Expressway toll both ways, parking and the state entry tax.",
            "**Add the driver allowance.** One day for a same-day trip, more if you stay overnight.",
            "**Check the tax line.** Ask if GST is already in the figure.",
          ],
        },
        { t: "p", text: `Shared by four people, the kilometre cost of that Agra trip is about ${inr(Math.round((460 * R) / 4))} each. This is why a sedan often suits a small group better than separate tickets plus local rides at both ends.` },
      ],
    },
    {
      h2: "One-way drop or round trip: which should you book?",
      blocks: [
        { t: "p", text: "Book a **one-way** sedan when you are not coming back by road, for example when you fly home from another city. Book a **round trip** when you need the car at the destination or return within a day or two." },
        {
          t: "table",
          head: ["Question", "One-way drop", "Round trip"],
          rows: [
            ["Who keeps the car?", "It leaves after the drop", "It stays with you"],
            ["How is it priced?", "A fixed fare for the route", "₹11 per km on total distance"],
            ["Local sightseeing", "Not part of the fare", "Possible, counted in km"],
            ["Best use", "Moving city, onward flight or train", "Weekend trips, same-day visits"],
          ],
        },
        { t: "p", text: "One-way fares differ by route, since some roads have more return bookings than others. For popular examples, see [Delhi to Agra one way taxi](/delhi-to-agra-one-way-taxi) and [Delhi to Agra same day return](/delhi-to-agra-same-day-return-taxi)." },
      ],
    },
    {
      h2: "Delhi airport car rental with driver",
      blocks: [
        { t: "p", text: "One or two flyers with normal suitcases rarely need more than a sedan. Send the flight number, terminal and passenger name. We follow the arrival time, so a delayed landing does not leave you without a car." },
        {
          t: "ol",
          items: [
            "Switch on your phone after landing and look for the driver's message.",
            "Collect your bags before you call, so the car does not enter the pickup lane early.",
            "Match the number plate with the one we sent.",
            "Keep the parking slip if your office pays for the ride.",
          ],
        },
        { t: "p", text: "Flying in and going straight to another city? You can start an outstation trip from the terminal. See [airport taxi in Delhi](/airport-taxi-in-delhi) and [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi)." },
      ],
    },
    {
      h2: "A sedan cab for hill trips from Delhi",
      photo: { src: "/guest-photos/couple-with-go-india-cab-sedan-roof-luggage-hill-road.jpg", width: 1086, height: 1357, caption: "Two guests on a hill road with their cab", alt: "Couple standing beside a white Go India Cab taxi with luggage on the roof carrier on a mountain road" },
      blocks: [
        { t: "p", text: "A sedan handles the main tarred roads to Mussoorie, Nainital and Shimla in normal weather. For two or three people with modest luggage, it is a sensible way to keep the fare low. A roof carrier can help with bags on some cars, so ask for one if you need it." },
        { t: "p", text: "Think again if your plan has broken roads, snow or very long climbing days. Manali, Spiti and interior villages are easier in a car with more ground clearance. An [Innova Crysta](/delhi/innova-crysta-cab-service) costs more per km, yet it gives elders a higher seat and a softer ride." },
        { t: "p", text: "Hill drives need daylight. Leave Delhi early, reach the foothills by midday and avoid climbing after dark. In winter, check the weather a day before you travel, because fog slows the plains and ice can close the upper roads." },
        { t: "p", text: "Planning a mountain holiday? Our [Delhi to Himachal taxi](/taxi/delhi-to-himachal-taxi-service) guide compares routes, travel time and fares." },
      ],
    },
    {
      h2: "Sedan or SUV: which cab is right for you?",
      blocks: [
        {
          t: "table",
          head: ["Compare", "Sedan", "Ertiga", "Innova Crysta"],
          rows: [
            ["Passengers", L.seats, E.seats, "6–7"],
            ["8 hours / 80 km", inr(L.p80), inr(E.p80), "₹3,500"],
            ["Outstation rate", `₹${R}/km`, `₹${CAR_OUT.suv}/km`, `₹${CAR_OUT.crysta}/km`],
            ["Agra return, km cost", est(460, R), est(460, CAR_OUT.suv), est(460, CAR_OUT.crysta)],
            ["Main strength", "Lowest fare, easy parking", "Third row for the price", "Comfort on long roads"],
          ],
        },
        { t: "p", text: `Moving from a sedan to an [Ertiga](/delhi/ertiga-cab-service) adds ${inr(E.p80 - L.p80)} to a local day and ₹${CAR_OUT.suv - R} to every outstation kilometre. That is money well spent for five people or four big suitcases. For two people it only buys empty seats.` },
        { t: "p", text: "If you want a premium car for a business guest, look at [luxury car rental in Delhi](/delhi/luxury-car-rental). For nine people or more, one [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) is simpler than three sedans." },
      ],
    },
    {
      h2: "Who usually books a sedan taxi?",
      blocks: [
        { t: "h3", text: "Business travellers" },
        { t: "p", text: "A day of meetings in Connaught Place, Aerocity and Cyber City fits one local package. The driver waits, you take calls in a quiet cabin, and nobody hunts for parking between appointments." },
        { t: "h3", text: "Couples and small families" },
        { t: "p", text: "Weekend plans to Agra, Jaipur or Rishikesh are the most common sedan trips. Children can sleep on the back seat, and you stop when you like." },
        { t: "h3", text: "Senior citizens and patients" },
        { t: "p", text: "A sedan sits low, so getting in is easy for many older people. For a hospital visit, book by the hour. The car stays close even if the doctor runs late." },
        { t: "h3", text: "Visitors from abroad" },
        { t: "p", text: "Self-driving in Delhi is stressful for a first visit. Car hire with a driver removes that worry, and one contact stays with you for the whole trip. Our [international cab service](/international-cab-service) page has guides for travellers from many countries." },
      ],
    },
    {
      h2: "Can you hire only a driver, or a car without one?",
      blocks: [
        { t: "p", text: "No. We rent the car and driver together. We do not send a driver for your own car, and we do not offer self-drive cars in Delhi." },
        { t: "p", text: "There is a practical reason to prefer a chauffeur-driven car. With self-drive you normally leave a security deposit, carry the risk of dents and fines, and return the car at a fixed place. With a driver, you simply get out at your door." },
        {
          t: "table",
          head: ["Point", "Sedan with driver", "Self-drive car"],
          rows: [
            ["Driving and parking", "Handled by the driver", "Your job"],
            ["Traffic fines", "Not yours", "Usually charged to you"],
            ["Rest on long routes", "You can relax", "You must stay alert"],
            ["Pickup and return", "At your address", "Often at a fixed point"],
            ["Privacy", "A driver is present", "Only your group"],
          ],
        },
      ],
    },
    {
      h2: "A one-day Delhi plan that fits the 80 km package",
      blocks: [
        { t: "p", text: "First day in the city and only one day to see it? This order moves from south to north and avoids crossing your own path." },
        {
          t: "ol",
          items: [
            "**9:00 am, Qutub Minar.** Start early, before the tour buses arrive.",
            "**10:45 am, Lotus Temple.** It is closed on Mondays, so swap in Hauz Khas that day.",
            "**12:15 pm, Humayun's Tomb.** Allow an hour for the gardens and the main tomb.",
            "**1:30 pm, lunch.** Khan Market and Pandara Road are both close.",
            "**3:00 pm, India Gate and Kartavya Path.** The driver can drop you and return at a set time.",
            "**4:00 pm, Red Fort and Chandni Chowk.** The fort is also closed on Mondays. Walk or take a rickshaw in the old lanes.",
          ],
        },
        { t: "p", text: "Expect 60 to 80 km depending on your hotel. Add Akshardham in the evening and you should take the 10 hour package. Entry tickets are paid at each monument and are not part of the cab fare." },
      ],
    },
    {
      h2: "Where can a sedan pick you up in Delhi NCR?",
      blocks: [
        {
          t: "table",
          head: ["Area", "Common pickup points"],
          rows: [
            ["Central Delhi", "Connaught Place, Karol Bagh, Paharganj hotels"],
            ["South Delhi", "Saket, Hauz Khas, Greater Kailash, Lajpat Nagar"],
            ["West Delhi", "Rajouri Garden, Janakpuri, Dwarka, Todapur"],
            ["North Delhi", "Pitampura, Rohini, Civil Lines"],
            ["Gurgaon", "Cyber City, Golf Course Road, Sohna Road ([taxi service in Gurgaon](/taxi-service-in-gurgaon))"],
            ["Noida", "Office sectors and the Expressway ([cab service in Noida](/popular-routes/cab-service-in-noida))"],
            ["Stations and airport", "New Delhi, Old Delhi, Nizamuddin, Anand Vihar and IGI Airport"],
          ],
        },
        { t: "p", text: "Looking for a sedan cab near you? Send your live location on WhatsApp. A map pin works better than a long address, mainly in gated societies and markets with several gates." },
      ],
    },
    {
      h2: "Five weekend trips that suit a sedan",
      blocks: [
        { t: "p", text: "These trips use good highways and rarely need more than two suitcases, so a sedan is enough for most couples and small families." },
        {
          t: "table",
          head: ["Trip", "Days", "Why it works in a sedan"],
          rows: [
            ["Agra", "1", "Expressway most of the way, easy parking near the monuments"],
            ["Mathura and Vrindavan", "1", "Short drive, temple timings are simple to plan"],
            ["Haridwar and Rishikesh", "2", "Evening aarti one day, ashrams and river walks the next"],
            ["Jaipur", "2", "One day for Amber Fort, one for the old city"],
            ["Chandigarh", "2", "Wide roads, gardens and a relaxed pace"],
          ],
        },
        { t: "p", text: "Two cities can share one trip too. Agra and Jaipur join well with Delhi in a loop called the [Golden Triangle](/golden-triangle-taxi). The full loop takes at least three days, and our [Golden Triangle sedan taxi](/golden-triangle-sedan-taxi) page explains the fare for this car." },
        { t: "p", text: "For any two-day trip, decide where the driver will stay. Many hotels have a driver room or can suggest one nearby. The daily allowance is meant for the driver's food and stay, so you do not have to arrange these yourself unless your quote says so." },
      ],
    },
    {
      h2: "Sedan taxi for railway station pickup",
      blocks: [
        { t: "p", text: "Delhi's big stations have more than one side, and that causes most missed pickups. Fix the exit gate before the train arrives, not after." },
        {
          t: "ol",
          items: [
            "**New Delhi:** choose between the Paharganj side and the Ajmeri Gate side.",
            "**Old Delhi:** the roads outside are narrow, so be ready to walk a little to the car.",
            "**Hazrat Nizamuddin:** tell us if you will come out on the Sarai Kale Khan side.",
            "**Anand Vihar:** the station and the bus terminal stand next to each other, so name the right one.",
          ],
        },
        { t: "p", text: "Send the train number and coach along with the booking. If the train runs late, message us the new arrival time. A long wait can add charges, and an early message helps to avoid them." },
      ],
    },
    {
      h2: "Is a night trip in a sedan a good idea?",
      blocks: [
        { t: "p", text: "Late airport runs and early station drops are routine. A long highway drive through the night is different. The driver has been awake as long as you have, and visibility falls sharply in winter fog." },
        { t: "p", text: "If you must travel late, ask for a driver who has rested during the day and plan a tea stop every two hours. Night charges can apply, so check the hours and the amount in your quote. For hill routes, wait for daylight." },
        { t: "p", text: "Between mid-December and late January, fog often slows the roads around Delhi in the early morning. On those days, leaving at 8:00 am can be quicker and safer than leaving at 5:00 am. Keep a spare hour if you have a flight or train to catch." },
      ],
    },
    {
      h2: "When should you book, and when do prices rise?",
      blocks: [
        { t: "p", text: "For a normal weekday, a few hours of notice is often enough for a sedan, because it is the most common taxi in the city. For early flights, book the evening before." },
        { t: "p", text: "Long weekends, Diwali, New Year and the summer school holidays are different. Cars fill up quickly, and drivers are away with their own families. Reserve three to seven days ahead for those dates." },
        { t: "p", text: "Time of day matters too. Leaving Delhi before 6:30 am can save an hour on the Agra, Jaipur and Chandigarh roads. Friday evening is the slowest time to leave the city, and Sunday evening is the slowest time to return." },
      ],
    },
    {
      h2: "How do you book a sedan cab with us?",
      blocks: [
        {
          t: "ol",
          items: [
            "Fill in pickup, drop, date and time in the search box, call us, or message on [WhatsApp](" + WA + ").",
            "Tell us the number of passengers and suitcases.",
            "Choose a local package, a one-way drop or a round trip.",
            "Read the written quote and ask about anything that is not clear.",
            "Confirm. You get the driver's name, phone and car number before pickup.",
          ],
        },
        { t: "p", text: "Travelling for work? Share your company name and GST number while booking, not after the trip, so the invoice is right the first time." },
      ],
    },
    {
      h2: "What should you check before the car moves?",
      blocks: [
        {
          t: "ol",
          items: [
            "The number plate is the same as in our message. Commercial taxis carry a yellow plate.",
            "The driver knows your full route, including the stops on the way.",
            "The seat belts work, including those at the back.",
            "The air conditioning works before you reach the highway.",
            "Your bags are all in the boot, and valuables are with you in the cabin.",
            "You have noted or photographed the starting kilometre reading.",
          ],
        },
        { t: "p", text: "Share the car number and your live location with someone at home on night trips. If anything is different from what we confirmed, call us before you start. It is much easier to fix at the pickup point than halfway to Agra." },
      ],
    },
    {
      h2: "Five mistakes that make a sedan trip cost more",
      blocks: [
        {
          t: "ol",
          items: [
            "**Counting only the one-way distance** for a round trip. The fare uses the full loop.",
            "**Hiding extra luggage.** A last-minute change to a bigger car costs time and money.",
            "**Adding stops during the drive.** Tell us all stops while booking and the quote will cover them.",
            "**Comparing only the per km rate.** Allowance, tolls and minimum distance also decide the bill.",
            "**Booking a long local package for one short ride.** Ask for a point-to-point transfer instead.",
          ],
        },
      ],
    },
    {
      h2: "Monthly car rental in Delhi with driver",
      blocks: [
        { t: "p", text: "Some guests need the same car every working day: a consultant on a three-month project, a parent with daily treatment, or a family that has just moved to the city. A monthly sedan can be better value than thirty separate bookings." },
        { t: "p", text: "Think about how the car will be used before you ask for a price. A car that leaves at 9:00 am and returns at 6:00 pm on weekdays costs less than one kept ready day and night. Fixed routes are also easier to price than open-ended running." },
        { t: "p", text: "We quote this on request, because the price depends on your daily hours, monthly kilometres, weekly off and night use. Send those four details and we will reply with a written fare. Start with a one-week plan if you are not sure about your routine." },
      ],
    },
    {
      h2: "Why book your sedan with Go India Cab?",
      blocks: [
        {
          t: "ol",
          items: [
            "**Published rates.** The local and per km fares are on this page before you call.",
            "**Clear quotes.** Fare, allowance, tolls, parking and taxes are listed separately.",
            "**Driver details in advance.** You know who is coming and in which car.",
            "**Honest advice on size.** If a sedan is too small for your group, we will say so.",
            "**Real people on the phone.** Call or message at any hour, including during the trip.",
          ],
        },
        { t: "p", text: "You can read more about our team and office on the [about us](/about-us) page, or compare every car and local package on [cab service in Delhi](/cab-service-in-delhi)." },
      ],
    },
  ],
  faqs: [
    { question: "What is the price of a sedan cab in Delhi for a full day?", answer: "₹2,000 for 8 hours / 80 km or ₹2,400 for 10 hours / 100 km, with driver. Extra kilometres are ₹12 each. Tolls, parking and GST are separate unless your quote includes them." },
    { question: "What is the sedan taxi rate per km?", answer: "₹11 per km for outstation trips. Driver allowance, tolls, parking and state taxes are added separately." },
    { question: "What does sedan mean in a cab booking?", answer: "It means a car with four passenger seats and a separate boot. In Delhi taxis this is usually a Dzire or Etios class car." },
    { question: "Is a Dzire a sedan?", answer: "Yes. The Maruti Suzuki Dzire is a compact sedan, and the Tour S is its taxi version." },
    { question: "How many passengers can sit in a sedan cab?", answer: "Four passengers plus the driver. Three adults are more comfortable on drives longer than three hours." },
    { question: "How many suitcases fit in a sedan taxi?", answer: "About two large suitcases and one small bag in a petrol car. A CNG car takes about one large suitcase and soft bags." },
    { question: "Can I hire a car with driver in Delhi for outstation?", answer: "Yes. The car and driver stay with you for the round trip at ₹11 per km. One-way drops are quoted by route." },
    { question: "How much is a sedan from Delhi to Agra and back?", answer: "The kilometre cost is about ₹5,100 for 460 km. Tolls, parking, driver allowance and local running in Agra are extra." },
    { question: "Do you offer self-drive sedans?", answer: "No. Every car comes with a driver." },
    { question: "Can I book only a driver for my own car?", answer: "No. We provide the car and driver together." },
    { question: "Can I get a sedan cab near me in Noida or Gurgaon?", answer: "Yes. Pickups are available across Delhi, Gurgaon, Noida, Ghaziabad and Faridabad. Send a map pin on WhatsApp for the quickest reply." },
    { question: "Can I choose a Toyota Etios taxi?", answer: "You can request one. It depends on availability, because Toyota no longer makes the Etios." },
    { question: "Is a sedan good for hill stations?", answer: "Yes for Mussoorie, Nainital and Shimla in normal weather. For snow, broken roads or long climbs, choose an SUV or Innova Crysta." },
    { question: "Is a sedan cheaper than an Ertiga?", answer: "Yes. A sedan is ₹500 less on the 8 hour package and ₹3 less per outstation km." },
    { question: "Are tolls and parking included in the fare?", answer: "No. They are listed separately and charged as paid." },
    { question: "How early should I book?", answer: "A few hours ahead on normal days, the evening before for early flights, and three to seven days ahead for holidays and long weekends." },
    { question: "Can I hire a sedan by the month?", answer: "Yes, on request. The fare depends on daily hours, monthly kilometres and night use." },
    { question: "Will I know the driver before pickup?", answer: "Yes. We send the driver's name, phone and car number before the trip starts." },
  ],
  related: ["dzire-cab-service", "ertiga-cab-service", "kia-carens-cab-service", "innova-crysta-cab-service", "luxury-car-rental"],
  conclusion:
    "A sedan cab is the right size for one to four people with normal luggage. Pay ₹2,000 for an 8 hour day in Delhi or ₹11 per km on the highway, count your suitcases first, and get every extra in writing before you confirm.",
}
