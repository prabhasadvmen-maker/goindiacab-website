import { dehradunPage } from "@/src/data/charDham/dehradunCluster"

const km: [number, number] = [1300, 1550]

export const config = dehradunPage({
  path: "/dehradun-to-char-dham-urbania",
  title: "Dehradun Char Dham Urbania | Premium Airport Group 2027",
  description: () => `Force Urbania from Dehradun for Char Dham Yatra: premium airport pickup for groups flying in, luggage and seating checks, 10 day plan, route map and quote.`,
  keywords: ["dehradun to char dham urbania", "urbania on rent in dehradun", "force urbania dehradun airport", "urbania for char dham from dehradun", "luxury van dehradun char dham yatra", "premium group yatra from dehradun airport", "urbania hire jolly grant", "char dham 2027 luxury vehicle dehradun"],
  h1: "Force Urbania for Char Dham Yatra from Dehradun",
  crumb: "Dehradun Char Dham Urbania",
  intro: "For guests and families flying in who expect a comfortable cabin from the first kilometre: Urbania with driver from Dehradun.",
  tripName: "Premium Fly-in Yatra",
  stops: ["Dehradun Airport", "Vikasnagar", "Barkot", "Uttarkashi", "Gangotri", "Rudraprayag", "Guptkashi", "Badrinath", "Dehradun Airport"],
  mapHeading: "Premium Group Route Map from Dehradun",
  mapText: "Wider roads are chosen where there is an option, for a long vehicle and a relaxed cabin.",
  planHeading: "10 Day Premium Plan from the Airport",
  planText: "Unhurried starts where the road allows, with luggage handled once per town.",
  answerHeading: "Quick Answer: Urbania from Dehradun for Char Dham",
  answer: [
    `A Force Urbania suits **7 to 13 pilgrims flying in with luggage** who want more comfort than a standard traveller. The circuit is **1,300 to 1,550 km** over 10 days.`,
    `The fare is **quoted on request** because layouts and model years differ. Ask for a written figure that lists the vehicle charge, minimum billing, driver allowance, tolls, parking, state tax and GST.`,
  ],
  rateHeading: "Premium and Group Vehicle Options from Dehradun",
  faqTitle: "Dehradun Char Dham Urbania: FAQs",
  km,
  hideCards: true,
  rates: (f) => f.filter((v) => /Urbania|Crysta|16 seater|27 seater/.test(v.name)),
  text: `
@ Day 1 | Dehradun Airport | Barkot | 160–185 km | 7–8 h | Barkot | A welcome halt for tea once clear of the city.
@ Day 2 | Barkot | Yamunotri and back | about 90 km + trek | full day | Barkot | Local transfer may be needed near the trek head.
@ Day 3 | Barkot | Uttarkashi | 80–100 km | 4 h | Uttarkashi | A slow morning.
@ Day 4 | Uttarkashi | Gangotri and back | about 200 km | 9 h | Uttarkashi | The Harsil valley through large windows.
@ Day 5 | Uttarkashi | Guptkashi | 200–220 km | 9–11 h | Guptkashi | Longest day; plan a sit down lunch.
@ Day 6 | Sonprayag | Kedarnath | shuttle + trek or flight | full day | Kedarnath | Many guests fly this sector with their own tickets.
@ Day 7 | Kedarnath | Guptkashi | return + road | varies | Guptkashi | Regroup before moving.
@ Day 8 | Guptkashi | Badrinath | about 200 km | 9–10 h | Badrinath | By the lower highway.
@ Day 9 | Badrinath | Rudraprayag | about 160 km | 7 h | Rudraprayag | Unhurried darshan first.
@ Day 10 | Rudraprayag | Dehradun Airport | about 180 km | 7 h | Home | Evening flights advised.

## why-air | A Premium Cabin for Guests Who Fly In
Guests arriving after a long journey notice the vehicle first. The Urbania is Force Motors' newer van, built with a more refined cabin than the older traveller. Rental vehicles are fitted out by their owners, so features vary between one van and the next.
Treat a brochure as a starting point. Ask for photographs of the vehicle that will actually meet you at Jolly Grant.

## confirm | Features to Confirm Before You Pay
| Feature | Why confirm |
| Seat count | Lengths differ |
| Individual reclining seats | Not universal |
| Luggage hold depth | Decides whether suitcases fit |
| Roof carrier | For overflow |
| Charging points | For a long day |
| Air conditioning vents | Comfort in the valleys |
| Model year and commercial registration | Reliability and permits |
Put the answers in the written confirmation.

## hold | Airline Suitcases and the Urbania Hold
A premium cabin is of little use with bags in the aisle. List the number and size of suitcases when you ask for a quote. Where the hold is shallow, leave spare seats, fit a carrier or send a small car for luggage.
| Guests | Sensible plan |
| 6–8 | Ample room |
| 9–11 | Count bags carefully |
| 12–14 | Carrier or luggage car |
| 15 or more | Two vehicles |

## arrivals | Receiving Guests at the Airport
Give one window for arrivals. A coordinator at the gate, a name board and water in the van make a calm start. If flights are spread across the day, put early guests in Rishikesh for lunch or a night instead of keeping them in the van.
For elderly guests request airline wheelchair help. The van parks where airport rules allow, which may be a short walk.

## dimensions | Where a Long Van Has Limits
Hill roads and trek head parking were not built for length. Expect the driver to wait at narrow points, to stop short at Janki Chatti or Sonprayag and to prefer highways. Some hotels up steep lanes cannot be reached.
Send the hotel list in advance so the driver can say which gates are accessible.

## guests | Hosting Seniors in the Premium Van
Seat elders ahead of the rear axle. Check the entry step and carry a stool if required. Keep blankets, water and medicines at each seat. Halt every two hours even if the cabin is comfortable, because stiffness does not care how good the seat is.
Comfort in the van changes nothing about altitude. Medical clearance and unhurried days still matter.

## quote | Building the Urbania Quote
No per km figure is printed because an honest one depends on the vehicle accepted. A complete quote answers these.
| Item | Question |
| Basis | Per km, per day or package |
| Minimum | Km billed per day |
| Crew | Driver only or with helper |
| Taxes | State tax, permits and GST |
| Actuals | Tolls and parking |
| Delay | Rate for an extra day |
| Cancellation | Including closures |
Compare two quotes only after they cover the same days and kilometres.

## vs-others | Urbania Against Two Crystas and a Traveller
| Point | Urbania | Two Crystas | Tempo Traveller |
| Togetherness | One cabin | Split | One cabin |
| Narrow roads | Slower | Quicker | Slower |
| Luggage | Depends on hold | Two boots | Varies |
| Cost | Highest of the vans | High | Lowest of these |
See the [Crysta](/dehradun-to-char-dham-innova-crysta-taxi) and [Tempo Traveller](/dehradun-to-char-dham-tempo-traveller) pages for those options.

## stay | Matching Hotels to the Vehicle
Premium travellers expect hot water, clean linen and lifts. Such rooms exist in limited numbers in the shrine towns, and some nights will be simpler than guests are used to. Say so beforehand. Book early, confirm parking and ask about backup power.

## helicopter | Flying Some Guests to Kedarnath
Shuttle seats are sold on heliyatra.irctc.co.in and charters by private operators. A group rarely gets identical slots. Plan who waits, where the van parks and how rooms are kept. The [helicopter connection page](/dehradun-to-char-dham-helicopter-connection) explains the road side.

## meals | Meals and Small Comforts
Order dinner ahead for a large party. Carry a shared hamper with dry fruit, biscuits, thermos flasks and tissues. Keep waste bags in each row and empty them at every night halt.

## nri | Overseas Hosts Arranging for Guests
One point of contact on your side and one written confirmation on ours prevents confusion. Include the seat count, dates, halts, inclusions, payment stages and refund terms. Ask guests to carry ID accepted for registration and travel insurance that covers altitude.

## documents | Registration and Trip Card
Each pilgrim registers at registrationandtouristcare.uk.gov.in. The van needs its trip card for the hills, raised against those details, so send the group ID a week ahead. The company is at WZ-69, First Floor, Todapur, New Delhi 110012, with general terms in our [Terms & Conditions](/terms-conditions).

## season | 2027 Availability
Urbanias are fewer than travellers in this region. Enquire as early as your flights allow. Kedarnath and Badrinath dates for 2027 are not yet announced; Yamunotri and Gangotri traditionally open on Akshaya Tritiya. September and early October are the most comfortable months for a premium group.

## delays | Handling Delays Gracefully
A road block in the hills is nobody's fault. Keep a spare day, carry water and warm layers in the cabin and agree who decides about extra nights. Refund and extension terms should be read before the advance is paid.

## breakdown | If the Van Cannot Continue
Ask how a substitute is arranged, how long it may take from Dehradun and what type it will be. Workshops in upper valleys are basic. Check tyres and warning lights before leaving the airport.

## day-luxury | What Premium Means on a Yatra Day
It means a seat you can rest in, a driver who brakes gently, water and blankets within reach and no scramble over bags. It does not mean hotel service on a mountain road, short queues or guaranteed weather.
On long days plan three proper pauses. Open the windows at viewpoints, keep voices low for those resting and tidy the cabin at night.

## children | Children on a Premium Group Trip
Keep children near their parents and away from the door. Bring child seats if used. Agree that nobody moves about while the van is on a bend. Speak with a paediatrician before taking young children to the high shrines.

## coordinator | The Coordinator's Role
One person holds the confirmation, registration list, room chart, medical notes and kitty. That person talks to the driver and relays plans to the group each evening. A deputy takes over on trek days.

## farewell | The Final Day and Departures
Collect departure times two days earlier. Arrange the airport drop first for the earliest flight and city drops after. Check overhead shelves and seat pockets, note the closing odometer reading with the driver and settle dues against slips.

## who-books | Who Books an Urbania from Dehradun
Three kinds of groups usually ask: a large family with elders who have flown in together, a party of overseas relatives meeting in India, and an organisation hosting senior guests. Each wants the vehicle to feel calm and the logistics to be invisible.
If your main aim is the lowest fare per head, a standard [Tempo Traveller](/dehradun-to-char-dham-tempo-traveller) serves the same road for less.
## seats-plan | A Cabin Plan for the Week
Draw the seat layout from the owner's photograph and name the seats before departure. Elders go ahead of the rear axle, the coordinator near the door, and anyone who likes to sleep by a window. Review after day one, when everyone knows how the van feels on bends.
Leave one row or two seats empty if the fare budget allows. It gives space for jackets and for a tired person to stretch.
## service | What to Ask of the Driver
A clean cabin each morning, gentle braking, a call before every gate timing and honesty about delays. Ask him not to drive after dark on hill sections and support him when he says no to a late detour.
Guests should return the courtesy: be on time, keep the aisle clear and let him eat in peace.
## rooms-pairing | Pairing Rooms with the Van
Make a room chart before arrival with names, beds and floor needs. Send it to each hotel a week ahead. At check in, the coordinator collects keys while others wait in the warm van, then bags move once.
Where a lane is too steep for the van, arrange porters or a smaller local car for that night. Knowing this in advance avoids an argument in the dark.
## feedback | Before the Advance Is Paid
Read the quote aloud to whoever is paying: vehicle named or category, seats, days, km basis, what is extra, when money is due and what returns if the trip is cancelled. Questions settled then take five minutes. The same questions on day six take much longer.
Ask for the answer to any verbal promise to be added to the written confirmation.

## shrines-premium | The Four Shrines for a Premium Group
At **Yamunotri** the large vehicle may park short of Janki Chatti and a local transfer covers the rest; budget for it and allow time. Ponies and palkis should be settled early for those who need them. At **Gangotri** guests can walk from parking at leisure and the group usually gathers easily.
**Kedarnath** is where expectations need managing. Some guests will fly, some will ride and some will wait in comfort below. Book the best rooms available at Guptkashi for the waiting party and plan a temple visit for them. **Badrinath** is the relaxed finale, with time for Mana and a shared dinner.
## questions-hosts | What Hosts Should Ask Their Guests
- Any walking difficulty or recent surgery
- Diet restrictions and allergies
- Comfort with cold and long drives
- Flight times and baggage
- A contact at home
Collect answers a month ahead. It changes seating, rooms and sometimes the choice of vehicle.
## weather-van | Weather and the Cabin
Valley afternoons are warm and high mornings bitterly cold. Agree one cabin temperature and ask guests to adjust with layers. In rain, leave ponchos in a tub by the door so the seats stay dry. Fog may slow the first morning out of the airport, so do not promise arrival times to hotels.
## security | Looking After Valuables
Keep passports, cash and jewellery on the person. Do not leave laptops visible when the van is parked. Ask the driver where the vehicle will stand overnight. A small lockable pouch for each family is enough.
## rest-days | Where to Add a Comfortable Extra Day
Harsil is a fine place for an unplanned feeling of leisure, with deodar forest and the river. Uttarkashi offers better services for a rest. A night in Rishikesh at the end lets guests enjoy the Ganga aarti before flying. Each added day is priced in the quote, so decide before confirming.
## invoice | Billing for Companies and Trusts
Organisations booking for guests should send billing name, address and GST details at the time of booking. Ask what documents come with the invoice, when the advance is due and who signs off the closing kilometres.
## alternatives | If an Urbania Is Not Available
Vehicles of this class are limited in peak weeks. Have a second choice ready: a 16 or 20 seater traveller for space, or two Innova Crystas for comfort. Decide your priority early so that a substitute does not surprise you.

## sample-day | A Premium Day: Rudraprayag to the Airport
The last day is planned backwards from the first flight. Bags are collected from rooms the previous night where the hotel allows, and labelled by departure order. Breakfast is served early and a packed snack is kept for each guest.
The van leaves at six. One halt is taken near Srinagar and another near Devprayag for a last view of the confluence. The coordinator confirms flight status on the way and calls ahead if a guest needs wheelchair help.
At the terminal, the first departing guests step out with their bags while the rest remain seated. Later flyers and city guests follow.
## preflight | Vehicle Checks at the Airport
Before loading, look at the tyres, the entry step, the air conditioning and the seats that elders will use. Match the number plate and ask for the driver's licence and vehicle papers to be available. Note the odometer with a photograph.
If the van differs from the photographs you accepted, raise it at once by phone. A substitute is far easier to arrange from the city than from a mountain town.
## manners | Temple Town Courtesy for Guests
Dress modestly, remove footwear where asked and follow the queue even when travelling in comfort. Priests and volunteers treat every pilgrim alike. Photographs inside sanctums are not permitted.
Share the road kindly too. A large van that gives way at a narrow point earns the whole group a smoother day.
## memory | A Keepsake for the Group
Appoint one guest to collect photographs and a short line from each traveller about the day they liked best.
## one-call | One Call Before You Decide
Speak to us with your guest count, bag count and dates. It is the fastest way to know whether an Urbania fits or another vehicle would serve you better.

## health-group | Health Planning for Senior Guests
Ask each guest for a short medical note and keep them together with the coordinator. All four shrines are above 3,000 metres and guests from the plains or from abroad have had no time to adjust. A doctor should clear anyone with heart, lung or blood pressure concerns.
Carry basic first aid in the van and know that 108 is the ambulance number. Seasonal medical posts exist along the route. If a guest feels breathless at rest or confused, the right action is to go lower without delay.
## departure-pack | A Welcome and Farewell Pack
A small pack per guest with water, a printed itinerary, the coordinator's number and waste bags takes little effort and prevents many questions. Add the return flight time on each card, so that the final day holds no surprises for anyone.
## spare | Keeping One Spare Day
Premium groups often have the tightest calendars, and they benefit most from a spare day. Price it in the quote and release it only if the weather stays kind.

## timing-guests | Keeping Guests on Time Without Fuss
Tell everyone the departure time the previous evening and send one reminder in the morning. Ask for bags ten minutes before the van leaves. A calm, repeated routine works better with senior guests than hurrying them at the door.

? What does an Urbania cost from Dehradun? :: It is quoted on request according to layout, model, dates and inclusions.
? How many seats does it have? :: Versions differ, commonly about 10 to 17 passenger seats.
? Can it receive guests at Jolly Grant? :: Yes, with all flight numbers.
? Will suitcases fit? :: Depends on the hold and seats used; send the bag list.
? Are reclining captain seats certain? :: Only if written in the confirmation.
? Can it go to every trek head? :: Larger vehicles may stop at a farther parking.
? Is Wi-Fi available? :: Do not assume it.
? Can we inspect photographs first? :: Yes, ask for them before the advance.
? Is it suitable in monsoon? :: A long van and a group are best kept out of peak monsoon.
? Can two Urbanias be arranged? :: Subject to availability; enquire early.
? Do you book hotels too? :: This booking is for the vehicle with driver.
? When is the balance due? :: As set out in the written quote.
? Can the Urbania wait two nights at the Kedarnath roadhead? :: Yes within the booking; parking location is decided by local rules.
? Is there a luggage carrier on top? :: Only if the specific vehicle has one; confirm in writing.
? Can the van wait for a delayed guest flight? :: Within the agreed window; longer delays may need a separate car for that guest.
? Is a helper travelling with the driver? :: Only if stated in the quote.
? Can guests leave luggage in the van overnight? :: Ask the driver where it will be parked, and take valuables to the room.
`,
})
