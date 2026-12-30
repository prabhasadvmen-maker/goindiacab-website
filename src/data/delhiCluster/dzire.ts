import type { DelhiClusterPage } from "./types"
import { carLocalTable, est, CAR_LOCAL, CAR_OUT, inr, WA } from "./rates"

const R = CAR_OUT.sedan
const D = CAR_LOCAL[0]
const E = CAR_LOCAL[1]

export const dzireCab: DelhiClusterPage = {
  slug: "dzire-cab-service",
  group: "car",
  main: { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  keyword: "Swift Dzire Taxi in Delhi",
  secondary: ["Dzire Cab", "Dzire Taxi", "Swift Dzire Cab", "Swift Dzire Taxi Number", "Swift Dzire Taxi Rate Per Km", "Swift Dzire on Rent in Delhi", "Swift Dzire CNG Taxi"],
  label: "Dzire Cab Service in Delhi",
  metaTitle: "Swift Dzire Taxi in Delhi | Dzire Cab on Rent ₹11/km",
  metaDescription:
    "Book a Swift Dzire taxi in Delhi with driver. Dzire cab fare is ₹2,000 for 8 hours / 80 km and ₹11/km outstation. Airport, Agra and Jaipur trips.",
  h1: "Swift Dzire Taxi in Delhi for City and Outstation Trips",
  intro: [
    "Ask Delhi drivers which car they trust for daily work, and the **Dzire** will come up first. It is light on fuel, easy to repair in any town and roomy enough for a small family.",
    "**Go India Cab** gives you a Swift Dzire taxi with a driver for **₹2,000 for 8 hours / 80 km** in the city, or **₹11 per km** for outstation travel. Call **+91-9792-000-555** to check a car for your date.",
  ],
  image: { src: "/white-dzire-tour-s-sedan-cab-delhi.webp", alt: "White Maruti Suzuki Dzire taxi in Tour S trim, front view", width: 861, height: 528 },
  facts: [
    ["Car", "Maruti Suzuki Dzire"],
    ["Seats", "4 + driver"],
    ["City package", "₹2,000 (8 hrs/80 km)"],
    ["Highway rate", "₹11/km"],
  ],
  sections: [
    {
      h2: "What is the Swift Dzire taxi fare in Delhi?",
      blocks: [
        { t: "p", text: "A Swift Dzire taxi in Delhi costs **₹2,000 for 8 hours / 80 km**, **₹2,400 for 10 hours / 100 km** and **₹11 per km** for outstation trips. The fare includes the driver and fuel for the booked distance. Tolls, parking, state tax, driver allowance and GST are extra unless your quote includes them." },
        carLocalTable(["Dzire / Etios (sedan)"], "Dzire is booked in our sedan category. Night charges and state entry tax are extra when they apply."),
        { t: "note", text: "This page is about hiring a Dzire with a driver. If you searched for the on-road price of a new Dzire taxi, a Maruti Suzuki dealer can give you the current figure." },
      ],
    },
    {
      h2: "Swift Dzire taxi rate per km for popular routes",
      blocks: [
        { t: "p", text: "The per km rate applies to the full round trip. These figures show only the kilometre cost, so you can compare routes before you call." },
        {
          t: "table",
          head: ["From Delhi to", "Round trip distance", "Dzire km cost", "Cost for each of 4 people"],
          rows: [
            ["[Mathura](/delhi-to-mathura-cab-service)", "about 360 km", est(360, R), inr(Math.round((360 * R) / 4))],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "about 440 km", est(440, R), inr(Math.round((440 * R) / 4))],
            ["[Agra](/delhi-to-agra-sedan-taxi)", "about 460 km", est(460, R), inr(Math.round((460 * R) / 4))],
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "about 480 km", est(480, R), inr(Math.round((480 * R) / 4))],
            ["[Chandigarh](/delhi-to-chandigarh-cab)", "about 500 km", est(500, R), inr(Math.round((500 * R) / 4))],
            ["[Jaipur](/delhi-to-jaipur-cab)", "about 560 km", est(560, R), inr(Math.round((560 * R) / 4))],
          ],
          caption: "Trip totals are rounded. Driver allowance, tolls, parking, taxes and local running are extra.",
        },
        { t: "p", text: "A trip that lasts more than one day may carry a minimum daily distance. Ask for that number while booking, mainly if your car will stand at one place for a full day." },
      ],
    },
    {
      h2: "Swift Dzire, Dzire or Tour S: are they the same car?",
      blocks: [
        { t: "p", text: "Mostly, yes. The names confuse many guests, so here is the short version." },
        {
          t: "table",
          head: ["Name", "What it means"],
          rows: [
            ["Swift Dzire", "The older name. People still use it for every Dzire."],
            ["Dzire", "The name Maruti Suzuki has used since the 2017 model."],
            ["Dzire Tour S", "The version sold to taxi operators, with simpler trim."],
            ["Swift", "A hatchback with a smaller boot. It is a different car."],
          ],
        },
        { t: "p", text: "The difference matters for luggage. A Swift hatchback has no separate boot, so if a quote says only \"Swift\", ask which car will come. When you book a Dzire with us, you get a car with a proper closed boot." },
        { t: "p", text: "We cannot promise one model year. The taxi may be an older shape or a newer one. The seats, boot and rate stay in the same class." },
      ],
    },
    {
      h2: "How much space does a Dzire cab have?",
      blocks: [
        { t: "p", text: "The Dzire is a little under four metres long, which keeps it easy to park. Inside, it has two seats in front and a bench for three at the back. That makes four passengers and one driver." },
        {
          t: "table",
          head: ["Dzire type", "Large suitcases", "Extra bags"],
          rows: [
            ["Petrol", "2", "1 or 2 soft bags"],
            ["CNG", "1", "Soft bags around the cylinder"],
            ["With roof carrier, if available", "2 to 3", "Cover them in the rain"],
          ],
        },
        { t: "p", text: "The middle seat at the back is best for a child or a slim adult. Two adults at the back is the comfortable number for a drive of five hours or more. Tall guests should take the front seat, because rear legroom shrinks when the front seat is pushed back." },
      ],
    },
    {
      h2: "Swift Dzire CNG taxi or petrol: does it matter to you?",
      blocks: [
        { t: "p", text: "The fare is the same, so the fuel matters in only three ways: the boot, the climb and the fuel stop." },
        {
          t: "table",
          head: ["Point", "CNG Dzire", "Petrol Dzire"],
          rows: [
            ["Boot space", "Reduced by the gas cylinder", "Full boot"],
            ["City driving", "Smooth and economical", "Smooth"],
            ["Steep hills with 4 people", "Slower to climb", "Better pull"],
            ["Fuel stops", "Can have a queue at the pump", "Quick, pumps everywhere"],
          ],
        },
        { t: "p", text: "For office days, station drops and the Agra or Jaipur roads, either type is fine. Ask for petrol if you carry two big suitcases or plan to go up to the hills. We will tell you if one is free on your date." },
        { t: "p", text: "Everyone must step out of the car while CNG is filled. It is a normal safety rule at every pump, so keep a jacket handy in winter." },
      ],
    },
    {
      h2: "Swift Dzire on rent in Delhi for a full day",
      blocks: [
        { t: "p", text: "A day package works well when you have several stops and do not want to look for a new ride each time. The Dzire waits, and your things stay in the car." },
        {
          t: "table",
          head: ["Your day", "Usual running", "Package that fits"],
          rows: [
            ["Shopping in two or three markets", "30 to 50 km", "8 hours / 80 km"],
            ["Delhi sightseeing", "60 to 80 km", "8 hours / 80 km"],
            ["Meetings in Delhi and Gurgaon", "70 to 90 km", "8 or 10 hours, by finish time"],
            ["Gurgaon, Delhi and Noida in one day", "90 to 110 km", "10 hours / 100 km"],
          ],
          caption: "Running is an estimate and changes with your start point and traffic.",
        },
        { t: "p", text: "Suppose you take the 8 hour package and the meter shows 92 km. You pay ₹2,000 plus 12 extra km at ₹12, which is **₹2,144**. Extra hours are billed at the rate written in your quote." },
      ],
    },
    {
      h2: "Dzire airport taxi for IGI Terminals 1, 2 and 3",
      photo: { src: "/guest-photos/delhi-airport-welcome-guest-with-flowers-and-sign.jpg", width: 960, height: 1280, caption: "A guest welcomed at the airport with a name board", alt: "Go India Cab team member with flowers beside a guest holding a Go India Cab welcome sign in an airport arrivals hall" },
      blocks: [
        { t: "p", text: "For one or two flyers, a Dzire is usually the right size. Three people with cabin bags fit as well. Four people coming home from a long holiday do not, because of the suitcases." },
        { t: "p", text: "Please send four things: the flight number, terminal, passenger name and bag count. We watch the landing time and send the driver's phone number before you arrive. If you want someone to meet you inside with a name board, ask for it in advance." },
        { t: "p", text: "Going the other way, plan your exit with care. The road to Terminal 3 is slow between 8:00 am and 11:00 am and again after 5:00 pm. Leave home at least three and a half hours before an international flight if you live across the river or in Noida." },
        { t: "p", text: "You can also start a longer trip from the terminal. Read [airport taxi in Delhi](/airport-taxi-in-delhi) for transfers, or [Delhi Airport to Jaipur taxi](/delhi-airport-to-jaipur-taxi) if Rajasthan is your first stop." },
      ],
    },
    {
      h2: "Is a Dzire comfortable for long drives?",
      blocks: [
        { t: "p", text: "Yes, for two or three people on a good highway. The car is quiet at normal speed, the air conditioning cools quickly and the ride is steady. The trip to Agra takes about three and a half hours, and Jaipur takes about five." },
        { t: "p", text: "It has limits too. The seat is lower than in an Ertiga or Innova, so people with knee pain may find it hard to get out after many hours. Sharp speed breakers and broken village roads also feel stronger in a small car." },
        {
          t: "ol",
          items: [
            "Stop for ten minutes every two hours.",
            "Keep one soft bag in the boot, not near your feet.",
            "Carry a small cushion for elders or children.",
            "Ask the driver to set the rear cooling before you leave the city.",
          ],
        },
      ],
    },
    {
      h2: "Dzire or Ertiga: is the bigger car worth it?",
      blocks: [
        {
          t: "table",
          head: ["Compare", "Dzire", "Ertiga"],
          rows: [
            ["Passengers", D.seats, E.seats],
            ["8 hours / 80 km", inr(D.p80), inr(E.p80)],
            ["10 hours / 100 km", inr(D.p100), inr(E.p100)],
            ["Outstation rate", `₹${R}/km`, `₹${CAR_OUT.suv}/km`],
            ["Agra return, km cost", est(460, R), est(460, CAR_OUT.suv)],
            ["Parking in old markets", "Easier", "Needs more room"],
          ],
        },
        { t: "p", text: `On an Agra return, the [Ertiga](/delhi/ertiga-cab-service) costs about ${inr(460 * (CAR_OUT.suv - R))} more for the kilometres. Pay it if you are five or six people, or four people with four suitcases. Otherwise the Dzire does the same job for less.` },
        { t: "p", text: "Not fixed on one model? Our [sedan cab service in Delhi](/delhi/sedan-car-rental) page covers the full category, including the Etios. Guests who want more comfort can see the [Innova Crysta](/delhi/innova-crysta-cab-service)." },
      ],
    },
    {
      h2: "Same-day Agra trip in a Dzire: a working plan",
      blocks: [
        { t: "p", text: "This is the trip people ask us about most often. Start early and the day feels easy. Start at nine and you will spend it looking at your watch." },
        {
          t: "table",
          head: ["Time", "Plan"],
          rows: [
            ["5:30 am", "Pickup in Delhi, light traffic to the Yamuna Expressway"],
            ["7:15 am", "Tea and breakfast stop on the expressway"],
            ["9:15 am", "Reach Agra, visit the Taj Mahal"],
            ["12:00 pm", "Lunch"],
            ["1:15 pm", "Agra Fort"],
            ["3:30 pm", "Mehtab Bagh view or petha shopping"],
            ["4:30 pm", "Start back"],
            ["8:30 pm", "Drop in Delhi"],
          ],
        },
        { t: "p", text: "The Taj Mahal is closed on Fridays, so choose another day. Cars stop at the parking area, and you cover the last part on foot or by electric cart. More details are in our [same day Agra return taxi](/delhi-to-agra-same-day-return-taxi) guide." },
      ],
    },
    {
      h2: "Two days in Jaipur with a Dzire: sample bill",
      blocks: [
        { t: "p", text: "A worked example shows how the final amount grows from the per km rate. Take two people going from Delhi to Jaipur on Saturday and coming back on Sunday night." },
        {
          t: "table",
          head: ["Item", "How it is counted", "Amount"],
          rows: [
            ["Delhi to Jaipur and back", "560 km × ₹11", inr(560 * R)],
            ["Amber Fort and city visits", "about 50 km × ₹11", inr(50 * R)],
            ["Kilometre total", "610 km", inr(610 * R)],
            ["Driver allowance", "2 days", "As per quote"],
            ["Tolls, parking, state tax", "Actual slips", "As paid"],
            ["GST", "If not already included", "As per invoice"],
          ],
          caption: "Example only. Your distance changes with the hotel, the sights and the road you take.",
        },
        { t: "p", text: "On day one, leave by 6:00 am, stop for breakfast near Neemrana or Behror and reach Jaipur before noon. Keep the City Palace and Jantar Mantar for the afternoon. On day two, visit Amber Fort as soon as it opens, eat lunch and start back by 2:00 pm." },
        { t: "p", text: "The return on Sunday evening is slow near Manesar and Gurgaon. If you can stay until Monday morning, you will get a calmer drive, though the allowance is then counted for one more day." },
      ],
    },
    {
      h2: "Travelling with children or elders in a Dzire",
      blocks: [
        { t: "p", text: "A small car needs a little planning when the group includes a baby or a grandparent. These points help." },
        { t: "h3", text: "With children" },
        { t: "p", text: "A child seat takes one full place on the back bench, so count it as a passenger. We do not supply child seats as standard. Bring your own and tell us, so the driver keeps the space free. Pack milk, wipes and one change of clothes in a cabin bag, because opening the boot on a highway shoulder is not safe." },
        { t: "h3", text: "With elders" },
        { t: "p", text: "Give the front seat to the person with stiff knees, and slide it back before they sit down. A folding walker fits in the boot of a petrol car. A full-size wheelchair may not fit with suitcases, so send us its folded size first. An Ertiga is the safer choice if you carry both." },
        { t: "h3", text: "With pets" },
        { t: "p", text: "Ask before you book. Some drivers agree and some do not, and a cleaning charge may apply. A pet carrier and an old sheet for the seat make the answer more likely to be yes." },
      ],
    },
    {
      h2: "Can a Dzire go to the hills?",
      blocks: [
        { t: "p", text: "It can. Dzire taxis go to Mussoorie, Nainital, Shimla and Rishikesh all year. The car is narrow, which helps when a bus comes from the other side." },
        { t: "p", text: "Keep the load light. Two or three people with a petrol car is a good match for a long climb. Four adults, four bags and a CNG car is not. The engine works hard, and the drive takes longer." },
        { t: "p", text: "Avoid a Dzire when snow is likely or the last few kilometres are unpaved. It sits close to the ground. For Manali, Spiti or Auli, take a higher car. You can compare the options on our [Delhi to Himachal taxi](/taxi/delhi-to-himachal-taxi-service) page." },
      ],
    },
    {
      h2: "One-way Dzire cab from Delhi",
      blocks: [
        { t: "p", text: "Need only a drop? A one-way Dzire makes sense when you shift city, join a college or catch a train from another station. You pay a fixed fare for the route, and the car leaves after you get down." },
        { t: "p", text: "The one-way fare is not simply half of the round trip. The driver may return without passengers, and part of that cost sits in your price. Busy roads such as Delhi to Agra, Jaipur and Chandigarh usually get better one-way fares, since return guests are easier to find." },
        {
          t: "ol",
          items: [
            "Ask whether tolls and state tax are inside the one-way fare.",
            "Give the full drop address, not just the city name.",
            "Tell us about any stop on the way, even a short one.",
            "Compare with a round trip if you plan to come back the next day.",
          ],
        },
      ],
    },
    {
      h2: "What to ask before you call a Swift Dzire taxi number",
      blocks: [
        { t: "p", text: "Our booking numbers are **+91-9792-000-555** and **+91-8433-381-888**. Whichever company you call, these questions save trouble later." },
        {
          t: "ol",
          items: [
            "Is the car a Dzire for certain, or \"Dzire or similar\"?",
            "Is it petrol or CNG?",
            "Where do the hours and kilometres start from?",
            "How much is the driver allowance for each day?",
            "What are the night charges, and from what time?",
            "Is GST included in the price?",
            "What happens if I cancel or change the time?",
          ],
        },
        { t: "p", text: "Get the answers on WhatsApp. A written message is easy to check on the day of travel, and it protects both you and the driver." },
      ],
    },
    {
      h2: "Dzire for office, hospital and exam days",
      blocks: [
        { t: "p", text: "Not every booking is a holiday. Many Dzire trips in Delhi are for work or family needs, where being on time matters more than anything else." },
        { t: "p", text: "**Office visits:** put all meeting addresses in one message, in order. The driver can then plan the parking and tell you which gap is too short. Nehru Place, Connaught Place and Cyber City all need ten extra minutes for parking and security." },
        { t: "p", text: "**Hospital visits:** take a local package and not a single drop. Test reports and doctor rounds seldom finish on time. The driver may have to wait outside a large hospital, so keep the phone number ready and fix one gate for pickup." },
        { t: "p", text: "**Exams and interviews:** book the car the day before and plan to reach one hour early. Check the exact centre, because Delhi has many schools with nearly the same name." },
      ],
    },
    {
      h2: "Hatchback, Dzire or Kia Carens: a quick guide",
      blocks: [
        { t: "p", text: "Guests often pick a car by name and not by need. Use the group size first, then the bags, then the road." },
        {
          t: "table",
          head: ["Choose this", "When"],
          rows: [
            ["Hatchback such as the Wagon-R", "Two people, small bags, city use only. Local package from ₹1,600"],
            ["Dzire", "Up to four people, two suitcases, city or highway"],
            ["[Kia Carens](/delhi/kia-carens-cab-service)", "Five or six people who want newer features"],
            ["[Innova Crysta](/delhi/innova-crysta-cab-service)", "Elders, long routes, hill roads"],
            ["[Tempo Traveller](/tempo-traveller-on-rent-in-delhi)", "Nine people or more in one vehicle"],
          ],
        },
        { t: "p", text: "Two Dzires can also work for a group of seven or eight. You pay ₹22 per km for both cars together, and you get two boots. The drawback is that the group is split and the cars may lose each other in traffic." },
      ],
    },
    {
      h2: "What if a Dzire is not free on your date?",
      blocks: [
        { t: "p", text: "We tell you before you confirm. You can then take an equal sedan at the same rate, move the pickup time or choose another car. We do not send a different model without asking you." },
        { t: "p", text: "Demand is highest on long weekends, around Diwali and New Year, and in May and June. If you want a Dzire on those dates, book three to seven days ahead. On a normal weekday, a few hours is often enough." },
      ],
    },
    {
      h2: "A quick check of the car at pickup",
      blocks: [
        { t: "p", text: "Two minutes at your gate can save an hour on the road. Do this before the bags go in." },
        {
          t: "ol",
          items: [
            "Match the yellow number plate with the number we sent.",
            "Look at the tyres. The tread should be clear on all four.",
            "Try the rear seat belts and door locks.",
            "Switch on the air conditioning for a minute.",
            "Take a photo of the kilometre reading.",
            "Confirm the route and the first stop with the driver.",
          ],
        },
        { t: "p", text: "If something is not right, call us from the pickup point. Do not wait until you reach the highway." },
      ],
    },
    {
      h2: "Small habits that keep your Dzire fare low",
      blocks: [
        {
          t: "ol",
          items: [
            "**Group your stops by area.** Finish South Delhi before you cross to Noida.",
            "**Start early.** You use fewer hours in traffic and more at your stops.",
            "**Share the bag count.** Changing to a larger car at the last minute costs more.",
            "**Stay near the sights.** A hotel far outside Jaipur or Agra adds local running each day.",
            "**Travel midweek.** Roads are lighter and cars are easier to find.",
            "**Keep all toll slips.** You can match them with the final bill in a minute.",
          ],
        },
      ],
    },
    {
      h2: "Where do our Dzire cabs pick up?",
      blocks: [
        { t: "p", text: "We pick up from homes, hotels, offices, hospitals, stations and all airport terminals in Delhi. The service also covers [Gurgaon](/taxi-service-in-gurgaon), [Noida](/popular-routes/cab-service-in-noida), Ghaziabad and Faridabad." },
        { t: "p", text: "Hotel guests in Paharganj and Karol Bagh should ask the reception where cars can stop. Many lanes there are closed to cars in the evening. In Chandni Chowk, the main road has fixed hours for motor vehicles, so we suggest a pickup near the Red Fort or Kashmere Gate." },
        { t: "p", text: "Travelling from Punjab or Himachal instead? We have a separate page for a [Swift Dzire on rent in Chandigarh](/swift-dzire-on-rent-in-chandigarh)." },
      ],
    },
    {
      h2: "How to book your Dzire cab",
      blocks: [
        {
          t: "ol",
          items: [
            "Use the search box above, call us, or send a message on [WhatsApp](" + WA + ").",
            "Write \"Dzire\" along with your pickup, drop, date and time.",
            "Tell us the number of people and suitcases.",
            "Read the quote and check what is extra.",
            "Confirm, and receive the driver's name, phone and car number before pickup.",
          ],
        },
        { t: "p", text: "Office bookings can ask for a GST invoice. Send the company name and GST number before the trip. For Delhi, Agra and Jaipur in one tour, see the [Golden Triangle sedan taxi](/golden-triangle-sedan-taxi)." },
      ],
    },
    {
      h2: "Why guests choose Go India Cab for a Dzire",
      blocks: [
        {
          t: "ol",
          items: [
            "**The rate is public.** You can read it here before you speak to anyone.",
            "**The model is confirmed.** We say clearly if a Dzire is free or not.",
            "**Extras are listed.** Tolls, tax and allowance have their own lines in the quote.",
            "**Phone support stays on.** You can reach us before, during and after the trip.",
          ],
        },
        { t: "p", text: "Our office is in Todapur, New Delhi. You can meet the people behind the company on the [about us](/about-us) page." },
      ],
    },
  ],
  faqs: [
    { question: "What is the Swift Dzire taxi rate per km in Delhi?", answer: "₹11 per km for outstation trips. In the city, extra distance beyond the package is ₹12 per km." },
    { question: "What is the Dzire cab fare for one day?", answer: "₹2,000 for 8 hours / 80 km or ₹2,400 for 10 hours / 100 km. Tolls, parking and GST are extra unless your quote includes them." },
    { question: "What is your Swift Dzire taxi number for booking?", answer: "Call +91-9792-000-555 or +91-8433-381-888. You can also send your trip details on WhatsApp at +91-9792-000-555." },
    { question: "Is Swift Dzire the same as Dzire?", answer: "Yes. Swift Dzire is the older name. Maruti Suzuki has sold the car simply as the Dzire since 2017." },
    { question: "What is a Dzire Tour S?", answer: "It is the version of the Dzire made for taxi operators. It has simpler trim, with the same basic size and seating." },
    { question: "How many people can travel in a Dzire taxi?", answer: "Four passengers and the driver. Three passengers is a better number for long drives." },
    { question: "How many bags fit in a Dzire?", answer: "Two large suitcases and one or two soft bags in a petrol car. A CNG car takes about one large suitcase and soft bags." },
    { question: "Can I ask for a petrol Dzire?", answer: "Yes, ask while booking. It depends on which cars are free on your date." },
    { question: "How much does a Dzire cost for Delhi to Agra and back?", answer: "About ₹5,100 for 460 km. Tolls, parking, driver allowance, taxes and local running are extra." },
    { question: "How much does a Dzire cost for Delhi to Jaipur and back?", answer: "About ₹6,200 for 560 km, plus tolls, parking, driver allowance, taxes and local running." },
    { question: "Will I surely get a Dzire if I book one?", answer: "We confirm the model before you pay. If a Dzire is not free, we offer an equal sedan and you decide." },
    { question: "Is a Dzire good for Shimla or Nainital?", answer: "Yes, for two or three people with light bags in normal weather. Take a higher car for snow or broken roads." },
    { question: "Do you rent a Dzire without a driver?", answer: "No. All our cars come with a driver." },
    { question: "Is a Dzire suitable for an airport pickup?", answer: "Yes, for one or two flyers with normal suitcases, or three people with cabin bags." },
    { question: "Can I book a one-way Dzire from Delhi?", answer: "Yes. You get a fixed fare for the route, and the car leaves after the drop." },
    { question: "Is the driver's food and stay included?", answer: "It is covered by the daily driver allowance on outstation trips, which is shown separately in your quote." },
    { question: "How early should I book a Dzire?", answer: "A few hours ahead on a normal weekday, and three to seven days ahead for long weekends and festivals." },
  ],
  related: ["sedan-car-rental", "ertiga-cab-service", "kia-carens-cab-service", "innova-crysta-cab-service"],
  conclusion:
    "A Swift Dzire taxi suits up to four people who want a low fare and a car that is easy to live with. Pay ₹2,000 for a city day or ₹11 per km on the highway, ask whether the car is petrol or CNG, and keep the quote on your phone.",
}
