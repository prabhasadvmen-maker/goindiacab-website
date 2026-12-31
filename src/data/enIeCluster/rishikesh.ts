import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type IePage } from "./shared"

// Checked 31 December 2026. Day rates: 250 km x published rate + ₹500 (sedan 3,250 / Ertiga 4,000 / Crysta 4,500). €1 = ₹99.35 (src/lib/fx.tsx).
// One-way fares are those of /delhi-to-rishikesh-cab. Beatles Ashram ₹1,200, rafting ₹1,000 to ₹1,500, Bajrang Setu glass deck ₹100 and the
// expressway toll come from travel sites and news reports: RECHECK. Yoga festival 9 to 15 March 2027 is on internationalyogafestival.org.
// Keywords: Google Ads Keyword Planner, Ireland, English, 31 Dec 2026 (3,861 ideas) and Search Console, 12 months. Rishikesh, Shimla, Manali 100 to 1k a month;
// delhi to rishikesh cab / taxi fare / cab price, himalayas tour, himalaya tour packages, rishikesh yoga retreat, rafting in rishikesh 10 to 100.
// Retreat prices (about US$170 to 500 for 5 to 7 days) are bookretreats.com listings: RECHECK.
// Ardh Kumbh 14 Jan to 20 Apr 2027 (main baths 6 Mar, 8 Mar, 14 Apr) is press reporting: RECHECK with the mela administration.
export const rishikesh: IePage = {
  slug: "delhi-to-himalayas-rishikesh-taxi",
  navTitle: "Delhi to Rishikesh and Himalayas taxi",
  navNote: "Cab fares in euro, 3 to 10-day hill routes, yoga, rafting, Shimla and Manali",
  metaTitle: "Delhi to Rishikesh Taxi Fare 2027: Himalayas Tour by Cab",
  metaDescription: "Delhi to Rishikesh taxi fare in euro for 2027: airport cab, yoga retreat and rafting trips, and Himalayas tours by car to Mussoorie, Shimla and Manali.",
  h1: "Delhi to Rishikesh Taxi",
  h1Tagline: "Himalayas Tour from Delhi by Cab",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "delhi to rishikesh taxi",
  ctaHeading: "Get your Rishikesh taxi fare",
  intro: "A **Delhi to Rishikesh taxi** covers about 240 km in five to six hours and sets you down where the Ganges comes out of the mountains. You can book the cab for that one drive, or keep it for a longer **Himalayas tour from Delhi** with Mussoorie, Shimla or Manali. Below are the 2027 fares in euro, the route, the right car for hill roads and what to do once you arrive.",
  quick: {
    q: "How much is a taxi from Delhi to Rishikesh?",
    a: "A one-way sedan costs about **₹5,000 to ₹6,500 (€50 to €65)**, and a small hatchback starts at ₹3,800 (€38). If the car stays with you, **three days** come to ₹9,750 (€98) in a sedan or ₹13,500 (€136) in an Innova Crysta. You pay for the car, not per seat. Toll, parking, state tax and GST are added.",
  },
  hero: img("/tour-photos/laxman-jhula-rishikesh-bridge-over-the-ganga.jpg", 1250, 834, "The Ganges and the first Himalayan hills at Rishikesh", "Footbridge over the green Ganges in Rishikesh with temples on the far bank and forested hills behind"),
  sections: [
    S("Delhi to Rishikesh taxi fare 2027 in euro",
      table(
        ["Taxi", "One way", "3 days", "5 days", "7 days"],
        [
          ["Sedan, 2 to 3 people", "₹5,000 to ₹6,500 (€50 to €65)", "₹9,750 (€98)", "₹16,250 (€164)", "₹22,750 (€229)"],
          ["Ertiga, 3 to 4 people", "On request", "₹12,000 (€121)", "₹20,000 (€201)", "₹28,000 (€282)"],
          ["Innova Crysta, 4 to 5 people", "On request", "₹13,500 (€136)", "₹22,500 (€226)", "₹31,500 (€317)"],
        ],
        "The day prices hold 250 km a day and the driver's allowance. Extra: toll, parking, Uttarakhand or Himachal tax, GST."
      ),
      "Which one do you need? Book **one way** if you will stay put for a yoga course of a week or more. Book **by the day** if you want the cab for Haridwar, the viewpoints and the road home. For a stay of two nights the two add up to almost the same money, and the day booking gives you a car on the spot.",
      "A price far below these usually leaves something out. Ask any company three questions: is the empty return included, who pays the state tax, and what does a kilometre above the limit cost?"
    ),
    {
      ...S("Which cab is best for the Himalayas?",
        "The road to Rishikesh is flat, and any car manages it well. The choice matters **above** the town, where the bends begin.",
        ol(
          "**Sedan:** right for two people with two cases who go to Rishikesh, Haridwar or Mussoorie.",
          "**Ertiga or Carens:** a third row for a family, with less room for bags when every seat is taken.",
          "**Innova Crysta:** our advice for Shimla, Manali and any tour above five days. It sits higher, pulls better uphill and is kinder to backs.",
          "**Tempo Traveller:** for yoga groups and clubs. It is slower on narrow roads, so add an hour to each hill day."
        ),
        "Tell us the real number of suitcases. Yoga mats, hiking boots and a month's clothes fill a boot faster than you think."
      ),
      photo: img("/guest-photos/couple-with-go-india-cab-sedan-roof-luggage-hill-road.jpg", 1086, 1357, "Bags on the roof, mountains ahead", "Couple standing beside a white Go India Cab car with luggage on the roof on a mountain road"),
    },
    S("Himalayas cab rate list: every vehicle for 2027",
      fleetTable("ie", [3, 7], "Prices for the whole vehicle, 250 km and one driver per day, with ₹500 driver allowance counted. Converted at about ₹99.35 to the euro."),
      "Hill tours rarely use all their kilometres, because a mountain day may be only 120 km long. Those spare kilometres carry over to the long drive back to Delhi. If your plan has a full rest day, say so. We then check whether a one-way cab in each direction would be cheaper for you."
    ),
    S("Delhi to Rishikesh distance by road, time and route",
      table(
        ["Route", "Best for", "What to know"],
        [
          ["Meerut, Muzaffarnagar, Roorkee, Haridwar", "A stop in Haridwar, plenty of places to eat", "Slow near Haridwar on holy days"],
          ["Delhi to Dehradun Expressway, then south-east", "East and central Delhi, Mussoorie plans", "Opened in April 2026, toll by electronic tag only"],
        ],
        "Both are about 240 to 250 km. Allow five to six hours with one proper break."
      ),
      "News reports speak of two and a half hours from Delhi to Dehradun on the new expressway. That is from the edge of the city, without a stop. You still have to cross Delhi and then drive down to Rishikesh, so we go on planning with **five hours at the very least**.",
      "Leave at six in the morning. You are out of the capital before the traffic thickens, you have breakfast near Khatauli, and you reach the river in time for lunch. Friday afternoon is the worst moment to start, since half of Delhi has the same idea."
    ),
    {
      ...S("Delhi airport to Rishikesh cab: price and landing times",
        "A sedan from the airport to Rishikesh costs the same **₹5,000 to ₹6,500 (€50 to €65)** as from a hotel in the city. There is no direct flight from Dublin to Delhi, so most people arrive with a change behind them, often in the middle of the night. What then?",
        table(
          ["You land", "Our suggestion"],
          [
            ["2 am to 5 am", "Coffee, SIM card, then leave at first light"],
            ["6 am to noon", "Go straight away and arrive in the afternoon"],
            ["Noon to 3 pm", "Possible, but the last hour will be dark in winter"],
            ["After 3 pm", "Sleep near the airport and start next morning"],
          ]
        ),
        "The driver waits in the arrivals hall with your name on a board. Fares, meeting points and what to do if a flight is late are on our [Delhi airport taxi from Ireland](/en-ie/delhi-airport-taxi-from-ireland) page.",
        "You could also fly on to **Dehradun (Jolly Grant)**, which is under an hour from Rishikesh. It saves time only if the connection is short. With a wait of four hours in Delhi, the cab is just as quick, and your bags are handled once."
      ),
      photo: img("/guest-photos/delhi-airport-guests-goindiacab-sign-agra-transfer.jpg", 946, 946, "Just landed and ready to go", "Four smiling women with suitcases and warm jackets holding a GoIndiaCab sign outside the airport terminal"),
    },
    S("Best way to travel from Delhi to Rishikesh: taxi, train or bus?",
      table(
        ["Way", "Door to door", "Rough cost for two", "The catch"],
        [
          ["Private taxi", "5 to 6 hours", "€50 to €65 per car", "Slow on Friday and Sunday evenings"],
          ["Train to Haridwar, then local cab", "7 to 8 hours", "€25 to €45", "Good seats sell out, last 25 km by road"],
          ["Bus", "7 to 9 hours", "€10 to €30", "Little legroom, drop at the bus stand"],
          ["Flight to Dehradun, then cab", "6 to 7 hours", "€90 to €180", "Two airports for a very short flight"],
        ],
        "Our own planning figures. Rail, bus and air prices change daily."
      ),
      "The train is a pleasant choice for one person with a rucksack. From two people upwards the difference in price is small. Taxis also win on the thing that matters after a night flight: nobody has to find a platform.",
      "People often ask about the **Delhi metro to Rishikesh**. It does not go there. The metro and the faster regional line end on the plain, far short of the hills."
    ),
    S("Where do the Himalayas begin, and can you see them from Delhi?",
      "You cannot see the Himalayas from Delhi. The city lies on a flat plain, more than 200 km from the first slopes, and haze hides what little might be visible. On the road north, the first hills appear shortly before **Haridwar**.",
      "Rishikesh itself is only about 350 metres above the sea. The hills around it are green and steep, but they are the front step of the range, not the white peaks on the postcards. For snow on the horizon you have to climb a little:",
      table(
        ["Place", "Height", "From Rishikesh", "What you see"],
        [
          ["Kunjapuri temple", "about 1,650 m", "25 km, 1 hour", "Sunrise over a line of snow peaks"],
          ["Mussoorie and Landour", "about 2,000 m", "75 km, 3 hours", "Snow range on clear winter mornings"],
          ["Shimla", "about 2,200 m", "A full day by car", "Cedar forest, old hill town"],
          ["Auli", "about 2,800 m", "260 km, 10 hours", "Nanda Devi, ski slope"],
        ],
        "Heights and times are rounded."
      ),
      "For comparison, Carrauntoohil is 1,038 metres high. Even the small temple of Kunjapuri stands well above the roof of Ireland, and your taxi drives nearly to the door."
    ),
    S("Rishikesh and Haridwar by taxi: the 3-day trip",
      table(
        ["Day", "By cab", "On foot"],
        [
          ["1", "Delhi to Rishikesh, 240 km", "River walk, evening prayer with fire lamps"],
          ["2", "Kunjapuri at sunrise, back by ten", "Beatles Ashram, cafés, a yoga class"],
          ["3", "Haridwar, then Delhi by evening", "Bathing steps, cable car to a hill temple"],
        ]
      ),
      "The sum for a sedan is ₹9,750 (€98). The trip has 750 km in the price and uses about 550, so there is room for detours. It fits between two other parts of a holiday, or into the days before a flight home.",
      "Is one night enough? You would see the river and little else. We would rather you skipped Rishikesh than did it as a day trip, because ten to twelve hours in a car for two hours on the bank is poor value."
    ),
    S("5-day Himalayas tour by car: Rishikesh and Mussoorie",
      ol(
        "**Day 1:** Delhi to Rishikesh, with an early start.",
        "**Day 2:** a slow day by the river, without the car if you like.",
        "**Day 3:** rafting or a waterfall walk in the morning, then a class or a massage.",
        "**Day 4:** by Dehradun up to Mussoorie, afternoon in the lanes of Landour.",
        "**Day 5:** mountain view with your tea, then about 290 km down to Delhi."
      ),
      "This is the plan we would choose for a first **Himalaya trip from Delhi**. The drives are fair, you sleep in only two hotels, and you get both sides of the region: the holy river and the cool hill town. In a sedan it costs ₹16,250 (€164) for the car. Our [Delhi to Mussoorie cab](/delhi-to-mussoorie-cab-service) page describes the last climb."
    ),
    {
      ...S("Shimla and Manali tour from Delhi: 7 days by cab",
        table(
          ["Day", "Drive", "Night"],
          [
            ["1", "Delhi to Shimla, 350 km, 8 to 9 hours", "Shimla"],
            ["2", "None. Walk the Ridge and the Mall", "Shimla"],
            ["3", "Shimla to Manali, 250 km, 8 hours", "Manali"],
            ["4", "Solang valley", "Manali"],
            ["5", "Short trips, or a day off", "Manali"],
            ["6", "Manali to Chandigarh, 300 km", "Chandigarh"],
            ["7", "Chandigarh to Delhi, 250 km", "Flight home"],
          ],
          "Rounded distances. Snow, rain and roadworks add hours."
        ),
        "A week costs ₹22,750 (€229) in a sedan or ₹31,500 (€317) in the Innova Crysta. We recommend the second. Up here the road has more corners than the Ring of Kerry, and lorries on top of it.",
        "Do not try to put Rishikesh into the same seven days. Both lie in the Himalayas, but in different valleys, and there is a whole day of driving between them. Going to one of them only? A **Delhi to Shimla cab** starts at ₹4,500 (€45) one way and a **Delhi to Manali cab** at ₹6,500 (€65), both in a sedan. Stops and fares are on the [Delhi to Shimla cab](/delhi-to-shimla-cab) and [Delhi to Manali cab](/delhi-to-manali-cab) pages."
      ),
      photo: img("/tour-photos/shimla-snow-covered-hillside-houses-among-deodars.jpg", 1200, 628, "Shimla in winter", "Snow on the roofs of hillside houses among tall deodar trees in Shimla at dusk"),
    },
    S("10 days in North India: Taj Mahal first, mountains after",
      "Many Irish visitors want the great sights and the hills in one holiday. Ten days are enough if you keep the order simple:",
      table(
        ["Days", "Where", "Why here"],
        [
          ["1 to 2", "Delhi", "Get over the flight"],
          ["3 to 4", "Agra", "Taj Mahal at opening time"],
          ["5", "Back to Delhi", "Breaks the long drive north"],
          ["6 to 9", "Rishikesh and Haridwar", "Rest, river, yoga"],
          ["10", "Delhi airport", "Late flight only"],
        ]
      ),
      "The same taxi can do all of it, at ₹32,500 (€327) for a sedan. The busy days come first and the quiet ones last, so you fly home rested. Read the [Delhi to Taj Mahal taxi](/en-ie/delhi-to-taj-mahal-taxi) guide for tickets and closing days.",
      "With two weeks, put Jaipur in between. Our [Golden Triangle tour from Ireland](/en-ie/golden-triangle-tour-from-ireland) page has the day plans, and Rishikesh follows at the end. If forts and desert attract you more than hills, look at the [Rajasthan tour with driver](/en-ie/rajasthan-tour-with-driver) instead."
    ),
    {
      ...S("Rishikesh yoga retreat: 3, 5, 7 or 10 days with taxi",
        "Rishikesh calls itself the yoga capital of the world, and hardly a lane is without a school. You can drop into a class for a few euro, join a **yoga retreat for beginners** or train as a teacher for a month. On a large booking site, retreats of five to seven days with meals were listed at roughly €150 to €450 in December 2026. Is the car worth keeping while you practise? Compare:",
        table(
          ["Retreat", "Sedan kept all days", "Two one-way cabs", "Better choice"],
          [
            ["3 days", "₹9,750 (€98)", "₹10,000 to ₹13,000 (€101 to €131)", "Keep the car"],
            ["5 days", "₹16,250 (€164)", "₹10,000 to ₹13,000 (€101 to €131)", "Two cabs"],
            ["7 days", "₹22,750 (€229)", "₹10,000 to ₹13,000 (€101 to €131)", "Two cabs"],
            ["10 days", "₹32,500 (€327)", "₹10,000 to ₹13,000 (€101 to €131)", "Two cabs"],
          ],
          "Before toll, parking, state tax and GST. The retreat itself is booked with the school."
        ),
        h3("Before you pay for a course"),
        ol(
          "Ask who teaches each day, not only whose photo is on the website.",
          "Read reviews on more than one site, and look for those that mention food and rooms.",
          "Find out the time the gate closes at night.",
          "Check the refund rule in writing.",
          "Pay a small deposit first and the rest when you have seen the place."
        ),
        h3("Getting there with your bags"),
        "Send us the exact map pin. Many schools are in **Tapovan**, where cars reach most doors. Others are on the far bank in Swarg Ashram, where you walk the last part. Arrive the day before the course begins, because the first bell often rings at half past five.",
        "The official **International Yoga Festival** is announced for **9 to 15 March 2027** at Parmarth Niketan. Rooms go early, and so do taxis for that week."
      ),
      photo: img("/uae/travellers-we-love-rishikesh-wall.webp", 1040, 694, "Two guests at a painted wall in Rishikesh", "Two women in front of an orange mural with butterfly wings and the words We Love Rishikesh"),
    },
    S("Meditation retreats, ashrams and Ayurveda in Rishikesh",
      "Not everybody comes to stand on their head. For a **meditation retreat in India**, Rishikesh is the easiest start, since most teachers speak English and there is a café round the corner if the silence gets too loud.",
      table(
        ["Type of stay", "What a day looks like", "Good to ask"],
        [
          ["Ashram", "Early prayers, simple meals, some hours of service", "Are guests without experience welcome?"],
          ["Meditation course", "Sitting, breathing, long silences", "Do I have to hand in my phone?"],
          ["Ayurveda centre", "Talk with a practitioner, oil massage, special diet", "Who is the doctor, and what will I be given?"],
          ["Wellness hotel", "Yoga in the morning, spa and pool", "What is included, and what is charged later?"],
        ]
      ),
      "Tell the Ayurveda centre about every medicine you take, and talk to your GP at home first. Swallow no powder or pill whose contents nobody can name. The best **yoga ashram in Rishikesh** is not the most famous one but the one whose rules you can live with for a week."
    ),
    {
      ...S("Rafting in Rishikesh: price and season",
        "Rafting is the other reason people come. The water is green, cold and livelier than anything on the Liffey. The usual trip starts at **Shivpuri**, about 16 km above the town. Booking sites list it at roughly ₹1,000 to ₹1,500 (€10 to €15) per person.",
        "The season generally runs from **late September to the end of June**. During the monsoon the river is closed to rafts. The exact opening day depends on the water level.",
        "We drive you to the meeting point, and a licensed operator takes you down the river. Look at the helmets and jackets before you sign. Say openly if you are not a strong swimmer. Minimum ages differ between stretches and operators, so ask before you promise it to the children. Read your travel insurance as well: some policies count rafting as an extra.",
        "Keep dry clothes in the taxi, and leave your phone there too."
      ),
      photo: img("/tour-photos/white-water-rafting-guests-on-the-ganga-rishikesh.jpg", 960, 640, "After the rapids", "Four laughing travellers in red life jackets on a raft on the green Ganges"),
    },
    S("Riverside camps in Rishikesh and Shivpuri",
      "Along the road above the town, camps with tents or small huts stand on terraces over the water. A night there usually comes with dinner, breakfast and a fire in the cool months. It is fun with friends and less so if you hoped for quiet, because weekend groups bring loudspeakers.",
      "Three points before you book: ask whether the camp has a permit, whether the toilet is private and how far the tents are from the road. Some camps lie at the foot of a steep path. Your taxi waits at the top, so carry a small bag down and leave the big one locked in the boot."
    ),
    {
      ...S("Ganga aarti: the evening ceremony by the river",
        "At sunset, priests lift heavy brass lamps and move them in circles while bells ring and people sing. The **aarti** is a daily prayer to the river, free and open to all.",
        table(
          ["Place", "Mood", "Taxi stops"],
          [
            ["Parmarth Niketan, Rishikesh", "Songs, many foreign guests", "Across the river, 15 minutes on foot"],
            ["Triveni Ghat, Rishikesh", "Local families", "Close to the bathing steps"],
            ["Har Ki Pauri, Haridwar", "Huge, loud, unforgettable", "Outside the old centre"],
          ]
        ),
        "Be there 45 minutes early for a place to sit. Shoes come off near the water. If someone offers to say a prayer for your family, ask about the price first, or simply shake your head with a smile."
      ),
      photo: img("/tour-photos/ganga-aarti-flame-held-by-priest.jpg", 1080, 720, "Fire lamp at the evening prayer", "Priest holding a tall brass lamp with high flames in front of a crowd at night"),
    },
    S("Beatles Ashram and the bridges of Rishikesh",
      "In 1968 the Beatles came to the ashram of Maharishi Mahesh Yogi to learn meditation, and wrote dozens of songs, many of them for the White Album. The buildings were given up, and the forest moved in. Today you walk between domed huts and large murals. Recent guides give a ticket of about **₹1,200 (€12)** for foreigners and opening from 10 am to 4 pm or a little later. Bring your passport.",
      "The old **Lakshman Jhula** footbridge was closed for safety. Next to it stands the new **Bajrang Setu**, with a glass walkway on each side. According to press reports, the middle is free and the glass deck costs about ₹100 (€1). Ask your hotel which crossings are open on the day, as this changes.",
      "Monkeys rule the bridges. Do not carry food in your hand, and hold on to your sunglasses."
    ),
    {
      ...S("Haridwar: one stop on the way up or down",
        "Haridwar means gateway to God. For Hindus this is one of the holiest towns in India, and many families bring the ashes of their dead here. You will see joy and grief side by side on the same steps.",
        "Stop for two or three hours on the way back. Take the cable car to the **Mansa Devi** temple, look down on the river and its canals, and have a vegetarian lunch in the old town. Those who want the great evening ceremony should sleep there for a night.",
        "The driver cannot park near the river. You agree on a corner and a time, and exchange phone numbers before you get out. More about this road is on the [Delhi to Haridwar cab](/delhi-to-haridwar-cab-service) page."
      ),
      photo: img("/my/two-friends-clock-tower-haridwar.webp", 899, 599, "Early evening at the clock tower, Haridwar", "Two young women in front of the golden clock tower on the riverside square in Haridwar"),
    },
    S("Ardh Kumbh 2027 in Haridwar: when to avoid the road",
      "From **14 January to 20 April 2027** Haridwar is expected to host the Ardh Kumbh, a bathing festival that comes round about every six years. Millions of pilgrims travel on the road to Rishikesh. The main bathing days named in the press are **6 March, 8 March and 14 April**.",
      "On those dates, and for a day or two on either side, cars may be stopped far outside the town. If your holiday falls in this period, choose one of these answers:",
      ol(
        "Drive by the expressway and Dehradun, so that you come to Rishikesh from the other side.",
        "Travel in the middle of the week, away from the great bathing days.",
        "Go to Shimla or Mussoorie instead, and see Rishikesh another time.",
        "Come on purpose, with patience, a booked room and a whole spare day."
      ),
      "The authorities confirm road closures at short notice. Ask us for the latest news a few days before you travel, as an earlier start may be needed."
    ),
    S("Best time to visit Rishikesh, Shimla and Manali",
      table(
        ["Months", "Rishikesh", "Shimla, Manali, Mussoorie"],
        [
          ["January, February", "Sunny, 20°C by day, cold nights", "Snow, some roads shut"],
          ["March, April", "Warm and lively, good for rafting", "Spring, fresh, few crowds until mid-April"],
          ["May, June", "Up to 40°C", "Pleasant, but full of Indian families"],
          ["July to mid-September", "Heavy rain, no rafting", "Landslides: not advised"],
          ["Late September to November", "The best weeks", "Clear views, golden light"],
          ["December", "Mild days, 7°C at night", "Frost, first snow, Christmas crowds"],
        ],
        "Typical conditions. Mountain weather changes within hours."
      ),
      "For Irish school holidays, the **October mid-term** is the winner. Easter is good for the river, and in 2027 it falls at the end of March, between the main bathing days. July and August, when most people have leave, are the weakest months for the hills. Rajasthan's Udaipur or the south are better then."
    ),
    S("Mountain roads: what your driver does, and what you can do",
      "Hill driving is a skill of its own. The rule is simple: the car going uphill has right of way, you use the horn before a blind bend, and you never overtake on hope. Our drivers follow three habits that may surprise you.",
      ol(
        "**They stop at dusk.** A mountain road at night has no lights, no markings and now and then a cow.",
        "**They wait out heavy rain.** Stones come down during a storm and in the hour after it.",
        "**They let others pass.** Arriving ten minutes later is not a defeat."
      ),
      "If you easily feel sick in a car, ask for the front seat, eat dry toast rather than a fried breakfast, and look out at the road, not at your phone. Ginger sweets help some people. Your pharmacist at home can advise you on tablets.",
      "On some high stretches, such as those around the passes above Manali, outside taxis are limited and you change to a local cab. That is a rule of the area. You pay the local driver directly, and your own driver waits below."
    ),
    S("Higher into the Himalayas: Devprayag, Auli and the Char Dham",
      "Do you have more days? The road beyond Rishikesh is one of the great drives of India. It follows the Ganges upstream to **Devprayag**, 70 km away, where a green river and a brown one meet and take the name Ganga. That is a fine half-day trip by taxi.",
      "**Auli**, with its ski slope and its view of Nanda Devi, needs at least five days from Delhi and back. The [Delhi to Auli cab](/delhi-to-auli-cab-service) page has a plan.",
      "The four temples of the **Char Dham** are open only from about late April or May until autumn. They call for ten to twelve days, registration and good health, since some of them lie above 3,000 metres. This is a pilgrimage, not a side trip. See the [Rishikesh to Char Dham Yatra taxi](/rishikesh-to-char-dham-yatra-taxi) page.",
      "Going from sea level to these heights within two days is a strain. Sleep one night halfway, drink a lot and leave the wine for later."
    ),
    S("Hiking in the Himalayas, India: easy walks you can reach by taxi",
      "A **hiking trip in the Himalayas** does not have to mean Everest Base Camp. That one is in Nepal anyway, and takes two weeks. These walks begin where our car can stop:",
      table(
        ["Walk", "Length", "Start by taxi", "Level"],
        [
          ["Neer Garh waterfall", "1 to 2 hours", "15 minutes from Rishikesh", "Easy, wet stones"],
          ["Landour circle, Mussoorie", "1 to 2 hours", "3 hours from Rishikesh", "Easy, paved"],
          ["Tungnath temple from Chopta", "3.5 km up", "7 hours from Rishikesh", "Medium, thin air above 3,000 m"],
          ["Nag Tibba", "2 days with a tent", "From Mussoorie or Dehradun", "Medium, take a guide"],
        ],
        "Rounded. Best from late September to November and from March to June."
      ),
      "Anyone who is happy on Croagh Patrick can manage the path to Tungnath, but the height slows everybody down. Snow closes it in winter. For longer treks book a local guide, ask about forest permits, and let our driver fetch you at the other end."
    ),
    S("Dharamshala and Amritsar: the western route to the hills",
      "**McLeod Ganj**, above Dharamshala, is the home of the Dalai Lama and of a large Tibetan community. You eat dumplings, turn prayer wheels and walk under a wall of snow mountains. From Delhi it is about 480 km, too much for one comfortable day.",
      "That is why we like to go by way of **Amritsar**: two nights at the Golden Temple, then a drive of five hours to the hills. Allow seven days for the loop. The first part is described in our [Delhi to Punjab taxi](/en-ie/delhi-to-punjab-taxi-from-ireland) guide, the second on the [Delhi to Dharamshala cab](/delhi-to-dharamshala-cab-service) page."
    ),
    S("Where to stay in Rishikesh, and how close the taxi gets",
      table(
        ["Area", "Suits", "Car access", "Double room"],
        [
          ["Tapovan", "Cafés, yoga schools, younger guests", "Good, steep lanes", "€20 to €60"],
          ["Swarg Ashram and Ram Jhula", "Ashrams, quiet evenings", "Limited, last part on foot", "€15 to €50"],
          ["Town, near Triveni Ghat", "Older guests, early departures", "Very good", "€25 to €60"],
          ["Upriver, towards Shivpuri", "Resorts, nature, rafting", "Good, few shops nearby", "€70 and above"],
        ],
        "Our estimate for planning. Weekends and March cost more."
      ),
      "Light sleepers should choose a room away from the main road, as horns begin at dawn. In winter ask two questions: is there a heater, and at what hours is the water hot?"
    ),
    S("Food, alcohol and good manners in a holy town",
      "Rishikesh is **vegetarian and dry**. No meat, no fish, no beer in the town. You will not miss much: the cafés above the river serve thali plates, wood-fired pizza, porridge and very good ginger tea. The bakeries know their banana bread.",
      "Drink filtered or sealed water. Eat where it is busy, and be careful with cut fruit and ice.",
      "Cover shoulders and knees near temples and at the river. Swimwear belongs on the raft, not on the bathing steps. Ask before you photograph a holy man. Some expect a tip for the picture, and that is fair if you agreed to it."
    ),
    S("Is Rishikesh safe for solo travellers from Ireland?",
      "Many women and men travel to Rishikesh alone, and it is easy to meet people in classes and cafés. The dangers are different from those of a big city. The most serious one is the **river**: the current is strong and the stones are slippery, even where the water looks calm. Stay on the steps with the chains.",
      ol(
        "Send the name of the driver and the car number to someone at home.",
        "Arrive by daylight and have the phone number of the hotel ready.",
        "Do not walk on forest paths after sunset. Elephants and leopards live in the reserve next door.",
        "Keep your distance from monkeys and dogs, and see a doctor at once after a bite.",
        "Be wary of teachers who want large sums or private sessions at night."
      ),
      "Read the India page of the Department of Foreign Affairs on ireland.ie before you book. The emergency number in India is **112**."
    ),
    {
      ...S("Yoga groups, hill walkers and clubs from Ireland",
        "Is your studio planning a retreat, or your walking club its yearly trip? One vehicle keeps everybody together. A 12-seat Tempo Traveller costs ₹6,000 (€60) a day. For three days that is ₹18,000 (€181), or about **€20 each for nine people**. Other sizes are listed under [minibus hire with driver](/en-ie/india-group-tour-minibus-hire).",
        "Name one person who speaks for the group and collects flight numbers. If people land at different hours, it is usually cheaper to let the first ones wait in an airport café than to send a second car.",
        "On narrow lanes in Tapovan or Mussoorie a minibus cannot turn. We stop at the nearest open space, so ask your hotel to send a small car for the luggage."
      ),
      photo: img("/guest-photos/friends-with-snack-basket-innova-crysta-hill-trip.jpg", 1400, 1050, "A group ready for the hills", "Six friends in jackets with a snack basket beside their cars outside a hotel in the hills"),
    },
    S("Himalaya trip cost: five days for two people",
      table(
        ["Item", "For two", "Each"],
        [
          ["Sedan taxi with driver, five days", "€164", "€82"],
          ["Toll, tax, parking (allowance)", "€36 to €50", "€18 to €25"],
          ["Four nights in good small hotels", "€140 to €240", "€70 to €120"],
          ["Rafting and Beatles Ashram", "€50 to €60", "€25 to €30"],
          ["Food and drink", "€70 to €110", "€35 to €55"],
          ["Yoga classes and tips", "€40 to €60", "€20 to €30"],
          ["**Together**", "**€500 to €684**", "**€250 to €342**"],
        ],
        "Only the taxi price is ours. The rest is an estimate, without flight, visa and insurance."
      ),
      "Four friends in an Innova Crysta pay about €57 each for the same five days of driving. That is where sharing really shows."
    ),
    S("Himalaya tour packages or your own taxi?",
      "Search for **Himalaya tour packages** and you find hundreds, most of them with fixed hotels and a full programme. That is convenient if you dislike planning. With your own cab you choose the rooms, sleep late when it rains and stay a day longer where you like it.",
      table(
        ["Question", "Package", "Taxi with driver"],
        [
          ["Who picks the hotels?", "The agency, from its list", "You"],
          ["Can the plan change?", "Rarely", "Yes, if rooms and kilometres allow"],
          ["Is the price easy to check?", "One sum for everything", "Car, hotels and tickets seen separately"],
          ["Who is it for?", "First-timers who want no decisions", "Couples, families, yoga guests"],
        ]
      ),
      "If you compare the two, take the hotel prices out of the package first. What is left is the car, and that you can hold against our rate list."
    ),
    S("Packing list for the river and the hills",
      ol(
        "Layers: a T-shirt, a fleece and a light rain jacket beat one thick coat.",
        "Trainers with grip, and sandals that stay on in water.",
        "Loose trousers for yoga, temples and long drives.",
        "Warm hat and gloves for Shimla or Manali from November to March.",
        "A travel adapter. Irish three-pin plugs do not fit Indian sockets.",
        "Small torch, sun cream and a refillable bottle.",
        "Cash in small notes, because hill cafés often have no card machine.",
        "Your own medicines, with a copy of the prescription."
      ),
      "Forgotten something? Rishikesh is full of shops with yoga clothes and shawls, at prices that make a second bag tempting."
    ),
    S("An Irish footstep in the Himalayas",
      "Long before the Beatles, a teacher from Dungannon in County Tyrone made this journey. **Margaret Noble** met the monk Swami Vivekananda in London, moved to India in 1898 and became known as **Sister Nivedita**. In her first summer she travelled with him to the mountains of Kumaon and Kashmir, and later wrote about it.",
      "She is remembered in India for the girls' school that she opened in Calcutta. Mention her name to an older Indian guest at breakfast, and you may have a friend for the day."
    ),
    S("Visa for a yoga trip to India",
      "Irish citizens can apply online for an e-Visa. The tourist version covers holidays and **short yoga programmes**. A long teacher training with a certificate may need another category, so ask the school what its students from Europe use, and check that against the official website.",
      "Fee, photo size and the arrival form are explained in our [India visa from Ireland](/en-ie/india-visa-from-ireland) guide. Keep a paper copy in your bag: hotels and ashrams must register every foreign guest."
    ),
    S("Rishikesh to Delhi taxi, and straight to the airport",
      "The way home is the same 240 km, but the clock matters more. Count back from your flight: three hours at the airport, six on the road and one in reserve. That makes **ten hours**.",
      table(
        ["Flight leaves", "Leave Rishikesh", "Our view"],
        [
          ["3 am to 5 am", "5 pm to 7 pm the day before", "Possible, partly in the dark"],
          ["10 am", "Midnight", "Better: sleep near the airport"],
          ["4 pm", "6 am", "Fine"],
          ["10 pm", "Noon", "Relaxed, with a stop in Haridwar if you start earlier"],
        ],
        "Add two hours on Sundays, on holidays and during the Ardh Kumbh."
      ),
      "The fare is the same as on the way up. Give us the pickup point as a map pin, because the car may have to wait at the edge of a lane that is closed to traffic."
    ),
    S("How to book your Delhi to Rishikesh cab",
      ol(
        "Decide: one way, or a taxi for several days.",
        "Send the date, the pickup place, the number of people and bags on [WhatsApp](" + WA + ").",
        "Add your flight number if we meet you at the airport, and the map pin of your hotel or yoga school.",
        "You get a written price with the car type, the kilometres and a list of the extras.",
        "Pay 15% to confirm. The rest follows during the trip.",
        "Before departure we send you the driver's name, phone number and number plate."
      ),
      "One-way fares for all cars are on the [Delhi to Rishikesh cab](/delhi-to-rishikesh-cab) page. For other routes, and to compare all cars, go to [private taxi in India for Irish visitors](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("What is the Delhi to Rishikesh taxi fare in 2027?", "About ₹5,000 to ₹6,500 (€50 to €65) one way in a sedan. A hatchback starts at ₹3,800 (€38). Toll and tax are extra unless your quote says otherwise."),
    Q("What is the distance from Delhi to Rishikesh by road?", "About 240 to 250 km, depending on the route and the pickup point. From Delhi airport it is slightly more than from the city centre."),
    Q("Is there a shared cab from Delhi to Rishikesh?", "Other companies sell single seats. We do not: our taxi is private, so you pay for the car and share it only with your own group."),
    Q("Can I hire a car in Delhi without a driver for Rishikesh?", "Some firms offer it, but we hire out cars with a driver only. For hill roads, unfamiliar traffic and tired eyes after a flight, that is also what we recommend."),
    Q("How much does a yoga retreat in Rishikesh cost?", "Five to seven days with meals were listed at about €150 to €450 on a large booking site in December 2026. Room type and teacher make the difference. The taxi is separate."),
    Q("Is Manali worth a visit in December?", "Yes, if you want snow and do not mind the cold. Days are short, some roads close, and Christmas week is busy and dear."),
    Q("How long does the drive from Delhi to Rishikesh take?", "Five to six hours for about 240 km. On Friday evenings, long weekends and bathing days it can take eight."),
    Q("How do I get from Delhi airport to Rishikesh?", "The simplest way is a pre-booked taxi from the arrivals hall to your hotel. The other choices are a flight to Dehradun or a train to Haridwar, each with a second cab at the end."),
    Q("Can you see the Himalayas from Delhi?", "No. The nearest hills are more than 200 km away, and the air is hazy. You need to travel to Mussoorie, Shimla or a viewpoint above Rishikesh."),
    Q("Which part of the Himalayas is closest to Delhi?", "The foothills at Haridwar and Rishikesh, five to six hours away by car. For snow views, Mussoorie is the nearest well-known hill town."),
    Q("Can you see snow in Rishikesh?", "Not in the town, which is low and mild. From Kunjapuri temple, an hour away by car, you can see snow peaks on a clear morning."),
    Q("Is Rishikesh or Shimla better for a first visit?", "Rishikesh for yoga, rafting and an easier drive. Shimla for cool air, forest walks and old buildings. With three days, choose Rishikesh."),
    Q("How many days do you need in Rishikesh?", "Two nights as a minimum and four for a real rest. Yoga courses usually last from one to four weeks."),
    Q("Is there a direct train from Delhi to Rishikesh?", "There are few direct trains. Most travellers take a train to Haridwar and a taxi for the last 25 km."),
    Q("Is a sedan enough for hill roads?", "Yes for Rishikesh, Haridwar and Mussoorie with two people. For Shimla and Manali we recommend an Innova Crysta."),
    Q("Can one taxi do Agra, Jaipur and Rishikesh?", "Yes. You keep the same car and driver, and pay by the day. Plan ten to fourteen days."),
    Q("Does the driver stay with us in the mountains?", "Yes, on a day booking. The allowance covers the driver's meals and bed, and the car is there when you need it."),
    Q("Do you arrange rafting or yoga courses?", "No. We provide the taxi. You book directly with the operator or school, and we fit the driving times around it."),
    Q("When is rafting in Rishikesh closed?", "During the monsoon, roughly from July to the middle or end of September. High water can also stop it on other days."),
    Q("Is alcohol allowed in Rishikesh?", "No, not in the town, and there is no meat either. Some resorts further out have their own rules."),
    Q("Is it safe to drive to the Himalayas in July and August?", "We advise against it. Heavy rain causes landslides, and roads can close for hours or days."),
    Q("Will the Ardh Kumbh affect my trip to Rishikesh?", "Yes, if you travel between mid-January and 20 April 2027. The days around 6 March, 8 March and 14 April are the most difficult."),
    Q("Can the taxi drop me at my ashram?", "If a car is allowed there, yes. On the Swarg Ashram side you walk or use a local cart for the last few hundred metres."),
    Q("Can I book only a one-way cab back to Delhi airport?", "Yes. Order it a few days ahead, and leave about ten hours before your flight."),
    Q("How much should I tip the driver?", "It is up to you. A few hundred rupees for each day is common if you were happy with the service."),
    Q("Is there phone signal on the way?", "Yes, along the main road and in the towns. In the valleys above Rishikesh it comes and goes."),
    Q("When should I book a Himalayas tour by taxi?", "Four to six weeks ahead for October, March and Christmas. In quieter months, a week is usually enough."),
  ],
}
