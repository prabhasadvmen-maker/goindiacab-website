import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO, TPH } from "@/src/data/enUsCluster/photos"
import { WA, outstationRatesTable } from "@/src/data/enUsCluster/shared"

export const agra: ClusterPage = {
  slug: "delhi-to-agra-taxi-for-uk-travellers",
  navTitle: "Delhi to Agra taxi",
  navNote: "One-way and same-day Taj Mahal fares, timings, entry and what to carry",
  metaTitle: "Delhi to Agra Taxi Fare ₹3,774 | Taj Mahal Day Trip",
  metaDescription:
    "Delhi to Agra taxi fare: ₹3,774 one way, same-day return from ₹5,311 in a sedan. Taj Mahal entry tips, timings and FAQs for travellers from the UK.",
  h1: "Taj Mahal Day Trip by Delhi to Agra Taxi",
  ctaHeading: "Book your Agra car",
  primaryKeyword: "delhi to agra taxi",
  intro:
    "You can see the **Taj Mahal** and sleep in Delhi the same night. A **Delhi to Agra taxi** makes that possible: about 230 km each way, one driver, and no railway station at either end. This guide covers fares, the timing of the day, monument entry and the decisions that separate a lovely day from a tiring one.",
  quick: {
    q: "What does a taxi from Delhi to Agra cost?",
    a: "A **one-way sedan is ₹3,774**. A **same-day return is ₹5,311 in a sedan, ₹6,464 in the next size up and ₹8,385 in the larger car**. Monument tickets, guides and meals are separate; your written quote shows what else is or is not included, such as tolls, parking and GST.",
  },
  photos: [TPH.tajFriends, TPH.tajFountain, TPH.itimad],
  photoAt: [3, 14],
  sections: [
    {
      heading: "Can you do Agra in a day?",
      blocks: [
        p("Yes, and many visitors do. The road journey is usually three and a half to four hours each way by expressway, so a day that starts around dawn leaves time for the Taj Mahal, lunch and Agra Fort before turning for home. You will be back in Delhi in the evening, tired but content."),
        p("It suits travellers who are short of days, those adding a single outing to a family visit and anyone who would rather not repack. It suits less well if you want the Taj at both sunrise and sunset, if someone in the party walks slowly, or if it is deep winter and fog is likely. In those cases one night in Agra is money well spent."),
        p("A day trip is also a long day in a seat. Be honest about children and grandparents. Fourteen hours door to door is normal once traffic and a relaxed lunch are counted."),
      ],
    },
    {
      heading: "Fares: one-way, same day and longer",
      blocks: [
        table(
          ["Booking", "Fare", "When it fits"],
          [
            ["One-way sedan", "₹3,774", "You are staying in Agra or going on to Jaipur"],
            ["Same-day return, sedan", "₹5,311", "Two adults on a day out"],
            ["Same-day return, mid-size", "₹6,464", "A small family"],
            ["Same-day return, large", "₹8,385", "Larger family, older travellers"],
          ],
          "Published fares. Confirm the vehicle model and inclusions in your written quote."
        ),
        p("For trips of two days or more, or unusual pickup points, the outstation per-km rate applies:"),
        outstationRatesTable(),
        p("We quote in rupees. Your UK bank sets the sterling figure when a card payment goes through, so choose a card with no foreign transaction fee if you have one. A **15% advance** confirms the booking."),
      ],
    },
    {
      heading: "What the fare covers, and what it may not",
      blocks: [
        p("The car, the driver and fuel are the heart of the price. Around them sit items that different companies treat differently: expressway **tolls**, the Uttar Pradesh **state entry tax**, **parking** in Agra, a **driver allowance**, night charges and **GST**. Ask for each to be marked included or extra."),
        p("Never included are your monument tickets, a guide, camera fees where they apply, shuttle or rickshaw rides near the Taj and your lunch. Our [Delhi to Agra toll charges](/delhi-to-agra-toll-charges) page explains the road costs in more detail."),
      ],
    },
    {
      heading: "A sensible timetable",
      blocks: [
        table(
          ["Time", "Plan"],
          [
            ["05:30", "Pickup from your Delhi hotel or relative's home"],
            ["07:00", "Short break on the expressway"],
            ["09:30", "Arrive Agra, meet guide if booked"],
            ["09:45–12:00", "Taj Mahal"],
            ["12:15–13:30", "Lunch"],
            ["13:45–15:15", "Agra Fort"],
            ["15:30", "Itimad-ud-Daulah or head straight back"],
            ["19:30–20:30", "Back in Delhi"],
          ],
          "An illustration. Season, traffic and your pace change it."
        ),
        p("If sunrise at the Taj is the dream, pickup moves to around 3 am. Some people love it; others spend the afternoon asleep in the fort. Think about your jet lag before choosing."),
      ],
    },
    {
      heading: "Never on a Friday",
      blocks: [
        p("**The Taj Mahal is closed to general visitors on Fridays.** It is the single most important fact on this page. Britons flying out on a Wednesday evening and planning Agra for the first Friday discover it too often."),
        p("Agra Fort and Fatehpur Sikri remain options on a Friday, but most people would rather move the day. Also check for public holidays, state visits and special events, which can change access."),
      ],
    },
    {
      heading: "The road itself",
      blocks: [
        p("Most cars leave Delhi through Noida and take the **Yamuna Expressway**, a long, straight, tolled road with service areas. It is far easier than the old highway. The slow parts are at the two ends: getting out of Delhi and threading into Agra."),
        p("Speed limits are enforced by cameras, and a good driver keeps to them. Do not encourage him to hurry back for a dinner booking; build the margin into the day instead. In December and January, fog on the expressway can cut visibility sharply, and it is right to travel more slowly or start later."),
      ],
    },
    {
      heading: "Getting in: tickets, ID and security",
      blocks: [
        p("Buy tickets at the official counters or the government's official online ticketing service. Foreign visitors pay considerably more than Indian nationals; the figure has been ₹1,100, with a further ₹200 to enter the main mausoleum. Prices change, so check before you go. OCI cardholders should ask which category applies to them."),
        p("Carry your passport or other accepted photo ID. Bags are searched, and food, tobacco, lighters, large items and many electronic devices are not allowed in. Leave them in the car. Travel with a small bag, a phone, a camera if you wish, water as permitted and your tickets."),
      ],
    },
    {
      heading: "From car to gate",
      blocks: [
        p("Vehicles are not allowed up to the monument walls. Your driver stops at a car park or drop point near the East or West Gate, and you continue on foot, by electric vehicle or cycle rickshaw. Agree exactly where you will meet again, and save his number."),
        p("Outside the gates, sellers and self-appointed helpers can be keen. A firm, friendly no works. If you want a guide, ask for an accredited one and agree the price and language before starting."),
      ],
    },
    {
      heading: "Two hours at the Taj",
      blocks: [
        ol(
          "Pause at the great gateway: the first view through the arch is the one you will remember.",
          "Walk the garden channels slowly and take photographs before the central bench queue grows.",
          "Climb to the marble platform wearing the shoe covers provided.",
          "Look closely at the inlay work and calligraphy.",
          "Circle to the river side for the view across the Yamuna.",
          "Visit the red sandstone mosque and its twin on either side."
        ),
        p("Photography is not allowed inside the tomb chamber. It can be crowded and echoing in there; keep hold of children's hands."),
      ],
    },
    {
      heading: "Beyond the Taj: what to add",
      blocks: [
        table(
          ["Place", "Time needed", "Why go"],
          [
            ["Agra Fort", "1.5 hours", "The Mughal seat of power, with views to the Taj"],
            ["Itimad-ud-Daulah", "45 min", "A small, exquisite marble tomb, usually quieter"],
            ["Mehtab Bagh", "45 min", "The Taj from across the river"],
            ["Fatehpur Sikri", "Half day with travel", "Akbar's red sandstone city"],
          ],
          "On a one-day trip, pick one or at most two."
        ),
        p("Fatehpur Sikri lies about 40 km beyond Agra and makes a day trip very long. It fits far better on the way to Jaipur, as described in our [golden triangle guide for UK visitors](/en-gb/golden-triangle-tour-from-uk)."),
      ],
    },
    {
      heading: "Taxi, train or coach?",
      blocks: [
        table(
          ["", "Private car", "Train", "Coach tour"],
          [
            ["Door to door", "Yes", "No", "Sometimes"],
            ["Flexible times", "Yes", "Fixed", "Fixed"],
            ["Luggage", "Stays in the car", "You carry it", "Hold"],
            ["Best for", "Families and groups", "Solo, punctual travellers", "Those wanting a set programme"],
          ],
          "Compare the total cost, including station taxis."
        ),
        p("Fast trains between Delhi and Agra can be quicker than the road when they run to time. You still need transport to the station before dawn, a car in Agra and another from the station at night. For two or more people the car is often simpler. Indian train tickets can also be awkward to book from abroad."),
      ],
    },
    {
      heading: "Straight from the airport",
      blocks: [
        p("It is possible to land at Delhi and drive directly to Agra. Do it if you arrive in the morning after a decent sleep on board. Avoid it if you have been awake all night: the Taj deserves better than half-closed eyes."),
        p("See [Delhi Airport to Agra taxi](/delhi-airport-to-agra-taxi) and our [Delhi airport guide for UK arrivals](/en-gb/delhi-airport-taxi-from-uk). For a departure the same evening as an Agra trip, leave a very wide margin, or better still, do Agra on a different day."),
      ],
    },
    {
      heading: "Choosing your car",
      blocks: [
        p("A sedan is fine for two. Three adults will be happier with more shoulder room, and four or more should look at an Ertiga or [Innova Crysta](/delhi-to-agra-innova-crysta-taxi). The larger cars ride more calmly on a long day and are easier for older knees."),
        p("Ask for air conditioning from spring to autumn. If you want to sleep on the way, bring a small neck pillow. All cars come with a driver; there is no self-drive."),
      ],
    },
    {
      heading: "Eating on the day",
      blocks: [
        p("Breakfast boxes from your hotel are useful for a dawn start. In Agra, choose a busy, clean restaurant where food arrives hot. The city is known for **petha**, a translucent sweet made from ash gourd, and for rich Mughlai dishes."),
        p("Drivers may suggest a restaurant. You are free to choose another. Carry sealed water, hand sanitiser and any medicines. A light lunch makes the afternoon fort much more bearable."),
      ],
    },
    {
      heading: "The shopping detour question",
      blocks: [
        p("Agra is famous for marble inlay, leather and carpets, and some shops pay commission for visitors brought to them. If you would like to see craftsmen at work, say so. If you would not, say that too, clearly, at the start of the day."),
        p("Never buy under pressure, be cautious about promises to ship large items abroad and pay with a method that offers protection. A genuine day trip does not require a single shop."),
      ],
    },
    {
      heading: "Weather by season",
      blocks: [
        h3("October and November"),
        p("Comfortable and clear to hazy. A popular time, so expect crowds."),
        h3("December and January"),
        p("Cold mornings and frequent fog. The Taj may emerge only mid-morning."),
        h3("February and March"),
        p("Among the best weeks, with mild days."),
        h3("April to June"),
        p("Fierce heat. Go early, cover your head and rest at midday."),
        h3("July to September"),
        p("Monsoon showers and green gardens, with fewer visitors."),
      ],
    },
    {
      heading: "Travelling with children or grandparents",
      blocks: [
        p("For children, make the Taj a story: the emperor, the queen, the four towers that lean slightly outward. A sketchbook buys patient minutes. Bring your own car seat if your child needs one, and check the vehicle's belts with us first."),
        p("For older visitors, wheelchairs may be available at the monument; ask at the entrance. There are steps and uneven paving, and the platform is reached by stairs or ramps depending on current arrangements. Choose one sight after lunch, not two."),
      ],
    },
    {
      heading: "Coming from a family base in north Delhi, Punjab or elsewhere",
      blocks: [
        p("Not everyone starts from a central hotel. From north or west Delhi, add up to an hour each way. From Gurugram, the route and time differ again. From Punjab, Agra is not a day trip: break the journey in Delhi. Our [Delhi to Punjab guide](/en-gb/delhi-to-punjab-taxi-from-uk) sets out those distances."),
        p("Give the exact pickup address when you book so the quote matches the journey."),
      ],
    },
    {
      heading: "What to send us",
      blocks: [
        ol(
          "Travel date, checking it is not a Friday.",
          "Pickup address and preferred start time.",
          "Number of adults and children.",
          "One-way or return, and any extra stop.",
          "A WhatsApp number that will work in India."
        ),
        p("Message us on [WhatsApp](" + WA + "). India is 5 hours 30 minutes ahead of Britain in winter and 4 hours 30 minutes in summer. All UK routes are linked from the [car and driver page for UK travellers](/en-gb/private-car-with-driver-delhi-india), and you can read more in our [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide) and [terms and conditions](/terms-conditions)."),
      ],
    },
    {
      heading: "Before the day ends",
      blocks: [
        p("Check the seats and door pockets for phones and passports. Tell your driver if anything about the day could have been better, or tell us. Then put your feet up: you have just seen one of the few sights that really is as good as its photographs."),
      ],
    },
  ],
  faqs: [
    { question: "How much is a taxi from Delhi to Agra?", answer: "The published one-way sedan fare is ₹3,774. A same-day return starts at ₹5,311 for a sedan." },
    { question: "How long is the drive from Delhi to Agra?", answer: "Usually three and a half to four hours for about 230 km, longer with city traffic or winter fog." },
    { question: "Is a Delhi to Agra day trip worth it?", answer: "Yes if you are short of time. If you want sunrise and a relaxed pace, stay one night in Agra." },
    { question: "Which day is the Taj Mahal closed?", answer: "Friday, to general visitors." },
    { question: "Does the fare include Taj Mahal tickets?", answer: "No. Tickets, guides, meals and local shuttle rides are paid separately." },
    { question: "What ID do I need at the Taj Mahal?", answer: "Carry your passport or other accepted photo identification, along with your tickets." },
    { question: "Can the taxi drive to the Taj Mahal gate?", answer: "No. It stops at a permitted drop point and you continue on foot, by electric vehicle or rickshaw." },
    { question: "Can we add Agra Fort to the same day?", answer: "Yes. Agra Fort fits comfortably after the Taj and lunch." },
    { question: "Can we see Fatehpur Sikri on a day trip?", answer: "It is possible but makes a very long day. It fits better on the drive to Jaipur." },
    { question: "What time should we leave Delhi?", answer: "Around 5 to 6 am for a comfortable day; about 3 am if you want sunrise at the Taj." },
    { question: "Is the train faster than a taxi to Agra?", answer: "Fast trains can be, but you must add transfers to and from stations and in Agra." },
    { question: "Can we book one way and continue to Jaipur?", answer: "Yes. Tell us both legs so they can be quoted together." },
    { question: "Is the driver a guide?", answer: "No. He drives and waits. Hire an accredited guide separately if wanted." },
    { question: "Can we pay from the UK?", answer: "A 15% advance confirms. Payment methods are shown on the booking page, and your bank converts rupees to sterling." },
    { question: "Can the car collect us from Delhi Airport and go to Agra?", answer: "Yes. Send your flight number and Agra address. We suggest this mainly for daytime arrivals." },
    { question: "Is it safe to travel to Agra by taxi?", answer: "It is a very busy, well-used route. Wear a seat belt, avoid night driving in fog and keep your driver's details to hand." },
    { question: "What should I leave in the car at the Taj?", answer: "Food, large bags, lighters, tripods and other restricted items. Keep passport, money and phone with you." },
    { question: "Are electric shuttles included?", answer: "Not normally. Small local rides near the monument are paid on the spot unless your quote says otherwise." },
    { question: "Can we stop for breakfast on the way?", answer: "Yes. There are service areas on the expressway; short breaks are part of the journey." },
    { question: "How far ahead should we book?", answer: "A few days is usually enough, but book earlier for Christmas, February half-term and larger cars." },
  ],
  related: ["golden-triangle-tour-from-uk", "delhi-airport-taxi-from-uk", "delhi-taxi-service-for-uk-visitors"],
}
