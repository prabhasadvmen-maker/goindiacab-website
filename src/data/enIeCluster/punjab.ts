import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, img, type IePage } from "./shared"

// Checked 31 December 2026. One-way fares: published Go India Cab routes (Chandigarh 3,000 / Ludhiana 5,928 / Jalandhar 7,081 / Amritsar 8,896). €1 = ₹99.35.
// Halwara flights: Air India press release, May 2026. No direct Dublin-Amritsar flight: Skyscanner and Kayak, 2026. Border ceremony hours differ between sources: RECHECK.
export const punjab: IePage = {
  slug: "delhi-to-punjab-taxi-from-ireland",
  navTitle: "Delhi to Punjab taxi",
  navNote: "Fares in euro to Chandigarh, Ludhiana, Jalandhar and Amritsar, village drops and the Golden Temple",
  metaTitle: "Delhi to Punjab Taxi from Ireland 2027: Fares in Euro",
  metaDescription: "Delhi to Punjab taxi from Ireland: 2027 fares in euro to Chandigarh, Ludhiana, Jalandhar and Amritsar, airport pickup, village drops and Golden Temple tips.",
  h1: "Delhi to Punjab Taxi for Families",
  h1Tagline: "Airport Cab Booked from Ireland",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "delhi to punjab taxi",
  ctaHeading: "Send us your flight and your town in Punjab",
  intro: "The flight from Dublin ends in Delhi, but home is a town or a village several hours further north. A **Delhi to Punjab taxi** covers that last part in one go: the driver meets you at the airport, the cases go in once and come out at the right gate. Here you find the 2027 fares in euro, honest driving times, a comparison with trains and flights, and plenty of help for first-time visitors to Amritsar.",
  quick: {
    q: "How much is a taxi from Delhi to Punjab?",
    a: "One way in a sedan costs from **₹3,000 (€30) to Chandigarh**, **₹5,928 (€60) to Ludhiana**, **₹7,081 (€71) to Jalandhar** and **₹8,896 (€90) to Amritsar**. The fare is for the car, so two or three people share it. Tolls, parking and state tax are added. The drive takes between four and nine hours, depending on the town.",
  },
  hero: img("/guest-photos/senior-guests-garlands-bouquet-from-driver-innova.jpg", 1600, 1200, "Flowers before the drive", "Three older guests with marigold garlands receiving a bouquet from the driver beside a white Toyota Innova Crysta"),
  sections: [
    S("Delhi to Punjab taxi fare 2027 in euro",
      table(
        ["From Delhi to", "Kilometres", "Hours on the road", "One way", "Return within two days"],
        [
          ["Chandigarh", "250", "4 to 5", "₹3,000 (€30)", "₹5,500 (€55)"],
          ["Ludhiana", "297", "5 to 6", "₹5,928 (€60)", "₹8,738 (€88)"],
          ["Jalandhar", "358", "6 to 7", "₹7,081 (€71)", "₹10,403 (€105)"],
          ["Amritsar", "454", "7 to 9", "₹8,896 (€90)", "₹13,024 (€131)"],
        ],
        "Starting fares for a sedan. Tolls, parking and state tax come on top. Larger cars are priced on request."
      ),
      "Why does Ludhiana cost almost twice as much as Chandigarh, although it is only 47 km further? Chandigarh has steady traffic in both directions, so a car seldom goes home empty. From smaller places the driver often returns alone, and the fare must cover it.",
      "Planning from Dublin is easier when the figure is final. Give us the full address and we send one written amount that names each extra, before you pay anything."
    ),
    S("Delhi airport to Punjab by taxi: how the first hour works",
      ol(
        "Send your flight number when you book. We look at the landing time, not at the timetable.",
        "Go through immigration, collect the cases and pass customs. Allow 60 to 90 minutes, more in the holiday season.",
        "Switch on your phone. The airport has free wifi, but you may need a code by text message or from a counter.",
        "Walk to the meeting point from our message and compare the number plate.",
        "Load, drink some water, send one photo to the family and set off."
      ),
      "Do not step into a car because somebody at the exit knows the word Punjab. Touts call out every destination. The right driver knows your name without being told. The whole arrival, with SIM cards and cash, is explained on our [Delhi airport taxi from Ireland](/en-ie/delhi-airport-taxi-from-ireland) page."
    ),
    {
      ...S("Which taxi for a family with Irish suitcases?",
        "Tickets to India often include two large cases per person, and most families use every kilo. Count bags first and people second.",
        table(
          ["You are", "Your bags", "Take"],
          [
            ["1 or 2 adults", "2 large, 2 small", "Sedan"],
            ["2 adults, 1 child", "3 large, 3 small", "Ertiga"],
            ["2 adults, 2 children", "5 large, 4 small", "Innova Crysta"],
            ["Grandparents, parents, children", "8 or more", "Tempo Traveller or two cars"],
          ]
        ),
        "A roof rack is possible on some cars, but ask for it when you book, not at the kerb. Cots, wheelchairs and golf bags count too. If you are unsure, line everything up in the hall and send us a picture. For eight or more relatives, compare sizes under [minibus hire with driver for groups](/en-ie/india-group-tour-minibus-hire)."
      ),
      photo: img("/guest-photos/family-with-bouquet-and-suitcases-beside-white-suv.jpg", 1400, 854, "Four guests, two big cases, one car", "Two men and two women with a bouquet and large suitcases standing beside a white SUV"),
    },
    S("Dublin to Amritsar flights or Dublin to Delhi and a taxi?",
      "No airline flies directly from Ireland to Amritsar. The flight sites list **Dublin to Amritsar flights** with one change, most often in Doha, and others with two. Dublin to Delhi needs a change as well, but there are far more departures.",
      table(
        ["Question", "Fly to Amritsar", "Fly to Delhi, then taxi"],
        [
          ["Choice of dates", "Limited", "Wide"],
          ["Final drive", "Short for Majha, 2 to 4 hours for the south", "4 to 9 hours"],
          ["Good for", "Amritsar, Tarn Taran, Gurdaspur, Kapurthala", "Chandigarh, Patiala, Ludhiana, Bathinda"],
          ["Missed connection", "Next flight may be a day later", "The taxi waits or is moved"],
          ["Ticket price", "Can be higher", "Often lower"],
        ]
      ),
      "Our honest view: for a house within an hour of Amritsar, a one-stop flight to **Amritsar Airport** is hard to beat if the price is fair. For anywhere south of Ludhiana, land in Delhi. In between, compare the total for the whole family, with bags, on your own dates."
    ),
    S("Flights from Delhi to Ludhiana, Chandigarh and Amritsar",
      "Since 15 May 2026, Air India has flown from Delhi to the new **Halwara Airport**, about 30 km from Ludhiana, with two flights a day at the start. Chandigarh and Amritsar have more connections. The hop itself takes about an hour.",
      "Add the rest before you decide. You collect your cases, check them in again, wait, fly, wait at the belt and still need a car. That makes five or six hours in total. Domestic baggage limits can also be lower if the flight is on a separate ticket, and excess kilos are expensive.",
      "The flight wins when everything is on one ticket and the wait is short. The road wins at night, with children or with a lot of luggage."
    ),
    S("Delhi to Amritsar train, bus or taxi?",
      table(
        ["Way", "Time", "What we like", "What to think about"],
        [
          ["Shatabdi or Vande Bharat train", "5.5 to 6 hours", "Comfortable seats, meals", "Leaves from a city station, bags on your own"],
          ["Airport coach to Punjab", "8 to 10 hours", "Cheap, starts at the airport", "Fixed stops, you need a lift at the end"],
          ["Private taxi", "7 to 9 hours", "Door to door, your own breaks", "Traffic, costs more for one person"],
          ["Relative with a car", "Same as taxi", "A familiar face", "Drives twice the distance, often tired"],
        ],
        "Times are for Amritsar. Check trains and coaches with the operator."
      ),
      "Many Irish residents know the coaches of **Indo-Canadian** and similar companies. For a single traveller with one case they are a sensible choice. For four people, the price difference to a taxi becomes small, and grandmother does not have to stand at a flyover at 4 am.",
      "What about an uncle who offers to come? It is kind, but he drives through the night to reach Delhi and turns round at once. Let him sleep, and let him open the gate."
    ),
    S("Delhi to Punjab by road: the route on NH-44",
      "The classic road is **National Highway 44**, the old Grand Trunk Road that has linked Delhi with Lahore for centuries. It leaves the capital in the north, crosses Haryana and enters Punjab after Ambala.",
      table(
        ["Point", "Km from Delhi", "Why stop?"],
        [
          ["Murthal", "50", "Stuffed parathas with white butter, open all night"],
          ["Karnal", "125", "Clean toilets, coffee"],
          ["Kurukshetra", "160", "Holy lake of the Mahabharata, quiet walk"],
          ["Ambala", "200", "Road divides: right for Chandigarh"],
          ["Khanna", "255", "Tea and fuel in the wheat belt"],
          ["Ludhiana", "297", "Proper meal, city traffic"],
          ["Phagwara", "335", "Turning for Hoshiarpur and Nawanshahr"],
          ["Jalandhar", "358", "Last long break"],
        ],
        "Rounded distances."
      ),
      "A new expressway from Delhi towards Amritsar and Katra is being built. Parts of it are in use, others are not finished, so do not count on the four hours you may read about online. Your driver picks the better road on the day."
    ),
    {
      ...S("Night arrival in Delhi: go straight to Punjab or sleep first?",
        "Flights from the Gulf often land between midnight and 4 am. Then you have two sensible choices.",
        h3("Drive at once"),
        "The capital is empty, you reach Murthal in little more than an hour, and by breakfast you are in Punjab. Your body is still on Irish time, five and a half hours behind in winter, so it feels like late evening. Tell us in advance, so that the driver has slept during the day.",
        h3("Stay near the airport"),
        "Better with a baby, with a health problem or in thick fog. A simple hotel in Aerocity or Mahipalpur, a shower and a start at nine make a new person of you.",
        "What we do not advise: sitting on a chair in the arrivals hall until sunrise to save a hotel. You are tired for three days after that."
      ),
      photo: img("/guest-photos/snack-box-inside-group-van.jpg", 1000, 1333, "Snacks for the road", "Box filled with packets of biscuits and snacks between the front seats of a group van"),
    },
    S("Delhi to Ludhiana taxi",
      "A **Delhi to Ludhiana taxi** costs from ₹5,928 (€60) one way and takes five to six hours. Ludhiana is the workshop of Punjab, known for knitwear and bicycles, and it has the traffic to match. Reaching the city before 8 am or after 9 pm saves up to an hour.",
      "Tell us which side you need: Model Town and Sarabha Nagar lie to the west, Sahnewal to the east along the highway. For Moga, Jagraon and Raikot, the car leaves the city on the Ferozepur road. The [Delhi to Ludhiana cab](/delhi-to-ludhiana-cab-service) page has more about this route."
    ),
    S("Delhi to Jalandhar taxi and the Doaba villages",
      "The land between the rivers Beas and Sutlej is called **Doaba**. Hardly any other part of India has sent so many people abroad, and you notice it: large houses, foreign number stickers and water tanks shaped like aeroplanes or footballs.",
      table(
        ["Place", "Beyond Jalandhar or Phagwara", "Remark"],
        [
          ["Phagwara", "On the highway", "Easy, no detour"],
          ["Nawanshahr", "35 km from Phagwara", "Leave NH-44 early"],
          ["Hoshiarpur", "40 km", "Smaller road, about one hour"],
          ["Kapurthala", "20 km", "Pretty town with French-style palace"],
          ["Nakodar", "25 km", "Road can be slow in the evening"],
        ]
      ),
      "The starting fare is ₹7,081 (€71) to the city. A village further on is added by distance. Read about stops on the [Delhi to Jalandhar cab](/delhi-to-jalandhar-cab-service) page."
    ),
    S("Delhi to Chandigarh taxi, Mohali and Patiala",
      "This is the shortest and simplest of the four. The road is wide, there are good places to eat, and **Chandigarh** is laid out in numbered sectors, so even a tired driver finds the house. Fares start at ₹3,000 (€30), and Mohali, Panchkula and Zirakpur are next door.",
      "Staying a day? See the **Rock Garden**, made from broken plates, bangles and bathroom tiles by a road inspector who worked in secret for years. Then walk along Sukhna Lake at sunset. **Patiala**, 70 km to the south-west, is known for turbans, embroidered shoes and generous measures of whisky.",
      "Chandigarh is also the door to the hills. Shimla is about four hours further by car, so it is easy to add three cool days to a family visit in May. For the fare and stops, look at [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab)."
    ),
    S("Bathinda, Sangrur, Moga and the Malwa region",
      "South of the Sutlej lies **Malwa**, the largest part of Punjab, with cotton fields and straight roads. For Sangrur, Barnala, Mansa and Bathinda, the car does not go through Ludhiana at all. It turns off in Haryana, and the last two hours run through farmland.",
      "Bathinda is about 330 km from Delhi, Moga about 370. There are fewer restaurants with clean toilets on these roads, so use the ones before you leave the highway. During the harvest in April and again in October, tractors with high trailers share the road, usually without lights. Here we prefer daylight."
    ),
    S("Taxi to a village in Punjab: how to give the address",
      "House numbers are rare in villages, and three places may have the same name. Send these five things on WhatsApp:",
      ol(
        "Village, tehsil and district, for example \"near Banga, district Shaheed Bhagat Singh Nagar\".",
        "A location pin sent by somebody who is standing at the house.",
        "The name of the head of the family, since neighbours know that better than a number.",
        "A landmark: gurdwara, school, water tank, grain market.",
        "Two phone numbers of people who will be awake."
      ),
      "Is the lane wide enough for a big car? An Innova needs about 2.5 metres. If a tractor has to be moved first, call when you leave the main road, and it will be done by the time you arrive."
    ),
    {
      ...S("Taxi for parents and grandparents flying from Dublin",
        "Sometimes the traveller is not you but your mother, who goes home for the winter. You can book from Ireland and pay the deposit, and she only has to walk out of the terminal.",
        table(
          ["Before she leaves", "On the day"],
          [
            ["Book wheelchair help with the airline, it is free", "Staff bring her through immigration and customs"],
            ["Write our number and the driver's name on paper", "The driver calls you when she is in the car"],
            ["Pack medicines in the hand luggage", "Stops every two hours, with seating"],
            ["Tell us about knees, diabetes or hearing", "The driver speaks Hindi, many also Punjabi"],
          ]
        ),
        "Ask for the front seat to be pushed back, and choose a car with high seats. A sedan is low, and getting out of it after six hours is no fun at eighty. You can follow the journey through a live location on WhatsApp, if she or the driver shares it with you."
      ),
      photo: img("/guest-photos/elderly-couple-garlands-bouquet-airport-taxi-pickup.jpg", 770, 1010, "An older couple at the pickup", "Older couple with marigold garlands receiving flowers from a driver beside a white car"),
    },
    S("Travelling to Punjab with children born in Ireland",
      "For the first hour they look out of the window: a camel cart, five people on a scooter, an elephant painted on a lorry. After that they need a plan.",
      "Bring a **car seat** if your child is small. Indian taxis do not carry them as a rule, and rear belts vary, so ask us to check. Keep a change of clothes, wipes, plain crackers and a favourite cup in one bag inside the car, not in the boot.",
      "Teach them three words before the trip: Sat Sri Akal with folded hands, pani for water and bas for \"enough\". The last one is vital when an aunt holds the serving spoon."
    ),
    {
      ...S("Golden Temple Amritsar: a guide for first-time visitors",
        "The **Golden Temple**, Harmandir Sahib to Sikhs, stands in the middle of a square pool. Its upper floors are covered with gold. It is open day and night, entry is free and people of every faith are welcome. Nobody will ask you for money or try to convert you.",
        ol(
          "Leave your shoes and socks at the free counter.",
          "Cover your hair. Scarves lie ready at the entrance, but your own is nicer. A baseball cap is not suitable.",
          "Wash your hands, walk through the shallow water and go down the steps.",
          "Walk round the pool with the water on your right.",
          "Queue on the causeway for the inner shrine. This can take from thirty minutes to three hours.",
          "Do not take pictures inside, and keep tobacco and alcohol well away."
        ),
        "Go twice: at 4 or 5 am, when the holy book is carried in and mist lies on the water, and again after dark, when the gold is reflected in the pool. Avoid Sundays and festivals if crowds worry you. In winter the marble is ice-cold for bare feet, so walk on the mats."
      ),
      photo: img("/tour-photos/bangla-sahib-gurdwara-delhi-couple-on-the-forecourt.jpg", 1400, 1050, "Bangla Sahib, the great gurdwara of Delhi: a good first visit before Amritsar", "Couple in front of the white Gurdwara Bangla Sahib with golden domes in Delhi"),
    },
    {
      ...S("Langar: a free meal for everyone",
        "Every **gurdwara** has a kitchen that feeds all who come. In Amritsar, that means tens of thousands of people a day. You sit on the floor in a row, a minister beside a lorry driver, and volunteers bring dal, vegetables, bread and rice pudding.",
        "Take bread with both hands, and only as much as you can finish. Afterwards you may help: peel garlic, roll dough or wash steel plates in a line of singing strangers. You do not need to sign up. Many visitors call this half hour the best of their trip, and it costs nothing. A small gift in the donation box is welcome but not expected."
      ),
      photo: img("/tour-photos/gurdwara-community-kitchen-langar-guests.jpg", 1400, 933, "Visitors in a gurdwara kitchen", "Two visitors with covered heads in a large gurdwara kitchen where volunteers make flatbread"),
    },
    S("Wagah border ceremony at Attari",
      "Each evening before sunset, soldiers of India and Pakistan close the border gate 30 km from Amritsar. They stamp, stare and kick their boots to the height of their turbans, while the stands cheer. The Indian side is called **Attari**, though most people say Wagah.",
      "The ceremony was cut back in 2025 after tension between the two countries, and opened to the public again. The time moves with the sunset: about 4:15 to 4:30 pm in midwinter and around 6:30 pm in June. Sources do not agree on the minute, so ask your hotel on the day. Come two hours early, bring your passport and leave bags in the car.",
      "Look up the official Irish travel advice for the border area first. If it tells you to stay away, skip the show. The rest of Amritsar is reason enough to come."
    ),
    S("Things to do in Amritsar in one or two days",
      table(
        ["Time", "What", "How long"],
        [
          ["Dawn", "Golden Temple", "2 hours"],
          ["Breakfast", "Amritsari kulcha with chickpeas", "45 minutes"],
          ["Morning", "Jallianwala Bagh, garden and memorial", "1 hour"],
          ["Late morning", "Partition Museum in the old Town Hall", "2 hours"],
          ["Afternoon", "Border ceremony", "4 hours with the drive"],
          ["Evening", "Temple again, by night", "1 hour"],
        ]
      ),
      "**Jallianwala Bagh** touches many Irish visitors. In April 1919, British-led troops fired on an unarmed crowd in this walled garden. Hundreds died. Bullet marks are still in the walls. There is an Irish thread too: Michael O'Dwyer, the governor of Punjab who defended the shooting, came from County Tipperary.",
      "The old town belongs to walkers and rickshaws, so the taxi parks outside. For a longer trip with overnight stay, use the [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service)."
    ),
    {
      ...S("Anandpur Sahib and other Sikh places on the way",
        "If faith is the reason for your journey, one drive can link several important sites.",
        table(
          ["Place", "Meaning", "Detour"],
          [
            ["Kurukshetra", "Gurdwaras linked to several Gurus", "Short, from NH-44"],
            ["Fatehgarh Sahib", "Memory of the two younger sons of Guru Gobind Singh", "Near Sirhind, 10 km"],
            ["Anandpur Sahib", "Birthplace of the Khalsa in 1699", "85 km from Chandigarh"],
            ["Goindwal Sahib", "Stepwell with 84 steps", "One hour from Amritsar"],
            ["Tarn Taran", "Largest pool of all gurdwaras", "25 km from Amritsar"],
          ]
        ),
        "In Anandpur Sahib, leave two hours for **Virasat-e-Khalsa**, a modern museum of Sikh history with a huge hand-painted wall. It is closed on Mondays and for upkeep at certain times of the year, so check first."
      ),
      photo: img("/tour-photos/virasat-e-khalsa-anandpur-sahib-aerial-view.jpg", 549, 364, "Virasat-e-Khalsa museum, Anandpur Sahib", "Aerial view of the white museum buildings of Virasat-e-Khalsa with a bridge over the water in Anandpur Sahib"),
    },
    S("Keep the taxi for your stay: day rates for Punjab",
      "Home visits are full of short trips: the bank, a cousin in the next district, the tailor, the land office. If nobody in the house has a free car, keep ours.",
      fleetTable("ie", [3, 7], "Rates for 2027 with 250 km a day and the ₹500 for the driver. €1 is about ₹99.35. Toll, parking, state tax and GST are separate."),
      "The rule of thumb: for up to two days in Punjab, keeping the car is cheaper than two single trips. For a week or more at home, let it go and book the way back separately. In between, ask for both prices, and we work them out for you."
    ),
    S("Examples: what families from Ireland pay",
      table(
        ["Journey", "Car", "Fare", "Each"],
        [
          ["Couple, Delhi airport to Ludhiana", "Sedan", "₹5,928 (€60)", "€30"],
          ["Three friends, Delhi to Amritsar", "Sedan", "₹8,896 (€90)", "€30"],
          ["Two people, Delhi, Amritsar and back in 2 days", "Sedan", "₹13,024 (€131)", "€66"],
          ["Family of 4, five days with driver", "Ertiga", "₹20,000 (€201)", "€50"],
          ["Family of 5, five days with driver", "Innova Crysta", "₹22,500 (€226)", "€45"],
        ],
        "Without toll, parking and state tax. The day tours also have GST on top."
      ),
      "Tolls between Delhi and Amritsar are paid electronically from the car. We show them in the quote or on the final bill, whichever you prefer."
    ),
    S("Best time to visit Punjab: weather month by month",
      table(
        ["Period", "Typical day and night", "On the road"],
        [
          ["October, November", "30°C and 14°C", "Clear, but smoke haze from burnt fields is possible"],
          ["Mid-December to end of January", "17°C and 5°C", "Fog, late trains and flights"],
          ["February, March", "24°C and 11°C", "The most pleasant time, yellow mustard fields"],
          ["April", "34°C and 18°C", "Harvest, Vaisakhi, tractors"],
          ["May, June", "40°C and 26°C", "Start early, cold water in the car"],
          ["July to September", "34°C and 26°C", "Humid, local flooding after heavy rain"],
        ],
        "Rounded averages."
      ),
      "Houses in Punjab are built for the heat and seldom have heating. An Irish guest in January is often colder indoors than at home in Galway. Pack wool socks and a fleece for the evenings, and do not be shy about asking for a second quilt."
    ),
    S("Vaisakhi 2027, Lohri and other busy dates",
      table(
        ["Date in 2027", "Occasion", "Effect"],
        [
          ["13 January", "Lohri, bonfires and peanuts", "Fog season, full flights from Europe"],
          ["About 23 to 25 March", "Hola Mohalla", "Huge crowds at Anandpur Sahib"],
          ["14 April", "Vaisakhi, birth of the Khalsa", "Amritsar very full"],
          ["29 October", "Diwali and Bandi Chhor Divas", "Golden Temple with lights and fireworks"],
          ["About 14 November", "Birthday of Guru Nanak", "Processions, closed streets"],
        ],
        "Moon-based dates can shift by a day. Please confirm them locally."
      ),
      "For the Irish school holidays at Christmas, book flights in summer and the taxi a month ahead. On the days around Diwali, roads out of Delhi are packed from noon to late evening, so an early start is worth a lot."
    ),
    S("Winter fog between Delhi and Amritsar",
      "From about 20 December to the end of January, warm damp air settles over the cold plain. Some mornings you cannot see the bonnet of your own car. Irish fog is a light veil next to it.",
      ol(
        "Plan to be on the open highway between 10 am and 5 pm.",
        "Leave a free night before your flight home, not four hours.",
        "Accept it when the driver stops at a dhaba and waits. This is a sign of experience.",
        "Keep a power bank, water and a blanket in the car.",
        "Tell the family \"evening\", not \"six o'clock\"."
      ),
      "If fog delays your flight to Delhi, send us a short message. We move the pickup and look for a driver who is rested at the new time."
    ),
    S("Is Punjab safe, and what should you watch out for?",
      "For most guests, Punjab feels like a big family that keeps offering food. The real risks are ordinary: road traffic, tummy upsets and petty scams in busy places. Wear your belt in the back seat as well, even if a cousin laughs about it.",
      "The **Department of Foreign Affairs** in Dublin publishes travel advice for India. Look at it before booking, above all at the part about the strip near the Pakistani border. Register your trip if it offers that service. The all-round emergency number in India is **112**, the same as at home.",
      "Alcohol, drugs and driving are a problem on some country roads after dark. This is one more reason to arrive before the evening."
    ),
    S("What to bring from Ireland, and what to take back",
      "Good presents from Ireland: chocolate (not from May to September), shortbread, tea that is actually grown in India but blended in Dublin, a county jersey for the nephew, and vitamin tablets that somebody has asked for by name. Meat and fresh dairy products are better left at home.",
      "On the way back, cases fill up with phulkari scarves, juttis, pickles and pinni sweets. Wrap pickles in three bags. Milk products and homemade ghee may be stopped when you enter the EU from India, because private imports of dairy and meat are not allowed. Buy spices and dry sweets without milk instead.",
      "Weigh the bags at home. A luggage scale is a better present than you think."
    ),
    S("The drive back: Punjab to Delhi airport",
      table(
        ["Flight leaves Delhi at", "Leave Chandigarh", "Leave Jalandhar", "Leave Amritsar"],
        [
          ["3 am", "5 pm the day before", "3 pm", "1 pm"],
          ["10 am", "Midnight, or sleep in Delhi", "Sleep in Delhi", "Sleep in Delhi"],
          ["3 pm", "5 am", "3 am, or sleep in Delhi", "Sleep in Delhi"],
          ["9 pm", "11 am", "9 am", "7 am"],
        ],
        "Based on arriving at the terminal four hours before departure, with a spare hour or two. Add more in fog."
      ),
      "The goodbye takes longer than anyone admits. Tell the family a time that is an hour earlier than the real one. Our driver knows this scene and waits patiently, but the airline does not."
    ),
    S("After the family: add the Taj Mahal, the hills or Rajasthan",
      "You have flown 8,000 km, so perhaps add a few days for yourselves.",
      ol(
        "**One day:** the [Delhi to Taj Mahal taxi](/en-ie/delhi-to-taj-mahal-taxi) before your flight home.",
        "**Four or five days:** Delhi, Agra and Jaipur, on the [Golden Triangle tour by taxi](/en-ie/golden-triangle-tour-from-ireland).",
        "**A week or more:** forts and desert, on a [Rajasthan tour with driver](/en-ie/rajasthan-tour-with-driver).",
        "**In summer:** Dharamshala, about five hours from Amritsar, or Shimla from Chandigarh. See the [Himalayas taxi routes from Delhi](/en-ie/delhi-to-himalayas-rishikesh-taxi)."
      ),
      "Children who grew up in Ireland often enjoy this part most, and grandparents may like to come along."
    ),
    S("Visa and papers for a home visit",
      "Irish passport holders need a visa, also when they were born in Jalandhar. For most visits the e-Visa is enough, and Amritsar and Chandigarh airports accept it too. The steps, photo and fee are on our [India visa from Ireland](/en-ie/india-visa-from-ireland) page. Anyone with an OCI card brings it together with the current passport.",
      "Do you travel with an Indian passport and an Irish residence permit? Then check that the IRP card is valid for the way back. An expired card can mean trouble at check-in in Delhi.",
      "When a child travels with only one parent, carry a signed letter from the other one. You may never be asked, but it helps if you are."
    ),
    S("How to book a Delhi to Punjab cab from Ireland",
      ol(
        "Write to us on [WhatsApp](" + WA + ") with flight, date, town, people and bags.",
        "We reply with a fare for the right car and name all extras.",
        "You confirm with 15%. The rest is paid in India.",
        "One day before landing we send you the plate, the name and the mobile number of your driver.",
        "Share this message with the family in Punjab, so that they can call the driver directly."
      ),
      "India is five and a half hours ahead of Ireland in winter and four and a half in summer. A message after lunch in Dublin reaches us in the evening. For other cars and routes, see [private taxi in India for Irish visitors](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("How many hours is Punjab from Delhi airport?", "Four to five hours to Chandigarh, five to six to Ludhiana, six to seven to Jalandhar and seven to nine to Amritsar."),
    Q("What does a Delhi to Amritsar taxi cost in euro?", "About €90 (₹8,896) one way in a sedan, and €131 for a return trip within two days. Tolls, parking and state tax are extra."),
    Q("Is the fare per person?", "No, it is for the whole car."),
    Q("Is a one way booking to Punjab possible?", "Yes. Most families book one way and arrange the ride back later."),
    Q("Do you drive to villages?", "Yes, as far as the road allows. Send a location pin and the name of the district for an exact price."),
    Q("Are there direct flights from Dublin to Amritsar?", "No, not at the time of writing. You change at least once, often in Doha."),
    Q("Can the taxi pick us up at 3 am?", "Yes, at any hour. Give us the flight number, and the driver starts well rested."),
    Q("What happens if our flight is late?", "We follow the flight and adjust the pickup. Please message us if you miss a connection."),
    Q("Can we stop to eat on the way?", "Of course. Murthal is the classic stop, one hour after Delhi. There are clean places near Karnal and Ludhiana too."),
    Q("Does the driver speak Punjabi?", "Many do, and all speak Hindi. Tell us if it is important for your parents."),
    Q("Can my mother travel alone in your taxi?", "Yes. We send you the name and number before she lands, and you can ring the car at any time."),
    Q("Can we visit the Golden Temple before going home?", "Yes. If your village is near Amritsar, stop there first, with your bags locked in the car and the driver beside it."),
    Q("Is the Golden Temple free?", "Yes. Entry, shoe storage and the meal cost nothing."),
    Q("Can we see Amritsar as a day trip from Delhi?", "Not by road. It is more than 900 km there and back. Stay at least one night."),
    Q("Is the Wagah border ceremony open?", "It reopened to the public in 2025. Ask on the day, because times and access can change."),
    Q("Can we go to Lahore by taxi?", "No. We do not drive across the border."),
    Q("Do you provide child seats?", "Not as a standard. Pack yours, and mention it when you book."),
    Q("Can I pay for my parents' taxi from Ireland?", "Yes. You pay the deposit from Ireland, and we agree with you how the balance is settled."),
    Q("Is it cheaper to take the bus?", "For one person yes. For three or four with luggage the difference is small, and the taxi goes to the house."),
    Q("Which airport is best for Ludhiana?", "Delhi has the most flights from Europe. Halwara, close to Ludhiana, has flights from Delhi since May 2026."),
    Q("Can we travel from Punjab to Shimla or Dharamshala?", "Yes. Both are four to five hours away and work well with a car by the day."),
    Q("How early should we book?", "Two to three weeks ahead is fine. For Christmas, Vaisakhi and Diwali, make it a month or more."),
  ],
}
