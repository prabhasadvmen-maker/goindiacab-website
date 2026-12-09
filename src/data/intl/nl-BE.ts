import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { NL_RATES, NL_UI } from "./nl-rates"

export const nlBE: InternationalPage = {
  locale: "nl-BE",
  code: "be-nl",
  country: "België (Vlaanderen)",
  short: "België",
  flag: "🇧🇪",
  lang: "nl",
  inlineLinks: true,
  related: ["fr-BE", "nl-NL", "de-DE", "fr-FR"],
  h1: "Wagen met chauffeur in India voor reizigers uit Vlaanderen",
  h1Tagline: "Gouden Driehoek, tijgers in Ranthambore en de Ganges",
  metaTitle: "Wagen met chauffeur in India – Gouden Driehoek en Ranthambore",
  metaDescription:
    "Vlaamse reizigers: wagen met chauffeur vanaf Delhi naar de Taj Mahal, Jaipur, Ranthambore en Rishikesh. Vaste prijs in roepies, sedan vanaf ₹11/km, 24/7 bereikbaar.",
  metaDescriptionShort: "Gouden Driehoek, Ranthambore en Rishikesh met chauffeur",
  primaryKeyword: "wagen met chauffeur India",
  secondaryKeywords: ["Gouden Driehoek India", "Ranthambore safari vanuit Jaipur", "luchthaventransfer Delhi", "privéchauffeur India"],
  intro:
    "Vertrek je vanuit Zaventem naar Delhi? Boek een wagen met chauffeur voor de Gouden Driehoek, een uitstap naar Ranthambore of de Ganges in Rishikesh, met een schriftelijke prijs vooraf. Tarieven hierboven of [via WhatsApp](" + WA + ").",
  ui: NL_UI,
  sections: [
    {
      kind: "intro",
      heading: "Een eerste India-reis van twee weken",
      blocks: [
        p("Vlaamse reizigers die voor het eerst naar India gaan, kiezen vaak voor twee weken in het noorden. De basis is de **Gouden Driehoek**: Delhi, Agra met de **Taj Mahal** en Jaipur. Wie meer wil, voegt **Ranthambore** toe, een nationaal park waar je met wat geluk een tijger ziet, en sluit af aan de Ganges in **Rishikesh** of **Haridwar**."),
        p("Die combinatie werkt het best met een **eigen wagen met chauffeur**: geen bussen of treinen die je ritme bepalen, en je bagage blijft veilig in de koffer. **Go India Cab** is een taxibedrijf uit Delhi: wij leveren wagen, chauffeur en een schriftelijke offerte in roepies. Safari's, hotels en gidsen boek je zelf. Ons team spreekt Engels en Hindi; de chauffeurs spreken Hindi en wisselend goed Engels."),
      ],
    },
    {
      kind: "why",
      heading: "Waarom een eigen chauffeur",
      blocks: [
        ul(
          "**Eigen wagen** – vertrekken wanneer het jou past.",
          "**Offerte met alle kosten apart** – kilometers, chauffeursvergoeding, tol en belastingen.",
          "**Ophalen op de luchthaven**, ook bij een nachtvlucht.",
          "**Vroeg vertrekken** voor een ochtendsafari of zonsopgang aan de Taj.",
          "**Dezelfde chauffeur** de hele reis.",
          "**24/7 bereikbaar** via telefoon en WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Aankomst in Delhi",
      blocks: [
        p("Vluchten vanuit Brussel landen, meestal met een overstap, op **Terminal 3 van Indira Gandhi International Airport**. India loopt **4,5 uur voor op België in de winter** en 3,5 uur in de zomer."),
        p("Geef je vluchtnummer, het aantal reizigers en de bagage door. De chauffeur volgt je vlucht en wacht in de ophaalzone voor de aankomsthal. Na een lange vlucht raden we aan de eerste dag rustig in Delhi te blijven."),
      ],
    },
    {
      kind: "outstation",
      heading: "Gouden Driehoek met Ranthambore in 12 dagen",
      blocks: [
        table(
          ["Dag", "Route", "Afstand ca.", "Rijtijd"],
          [
            ["1–2", "Delhi", "stad", "—"],
            ["3", "Delhi → Agra", "230 km", "3,5–4,5 u"],
            ["4", "Agra → Fatehpur Sikri → Ranthambore (Sawai Madhopur)", "~270 km", "6–7 u"],
            ["5–6", "Ranthambore, safari's", "—", "—"],
            ["7", "Ranthambore → Jaipur", "~160 km", "3–4 u"],
            ["8–9", "Jaipur", "stad", "—"],
            ["10", "Jaipur → Delhi", "280 km", "5–6 u"],
            ["11", "Delhi → Haridwar → Rishikesh", "240 km", "6–7 u"],
            ["12", "Rishikesh → Delhi of luchthaven", "240 km", "6–7 u"],
          ],
          "Richtwaarden; we passen de route aan je hotels aan."
        ),
        p("Je chauffeur rijdt de hele reis mee; zijn dagelijkse vergoeding dekt eten en onderdak, je hoeft niets voor hem te boeken. Losse trajecten: [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Agra](/delhi-to-agra-cab-service), [Delhi–Rishikesh](/delhi-to-rishikesh-cab), [Delhi–Haridwar](/delhi-to-haridwar-cab-service)."),
        outstationRates(NL_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Ranthambore: wat je moet weten",
      blocks: [
        ul(
          "**Safari's** gebeuren in jeeps (gypsy) of open bussen (canter) van het park zelf, niet met onze wagen. Boek ze vooraf via het officiële boekingsportaal van de deelstaat Rajasthan.",
          "**Seizoen:** de kernzones zijn doorgaans van oktober tot juni open; in de moesson zijn ze dicht.",
          "**Tijden:** er zijn ochtend- en middagritten; de chauffeur brengt je naar het verzamelpunt.",
          "**Tijgers zien** is nooit gegarandeerd; twee of drie safari's verhogen de kans.",
          "**Warm aankleden** voor ochtendsafari's in december en januari: open voertuigen zijn koud."
        ),
      ],
    },
    {
      kind: "city",
      heading: "Hoogtepunten",
      blocks: [
        h3("De Taj Mahal"),
        p("**Op vrijdag gesloten.** Buitenlanders betalen ₹1.100 plus ₹200 voor het mausoleum. Kom bij zonsopgang voor het mooiste licht; zie [beste tijd om de Taj Mahal te bezoeken](/best-time-to-visit-taj-mahal-from-delhi) en de [dagtripgids](/delhi-to-agra-one-day-trip-guide)."),
        h3("Jaipur"),
        p("Het Amber Fort, het Stadspaleis, de Hawa Mahal en het Jantar Mantar-observatorium. Veel bazaars voor textiel en edelstenen; laat je niet onder druk zetten in winkels."),
        h3("Delhi"),
        p("Humayuns graf, de Qutub Minar, Oud-Delhi met de riksja en de Akshardham-tempel. Zie [taxi in Delhi](/cab-service-in-delhi)."),
        h3("Rishikesh en Haridwar"),
        p("De avondceremonie Ganga Aarti bij Har Ki Pauri in Haridwar is indrukwekkend; Rishikesh heeft hangbruggen, ashrams en yoga. In deze heilige steden zijn vlees en alcohol beperkt."),
      ],
    },
    {
      kind: "other",
      heading: "Wanneer gaan, met de Belgische schoolvakanties",
      blocks: [
        ul(
          "**Herfstvakantie (eind oktober–begin november):** ideaal weer; let op Diwali.",
          "**Kerstvakantie:** fris, ochtendmist; Ranthambore is mooi, maar neem warme kleren mee.",
          "**Krokusvakantie (februari–maart):** aangenaam; Holi kan in die periode vallen.",
          "**Paasvakantie (april):** al heet in de vlakte; vroeg op pad gaan.",
          "**Zomervakantie (juli–augustus):** moesson, Ranthambore-kernzones dicht."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Welke wagen",
      blocks: [
        ul(
          "**Sedan:** twee personen met twee koffers.",
          "**Ertiga of Carens:** gezin of vriendengroep tot 6.",
          "**Innova Crysta:** meer ruimte en comfort op lange dagen; zie [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** groepen van 9 tot 26; zie [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Prijzen en betaling",
      blocks: [
        p("Prijzen in **Indiase roepies**; je bank rekent om naar euro. **Inbegrepen:** wagen, brandstof, chauffeur, afgesproken kilometers. **Apart:** chauffeursvergoeding, tol, parkeren, toegangsbelasting van deelstaten, nachttoeslag en GST, tenzij anders vermeld. Voor een dag in Delhi:"),
        localRates(NL_RATES),
        p("Een kleine aanbetaling bevestigt de boeking; het saldo betaal je zoals in de bevestiging staat. De boekingspagina toont de beschikbare betaalmethoden; bij een geweigerde kaart helpen we je via [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Praktisch",
      blocks: [
        ul(
          "**Visum:** Belgen hebben een visum nodig; e-Visum alleen via indianvisaonline.gov.in.",
          "**Water:** enkel flessenwater of gefilterd.",
          "**Fooi:** vrijwillig; gebruikelijk aan het einde van de reis.",
          "**Gidsen:** de chauffeur is geen gids; erkende gidsen vind je aan de ingang van monumenten.",
          "**Nachtritten:** vermijden we; aankomst bij daglicht."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Boeken",
      blocks: [
        ol(
          "Vul vertrek, bestemming en datum hierboven in, of stuur je programma via WhatsApp.",
          "Kies de wagen.",
          "Bevestig met de aanbetaling.",
          "Ontvang de gegevens van je chauffeur voor vertrek."
        ),
        p("Meer op de [pagina voor internationale reizigers](/international-cab-service). In het Frans: [pagina voor België](/fr-BE/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Zo verloopt een reisdag",
      blocks: [
        ol(
          "De avond ervoor bevestigt de chauffeur het vertrekuur via WhatsApp.",
          "Hij wacht op het afgesproken uur aan het hotel en laadt de bagage in.",
          "Onderweg stop je om de twee à drie uur bij een wegrestaurant of rustplaats.",
          "Bij bezienswaardigheden zet hij je af aan de ingang en wacht op de parking; je bagage blijft in de gesloten wagen.",
          "Op de bestemming brengt hij je naar het hotel en spreekt het vertrek voor de volgende dag af."
        ),
        p("'s Avonds heeft de chauffeur vrij. Heb je de wagen na het avondeten nog nodig, laat het dan 's ochtends weten; late ritten kunnen een nachttoeslag meebrengen."),
      ],
    },
    {
      kind: "other",
      heading: "De weg in India",
      blocks: [
        p("De **Yamuna Expressway** naar Agra is breed en vlot. Op de **NH-48** naar Jaipur rijden veel vrachtwagens. De weg naar Ranthambore loopt deels over kleinere wegen door dorpen. Reken buiten de snelwegen op 50 tot 60 km/u gemiddeld, pauzes inbegrepen."),
        ul(
          "Toeteren betekent \"opgelet, ik kom eraan\" en is geen teken van ergernis.",
          "Koeien, honden en geiten op de weg zijn normaal, ook op grote wegen bij dorpen.",
          "Gordels achterin zijn aanwezig; gebruik ze op de snelweg.",
          "In december en januari kan dichte ochtendmist vertrek met een paar uur vertragen."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Winkelen en souvenirs",
      blocks: [
        p("Jaipur staat bekend om handbedrukt textiel, juwelen en edelstenen; Agra om marmer met inlegwerk; Delhi om markten zoals Dilli Haat en Khan Market. Jij beslist waar gestopt wordt: wil je geen winkels bezoeken, zeg het gewoon tegen de chauffeur. Afdingen is normaal op markten, minder in winkels met vaste prijzen. Koop edelstenen alleen bij gerenommeerde zaken en wees voorzichtig met aanbiedingen die te mooi lijken."),
      ],
    },
    {
      kind: "other",
      heading: "Met kinderen naar Ranthambore",
      blocks: [
        p("Een safari is voor veel kinderen het hoogtepunt van de reis. Let wel op de minimumleeftijd en regels die het park hanteert, en neem voor ochtendritten warme kleren, een muts en een verrekijker mee. De rit van Agra naar Ranthambore is lang; plan een rustige middag in het hotel voor je eerste safari."),
      ],
    },
    {
      kind: "other",
      heading: "Varanasi als verlenging",
      blocks: [
        p("Wie na de Gouden Driehoek nog enkele dagen heeft, kan doorreizen naar **Varanasi**, de heilige stad aan de Ganges. Het is ongeveer 820 km van Delhi, dus de meeste Vlamingen nemen een binnenlandse vlucht en gebruiken ter plaatse een wagen voor de ghats, een boottocht bij zonsopgang en Sarnath, waar Boeddha zijn eerste preek hield. Zie [taxi in Varanasi](/popular-routes/cab-service-in-varanasi). De avondceremonie Ganga Aarti aan de Dashashwamedh Ghat is een van de indrukwekkendste momenten van een India-reis."),
      ],
    },
    {
      kind: "other",
      heading: "Een nacht in Agra",
      blocks: [
        p("Veel Vlaamse reizigers kiezen voor een overnachting in Agra in plaats van een lange dagtrip vanuit Delhi. Zo bezoek je in de namiddag het Fort van Agra en zie je de Taj Mahal de volgende ochtend bij zonsopgang, als het licht het mooist is en het nog rustig is. Vanaf de parking rijden elektrische shuttles naar de ingang. Daarna rijd je verder via Fatehpur Sikri naar Ranthambore of Jaipur."),
      ],
    },
    {
      kind: "book",
      heading: "Vraag je wagen met chauffeur aan",
      blocks: [
        p("Laat ons je reisdata en wensen weten. Je krijgt een schriftelijke offerte in roepies en een realistisch rijschema."),
      ],
    },
  ],
  faqs: [
    { question: "Kunnen jullie de safari in Ranthambore boeken?", answer: "Nee. Safari's boek je via het officiële portaal; wij brengen je naar het verzamelpunt." },
    { question: "Rijdt jullie wagen mee in het park?", answer: "Nee, in de kernzones rijden alleen de jeeps en canters van het park." },
    { question: "Hoe ver is Ranthambore van Jaipur?", answer: "Ongeveer 160 km, 3 tot 4 uur rijden." },
    { question: "Wat kost de reis?", answer: "Per kilometer: sedan ₹11, Ertiga ₹14, Innova Crysta ₹16, plus chauffeursvergoeding, tol en belastingen." },
    { question: "Is de Taj Mahal op vrijdag open?", answer: "Nee, op vrijdag is hij gesloten." },
    { question: "Spreekt de chauffeur Nederlands?", answer: "Nee, de chauffeurs spreken Hindi en wisselend goed Engels." },
    { question: "Wat is het tijdsverschil?", answer: "India loopt 4,5 uur voor op België in de winter en 3,5 uur in de zomer." },
    { question: "Kan ik in euro betalen?", answer: "De prijzen zijn in roepies; je bank rekent om." },
    { question: "Is de zomervakantie een goed moment?", answer: "Het is moessontijd en de kernzones van Ranthambore zijn dan dicht. Oktober tot maart is beter." },
    { question: "Hoe laat beginnen de safari's in Ranthambore?", answer: "Er zijn ochtend- en middagritten; de exacte uren verschillen per seizoen. De chauffeur brengt je naar het verzamelpunt." },
    { question: "Kan ik de reis in Rishikesh eindigen?", answer: "Ja. We rijden je daarna rechtstreeks naar de luchthaven van Delhi; reken op zes tot zeven uur." },
    { question: "Hoeveel bagage past in een Ertiga?", answer: "Voor vier personen meestal vier middelgrote koffers en handbagage. Met veel bagage is een Innova Crysta ruimer." },
    { question: "Zijn er kinderzitjes?", answer: "Die zijn niet standaard in Indiase taxi's. Neem een zitverhoger mee en meld het bij de boeking." },
    { question: "Mogen kinderen gratis in de Taj Mahal?", answer: "Kinderen jonger dan 15 jaar hebben gratis toegang." },
    { question: "Kan ik in het Frans of Nederlands communiceren?", answer: "Ons team werkt in het Engels en Hindi. Schrijf gerust kort in het Engels; een vertaalapp helpt voor de chauffeur." },
    { question: "Hoe ver is Jaipur van Delhi?", answer: "Ongeveer 280 km, vijf tot zes uur rijden afhankelijk van het verkeer op de NH-48." },
    { question: "Kan ik een chauffeur met goed Engels vragen?", answer: "Ja, vermeld het bij de boeking; we laten je weten wie beschikbaar is op jouw data." },
    { question: "Rijden jullie ook naar Varanasi?", answer: "Het is ongeveer 820 km. De meeste reizigers vliegen en nemen ter plaatse een wagen voor de ghats en Sarnath." },
  ],
}
