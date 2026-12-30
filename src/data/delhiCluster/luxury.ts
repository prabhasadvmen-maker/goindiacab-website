import type { DelhiClusterPage } from "./types"
import { carLocalTable, CAR_LOCAL, CAR_OUT, inr, WA } from "./rates"

const [, , , C, HY] = CAR_LOCAL

export const luxuryCar: DelhiClusterPage = {
  slug: "luxury-car-rental",
  group: "car",
  main: { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  keyword: "Luxury Car Rental in Delhi",
  secondary: ["Luxury Car Hire Delhi", "Chauffeur Service Delhi", "Luxury Car with Driver", "Mercedes on Rent in Delhi", "BMW on Rent in Delhi", "Audi on Rent in Delhi", "Luxury Taxi Service Delhi", "Luxury Car Rental Delhi Airport"],
  label: "Luxury Car Rental in Delhi",
  metaTitle: "Luxury Car Rental Delhi with Driver | Mercedes, BMW, Audi",
  metaDescription:
    "Luxury car rental in Delhi with chauffeur. Request a Mercedes, BMW or Audi for airport, business or tours. Get the model, photos and fare in writing first.",
  h1: "Luxury Car Rental in Delhi with a Chauffeur",
  intro: [
    "A good luxury car does its work quietly. The door closes softly, the cabin is calm, and your guest reaches the meeting fresh. **Go India Cab** arranges **luxury car hire in Delhi with a driver** for business visits, airport arrivals, city tours and trips to Agra or Jaipur.",
    "You can ask for a **Mercedes-Benz, BMW or Audi**. These cars are given **on request**, so we first check your date and then send the exact model, photos and a written fare. You pay only after you have seen them.",
  ],
  image: {
    src: "/black-mercedes-e-class-luxury-car-delhi.webp",
    alt: "Black Mercedes-Benz E-Class parked near the Secretariat buildings in New Delhi",
    caption: "Mercedes-Benz E-Class in New Delhi",
    width: 1030,
    height: 776,
  },
  facts: [
    ["Cars", "Mercedes, BMW, Audi"],
    ["Booking", "On request"],
    ["Fare", "Written quote"],
    ["Driver", "Always included"],
  ],
  sections: [
    {
      h2: "How does luxury car rental in Delhi work?",
      blocks: [
        { t: "p", text: "You tell us the date, hours, route and the car you like. We check who has that car free, and send you the **model name, photos and full fare in writing**. The booking is made only when you say yes." },
        {
          t: "ol",
          items: [
            "**Ask:** share your plan by phone or WhatsApp, with a second choice of car.",
            "**See:** look at the photos, model year and price.",
            "**Confirm:** approve the quote and pay the advance written in it.",
            "**Travel:** the driver's name and car number reach you before pickup.",
          ],
        },
        { t: "p", text: "Every car comes with a driver. We do not give luxury cars for self drive." },
      ],
    },
    {
      h2: "Which luxury cars can you ask for?",
      blocks: [
        {
          t: "table",
          head: ["Class", "Examples", "Passengers in comfort", "Good for"],
          rows: [
            ["Executive sedan", "Toyota Camry", "2 to 3", "Office guests, quiet city travel"],
            ["Luxury sedan", "Mercedes-Benz E-Class, BMW 5 Series, Audi A6", "2 to 3", "Senior guests, airport arrivals"],
            ["Top-class sedan", "Mercedes-Benz S-Class, BMW 7 Series", "2", "Heads of companies, special visits"],
            ["Large SUV", "Toyota Fortuner", "4 to 5", "Hills, longer trips with bags"],
            ["Premium family car", "Innova Hycross, Innova Crysta", "5 to 6", "Families, with a published fare"],
          ],
          caption: "These are cars that guests often ask about. The first four classes depend on availability and are confirmed for each booking.",
        },
        { t: "p", text: "The higher the class, the fewer the cars. An E-Class is easier to find than an S-Class, and black is easier than any other colour. If your date is fixed, stay flexible on the model." },
        { t: "note", text: "We do not promise sports cars, limousines or imported supercars. If you need one, please contact a company that specialises in them." },
      ],
    },
    {
      h2: "Mercedes on rent in Delhi: why the E-Class is the usual choice",
      photo: { src: "/black-mercedes-e-class-hill-view.webp", width: 1108, height: 1108, caption: "Mercedes-Benz E-Class sedan", alt: "Front view of a black Mercedes-Benz E-Class sedan with mountains behind it" },
      blocks: [
        { t: "p", text: "People who want a Mercedes on rent in Delhi usually end up with the E-Class, and for good reason. It is large enough to impress a guest and still small enough for hotel porches and city parking." },
        { t: "p", text: "In India it is sold with a long wheelbase. This gives the back seat a lot of legroom, so a tall guest can cross their legs or open a laptop. The rear seat also reclines on most cars." },
        { t: "p", text: "It works best with two people at the back. A third person can sit in the middle for a short ride, but the raised floor makes it uncomfortable on a long one." },
        { t: "p", text: "The boot takes two large suitcases and a cabin bag. Some cars have a spare wheel inside the boot, which reduces the space. For a family with four big bags, book a second car for luggage or choose a larger vehicle." },
        { t: "p", text: "Ask us for the model year. A recent car and an eight-year-old car are both called E-Class, but the cabin and the fare are not the same." },
      ],
    },
    {
      h2: "Mercedes, BMW or Audi: how do they differ for a passenger?",
      blocks: [
        { t: "p", text: "Most reviews are written for people who drive. You will be sitting at the back, so other things matter." },
        {
          t: "table",
          head: ["From the back seat", "Mercedes E-Class", "BMW 5 Series", "Audi A6"],
          rows: [
            ["Ride", "Soft and relaxed", "A little firmer", "Balanced"],
            ["Legroom", "Very good, long wheelbase", "Good", "Good"],
            ["First impression", "Classic and formal", "Sporty and modern", "Simple and elegant"],
            ["Easiest to find in Delhi", "Usually yes", "Sometimes", "Sometimes"],
            ["Best match", "Senior guests, long rides", "Younger business guests", "People who like less show"],
          ],
          caption: "General comparison. The exact feel depends on the model year and variant.",
        },
        { t: "p", text: "If you are not sure, take the E-Class. It suits almost every kind of guest. Ask for BMW on rent in Delhi if the guest loves cars, or Audi if you want something less common." },
      ],
    },
    {
      h2: "What does luxury car hire in Delhi cost?",
      blocks: [
        { t: "p", text: "We give a quote for every booking, because one fixed price would be misleading. A new S-Class on a Saturday and an older Camry on a Tuesday are very different. These points decide the amount." },
        {
          t: "table",
          head: ["What changes the fare", "Lower", "Higher"],
          rows: [
            ["Car", "Executive sedan", "Top-class sedan"],
            ["Age of the car", "Older model", "Latest model"],
            ["Day", "Monday to Thursday", "Weekend and event dates"],
            ["Hours", "One package, one area", "Late night and long waiting"],
            ["Route", "Inside Delhi", "Outstation with night stay"],
            ["Notice", "A week or more", "Same day"],
          ],
        },
        { t: "p", text: "Your quote shows the package hours and kilometres, the price of extra hours and km, driver allowance, tolls, parking, state tax and GST. Compare these lines with other offers. A cheap base price with costly extra hours is a common trick." },
      ],
    },
    {
      h2: "Premium cars with a fixed price",
      blocks: [
        { t: "p", text: `Do you want comfort without waiting for a quote? The Innova Hycross and Innova Crysta have published rates. They are roomy, quiet and easy to book.` },
        carLocalTable(["Innova Crysta", "Innova Hycross"], "City packages with driver. Tolls, parking, night charges, state tax and GST are extra unless your quote says otherwise."),
        { t: "p", text: `For trips to other cities, the [Innova Crysta](/delhi/innova-crysta-cab-service) is ₹${CAR_OUT.crysta} per km. Many companies use one luxury sedan for the main guest and a Crysta for the team and the bags. It looks right and keeps the bill sensible.` },
      ],
    },
    {
      h2: "Chauffeur service in Delhi: what a good driver does",
      blocks: [
        { t: "p", text: "The car gets the attention, but the driver decides how the day feels. A chauffeur is more than someone who knows the way." },
        {
          t: "ol",
          items: [
            "Reaches early and parks where the guest can see the car.",
            "Dresses neatly and keeps the cabin clean and cool.",
            "Opens the door and helps with bags, without being told.",
            "Drives smoothly and does not make personal calls.",
            "Stays silent when the guest is working or resting.",
            "Knows which gate to use at hotels, offices and the airport.",
          ],
        },
        { t: "p", text: "If you have special wishes, write them down. Examples are English speaking, white uniform, no perfume in the car or a name board in the guest's language. We will tell you honestly which of these we can arrange." },
      ],
    },
    {
      h2: "Luxury car rental at Delhi airport",
      blocks: [
        { t: "p", text: "The first ten minutes after landing shape a guest's opinion of the whole visit. A calm arrival needs a little planning from your side and ours." },
        {
          t: "ol",
          items: [
            "Send the guest's full name, flight number and terminal.",
            "Tell us where they will be met: at the exit gate with a name board, or at the pickup lane.",
            "Give the number of suitcases. Two large bags fit well in a luxury sedan.",
            "Share a local phone number, since some guests land without a working SIM.",
            "Tell the guest the car model and number by message before they fly.",
          ],
        },
        { t: "p", text: "Parking and airport entry fees are added on receipt. For a regular airport cab with a lower fare, see [airport taxi in Delhi](/airport-taxi-in-delhi). For four guests with eight bags, take a sedan for the guests and a [Crysta](/delhi/innova-crysta-cab-service) for the luggage." },
      ],
    },
    {
      h2: "Luxury cars for business guests and delegations",
      blocks: [
        { t: "p", text: "Embassies, banks and technology firms ask for these cars for board meetings, investor visits and conferences. A typical day has a hotel in Aerocity, two meetings in Gurgaon and a dinner in Lutyens' Delhi." },
        {
          t: "table",
          head: ["Group", "Cars we suggest"],
          rows: [
            ["1 or 2 senior guests", "One luxury sedan"],
            ["2 guests and 3 team members", "Luxury sedan and Innova Hycross"],
            ["6 to 8 guests of equal rank", "Two or three matching cars"],
            ["10 or more people", "Luxury sedan and a [luxury Tempo Traveller](/delhi/luxury-tempo-traveller-on-rent)"],
          ],
        },
        { t: "p", text: "Send one sheet with names, phone numbers, addresses and timings. Mark the points where a delay is not acceptable. Give us the company name and GST number before the trip, and the invoice will be made correctly the first time." },
        { t: "p", text: "For a day with several cars, one person from our side stays in touch with all drivers. You make one call instead of five." },
      ],
    },
    {
      h2: "A private day tour of Delhi in a luxury car",
      blocks: [
        { t: "p", text: "Visitors with one free day like a slow tour with short walks. This plan keeps the car close and avoids the narrowest lanes." },
        {
          t: "ol",
          items: [
            "**9:30 am:** Humayun's Tomb, when the light is soft.",
            "**11:00 am:** India Gate and a drive along Kartavya Path towards Rashtrapati Bhavan.",
            "**12:15 pm:** the craft shops around Baba Kharak Singh Marg.",
            "**1:30 pm:** a relaxed lunch at a hotel restaurant.",
            "**3:30 pm:** Qutub Minar.",
            "**5:00 pm:** a walk and coffee in Lodhi Garden or Mehrauli.",
          ],
        },
        { t: "p", text: "Old Delhi is better by rickshaw. The car can wait near the Red Fort, and you return to a cool cabin after the walk. Check monument holidays the evening before, and avoid a tour on days when roads near India Gate are closed for an event." },
      ],
    },
    {
      h2: "Outstation trips from Delhi in a luxury car",
      blocks: [
        { t: "p", text: "Good highways make a luxury sedan a pleasure. Bad roads do the opposite, as these cars sit low and have thin tyres. Pick the route with this in mind." },
        {
          t: "table",
          head: ["Destination", "One way", "Luxury sedan?"],
          rows: [
            ["[Agra](/delhi-to-agra-cab-service)", "about 230 km", "Excellent, expressway most of the way"],
            ["[Jaipur](/delhi-to-jaipur-cab)", "about 280 km", "Very good"],
            ["[Chandigarh](/delhi-to-chandigarh-cab)", "about 250 km", "Very good"],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "about 220 km", "Good, slow near the city"],
            ["[Shimla](/delhi-to-shimla-cab)", "about 350 km", "Fine in dry weather, tight hotel lanes"],
            ["[Manali](/delhi-to-manali-cab)", "about 540 km", "An SUV or Crysta is wiser"],
          ],
        },
        { t: "p", text: "Outstation bookings are quoted per km or per day, with the driver's stay and allowance. For the mountains, look at [SUV and XUV rental](/delhi/xuv-car-rental), where ground clearance is better." },
      ],
    },
    {
      h2: "Taj Mahal in a day, the comfortable way",
      blocks: [
        { t: "p", text: "Agra is the most popular day trip for luxury guests. The drive takes about three and a half hours each way, so comfort in the car matters more than on a city tour." },
        { t: "p", text: "Leave at 5:30 am and reach before the crowd becomes heavy. See the Taj Mahal first, then have a long breakfast at a hotel. Agra Fort takes ninety minutes. Start back by 3:00 pm to enter Delhi before the worst evening traffic." },
        { t: "p", text: "Private cars stop at a parking area some distance from the Taj gate, and small electric vehicles take you further. Even the best car cannot drive to the entrance. Remember that the Taj Mahal is closed on Fridays." },
      ],
    },
    {
      h2: "Etiquette when you host a guest in a chauffeur-driven car",
      blocks: [
        { t: "p", text: "Many hosts worry about small details before an important visit. A few simple customs help." },
        {
          t: "ol",
          items: [
            "The main guest usually sits at the back on the left, as that door opens on the footpath side.",
            "The host sits behind the driver, or in front if two guests are travelling.",
            "Keep two sealed water bottles and tissues in the back. Avoid strong room fragrance.",
            "Set the cabin to about 23 degrees and ask the guest if it feels right.",
            "Leave phone calls about the guest's meeting for later.",
          ],
        },
        { t: "p", text: "A tip for the driver is a personal choice. If your company has a rule about it, tell your guest at the start, so there is no confusion at the last drop." },
      ],
    },
    {
      h2: "Delhi traffic and timing for important visits",
      blocks: [
        { t: "p", text: "No car, however expensive, can fly over a traffic jam. Plan the day around the busy hours, and the guest will think that Delhi is an easy city." },
        {
          t: "table",
          head: ["Drive", "Quiet hours", "Office hours"],
          rows: [
            ["Airport T3 to Connaught Place", "35 to 45 minutes", "60 to 90 minutes"],
            ["Aerocity to Cyber City, Gurgaon", "20 to 25 minutes", "40 to 60 minutes"],
            ["Connaught Place to Noida Sector 62", "35 to 45 minutes", "60 to 90 minutes"],
          ],
          caption: "Rough times for planning. Rain, events and road work can add more.",
        },
        { t: "p", text: "Try to place the longest drive between 11:00 am and 4:00 pm. In December and January, fog can slow the roads and delay flights, so keep the first meeting after 11:00 am." },
      ],
    },
    {
      h2: "How to check a luxury car before you pay",
      blocks: [
        { t: "p", text: "Photos on the internet are easy to copy. These checks take ten minutes and save a lot of trouble, whoever you book with." },
        {
          t: "ol",
          items: [
            "Ask for photos taken recently, with the number plate visible.",
            "Match the model name and year with the quote.",
            "Confirm that the car is registered as a taxi and has papers for the states on your route.",
            "Ask for a photo of the back seat, not only the front of the car.",
            "Check the price of extra hours. This is where bills grow.",
            "Ask which car will replace it in case of a fault.",
            "Get the cancellation terms and advance amount in writing.",
          ],
        },
        { t: "p", text: "Do not pay the full amount to a new company on the basis of a phone call. A serious company will understand your questions." },
      ],
    },
    {
      h2: "Common mistakes people make",
      blocks: [
        {
          t: "ol",
          items: [
            "Booking a sedan for four adults with luggage. Two cars or a larger car would be better.",
            "Asking only for \"any luxury car\" and then being surprised by the model.",
            "Forgetting waiting time. Meetings and dinners often run an hour late.",
            "Leaving the booking to the last day of a big conference week.",
            "Not telling the hotel or office gate the car number in advance.",
          ],
        },
        { t: "p", text: "One more point is about tall guests. Tell us, and the front seat can be moved forward before they sit. Small things like this are what people remember." },
      ],
    },
    {
      h2: "Do you need a luxury car at all?",
      blocks: [
        { t: "p", text: "Sometimes the honest answer is no. If comfort is the goal and image is not, other cars give you more space for less money." },
        {
          t: "table",
          head: ["You want", "Best choice"],
          rows: [
            ["To impress a senior guest", "Mercedes E-Class or similar"],
            ["Space for a family of six", "[7 seater Innova Crysta](/delhi/7-seater-innova-crysta-rental)"],
            ["A clean, low-cost city ride", "[Sedan cab](/delhi/sedan-car-rental)"],
            ["Large reclining seats for a group", "[Maharaja Tempo Traveller](/delhi/maharaja-tempo-traveller-on-rent)"],
          ],
        },
        { t: "p", text: `As a guide, a Hycross for 8 hours / 80 km is ${inr(HY.p80)} and a Crysta is ${inr(C.p80)}. If your guest will be happy in either, keep the difference for a good dinner.` },
      ],
    },
    {
      h2: "How early should you book?",
      blocks: [
        {
          t: "table",
          head: ["Need", "Contact us"],
          rows: [
            ["Executive sedan on a weekday", "2 to 3 days before"],
            ["Mercedes, BMW or Audi", "1 week before"],
            ["S-Class or several matching cars", "2 weeks before"],
            ["Conference, trade fair or New Year week", "3 weeks before"],
          ],
        },
        { t: "p", text: "Call **+91-9792-000-555** or message us on [WhatsApp](" + WA + ") with the date, timing, route, number of guests and bags. For urgent requests, call first. We will tell you quickly what is possible." },
      ],
    },
    {
      h2: "Why ask Go India Cab for a luxury car?",
      blocks: [
        {
          t: "ol",
          items: [
            "**No false promise.** We name a car only after it is confirmed.",
            "**Photos first.** You see the car before you pay.",
            "**A complete price.** Extra hours, tolls and taxes are written down.",
            "**A backup plan.** If a car is not free, you get other choices, including cars with published fares.",
          ],
        },
        { t: "p", text: "We cover Delhi, Aerocity, [Gurgaon](/taxi-service-in-gurgaon), [Noida](/popular-routes/cab-service-in-noida), Ghaziabad and Faridabad. Read [about our company](/about-us) or see all vehicles on [cab service in Delhi](/cab-service-in-delhi)." },
      ],
    },
  ],
  faqs: [
    { question: "Can I hire a luxury car with driver in Delhi?", answer: "Yes, on request. We check your date and send the model, photos and fare in writing before you book." },
    { question: "What is the price of luxury car rental in Delhi?", answer: "It is quoted for each booking, as it depends on the model, date, hours and route. For a fixed price, the Innova Hycross is ₹3,800 for 8 hours / 80 km." },
    { question: "Can I get a Mercedes on rent in Delhi for one day?", answer: "Yes, on request. The E-Class is the most common choice. Ask about a week before your date." },
    { question: "Do you have BMW and Audi on rent in Delhi?", answer: "You can request both. We confirm the exact model only after checking that a car is free on your date." },
    { question: "Is a chauffeur included?", answer: "Yes. Every luxury car comes with a driver." },
    { question: "Can I rent a luxury car without a driver?", answer: "No. We do not offer self-drive cars." },
    { question: "How many people can sit in a Mercedes E-Class?", answer: "Four passengers at most with a driver. Two at the back is the most comfortable." },
    { question: "How many bags fit in a luxury sedan?", answer: "Usually two large suitcases and a cabin bag. Some cars have less space because of the spare wheel." },
    { question: "Can a luxury car pick up my guest from Delhi airport?", answer: "Yes. Send the guest's name, flight number, terminal and number of bags. Parking and entry fees are extra." },
    { question: "Can I take a luxury car to Agra or Jaipur?", answer: "Yes. Both routes have good highways. The fare is quoted per km or per day, with driver allowance and tolls listed." },
    { question: "Is a luxury sedan good for Manali?", answer: "We suggest an SUV or an Innova Crysta. A low sedan can touch the road on broken hill sections." },
    { question: "Can I choose the colour of the car?", answer: "You can ask. Black is the easiest to find. Other colours need more time and may not be free." },
    { question: "Do you provide supercars or limousines?", answer: "No. We arrange executive and luxury sedans, large SUVs and premium family cars." },
    { question: "Can I get a GST invoice?", answer: "Yes. Share the company name and GST number before the trip." },
    { question: "What if the car I want is not available?", answer: "We tell you before you pay and offer the closest car, another date or a premium car with a published fare." },
    { question: "Can I book several luxury cars for a conference?", answer: "Yes, on request. Contact us two to three weeks before with the guest list and timings." },
  ],
  related: ["innova-crysta-cab-service", "xuv-car-rental", "sedan-car-rental", "luxury-tempo-traveller-on-rent", "maharaja-tempo-traveller-on-rent"],
  conclusion:
    "For luxury car rental in Delhi, start with the guest, the bags and the road, and then choose the badge. Ask for photos, the model year and the price of extra hours in writing. Contact us a week early, and the car at the door will be the one you expected.",
}
