// Delhi → Kullu for 2027: freshly written copy, AEO-style FAQs; all fare figures come from the generated fare table.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiKulluDoc(base: RouteDocContent): RouteDocContent {
  const t = base.fareTable
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => t.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "Book a Taxi from Delhi to Kullu Valley by Road",
    tagline: "Door to Door Cab along the Beas, for Holidays, Dussehra and Family Visits",
    distance: "480–520 km",
    travelTime: "10–12 hours",
    roads: ["Delhi → Panipat → Ambala → Kiratpur → Bilaspur → Mandi → Aut → Bhuntar → Kullu"],
    metaTitle: "Delhi to Kullu Cab Fare 2027 | Taxi from ₹8,000",
    metaDescription: "Delhi to Kullu taxi from ₹8,000 one way: 480–520 km, 10–12 hours via Mandi. Price list, car list, per km rates, Dussehra tips and route map for 2027.",
    metaKeywords: [
      "delhi to kullu cab", "delhi to kullu taxi", "delhi to kullu cab service", "delhi to kullu taxi fare", "delhi to kullu cab price",
      "delhi to kullu one way taxi", "delhi to kullu round trip cab", "delhi to kullu distance by road", "delhi to kullu travel time",
      "delhi to bhuntar taxi", "delhi airport to kullu cab", "noida to kullu taxi", "gurgaon to kullu cab", "delhi to kullu innova crysta",
      "delhi to kullu tempo traveller", "delhi kullu tour by car", "kullu dussehra taxi from delhi", "delhi to kullu cab 2027",
    ],
    updated: "2026-12-24",
    intro: `Apple terraces, deodar slopes and the noise of the Beas below the road: that is what waits at the end of a long day's drive. Booking a **Delhi to Kullu cab** means the car collects you where you are and sets you down where you are staying, with no change at a bus stand in the dark. The valley town is about **480–520 km** away, usually **10 to 12 hours**.

**Go India Cab** runs this route with hatchbacks, sedans, Ertiga and Innova cars, with larger vehicles on request. Below you will find the full price list, the vehicle list, per kilometre rates, the road explained, halt advice, what to see in the valley, sample plans, seasonal warnings and answers to the questions travellers ask most before they book.`,
    sections: [
      h2("Kullu at a Glance for Road Travellers", `• **Road distance from Delhi:** 480–520 km.
• **Typical drive:** 10 to 12 hours.
• **Valley gateway:** Bhuntar, about 10 km short of Kullu town.
• **Cheapest one-way option:** hatchback, ${t[0]?.oneWay}.
• **Nights worth planning:** two to four.
• **Booking line:** +91-9792-000-555.

Kullu is both a town and a whole valley. When you book, name the exact place, because a hotel near the town square and a homestay above Naggar are very different drops.`),
      h2("Delhi to Kullu Price List 2027", `Here are the indicative fares for each class of car. A range is shown because pickup locality, dates, halt nights and local running change the total. Your confirmed figure is shared before the journey.`),
      { title: "Fare Table by Vehicle Type", level: 3, content: "", fareTable: true },
      h3("One way, round trip and extra kilometre charges", `${list((r) => `**${r.carType}** carries a drop fare of ${r.oneWay}, a return fare of ${r.roundTrip} and ${r.extraKm} beyond the plan.`)}

Use the per kilometre figure to judge side trips. A run to Manikaran or up to Naggar is short on the map, yet it adds distance to the bill if it was not part of the first quote.`),
      h3("Costs that sit outside the fare", `Highway and tunnel tolls, Himachal entry charges for the vehicle, parking, any valley barrier fee, driver allowance for halt days, night driving charges and GST may be billed separately. Ask for each to be marked as included or extra. A quote that answers this in writing protects both you and the driver from an argument at the end of a tiring day.`),
      h2("Vehicle List: Which Car for the Kullu Road", `Seating alone is a poor guide on a twelve hour hill journey. Think about backs, knees and bags.`),
      h3("Hatchback (WagonR class)", `Seats four on paper and suits two in practice. Economical for a couple with soft bags who care more about the fare than legroom. The boot is small, so hard suitcases are a problem.`),
      h3("Sedan (Dzire or Etios class)", `A separate boot and a settled ride on the highway make this the common choice for two or three adults. It handles the Kullu road well in dry weather. Carry one large bag and one small bag per two people.`),
      h3("Ertiga", `Six seats, a higher floor and space behind the last row when that row is folded. Good for a family of four or five, and for friends with rucksacks. With all six seats filled, luggage room becomes tight.`),
      h3("Innova", `The pick for parents, grandparents and anyone who finds long journeys hard. Wider seats, stronger suspension and easier entry make the last hills less tiring. It is also the sensible choice for winter.`),
      h3("Tempo Traveller and larger coaches", `For wedding parties, office teams and pilgrim groups. Priced on request by seats and days. Some valley lanes cannot take a large vehicle, so check where it can stop near your stay. Seating choices are listed on our [Delhi Tempo Traveller hire](/tempo-traveller-on-rent-in-delhi) page.`),
      h2("How the Delhi to Kullu Road Unfolds", `**Delhi to Ambala.** A broad highway through Sonipat, Panipat and Kurukshetra. Leave early and this goes quickly.

**Ambala to Kiratpur.** Across the Punjab side of the plains, with the first ridges showing ahead.

**Kiratpur to Mandi.** The hill section begins. Newer four-lane stretches and tunnels near Bilaspur have shortened what used to be a long crawl.

**Mandi to Aut.** The valley narrows along the Beas. Tunnels on this side have been added in stages, and travel sites report more opening in 2026, so ask your driver how traffic is moving.

**Aut to Kullu.** Past Bhuntar, where the Parvati river joins the Beas, the valley widens and the town appears with its open ground at Dhalpur.`),
      h3("When should the journey start?", `Set out between four and five in the morning. That keeps the narrowest river stretches in daylight. Families with very young children may prefer to stop a night at Chandigarh, Bilaspur or Mandi and finish fresh. Overnight driving is possible but puts the most demanding road into the hours when a driver is most tired.`),
      h3("Halts that make the day easier", `Plan breakfast near Murthal or Karnal, lunch before the climb and tea at Mandi or Pandoh. Short stops every two and a half hours help stiff legs and settle anyone feeling sick on the bends. Fill your wallet and buy medicines at Mandi if you are staying somewhere remote.`),
      h2("Delhi to Kullu Drop Taxi (One Way)", `A drop taxi is right when your return is uncertain or by another route. Teachers posted in the valley, students going home, people joining a long retreat and trekkers heading over a pass all fit this pattern. You pay the drop fare and the booking ends at your door.

Why is a one way ride not half the price of a return? The car climbs for half a day and often comes back empty. Fuel, driver hours and tolls on that return still have to be met. If you expect to come back within a few days, ask for both figures.`),
      h2("Return Cab with the Car Staying in the Valley", `With a return booking the driver and vehicle remain for your holiday. You can spend a morning at the Raghunath temple, an afternoon on the river and the next day in Naggar without bargaining for local rides. Count halt days, local kilometres and the driver's rest when you plan. A tired driver should not be asked to start the long descent after a late night outing.`),
      h2("Delhi Airport and Railway Station Pickups", `Passengers reaching **IGI Airport** can be collected at arrivals. Give the flight number and the number of large bags. A morning landing usually allows a same day run. After an evening landing, sleeping in Delhi and starting at dawn is the kinder choice.

Train travellers can be met at New Delhi, Old Delhi, Hazrat Nizamuddin or Anand Vihar. Tell us the coach position and arrival time. If you would rather fly part of the way, Bhuntar has a small airport with limited flights that are often affected by weather.`),
      h2("Pickup from Noida, Gurugram, Ghaziabad and Faridabad", `The northern exit of the city decides how your first hour goes. Ghaziabad and Noida travellers usually head out by the eastern side. Gurugram and Faridabad should budget extra time to cross town. Rohini, Pitampura and other northern localities are closest to the highway.

Share a map pin with a landmark. When three households travel in two cars or one large vehicle, a single meeting point saves more time than it costs.`),
      h2("What to See Around Kullu by Cab", `**Raghunath Temple** in Sultanpur houses the presiding deity of the valley and is central to the Dussehra celebrations.

**Dhalpur Maidan** is the wide ground where fairs gather.

**Vaishno Devi Temple** on the Manali side is a quick stop for darshan.

**Bijli Mahadev** sits high above the confluence. The road goes part of the way and a steep walk finishes it. Wear good shoes.

**Naggar** offers the old castle, the Roerich gallery and quiet orchards on the left bank.

**Manikaran**, up the Parvati valley from Bhuntar, is known for its Gurudwara and hot springs.`),
      h3("Rafting on the Beas", `Rafting is offered by local operators on stretches near Pirdi and downstream. It is seasonal and stops when the river runs high. Choose a registered operator, wear a fitted life jacket and helmet and say so if you cannot swim. The cab drops you at the start point; the river fee is paid to the operator.`),
      h3("Great Himalayan National Park and Tirthan side", `The park, listed by UNESCO, is approached from the Sainj and Tirthan valleys near Aut. It is for walkers and nature lovers, not a drive through sanctuary. Permits and local guides are needed for many trails. Tell us if you wish to stay on the Tirthan side, since it is a different turn from Kullu town.`),
      h2("Kullu Dussehra: Travelling in Festival Week", `While much of India finishes its Dussehra celebrations, Kullu's begins on Vijayadashami and carries on for about a week, with village deities arriving in procession at Dhalpur. It is usually in October or late September by the lunar calendar, so confirm the 2027 dates on an official Himachal notice.

Rooms sell out early and roads near the ground are controlled. Reach a day ahead, park where directed and expect to walk. Book car and room together, and do not promise yourself a tight return.`),
      h2("Three Day Kullu Plan from Delhi", `• **First day:** pre-dawn start, arrive by late afternoon, sit by the river.
• **Second day:** Raghunath temple in the morning, Naggar after lunch.
• **Third day:** early departure and a long run home.

This is the shortest plan that makes sense. Two of the three days are largely spent in the car, so add a night if your leave allows.`),
      h2("Five Day Kullu, Manikaran and Manali Plan", `• **Day one:** Delhi to Kullu.
• **Day two:** Manikaran by way of Bhuntar, back by evening.
• **Day three:** move to Manali through Naggar.
• **Day four:** Solang side if weather permits.
• **Day five:** return to Delhi.

For the upper valley see our [Delhi to Manali cab](/delhi-to-manali-cab) page, and for the Parvati side the [Delhi to Kasol cab](/delhi-to-kasol-cab-service) page. One combined quote is simpler than three.`),
      h2("Month by Month: Choosing Your Dates", `**March and April** bring blossom in the orchards and light traffic.

**May and June** are the busiest, pleasant in the day and crowded at weekends.

**July and August** carry the heaviest rain. Slides can shut the highway for hours or longer, so keep spare days or choose another month.

**September to November** gives ripe apples, clear air and festival colour.

**December to February** is cold. The town sees little snow compared with higher places, but mornings can be icy and fog on the plains delays departures.`),
      h2("Winter Driving Notes", `Start a little later when the plains are fogbound and ask the driver to check the valley road at Mandi. Keep blankets and a flask in the cabin. Snow chains or a local four wheel drive vehicle may be needed for higher villages, which is not part of the outstation fare. Heated rooms are not universal, so ask your host directly.`),
      h2("Comfort for Children and Elders", `A half day in a car is a lot for a child or an older person. Put the one prone to sickness in front or in the middle row, open a window a little and keep food light. Carry wipes, a change of clothes and favourite snacks. For elders, keep prescriptions and a few spare doses with them, not in the boot, and choose a hotel that a car can reach without stairs from the road.`),
      h2("Road Safety in the Beas Valley", `Seat belts matter as much in the back as in front. Never ask a driver to overtake on a bend or to keep going through a storm. The Beas runs fast and cold, so admire it from safe ground and keep children away from the banks. Save 112 for emergencies and share your hotel details with someone at home.`),
      h2("Shopping, Food and Cash", `Kullu shawls and caps are the classic purchase; buy from cooperative or well known shops and ask about the wool. Local trout, siddu and apple products are worth trying. Carry some cash for parking, small stalls and places where the network drops, and draw it at Bhuntar or Kullu town before going up side valleys.`),
      h2("Kullu Town or a Village Stay? Picking Your Base", `Where you sleep changes how you use the car. **Akhara Bazar and Dhalpur** put shops, food and the bus stand within walking distance, handy for elders and short visits. **Riverside stays** between Bhuntar and Kullu are easy to reach and calm at night, though you will drive out for meals.

**Naggar and the left bank** suit people who like old timber houses, art and orchard walks. **Higher villages** offer silence and views, along with steep approaches, fewer shops and weaker signal.

Before paying, ask your host four things: can a car reach the gate, where will it stand overnight, is hot water available all day and how long is the walk if the lane is closed. Pass the answers to us with the map pin, so the driver is not searching a hillside after dark.`),
      h2("Apple Season and Orchard Trips", `Late summer and early autumn turn the valley's slopes red and green with fruit. Some homestays let guests walk their orchards and buy a box to carry home. Ask first, since picking without permission upsets growers, and do not stop the car across a farm track.

This is also when trucks carrying produce share the road, which slows the hill stretches. Add an extra hour to your plan. If you intend to bring boxes back to Delhi, mention it while booking so there is boot space, and pack them flat where they will not be crushed by suitcases.`),
      h2("Working From the Valley for a Few Weeks", `A growing number of people travel up with a laptop and stay on. For this pattern a drop ride now and a return booked later is usually sensible, because an idle car costs money.

Ask your host for proof of internet speed, find out about power cuts and check which mobile operator works inside the room. Bring an extension board and any medicines for the whole stay. A week before you wish to come down, message us with the date so a car can be arranged, especially if it falls near a long weekend.`),
      h2("Kullu Trip Budget Worksheet", `Write down each line before you go, so there are no surprises between friends or family.

• Cab fare, drop or return, as quoted.
• Toll, state entry charge and parking.
• Driver allowance for each halt day.
• Rooms for every night, including any halt on the way.
• Meals on the road and in the valley.
• Rafting, ropeway or entry tickets.
• A reserve for one extra day if weather holds you.

Split shared costs evenly and agree who pays the driver's final bill. A group of four in one Ertiga often spends less per head on travel than expected, while two people in a large car pay for space they do not use.`),
      h2("Common Mistakes on a Delhi Kullu Trip", `The first is leaving Delhi late and meeting the narrow river road after dark. The second is assuming every guest house is reachable by car. The third is packing only summer clothes because Delhi is hot; evenings by the river are cool even in June.

Others forget to carry cash, book a room far from where they plan to spend their days, or leave no spare day before a flight home. Each is easy to avoid with ten minutes of planning, and each can spoil an otherwise good holiday.`),
      h2("The Ride Home from Kullu", `Decide on your leaving hour the evening before and settle the room bill then. A start soon after sunrise clears the river stretch before buses and fruit trucks fill it, and usually brings you to the plains by early afternoon.

If a train, flight or examination is waiting in Delhi, come down a day early in the rainy months. Keep water and a light meal in the cabin, match the kilometres against your quote and ask for toll and parking slips. Before the car leaves your door, look in the boot, the seat pockets and under the seats.`),
      h2("How to Book in Six Steps", `1. Send the travel date and pickup address.
2. Name your stay in the valley with a map pin.
3. Say whether you need a drop or a return.
4. Choose a vehicle from the list on this page.
5. Read the written fare and what it covers.
6. Receive the driver's name and car number before departure.

Call **+91-9792-000-555** or use the enquiry form. Summer weekends and the Dussehra week should be fixed well in advance.`),
    ],
    faqs: [
      { question: "How much is a taxi from Delhi to Kullu?", answer: `A one way taxi from Delhi to Kullu starts at ${t[0]?.oneWay} in a hatchback and ${t[1]?.oneWay} in a sedan. Return fares begin from ${t[0]?.roundTrip}. Tolls, entry charges and parking may be extra.` },
      { question: "How far is Kullu from Delhi by road?", answer: "Kullu is about 480 to 520 km from Delhi by road. The usual way goes through Panipat, Ambala, Kiratpur, Mandi and Bhuntar." },
      { question: "How long does it take to drive from Delhi to Kullu?", answer: "The drive takes about 10 to 12 hours including meal halts. Holiday traffic, heavy rain or road repairs can stretch it further." },
      { question: "Which is the best car for Delhi to Kullu?", answer: "An Innova is the most comfortable for families and elders. A sedan is enough for two or three people in normal weather." },
      { question: "Can I book only a one way cab to Kullu?", answer: "Yes, a drop only booking is available. You pay the one way fare and the car returns after leaving you at your stay." },
      { question: "Is toll included in the Kullu taxi fare?", answer: "Toll is often charged separately. Your written quote states whether toll, entry charge and parking are included." },
      { question: "Is there a direct flight option to Kullu?", answer: "Bhuntar airport, near Kullu, has limited flights from Delhi that can be cancelled by weather. A road taxi is the dependable alternative." },
      { question: "What is the best month to visit Kullu by road?", answer: "March to June and September to November are the easiest months. The monsoon carries a real risk of landslides." },
      { question: "Can the same cab take us on to Manali?", answer: "Yes, on a return or multi day booking. The extra distance is added to your quote." },
      { question: "Can we visit Manikaran from Kullu in a day?", answer: "Yes, Manikaran is a comfortable day trip through Bhuntar. Start early to avoid the narrow road at its busiest." },
      { question: "Do you pick up from the airport in Delhi?", answer: "Yes, the driver can meet you at IGI arrivals. Send the flight number while booking." },
      { question: "Is it safe to travel to Kullu at night?", answer: "Daytime travel is safer on the river stretch. If a night journey is unavoidable, plan rest halts with the operator." },
      { question: "When is Kullu Dussehra held?", answer: "It begins on Vijayadashami, usually in late September or October, and lasts about a week. Check official notices for the 2027 dates." },
      { question: "Where does the driver stay during a Kullu holiday?", answer: "The driver stays in driver lodging at or near your accommodation. Ask your host whether it is available and tell us while booking." },
      { question: "What should I check in a Kullu cab quote?", answer: "Check the car model, one way or return, number of days, included kilometres, toll, state entry charge, driver allowance and cancellation terms." },
      { question: "Can we stop at Mandi on the way to Kullu?", answer: "Yes, a meal or darshan halt at Mandi is easy to include. Tell the driver at pickup and allow the extra time in your plan." },
      { question: "How early should I book a cab to Kullu?", answer: "Book one to two weeks ahead for ordinary dates. For May, June and Dussehra week, book earlier." },
    ],
  }
}
