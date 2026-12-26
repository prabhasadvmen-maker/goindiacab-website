import { dehradunPage, est, perKm, RATE } from "@/src/data/charDham/dehradunCluster"

const km: [number, number] = [1300, 1550]

export const config = dehradunPage({
  path: "/dehradun-to-char-dham-sedan-taxi",
  title: "Dehradun Char Dham Sedan Taxi | Airport Cab Fare 2027",
  description: (sedan) => `Sedan taxi from Dehradun for Char Dham from ${sedan}/km: airport pickup for two or three flyers, boot space with flight bags, 10 day plan and route map.`,
  keywords: ["dehradun to char dham sedan taxi", "dehradun airport sedan cab char dham", "dzire taxi dehradun for char dham", "char dham taxi fare from dehradun sedan", "cheapest char dham cab from dehradun", "dehradun outstation sedan hills", "char dham 2027 budget from dehradun", "jolly grant to char dham dzire"],
  h1: "Sedan Taxi for Char Dham Yatra from Dehradun",
  crumb: "Dehradun Char Dham Sedan Taxi",
  intro: "Two or three people, small flight bags and the lowest private fare from Dehradun to all four Dhams.",
  tripName: "Sedan Yatra from Dehradun",
  stops: ["Dehradun", "Mussoorie", "Barkot", "Uttarkashi", "Gangotri", "Guptkashi", "Badrinath", "Rishikesh", "Dehradun"],
  mapHeading: "Sedan Route Map from Dehradun",
  mapText: "The circuit begins with the short Mussoorie road, which a small car handles nimbly.",
  planHeading: "10 Day Sedan Plan from Dehradun",
  planText: "With the things a small car's passengers should watch each day.",
  answerHeading: "Quick Answer: Char Dham from Dehradun by Sedan",
  answer: [
    `A sedan suits **two adults comfortably and three if they pack light**. From Dehradun the circuit is about **1,300 to 1,550 km** over 10 days.`,
    `At ${perKm(RATE.sedan)} the km charge is about **${est(km[0], km[1], RATE.sedan)}**, the lowest private option. Driver allowance, tolls, parking, state tax and GST are extra.`,
  ],
  rateHeading: "Sedan, Ertiga and Crysta Fare from Dehradun",
  faqTitle: "Dehradun Char Dham Sedan Taxi: FAQs",
  km,
  rates: (f) => f.slice(0, 3),
  text: `
@ Day 1 | Dehradun | Barkot | 130–160 km | 5–6 h | Barkot | A short first day; fit bags into the boot before anything else is bought.
@ Day 2 | Barkot | Yamunotri and back | about 90 km + trek | full day | Barkot | A small car finds a parking gap more easily.
@ Day 3 | Barkot | Uttarkashi | 80–100 km | 3–4 h | Uttarkashi | Wash a few clothes and travel lighter.
@ Day 4 | Uttarkashi | Gangotri and back | about 200 km | 8–9 h | Uttarkashi | An empty boot helps on the climb.
@ Day 5 | Uttarkashi | Guptkashi | 200–220 km | 8–10 h | Guptkashi | Stop every two hours to straighten up.
@ Day 6 | Sonprayag | Kedarnath | shuttle + trek | full day | Kedarnath | Lock bags in the boot and carry one trek pack.
@ Day 7 | Kedarnath | Guptkashi | trek + 30 km | 7–9 h | Guptkashi | Stretch before folding back into the seat.
@ Day 8 | Guptkashi | Badrinath | 190–200 km | 8–9 h | Badrinath | The better surfaced road is preferred after rain.
@ Day 9 | Badrinath | Rudraprayag | about 160 km | 6–7 h | Rudraprayag | Leave room for prasad.
@ Day 10 | Rudraprayag | Dehradun | about 180 km | 6–7 h | Home or flight | Arrive with hours to spare.

## boot | Will Your Flight Bags Fit a Sedan?
This is the first question to settle. Sedan boots are modest, and a taxi may carry a CNG cylinder that takes much of the space.
| Travellers | What usually fits |
| 2 | Two medium suitcases |
| 3 | Three soft cabin sized bags, or two medium and backpacks |
| 4 | Not advised |
Send your bag sizes when booking and ask plainly whether the car has a cylinder in the boot. CNG refuelling is not available along the hill route.
### Pack at home for the car you booked
Soft bags fold into gaps that hard cases cannot. Wear the heavy jacket and shoes on the flight to save space and weight.

## who | Flyers Who Suit a Sedan
- A couple taking a short leave
- Two friends meeting at Dehradun
- An adult child travelling with one parent
- A solo pilgrim who values privacy
It does not suit a family of four with airline luggage, anyone who finds low seats hard to get out of, or a passenger needing to lie back for long periods.

## airport | From the Arrivals Gate to the Hills
Your driver waits outside arrivals. With two bags the loading is done in a minute, and a morning landing can see you at Barkot by evening. After a late landing, sleep near the airport and start at dawn; see the [airport pickup page](/dehradun-airport-to-char-dham-taxi).
For the return, a flight after 5 PM or a night at Rishikesh keeps the last morning calm.

## cost-two | Cost for Two Against Cost for Three
The km charge is per car. Two travellers pay half each; three pay a third. The third seat saves money and costs comfort.
| Head | Two travellers | Three travellers |
| Legroom | Good | Limited in the back |
| Cost share | Higher each | Lower each |
| Luggage | Easy | Tight |
If the third is a child, the squeeze is far milder.

## compare-bus | Sedan from Dehradun or a Group Tour
A per seat tour is cheaper for one person and sometimes for two. It runs on fixed days, which may not match your flight, and it moves at the pace of thirty people. A sedan starts when you land and waits when you walk slowly.
Solo travellers on a tight budget should compare honestly; couples with limited leave often find the private car worth the difference.

## road | Small Car, Mountain Road
Sedans do this circuit every season. Their limits are clearance and power under load. Expect slow progress over broken patches and streams across the road, and occasionally a request to step out while the driver crosses.
In July and August choose an SUV instead. A small car on a slushy slope is a poor bargain.
### Tyres and checks
Look at tyre tread and the spare before leaving Dehradun. It takes a minute and matters on day five.

## comfort | Ten Days in Compact Seats
Carry one small neck pillow and a folded towel for the lower back. Change sides of the car each day. Keep nothing under your feet. When the driver stops, get out even if you do not feel like it.
Motion sickness is common on the Mussoorie bends. Ask your doctor about medicine before travel, sit in front and eat lightly.

## budget | Keeping the Whole Trip Affordable
| Where money goes | How to manage it |
| Car | Sedan, shared by two or three |
| Flights | Book early with a change option |
| Rooms | Simple guest houses with parking |
| Food | Busy dhabas, plain meals |
| Trek help | Walk if truly fit |
| Buffer | Two extra nights of funds |
Never save by skipping warm clothes, medical advice or the spare day.

## extras | Charges Beyond the Km Fare
Driver allowance is per day. Parking at Sonprayag and other trek heads, tolls, Uttarakhand entry or state charges for outside vehicles and GST appear in the quote. Ask also about a daily minimum distance, since two days of the circuit are short and two are trek days.

## booking | Booking in Five Messages
- Your date, flight number and pickup point
- Two or three names with ages
- Bag count and sizes
- The return flight time
- Your yatra registration group ID
You receive a written quote and, before pickup, the driver's name and vehicle number. Register each pilgrim at registrationandtouristcare.uk.gov.in.

## season | Picking Dates for 2027
The hill temples open from late April or May. Yamunotri and Gangotri follow Akshaya Tritiya, and the other two dates are awaited. September offers thinner crowds, easier rooms and usually gentler flight prices than the peak summer weeks.

## solo | Going Alone from Dehradun
A solo pilgrim in a car has full control of prayer time and halts. Share your location plan with someone at home, carry an emergency card in your pocket and sit where you are comfortable.
On the trek, you are on your own among many people. Walk with a small group you meet, tell the driver your expected return and do not leave the main path.

## honeymoon | Young Couples on the Yatra
Some couples visit after marriage to seek blessings. Plan a gentle pace rather than a fast circuit, book private rooms early and remember that the shrine towns are places of worship with modest dress expected.

## parent-child | A Parent and One Adult Child
This pairing fits a sedan well. The parent takes the front seat, the child manages documents and halts from behind. Decide in advance whether the parent will ride at Yamunotri and Kedarnath, and carry their medical papers within reach.
If the parent is very tall or has knee trouble, look at an SUV before deciding on price alone.

## cash | Cash and Connectivity
Draw cash in Dehradun before leaving. Keep small notes for parking, footwear counters and tea. UPI and cards work in towns and fail in gorges. Download maps and registration documents so they open without a network.

## rain | When the Weather Turns
If police stop traffic, wait in the car with water and snacks. A closure can cost a night. Keep your return flight flexible, and ask the airline about change fees before you fly in, so the decision is quick if it is needed.

## upgrade | Signs You Should Upgrade
Choose the [Ertiga](/dehradun-to-char-dham-ertiga-taxi) if your bags outgrow the boot, and the [Innova Crysta](/dehradun-to-char-dham-innova-crysta-taxi) if a parent's back or knees are a worry. It is far easier to change the car at booking than on day three.

## ready | A Short Readiness Test
Can you pack in a cabin sized bag and one more? Can you sit two hours at a stretch? Is there a spare day in your leave? If the answer to all three is yes, the sedan is likely to serve you well.

## four-dham | The Four Shrines from a Small Car's View
**Yamunotri** is reached from Janki Chatti, where a small car fits into gaps larger vehicles cannot. **Gangotri** lets the sedan drive close to the temple town, with a short walk from parking. **Kedarnath** keeps the car at or near Sonprayag while you take the shuttle and trek. **Badrinath** is road access all the way, so after nine days the last darshan needs no climbing.
This pattern is why the order of the circuit matters to a sedan traveller: the two harder walks come early and in the middle, and the trip ends with the easiest one.
## day-bag | The One Bag That Stays With You
Keep a single soft bag in the cabin, on the empty third seat if you are two. In it: medicines, documents, a warm layer each, water, a torch, chargers and dry snacks. Everything else can stay shut in the boot till night.
If three are travelling, that seat is taken, so make the cabin bag smaller and share it.
## negotiate | Reading Two Sedan Quotes Fairly
| Line | Check |
| Rate per km | Same car category |
| Minimum per day | Same number of km |
| Total days | Ten or nine |
| Driver allowance | Included or extra |
| Start and end point | Airport, city or garage to garage |
| Fuel | Included |
A quote that is lower because it bills fewer kilometres at the start can rise at settlement. Ask how kilometres are counted and note the odometer with the driver.
## weekend-flyer | Arriving on a Weekend
Weekend arrivals meet Mussoorie holiday traffic in May and June. If your flight lands on a Saturday late morning, ask the driver about the Vikasnagar road. It adds distance and often saves time and nausea.
## after | Ending at the Airport or in the City
If friends or family live in Dehradun, finish at their door and fly the next day. If not, a drop at the terminal with a three hour margin is comfortable. Settle tolls and parking slips before the last town, so goodbyes are quick.
## pairs | Travelling as Two Seniors
Two older travellers without a younger companion can manage this circuit in a sedan if they are fit, have medical clearance and accept ponies or palkis. Give a relative the daily plan, keep the driver's number on both phones and add two rest days. The driver helps with bags at the hotel door but cannot accompany you on the trek.

## day-care | Staying Fresh on the Two Long Days
Days five and eight are the long ones. In a small car, the person in the back can put their legs across only if travelling alone there, so take turns. Start early, because a long day begun by six ends in light.
Drink small amounts often; holding back water to avoid halts causes headaches at altitude. Ask the driver to stop near a good washroom rather than the first dhaba. Loosen shoes while driving and tie them again before stepping out.
## weather-car | Rain, Fog and Cold from a Small Car
In rain the windows mist quickly in a full sedan. Ask for the fan and demister before visibility drops. Fog on the Mussoorie side can slow the first morning. On cold dawns keep a blanket on the lap instead of running the heater the whole way with closed windows.
Wet ponchos belong in a plastic sack in the boot, never on the seats.
## stays | Where Sedan Travellers Sleep
Two people need only one room, which makes late bookings easier than for a large group, but peak weeks still fill up.
| Town | Ask the hotel about |
| Barkot | Parking and hot water |
| Uttarkashi | Distance from the market and ghat |
| Guptkashi | Early breakfast on trek day |
| Badrinath | Heating or extra blankets |
| Rudraprayag | Lift or ground floor |
Share the names with your driver the previous evening.
## questions-sedan | Before You Confirm the Sedan
Ask the model and year of the car, whether it runs on CNG, how much the boot holds and what happens if the car is changed. A quote naming only "sedan" leaves room for surprise. A photograph of the boot settles the luggage question in seconds.
## waiting-days | What the Driver Does While You Walk
On trek days the car is parked and the driver waits, eats and rests. Carry the key documents with you and leave the rest locked. Agree a return time with a margin, and message as soon as the signal comes back on your way down.
If you come back early, call before walking to the car, as parking may be a shuttle ride away.
## food-two | Eating Light for Two
Share plates and order fresh. Dal, rice, roti and tea are available everywhere and travel well in the stomach. Save sweets and fried snacks for after the bends. Carry a flask for hot water; it helps with medicines and cold evenings.

## sample-day | A Sedan Day: Guptkashi to Badrinath
Start at six with a flask filled and breakfast parcelled. With only two or three people the car is away in minutes. The first halt comes at Rudraprayag or Chopta, according to the road the driver chooses.
Swap seats after lunch at Chamoli. The climb beyond Joshimath is slow, and a small car takes it in low gear; keep the windows slightly open. Arrive by afternoon, check in, rest and walk to the temple for the evening.
Charge phones and the power bank before sleeping. The next morning begins with darshan and ends on the road down.
## tyres-first | A Two Minute Check at Pickup
Look at the tyres, the spare, the headlamps and the wipers. Ask whether the air conditioner and demister work. Confirm the number plate against the message you received and note the odometer. If something is wrong, ask for it to be fixed or the car changed before leaving Dehradun.
Then agree the simple rules: no smoking, no night driving on hill sections, halts every two or three hours and your music at a low volume.
## friends | Two Friends Sharing the Fare
Friends often split a sedan. Agree on halves before leaving, keep a note of tolls and parking and settle once at the end. Rooms can be twin sharing. If one wants to trek and the other to fly at Kedarnath, decide early where you meet, as there is only one car.
## enough | Knowing When a Sedan Is Enough
It is enough when the travellers are few, the bags are soft, nobody has a painful back and the season is dry. That describes a great many pilgrims. Spending more on a larger car then buys space you will not use, and the money is better kept for a spare night.
## weather-check | The Night Before You Start
Read the forecast for Uttarkashi district, pack the poncho at the top and confirm the pickup time with the driver.

## summary | The Sedan Plan in Short
Choose it for two or three light travellers, confirm the boot, fly in early, keep a spare day and leave a generous margin for the flight home. Ask for the quote in writing and check the car at pickup.

? How many people can a sedan take for Char Dham? :: Four seats, with two or three recommended.
? What is the sedan fare from Dehradun? :: About ${est(km[0], km[1], RATE.sedan)} in km charges, plus extras.
? Can two large suitcases fit? :: Usually, if there is no CNG cylinder. Confirm at booking.
? Does the sedan pick up at the airport? :: Yes, with your flight number.
? Is a sedan safe in monsoon? :: An SUV is preferable then.
? Is the fare per person? :: No, per vehicle.
? Will the car wait during treks? :: Yes.
? Can a third friend join at Barkot? :: If luggage allows; tell us beforehand.
? Is there a shorter Dehradun sedan trip? :: Yes, single Dham or Do Dham can be quoted.
? Can we pay by UPI? :: Payment methods are confirmed in your quote.
? What if we return early? :: Charges follow km driven and the written terms.
? Can I book a sedan for one person? :: Yes, the fare is for the car.
? Is the car cleaned during the trip? :: Basic cleaning is expected; tell the driver if something needs attention.
? Can the sedan go to Gangotri temple? :: It goes to the parking area in the town; the temple is a short walk.
? Should I tip the driver? :: It is optional and separate from the fare and allowance.
? Can the sedan be booked only one way? :: A one way circuit can be quoted, though the car's return distance affects the price.
? Are halts charged? :: Normal halts for meals and rest are part of the trip.
? What should stay in the car overnight? :: Only bulky items you can afford to leave; take documents, money and medicines to the room.
`,
})
