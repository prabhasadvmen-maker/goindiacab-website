import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

export const moreAmritsar: Pick<ClusterPage, "sections" | "faqs"> = {
  sections: [
    {
      heading: "A short history to know before you go",
      blocks: [
        p("The city grew around the sacred pool excavated under the fourth Sikh Guru, Guru Ram Das. His successor, Guru Arjan, built the Harmandir Sahib in its midst and installed the first compilation of scripture there in 1604. Its doors on all four sides express welcome to people from every direction."),
        p("The building suffered destruction and was rebuilt more than once. The gilding that gives the temple its popular name was added in the early nineteenth century under Maharaja Ranjit Singh. The twentieth century brought painful chapters too, including the events of 1984, which many Sikh families remember personally."),
        p("Facing the sanctum across the causeway stands the Akal Takht, a seat of Sikh temporal authority. You will see devotees bow there as well. Listening to an elder explain these places to younger family members is often the most valuable part of the visit."),
      ],
    },
    {
      heading: "Walking the parikrama: what you will see",
      blocks: [
        p("Enter from any gate, step down towards the water and turn to walk clockwise on the marble path. Take your time. The temple changes with each side of the pool."),
        table(
          ["Point of interest", "What it is"],
          [
            ["Dukh Bhanjani Beri", "An old jujube tree beside the water, associated with healing"],
            ["Bathing areas", "Where devotees take a dip, with separate covered space for women"],
            ["Akal Takht", "Seat of Sikh authority facing the sanctum"],
            ["Darshani Deori", "Gateway to the causeway"],
            ["Sikh Museum", "Paintings and objects on Sikh history"],
          ],
          "Ask volunteers for directions; they are used to first-time visitors."
        ),
        p("Sit for a while near the water. There is no schedule to meet, and ten quiet minutes with the kirtan is what many people remember long after the photographs."),
      ],
    },
    {
      heading: "Around Amritsar: half-day additions",
      blocks: [
        table(
          ["Place", "From the city", "Why go"],
          [
            ["Gurdwara Tarn Taran Sahib", "about 25 km", "A large sacred pool and a calmer atmosphere"],
            ["Goindwal Sahib", "about 50 km", "The historic baoli with its steps"],
            ["Gobindgarh Fort", "in the city", "Museum displays and evening shows"],
            ["Ram Tirath", "about 11 km", "A site linked with the Ramayana"],
            ["Durgiana Temple", "in the city", "A Hindu temple set in a tank"],
          ],
          "Distances are approximate. Check opening hours before going."
        ),
        p("Choose one or two. A day that tries to include every gurdwara in the district becomes a day of driving. With the car already with you, the detour is simple to arrange if you mention it in advance."),
      ],
    },
    {
      heading: "What a family of four might spend",
      blocks: [
        p("The temple itself costs nothing. The expenses are travel, rooms and meals outside."),
        table(
          ["Item", "Figure or note"],
          [
            ["Ertiga, two-day round trip from Delhi", "₹15,884"],
            ["Innova Crysta, two-day round trip", "₹20,651"],
            ["Extra day with the car", "Ask for the day rate"],
            ["Tolls, parking, state tax", "Extra unless your quote says otherwise"],
            ["Hotel rooms", "Vary widely; higher on festivals"],
            ["Temple entry and langar", "Free"],
          ],
          "Fares are the published route figures; confirm inclusions in writing."
        ),
        p("Per person, the Ertiga round trip is about ₹3,971 for four. Compare that with four train tickets each way plus station transfers and a local car. The numbers are often closer than people expect once luggage and convenience are counted."),
      ],
    },
    {
      heading: "Flying in and hiring a car locally",
      blocks: [
        p("Amritsar has an international airport, and flights from Singapore, direct or with a connection, change with airline schedules. If a suitable one exists on your dates, you can skip Delhi altogether, provided your e-Visa is valid at that airport of entry."),
        ol(
          "Check the official e-Visa list of airports before booking.",
          "Compare total journey time, including any layover.",
          "Arrange a pickup for the arrival time.",
          "Consider flying into one city and out of the other to avoid a return drive.",
          "Keep a spare day if you are connecting through Delhi on separate tickets."
        ),
        p("Separate tickets deserve caution. If the first flight is late, the second airline owes you nothing. Leave a generous gap or book a through ticket."),
      ],
    },
    {
      heading: "Shopping and taking things home",
      blocks: [
        p("The old city bazaars near the temple sell phulkari embroidery, juttis, turbans, kirpans and karas, along with papad, wadian and sweets. Narrow lanes are best explored on foot or by cycle rickshaw."),
        table(
          ["Buying", "Check before flying to Singapore"],
          [
            ["Phulkari and textiles", "Weight and colour fastness"],
            ["Juttis", "Size; leather needs breaking in"],
            ["Religious articles", "Carriage rules; a kirpan cannot go in cabin baggage, and Singapore has its own rules on bladed items"],
            ["Sweets and food", "Freshness and what may be brought in"],
          ],
          "Confirm airline and Singapore customs rules before you buy."
        ),
        p("Do not assume that what is normal to carry in Punjab is acceptable at an airport. Look up the rules first and save yourself a confiscation at security."),
      ],
    },
    {
      heading: "A note for first-time visitors who are not Sikh",
      blocks: [
        p("Some people hesitate, unsure whether they will be in the way. They will not be. Follow what those around you do, keep your voice low, cover your head and be ready to sit on the floor to eat."),
        p("Bowing is a personal act; nobody will demand it. If someone explains something to you, listen. If you have a question, the information office near the entrance helps visitors, including those from overseas."),
        p("The one thing that does cause offence is treating the place as a backdrop. Ask before photographing people, never step into restricted areas for a better angle and keep poses modest."),
      ],
    },
    {
      heading: "Winter and summer on the Delhi–Amritsar road",
      blocks: [
        p("The season changes the drive more than the distance does. In mid-winter, fog can sit over Haryana and Punjab until late morning, and a driver worth having will slow right down. Plan to arrive after dark and keep the temple visit for that evening or the next dawn."),
        p("In summer the road is clear but the heat is intense. Start early, keep water in the car and take lunch indoors. Monsoon showers can flood low stretches near towns. Around harvest festivals and long weekends, traffic near the big cities of Punjab builds up, so leave a margin."),
      ],
    },
  ],
  faqs: [
    { question: "Which gate should I use at the Golden Temple?", answer: "Any gate is fine. The entrance by the main plaza has the information office and shoe counters nearby." },
    { question: "Can I carry a bag inside?", answer: "Small bags are usually fine, but avoid bulky luggage. Leave valuables to a minimum and follow security instructions." },
  ],
}
