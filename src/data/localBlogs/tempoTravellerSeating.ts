// Tempo Traveller seating guide shown under /blogs and /blog/tempo-traveller-seating-capacity.
// Rates come from src/data/delhiCluster/rates.ts, so a change there updates this post as well.
import { TEMPO, inr } from "@/src/data/delhiCluster/rates";

const KM = Object.fromEntries(TEMPO.map((t) => [t.seats, `₹${t.perKm}`]));
const COMFORT: Record<number, [string, string]> = {
  9: ["6 to 8", "One or two families"],
  12: ["9 to 11", "Two families, small teams"],
  16: ["12 to 15", "Departments, temple groups"],
  20: ["16 to 18", "Clubs, college groups"],
  22: ["18 to 20", "Large families, tour groups"],
  26: ["22 to 24", "Societies, schools"],
};

const photo = (src: string, w: number, h: number, alt: string, caption: string) =>
  `<figure class="nri-photo ${h > w ? "tall" : "wide"}"><img src="${src}" alt="${alt}" title="${caption}" width="${w}" height="${h}" loading="lazy" /><figcaption>${caption}</figcaption></figure>`;

const body = `
**Short answer:** the Tempo Traveller seating capacity ranges from 9 to 26 passengers, plus the driver. The usual sizes for hire in Delhi are 9, 12, 16, 20, 22 and 26 seats. If your group carries suitcases, leave two or three seats empty and choose one size above your head count.

That is the answer for people in a hurry. The rest of this guide is for the person who has to organise the trip, collect the money and explain on the morning of departure why there is no space for the seventh suitcase. If you already know your size, go straight to our main page for a [Tempo Traveller on rent in Delhi](/tempo-traveller-on-rent-in-delhi), where all rates are listed.

## How many seats are in a Tempo Traveller?

A Tempo Traveller is a high roof van made for groups. The same basic vehicle is fitted with different numbers of seats, and this is why two vehicles that look alike from outside can carry 12 or 20 people.

| Tempo Traveller | Passenger seats | Comfortable with luggage | Good for | Rate per km |
|---|---|---|---|---|
${TEMPO.map((t) => `| [${t.seats} seater Tempo Traveller](${t.href}) | ${t.seats} | ${COMFORT[t.seats][0]} | ${COMFORT[t.seats][1]} | ₹${t.perKm} |`).join("\n")}

The rates are for standard AC vehicles on outstation trips from Delhi, with a minimum of 250 km a day. Driver allowance, toll, parking, state tax and GST are added.

Look at the third column before the second one. The number of seats tells you what is allowed. The comfortable number tells you what is pleasant.

## Is the driver counted in the seating capacity?

Normally not, but this is the most common misunderstanding of all. When we write 12 seater, we mean twelve passengers and a driver. Some operators count the driver as well, so their "13 seater" and our 12 seater may be the same vehicle.

The same thing happens with the 17 seater. Often it has sixteen passenger seats and one for the driver. Ask one simple question: **how many passengers can sit, without the driver?** The registration certificate of the vehicle shows the approved seating capacity, and that is the number that counts on the road.

## What about 14, 15, 17 and 18 seater vehicles?

People search for the 14 seater and 17 seater Tempo Traveller almost as often as for the standard sizes. These vehicles exist, because body builders arrange the seats in different ways. This table shows which of our sizes to ask for.

| You are looking for | Ask us about | Why |
|---|---|---|
| 10 seater | [12 seater](/12-seater-tempo-traveller-in-delhi) | Two seats left for bags |
| 14 or 15 seater | [16 seater](/16-seater-tempo-traveller-in-delhi) | Nearest standard size |
| 17 or 18 seater | [20 seater](/20-seater-tempo-traveller-in-delhi) | Room for everybody, and for luggage |
| 24 or 25 seater | [26 seater](/26-seater-tempo-traveller-in-delhi) | Largest Tempo Traveller |
| 30 seater and above | [Bus rental in Delhi](/bus-rental-in-delhi) | Too many people for a Tempo Traveller |

If you have been promised an unusual seat number, ask for a photo of the cabin and count the headrests. It takes ten seconds and has saved many friendships.

## Tempo Traveller interior: how the seats are arranged

${photo("/tempo/tan-quilted-seats-pairs-red-aisle-group-van.jpg", 900, 1600, "Tan quilted seats in pairs with a red aisle inside a group van, showing a typical Tempo Traveller interior", "Seats in pairs with a centre aisle")}

The Tempo Traveller interior follows a simple idea: an aisle in the middle and seats on both sides. In smaller vehicles you often find one seat on one side and one or two on the other. In larger ones there are pairs on both sides. The last row is usually a bench over the full width.

Not all places are equal, and regular travellers know it:

- **First row:** the best view and the least movement. Good for elders and for anyone who gets sick on winding roads.
- **Middle rows:** the quietest part, good for sleeping.
- **Last row:** more bumps, more laughter. Young people take it voluntarily.
- **Window seats:** nice light for photos, but the sun is on one side for hours.
- **Aisle seats:** space for long legs and the shortest way to the door.

A fair group changes seats after every long stop. A very fair group writes it down before departure.

## 9 seater Tempo Traveller: for one large family

${photo("/tempo/family-of-seven-beside-grey-group-van-hills.jpg", 1600, 1200, "Family of seven standing beside a grey group van with hills behind", "A family of seven has space in a 9 seater")}

The [9 seater Tempo Traveller in Delhi](/9-seater-tempo-traveller-in-delhi) is the smallest size and costs ${KM[9]} per km. Six to eight people travel in it with proper bags, which makes it a natural choice for grandparents, parents and children in one vehicle.

Compared with two separate cars, everybody hears the same stories, stops at the same tea stall and arrives at the same time. There is one driver to call and one bill to share.

It is also the easiest to park. In hill towns with narrow hotel roads, this matters more than one would think. The only group that should not take it is the group of nine with nine large suitcases.

## 12 seater Tempo Traveller: the all rounder

Two families, a small office team or a group of friends: the [12 seater Tempo Traveller](/12-seater-tempo-traveller-in-delhi) at ${KM[12]} per km fits more trips than any other size. With nine to eleven people, there is still space for luggage behind the last row.

Its interior is available in several styles. Standard versions have pushback seats, while [luxury vehicles](/delhi/luxury-tempo-traveller-on-rent) come with wide recliners and better lighting. If your trip lasts more than four days, ask for the price of both.

## 16 seater Tempo Traveller: departments and temple groups

From about twelve people onwards, small vehicles become expensive, because you need two of them. The [16 seater](/16-seater-tempo-traveller-in-delhi) solves that at ${KM[16]} per km. It is popular for office outings, and for groups that visit Vrindavan, Haridwar or Khatu Shyam over a weekend.

Fifteen people with small bags are fine. For a week in Rajasthan, twelve or thirteen are better.

## 20 seater Tempo Traveller: clubs and colleges

${photo("/tempo/young-friends-with-snacks-beside-grey-group-van.jpg", 1280, 960, "Six young friends with snacks in front of a grey group van before a road trip", "Friends before a group trip")}

The [20 seater Tempo Traveller](/20-seater-tempo-traveller-in-delhi) is what many people call a mini bus. It costs ${KM[20]} per km. Sixteen to eighteen passengers have enough room for a weekend, and the cost for each person becomes really small.

College groups like it for Rishikesh, Jaipur and Agra, clubs for picnics and sports events. Music, snacks and a common playlist come free of charge, although the last point can lead to long discussions.

One thing changes at this size: the group needs an organiser. Twenty people do not leave a restaurant by themselves. Choose one person for the time, one for the money and one who counts heads before every departure.

## 22 seater Tempo Traveller: the popular large size

Of all sizes, the [22 seater Tempo Traveller](/22-seater-tempo-traveller-in-delhi) is one of our most requested searches. The rate is ${KM[22]} per km. It suits eighteen to twenty people, for example a tour group with a guide or three generations of one family.

The rows stand closer together than in smaller vehicles. For Agra and back nobody will complain. For Manali, put the tall people on the aisle.

## 26 seater Tempo Traveller: the maximum capacity

With 26 passengers, the maximum capacity of a Tempo Traveller is reached. The [26 seater](/26-seater-tempo-traveller-in-delhi) costs ${KM[26]} per km and is used by housing societies, schools and companies.

All seats occupied means day trip luggage only: one small backpack each. If more people want to come, or if everybody brings a suitcase, take a [bus](/bus-rental-in-delhi). A vehicle must never carry more passengers than its papers allow, also not for the last ten kilometres.

## Which size do you need? A two minute method

1. Count all travellers, including small children and the guide.
2. Count the large suitcases.
3. Add one seat for every three large suitcases.
4. Choose the next size upwards.
5. For more than six hours of driving a day, add two more seats for comfort.

An example: eleven people with six large suitcases. Eleven plus two makes thirteen, so the 12 seater is too small and the 16 seater is right. The same eleven people on a day trip to Agra need only a 12 seater.

This is a rule of thumb and not science. But it is correct more often than the sentence "we will manage somehow".

## Seating capacity and luggage: the honest table

| Size | Weekend bags | Large suitcases for all? |
|---|---|---|
| 9 seater | 8 people | Up to 6 people |
| 12 seater | 11 people | Up to 8 or 9 people |
| 16 seater | 15 people | Up to 12 people |
| 20 seater | 18 people | Up to 14 or 15 people |
| 22 seater | 20 people | Up to 16 people |
| 26 seater | 24 people | Up to 18 or 20 people |

These are planning values. The boot space differs from vehicle to vehicle, and a roof carrier is not always fitted. Send us the number of bags together with the number of people, and we check it for the planned vehicle.

## What does a seat cost?

${photo("/tempo/quilted-tan-seats-purple-aisle-back-bench.jpg", 1600, 900, "Quilted tan seats with a lit aisle and a back bench in a group van", "More seats, lower cost for each traveller")}

Large vehicles cost more per kilometre and less per person. The rate rises by only ₹2 per km from one size to the next, while two to four more people share the bill.

The sum behind it is simple: kilometres multiplied by the rate, plus ₹500 a day for the driver, divided by the number of travellers. What makes the difference is how many seats are really used. A half empty 26 seater is more expensive for each person than a full 12 seater.

The next table shows a day with 250 km, which is the daily minimum on outstation trips. We did not fill every seat, because most groups travel with bags.

| Size | Vehicle for the day | Shared by | Each person pays |
|---|---|---|---|
${TEMPO.map((t) => {
  const people = { 9: 8, 12: 11, 16: 15, 20: 18, 22: 20, 26: 24 }[t.seats] ?? t.seats;
  const sum = t.perKm * 250 + 500;
  return `| ${t.seats} seater | ${inr(sum)} | ${people} people | about ${inr(Math.round(sum / people / 5) * 5)} |`;
}).join("\n")}

Toll, parking, state tax and GST are not included. You will find complete fares for Agra, Jaipur, Shimla, Manali and other places on each seater page, and an overview on the page for [Tempo Traveller hire in Delhi](/tempo-traveller-on-rent-in-delhi).

An empty seat costs money too. If four people cancel, tell us early. Perhaps a smaller vehicle is still free.

## Tempo Traveller vs Urbania: which one has more seats?

${photo("/tempo/white-urbania-front-view-open-ground.jpg", 588, 760, "White Force Urbania seen from the front on open ground", "Force Urbania, the modern alternative")}

Both come from Force Motors. The Urbania is the newer design, with large windows and a car like front. The Tempo Traveller is the classic, with more seats for the money.

Inside, the difference is easy to feel. The Urbania is quieter, the seats are often individual, and the windows are large enough for everybody to enjoy the view. The Tempo Traveller has a high roof and a practical cabin that is available in many layouts, from nine wide places to 26 standard ones.

For the budget, the older design is hard to beat. If fifteen people share the cost of a temple tour, a 16 seater Tempo Traveller is usually the sensible answer. If eight guests arrive from abroad and the first impression counts, ask for an Urbania.

Both need the same care when you book: confirm the number of passenger seats, the space for luggage and the total price with taxes.

| Question | Tempo Traveller | Urbania |
|---|---|---|
| Seats | 9 to 26 passengers | Usually fewer, often between 10 and 17 |
| Feeling | Practical, high roof | Modern, car like |
| Price | From ${KM[9]} per km | Higher, quoted for your date |
| Best for | Large groups, fixed budgets | Small groups who want style |

So for seating capacity, the Tempo Traveller wins. For a first impression at the airport, the Urbania does. Groups travelling to the Himalayan shrines can compare both on our pages for [Char Dham by Tempo Traveller](/char-dham-yatra-tempo-traveller) and [Haridwar to Char Dham by Urbania](/haridwar-to-char-dham-urbania).

## Standard, luxury or Maharaja: seats decide the comfort

${photo("/tempo/maharaja-tempo-traveller-interior.jpg", 960, 1280, "White quilted recliner seats with a wide aisle inside a luxury Tempo Traveller", "Fewer seats, more space")}

More comfort always means fewer seats, because wide armchairs need space. A cabin that holds twenty standard seats has room for far fewer recliners.

- **Standard:** pushback seats, AC, the full number of seats. The choice for most tours.
- **[AC Tempo Traveller](/delhi/ac-tempo-traveller-on-rent):** good to compare when you travel in summer.
- **[Luxury](/delhi/luxury-tempo-traveller-on-rent):** recliners, ambient light, better sound.
- **[Maharaja](/delhi/maharaja-tempo-traveller-on-rent):** large armchairs and rich decoration for special guests.

Never choose from a photo of another vehicle. Ask for pictures of the one that will come to you.

## The right capacity for your occasion

| Occasion | People | Suggested size | Read more |
|---|---|---|---|
| Family holiday | 6 to 11 | 9 or 12 seater | [Family trips](/delhi/tempo-traveller-for-family-trips) |
| Office outing | 12 to 24 | 16 to 26 seater | [Corporate trips](/delhi/tempo-traveller-for-corporate-trips) |
| Taj Mahal in one day | 8 to 24 | Any size | [Delhi to Agra](/delhi-to-agra-tempo-traveller) |
| Hill station | 8 to 15 | 12 or 16 seater | [Outstation trips](/delhi/tempo-traveller-for-outstation) |
| Char Dham | 6 to 14 | 9 to 16 seater | [Char Dham Yatra](/char-dham-yatra-tempo-traveller) |
| Start in Chandigarh | 9 to 24 | 12 to 26 seater | [Chandigarh](/tempo-traveller-on-rent-in-chandigarh) |

In the mountains, shorter vehicles have an easier life. If your group has more than sixteen people, think about two vehicles instead of one long one.

## Seven mistakes when choosing a Tempo Traveller

1. **Counting the driver's seat.** It is taken.
2. **Forgetting children.** Each child needs a seat.
3. **Ignoring luggage.** Bags have no legs, but they need places.
4. **Booking the exact number.** One more cousin always appears.
5. **Comparing prices of different sizes.** Compare the total, the seats and the taxes.
6. **Believing every photo.** Ask for the real vehicle.
7. **Waiting too long.** In holiday weeks, large sizes go first.

## What to send us for a quick quote

Copy this line and fill it in: "Date, pickup place, destination, number of days, number of adults and children, number of large bags." With these details we can recommend a size and calculate the fare in one message.

You can call or WhatsApp +91-9792-000-555. If you want to compare first, the page [Tempo Traveller on rent in Delhi with all sizes and rates](/tempo-traveller-on-rent-in-delhi) is the best place to start.

## Frequently asked questions

### What is the seating capacity of a Tempo Traveller?
A Tempo Traveller carries 9 to 26 passengers plus the driver. Common sizes are 9, 12, 16, 20, 22 and 26 seats.

### How many people can sit in a 12 seater Tempo Traveller?
Twelve passengers and the driver. With luggage, nine to eleven people travel more comfortably.

### What is the maximum capacity of a Tempo Traveller?
The largest Tempo Traveller we offer has 26 passenger seats. For more people you need a bus.

### Is a 17 seater Tempo Traveller available in Delhi?
A 17 seater often means 16 passenger seats plus the driver. Ask for a 16 seater or a 20 seater and have the number of passenger seats confirmed.

### Which Tempo Traveller is best for 10 people?
The 12 seater. Two free seats give you space for bags.

### Which Tempo Traveller is best for 15 people?
The 16 seater for a day or weekend, and the 20 seater if everybody has a suitcase.

### How much does a Tempo Traveller cost per km in Delhi?
From ${KM[9]} per km for a 9 seater to ${KM[26]} per km for a 26 seater. Driver allowance, toll, parking, state tax and GST are extra.

### Does a Tempo Traveller have AC and pushback seats?
Most vehicles for hire have both. Ask for confirmation, especially for charging points and a music system.

### What is the difference between a Tempo Traveller and an Urbania?
The Urbania is a newer van with a car like design and usually fewer seats. The Tempo Traveller offers up to 26 seats at a lower rate.

### Do children need their own seat?
Yes. Plan one seat for every child, also for short distances.

### Can more people travel than there are seats?
No. The number of passengers must not be higher than the seating capacity in the vehicle's papers.

## In short

The Tempo Traveller seating capacity runs from 9 to 26, but your own number is what matters: people, plus bags, plus a little air. Take the next size up if you are unsure. Nobody has ever come home from a tour and said that there was too much space.
`;

export default body;
