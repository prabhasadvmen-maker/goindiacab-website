import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, ul, HUB, WA, img, type SePage } from "./shared"

// Climate figures, rounded: India Meteorological Department normals 1991–2020 (Safdarjung for Delhi) as listed on Wikipedia, read 31 December 2026. Udaipur, Kochi, Shimla and Leh: same source as chCluster/wetter.ts.
// Monsoon: IMD normal dates (Kerala 1 June, Delhi 27 June, full withdrawal 15 October). Swedish school breaks: usual week numbers, set by each municipality.
// Fares: 250 km a day x published rate + ₹500 (3,250 / 4,000 / 4,500). 1 SEK = ₹8.86. Festival dates 2027: Holi 22 March (some calendars 23), Diwali 29 October.
// Keywords: Keyword Planner, location Sweden, December 2026. indien väder, delhi väder, goa väder 100 to 1k; bästa tiden att åka till indien, monsun indien, indien temperatur, väder indien januari, kerala väder, packlista indien, luftföroreningar delhi 10 to 100. Google Suggest Sweden: indien väder + november, januari, februari, mars, december, juni, juli.
export const vader: SePage = {
  slug: "indien-vader-basta-tid",
  navTitle: "Taxi i Indien efter väder",
  navNote: "Cab från Delhi varje månad 2027: pris, rutt, väder och bästa tid att åka",
  metaTitle: "Taxi och cab från Delhi 2027: Indien väder och bästa tid",
  metaDescription: "Boka taxi från Delhi efter vädret i Indien 2027. Cab med chaufför från 367 kr per dag, priser för alla bilar och bästa rutt varje månad.",
  h1: "Taxi och cab från Delhi 2027",
  h1Tagline: "Indien väder och bästa tid",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "taxi från delhi",
  ctaHeading: "Boka cab från Delhi för din månad",
  intro: "Boka **taxi från Delhi** med egen chaufför och få en rutt som passar **vädret i Indien** just när du reser. Bilen hämtar dig på flygplatsen eller hotellet, kör till Agra, Jaipur, Rajasthan eller bergen och väntar medan du ser dig om. En **cab** kostar från ₹3 250 (367 kr) per dag, med samma kilometerpris i januari som i juli.",
  heroPoints: [
    "**Sedan med chaufför:** från ₹3 250 (367 kr) per dag, 250 km ingår",
    "**Taxi Delhi till Agra:** från ₹4 284 (484 kr), tur och retur ₹6 048 (683 kr)",
    "**Bilar:** sedan, Ertiga, Innova Crysta och minibuss, alla med luftkonditionering",
    "**Bästa tid:** oktober till mars för Agra och Jaipur, april till juni för bergen",
    "**Hämtning:** Delhi flygplats, hotell eller station, dygnet runt",
  ],
  quick: {
    q: "Vad kostar taxi från Delhi, och när är bästa tiden att åka?",
    a: "En **cab med chaufför kostar från ₹3 250 (367 kr) per dag** med sedan, ₹4 000 (451 kr) med Ertiga och ₹4 500 (508 kr) med Innova Crysta, för hela bilen och 250 km. Priset är detsamma hela 2027. **Bästa tiden är oktober till mars** för Agra, Jaipur och Rajasthan och april till juni för Shimla och Manali. Tullar, parkering, delstatsskatt och GST tillkommer.",
  },
  hero: img("/jp/visitor-pool-taj-mahal.webp", 1400, 933, "Klar himmel över Taj Mahal i Agra", "Kvinna i mönstrad klänning och solglasögon vid vattenspegeln framför Taj Mahal under blå himmel"),
  sections: [
    S("Taxi från Delhi varje månad: rutt och pris",
      "De flesta har redan sin semester bestämd när de börjar läsa om väder. Börja därför med månaden och låt den välja rutt åt dig. Priserna gäller en sedan för två personer:",
      table(
        ["Du är ledig i", "Kör hit från Delhi", "Dagar", "Taxi, sedan"],
        [
          ["Januari", "Jaipur, Pushkar och Udaipur, söder om dimman", "7", "₹22 750 (2 568 kr)"],
          ["Februari", "Agra, Ranthambore och Jaipur", "6", "₹19 500 (2 201 kr)"],
          ["Mars", "Agra och Jaipur, bergen i slutet av månaden", "5", "₹16 250 (1 834 kr)"],
          ["April till juni", "Shimla och Manali", "7", "₹22 750 (2 568 kr)"],
          ["Juli och augusti", "Jaipur, Bundi och Udaipur", "8", "₹26 000 (2 935 kr)"],
          ["September", "Udaipur, sedan Agra", "8", "₹26 000 (2 935 kr)"],
          ["Oktober", "Rishikesh, därefter Agra", "6", "₹19 500 (2 201 kr)"],
          ["November", "Hela Rajasthan", "14", "₹45 500 (5 135 kr)"],
          ["December", "Jodhpur och Jaisalmer", "10", "₹32 500 (3 668 kr)"],
        ],
        "250 km per dag och chaufförens dagpenning ingår. Vägtullar, parkering, delstatsskatt och GST tillkommer."
      ),
      "Är du flexibel med datumen? Välj februari eller november. Då behöver du nästan ingen plan B, och bilen kan starta vilken tid du vill."
    ),
    S("Prislista 2027 för cab med chaufför",
      "**Vår taxa per kilometer är densamma i januari som i juli.** Det som stiger i högsäsong är hotellen och flyget. Bilarna tar däremot slut, framför allt runt jul, nyår och Diwali. Hela listan för 2027 ser ut så här:",
      fleetTable("sv", [4, 8], "Pris per fordon under hela 2027, omräknat med ₹8,86 per krona. Dagspriset bygger på 250 km och ₹500 till chaufförens mat och sovplats."),
      "Vädret kan ändå påverka slutsumman. Blir ni kvar en extra natt på grund av jordskred eller dimma tillkommer en dag. Fråga redan i offerten hur en sådan dag räknas, så vet ni det innan ni står där."
    ),
    S("Det här ingår i din taxi från Delhi",
      "Du hyr hela bilen, inte en plats i den. Offerten är skriftlig och delar upp kostnaden så att du ser vad som är vad.",
      table(
        ["Del av resan", "I dagspriset?", "Så fungerar det"],
        [
          ["Bil med luftkonditionering", "Ja", "Modellen står i bekräftelsen"],
          ["Chaufför och bränsle", "Ja", "Samma förare följer normalt med hela rutten"],
          ["250 km per dag", "Ja", "Räknas ihop över hela resan. Fler kilometer debiteras per km"],
          ["Chaufförens mat och sovplats", "Ja", "₹500 per dag, redan inräknat"],
          ["Väntetid vid sevärdheter", "Ja", "Bilen står kvar med väskorna under dagen"],
          ["Tullar, parkering, delstatsskatt, GST", "Nej", "Egna rader i offerten"],
        ]
      ),
      "Du bestämmer när bilen startar och var den stannar. Vill du ha en tidigare start för att slippa hettan, eller en senare för att dimman ska lätta, säger du till kvällen före."
    ),
    S("Boka cab från Delhi på WhatsApp",
      ol(
        "Skicka datum eller månad, antal personer, väskor och platser på [WhatsApp](" + WA + ").",
        "Få en rutt som passar vädret, ett förslag på bil och ett skriftligt pris.",
        "Betala 15 % i förskott, så är taxin reserverad.",
        "Före start kommer chaufförens namn, telefonnummer och bilens nummer."
      ),
      "Alla hotell behöver inte vara klara. Det räcker att vi vet var första hämtningen är.",
      table(
        ["Du reser", "Boka bil senast"],
        [
          ["November, Diwali, jul och nyår", "Omkring 3 månader före"],
          ["Sportlov och påsk", "4 till 6 veckor före"],
          ["Övrig tid", "1 till 2 veckor före"],
        ]
      ),
      "Slår vädret om under resan går det ofta att byta ordning på stoppen. Prata med chauffören och kontoret så tidigt du kan. Hur en resa fungerar från hämtning till avsked läser du på sidan om [taxi i Indien med privat chaufför](" + HUB + "). Är ni fler än sju finns [minibuss för gruppresor](/sv-se/gruppresa-indien-minibuss), och vill du bara till Agra räcker guiden [taxi Delhi till Taj Mahal](/sv-se/taxi-delhi-till-taj-mahal)."
    ),
    S("Taxi Delhi till Agra, Jaipur, Rishikesh och Shimla",
      "Ska du bara åka en sträcka behöver du inget dagspris. Här är våra vanligaste resor med sedan och den tid på året då vägen är som bäst:",
      table(
        ["Taxi från Delhi till", "Enkel resa, sedan", "Körtid", "Bästa månader"],
        [
          ["Agra", "från ₹4 284 (484 kr)", "4 timmar", "Oktober till mars"],
          ["Jaipur", "₹3 500 till ₹5 000 (395 till 564 kr)", "5 till 6 timmar", "Oktober till mars"],
          ["Chandigarh", "från ₹3 000 (339 kr)", "5 timmar", "Hela året, sent på dagen vid dimma"],
          ["Rishikesh", "₹5 000 till ₹6 500 (564 till 734 kr)", "4 till 6 timmar", "Mars, oktober och november"],
          ["Amritsar", "₹8 896 (1 004 kr)", "7 till 8 timmar", "Februari, mars och november"],
          ["Shimla", "på förfrågan", "8 till 9 timmar", "April till juni, oktober"],
        ],
        "Pris för hela bilen. Vägtullar, parkering, delstatsskatt och GST tillkommer."
      ),
      "Till Agra och tillbaka samma dag kostar sedan ₹6 048 (683 kr), Ertiga ₹7 371 (832 kr) och Innova Crysta ₹9 576 (1 081 kr). Ska ni sova en natt eller fortsätta till nästa stad blir dagspriset nästan alltid bättre."
    ),
    {
      ...S("Sedan, Ertiga eller Innova Crysta efter årstid",
        "Alla våra bilar har luftkonditionering, men behoven skiljer sig mellan årstiderna.",
        ul(
          "**Torr vinter på slätten:** en sedan räcker gott för två. Vägarna är jämna och väskorna innehåller mest tunna plagg.",
          "**Maj och juni:** välj Ertiga eller Innova Crysta om ni är tre eller fler. Egna luftutsläpp bak gör stor skillnad när plåten är 60 grader varm.",
          "**Regnperioden:** högre markfrigång är värdefull där vattnet samlas. Crysta är tryggast.",
          "**Snö i Shimla eller Manali:** räkna med att sista biten kan behöva köras med lokal bil med kedjor."
        ),
        "En vana att ta efter: be chauffören starta bilen fem minuter innan ni kliver ut från ett monument i maj. Ett kort meddelande räcker, så är kupén sval när ni kommer."
      ),
      photo: img("/guest-photos/family-with-white-innova-crysta-in-pine-forest.jpg", 1600, 1200, "Paus i tallskogen på väg mot bergen", "Familj med liten flicka på motorhuven till en vit Toyota Innova Crysta bland höga tallar"),
    },
    S("Taxi i Delhi per timme och Delhi väder",
      "För en dag i huvudstaden bokar du **taxi i Delhi** med chaufför i 8 timmar och 80 km. Sedan kostar ₹2 000 (226 kr), Ertiga ₹2 500 (282 kr) och Innova Crysta ₹3 500 (395 kr). Bilen följer med från plats till plats, vilket är skönt både i 40 graders värme och i skyfall. Fler paket finns på sidan om [cab i Delhi](/cab-service-in-delhi).",
      "Så här ser **Delhi väder** ut i genomsnitt. Agra ligger mycket nära samma värden, eftersom båda städerna ligger på samma slätt.",
      table(
        ["Månad", "Dag", "Natt", "Regn", "Regndagar"],
        [
          ["Januari", "20°", "8°", "19 mm", "2"],
          ["Februari", "24°", "11°", "21 mm", "2"],
          ["Mars", "30°", "16°", "17 mm", "2"],
          ["April", "37°", "21°", "16 mm", "1"],
          ["Maj", "40°", "26°", "31 mm", "3"],
          ["Juni", "39°", "28°", "74 mm", "5"],
          ["Juli", "36°", "28°", "210 mm", "10"],
          ["Augusti", "34°", "27°", "233 mm", "10"],
          ["September", "34°", "25°", "124 mm", "6"],
          ["Oktober", "33°", "20°", "15 mm", "1"],
          ["November", "28°", "13°", "6 mm", "0"],
          ["December", "23°", "8°", "8 mm", "1"],
        ],
        "Avrundade medelvärden för 1991 till 2020 från Indiens vädertjänst IMD, mätta vid Safdarjung i New Delhi."
      ),
      "Titta på skillnaden mellan dag och natt. I november är den 15 grader. Det förklarar varför samma person kan frysa på väg till frukosten och leta skugga två timmar senare. Medelvärden döljer också ytterligheterna: enskilda dagar i maj kan nå 45 grader."
    ),
    S("Hämtning på Delhi flygplats i dimma, hetta och regn",
      "Många plan från Europa landar mitt i natten. Chauffören utgår från ditt flightnummer och den verkliga landningstiden, så en försening på grund av dimma behöver du inte ringa om. Byter du däremot flight måste vi få det nya numret.",
      ul(
        "**December och januari:** ha jackan i handbagaget. Ska du direkt till Agra startar bilen när sikten är bra nog.",
        "**Maj och juni:** be om att luftkonditioneringen är på innan väskorna lastas.",
        "**Juli till september:** räkna med längre körtid in till stan efter ett skyfall."
      ),
      "Priser, mötesplats och körtider till hotellen finns på sidan [taxi från Delhi flygplats](/sv-se/taxi-delhi-flygplats)."
    ),
    {
      ...S("Januari: taxi till Rajasthan, bort från dimman",
        "**Vårt förslag:** cab från Delhi till Jaipur, Pushkar och Udaipur i sju dagar. Sedan kostar ₹22 750 (2 568 kr) och Innova Crysta ₹31 500 (3 555 kr).",
        "**Väder i Indien i januari** är svalt i norr och perfekt badväder i söder. I Delhi är det i snitt 20 grader på dagen och 8 på natten. Hotellen saknar ofta värme, så be om ett element och en extra filt när du checkar in.",
        "Den stora frågan är **dimman**. Den lägger sig efter midnatt mellan Delhi, Agra och Varanasi och kan ligga kvar till elva. Vi kör inte ut på motorvägen förrän sikten räcker. Planera därför bara ett besök på förmiddagen och resten efter lunch.",
        "Tröttnar du på kylan är svaret att åka åt sydväst. I Udaipur är det 25 grader på eftermiddagen, och dimma är sällsynt. Kring den 14 januari fylls himlen över Jaipur av pappersdrakar, och den 26 januari är delar av centrala Delhi avstängda för nationaldagsparaden."
      ),
      photo: img("/tour-photos/ranthambore-tiger-by-misty-lake-and-ruined-pavilion.jpg", 554, 554, "Vintermorgon med dis över sjön", "Tiger som går längs stranden av en dimmig sjö med ett träd och en ruin som speglas i vattnet"),
    },
    S("Februari och sportlov: cab till Agra och Jaipur",
      "**Vårt förslag:** fem dagar med taxi till Agra och Jaipur för ₹16 250 (1 834 kr) med sedan, eller ₹20 000 (2 257 kr) med Ertiga för familjen.",
      "**Indien väder i februari** ligger nära en fin svensk junidag: 24 grader i Delhi, 26 i Jaipur och svala nätter. Dimman lättar från vecka till vecka, och risken för regn är liten.",
      "Det är dessutom **sportlov**. Göteborg har normalt vecka 7, Skåne vecka 8, Stockholm vecka 9 och Norrland vecka 10. Under 2027 motsvarar det 15 februari till 14 mars. Då är blombäddarna i Delhis parker som finast och safariparkerna öppna.",
      "**Ramadan** infaller 2027 ungefär 8 februari till 9 mars. Det märks främst i de muslimska kvarteren i Old Delhi, där gatorna fylls av matstånd efter solnedgången. Restauranger och monument håller öppet som vanligt på annat håll. För en vecka med familjen passar [gyllene triangeln med taxi](/sv-se/gyllene-triangeln-taxi) bäst."
    ),
    {
      ...S("Taxi i mars, Holi och påsk",
        "**Vårt förslag:** Agra och Rishikesh i sex dagar. En sedan med chaufför kostar ₹19 500 (2 201 kr), en Innova Crysta ₹27 000 (3 047 kr).",
        "Den första mars räcker en tunn tröja på kvällen. Den sista mars letar alla efter skugga. Snittet i Delhi är 30 grader, men skillnaden mellan första och sista veckan är stor. **Indien väder i mars** är alltså två saker, så åk helst före den 20.",
        "Färgfesten **Holi** firas den 22 mars 2027 enligt de flesta kalendrar, i några delstater dagen efter. Fram till ungefär klockan 14 kastas färg överallt och få taxibilar är ute. Vi rekommenderar att du inte byter stad den dagen. Klä dig i något du kan slänga, smörj in håret med olja och fira hos hotellet eller en familj.",
        "**Påsken** ligger tidigt 2027, med påskdagen den 28 mars. Låt då resan börja i Agra och Jaipur och sluta uppe i Rishikesh, där kvällarna fortfarande är svala."
      ),
      photo: img("/fr/voyageurs-fete-holi-inde.webp", 455, 673, "Holi firas i mars", "Två leende resenärer täckta av rosa och gult färgpulver håller upp varsin färgad kruka på en Holifest"),
    },
    S("Cab från Delhi i april, maj och juni",
      "**Vårt förslag:** taxi till Shimla och Manali i sju dagar. Ertiga kostar ₹28 000 (3 160 kr) och Innova Crysta ₹31 500 (3 555 kr).",
      "Nu blir slätten en ugn. Delhi har 37 grader i april och runt 40 i både maj och juni. Den torra vinden kallas loo och känns som en hårtork i ansiktet. Barn, äldre och hjärtsjuka bör inte gå på sevärdheter mitt på dagen.",
      "Måste du vara i Agra just då finns ett sätt:",
      ol(
        "Kör till Agra på eftermiddagen i sval bil och ät middag på hotellet.",
        "Stå vid porten till [Taj Mahal](/sv-se/taxi-delhi-till-taj-mahal) när den öppnar strax före soluppgången.",
        "Var tillbaka vid poolen klockan nio.",
        "Fortsätt vidare efter klockan 16."
      ),
      "Annars vänder du bilen mot norr. Det officiella e-visumet på 30 dagar är billigast för den som anländer i april till juni, och på 2 000 meters höjd är vädret som bäst just då. Reglerna finns i guiden till [visum till Indien](/sv-se/visum-till-indien)."
    ),
    {
      ...S("Taxi till Shimla, Manali och Dharamshala",
        "**Bergen i norra Indien** har två bra perioder: april till mitten av juni och slutet av september till november. Där emellan regnar det kraftigt, och på vintern snöar det.",
        table(
          ["Månad", "Shimla på dagen", "Hur är vägen?"],
          [
            ["Januari", "9°", "Snö möjlig, starta sent på morgonen"],
            ["April", "20°", "Torr och fin"],
            ["Maj", "23°", "Bra, men köer på helger"],
            ["Juli", "21°", "Risk för jordskred"],
            ["Oktober", "19°", "Torr, klar utsikt mot snötopparna"],
          ],
          "Ungefärliga dagstemperaturer på 2 200 meters höjd."
        ),
        "Vill barnen se snö är slutet av december till februari den bästa chansen, men den går inte att lova. Åk upp en vardag. Indiska familjer flyr också värmen, och en lördag i maj kan sista milen till Shimla ta två timmar. Rutterna finns på sidorna [Delhi till Shimla](/delhi-to-shimla-cab) och [Delhi till Manali](/delhi-to-manali-cab)."
      ),
      photo: img("/tour-photos/manali-snow-valley-with-visitors-and-mountains.jpg", 738, 414, "Snö i dalen nära Manali", "Många besökare på ett snötäckt fält i en dal nära Manali med vita bergstoppar bakom"),
    },
    S("Monsun i Indien: när kör taxin som vanligt?",
      "Taxin går även under regnperioden. Det är rutten som ändras: på slätten och i Rajasthan kör vi som vanligt, i bergen bara när vägen är säker.",
      "**Monsunen i Indien** når Kerala omkring den 1 juni och Delhi omkring den 27 juni. Den drar sig tillbaka från nordväst i andra halvan av september och har lämnat hela landet i mitten av oktober. Så ser normalåret ut enligt vädertjänsten IMD. Enskilda år kan skilja sig med en vecka eller två.",
      table(
        ["Plats", "Regnet kommer", "Regnet slutar"],
        [
          ["Kerala", "Kring 1 juni", "Juli lugnare, ny regntid i oktober och november"],
          ["Mumbai och Goa", "Första halvan av juni", "Början av oktober"],
          ["Delhi och Agra", "Slutet av juni", "Slutet av september"],
          ["Jaipur och Udaipur", "Slutet av juni", "Andra halvan av september"],
          ["Himalayas sydsida", "Slutet av juni", "Slutet av september"],
        ]
      ),
      "**Regnar det hela dagen?** Sällan i norr. Delhi har tio regndagar i juli och lika många i augusti. Oftast öser det ner i en timme, gatorna blir floder och sedan kommer solen fram. Fuktigheten är jobbigare än själva regnet, för kläderna torkar aldrig riktigt."
    ),
    {
      ...S("Sommarlov i juli och augusti: taxi till Udaipur",
        "**Vårt förslag:** åtta dagar med cab genom Jaipur, Bundi och Udaipur. Sedan ₹26 000 (2 935 kr), Ertiga ₹32 000 (3 612 kr).",
        "Sommaren fungerar om du väljer rätt del av landet. Många svenskar kan bara åka i **juli** eller början av **augusti**, och då är **Rajasthan** ett bättre val än sitt rykte. Kullarna runt Udaipur och Bundi är gröna, sjöarna fylls på och hotellen sänker priserna.",
        ul(
          "**Bra:** Jaipur, Pushkar, Udaipur och Jodhpur. Lagom regn och kort väg till tak över huvudet.",
          "**Går an:** Delhi och Agra, med sevärdheter före elva och efter sexton.",
          "**Undvik:** Shimla, Manali och vägarna norr om Rishikesh. Jordskred kan stänga dem i dagar.",
          "**Glöm:** bad i Goa. Havet är livsfarligt och strandcaféerna är nedmonterade."
        ),
        "Räkna med 33 till 36 grader och hög luftfuktighet. Boka hotell med pool, och packa sandaler som tål vatten. Parkerna i Ranthambore håller sina bästa zoner stängda från juli till september, så spara tigern till en annan gång."
      ),
      photo: img("/tour-photos/amber-fort-jaipur-two-travellers-by-maota-lake.jpg", 1400, 788, "Gröna kullar runt Amber Fort", "Två kvinnor vid räcket till sjön Maota med Amber Fort och gröna kullar bakom sig under molnig himmel"),
    },
    S("Så kör våra chaufförer i dimma, hetta och skyfall",
      "En väderapp säger om det regnar. Den säger inte om det går att köra. Det här är våra egna rutiner:",
      table(
        ["Läge", "Vad chauffören gör", "Vad du kan göra"],
        [
          ["Tät dimma", "Väntar på sikt, kör med lägre fart", "Lägg inget viktigt före lunch"],
          ["Över 42 grader", "Kör tidigt och sent, vilar mitt på dagen", "Ha två liter vatten per person i bilen"],
          ["Skyfall i stan", "Undviker vägportar som svämmar över", "Räkna med dubbel körtid"],
          ["Regn i bergen", "Kör bara i dagsljus, kollar vägen med lokala förare", "Ha en natt i reserv"],
          ["Snö", "Stannar där kedjor krävs", "Byt till lokal bil sista biten"],
        ]
      ),
      "Säger chauffören att ni ska vänta en timme är det inte lathet. Han tänker på den som kör lastbil utan baklyktor framför er. En sen start kostar mindre än en natt på en vägren."
    ),
    S("September och oktober med bil och chaufför",
      "**Vårt förslag:** [taxi till Rishikesh](/sv-se/yogaresa-rishikesh-himalaya) och sedan Agra i sex dagar, ₹19 500 (2 201 kr) med sedan. I september byter du Rishikesh mot Udaipur.",
      "I **september** regnar det fortfarande ibland, men landet är som grönast och det är lätt att få rum. Kom efter den femtonde om du kan. Delhi har då 34 grader och bara några enstaka skurar.",
      "I **oktober** är regnet över. Dagarna är varma med 33 grader i Delhi och 34 i Jaipur, men kvällarna är behagliga. Bergen visar sina klaraste vyer på hela året. Den här månaden är vårt förslag till den som fryser lätt och vill bada i hotellpoolen på eftermiddagen.",
      "Dussehra firas den 9 oktober 2027 med stora eldar där en papperskung bränns, och **Diwali** infaller den 29 oktober. Räkna med köer på vägarna två dagar före Diwali. Själva kvällen är vacker men bullrig, och röken ligger kvar till nästa dag."
    ),
    {
      ...S("November och höstlov: Rajasthan med taxi",
        "**Vårt förslag:** hela Rajasthan med [egen chaufför](/sv-se/private-car-with-driver-delhi-india) i 14 dagar. Sedan ₹45 500 (5 135 kr), Innova Crysta ₹63 000 (7 111 kr).",
        "**Indien väder i november** är torrt, soligt och varmt utan att vara hett. Delhi har 28 grader, Jaipur 30, och kvällarna kräver bara en tröja. Vecka 44 börjar den 1 november 2027, alltså direkt efter Diwali, så **höstlovet** hamnar mitt i den finaste tiden.",
        "Haken är luften i huvudstaden. Rök från fälten, fyrverkerier och stillastående väder gör att Delhi ofta får dimgrå himmel de första veckorna. Lösningen är enkel: sov en natt och låt taxin gå vidare. Redan i Jaipur är det i regel bättre.",
        "I november hålls också kamelmarknaden i Pushkar, normalt dagarna före fullmånen som 2027 infaller i mitten av månaden. För två veckor med fort, öken och sjöar finns en färdig plan i guiden till [rundresa i Rajasthan](/sv-se/rundresa-rajasthan-med-chauffor)."
      ),
      photo: img("/tour-photos/hawa-mahal-jaipur-pink-facade.jpg", 1400, 1000, "Hawa Mahal i klart höstljus", "Hawa Mahals rosa fasad i Jaipur med hundratals små fönster sedd snett underifrån"),
    },
    S("Cab i december: jul och nyår i Rajasthan",
      "**Vårt förslag:** tio dagar till [Jodhpur och Jaisalmer](/sv-se/rundresa-rajasthan-med-chauffor). Sedan kostar ₹32 500 (3 668 kr) och Innova Crysta ₹45 000 (5 079 kr). Boka bilen tidigt, för de här veckorna tar de slut först.",
      "**Indien väder i december** är milt fram till ungefär den femtonde. Därefter sjunker nätterna i Delhi mot 8 grader eller lägre, och dimman börjar. Över jul gäller tumregeln att ju längre söderut du kommer, desto säkrare är solen.",
      table(
        ["Plats", "Dag i december", "Så känns julveckan"],
        [
          ["Delhi och Agra", "23°", "Halsduk på morgonen, sol efter lunch"],
          ["Jaipur", "25°", "Klart, men kallt på takterrassen"],
          ["Udaipur", "26°", "Bästa vintervädret inom räckhåll för bilen"],
          ["Jaisalmer", "26°", "Eldkorg och dubbla filtar i tältlägret"],
          ["Goa", "32°", "Badväder och fullbokat"],
        ]
      ),
      "Lägg inte Delhi sist i resan om hemflyget går på natten i slutet av december. Var framme i stan dagen före. Restaurangerna är fulla på nyårsafton, och hotellen kan kräva att du köper deras galamiddag. Fråga om det innan du bokar."
    ),
    S("Goa väder och taxi till flyget",
      "**Goa väder** delas i torrt och blött, och övergången går fort. Från november till mars regnar det nästan aldrig, och havet är lugnt. I juli faller nästan en meter regn på en enda månad.",
      table(
        ["Goa", "Dag", "Natt", "Regn"],
        [
          ["Januari", "32°", "20°", "0 mm"],
          ["Mars", "32°", "23°", "1 mm"],
          ["Maj", "33°", "26°", "113 mm"],
          ["Juli", "29°", "24°", "995 mm"],
          ["Oktober", "32°", "24°", "125 mm"],
          ["December", "32°", "21°", "17 mm"],
        ],
        "Avrundade medelvärden."
      ),
      "Goa ligger omkring 190 mil från Delhi, så dit flyger du. Många kombinerar en vecka med **bil och chaufför** i norr med fyra eller fem dagar på stranden. Vi lämnar dig vid rätt terminal och hämtar när du kommer tillbaka. Se [taxi från Delhi flygplats](/sv-se/taxi-delhi-flygplats)."
    ),
    S("Kerala väder: cab i norr, flyg söderut",
      "**Kerala väder** är varmt alla månader, 30 till 35 grader på dagen. Det är nederbörden som styr. Den första regntiden kommer i juni, den andra i oktober och november från andra sidan halvön.",
      ul(
        "**December till mars:** torrt och bäst för husbåt, strand och teplantager.",
        "**April och maj:** hett och fuktigt, med åska på eftermiddagen.",
        "**Juni och juli:** kraftigt regn. Då kommer många för ayurveda, som enligt traditionen gör störst nytta i fuktig luft.",
        "**Augusti och september:** växlande, grönt och lugnt."
      ),
      "Ska du hinna med både Taj Mahal och Kerala på en resa är januari och februari enklast. Ta norr först, medan du är pigg på tidiga morgnar, och avsluta i värmen."
    ),
    S("Taxi till Jaisalmer och Rishikesh, flyg till Varanasi",
      h3("Rajasthan"),
      "Öknen är torr men inte alltid varm. I Jaisalmer kan det vara 26 grader klockan 15 och 5 grader strax före gryningen i december. I maj är det 42 grader, och då stänger de flesta tältläger. Åk mellan oktober och mars.",
      h3("Varanasi"),
      "Staden vid Ganges är vackrast i november och februari. I augusti och september stiger floden så högt att trapporna försvinner under vattnet och båtarna ställs in. I januari är soluppgången ofta gömd bakom dimma.",
      h3("Rishikesh"),
      "Yoga utomhus fungerar bäst i mars, oktober och november. Forsränningen stänger under regnperioden. Observera att **Ardh Kumbh Mela** väntas hållas i grannstaden Haridwar från 14 januari till slutet av april 2027. På de stora baddagarna spärras vägar av, så fråga oss innan du låser datum. Priser, ashram och bergsturer finns i guiden [cab till Rishikesh](/sv-se/yogaresa-rishikesh-himalaya)."
    ),
    S("Dålig luft i Delhi: låt taxin gå vidare",
      "**Luftföroreningar i Delhi** följer årstiden. Från slutet av oktober till januari är luften ofta mycket dålig, eftersom kall luft ligger som ett lock över staden. I juli och augusti tvättar regnet den ren.",
      "Är du frisk och stannar två dagar brukar det räcka med att undvika löprundan. Har du astma eller reser med ett litet barn bör du göra mer:",
      ul(
        "Välj februari eller mars i stället för november.",
        "Ta med mask av typen FFP2 hemifrån.",
        "Kör med stängda rutor och återcirkulerad luft.",
        "Fråga hotellet om luftrenare på rummet.",
        "Lägg nätterna i Agra, Jaipur eller Rishikesh och besök Delhi på dagen."
      ),
      "Aktuella värden finns i den indiska appen Sameer och på många internationella luftkartor."
    ),
    S("Packlista för taxiresan i Indien",
      "En **packlista till Indien** måste börja med månaden. Det här skiljer sig åt:",
      table(
        ["Resa i", "Lägg till", "Lämna hemma"],
        [
          ["December till februari", "Tunn dunjacka, mössa, varma strumpor", "Mer än ett par shorts"],
          ["Mars, oktober, november", "Tröja, solglasögon, sjal", "Vinterskor"],
          ["April till juni", "Solhatt, vätskeersättning, linneskjortor", "Jeans"],
          ["Juli till september", "Lätt regnjacka, sandaler, plastpåsar till mobilen", "Vita kläder och mockaskor"],
        ]
      ),
      "Oavsett månad behövs plagg som täcker axlar och knän i tempel, ett par skor som är lätta att ta av och en liten tröja till bilen, eftersom luftkonditioneringen kan kännas kall. Glöm inte myggmedel. Efter regnperioden är myggorna som flest, och de kan bära på dengue."
    ),
    {
      ...S("Räkneexempel: taxi för par, familj och äldre",
        "Påhittade men typiska exempel som visar hur vi tänker när ett datum är spikat.",
        h3("Paret från Umeå, vecka 10"),
        "De längtar efter värme och får 27 grader. Fem dagar till [Agra och Jaipur](/sv-se/gyllene-triangeln-taxi) med sedan, sedan flyg till Goa. Taxin kostar cirka 1 834 kronor.",
        h3("Familjen från Lund, mitten av juli"),
        "Två tonåringar och bara tre veckors semester. Åtta dagar i ett grönt Rajasthan med Ertiga för ₹32 000, ungefär 3 612 kronor. Fortbesök klockan 8, pool klockan 13.",
        h3("Pensionärerna från Kalmar, januari"),
        "De vill slippa stress. Bilen startar aldrig före 10, och de stannar tre nätter i Udaipur i stället för en. Tio dagar i Innova Crysta kostar ₹45 000, runt 5 079 kronor."
      ),
      photo: img("/tour-photos/taj-mahal-agra-couple-in-the-gardens.jpg", 1280, 853, "Lätta kläder räcker en solig dag i Agra", "Man i rosa t-shirt och kvinna i mönstrad klänning i trädgården framför Taj Mahal med vita blommor i rabatten"),
    },
  ],
  faqs: [
    Q("Vad kostar taxi i Indien per dag 2027?", "Från ₹3 250, cirka 367 kronor, för en sedan med chaufför och 250 km. Ertiga kostar ₹4 000 (451 kr) och Innova Crysta ₹4 500 (508 kr)."),
    Q("Vad kostar en cab från Delhi till Taj Mahal?", "Sedan från ₹4 284 (484 kr) enkel resa eller ₹6 048 (683 kr) tur och retur samma dag."),
    Q("Hur bokar jag taxi från Delhi?", "Skicka datum, antal personer och resmål på WhatsApp. Du får ett skriftligt pris och bekräftar med 15 % i förskott."),
    Q("Vilken månad har Indien bäst väder?", "November och februari. Då är det soligt, torrt och 24 till 30 grader på dagen i Delhi, Agra och Jaipur."),
    Q("Hur varmt är det i Delhi i maj?", "Omkring 40 grader på dagen och 26 på natten i genomsnitt. Enstaka dagar når 45 grader."),
    Q("Är det kallt i Indien på vintern?", "I norr ja, på nätterna. Delhi har runt 8 grader i januari, och i Shimla kan det snöa. Goa och Kerala har över 30 grader."),
    Q("När är det regnperiod i Indien?", "Från juni till september i större delen av landet. Till Delhi kommer regnet i slutet av juni. Kerala får en andra regntid i oktober och november."),
    Q("Kan man åka till Indien i juli?", "Ja. Välj Rajasthan med bil eller Ladakh med flyg. Undvik Goa och bergsvägarna i Himachal och Uttarakhand."),
    Q("Hur är vädret i Indien vid jul?", "Soligt och svalt i norr med risk för morgondimma, 23 grader i Delhi. I Goa är det 32 grader och badväder."),
    Q("När är det dimma i Delhi?", "Mest från mitten av december till slutet av januari, från sen natt till förmiddag. Flyg, tåg och bilar blir ofta försenade."),
    Q("Vilken månad är bäst för Taj Mahal?", "Februari, mars och november. Sikten är god och det går att promenera hela dagen."),
    Q("När är det bäst att åka till Goa?", "Mellan mitten av november och mars. I juni till september regnar det kraftigt och badet är farligt."),
    Q("När är det bäst att åka till Kerala?", "December till mars, när det är torrt och havet är lugnare."),
    Q("Är september en bra månad för Indien?", "Ja, särskilt andra halvan. Det är grönt, lugnt och billigare, med enstaka skurar."),
    Q("Vad är det för temperatur i Indien i mars?", "Cirka 30 grader på dagen i Delhi och 32 i Jaipur. Slutet av månaden är tydligt varmare än början."),
    Q("Vilket väder är det i Rajasthan på sportlovet?", "Soligt med ungefär 26 till 30 grader på dagen och 10 till 15 på natten. Ta med en jacka till öknen."),
    Q("Behöver jag vinterjacka i Indien?", "En tunn dunjacka räcker för december till februari i norr. Till Shimla eller Manali behövs vantar och ordentliga skor."),
    Q("När är luften bäst i Delhi?", "I juli och augusti, när regnet renar den. Sämst är den från slutet av oktober till januari."),
    Q("Blir taxi dyrare under högsäsong?", "Nej, kilometerpriset är detsamma hela 2027. Men boka tidigare inför jul, nyår och Diwali."),
    Q("Vad händer om vädret stoppar bilresan?", "Chauffören väntar eller tar en annan väg. Blir det en extra dag kostar den vanligt dagpris, från ₹3 250 (367 kr) med sedan."),
    Q("Har bilarna luftkonditionering?", "Ja, alla. I Ertiga och Innova Crysta kommer sval luft även till de bakre raderna."),
    Q("Vilken månad är bäst för tigersafari?", "Februari till april. Växtligheten är låg och djuren söker sig till vattnet. Kärnzonerna i Ranthambore är stängda juli till september."),
    Q("När är Holi och Diwali 2027?", "Holi firas den 22 mars, i vissa delstater den 23. Diwali infaller den 29 oktober."),
    Q("Räcker en vecka om jag vill ha säkert väder?", "Ja. Välj februari eller november och kör Delhi, Agra och Jaipur med taxi på fem till sju dagar."),
  ],
}
