import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

export const moreCharDham: Pick<ClusterPage, "sections" | "faqs"> = {
  sections: [
    {
      heading: "Yamunotri: the first darshan",
      blocks: [
        p("Yamunotri is usually the opening test of the yatra. The road ends at Janki Chatti, and from there a path of about five to six kilometres climbs beside the young river to the temple. It is narrow in places, shared with ponies and palkis, and steeper than many first-timers expect."),
        p("Start early, carry water and a light rain layer, and let slower walkers set the rhythm. Near the temple are hot springs; pilgrims traditionally cook rice in cloth bundles in the Surya Kund and take it as prasad. Keep children close around the hot water."),
        h3("Ponies, palkis and porters"),
        p("These are hired locally at rates that are usually fixed or displayed. Confirm the price and whether it covers the return before setting off, and tip only if you are pleased. Heavier or unwell pilgrims should not push an animal or a bearer beyond what is sensible."),
      ],
    },
    {
      heading: "Gangotri: by road to the river",
      blocks: [
        p("The drive from Uttarkashi to Gangotri is one of the most beautiful of the whole journey, with deodar forest, deep gorges and the Bhagirathi running alongside. The vehicle reaches the town, so this darshan is within reach of most ages."),
        p("Pilgrims bathe or sprinkle the icy water before entering the temple. Be careful on the wet steps; the current is strong and the water bitterly cold. Gaumukh, the glacier source further up, is a separate and strenuous trek that needs permits and is not part of an ordinary family yatra."),
        p("On the way, many stop at Gangnani for its warm spring and at Harsil for the valley views. Ask the driver which halts fit the day without pushing the return into darkness."),
      ],
    },
    {
      heading: "Kedarnath: the hardest and most loved",
      blocks: [
        p("Kedarnath asks the most of the body. Private cars stop at the approach, pilgrims move by local vehicle to Gaurikund, and the climb begins there. The trek of sixteen kilometres or more can take a full day on foot, at rising altitude."),
        table(
          ["Way up", "Consider"],
          [
            ["On foot", "Needs real fitness; start at dawn; rest often"],
            ["Pony", "Faster, but tiring on the back and legs; book at official counters"],
            ["Palki", "Easier on elders; costs more; ask the rate by the rules displayed"],
            ["Helicopter", "Short flight; official booking only; cancellations in bad weather"],
          ],
          "Many families combine methods, for example riding up and walking part of the way down."
        ),
        p("Plan to stay overnight near the temple or return the same day only if everyone is strong. Rooms at the top are basic and fill quickly. Carry your warmest layer even in June."),
      ],
    },
    {
      heading: "Badrinath: the closing shrine",
      blocks: [
        p("The road reaches Badrinath, which makes it a gentle end to the yatra. The colourful temple front stands above the Alaknanda, and the Tapt Kund hot spring below is where many bathe before darshan."),
        p("Just beyond lies Mana, a village often described as the last one before the Tibet border region, with the Vyas cave and the Saraswati river spot linked with the Mahabharata. Allow an hour or two if the weather is kind."),
        p("Rituals for ancestors, such as pind daan at Brahma Kapal, are important to some families. If that is part of your purpose, say so, so that the Badrinath day has enough time for it and you are not rushed by the drive down."),
      ],
    },
    {
      heading: "The night halts and why they matter",
      blocks: [
        table(
          ["Halt", "Used for", "Note"],
          [
            ["Barkot", "Yamunotri", "Good rest before and after the climb"],
            ["Uttarkashi", "Gangotri", "Larger town with shops and medicines"],
            ["Guptkashi", "Kedarnath", "Base for Sonprayag; also helipad areas nearby"],
            ["Joshimath or Pipalkoti", "Badrinath approach", "Breaks the long drive"],
            ["Rudraprayag or Srinagar", "Descent", "Shortens the last day"],
          ],
          "Actual halts depend on road openings and room availability."
        ),
        p("Choose a hotel on the correct side of the next day's route. A room that saves a little money but sits an hour off the road costs you sleep every morning. Share bookings with us so the plan is checked before you travel."),
      ],
    },
    {
      heading: "Planning from Singapore: a six-month timeline",
      blocks: [
        ol(
          "**Six months before:** agree who is travelling, check passports and see a doctor.",
          "**Five months:** start gentle daily walking and stair practice.",
          "**Four months:** watch for the temple opening announcement and book refundable flights.",
          "**Three months:** reserve rooms and the vehicle.",
          "**Two months:** buy travel insurance that covers altitude.",
          "**Six weeks:** apply for the e-Visa.",
          "**When registration is open:** register every pilgrim.",
          "**One week:** check road and weather bulletins and print every document."
        ),
        p("Apply for leave with a buffer. A yatra that must end on an exact day puts pressure on everyone to travel in weather that advises waiting."),
      ],
    },
  ],
  faqs: [
    { question: "Which Dham is the most difficult?", answer: "Kedarnath, because of the long climb at altitude. Yamunotri has a shorter but steep walk." },
    { question: "In which order should the Char Dham be visited?", answer: "Traditionally Yamunotri, Gangotri, Kedarnath and then Badrinath, moving from west to east." },
  ],
}
