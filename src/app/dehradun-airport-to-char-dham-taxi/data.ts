import { dehradunPage, est, RATE } from "@/src/data/charDham/dehradunCluster"

const km: [number, number] = [1350, 1600]

export const config = dehradunPage({
  path: "/dehradun-airport-to-char-dham-taxi",
  title: "Dehradun Airport to Char Dham Taxi | Jolly Grant Cab 2027",
  description: (sedan) => `Jolly Grant airport to Char Dham taxi with driver, sedan from ${sedan}/km. Flight timing, first night halt, 10 day itinerary, route map and Yatra 2027 tips.`,
  keywords: ["dehradun airport to char dham taxi", "jolly grant airport to char dham cab", "dehradun airport taxi for char dham yatra", "char dham yatra from dehradun airport", "jolly grant to barkot taxi", "char dham yatra by flight and car", "dehradun airport pickup char dham", "char dham yatra 2027 by air", "DED airport to kedarnath taxi"],
  h1: "Dehradun Airport to Char Dham Taxi",
  crumb: "Dehradun Airport to Char Dham Taxi",
  intro: "Land at Jolly Grant, walk out to a waiting driver and start the four Dham circuit without a night wasted in transit.",
  tripName: "Airport Char Dham Yatra",
  stops: ["Dehradun Airport", "Barkot", "Uttarkashi", "Gangotri", "Guptkashi", "Badrinath", "Dehradun Airport"],
  mapHeading: "Route Map from Jolly Grant Airport to the Four Dhams",
  mapText: "The loop starts at the terminal, heads north-west to the Yamuna valley and returns from Badrinath past Rishikesh, which is close to the airport.",
  planHeading: "10 Day Char Dham Itinerary Timed to Your Flights",
  planText: "Day 1 assumes a morning landing. An afternoon or evening flight changes the first halt, as explained below.",
  answerHeading: "Quick Answer: Dehradun Airport to Char Dham by Cab",
  answer: [
    `**Jolly Grant airport (DED)** is about 25 km from Dehradun city. With a **morning arrival**, a taxi can reach Barkot the same evening, and the circuit back to the airport takes about **10 days** and **1,350 to 1,600 km**.`,
    `Estimated km charges are **${est(km[0], km[1], RATE.sedan)}** in a sedan, **${est(km[0], km[1], RATE.ertiga)}** in an Ertiga and **${est(km[0], km[1], RATE.crysta)}** in an Innova Crysta. Driver allowance, airport parking, tolls, state tax and GST are extra.`,
  ],
  rateHeading: "Jolly Grant Airport to Char Dham Cab Fare",
  faqTitle: "Dehradun Airport to Char Dham Taxi: FAQs",
  km,
  text: `
@ Day 1 | Dehradun Airport | Barkot | 160–180 km | 6–7 h | Barkot | Collect bags, meet the driver at arrivals and leave the city by the Mussoorie road or the Vikasnagar side, depending on traffic. Stop once for lunch and once for warm layers if anyone is underdressed from the plains.
@ Day 2 | Barkot | Yamunotri and back | about 90 km + trek | full day | Barkot | A pre-dawn start to Janki Chatti, the climb to the temple and the descent. Flyers who sat still the day before should warm up before walking.
@ Day 3 | Barkot | Uttarkashi | 80–100 km | 3–4 h | Uttarkashi | A slower day that lets the body settle into the altitude after arriving by air.
@ Day 4 | Uttarkashi | Gangotri and back | about 200 km | 8–9 h | Uttarkashi | The Harsil valley on the way up, darshan and Gangajal at Gangotri, and back before dark.
@ Day 5 | Uttarkashi | Guptkashi | 200–220 km | 8–10 h | Guptkashi | The long crossing to the Mandakini valley.
@ Day 6 | Sonprayag | Kedarnath | shuttle + about 16 km trek | full day | Kedarnath | Suitcases stay in the taxi. Carry a small trek bag only.
@ Day 7 | Kedarnath | Guptkashi | trek + 30 km | 7–9 h | Guptkashi | Morning darshan and the walk down to the waiting car.
@ Day 8 | Guptkashi | Badrinath | 190–200 km | 8–9 h | Badrinath | On to the last Dham, with evening darshan if time allows.
@ Day 9 | Badrinath | Rudraprayag | about 160 km | 6–7 h | Rudraprayag | Mana village in the morning, then downhill beside the Alaknanda.
@ Day 10 | Rudraprayag | Dehradun Airport | about 165–180 km | 6–7 h | Home | Aim to reach the terminal by mid-afternoon. Do not book a midday flight for this day.

## arrival | Landing at Jolly Grant: What Happens at the Airport
Jolly Grant is a small airport, which works in your favour. Arrivals are close to the exit, so the walk from the baggage belt to the car is short. The driver waits outside arrivals with the name you gave at booking, and you receive the vehicle number and phone number before you fly.
Ride hailing apps are not something to depend on for a pickup here, and a yatra vehicle needs its hill paperwork anyway. Booking the whole circuit from the terminal means one vehicle, one driver and no search for a second taxi in Dehradun.
### Send us these with your ticket
- Flight number and scheduled landing time
- Passenger names and the number of bags, with weights if known
- Return flight number and date
- Any traveller who needs wheelchair assistance from the airline
### If the flight is delayed
Fog in the plains and weather in the hills can both delay flights. The driver tracks the revised time. A long delay changes where you sleep, not whether you are collected. Ask in your quote how a delay that costs a full day is billed.

## timing | Which Flight Time to Book for the Char Dham Yatra
Your arrival hour decides the first night more than anything else.
| Flight lands | Sensible first halt | Effect on the plan |
| Before 11 AM | Barkot | The 10 day plan works as written |
| 11 AM to 2 PM | Barkot if traffic is light, otherwise Mussoorie road halt | Day 2 starts later |
| 2 PM to 5 PM | Dehradun or Rishikesh | Add one day |
| After 5 PM | Hotel near the airport or Rishikesh | Add one day |
Hill driving after dark is restricted on several stretches and is unwise on the others, so we do not promise to reach Barkot after a late landing.
### The return flight
Plan to be at the airport at least two hours before departure and count the drive from Rudraprayag as six to seven hours. An evening flight is the earliest we would suggest on day ten. A night in Rishikesh and a morning flight on day eleven is the relaxed choice, and Rishikesh is only about 20 km from the terminal.

## baggage | Flight Baggage Meets Mountain Luggage
Air travel puts a limit on what you bring, which is helpful, because hill cars have limits too. Many domestic economy fares include about 15 kg of checked baggage, but allowances vary, so read your own ticket.
| Item | Where it travels on the flight | Note |
| Power bank | Cabin only | Airlines do not accept it in checked bags |
| Trek poles | Checked bag, or buy locally | Sharp tips are stopped at security |
| Medicines | Cabin, with prescription | Never in the checked bag |
| Camphor, matches, fuel | Not allowed | Buy at the temple town |
| Gangajal on the way back | Checked bag, well sealed | Confirm your airline's liquid rules |
Soft duffel bags are better than hard cases. They fit into a boot in more ways and can be squeezed under a seat on the trek days.

## altitude | From Sea Level to 3,000 Metres in Two Days
A traveller who flies in from Mumbai, Chennai or Kolkata moves from sea level to a high shrine much faster than someone who has travelled slowly by road. The plan above is gentle on day one and day three for that reason, but it cannot replace a medical check.
- See a doctor before booking if anyone is over 55 or has heart, lung, sugar or blood pressure trouble
- Drink water on the flight and on the road, and go easy on tea and coffee
- Skip alcohol entirely
- Walk slowly on the first trek and stop if there is chest pain or breathlessness at rest
- Keep one spare day in your leave
If symptoms get worse, the remedy is to go down. Your own car makes that decision easy to act on.

## registration | Registration Before You Fly
Every pilgrim registers with Uttarakhand Tourism at registrationandtouristcare.uk.gov.in, ideally before leaving home, and carries the QR code and the same photo ID used to register. Do not leave it to the airport.
The taxi needs a trip card for the hills, which is raised against your registration details. Send the group registration ID to us a week before travel so the vehicle is not held at the first checkpoint.
State yatra helpline: 1364. Helicopter tickets for Kedarnath are sold on heliyatra.irctc.co.in.

## airport-vs | Airport Pickup, Railway Station or Road from Home
| Start point | Best for | What to weigh |
| Jolly Grant airport | Pilgrims from distant cities and abroad | Fewer flights, so book early |
| Haridwar station | Train travellers | Wide choice of trains, a night in town |
| Dehradun city | Residents and hotel guests | Easy morning start |
| Delhi by road | Families who prefer no changes | Adds about a day each way |
Flying saves one to three days for travellers from the south and west. If a direct flight is not available from your city, connect through Delhi and keep a generous gap between flights on separate tickets.
Those arriving by train should look at [Haridwar to Char Dham](/haridwar-to-char-dham-yatra-taxi) instead, since a Dehradun pickup adds little for them.

## season | Flying in for the Char Dham Yatra 2027
The temples open in late April or May and close after Diwali. Yamunotri and Gangotri traditionally open on Akshaya Tritiya, early May in 2027. The Kedarnath and Badrinath dates for 2027 had not been announced when this page was written, so avoid non-refundable fares until they are.
| Months | Flights and roads |
| May–June | Highest fares and demand; book both ways early |
| July–August | Monsoon delays in the air and on the road |
| September–October | Good flying weather and clearer hills |
For NRI families, September and October are often the easiest to plan around, with more room to move dates.

## fare | What the Airport Fare Includes and Excludes
The estimate multiplies 1,350 to 1,600 km by the per-km rate with the hill surcharge applied. Airport and city running is inside that range.
- Included: the vehicle with driver and fuel for the agreed circuit
- Extra: driver allowance for each day, airport parking, tolls, state tax, GST
- Extra: rooms, meals, pony, palki and helicopter tickets
- Ask: minimum km per day, waiting charge for a delayed flight, and refund terms if your flight is cancelled

## nri | For NRI and Overseas Pilgrims
Pilgrims coming from abroad usually land in Delhi first. From there a domestic flight to Dehradun or a road transfer brings you to the start. Allow a full night in India before the yatra to recover from the long haul.
Carry passport and visa copies, travel insurance that mentions high altitude, and an Indian contact number. Payment options and advance terms are written in your quote. Overseas relatives who book for parents should name one person in India who can be reached at any hour.
### Sharing details with family
We send the driver and vehicle details before pickup. Forward them, along with the ten night halts, to someone at home. Network is patchy above Barkot, Bhatwari and Guptkashi, so an evening without messages is normal.

## first-day | Making the First Day Easy
- Eat a proper meal at or near the airport, not a packet on the bends
- Change into walking shoes before getting in the car
- Keep a jacket, medicines and water in the cabin
- Withdraw cash in Dehradun before the climb
- Tell the driver about motion sickness before the first hairpin
A calm first day is worth more than an extra twenty kilometres. If the driver suggests halting short of Barkot because of fog or traffic, accept it.

## one-way-air | Flying Into Dehradun and Out From Elsewhere
Some pilgrims start at the airport and finish at Haridwar station, or arrive by train and fly home. Either works if it is in the booking. The vehicle returns to its base, so the price does not fall just because the trip ends elsewhere, but your own travel may become simpler.
For a finish in Delhi by road, the extra highway kilometres and a day of driver time are added. Compare that with a short flight from Jolly Grant before deciding.

## city-night | If You Need a Night Near the Airport
A late landing is not a problem if it is planned. Three bases work well, and each changes the next morning a little.
| Base | From the airport | Why pick it |
| Doiwala and airport road | 10–15 minutes | Fastest bed after a late flight |
| Rishikesh | 30–40 minutes | Ganga aarti and an easy start on the hill side |
| Dehradun city | 45–60 minutes | Better choice of hotels and shops, ready for the Mussoorie road |
If your first halt is Barkot, sleeping in Dehradun city saves time next morning. If you prefer the Chamba road, Rishikesh is the better base. Tell the driver the hotel name so that the pickup time is fixed before you sleep.
### Things to buy in the city
Rain ponchos, walking sticks, gloves and caps are easy to find in Dehradun and Rishikesh. Buy what the airline would not let you carry, and leave it with the car at the end if you do not want to fly it home.

## meeting | How the Pickup Is Confirmed
A missed connection between passenger and driver wastes the most valuable hour of the trip. We keep it simple.
- One day before travel you receive the driver's name, mobile number and vehicle number
- After landing, switch off flight mode and call or message before collecting bags
- Meet at the arrivals exit, not across the road or at the parking gate
- Check that the number plate matches and is a commercial registration
- Count bags into the boot yourself
If you cannot find the driver within ten minutes, ring our office instead of accepting a lift from someone who approaches you. No genuine booking of ours needs you to pay a stranger at the kerb.

## return-day | Planning the Last Day Around the Flight Home
The final drive is where flyers get caught. Rudraprayag to the airport looks short on a map and can still take most of a working day.
| Departure from Jolly Grant | What we advise |
| Before 2 PM | Sleep in Rishikesh the previous night |
| 2 PM to 6 PM | Leave Rudraprayag or Srinagar by 5 AM |
| After 6 PM | A normal early start usually works |
Holiday traffic between Byasi and Rishikesh can be slow. If there is one flight a day to your city, treat the night in Rishikesh as part of the yatra, not as an extra. A last bath at Triveni Ghat is a good way to spend the spare evening.
If the yatra runs late because of weather, tell the airline as early as you can. Changing a ticket the night before costs less than missing it at the counter.

## vehicle-at-airport | Choosing the Car Before You Land
You cannot inspect options at the kerb, so decide at booking. Two or three flyers with soft bags fit a sedan. Four or five with airline suitcases need an Ertiga or better, and elders will be happiest in a Crysta. Groups should compare the [Tempo Traveller from Dehradun](/dehradun-to-char-dham-tempo-traveller).
Count bags honestly, including the pieces that were cabin luggage on the plane. A family of four often arrives with eight items, and eight items do not go into a small boot.

## connecting | Connecting Flights from Far Cities
Travellers from the south, west and north east often change planes in Delhi. Booking both legs on one ticket means the airline rebooks you if the first flight is late. With separate tickets that risk is yours, so leave several hours between them or sleep in Delhi.
Morning connections give the best chance of reaching Barkot the same day. When comparing fares, count the cost of an extra night against a cheaper afternoon arrival; the cheaper ticket is not always the cheaper trip.

## carry | A Cabin Bag Built for the First Drive
Keep one small bag out of the boot with a jacket, medicines, water, a phone charger and your identity papers. You will want them on the first climb, long before the hotel.

? Does the driver come inside Dehradun airport? :: Drivers wait outside the arrivals exit. You receive their number before travel.
? How far is Jolly Grant airport from Barkot? :: Roughly 160 to 180 km, depending on the road chosen, about 6 to 7 hours.
? What is the taxi fare from Dehradun airport for Char Dham? :: About ${est(km[0], km[1], RATE.sedan)} in a sedan and ${est(km[0], km[1], RATE.crysta)} in an Innova Crysta in km charges, plus extras.
? Can we start the same day we land? :: Yes if you land in the morning. After an afternoon flight, add a day.
? What if our flight is cancelled? :: Call as soon as you know. Cancellation and rescheduling follow the written terms of your quote and our Terms and Conditions.
? Is there a flight to any of the four Dhams? :: No scheduled airline flies to them. Kedarnath has helicopter services from hill helipads.
? Can the car drop us back at the airport? :: Yes, the circuit normally ends there.
? Should we stay a night in Dehradun first? :: Only if you land late or want rest after a long journey.
? Are hotels near the airport included? :: No. The fare is for the vehicle and driver.
? Can two families on different flights share one vehicle? :: Yes if the landings are close. A long wait may affect the first halt, so tell us both timings.
? Is a child seat available at pickup? :: Not by default. Bring your own and mention it.
? Can we pay the balance after landing? :: The payment schedule is stated in your written quote.
? Which city should we connect through? :: Delhi has the widest choice, but check for direct services from your city first.
? Do you arrange flights? :: No. The booking is for the taxi and driver.
`,
})
