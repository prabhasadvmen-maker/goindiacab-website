import { p, h3, ol, table, type ClusterPage } from "./types"
import { PHOTO, TPH } from "./photos"
import { WA, localRatesTable, outstationRatesTable } from "./shared"

export const pagesE: ClusterPage[] = [
  // 9 ─────────────────────────────────────────────────────────────
  {
    slug: "first-trip-to-india-guide-for-americans",
    navTitle: "First trip to India guide for Americans",
    navNote: "Visa, jet lag, money, food, clothing and getting around, in plain language",
    metaTitle: "First Trip to India: Practical Guide for Americans",
    metaDescription: "Planning your first trip to India from the USA? Visa basics, jet lag, best season, money, food, dress, safety and getting around with a private driver.",
    h1: "First Trip to India: A Practical Guide for Americans",
    ctaHeading: "Book your first ride in India",
    primaryKeyword: "first trip to India from USA",
    intro: "India rewards visitors who arrive prepared. It is warmer, louder, more colorful and more crowded than most places in the United States, and a few simple decisions made before you fly will remove most of the stress. This guide covers the questions our American guests ask most: what to arrange, what to expect and how to move around once you land.",
    quick: {
      q: "What should Americans know before a first trip to India?",
      a: "Apply for a visa only on the **official government e-Visa portal**, check that your passport is valid for the period required, plan for **9.5 to 13.5 hours of time difference** and a slow first day, travel between **October and March**, drink only bottled or filtered water and arrange your transport in advance. A private driver removes the hardest parts of getting around.",
    },
    photos: [TPH.tajDome, TPH.tajFriends, TPH.rickshaw],
    photoAt: [2, 6],
    sections: [
      {
        heading: "Before you book: passport and visa",
        blocks: [
          p("US citizens need a visa to enter India. Most tourists apply for an e-Visa online, which is issued before departure and presented at immigration. **Apply only on the official government portal,** because many look-alike websites charge extra fees. Rules, fees and processing times change, so check the official site close to your travel date."),
          p("Your passport must be valid for the period the rules require and have blank pages. Make two copies and keep them apart from the original, along with a digital copy in your email. The US State Department publishes travel advisories and a program for enrolling your trip, which many travelers find helpful. Ask your doctor or a travel clinic about vaccines, malaria precautions and prescriptions well before you leave."),
          p("Within 72 hours before landing, complete the free [India e-Arrival Card](/blog/india-e-arrival-card) and the Air Suvidha health form. The guide shows every field."),
          p("This page offers practical guidance, not legal advice. For visa questions, always rely on the official portal and your airline."),
        ],
      },
      {
        heading: "Time difference and jet lag",
        blocks: [
          p("India does not use daylight saving time, and the United States does, so the gap changes twice a year. The table shows the difference in hours from India to each US zone."),
          table(
            ["US time zone", "India ahead (US standard time)", "India ahead (US daylight time)"],
            [
              ["Eastern", "10 hrs 30 min", "9 hrs 30 min"],
              ["Central", "11 hrs 30 min", "10 hrs 30 min"],
              ["Mountain", "12 hrs 30 min", "11 hrs 30 min"],
              ["Pacific", "13 hrs 30 min", "12 hrs 30 min"],
            ],
            "US daylight time runs from March to early November. India stays on one time, UTC+5:30, all year."
          ),
          p("Most travelers land after a long flight and an overnight crossing, so the first day is less productive than you expect. Keep day one light, get outside in the morning sun, eat at local mealtimes and avoid long naps. Plan the first real sightseeing day for day two. Our [Delhi airport taxi guide](/en-us/delhi-airport-taxi-for-us-travelers) explains the arrival, including late-night flights."),
        ],
      },
      {
        heading: "The best time of year to go",
        blocks: [
          p("October to March is the best season for northern India, including Delhi, Agra, [Jaipur](/en-us/rajasthan-road-trip-with-driver-for-us-travelers) and Rajasthan. Days are warm, nights are cool and the sky is clear. December and January bring morning fog that can delay flights and early drives, and the nights are cold. February and March are pleasant, with spring flowers and the festival of Holi."),
          p("April to June is very hot, often 40°C (104°F) or more, but it is a quieter season with lower prices. The monsoon runs from July to September, with humid days, heavy rain and green landscapes. If you must travel in summer, start early, rest in the afternoon and keep your days short."),
        ],
      },
      {
        heading: "Money, phones and plugs",
        blocks: [
          ol(
            "**Currency:** the Indian rupee (₹). Check the exchange rate before you travel, and use ATMs at banks or inside airports and hotels.",
            "**Cards:** major hotels, restaurants and shops accept cards. Small shops and street vendors prefer cash. Tell your bank about your trip.",
            "**Phone:** check your US carrier's international plan, or buy an Indian SIM from an official store with your passport and visa. Do not buy a SIM from a stranger.",
            "**Wi-Fi:** hotels and cafes usually have it. WhatsApp is the main way people in India communicate, including our team.",
            "**Plugs:** India uses 230-volt sockets with two or three round pins. Bring a universal adapter, and check that your charger supports 230 volts.",
            "**Cash for small things:** carry small notes for tips, chai and shoe-keepers."
          ),
          p("Pay for your transport through a booking page or a payment link from the company. Our [cost guide](/en-us/private-driver-in-india-cost-for-us-travelers) explains rupee fares and paying with a US card."),
        ],
      },
      {
        heading: "Food and water",
        blocks: [
          p("Food is one of the highlights of India, and most visitors eat well with a few simple habits. Drink only bottled or filtered water, and check that the seal is intact. Avoid ice in drinks unless it is from a trusted hotel. Eat freshly cooked food in busy restaurants, and be cautious with raw salads and cut fruit from street stalls."),
          p("Many dishes are spicy. If you prefer mild food, say so when you order, and start with simple dishes such as dal, rice, roti and grilled items. Vegetarian food is excellent and widely available, and many places in India are entirely vegetarian. Beef is not served in most restaurants, and pork is uncommon."),
          p("Carry stomach medicine, oral rehydration salts and hand sanitizer. If you get sick, rest, drink fluids and see a doctor if the symptoms continue. Our drivers can take you to a clinic, and your hotel can arrange a doctor to come to your room."),
        ],
      },
      {
        heading: "Clothing, temples and customs",
        blocks: [
          p("Dress is more conservative than in most of the US, especially for women and at religious sites. Light cotton or linen that covers shoulders and knees is comfortable in heat and respectful in temples, mosques and gurdwaras. A scarf is useful for covering your head at some sites. Shoes come off at the entrance of most religious buildings, so wear shoes that slip off easily and bring socks for hot marble in summer."),
          p("Visitors often remove their shoes at mosques and temples, such as the Jama Masjid at Fatehpur Sikri. Ask before photographing people, and be aware that some sites charge a camera fee or do not allow photos in certain areas. Greeting people with a smile and a 'namaste' is always welcome."),
          p("Public displays of affection are discouraged. Use your right hand for eating and giving, and avoid pointing your feet at people or at sacred objects. These small courtesies are noticed and appreciated."),
        ],
      },
      {
        heading: "Getting around: why most visitors hire a driver",
        blocks: [
          p("India has trains, domestic flights, auto-rickshaws, ride-hailing apps and long-distance buses, and all of them can work. But for a first visit with a tight schedule, a private car with a driver is the most relaxed option. The driver knows the roads, parks near the sights, carries your bags and waits while you visit monuments."),
          p("Driving yourself is not recommended. Traffic keeps to the left, lanes are loose and highways are shared with trucks, tractors, motorbikes and cattle. Your US driver's license is not enough on its own, and road conditions differ from anything at home. Our [vehicle guide](/en-us/sedan-innova-or-tempo-traveller-for-us-groups-in-india) helps you choose a car that fits your group and luggage."),
          p("In our experience, travelers who book an arrival pickup and a driver for the main route find the first days of the trip much easier. You see more, with less planning."),
        ],
      },
      {
        heading: "Safety, scams and common-sense habits",
        blocks: [
          p("India is welcoming and most visitors have no problems, but a few habits help. Keep your passport and valuables in the hotel safe, and carry a copy. Use a cross-body bag in crowds. Be careful with phones near open windows and in busy markets."),
          ol(
            "**Be wary of unsolicited help.** A stranger who says a monument is closed, or that your hotel has moved, may want to redirect you to a shop.",
            "**Agree on prices before you start.** This applies to rickshaws, guides, photographers and street performers.",
            "**Use official ticket counters.** Buy tickets at the gate or on the official website, not from touts outside.",
            "**Watch for commission stops.** Tell your driver and guide at the start if you do not want shopping stops.",
            "**Keep contact numbers handy.** Save your driver's number, the hotel's number and our 24/7 line before you leave the room."
          ),
          p("Solo travelers and women can travel safely with common-sense precautions, such as avoiding walking alone late at night and sharing your plans with someone at home."),
        ],
      },
      {
        heading: "What to pack",
        blocks: [
          ol(
            "**Documents:** passport, visa printout, flight details and a copy of your insurance. Keep copies separate from the originals.",
            "**Clothing:** light cotton layers, one warm jacket for winter mornings, a scarf and a hat. Add a rain jacket from June to September.",
            "**Shoes:** comfortable walking shoes that slip off easily, and sandals for hot days.",
            "**Health kit:** stomach medicine, rehydration salts, sunscreen, repellent, hand sanitizer and any prescriptions in their original packaging.",
            "**Electronics:** a universal plug adapter, a power bank and a phone with offline maps.",
            "**Small extras:** a refillable water bottle, wet wipes, tissues and a small flashlight."
          ),
          p("Pack lighter than you think. Laundry is cheap and quick in most hotels, and you will want room for souvenirs on the way home."),
        ],
      },
      {
        heading: "Crowds, queues and sightseeing manners",
        blocks: [
          p("Popular sights are crowded, particularly on weekends and holidays. Go early in the day, carry water and be ready to queue. Security checks are normal at major monuments, and bags may be inspected. Take only what you need."),
          p("Guides at the gates will offer their services. A licensed guide with an official badge adds real value at sites with a long history, but you are free to say no. Agree on a price before the tour starts, and tip at the end if you were happy."),
          p("Take photographs freely, but ask before photographing people, particularly women and children, and respect signs that forbid photos. Many sites have a separate fee for a video camera."),
        ],
      },
      {
        heading: "A simple first itinerary and how to book",
        blocks: [
          p("Seven to ten days is a good length for a first trip. Start in Delhi, take the Golden Triangle loop through Agra and Jaipur, and add a few days for Rajasthan or the Ganges towns if you have time. Our [Golden Triangle guide](/en-us/golden-triangle-private-driver-for-us-travelers) has a six-day plan, and the [Taj Mahal day trip guide](/en-us/delhi-to-taj-mahal-day-trip-for-us-travelers) explains Agra in detail."),
          ol(
            "Send your arrival date, your flight home and the places you want to see on WhatsApp.",
            "Review the fare breakup and choose a vehicle.",
            "Pay the advance to confirm.",
            "Receive the driver's name, phone number and car plate before you fly."
          ),
          p("Message us on [WhatsApp](" + WA + ") with any question, big or small. Our team answers day and night."),
        ],
      },
    ],
    faqs: [
      { question: "Do Americans need a visa for India?", answer: "Yes. Most tourists apply for an e-Visa on the official government portal before they fly. Rules and fees change, so check the official site near your travel date." },
      { question: "How many hours ahead is India of US time?", answer: "India is 10 hours 30 minutes ahead of US Eastern time in winter and 9 hours 30 minutes ahead during daylight saving time. Add one hour per time zone going west." },
      { question: "What is the best month for a first trip to India?", answer: "October to March suits northern India best. December and January have morning fog, and April to June is very hot." },
      { question: "Is the tap water safe in India?", answer: "Drink only bottled or filtered water, and check that bottle seals are intact. Avoid ice unless it is from a trusted hotel." },
      { question: "Can I drive myself in India with a US license?", answer: "It is not recommended. Traffic keeps left, roads are shared with trucks and animals and conditions differ from the US. A driver is the practical choice." },
      { question: "What should I wear at temples and monuments?", answer: "Cover shoulders and knees, bring a scarf and wear shoes that are easy to remove, because shoes come off at the entrance of most religious sites." },
      { question: "Do I need to tip in India?", answer: "Tipping is not mandatory. Many travelers tip drivers and guides at the end of a trip if they were happy with the service." },
      { question: "How long should a first trip to India be?", answer: "Seven to ten days works well: Delhi, the Golden Triangle and one extra area such as Rajasthan or Rishikesh." },
    ],
    related: ["delhi-airport-taxi-for-us-travelers", "golden-triangle-private-driver-for-us-travelers", "private-driver-in-india-cost-for-us-travelers", "rishikesh-haridwar-varanasi-trip-for-us-travelers"],
  },
  // 10 ────────────────────────────────────────────────────────────
  {
    slug: "sedan-innova-or-tempo-traveller-for-us-groups-in-india",
    navTitle: "Sedan, Innova or Tempo Traveller",
    navNote: "Which vehicle fits your group and your luggage, with seats, bags and rates",
    metaTitle: "Sedan, Innova or Tempo Traveller? Choosing a Car in India",
    metaDescription: "Which vehicle suits your trip in India? Compare sedan, Ertiga, Innova Crysta and Tempo Traveller by seats, luggage, comfort and rates for US groups.",
    h1: "Sedan, Innova or Tempo Traveller: Which to Book in India?",
    ctaHeading: "Tell us your group size and bags",
    primaryKeyword: "Innova Crysta or sedan for India trip",
    intro: "Indian cars are smaller than most American ones, and that surprises many visitors at the curb. A family of four with four large suitcases will not fit in a sedan, however well the driver packs it. Choosing the right vehicle before you book saves money, protects comfort on long drives and avoids a last-minute change at the airport. This guide shows how to decide.",
    quick: {
      q: "Which vehicle should I book for a trip in India?",
      a: "Book a **sedan** for 2 to 3 people with two large suitcases, an **Ertiga** for up to 6 people or 4 with a lot of luggage, an **Innova Crysta** for the most comfort on long days and a **Tempo Traveller** for groups of 9 to 26. Indian sedans have small trunks, so when in doubt for luggage, go one size up.",
    },
    photos: [TPH.tajFriends, TPH.amberLake, TPH.agraFortGroup],
    photoAt: [3, 5],
    sections: [
      {
        heading: "Why vehicle choice matters more in India",
        blocks: [
          p("A trip in India often means several hours in the car every day. You spend the morning driving to [Agra](/en-us/delhi-to-taj-mahal-day-trip-for-us-travelers), the afternoon at monuments and the evening on the road again. Legroom, air conditioning, the height of the seats and the space for bags stop being details. They decide whether the day is pleasant."),
          p("There is also the matter of size. American travelers are used to large sedans and SUVs with deep trunks. Indian cars are built for narrow streets and fuel economy, so a sedan has a compact trunk and a back seat for three adults that is snug on a long drive. Picking the right vehicle takes a minute and can change the whole trip."),
        ],
      },
      {
        heading: "The vehicles at a glance",
        blocks: [
          table(
            ["Vehicle", "Seats", "Large suitcases", "Best for"],
            [
              ["Sedan (Dzire or Etios)", "4", "2, plus carry-ons", "Couples and solo travelers; city days"],
              ["Ertiga or Carens", "6", "3–4 with 4 passengers", "Small families; more luggage"],
              ["Toyota Innova", "6", "4 with 4–5 passengers", "Family trips on a budget"],
              ["Innova Crysta", "6–7", "4–5 with 4 passengers", "Long drives; the most comfort"],
              ["Innova Hycross", "6", "4–5 with 4 passengers", "Premium comfort"],
              ["Tempo Traveller", "9 to 26", "Depends on seats", "Groups, weddings, tours"],
            ],
            "Luggage figures are a guide for standard checked suitcases; mention your bags when you ask for a quote."
          ),
          p("The seat count is a maximum. A six-seater is comfortable for four adults with luggage, and tight for six adults on a long drive. Think of the numbers as how many people can sit, not how many should."),
        ],
      },
      {
        heading: "The luggage question",
        blocks: [
          p("This is where most mistakes happen. A typical American traveler arrives with one or two large checked suitcases and a carry-on each. In a sedan, two large suitcases and a few small bags fit in the trunk. Three large suitcases do not, and bags on the back seat leave less room for passengers."),
          ol(
            "**Count the large bags,** not the people. Two people with two big suitcases fit in a sedan. Two people with four big suitcases need an Ertiga or Innova.",
            "**Remember souvenirs.** You will buy rugs, textiles and gifts. Leave some room for the trip home.",
            "**Think about the airport.** A sedan that works in town can be too small for the airport run with all your luggage.",
            "**Tell us your bags in advance.** Share the number and size of bags when you book, and we will suggest a car.",
            "**Do not stack bags on the roof.** For safety and weather, keep luggage inside the car."
          ),
          p("A group with a lot of luggage and three or four people is usually better in an Ertiga or an Innova than in two sedans. It costs less and keeps the group together."),
        ],
      },
      {
        heading: "Which vehicle for which group",
        blocks: [
          h3("Solo traveler or couple"),
          p("A sedan is usually enough, and it is the cheapest per kilometer at ₹11. For a long trip, such as a [Golden Triangle](/en-us/golden-triangle-private-driver-for-us-travelers) loop, consider an Innova Crysta if you want to stretch out on the back seat. The extra cost is modest across a few days."),
          h3("Family of four"),
          p("An Ertiga or Innova gives each person space and holds suitcases properly. For long drives, an Innova Crysta is the most comfortable of the group, with higher seats and a smoother ride. See the [Delhi to Agra Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi) page for an example."),
          h3("Three generations"),
          p("Choose an Innova Crysta, with higher seats and wide doors that are easier for older travelers. If you are traveling with more than six people, split into two cars or move to a Tempo Traveller."),
          h3("Friends or a large family"),
          p("Eight or more people are best in a Tempo Traveller. The 12-seater is the most common, and larger versions seat 16, 20 and 26. The photo on this page shows a group welcomed beside one at Delhi Airport."),
        ],
      },
      {
        heading: "How comfortable is each on a long drive?",
        blocks: [
          p("Comfort depends on seat height, legroom, suspension and air conditioning. Sedans are fine for a few hours, but the back seat can feel low and snug after five. The Ertiga has a higher seating position and a third row, so the middle row has more room. The Innova Crysta is the favorite of experienced guests, with a steady ride and good legroom."),
          p("The Innova Hycross is the newest option and has the most refined cabin. It costs more, and for most visitors the Crysta is already comfortable enough. If anyone in your group is tall or has back trouble, the extra space of an Innova is worth the price."),
          p("Whatever car you choose, ask the driver to stop every two to three hours. Stretching your legs makes a long day easier, and it is part of the normal routine."),
        ],
      },
      {
        heading: "Tempo Traveller: when a bus-size van makes sense",
        blocks: [
          p("A Tempo Traveller is a high-roof passenger van with rows of seats, air conditioning and room for bags at the back. It is the right choice for family reunions, wedding parties, school groups and corporate teams. The seats are comfortable on long drives, and everyone travels together."),
          p("Rates are higher per kilometer than for cars, but split across many passengers they are low. A 12-seater costs ₹5,500 for an 8-hour, 80 km local package, and ₹22 per km outstation. See our [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi) page and the pages for [12-seater](/12-seater-tempo-traveller-in-delhi) and [16-seater](/16-seater-tempo-traveller-in-delhi) vans for details, or the [bus rental](/bus-rental-in-delhi) page for larger groups."),
          p("If your group is large and also has luggage, tell us the number of bags. A fully loaded 12-seater can run out of space at the back."),
        ],
      },
      {
        heading: "One large vehicle or two small ones?",
        blocks: [
          p("Groups of six to eight often ask whether to hire two cars instead of one larger vehicle. Two sedans or two Ertigas give each party its own space and a flexible schedule, which suits two families who want different stops. They also cost more in total, because each car carries its own driver and allowance."),
          p("One Tempo Traveller keeps everyone together, with a single driver, one set of tolls and one plan. It works best when the group is happy to share the same timetable. The back rows can feel far from the conversation on a long drive, so rotate seats during the day."),
          p("As a rule of thumb, three or more cars on the same route are better replaced by a Tempo Traveller, and two cars are better than a van when the group splits for part of the trip."),
        ],
      },
      {
        heading: "Special situations: wheelchairs, strollers and sports gear",
        blocks: [
          p("Tell us early if your trip includes a folding wheelchair, a stroller, golf clubs, a camera case or any other bulky item. A sedan trunk cannot hold a wheelchair and two large suitcases together, while an Innova Crysta or a Tempo Traveller usually can. The right car prevents a rushed repacking at the curb."),
          p("If someone in your group finds it hard to climb into a car, ask for a vehicle with a higher seat and wide doors. An Innova Crysta is easier to enter than a sedan. Tell the driver which seat each person prefers so loading is quick and calm."),
          p("Children under a certain size need a car seat for safety. Seats are not standard in Indian taxis, so bring a portable booster and mention it when you book."),
        ],
      },
      {
        heading: "Questions to ask before you confirm a vehicle",
        blocks: [
          ol(
            "Which exact model will I get, and how many large suitcases does it carry?",
            "Is the car air-conditioned for the whole trip, including the back rows?",
            "Will the same car and driver stay with us for the whole trip?",
            "What is the extra kilometer and extra hour rate if we change the plan?",
            "Can the driver stop for photos and breaks every two to three hours?",
            "Are tolls, parking and driver allowance shown separately in writing?"
          ),
        ],
      },
      {
        heading: "What each vehicle costs",
        blocks: [
          p("The published rates are shown below. Local packages are for city days, and per-kilometer rates apply to trips between cities."),
          localRatesTable(),
          outstationRatesTable(),
          p("For a quick comparison, a 750 km Golden Triangle loop at the per-kilometer rates is about ₹8,250 in a sedan, ₹10,500 in an Ertiga and ₹12,000 in an Innova Crysta, before allowance, tolls and taxes. The difference between a sedan and an Innova Crysta is about ₹3,750 over a six-day trip, or around ₹625 a day. Our [cost guide](/en-us/private-driver-in-india-cost-for-us-travelers) explains the rest."),
        ],
      },
      {
        heading: "How to decide and book",
        blocks: [
          ol(
            "Count the people and the large bags.",
            "Decide the length of your longest day in the car.",
            "Choose the smallest vehicle that fits both people and bags with a little room to spare.",
            "Send your plan on WhatsApp, or use the search box at the top of this page.",
            "Pay the advance to confirm, and receive the driver's name, phone number and car plate."
          ),
          p("Not sure? Send us the numbers on [WhatsApp](" + WA + ") and we will recommend a vehicle. For the first ride, our [Delhi airport taxi guide](/en-us/delhi-airport-taxi-for-us-travelers) explains what to expect at arrivals."),
        ],
      },
    ],
    faqs: [
      { question: "How many suitcases fit in a sedan in India?", answer: "Two large suitcases and a few small bags fit in the trunk. Three large suitcases usually need an Ertiga or an Innova." },
      { question: "What is the most comfortable car for a long drive in India?", answer: "The Innova Crysta is the favorite for long days, with a higher seating position, good legroom and a steady ride. The Innova Hycross is the premium option." },
      { question: "How many people fit in an Ertiga?", answer: "Up to six people, or four with a lot of luggage. For six adults on a long drive, an Innova Crysta is more comfortable." },
      { question: "When should I book a Tempo Traveller?", answer: "For groups of eight or more, such as family reunions, wedding parties and tour groups. Seat counts run from 9 to 26." },
      { question: "Is a sedan enough for two travelers on the Golden Triangle?", answer: "Yes, if you carry two large suitcases or fewer. Many couples upgrade to an Innova Crysta for the extra legroom on long days." },
      { question: "What do the vehicles cost per kilometer?", answer: "Outstation rates are ₹11 per km for a sedan, ₹14 for an Ertiga and ₹16 for an Innova Crysta. Tempo Travellers run from ₹20 to ₹32 per km depending on the seats." },
      { question: "Can I choose a specific vehicle model?", answer: "Tell us the model you prefer when you book, and we will confirm what is available for your dates." },
      { question: "Do you provide child seats?", answer: "Child car seats are not standard in Indian taxis. Bring a portable booster seat and mention it when you book." },
    ],
    related: ["private-driver-in-india-cost-for-us-travelers", "indian-american-family-wedding-trips-with-driver", "golden-triangle-private-driver-for-us-travelers", "delhi-airport-taxi-for-us-travelers"],
  },
]
