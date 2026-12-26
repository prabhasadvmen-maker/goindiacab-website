import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

export const moreJaipur: Pick<ClusterPage, "sections" | "faqs"> = {
  sections: [
    {
      heading: "Amber Fort in detail",
      blocks: [
        p("The fort sits about 11 km north of the old city, above Maota Lake. You climb from the lower road through the Suraj Pol gate into a wide forecourt, then move inward through courtyards that become more private and more decorated as you go."),
        table(
          ["Part", "Look for"],
          [
            ["Diwan-i-Aam", "The pillared hall where the public was received"],
            ["Ganesh Pol", "The painted gateway to the private palaces"],
            ["Sheesh Mahal", "Walls and ceilings set with small mirrors"],
            ["Sukh Niwas", "A cooling arrangement using channelled water"],
            ["Ramparts", "Views across the lake and up to Jaigarh"],
          ],
          "Some rooms may be closed for conservation."
        ),
        p("Give it two to three hours. Arrive near opening time for soft light and shorter lines. There are several flights of steps and uneven surfaces, so tell your driver if someone in your group needs the closest permitted drop."),
      ],
    },
    {
      heading: "Jodhpur, Udaipur and Jaisalmer at a glance",
      blocks: [
        h3("Jodhpur"),
        p("Mehrangarh Fort towers over a tangle of blue-washed houses. Visit the fort in the morning, then walk down towards the clock tower market. One full day and night is a good first taste."),
        h3("Udaipur"),
        p("Built around lakes and ringed by hills, Udaipur is the gentlest of the four. A boat on Lake Pichola, the City Palace and an unhurried dinner beside the water suit couples and elders. Water levels, and therefore boat services, depend on the monsoon."),
        h3("Jaisalmer"),
        p("Far out in the Thar, its golden sandstone fort still has families living inside. The merchant havelis are finely carved, and the dunes outside town offer sunset and overnight camps. It is a long way from anywhere, which is part of the attraction and the reason to give it two nights."),
      ],
    },
    {
      heading: "Keeping the budget under control",
      blocks: [
        p("A Rajasthan tour can be modest or lavish on the same roads. The levers are predictable."),
        table(
          ["Cost", "How to manage it"],
          [
            ["Car distance", "Choose a loop without backtracking"],
            ["Extra days", "Avoid idle days that attract a daily minimum"],
            ["Vehicle size", "Match seats and bags, not habit"],
            ["Hotels", "Mix one heritage night with simpler stays"],
            ["Entry tickets", "Ask about combined tickets in Jaipur"],
            ["Guides", "Hire for the major forts only"],
          ],
          "Ask for alternative routes to be priced side by side."
        ),
        p("For a sense of scale, a 1,500 km week in an Ertiga at ₹14 per km is about ₹21,000 in distance charges, before driver allowance, tolls, parking, state tax and GST. The same distance in an Innova Crysta is about ₹24,000."),
      ],
    },
    {
      heading: "Festivals worth timing a trip around",
      blocks: [
        table(
          ["Event", "Rough season", "What to expect"],
          [
            ["Pushkar camel fair", "October or November", "Huge crowds, camels and fairground life"],
            ["Deepavali", "October or November", "Lit bazaars in Jaipur; busy roads"],
            ["Jaipur Literature Festival", "January", "Full hotels in the city"],
            ["Desert festival, Jaisalmer", "January or February", "Folk performances and camel events"],
            ["Holi", "March", "Exuberant colour; travel plans may pause for a day"],
            ["Teej", "July or August", "Processions in Jaipur"],
          ],
          "Dates follow different calendars and change each year."
        ),
        p("Festival weeks reward early booking. They also slow the roads, so avoid planning a long drive on the main day of a celebration."),
      ],
    },
    {
      heading: "Village and craft stops along the way",
      blocks: [
        p("Some of the best hours happen between the famous towns. With your own car you can stop when something catches your eye, within reason and with the driver's advice."),
        ol(
          "Watch block printing at a workshop in Sanganer or Bagru.",
          "Pause at a roadside tea stall and see the camel carts go by.",
          "Visit the Jain temples at Ranakpur on the Jodhpur–Udaipur leg.",
          "See Kumbhalgarh's long fort wall if the day allows.",
          "Stop for fresh produce in a market town, avoiding cut fruit."
        ),
        p("Ask permission before photographing villagers, and be cautious about handing money or sweets to children, which can encourage them to leave school for the road."),
      ],
    },
    {
      heading: "Mobile, money and laundry on the road",
      blocks: [
        p("Network coverage is good in towns and patchy on desert stretches, so download maps and hotel addresses in advance. A Singapore roaming plan is enough for most visitors."),
        p("Carry a mix of cards and rupees. Hotels take cards readily, while monument extras, camel rides and small stalls prefer cash or UPI. Hotels do laundry overnight or within a day if you hand it in early, which lets a ten-day trip travel with a week of clothes."),
      ],
    },
    {
      heading: "Is a tour with a driver right for you?",
      blocks: [
        table(
          ["If you", "Consider"],
          [
            ["Like flexible timing and your own space", "Car with driver"],
            ["Travel alone on a tight budget", "Trains and buses"],
            ["Have only two full days", "Jaipur alone, not a loop"],
            ["Dislike long road days", "Fly between Delhi, Jodhpur and Udaipur"],
            ["Travel with elders or small children", "Car with driver and shorter legs"],
          ],
          "Mix road and air if it suits your family."
        ),
        p("We provide the vehicle and driver. Hotels, guides, safaris and tickets remain your choice, so you are never tied to a package you did not want."),
      ],
    },
    {
      heading: "Ranthambore safaris: what to know first",
      blocks: [
        p("A tiger sighting is never guaranteed, and the park manages entry carefully. Safari seats are limited, are tied to identity documents and are best booked through official channels well ahead. Parts of the park close during the monsoon."),
        p("Allow two nights so that you have more than one drive. Mornings are cold in winter, even for those who think they dress warmly; take a jacket and cover for your ears. Keep quiet in the vehicle, stay seated and never ask the safari driver to leave the track."),
      ],
    },
  ],
  faqs: [
    { question: "Which is better, Udaipur or Jodhpur?", answer: "Udaipur is calmer and lake-centred; Jodhpur has a dramatic fort and busier markets. With a week, do both." },
    { question: "Is self-drive a good idea in Rajasthan?", answer: "Most short-stay visitors are more comfortable with a driver. Foreign drivers need an International Driving Permit with their home licence." },
  ],
}
