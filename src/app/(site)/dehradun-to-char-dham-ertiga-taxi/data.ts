import { dehradunPage, est, perKm, RATE } from "@/src/data/charDham/dehradunCluster"

const km: [number, number] = [1300, 1550]

export const config = dehradunPage({
  path: "/dehradun-to-char-dham-ertiga-taxi",
  title: "Dehradun Char Dham Ertiga Taxi | Family Airport Cab 2027",
  description: () => `Ertiga or Carens from Dehradun for Char Dham Yatra: a family of four or five with flight luggage, airport pickup, 10 day plan, route map and 2027 fare.`,
  keywords: ["dehradun to char dham ertiga taxi", "ertiga on rent in dehradun for char dham", "dehradun airport ertiga char dham", "family taxi dehradun char dham yatra", "char dham ertiga fare from dehradun", "7 seater cab dehradun to kedarnath badrinath", "carens taxi dehradun hills", "char dham family trip 2027 dehradun"],
  h1: "Ertiga Taxi for Char Dham Yatra from Dehradun",
  crumb: "Dehradun Char Dham Ertiga Taxi",
  intro: "A family of four or five flying in with suitcases: the three row car that keeps the fare sensible, from Dehradun to the four Dhams.",
  tripName: "Family Fly-in Yatra",
  stops: ["Dehradun Airport", "Barkot", "Uttarkashi", "Gangotri", "Guptkashi", "Badrinath", "Devprayag", "Dehradun Airport"],
  mapHeading: "Family Route Map from Dehradun Airport",
  mapText: "The loop returns by Devprayag, a good last halt before the airport.",
  planHeading: "10 Day Family Plan with Airport Ends",
  planText: "Written around children, grandparents and a flight at each end.",
  answerHeading: "Quick Answer: Family Char Dham from Dehradun by Ertiga",
  answer: [
    `An Ertiga or Carens suits **a family of four with full airline luggage, or five with soft bags**, on the **1,300 to 1,550 km** circuit from Dehradun.`,
    `At ${perKm(RATE.ertiga)} the km charge is about **${est(km[0], km[1], RATE.ertiga)}**, against **${est(km[0], km[1], RATE.sedan)}** for a sedan and **${est(km[0], km[1], RATE.crysta)}** for a Crysta. Extras are added in the quote.`,
  ],
  rateHeading: "Family Car Fare from Dehradun",
  faqTitle: "Dehradun Char Dham Ertiga Taxi: FAQs",
  km,
  rates: (f) => f.slice(0, 3),
  text: `
@ Day 1 | Dehradun Airport | Barkot | 160–180 km | 6–7 h | Barkot | Fold the third row for bags and feed the children before the hills.
@ Day 2 | Barkot | Yamunotri and back | about 90 km + trek | full day | Barkot | Hire a carrier for a young child at the start, not halfway.
@ Day 3 | Barkot | Uttarkashi | 80–100 km | 3–4 h | Uttarkashi | A rest morning for everyone.
@ Day 4 | Uttarkashi | Gangotri and back | about 200 km | 8–9 h | Uttarkashi | The easiest darshan for grandparents.
@ Day 5 | Uttarkashi | Guptkashi | 200–220 km | 8–10 h | Guptkashi | Games, audio stories and two real meals.
@ Day 6 | Sonprayag | Kedarnath | shuttle + trek | full day | Kedarnath | Decide who climbs and who stays.
@ Day 7 | Kedarnath | Guptkashi | trek + 30 km | 7–9 h | Guptkashi | Reunite at the agreed place.
@ Day 8 | Guptkashi | Badrinath | 190–200 km | 8–9 h | Badrinath | A fresh shrine and no climb.
@ Day 9 | Badrinath | Rudraprayag | about 160 km | 6–7 h | Rudraprayag | Mana in the morning.
@ Day 10 | Rudraprayag | Dehradun Airport | about 180 km | 6–7 h | Home | Terminal by mid afternoon or later flight.

## arrive | The Family Lands at Dehradun
Children who have been up since a dawn flight are not ready for bends. Give them food and a short rest at the airport, then start. If your flight lands after noon, spend the night in Rishikesh or Dehradun and begin fresh.
Count bags at the belt and again at the boot. Keep one cabin bag with medicines, snacks and a change of clothes for the youngest within arm's reach.

## luggage | A Family's Airline Bags in Three Rows
| Family | Rows used | Luggage |
| 2 adults, 2 children | Two | Third row folded, four bags |
| 2 adults, 2 children, 1 grandparent | Two, third folded partly | Three bags and soft packs |
| 4 adults, 1 child | Two and a half | Soft bags and carrier |
| 6 people | Three | Use a bigger vehicle |
Decide seating first and bags second. A roof carrier is arranged on request. Hard cases with wheels are the worst shape for this car.

## seating | Who Sits Where
Grandparent in front for legroom. Children in the middle with a parent. The third row is for luggage or a teenager on short legs.
- Child locks on
- No standing between seats
- Seat belts used where fitted
- Sick bags and water in the door pocket
Bring your own child seat if you use one; it is not supplied by default.

## children | Preparing Children for the Hills
Speak to the paediatrician before booking. Explain to the child what will happen: a flight, long drives, temples, cold mornings and early bedtimes.
| Age | Thought |
| Under 3 | Seek medical advice; consider skipping high shrines |
| 3–6 | Road accessible shrines suit best |
| 7–12 | Can enjoy with pony support |
| Teenagers | Pace them on the climbs |
Watch for poor appetite, unusual sleepiness, vomiting or breathlessness and act on it.

## grandparents | Grandparents in the Family Car
They often want this trip most and cope with it least easily. Get medical clearance, carry prescriptions and choose pony, palki or helicopter without discussion on the day. A grandparent who waits at Guptkashi with one adult still travels the whole circuit.
Reserve ground floor rooms where possible and ask hotels about hot water.

## cost | The Family Budget
Over 1,300 to 1,550 km the Ertiga comes to ${est(km[0], km[1], RATE.ertiga)} in km charges. Five sharing it makes a private car affordable.
| Also budget for | Note |
| Flights for the whole family | Usually the largest head |
| Two rooms or a family room | Nine nights |
| Meals | Plain food, shared plates for children |
| Trek assistance | Per person |
| Allowance, tolls, taxes | In the quote |
| Two buffer nights | For weather |

## vs-crysta | Ertiga or Crysta for Your Family
Choose the Ertiga if most travellers are young, bags are soft and budget matters. Choose the [Crysta](/dehradun-to-char-dham-innova-crysta-taxi) if two elders travel, suitcases are large or someone has back trouble. The Crysta costs more per kilometre and returns it in space and ride.
For a family of seven or more, look at the [Tempo Traveller](/dehradun-to-char-dham-tempo-traveller).

## daily | A Family Routine on the Road
Wake, warm drink, toilet, board in the same order each morning. Announce the first halt before starting. After arrival, wash, snack, charge devices and lay out the next day's clothes.
Children like jobs: counting tunnels and bridges, keeping the river names, carrying the torch. A busy child is a calmer passenger.

## food | Feeding the Family Safely
Order freshly cooked food, drink sealed or treated water and avoid heavy fried lunches before bends. Carry fruit, roasted snacks and biscuits. Keep any special diet food from home, since shops higher up stock little.

## trek-day | Splitting the Family on Trek Days
Write the two groups on paper, with a phone number, meeting point and latest time. The car stays with the booking and waits where police direct. Money and room keys should not all be with one person.
If one child tires on the path, an adult turns back with them without debate.

## flight-home | Timing the Flight Home with Family
Families move slowly in the morning. From Rudraprayag allow seven hours plus two at the airport. A flight before 4 PM means a night at Rishikesh the previous evening. Book that hotel in advance if your dates fall on a weekend.

## rooms | Choosing Family Rooms
Ask for a room that truly fits the number of beds, parking within reach and a toilet the elders can use. In peak weeks a family arriving without booking may be split across properties.
Keep booking confirmations on two phones and one printout.

## safety | Road and River Safety
Rivers on this circuit are fast and freezing. Hold children at every ghat. At roadside halts, step out on the hill side and keep away from edges for photographs. Night driving on hill sections is restricted and we do not plan it.

## health-kit | The Family Medicine Bag
Pack what your doctor advises for fever, stomach upset, nausea and pain, plus bandages, blister plasters, ORS, sunscreen and any inhaler. Label children's doses clearly. Government medical posts are available on the route in season; call 108 in an emergency.

## season | Family Travel Dates in 2027
School holidays push families into May and June, when everything fills early. Kedarnath and Badrinath dates are still to be announced. If your child's school allows, late September is calmer.

## documents | Family Paperwork
Register each member at registrationandtouristcare.uk.gov.in as the portal requires. Carry adults' photo IDs, children's ID proof, flight tickets and the taxi quote. Share the group ID with us for the vehicle's trip card.

## souvenirs | Room for What You Bring Back
Gangajal, prasad, shawls and toys accumulate. Leave one foldable bag empty at the start. Before the flight, repack liquids securely in checked baggage and keep the dry prasad where it will not be crushed.

## happy | What Families Remember
The snow peak seen from a bend, the hot spring at Yamunotri, the evening aarti and the grandparent's face at darshan. Leave a little unplanned time for these; a timetable filled to the minute squeezes them out.

## why-three-rows | What the Third Row Is Really For
Families often count seven seats and plan seven people. In the hills the third row earns its keep in other ways: it folds down for suitcases, it gives a restless teenager a corner and it holds the trek packs and jackets within reach.
If all three rows must carry adults, the luggage has nowhere to go and the longest days become hard. Count people and bags together before choosing.
## school | Fitting the Trip Around School Holidays
| Holiday | Fit |
| Early May | Temples just opening, big rush |
| June | Most popular, book very early |
| Dussehra break | Good weather if dates fall before closing |
| Winter break | Temples closed |
A ten day circuit often needs a few days of leave on either side of a short break. Some families do two Dhams with the children and keep the other two for later.
## games | Keeping Children Busy Without Screens
Screens and hill bends together invite nausea. Try spotting games, stories about each river and temple, a small notebook for drawing what they see and songs everyone knows. Let each child choose one halt for the day.
At confluences such as Devprayag, show how two rivers of different colour meet. It is remembered longer than any video.
## money | Sharing Costs Between Two Families
An Ertiga is sometimes shared by a couple and relatives. Agree the split by seats, keep one kitty for car extras and let each family pay its own rooms and pony rides. Put the arrangement in a message before paying the advance.
## end-day | The Last Evening
On the night at Rudraprayag, gather the slips, repack for the flight and charge everything. Check in online if your airline allows. Set two alarms. Children sleep better if tomorrow's plan is told to them as a story: river, mountain road, lunch, aeroplane, home.

## shrines-family | The Four Shrines with a Family
At **Yamunotri** the path is narrow and busy, so hold young children by the hand on the valley side and consider a carrier before starting. At **Gangotri** the whole family can stand together at the temple; it is the day grandparents enjoy most.
**Kedarnath** needs an honest family talk. Young children and frail elders may stay at Guptkashi with one parent while others go up. There is no shame in that, and the stay can include the Vishwanath temple and a slow valley walk.
**Badrinath** is the easy finale. Keep the little ones warm, skip the hot bath for them and let everyone buy a small keepsake.
## questions-family | Questions to Ask Before You Book
- Is the car an Ertiga, a Carens or a similar model
- How many suitcases fit with our seating plan
- Is a roof carrier available and at what charge
- What is billed per day when the car stands for the trek
- What is the refund if a child's illness forces a cancellation
Get the answers in writing, along with our [Terms & Conditions](/terms-conditions).
## rest | Building Rest into a Family Plan
A ten day circuit is demanding for children. If leave allows, add a day at Harsil or Uttarkashi after Gangotri and another at Guptkashi before the Kedarnath climb. Extra days cost allowance and rooms, and give back energy and good temper.
A tired child at the trek head can stop the whole family's plan, so protect sleep first.
## rain-family | Wet Weather with Children
Pack a poncho and a change of clothes for each child in the cabin bag. After rain the path at Yamunotri becomes slippery; wait under shelter instead of pushing on. If police close a road, explain it as part of the adventure and have food ready.
## carrier | The Roof Carrier and What Goes on It
A carrier, when arranged, should take soft bags wrapped in a waterproof sheet. Keep documents, medicines, electronics and offerings inside the car. Check the straps at the lunch halt. A loaded roof raises fuel use and the driver will take bends more gently.
## phones | One Phone Plan for the Family
Save the driver's number in every phone. Give older children a card with a parent's number. Charge at night in turns. When signal is weak, send short text messages, which often go through when calls fail.
## last-night | Making the Final Night Count
Look through the photographs together, let each person name a favourite moment and pack early. A calm family evening is a good close to the yatra and makes the morning of the flight easier.

## sample-day | A Family Day: Uttarkashi to Gangotri and Back
The alarm goes at five. Children dress in layers while a parent fills the flask and packs one small bag with towels and spare socks. The suitcases stay in the room, so the car is light and the third row is free for a child who wants to stretch.
Breakfast is taken after an hour on the road. At Harsil, stop for ten minutes by the river. At Gangotri, visit the ghat first with adults holding each child, then the temple, then eat something warm.
The drive back is quiet, with most passengers asleep. Dinner is early and the bags for tomorrow's long crossing are packed before anyone lies down.
## what-to-pack | Family Packing List by Person
| Person | Pack |
| Each adult | Jacket, cap, walking shoes, poncho, ID |
| Each child | Two warm layers, spare shoes, favourite small toy |
| Grandparent | Medicines, shawl, folding stick, records |
| Whole family | Torch, flask, snacks, ORS, waste bags |
Use one colour of pouch for each person. It ends the daily search through every suitcase.
## decide | A Family Meeting Before the Trip
Sit together for half an hour a week before. Say who carries documents, who carries money, who looks after which child and who decides if the weather turns. Explain that some days are long and that halts will be taken when the driver says it is safe.
Ask each member what they most hope for. It may be the aarti, the snow or simply time together. Keep that in mind when the plan has to change.
## back-home | After You Land
Rest a day before school and office. Keep an eye on coughs or fever after the cold, and see a doctor if they linger. Share the prasad with neighbours and note what to carry next time.

## second-child | Travelling with a Teenager and a Toddler
The two need different things. A teenager wants some say: let them track the route, photograph the confluences and walk ahead with a parent on the trek. A toddler needs warmth, naps and patience, and often should not go to the highest points at all without a doctor's agreement.
Split the parents between them on demanding days. One stays at the hotel with the little one, the other climbs with the older child, and the car remains part of the same booking.
## grand-care | Looking After Grandparents and Grandchildren Together
They move at a similar slow pace, which helps. Seat them where they can talk, share halts and let the grandparent tell the stories behind each shrine. Carry a separate medicine pouch for each, clearly labelled, so that doses are never mixed up in a dim hotel room.
## ask-driver | What to Tell the Driver on Day One
Say that there are children on board, that halts are needed every two hours and that you prefer a gentle pace on bends. A driver who knows this plans the day better.

## small-rules | Three Rules Children Can Remember
Stay where an adult can see you, never go near the river alone and say at once if you feel sick or very cold. Repeat them on the first morning in the car and again before each temple visit. Simple rules, said kindly, work better than long warnings.

? Can an Ertiga take a family of five with suitcases? :: With soft bags or a carrier, yes. Large hard cases are difficult.
? What is the Ertiga fare from Dehradun? :: About ${est(km[0], km[1], RATE.ertiga)} in km charges, plus extras.
? Can the car pick us up at Jolly Grant? :: Yes.
? Is the third row comfortable for adults? :: Not for long days.
? Can we ask for a Carens? :: Ask at booking; the category is quoted and the actual vehicle confirmed before pickup.
? Is a child seat included? :: No, bring your own.
? Will the car wait while some of us trek? :: Yes.
? Can we add a night in Rishikesh? :: Yes, plan it in the booking.
? Do children pay extra in the taxi? :: The fare is per vehicle.
? Can grandparents skip Yamunotri? :: Yes, they can wait at the hotel or Kharsali.
? What if a child falls ill? :: Seek care and tell the driver; the plan can turn back, with charges as per the terms.
? Is September good for families? :: For weather and crowds yes, subject to school.
? Can we ask the driver to play bhajans? :: Yes, politely, at a volume that lets him hear the road.
? Is there space for a baby stroller? :: A compact folding one may fit, but it is of little use on temple paths.
? Can we take our own food in the car? :: Yes, keep it covered and clear the waste at halts.
? Is the Ertiga heater good enough in May? :: Carry layers; do not rely on the heater alone.
? Can we change the plan midway? :: Small changes are possible; extra km or days are billed as per the written quote.
`,
})
