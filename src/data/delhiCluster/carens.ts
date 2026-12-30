import type { DelhiClusterPage } from "./types"
import { carLocalTable, est, CAR_LOCAL, CAR_OUT, inr, WA } from "./rates"

const R = CAR_OUT.suv
const E = CAR_LOCAL[1]
const C = CAR_LOCAL[3]

export const carensCab: DelhiClusterPage = {
  slug: "kia-carens-cab-service",
  group: "car",
  main: { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  keyword: "Kia Carens Taxi in Delhi",
  secondary: ["Kia Carens Taxi Price Per Km", "Kia Carens Cab", "Kia Carens on Rent in Delhi", "Kia Carens Per Km Rate", "Carens Taxi", "SUV Car on Rent in Delhi with Driver"],
  label: "Kia Carens Cab Service in Delhi",
  metaTitle: "Kia Carens Taxi in Delhi | Price Per Km ₹14 with Driver",
  metaDescription:
    "Book a Kia Carens taxi in Delhi with driver at ₹14 per km for outstation trips. Three rows, up to 6 passengers. See route costs, seats and luggage space.",
  h1: "Kia Carens Taxi in Delhi for Family Road Trips",
  intro: [
    "Want three rows of seats, but in a cabin that feels newer than the usual taxi? A **Kia Carens cab** gives you wide seats, a quiet ride and big windows, at the same outstation rate as an Ertiga.",
    "**Go India Cab** offers the Kia Carens on rent in Delhi with a driver at **₹14 per km** for outstation trips. City packages are quoted for your date. We have fewer of these cars than Ertigas, so ask for one early.",
  ],
  image: { src: "/white-kia-carens-taxi-delhi.webp", alt: "White Kia Carens three-row car with a yellow taxi number plate", width: 860, height: 540 },
  facts: [
    ["Car", "Kia Carens"],
    ["Passengers", "Up to 6"],
    ["Outstation", "₹14/km"],
    ["City package", "Written quote"],
  ],
  sections: [
    {
      h2: "What is the Kia Carens taxi price per km?",
      blocks: [
        { t: "p", text: "The Kia Carens taxi price is **₹14 per km** for outstation trips from Delhi. It is billed on the total distance, including the return. Driver allowance, tolls, parking, state tax and GST are added separately unless your quote says they are included." },
        {
          t: "table",
          head: ["Type of booking", "Kia Carens fare"],
          rows: [
            ["Outstation round trip", `₹${R} per km`],
            ["One-way drop", "Fixed fare by route, on request"],
            ["City package, 8 or 10 hours", "Written quote for your date"],
            ["Airport transfer", "Fare on request"],
          ],
          caption: "Night charges can apply. The hours and amount are given in your quote.",
        },
        { t: "p", text: "Two cars in our fleet share this rate: the Carens and the [Ertiga](/delhi/ertiga-cab-service). You do not pay more per kilometre for the newer cabin." },
      ],
    },
    {
      h2: "Kia Carens per km rate worked out for real routes",
      blocks: [
        { t: "p", text: "Here is what ₹14 per km means on the road. The last column shares the cost among five people." },
        {
          t: "table",
          head: ["From Delhi to", "Round trip", "Km cost", "Each of 5 people"],
          rows: [
            ["[Vrindavan](/delhi-to-vrindavan-cab-service)", "about 380 km", est(380, R), inr(Math.round((380 * R) / 5))],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "about 440 km", est(440, R), inr(Math.round((440 * R) / 5))],
            ["[Agra](/delhi-to-agra-cab-service)", "about 460 km", est(460, R), inr(Math.round((460 * R) / 5))],
            ["[Jaipur](/delhi-to-jaipur-cab)", "about 560 km", est(560, R), inr(Math.round((560 * R) / 5))],
            ["[Mussoorie](/delhi-to-mussoorie-cab-service)", "about 580 km", est(580, R), inr(Math.round((580 * R) / 5))],
            ["[Nainital](/delhi-to-nainital-cab-service)", "about 580 km", est(580, R), inr(Math.round((580 * R) / 5))],
            ["[Amritsar](/delhi-to-amritsar-cab-service)", "about 900 km", est(900, R), inr(Math.round((900 * R) / 5))],
          ],
          caption: "Trip totals are rounded. Local running, allowance, tolls, parking and taxes are extra.",
        },
        { t: "p", text: "For longer tours, a minimum distance per day may be used for billing. Ask about it if you plan rest days without much driving." },
      ],
    },
    {
      h2: "How many seats does a Kia Carens cab have?",
      blocks: [
        { t: "p", text: "The Carens is made in two layouts, and it is worth knowing which one you will get." },
        {
          t: "table",
          head: ["Layout", "Middle row", "Passengers with a driver"],
          rows: [
            ["7 seats", "Bench for three", "6"],
            ["6 seats", "Two separate captain chairs", "5"],
          ],
        },
        { t: "p", text: "Captain chairs are lovely for grandparents, since each person has an armrest and a clear path to the back. The bench is better when you need to carry six. If your group is exactly six people, write that in the booking message and we will check the layout." },
        { t: "note", text: "Seven passengers cannot travel in any Carens taxi, because one seat is used by the driver. Look at a [9 seater Tempo Traveller](/9-seater-tempo-traveller-in-delhi) instead, or compare options on our [7 seater cab](/delhi/7-seater-innova-crysta-rental) page." },
      ],
    },
    {
      h2: "What is it like inside a Carens on a long drive?",
      blocks: [
        { t: "p", text: "Most guests notice the space in the middle row first. The car has a long wheelbase, so knees are not pressed against the front seat. The floor is almost flat and the windows are large, which helps children who feel sick when they cannot see out." },
        { t: "p", text: "The seats are higher than in a sedan. Older guests can sit down without bending much, and they can get up without pulling on the door. Cool air reaches the back through separate vents, a real help in May and June." },
        { t: "p", text: "The last row is a fair place for two children or two adults on a short run. For a full day, keep adults out of it or swap seats at every stop. That advice is the same for every car of this size." },
        { t: "note", text: "Charging ports, sunroof and roof vents change with the variant and year. If you need a certain feature, ask for photos of the car before you confirm." },
      ],
    },
    {
      h2: "How much luggage can you carry?",
      photo: { src: "/guest-photos/family-with-suitcase-snack-basket-from-driver.jpg", width: 1200, height: 1600, caption: "A snack basket for the family before the trip", alt: "Go India Cab team member handing a snack basket to a family of four standing with a suitcase" },
      blocks: [
        { t: "p", text: "With all three rows in use, the boot takes only soft bags and a few small items. Fold the last row and the space changes completely. Three to four medium suitcases then fit behind the middle row." },
        { t: "p", text: "Four people with check-in bags are the sweet spot for this car. Five people can manage if one side of the last row is folded. Six people should travel with backpacks." },
        { t: "p", text: "Count odd items as well. A pram, a cricket kit, a guitar or a folded walker can take the place of a suitcase. A quick photo of all your luggage on WhatsApp answers the question better than a long description." },
        { t: "p", text: "For six people with full suitcases, we suggest an [Innova Crysta](/delhi/innova-crysta-cab-service) with a carrier, or two cars." },
      ],
    },
    {
      h2: "Kia Carens or Ertiga: which taxi should you pick?",
      blocks: [
        { t: "p", text: "Same rate, same number of passengers, different feel. The table shows where they part ways." },
        {
          t: "table",
          head: ["Compare", "Kia Carens", "Maruti Ertiga"],
          rows: [
            ["Outstation rate", `₹${R}/km`, `₹${R}/km`],
            ["Passengers", "5 or 6, by layout", "Up to 6"],
            ["Cabin", "Wider and more modern", "Simple and practical"],
            ["Usual fuel", "Petrol or diesel", "CNG or petrol"],
            ["City package", "On quote", `${inr(E.p80)} (8 hours / 80 km)`],
            ["Easy to get at short notice?", "Less often", "Yes"],
          ],
        },
        { t: "p", text: "Pick the Carens if comfort on the highway is your main concern and you can book a few days ahead. Pick the Ertiga if you are booking for tomorrow, or if you want a published city package." },
        { t: "p", text: "Fuel can decide it too. A car without a gas cylinder keeps its full boot, so a petrol or diesel Carens is useful when four people carry four bags." },
      ],
    },
    {
      h2: "Is it worth moving up to an Innova Crysta?",
      blocks: [
        {
          t: "table",
          head: ["Trip", "Carens km cost", "Crysta km cost", "Difference"],
          rows: [
            ["Agra return, 460 km", inr(460 * R), inr(460 * CAR_OUT.crysta), inr(460 * (CAR_OUT.crysta - R))],
            ["Jaipur return, 560 km", inr(560 * R), inr(560 * CAR_OUT.crysta), inr(560 * (CAR_OUT.crysta - R))],
            ["Amritsar return, 900 km", inr(900 * R), inr(900 * CAR_OUT.crysta), inr(900 * (CAR_OUT.crysta - R))],
          ],
        },
        { t: "p", text: "The Crysta is heavier, so it feels calmer on broken roads and long climbs. It also has a more useful third row. For two days on a good highway, most families are happy in a Carens and keep the difference for food or an upgrade at the hotel." },
        { t: "p", text: `In the city, a Crysta is ${inr(C.p80)} for 8 hours / 80 km. If you only want something smart for a guest, also see [luxury car rental in Delhi](/delhi/luxury-car-rental).` },
      ],
    },
    {
      h2: "Kia Carens on rent in Delhi for a city day",
      blocks: [
        { t: "p", text: "We do not publish a fixed city fare for the Carens, since the cars are fewer and the price depends on the date. The Ertiga package below gives you a fair idea of this class of car. Your Carens fare will come in writing." },
        carLocalTable(["Maruti Ertiga"], "Ertiga package, shown only for reference. The Carens fare is confirmed in your quote."),
        { t: "p", text: "Good uses for a city day are a Delhi tour with parents, visits to several relatives, a school admission day or a hospital check-up with family. Share the full list of stops, and we will tell you whether 8 hours is enough." },
      ],
    },
    {
      h2: "Delhi airport pickup in a Kia Carens",
      blocks: [
        { t: "p", text: "Four people coming home with suitcases fit nicely in a Carens with the last row folded. Tell us the flight number, terminal, number of bags and whether a child seat is coming with you." },
        { t: "p", text: "Keep the pickup simple. Collect all bags, use the washroom, and then call the driver to the pickup lane. Cars cannot wait there for long, and extra rounds through the airport add parking slips." },
        { t: "p", text: "If a Carens is not free for your landing time, we will offer an Ertiga or a Crysta before you confirm. More on transfers is on our [airport taxi in Delhi](/airport-taxi-in-delhi) page." },
      ],
    },
    {
      h2: "A two-day Mussoorie plan in a Carens",
      blocks: [
        { t: "p", text: "Mussoorie is close enough for a weekend and high enough to feel like a holiday. The distance is about 290 km each way." },
        {
          t: "ol",
          items: [
            "**Saturday, 5:00 am:** leave Delhi before the Meerut traffic builds up.",
            "**8:00 am:** breakfast on the highway.",
            "**12:00 pm:** reach Dehradun and have an early lunch before the climb.",
            "**2:00 pm:** check in at Mussoorie, then walk on Mall Road in the evening.",
            "**Sunday, 7:00 am:** Lal Tibba or Company Garden, then breakfast.",
            "**11:30 am:** start back, with one long stop on the way.",
            "**7:30 pm:** reach Delhi.",
          ],
        },
        { t: "p", text: `The kilometre cost is about ${est(580, R)}, or close to ${inr(Math.round((580 * R) / 5 / 10) * 10)} each for five people. Tolls, hotel parking and two days of driver allowance are extra. Mall Road is closed to cars in the evening, so choose a hotel with its own parking space.` },
      ],
    },
    {
      h2: "Delhi, Agra and Jaipur in one Carens tour",
      blocks: [
        { t: "p", text: "The three-city loop is about 750 km before local sightseeing. It suits this car well, because every road is a good highway and you spend several hours in the seat each day." },
        {
          t: "table",
          head: ["Day", "Drive", "Main stops"],
          rows: [
            ["1", "Delhi to Agra, about 230 km", "Agra Fort, sunset at Mehtab Bagh"],
            ["2", "Agra to Jaipur, about 240 km", "Taj Mahal at sunrise, Fatehpur Sikri on the way"],
            ["3", "Jaipur local", "Amber Fort, City Palace, Jantar Mantar, bazaars"],
            ["4", "Jaipur to Delhi, about 280 km", "Relaxed start, lunch on the highway"],
          ],
        },
        { t: "p", text: `With about 100 km of local running, the total comes to 850 km. At ₹14 per km that is **${inr(850 * R)}** for the car, or ${inr(Math.round((850 * R) / 5))} each for five people. Allowance for four days, tolls and parking are added. Do not start on a day that puts the Taj Mahal visit on a Friday, since it is closed.` },
        { t: "p", text: "Routes of three to six days are explained on our [Golden Triangle taxi](/golden-triangle-taxi) page." },
      ],
    },
    {
      h2: "Best months for a family trip from Delhi",
      blocks: [
        {
          t: "table",
          head: ["Months", "Good choices", "Keep in mind"],
          rows: [
            ["October to November", "Jaipur, Agra, Rishikesh", "Diwali week is busy and cars go early"],
            ["December to January", "Jaipur, Udaipur", "Fog near Delhi, so start after sunrise"],
            ["February to March", "Almost every route", "Holi crowds in Mathura and Vrindavan"],
            ["April to June", "Mussoorie, Nainital, Shimla", "School holidays, slow traffic on hill roads"],
            ["July to September", "Udaipur, Agra on dry days", "Landslides can close hill roads"],
          ],
        },
        { t: "p", text: "A trip from Tuesday to Thursday is easier in any month. Hotels cost less, roads are lighter, and there is a better chance that a Carens is free." },
      ],
    },
    {
      h2: "Taking parents on a temple trip",
      blocks: [
        { t: "p", text: "Elders ask for three things: an easy seat, clean stops and no hurry. A Carens covers the first. Good planning covers the other two." },
        {
          t: "table",
          head: ["Destination", "One way", "Suggested plan"],
          rows: [
            ["[Vrindavan](/delhi-to-vrindavan-cab-service)", "about 190 km", "One day, start before 6:00 am"],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "about 220 km", "Two days, with the evening aarti"],
            ["[Katra for Vaishno Devi](/delhi-to-katra-cab-service)", "about 630 km", "Four days, with a halt on the way"],
            ["[Ayodhya](/delhi-to-ayodhya-cab-service)", "about 690 km", "Three days, with a halt in Lucknow"],
          ],
        },
        { t: "p", text: "Put parents in the middle row and carry their medicines in the cabin. Ask the driver to stop near ramps where possible. Temples often have wheelchair help at the main gate, but it is better to call them a day before." },
        { t: "p", text: "Do not drive to Katra or Ayodhya in one stretch with elders. Twelve hours in any car is tiring, and the driver needs rest as well." },
      ],
    },
    {
      h2: "Can a Kia Carens handle hill roads?",
      blocks: [
        { t: "p", text: "Yes, on the regular tourist roads. Mussoorie, Nainital, Shimla and Kasauli are all fine in normal weather. The car is stable on bends and has enough power for five people with bags." },
        { t: "p", text: "It is not an off-road vehicle. It has front-wheel drive and normal road tyres, so snow, slush and stony tracks are outside its job. In January, check the forecast for Shimla and Mussoorie before you leave." },
        { t: "p", text: "For Manali and beyond, think about daily hours and not only distance. Ten hours a day on winding roads is easier in a Crysta. Our [Delhi to Himachal taxi](/taxi/delhi-to-himachal-taxi-service) page lists routes and driving times." },
      ],
    },
    {
      h2: "Travelling with small children: useful tips",
      blocks: [
        {
          t: "ol",
          items: [
            "Bring your own child seat and tell us, as it takes one full place.",
            "Keep the first stop within ninety minutes. Children settle after that.",
            "Carry window shades for the afternoon sun.",
            "Give light food before hill sections and keep a few paper bags handy.",
            "Use the child locks on the rear doors.",
            "Pack one toy that makes no sound. The driver will thank you.",
          ],
        },
        { t: "p", text: "If your child sleeps on the way, plan the longest highway stretch just after lunch. You gain two calm hours without trying." },
      ],
    },
    {
      h2: "How to be sure you get a Carens",
      blocks: [
        { t: "p", text: "Many taxi quotes say \"SUV\" and leave the model open. That is fine if any three-row car will do. If you want a Carens, follow these steps." },
        {
          t: "ol",
          items: [
            "Write \"Kia Carens only\" in your first message.",
            "Ask us to confirm the layout, 6 or 7 seats.",
            "Book five to seven days ahead for weekends and ten days for holidays.",
            "Agree on a second choice in case of a breakdown.",
            "Check the car number the evening before the trip.",
          ],
        },
        { t: "p", text: "We tell you openly when a Carens is not free. You can then take an Ertiga at the same outstation rate, move to a Crysta, or change the date." },
      ],
    },
    {
      h2: "What to check when the Carens arrives",
      blocks: [
        {
          t: "ol",
          items: [
            "The number plate matches the one we sent. A taxi has a yellow plate.",
            "The middle row slides or folds, so people can reach the back.",
            "Seat belts work in all three rows.",
            "The last row is up or down, as you asked for your bags.",
            "Air reaches the back seats with the doors closed.",
            "The spare tyre and tools are in the car for long trips.",
            "You have a photo of the kilometre reading.",
          ],
        },
        { t: "p", text: "It takes five minutes. If the car is not what we confirmed, call us before loading the bags. We can solve a problem in Delhi much faster than on a highway at night." },
      ],
    },
    {
      h2: "Kia Carens for office guests and small teams",
      blocks: [
        { t: "p", text: "Companies book this car when a sedan is too tight and a van is too much. Four colleagues can travel with laptop bags and still sit apart. The cabin is quiet enough for a call between Aerocity and Greater Noida." },
        { t: "p", text: "For a client visit, send the guest's name, phone and flight number, along with the name of the person who approves extra hours. This stops delays when a meeting runs long. A GST invoice is available if you share the company details before the trip." },
      ],
    },
    {
      h2: "What makes the final bill higher than expected?",
      blocks: [
        { t: "p", text: "The per km rate is only one part of a road trip. These are the usual reasons a bill grows." },
        {
          t: "ol",
          items: [
            "**Local running at the destination.** Fifty extra km a day adds ₹700.",
            "**Extra nights.** Each one adds a day of driver allowance.",
            "**A detour that was not in the plan.** It adds distance both ways.",
            "**Hotel and monument parking.** Small slips add up over three days.",
            "**Late returns.** Night charges may start after a fixed hour.",
          ],
        },
        { t: "p", text: "Ask for an estimate that already includes local sightseeing. A slightly higher number at the start is better than a surprise at the end." },
      ],
    },
    {
      h2: "Booking a Kia Carens cab step by step",
      blocks: [
        {
          t: "ol",
          items: [
            "Call **+91-9792-000-555** or message us on [WhatsApp](" + WA + ") with \"Carens\" and your travel date.",
            "Add pickup, destination, return date, people and bags.",
            "We check the car and reply with a written fare.",
            "Read the extras: allowance, tolls, parking, tax and night charges.",
            "Confirm, and get the driver's name, phone and car number before pickup.",
          ],
        },
        { t: "p", text: "Pickups are available across Delhi, [Gurgaon](/taxi-service-in-gurgaon), [Noida](/popular-routes/cab-service-in-noida), Ghaziabad and Faridabad, and at all airport terminals and main railway stations." },
      ],
    },
    {
      h2: "Who should choose a different car?",
      blocks: [
        {
          t: "table",
          head: ["Your need", "Better option"],
          rows: [
            ["One to three people, low budget", "[Sedan cab](/delhi/sedan-car-rental) at ₹11/km"],
            ["Booking for the same day", "[Ertiga](/delhi/ertiga-cab-service), as more cars are available"],
            ["Six people with large suitcases", "[Innova Crysta](/delhi/innova-crysta-cab-service)"],
            ["Taller SUV for rough roads", "[XUV rental](/delhi/xuv-car-rental), on request"],
            ["Nine people or more", "[Tempo Traveller for family trips](/delhi/tempo-traveller-for-family-trips)"],
          ],
        },
        { t: "p", text: "We would like you to have the right car more than a certain car. Tell us about the trip and we will say so if a cheaper option does the job." },
      ],
    },
    {
      h2: "Why book your Carens with Go India Cab?",
      blocks: [
        {
          t: "ol",
          items: [
            "**Same rate as the Ertiga.** ₹14 per km, published here.",
            "**Honest availability.** We check the car before we take your booking.",
            "**Written quotes.** Every extra has its own line.",
            "**Help during the trip.** Our phone line is open day and night.",
          ],
        },
        { t: "p", text: "You can meet our team on the [about us](/about-us) page, or see every car and city package on [cab service in Delhi](/cab-service-in-delhi)." },
      ],
    },
  ],
  faqs: [
    { question: "What is the Kia Carens taxi price per km in Delhi?", answer: "₹14 per km for outstation trips. Driver allowance, tolls, parking, state tax and GST are extra unless your quote includes them." },
    { question: "How much is a Kia Carens on rent for one day in Delhi?", answer: "City packages for the Carens are quoted for your date. For reference, our Ertiga package is ₹2,500 for 8 hours / 80 km." },
    { question: "Is a Kia Carens cab a 6 seater or a 7 seater?", answer: "Both layouts exist. The 7 seat car carries six passengers with a driver, and the 6 seat car carries five." },
    { question: "Is the Kia Carens better than the Ertiga?", answer: "It has a wider, more modern cabin at the same ₹14 per km. The Ertiga is easier to get at short notice and has a published city package." },
    { question: "How many bags fit in a Kia Carens?", answer: "Three to four medium suitcases with the last row folded. With all rows in use, only soft bags fit." },
    { question: "What is the Carens fare from Delhi to Jaipur and back?", answer: "About ₹7,800 for 560 km. Local running, tolls, parking, driver allowance and taxes are extra." },
    { question: "What is the Carens fare from Delhi to Agra and back?", answer: "About ₹6,400 for 460 km, before tolls, parking, driver allowance and taxes." },
    { question: "Can a Kia Carens go to Mussoorie or Nainital?", answer: "Yes. Both roads are fine for a Carens in normal weather. Check the forecast in January for snow." },
    { question: "Can I take a Carens to Vaishno Devi?", answer: "Yes. Katra is about 630 km from Delhi. Plan a halt on the way. The round trip is about ₹17,600 for the kilometres." },
    { question: "Is a Kia Carens always available?", answer: "No. We have fewer Carens than Ertigas, so book five to seven days ahead for weekends." },
    { question: "What if my Carens is not available?", answer: "We tell you before you confirm and offer an Ertiga at the same outstation rate, an Innova Crysta or another date." },
    { question: "Does the Kia Carens taxi have rear AC?", answer: "Yes, there are vents for the rear rows. Their position changes with the variant." },
    { question: "Is the Carens petrol, diesel or CNG?", answer: "Most are petrol or diesel. Ask while booking if the fuel type matters for your luggage." },
    { question: "Can I book a Carens one way?", answer: "Yes, on request. You get a fixed fare for the route." },
    { question: "Do you rent a Kia Carens without a driver?", answer: "No. All our cars come with a driver." },
    { question: "Is a Carens suitable for elderly parents?", answer: "Yes. The seats are higher than in a sedan and the middle row has good legroom. For very long hill trips, an Innova Crysta is smoother." },
  ],
  related: ["ertiga-cab-service", "innova-crysta-cab-service", "sedan-car-rental", "xuv-car-rental", "tempo-traveller-for-family-trips"],
  conclusion:
    "A Kia Carens taxi is for families who want more comfort without a higher per km rate. Budget ₹14 per km plus road costs, check whether the car has 6 or 7 seats, and book a few days early so that the car is really there on your date.",
}
