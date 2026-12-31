import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, img, type LkPage } from "./shared"

// Read 29 December 2026: e-Visa entry points and land-border rule (indianvisaonline.gov.in), Mahabodhi rules (Bihar Tourism), pilgrim visa
// (High Commission of India, Colombo, 24 July 2026). Loop fares: 2,700 km at the published rate + ₹500 a day for 10 days. ₹1 = LKR 3.576.
// Keywords: Google Keyword Planner, Sri Lanka, December 2026.
export const dambadiva: LkPage = {
  slug: "dambadiva-tour-from-sri-lanka",
  navTitle: "Dambadiva Vandana tour from Sri Lanka",
  navNote: "The eight sacred places, an 8-day and a 12-day route, the Lumbini visa trap and vehicle costs",
  metaTitle: "Dambadiva Tour 2027 from Sri Lanka: Taxi, Van and Cost",
  metaDescription: "Dambadiva tour 2027 from Sri Lanka by car, van or taxi: the sacred places, 8 and 10-day routes, group rates in LKR, rooms, food and what to pack.",
  h1: "Dambadiva Vandana Tour",
  h1Tagline: "by Taxi or Van from Delhi",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "dambadiva tour",
  ctaHeading: "Tell us your pilgrimage dates",
  intro: "Planning a **Dambadiva tour from Sri Lanka**? This guide covers the main **Dambadiva places**: Bodh Gaya (Buddhagaya), Sarnath, Kushinagar and Lumbini, with Rajgir, Sravasti, Vaishali and Sankassa for a longer journey. You will find 8-day and 12-day routes, the visa rule at the Nepal border, vehicle costs in LKR and practical help for families and temple groups.",
  quick: {
    q: "How many days does a Dambadiva tour need, and what does it cost?",
    a: "Plan **eight days** for Varanasi, Sarnath, Bodh Gaya, Rajgir, Nalanda and Kushinagar when you fly into **Varanasi or Gaya**. Plan **twelve days** for all eight sacred places including **Lumbini**. A ten-day road loop from Delhi of about **2,700 km** costs roughly **₹34,700 (LKR 124,090) in a sedan** or **₹72,500 (LKR 259,260) in a 16-seat Tempo Traveller**, before tolls, taxes, rooms and food. The best months are **November, February and early March**.",
  },
  hero: img("my/travellers-boat-ganges-varanasi", 1400, 935, "A morning on the Ganga at Varanasi, near Sarnath", "Boat full of smiling young travellers on the wide river with the ghats and old houses of Varanasi behind them"),
  sections: [
    S("Dambadiva places: the eight sacred sites and what the name means",
      "**Dambadiva** is the Sinhala form of Jambudvipa, the old name for the Indian subcontinent. **Dambadiva Vandana** means travelling there to pay respect at the places of the Buddha's life. In the Mahaparinibbana Sutta, the Buddha names four of them himself: where he was born, where he awakened, where he first taught and where he passed away. Tradition adds four more, linked with well-known events.",
      table(
        ["Place", "Name in the texts", "What happened", "Today in"],
        [
          ["Lumbini", "Lumbini", "Birth", "Nepal"],
          ["Bodh Gaya", "Uruvela", "Enlightenment", "Bihar"],
          ["Sarnath", "Isipatana", "First sermon", "Uttar Pradesh"],
          ["Kushinagar", "Kusinara", "Parinirvana", "Uttar Pradesh"],
          ["Sravasti", "Savatthi, Jetavana", "Many rainy seasons and discourses", "Uttar Pradesh"],
          ["Rajgir", "Rajagaha", "Vulture Peak, First Council", "Bihar"],
          ["Vaishali", "Vesali", "Ordination of nuns, last rainy season nearby", "Bihar"],
          ["Sankisa", "Sankassa", "Descent from Tavatimsa", "Uttar Pradesh"],
        ],
        "The first four are the places named by the Buddha."
      ),
      "Nobody loses merit by leaving out a site. A group that sits quietly for two hours at Buddhagaya takes home more than a group that runs through eight gates with a stopwatch. Decide on your four or five, and let the rest wait for another year."
    ),
    S("Dambadiva taxi and van hire: 2027 day rates in LKR",
      "Use this list if your route is shorter or longer than the usual ten days. A small family can go by taxi, a temple group by van.",
      fleetTable("lk", [8, 10], "2027 rates per vehicle with 250 km a day and ₹500 a day for the driver. ₹1 is about LKR 3.576. Tolls, parking, state tax and GST are extra."),
      "These figures count 250 km a day. Our ten-day package price further down uses the real route of about 2,700 km, so it is a little higher."
    ),
    S("Dambadiva map: how the holy places are grouped",
      "People often picture the sites as beads on one string. In reality they form two clusters with a gap between them.",
      h3("The southern cluster"),
      "**Varanasi, Sarnath, Bodh Gaya, Rajgir and Nalanda** lie within about 350 km. Varanasi and Gaya both have airports where a Sri Lankan can enter India on an e-Visa, so this part can be done without touching Delhi at all.",
      h3("The northern cluster"),
      "**Kushinagar, Lumbini and Sravasti** follow the foot of the Himalaya. Gorakhpur is the railway hub, and Lucknow is the easiest large airport for Sravasti.",
      h3("The outliers"),
      "**Vaishali** sits north of Patna and fits between Bodh Gaya and Kushinagar. **Sankassa** is far to the west, close to Agra, so it belongs with the Taj Mahal and not with Bihar.",
      "Once you see it this way, the route almost draws itself: enter in the south, move north, and leave through Lucknow or Delhi."
    ),
    S("An 8-day Dambadiva tour for busy people",
      ol(
        "**Day 1, Varanasi:** Arrive through Delhi or another gateway. Rest, then the evening lamps on the river.",
        "**Day 2, Sarnath:** Morning worship at the Dhamek Stupa and the museum. Afternoon free.",
        "**Day 3, to Bodh Gaya:** About 250 km, five to seven hours with a lunch stop.",
        "**Day 4, Bodh Gaya:** No driving. Dawn and dusk under the Bodhi Tree.",
        "**Day 5, Rajgir and Nalanda:** A long day trip of about 160 km in all.",
        "**Day 6, to Kushinagar through Vaishali:** The hardest day. Start at five and carry breakfast.",
        "**Day 7, Kushinagar:** Morning at the reclining Buddha, then drive to Gorakhpur or Varanasi.",
        "**Day 8, fly home:** Through Delhi, with at least four hours between flights."
      ),
      "If day 6 looks too much for your group, drop Vaishali and Kushinagar and spend the time you gain in Bodh Gaya. You will have a calm six-day pilgrimage and a good reason to return."
    ),
    S("A 12-day Dambadiva tour to all eight sacred places",
      table(
        ["Day", "Route", "Night in"],
        [
          ["1", "Colombo to Delhi, rest", "Delhi"],
          ["2", "Delhi to Agra, Taj Mahal or an early night", "Agra"],
          ["3", "Agra to Sankassa, then on towards Lucknow", "Lucknow"],
          ["4", "Lucknow to Sravasti, evening at Jetavana", "Sravasti"],
          ["5", "Sravasti to Lumbini across the border", "Lumbini"],
          ["6", "Lumbini, full day", "Lumbini"],
          ["7", "Lumbini to Kushinagar", "Kushinagar"],
          ["8", "Kushinagar to Vaishali and Patna", "Patna"],
          ["9", "Nalanda and Rajgir, on to Bodh Gaya", "Bodh Gaya"],
          ["10", "Bodh Gaya, full day", "Bodh Gaya"],
          ["11", "Bodh Gaya to Varanasi, Sarnath before sunset", "Varanasi"],
          ["12", "River at dawn, flight home through Delhi", "In the air"],
        ],
        "Days 5 to 7 cross the Nepal border twice. Read the next section before you choose this route."
      ),
      "Twelve days sounds generous until you count the hours in the seat. Put one free half-day after every two long drives. Groups with many elders often stretch this plan to fourteen days and enjoy it far more."
    ),
    S("Lumbini from India: the visa rule for pilgrims",
      "Please read this slowly, because it can end a pilgrimage at a barrier. The [official e-Visa website](https://indianvisaonline.gov.in/evisa/tvoa.html) says that you may **enter** India on an e-Visa only through the listed airports and seaports. A **land border is not allowed for entry**. You may leave India by any immigration check post, but you cannot come back by road from Lumbini on that visa.",
      table(
        ["Your plan", "e-Visa", "Regular visa with multiple entries"],
        [
          ["India only, no Lumbini", "Works", "Works"],
          ["India, then Lumbini, then fly home from Nepal", "Works", "Works"],
          ["India, Lumbini by road, back to India by road", "Does not work", "The type to ask for"],
          ["India, Lumbini, fly from Nepal into a listed Indian airport", "Works within the visa dates", "Works"],
        ],
        "Based on the published e-Visa rules on 29 December 2026. Confirm your own case with the visa centre."
      ),
      "Pilgrims who travel with a temple usually apply through the visa centre instead, and groups of ten or more may qualify for a visa without a fee. Tell the centre clearly that your route includes **Nepal by road with a return to India**. The steps are in our [India visa guide for Sri Lankans](" + L.visa + ").",
      "For Nepal itself, citizens of SAARC countries have been given a free 30-day visa for the first visit of a calendar year. We could not confirm the current rule on the immigration department's own page, so ask the Nepali embassy in Colombo before you go."
    ),
    S("Bodh Gaya (Buddhagaya): one full day at the Bodhi tree",
      "The **Mahabodhi Temple** opens at about five in the morning. Go then. The marble is cold, somebody is sweeping leaves, and the first Pali chanting sounds like home. Walk the outer path once just to look, and once more to pray.",
      "Around the temple you can follow the **seven weeks after the Enlightenment**. Small signs mark the spots: where the Buddha gazed at the tree without blinking, where he walked back and forth, and the pond that recalls the serpent king Mucalinda. Read the story of each week aloud to the children at the matching place. It is the best lesson they will ever have.",
      ol(
        "Leave phones and smart watches in the lockers at the entrance. They are not allowed inside.",
        "Entry is free. Ask at the gate about the rule and charge for cameras.",
        "Bring your own flowers in a cloth bag, and take the plastic back out.",
        "Sit away from the main path if you want to meditate. The north side is often calmer.",
        "Visit the temples of other countries in the afternoon: Thai, Bhutanese, Tibetan and Japanese."
      ),
      "The link with our island is close. Theri Sanghamitta carried a branch of this tree to **Anuradhapura**, and later generations of the tree here share that family line. The rules above come from [Bihar Tourism](https://tourism.bihar.gov.in/en/destinations/gaya/mahabodhi-temple)."
    ),
    { photo: img("uae/travellers-with-women-in-saris-garden-path", 1400, 1000, "Meeting local women on a garden path in India", "Visitors in light summer clothes standing beside local women in red and patterned saris on a shaded stone garden path"), ...S("Sarnath (Isipatana): the deer park of the first sermon",
      "About two months after his Enlightenment, the Buddha walked to **Isipatana** to find the five companions who had left him. What he said to them became the Dhammacakkappavattana Sutta. The place is now a large green park called **Sarnath**, about ten kilometres from the noise of Varanasi.",
      "The **Dhamek Stupa** is a solid drum of brick and stone more than 40 metres high. Look for the carved band of flowers and geese. Nearby are the foundations of the Dharmarajika Stupa and the broken shaft of Ashoka's pillar. Its lion capital stands in the museum, which is listed as closed on Fridays.",
      "Then walk to the **Mulagandhakuti Vihara**. Anagarika Dharmapala spent the last years of his life here, and the temple is his gift to the site. A Bodhi tree grows beside it, and the murals inside were painted by the Japanese artist Kosetsu Nosu.",
      "Local families picnic in the park and like to talk. A greeting, a smile and a shared biscuit open more doors than any guidebook. Ask before you take a portrait, and show the picture afterwards.",
      "Sarnath deserves a slow morning. Come at opening time, before the school buses, and leave the shopping for the lane outside.") },
    S("Rajgir (Rajagaha) and Nalanda: hills, hot springs and ruins",
      "**Rajgir** lies in a ring of low hills. The climb to **Vulture Peak**, Gijjhakuta, takes thirty to forty minutes on a paved path with steps. Near the top are small caves where Sariputta and Ananda are said to have stayed. Take water, a hat and a stick for anyone with weak knees.",
      "On the next hill stands a white World Peace Stupa, reached by a ropeway. Hours and fares for the ropeway differ between sources, and there is a lunch break, so ask your hotel on the morning itself.",
      "Below the hills, **Veluvana**, the bamboo grove given by King Bimbisara, is a gentle garden with a pond. The Saptaparni cave, linked with the First Council, needs a much longer climb and is best left to the young.",
      "**Nalanda** is about twelve kilometres away. Rows of monks' cells, a cooking place and a great stupa connected with **Sariputta** give an idea of the monastery that drew students from all over Asia. A local guide is worth the money here, because without one it is only brick. Agree on the fee first."
    ),
    S("Kushinagar (Kusinara): the quietest place in Dambadiva",
      "In **Kushinagar**, a plain white temple holds a reclining Buddha about six metres long. Pilgrims walk around it in socks, very slowly. Some cry, and nobody finds it strange. Cover the image with a robe if your group has brought one, but ask the attendant how it is done.",
      "A kilometre and a half away, the **Ramabhar Stupa** marks the cremation ground. It is a large mound under old trees, and in the late afternoon you may have it to yourself.",
      "The town is small. There are monasteries from several countries, simple guest houses and a few better hotels. Food is mostly North Indian and vegetarian. From here Gorakhpur is about 50 km away, and Varanasi about 230 km.",
      "Many leaders keep this for the end of the journey, so that the life story closes in the right order. Others come from Lumbini and go south. Both work. What matters is an afternoon without a clock."
    ),
    S("Sravasti (Savatthi): where many suttas were spoken",
      "\"Evam me sutam. Ekam samayam Bhagava Savatthiyam viharati Jetavane...\" If you know that opening by heart, **Sravasti** will move you more than you expect. The Buddha spent more rainy seasons here than anywhere else.",
      "**Jetavana** is a walled park with the brick outlines of monasteries, wells and the Gandhakuti, the hut where he lived. The **Ananda Bodhi tree** is honoured as a descendant of the tree planted in the Buddha's lifetime. Sit there and recite the Karaniya Metta Sutta; this is the town where it was taught.",
      "Outside are two large mounds, one linked with the generous merchant Anathapindika and one with Angulimala. Both take ten minutes to climb and give a view over wheat and mustard fields.",
      "Rooms are few. Reserve before you book flights if you travel between November and February. The road from Lucknow is about 170 km. Our page [Delhi to Lucknow cab](/delhi-to-lucknow-cab-service) covers the first part."
    ),
    S("Vaishali and Sankassa: worth the detour?",
      "**Vaishali** is a soft, rural place with a superb Ashokan pillar. A single lion sits on top and looks north. It was here that Mahapajapati Gotami and the first women were admitted to the order, and here that the Buddha announced his coming parinirvana. If your grandmother observes sil every Poya, she should see it.",
      "**Sankassa** asks for more effort. There is a ruined mound, an elephant capital from Ashoka's time and very little else. The nearest comfortable hotels are in Agra or Lucknow. Devotion is the only reason to come, and it is a good one.",
      ol(
        "Choose **Vaishali** if you drive between Bodh Gaya and Kushinagar anyway.",
        "Choose **Sankassa** if you already plan to see the [Taj Mahal from Sri Lanka](" + L.taj + "), because both start from Agra.",
        "Skip both on a first visit of fewer than ten days."
      )
    ),
    S("Dambadiva tour package price: what the vehicle costs",
      table(
        ["Vehicle", "10 days, about 2,700 km", "Sri Lankan rupees", "Each, with seats filled"],
        [
          ["Sedan, 4", "₹34,700", "LKR 124,090", "LKR 31,020"],
          ["Innova Crysta, 6", "₹48,200", "LKR 172,360", "LKR 28,730"],
          ["Tempo Traveller, 12", "₹64,400", "LKR 230,290", "LKR 19,190"],
          ["Tempo Traveller, 16", "₹72,500", "LKR 259,260", "LKR 16,200"],
          ["Tempo Traveller, 26", "₹91,400", "LKR 326,850", "LKR 12,570"],
        ],
        "Published rate per km plus ₹500 a day for the driver. Tolls, parking, state taxes, GST, rooms, food and guides are extra."
      ),
      "A **Dambadiva tour package** from Colombo normally bundles flights, rooms, three meals and a bus. Compare it line by line. Is Lumbini included or only \"optional\"? Are the flights to Varanasi or only to Delhi? How many people share a room? Does a monk or a trained guide travel with you all the way?",
      "We supply only the vehicle and the driver. That suits temples and families who already have a leader. If you want everything arranged, a pilgrimage operator in Sri Lanka is the better choice, and we would rather say so than sell you half a tour. Our page on [India tour packages from Sri Lanka](" + L.cost + ") shows a full budget."
    ),
    { photo: img("uae/travellers-garland-welcome-at-night", 1400, 1000, "A late arrival, welcomed with marigolds", "Three women and a man wearing orange marigold garlands in a parking area at night"), ...S("Dambadiva group tour: a checklist for the leader",
      "A good pilgrimage is made in the month before it starts. If you are the person with the list, these points save the most trouble.",
      ol(
        "**One list, four columns:** passport name, age, medical needs, emergency contact.",
        "**Monks first:** ask about seating, the time of the midday meal and rooms on the ground floor.",
        "**Dana:** order the meal the evening before, and tell the kitchen it must be served by 11:15.",
        "**Medicine bag:** rehydration salts, plasters, fever tablets, balm and each person's own prescriptions.",
        "**Two phones:** one with an Indian SIM or roaming for calls, one with offline maps.",
        "**A buddy system:** every elder has a named partner who counts them at each stop.",
        "**Envelope money:** small notes for shoe keepers, toilets and donations."
      ),
      "Land at a friendly hour if you can. After a midnight arrival, do not start a 250 km drive at six. Let the group sleep, eat kiribath-style rice if the hotel can manage it, and leave at ten.",
      "Tell the driver each evening when you want to leave and what comes first. Drivers know the road well, but they cannot guess that your chief monk wishes to chant for an hour.") },
    { photo: img("uae/visitors-gurudwara-community-kitchen", 1400, 933, "Inside the community kitchen of a Sikh temple in India", "Woman in a white headscarf and a man in an orange head covering standing by large hot plates in a temple kitchen"), ...S("Food, water and health on a Dambadiva tour",
      "North Indian food is kind to pilgrims, because vegetarian cooking is the normal thing and not the exception. **Dal, rice, roti, curd and a seasonal curry** appear almost everywhere. What you will miss is coconut. A small jar of pol sambol mix or lunumiris makes a plain meal taste of home.",
      "In Delhi or Amritsar you may visit a gurdwara, where volunteers cook free meals for thousands of people of every faith each day. Buddhist visitors often recognise the spirit of dana at once. Cover your head, wash your hands and accept what is served.",
      ol(
        "Drink only from sealed bottles, and use the same water for your teeth.",
        "Choose food that arrives steaming hot. Leave cut fruit and ice.",
        "Winter air in Bihar and Uttar Pradesh is dusty, so asthma patients need masks and inhalers.",
        "Use mosquito repellent at dusk, as you do in Colombo.",
        "Do not touch dogs or monkeys. After any bite, wash the wound for fifteen minutes and see a doctor the same day."
      ),
      "Speak with your own doctor before the trip if you have heart, sugar or knee problems. Hospitals near the smaller sites are basic, and serious cases go to Varanasi, Patna or Lucknow.") },
    S("Best time for Dambadiva: Poya days, weather and crowds",
      table(
        ["Period", "What to expect"],
        [
          ["Late October to November", "Clear skies, mild days, sites becoming busy"],
          ["December to mid-January", "Large chanting gatherings at Bodh Gaya, nights of 5 to 8°C, thick fog"],
          ["Late January to early March", "Pleasant days, flowers in the parks, good roads"],
          ["Mid-March to June", "Hot to very hot, fewer groups, cheaper rooms"],
          ["July to September", "Monsoon, flooded fields, humid afternoons"],
        ],
        "Typical conditions. Check the forecast in the week before you travel."
      ),
      "**Vesak** at Bodh Gaya is unforgettable and also extremely hot, often around 40°C. If you go, worship at dawn and after sunset and sleep through the middle of the day.",
      "Fog is the real enemy in December. It delays flights to Gaya and Varanasi, and it turns a five-hour drive into eight. Keep one spare day, and never plan a night drive between the sites."
    ),
    S("Donations, guides and touts at the holy places",
      "Holy places attract sincere people and clever ones. At Bodh Gaya and Varanasi somebody may greet you in Sinhala, ask about your village and lead you to a shop or a \"school for poor children\". A few projects are real, but you cannot check them in five minutes.",
      ol(
        "Give at the official box or to a monastery you know, and ask for a receipt.",
        "Do not hand over your passport to a stranger who offers to \"register\" you.",
        "Relics, old coins and leaves in frames sold on the street are souvenirs. Real antiquities may not leave India.",
        "Say \"nahi, dhanyavaad\" once, kindly, and keep walking.",
        "Women should not go alone to quiet areas around the sites after dark."
      ),
      "The emergency number for the police is **112**. Losing patience is easy after the tenth offer of a boat ride. Think of it as one more lesson in upekkha, practised with a postcard seller."
    ),
    S("Beyond the eight: Sanchi, Delhi and the Ganga",
      "**Sanchi** in Madhya Pradesh is dear to Sri Lankans because Arahant Mahinda is said to have stayed there before he came to Mihintale. It lies about 50 km from Bhopal. Fly from Delhi to Bhopal for a two-day visit, since no sensible road loop joins it with Bihar.",
      "In **Delhi**, the National Museum shows relics and sculpture from the Buddhist period, and the Ladakh Buddh Vihar offers a peaceful hour. You will find ideas for a day or two in our [Delhi trip guide](" + L.delhi + "). Do your shopping at the end, so that the bags do not travel around Bihar with you.",
      "Families with mixed interests can send the younger members to the mountains for a few days. The [Shimla and Manali guide](" + L.hills + ") explains the timing. For local cars on the river side, see [cab service in Varanasi](/popular-routes/cab-service-in-varanasi)."
    ),
    S("Which Dambadiva tour package suits you?",
      "A **Dambadiva tour package** from a Colombo agent normally joins flights, bus, hotels, meals and a guide who knows the pirith and the history. That is a good choice for a first **Buddhist pilgrimage in India**, for older parents and for anyone who prefers to travel with a monk and a group.",
      "Your own plan suits a family or a small temple group that wants more time at the **Bodh Gaya temple**, the Mahabodhi, and less time waiting for forty people. You book flights and rooms, or pilgrim rest houses, and we supply the vehicle and driver. We do not sell flights, hotels or a religious guide.",
      "Compare two offers with one question: how many hours will we spend at each holy place, and how many on the road? The cheapest package is often the one with the most driving."
    ),
    S("Buddhist pilgrimage in India: how to prepare at home",
      "A **Buddhist pilgrimage** goes better when the family agrees on its purpose before the flight. Is it a merit-making journey, a promise to a parent, or a study trip through the places of the suttas? The answer decides how long you stay at each site.",
      ol("**Read one page per place.** A short passage before Sarnath or Kushinagar means more than a long talk on the bus.", "**Pack a small offering bag.** White cloth, incense and a lamp can also be bought near the gates, so keep it light.", "**Collect names early.** If relatives ask you to share merit in their name, write the list at home.", "**Plan rest days.** For elders, one free afternoon after every two driving days prevents most problems.", "**Agree on money.** Decide a common sum for dana, so that nobody feels pressed at a gate."),
      "At the **Bodh Gaya temple** the calmest hours are just after opening and in the evening. Many groups come at nine and leave at eleven. If you can turn that around, you will hear the birds in the tree instead of loudspeakers."
    ),
    S("How to book your Dambadiva tour vehicle",
      "Send a short message on [WhatsApp](" + WA + ") in English. A sentence like this is perfect: \"We are 14 people with one monk, landing in Delhi on 3 February, and we want Sravasti, Kushinagar, Bodh Gaya and Sarnath in 11 days.\"",
      ol(
        "We suggest a vehicle with room for the bags and tell you which days are too long.",
        "You receive a written quote with kilometres, driver allowance and possible extras.",
        "You confirm with 15% in advance.",
        "Before departure you get the driver's name, number and the registration of the vehicle."
      ),
      "Rates for every vehicle, airport pickup and payment details are on our main page, [private car with driver for Sri Lankan travellers](" + HUB + "). May the journey bring you and your parents peace."
    ),
  ],
  faqs: [
    Q("Which places are in a Dambadiva tour?", "Bodh Gaya, Sarnath, Kushinagar and Lumbini are the four main ones. Rajgir, Sravasti, Vaishali and Sankassa complete the eight."),
    Q("What is the best Dambadiva tour for a first visit?", "Varanasi, Sarnath, Bodh Gaya, Rajgir and Nalanda in six to eight days. The distances are manageable, and you have time to worship without rushing."),
    Q("Can I visit Lumbini on an Indian e-Visa?", "You can leave India for Lumbini by road, but you cannot re-enter India by land on an e-Visa. Return by air to a listed airport, or ask for a regular visa with multiple entries."),
    Q("Which airport is closest to Bodh Gaya?", "Gaya airport, about 15 km away. It is on the list of airports where e-Visa holders may enter India."),
    Q("Is there an entry fee at the Mahabodhi Temple?", "No, entry is free. Phones and electronic devices must stay in the lockers outside."),
    Q("How far is Sarnath from Varanasi?", "About 10 km, or 30 to 40 minutes by car."),
    Q("How far is Kushinagar from Lumbini?", "About 170 km. The border crossing makes the travel time hard to predict, so keep the whole day free."),
    Q("Do Sri Lankan pilgrims get a free Indian visa?", "Groups of ten or more can receive a visa without the visa fee when the Ministry of Buddhasasana recommends them. The visa centre still charges for its service."),
    Q("Is Dambadiva suitable for people over 70?", "Yes, with a slower plan: no more than five hours in the vehicle per day, two nights in each main place and a wheelchair booked at the airports."),
    Q("What should I wear at the sacred sites?", "White or light modest clothing that covers shoulders and knees, shoes that slip off easily, and warm layers from December to February."),
    Q("Can we travel by train instead?", "Trains connect Delhi, Lucknow, Gorakhpur, Varanasi and Gaya. You still need cars for the sites themselves, and winter fog causes long delays."),
    Q("Which vehicle suits 12 pilgrims?", "A 16-seat Tempo Traveller. The four spare seats hold bags and offerings, so nobody sits with a suitcase on their knees."),
    Q("Can we stay in Sri Lankan monasteries or pilgrims' rests?", "Some places offer simple rooms to pilgrims. Contact them directly or through your temple, well before the winter season."),
    Q("Is it safe to drive at night between the sites?", "We advise against it. Rural roads have slow carts, animals and fog. Plan to arrive before sunset."),
    Q("Can we record chanting inside the Mahabodhi Temple?", "Phones are not allowed inside. Ask the temple office in advance if your group needs special permission."),
    Q("How early should we book for the November to February season?", "Two to three months ahead for rooms in Sravasti, Kushinagar and Bodh Gaya, and about a month ahead for a large vehicle."),
  ],
}
