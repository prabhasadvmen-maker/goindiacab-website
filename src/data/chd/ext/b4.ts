import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"

export const T: Record<string, Ext> = {
  "chandigarh-to-delhi-cab-service": { sections: [
    { heading: "Delhi return: planning the trip back to Chandigarh", blocks: [
      p("The return is where many trips slip. Delhi's evening traffic is heavy, and leaving at the wrong hour can add an hour or more to the drive. If you have a flight or a train to catch in Chandigarh, plan to start at least five to six hours before the departure time."),
      table(["Leave Delhi at", "Likely Chandigarh arrival", "Comment"], [
        ["6:00 AM", "10:30 to 11:00 AM", "Smooth exit from Delhi"],
        ["11:00 AM", "3:30 to 4:00 PM", "A comfortable midday run"],
        ["4:00 PM", "9:00 to 9:30 PM", "Meets the evening peak"],
        ["8:00 PM", "12:30 to 1:00 AM", "Quiet roads, but a tiring drive"],
      ], "A guide to timing; actual times depend on the day."),
      p("If you are travelling with elders or children, avoid a very late return. A hotel night in Delhi and a morning start is often kinder."),
    ]},
  ], faqs: [{ question: "How long should I plan for the return from Delhi?", answer: "Four and a half to five and a half hours, plus time for traffic leaving the city. Start early to avoid the evening peak." }] },

  "chandigarh-to-shimla-cab-service": { sections: [
    { heading: "Shimla in the monsoon and in winter: how plans change", blocks: [
      p("Shimla's seasons shape the trip. In the monsoon, the town is green and misty, and heavy rain can trigger landslides on the highway. The road can close for hours, and a flexible plan avoids stress. In winter, the town can receive snow, and it becomes a draw for visitors. The same snow can close the upper roads and slow the climb."),
      ol(
        "Check the road status on the morning of travel.",
        "Keep a spare day in your plan during the monsoon and from December to February.",
        "Carry warm clothes and a rain jacket in every season.",
        "Avoid travelling after dark in bad weather.",
        "Ask the driver about the latest conditions, and listen to his advice."
      ),
    ]},
  ], faqs: [{ question: "Is the Shimla highway open after heavy rain?", answer: "Usually, but landslides can cause delays. We advise checking the status on the day and keeping a flexible schedule." }] },

  "chandigarh-to-manali-cab-service": { sections: [
    { heading: "Manali with elders, children or a first-time hill traveler", blocks: [
      p("The long Manali drive asks more from older passengers and from small children. Plan one night on the way, either at Mandi or in the Kullu valley, so that the day is divided into two more manageable pieces. Keep medicines handy, carry snacks and let the driver set a gentle pace."),
      table(["Group", "Suggested plan", "Car"], [
        ["Elders", "Night in Mandi or Kullu; short days", "Innova Crysta"],
        ["Young children", "Frequent stops; keep a spare outfit", "Ertiga or Innova Crysta"],
        ["First-time hill travelers", "Start early; rest at a viewpoint", "Ertiga or sedan"],
        ["Honeymoon couple", "A relaxed pace with scenic stops", "Sedan or Innova Crysta"],
      ], "A guide to planning; adjust it to your group."),
    ]},
  ], faqs: [{ question: "Is a night halt on the way to Manali a good idea?", answer: "Yes, especially with elders and children. It splits the drive and makes arrival less tiring." }] },

  "chandigarh-to-amritsar-cab-service": { sections: [
    { heading: "Chandigarh to Amritsar by cab compared with train and bus", blocks: [
      table(["Option", "Strength", "Limit"], [
        ["Cab", "Door to door, flexible, good for groups and luggage", "Costs more for a solo traveler"],
        ["Train", "Cheaper for one person; comfortable in some classes", "Station transfers and fixed schedules"],
        ["Bus", "Lowest cost", "Long and crowded at peak times"],
      ], "A general comparison."),
      p("For a family of four or a group with luggage, a cab often matches the cost of train tickets plus local transfers, and it takes you directly to your hotel. See our [round-trip taxi from Chandigarh](/round-trip-taxi-from-chandigarh) page for how the fare is built."),
    ]},
    { heading: "Tips for night arrivals in Amritsar", blocks: [
      p("Many visitors reach Amritsar late in the evening. The old city is lively until late, and the Golden Temple is open through the night. If you arrive after dark, share the exact hotel name and a phone number. Some hotels are in narrow lanes where cars cannot enter, and the driver will drop you at the nearest point. Keep small cash for e-rickshaws or porters."),
    ]},
  ], faqs: [{ question: "Is it safe to arrive in Amritsar at night?", answer: "The old city is busy and well used at night. Share your hotel details, and keep belongings secure as in any large city." }] },

  "chandigarh-to-kasauli-cab-service": { sections: [
    { heading: "Kasauli versus Shimla: choosing between two hill breaks", blocks: [
      table(["Point", "Kasauli", "Shimla"], [
        ["Distance from Chandigarh", "about 60 km", "about 115 km"],
        ["Crowds", "Light on weekdays", "Heavier and more commercial"],
        ["Things to do", "Walks and quiet", "Shopping, sights, a larger town"],
        ["Hotels", "Few", "Many"],
        ["Best for", "A calm short break", "A fuller holiday"],
      ], "A general comparison."),
      p("If you have one day, choose Kasauli. If you have two or three, Shimla offers more variety. Many travelers combine both. See our [Chandigarh to Shimla cab service](/chandigarh-to-shimla-cab-service) page."),
    ]},
    { heading: "Photography spots and small pleasures in Kasauli", blocks: [
      ol(
        "Early morning light on the pine trees along the Gilbert Trail.",
        "The red-brick walls and gates of colonial buildings.",
        "The view from Monkey Point toward the plains.",
        "The cafe terraces on the Mall, with a cup of tea.",
        "The sunset from Sunset Point, a few minutes from the town."
      ),
      p("Be mindful of restricted areas near military sites, and avoid photographing them."),
    ]},
  ], faqs: [{ question: "Is Kasauli good for photography?", answer: "Yes, for light through pine, colonial architecture and views. Avoid photographing restricted military areas." }] },

  "chandigarh-to-dharamshala-cab-service": { sections: [
    { heading: "Kangra, Palampur and Bir: other places near Dharamshala", blocks: [
      table(["Place", "Approximate distance from Dharamshala", "Known for"], [
        ["Kangra Fort and Brajeshwari temple", "about 20 km", "An ancient fort and a major shrine"],
        ["Palampur", "about 35 km", "Tea gardens and a calm town"],
        ["Bir and Billing", "about 65 to 70 km", "Paragliding and Tibetan monasteries"],
        ["Masroor rock temples", "about 40 km", "Rock-cut temples with a water tank"],
        ["Chamunda Devi temple", "about 15 km", "A riverside shrine"],
      ], "Approximate distances; conditions vary."),
      p("Bir is known as a paragliding site, and flights depend on the weather and licensed operators. Book directly, and plan an early start for the best conditions."),
    ]},
  ], faqs: [{ question: "Is Bir worth adding to a Dharamshala trip?", answer: "Yes, for paragliding and monasteries. It is a day trip from Dharamshala, and the weather decides the flying." }] },

  "chandigarh-to-dalhousie-cab-service": { sections: [
    { heading: "Getting to Dalhousie by cab versus public transport", blocks: [
      p("There is no direct train to Dalhousie. The nearest railhead is Pathankot, about 80 km away, and from there you need a taxi or a bus. The journey by public transport from Chandigarh therefore involves a train or a bus to Pathankot, then a local leg. A cab removes the transfers and lets you stop where you like."),
      table(["Option", "Steps", "Total effort"], [
        ["Cab from Chandigarh", "One vehicle all the way", "Low"],
        ["Train to Pathankot and a taxi", "Train, station transfer, then a hill taxi", "Medium"],
        ["Bus", "Long overnight or day bus", "High, with limited comfort"],
      ], "A general comparison."),
    ]},
    { heading: "What to carry for Dalhousie and Khajjiar", blocks: [
      ol(
        "Warm layers, even in summer evenings.",
        "A raincoat or an umbrella.",
        "Comfortable shoes for the forest paths in Khajjiar.",
        "Cash, since ATMs are few outside the town.",
        "A power bank and offline maps for areas with weak signal."
      ),
    ]},
  ], faqs: [{ question: "Is there a train to Dalhousie?", answer: "No. The nearest railhead is Pathankot, about 80 km away. A cab from Chandigarh avoids the transfers." }] },

  "chandigarh-to-haridwar-cab-service": { sections: [
    { heading: "Haridwar for elders: making the day gentle", blocks: [
      p("Haridwar can be tiring for elders because of crowds, steps and long walks to the ghat. A plan that respects their pace makes the visit rewarding. Choose a time when crowds are lighter, such as a weekday morning. Ask the driver to park as close to the ghat as is allowed. Use a rickshaw for the last stretch, if needed. Plan a rest in a clean hotel or restaurant before the evening aarti."),
      table(["Need", "Suggestion"], [
        ["Reduce walking", "Use a rickshaw from the car park"],
        ["Avoid crowds", "Visit on a weekday and arrive early"],
        ["Comfortable seating", "Reserve a spot early at the ghat steps"],
        ["Health", "Carry medicines and water; avoid heavy meals"],
      ], "A practical guide; adapt it to your family."),
    ]},
  ], faqs: [{ question: "Can elders attend the Ganga aarti comfortably?", answer: "Yes, with planning. Arrive early, sit on the steps, and keep a helper close. Avoid weekends and festival days." }] },

  "chandigarh-to-dehradun-cab-service": { sections: [
    { heading: "Dehradun for a family weekend and for business", blocks: [
      p("Dehradun suits two kinds of trip. For a family weekend, it offers parks, a few short sightseeing stops and an easy base for Mussoorie. For business, it hosts government offices, institutes and a growing set of companies. A car lets you handle meetings and a little sightseeing on the same trip."),
      table(["Purpose", "Plan", "Car"], [
        ["Family weekend", "A day in Dehradun, a day in Mussoorie", "Ertiga"],
        ["Business day", "Meetings with a driver who waits", "Sedan or Innova Crysta"],
        ["Student move", "A one-way drop with luggage", "Ertiga or Innova Crysta"],
        ["Pilgrim stop", "Dehradun on the way to Haridwar or Rishikesh", "Ertiga"],
      ], "A guide to planning; adjust it to your needs."),
    ]},
  ], faqs: [{ question: "Is Dehradun a good base for Mussoorie?", answer: "Yes. Mussoorie is about an hour and a half away, and Dehradun has more hotels and restaurants at lower prices." }] },

  "chandigarh-to-jaipur-cab-service": { sections: [
    { heading: "Food and rest stops on a Jaipur highway day", blocks: [
      p("On a nine-hour drive, food and rest stops matter as much as speed. The Haryana stretch has several large highway restaurants with clean washrooms and wide menus. Rajasthan's stretch has dhabas that serve dal baati churma and other local dishes. Fuel stations on the expressway sections are reliable, and the driver plans stops according to your needs."),
      table(["Stop", "Distance from Chandigarh", "Use"], [
        ["First stop", "about 100 to 130 km", "Tea and a stretch"],
        ["Second stop", "about 250 to 300 km", "Lunch"],
        ["Third stop", "about 400 to 450 km", "Tea and a rest before the final stretch"],
      ], "A suggested pattern; stops depend on the route and your pace."),
    ]},
  ], faqs: [{ question: "How many stops should I plan for the Jaipur drive?", answer: "Three: a tea stop in the first hour or two, a lunch stop around the halfway point and a short rest before the final stretch." }] },

  "chandigarh-to-rishikesh-cab-service": { sections: [
    { heading: "Rishikesh for a weekend: a compact plan", blocks: [
      table(["Time", "Saturday", "Sunday"], [
        ["Morning", "Drive from Chandigarh", "Yoga class or a river walk"],
        ["Afternoon", "Check in; lunch at a riverside cafe", "Rafting or Neelkanth Mahadev"],
        ["Evening", "Triveni Ghat aarti", "Drive back to Chandigarh"],
      ], "A sample plan; adjust it to your interests."),
      p("A weekend is short, so keep the plan simple. Choose one activity per half-day, and leave time for the road. Our [Chandigarh to Haridwar cab service](/chandigarh-to-haridwar-cab-service) page covers the neighbouring town."),
    ]},
  ], faqs: [{ question: "Can I do Rishikesh in a weekend from Chandigarh?", answer: "Yes. Leave early on Saturday, enjoy the evening aarti and one activity on Sunday, and return in the evening." }] },

  "chandigarh-to-mussoorie-cab-service": { sections: [
    { heading: "Mussoorie with children: easy sights and rainy-day options", blocks: [
      p("Children enjoy the ropeway at Gun Hill, the walks along the Mall and the waterfalls. Kids' parks and small museums fill a rainy afternoon, and warm snacks keep everyone happy. A day at Kempty Falls is popular, but keep a close watch near the water."),
      ol(
        "Plan short outings, with a rest after each.",
        "Carry rain jackets and a spare set of clothes.",
        "Choose cafes with seating and warm food.",
        "Keep the evening free for a Mall Road walk.",
        "Avoid very steep paths with young children."
      ),
    ]},
  ], faqs: [{ question: "What can children do in Mussoorie?", answer: "Ropeway rides, the Mall Road, parks and waterfalls. Keep a close watch near the water, and carry rain gear." }] },
}
