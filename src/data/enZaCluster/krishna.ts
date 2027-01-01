import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, VISA, TAJ, GROUP, TOURS, AIRPORT, TEMPLES, fare, img, type ZaPage } from "./shared"

// Checked 1 January 2027. Banke Bihari times: listings from 2026, sources differ. Haridwar Ardh Kumbh 14 Jan to 20 Apr 2027: travel sites, not an official notice.
// Vrindavan same-day fare = 330 km x ₹11 + ₹500. Rishikesh one way ₹5,000 to ₹6,500 is the range already used on the Ireland Rishikesh page.
// Keyword Planner, South Africa: iskcon temple, mathura: 100 to 1k a month. vrindavan tour, vrindavan temple, prem mandir, banke bihari, iskcon vrindavan, krishna janmashtami 2027,
// haridwar rishikesh, haridwar tour, har ki pauri, rishikesh yoga, yoga retreat rishikesh, delhi to vrindavan / haridwar / rishikesh: 10 to 100.
export const krishna: ZaPage = {
  slug: "vrindavan-haridwar-rishikesh-taxi",
  navTitle: "Vrindavan, Haridwar and Rishikesh taxi",
  navNote: "ISKCON Vrindavan, Har Ki Pauri and Rishikesh yoga by cab from Delhi, with times and fares in rand",
  metaTitle: "Vrindavan, Haridwar & Rishikesh Taxi from Delhi: Cab Fares",
  metaDescription: "Vrindavan, Haridwar and Rishikesh taxi from Delhi for South Africans: ISKCON and Banke Bihari, Ganga aarti, yoga stays, 2 to 5-day cab plans, fares in rand.",
  h1: "Vrindavan, Haridwar and Rishikesh Taxi",
  h1Tagline: "Private Cab from Delhi with Driver",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "vrindavan haridwar rishikesh taxi",
  ctaHeading: "Book a cab to Vrindavan or the Ganga",
  intro: "South of Delhi, Vrindavan sings the name of Krishna from four in the morning. North of Delhi, the Ganga leaves the mountains at Rishikesh and reaches the plains at Haridwar. A **Vrindavan, Haridwar and Rishikesh taxi** joins both worlds in one trip. Whether you come from the ISKCON temple in Chatsworth, for a **yoga stay**, or to bring your mother to Har Ki Pauri, here are the plans, the times and the cab fares.",
  quick: {
    q: "How long does it take to reach Vrindavan, Haridwar and Rishikesh from Delhi?",
    a: `By taxi, **Vrindavan is 3 to 3½ hours** south of Delhi (160 km), **Haridwar 4½ to 5 hours** north (220 km) and **Rishikesh 5 to 6 hours** (240 km). All three need at least four days. A private sedan for **four days costs ${fare(13000)}**, and an Innova Crysta **${fare(18000)}**, with driver and up to 1,000 km.`,
  },
  hero: img("/tour-photos/laxman-jhula-rishikesh-bridge-over-the-ganga.jpg", 1250, 834, "The Ganga at Rishikesh", "Suspension bridge over the green Ganga in Rishikesh with houses, temples and forested hills"),
  sections: [
    S("Which of the three towns is right for you?",
      table(
        ["", "Vrindavan", "Haridwar", "Rishikesh"],
        [
          ["Heart of the place", "Krishna bhakti, kirtan", "Bathing and family rituals", "Yoga, river, mountains"],
          ["Mood", "Joyful, loud, crowded", "Devout and busy", "Relaxed and international"],
          ["Drive from Delhi", "3 to 3½ hours", "4½ to 5 hours", "5 to 6 hours"],
          ["Good length", "1 day to 1 week", "1 night", "2 nights to 1 month"],
          ["With elders", "Good, if you avoid rush times", "Good", "Good, choose a hotel by the road"],
          ["With teenagers", "Short visit", "Ropeway to the temple", "Rafting and cafés"],
        ]
      ),
      "Haridwar and Rishikesh are only an hour apart, so they always belong together. Vrindavan lies in the other direction. If you have just two free days, pick one side."
    ),
    S("Cab fares from Delhi to Vrindavan, Haridwar and Rishikesh",
      table(
        ["Trip by sedan", "Kilometres", "Price for the car"],
        [
          ["Delhi to Vrindavan and back, same day", "about 330", fare(4130)],
          ["Haridwar and Rishikesh, 3 days", "up to 750", fare(9750)],
          ["All three towns, 4 days", "up to 1,000", fare(13000)],
          ["All three with a rest day, 5 days", "up to 1,250", fare(16250)],
          ["Delhi to Rishikesh, one way", "about 240", "₹5,000 to ₹6,500"],
        ],
        "With driver and fuel. Tolls, parking, state tax and GST are extra."
      ),
      "The one-way ride is for guests who stay in an ashram. You pay for the drive and not for a car that stands still for two weeks. Tell us both dates, and we plan the return pickup at the same time."
    ),
    S("Four days by taxi: Krishna's town first, then the Ganga",
      table(
        ["Day", "Morning", "Afternoon and evening", "Night"],
        [
          ["1", "Delhi to Vrindavan", "ISKCON, Prem Mandir when the lights come on", "Vrindavan"],
          ["2", "Banke Bihari at opening time, leave by 10", "Long drive to Haridwar, 7 to 8 hours", "Haridwar"],
          ["3", "Har Ki Pauri, ropeway to Mansa Devi", "Rishikesh, aarti by the river", "Rishikesh"],
          ["4", "Bridge walk, late breakfast", "Drive to Delhi, 5 to 6 hours", "Delhi"],
        ]
      ),
      "The second day is the price for seeing all three. You can soften it with a night in Delhi between the two halves. That makes five days and no drive longer than six hours.",
      "Travelling straight from the airport? Vrindavan works on the day of arrival if you land before the afternoon. The [Delhi airport taxi](" + AIRPORT + ") page shows a table of landing times."
    ),
    S("Vrindavan temples: an order that saves your feet",
      ol(
        "**Banke Bihari.** The most loved and the most crowded. Go when the doors open.",
        "**Radha Vallabh.** A few lanes away, with beautiful singing.",
        "**Radha Raman.** Small, old and very peaceful.",
        "**Nidhivan.** The grove of twisted trees. It closes before dark.",
        "**ISKCON Krishna Balaram Mandir.** Kirtan through the day and clean food.",
        "**Prem Mandir.** White marble, garden scenes and coloured light after sunset."
      ),
      h3("Banke Bihari temple timings"),
      table(
        ["Season", "Morning", "Evening"],
        [
          ["Summer, about April to October", "7:45 am to 12 noon", "5:30 pm to 9:30 pm"],
          ["Winter, about November to March", "8:45 am to 1 pm", "4:30 pm to 8:30 pm"],
        ],
        "Common times in 2026 listings. Some reports mention longer hours, so check the day before."
      ),
      "Cars cannot enter the old lanes. The driver parks outside, and you take an e-rickshaw for a few rupees. Agree on the fare first.",
      "**Watch your glasses.** The monkeys of Vrindavan steal spectacles and trade them for a packet of juice. Put them in your bag near the temples. Phones are safer in the car."
    ),
    S("ISKCON Vrindavan for devotees from South Africa",
      "If you know the lotus-shaped Sri Sri Radha Radhanath Temple in Chatsworth, you will feel at home within a minute. The songs are the same. The crowd is larger.",
      table(
        ["Time", "What to join"],
        [
          ["Before dawn", "Mangala arati. Go to bed early"],
          ["Morning", "Japa, darshan of the deities, class"],
          ["Midday", "Prasadam and a rest. Many temples close"],
          ["Late afternoon", "Walk to the old temples or the Yamuna"],
          ["Evening", "Sandhya arati and long kirtan"],
        ],
        "The exact schedule changes with the season and is posted at the temple."
      ),
      "The temple guesthouse and the ashrams nearby fill quickly in Kartik, which is October and November, and around Gaura Purnima in March. Write to them yourself months ahead. We only provide the cab.",
      "**Govardhan parikrama** is about 21 km on foot. The driver brings you to the start before sunrise and waits at the end with water and dry socks. Barsana and Nandgaon make a good second day by car."
    ),
    S("Mathura and Krishna's birthplace",
      "Mathura is 12 km from Vrindavan and older than most cities you have ever visited. The **Krishna Janmasthan** temple stands at the place where tradition says Krishna was born in a prison cell.",
      "Security is strict. Phones, cameras, bags and car keys with a remote go into the cloakroom or stay with the driver. Carry your passport and a little cash. Like many temples, it closes for some hours around midday.",
      "At Vishram Ghat the evening aarti on the Yamuna is smaller than the famous ones on the Ganga, and you can stand close to it. Do not leave without peda, the milk sweet of the city.",
      `Agra is only an hour and a half further south. If you have never seen the Taj Mahal, stay one more night. Our page for a [Taj Mahal taxi from Delhi](${TAJ}) has the ticket prices and the best hour.`
    ),
    {
      ...S("Haridwar: Har Ki Pauri, aarti and the family registers",
        "**Har Ki Pauri** is the main bathing ghat. In the evening, priests lift heavy lamps with many flames, bells ring, and small leaf boats with candles float away. Come an hour before sunset if your parents want to sit.",
        h3("Bathing safely"),
        "The water is cold and fast in every season. Hold the chains, stay on the steps and keep children in your arms. There are changing cabins for women.",
        h3("Names of your forefathers"),
        "Some priests in Haridwar keep handwritten family registers called vahi, sorted by home district and caste name. Families have used them for generations. If you know the village that your people left, you can ask. Finding an entry is luck, and after 150 years it is rare. Agree on the fee before they search.",
        h3("Temples on the hills"),
        "Mansa Devi and Chandi Devi have ropeways. Go in the morning, because the queue grows after ten."
      ),
      photo: img("/guest-photos/haridwar-ghantaghar-clock-tower-evening-visitors.jpg", 899, 599, "Evening at the clock tower in Haridwar", "Two women standing in front of the clock tower and market umbrellas in Haridwar at dusk"),
    },
    S("Haridwar Kumbh 2027: read this before you choose dates",
      "Travel sites report an **Ardh Kumbh in Haridwar from 14 January to 20 April 2027**. We have not seen an official list of bathing days, so treat these dates as likely and not as final.",
      table(
        ["If you travel...", "Expect", "Do this"],
        [
          ["On a main bathing day", "Closed roads, walks of several kilometres", "Arrive a day earlier or stay away"],
          ["On other days in the period", "More people, higher room prices", "Book early, sleep in Rishikesh"],
          ["With parents over 70", "Long distances on foot", "Choose October or November"],
          ["From late April", "Normal traffic, hot days", "Start before sunrise"],
        ]
      ),
      "During road closures a cab may have to stop at a parking area far from the river. The fare stays as agreed, but the last part is by shuttle or on foot. We tell you what we know on the evening before."
    ),
    {
      ...S("Rishikesh: yoga, river and mountain air",
        "**Rishikesh yoga** is a huge offer. There are ashrams with rules, studios with sea-green walls and schools that hand out certificates.",
        table(
          ["Stay", "Typical length", "Suits"],
          [
            ["Drop-in class", "60 to 90 minutes", "Curious travellers"],
            ["Yoga retreat", "3 to 7 days", "A rest after a busy year"],
            ["Ashram stay", "3 days or more", "People who like silence and early mornings"],
            ["Teacher training, 200 hours", "About 3½ weeks", "Serious students"],
          ]
        ),
        "For a teacher training, check the school's registration, ask former students and read the refund rules. Ask the school which visa it recommends for your course, and compare the answer with our [India visa guide for South Africans](" + VISA + ").",
        "The evening aarti at Parmarth Niketan and Triveni Ghat is gentler than the one in Haridwar. Meat and alcohol are not sold in the town area."
      ),
      photo: img("/uae/travellers-we-love-rishikesh-wall.webp", 1040, 694, "Two travellers at a painted wall in Rishikesh", "Two women in sun hats standing beside a wall painted with butterfly wings and the words We Love Rishikesh"),
    },
    S("Rafting, waterfalls and the Beatles ashram",
      "Not everyone in the family wants to meditate. Rishikesh has enough for the others.",
      table(
        ["Activity", "Season", "Good to know"],
        [
          ["Rafting on the Ganga", "About late September to June", "Closed in the monsoon. Helmet and jacket always"],
          ["Beatles ashram (Chaurasi Kutia)", "All year", "Ticket at the gate, art on old walls"],
          ["Neer waterfall", "All year", "Short, steep walk"],
          ["Kunjapuri temple at sunrise", "Clear months", "Leave at 4:30 am, snow peaks on good days"],
          ["Vashishta cave", "All year", "Quiet place, 45 minutes by car"],
        ]
      ),
      "Book rafting with a registered operator, ask the age limit for children and tell them if someone cannot swim. The driver waits at the end point with the dry clothes."
    ),
    S("Cab or train to Haridwar, and how to reach Rishikesh?",
      table(
        ["Way to travel", "Advantage", "Disadvantage"],
        [
          ["Private cab", "Door to door, stops when you want", "Weekend traffic near Haridwar"],
          ["Shatabdi train to Haridwar", "About five hours, no traffic", "Fixed time, then another taxi"],
          ["Flight to Dehradun", "Under an hour in the air", "Airport time on both sides, 35 km to Rishikesh"],
          ["Night bus", "Cheap", "Little sleep, arrives in the dark"],
        ]
      ),
      "For one person with a small bag the train is good value. From three people, or with parents and suitcases, the cab usually wins. Leave Delhi at six on a weekday. On Saturday mornings half the capital has the same idea."
    ),
    S("Rate list for all vehicles",
      fleetTable("za", [4, 5], "Per vehicle with driver and 250 km a day. Tolls, parking, state tax and GST are extra."),
      `Kirtan groups and yoga classes often travel with ten to twenty people. Drums and mats need space as well, so read the seat advice on our page for [India group tours by minibus](${GROUP}).`
    ),
    S("Calendar 2027 for Krishna's land and the upper Ganga",
      table(
        ["Date", "Event", "Where it is felt"],
        [
          ["14 January to 20 April", "Ardh Kumbh, dates not official", "Haridwar"],
          ["First week of March", "International Yoga Festival, usual period", "Rishikesh"],
          ["Mid to late March, main day 22 March", "Holi", "Barsana, Vrindavan, Mathura"],
          ["Second half of July", "Kanwar Yatra, roads closed in part", "Haridwar"],
          ["25 August", "Krishna Janmashtami", "Mathura, Vrindavan"],
          ["October and November", "Kartik month", "Vrindavan, Govardhan"],
          ["29 October", "Diwali", "Everywhere"],
        ],
        "Hindu dates can move by one day. Ask us before you buy the flight."
      ),
      "Holi in Vrindavan looks wonderful in films. In the lanes it is rough, wet and very full. With small children, watch from a roof or celebrate at your hotel. **Janmashtami 2027** falls in the rainy season. Take sandals with grip and start each visit early."
    ),
    S("Three days only: Haridwar and Rishikesh from Delhi",
      "If Vrindavan has to wait for another year, this shorter tour gives the river more time.",
      ol(
        "**Day one.** Leave Delhi at six and stop for paratha near Khatauli. Reach Haridwar before noon. Rest, then see the evening aarti at Har Ki Pauri.",
        "**Day two.** Ropeway to Mansa Devi at opening time. Drive to Rishikesh for lunch. Walk across a bridge, sit by the water and join a yoga class at five.",
        "**Day three.** Sunrise at Kunjapuri or a raft on the river. Start back at one o'clock and be in Delhi by dinner."
      ),
      "The three-day fare is the same whether you sleep in Haridwar or Rishikesh. We suggest one night in each. Haridwar is at its best at dawn and dusk, and Rishikesh in the hours between."
    ),
    S("Where to stay: ashram, guesthouse or river hotel",
      table(
        ["Town", "Choice", "What to check"],
        [
          ["Vrindavan", "ISKCON guesthouse or an ashram", "Curfew at night, booking by email, ID rules for foreigners"],
          ["Vrindavan", "Hotel on the Chhatikara road", "Easy for the car, but you need a ride to the old temples"],
          ["Haridwar", "Hotel near Har Ki Pauri", "Noise before dawn, parking, steps"],
          ["Haridwar", "Hotel on the highway side", "Quieter, ten to twenty minutes from the ghat"],
          ["Rishikesh, Tapovan", "Studios, cafés, hostels", "Steep lanes. Heavy bags are hard work"],
          ["Rishikesh, Swarg Ashram", "Ashrams by the river", "Cars stop outside, last part on foot"],
          ["Above Rishikesh", "Resorts and river camps", "Mountain road, little to do at night"],
        ]
      ),
      "Every hotel must register foreign guests, and some small guesthouses are not set up for it. Ask before you pay: Do you accept guests with a South African passport? A clear yes in writing saves you a search at ten in the evening.",
      "Give us the exact address. A hotel in Rishikesh can be on either side of the river, and the wrong side means another half hour."
    ),
    S("Going further: Dehradun, Mussoorie and the Char Dham",
      "Rishikesh is the gate to the Himalaya. If you have more days, the same cab can carry on.",
      table(
        ["From Rishikesh to", "Drive", "When"],
        [
          ["Dehradun", "about 1½ hours", "All year"],
          ["Mussoorie", "about 3 hours", "March to June, October to December"],
          ["Devprayag, where the Ganga gets its name", "about 2½ hours", "All year, slow after rain"],
          ["Badrinath and Kedarnath base", "1 to 2 long days", "About May to early November"],
        ]
      ),
      "The four shrines of the Char Dham close in winter and need a free registration before you go. Hill roads can be blocked by landslides in the monsoon, so leave two spare days before your flight home. People with heart or lung trouble should talk to their doctor first, because Kedarnath lies above 3,500 metres."
    ),
    S("Food, clothing and manners in the three towns",
      ol(
        "Cover shoulders and knees at temples and on the ghats.",
        "Take shoes off before the steps, not on them.",
        "Ask before you photograph sadhus or people who bathe.",
        "Expect vegetarian food. Try kachori in Mathura, aloo puri in Haridwar and a river-side thali in Rishikesh.",
        "Carry a shawl from November to February. Nights in Rishikesh fall to about 8°C.",
        "Bring mosquito spray from July to October.",
        "Keep coins and ten-rupee notes for offerings and e-rickshaws."
      ),
      "A vegetarian driver is not guaranteed, but every driver respects the place. He will not smoke in the car or bring meat into it. If your group keeps a fast day, tell him. He can find fruit, milk and fasting meals."
    ),
    S("Health and comfort on the road to the Ganga",
      table(
        ["Topic", "Advice"],
        [
          ["River water", "Take it home in a sealed bottle if you wish, but do not drink it"],
          ["Bends above Rishikesh", "Sit in front, look ahead, take a tablet before you start"],
          ["Cold baths", "Ask your doctor first if you have a heart condition"],
          ["Long days on foot", "Plasters, soft sandals and a rest at noon"],
          ["Dust and smoke", "A mask in winter, above all between Delhi and Meerut"],
          ["Pharmacy", "Easy to find in all three towns. Bring your own prescription medicine"],
        ]
      ),
      "The road from Delhi to Haridwar has wide parts and slow parts. Sugar cane trucks fill it from November to March, and holiday traffic fills it on long weekends. Your driver may take the canal road or another way round. Let him choose. He hears about jams from other drivers before the phone does."
    ),
    S("Small signs that a yoga school or ashram is a good one",
      ol(
        "It answers emails with names, times and prices, and not only with photos.",
        "The teacher's training is listed, and past students can be contacted.",
        "Rules for silence, food and phones are sent before you pay.",
        "You can take one class before you book a full month.",
        "Women have their own rooms and a person to talk to.",
        "The refund policy is in writing."
      ),
      "Trust your feeling after the first day. If a place makes you uneasy, you can leave. Call us, and we will see how soon a car can fetch you."
    ),
    S("Three sample trips from South Africa",
      h3("A devotee couple, nine days"),
      "Airport to Vrindavan, six nights near the temple, one day at Govardhan, one at Barsana, back to Delhi. The car comes for the first ride, the day trips and the last ride.",
      h3("Three sisters with their mother, five days"),
      `Haridwar for the ashes of their father, Rishikesh for two nights of rest. An Ertiga for five days is ${fare(20000)}. Papers and the priest are arranged by the family before they fly.`,
      h3("A yoga student from Cape Town, one month"),
      "One-way cab from Delhi airport to the school, one-way cab back. On free days she walks, and she saves the cost of a waiting car.",
      "These are examples to show how a plan is built, not reports of past guests."
    ),
    S("Book the taxi and continue your journey",
      "Write to us on [WhatsApp](" + WA + ") with your date, your hotel or ashram and the number of people. Tell us if somebody needs a front seat or a slow morning. We send the fare in writing, and a 15% advance holds the car.",
      `If you want to go deeper into the holy places, the [Varanasi and Ayodhya temple tour](${TEMPLES}) is the natural second chapter. For a holiday that mixes temples with cities and shopping, look at the 14-day plan on [India tours from South Africa by taxi](${TOURS}). All rates and cities are on the main page for a [taxi in India for South Africans](${HUB}).`
    ),
  ],
  faqs: [
    Q("How much is a taxi from Delhi to Vrindavan?", `A same-day return trip of about 330 km costs ${fare(4130)} in a sedan. Tolls, parking, state tax and GST are added.`),
    Q("Can I visit Vrindavan and the Taj Mahal in one day?", "It is possible with a very early start, but you will see little of Vrindavan because temples close at midday. Two days are better."),
    Q("How far is Haridwar from Rishikesh?", "About 25 km. The drive takes 45 minutes to an hour, and longer at weekends."),
    Q("How long is the drive from Vrindavan to Haridwar?", "Seven to eight hours with breaks. Many guests sleep in Delhi on the way."),
    Q("Is ISKCON Vrindavan open to visitors who are not devotees?", "Yes. Dress modestly, take off your shoes and join quietly. Entry is free."),
    Q("What are the Banke Bihari temple timings in winter?", "Most 2026 listings say 8:45 am to 1 pm and 4:30 pm to 8:30 pm. Check again the day before, as the temple changes its hours."),
    Q("When does the Haridwar Kumbh take place in 2027?", "Travel sites name 14 January to 20 April. We have not found an official list, so keep your plans flexible."),
    Q("Is Rishikesh safe for a woman travelling alone?", "It is one of the easier towns in North India, with many solo guests. Arrive by daylight and avoid empty riverbanks at night."),
    Q("Can I book a one-way cab to an ashram?", "Yes. You pay for the drive to Rishikesh or Vrindavan, and we collect you again on the day you choose."),
    Q("Is rafting in Rishikesh open all year?", "No. It normally stops for the monsoon, from about July to mid-September."),
    Q("Can we perform a ritual for our parents in Haridwar?", "Yes. Your family priest or hotel can recommend a pandit. Agree on the full price first. We provide the car and wait."),
    Q("Is meat or alcohol available in Rishikesh, Haridwar or Vrindavan?", "Not in the holy areas. Enjoy the vegetarian food and keep other wishes for Delhi."),
    Q("Which car is best for the road to Rishikesh?", "A sedan is fine for two or three people. Four or more with luggage are more comfortable in an Innova Crysta."),
    Q("What is the best month for Vrindavan and Rishikesh?", "November and February. In 2027, late October and November avoid the Kumbh period in Haridwar."),
  ],
}
