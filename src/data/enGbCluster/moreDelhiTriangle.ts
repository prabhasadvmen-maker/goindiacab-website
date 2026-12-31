import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

type More = Pick<ClusterPage, "sections" | "faqs">

export const moreDelhi: More = {
  sections: [
    {
      heading: "Sample plan: the British chapter of Delhi",
      blocks: [
        p("Many visitors from the UK are curious about the city their grandparents' generation read about. A day on this theme links the grand plan of **New Delhi**, designed largely by Edwin Lutyens and Herbert Baker, with older and quieter places."),
        ol(
          "Start at Rajpath, now called Kartavya Path, and view Rashtrapati Bhavan from the permitted distance.",
          "Drive round Parliament and the North and South Blocks.",
          "Walk the colonnades of Connaught Place.",
          "Visit St James' Church near Kashmere Gate, one of the city's oldest churches.",
          "See the Delhi War Cemetery or the National War Memorial, depending on your interest.",
          "End at the Safdarjung or Lodhi area for an evening stroll."
        ),
        p("Some government buildings can only be seen from outside, and access rules change around official events. Those searching for a relative's grave or service record should check the Commonwealth War Graves Commission records before the visit."),
      ],
    },
    {
      heading: "Sample plan: two hours here, two hours there",
      blocks: [
        p("Not everyone wants a marathon. Families recovering from a flight often prefer a short, flexible day: late breakfast, one sight, lunch, a rest and an evening market. The package is by time, so a long break at the hotel still counts inside the hours."),
        table(
          ["Mood", "Morning", "Late afternoon"],
          [
            ["Gentle", "Lodhi Garden", "Dilli Haat"],
            ["Curious", "National Museum", "Agrasen ki Baoli"],
            ["With children", "National Rail Museum", "India Gate lawns"],
            ["Spiritual", "ISKCON temple", "Bangla Sahib"],
          ],
          "Museums often close on Mondays; confirm before setting out."
        ),
      ],
    },
    {
      heading: "Food stops without the worry",
      blocks: [
        p("Delhi's food is a reason to visit, and the fear of an upset stomach is the reason some people miss it. A sensible middle way: choose busy places where food is cooked in front of you or served hot, drink sealed water, skip ice of unknown origin and ease in over a few days."),
        p("Old Delhi offers parathas, chaat and sweets in lanes the car cannot enter; the driver drops you and waits at an agreed spot. Connaught Place and Khan Market have restaurants with menus in English. Vegetarians are exceptionally well served. If you have an allergy, carry it written in Hindi as well as English, since verbal explanations get lost."),
      ],
    },
    {
      heading: "Where the car can and cannot go",
      blocks: [
        p("Parts of Delhi restrict vehicles. Chandni Chowk has limits on motor traffic during daytime hours, the roads near major monuments have security barriers, and some market lanes are simply too narrow. Your driver will set you down at the nearest sensible point."),
        p("Parking can be a few minutes from the gate. Agree how you will call him back and allow time for the car to reach you. If a traveller cannot manage a short walk or a rickshaw, say so before the day, and we will think about the order and the drop points."),
        p("Delhi also introduces temporary vehicle restrictions when air pollution is severe. These can affect certain fuel types and routes, occasionally at short notice. If it happens during your booking, we will tell you what changes."),
      ],
    },
    {
      heading: "Evenings out and late returns",
      blocks: [
        p("A car is especially handy after dark, when you do not know the streets and the Metro has closed or is crowded. Common evening plans are dinner in Hauz Khas, a sound-and-light show at a fort when running, a wedding reception in Chattarpur, or drinks in Aerocity before a late flight."),
        p("Wedding venues on the southern edge of the city can be a long, slow drive from central hotels. State the venue and likely finishing time when booking. If the evening may run past midnight, check the night charge and be kind about the next morning's start."),
      ],
    },
    {
      heading: "A note on comparing prices in pounds",
      blocks: [
        p("A day package of ₹2,000 may sound remarkably low to anyone who has paid for a London black cab. Exchange rates move daily, so convert at your bank's current rate rather than relying on a figure from a forum."),
        p("Compare like with like. Check the hours, the kilometres, the extra-hour rate, parking, tolls and GST. A slightly higher figure with everything listed can be better than a lower one that grows during the day."),
      ],
    },
    {
      heading: "If plans change on the day",
      blocks: [
        p("Jet lag, heat or a cousin's surprise lunch can rewrite the schedule. Tell the driver, and tell us if the change adds distance or hours. Finishing early normally does not reduce a package price, while running over adds to it."),
        p("If you feel unwell, ask to return to the hotel or to be taken to a pharmacy or hospital. No sightseeing plan is worth pushing through heat exhaustion: dizziness, headache and nausea mean shade, fluids and rest, and medical help if they persist."),
      ],
    },
    {
      heading: "Several days in a row",
      blocks: [
        p("For a week of family visits and shopping, book the days together. You may keep the same driver, who soon learns which relative lives where. Give a rough plan for each day and flag the long ones, so that an 8-hour or 10-hour package can be chosen for each."),
        p("Keep a simple note of start and end times and the odometer reading. It takes a few seconds and removes any doubt when the balance is settled."),
      ],
    },
    {
      heading: "Accessibility in real terms",
      blocks: [
        p("Delhi's monuments vary a great deal. Some have ramps and level paths; others have high thresholds, uneven stone and long walks from the gate. Toilets suitable for wheelchair users are not to be taken for granted."),
        p("A companion, a folding chair and a shorter list of sights make the difference. Tell us the chair's folded size so that the boot can take it, and ask monument offices about current assistance."),
      ],
    },
  ],
  faqs: [
    { question: "Can the taxi drive into Chandni Chowk?", answer: "Motor vehicles are restricted for parts of the day. The driver drops you nearby and you continue on foot or by cycle rickshaw." },
    { question: "Do I get money back if we finish early?", answer: "Normally a package price does not reduce if you use less time. Check your written quote." },
    { question: "Can the car be used for an evening wedding?", answer: "Yes. Give the venue and expected finishing time, and confirm any night charge and extra hours." },
    { question: "Do pollution restrictions affect taxis?", answer: "Temporary rules during severe pollution can affect some vehicles or routes. We will tell you if your booking is affected." },
    { question: "Can I visit war cemeteries or old churches by day taxi?", answer: "Yes. Tell us the sites in advance so the driver can plan the order; check opening times with each site." },
  ],
}

