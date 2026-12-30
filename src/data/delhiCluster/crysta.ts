import type { DelhiClusterPage } from "./types"
import { carLocalTable, est, CAR_LOCAL, CAR_OUT, inr, WA } from "./rates"

const R = CAR_OUT.crysta
const S = CAR_OUT.suv
const [, , INNOVA, C, HY] = CAR_LOCAL
const each = (km: number, n: number) => inr(Math.round((km * R) / n / 10) * 10)

export const crystaCab: DelhiClusterPage = {
  slug: "innova-crysta-cab-service",
  group: "car",
  main: { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  keyword: "Innova Crysta Taxi in Delhi",
  secondary: ["Innova Crysta on Rent in Delhi", "Innova Crysta Per Km Rate", "Innova Crysta Taxi Rate in Delhi", "Innova Taxi Delhi", "Innova Rental Per Km", "Book Innova Crysta for Outstation", "Innova Taxi Delhi Airport", "Innova Crysta Cab Booking"],
  label: "Innova Crysta Cab Service in Delhi",
  metaTitle: "Innova Crysta Taxi Rate in Delhi | ₹16 Per Km with Driver",
  metaDescription:
    "Innova Crysta on rent in Delhi with driver: ₹16 per km outstation and ₹3,500 for 8 hours / 80 km. See route fares, seats, luggage space and extra charges.",
  h1: "Innova Crysta Taxi in Delhi at ₹16 Per Km with Driver",
  intro: [
    "Some journeys are too long for a small car. The **Toyota Innova Crysta** has big seats, a strong diesel engine and a steady ride, so people step out after eight hours without a stiff back.",
    "**Go India Cab** gives you an Innova Crysta on rent in Delhi at **₹3,500 for 8 hours / 80 km**, or **₹16 per km** for outstation trips. A driver is always included.",
  ],
  image: {
    src: "/toyota-innova-crysta-taxi-with-driver-and-guests.jpg",
    alt: "Two guests with their driver in white uniform beside a Toyota Innova Crysta taxi",
    caption: "Our guests with their driver and an Innova Crysta",
    width: 1200,
    height: 1200,
  },
  facts: [
    ["Outstation", `₹${R}/km`],
    ["8 hours / 80 km", inr(C.p80)],
    ["10 hours / 100 km", inr(C.p100)],
    ["Passengers", "6 with a driver"],
  ],
  sections: [
    {
      h2: "What is the Innova Crysta taxi rate in Delhi?",
      blocks: [
        { t: "p", text: `The Innova Crysta per km rate is **₹${R} for outstation trips**. For use inside Delhi NCR, you pay by package: **${inr(C.p80)} for 8 hours / 80 km** or **${inr(C.p100)} for 10 hours / 100 km**.` },
        {
          t: "table",
          head: ["Booking", "Innova Crysta fare", "Suits"],
          rows: [
            ["8 hours / 80 km", inr(C.p80), "Meetings, shopping, a short city tour"],
            ["10 hours / 100 km", inr(C.p100), "Full-day sightseeing, Noida and Gurgaon in one day"],
            ["Extra km in the city", `₹${C.extra} per km`, "Running above the package"],
            ["Outstation round trip", `₹${R} per km`, "Agra, Jaipur, Shimla, Manali and more"],
            ["Airport or one-way drop", "Fare on request", "A single journey"],
          ],
          caption: "Tolls, parking, state tax, night charges, driver allowance and GST are extra unless your quote includes them.",
        },
      ],
    },
    {
      h2: "Innova Crysta fare from Delhi to popular places",
      blocks: [
        { t: "p", text: "The table shows the kilometre cost for the full round trip. The last column splits it among six people, which is how most groups think about it." },
        {
          t: "table",
          head: ["Delhi to", "Round trip", `At ₹${R} per km`, "Each of 6 people"],
          rows: [
            ["[Agra](/delhi-to-agra-innova-crysta-taxi)", "about 460 km", est(460, R), each(460, 6)],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "about 440 km", est(440, R), each(440, 6)],
            ["[Jaipur](/delhi-to-jaipur-cab)", "about 560 km", est(560, R), each(560, 6)],
            ["[Nainital](/delhi-to-nainital-cab-service)", "about 580 km", est(580, R), each(580, 6)],
            ["[Shimla](/delhi-to-shimla-cab)", "about 700 km", est(700, R), each(700, 6)],
            ["[Amritsar](/delhi-to-amritsar-cab-service)", "about 900 km", est(900, R), each(900, 6)],
            ["[McLeod Ganj](/delhi-to-mcleodganj-cab)", "about 960 km", est(960, R), each(960, 6)],
            ["[Manali](/delhi-to-manali-cab)", "about 1,080 km", est(1080, R), each(1080, 6)],
          ],
          caption: "Trip totals are rounded to the nearest ₹100. Local sightseeing and road costs are extra.",
        },
        { t: "p", text: "Staying several days in one place? A minimum distance per day may be used for the bill. Ask us to write it in the quote, so you can compare it with your real plan." },
      ],
    },
    {
      h2: "Innova or Innova Crysta: do you know which one you are booking?",
      photo: { src: "/white-toyota-innova-taxi-delhi.webp", width: 720, height: 480, caption: "The older Toyota Innova, not a Crysta", alt: "White older model Toyota Innova taxi with a yellow number plate parked by the road" },
      blocks: [
        { t: "p", text: "Many people say \"Innova\" for both cars. They are two different models, and the fare is different too." },
        { t: "p", text: "The car in this photo is the **older Innova**. It has a smaller front grille and softer, rounder lines. It was sold in India until 2016, when the **Innova Crysta** replaced it with a wider front, a more powerful engine and a better cabin." },
        { t: "p", text: "The older car is still a dependable choice for city work. Just make sure that you are not paying the Crysta price for it." },
        {
          t: "table",
          head: ["City package", "Toyota Innova", "Innova Crysta", "Innova Hycross"],
          rows: [
            ["8 hours / 80 km", inr(INNOVA.p80), inr(C.p80), inr(HY.p80)],
            ["10 hours / 100 km", inr(INNOVA.p100), inr(C.p100), inr(HY.p100)],
            ["Extra km", `₹${INNOVA.extra}`, `₹${C.extra}`, `₹${HY.extra}`],
          ],
        },
        { t: "p", text: "Always ask for the full name of the car. Your quote should say Innova, Innova Crysta or Innova Hycross, and nothing vague like \"Innova type\"." },
      ],
    },
    {
      h2: "How many people can travel in an Innova Crysta?",
      blocks: [
        { t: "p", text: "**Six passengers** in the common seven-seat car. The middle row has two separate seats with armrests, and the last row is a bench for three. The front seat beside the driver takes one person." },
        { t: "p", text: "An eight-seat version also exists. It has a bench in the middle and takes seven passengers, but fewer of these run as taxis. If you need one, tell us at the start and we will check. Seat plans are explained on our [7 seater Innova Crysta rental](/delhi/7-seater-innova-crysta-rental) page." },
        {
          t: "table",
          head: ["Group", "Comfort", "Luggage"],
          rows: [
            ["3 or 4 people", "Lots of room", "5 to 6 suitcases with the last row folded"],
            ["5 people", "Very good", "4 medium suitcases"],
            ["6 people", "Good", "4 to 5 bags of mixed size"],
          ],
          caption: "Hard suitcases take more room than soft bags of the same weight.",
        },
      ],
    },
    {
      h2: "Why does a Crysta feel better on a long drive?",
      blocks: [
        { t: "p", text: "The Crysta is a heavy car built on a strong separate frame. Weight costs fuel, but it also calms the ride. Potholes and expansion joints feel like a soft bump instead of a knock." },
        { t: "p", text: "Its diesel engine pulls easily at low speed. On a climb with six people on board, the driver does not have to race the engine or change gears all the time. Passengers who get car sick notice this first." },
        { t: "p", text: "There is a weak side too. The car is long, so it needs patience in old city lanes. In Chandni Chowk or the inner streets of Jaipur, plan to park outside and take a rickshaw." },
      ],
    },
    {
      h2: "Is the Crysta worth more than an Ertiga?",
      blocks: [
        { t: "p", text: `The difference is ₹${R - S} per km. Here is what that means for a complete trip.` },
        {
          t: "table",
          head: ["Round trip", `Ertiga, ₹${S}/km`, `Crysta, ₹${R}/km`, "You pay more"],
          rows: [
            ["Agra, 460 km", inr(460 * S), inr(460 * R), inr(460 * (R - S))],
            ["Jaipur, 560 km", inr(560 * S), inr(560 * R), inr(560 * (R - S))],
            ["Manali, 1,080 km", inr(1080 * S), inr(1080 * R), inr(1080 * (R - S))],
          ],
        },
        { t: "p", text: "Pay for the Crysta if you have six adults, elderly parents, large suitcases or more than six hours of driving in a day. Save the money and take an [Ertiga](/delhi/ertiga-cab-service) if you are four or five people going to Agra with small bags." },
      ],
    },
    {
      h2: "Innova Crysta or Hycross?",
      blocks: [
        { t: "p", text: "The Hycross is the newer Innova. It runs on petrol, and some variants are hybrid, so it is very quiet in city traffic. It feels closer to a large car, while the Crysta feels closer to an SUV." },
        {
          t: "table",
          head: ["Your plan", "Better pick", "Reason"],
          rows: [
            ["Hotel, office and airport in one day", "Hycross", "Silent and smooth in slow traffic"],
            ["Manali or Shimla with full load", "Crysta", "Strong pull on climbs"],
            ["Broken village roads", "Crysta", "Tough frame and settled ride"],
            ["Impressing a foreign guest", "Either", "Both look smart and feel spacious"],
          ],
        },
        { t: "p", text: "There are fewer Hycross taxis, so its outstation fare is given on quote. For cars above this class, see [luxury car rental in Delhi](/delhi/luxury-car-rental)." },
      ],
    },
    {
      h2: "Book an Innova Crysta for outstation travel: a real bill",
      blocks: [
        { t: "p", text: "Let us take a family of six going to Nainital for two nights. They leave on Friday and come back on Sunday." },
        {
          t: "table",
          head: ["Part of the bill", "How it is counted", "Amount"],
          rows: [
            ["Delhi to Nainital and back", `580 km × ₹${R}`, inr(580 * R)],
            ["Bhimtal and local visits", `70 km × ₹${R}`, inr(70 * R)],
            ["**Kilometre total**", "650 km", `**${inr(650 * R)}**`],
            ["Driver allowance", "3 days", "As written in the quote"],
            ["Tolls, parking and state tax", "On actual receipts", "Added at the end"],
          ],
          caption: "A sample to show the method. Your own quote may differ.",
        },
        { t: "p", text: `For six people, the kilometre part is about ${each(650, 6)} each. When you compare two companies, add up the whole table. A lower per km rate with a high daily minimum can cost more in the end.` },
      ],
    },
    {
      h2: "A five-day Manali trip in an Innova Crysta",
      blocks: [
        { t: "p", text: "Manali is about 540 km from Delhi, and it is the trip where this car earns its price. We suggest one night on the way instead of a single long drive." },
        {
          t: "ol",
          items: [
            "**Day 1:** Delhi to Mandi, with breakfast near Ambala and lunch after Kiratpur. Sleep in Mandi or Sundernagar.",
            "**Day 2:** a short drive to Manali along the Beas. Visit Hadimba Temple and Old Manali in the evening.",
            "**Day 3:** Solang Valley. For Rohtang Pass, a permit is needed and local rules decide which cars may go.",
            "**Day 4:** Naggar Castle, then Kullu for shawls. Sleep near Kullu to shorten the last day.",
            "**Day 5:** start by 6:00 am and reach Delhi by evening.",
          ],
        },
        { t: "p", text: `With about 120 km of local running, the trip is close to 1,200 km. That makes ${inr(1200 * R)} for the kilometres, or ${each(1200, 6)} each for six people. Keep one spare day in July and August, as landslides can stop traffic for hours.` },
      ],
    },
    {
      h2: "Haridwar and Rishikesh with parents and grandparents",
      blocks: [
        { t: "p", text: "Three generations in one car is the most common reason families ask us for a Crysta. Rishikesh is about 240 km from Delhi, and the road is good for most of the way." },
        {
          t: "ol",
          items: [
            "**Morning, day 1:** leave by 6:00 am, with breakfast near Khatauli.",
            "**Afternoon:** check in at Haridwar and let the elders rest.",
            "**Evening:** reach Har Ki Pauri an hour before the aarti to find a seat.",
            "**Day 2:** Rishikesh in the morning, with a walk by the river near Ram Jhula.",
            "**Return:** start by 3:00 pm and reach Delhi for a late dinner.",
          ],
        },
        { t: "p", text: `Count about 520 km with local visits, which is ${inr(520 * R)} for the kilometres. On big bathing days, cars are stopped far from the ghats, so elders may have to walk or take an e-rickshaw. Choose an ordinary weekday if you can.` },
        { t: "p", text: "Going further to the temples in the mountains? That trip needs more days and an early start each morning. Look at the [Char Dham Innova Crysta from Haridwar](/haridwar-to-char-dham-innova-crysta-taxi) page before you fix your dates." },
      ],
    },
    {
      h2: "Who should sit where in a full Crysta?",
      blocks: [
        { t: "p", text: "Good seating stops half of the complaints on a long drive. This plan works for most families of six." },
        {
          t: "table",
          head: ["Seat", "Best for", "Why"],
          rows: [
            ["Front, beside the driver", "Someone who gets car sick or likes maps", "Clear view of the road"],
            ["Middle row, left", "The eldest traveller", "Opens on the footpath side"],
            ["Middle row, right", "Second elder or a parent with a baby", "Armrest and space for a child seat"],
            ["Last row, windows", "Teenagers and light sleepers", "Own vents and a window each"],
            ["Last row, centre", "A child", "Least shoulder room"],
          ],
        },
        { t: "p", text: "Change the last row at every long stop. Slide the middle seats a little forward too. Three centimetres there feels like a lot to the knees behind." },
      ],
    },
    {
      h2: "Innova taxi for Delhi airport",
      photo: { src: "/guest-photos/couple-with-flower-bouquet-beside-white-innova-crysta.jpg", width: 1086, height: 1310, caption: "Guests with a welcome bouquet beside their car", alt: "Couple holding a flower bouquet beside a white Innova Crysta with a roof carrier" },
      blocks: [
        { t: "p", text: "After a long flight, nobody wants to hold a suitcase on their lap. A Crysta takes four people with full check-in luggage in comfort. If more bags are coming, ask for a car with a roof carrier, like the one in this photo." },
        { t: "p", text: "Send the flight number, terminal and number of large bags. The driver then follows the landing time shown online, so a late flight is not a problem. Parking and airport entry fees are charged as per the receipt." },
        { t: "p", text: "Do you want to go straight to another city? You can travel from the terminal to Agra, Jaipur or Rishikesh without changing cars. See [Delhi airport to Agra taxi](/delhi-airport-to-agra-taxi) for that route, or [airport taxi in Delhi](/airport-taxi-in-delhi) for drops in the city." },
        { t: "p", text: "Families meeting relatives from abroad often book the car for four or five hours. This gives time for the flight, the greeting and a relaxed drive home." },
      ],
    },
    {
      h2: "Innova Crysta on rent for a day in Delhi",
      blocks: [
        { t: "p", text: "A full Crysta is a pleasant way to show Delhi to guests. Everyone hears the same stories, and nobody gets lost between two cabs." },
        {
          t: "ol",
          items: [
            "**9:00 am:** Humayun's Tomb, before the sun gets strong.",
            "**10:45 am:** a slow drive past India Gate and Kartavya Path.",
            "**12:00 pm:** Gurudwara Bangla Sahib.",
            "**1:15 pm:** lunch around Connaught Place.",
            "**2:45 pm:** Qutub Minar and the Mehrauli ruins.",
            "**4:45 pm:** shopping at Dilli Haat, then the drop.",
          ],
        },
        { t: "p", text: `This fits in the ${inr(C.p80)} package if you start and finish in central or south Delhi. From Rohini, Noida or Gurgaon, the ${inr(C.p100)} package is safer. Monuments have weekly closing days, so check yours the night before.` },
      ],
    },
    {
      h2: "City packages for the full Innova range",
      blocks: [
        carLocalTable(["Toyota Innova", "Innova Crysta", "Innova Hycross"], "Tolls, parking, state tax, night charges and GST are extra unless your quote says otherwise."),
        { t: "p", text: "Time and distance are counted together. If you cross either limit, the extra part is added. Tell the driver your last stop by mid-afternoon, and you will know in time whether the longer package makes sense." },
      ],
    },
    {
      h2: "Delhi, Agra and Jaipur by Innova Crysta",
      blocks: [
        { t: "p", text: `The Golden Triangle is about 750 km on the highway. At ₹${R} per km that is ${inr(750 * R)}. With 100 km of local visits it becomes ${inr(850 * R)}, before driver allowance, tolls and state tax.` },
        { t: "p", text: "Four days is a comfortable length. Spend one night in Agra and two in Jaipur. See the Taj Mahal at sunrise and stop at Fatehpur Sikri on the way to Jaipur. The Taj is closed on Fridays, so fix that date first and build the other days around it." },
        { t: "p", text: "The back seats are good for the long third leg. Many guests sleep from Behror to Delhi. For ready plans, see our [Golden Triangle taxi](/golden-triangle-taxi) page." },
      ],
    },
    {
      h2: "Innova Crysta for company travel",
      blocks: [
        { t: "p", text: "A Crysta gives two senior guests their own armchair in the middle row. They can work, make calls or rest. It is a practical car for a plant visit in Manesar, a meeting in Noida and an airport drop on the same day." },
        {
          t: "ol",
          items: [
            "Share the guest list with phone numbers and the full address of each stop.",
            "Name one person who can approve extra hours.",
            "Send the company name and GST number before the trip for a tax invoice.",
            "Tell us if you want no phone calls to the guest, only messages.",
          ],
        },
        { t: "p", text: "Moving a team of nine or more? One [Tempo Traveller for corporate trips](/delhi/tempo-traveller-for-corporate-trips) is easier to manage than two cars." },
      ],
    },
    {
      h2: "Questions to ask before you confirm any Innova Crysta",
      blocks: [
        {
          t: "ol",
          items: [
            "Is it a Crysta, and which year is the car?",
            "Does it have captain seats or a bench in the middle?",
            "How many kilometres per day will be charged at least?",
            "What is the driver allowance, and when do night charges start?",
            "Are tolls and state tax inside the fare or extra?",
            "Is a roof carrier fitted, if you need one?",
            "What happens if the car has a fault during the trip?",
          ],
        },
        { t: "p", text: "Ask every company the same seven questions and write down the replies. The right choice becomes clear very quickly, and it is not always the lowest number." },
      ],
    },
    {
      h2: "When should you book?",
      blocks: [
        {
          t: "table",
          head: ["Travel time", "Book before"],
          rows: [
            ["A normal weekday in the city", "1 day"],
            ["Outstation on a weekend", "4 to 5 days"],
            ["May and June hill season", "2 weeks"],
            ["Diwali, Christmas and New Year", "2 to 3 weeks"],
          ],
        },
        { t: "p", text: "Urgent trips are also possible, so call and ask. When no Crysta is free, we offer an older Innova, a [Kia Carens](/delhi/kia-carens-cab-service) or an Ertiga with its own fare, and you decide." },
      ],
    },
    {
      h2: "How to book an Innova Crysta cab",
      blocks: [
        {
          t: "ol",
          items: [
            "Call **+91-9792-000-555** or write to us on [WhatsApp](" + WA + ").",
            "Tell us the pickup point, date, time, places and return day.",
            "Give the number of adults, children and bags.",
            "Read the quote and ask about anything that is not clear.",
            "Confirm. You get the driver's name, phone and car number before pickup.",
          ],
        },
        { t: "p", text: "We serve all of Delhi NCR, including [Gurgaon](/taxi-service-in-gurgaon), [Noida](/popular-routes/cab-service-in-noida), Ghaziabad and Faridabad. For smaller and larger cars, open [cab service in Delhi](/cab-service-in-delhi)." },
      ],
    },
    {
      h2: "Why take a Crysta from Go India Cab?",
      blocks: [
        {
          t: "ol",
          items: [
            "**The model is named.** You know if it is an Innova, a Crysta or a Hycross.",
            "**Rates are public.** The city packages and the per km rate are on this page.",
            "**Extras are listed.** Allowance, tolls and taxes are shown one by one.",
            "**People answer the phone.** Help is available day and night.",
          ],
        },
        { t: "p", text: "The guests in the photos on this page travelled with us. Read more [about our team](/about-us)." },
      ],
    },
  ],
  faqs: [
    { question: "What is the Innova Crysta per km rate in Delhi?", answer: "₹16 per km for outstation trips. In the city, extra running above the package is ₹20 per km." },
    { question: "How much is an Innova Crysta on rent for one day in Delhi?", answer: "₹3,500 for 8 hours / 80 km and ₹4,000 for 10 hours / 100 km, with a driver. Tolls, parking and taxes are extra." },
    { question: "How many people can sit in an Innova Crysta taxi?", answer: "Six passengers in the common seven-seat car, as one seat is for the driver." },
    { question: "What is the difference between Innova and Innova Crysta?", answer: "The Crysta is the newer model that replaced the older Innova in 2016. It has a stronger engine and a better cabin. In the city it costs ₹500 more for 8 hours / 80 km." },
    { question: "What is the Innova Crysta fare from Delhi to Manali?", answer: "About ₹17,300 for a round trip of 1,080 km. Local sightseeing, driver allowance, tolls and state tax are extra." },
    { question: "What is the Innova fare from Delhi to Nainital?", answer: "In an Innova Crysta, about ₹9,300 for a round trip of 580 km. Road costs and local visits are extra." },
    { question: "What is the Innova Crysta fare from Delhi to Shimla?", answer: "About ₹11,200 for a round trip of 700 km, before driver allowance, tolls, parking and tax." },
    { question: "What is the fare from Delhi to Agra by Innova Crysta?", answer: "About ₹7,400 for a round trip of 460 km. Shared by six people, that is about ₹1,230 each." },
    { question: "How many bags fit in an Innova Crysta?", answer: "Four to five bags with six people, or five to six suitcases when the last row is folded." },
    { question: "Can I book an Innova taxi for Delhi airport?", answer: "Yes, for pickup and drop at all terminals. Send the flight number and number of large bags." },
    { question: "Is the driver allowance included in ₹16 per km?", answer: "It is listed separately in the quote for outstation trips, unless your quote says it is included." },
    { question: "Is Innova Crysta good for hill roads?", answer: "Yes. It pulls well on climbs and stays steady on bends, which is why many families choose it for Manali and Shimla." },
    { question: "Can I hire an Innova Crysta without a driver?", answer: "No. All our cars come with a driver." },
    { question: "Is Innova Crysta better than Ertiga?", answer: "For six adults, long drives and heavy bags, yes. For short trips with four or five people, an Ertiga at ₹14 per km is enough." },
    { question: "Can I book more than one Crysta?", answer: "Yes. Share the total number of people and we will arrange the cars with one contact person for the group." },
    { question: "Can I get an Innova Crysta one way from Delhi?", answer: "Yes, on request. You receive a fixed fare for the route." },
  ],
  related: ["7-seater-innova-crysta-rental", "ertiga-cab-service", "kia-carens-cab-service", "xuv-car-rental", "luxury-car-rental"],
  conclusion:
    "An Innova Crysta is the car to choose when the road is long, the group is full or parents are travelling. Plan ₹16 per km for outstation and ₹3,500 for a city day, add road costs, and check that the word Crysta is written in your quote.",
}
