import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, ul, HUB, WA, img, type SePage } from "./shared"

// Day rates: 250 km x published rate + ₹500 (3,250 / 4,000 / 4,500). 1 SEK = ₹8.86.
// Tickets: Delhi ₹600 cash / ₹550 online from asi.nic.in; Agra from tajmahal.gov.in; Jaipur (Amber 1,000, others 600, 10-day pass 5,500 from 1 Jan 2026) from The PinkCity Post, 29 Dec 2025. Read 31 December 2026.
// Keywords: Keyword Planner, location Sweden. jaipur, delhi, indien karta 1k to 10k; gyllene triangeln, hawa mahal, den rosa staden, holi 2027, diwali 2027 100 to 1k.
export const gylleneTriangeln: SePage = {
  slug: "gyllene-triangeln-taxi",
  navTitle: "Gyllene triangeln med taxi",
  navNote: "Delhi, Agra och Jaipur på 4 till 7 dagar: pris i kronor, resrutt, biljetter och restider",
  metaTitle: "Gyllene triangeln Indien 2027: taxi Delhi, Agra, Jaipur",
  metaDescription: "Gyllene triangeln i Indien med taxi och chaufför: Delhi, Agra och Jaipur på 4 till 7 dagar. Pris 2027 från 367 kr per dag, resrutt, biljetter och restider.",
  h1: "Gyllene triangeln med taxi",
  h1Tagline: "Delhi, Agra och Jaipur i Indien",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "gyllene triangeln indien",
  ctaHeading: "Få pris på gyllene triangeln",
  intro: "Huvudstaden, Taj Mahal och den rosa staden på mindre än en vecka. **Gyllene triangeln** är den klassiska första resan i Indien, och med en egen **taxi med chaufför** slipper du boka tåg, bära väskor och leta efter bil i varje stad.",
  heroPoints: [
    "**Pris:** fem dagar från ₹16 250 (1 834 kr) för hela bilen",
    "**Sträcka:** 720 till 750 km i en rund slinga",
    "**Tid:** fem dagar är lagom, fyra är minimum",
    "**Längsta körning:** fem till sex timmar",
    "**Undvik:** fredag i Agra, då Taj Mahal är stängt",
  ],
  quick: {
    q: "Vad kostar gyllene triangeln med taxi?",
    a: "Fem dagar med sedan och chaufför kostar cirka **₹16 250 (1 834 kr) för bilen**. Med Ertiga blir det **₹20 000 (2 257 kr)** och med Innova Crysta **₹22 500 (2 540 kr)**. Då ingår 250 km per dag och chaufförens dagpenning. Hotell, inträden, vägtullar, parkering, delstatsskatt och GST tillkommer.",
  },
  hero: img("/tour-photos/amber-fort-jaipur-guests-beside-maota-lake.jpg", 1400, 788, "Två gäster nedanför Amberfortet", "Två kvinnor i solglasögon vid ett rosa stenräcke med en sjö och det långa Amberfortet i Jaipur bakom sig"),
  heroPos: "50% 50%",
  sections: [
    S("Vad är gyllene triangeln i Indien?",
      "Drar du streck mellan **Delhi, Agra och Jaipur** på en karta får du en triangel med nästan lika långa sidor. Därav namnet. De tre städerna har styrts av mogulkejsare, rajputfurstar och britter, så du får flera hundra års historia på en kort resa.",
      "Söker du på **gyllene triangeln** hittar du även ett område där Thailand, Laos och Myanmar möts. Det är något helt annat. Skriv därför Indien i sökrutan när du letar hotell eller karta.",
      "Rutten passar dig som är i landet för första gången, har ett kort byte mellan andra länder eller vill kombinera kultur med en vecka på stranden."
    ),
    S("Gyllene triangeln karta: avstånd och restider",
      table(
        ["Sida", "Avstånd", "Tid i bilen", "Längs vägen"],
        [
          ["Delhi till Agra", "cirka 230 km", "4 timmar", "Motorväg genom jordbruksland"],
          ["Agra till Jaipur", "cirka 240 km", "4½ till 5 timmar", "Fatehpur Sikri och Chand Baori"],
          ["Jaipur till Delhi", "270 till 280 km", "5 till 6 timmar", "Neemrana och stora rastställen"],
        ]
      ),
      "På en **karta över Indien** ligger Delhi i norr, Agra sydost om huvudstaden och Jaipur i sydväst. Varje sida är ungefär som bilresan mellan Göteborg och Malmö, men tar längre tid eftersom du delar vägen med traktorer, lastbilar och ibland en kamelkärra.",
      "Du kan åka åt vilket håll du vill. Priset är detsamma medurs och moturs."
    ),
    S("Gyllene triangeln pris 2027 med taxi och chaufför",
      table(
        ["Längd", "Sedan", "Ertiga", "Innova Crysta"],
        [
          ["4 dagar", "₹13 000 (1 467 kr)", "₹16 000 (1 806 kr)", "₹18 000 (2 032 kr)"],
          ["5 dagar", "₹16 250 (1 834 kr)", "₹20 000 (2 257 kr)", "₹22 500 (2 540 kr)"],
          ["6 dagar", "₹19 500 (2 201 kr)", "₹24 000 (2 709 kr)", "₹27 000 (3 047 kr)"],
          ["7 dagar", "₹22 750 (2 568 kr)", "₹28 000 (3 160 kr)", "₹31 500 (3 555 kr)"],
        ],
        "Pris för hela bilen, inte per person. Milen är räknade som 25 per dag, och chaufförens ersättning är med."
      ),
      "Delat på två blir det **917 kronor var för fem dagar på vägarna** i en sedan. Tre vänner i samma bil kommer ner i drygt 600.",
      "Fem dagar rymmer 1 250 km, och själva slingan är runt 750. Resten räcker till utflykter i städerna. Du behöver sällan betala för extra kilometer."
    ),
    S("Alla bilar och priser för rundresan",
      fleetTable("sv", [5, 7], "Prislista 2027 för hela fordonet. 1 krona motsvarar ungefär ₹8,86. Vägtullar, parkering, delstatsskatt och GST redovisas separat i offerten."),
      "Är ni sex eller fler ska ni läsa om [gruppresa i Indien med minibuss](/sv-se/gruppresa-indien-minibuss). Vill du jämföra med längre rutter finns de på vår huvudsida om [privat taxi i Indien](" + HUB + ")."
    ),
    S("Resrutt: gyllene triangeln på 5 dagar",
      table(
        ["Dag", "Förmiddag", "Eftermiddag", "Du sover i"],
        [
          ["1", "Humayuns grav, Lodhi-trädgården", "Gamla Delhi, India Gate vid skymning", "Delhi"],
          ["2", "Körning till Agra", "Agra Fort, vila, middag med utsikt", "Agra"],
          ["3", "Taj Mahal vid öppning", "Fatehpur Sikri, vidare till Jaipur", "Jaipur"],
          ["4", "Amberfortet", "Stadspalatset, Jantar Mantar, basaren", "Jaipur"],
          ["5", "Hawa Mahal i morgonljus", "Körning till Delhi", "Flyget eller Delhi"],
        ]
      ),
      "Det här är upplägget vi själva skulle ge till släkten. Du har en tung sevärdhet före lunch, något lättare efteråt och två nätter i samma säng i Jaipur.",
      "Dag tre är längst. Lämna Agra senast klockan 11 så hinner du fram innan det blir mörkt. Samma upplägg på engelska finns på sidan [gyllene triangeln på 5 dagar](/golden-triangle-5-days)."
    ),
    {
      ...S("Delhi sevärdheter: första dagen",
        "**Delhi** har över tusen år av huvudstäder ovanpå varandra. Försök inte se allt. Börja vid **Humayuns grav**, en lugn trädgård med en rödvit kupolbyggnad från 1500-talet. Den är äldre än Taj Mahal och visar varifrån idén kom.",
        "Åk sedan förbi parlamentet och **India Gate**. Bågen minner om indiska soldater som dog i första världskriget. På kvällen säljs glass och ballonger på gräsmattorna, och halva staden verkar vara där.",
        "**Qutub Minar** i söder är ett 73 meter högt torn av röd sten, påbörjat omkring år 1200. Enligt den arkeologiska myndigheten är det öppet från soluppgången till klockan 20. Det gör det till ett bra stopp på väg [från flygplatsen med taxi](/sv-se/taxi-delhi-flygplats)."
      ),
      photo: img("/tour-photos/humayuns-tomb-delhi-guests.jpg", 1400, 788, "Sex vänner vid Humayuns grav", "Sex unga resenärer i sommarkläder bredvid en damm med Humayuns grav i bakgrunden"),
    },
    {
      ...S("Old Delhi: Chandni Chowk, Jama Masjid och Röda fortet",
        "Gamla Delhi, på engelska **Old Delhi**, är trångt, högljutt och svårt att glömma. Gatan **Chandni Chowk** anlades på 1600-talet. Taxin släpper av dig vid kanten, för här tar sig ingen bil fram på dagtid.",
        "Åk cykelriksha genom gränderna. Bestäm priset för hela turen, inte per person, och skriv det på mobilen så att ni är överens. Håll väskan i knät.",
        "Den stora moskén **Jama Masjid** har en gård för tusentals människor. Du går in barfota eller i strumpor och täcker axlar och ben. Undvik bönetiderna. **Röda fortet** ligger alldeles intill, med murar som är mäktigast utifrån. Kontrollera öppetdagarna innan du går dit, för källorna säger olika om måndagar."
      ),
      photo: img("/tour-photos/old-delhi-lane-with-cycle-rickshaws.jpg", 1400, 933, "En gata i gamla Delhi", "Folkvimmel, cykelrikshor och små butiker på en gata i gamla Delhi"),
    },
    S("Indiens huvudstad: New Delhi eller Delhi?",
      "**Indiens huvudstad** heter New Delhi. Det är den del av storstaden som britterna ritade på 1910- och 1920-talen, med breda alléer, rondeller och regeringsbyggnader. **Delhi** är namnet på hela stadsområdet, där New Delhi och Old Delhi är två delar bland många.",
      "För dig som bokar hotell och taxi spelar skillnaden roll. Skriv alltid stadsdel och postnummer, inte bara \"New Delhi\". Flygplatsen, ambassaderna och stationen New Delhi ligger mer än en mil från varandra.",
      "Har du en extra dag? Lägg till **Lotustemplet**, på engelska Lotus Temple. Det är en vit gudstjänstlokal för bahá'í, formad som en blomma, och alla får sitta där i tystnad. Avsluta i Bangla Sahib, sikhernas tempel med en stor bassäng, där frivilliga lagar mat åt alla som kommer."
    ),
    S("Dag 2 i Agra: fort, flod och Taj Mahal",
      "Lämna hotellet i Delhi klockan sju, så äter du lunch i **Agra**. Börja med fortet. Från balkongerna ser du den vita kupolen på avstånd, och den första glimten gör nästa morgon bättre.",
      "På kvällen kan du ta en cab över floden till trädgården Mehtab Bagh. Därifrån syns baksidan av monumentet utan några köer.",
      "Hur portarna, biljetterna och väskreglerna fungerar har vi beskrivit för sig i guiden [taxi från Delhi till Taj Mahal](/sv-se/taxi-delhi-till-taj-mahal). Läs den innan du packar dagväskan."
    ),
    {
      ...S("Agra till Jaipur: Fatehpur Sikri och Chand Baori",
        "Sträckan mellan **Agra och Jaipur** är den bästa anledningen att välja bil. Tåget kör förbi båda de här platserna.",
        h3("Fatehpur Sikri"),
        "En kunglig stad av röd sandsten, tänkt som huvudstad men övergiven efter omkring femton år. Gå runt bland gårdarna i en timme. Biljetten till palatsen kostar ₹610, eller ₹600 samma dag som du har varit på Taj Mahal.",
        h3("Chand Baori i Abhaneri"),
        "En **trappbrunn** från ungefär 800-talet med omkring 3 500 smala steg i sicksack ner mot vattnet. Du tittar från kanten, för det är inte tillåtet att klättra ner. Omvägen kostar runt fyrtio minuter.",
        "Hinner du bara en av dem? Välj Fatehpur Sikri om du gillar byggnader och Chand Baori om du gillar att fotografera. Sträckan för sig finns på [taxi från Agra till Jaipur](/agra-to-jaipur-taxi)."
      ),
      photo: img("/guest-photos/fatehpur-sikri-palace-courtyard-guests.jpg", 1024, 768, "På palatsgården i Fatehpur Sikri", "Fem personer sitter och står på en stenbänk på den stora röda palatsgården i Fatehpur Sikri"),
    },
    {
      ...S("Jaipur sevärdheter: Amberfortet först",
        "**Jaipur** är huvudstad i Rajasthan och har omkring tre miljoner invånare. Det mest berömda ligger dock en halvtimme utanför, på en ås ovanför en sjö.",
        "**Amberfortet**, på engelska Amber Fort, är ett palats med fyra gårdar bakom en vanlig borgmur. Spegelsalen glittrar redan av en liten låga. Kom när porten öppnar vid åttatiden. Efter tio fylls trapporna av bussgrupper.",
        "Gå upp till fots på en kvart eller ta jeep. Elefanterna i backen rekommenderar vi inte, av hänsyn till djuren. Bakom fortet går en mur längs bergsryggen, och den som orkar några hundra trappsteg får utsikten nästan för sig själv.",
        "På vägen tillbaka stannar taxin vid **Jal Mahal**, palatset som står i vatten. Du kan inte besöka det, men det är ett fint fotostopp på fem minuter."
      ),
      photo: img("/tour-photos/jal-mahal-jaipur-man-sagar-lake.jpg", 1400, 931, "Vattenpalatset Jal Mahal", "Det gula palatset Jal Mahal mitt i en blå sjö med låga berg bakom, nära Jaipur"),
    },
    {
      ...S("Den rosa staden: Hawa Mahal, stadspalatset och Jantar Mantar",
        "Varför kallas Jaipur **den rosa staden**? År 1876 målades husen inför ett brittiskt prinsbesök, eftersom rosa stod för gästfrihet. Färgen finns kvar i gamla stan och drar i verkligheten mer åt tegel.",
        "**Hawa Mahal**, vindarnas palats, är en hög fasad med 953 små fönster. Bakom dem kunde hovets kvinnor se gatulivet utan att själva synas. Solen träffar framsidan på morgonen. Bästa bilden får du från något av kaféerna mitt emot.",
        "**City Palace** är fortfarande hem för den gamla furstefamiljen. Leta upp gården med fyra målade portar, en för varje årstid. Granne är **Jantar Mantar**, en 1700-talspark full av stjärnur i sten. Det största soluret visar tiden på ungefär två sekunder när."
      ),
      photo: img("/tour-photos/city-palace-jaipur-peacock-gate-guests.jpg", 1290, 860, "Påfågelsporten i stadspalatset", "Man i orange tröja och kvinna i blå klänning i en dörröppning omgiven av målade påfåglar i Jaipurs stadspalats"),
    },
    {
      ...S("Kväll i Jaipur: Nahargarh, middag och basar",
        "Be taxin köra upp till **Nahargarh Fort** en timme före solnedgången. Hela staden breder ut sig nedanför, och när lamporna tänds hörs trummor från templen. Vägen upp är krokig, så ät middag efteråt.",
        "Beställ **dal baati churma**, Rajasthans egen husmanskost med linser, bakade brödbollar och söt smulkaka. Laal maas är en lammgryta med mycket chili. Säg \"inte stark\" två gånger om du menar det.",
        "Marknaderna har öppet till åtta eller nio på kvällen. Många butiker håller stängt på söndagar, så lägg shoppingen en annan dag."
      ),
      photo: img("/guest-photos/hawa-mahal-jaipur-guests-golden-triangle-car-tour.jpg", 528, 580, "Fem vänner framför Hawa Mahal", "Fem kvinnor i färgglada långbyxor och kjolar framför den rosa fasaden på Hawa Mahal"),
    },
    S("Jaipur till Delhi: sista dagen",
      "Vägen norrut är bred men full av lastbilar. Flyger du hem samma kväll behöver du **minst elva timmar** från hotelldörren i Jaipur till avgång. Då finns det plats för lunch, köer vid Gurugram och tre timmar på flygplatsen.",
      "Vill du bryta resan? I **Neemrana** ligger ett fort från 1400-talet som har blivit hotell, med trädgårdar i flera våningar uppför berget. Det är ungefär halvvägs.",
      "Du kan också avsluta i Jaipur och flyga därifrån. Bilen ska då köras tom tillbaka till Delhi, och den kostnaden visar vi i offerten. Priser för bara den här vägen finns på [taxi mellan Delhi och Jaipur](/delhi-to-jaipur-cab)."
    ),
    S("Gyllene triangeln på 4 dagar: går det?",
      ol(
        "**Dag 1:** landa på morgonen, se ett monument i Delhi och sov tidigt.",
        "**Dag 2:** Agra med fortet på eftermiddagen.",
        "**Dag 3:** [Taj Mahal i gryningen](/sv-se/taxi-delhi-till-taj-mahal), sedan raka vägen till Jaipur med ett kort stopp.",
        "**Dag 4:** Amberfortet klockan åtta, Hawa Mahal från gatan och avfärd vid två."
      ),
      "Ja, men planen har inga marginaler. En försening av flyget, morgondimma eller en orolig mage kostar dig en hel stad. Den femte dagen lägger bara till 367 kronor i en sedan. Se detaljerna på [gyllene triangeln på 4 dagar](/golden-triangle-4-days).",
      "Tre dagar avråder vi från. Då blir det mest motorväg."
    ),
    S("Indien en vecka: gyllene triangeln med tigersafari",
      "Har du **en vecka i Indien** kan du lägga till **Ranthambore nationalpark**. Den ligger mellan Agra och Jaipur.",
      table(
        ["Dag", "Rutt", "Kvällen"],
        [
          ["1", "Delhi", "Tidig middag"],
          ["2", "Delhi till Agra", "Solnedgång vid floden"],
          ["3", "Agra till Ranthambore, cirka 270 km", "Lägereld på en lodge"],
          ["4", "Safari på morgonen och eftermiddagen", "Vila vid poolen"],
          ["5", "Ranthambore till Jaipur, cirka 180 km", "Takrestaurang"],
          ["6", "Jaipur", "Nahargarh"],
          ["7", "Jaipur till Delhi", "Nattflyg"],
        ]
      ),
      "**Tigrar i Indien** lever fritt, så ingen kan lova att du ser en. Två turer ger en rimlig chans. Du åker i parkens öppna bilar, och chauffören väntar vid lodgen. De viktigaste zonerna är stängda under regnperioden, från juli till september. Läs mer på [gyllene triangeln med Ranthambore](/golden-triangle-with-ranthambore-cab)."
    ),
    S("Indien 10 dagar eller 2 veckor: bygg ut triangeln",
      table(
        ["Tid", "Lägg till", "Så tar du dig dit"],
        [
          ["8 dagar", "[Varanasi](/golden-triangle-with-varanasi-cab) och Ganges", "Flyg eller tåg från Delhi"],
          ["8 dagar", "[Pushkar](/golden-triangle-with-pushkar-cab), helig sjö", "Samma taxi från Jaipur"],
          ["9 dagar", "[Amritsar](/golden-triangle-with-amritsar-cab), Gyllene templet", "Taxi eller flyg från Delhi"],
          ["10 dagar", "[Udaipur](/golden-triangle-with-udaipur-cab), sjöar och palats", "Samma taxi, flyg tillbaka"],
          ["12 dagar", "Goa, stränder", "Flyg från Jaipur eller Delhi"],
          ["14 dagar", "Jodhpur, Udaipur och öknen", "Samma taxi hela vägen"],
        ]
      ),
      "Vårt råd för **10 dagar i Indien** är triangeln och en plats till, inte tre. Varje nytt hotell tar en halv dag i packning och körning. Med **2 veckor i Indien** väljer du ett tema: [Rajasthan](/sv-se/rundresa-rajasthan-med-chauffor) för fort, bergen för yoga eller södern för bad."
    ),
    S("Andra städer i Indien: passar de in i rutten?",
      "Många som planerar sin första resa skriver en lista med tio **städer i Indien** och upptäcker sedan hur stort landet är. Så här förhåller sig några kända namn till triangeln:",
      table(
        ["Stad", "Från Delhi", "Vårt råd"],
        [
          ["Mumbai", "cirka 1 400 km", "Flyg. Egen resa eller sista stopp före hemfärden"],
          ["Kolkata", "cirka 1 500 km", "Flyg, bäst för den som har varit i Indien förut"],
          ["Bengaluru", "över 2 000 km", "Flyg, utgångspunkt för södra Indien"],
          ["Lucknow", "cirka 550 km", "Går med bil, särskilt för matälskare"],
          ["Chandigarh", "cirka 250 km", "Med bil, på väg mot bergen"],
          ["Rishikesh", "cirka 240 km", "Med bil, se [yoga och Himalaya med taxi](/sv-se/yogaresa-rishikesh-himalaya)"],
        ],
        "Avrundade vägavstånd."
      ),
      "Stryk hellre två städer än en vilodag. De flesta kommer ihåg samtalet med tehandlaren längre än det sjunde fortet."
    ),
    S("Vilken veckodag ska du starta?",
      "Taj Mahal håller stängt på fredagar, och det styr hela planen. Med femdagarsrutten står du där på morgonen dag tre:",
      table(
        ["Start i Delhi", "Taj Mahal", "Fungerar det?"],
        [
          ["Måndag eller tisdag", "Onsdag eller torsdag", "Ja, och det är lugnare än på helgen"],
          ["Onsdag", "Fredag", "**Nej.** Åk till Jaipur först"],
          ["Torsdag eller fredag", "Lördag eller söndag", "Ja, men räkna med många besökare"],
          ["Lördag eller söndag", "Måndag eller tisdag", "Ja, ett bra val"],
        ]
      ),
      "Kan du inte ändra datum? Vänd på slingan: Delhi, Jaipur, Agra, Delhi. Då blir Taj Mahal finalen. Nackdelen är att sista etappen mot flygplatsen börjar i Agra, där [vinterdimman](/sv-se/indien-vader-basta-tid) kan vara tät."
    ),
    S("Biljetter till monumenten i Delhi, Agra och Jaipur",
      table(
        ["Plats", "Utländsk vuxen", "I kronor"],
        [
          ["Humayuns grav", "₹600, på nätet ₹550", "68 kr / 62 kr"],
          ["Qutub Minar", "₹600, på nätet ₹550", "68 kr / 62 kr"],
          ["Taj Mahal med mausoleet", "₹1 300", "147 kr"],
          ["Agra Fort samma dag som Taj", "₹600", "68 kr"],
          ["Amberfortet", "₹1 000", "113 kr"],
          ["Hawa Mahal", "₹600", "68 kr"],
          ["Jantar Mantar, Jaipur", "₹600", "68 kr"],
          ["Nahargarh Fort", "₹600", "68 kr"],
          ["Statligt pass för Rajasthan, 10 dagar", "₹5 500", "621 kr"],
        ],
        "Delhi enligt ASI, Agra enligt tajmahal.gov.in. Jaipur enligt lokalpressens uppgifter om de priser som gäller från 1 januari 2026. Kontrollera före besöket."
      ),
      "Priserna i Jaipur höjdes kraftigt vid årsskiftet 2026, så äldre guideböcker stämmer inte. Statliga passet lönar sig bara om du ska se [många fort i Rajasthan](/sv-se/rundresa-rajasthan-med-chauffor). För Amber, Hawa Mahal och Jantar Mantar är enskilda biljetter billigare, ₹2 200 (248 kr) tillsammans.",
      "Stadspalatset ägs privat och har egen biljett. Alla åtta sevärdheterna i tabellen kostar ungefär 650 till 670 kronor per vuxen."
    ),
    S("Vad kostar hela resan? Budget för två personer",
      table(
        ["Post, fem dagar", "För två", "Per person"],
        [
          ["Sedan med chaufför", "1 834 kr", "917 kr"],
          ["Tullar, skatt och parkering", "350 till 500 kr", "175 till 250 kr"],
          ["Fyra nätter på bra mellanklasshotell", "2 000 till 3 600 kr", "1 000 till 1 800 kr"],
          ["Inträden", "1 000 till 1 300 kr", "500 till 650 kr"],
          ["Mat och dryck", "1 000 till 1 600 kr", "500 till 800 kr"],
          ["Guider, rikshor och dricks", "600 till 900 kr", "300 till 450 kr"],
          ["**Totalt i Indien**", "**6 784 till 9 734 kr**", "**3 392 till 4 867 kr**"],
        ],
        "Bara första raden är vårt pris. Resten är en grov uppskattning. Flyg, visum, vaccin och försäkring ingår inte."
      ),
      "Jämför gärna med en paketresa. Dra av hotellen från paketpriset och se vad som blir kvar för transporten. Vi säljer bara bilen och chauffören, så hotellen väljer du själv. Vad inresan kostar i kronor ser du under [e-visum och avgifter](/sv-se/visum-till-indien)."
    ),
    S("Taxi, tåg eller flyg i gyllene triangeln?",
      table(
        ["Färdsätt", "Bra för", "Tänk på"],
        [
          ["Taxi med chaufför", "Par, familjer, alla som vill stanna på vägen", "Trafiken in i Delhi"],
          ["Tåg", "Ensamresenärer med tid att boka", "Väskor, perronger och ny bil i varje stad"],
          ["Inrikesflyg", "Hopp till Udaipur eller Goa", "Agra har få avgångar"],
          ["Köra själv", "Ingen, enligt oss", "Vänstertrafik, kor och tutande lastbilar"],
        ]
      ),
      "Många blandar. Ta gärna ett snabbtåg på en av sträckorna för upplevelsens skull och låt cabben möta dig på stationen med väskorna. Säg till i förväg så planerar chauffören tiderna."
    ),
    S("Bästa tiden för gyllene triangeln 2027",
      table(
        ["Månad", "Dagstemperatur", "Omdöme"],
        [
          ["Januari", "18 till 22 grader", "Klart mitt på dagen, dimma på morgonen"],
          ["Februari och mars", "23 till 32 grader", "Bäst för svenskar, passar sportlovet"],
          ["April till juni", "36 till 43 grader", "Endast för den som tål hetta"],
          ["Juli till september", "32 till 35 grader", "Skurar, grönt och få turister"],
          ["Oktober och november", "26 till 34 grader", "Torrt och fint, men sämre luft i Delhi"],
          ["December", "20 till 24 grader", "Högsäsong och dyrare hotell"],
        ],
        "Ungefärliga värden för de tre städerna."
      ),
      "Har du astma ska du se upp med luften i Delhi från slutet av oktober till början av januari. Tillbringa då färre nätter i huvudstaden och fler i Jaipur, där den brukar vara bättre. Ta med ett munskydd av god kvalitet. Temperatur och regn för varje månad visar guiden [taxi från Delhi efter väder](/sv-se/indien-vader-basta-tid)."
    ),
    S("Holi 2027 och Diwali 2027 i gyllene triangeln",
      "**Holi 2027** firas måndagen den 22 mars. Folk kastar färgpulver på varandra hela förmiddagen, och taxibilar och butiker står still till tidig eftermiddag. Boka ett hotell som ordnar eget firande, ta på gamla kläder och smörj in håret med olja.",
      "**Diwali 2027** infaller fredagen den 29 oktober. I Jaipur tävlar gatorna om vem som har vackrast belysning. Smällarna håller på till långt efter midnatt, så öronproppar är bra att ha. Res inte mellan städerna just den dagen.",
      "Båda högtiderna följer månen, och det exakta datumet bekräftas närmare. Hotellen höjer priserna, så boka fyra månader i förväg."
    ),
    S("Shopping i Indien: vad är värt att köpa?",
      ul(
        "**Handtryckt bomull** från Jaipur. Titta på baksidan: äkta tryck har små ojämnheter.",
        "**Blått keramikgods**, Jaipurs egen specialitet. Be om bubbelplast.",
        "**Kryddor och te** från gamla Delhi, helst förseglade.",
        "**Läderskor** med spetsig tå. Köp en halv storlek större.",
        "**Silver och stenar** bara i butiker med kvitto och stämpel."
      ),
      "Börja på ungefär halva första priset och le. Säger någon att smycken går att sälja vidare med vinst i Sverige är det ett känt bedrägeri. Gå därifrån.",
      "Tänk också på att butiker ofta betalar provision för gäster. Vill du slippa sådana stopp räcker det att nämna det för chauffören första dagen."
    ),
    S("Fem vanliga misstag i gyllene triangeln",
      ol(
        "**Att landa på natten och åka till Agra samma morgon.** Du ser världens vackraste grav genom halvslutna ögon.",
        "**Att bara sova en natt i Jaipur.** Då hinner du med fortet men inte staden.",
        "**Att lita på kartappens körtid.** Lägg till en timme för lunch och en halvtimme för infarten till varje stad.",
        "**Att spara Delhi till sist utan marginal.** [Planera flygplatsen först](/sv-se/taxi-delhi-flygplats) och sevärdheterna sedan.",
        "**Att boka billigast möjliga cab på gatan.** Kontrollera att bilen har gul skylt för yrkestrafik och att priset är skriftligt."
      ),
      "Det sjätte misstaget är att packa för mycket. Tvätt på hotellet kostar lite och är klar till nästa kväll."
    ),
    S("Hotell längs rutten: bra områden",
      table(
        ["Stad", "Område", "Varför"],
        [
          ["Delhi", "Södra Delhi eller Aerocity", "Lätt att nå motorvägen eller flyget"],
          ["Agra", "Fatehabad Road", "Pool och parkering nära Taj Mahal"],
          ["Jaipur", "Bani Park eller Civil Lines", "Gamla herrgårdar på lugna gator"],
        ]
      ),
      "I Jaipur är en **haveli**, ett gammalt köpmanshus med innergård, ofta roligare än ett kedjehotell och kostar inte mer. Fråga om värmare på rummet i december och januari. Nätterna kan gå ner mot sju grader, och husen är byggda för att hålla sig svala.",
      "Boka två nätter i Jaipur och en i Agra. Kvällen före hemresan är Aerocity praktiskt, för då har du bara några minuter till terminalen."
    ),
    S("Tips inför din första resa till Indien",
      ol(
        "Vila första eftermiddagen. Tidsskillnaden är tre och en halv timme på sommaren och fyra och en halv på vintern.",
        "Ta ut rupier i en bankautomat på flygplatsen. Små sedlar behövs varje dag.",
        "Skaffa ett indiskt SIM-kort eller e-sim, så når du chauffören.",
        "Drick vatten från förseglad flaska och hoppa över is på gatan.",
        "Ha en sjal till hands. Den duger mot sol, kall luft från fläkten och i tempel.",
        "Säg nej en gång till påstridiga försäljare och gå vidare."
      ),
      "Ansök om visum minst två veckor i förväg. Frågorna i formuläret går vi igenom i guiden [visum till Indien för svenskar](/sv-se/visum-till-indien)."
    ),
    S("Gyllene triangeln med barn eller som ensam resenär",
      h3("Familjer"),
      "Välj en Ertiga eller Crysta och räkna med ett stopp varannan timme. Barn brukar minnas aporna, trappbrunnen och poolen bättre än palatsen. Lägg därför badet efter lunch varje dag. Bilbarnstol tar ni med hemifrån.",
      h3("Du som reser själv"),
      "Samma chaufför hela vägen gör att du slipper börja om med en främling i varje stad. Dela din position med någon hemma, sitt i baksätet och ät gärna middag på hotellet första kvällen. Kvinnor som reser ensamma väljer ofta hotell med reception som är bemannad dygnet runt.",
      "Den lägsta dagskostnaden får du med en [sedan för gyllene triangeln](/golden-triangle-sedan-taxi)."
    ),
    S("Chauffören under resan",
      "[Chauffören hämtar vid hotellet](/sv-se/private-car-with-driver-delhi-india), sköter tullar och parkering och står redo när du ringer. Engelskan räcker för klockslag, mat och toaletter. För historien bakom monumenten anlitar du en licensierad guide på plats, gärna i Agra och vid Amberfortet.",
      "Mat och husrum för chauffören ingår i dagpriset. Räkna med åtta till tio arbetstimmar per dag. Dricks är inget krav. Är du nöjd är ₹300 till ₹500 (34 till 56 kr) om dagen uppskattat, helst i ett kuvert vid avskedet."
    ),
    S("Boka taxi för gyllene triangeln",
      "Skicka fem uppgifter på [WhatsApp](" + WA + "): ankomstdag, avresedag, antal personer, antal stora väskor och om du vill lägga till en stad. Du behöver inte ha bokat hotellen ännu.",
      "Vi kontrollerar att fredagen inte hamnar på Taj Mahal, föreslår bil och skickar ett skriftligt pris i rupier. Bokningen gäller när 15 % är betalt. Kvällen innan får du namn och telefonnummer till chauffören.",
      "Fler varianter med bilder finns på vår engelska översikt över [taxi i gyllene triangeln](/golden-triangle-taxi)."
    ),
  ],
  faqs: [
    Q("Vilka städer ingår i gyllene triangeln?", "Delhi, Agra och Jaipur i norra Indien."),
    Q("Hur många dagar behöver man för gyllene triangeln?", "Fem dagar är lagom. Fyra går om allt klaffar, och med sju hinner du även se tigerreservatet Ranthambore."),
    Q("Hur lång är gyllene triangeln i kilometer?", "Mellan 720 och 750 km, beroende på vägval och omvägar."),
    Q("Vad kostar det per dag med chaufför?", "Från 367 kronor i en sedan. Ertiga ligger på 451 och Crysta på 508 kronor om dagen."),
    Q("Ingår hotell i priset?", "Nej, du bokar hotellen själv. Chaufförens boende är däremot inräknat."),
    Q("Är gyllene triangeln i Indien samma som i Thailand?", "Nej. Den thailändska ligger vid gränsen mot Laos och Myanmar. Den indiska är en resrutt mellan tre städer."),
    Q("Vad är bäst, Agra eller Jaipur?", "Agra har de största monumenten, Jaipur har mer att göra. En natt i Agra och två i Jaipur är en bra fördelning."),
    Q("Hur långt är det mellan Delhi och Jaipur?", "270 till 280 km. Med taxi tar det fem till sex timmar."),
    Q("Kan man åka Delhi till Jaipur över dagen?", "Det går, men du sitter i bilen i minst tio timmar. Sov hellre en natt."),
    Q("Varför heter Jaipur den rosa staden?", "Gamla stan målades rosa 1876 inför ett kungligt besök och har behållit färgen sedan dess."),
    Q("När öppnar Amberfortet?", "Vid åttatiden på morgonen. Kom då, innan grupperna och värmen."),
    Q("Ska man rida elefant upp till Amber?", "Vi avråder av hänsyn till djuren. Promenaden tar en kvart, och det finns jeepar."),
    Q("Får man gå in i Hawa Mahal?", "Ja. Det finns trappor och ramper till de övre våningarna, men själva fasaden ser man bäst från gatan."),
    Q("Vilken bil passar två personer?", "En sedan. Har ni mycket bagage eller långa ben är en Ertiga skönare."),
    Q("Kan jag börja direkt på flygplatsen?", "Ja. Chauffören väntar i ankomsthallen och kör dig till hotellet i Delhi eller vidare mot Agra."),
    Q("Kan resan sluta i Jaipur?", "Ja, men återkörningen till Delhi räknas in eftersom bilen åker tom."),
    Q("Är vägarna bra?", "Ja, det mesta är motorväg eller bred landsväg. Efter regn kan det finnas gupp på småvägarna till Abhaneri."),
    Q("Är det säkert att resa i gyllene triangeln?", "Det är Indiens mest besökta rutt, och de flesta resor går bra. Se upp för småstölder i trängsel och läs Utrikesdepartementets råd innan du åker."),
    Q("Vilka kläder passar?", "Tunna plagg som täcker axlar och knän, och en tröja för vinterkvällarna. Lätta skor som går att ta av vid moskéer."),
    Q("Kan vi ändra rutten under resan?", "Ja, om bilen hinner. Extra kilometer och dagar räknas enligt prislistan."),
    Q("Hur tidigt ska jag boka?", "Fyra till sex veckor före räcker oftast. Runt Diwali och jul är tre till fyra månader säkrare."),
    Q("Behöver jag en guide?", "Inte överallt. En lokal guide är mest värd pengarna i Agra Fort, Amberfortet och gamla Delhi."),
  ],
}
