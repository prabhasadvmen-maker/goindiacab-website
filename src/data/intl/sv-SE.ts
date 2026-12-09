import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"

const SV_RATES: RateLabels = {
  vehicle: "Fordon",
  seats: "Platser",
  pkg80: "8 tim / 80 km",
  pkg100: "10 tim / 100 km",
  extraKm: "Extra km",
  perKm: "Pris per km",
  localCaption: "Timpaket i Delhi och NCR, publicerade priser i indiska rupier. Vägtullar, parkering, delstaternas inreseskatt, nattillägg och GST tillkommer om inte annat anges i offerten.",
  outCaption: "Resor utanför staden, pris per kilometer i indiska rupier. Förartraktamente, vägtullar, parkering och delstatsskatter redovisas separat i offerten.",
  tempo: "Tempo Traveller (minibuss)",
  seatsWord: "platser",
}

export const svSE: InternationalPage = {
  locale: "sv-SE",
  code: "se",
  country: "Sverige",
  short: "Sverige",
  flag: "🇸🇪",
  lang: "sv",
  inlineLinks: true,
  related: ["nl-NL", "de-DE", "pl-PL", "en-GB"],
  h1: "Bil med chaufför i Indien för resenärer från Sverige",
  h1Tagline: "Fly vintermörkret: Taj Mahal, Rajasthan och yoga i Rishikesh",
  metaTitle: "Bil med chaufför i Indien – vinterresa från Delhi för svenskar",
  metaDescription:
    "Svenska resenärer: bil med chaufför från Delhis flygplats till Taj Mahal, Jaipur, Rishikesh och Rajasthan. Fast pris i rupier, sedan från ₹11/km, barnfamiljer välkomna.",
  metaDescriptionShort: "Vinterresa, yoga och familjeresor i Nordindien med chaufför",
  primaryKeyword: "bil med chaufför Indien",
  secondaryKeywords: ["privat chaufför Indien", "Indien med barn", "yogaresa Rishikesh", "flygplatstransfer Delhi"],
  intro:
    "Flyger du från Arlanda eller Landvetter till Delhi för att slippa vintermörkret? Boka bil med chaufför för ankomsten, Taj Mahal eller en rundresa i Rajasthan, med skriftligt pris innan resan. Se priser i sökrutan ovan eller [skriv på WhatsApp](" + WA + ").",
  ui: {
    hub: "Internationella resenärer",
    relatedServices: "Relaterade tjänster",
    moreWays: "Fler sätt att resa",
    searchBook: "Sök och boka",
    otherCountries: "Reser du från ett annat land?",
    allCountries: "Alla länder",
    faqTitle: "Vanliga frågor",
  },
  sections: [
    {
      kind: "intro",
      heading: "Sol och ljus när Sverige är som mörkast",
      blocks: [
        p("När dagarna är som kortast hemma är Nordindien som behagligast: **november till februari** betyder klar himmel, solsken och dagstemperaturer kring 20 grader i Delhi och Rajasthan. Därför reser många svenskar hit under jul- och sportlovet, för **Taj Mahal**, palatsen i **Jaipur** och **Udaipur**, eller för en vecka med yoga och meditation i **Rishikesh**."),
        p("Att köra själv är inget alternativ för de flesta: vänstertrafik, intensiv trafik och kor, traktorer och rickshaws på vägen. Med **bil och chaufför** bestämmer ni rutten själva medan någon annan sköter körningen."),
        p("**Go India Cab** är ett taxibolag i Delhi. Vi står för fordon, chaufför och en skriftlig offert i rupier. Vi är ingen researrangör och bokar inte hotell eller guider. Vårt team talar engelska och hindi; förarna talar hindi och varierande engelska, inte svenska."),
      ],
    },
    {
      kind: "why",
      heading: "Det här ingår",
      blocks: [
        ul(
          "**Egen bil** – stanna för foto, chai eller toalettpaus när ni vill.",
          "**Tydlig prisuppdelning** – kilometer, förartraktamente, vägtullar och delstatsskatter separat.",
          "**Hämtning på flygplatsen** med flygbevakning.",
          "**Samma chaufför** under hela rundresan.",
          "**Bagaget stannar i bilen** under besöken.",
          "**Tillgängliga dygnet runt** på telefon och WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Ankomst till Delhi",
      blocks: [
        p("Flyg från Sverige landar, oftast via Mellanöstern eller en europeisk hubb, vid **Terminal 3 på Indira Gandhi International Airport**. Indien ligger **4 timmar och 30 minuter före Sverige på vintern** och 3 timmar och 30 minuter på sommaren."),
        ol(
          "Gå igenom passkontrollen med ditt e-visum och hämta bagaget.",
          "Anslut till flygplatsens wifi och skriv till chauffören på WhatsApp; numret finns i bekräftelsen.",
          "Ni möts i upphämtningszonen utanför ankomsthallen.",
          "Till hotell i centrala Delhi tar det 30–60 minuter."
        ),
        p("Vill ni direkt till Agra? Se [taxi från Delhis flygplats till Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Vintern i Nordindien – vad ni kan vänta er",
      blocks: [
        table(
          ["Månad", "Dag", "Natt", "Att tänka på"],
          [
            ["November", "~25–28 °C", "~12–15 °C", "Dålig luftkvalitet i Delhi vissa dagar"],
            ["December", "~20–23 °C", "~7–10 °C", "Morgondimma kan försena bilresor och flyg"],
            ["Januari", "~18–21 °C", "~5–8 °C", "Kallaste månaden; ta med tröja och jacka"],
            ["Februari", "~22–26 °C", "~9–12 °C", "Mycket behagligt; Holi kan infalla i slutet"],
            ["Mars", "~28–32 °C", "~14–18 °C", "Börjar bli varmt"],
          ],
          "Ungefärliga värden för Delhi; Rajasthan är något varmare på dagen och kallare på natten i öknen."
        ),
        p("Dimma på vintermorgnar är vanlig i norra Indien. Chaufförerna kör försiktigt och vi planerar gärna avresa något senare på morgonen och kortare dagsetapper."),
      ],
    },
    {
      kind: "other",
      heading: "Med barn i Indien",
      blocks: [
        ul(
          "**Bilbarnstolar** ingår inte i indiska taxibilar; ta med en bälteskudde och säg till vid bokningen.",
          "**Kör högst 5–6 timmar per dag** med pauser varannan timme.",
          "**Vatten:** endast flaskvatten, även för tandborstning.",
          "**Mat:** be om \"no spicy\"; ris, naan, dal och skalad frukt fungerar bra.",
          "**Inträde:** barn under 15 år går in gratis på Taj Mahal.",
          "**Upplevelser barn gillar:** Amber Fort i Jaipur, observatoriet Jantar Mantar och kvällsshowen vid Akshardham i Delhi."
        ),
        p("För familjer rekommenderar vi en **Ertiga** eller **Innova Crysta** med plats för både barn och resväskor."),
      ],
    },
    {
      kind: "other",
      heading: "Yoga och lugn i Rishikesh",
      blocks: [
        p("[Rishikesh](/delhi-to-rishikesh-cab) ligger cirka 240 km norr om Delhi, 6–7 timmars bilresa. Ashram och yogaskolor finns kring Laxman Jhula, Ram Jhula och Tapovan; vissa områden är bilfria och bilen stannar vid närmaste parkering. I [Haridwar](/delhi-to-haridwar-cab-service), 25 km söderut, hålls varje kväll ceremonin Ganga Aarti vid Har Ki Pauri."),
        p("Yogakurser och boende bokar ni direkt; vi sköter transporten dit och hem. I de heliga städerna är kött och alkohol begränsat. Vintertid är det kallt på kvällarna vid floden – packa varma kläder."),
      ],
    },
    {
      kind: "outstation",
      heading: "Två veckors vinterresa",
      blocks: [
        ol(
          "Dag 1–2 – Delhi i lugn takt.",
          "Dag 3 – Delhi → Agra (230 km).",
          "Dag 4 – Taj Mahal i soluppgången, Agra Fort.",
          "Dag 5 – Fatehpur Sikri, vidare till Jaipur.",
          "Dag 6–7 – Jaipur.",
          "Dag 8 – Jaipur → Pushkar (145 km).",
          "Dag 9 – Pushkar → Udaipur (~280 km).",
          "Dag 10–11 – Udaipur; flyg till Delhi.",
          "Dag 12 – Delhi → Rishikesh.",
          "Dag 13 – Rishikesh och Haridwar.",
          "Dag 14 – Rishikesh → flygplatsen i Delhi."
        ),
        p("Chauffören följer med hela resan och förartraktamentet täcker hans mat och logi. Slutar resan i Udaipur visas bilens återresa till Delhi tydligt i offerten. Delsträckor: [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Udaipur](/delhi-to-udaipur-cab-service), [Delhi–Pushkar](/delhi-to-pushkar-cab-service)."),
        outstationRates(SV_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Höjdpunkter",
      blocks: [
        h3("Agra och Taj Mahal"),
        p("**Stängt på fredagar.** Utländska besökare betalar ₹1 100 plus ₹200 för huvudmausoleet. Se [guiden för en dagsutflykt till Agra](/delhi-to-agra-one-day-trip-guide) och [bästa tiden att besöka Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Delhi"),
        p("Humayuns grav, Lodhiträdgården, Qutub Minar och Gamla Delhi. Se [taxi i Delhi](/cab-service-in-delhi)."),
        h3("Vrindavan"),
        p("Krishna-tempel cirka 160 km från Delhi; se [Delhi–Vrindavan](/delhi-to-vrindavan-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Priser och betalning",
      blocks: [
        p("Alla priser i **indiska rupier**; banken räknar om till kronor vid kortbetalning. **Ingår:** fordon, bränsle, chaufför och överenskomna kilometer. **Tillkommer:** förartraktamente, vägtullar, parkering, delstaternas inreseskatt, nattillägg och GST, om inte annat anges. Exempel: [vägtullar Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(SV_RATES),
        p("En mindre handpenning bekräftar bokningen; resten betalas enligt bekräftelsen. Bokningssidan visar tillgängliga betalsätt; om kortet nekas, skriv till oss på [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Praktiska tips",
      blocks: [
        ul(
          "**Visum:** svenskar behöver visum; ansök om e-visum endast via indianvisaonline.gov.in.",
          "**Fordon:** sedan för två, Ertiga eller Innova Crysta för familjer; se [Innova Crysta](/delhi-to-agra-innova-crysta-taxi). Större grupper: [Tempo Traveller](/tempo-traveller-on-rent-in-delhi).",
          "**Dricks:** frivilligt; efter en rundresa är dricks till chauffören vanligt om ni är nöjda.",
          "**Klädsel:** axlar och knän täckta i tempel; skorna av vid ingången.",
          "**Guider:** chauffören är ingen guide; auktoriserade guider finns vid monumenten.",
          "**Nattkörning:** undviks; vi planerar ankomst i dagsljus."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Så bokar ni",
      blocks: [
        ol(
          "Fyll i upphämtning, mål och datum ovan, eller skicka hela rutten på WhatsApp.",
          "Välj fordon och kontrollera prisuppdelningen.",
          "Bekräfta med handpenningen.",
          "Få chaufförens namn, telefonnummer och registreringsnummer före resan."
        ),
        p("Mer på [sidan för internationella resenärer](/international-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Så ser vägarna ut",
      blocks: [
        p("**Yamuna Expressway** till Agra är bred och snabb. **NH-48** mot Jaipur har mycket lastbilstrafik. Landsvägarna i Rajasthan går genom byar och är långsammare. Utanför motorvägarna blir snitthastigheten 50–60 km/h inklusive pauser."),
        ul(
          "Tutandet betyder \"se upp, här är jag\" och är inget tecken på irritation.",
          "Kor, hundar och getter på vägen är vanligt, även på större vägar nära byar.",
          "Bälten finns i baksätet; använd dem på motorvägen.",
          "Vi kör helst inte långa sträckor efter mörkrets inbrott, särskilt inte när det är dimma.",
          "Att lämna storstäderna tidigt på morgonen sparar ofta en timme."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Jul och nyår i Indien",
      blocks: [
        p("Allt fler svenska familjer firar jul i värmen. I Indien är jul en helgdag och storstäderna har julbelysning i köpcentrum och hotell, men det är framför allt en vanlig turistsäsong med fullbokade hotell kring nyår. Boka bil i god tid för perioden 20 december–5 januari."),
        p("Tänk på att morgondimman kan vara tät just under dessa veckor. Vi planerar avfärd mitt på förmiddagen, kortare etapper och undviker att boka flyg tidigt på morgonen samma dag som en lång bilresa."),
      ],
    },
    {
      kind: "other",
      heading: "Sportlov och påsk",
      blocks: [
        p("**Sportlovet** i februari eller början av mars är en mycket bra tid: behagliga dagar, svala nätter och ofta klar sikt. Holi kan infalla i slutet av perioden; i [Mathura](/delhi-to-mathura-cab-service) och Vrindavan firas det i flera dagar. **Påsklovet** i april är redan varmt på slätten. Res då tidigt på morgonen, vila mitt på dagen och överväg några dagar i bergsorter som [Mussoorie](/delhi-to-mussoorie-cab-service) eller [Shimla](/delhi-to-shimla-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Varanasi som förlängning",
      blocks: [
        p("Har ni några dagar till kan ni resa vidare till **Varanasi**, den heliga staden vid Ganges. Det är omkring 820 km från Delhi, så de flesta flyger och använder en bil på plats för ghatsen, en båttur i soluppgången och Sarnath, där Buddha höll sin första predikan. Se [taxi i Varanasi](/popular-routes/cab-service-in-varanasi). Kvällsceremonin Ganga Aarti vid Dashashwamedh Ghat är ett av resans starkaste minnen för många."),
      ],
    },
    {
      kind: "other",
      heading: "Grupper och flera familjer",
      blocks: [
        p("Reser två eller tre familjer tillsammans, eller en yogagrupp, passar en [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) med 12, 16 eller 20 platser. Priset utanför staden är per kilometer, inte per person, så kostnaden delas på alla. Ni får en gemensam offert och en chaufför för hela gruppen."),
      ],
    },
    {
      kind: "other",
      heading: "Mat på vägen",
      blocks: [
        p("På långa resdagar stannar vi vid dhabas, enkla vägrestauranger. I Rajasthan serveras dal baati churma och linsrätter, i Delhi är kebab och street food i Gamla Delhi kända, och i Rishikesh är maten nästan helt vegetarisk. Be om \"no spicy\" eller \"less spicy\" för barnen, drick bara flaskvatten och välj ställen med många gäster, där maten är färsk."),
      ],
    },
    {
      kind: "book",
      heading: "Be om offert på bil med chaufför",
      blocks: [
        p("Berätta era resdatum, hur många ni är och vart ni vill. Ni får en skriftlig offert i rupier och ett förslag på dagsetapper."),
      ],
    },
  ],
  faqs: [
    { question: "Vad kostar bil med chaufför i Indien?", answer: "Utanför staden: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, plus förartraktamente, vägtullar och skatter. En dag i Delhi (8 tim, 80 km) från ₹2 000." },
    { question: "Är vintern en bra tid att resa?", answer: "Ja, november–februari är behagligt, men nätterna är kalla och morgondimma förekommer i december och januari." },
    { question: "Finns bilbarnstolar?", answer: "Nej, de ingår inte i indiska taxibilar. Ta med en bälteskudde och meddela vid bokningen." },
    { question: "Talar chauffören svenska?", answer: "Nej, förarna talar hindi och varierande engelska." },
    { question: "Är Taj Mahal öppet på fredagar?", answer: "Nej, det är stängt på fredagar." },
    { question: "Bokar ni yogakurser?", answer: "Nej, vi sköter bara transporten. Kurser och boende bokar ni direkt." },
    { question: "Vad är tidsskillnaden?", answer: "Indien ligger 4 timmar och 30 minuter före på vintern och 3 timmar och 30 minuter på sommaren." },
    { question: "Kan jag betala i kronor?", answer: "Priserna är i rupier; banken räknar om vid kortbetalning." },
    { question: "Var sover chauffören?", answer: "Förartraktamentet täcker mat och logi; många hotell har förarrum." },
    { question: "Är det mycket dimma kring jul?", answer: "Ja, morgondimma är vanlig i december och januari. Vi planerar senare avfärder och kortare etapper." },
    { question: "Kan en grupp resa i samma fordon?", answer: "Ja, med en Tempo Traveller för 9 till 26 personer." },
    { question: "Hur långt är det från Delhi till Agra?", answer: "Omkring 230 km via Yamuna Expressway, 3,5–4,5 timmar." },
    { question: "Kan vi få en chaufför som talar bra engelska?", answer: "Säg det vid bokningen, så berättar vi vilken chaufför som är tillgänglig för era datum." },
    { question: "Hur långt är det från Delhi till Jaipur?", answer: "Omkring 280 km via NH-48, fem till sex timmar beroende på trafiken." },
    { question: "Hur långt är det till Rishikesh?", answer: "Cirka 240 km, sex till sju timmars bilresa." },
    { question: "Får barn gratis inträde på Taj Mahal?", answer: "Ja, barn under 15 år går in gratis." },
  ],
}
