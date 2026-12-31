import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO, TPH } from "@/src/data/enUsCluster/photos"
import { WA } from "@/src/data/enUsCluster/shared"

// Fares are the published Delhi–Agra route fares used on the site's Agra pages.
export const tajDayTrip: ClusterPage = {
  slug: "taj-mahal-day-trip-from-delhi",
  navTitle: "Taj Mahal day trip from Delhi",
  navNote: "Hour-by-hour plan, car fares and ticket rules for one day in Agra",
  metaTitle: "Taj Mahal Day Trip from Delhi by Car – from ₹5,311",
  metaDescription: "Singapore travellers: see the Taj Mahal from Delhi in one day. Private car from ₹5,311 return, hour-by-hour plan, ticket prices and Friday closure.",
  h1: "Taj Mahal Day Trip from Delhi",
  h1Tagline: "One Free Day, Planned Hour by Hour",
  ctaHeading: "Reserve your Agra day car",
  primaryKeyword: "taj mahal tour from singapore",
  intro: "You have one spare day between meetings or family events, and you do not want to fly home without seeing the Taj Mahal. It can be done comfortably by road: about **230 km each way**, a dawn start and you are back in Delhi by evening. [Tell us your date](" + WA + ") and hotel.",
  quick: {
    q: "Can you visit the Taj Mahal from Delhi in one day?",
    a: "**Yes.** Leave Delhi around 6 AM, reach Agra in **3 to 4 hours** by the Yamuna Expressway, spend the middle of the day at the Taj Mahal and Agra Fort, and return by 7 to 9 PM. A same-day round trip in a sedan is **₹5,311** with driver allowance and GST; tolls and parking are extra. The Taj is **closed on Fridays**.",
  },
  photos: [TPH.tajDome, PHOTO.tajCouple, PHOTO.fsBuland],
  photoAt: [2, 7],
  sections: [
    {
      heading: "Is one day enough for Agra?",
      blocks: [
        p("For the two great sights, yes. The Taj Mahal and Agra Fort sit a short drive apart, and a half day covers both at a calm pace. What one day does not give you is sunset over the river, a second look in different light, or time for Fatehpur Sikri without a rushed afternoon."),
        p("The honest trade is this: you spend seven to eight hours in the car to spend five or six in Agra. Many [business travellers](/en-sg/delhi-business-travel-airport-transfer) from Singapore accept that happily, because it needs no hotel change, no packing and only one day off the schedule. If long car rides trouble someone in your group, stay one night instead."),
        table(
          ["Your situation", "Better choice"],
          [
            ["One free day between meetings", "Same-day return by car"],
            ["Young children or frail elders", "Overnight in Agra"],
            ["You want sunrise at the Taj", "Overnight in Agra"],
            ["Continuing to Jaipur", "One-way drop, then onward"],
            ["Flying out the same night", "Only with a wide margin; often not advisable"],
          ],
          "Think about the slowest walker in the group, not the fastest."
        ),
      ],
    },
    {
      heading: "Hour-by-hour plan",
      blocks: [
        table(
          ["Time", "What happens"],
          [
            ["5:45 AM", "Driver arrives at your hotel; load water and snacks"],
            ["6:00 AM", "Leave Delhi before office traffic"],
            ["7:45 AM", "Short breakfast stop on the expressway"],
            ["9:30–10:00 AM", "Arrive at Taj Mahal parking; ticket and security"],
            ["10:00 AM–12:30 PM", "Taj Mahal and gardens"],
            ["12:45–1:45 PM", "Lunch"],
            ["2:00–3:30 PM", "Agra Fort"],
            ["3:45 PM", "Leave Agra"],
            ["7:30–8:30 PM", "Back in Delhi or Gurgaon"],
          ],
          "A typical pattern. Fog, festivals and evening traffic can add an hour or more."
        ),
        h3("Starting even earlier"),
        p("Leaving at 3 or 4 AM can put you at the gate near opening time. The light is lovely and the air cooler, but it is a short night. In December and January, dense fog may slow the expressway in the small hours, so an early departure does not always mean an early arrival."),
        h3("Starting from Gurgaon, Noida or the airport"),
        p("From **Noida** you are already on the right side of the city for the expressway. From **Gurgaon**, allow extra time to reach it or take an alternative highway your driver recommends. A pickup at **Delhi Airport** straight after a morning flight is possible, but immigration queues are unpredictable, so build in slack."),
      ],
    },
    {
      heading: "Car fares for the Delhi to Agra day trip",
      blocks: [
        table(
          ["Vehicle", "Same-day round trip", "Seats"],
          [
            ["Sedan (Dzire / Etios)", "₹5,311", "4"],
            ["Ertiga", "₹6,464", "6"],
            ["Innova Crysta", "₹8,385", "6–7"],
          ],
          "Published route fares with driver allowance and GST included. Tolls, parking and state entry tax are extra."
        ),
        p("The sedan figure works out to very little per person when four people share it, though four adults in a sedan for eight hours is snug. An Ertiga or Innova Crysta costs more and gives everyone room to doze on the way back, which you will value."),
        p("A one-way sedan to Agra is published at **₹3,774**, so booking two separate one-way trips on the same day would cost more than the round trip. If you plan to sleep in Agra or continue to Jaipur, ask us to quote that route directly. Current details are on our [Delhi to Agra same-day return taxi](/delhi-to-agra-same-day-return-taxi) page, and [toll charges are explained here](/delhi-to-agra-toll-charges)."),
        h3("What the fare covers"),
        ol(
          "The car, fuel and a driver for the day.",
          "Pickup and drop at your Delhi NCR address as agreed.",
          "Waiting time while you visit the monuments.",
          "Driver allowance and GST, as stated for these route fares."
        ),
        p("Entry tickets, guide fees, meals and camera or vehicle charges inside Agra are not part of the car fare."),
      ],
    },
    {
      heading: "Taj Mahal tickets and entry rules for foreign visitors",
      blocks: [
        p("Visitors travelling on a Singapore passport pay the foreign-visitor rate: **₹1,100** for the complex, with a further **₹200** to step inside the main mausoleum. You can buy at the ticket counter or through the official Archaeological Survey of India booking channels. Rates can be revised, so confirm before you go."),
        table(
          ["Rule", "Detail"],
          [
            ["Weekly closure", "Closed to visitors on Fridays"],
            ["Identification", "Carry your passport or a clear copy"],
            ["Bags", "Only small bags; large luggage stays in the car"],
            ["Not allowed", "Food, tobacco, tripods, drones and several electronic items"],
            ["Footwear", "Shoe covers or barefoot on the mausoleum platform"],
            ["Photography", "Allowed in the gardens; not inside the tomb chamber"],
          ],
          "Security rules change; follow the notices at the gate."
        ),
        p("There are separate queues and gates. The East and West gates are the ones most visitors use. Your driver will suggest which suits the traffic that morning. Cars stop at authorised parking some distance away, and you cover the last stretch on foot or by electric vehicle."),
      ],
    },
    {
      heading: "What you will see inside the complex",
      blocks: [
        p("You enter through a tall red sandstone gateway that frames the white dome, and the first sight of it is usually the moment people remember. Do not rush it. Step to one side, let the crowd pass and look."),
        p("The garden is laid out in four parts, divided by water channels. Walk down the side paths instead of the central one; you get cleaner views and fewer people. At the far end, the mausoleum stands on a raised platform with a minaret at each corner, tilted very slightly outward."),
        p("Up close, the white surface turns out to be full of detail: flowers in inlaid coloured stone and bands of calligraphy that are sized to look even from the ground. A red sandstone mosque stands to one side and its mirror image to the other. Behind, the Yamuna River opens the view."),
        h3("Should you hire a guide?"),
        p("A licensed guide adds the story of Shah Jahan and Mumtaz Mahal, explains the optical tricks and knows the good angles. Agree the fee and duration before starting, and ask to see the licence. If you prefer to wander, download an audio guide or read up on the drive."),
      ],
    },
    {
      heading: "Agra Fort: the other half of the story",
      blocks: [
        p("Many visitors are surprised by how much they enjoy the fort. Behind massive red walls are courtyards, audience halls and white marble pavilions built by successive Mughal rulers. Shah Jahan, who built the Taj, was later confined here by his son and could see the tomb across the bend of the river."),
        p("Allow sixty to ninety minutes. The ground is uneven in places and ramps are long, so wear shoes you have walked in before. Entry is ticketed separately from the Taj. In the hot months, the shaded halls offer some relief after the open gardens."),
      ],
    },
    {
      heading: "Lunch, breaks and dietary needs",
      blocks: [
        p("Agra has restaurants from simple vegetarian kitchens to hotel buffets with Taj views. Say what you eat before lunchtime so your driver can head in the right direction. Vegetarian meals are easy. For halal or Jain food, mention it in the morning."),
        p("Stick to cooked dishes and sealed water for a one-day visit; an upset stomach on the return drive is nobody's idea of a souvenir. Agra's sweet called petha travels well if you want something for the office back home. Check what you can carry into Singapore before buying fresh food items."),
      ],
    },
    {
      heading: "Should you add Fatehpur Sikri?",
      blocks: [
        p("Fatehpur Sikri, about 37 km from Agra, was Emperor Akbar's planned capital and was largely left after a short period. Its palaces, the Panch Mahal and the towering Buland Darwaza gate make a memorable visit. It also adds two to three hours including the drive."),
        p("On a same-day trip you have to choose. Taj plus fort is the balanced day. Taj plus Fatehpur Sikri suits repeat visitors who have seen forts before. All three in one day is possible with a very early start, but you will return late and tired."),
        table(
          ["Plan", "Back in Delhi around", "Pace"],
          [
            ["Taj Mahal only", "4–5 PM", "Relaxed"],
            ["Taj Mahal and Agra Fort", "7:30–8:30 PM", "Comfortable"],
            ["Taj, Fort and Fatehpur Sikri", "10–11 PM", "Very long"],
          ],
          "Based on a 6 AM departure. Extra distance is charged to the fare."
        ),
      ],
    },
    {
      heading: "Car, train or coach from Delhi to Agra?",
      blocks: [
        table(
          ["Mode", "Door to door", "Good", "Less good"],
          [
            ["Private car", "3–4 hours", "Hotel pickup, luggage, your own timing", "Road traffic at both ends"],
            ["Fast train", "About 2 hours on board, plus transfers", "Predictable run, no traffic", "Fixed times, seats sell out, transfers at both ends"],
            ["Coach tour", "4–5 hours with pickups", "Cheaper for one person, guide included", "Fixed stops and shop visits"],
          ],
          "Compare the whole journey from your hotel bed to the Taj gate, not only the middle part."
        ),
        p("The car is usually the easier choice for two or more people, especially from Gurgaon or Noida, where reaching a Delhi railway station before dawn is a journey in itself."),
      ],
    },
    {
      heading: "Seasons, weather and what to wear",
      blocks: [
        p("From **October to March** the day is at its most comfortable, though December and January mornings can be cold and foggy. From **April to June** the marble and stone throw back fierce heat; drink water before you feel thirsty and bring a hat and sunscreen. The **monsoon** months are humid with sudden showers, and the sky can be beautifully dramatic."),
        p("Dress for walking. There is no formal dress code at the Taj, but light clothes that cover shoulders and knees are comfortable in the sun and appropriate at religious sites. Carry socks if you dislike walking on warm or cold stone."),
      ],
    },
    {
      heading: "Avoiding common day-trip problems",
      blocks: [
        ol(
          "**Friday:** the Taj is closed. Check the day before you fix your leave.",
          "**Unofficial helpers:** people near the parking may offer tickets or shortcuts. Decline politely and use official counters.",
          "**Shop detours:** say clearly at the start if you do not want to visit marble or carpet shops.",
          "**Heavy bags:** leave laptops at the hotel; they can be refused at the gate.",
          "**Tight flights:** do not plan an international departure within a few hours of your return time.",
          "**Phone battery:** carry a charger; your driver's number is how you find each other."
        ),
        p("Keep your valuables with you at the monuments. Coats, water and spare shoes can stay in the car."),
      ],
    },
    {
      heading: "Fitting the trip into a Singapore business visit",
      blocks: [
        p("A common pattern is meetings on two weekdays in Gurgaon or Noida and one weekend day free. Choose Saturday or Sunday, accept that the monuments are busier than on weekdays, and set off early. If your company pays for the meeting days but not the outing, ask us for separate invoices."),
        p("If your only free day is a Friday, consider Delhi sights instead and save the Taj for a return visit, or visit Fatehpur Sikri and the views of the Taj from across the river. Your entry to India still needs the right visa: see our [visa guide for Singaporeans](/en-sg/india-visa-first-trip-guide-for-singaporeans)."),
        p("With three or four free days, the [Golden Triangle route](/en-sg/golden-triangle-tour-with-driver-from-singapore) adds Jaipur and makes far better use of the drive you are already doing."),
      ],
    },
    {
      heading: "Visiting with children, elders or a wheelchair",
      blocks: [
        p("The complex is large and mostly level in the gardens, with steps up to the mausoleum platform. Wheelchair users and people who tire easily can see the main views, though not every level is easy to reach. Ask at the ticket office about ramps and assistance on the day."),
        h3("Children"),
        p("Children enjoy the scale of the gateway and the long water channels, and tire quickly in queues. Go early, carry a hat for each child and keep a small snack in the car for the moment you come out. Food cannot go inside. The entry rules for younger visitors differ from adult tickets, so check the current rule at the counter."),
        h3("Older parents"),
        p("Ask the driver to drop you as close as the rules permit and use the electric vehicles from the parking area. Take a bench in the garden instead of standing for the whole visit. At Agra Fort, a shorter circuit through the main courtyards is enough; nobody has to see every hall."),
        p("Choose the Innova Crysta for this group if your budget allows. Stepping into a higher seat is easier at the end of a long day, and the second row gives more room to stretch."),
      ],
    },
    {
      heading: "Photography: getting the picture you came for",
      blocks: [
        p("Nearly everyone wants the same three images: the framed view through the gateway, the reflection in the long pool and a close portrait with the dome behind. All three are easier when you arrive early and before the tour coaches."),
        ol(
          "Take the first photo from inside the arch, then move forward so others can have the spot.",
          "For the reflection, crouch low beside the central channel.",
          "Walk to the side gardens for a frame of the dome between trees.",
          "Ask one companion to step back several metres; wide shots flatter the building.",
          "Put the phone away for ten minutes and just look."
        ),
        p("Some people near the gardens offer to take professional photos. If you want this, agree the price per printed or digital picture first. Tripods and drones are not permitted. Rules on photography inside the tomb chamber are enforced, so respect the notices."),
        p("For a different angle, the Mehtab Bagh gardens across the river give a calm view of the rear face, especially in the late afternoon. It works well if you have an overnight stay; on a day trip it pushes your departure later."),
      ],
    },
    {
      heading: "How to book the day trip",
      blocks: [
        ol(
          "Send the date, pickup address and number of people on WhatsApp.",
          "Choose the car and say whether you want Agra Fort, Fatehpur Sikri or both.",
          "Receive the written fare with tolls and parking noted.",
          "Pay the advance to confirm.",
          "Get the driver's name and car number the evening before."
        ),
        p("Want the car for other days too? The [Delhi taxi with driver for Singapore travellers](/en-sg/private-car-with-driver-delhi-india) page lists hourly packages, and [private driver cost in India](/en-sg/private-driver-in-india-cost) explains how multi-day billing works."),
      ],
    },
  ],
  faqs: [
    { question: "How far is the Taj Mahal from Delhi?", answer: "About 230 km by road from central Delhi, usually 3 to 4 hours each way on the Yamuna Expressway route." },
    { question: "How much is a taxi from Delhi to the Taj Mahal and back?", answer: "Our published same-day round trip is ₹5,311 in a sedan, ₹6,464 in an Ertiga and ₹8,385 in an Innova Crysta, including driver allowance and GST. Tolls, parking and entry tax are extra." },
    { question: "What time should I leave Delhi?", answer: "Around 6 AM is a good balance. Leave earlier if you want to be near the gate at opening, keeping winter fog in mind." },
    { question: "Is the Taj Mahal closed on Friday?", answer: "Yes. Choose any other day for your visit." },
    { question: "What is the Taj Mahal ticket price for Singaporeans?", answer: "Foreign visitors pay ₹1,100, plus ₹200 to enter the main mausoleum. Check the official booking channel for current rates." },
    { question: "Can I take my suitcase to the Taj Mahal?", answer: "No. Large bags are not allowed inside. They can stay in your locked car with the driver." },
    { question: "Is a guide included in the car fare?", answer: "No. The fare is for the car and driver. A licensed guide can be hired separately in Agra." },
    { question: "Can I visit on a long layover in Delhi?", answer: "Only with a long one. Allow at least twelve to fourteen hours between flights, have a valid visa and remember immigration time. Missing a flight is a real risk with less." },
    { question: "Can the driver pick me up from Gurgaon or Noida?", answer: "Yes. Give the full address when booking; the fare and start time may differ slightly from a central Delhi pickup." },
    { question: "Should I stay overnight in Agra instead?", answer: "Stay if you want sunrise, sunset and Fatehpur Sikri without rushing, or if long car journeys are hard for someone in your group." },
  ],
  related: ["golden-triangle-tour-with-driver-from-singapore", "private-driver-in-india-cost", "india-visa-first-trip-guide-for-singaporeans"],
}
