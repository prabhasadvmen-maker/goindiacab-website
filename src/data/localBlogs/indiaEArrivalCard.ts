// India e-Arrival Card guide shown under /blogs and /blog/india-e-arrival-card.
// Entry rules checked on 28 December 2026 on indianvisaonline.gov.in, indianvisaonline.gov.in/earrival,
// boi.mha.gov.in, airsuvidha.civilaviation.gov.in/faq and gov.uk/foreign-travel-advice/india/entry-requirements.
// Fares come from the shared rate files, so a change there updates this post as well.
import { CAR_LOCAL, CAR_OUT, DRIVER_ALLOWANCE, TEMPO, est, inr } from "@/src/data/delhiCluster/rates";
import { LEG, YAMUNA_TOLL } from "@/src/data/goldenTriangle/shared";

const CHECKED = "28 December 2026";
const local = (name: string) => CAR_LOCAL.find((c) => c.name.includes(name))!;
const sedan = local("Dzire");
const ertiga = local("Ertiga");
const crysta = local("Crysta");
const small = TEMPO[0];

const photo = (src: string, w: number, h: number, alt: string, caption: string) =>
  `<figure class="nri-photo ${h > w ? "tall" : "wide"}"><img src="${src}" alt="${alt}" title="${caption}" width="${w}" height="${h}" loading="lazy" /><figcaption>${caption}</figcaption></figure>`;

