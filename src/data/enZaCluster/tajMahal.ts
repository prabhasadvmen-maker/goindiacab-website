import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, TOURS, AIRPORT, KRISHNA, RAJASTHAN, VISA, TRIANGLE, GROUP, fare, rand, img, type ZaPage } from "./shared"

// Read 1 January 2027: tajmahal.gov.in (₹1,100 + ₹200, under 15 free, closed Friday, 30 minutes before sunrise to 30 minutes before sunset, night view ₹750) and its Agra Fort page (₹650, Friday ₹600).
// Same-day fares ₹6,048 / ₹7,371 / ₹9,576 and one way ₹4,284 are the published Agra fares. Two days: 540 km x rate + 2 x ₹500. 12 seats same day: 460 km x ₹22 + ₹500.
export const tajMahal: ZaPage = {
  slug: "taj-mahal-taxi-from-delhi",
  navTitle: "Taj Mahal taxi from Delhi",
  navNote: "Cab fares to Agra in rand, sunrise and day-trip plans, tickets and Friday closing",
  metaTitle: "Taj Mahal Taxi from Delhi: Cab Fare in Rand & Day Plan",
  metaDescription: "Taj Mahal taxi from Delhi for South Africans: same-day cab from ₹6,048 (R1,168), private driver, ticket price, sunrise plan, Agra Fort and Vrindavan stop.",
  h1: "Taj Mahal Taxi from Delhi",
  h1Tagline: "Private Cab for South Africans",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "taj mahal",
  ctaHeading: "Book your Taj Mahal taxi",
  intro: "The Taj Mahal stands in Agra, about 230 km south of Delhi. That is roughly the road from Durban to Ladysmith, on a smoother highway with more trucks. A **Taj Mahal taxi from Delhi** collects you at the hotel or airport, waits while you visit and brings you back. Below are the cab fares in rand, three ways to plan the day and the rules at the gate.",
  quick: {
    q: "How much is a taxi from Delhi to the Taj Mahal and back?",
    a: `A same-day return costs from **${fare(6048)} in a sedan**, **${fare(7371)} in an Ertiga** and **${fare(9576)} in an Innova Crysta**. One way starts at **${fare(4284)}**. This is the price for the car, not per person. The ticket for a foreign visitor is **₹1,100, plus ₹200 for the main mausoleum**. The Taj Mahal is **closed on Fridays**.`,
  },
  hero: img("/guest-photos/taj-mahal-agra-family-group.jpg", 1200, 900, "A group at the Taj Mahal, Agra", "Around twenty travellers of different ages standing and kneeling in front of the Taj Mahal"),
  sections: [
    S("Delhi to Agra taxi fare in rand",
      "Start with the money, because it decides the rest. These are our fares for the most common trips:",
      table(
        ["Cab", "One way", "Same-day return", "Two days, one night"],
        [
          ["Sedan, 2 to 3 people", fare(4284), fare(6048), fare(6940)],
          ["Ertiga, 3 to 4 people", "on request", fare(7371), fare(8560)],
          ["Innova Crysta, 4 to 5 people", "on request", fare(9576), fare(9640)],
          ["Tempo Traveller, 8 to 10 people", "on request", fare(10620), fare(12880)],
        ],
        "Starting fares per vehicle. Two-day fares count 540 km, the minibus day 460 km. Tolls, parking, state tax and GST are extra."
      ),
      `Look at the Innova Crysta. The second day adds only ₹64 (${rand(64)}) to the cab fare, because the car drives nearly the same distance. You pay for a hotel, of course, but you gain a sunset and a sunrise.`,
      `Divide by the number of seats you use. Two people in a sedan pay about ${rand(3024)} each for the day. Four in a Crysta pay about ${rand(2394)} each. Ten friends in a minibus pay about ${rand(1062)} each.`
    ),
    S("All cabs and day rates for a longer trip",
      "Is Agra only the first stop? Then the day rate is the better way to count. It covers 250 km and the driver's allowance.",
      fleetTable("za", [3, 5], "Price per vehicle. R1 is about ₹5.18 (1 January 2027). Tolls, parking, state tax and GST are extra."),
      "A sedan is fine for two people on this road. The expressway is flat and smooth. Choose the Innova Crysta if you are tall, if you travel with parents, or if you will go on to Jaipur and Udaipur, as on our [Rajasthan taxi tour](" + RAJASTHAN + ")."
    ),
    {
      ...S("Plan 1: the Taj Mahal in one day",
        "This is the plan for people with one free day. It is long, but thousands of visitors do it every week.",
        table(
          ["Time", "What happens"],
          [
            ["5:00 am", "The cab is at your hotel. Ask reception for a packed breakfast"],
            ["7:00 am", "Tea and clean toilets at an expressway rest stop"],
            ["9:00 am", "Arrive in Agra, short ride from the car park to the gate"],
            ["9:20 am", "Taj Mahal: gate, gardens, platform, mausoleum"],
            ["12:15 pm", "Lunch in a cool restaurant"],
            ["1:30 pm", "Agra Fort, with the Taj Mahal in the distance"],
            ["3:30 pm", "Back in the cab"],
            ["8:00 pm", "Your hotel in Delhi"],
          ]
        ),
        "Why so early? Delhi traffic is thin before six, the light is soft when you arrive and the coaches from the big hotels are still on the road. In December and January we start a little later, because fog lies over the fields until about nine.",
        "More times and maps are in the [one-day Agra trip guide](/delhi-to-agra-one-day-trip-guide). For a simple fare table, see [same-day return taxi to Agra](/delhi-to-agra-same-day-return-taxi)."
      ),
      photo: img("/tour-photos/agra-fort-amar-singh-gate-guests.jpg", 1032, 688, "At the gate of Agra Fort", "Eight travellers in summer clothes in front of the red sandstone walls and gate of Agra Fort"),
    },
    {
      ...S("Plan 2: sunset, one night and sunrise",
        "If your diary allows it, sleep in Agra. You see the white marble in two kinds of light and never have to hurry.",
        ol(
          "**Day one, 10 am:** leave Delhi after breakfast and arrive for a late lunch.",
          "**3 pm:** Agra Fort, when the sun is lower.",
          "**5 pm:** Mehtab Bagh, a garden on the other bank of the river. The Taj Mahal stands right across the water.",
          "**Day two, before sunrise:** the cab takes you to the gate. The ticket counter opens one hour before sunrise.",
          "**9 am:** breakfast at the hotel, then the small marble tomb of Itimad-ud-Daulah.",
          "**Noon:** drive back to Delhi, or west to Jaipur."
        ),
        "Choose a hotel near the Taj East Gate if you want to walk to the entrance. Choose one near Fatehabad Road for more restaurants. In both cases the driver parks nearby and sleeps on his own allowance. You do not have to book a room for him."
      ),
      photo: img("/tour-photos/taj-mahal-agra-reflection-across-the-yamuna.jpg", 1400, 1000, "The Taj Mahal from across the Yamuna", "The Taj Mahal and its two red side buildings reflected in the still Yamuna river under evening clouds"),
    },
    S("Plan 3: Taj Mahal with Mathura and Vrindavan",
      "Many South African Hindus want to see Krishna's birthplace on the same trip. It fits, as Mathura lies between Delhi and Agra, close to the expressway.",
      table(
        ["Day", "Morning", "Afternoon and evening"],
        [
          ["1", "Delhi to Vrindavan, temples before noon", "Rest at midday, ISKCON and Prem Mandir in the evening"],
          ["2", "Mathura, then drive to Agra", "Agra Fort and sunset at Mehtab Bagh"],
          ["3", "Taj Mahal at sunrise", "Return to Delhi"],
        ]
      ),
      `Three days cost **${fare(9750)} in a sedan** or **${fare(13500)} in an Innova Crysta**, with up to 750 km. Most temples close in the middle of the day, so do not plan Vrindavan for 1 pm. Vrindavan and Mathura are vegetarian towns and alcohol is not sold there. Keep your glasses and phone away from the monkeys.`,
      "The roads are described on [Delhi to Vrindavan cab](/delhi-to-vrindavan-cab-service) and [Delhi to Mathura cab](/delhi-to-mathura-cab-service). Temple hours, ISKCON and the way on to the Ganga are in our guide to [Vrindavan, Haridwar and Rishikesh by taxi](" + KRISHNA + ")."
    ),
    S("Taj Mahal ticket price for foreigners",
      table(
        ["Ticket", "Foreign visitor", "In rand"],
        [
          ["Taj Mahal, gardens and platform", "₹1,100", rand(1100)],
          ["Main mausoleum, added to the above", "₹200", rand(200)],
          ["Agra Fort", "₹650 (₹600 on Friday)", rand(650)],
          ["Taj Mahal by night", "₹750", rand(750)],
          ["Child under 15, daytime", "Free", "R0"],
        ],
        "From tajmahal.gov.in, read on 1 January 2027."
      ),
      "**Take the extra mausoleum ticket.** Without it you walk around the building but may not step inside. The chamber is small and dim, and photos are not allowed there, yet it is the heart of the place.",
      "Indian citizens pay much less. This price is for Indian passports only. A South African of Indian descent pays the foreign price unless the official page gives a different rule for your card or status, so bring your passport and ask at the counter if you hold an OCI card.",
      "You can buy online the day before or at the gate. Foreign cards sometimes fail on the Indian payment page, so keep enough rupees for the counter. The cab driver cannot enter with you and does not sell tickets."
    ),
    S("Taj Mahal opening times, Fridays and night visits",
      "**The gates open 30 minutes before sunrise and close 30 minutes before sunset**, every day except Friday. Ticket counters close about 45 minutes before sunset.",
      table(
        ["Season", "Sunrise in Agra", "Sunset in Agra", "Best time to arrive"],
        [
          ["December, January", "about 7:00 am", "about 5:35 pm", "10 am, when the fog has gone"],
          ["March, April", "about 6:15 am", "about 6:35 pm", "At opening time"],
          ["June, July", "about 5:30 am", "about 7:15 pm", "At opening time, before the heat"],
          ["September, October", "about 6:10 am", "about 6:05 pm", "At opening time or after 3:30 pm"],
        ],
        "Rounded times. Check the exact minute for your date."
      ),
      h3("Seeing the Taj Mahal by moonlight"),
      "On five nights a month, around the full moon, small groups may enter between 8 pm and midnight. Each group has 50 people and 30 minutes. There is no night visit on Fridays or during Ramadan. You see the building from a distance, so treat it as an extra and not as your only visit. Stay in Agra that night, because we do not recommend driving back to Delhi at 1 am."
    ),
    S("Dress code, bags and what to leave in the cab",
      "There is no strict dress code. Light clothes that cover shoulders and knees are respectful, as this is a tomb with a mosque beside it. Shoe covers are handed out for the marble platform.",
      table(
        ["Bring to the gate", "Leave in the taxi"],
        [
          ["Passport", "Food, sweets and gum"],
          ["Phone and small camera", "Tripod, drone, selfie light"],
          ["Water", "Cigarettes, lighter, vape"],
          ["Hat and sun cream", "Knives, tools, large bags"],
          ["Medicine you may need", "Books, flags and banners"],
        ]
      ),
      "Petrol and diesel cars stop at a car park outside the protected zone. From there you take a small electric vehicle or walk 10 to 15 minutes. Note the number plate and the name of the car park, because white cabs look alike. Send the driver a WhatsApp message when you leave the gate and he will be ready."
    ),
    S("How to walk around the Taj Mahal: a two-hour route",
      ol(
        "**The great gate.** Stop inside the arch. The dome seems to shrink as you walk towards it, which is a trick of proportion.",
        "**The first pool.** Everyone takes the same picture here. Take yours, then move to the side path for a calmer view.",
        "**The marble bench** in the middle of the garden, known from many famous photos. Expect a short queue.",
        "**The platform.** Put on the shoe covers and walk around the back. The river terrace is the quietest corner.",
        "**The mausoleum.** Look closely at the flowers. They are cut from coloured stones and set into the marble by hand.",
        "**The mosque on the left** as you face the river. From its doorway the red stone frames the white dome.",
        "**The gardens on the way out**, where there is shade and birdsong."
      ),
      "Two hours are enough for most people. Give it three if you love photography. A licensed guide can be hired near the ticket office. Agree on the price and the length first, and say clearly if you do not want to visit a shop afterwards.",
      "The Taj Mahal was built by the emperor Shah Jahan for his wife Mumtaz Mahal, who died in 1631. He was later held in Agra Fort by his own son and could see her tomb from the window. That is why the fort is the best second stop."
    ),
    S("What else to see in Agra",
      table(
        ["Place", "Time", "Worth it if"],
        [
          ["Agra Fort", "1½ hours", "You like history and views"],
          ["Mehtab Bagh", "45 minutes", "You want the Taj Mahal at sunset without crowds"],
          ["Itimad-ud-Daulah", "45 minutes", "You enjoy fine stonework in a quiet garden"],
          ["Fatehpur Sikri", "2 hours, 40 km away", "You continue to Jaipur"],
          ["Kinari Bazaar", "1 hour", "You want spices, sweets and street life"],
        ]
      ),
      "On one day, choose the fort and nothing more. With a night in Agra you can see three places. Fatehpur Sikri, an empty red city of the Mughals, is on the road to Jaipur and makes little sense as a detour back to Delhi.",
      "Agra is known for **petha**, a soft white sweet made from a kind of pumpkin, and for leather shoes. Marble boxes are sold everywhere. Real marble feels cold and lets a little torchlight through."
    ),
    S("Lunch, halal food and toilets on the way",
      "The Yamuna Expressway has large rest stops with restaurants, coffee, a prayer corner at some of them and toilets that are usually clean. The driver knows which one is in good condition.",
      "In Agra, vegetarian thalis are easy to find and cheap. Muslim travellers will find **halal** Mughlai cooking in many restaurants around the old town and Fatehabad Road. Ask before you order, as not every kitchen is halal. Jain and no-onion meals are also possible if you say so early.",
      "Drink from sealed bottles and eat food that is cooked in front of you. If your stomach is nervous, toast, bananas and plain rice will carry you through the day. Tell the driver at once if you need a stop. He has heard it before."
    ),
    S("Taxi, train or bus tour to the Taj Mahal?",
      table(
        ["Way to travel", "Good", "Less good"],
        [
          ["Private taxi", "Door to door, your own hours, bags stay in the car", "You pay for the whole car even when alone"],
          ["Fast train", "About two hours on the rails", "Fixed times, tickets sell out, you still need a cab in both cities"],
          ["Coach tour", "Low price per seat", "Late arrival, shop stops, long waits"],
          ["Self-drive", "Freedom on paper", "Heavy traffic, parking touts, local rules"],
        ]
      ),
      "For one person who travels light, the train is a fair choice. From two people upward the sums change, because each train seat also needs a taxi to the station, a taxi in Agra and a taxi home. With children or grandparents, a private cab is the calm option.",
      `If Agra is only one stop on a longer route, go on to Jaipur with the same driver. Our [Golden Triangle India tour](${TRIANGLE}) page has plans from three to seven days.`
    ),
    S("Straight from Delhi airport to the Taj Mahal",
      "Flights from Johannesburg with one stop often land in Delhi in the morning or late at night. Both can work with Agra, but not in the same way.",
      table(
        ["You land", "What we suggest"],
        [
          ["Early morning", "Drive to Agra, rest at the hotel, see the fort late in the day"],
          ["Around midday", "Drive to Agra, dinner, Taj Mahal next morning"],
          ["Evening", "Sleep near the airport and leave at 5 am"],
          ["After midnight", "Sleep in Delhi first. Do not drive through the night"],
        ]
      ),
      "From the airport the trip takes four to four and a half hours. The price for this transfer is on [Delhi airport to Agra taxi](/delhi-airport-to-agra-taxi). Where to meet the driver is explained on the [Delhi airport taxi](" + AIRPORT + ") page. Have your visa approval printed before you fly. The 30-day one is free for you, as explained in our guide to the [India visa for South Africans](" + VISA + ")."
    ),
    {
      ...S("Taj Mahal with a family or a group",
        "Children under 15 enter free, but bring their passports as proof of age. There is no shade on the marble platform, so go early and carry a hat. Pushchairs are awkward on the steps. Ask for a wheelchair at the gate if a parent cannot walk far.",
        "For six people or more, a minibus keeps everyone together and costs less than two cars. Agree on one meeting place inside, for example the marble bench, and one time to leave. Phone networks are slow when thousands of people upload the same photo.",
        `Vehicles with 9 to 26 seats, prices per person and group routes are on our page for [India group tours and minibus hire](${GROUP}).`
      ),
      photo: img("/guest-photos/taj-mahal-gate-agra-tour-group.jpg", 1200, 900, "A tour group at the great gate", "About fifteen travellers in winter jackets in front of the red and white great gate of the Taj Mahal"),
    },
    S("Pickup points in Delhi, Noida and Gurugram",
      "The cab comes to you. Where you sleep changes the length of the day more than people expect.",
      table(
        ["You start from", "Distance to the Taj Mahal", "Time before 6 am"],
        [
          ["Noida", "about 200 km", "3 to 3½ hours"],
          ["South Delhi", "about 225 km", "about 3½ hours"],
          ["Connaught Place, Paharganj", "about 230 km", "about 4 hours"],
          ["Aerocity and the airport", "about 235 km", "4 to 4½ hours"],
          ["Gurugram", "about 240 km", "4 to 4½ hours"],
        ],
        "Add 30 to 60 minutes if you leave after 7:30 am."
      ),
      "Staying with relatives? Send a location pin, as house numbers in Delhi do not always follow an order. If your lane is too narrow for the car, the driver waits at the nearest main road and calls you.",
      "The drop-off does not have to be the pickup point. Many guests leave from a hotel in the city and finish at the airport. Tell us when you book, because it changes the kilometres slightly.",
      "If Agra is one stop of a longer holiday, see where it fits in the 7, 10 and 14-day routes on [India tours from South Africa by taxi](" + TOURS + ")."
    ),
    S("What the cab fare includes, line by line",
      table(
        ["Item", "Included?"],
        [
          ["Air-conditioned car and fuel", "Yes"],
          ["Driver for the whole day", "Yes"],
          ["Waiting while you visit Agra", "Yes"],
          ["Pickup and drop in Delhi", "Yes"],
          ["Yamuna Expressway toll", "No, charged as paid"],
          ["Parking in Agra", "No, charged as paid"],
          ["State tax for Uttar Pradesh", "No, shown in the quote"],
          ["GST", "No, shown in the quote"],
          ["Tickets, guide and lunch", "No, you pay them yourself"],
        ]
      ),
      "Ask every taxi company for the same list. A low price that leaves out the toll and the tax is not low. Our page on [Delhi to Agra toll charges](/delhi-to-agra-toll-charges) shows what the road costs.",
      "A tip is welcome but never required. Guests who are happy with the day usually give something at the hotel door, and the amount is entirely your choice."
    ),
    S("The Taj Mahal month by month",
      table(
        ["Months", "What it feels like", "Who should come"],
        [
          ["January", "Cold mornings, fog, soft afternoon sun", "Patient people with two days"],
          ["February, March", "Clear air, flowers in the garden", "Everyone. Our favourite time"],
          ["April to June", "White-hot stone, above 40°C by noon", "Early risers only"],
          ["July to September", "Warm rain, green lawns, dramatic clouds", "Photographers with an umbrella"],
          ["October, November", "Warm and dry, more visitors", "First-time visitors"],
          ["December", "Cool, busy around Christmas", "South African holidaymakers who book early"],
        ]
      ),
      "Most South Africans come in December because of the long school break. If that is you, avoid the week between Christmas and New Year or stay a night in Agra. The queue at the gate is shortest in the first hour and again around one o'clock, when the groups have lunch.",
      "During the monsoon the marble platform is slippery. Wear shoes with grip and hold on to small children."
    ),
    S("Best photo spots at the Taj Mahal",
      ol(
        "**Inside the great gate.** The dark arch makes a frame. Stand back three steps and wait for a gap.",
        "**The left side of the long pool,** low down. With still water you get the full reflection.",
        "**Under the trees** on the eastern side, for a picture without crowds.",
        "**The red mosque doorway,** in the afternoon, when the light falls on the dome.",
        "**Mehtab Bagh across the river,** in the last hour of the day.",
        "**The balcony in Agra Fort,** with a long lens or phone zoom."
      ),
      "Bright saris and plain colours look better against white marble than small patterns. Tripods are not allowed, and filming with large equipment needs a permit. Ask people before you photograph them, above all women and praying visitors.",
      "Your phone will be warm and busy all morning. Leave a charging cable in the cab and top up during lunch."
    ),
    S("Small problems in Agra and how to avoid them",
      ol(
        "**Someone says the gate is closed today.** Unless it is Friday, walk on and look for yourself.",
        "**A stranger wants to guide you to a better entrance.** All tickets are checked at the official gates only.",
        "**A shop visit appears in the plan.** Tell the driver or guide that you do not want it. That settles the matter.",
        "**A horse cart or rickshaw names no price.** Ask first, and repeat the number.",
        "**Your photo is taken by a professional without asking.** You do not have to buy it."
      ),
      "Our driver is paid for the trip and not for the shops you visit. If something feels wrong, call our desk while you are still there. It is much easier to fix at once than the next day."
    ),
    S("How to book the cab to Agra",
      ol(
        "Send the date, the number of people and your hotel or flight number on [WhatsApp](" + WA + ").",
        "Say which plan you want: one day, one night, or with Vrindavan.",
        "You receive a written fare with the extras on separate lines.",
        "Pay a 15% advance to confirm.",
        "The evening before, we send the driver's name, phone number and number plate."
      ),
      `Plans change, and that is fine if you tell us early. All our routes, cars and rates are on the main page for a [taxi in India for South Africans](${HUB}). For details by type of car, see [Delhi to Agra cab service](/delhi-to-agra-cab-service).`
    ),
  ],
  faqs: [
    Q("Where is the Taj Mahal, and how far is it from Delhi?", "It is in Agra, in the state of Uttar Pradesh, about 230 km from Delhi. A taxi needs around four hours."),
    Q("How much is a Delhi to Agra taxi in rand?", `One way starts at ${rand(4284)} and a same-day return at ${rand(6048)} in a sedan. Tolls, parking, state tax and GST are extra.`),
    Q("Can I visit the Taj Mahal from Delhi in one day?", "Yes. Leave at 5 am and you are back at about 8 pm, with time for the Taj Mahal, lunch and Agra Fort."),
    Q("Is the Taj Mahal closed on Fridays?", "Yes, it is closed to general visitors every Friday. Agra Fort stays open."),
    Q("What is the Taj Mahal entrance fee for South Africans?", "₹1,100 for entry and ₹200 more for the main mausoleum, together about R251. Children under 15 enter free."),
    Q("Do South Africans of Indian origin pay the Indian price?", "The low price is for Indian citizens. With a South African passport, plan for the foreign ticket. OCI card holders should ask at the counter."),
    Q("What is the best time of day to see the Taj Mahal?", "At opening time, half an hour before sunrise. In December and January, 10 am is better because of fog."),
    Q("How long do I need inside the Taj Mahal?", "Two hours for a normal visit, three if you take many photos."),
    Q("Can I see the Taj Mahal and Vrindavan on one trip?", "Yes. Two days are possible and three are comfortable. Vrindavan and Mathura lie between Delhi and Agra."),
    Q("Does the driver come into the Taj Mahal with us?", "No. He waits with the car and your bags. You can hire a licensed guide at the ticket office."),
    Q("Can the taxi stop right at the gate?", "No. Ordinary cars must stop outside the protected area. You walk the last part or use an electric vehicle."),
    Q("Can we go from the Taj Mahal to Jaipur with the same cab?", "Yes. It is about 240 km and takes five to six hours with a stop at Fatehpur Sikri."),
    Q("Is a day trip to Agra safe for a woman travelling alone?", "With a booked cab, a daytime drive and the car number shared with someone at home, it is a well-used route. Our desk answers at any hour."),
    Q("Which car should a family of four take to Agra?", "An Ertiga is enough for the day. Take an Innova Crysta if you carry large suitcases or stay overnight."),
  ],
}
