import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"

const DA_RATES: RateLabels = {
  vehicle: "Køretøj",
  seats: "Pladser",
  pkg80: "8 timer / 80 km",
  pkg100: "10 timer / 100 km",
  extraKm: "Ekstra km",
  perKm: "Pris pr. km",
  localCaption: "Timepakker i Delhi og NCR, offentliggjorte priser i indiske rupees. Vejafgifter, parkering, delstaternes indrejseafgift, nattillæg og GST kommer oveni, medmindre andet står i tilbuddet.",
  outCaption: "Ture uden for byen, pris pr. kilometer i indiske rupees. Chaufførgodtgørelse, vejafgifter, parkering og delstatsafgifter står på separate linjer i tilbuddet.",
  tempo: "Tempo Traveller (minibus)",
  seatsWord: "pladser",
}

export const daDK: InternationalPage = {
  locale: "da-DK",
  code: "dk",
  country: "Danmark",
  short: "Danmark",
  flag: "🇩🇰",
  lang: "da",
  inlineLinks: true,
  related: ["nb-NO", "sv-SE", "de-DE", "nl-NL"],
  h1: "Bil med chauffør i Indien for rejsende fra Danmark",
  h1Tagline: "Den gyldne trekant og det mindre kendte Rajasthan",
  metaTitle: "Bil med chauffør i Indien – Den gyldne trekant og Rajasthan for danskere",
  metaDescription:
    "Rejser du fra Danmark til Indien? Bil med chauffør fra lufthavnen i Delhi til Taj Mahal, Jaipur, Bundi, Chittorgarh og Udaipur. Fast pris i rupees, sedan fra ₹11/km.",
  metaDescriptionShort: "Rundrejse med egen chauffør i Den gyldne trekant og Rajasthan",
  primaryKeyword: "bil med chauffør i Indien",
  secondaryKeywords: ["privat chauffør Indien", "rundrejse Rajasthan", "lufthavnstransfer Delhi", "Den gyldne trekant Indien"],
  intro:
    "Flyver du fra Kastrup eller Billund til Delhi? Bestil bil med chauffør til ankomsten, Taj Mahal eller en hel rundrejse i Rajasthan, med skriftlig pris inden afrejse. Se priser i søgefeltet ovenfor eller [skriv til os på WhatsApp](" + WA + ").",
  ui: {
    hub: "Internationale rejsende",
    relatedServices: "Relaterede tjenester",
    moreWays: "Flere måder at rejse på",
    searchBook: "Søg og book",
    otherCountries: "Rejser du fra et andet land?",
    allCountries: "Alle lande",
    faqTitle: "Ofte stillede spørgsmål",
  },
  sections: [
    {
      kind: "intro",
      heading: "Indien på egen hånd – uden selv at køre",
      blocks: [
        p("Mange danske rejsende lægger deres egen rute: først **Den gyldne trekant** – Delhi, Agra med **Taj Mahal** og Jaipur – og derefter videre ud i **Rajasthan**. Her findes både de berømte byer som Udaipur og Jodhpur og mindre besøgte perler som **Bundi** og **Chittorgarh**, hvor man oplever fort og paladser uden de store turistgrupper."),
        p("At leje en bil og køre selv frarådes. Der er venstrekørsel, trafikken er tæt og uforudsigelig, og vejene deles med lastbiler, traktorer, køer og rickshaws. Den almindelige løsning er **bil med chauffør**: du bestemmer ruten og stoppene, chaufføren klarer kørslen, vejafgifterne og vejvalget."),
        p("**Go India Cab** er et taxiselskab med base i Delhi. Vi stiller bil, chauffør og et skriftligt tilbud i rupees. Vi er ikke et rejsebureau og booker ikke hoteller eller guider. Vores team taler engelsk og hindi; chaufførerne taler hindi og varierende engelsk, ikke dansk. Vil du have en chauffør med godt engelsk, så sig det ved bestillingen."),
      ],
    },
    {
      kind: "why",
      heading: "Det får du",
      blocks: [
        ul(
          "**Din egen bil** – stop til fotos, chai eller en afstikker, når du vil.",
          "**Klar prisopstilling** – kilometer, chaufførgodtgørelse, vejafgifter og delstatsafgifter hver for sig.",
          "**Afhentning i lufthavnen** med flysporing.",
          "**Samme chauffør** hele rundrejsen.",
          "**Bagagen bliver i bilen**, mens du ser fort og templer.",
          "**Døgnåben kontakt** på telefon og WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Ankomst til Delhi",
      blocks: [
        p("Fra Danmark flyver man typisk via Mellemøsten, Istanbul eller en europæisk hub og lander i **Terminal 3 i Indira Gandhi International Airport**. Indien er **4 timer og 30 minutter foran Danmark om vinteren** og 3 timer og 30 minutter om sommeren."),
        ol(
          "Gå gennem paskontrollen med dit e-visum, og hent bagagen.",
          "Log på lufthavnens wifi, og skriv til chaufføren på WhatsApp; nummeret står i bekræftelsen.",
          "I mødes i afhentningszonen uden for ankomsthallen.",
          "Til hoteller i det centrale Delhi tager det 30–60 minutter afhængigt af trafikken."
        ),
        p("Vil du direkte videre til Agra, så se [taxi fra Delhi lufthavn til Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "14 dage: Den gyldne trekant og det sydlige Rajasthan",
      blocks: [
        table(
          ["Dag", "Rute", "Kørsel ca."],
          [
            ["1–2", "Delhi", "i byen"],
            ["3", "Delhi → Agra", "230 km, ~4 t"],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, ~5–6 t"],
            ["5–6", "Jaipur", "i byen"],
            ["7", "Jaipur → Bundi", "~210 km, ~4–5 t"],
            ["8", "Bundi", "i byen"],
            ["9", "Bundi → Chittorgarh", "~160 km, ~3–4 t"],
            ["10", "Chittorgarh → Udaipur", "~115 km, ~2–3 t"],
            ["11–12", "Udaipur", "i byen"],
            ["13", "Udaipur → Ranakpur → Udaipur eller videre", "dagstur"],
            ["14", "Fly Udaipur → Delhi", "—"],
          ],
          "Vejledende; vi tilpasser ruten efter dine hoteller og dit tempo."
        ),
        p("Chaufføren følger dig hele turen. Den **daglige chaufførgodtgørelse** dækker hans mad og overnatning; du skal ikke booke noget til ham. Slutter turen i Udaipur, viser tilbuddet tydeligt, hvad bilens tur tilbage til Delhi koster."),
        p("Enkeltstrækninger: [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Udaipur](/delhi-to-udaipur-cab-service), [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service), [Delhi–Agra](/delhi-to-agra-cab-service)."),
        outstationRates(DA_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Bundi og Chittorgarh: Rajasthan uden trængsel",
      blocks: [
        h3("Bundi"),
        p("En lille by under bakkerne med et palads fuldt af vægmalerier, gamle trappebrønde (baori) og blå huse i gamlebyen. Tempoet er roligt, og mange rejsende bliver en dag længere end planlagt. Paladset ligger på en skråning; regn med trapper og stejle stier."),
        h3("Chittorgarh"),
        p("Et af Indiens største fort, på et plateau over byen, med tårne, templer og paladsruiner over flere kilometer. Fortet er en del af UNESCO-verdensarven «Hill Forts of Rajasthan». Chaufføren kan køre dig rundt mellem seværdighederne inde på plateauet, så du slipper for de lange gåture i varmen."),
        p("Begge byer har enklere hoteller end Udaipur og Jaipur; book i god tid i højsæsonen fra november til februar."),
      ],
    },
    {
      kind: "city",
      heading: "De klassiske seværdigheder",
      blocks: [
        h3("Delhi"),
        p("Gamle Delhi med Jama Masjid og Chandni Chowk, Det Røde Fort, Humayuns grav, Qutub Minar og India Gate. En timepakke passer til en hel dag; se [taxi i Delhi](/cab-service-in-delhi)."),
        h3("Agra og Taj Mahal"),
        p("Omkring 230 km ad Yamuna Expressway. **Taj Mahal er lukket om fredagen.** Udenlandske besøgende betaler ₹1.100 plus ₹200 for selve mausoleet. Se [guiden til en dagstur til Agra](/delhi-to-agra-one-day-trip-guide) og [bedste tidspunkt at besøge Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Jaipur"),
        p("Amber Fort, Hawa Mahal, bypaladset og observatoriet Jantar Mantar; markederne er kendt for tekstiler og smykker."),
        h3("Udaipur"),
        p("Søernes by, med paladser ved Pichola-søen og solnedgange over vandet. Jain-templet i Ranakpur er en populær dagstur."),
      ],
    },
    {
      kind: "other",
      heading: "Vintersol: hvornår skal man rejse?",
      blocks: [
        table(
          ["Periode", "Vejret", "Tip"],
          [
            ["Efterårsferien (oktober)", "Varmt og solrigt", "Diwali kan give fulde hoteller"],
            ["November", "Behageligt, tørt", "En af de bedste måneder; luften i Delhi kan være dårlig nogle dage"],
            ["Juleferien", "Kølige nætter, morgentåge", "Tag en varm trøje med; senere afgang om morgenen"],
            ["Vinterferien (februar)", "Behageligt", "Meget god periode"],
            ["Påske", "Varmt på sletterne", "Kør tidligt om morgenen"],
            ["Juli–august", "Monsun", "Mindre egnet til Rajasthan"],
          ]
        ),
      ],
    },
    {
      kind: "other",
      heading: "Sådan er vejene",
      blocks: [
        p("**Yamuna Expressway** til Agra er bred og hurtig. **NH-48** mod Jaipur har meget lastbiltrafik og ofte vejarbejde. Vejene til Bundi og Chittorgarh går delvis gennem landsbyer. Uden for motorvejene er gennemsnittet 50–60 km/t, pauser medregnet."),
        ul(
          "Dyt betyder «pas på, her kommer jeg» og er ikke et tegn på irritation.",
          "Køer, hunde og geder på vejen er almindeligt.",
          "Der er sikkerhedsseler på bagsædet; brug dem på motorvejen.",
          "Vi undgår lange strækninger i mørke og planlægger ankomst i dagslys.",
          "I december og januar kan tæt morgentåge udsætte afgangen."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Valg af bil",
      blocks: [
        ul(
          "**Sedan (Dzire eller Etios):** to personer med to store kufferter; billigst.",
          "**Ertiga eller Carens:** op til 6 personer, eller 4 med meget bagage.",
          "**Innova Crysta:** mest komfortabel på lange dage; se [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 til 26 pladser til grupper; se [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Autostole og selepuder er ikke standard i indiske taxaer. Tag en selepude med, hvis I rejser med børn, og sig det ved bestillingen."),
      ],
    },
    {
      kind: "other",
      heading: "Priser og betaling",
      blocks: [
        p("Alle priser er i **indiske rupees (₹)**; din bank omregner til kroner ved kortbetaling. **Inkluderet:** bil, brændstof, chauffør og aftalte kilometer. **Kommer oveni:** chaufførgodtgørelse på flerdagsture, vejafgifter, parkering, delstaternes indrejseafgift, nattillæg og GST, medmindre andet er angivet. Eksempel: [vejafgifter Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(DA_RATES),
        p("Et mindre depositum bekræfter bestillingen, og resten betales som angivet i bekræftelsen. Bestillingssiden viser de mulige betalingsmåder. Bliver dit kort afvist, så skriv til os på [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Praktiske råd",
      blocks: [
        ul(
          "**Visum:** danskere skal have visum; søg kun om e-visum via den officielle portal indianvisaonline.gov.in, og tjek de gældende regler.",
          "**Vand:** drik kun flaskevand eller filtreret vand.",
          "**Påklædning:** skuldre og knæ dækket i templer og moskeer; skoene af ved indgangen.",
          "**Drikkepenge:** frivilligt; efter en rundrejse er det almindeligt at give chaufføren drikkepenge, hvis du er tilfreds.",
          "**Guider:** chaufføren er ikke guide; autoriserede guider findes ved indgangen til monumenterne.",
          "**Shopping:** du bestemmer stoppene; ønsker du ikke at besøge butikker, så sig det bare."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Mad på vejen",
      blocks: [
        p("På lange køredage holder vi pause ved dhabaer, enkle vejrestauranter. Vegetarretter som dal, paneer og friskbagt roti findes overalt, og i Rajasthan er dal baati churma en lokal specialitet. Bed om «less spicy», hvis du ikke er vant til stærk mad, og vælg steder med mange gæster, hvor maden er frisk."),
      ],
    },
    {
      kind: "other",
      heading: "Sådan bestiller du",
      blocks: [
        ol(
          "Skriv afhentningssted, destination og dato i søgefeltet ovenfor, eller send hele ruten på WhatsApp.",
          "Vælg bil, og tjek prisopstillingen.",
          "Bekræft med depositummet.",
          "Før afrejse får du chaufførens navn, telefonnummer og nummerplade."
        ),
        p("Mere på [siden for internationale rejsende](/international-cab-service). Se også siderne for [Norge](/nb-no/private-car-with-driver-delhi-india) og [Sverige](/sv-se/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Med børn i Indien",
      blocks: [
        p("Rejser I med børn i efterårsferien eller vinterferien, så planlæg højst fem–seks timers kørsel om dagen med pauser hver anden time. Børn under 15 år kommer gratis ind på Taj Mahal. Hoteller med pool gør lange rejsedage lettere, og Jantar Mantar i Jaipur med de kæmpestore solure plejer at begejstre børnene. Bed om mild mad («no spicy»), og drik kun flaskevand, også til tandbørstning."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh og Varanasi som forlængelse",
      blocks: [
        p("Har du flere dage, kan du slutte ved Ganges. [Rishikesh](/delhi-to-rishikesh-cab), omkring 240 km nord for Delhi, er kendt for yoga og ashrams, og i [Haridwar](/delhi-to-haridwar-cab-service) holdes hver aften ceremonien Ganga Aarti. **Varanasi** ligger omkring 820 km fra Delhi; de fleste flyver og bruger en bil på stedet til ghats, en bådtur ved solopgang og Sarnath. Se [taxi i Varanasi](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "other",
      heading: "Telefon, internet og kontakt med chaufføren",
      blocks: [
        ul(
          "**Internet:** mange køber et lokalt SIM-kort eller eSIM; Indien er ikke med i EU's roamingområde, så tjek dit teleselskabs priser før afrejse.",
          "**WhatsApp** er den mest brugte beskedtjeneste i Indien; chaufføren sender sin position her.",
          "**Adresser:** send hotellets placering som kortlink, da flere hoteller kan have samme navn.",
          "**Tidsplan:** aftal næste dags afgang om aftenen, og bekræft den med en besked."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Tog eller bil?",
      blocks: [
        p("Fra Delhi kører der også hurtige tog til Agra og Jaipur, og mange kombinerer tog og bil. Bilen er bedst, når I har meget bagage, rejser med børn eller vil gøre flere stop på én dag. Til en enkelt lang strækning kan toget være et godt valg; vi kører jer til stationen og henter jer ved ankomsten. Togbilletterne køber I selv."),
      ],
    },
    {
      kind: "book",
      heading: "Få et tilbud på bil med chauffør",
      blocks: [
        p("Send os rejsedatoer, antal personer og de steder, I vil se. Du får et skriftligt tilbud i rupees og et forslag til dagsetaper, som du frit kan ændre."),
      ],
    },
  ],
  faqs: [
    { question: "Hvad koster bil med chauffør i Indien?", answer: "Uden for byen: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km plus chaufførgodtgørelse, vejafgifter og afgifter. En dag i Delhi (8 timer, 80 km) fra ₹2.000 med sedan." },
    { question: "Hvor overnatter chaufføren?", answer: "Den daglige chaufførgodtgørelse dækker mad og overnatning; mange hoteller har chaufførværelser." },
    { question: "Taler chaufføren dansk?", answer: "Nej. Chaufførerne taler hindi og varierende engelsk." },
    { question: "Er Taj Mahal åbent om fredagen?", answer: "Nej, det er lukket for besøgende om fredagen." },
    { question: "Er Bundi og Chittorgarh værd at besøge?", answer: "Ja, hvis du vil se Rajasthan med færre turister. De passer fint mellem Jaipur og Udaipur." },
    { question: "Kan jeg betale i danske kroner?", answer: "Priserne er i rupees; din bank omregner ved kortbetaling." },
    { question: "Hvad er tidsforskellen?", answer: "Indien er 4 timer og 30 minutter foran Danmark om vinteren og 3 timer og 30 minutter om sommeren." },
    { question: "Skal jeg have internationalt kørekort?", answer: "Nej, chaufføren kører. Du skal kun bruge pas og visum." },
    { question: "Kan rundrejsen slutte i Udaipur?", answer: "Ja. Bilens tur tilbage til Delhi står tydeligt i tilbuddet." },
    { question: "Hvornår er det bedst at rejse?", answer: "Fra oktober til marts; november og februar er særligt behagelige." },
    { question: "Er der autostole?", answer: "Nej, de er ikke standard. Tag en selepude med, og sig det ved bestillingen." },
    { question: "Hvor langt er der fra Delhi til Jaipur?", answer: "Omkring 280 km ad NH-48, fem til seks timer afhængigt af trafikken." },
    { question: "Kommer børn gratis ind på Taj Mahal?", answer: "Ja, børn under 15 år har gratis adgang." },
    { question: "Kan vi rejse flere familier sammen?", answer: "Ja, med en Tempo Traveller til 9–26 personer; prisen pr. kilometer deles mellem alle." },
    { question: "Virker mit danske telefonabonnement i Indien?", answer: "Roaming er muligt, men Indien er uden for EU-området; tjek priserne hos dit teleselskab eller køb et lokalt SIM-kort eller eSIM." },
    { question: "Kan vi kombinere tog og bil?", answer: "Ja. Vi kører jer til stationen og henter jer på destinationen; togbilletterne køber I selv." },
  ],
}
