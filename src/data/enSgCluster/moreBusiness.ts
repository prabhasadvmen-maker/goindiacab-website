import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

export const moreBusiness: Pick<ClusterPage, "sections" | "faqs"> = {
  sections: [
    {
      heading: "Changi to Delhi: choosing a flight around your meetings",
      blocks: [
        p("The flight is about five and a half to six hours and Delhi is two and a half hours behind Singapore. That gives a business traveller two useful patterns."),
        table(
          ["Pattern", "Benefit", "Watch out"],
          [
            ["Morning departure", "Arrive around midday; an afternoon meeting is possible", "Lose most of a Singapore working day"],
            ["Evening departure", "Work a full day at home; sleep in Delhi", "Late arrival and a short night"],
            ["Red-eye return", "Finish meetings, fly overnight", "You land in Singapore tired"],
          ],
          "Check current airline schedules."
        ),
        p("If your first meeting is at 9 AM after a late arrival, stay near the meeting, not near the airport. The extra twenty minutes of driving at midnight saves an hour of rush-hour traffic in the morning."),
      ],
    },
    {
      heading: "Where to stay for your schedule",
      blocks: [
        table(
          ["Base", "Choose it when", "Trade-off"],
          [
            ["Aerocity", "One-night visit or meetings in south-west Delhi", "Far from Noida"],
            ["Gurgaon", "Most meetings are in Gurgaon or Manesar", "Slow to central Delhi at peak"],
            ["Central Delhi", "Government, legal or embassy appointments", "Higher hotel rates"],
            ["Noida", "Plant or IT park visits in Noida", "Long ride to the airport"],
            ["South Delhi", "Client dinners and calmer evenings", "Peak traffic both ways"],
          ],
          "Put the hotel close to where the first meeting of each morning is."
        ),
        p("When meetings are split evenly, one hotel is still better than changing rooms. Packing and checking in costs more time than a slightly longer drive."),
      ],
    },
    {
      heading: "Working from the back seat",
      blocks: [
        p("Delhi NCR distances turn the car into a second desk, whether you like it or not. A few habits make that time useful."),
        ol(
          "Download documents before leaving the hotel; signal drops in underpasses.",
          "Use a headset and avoid naming clients or figures aloud.",
          "Ask for the air-conditioning and music settings once, at the start.",
          "Charge devices from your own cable and power bank.",
          "If reading makes you carsick, take calls and leave the screen for later."
        ),
        p("A hired car is not a private office. Treat the conversation as you would in any taxi: routine calls are fine, sensitive negotiations are not."),
      ],
    },
    {
      heading: "Hosting clients and senior visitors",
      blocks: [
        p("When the person in the car is your customer or your regional head, small details are noticed."),
        table(
          ["Detail", "Arrange"],
          [
            ["Name board at arrivals", "Ask when booking and give the exact spelling"],
            ["Vehicle", "Innova Crysta for comfort and easy entry"],
            ["Water and tissues", "Request them in advance"],
            ["Driver language", "Ask for comfortable English"],
            ["Restaurant drop and wait", "Agree the finishing time and extra hour rate"],
          ],
          "Availability of specific requests should be confirmed in your quote."
        ),
        p("Send the guest one short message with the driver's name, number and car registration, and the meeting point. People relax when they know who is waiting."),
      ],
    },
    {
      heading: "A budget sheet for your approval request",
      blocks: [
        p("Managers approve numbers faster than descriptions. Here is a three-day ground transport estimate for one traveller in a sedan using published package rates."),
        table(
          ["Line", "Basis", "Base amount"],
          [
            ["Arrival transfer", "Airport to hotel", "As quoted"],
            ["Meeting day 1", "10 hours / 100 km", "₹2,400"],
            ["Meeting day 2", "10 hours / 100 km", "₹2,400"],
            ["Departure day", "8 hours / 80 km including airport drop", "₹2,000"],
            ["Subtotal of packages", "Three days", "₹6,800"],
          ],
          "Add the transfer, tolls, parking, state tax, extra hours or km, night charges and GST as applicable."
        ),
        p("In an Innova Crysta, the same three package lines are ₹4,000, ₹4,000 and ₹3,500, a subtotal of ₹11,500. Convert at your company's approved exchange rate."),
      ],
    },
    {
      heading: "When the plan falls apart",
      blocks: [
        table(
          ["Problem", "First step"],
          [
            ["Flight delayed by hours", "Message the new arrival time; confirm waiting terms"],
            ["Meeting moved across town", "Send the new pin; ask if the package still covers it"],
            ["Road closed for an event or VIP movement", "Let the driver reroute; warn your host early"],
            ["Item left in the car", "Call the driver at once, then our helpline"],
            ["Feeling unwell", "Ask to go to the hotel or a hospital; health comes first"],
          ],
          "Keep the helpline number where your assistant can find it."
        ),
        p("The most common failure is not dramatic: a meeting runs an hour long and everything after it shifts. A car that stays with you absorbs that far better than a chain of separate bookings."),
      ],
    },
    {
      heading: "Regular visitors: making the next trip easier",
      blocks: [
        p("If you come to Delhi every month or quarter, keep a short standing note: your usual hotel, office addresses, preferred car, invoice details and dietary stops. Send it with each new flight number."),
        p("Ask whether a driver you got on well with is available on your dates. It cannot always be promised, but a familiar face who already knows your office gate removes friction. Tell us what went wrong last time too, so that it is not repeated."),
      ],
    },
    {
      heading: "Manners and meeting culture in brief",
      blocks: [
        p("Business visitors from Singapore generally find the adjustment easy. A few differences are worth noting before the first meeting."),
        ol(
          "Meetings may start a little late; keep your own buffer and stay patient.",
          "Greet senior people first and use titles until invited otherwise.",
          "Offering and accepting tea is part of the welcome.",
          "A dinner invitation can run late; agree your driver's timing in advance.",
          "Confirm decisions in writing after the meeting.",
          "Dress is usually formal or smart casual; ask your host about site visits."
        ),
        p("On factory and construction visits, closed shoes are essential, and the site may require you to bring or borrow safety equipment. Ask before you pack."),
      ],
    },
    {
      heading: "Weather and air: what to pack for a work trip",
      blocks: [
        p("From December to January, mornings in Delhi can be near 5°C while the office is heated only lightly. Take a jacket that works over a shirt. Between April and June, the walk from car to lobby can be above 40°C, so a light suit and water help. In the monsoon, carry a compact umbrella and allow for wet shoes."),
        p("Air quality is often poor in late autumn and winter. Sensitive travellers may wish to bring a well-fitting mask and keep the car windows closed with the air-conditioning on recirculation for part of the journey."),
      ],
    },
    {
      heading: "What to check in a written quote",
      blocks: [
        ol(
          "Vehicle model and seats.",
          "Hours and kilometres in each package, and the rate beyond them.",
          "Transfer price and any waiting limit after landing.",
          "Treatment of tolls, parking, state entry tax, night charges and GST.",
          "Advance, balance and cancellation terms.",
          "Invoice name and whether days are listed separately."
        ),
        p("If any line is missing, ask before paying. A five-minute question in Singapore is easier than a disagreement at the departure kerb."),
      ],
    },
  ],
  faqs: [
    { question: "Where should a business visitor stay in Delhi NCR?", answer: "Near the first meeting of each morning. Gurgaon, Aerocity and central Delhi suit most visits." },
    { question: "Can the driver hold a name board at arrivals?", answer: "Ask when booking and give the exact name; it is confirmed in your booking details." },
  ],
}
