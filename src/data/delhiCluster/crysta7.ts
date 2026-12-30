import type { DelhiClusterPage } from "./types"
import { carLocalTable, est, CAR_LOCAL, CAR_OUT, inr, TEMPO, WA } from "./rates"

const R = CAR_OUT.crysta
const S = CAR_OUT.suv
const D = CAR_OUT.sedan
const T9 = TEMPO[0]
const [, , , C] = CAR_LOCAL
const share = (km: number, n: number) => inr(Math.round((km * R) / n / 10) * 10)

export const crysta7: DelhiClusterPage = {
  slug: "7-seater-innova-crysta-rental",
  group: "car",
  main: { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  keyword: "7 Seater Cab in Delhi",
  secondary: ["7 Seater Innova on Rent", "7 Seater Car on Rent in Delhi", "7 Seater Cab Booking", "Seven Seater Taxi", "7 Seater Cab for Outstation", "7 Seater Airport Taxi", "7 Seater Taxi Price", "Cab for 7 Passengers"],
  label: "7 Seater Innova Crysta Rental in Delhi",
  metaTitle: "7 Seater Cab in Delhi | Innova Crysta on Rent at ₹16/km",
  metaDescription:
    "Book a 7 seater Innova Crysta in Delhi with driver: ₹3,500 for 8 hours / 80 km, ₹16/km outstation. See how many people can sit and what 7 guests should book.",
  h1: "7 Seater Innova Crysta on Rent in Delhi: Seats, Bags and Fare",
  intro: [
    "Before you book a **7 seater cab**, count one thing: the driver uses one of the seven seats. So a 7 seater Innova Crysta takes **six passengers**. Many groups find this out only at pickup time, and we would like you to know it now.",
    "**Go India Cab** has the 7 seater Innova Crysta on rent in Delhi at **₹3,500 for 8 hours / 80 km** and **₹16 per km** for outstation trips. If you are seven or more, this page also shows the cheapest way to travel together.",
  ],
  image: { src: "/white-innova-crysta-7-seater-delhi.webp", alt: "White Toyota Innova Crysta 7 seater car parked on a paved driveway", width: 1200, height: 673 },
  facts: [
    ["Seats", "7 with the driver"],
    ["Passengers", "6"],
    ["8 hours / 80 km", inr(C.p80)],
    ["Outstation", `₹${R}/km`],
  ],
  sections: [
    {
      h2: "How many people can sit in a 7 seater Innova Crysta?",
      blocks: [
        { t: "p", text: "**Six people can travel in a 7 seater Innova Crysta taxi**, plus the driver. One sits in front, two sit in the middle row and three sit in the last row." },
        {
          t: "table",
          head: ["Row", "Seats", "For passengers", "What it is like"],
          rows: [
            ["Front", "2", "1", "Best view, plenty of legroom"],
            ["Middle", "2 captain seats", "2", "Own armrests, seats slide and recline"],
            ["Last", "1 bench", "3", "Fine for short trips, snug for three adults"],
            ["**Total**", "**7**", "**6**", "One seat is for the driver"],
          ],
        },
        { t: "p", text: "Count children and babies too when you write to us. A child is safest in a separate seat with a belt, so the smallest traveller can change which vehicle you need." },
      ],
    },
    {
      h2: "7 seater taxi price in Delhi",
      blocks: [
        { t: "p", text: "The price depends on whether you stay in the city or leave it. City use is sold as a package, and a trip to another city is charged per kilometre." },
        carLocalTable(["Innova Crysta"], "City package with driver. Tolls, parking, state tax, night charges and GST are extra unless your quote says otherwise."),
        {
          t: "table",
          head: ["Outstation cost", "Amount"],
          rows: [
            ["Per km rate", `₹${R}`],
            ["Distance counted", "Full round trip, from Delhi and back"],
            ["Driver allowance", "Per day, as written in your quote"],
            ["Tolls, parking and state tax", "As per receipts"],
          ],
        },
        { t: "p", text: `Divide the ${inr(C.p80)} day package by six and each person pays about ${inr(Math.round(C.p80 / 6 / 10) * 10)}. That is why a full car is good value.` },
      ],
    },
    {
      h2: "We are seven people: what should we book?",
      blocks: [
        { t: "p", text: "This is the question we hear most. There are four good answers, and the cost of a Delhi to Agra round trip (460 km) shows how they compare." },
        {
          t: "table",
          head: ["Choice", "Passengers", "Rate together", "Agra round trip, km cost"],
          rows: [
            ["[9 seater Tempo Traveller](/9-seater-tempo-traveller-in-delhi)", "Up to 9", `₹${T9.perKm}/km`, inr(460 * T9.perKm)],
            ["[Sedan](/delhi/sedan-car-rental) and [Ertiga](/delhi/ertiga-cab-service)", "Up to 10", `₹${D + S}/km`, inr(460 * (D + S))],
            ["Two Innova Crystas", "Up to 12", `₹${2 * R}/km`, inr(460 * 2 * R)],
            ["8 seater Innova Crysta", "7", "On request", "Written quote"],
          ],
          caption: "With two cars, tolls and driver allowance are paid twice.",
        },
        { t: "p", text: "For most groups of seven, the 9 seater Tempo Traveller wins. Everyone sits together, there is one driver to pay and the bags have their own space. Choose two cars if half the group wants to come back early or stay in another hotel." },
        { t: "p", text: "The 8 seater Crysta has a bench in the middle row in place of two single seats. It carries seven passengers, but luggage space is very small and few of these cars run as taxis. Ask us well before your date." },
        { t: "note", text: "Please do not plan to squeeze a seventh person into a 7 seater. It is unsafe, police can fine the driver, and insurance can be refused after an accident." },
      ],
    },
    {
      h2: "7 or 8 seater Innova: how do you tell them apart?",
      blocks: [
        {
          t: "table",
          head: ["Point", "7 seater", "8 seater"],
          rows: [
            ["Middle row", "Two single captain seats", "One bench for three"],
            ["Passengers with a driver", "6", "7"],
            ["Way to the last row", "Tumble one seat, or step between the seats", "Fold part of the bench"],
            ["Better for", "Elders and long trips", "Short trips with one extra person"],
            ["Seen in taxis", "Often", "Less often"],
          ],
        },
        { t: "p", text: "Photos from outside will not help you, because both look the same. Ask for a photo of the middle row. If you can see a gap between two seats, it is a 7 seater." },
      ],
    },
    {
      h2: "Which seat is best for grandparents?",
      photo: { src: "/guest-photos/senior-guests-garlands-bouquet-from-driver-innova.jpg", width: 1600, height: 1200, caption: "Senior guests welcomed with garlands and a bouquet", alt: "Driver giving a bouquet to four senior guests wearing marigold garlands beside a white Innova Crysta" },
      blocks: [
        { t: "p", text: "The two middle seats, without a doubt. They are at a comfortable height, so elders can turn and sit without climbing. Each seat has armrests that help while standing up again." },
        { t: "p", text: "Keep the left seat for the person who needs the most help, since that door opens on the footpath side. Slide the seat back before they get in, and move it forward later for the people behind." },
        { t: "p", text: "Two elderly couples can also travel very well in this car. Two people take the middle row, one sits in front, and one takes the last row with the second half folded for bags." },
        { t: "p", text: "For a day of hospital visits or temple stops, tell us if someone uses a stick or a folding wheelchair. The driver can then stop at the right gate." },
      ],
    },
    {
      h2: "How to pack bags for six people",
      blocks: [
        { t: "p", text: "Seats are only half of the plan. With six people inside, the boot has space behind the last row for about four to five soft or medium bags. Six hard suitcases will not go in." },
        {
          t: "ol",
          items: [
            "Give each person one soft bag of up to 55 cm in place of a hard case.",
            "Put shoes and winter jackets in a shared bag that can be pressed into a corner.",
            "Keep one small backpack per person near the feet, not in the boot.",
            "Ask for a car with a roof carrier if you have more than five bags.",
            "Take a photo of the packed boot on day one. It saves time every morning.",
          ],
        },
        { t: "p", text: "A roof carrier is not on every car, so mention it in your first message. Carry a waterproof cover in the rainy season." },
      ],
    },
    {
      h2: "7 seater cab for outstation trips: cost for each person",
      blocks: [
        { t: "p", text: `These figures use ₹${R} per km and a full car of six. If one friend drops out, look at the last column.` },
        {
          t: "table",
          head: ["Round trip from Delhi", "Car, km cost", "Each of 6", "Each of 5"],
          rows: [
            ["[Vrindavan](/delhi-to-vrindavan-cab-service), 380 km", est(380, R), share(380, 6), share(380, 5)],
            ["[Haridwar](/delhi-to-haridwar-cab-service), 440 km", est(440, R), share(440, 6), share(440, 5)],
            ["[Agra](/delhi-to-agra-innova-crysta-taxi), 460 km", est(460, R), share(460, 6), share(460, 5)],
            ["[Jaipur](/delhi-to-jaipur-cab), 560 km", est(560, R), share(560, 6), share(560, 5)],
            ["[Shimla](/delhi-to-shimla-cab), 700 km", est(700, R), share(700, 6), share(700, 5)],
            ["[Ayodhya](/delhi-to-ayodhya-cab-service), 1,380 km", est(1380, R), share(1380, 6), share(1380, 5)],
          ],
          caption: "Distances are approximate. Local visits, allowance, tolls, parking and taxes are not included.",
        },
        { t: "p", text: "More routes and the full rate card for this car are on our [Innova Crysta taxi in Delhi](/delhi/innova-crysta-cab-service) page." },
      ],
    },
    {
      h2: "Crysta, Ertiga or Carens: which 7 seater is right for you?",
      blocks: [
        { t: "p", text: "All three have seven seats on paper. The real difference appears when the car is full." },
        {
          t: "table",
          head: ["Full car test", "Innova Crysta", "Ertiga", "Kia Carens"],
          rows: [
            ["Bags with all rows in use", "4 to 5 soft or medium", "Small soft bags", "Small soft bags"],
            ["Adults in the last row", "Yes, with breaks", "Short trips only", "Short trips only"],
            ["Climbing with six people", "Easy", "Slower", "Good"],
            ["Outstation rate", `₹${R}/km`, `₹${S}/km`, `₹${S}/km`],
            ["Choose it for", "Six adults, long routes", "Family of five, low budget", "Family of five, newer cabin"],
          ],
        },
        { t: "p", text: "A simple rule helps. If the last row will be used by adults for more than two hours, take the Crysta. If only children will sit there, an [Ertiga](/delhi/ertiga-cab-service) or a [Kia Carens](/delhi/kia-carens-cab-service) does the job for less." },
      ],
    },
    {
      h2: "7 seater airport taxi in Delhi",
      blocks: [
        { t: "p", text: "Airport trips are where people make the most mistakes with a 7 seater. Six passengers who come from abroad may have twelve bags. The seats are enough, but the boot is not." },
        {
          t: "table",
          head: ["Passengers", "Large bags", "What to book"],
          rows: [
            ["4", "Up to 5", "7 seater Crysta, last row folded"],
            ["5", "Up to 4", "7 seater Crysta, part of the last row folded"],
            ["6", "Cabin bags only", "7 seater Crysta"],
            ["6", "6 or more", "Crysta with a carrier, or a Tempo Traveller"],
            ["7 to 9", "Any", "9 seater Tempo Traveller"],
          ],
        },
        { t: "p", text: "Send us the flight number and bag count, and we will check the plan. Pickup points and terminal details are on our [airport taxi in Delhi](/airport-taxi-in-delhi) page. Parking and entry fees are charged on receipt." },
      ],
    },
    {
      h2: "A day out in Delhi with six people in one car",
      blocks: [
        { t: "p", text: "Visiting cousins, school friends or guests from another city are easier to manage in one vehicle. Try this simple plan with the 8-hour package." },
        {
          t: "ol",
          items: [
            "Start at 9:30 am with Akshardham or the Lotus Temple, but check the weekly holiday first.",
            "Drive to India Gate and take a group photo before noon.",
            "Have lunch at Pandara Road or Khan Market.",
            "Visit Humayun's Tomb or Qutub Minar in the afternoon.",
            "End with tea and shopping at Janpath or Dilli Haat.",
          ],
        },
        { t: "p", text: "Avoid Old Delhi lanes in a large car. The driver can drop you near the Red Fort, and you can take an e-rickshaw from there. Fix a clear place to meet again, as phone signals are weak in the crowd." },
      ],
    },
    {
      h2: "Three days in Rishikesh for a group of friends",
      blocks: [
        { t: "p", text: "Six friends, one car and a river: this is a favourite long-weekend plan. Rishikesh is about 240 km away and takes five to six hours with a stop." },
        {
          t: "ol",
          items: [
            "**Friday:** leave Delhi at 2:00 pm to avoid the evening rush. Dinner on arrival.",
            "**Saturday:** rafting in the morning in the open season, cafes near Laxman Jhula later, and the evening aarti at Triveni Ghat.",
            "**Sunday:** short walk to a waterfall, early lunch, and start back by 2:00 pm.",
          ],
        },
        { t: "p", text: `With 60 km of local running, the car covers about 540 km. The kilometre cost is ${inr(540 * R)}, or ${share(540, 6)} for each friend. Rafting stops in the monsoon, so check the season before you pay for it.` },
        { t: "p", text: "Wet clothes and sand are hard on car seats. Bring towels and a large plastic bag. The driver will be grateful, and there will be no argument about cleaning." },
      ],
    },
    {
      h2: "Golden Triangle for six people in one car",
      blocks: [
        { t: "p", text: "Delhi, Agra and Jaipur make a loop of about 750 km. It is a good match for a 7 seater, because the roads are smooth and no single drive is longer than six hours." },
        {
          t: "table",
          head: ["Cost for the loop", "Distance", "For the car", "Each of 6"],
          rows: [
            ["Highway only", "750 km", inr(750 * R), share(750, 6)],
            ["With 100 km of local visits", "850 km", inr(850 * R), share(850, 6)],
          ],
          caption: "Driver allowance, tolls, parking, state tax and monument tickets are extra.",
        },
        { t: "p", text: "Rooms matter as much as seats here. Six people usually need three double rooms, so check the hotel before you fix the car. The Taj Mahal is closed on Fridays. Day-by-day plans are on our [Golden Triangle taxi](/golden-triangle-taxi) page." },
      ],
    },
    {
      h2: "Making the last row comfortable",
      blocks: [
        { t: "p", text: "The third row gets the most complaints in any 7 seater. Small changes make it much better." },
        {
          t: "ol",
          items: [
            "Ask the middle row to slide forward by a few centimetres.",
            "Let shorter people sit at the back on the longest stretch.",
            "Point one roof vent towards the last row and set a medium fan speed.",
            "Use a small cushion behind the lower back.",
            "Rotate seats at breakfast, lunch and tea stops.",
            "Keep feet space free. Bags on the floor cause most of the discomfort.",
          ],
        },
        { t: "p", text: "People who feel sick on bends should not sit at the back in the hills. Give them the front seat, and ask the driver for a slower speed on the climb." },
      ],
    },
    {
      h2: "How to split the fare fairly in a group",
      blocks: [
        { t: "p", text: "Money talks are easier before the trip than after it. Groups who follow these steps rarely have a problem." },
        {
          t: "ol",
          items: [
            "Pick one person to speak with us and pay the bills.",
            "Collect a little more than the estimate, about 15% extra, for tolls and parking.",
            "Decide what happens to the share if someone cancels at the last moment.",
            "Note the kilometre reading at the start and end of each day in the group chat.",
            "Settle within two days of coming home.",
          ],
        },
        { t: "p", text: `On a 700 km Shimla trip, the car costs ${inr(700 * R)} in kilometres. Six people pay ${share(700, 6)} each. If one drops out, the other five pay ${share(700, 5)}. Agree on this at the start.` },
      ],
    },
    {
      h2: "Travelling with children in a 7 seater",
      blocks: [
        { t: "p", text: "Children love the last row, as it feels like their own room. It suits those above six years who can wear the seat belt properly. Smaller children are better in the middle row, close to a parent." },
        {
          t: "ol",
          items: [
            "Bring your own child seat. Tell us, as we do not keep one in every car.",
            "Fix it on a middle seat, where you can reach the child easily.",
            "Seat a grown-up in the last row too on hill roads.",
            "Pack snacks that do not melt or crumble.",
            "Plan a ten-minute run-around stop every two hours.",
          ],
        },
        { t: "p", text: "Remember that a child seat takes one full place. A family with two child seats should count only four more people in the car." },
      ],
    },
    {
      h2: "Five booking mistakes with 7 seater cabs",
      blocks: [
        {
          t: "ol",
          items: [
            "**Writing only \"7 seater\".** You may get an Ertiga when you wanted a Crysta. Write the car's name.",
            "**Not counting the driver.** Seven seats means six guests.",
            "**Hiding the luggage.** Extra bags at pickup can delay the whole trip.",
            "**Choosing by per km rate alone.** Ask about minimum distance and allowance as well.",
            "**Booking on the last day before a holiday.** Bigger cars go first.",
          ],
        },
        { t: "p", text: "One clear message avoids all five. Copy this: \"Innova Crysta 7 seater, 6 people, 4 bags, Delhi to Jaipur, 12 to 14 March, pickup from Dwarka at 6 am.\"" },
      ],
    },
    {
      h2: "When a different vehicle is smarter",
      blocks: [
        {
          t: "table",
          head: ["Your group", "Take this", "Why"],
          rows: [
            ["2 to 4 people", "[Sedan](/delhi/sedan-car-rental)", `₹${D}/km, and easy to park`],
            ["5 people, small bags", "[Ertiga](/delhi/ertiga-cab-service)", `Saves ₹${R - S} on every km`],
            ["7 to 9 people", "[9 seater Tempo Traveller](/9-seater-tempo-traveller-in-delhi)", "One vehicle for everybody"],
            ["10 to 12 people", "[12 seater Tempo Traveller](/12-seater-tempo-traveller-in-delhi)", "Cheaper than two Crystas for most trips"],
            ["Family trip with many stops", "[Tempo Traveller for family trips](/delhi/tempo-traveller-for-family-trips)", "Aisle and more storage"],
          ],
        },
        { t: "p", text: `A 12 seater Tempo Traveller is ₹${TEMPO[1].perKm} per km, while two Crystas together are ₹${2 * R} per km. For ten people going to one place, the van is the better deal.` },
      ],
    },
    {
      h2: "7 seater cab booking in four steps",
      blocks: [
        {
          t: "ol",
          items: [
            "Call **+91-9792-000-555** or send your plan on [WhatsApp](" + WA + ").",
            "Tell us the number of adults, children and bags, with the date and route.",
            "Check the car name, seats, package or per km rate, and extras in the quote.",
            "Confirm, and receive the driver's name and car number before pickup.",
          ],
        },
        { t: "p", text: "We pick up from homes, hotels, stations and the airport in Delhi, [Gurgaon](/taxi-service-in-gurgaon), [Noida](/popular-routes/cab-service-in-noida), Ghaziabad and Faridabad. Weekend trips need four to five days' notice, and holiday weeks need two weeks or more." },
      ],
    },
    {
      h2: "What you can expect from Go India Cab",
      blocks: [
        {
          t: "ol",
          items: [
            "**An honest seat count.** We say six passengers, not seven.",
            "**A luggage check.** We ask about bags before you pay.",
            "**The right size, not the biggest.** If an Ertiga is enough, we tell you.",
            "**A clear bill.** The fare and each extra have separate lines.",
          ],
        },
        { t: "p", text: "Learn who we are on the [about us](/about-us) page, or compare every car on [cab service in Delhi](/cab-service-in-delhi)." },
      ],
    },
  ],
  faqs: [
    { question: "How many people can travel in a 7 seater Innova Crysta?", answer: "Six passengers. The seventh seat is for the driver." },
    { question: "What is the price of a 7 seater cab in Delhi?", answer: "An Innova Crysta costs ₹3,500 for 8 hours / 80 km in the city and ₹16 per km for outstation trips. Road costs and taxes are extra." },
    { question: "Which cab should seven passengers book?", answer: "A 9 seater Tempo Traveller at ₹24 per km is usually the best choice. An 8 seater Crysta can be checked on request." },
    { question: "Can seven people sit in a 7 seater if one is a child?", answer: "No. One seat is for the driver, and each child needs a seat and a belt. Please book a bigger vehicle." },
    { question: "How much is a 7 seater car on rent in Delhi for 10 hours?", answer: "₹4,000 for 10 hours / 100 km in an Innova Crysta. Extra distance is ₹20 per km." },
    { question: "Is the last row of the Innova Crysta comfortable for adults?", answer: "Two adults are fine there for a long trip with breaks. Three adults will feel tight after two hours." },
    { question: "What is the difference between a 7 seater and an 8 seater Innova?", answer: "The 7 seater has two single seats in the middle row. The 8 seater has a bench there and carries one more passenger." },
    { question: "How many bags can we carry with six people?", answer: "About four to five soft or medium bags. Ask for a roof carrier if you have more." },
    { question: "What does a 7 seater cab from Delhi to Haridwar cost?", answer: "About ₹7,000 for a 440 km round trip in an Innova Crysta, or ₹1,170 each for six people, before road costs." },
    { question: "What is the fare from Delhi to Jaipur in a 7 seater?", answer: "About ₹9,000 for 560 km in an Innova Crysta. An Ertiga is about ₹7,800. Tolls, allowance and taxes are extra." },
    { question: "Can I book a 7 seater taxi for Delhi airport?", answer: "Yes. Tell us the number of large bags too, as six people with six suitcases need a carrier or a bigger vehicle." },
    { question: "Is a 7 seater cab available without a driver?", answer: "No. We offer cars only with a driver." },
    { question: "Is an Ertiga also a 7 seater?", answer: "Yes. It also takes six passengers, but it has less room for bags and adults in the last row. It costs ₹14 per km." },
    { question: "Can I choose captain seats?", answer: "Yes. Ask for the 7 seater layout with captain seats when you book, and we will confirm it." },
    { question: "How early should I book a 7 seater cab?", answer: "One day before for a normal city day, four to five days before a weekend trip, and two weeks before for holidays." },
    { question: "Can we travel at night in a 7 seater cab?", answer: "Yes. Night charges may apply, and the driver needs proper rest before and after a night drive." },
  ],
  related: ["innova-crysta-cab-service", "ertiga-cab-service", "kia-carens-cab-service", "tempo-traveller-for-family-trips", "luxury-tempo-traveller-on-rent"],
  conclusion:
    "A 7 seater Innova Crysta is made for six people who want to travel in one car with real comfort. Count your people and bags first. Up to six, book the Crysta. From seven, ask for a 9 seater Tempo Traveller and keep the group together.",
}