export const moreTriangle: More = {
  sections: [
    {
      heading: "Where to sleep, and why it affects the car",
      blocks: [
        p("The driver can only be as efficient as your hotel choice allows. In Agra, a stay near the eastern gate side of the Taj makes a sunrise visit easy; a hotel far out on the bypass adds a pre-dawn drive. In Jaipur, the walled city is atmospheric but slow to drive into, while areas such as C-Scheme are central and easier for a car."),
        table(
          ["City", "Area to consider", "Effect on the day"],
          [
            ["Delhi", "Central or South Delhi", "Shorter sightseeing transfers"],
            ["Delhi", "Aerocity", "Good for late arrival or early flight"],
            ["Agra", "Taj East Gate side", "Easier sunrise entry"],
            ["Jaipur", "C-Scheme or Bani Park", "Simple access by car"],
          ],
          "Check recent reviews and exact addresses before booking."
        ),
        p("Choose places with parking or a drop point at the door. Heritage havelis are lovely, but some sit down lanes where luggage travels the last stretch by hand."),
      ],
    },
    {
      heading: "A morning at the Taj, minute by minute",
      blocks: [
        ol(
          "Check the sunrise time the evening before; gates open around sunrise, but confirm the current rule.",
          "Leave the hotel early enough to queue, carrying passport, tickets and a small bag.",
          "Ride or walk the last stretch from the drop point.",
          "Go straight to the gardens before the crowds gather at the central bench.",
          "Put on the shoe covers provided for the mausoleum platform.",
          "Walk round to the river side, then visit the mosque and guest house flanking the tomb.",
          "Return for breakfast, check out and take the road to Jaipur."
        ),
        p("Photography is not permitted inside the tomb chamber. Keep voices low and expect to be moved along when it is busy."),
      ],
    },
    {
      heading: "Lunch and rest stops between cities",
      blocks: [
        p("On the Yamuna Expressway between Delhi and Agra there are service areas with toilets and fast food. The Agra to Jaipur road has highway restaurants used to foreign visitors, some a little pricier than local dhabas in exchange for clean facilities."),
        p("Your driver will suggest places. You are welcome to ask for something simpler or to eat snacks in the car and keep going. Carry tissues and hand sanitiser, and a few small notes for attendants."),
      ],
    },
    {
      heading: "Photography, etiquette and drones",
      blocks: [
        p("India is generous with photo opportunities. Ask before photographing people, particularly at worship, and do not be surprised if families ask for a selfie with you, especially with fair-haired children. A polite no is fine."),
        p("**Leave the drone at home** unless you have checked the Indian rules carefully; foreign nationals face restrictions, and monuments are sensitive areas. Some forts charge for professional camera equipment. Dress modestly at religious sites and remove shoes where asked."),
      ],
    },
    {
      heading: "Jaipur beyond the headline sights",
      blocks: [
        p("If you have a spare afternoon, the stepwell at **Panna Meena ka Kund** near Amber is a short stop, **Nahargarh** gives a sunset view across the city, **Albert Hall Museum** is a good refuge from heat and the cenotaphs at **Gaitore** are peaceful. **Patrika Gate** has become a popular photo spot near the airport road."),
        p("A cooking class, a block-printing session or a heritage walk can be the memory children talk about most. Book these directly with providers you have checked, and tell the driver the address and time."),
      ],
    },
    {
      heading: "Is the triangle enough, or should you go elsewhere?",
      blocks: [
        p("For a first visit it is a sound choice: short legs, good roads by Indian standards, many hotels and three very different cities. It is also busy. If crowds wear you down, consider swapping a day for Orchha-style quiet further afield, the hills at [Shimla](/en-gb/delhi-to-himachal-uttarakhand-taxi), or the river at Rishikesh."),
        table(
          ["If you like", "Add", "Extra time"],
          [
            ["Wildlife", "Ranthambore", "2 days"],
            ["Lakes and palaces", "Udaipur", "3 days"],
            ["Desert and forts", "Jodhpur", "2–3 days"],
            ["Sikh heritage", "Amritsar", "2–3 days"],
            ["Mountains", "Shimla", "2–3 days"],
          ],
          "Rough guides; travel time depends on the order of places."
        ),
      ],
    },
    {
      heading: "A budget sheet to fill in",
      blocks: [
        p("Rather than trusting a single headline price, list each cost. It takes ten minutes and makes comparison with a packaged holiday fair."),
        table(
          ["Item", "Who you pay", "Notes"],
          [
            ["UK–Delhi flights", "Airline or agent", "Varies sharply by season"],
            ["Hotels", "Hotel or booking site", "Choose cancellable rates"],
            ["Car and driver", "Go India Cab", "Written quote in rupees"],
            ["Monument tickets", "Official counters or site", "Foreign visitor rate"],
            ["Guides", "Accredited guide", "Optional"],
            ["Visa", "Official government portal", "Apply before travel"],
            ["Insurance", "UK insurer", "Include medical cover"],
            ["Meals and tips", "On the day", "Carry some cash"],
          ],
          "A planning aid, not a price list."
        ),
      ],
    },
    {
      heading: "Questions to ask any car company",
      blocks: [
        ol(
          "Is the figure per kilometre, per day or for the whole route?",
          "How many kilometres are included, and is there a daily minimum?",
          "Are driver allowance, tolls, parking, state tax and GST inside the price?",
          "Which vehicle model will arrive, and is it air conditioned?",
          "What happens if the car breaks down on the road?",
          "What are the cancellation and date-change terms?",
          "When will I receive the driver's name and registration?"
        ),
        p("Ask us the same questions. A company that answers them in writing is easier to hold to its word than one that only says 'all inclusive' on the phone."),
      ],
    },
    {
      heading: "A short packing list for the road",
      blocks: [
        p("Comfortable shoes that slip off easily, a light scarf, a warm layer for winter mornings or an air-conditioned car, a sun hat, sun cream, any prescription medicines with copies, rehydration sachets, wipes, a power bank and a plug adaptor for types C, D and M. Pack a day bag small enough to pass monument security, and leave knives, lighters and large electronics out of it."),
      ],
    },
  ],
  faqs: [
    { question: "Where should we stay in Agra for a sunrise visit?", answer: "A hotel on the Taj East Gate side keeps the early transfer short. Check access for cars before booking." },
    { question: "Can we bring a drone on a golden triangle trip?", answer: "It is best not to. Foreign nationals face restrictions under Indian drone rules and monuments are sensitive areas." },
    { question: "Can we take photos inside the Taj Mahal?", answer: "Not inside the tomb chamber. Photography is allowed in the gardens and outside areas, subject to current rules." },
    { question: "What happens if the car breaks down?", answer: "Tell us at once. Ask before booking how a replacement is arranged and have that included in your confirmation." },
    { question: "Is one night in Agra enough?", answer: "For most visitors, yes: it allows Agra Fort in the afternoon and the Taj Mahal at sunrise." },
  ],
}