const body = `
**Short answer:** the India e-Arrival Card is a free online form for foreign passport holders and OCI cardholders. You submit it within 72 hours before you arrive, at indianvisaonline.gov.in/earrival or in the official Indian Visa Su-Swagatam app. It asks for your passport number, date of arrival, address in India and contact details. It is not a visa.

There is a second form that many travellers discover too late. Since June 2026, every international passenger also has to complete the Air Suvidha health declaration. It is free as well, and this guide covers both.

We are a taxi company in Delhi, not a visa office. But we wait at the airport for guests from all over the world, and we notice who walks out smiling and who has just filled in a form on one bar of signal. We checked everything below on the official Indian pages on ${CHECKED}. Rules can change, so look at them again in the week you fly.

## What is the India e-Arrival Card?

For decades, visitors to India filled in a small paper slip on the plane, usually with a borrowed pen. The e-Arrival Card is the digital version of that slip. The Bureau of Immigration, part of the Ministry of Home Affairs, runs it.

The form tells immigration who you are, when you arrive and where you will stay. Nothing more. The official page describes it as a service "for arrival information, not for visa", and that sentence answers half of all the questions people send us.

| Question | Answer |
|---|---|
| Who needs it? | Foreign nationals and OCI or e-OCI cardholders |
| When? | Within 72 hours before arrival in India |
| Cost | Free |
| Where? | indianvisaonline.gov.in/earrival or the Indian Visa Su-Swagatam app |
| Is it a visa? | No. You still need a visa, e-Visa or OCI card |
| How often? | For every trip to India |
| Second form | Air Suvidha health declaration, for all passengers |

## Who has to fill in the e-Arrival Card, and who does not?

The Indian visa portal says that foreign nationals and OCI or e-OCI cardholders must complete and submit the card. It makes no difference whether you come for a holiday, a business meeting or to see your grandmother in Ludhiana.

| Traveller | e-Arrival Card | Air Suvidha health form |
|---|---|---|
| Foreign tourist with e-Visa or visa | Yes | Yes |
| OCI or e-OCI cardholder | Yes | Yes |
| Child with a foreign passport | Yes, include every child | Yes, each child has an own form |
| Indian passport holder, including NRIs | No | Yes |
| Passenger leaving India | No | No |

**NRI or OCI?** The two are often mixed up. An NRI lives abroad but holds an Indian passport, so the e-Arrival Card does not apply. An OCI cardholder has a foreign passport, so it does. In a mixed family, one half may need the card and the other half may not.

**Only changing planes?** According to Indian press reports quoting the Bureau of Immigration, passengers who transit without entering India do not need the e-Arrival Card. If your bags have to be collected and checked in again, you may have to pass immigration. Ask your airline before you fly.

## When should you fill it in? The 72 hour rule

The window opens 72 hours before you **arrive in India**, not before you leave home. This matters on long journeys. If you fly from Toronto or Los Angeles, a day of travelling is already part of those 72 hours.

| You land in Delhi | Earliest time to submit (Indian time) | A sensible moment |
|---|---|---|
| Friday, 2:00 AM | Tuesday, 2:00 AM | Wednesday, at home |
| Sunday, 11:00 PM | Thursday, 11:00 PM | Friday evening |
| Wednesday, 9:00 AM | Sunday, 9:00 AM | Monday, with a cup of tea |

India is 5 hours 30 minutes ahead of GMT all year. A flight that leaves London on Monday evening lands on Tuesday, so enter **Tuesday** as your date of arrival. The wrong date is the easiest mistake to make, and the easiest one to avoid.

Our advice: do it two days before the flight. You have Wi-Fi, your passport is on the table, and there is still time if the website is having a bad day.

## What you need before you start

Put these things beside you. With all of them ready, one person normally needs only a few minutes.

1. Your passport.
2. The date of arrival in India, in Indian time.
3. A list of the countries you have been in during the last six days.
4. The address of your first hotel, or of the family you are staying with, including state and district.
5. An email address and a phone number that you can use while travelling.
6. An emergency contact number.

**What is not on the form?** When we opened it on ${CHECKED}, there was no field for a photo, a passport scan or a payment. We did not find a field for the flight number either, although many websites say you need it. Keep the number at hand anyway, because the health form asks for it, and so do we when you book a pickup.

## How to fill in the India e-Arrival Card, step by step

${photo("/guest-photos/overseas-couple-red-bouquet-international-arrivals.jpg", 1086, 1448, "Overseas couple with a red bouquet and luggage trolley meeting their Go India Cab hosts in the international arrivals hall", "Fill in the forms at home and arrive with your hands free")}

1. Open **indianvisaonline.gov.in/earrival** or the official Indian Visa Su-Swagatam app. Check that the address ends in gov.in.
2. If you have used the form before, try "Quick Fill From Existing Data" with your passport number and nationality. If not, scroll down to the empty form.
3. Type your full name exactly as it appears in the passport, then nationality and passport number.
4. Choose the purpose of your visit: tourist, business, medical, Ayush, conference, research, study, employment, official or other.
5. Enter the date of arrival as day, month, year. Americans, please read that line twice.
6. Select the countries visited in the last six days, or "No Country Visited".
7. Write the address in India and choose state and district. For most hotels near the airport or in the centre, the state is Delhi.
8. Add your email address, contact number and an emergency number.
9. Use "Add Member" if you are filling in the form for your family as well.
10. Type the captcha, tick the declaration and press Submit.
11. Save the confirmation as a screenshot or PDF, and print one copy.

The declaration says that false information can lead to denial of entry or legal consequences. So do not guess. If you do not know the district of your hotel, search for the hotel on a map or ask the reception.

### Which address should you give if you are touring?
Give the place where you sleep first. If you land in Delhi and spend the night there, write that hotel. You do not have to list Agra, Jaipur and every other stop.

### What if you are driving to another city straight away?
Then the first hotel may be in Agra or Jaipur. Use that address, with Uttar Pradesh or Rajasthan as the state. You can do this with a direct car from [Delhi Airport to Agra](/delhi-airport-to-agra-taxi) or from [Delhi Airport to Jaipur](/delhi-airport-to-jaipur-taxi).

## Air Suvidha: the second form for India

Air Suvidha may sound familiar from the pandemic. It was switched off in 2022 and came back in June 2026 as Air Suvidha 2.0, this time because of an Ebola outbreak in Africa. The official portal says that **all international passengers arriving in India** must fill in its Self-Declaration Form, Indian citizens included.

| | e-Arrival Card | Air Suvidha form |
|---|---|---|
| Purpose | Immigration | Health |
| Who? | Foreigners and OCI cardholders | All international passengers |
| Earliest time | 72 hours before arrival | Up to 72 hours before arrival |
| Cost | Free | Free |
| Official address | indianvisaonline.gov.in/earrival | airsuvidha.civilaviation.gov.in |
| Family | "Add Member" button | Up to 4 family members, one form for each person |
| What to show | Your confirmation | Registration number or downloaded form |

The health form wants more details: passport, visa type, flight number, seat number, transit airports, the address of your stay, recent travel history and any symptoms. You confirm your email address with a one time code. The seat number may stay empty if you do not have one yet.

Two useful points from the official questions and answers. You can edit the health form until you arrive, for example when your flight number changes. And if you cancel your flight and book another one, you should submit a new form.

When it was launched, the government spoke of 24 hours before arrival, and some travel pages still say so. The portal itself now says 72 hours. So you can fill in both forms on the same evening, two days before landing, and you are done.

This is a temporary health measure, so it may disappear again. The notice on the Indian visa portal is the place to check.

## e-Arrival Card, e-Visa and OCI card: what is the difference?

These three are confused all the time, so here is the simple version. **The visa is permission. The card is information.** Having one does not replace the other.

| Document | What it does | When to get it | Cost |
|---|---|---|---|
| e-Visa or visa | Allows you to enter India | Weeks before travel | Official fee depends on nationality |
| OCI card | Long term entry right for people of Indian origin | Months before travel | Official fee |
| e-Arrival Card | Tells immigration about this arrival | Within 72 hours before arrival | Free |
| Air Suvidha form | Tells the health desk about your health and travel | Within 72 hours before arrival | Free |

The e-Visa has its own rules on passport validity, photos and fees, and they are not the same for every nationality. We have written a separate guide for each country:

| Your passport | Visa guide |
|---|---|
| United Kingdom | [India visa for UK citizens](/en-gb/india-visa-for-uk-citizens) |
| United States | [First trip to India guide for Americans](/en-us/first-trip-to-india-guide-for-americans) |
| Canada | [India visa for Canadians](/en-ca/india-visa-for-canadians) |
| Australia | [India visa for Australians](/en-au/india-visa-for-australians) |
| New Zealand | [India visa for New Zealanders](/en-nz/india-visa-for-new-zealanders) |
| Singapore | [India visa guide for Singaporeans](/en-sg/india-visa-first-trip-guide-for-singaporeans) |

## Do not pay for the e-Arrival Card

This is the most important warning in this guide. The card is free. The health form is free. The Indian visa portal states that the government does not authorise any agent to charge for the e-Arrival Card, and the Air Suvidha portal warns of fake websites that take money for its form.

These websites are often advertised above the real one. They have flags, emblems and a very confident price list. Look out for these signs:

1. The address does not end in **gov.in**.
2. The page asks for a card number.
3. It offers "express" or "priority" processing. There is nothing to process, so nothing can be faster.
4. It wants a scan of your passport by email or chat.

The safest way is to type the address yourself. If you have already paid, call your bank, and then fill in the real form anyway, because you cannot be sure that the other website has done it.

## Common mistakes and how to fix them

| Mistake | What to do |
|---|---|
| Filled in too early | Submit again when you are inside the 72 hours |
| Date of departure entered instead of arrival | Submit again with the date in India |
| Name shorter than in the passport | Copy the passport, including middle names |
| Letter O and number 0 mixed up | Check the passport number twice |
| Flight cancelled or moved to another day | New e-Arrival Card, and a new or edited health form |
| Only one parent filled in the form | Add every family member |
| Phone battery empty at immigration | Carry a printed copy |

The official e-Arrival page did not show an edit button when we looked, and we found no official instruction for changing a submitted card. If an important detail is wrong, the practical solution is to submit the form again with the right information and carry the latest confirmation. The immigration officer has the final word.

## What if you forgot to fill it in?

Do not panic, but do not ignore it. Fill in the form as soon as you notice, at the gate or during a stopover, for as long as you have internet. The official rule is that the card must be completed before you reach the immigration counters, and the health form too.

If you have already landed, stop before the queue, connect to the airport network and complete the forms there. Public Wi-Fi in India often sends a code to a mobile phone, and this does not always work with a foreign number. So roaming or an eSIM is a good friend at two o'clock in the morning. If nothing works, go to a member of staff and ask before you join the line.

## What happens when you land at Delhi Airport

${photo("/guest-photos/go-india-cab-guests-with-backpacks-and-suitcases.jpg", 960, 960, "Two guests with backpacks and suitcases holding a Go India Cab welcome sign beside a white car", "Suitcases collected, sign found, car ready")}

Long haul flights normally use Terminal 3 of Indira Gandhi International Airport. The order of events is always the same:

1. **Health desk.** Have the Air Suvidha registration number or the downloaded form ready.
2. **Immigration.** Show passport, visa or OCI card, and the e-Arrival confirmation if the officer asks for it. Officers take fingerprints and a photo of many visitors.
3. **Baggage.** The screens show the number of your belt.
4. **Customs.** Take the green channel if you have nothing to declare.
5. **Arrivals hall.** Here you find money exchange, SIM card counters and, if you have booked with us, your driver.

Allow 45 to 90 minutes from landing to the exit. When several large aircraft land together, usually late at night, it can take longer.

This is the moment when you are most tired and people are most helpful. Some of them are a little too helpful. Nobody needs to carry your bag, and your hotel has not burned down, whatever a stranger at the exit may say. Walk to the driver whose name and car number you already have.

You can arrange that before you fly with an [airport taxi in Delhi](/airport-taxi-in-delhi). If you stay in the capital for a few days, a [Delhi cab with driver](/cab-service-in-delhi) can also cover your sightseeing. We also have arrival guides for guests [from the USA](/en-us/delhi-airport-taxi-for-us-travelers), [from the UK](/en-gb/delhi-airport-taxi-from-uk) and [from Canada](/en-ca/delhi-airport-taxi-from-canada).

## India in brief: what first time visitors should know

India is less a country than a very large family that never agrees on lunch. A few facts make the first days easier.

| Topic | Good to know |
|---|---|
| Time | GMT plus 5 hours 30 minutes, no summer time |
| Currency | Indian rupee (₹). Cards work in hotels and malls, cash is needed for small shops |
| Languages | Hindi and English in Delhi, Agra and Jaipur, and many more across the country |
| Electricity | 230 volts, plug types C, D and M |
| Traffic | Drives on the left, at least in theory |
| Water | Drink sealed bottled water or properly filtered water |
| Emergency number | 112 |
| Tourist helpline | 1363, open day and night, in several languages |

**Money.** Change a small amount at the airport and use a bank machine in the city for the rest. Keep some ₹50 and ₹100 notes, because nobody at a tea stall can change ₹500 at seven in the morning. Indian shops love payments by phone, but many of these apps need an Indian number or bank account.

**Phone.** An eSIM bought at home is the easiest choice. At the airport you can also buy an Indian SIM card with passport and visa. Our drivers use WhatsApp, so a working data connection is worth more than free minutes.

**Clothes.** Light, loose clothes for most of the year, a real jacket for Delhi and Agra in December and January. Cover shoulders and knees in temples, mosques and gurdwaras. Shoes that you can take off quickly will save you a hundred laces.

**Food.** Start gently. Freshly cooked and hot is better than a buffet that has been waiting for you since noon. "Not spicy, please" is understood everywhere, and interpreted differently everywhere.

**Taking photos.** Ask people first. Often they will ask you for a selfie in return, and you will be in the family album of someone in Kanpur forever.

## When is the best time to visit India?

For Delhi, Agra and Jaipur, the pleasant months are October to March. The country is huge, so another region may be perfect when the north is hot.

| Months | Delhi, Agra, Jaipur | Tip |
|---|---|---|
| October, November | Warm days, mild evenings | Popular, book early. Air quality in Delhi can be poor |
| December, January | Sunny or foggy, cold mornings | Leave later, fog can slow down the expressway |
| February, March | Mild and colourful | Holi is in March |
| April to June | Very hot, often above 40 °C | Start at sunrise, or go to the Himalayas |
| July to September | Monsoon, green and humid | Fewer visitors, lower hotel prices |

If you can choose freely, take February. The gardens are in flower, the fog has mostly gone and the sun is still friendly. It is also a comfortable month for a [Delhi, Agra and Jaipur taxi tour](/golden-triangle-taxi), because the long drives are pleasant without fog or heat.

## Getting around Delhi: a car with a driver

${photo("/guest-photos/india-gate-delhi-international-guests.jpg", 1200, 900, "Group of international guests standing in front of India Gate during a Delhi sightseeing day by private car", "A day in Delhi, with the car waiting nearby")}

Visitors are often surprised that a car in India normally comes with a driver. You will be grateful after the first roundabout. The driver knows where to stop, where to park and which horn means "hello" and which means "move".

With our [cab service in Delhi](/cab-service-in-delhi) you book the car for a transfer, for half a day or for a full day. You sit in the back, look at Humayun's Tomb, Qutub Minar, India Gate and the lanes of Old Delhi, and leave your jacket in the car between the stops. The same car can take you out of the city the next morning.

| Car | Passengers | 8 hours / 80 km in Delhi | Outstation per km |
|---|---|---|---|
| Sedan (Dzire, Etios) | up to ${sedan.seats} | ${inr(sedan.p80)} | ₹${CAR_OUT.sedan} |
| Maruti Ertiga | up to ${ertiga.seats} | ${inr(ertiga.p80)} | ₹${CAR_OUT.suv} |
| Innova Crysta | ${crysta.seats} | ${inr(crysta.p80)} | ₹${CAR_OUT.crysta} |
| [9 seater Tempo Traveller](${small.href}) | up to 9 | ${small.local} | ₹${small.perKm} |

Toll, parking, state tax, night charges and GST are added where they apply. On trips outside the city there is a driver allowance of ${DRIVER_ALLOWANCE}. You receive the full amount in writing before you pay, so there is no discussion at the hotel door. For larger groups, compare the sizes in our guide to [Tempo Traveller seating capacity](/blog/tempo-traveller-seating-capacity).

Two adults with two suitcases are comfortable in a sedan. A family of four with luggage for two weeks should take the Ertiga or the Crysta. Suitcases never get smaller during a holiday in India.

## From Delhi to Agra: the Taj Mahal by car

${photo("/tour-photos/taj-mahal-agra-couple-in-the-gardens.jpg", 1280, 853, "Couple smiling in the gardens of the Taj Mahal in Agra on a clear day", "Worth every form you had to fill in")}

For most visitors, the first long drive goes to Agra. It is about 230 km from Delhi and takes ${LEG.delhiAgra.time.replace("–", " to ").replace(" h", " hours")} on the Yamuna Expressway, a modern toll road with rest areas on the way.

A [private cab from Delhi to Agra](/delhi-to-agra-cab-service) collects you at the hotel or at the airport, waits while you visit the Taj Mahal and Agra Fort, and brings you back or drives on to Jaipur. You choose the starting time, and nobody counts your suitcases.

You can go and return on the same day, or stay one night and see the Taj both in the evening light and at sunrise. With children or jet lag, we suggest the night.

| Trip | Sedan | Innova Crysta |
|---|---|---|
| Delhi to Agra, one way (230 km) | about ${est(230, CAR_OUT.sedan)} | about ${est(230, CAR_OUT.crysta)} |
| Same day return with sightseeing (500 km) | about ${est(500, CAR_OUT.sedan)} | about ${est(500, CAR_OUT.crysta)} |

These estimates are distance multiplied by rate. The expressway toll for a car is about ₹${YAMUNA_TOLL} in one direction, and other extras depend on your trip. Our page for the [Delhi to Agra cab](/delhi-to-agra-cab-service) shows all vehicles and fares.

Three things to remember:

1. **The Taj Mahal is closed on Fridays** for general visitors. Check the weekday before you book hotels.
2. Start early. If you leave Delhi at five or six in the morning, you arrive before the big crowds.
3. Do not plan Agra for the day after a night flight. The Taj has waited since the 17th century and will wait one more day.

Would you like to know the road in detail? Read our [Delhi to Agra by car guide](/blog/delhi-to-agra-by-road-guide), or see how a [Delhi to Agra same day return taxi](/delhi-to-agra-same-day-return-taxi) works.

## The Golden Triangle: Delhi, Agra and Jaipur in one trip

${photo("/guest-photos/amber-fort-jaipur-guests-with-go-india-cab-driver.jpg", 720, 960, "Guest and a small child with their Go India Cab driver in front of Amber Fort in Jaipur", "Guests of all ages with their driver at Amber Fort")}

If you have five or six days, add Jaipur. Delhi, Agra and Jaipur form a triangle on the map, and the route has become the classic first journey through north India. The three legs together are about 750 km.

A [Golden Triangle taxi](/golden-triangle-taxi) is one car and one driver for the whole circuit. Your luggage stays with you, nobody has to find a platform, and you can stop at Fatehpur Sikri or at the Chand Baori stepwell on the way.

Each city has its own character. Delhi is loud, green and full of history from several empires. Agra has the Taj Mahal and a fort that deserves more than half an hour. Jaipur is pink, proud and very good at selling you a blanket. Between them you see villages, mustard fields and the occasional camel with right of way.

| Leg | Distance | Driving time |
|---|---|---|
| Delhi to Agra | ${LEG.delhiAgra.km.replace("≈", "about ")} km | ${LEG.delhiAgra.time.replace(" h", " hours")} |
| Agra to Jaipur | ${LEG.agraJaipur.km.replace("≈", "about ")} km | ${LEG.agraJaipur.time.replace(" h", " hours")} |
| Jaipur to Delhi | ${LEG.jaipurDelhi.km.replace("≈", "about ")} km | ${LEG.jaipurDelhi.time.replace(" h", " hours")} |

For four days and roughly 820 to 900 km, a sedan costs about ${est(820, CAR_OUT.sedan)} to ${est(900, CAR_OUT.sedan)} before driver allowance, toll, parking and taxes. Hotels and entrance tickets are not included.

A simple plan after a long flight:

1. **Day 1:** Arrive, sleep, take a slow walk in Lodhi Garden.
2. **Day 2:** Delhi with driver, old city and new city.
3. **Day 3:** Drive to Agra, see Agra Fort, watch the sunset from the other side of the river.
4. **Day 4:** Taj Mahal at sunrise, then on to Jaipur with a stop at Fatehpur Sikri.
5. **Day 5:** Amber Fort, City Palace and Hawa Mahal.
6. **Day 6:** Back to Delhi, straight to the airport if your flight leaves in the evening.

Move the plan by one day if day 4 is a Friday. The [Golden Triangle in 6 days](/golden-triangle-6-days) page has the details, and faster travellers can look at the [5 day plan](/golden-triangle-5-days). The page [Golden Triangle taxi for foreign tourists](/golden-triangle-taxi-for-foreign-tourists) explains payment from abroad, guides and entrance rules.

## Other trips from Delhi

You have the visa, the form is done and there are days left. These routes from Delhi suit visitors from abroad.

| Destination | Why go? | Our page |
|---|---|---|
| Amritsar | Golden Temple, Wagah border ceremony, family visits in Punjab | [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service) |
| Jaipur | Palaces, bazaars, block printing | [Delhi to Jaipur cab](/delhi-to-jaipur-cab) |
| Rishikesh | Yoga, the Ganges, rafting | [Delhi to Rishikesh cab](/delhi-to-rishikesh-cab) |
| Haridwar | Evening lamps on the river | [Delhi to Haridwar cab](/delhi-to-haridwar-cab-service) |
| Shimla | Mountain air and old railway | [Delhi to Shimla cab](/delhi-to-shimla-cab) |
| Varanasi | The oldest city on many travel lists | [Delhi to Varanasi cab](/delhi-to-varanasi-cab-service) |

## How to book your car before you fly

You need one message, not another long form. Send us your flight number, date and time of landing, the number of people and suitcases, and your first hotel. We reply with the car, the fare and what is included.

| Your plan | Ask us for |
|---|---|
| Hotel transfer and a day in the capital | [Cab hire in Delhi](/cab-service-in-delhi) |
| Taj Mahal in one or two days | [Agra cab from Delhi](/delhi-to-agra-cab-service) |
| Three cities in four to six days | [Golden Triangle by private taxi](/golden-triangle-taxi) |

Before the pickup you receive the driver's name, phone number and car number. If your flight is late, tell us or send the new number, so the driver can come at the right time. The page [cab service for international travellers](/international-cab-service) has information for your country, and you can also call or write on WhatsApp.

A tip from experience: write the flight number in the same evening when you fill in the health form. You have it in front of you then, and one evening of paperwork is quite enough.

## Checklist for the last three days

1. **Three days before landing:** the 72 hour window opens. Check both official pages for news.
2. **Two days before:** fill in the e-Arrival Card and the Air Suvidha form for every person who needs them.
3. **Same evening:** save both confirmations offline and print them.
4. **One day before:** check in online, look at the visa again and send your flight number to your driver.
5. **In your hand luggage:** passport, printed visa or OCI card, confirmations, hotel address, pen and charger.
6. **After landing:** health desk, immigration, baggage, customs, driver, bed.

Yes, take a pen. The paper slip may be history, but somewhere in India there is always one more register to sign.

## Frequently asked questions

### Is the India e-Arrival Card mandatory?
Yes. The Indian visa portal says that foreign nationals and OCI or e-OCI cardholders must complete and submit it before they reach the immigration counters.

### Is the India e-Arrival Card free?
Yes, it is a free service of the Bureau of Immigration. No agent is authorised to charge a fee for it.

### How early can I fill in the India e-Arrival Card?
Within 72 hours before you arrive in India. Count back from the landing time in India, not from your departure.

### Where do I fill in the official e-Arrival Card?
On indianvisaonline.gov.in/earrival, through boi.gov.in, or in the official Indian Visa Su-Swagatam mobile app.

### Is the e-Arrival Card a visa?
No. It only gives immigration your arrival details. You also need a valid visa, e-Visa or OCI card to enter India.

### Do OCI cardholders need the e-Arrival Card?
Yes. OCI and e-OCI cardholders travel on a foreign passport and must submit the card for every arrival.

### Do NRIs with an Indian passport need the e-Arrival Card?
No, it is for foreign nationals and OCI cardholders. Indian passport holders arriving from abroad do need the Air Suvidha health form.

### Do children need an e-Arrival Card?
Include every child who travels on a foreign passport. The form has an "Add Member" button for families.

### Do I need Air Suvidha and the e-Arrival Card?
Yes, foreign visitors currently need both. One is a health declaration, the other is for immigration, and they are on two different official websites.

### Do I need my flight number for the e-Arrival Card?
We found no flight number field on the official web form on ${CHECKED}. The Air Suvidha health form does ask for it.

### What if my flight changes after I submit the e-Arrival Card?
If your arrival date changes, submit the card again with the new date. The Air Suvidha form can be edited until you arrive, and a completely new booking needs a new form.

### Should I print the e-Arrival confirmation?
It is a good idea. Keep one copy on your phone and one on paper, in case the battery or the network fails.

### How do I get from Delhi Airport to my hotel?
Book a car in advance and share your flight number, or use the prepaid taxi counter at the airport. With a booked car, you know the driver, the car number and the fare before you land.

### Can I travel from Delhi Airport directly to Agra?
Yes. The drive takes about 4 to 4.5 hours by private car. After a night flight, sleeping in Delhi first is often more comfortable.
`;

export default body;
