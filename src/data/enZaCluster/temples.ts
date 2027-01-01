import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, VISA, TAJ, GROUP, TOURS, AIRPORT, KRISHNA, fare, img, type ZaPage } from "./shared"

// Checked 1 January 2027. Temple times, tickets and phone rules come from 2026 travel guides that disagree in places, so the page says "check".
// Festival dates 2027 are calendar dates and can move by a day. Distances are road estimates.
// Keyword Planner, South Africa: kashi, kashi vishwanath temple: 100 to 1k a month. varanasi temple, varanasi ghats, varanasi tour packages, varanasi weather,
// ayodhya ram mandir, ayodhya to varanasi, delhi to varanasi, delhi to ayodhya, triveni sangam, sarnath, ganga aarti varanasi, hindu pilgrimage india: 10 to 100.
export const temples: ZaPage = {
  slug: "varanasi-ayodhya-temple-tour-taxi",
  navTitle: "Varanasi and Ayodhya temple tour taxi",
  navNote: "Kashi Vishwanath, Ram Mandir and Triveni Sangam by private cab, with temple rules and fares in rand",
  metaTitle: "Varanasi & Ayodhya Temple Tour by Taxi: Cab Fares in Rand",
  metaDescription: "Varanasi and Ayodhya temple tour by private taxi for South Africans: Kashi Vishwanath, Ram Mandir, Triveni Sangam, 5 and 7-day cab routes and fares in rand.",
  h1: "Varanasi and Ayodhya Temple Tour by Taxi",
  h1Tagline: "Kashi & Ram Mandir Cab with Driver",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "varanasi ayodhya temple tour",
  ctaHeading: "Book your temple tour cab",
  intro: "Lord Rama's birthplace, Lord Shiva's city and the meeting point of the sacred rivers lie within a day's drive of each other. A **Varanasi and Ayodhya temple tour by taxi** links them without trains, heavy bags or hurried parents. This page gives South African families the routes, the **cab fares in rand**, the rules at the temple gates and the small things that nobody tells you before the first darshan.",
  quick: {
    q: "How do I visit Varanasi and Ayodhya by taxi from Delhi?",
    a: `Drive Delhi, Lucknow, Ayodhya, Varanasi, Prayagraj, Agra and back to Delhi in **seven days**. A private sedan with driver costs **${fare(22750)}** and an Innova Crysta **${fare(31500)}**, with up to 1,750 km included. Ayodhya and Varanasi are about **220 km or 4½ to 5 hours** apart. Short of time? Fly from Delhi to Varanasi and use the cab only for the temple towns.`,
  },
  hero: img("/tour-photos/varanasi-ghats-at-sunset-from-the-ganga.jpg", 1310, 874, "The ghats of Varanasi in golden light", "Boats and temple towers on the riverbank of Varanasi under an orange sky"),
  sections: [
    S("Temple tour cab fares for five and seven days",
      table(
        ["Vehicle", "5 days, up to 1,250 km", "7 days, up to 1,750 km"],
        [
          ["Sedan, 2 to 3 people", fare(16250), fare(22750)],
          ["Ertiga, 3 to 4 people", fare(20000), fare(28000)],
          ["Innova Crysta, 4 to 5 people", fare(22500), fare(31500)],
        ],
        "Per vehicle, with fuel, driver and ₹500 a day for his food and stay. Tolls, parking, state tax and GST are extra."
      ),
      "The full circle from Delhi is close to 1,750 km. If you add Gaya or a family village, we add days or kilometres and tell you the new figure before you agree.",
      "Pandit, boat, hotel and temple donations are never part of our fare. You pay them yourself, directly, so nobody takes a hidden share."
    ),
    S("The route on one page: distances between the holy cities",
      table(
        ["Stretch", "Distance", "Driving time with breaks"],
        [
          ["Delhi to Lucknow", "about 550 km", "8½ to 9½ hours"],
          ["Lucknow to Ayodhya", "about 135 km", "2½ to 3 hours"],
          ["Ayodhya to Varanasi", "about 220 km", "4½ to 5 hours"],
          ["Varanasi to Sarnath", "about 10 km", "30 to 40 minutes"],
          ["Varanasi to Prayagraj", "about 125 km", "3 hours"],
          ["Prayagraj to Agra", "about 480 km", "8 to 9 hours"],
          ["Agra to Delhi", "about 230 km", "4 hours"],
        ],
        "Road estimates. Festivals, fog and roadworks can add hours."
      ),
      "Two days on this list are long. Use them for sleeping, music and family stories. The five days between them are short, and that is where the temples are."
    ),
    S("Seven days from Delhi: Ayodhya, Varanasi, Prayagraj and the Taj Mahal",
      ol(
        "**Delhi to Lucknow.** Start at six. Kebabs or a vegetarian thali in the evening.",
        "**Lucknow to Ayodhya.** Arrive before lunch. Hanuman Garhi, Ram Mandir, Saryu aarti at dusk.",
        "**Ayodhya to Varanasi.** A second darshan at dawn if you wish, then the drive. Ganga aarti from a boat.",
        "**Varanasi.** Sunrise on the river, Kashi Vishwanath, rest, Sarnath in the late afternoon.",
        "**Varanasi to Prayagraj.** Boat to the Triveni Sangam before sunset.",
        "**Prayagraj to Agra.** The second long day. Pack lunch.",
        "**Agra to Delhi.** Taj Mahal at sunrise, home road after breakfast."
      ),
      `If day seven is a Friday, the Taj Mahal is closed. Move the whole tour by one day. Gate times and tickets are in our guide to a [Taj Mahal taxi from Delhi](${TAJ}).`
    ),
    S("Five days without the long roads: fly one way or both",
      "Parents over seventy rarely enjoy nine hours in a car. This plan removes both long days.",
      table(
        ["Day", "Plan", "Night"],
        [
          ["1", "Flight Delhi to Ayodhya or Lucknow, cab to the hotel", "Ayodhya"],
          ["2", "Morning darshan, drive to Varanasi", "Varanasi"],
          ["3", "River at sunrise, Kashi Vishwanath, evening aarti", "Varanasi"],
          ["4", "Day trip to Prayagraj and back", "Varanasi"],
          ["5", "Sarnath, flight to Delhi", "Delhi"],
        ]
      ),
      "Our cars are based in Delhi. For a tour that begins in Lucknow or Varanasi, ask us first. We then tell you if a car comes from Delhi or if a local one is arranged, and what each costs. Coming straight from a long flight? Sleep one night near Terminal 3. The [Delhi airport taxi from South Africa](" + AIRPORT + ") page explains the arrival."
    ),
    {
      ...S("Ram Mandir in Ayodhya: what to expect at the temple",
        "The new temple of Ram Lalla opened in January 2024. It is built of pink sandstone, and the walk from the last car park to the shrine takes longer than most visitors expect.",
        table(
          ["Question", "What guides report for 2026"],
          [
            ["Is there an entry fee?", "No. General darshan is free"],
            ["Do I need a booking?", "Not for general darshan. Aarti passes are booked ahead"],
            ["Opening hours", "From early morning to about 9:30 or 10 pm, with a short closure around midday"],
            ["Phones and bags", "Left in lockers before security"],
            ["Which ID for a pass?", "Passport for foreign visitors. Carry the original"],
          ],
          "Collected from travel guides on 1 January 2027. They differ on exact times, so check the temple trust's website before you go."
        ),
        "Go early on a weekday. Your family walks in with almost no luggage, and the driver keeps the rest. Agree on a meeting point and a time, because nobody will have a phone inside."
      ),
      photo: img("/tour-photos/ayodhya-ram-temple-at-sunset.jpg", 547, 365, "Ram temple, Ayodhya", "Illustrated view of a pink sandstone temple with a red flag and flower-lined steps against an orange sunset"),
    },
    S("Kashi Vishwanath Temple: entry for South African passport holders",
      "South Africans of Indian descent are often surprised by this. You may look local and pray in Hindi, but at the gate your passport makes you a foreign visitor.",
      ol(
        "Carry the **original passport** and one copy of the passport and visa for each person.",
        "Go to the **help desk** and ask for the current procedure for foreign nationals.",
        "Leave phones, smart watches, pens and bags in a **locker**. Use an official one and keep the key.",
        "Choose normal darshan, which is free, or the paid faster line called **Sugam Darshan**. Guides quote ₹250 to ₹300, and some name a separate ticket of ₹600 for foreigners.",
        "Buy flowers and prasad only after you have asked the price."
      ),
      "Tickets are sold by the temple trust at its desk and on its own website. A man in the lane who offers to take you past the queue is not the trust. We do not sell darshan tickets, and our drivers do not either.",
      "The lanes near the temple are closed to cars. You walk the last part, or take an e-rickshaw to the nearest gate. With a wheelchair, allow an extra half hour."
    ),
    {
      ...S("Varanasi ghats: sunrise boat, evening aarti and quiet corners",
        "There are more than eighty ghats, the stone steps that lead down to the Ganga. You do not need to see them all. Choose a few and sit.",
        table(
          ["Ghat", "Why go", "Best time"],
          [
            ["Dashashwamedh", "The large Ganga aarti", "Be there an hour before sunset"],
            ["Assi", "Morning aarti, music, yoga", "Before sunrise"],
            ["Manikarnika", "Cremation ghat. Watch in silence", "No photographs"],
            ["Kedar", "South Indian style temple, fewer visitors", "Morning"],
            ["Panchganga", "Steep steps, old mosque above", "From a boat"],
          ]
        ),
        "The **Ganga aarti in Varanasi** starts soon after sunset, at about six in winter and closer to seven in summer. From a boat you see everything and your parents can stay seated. Agree on the price for the whole boat before you step in, and ask for life jackets.",
        "A tip for the cold months: take a shawl. The river wind in January is sharper than people from Durban imagine."
      ),
      photo: img("/tour-photos/varanasi-guests-on-a-boat-on-the-ganga.jpg", 1400, 934, "A group boat ride in Varanasi", "More than fifteen young travellers sitting together in a wooden boat on the Ganga with the city behind them"),
    },
    S("Prayagraj and the Triveni Sangam",
      "At Prayagraj the Ganga and the Yamuna meet, and tradition adds the unseen Saraswati. A boat takes you to the point where the two colours of water run side by side.",
      h3("What a visit looks like"),
      "The car stops near the fort. You walk over sand, agree on a boat and sit on it for about an hour in total. There are changing places, but they are simple. Bring a towel, a dry set of clothes and a bag for the wet ones.",
      h3("Is it still worth it after the great Kumbh?"),
      "Yes, and it is calmer. The Maha Kumbh of early 2025 is over, and on an ordinary weekday there is space. From mid-January to mid-February the yearly Magh Mela fills the riverbank, so expect roadblocks then.",
      h3("Other stops"),
      "Anand Bhavan, the house of the Nehru family, and the temple of the reclining Hanuman are both close to the river."
    ),
    S("Puja, pind daan and family ashes: how to arrange rituals with respect",
      "Some families come to pray for parents and grandparents, or bring ashes home to the Ganga. A driver cannot advise you on the ritual, but he can make the day easier.",
      table(
        ["Step", "Who arranges it", "What to settle early"],
        [
          ["Choosing the pandit", "Your family priest or your hotel", "Language, length, full price"],
          ["Carrying ashes by air", "You, with airline and funeral home", "Certificates. Ask the Indian mission for the current list"],
          ["Items for the puja", "The pandit", "Included or extra"],
          ["Boat", "You or the pandit", "Price for the whole boat"],
          ["Car and waiting time", "We do", "Start time, meeting point, a quiet drive back"],
        ]
      ),
      "Agree on one amount before the ceremony begins. Requests for more during the prayer are common, and it is fine to say no politely.",
      "Gaya in Bihar is another place for pind daan. It lies about 250 km east of Varanasi, or five to six hours, and needs at least one extra night."
    ),
    S("Family roots in Uttar Pradesh and Bihar: add a village day",
      "Many of the people who sailed to Natal from 1860 came from the districts around these temples. Names such as Ghazipur, Azamgarh, Ballia, Basti and Arrah appear in old ship lists.",
      table(
        ["District", "From", "Drive, one way"],
        [
          ["Ghazipur", "Varanasi", "about 2 hours"],
          ["Azamgarh", "Varanasi", "about 2½ to 3 hours"],
          ["Jaunpur", "Varanasi", "about 1½ to 2 hours"],
          ["Basti", "Ayodhya", "about 1½ to 2 hours"],
          ["Arrah", "Varanasi", "about 4 hours"],
        ],
        "Estimates to the district town. The village may be another hour away."
      ),
      "Bring the ship list number, the name of the village, the police station (thana) and every spelling you have. Start with the headman or the oldest temple. We drive and help to ask the way, but we do no archive research and cannot promise that you will find relatives.",
      "If you find them, you will be offered tea. Then lunch. Keep the whole day free."
    ),
    S("What to wear and carry for darshan",
      table(
        ["Take", "Leave in the car or hotel"],
        [
          ["Original passport and one copy", "Laptop, tablet, camera"],
          ["Small notes for offerings", "Leather belt and leather handbag"],
          ["Socks for hot or cold stone", "Large rucksack"],
          ["Shawl or dupatta", "Food and tobacco"],
          ["Medicine you need within three hours", "Jewellery you would miss"],
        ]
      ),
      "Cover shoulders and knees. A cotton kurta, a salwar suit or a simple sari are right everywhere. Shoes that slip off easily save time, as you will take them off ten times a day.",
      "Most food near the temples is vegetarian, and many kitchens cook without onion and garlic. In Ayodhya you should not expect meat or alcohol near the temple area."
    ),
    S("Best months and festival dates for a temple tour in 2027",
      table(
        ["When", "What happens", "Our advice"],
        [
          ["January", "Fog, cold mornings", "Late starts, no tight flights"],
          ["6 March", "Maha Shivaratri", "Varanasi is packed. Go for the feeling, not for comfort"],
          ["15 April", "Ram Navami", "Ayodhya is packed, and the heat begins"],
          ["May and June", "Above 40°C", "Avoid with elders"],
          ["July to September", "Monsoon, high river", "Boats may stop"],
          ["28 and 29 October", "Deepotsav in Ayodhya, Diwali", "Rooms sell out months before"],
          ["About 13 November", "Dev Deepawali in Varanasi", "Lamps on every ghat. Book very early"],
          ["Late November, February", "Mild and clear", "The best weeks for families"],
        ],
        "Festival dates follow the moon and can move by one day."
      ),
      "**Varanasi weather in short:** 8 to 22°C in January, 15 to 30°C in November, over 40°C in May. South Africa's winter school holiday falls in the hottest and wettest part of the year here, so December or late September works better for families."
    ),
    {
      ...S("The right vehicle for a temple tour",
        fleetTable("za", [5, 7], "Price per vehicle, 250 km a day and driver included. Tolls, parking, state tax and GST are extra."),
        "For elders, seat height matters more than style. An Innova Crysta is easy to enter, and the middle row has its own air vents. From six people, compare two cars with one Tempo Traveller. A temple society or a large family should look at our page on [group tours by minibus](" + GROUP + ").",
        "Ask for a roof carrier if you plan to bring home brass lamps, books and five litres of Ganga water. Airlines treat the water as liquid, so it travels in the hold and well sealed."
      ),
      photo: img("/guest-photos/family-garlands-varanasi-airport-toyota-cars.jpg", 1600, 721, "A family and two Toyota cars at Varanasi airport", "Family with marigold garlands standing between white Toyota cars in front of the airport building in Varanasi"),
    },
    S("Sarnath and Lucknow: two stops that balance the temples",
      h3("Sarnath, half a day"),
      "Ten kilometres from the crowds of Varanasi, the Buddha gave his first teaching. Today you find lawns, a great brick stupa and monks from many countries. The museum keeps the lion capital that became the emblem of India. It is closed on Fridays, so plan another day for it.",
      h3("Lucknow, one evening"),
      "The old city of the Nawabs is known for its soft manners and its food. See the Rumi Darwaza gate in the last light and walk through the Bara Imambara if you arrive before it closes. Vegetarians should try the basket chaat, and everyone else the kebabs.",
      "Both stops help children and teenagers, who can lose interest after the fourth temple. Varanasi also has silk weavers. Ask to see a handloom at work, and compare prices in two shops before you choose a sari."
    ),
    S("Travelling to the temples with elders: a calm plan",
      "For many families this journey is a promise to a mother or a grandfather. Make the plan around that person, and the rest will follow.",
      table(
        ["Concern", "What works"],
        [
          ["Long queues", "Weekday mornings, and the help counter for seniors at the gate"],
          ["Steps at the ghats", "A boat from Assi, where the slope is easier"],
          ["Toilets on the road", "Ask the driver to stop at larger fuel plazas every two hours"],
          ["Diabetes", "Fruit, nuts and a fixed lunch time. Prasad is sweet"],
          ["Heart or blood pressure", "No fasting on travel days, medicine in the hand bag"],
          ["Getting lost", "A card with the hotel's name and the driver's number in the pocket"],
          ["Cold mornings", "Layers, socks and a flask of tea"],
        ]
      ),
      "Plan one temple for the morning and one for the evening. Keep the hours between for lunch and sleep. When an elder says the darshan was enough, believe them and cancel the next stop. The fare does not change because you do less."
    ),
    S("Common tricks around the temples and simple answers",
      ol(
        "**“The temple is closed today, come to my shop.”** Walk on and look for yourself.",
        "**“This pandit is free.”** Ask what the donation is. If there is no clear answer, leave.",
        "**“Special VIP darshan, pay me now.”** Only the trust sells passes.",
        "**“Give money for wood for the poor.”** A usual line at the cremation ghat. You do not have to pay.",
        "**“Your hotel has burned down.”** Call the hotel."
      ),
      "None of this is dangerous, and most people you meet are kind. Keep small notes in one pocket and the rest of your money somewhere else. If something feels wrong, call the driver. He knows the area and the language."
    ),
    S("Words you will hear at the temples",
      "South African families know many of these words from home, but the younger ones may ask. Here is a short list for the back seat.",
      table(
        ["Word", "Meaning"],
        [
          ["Darshan", "Seeing the deity, and being seen"],
          ["Aarti", "Worship with lamps and song"],
          ["Ghat", "Steps that lead to the river"],
          ["Prasad", "Blessed food that you take home or eat"],
          ["Jyotirlinga", "One of twelve great shrines of Shiva. Kashi Vishwanath is one"],
          ["Sangam", "Meeting of rivers"],
          ["Dakshina", "Gift to the priest"],
          ["Gotra", "Family line. The pandit will ask for it"],
          ["Sankalp", "The spoken intention before a ritual, with your name and place"],
        ]
      ),
      "Ask the oldest person at home for your gotra and for the names of three generations before you fly. The priest will want them during the sankalp, and nobody remembers them under pressure with wet feet.",
      "If you do not know your gotra, say so. Priests meet this often with visitors from abroad and have a customary answer for it."
    ),
    S("Other pilgrimages by cab: where to go next",
      "A **Hindu pilgrimage in India** can fill a lifetime. These are natural extensions of this tour:",
      table(
        ["Place", "Add", "Notes"],
        [
          ["Chitrakoot", "1 to 2 days from Prayagraj", "Lord Rama's years in the forest"],
          ["Vindhyachal", "Half a day, between Varanasi and Prayagraj", "Goddess temple on the Ganga"],
          ["Bodh Gaya", "2 days from Varanasi", "Buddhist centre next to Gaya"],
          ["Vrindavan and Mathura", "1 day between Agra and Delhi", "Krishna's country"],
          ["Haridwar and Rishikesh", "3 days from Delhi", "The Ganga as it leaves the mountains"],
        ]
      ),
      `The last two have their own guide: [Vrindavan, Haridwar and Rishikesh by taxi](${KRISHNA}). If you want temples, palaces and shopping in one holiday, compare the ten-day plans on our page for [India tours from South Africa](${TOURS}).`
    ),
    S("How to book the temple tour taxi from South Africa",
      ol(
        "Send the dates, the number of people and the age of the oldest traveller on [WhatsApp](" + WA + ").",
        "Name the temples that matter most and any ritual you plan.",
        "Receive a daily plan with driving hours and one written fare.",
        "Pay a 15% advance. The balance follows as agreed in the confirmation.",
        "Apply for the free e-Visa. Our guide to the [India visa for South Africans](" + VISA + ") has each step.",
        "Share the flight number, and meet your driver in Delhi."
      ),
      `The cab rates for all other routes and cities are on the main page for a [taxi in India for South Africans](${HUB}).`
    ),
  ],
  faqs: [
    Q("How far is Ayodhya from Varanasi by road?", "About 220 km. With one tea break the drive takes four and a half to five hours."),
    Q("How many days do I need for Varanasi and Ayodhya?", "Three nights for the two towns alone. Seven days if you drive from Delhi and include Prayagraj and Agra."),
    Q("Can South Africans enter Kashi Vishwanath Temple?", "Foreign visitors are admitted under the temple trust's own procedure. Bring the original passport and ask at the help desk on the day."),
    Q("Are phones allowed inside Kashi Vishwanath or Ram Mandir?", "No, guides for both temples say that phones go into lockers. Leave them at the hotel or in the car."),
    Q("Is there an entry fee at Ram Mandir in Ayodhya?", "No. General darshan is free. Passes are needed only for certain aartis."),
    Q("What does a Varanasi and Ayodhya taxi tour cost from Delhi?", `${fare(22750)} for seven days in a sedan, with driver, fuel and up to 1,750 km. Tolls, parking and taxes are extra.`),
    Q("Is it better to drive or fly from Delhi to Varanasi?", "Fly if time is short or parents are old. Drive if you want Ayodhya, Lucknow and Agra on the same trip."),
    Q("What time is the Ganga aarti in Varanasi?", "Soon after sunset, at about six in winter and near seven in summer. Arrive an hour earlier for a good place."),
    Q("Can we immerse family ashes in the Ganga?", "Yes, families do so in Varanasi, Prayagraj and Haridwar. Check the travel papers for ashes with your airline and the Indian mission first."),
    Q("Can the cab drive up to the temple door?", "No. In both cities the last part is on foot or by e-rickshaw. The driver shows you the closest legal stop."),
    Q("Is the tour suitable for a wheelchair?", "Partly. Ram Mandir has ramps and wheelchair help. Varanasi's ghats have steep steps, so see them from a boat."),
    Q("Can you find my ancestors' village?", "We can drive you there if you know the name and district. We do not do genealogy research."),
    Q("Can we do Varanasi without joining any puja?", "Of course. Many guests come for the river, the music and the silk. Dress modestly and ask before you take photos."),
    Q("When is Varanasi too crowded for elders?", "Around Maha Shivaratri on 6 March, Diwali and Dev Deepawali in 2027. Choose late November or February."),
  ],
}
