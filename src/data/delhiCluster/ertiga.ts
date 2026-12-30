import type { DelhiClusterPage } from "./types"
import { carLocalTable, est, CAR_LOCAL, CAR_OUT, inr, WA } from "./rates"

const R = CAR_OUT.suv
const S = CAR_LOCAL[0]
const E = CAR_LOCAL[1]
const C = CAR_LOCAL[3]

export const ertigaCab: DelhiClusterPage = {
  slug: "ertiga-cab-service",
  group: "car",
  main: { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  keyword: "Ertiga Cab in Delhi",
  secondary: ["Ertiga Cab Booking", "Ertiga on Rent in Delhi", "Ertiga Taxi Rate Per Km", "Ertiga Per Km Rate for Outstation", "Ertiga for Hire in Delhi", "Ertiga CNG on Rent in Delhi", "7 Seater Car on Rent in Delhi"],
  label: "Ertiga Cab Service in Delhi",
  metaTitle: "Ertiga Cab in Delhi | Ertiga on Rent with Driver ₹14/km",
  metaDescription:
    "Book an Ertiga cab in Delhi with driver for up to 6 people. Ertiga on rent at ₹2,500 for 8 hours / 80 km, outstation rate ₹14/km. See routes and fares.",
  h1: "Ertiga Cab in Delhi with Driver for Up to 6 People",
  intro: [
    "Five or six people travelling together should not have to split into two cars. An **Ertiga cab** has three rows of seats, a separate driver and a fare that stays well below an Innova Crysta.",
    "**Go India Cab** gives you an Ertiga on rent in Delhi at **₹2,500 for 8 hours / 80 km**. The outstation rate is **₹14 per km**. Tell us your passengers and bags, and we will check if this is the right car before you pay.",
  ],
  image: { src: "/white-maruti-ertiga-taxi-delhi.webp", alt: "White Maruti Suzuki Ertiga, a three-row car used as a taxi for families in Delhi", width: 800, height: 560 },
  facts: [
    ["Car", "Maruti Suzuki Ertiga"],
    ["Passengers", "Up to 6"],
    ["City package", "₹2,500 (8 hrs/80 km)"],
    ["Outstation", "₹14/km"],
  ],
  sections: [
    {
      h2: "What is the Ertiga cab price in Delhi?",
      blocks: [
        { t: "p", text: "An Ertiga cab in Delhi costs **₹2,500 for 8 hours / 80 km** and **₹3,000 for 10 hours / 100 km**, with driver and fuel. Extra local distance is ₹15 per km. For outstation trips the Ertiga taxi rate is **₹14 per km**, and tolls, parking, driver allowance, state tax and GST are added separately." },
        carLocalTable(["Maruti Ertiga"], "Local Ertiga package for Delhi NCR. Night charges and state entry tax are extra when they apply."),
        { t: "p", text: "The price is for the whole car. Six people pay the same as two, so the cost per person falls as your group grows." },
      ],
    },
    {
      h2: "Ertiga per km rate for outstation trips",
      blocks: [
        { t: "p", text: "Multiply ₹14 by the total distance of the round trip. The table does this for the routes families ask about most, and divides the result by five travellers." },
        {
          t: "table",
          head: ["From Delhi to", "Round trip", "Ertiga km cost", "Per person (5 people)"],
          rows: [
            ["[Mathura](/delhi-to-mathura-cab-service)", "about 360 km", est(360, R), inr(Math.round((360 * R) / 5))],
            ["[Vrindavan](/delhi-to-vrindavan-cab-service)", "about 380 km", est(380, R), inr(Math.round((380 * R) / 5))],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "about 440 km", est(440, R), inr(Math.round((440 * R) / 5))],
            ["[Agra](/delhi-to-agra-ertiga-taxi)", "about 460 km", est(460, R), inr(Math.round((460 * R) / 5))],
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "about 480 km", est(480, R), inr(Math.round((480 * R) / 5))],
            ["[Dehradun](/delhi-to-dehradun-cab-service)", "about 520 km", est(520, R), inr(Math.round((520 * R) / 5))],
            ["[Jaipur](/delhi-to-jaipur-cab)", "about 560 km", est(560, R), inr(Math.round((560 * R) / 5))],
            ["[Shimla](/delhi-to-shimla-cab)", "about 700 km", est(700, R), inr(Math.round((700 * R) / 5))],
          ],
          caption: "Trip totals are rounded. Local running, driver allowance, tolls, parking and taxes are extra.",
        },
        { t: "p", text: "On trips of two days or more, a minimum daily distance may apply. It matters when you drive a short way and then stay put, so ask for the figure along with your quote." },
      ],
    },
    {
      h2: "Is the Ertiga a 6 seater or a 7 seater taxi?",
      blocks: [
        { t: "p", text: "Both answers are right, and that is why people get confused. The Ertiga has **seven seats in total**. One is for the driver, so a taxi can carry **six passengers**." },
        { t: "p", text: "If you search for a 7 seater car on rent in Delhi and seven people are travelling, an Ertiga will not be enough. You need either a second car or a van. For seven to nine guests, a [9 seater Tempo Traveller](/9-seater-tempo-traveller-in-delhi) keeps everyone together. Our [7 seater cab](/delhi/7-seater-innova-crysta-rental) page compares the choices." },
        { t: "note", text: "Please count children too. A child needs a seat on a long drive, even when the child is small enough to sit on a lap." },
      ],
    },
    {
      h2: "How do you seat six people and their bags?",
      photo: { src: "/guest-photos/family-with-bouquet-and-suitcases-beside-white-suv.jpg", width: 1400, height: 854, caption: "Guests with their suitcases before a trip", alt: "Family group with a flower bouquet and suitcases standing beside a white car" },
      blocks: [
        { t: "p", text: "Seats and luggage share the same space in this car. When the last row is open, there is only a narrow gap behind it. When it is folded, you get a wide, flat boot." },
        { t: "p", text: "So the real question is not how many people can sit. It is how many people and bags can travel together. Lay your bags out the night before and compare them with the table below." },
        { t: "p", text: "Soft bags are easier than hard suitcases, because they fit into odd corners. If your group is large, ask everyone to bring one duffel each and leave the big trolley at home." },
        {
          t: "table",
          head: ["Passengers", "Last row", "Bags that fit"],
          rows: [
            ["6", "Fully open", "Small backpacks and soft bags only"],
            ["5", "One side folded", "2 medium suitcases and soft bags"],
            ["4", "Fully folded", "3 to 4 medium suitcases"],
            ["2 or 3", "Fully folded", "Large suitcases, a pram or a wheelchair"],
          ],
          caption: "Approximate. CNG cars have less room, and bag sizes differ.",
        },
      ],
    },
    {
      h2: "Who should sit where in an Ertiga?",
      blocks: [
        { t: "p", text: "A good seating plan prevents half of the complaints on a long drive." },
        {
          t: "ol",
          items: [
            "**Front seat:** the tallest person, or anyone with knee pain.",
            "**Middle row, window seats:** grandparents and people who feel sick on bends.",
            "**Middle row, centre:** a slim adult or an older child.",
            "**Last row:** children and teenagers. Adults can manage for an hour or two.",
          ],
        },
        { t: "p", text: "Change places at each tea stop. Nobody minds the last row for ninety minutes, but five hours there feels long. On hill sections, bring small children forward to the middle row." },
      ],
    },
    {
      h2: "Ertiga or two sedans: which costs less?",
      blocks: [
        { t: "p", text: "A group of five or six has two choices: one Ertiga or two sedans. Here is the difference on an Agra return of about 460 km." },
        {
          t: "table",
          head: ["Compare", "One Ertiga", "Two sedans"],
          rows: [
            ["Seats", "6", "8"],
            ["Rate", `₹${R}/km`, `₹${CAR_OUT.sedan * 2}/km for both`],
            ["Km cost", inr(460 * R), inr(460 * CAR_OUT.sedan * 2)],
            ["Drivers and tolls", "One of each", "Two of each"],
            ["Boot space", "Small with six people", "Two full boots"],
          ],
        },
        { t: "p", text: `The Ertiga saves about ${inr(460 * (CAR_OUT.sedan * 2 - R))} on kilometres alone, before you count the second driver and second toll. Two [sedan cabs](/delhi/sedan-car-rental) win only when six people carry six large suitcases.` },
      ],
    },
    {
      h2: "Ertiga, Kia Carens or Innova Crysta?",
      blocks: [
        {
          t: "table",
          head: ["Compare", "Ertiga", "Kia Carens", "Innova Crysta"],
          rows: [
            ["Passengers", "Up to 6", "Up to 6", "6 to 7"],
            ["8 hours / 80 km", inr(E.p80), "On quote", inr(C.p80)],
            ["Outstation", `₹${R}/km`, `₹${R}/km`, `₹${CAR_OUT.crysta}/km`],
            ["Shimla return, km cost", est(700, R), est(700, R), est(700, CAR_OUT.crysta)],
            ["Choose it for", "Low family fare", "A newer cabin", "Elders and long hill routes"],
          ],
        },
        { t: "p", text: `The gap between an Ertiga and an [Innova Crysta](/delhi/innova-crysta-cab-service) is ₹${CAR_OUT.crysta - R} per km. On a 460 km trip that is ${inr(460 * (CAR_OUT.crysta - R))}, which is a small sum for five people to share. For a taller car, see [SUV and XUV rental](/delhi/xuv-car-rental). On a city day the gap is ${inr(C.p80 - E.p80)}.` },
        { t: "p", text: "Choose the Crysta if most of your group is above sixty or you will drive for more than seven hours a day. Choose the Ertiga for shorter trips, younger groups and tight budgets. The [Kia Carens](/delhi/kia-carens-cab-service) sits between them on comfort and has the same outstation rate as the Ertiga." },
      ],
    },
    {
      h2: "Ertiga on rent in Delhi for a full day",
      blocks: [
        { t: "p", text: "Relatives in town, a family lunch, a hospital visit or a day of house hunting: one car that takes everyone is easier than three separate rides. The driver waits at each stop." },
        {
          t: "table",
          head: ["Plan", "Usual distance", "Package"],
          rows: [
            ["Delhi monuments with family", "60 to 80 km", "8 hours / 80 km"],
            ["Akshardham and Noida shopping", "50 to 70 km", "8 hours / 80 km"],
            ["Visits to family in three areas", "70 to 90 km", "8 or 10 hours"],
            ["Gurgaon, Delhi and Ghaziabad", "90 to 120 km", "10 hours / 100 km"],
          ],
          caption: "Distances depend on your start point.",
        },
        { t: "p", text: `If you cross the limit, only the extra part is charged. For example, 95 km on the 8 hour package means ${inr(E.p80)} plus 15 km at ₹${E.extra}, or **${inr(E.p80 + 15 * E.extra)}**. Extra hours are charged at the rate in your quote.` },
      ],
    },
    {
      h2: "Ertiga taxi for Delhi airport pickup",
      blocks: [
        { t: "p", text: "A family of four with check-in bags is the group that suits this car best. With the last row folded, the luggage goes in the boot and nobody holds a bag on their knees." },
        { t: "p", text: "Send the flight number, terminal and exact bag count. If five or six people are landing with full-size suitcases, tell us clearly. We will suggest a Crysta or a second car, since an Ertiga cannot take both." },
        { t: "p", text: "Families coming from abroad often go straight to another city. That is possible, though after a night flight we suggest a drive of four hours or less. See [airport taxi in Delhi](/airport-taxi-in-delhi) for transfers and [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi) for a direct start." },
      ],
    },
    {
      h2: "Ertiga for Vrindavan and Mathura in one day",
      blocks: [
        { t: "p", text: "This is a favourite family trip. Both towns together make a day of about 400 km with local running, or roughly ₹5,600 for the kilometres." },
        {
          t: "table",
          head: ["Time", "Plan"],
          rows: [
            ["5:30 am", "Leave Delhi by the Yamuna Expressway"],
            ["8:45 am", "Reach Vrindavan and visit Banke Bihari Temple"],
            ["11:00 am", "ISKCON Temple, then lunch"],
            ["2:00 pm", "Rest, as many temples close in the afternoon"],
            ["4:00 pm", "Shri Krishna Janmabhoomi in Mathura"],
            ["5:30 pm", "Yamuna aarti at Vishram Ghat, by season"],
            ["10:00 pm", "Back in Delhi"],
          ],
          caption: "Temple hours change in summer, winter and on festivals. Check them a day before.",
        },
        { t: "p", text: "Large vehicles face limits near the old temples. The driver will stop at a parking area, and you take an e-rickshaw for the last part. Avoid weekends near Holi and Janmashtami if you travel with elders." },
      ],
    },
    {
      h2: "Can an Ertiga go to Shimla, Nainital or Mussoorie?",
      blocks: [
        { t: "p", text: "Yes. These roads are tarred and busy with Ertiga taxis. The car climbs well with four or five people and light bags. With six people and a full roof, it slows down and the driver has to stay in low gear." },
        {
          t: "table",
          head: ["Hill town", "One way from Delhi", "Ertiga advice"],
          rows: [
            ["[Mussoorie](/delhi-to-mussoorie-cab-service)", "about 290 km", "Good for five people, two days"],
            ["[Nainital](/delhi-to-nainital-cab-service)", "about 290 km", "Good; parking in town is limited"],
            ["[Shimla](/delhi-to-shimla-cab)", "about 350 km", "Good; plan a halt after Chandigarh"],
            ["[Manali](/delhi-to-manali-cab)", "about 540 km", "Possible; a Crysta is more restful"],
          ],
        },
        { t: "p", text: "The air conditioning may be turned down on steep climbs to help the engine. That is normal. Open the windows a little, enjoy the cooler air and stop every two hours for anyone who feels sick." },
        { t: "p", text: "For snow or unpaved roads, an Ertiga is the wrong car. Read our [Delhi to Himachal taxi](/taxi/delhi-to-himachal-taxi-service) guide before you plan Spiti, Rohtang or a remote homestay." },
      ],
    },
    {
      h2: "Ertiga CNG on rent: what changes for you?",
      blocks: [
        { t: "p", text: "Many Ertiga taxis in Delhi run on CNG. The fare does not change with the fuel. The luggage space does, because the cylinder takes part of the area behind the last row." },
        {
          t: "ol",
          items: [
            "Six people with backpacks: CNG is fine.",
            "Four people with four suitcases: ask for petrol.",
            "Hill trip with five or more people: ask for petrol.",
            "Agra, Jaipur or Mathura: either fuel is fine.",
          ],
        },
        { t: "p", text: "CNG pumps can have a queue in the evening. The driver should fill up before pickup, so say in advance if you are leaving for a long route. Passengers step out during filling." },
      ],
    },
    {
      h2: "A sample Ertiga bill for a two-day Haridwar and Rishikesh trip",
      blocks: [
        { t: "p", text: "Numbers make a quote easier to read. This example is for five people who leave on Saturday morning and return on Sunday night." },
        {
          t: "table",
          head: ["Item", "How it is counted", "Amount"],
          rows: [
            ["Delhi to Rishikesh and back", "480 km × ₹14", inr(480 * R)],
            ["Ghats, temples and hotel", "about 40 km × ₹14", inr(40 * R)],
            ["Kilometre total", "520 km", inr(520 * R)],
            ["Share for each of 5 people", "Km cost only", inr(Math.round((520 * R) / 5))],
            ["Driver allowance", "2 days", "As per quote"],
            ["Tolls, parking, state tax", "Actual slips", "As paid"],
          ],
          caption: "Example only. GST is added if your quote does not include it.",
        },
        { t: "p", text: "See the evening aarti at Har Ki Pauri on Saturday and sleep in Rishikesh, not Haridwar. You then have a quiet morning by the river and can start back before the Sunday evening rush near Meerut and Ghaziabad." },
      ],
    },
    {
      h2: "Three days in Jaipur with the family",
      blocks: [
        { t: "p", text: "Jaipur is a comfortable first road trip with children. The highway is wide, food stops are frequent and most sights are close to each other." },
        {
          t: "ol",
          items: [
            "**Day 1:** leave Delhi by 6:30 am, have breakfast near Behror and reach by noon. Rest, then see Hawa Mahal and the bazaars in the evening.",
            "**Day 2:** Amber Fort at opening time, Jal Mahal for photos, City Palace and Jantar Mantar after lunch.",
            "**Day 3:** Albert Hall or a block-printing visit in Sanganer, then start back by 1:00 pm.",
          ],
        },
        { t: "p", text: `The highway distance is about 560 km both ways. Add about 80 km for three days of local running and the kilometre cost comes to ${inr(640 * R)}, or ${inr(Math.round((640 * R) / 5))} each for five people. Tolls, parking and three days of driver allowance come on top.` },
        { t: "p", text: "Choose a hotel with its own parking. Many old havelis stand in lanes where an Ertiga cannot enter, and walking with bags at night is no fun for children." },
      ],
    },
    {
      h2: "Is an Ertiga better than the train for a family?",
      blocks: [
        { t: "p", text: "It depends on your group and your plan. For one or two people on a direct route, a train is hard to beat on price. For five people with a child, bags and three sightseeing stops, a car often makes more sense." },
        {
          t: "table",
          head: ["Question", "Ertiga cab", "Train"],
          rows: [
            ["Price", "One fare for the car", "A ticket for each person"],
            ["Start time", "You decide", "Fixed"],
            ["Door to door", "Yes", "Needs local rides at both ends"],
            ["Stops on the way", "Food, temples, rest rooms", "None"],
            ["Traffic", "Can delay you", "Not a factor"],
          ],
        },
        { t: "p", text: "You can mix both. Take a morning train one way, and book an Ertiga for the return so you can stop where you like. Ask us for a pickup from the station in the other city." },
      ],
    },
    {
      h2: "How to keep a long drive easy for six people",
      blocks: [
        { t: "p", text: "A full car needs more planning than a half-empty one. These habits help on any route above four hours." },
        {
          t: "ol",
          items: [
            "Plan a proper stop every two hours, not just a fuel halt.",
            "Keep one small bag with water, snacks, wipes and medicines near the middle row.",
            "Carry two phone chargers with long cables, since the last row is far from the front socket.",
            "Give motion sickness medicine before the hills start, as advised by your doctor.",
            "Pack the first night's clothes at the top, so you do not open every bag at the hotel.",
            "Agree on the music and the temperature early. It sounds small, but it saves arguments.",
          ],
        },
        { t: "p", text: "Tell the driver if you want a slower speed. A calm drive takes twenty minutes more and leaves everyone fresh for the evening." },
      ],
    },
    {
      h2: "Ertiga for office teams and small events",
      blocks: [
        { t: "p", text: "Five colleagues going to a site visit in Manesar or a trade fair at Pragati Maidan can share one Ertiga and talk on the way. One bill is also simpler for the accounts team than several ride receipts." },
        { t: "p", text: "Give us the company name and GST number before the trip for a tax invoice. If the same team travels every week, ask for a fixed plan with regular timings. For ten or more people, a [Tempo Traveller for corporate trips](/delhi/tempo-traveller-for-corporate-trips) keeps the group in one vehicle." },
      ],
    },
    {
      h2: "One-way Ertiga cab from Delhi",
      blocks: [
        { t: "p", text: "A one-way booking suits a family moving house, students returning to a hostel, or guests who fly home from another city. The fare is fixed for the route and the car leaves after the drop." },
        { t: "p", text: "Expect it to be more than half of a round trip, because the car may come back empty. Ask three things: are tolls included, is there a charge for a second drop point, and how long can you stop on the way for a meal?" },
        { t: "p", text: "If you return within two days, compare both prices. A round trip with one night can work out cheaper than two one-way bookings." },
      ],
    },
    {
      h2: "How does Ertiga cab booking work?",
      blocks: [
        {
          t: "ol",
          items: [
            "Search your route in the box above, call **+91-9792-000-555**, or message us on [WhatsApp](" + WA + ").",
            "Share the date, pickup point, number of people and number of bags.",
            "Say if you need petrol, a roof carrier or space for a child seat.",
            "Check the written quote: fare, allowance, tolls, parking, tax.",
            "Confirm, and we send the driver's name, phone and car number before pickup.",
          ],
        },
        { t: "p", text: "Book two to three days ahead for a normal weekend. For school holidays, Diwali, New Year and long weekends, a week ahead is safer. Six-passenger cars finish earlier than sedans, as every family wants one on the same dates." },
      ],
    },
    {
      h2: "Checks to make before the family gets in",
      blocks: [
        {
          t: "ol",
          items: [
            "The car is an Ertiga and the plate matches our message.",
            "The last row locks firmly and its seat belts can be reached.",
            "Cool air reaches the rear seats.",
            "The spare wheel is in place, mainly for hill trips.",
            "Bags do not block the driver's rear view.",
            "The starting kilometre reading is noted or photographed.",
          ],
        },
        { t: "p", text: "If bags go on the roof, see that they are tied and covered. Keep medicines, papers and phones inside the cabin." },
      ],
    },
    {
      h2: "Common mistakes when hiring an Ertiga",
      blocks: [
        {
          t: "ol",
          items: [
            "**Booking for seven passengers.** The seventh seat belongs to the driver.",
            "**Forgetting the luggage.** Six people with six trolleys will not fit.",
            "**Accepting \"Ertiga or similar\" without asking.** Find out which other car may come.",
            "**Planning three cities in two days.** The children will remember only the back seat.",
            "**Paying in full before the car number arrives.** Ask for the details in writing first.",
          ],
        },
      ],
    },
    {
      h2: "Where do our Ertiga cabs pick up?",
      blocks: [
        { t: "p", text: "We cover homes, hotels, stations and airport terminals in Delhi, along with [Gurgaon](/taxi-service-in-gurgaon), [Noida](/popular-routes/cab-service-in-noida), Ghaziabad and Faridabad. If your family is spread over two areas, we can collect everyone on the way. Mention each address while booking so the time and distance are in the quote." },
        { t: "p", text: "At New Delhi and Hazrat Nizamuddin stations, share the train and coach number. Large families should wait at one exit with all the bags and then call the driver. It is much faster than sending one person to look for the car." },
        { t: "p", text: "Starting from Punjab or planning a hill trip from there? See [Ertiga on rent in Chandigarh](/ertiga-on-rent-in-chandigarh). For a Delhi, Agra and Jaipur tour, read about the [Golden Triangle Ertiga taxi](/golden-triangle-ertiga-taxi)." },
      ],
    },
    {
      h2: "Why families book an Ertiga with Go India Cab",
      blocks: [
        {
          t: "ol",
          items: [
            "**We check the fit first.** People, bags and route are discussed before we confirm.",
            "**Rates are published.** The city and outstation fares are on this page.",
            "**Extras are written down.** You see tolls, tax and allowance as separate lines.",
            "**You know the driver.** Name, phone and car number arrive before the trip.",
          ],
        },
        { t: "p", text: "Read more about our team on the [about us](/about-us) page, or compare all cars on [cab service in Delhi](/cab-service-in-delhi)." },
      ],
    },
  ],
  faqs: [
    { question: "What is the Ertiga taxi rate per km in Delhi?", answer: "₹14 per km for outstation trips. Inside Delhi NCR, distance beyond the package is ₹15 per km." },
    { question: "How much is an Ertiga on rent for one day in Delhi?", answer: "₹2,500 for 8 hours / 80 km or ₹3,000 for 10 hours / 100 km, with driver. Tolls, parking and GST are extra unless your quote includes them." },
    { question: "How many people can sit in an Ertiga cab?", answer: "Six passengers plus the driver. Four or five is more comfortable when you have suitcases." },
    { question: "Is the Ertiga a 7 seater?", answer: "Yes, it has seven seats including the driver's seat. As a taxi it carries six passengers." },
    { question: "How many bags fit in an Ertiga?", answer: "Three to four medium suitcases with the last row folded. With all six seats in use, only small soft bags fit." },
    { question: "What is the Ertiga fare from Delhi to Agra and back?", answer: "About ₹6,400 for 460 km at ₹14 per km. Tolls, parking, driver allowance and taxes are extra." },
    { question: "What is the Ertiga fare from Delhi to Shimla and back?", answer: "About ₹9,800 for 700 km, plus local running, tolls, parking, driver allowance and taxes." },
    { question: "Is an Ertiga cheaper than an Innova Crysta?", answer: "Yes. It costs ₹2 less per outstation km and ₹1,000 less on the 8 hour city package." },
    { question: "Is one Ertiga cheaper than two sedans?", answer: "Yes. One Ertiga is ₹14 per km, while two sedans cost ₹22 per km together, with two drivers and two tolls." },
    { question: "Can I hire a CNG Ertiga?", answer: "Yes, many Ertiga taxis run on CNG. Ask for petrol if you have four suitcases or a hill trip with five or more people." },
    { question: "Is an Ertiga good for hill stations?", answer: "Yes for Mussoorie, Nainital and Shimla with light bags. For Manali or longer routes, an Innova Crysta is more restful." },
    { question: "Can I book an Ertiga one way from Delhi?", answer: "Yes. The fare is fixed for the route, and the car leaves after the drop." },
    { question: "Can we visit Mathura and Vrindavan in one day by Ertiga?", answer: "Yes. The day is about 400 km, or roughly ₹5,600 for the kilometres, before tolls and allowance." },
    { question: "Do you give an Ertiga without a driver?", answer: "No. Every Ertiga comes with a driver." },
    { question: "Is a roof carrier available?", answer: "On some cars. Ask while booking so we can check for your date." },
    { question: "How early should I book an Ertiga?", answer: "Two to three days ahead for a normal weekend, and about a week ahead for holidays and festivals." },
    { question: "Can I get an Ertiga taxi near me in Noida or Gurgaon?", answer: "Yes. We pick up across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad." },
  ],
  related: ["kia-carens-cab-service", "innova-crysta-cab-service", "sedan-car-rental", "dzire-cab-service", "tempo-traveller-for-family-trips"],
  conclusion:
    "An Ertiga cab is the simple answer for a family of four to six. Pay ₹2,500 for a city day or ₹14 per km outstation, fold the last row when you carry suitcases, and move up to a Crysta only for long hill drives or older guests.",
}
