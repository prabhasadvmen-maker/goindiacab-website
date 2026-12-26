import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

type Extra = Pick<ClusterPage, "sections" | "faqs">

export const lastTriangle: Extra = {
  sections: [
    {
      heading: "Packing for the loop",
      blocks: [
        p("The car makes packing easier than a rail or flight itinerary, because bags travel with you from door to door. It still pays to pack light: hotel porters, fort slopes and trunk space all favour smaller cases."),
        table(
          ["Item", "Why it earns its place"],
          [
            ["Shoes that slip off easily", "Temples, gurdwaras and the Taj platform"],
            ["Light scarf or shawl", "Head cover at shrines and warmth in the car"],
            ["Warm jacket in winter", "Dawn at the Taj is much colder than any Singapore morning"],
            ["Hat and sunscreen", "Fort courtyards offer little shade"],
            ["Plug adapter and car charger", "Indian sockets differ from Singapore's"],
            ["Basic medicines", "Easier than searching for a pharmacy on the highway"],
          ],
          "Add anything your doctor advises."
        ),
        h3("What stays in the car"),
        p("Large suitcases can stay locked in the trunk during sightseeing on travel days, with the driver nearby. Keep passports, cash, cards, jewellery and electronics with you. If a car park looks crowded or you will be away for long, take the small bag along."),
        h3("Laundry and shopping space"),
        p("Jaipur is usually the last stop and the place where bags grow. Leave some room on the way out, and check your airline allowance before buying quilts, pottery or stone pieces. Weigh the case at the hotel if in doubt, since excess baggage on an international flight can cost more than the souvenir."),
      ],
    },
  ],
  faqs: [],
}

export const lastTaj: Extra = {
  sections: [
    {
      heading: "After the visit: an easy evening back in Delhi",
      blocks: [
        p("You will probably reach your hotel dusty, pleased and more tired than you expected. Plan nothing demanding. A shower and a simple dinner close to the hotel beat a cross-city reservation that needs another hour in traffic."),
        p("If your flight home is the following day, pack that evening while the camera batteries charge. Back up your photographs, and if the same driver is taking you to the airport, agree the departure time before he leaves. From central Delhi in the evening peak, allow well over an hour to Terminal 3 and arrive about three hours before an international departure."),
        h3("A second look, another time"),
        p("Many visitors say the Taj Mahal is different from what photographs led them to expect, larger in some ways and more delicate in others. If it tempts you back, the next visit is the one to stay overnight: sunrise at the gate, a slow morning, Fatehpur Sikri and a relaxed drive home."),
      ],
    },
  ],
  faqs: [],
}

export const lastCost: Extra = {
  sections: [
    {
      heading: "Seven days in India: a mixed budget",
      blocks: [
        p("A longer visit rarely uses one kind of booking throughout. Here is how a week might be priced for a family of four in an Ertiga, with work at the start and sightseeing at the end."),
        table(
          ["Day", "Use of the car", "Basis", "Base amount"],
          [
            ["1", "Arrival transfer", "Quoted per address", "As quoted"],
            ["2", "Family visits in Delhi", "10 hours / 100 km", "₹3,000"],
            ["3", "Delhi sightseeing", "8 hours / 80 km", "₹2,500"],
            ["4", "Agra day trip", "Same-day round trip", "₹6,464"],
            ["5", "Free day, no car", "Nothing booked", "₹0"],
            ["6", "Shopping and relatives", "8 hours / 80 km", "₹2,500"],
            ["7", "Departure transfer", "Quoted per address", "As quoted"],
          ],
          "Days 2, 3, 4 and 6 come to ₹14,464 before transfers, tolls, parking, taxes and any extra km or hours."
        ),
        p("Notice day five. When local packages are booked day by day, a day without the car costs nothing. That is different from a continuous outstation hire, where the car stays with you and a daily minimum can apply. Mixing the two thoughtfully is the simplest way to control a week's spend."),
        h3("Who pays what at the counter"),
        p("Decide before the trip who settles tolls and parking. Some visitors prefer the driver to pay and add the receipts at the end; others pay at each booth. Either works, provided it is agreed at the start and written into the confirmation."),
        h3("Keeping some rupees aside"),
        p("Set aside a small cash float for parking, tolls you have agreed to pay directly, tips and tea stops. It keeps the day moving and avoids hunting for a cash machine on a highway."),
      ],
    },
    {
      heading: "Does the season change the cost?",
      blocks: [
        p("The published base rates in the tables above do not tell you everything about a given month. What changes most from season to season is how easy it is to get the car you want, and how long the day takes."),
        p("In the cooler months, roughly October to March, more visitors are on the road and wedding dates fill Delhi's vehicle calendar. Book early if you need a particular model, especially an Innova Crysta or a Tempo Traveller. Winter fog can stretch a drive and push a day package into extra hours, so leave a margin in the budget."),
        p("In the hot months, from April to June, demand for city sightseeing eases while hill routes become busy. Make sure the quote says the car is air-conditioned on the whole trip, and ask how air-conditioning is handled on steep mountain roads. During the monsoon, landslides or waterlogging can lengthen a route, which affects the kilometres billed if a detour is needed. Ask how detours are charged before you set out, and agree that the driver will tell you before taking a longer road."),
      ],
    },
  ],
  faqs: [],
}
