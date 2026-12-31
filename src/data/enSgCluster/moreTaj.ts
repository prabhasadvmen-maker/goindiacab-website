import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

export const moreTaj: Pick<ClusterPage, "sections" | "faqs"> = {
  sections: [
    {
      heading: "The night before: a short preparation list",
      blocks: [
        p("A day trip goes well or badly before it starts. Ten minutes of preparation in your hotel room saves a good deal of fuss at the gate."),
        ol(
          "Confirm the pickup time and the exact entrance of your hotel with the driver.",
          "Put your passport, or a clear copy, in the small bag you will carry.",
          "Charge your phone and a power bank.",
          "Lay out comfortable shoes that slip off easily, and socks.",
          "Ask reception for an early tea or a packed breakfast.",
          "Leave laptops, large cameras and tripods in the room safe.",
          "Check the day of the week once more. It must not be Friday."
        ),
        p("Set two alarms. A half hour lost at dawn often becomes an hour on the road, because the traffic around Delhi builds quickly after seven."),
      ],
    },
    {
      heading: "The drive to Agra: what you will pass",
      blocks: [
        p("Out of Delhi, the route runs past the towers of Noida and Greater Noida before joining the Yamuna Expressway. From there the road is broad and mostly straight, crossing fields, brick kilns and villages of Uttar Pradesh. Toll plazas break the run, and there are fuel stations and food courts at intervals."),
        p("This is a comfortable stretch for a nap. If you prefer to be awake, it is a good time to read about the Mughal emperors, sort out your photographs from earlier days or call home, keeping in mind that Singapore is two and a half hours ahead."),
        table(
          ["Point on the way", "Roughly when", "What to do"],
          [
            ["Leaving Delhi and Noida", "First 45 minutes", "Settle in; expect signals and merges"],
            ["Expressway, first half", "Hour 1 to 2", "Breakfast and toilet stop"],
            ["Expressway, second half", "Hour 2 to 3", "Rest or plan the order of sights"],
            ["Entering Agra", "Final 30–45 minutes", "City traffic; agree the gate and meeting point"],
          ],
          "Approximate, for a morning departure without fog."
        ),
        h3("If there is fog"),
        p("Between late December and January, visibility can fall sharply at dawn. Drivers slow down, and they should. Do not ask for speed to make up time. It is better to reach the Taj at 11 under a clearing sky than to take a risk for the first hour of opening."),
      ],
    },
    {
      heading: "A little history to read on the way",
      blocks: [
        p("Shah Jahan ruled the Mughal empire in the first half of the seventeenth century. His wife Mumtaz Mahal died in childbirth in 1631, and the tomb was built in her memory over roughly two decades by thousands of workers and craftsmen. The white marble came from Makrana in [Rajasthan](/en-sg/jaipur-rajasthan-road-trip), and the inlay used coloured stones brought from far afield."),
        p("The design is about balance. The four minarets, the mirrored side buildings and the water channel all guide the eye to the dome. The one obvious break in the symmetry is inside, where the emperor's own cenotaph sits beside his wife's, added after his death."),
        p("Later in life Shah Jahan lost the throne to his son Aurangzeb and spent his remaining years confined in Agra Fort. Visitors who see the fort after the tomb often find that this is the detail they carry home."),
        h3("Stories to treat with care"),
        p("You may hear that the builders' hands were cut off, or that a black marble twin was planned across the river. These are popular tales without solid historical support. A good guide will tell them as legends and say so."),
      ],
    },
    {
      heading: "What one person, a couple and a group pay",
      blocks: [
        p("The fare is for the whole car, so the cost per head falls as more people share. The table divides our published same-day round trip fares by the number of travellers."),
        table(
          ["Travellers", "Suggested car", "Car fare", "Per person"],
          [
            ["1", "Sedan", "₹5,311", "₹5,311"],
            ["2", "Sedan", "₹5,311", "about ₹2,656"],
            ["3", "Sedan", "₹5,311", "about ₹1,770"],
            ["4", "Ertiga", "₹6,464", "about ₹1,616"],
            ["5", "Innova Crysta", "₹8,385", "about ₹1,677"],
            ["6", "Innova Crysta", "₹8,385", "about ₹1,398"],
          ],
          "Car fare only. Tolls, parking, entry tax, monument tickets and meals are extra."
        ),
        h3("A sample budget for two"),
        p("For two foreign visitors in a sedan: ₹5,311 for the car, ₹2,400 for two Taj Mahal tickets with mausoleum entry, then Agra Fort tickets, lunch, tolls, parking and a tip if you are pleased. Ask us for the current toll and parking estimate so that nothing is a surprise on the day."),
      ],
    },
    {
      heading: "If something changes on the day",
      blocks: [
        table(
          ["Situation", "What usually works"],
          [
            ["You wake up late", "Skip Agra Fort or shorten lunch; keep the Taj visit"],
            ["Heavy fog delays arrival", "Lunch first if the dome is hidden, then visit"],
            ["Very hot afternoon", "Shorten the fort visit and rest in the car with the air-conditioning"],
            ["Someone feels unwell", "Tell the driver; return early or find a pharmacy"],
            ["Unexpected closure or event", "Ask the driver; he hears local news early"],
            ["A meeting is moved to your free day", "Message us as soon as you know, to reschedule"],
          ],
          "Changes to distance or hours may change the fare; ask before agreeing."
        ),
        p("The advantage of a private car is that the plan can bend. A coach leaves at its own time whether you are ready or not. Your driver can wait twenty minutes, change the lunch stop or take you home early."),
        p("What the driver cannot change are monument rules, police road closures and the Friday shutdown. Build the day around those and treat everything else as adjustable."),
      ],
    },
    {
      heading: "Bringing something home to Singapore",
      blocks: [
        p("Agra's workshops are known for marble inlay, the same technique you saw on the walls of the tomb, along with leather goods and petha. Quality and price vary enormously, so buy only if you like the piece for itself."),
        ol(
          "Ask whether the stone is marble or a cheaper substitute.",
          "Get a written receipt with the description and price.",
          "Avoid shipping arrangements you cannot verify; carry small items yourself.",
          "Check your airline baggage allowance before buying anything heavy.",
          "Look up Singapore customs rules and GST relief limits for goods you bring back."
        ),
        p("If you would rather not shop at all, say so when the day begins. A good day trip does not need a showroom in it."),
      ],
    },
  ],
  faqs: [
    { question: "What is the best day of the week for a Delhi to Agra day trip?", answer: "A weekday other than Friday is usually calmer. Weekends and public holidays are busier, so start early." },
    { question: "Can the car wait while we are inside the Taj Mahal?", answer: "Yes. The driver waits at the authorised parking and you meet him at the agreed point." },
    { question: "Are tolls included in the ₹5,311 fare?", answer: "No. The fare includes driver allowance and GST; tolls, parking and state entry tax are extra." },
    { question: "Do we need to book Taj Mahal tickets in advance?", answer: "It is not essential, but booking through the official channel saves time at the counter on busy days." },
  ],
}
