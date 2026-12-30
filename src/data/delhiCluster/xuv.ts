import type { DelhiClusterPage } from "./types"
import { carLocalTable, est, CAR_LOCAL, CAR_OUT, inr, WA } from "./rates"

const S = CAR_OUT.suv
const C = CAR_OUT.crysta
const CR = CAR_LOCAL[3]

export const xuvRental: DelhiClusterPage = {
  slug: "xuv-car-rental",
  group: "car",
  main: { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  keyword: "SUV and XUV Car Rental in Delhi",
  secondary: ["XUV 700 on Rent in Delhi", "SUV on Rent in Delhi", "SUV Taxi", "SUV Cab", "XUV700 Rental", "XUV 500 on Rent", "Book SUV for Outstation", "SUV Taxi to Airport"],
  label: "XUV Car Rental in Delhi",
  metaTitle: "SUV & XUV 700 on Rent in Delhi with Driver | Go India Cab",
  metaDescription:
    "Need an SUV on rent in Delhi with driver? Ask for a Mahindra XUV700 on request, or book an Innova Crysta at ₹16/km or Ertiga at ₹14/km. Compare fares.",
  h1: "SUV and XUV Car Rental in Delhi with Driver",
  intro: [
    "Hills, long highways, heavy bags or parents who find low cars hard to get into: these are good reasons to choose a bigger vehicle. An **SUV taxi** gives you a higher seat and more room than a sedan.",
    "**Go India Cab** has two ways to help. The **Innova Crysta at ₹16 per km** and the **Ertiga at ₹14 per km** have published fares. A **Mahindra XUV700** is arranged on request, with the exact model, photos and fare sent to you before you confirm.",
  ],
  image: {
    src: "/guest-photos/family-with-white-innova-crysta-in-pine-forest.jpg",
    alt: "Family of four with a white Toyota Innova Crysta taxi in a pine forest",
    caption: "Car in the photo: Toyota Innova Crysta, ₹16 per km outstation",
    width: 1600,
    height: 1200,
  },
  facts: [
    ["Mahindra XUV", "On request"],
    ["Innova Crysta", "₹16/km"],
    ["Ertiga", "₹14/km"],
    ["Driver", "Always included"],
  ],
  sections: [
    {
      h2: "Can you get an XUV 700 on rent in Delhi with a driver?",
      blocks: [
        { t: "p", text: "Yes, **on request**. The Mahindra XUV700 is not in our regular fleet list, so we check for a car on your date and send a written fare. If none is free, we tell you before you pay and offer the closest car with a published rate." },
        {
          t: "table",
          head: ["Vehicle", "How you book it", "Outstation", "City, 8 hours / 80 km"],
          rows: [
            ["Mahindra XUV700 or XUV500", "On request", "Written quote", "Written quote"],
            ["[Innova Crysta](/delhi/innova-crysta-cab-service)", "Direct booking", `₹${C}/km`, inr(CR.p80)],
            ["[Kia Carens](/delhi/kia-carens-cab-service)", "Direct booking, fewer cars", `₹${S}/km`, "Written quote"],
            ["[Maruti Ertiga](/delhi/ertiga-cab-service)", "Direct booking", `₹${S}/km`, inr(CAR_LOCAL[1].p80)],
          ],
          caption: "Driver allowance, tolls, parking, state tax and GST are extra unless your quote includes them.",
        },
      ],
    },
    {
      h2: "XUV or SUV: what is the difference?",
      blocks: [
        { t: "p", text: "People often use the two words for the same thing. **SUV** is a type of car: tall, with a high seat and more ground clearance. **XUV** is a name Mahindra gives to its own SUVs, such as the XUV700." },
        { t: "p", text: "The Innova Crysta, Ertiga and Carens are strictly called MPVs, or people carriers. They are built around seats and luggage more than a tough look. Most taxi companies still list them under \"SUV cab\", because they do the same job for a family." },
        { t: "p", text: "This matters when you book. If your message says only \"SUV\", you may get any of these cars. If you want a Mahindra, write the model name." },
      ],
    },
    {
      h2: "Which XUV models can you ask for?",
      blocks: [
        {
          t: "table",
          head: ["Model", "Seats", "Good to know"],
          rows: [
            ["XUV700", "5 or 7, by variant", "The newer design, with a wide cabin and a strong engine"],
            ["XUV500", "7", "An older model that is no longer made, so check the car's age and photos"],
          ],
        },
        { t: "p", text: "One seat always belongs to the driver. A five-seat XUV700 therefore takes four passengers, and a seven-seat car takes six." },
        { t: "note", text: "Sunroof, seat cooling and driver-assist features come only on some variants. Ask about the ones you care about, since the name XUV700 alone does not promise them." },
      ],
    },
    {
      h2: "How many people and bags fit in an XUV?",
      photo: { src: "/guest-photos/friends-with-snack-basket-innova-crysta-hill-trip.jpg", width: 1400, height: 1050, caption: "Guests on a hill trip, with their snack basket", alt: "Group of six people with a snack basket in front of a white taxi at a hill hotel" },
      blocks: [
        { t: "p", text: "Think about bags before seats. When the third row is open, the boot has room for little more than backpacks. Fold it and you get a deep, wide space for suitcases." },
        { t: "p", text: "Four adults with luggage are very comfortable. Five can manage well. Six people fit only with soft bags, and the last row is best kept for children or short drives." },
        { t: "p", text: "For six adults with suitcases, an Innova Crysta is the more sensible choice. It has a better last row, and a roof carrier can be requested." },
        {
          t: "table",
          head: ["Your group", "Our suggestion"],
          rows: [
            ["2 to 4 people with large bags", "XUV700 or Innova Crysta"],
            ["5 people with medium bags", "Innova Crysta"],
            ["6 people with small bags", "Ertiga or Innova Crysta"],
            ["6 people with large bags", "Innova Crysta with a carrier"],
            ["8 people or more", "[9 seater Tempo Traveller](/9-seater-tempo-traveller-in-delhi)"],
          ],
        },
      ],
    },
    {
      h2: "What decides the XUV700 rental fare?",
      blocks: [
        { t: "p", text: "We do not print a rate that we may not be able to honour. An XUV fare depends on five things, and your quote covers each of them." },
        {
          t: "ol",
          items: [
            "**The model and its age.** A recent XUV700 costs more than an old XUV500.",
            "**Your date.** Long weekends and school holidays push prices up.",
            "**The distance.** Outstation trips are charged per km, both ways.",
            "**The number of days.** A minimum distance may apply for each day.",
            "**Where the car starts.** If it comes from far away, that running may be added.",
          ],
        },
        { t: "p", text: "Compare the quote with an Innova Crysta on the same route. If the difference is large and you need space more than a Mahindra badge, the Crysta is better value." },
      ],
    },
    {
      h2: "SUV taxi fares from Delhi on popular routes",
      blocks: [
        { t: "p", text: "Use these figures to plan your budget. They cover the round-trip kilometres in our two published classes." },
        {
          t: "table",
          head: ["Round trip from Delhi", "Distance", `Ertiga, ₹${S}/km`, `Crysta, ₹${C}/km`],
          rows: [
            ["[Agra](/delhi-to-agra-cab-service)", "about 460 km", est(460, S), est(460, C)],
            ["[Jaipur](/delhi-to-jaipur-cab)", "about 560 km", est(560, S), est(560, C)],
            ["[Mussoorie](/delhi-to-mussoorie-cab-service)", "about 580 km", est(580, S), est(580, C)],
            ["[Nainital](/delhi-to-nainital-cab-service)", "about 580 km", est(580, S), est(580, C)],
            ["[Shimla](/delhi-to-shimla-cab)", "about 700 km", est(700, S), est(700, C)],
            ["[Manali](/delhi-to-manali-cab)", "about 1,080 km", est(1080, S), est(1080, C)],
          ],
          caption: "Rounded to the nearest ₹100. Sightseeing distance, driver allowance, tolls, parking and taxes are extra.",
        },
        { t: "p", text: `On the Shimla trip, the bigger car costs ${inr(700 * (C - S))} more in kilometres. Shared by five people, that is ${inr((700 * (C - S)) / 5)} each.` },
      ],
    },
    {
      h2: "XUV700 or Innova Crysta: which one for your trip?",
      blocks: [
        {
          t: "table",
          head: ["Compare", "Mahindra XUV700", "Toyota Innova Crysta"],
          rows: [
            ["Best for", "3 to 5 people who enjoy a modern SUV", "5 or 6 people with luggage"],
            ["Front and middle seats", "Wide and modern", "Large and very comfortable"],
            ["Last row", "Better for children", "Works for adults"],
            ["Ride on broken roads", "Firm and steady", "Soft and settled"],
            ["Getting one at short notice", "Difficult", "Much easier"],
            ["Fare", "On quote", `₹${C}/km, published`],
          ],
        },
        { t: "p", text: "Choose the XUV700 when the car itself is part of the fun and your group is small. Choose the Crysta when the trip is long, the car is full or the date is fixed and cannot move." },
        { t: "p", text: "If you want something more premium for a guest or a business visit, look at [luxury car rental in Delhi](/delhi/luxury-car-rental)." },
      ],
    },
    {
      h2: "Do you really need an SUV for the hills?",
      blocks: [
        { t: "p", text: "Not always. The main roads to Shimla, Mussoorie, Nainital and Manali are paved, and small cars use them every day. An SUV helps in three cases: you have many bags, your hotel is at the end of a rough lane, or someone in the group gets tired easily." },
        { t: "p", text: "High ground clearance is useful on broken patches and in shallow water. It does not help on ice. Most SUVs used as taxis drive only two wheels, so fresh snow can stop them like any other car." },
        { t: "p", text: "In some snow areas, local rules ask tourists to change to a local 4x4 for the last part. Keep money aside for this in January and February. For routes and road conditions, see our [Delhi to Himachal taxi](/taxi/delhi-to-himachal-taxi-service) page." },
      ],
    },
    {
      h2: "A four-day Shimla plan by SUV",
      blocks: [
        { t: "p", text: "Shimla is about 350 km from Delhi. The last 90 km, after Kalka, is all bends, so the drive takes longer than the distance suggests." },
        {
          t: "ol",
          items: [
            "**Day 1:** start by 5:30 am, breakfast near Karnal, lunch around Parwanoo and reach Shimla by 3:00 pm.",
            "**Day 2:** Kufri in the morning, then the Ridge and Mall Road on foot.",
            "**Day 3:** Mashobra and Naldehra, with an easy evening at the hotel.",
            "**Day 4:** leave after breakfast, stop at Kasauli if time allows, and reach Delhi at night.",
          ],
        },
        { t: "p", text: `With about 100 km of local running, plan for 800 km. That is ${inr(800 * S)} in an Ertiga or ${inr(800 * C)} in a Crysta, before allowance, tolls and parking. Cars are not allowed on Mall Road, so ask your hotel where the taxi should stop and how your bags will reach the room.` },
      ],
    },
    {
      h2: "Rajasthan by SUV: a five-day family route",
      blocks: [
        { t: "p", text: "Bigger cars are not only for mountains. On a Rajasthan tour you cover long, straight distances, and the extra space is welcome when shopping bags join the suitcases." },
        {
          t: "table",
          head: ["Day", "Plan", "Drive"],
          rows: [
            ["1", "Delhi to Jaipur, evening at Hawa Mahal", "about 280 km"],
            ["2", "Amber Fort, City Palace and local markets", "local running"],
            ["3", "Jaipur to Pushkar through Ajmer", "about 150 km"],
            ["4", "Pushkar lake and temple, back to Jaipur by evening", "about 150 km"],
            ["5", "Jaipur to Delhi with a lunch stop", "about 280 km"],
          ],
        },
        { t: "p", text: `Add about 90 km for local visits and the tour comes to 950 km. The kilometre cost is ${inr(950 * S)} in an Ertiga and ${inr(950 * C)} in a Crysta. Five days of driver allowance, tolls and parking are added to this.` },
        { t: "p", text: "October to March is the pleasant season. In May, do your sightseeing before 11:00 am and keep the hot afternoon for the drive, when the AC is running anyway." },
      ],
    },
    {
      h2: "Is an SUV comfortable for elderly parents?",
      blocks: [
        { t: "p", text: "Usually yes, but height can work both ways. A seat at hip level is easy to slide into. A seat that is too high needs a climb, and that is hard on weak knees. The Ertiga and Carens sit lower than an XUV700, so they may suit some parents better." },
        {
          t: "ol",
          items: [
            "Give them the middle row, beside the door that opens on the footpath side.",
            "Carry a small, firm stool if the step feels high.",
            "Keep a neck pillow and a light shawl within reach.",
            "Stop every ninety minutes, even if nobody asks.",
            "Keep the last row for luggage or for younger travellers.",
          ],
        },
        { t: "p", text: "If a parent uses a wheelchair, tell us whether it folds. A folded chair takes about the space of one large suitcase." },
      ],
    },
    {
      h2: "When are SUVs hardest to find in Delhi?",
      blocks: [
        { t: "p", text: "Demand is not equal through the year. In these weeks, larger cars are booked first and quotes on request go up." },
        {
          t: "table",
          head: ["Period", "Why it is busy", "Book this early"],
          rows: [
            ["Mid-May to June", "School holidays and hill trips", "2 to 3 weeks"],
            ["Dussehra and Diwali", "Family visits and short tours", "2 weeks"],
            ["24 December to 2 January", "New Year travel to the hills and Rajasthan", "3 weeks"],
            ["Any long weekend", "Everyone leaves on the same evening", "10 days"],
          ],
        },
        { t: "p", text: "A small change helps a lot. Leaving on Friday morning in place of Friday evening gives you a better choice of cars and a shorter queue at the toll plaza." },
      ],
    },
    {
      h2: "SUV on rent in Delhi for a day in the city",
      blocks: [
        { t: "p", text: "A day package is easy to understand: a set number of hours and kilometres, with a rate for anything above that. These are our published packages for bigger cars." },
        carLocalTable(["Maruti Ertiga", "Toyota Innova", "Innova Crysta", "Innova Hycross"], "Tolls, parking, night charges, state tax and GST are extra. An XUV package is quoted separately."),
        { t: "p", text: "In Delhi traffic, eight hours usually covers four or five stops. If you plan to go from Dwarka to Noida and back, choose the 10-hour package from the start. It costs less than adding extra hours and kilometres later." },
      ],
    },
    {
      h2: "SUV taxi to and from Delhi airport",
      blocks: [
        { t: "p", text: "Bags are the usual reason people book an SUV taxi to the airport. A family of four coming from abroad may carry eight check-in bags, which no sedan can take. Tell us the number of large bags, not only the number of people." },
        {
          t: "ol",
          items: [
            "Send the flight number, terminal and landing time.",
            "Say how many large bags, cabin bags and prams you have.",
            "Switch your phone on after landing and call the driver when your bags arrive.",
            "Meet at the pickup lane given to you, since cars cannot wait there for long.",
          ],
        },
        { t: "p", text: "Parking and airport entry fees are charged as per the receipt. Read about terminals and pickup points on our [airport taxi in Delhi](/airport-taxi-in-delhi) page." },
      ],
    },
    {
      h2: "Book an SUV for outstation travel: what to send us",
      blocks: [
        { t: "p", text: "A full message gets a correct fare the first time. Copy this list and fill it in." },
        {
          t: "ol",
          items: [
            "Pickup address and the time you want to leave.",
            "Every place you plan to visit, in order.",
            "Return date and the rough time you want to be back.",
            "Number of adults, children and bags.",
            "Car wanted, such as \"XUV700 only\" or \"any SUV\".",
            "A second choice if the first car is not free.",
          ],
        },
        { t: "p", text: "Call **+91-9792-000-555** or send it on [WhatsApp](" + WA + "). For an XUV, please write to us at least a week before the trip." },
      ],
    },
    {
      h2: "Seven checks before you pay an advance for an XUV",
      blocks: [
        { t: "p", text: "XUV rentals attract many vague offers online. These checks protect you with any company, including ours." },
        {
          t: "ol",
          items: [
            "Ask for recent photos of the actual car, inside and outside.",
            "Confirm that it is a taxi with a yellow number plate.",
            "Get the seat layout in writing, five or seven seats.",
            "Ask for the per km rate and the minimum distance per day.",
            "See tolls, parking, state tax and night charges on separate lines.",
            "Ask which car you will get if this one breaks down.",
            "Read the cancellation terms before you send money.",
          ],
        },
        { t: "p", text: "Be careful with a price far below the others. Either something is missing from the quote, or a different car will arrive at your door." },
      ],
    },
    {
      h2: "XUV with driver or self drive?",
      blocks: [
        { t: "p", text: "Many people searching for an XUV on rent want to drive it themselves. We do not offer self-drive cars. Every booking comes with a driver, and for a long trip that has real benefits." },
        {
          t: "table",
          head: ["Point", "With our driver", "Self drive"],
          rows: [
            ["Money paid first", "A booking advance may apply", "A security deposit is usual"],
            ["Tired after a long day", "You can sleep on the way", "You must keep driving"],
            ["Parking in crowded places", "The driver stays with the car", "You look for a space"],
            ["Privacy", "A driver is with you", "Only your group"],
            ["Hill driving", "Done by a regular driver", "Needs experience"],
          ],
        },
        { t: "p", text: "If driving is the reason for your holiday, self drive will suit you more. If you want to look out of the window, take a driver." },
      ],
    },
    {
      h2: "SUV cabs for business visits",
      blocks: [
        { t: "p", text: "Factory visits in Manesar, Bhiwadi and Greater Noida often include rough service roads. A taller car keeps the ride smooth, and three or four colleagues can sit with laptops and samples." },
        { t: "p", text: "For visiting clients, share the guest's name and flight, the full day plan and one contact in your office. Send the GST details before the trip if you need a tax invoice. When several cars are needed on one day, we can plan sedans and SUVs together, so senior guests and staff arrive at the same time." },
      ],
    },
    {
      h2: "How to spend less on an SUV trip",
      blocks: [
        {
          t: "ol",
          items: [
            "Travel from Monday to Thursday if you can. More cars are free.",
            "Accept \"any SUV\" when the model is not important.",
            "Keep the route in a loop, so you do not drive the same road twice.",
            "Book a hotel close to the sights to cut local running.",
            "Four people with light bags can take a [sedan at ₹11 per km](/delhi/sedan-car-rental).",
          ],
        },
        { t: "p", text: `The last point saves the most. On a 560 km Jaipur trip, a sedan costs ${inr(560 * CAR_OUT.sedan)} in kilometres against ${inr(560 * C)} for a Crysta. We would rather tell you this than sell you a car you do not need.` },
      ],
    },
    {
      h2: "Why book your SUV with Go India Cab?",
      blocks: [
        {
          t: "ol",
          items: [
            "**Clear answers.** If an XUV is not free, we say so.",
            "**Published fares.** Ertiga and Crysta rates are on this page.",
            "**No surprise model.** The car's name is written in your quote.",
            "**Support on the road.** You can reach us by phone at any hour.",
          ],
        },
        { t: "p", text: "We pick up across Delhi, [Gurgaon](/taxi-service-in-gurgaon), [Noida](/popular-routes/cab-service-in-noida), Ghaziabad and Faridabad. See all cars on our [cab service in Delhi](/cab-service-in-delhi) page, or read more [about us](/about-us)." },
      ],
    },
  ],
  faqs: [
    { question: "Can I get an XUV 700 on rent in Delhi?", answer: "Yes, on request and with a driver. We check for a car on your date and send the model, photos and fare in writing." },
    { question: "What is the XUV700 rent per day in Delhi?", answer: "It is given on quote, since it depends on the model, date and distance. For comparison, an Innova Crysta is ₹3,500 for 8 hours / 80 km." },
    { question: "What is the SUV taxi price per km from Delhi?", answer: "₹14 per km for an Ertiga and ₹16 per km for an Innova Crysta on outstation trips. Tolls, parking, driver allowance and taxes are extra." },
    { question: "Do you give an XUV for self drive?", answer: "No. All our cars come with a driver." },
    { question: "How many passengers can sit in an XUV700 taxi?", answer: "Six in a seven-seat car and four in a five-seat car, as one seat is for the driver. With luggage, four or five people are comfortable." },
    { question: "Is an XUV500 still available on rent?", answer: "Sometimes, on request. It is an older model that is no longer made, so ask for photos and the year of the car." },
    { question: "Is XUV700 better than Innova Crysta for a family?", answer: "For four people, both are good. For five or six people with luggage, the Innova Crysta is better because its last row and boot are more useful." },
    { question: "Which SUV is best for Manali from Delhi?", answer: "An Innova Crysta suits most families, as it is comfortable on a long drive and easy to book. An XUV700 is a good choice for a smaller group." },
    { question: "Can an SUV taxi drive in snow?", answer: "Not safely in fresh snow or on ice. You may need a local 4x4 for the last part in January and February." },
    { question: "What is the SUV fare from Delhi to Shimla and back?", answer: "About ₹9,800 in an Ertiga and ₹11,200 in an Innova Crysta for 700 km. Local running and road costs are extra." },
    { question: "Can I book an SUV taxi to Delhi airport?", answer: "Yes. Send the terminal, flight number and number of bags. Parking and entry fees are charged as per the receipt." },
    { question: "How early should I book an XUV?", answer: "At least a week before, and two weeks before for long weekends. An Ertiga or Crysta can often be arranged sooner." },
    { question: "What happens if no XUV is free on my date?", answer: "We tell you before you pay and offer an Innova Crysta, Kia Carens or Ertiga, or another date." },
    { question: "Can I see the car before booking?", answer: "Ask us for photos of the car. For an XUV booking, we send them with the quote." },
    { question: "Is the car in the main photo an XUV?", answer: "No. It is a Toyota Innova Crysta, which we offer at ₹16 per km for outstation trips." },
  ],
  related: ["innova-crysta-cab-service", "kia-carens-cab-service", "ertiga-cab-service", "luxury-car-rental", "sedan-car-rental"],
  conclusion:
    "For an XUV700, contact us early and ask for the model, photos and fare in writing. For a fixed rate and quick confirmation, take an Innova Crysta at ₹16 per km or an Ertiga at ₹14 per km. Tell us your people, bags and route, and we will help you pick the right SUV.",
}
