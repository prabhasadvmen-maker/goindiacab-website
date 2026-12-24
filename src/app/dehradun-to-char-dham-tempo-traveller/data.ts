import { dehradunPage, est, perKm, RATE } from "@/src/data/charDham/dehradunCluster"

const km: [number, number] = [1300, 1550]

export const config = dehradunPage({
  path: "/dehradun-to-char-dham-tempo-traveller",
  title: "Dehradun Char Dham Tempo Traveller | Airport Groups 2027",
  description: () => `Tempo Traveller from Dehradun for Char Dham Yatra: one airport pickup for groups on different flights, 9 to 26 seats, baggage plan, route map and fare 2027.`,
  keywords: ["dehradun to char dham tempo traveller", "tempo traveller in dehradun for char dham", "jolly grant airport tempo traveller", "12 seater tempo traveller dehradun char dham", "16 seater tempo traveller dehradun", "group char dham yatra from dehradun airport", "dehradun tempo traveller fare per km", "char dham 2027 group vehicle dehradun"],
  h1: "Tempo Traveller for Char Dham Yatra from Dehradun",
  crumb: "Dehradun Char Dham Tempo Traveller",
  intro: "Members flying in from different cities, one vehicle waiting at Dehradun: a Tempo Traveller for the whole group and its bags.",
  tripName: "Fly-in Group Yatra",
  stops: ["Dehradun Airport", "Vikasnagar", "Barkot", "Uttarkashi", "Gangotri", "Guptkashi", "Badrinath", "Rudraprayag", "Dehradun Airport"],
  mapHeading: "Group Route Map from Dehradun",
  mapText: "A large vehicle may take the Vikasnagar road out of Dehradun to avoid tight Mussoorie bends.",
  planHeading: "10 Day Fly-in Group Itinerary",
  planText: "Starts when the last member has landed and ends in time for the first departure.",
  answerHeading: "Quick Answer: Group Char Dham from Dehradun Airport",
  answer: [
    `For flyers, pick the size one step above your head count: **12 seater for up to 9, 16 seater for up to 13, 20 seater for up to 16**, because airline suitcases fill space. The circuit is **1,300 to 1,550 km** over 10 days.`,
    `Km charges: **${est(km[0], km[1], RATE.tempo12)}** for a 12 seater at ${perKm(RATE.tempo12)}, **${est(km[0], km[1], RATE.tempo16)}** for a 16 seater and **${est(km[0], km[1], RATE.tempo20)}** for a 20 seater, plus driver allowance, tolls, parking, state tax and GST.`,
  ],
  rateHeading: "Dehradun Tempo Traveller Fare for Char Dham",
  faqTitle: "Dehradun Char Dham Tempo Traveller: FAQs",
  km,
  hideCards: true,
  rates: (f) => f.slice(3).filter((v) => !v.name.includes("Urbania")),
  text: `
@ Day 1 | Dehradun Airport | Barkot | 160–185 km | 7–8 h | Barkot | Leave once the last flight in the agreed window has landed. Load by size and count bags aloud.
@ Day 2 | Barkot | Yamunotri and back | about 90 km + trek | full day | Barkot | Agree a regrouping point where the vehicle parks.
@ Day 3 | Barkot | Uttarkashi | 80–100 km | 4 h | Uttarkashi | Re-pack the hold and buy shared supplies.
@ Day 4 | Uttarkashi | Gangotri and back | about 200 km | 9 h | Uttarkashi | Travel light; luggage stays at the hotel.
@ Day 5 | Uttarkashi | Guptkashi | 200–220 km | 9–11 h | Guptkashi | Two planned meal halts.
@ Day 6 | Sonprayag | Kedarnath | shuttle + trek | full day | Kedarnath | Split into walkers, riders and fliers.
@ Day 7 | Kedarnath | Guptkashi | trek + 30 km | 7–9 h | Guptkashi | Count everyone before moving.
@ Day 8 | Guptkashi | Badrinath | about 200 km | 9–10 h | Badrinath | By the Rudraprayag highway.
@ Day 9 | Badrinath | Rudraprayag | about 160 km | 7 h | Rudraprayag | Confirm all departure times tonight.
@ Day 10 | Rudraprayag | Dehradun Airport | about 180 km | 7 h | Home | Drop for flights, then city and station.

## many-flights | Collecting a Group That Lands at Different Times
This is the usual difficulty with a fly-in group. Solve it before anyone buys a ticket.
| Arrival pattern | Best handling |
| All within one hour | Single pickup at arrivals |
| Spread over the morning | Vehicle waits; members eat together at the airport |
| Morning and evening | Night halt in Rishikesh, start next day |
| One late member | Separate car to the first halt, quoted extra |
Publish one window, for example that all must land by eleven. Those who cannot should arrive the previous day. Share every flight number with us in a single list.
### A meeting place that works
The airport is small. A named point just outside arrivals is enough. One organiser should land first if possible and keep the driver's number.

## baggage-maths | Baggage Maths for Flyers
Ten people with a 15 kg bag and a backpack each arrive with twenty pieces. That is the figure to plan against, not the seat count.
| Group | Pieces | Vehicle that copes |
| 8 | about 16 | 12 seater |
| 12 | about 24 | 16 or 20 seater with carrier |
| 16 | about 32 | 20 or 26 seater with carrier |
Ask members to use soft duffels. Set a rule of one checked sized bag and one small bag each, and make shared items such as first aid and snacks a group box, not twelve duplicates.

## sizes | Which Traveller Size for Which Group
| Vehicle | Comfortable group with bags | Note |
| 9 seater | 5–6 | Two small families |
| 12 seater | 8–9 | Popular for friends and relatives |
| 16 seater | 11–13 | Carrier advised |
| 20 seater | 14–16 | Strict bag limit |
| 26 seater | 18–21 | Check access at halts |
Vehicle layouts differ. Ask for a photograph and confirm pushback seats, roof carrier and charging points.

## fare-split | Sharing the Cost Among Members
Divide the km charge and driver allowance equally, then let each person pay their own flights and pony. State the rule before anyone pays an advance.
| Cost | Shared or personal |
| Vehicle km charge | Shared |
| Driver allowance at ₹500 per day | Shared |
| Tolls, parking, state tax, GST | Shared |
| Rooms | By room |
| Flights, pony, helicopter | Personal |
Collect the advance from members by a fixed date. An organiser who pays from their own pocket and chases later rarely enjoys the trip.

## money-terms | Cancellation When One Member Drops Out
The vehicle price does not fall when a passenger cancels. Make sure everyone knows this. Read the quote's cancellation terms and our [Terms & Conditions](/terms-conditions), then agree your own internal rule for refunds between members.

## road-choice | Vikasnagar or Mussoorie for a Large Vehicle
Mussoorie is shorter but tight and busy. The Vikasnagar and Kalsi road is longer with gentler curves, often easier for a loaded traveller. The driver decides on the day; a group should not vote on it.
Further on, the highway by Rudraprayag is used between the Kedarnath and Badrinath sides instead of the narrow upper link.

## halts | Halts That Do Not Run Away with the Day
A dozen people take time. Announce every halt with a length: ten minutes for tea, forty five for lunch. Order food for the group at once from a short menu. One person counts, one pays.
- Departure time means wheels moving
- Toilets before boarding
- Medicines and water stay at the seat
- Shoes and wet items go in a separate sack

## international | Groups Arriving from Overseas
Overseas members usually come through Delhi. Ask them to arrive in India a day before the domestic flight. Keep passport copies with the organiser and check the registration portal's requirements for foreign nationals before travel.
Share the ten night halts with a contact abroad. Set expectations about weak network and simple rooms in the hills.

## health | A Group Health Plan
Collect a short health note from each member, held by the organiser. All shrines are above 3,000 metres and several members may have flown from sea level.
| Risk | Plan |
| Heart or lung condition | Doctor clearance before booking |
| Diabetes | Snacks at hand, medicine timing |
| Knee trouble | Pony or palki, or wait below |
| Illness on the road | One named companion, descend if needed |
Call 108 for an ambulance and 1364 for yatra help.

## departure-day | Getting Everyone to Their Flights
The last day must serve the earliest departure. If someone flies at 1 PM, the group cannot start from Rudraprayag that morning and reach in time. Either that member stays at Rishikesh the night before with their own transfer, or everyone moves the final halt down.
The clean solution is a rule at booking: no departures before 6 PM on day ten. Drops at the city and station follow the airport.

## rooms | Booking Rooms for a Fly-in Group
Book rooms with parking for a large vehicle and confirm the number of beds, not just rooms. Comfortable stock in Barkot, Guptkashi and Badrinath is limited. Give each hotel the organiser's number and expected arrival.
On trek day, decide who holds the Kedarnath booking and where those not climbing will sleep.

## season | 2027 Group Dates
Opening dates for Kedarnath and Badrinath are not yet announced. Fly-in groups should hold refundable fares or wait for dates. September is often the easiest month for twenty people to find seats on flights, rooms and a vehicle together.

## organiser-timeline | Organiser Timeline
| Before travel | Task |
| 3 months | Fix dates and arrival window |
| 2 months | Vehicle advance and rooms |
| 1 month | Registration and health notes |
| 1 week | Send flight list and group ID |
| 1 day | Share driver and vehicle details |

## first-evening | The First Evening Briefing
Members may be meeting for the first time in months, or ever. Use dinner at Barkot to agree the seat rota, the start time, the bag rule, the spending kitty and who helps the eldest. A ten minute talk prevents most quarrels.
Name a deputy organiser. On trek day the group splits, and someone must be in charge of each half.

## coach | When the Group Exceeds Twenty
For larger parties, ask about a 27 seater mini coach or two travellers. Two vehicles handle arrival spreads well, since one can leave with early landers and the other follow. Coaches need more room to park and may require a local transfer at trek heads.

## sendoff | Closing the Accounts
On the last morning collect slips, note the odometer with the driver and total the shared kitty. Return any balance equally and in writing on the group chat. Sweep the vehicle for forgotten items before the first airport drop, since members scatter quickly after that.

## why-one | One Traveller or Several Small Cars
Relatives often suggest taking two or three cars instead. Each approach has a price beyond money.
| Point | One traveller | Three sedans |
| Keeping together | Automatic | Phone calls at every junction |
| Waiting | One queue of people | Cars arrive apart |
| Drivers | One to brief | Three |
| Flexibility | Low | High |
| Narrow parking | Harder | Easier |
A traveller wins when the group wants to share the journey. Small cars win when families have very different dates or paces. A mix, one traveller and one sedan, handles a sub group that must leave early.
## seats-rota | A Fair Seat Rota
Front seats and window seats are prized and the last row bounces. Give the front rows permanently to elders and anyone prone to sickness, then rotate the rest each morning. Write the order on the group chat so that it is not argued at the door.
Keep the aisle clear. A bag in the aisle becomes a trip hazard at every halt and slows the whole group on the way out.
## city-shopping | Group Supplies to Buy in Dehradun
Buy once, for all, on day one: drinking water, paper cups avoided in favour of each person's bottle, sanitiser, tissue rolls, waste bags, dry snacks and ponchos for anyone without one. Give one person the list and another the money.
Walking sticks are sold or hired near the trek heads, so there is no need to carry a dozen through the airport.
## trek-groups | Splitting into Walkers, Riders and Waiters
On the Kedarnath morning a fly-in group usually divides three ways. Give each part a leader, a phone, cash and a copy of the registrations. Agree where the traveller will be parked and a latest return time.
Those who wait below can visit nearby temples by local transport if the vehicle cannot be moved in the trek day traffic. Ask the driver what is permitted that day.
## photo | A Group Photo Without Losing an Hour
Pick two places for the whole group photograph, such as Harsil and Mana, and announce them in advance. Stopping at every view with fifteen phones is how a nine hour day becomes eleven. Window seat photographers can manage the rest.

## shrines-group | Taking a Group Through the Four Shrines
At **Yamunotri** the group spreads out along the path, so agree a time to be back at the vehicle instead of trying to walk together. At **Gangotri** everyone can gather at the temple front, take one photograph and then have free time at the ghat.
**Kedarnath** is the logistical peak. Collect the registrations, confirm who is trekking, riding or flying, and hand each cluster a leader. Pack trek bags the previous night so that the traveller can be left locked and nobody is digging for a torch at dawn.
**Badrinath** is the gentlest finish. Arrive, rest, take evening darshan in two or three small parties so that no one waits for the slowest, and meet for a shared dinner.
## tickets | Flight Tickets for a Scattered Group
Ask members to book only after you publish the dates and the arrival window. Suggest refundable or changeable fares until temple dates are announced. Keep a shared sheet with name, flight number, arrival time, departure time and phone.
| Field | Why the organiser needs it |
| Arrival time | Sets the start of day one |
| Departure time | Sets the end of day ten |
| Bag count | Decides vehicle and carrier |
| Health note | Plans for trek days |
| Emergency contact | For anyone at home |
One sheet saves dozens of calls at the airport.
## breakdown-group | When the Vehicle or the Road Stops
A group feels delays more sharply than a couple. If the traveller has a fault, ask how soon a replacement of similar size can arrive and whether two smaller vehicles are an interim option. If the road is closed, the organiser and driver decide on a halt, then tell the group once, clearly.
Keep a modest reserve in the kitty for an unplanned night. Spread it across two people.
## comfort-rows | Comfort in the Back Rows
The back of a traveller feels bumps the most. Put the fittest members there, rotate them daily, and ask the driver to slow on broken stretches. Small cushions help. Keep motion sickness bags in every second row and encourage people to speak before they are desperate.
## dinner | Feeding Fifteen Without Delay
Call the dhaba an hour before lunch with a count. Offer two dishes and no more. Ask for bills in one slip. In the hotel, ask for dinner at a fixed time and tell latecomers that it will not be repeated. These rules sound strict and make the trip much happier.

## sample-day | A Group Day That Works: Barkot to Uttarkashi
Wake calls go out at six. Bags are outside the doors at half past six and the helper for the day counts them into the hold. Tea and a light breakfast are ordered for the whole group the night before, so nobody waits.
The traveller leaves at half past seven. A single tea halt breaks the short drive and lunch is taken in Uttarkashi. The afternoon is free: some rest, some visit the Vishwanath temple, some walk by the river. The organiser collects the next day's meal orders at dinner and reminds everyone of the early start for Gangotri.
A light day like this is valuable. It is when laundry gets done, medicines are restocked and tempers recover.
## arrival-desk | The Organiser's Airport Checklist
- Flight list printed with landing times
- Driver and vehicle number saved by two people
- Water and snacks ready for early arrivals
- A named meeting point outside arrivals
- A decision rule for anyone more than an hour late
Announce the rule before travel so that no one feels abandoned if it is used. Late arrivals follow by a separate car to the first halt, and the cost is agreed in advance.
## end-group | After the Last Drop
Close the trip the same evening. Post the final accounts, return the balance and share photographs in one folder. Note which vehicle size worked and what the group would change, because relatives will ask you to organise it again.

## rules | A One Page Group Agreement
Write down the few rules before anyone pays: the arrival window, the bag limit, the daily departure time, how costs are shared, what happens if someone cancels and who decides in bad weather. Send it to all members and ask each to reply with a yes.
It feels formal for a family pilgrimage, yet it protects the friendships. Disputes on such trips are rarely about the vehicle. They are about money and waiting, and both can be settled on paper in advance.
Keep the same page for the driver's information too: the organiser's number, the deputy's number and the hotel list. When the group divides on a trek day, everyone knows who to call.
## night-before | The Evening Before the First Arrival
Confirm the driver, the vehicle number and the meeting point, and post them once more on the group chat.

## lost | If Someone Gets Separated
Give each member the vehicle number, the driver's and organiser's phone numbers and the night's hotel name on a small card. Anyone who loses the group walks to the agreed parking point instead of searching the crowd.

? Can the traveller wait for several flights? :: Yes within an agreed window; long waits affect the first halt.
? Which size for 10 flyers? :: A 16 seater, because of luggage.
? What is the 16 seater fare? :: About ${est(km[0], km[1], RATE.tempo16)} in km charges, plus extras.
? Is a roof carrier provided? :: On request, subject to the vehicle.
? Can one member be picked up at Haridwar instead? :: Possibly, with the route and quote adjusted. Tell us at booking.
? Does the traveller go to Kedarnath? :: It waits near Sonprayag.
? Is a mini coach available for 27? :: Yes on request.
? Can we drop members at different places? :: Airport, city and station drops in Dehradun can be planned together.
? Is the driver allowance included? :: No, it is ₹500 per day extra.
? Can we smoke inside? :: No.
? Is one GST invoice possible for the group? :: Share billing details at booking.
? What if a flight is cancelled for one member? :: The group continues or waits by your choice; extra costs follow the quote terms.
? How early should an overseas group book? :: As early as flights allow, with changeable fares.
? Can we decorate the vehicle with a banner? :: A small one that does not block views or lights is usually fine; ask the driver.
? Does the driver need a room? :: Driver stay is covered as per the quote and allowance; confirm what is included.
? Can the group split between two hotels? :: It is possible if both are near the parking, but one hotel is far easier.
? Do you provide a tour manager? :: The booking is for vehicle and driver. Appoint your own organiser.
`,
})
