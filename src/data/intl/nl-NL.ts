import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { NL_RATES, NL_UI } from "./nl-rates"
import { quickAnswers, moreSections, moreFaqs } from "./nl-NL-more"

export const nlNL: InternationalPage = {
  locale: "nl-NL",
  code: "nl",
  country: "Nederland",
  short: "Nederland",
  flag: "🇳🇱",
  lang: "nl",
  inlineLinks: true,
  related: ["nl-BE", "de-DE", "sv-SE", "pl-PL"],
  h1: "Rondreis India met privéchauffeur",
  h1Tagline: "",
  metaTitle: "Rondreis India met privéchauffeur – ₹11/km",
  metaDescription: "Rondreis India met privéchauffeur: Gouden Driehoek, Rajasthan en Noord-India vanaf Delhi, sedan ₹11/km. Prijslijst, visumkosten, routes en FAQ.",
  metaDescriptionShort: "Individuele reis met chauffeur en heldere prijs per kilometer",
  primaryKeyword: "rondreis India met privéchauffeur",
  secondaryKeywords: ["rondreis India","auto met chauffeur India","Gouden Driehoek India","visum India aanvragen","taxi India","rondreis Rajasthan"],
  intro:
    "Vlieg je vanaf Schiphol naar Delhi? Boek een auto met chauffeur voor de aankomst, de Taj Mahal of je eigen rondreis, met een schriftelijke prijs vooraf. Bekijk tarieven in het zoekvak hierboven of [vraag het via WhatsApp](" + WA + ").",
  ui: NL_UI,
  sections: [
    quickAnswers,
    {
      kind: "intro",
      heading: "Je eigen India-reis, met een chauffeur die rijdt",
      blocks: [
        p("Nederlandse reizigers stellen hun reis graag zelf samen: hotels via internet, een route die past bij het eigen tempo, en vooral **weten wat het kost**. Een groepsreis voelt te strak, maar zelf rijden in India is geen goed idee: er wordt links gereden, het verkeer is druk en onvoorspelbaar, en vrachtwagens, tractoren, koeien en riksja's delen de weg."),
        p("De gebruikelijke oplossing is een **auto met chauffeur**. Jij bepaalt de route en de stops, de chauffeur doet het rijden, de tol en de navigatie. **Go India Cab** is een taxibedrijf uit Delhi. Wij leveren voertuig, chauffeur en een schriftelijke offerte in roepies. We zijn geen reisorganisatie en boeken geen hotels of excursies."),
        p("Ons team spreekt Engels en Hindi; de chauffeurs spreken Hindi en wisselend goed Engels, geen Nederlands. Een vertaalapp op je telefoon is handig. Vind je goed Engels belangrijk, zeg het bij het boeken."),
      ],
    },
    {
      kind: "why",
      heading: "Wat je krijgt",
      blocks: [
        ul(
          "**Een eigen auto** – stoppen voor foto's, chai of een omweg wanneer je wilt.",
          "**Elke kostenpost apart** – kilometers, chauffeursvergoeding, tol, parkeren en deelstaatbelasting.",
          "**Ophalen op de luchthaven** met vluchtvolging.",
          "**Dezelfde chauffeur** de hele rondreis.",
          "**Bagage blijft in de auto** tijdens bezichtigingen.",
          "**24 uur per dag bereikbaar** via telefoon en WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Aankomst in Delhi",
      blocks: [
        p("Vluchten vanaf Amsterdam, direct of met een overstap, landen op **Terminal 3 van Indira Gandhi International Airport**. India loopt **4,5 uur voor op Nederland in de winter** en 3,5 uur in de zomer."),
        ol(
          "Ga met je e-Visum door de immigratie en haal je bagage op.",
          "Log in op de wifi van de luchthaven en stuur de chauffeur een WhatsApp-bericht; het nummer staat in de bevestiging.",
          "Je treft hem in de ophaalzone voor de aankomsthal.",
          "Naar hotels in het centrum van Delhi is het 30 tot 60 minuten rijden."
        ),
        p("Direct door naar Agra? Zie [taxi van Delhi Airport naar Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Zo bereken je je budget",
      blocks: [
        p("Buiten de stad rekenen we per kilometer. Zo maak je zelf een schatting voordat je een offerte aanvraagt:"),
        ol(
          "Tel alle ritafstanden op, inclusief de terugrit van de auto naar Delhi als je ergens anders eindigt.",
          "Vermenigvuldig met het tarief: sedan ₹11, Ertiga ₹14, Innova Crysta ₹16 per km.",
          "Tel per reisdag de chauffeursvergoeding op (voor zijn eten en onderdak).",
          "Reken tol, parkeren en de toegangsbelasting van deelstaten erbij; die staan apart in de offerte.",
          "Op dagen waarop je stilstaat, geldt vaak een minimum aantal kilometers per dag: vraag ernaar bij de offerte."
        ),
        p("**Voorbeeld:** een rondje Delhi – Agra – Jaipur – Delhi is ongeveer 750 km. Met een sedan is dat 750 × ₹11 = ₹8.250 aan kilometers, plus chauffeursvergoeding, tol en belasting. Je ontvangt altijd een volledige uitsplitsing voordat je betaalt. Een voorbeeld van tolkosten: [tol Delhi–Agra](/delhi-to-agra-toll-charges)."),
        outstationRates(NL_RATES),
      ],
    },
    {
      kind: "outstation",
      heading: "Drie weken: vlakte, woestijn en bergen",
      blocks: [
        table(
          ["Dagen", "Route", "Afstand ca."],
          [
            ["1–2", "Delhi", "stad"],
            ["3–4", "Delhi → Agra", "230 km"],
            ["5–6", "Agra → Jaipur via Fatehpur Sikri", "240 km"],
            ["7–8", "Jaipur → Pushkar", "145 km"],
            ["9–10", "Pushkar → Jodhpur", "190 km"],
            ["11–12", "Jodhpur → Udaipur via Ranakpur", "~250 km"],
            ["13", "Vlucht Udaipur → Delhi", "—"],
            ["14–16", "Delhi → Rishikesh", "240 km"],
            ["17–19", "Rishikesh → McLeod Ganj (via Chandigarh)", "~420 km, met overnachting"],
            ["20–21", "McLeod Ganj → Delhi", "~480 km"],
          ],
          "Richtwaarden; de route stem je zelf af."
        ),
        p("Losse trajecten: [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Udaipur](/delhi-to-udaipur-cab-service), [Delhi–Rishikesh](/delhi-to-rishikesh-cab), [Delhi–McLeod Ganj](/delhi-to-mcleodganj-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Trekken in de Himalaya",
      blocks: [
        p("Veel Nederlanders combineren cultuur met een paar dagen wandelen. Wij brengen je naar het startpunt en halen je weer op; de trek zelf boek je bij een erkende lokale organisatie."),
        ul(
          "**Triund (McLeod Ganj):** dagtocht of overnachting met uitzicht op de Dhauladhar.",
          "**Kasol en de Parvati-vallei:** rustige wandelingen langs de rivier; zie [Delhi–Kasol](/delhi-to-kasol-cab-service).",
          "**Manali:** vertrekpunt voor hogere tochten; zie [Delhi–Manali](/delhi-to-manali-cab).",
          "**Spiti-vallei:** afgelegen, hoog en alleen in de zomer goed bereikbaar; zie [Delhi–Spiti](/delhi-to-spiti-valley-cab-service).",
          "**Rishikesh:** wandelingen naar watervallen en raften buiten de moesson."
        ),
        p("Let op: in de bergen rijd je gemiddeld 25–35 km/u, in de moesson (juli–september) kunnen aardverschuivingen wegen afsluiten, en hoger dan 3.000 meter moet je rustig acclimatiseren. Controleer of je reisverzekering trekking dekt."),
      ],
    },
    {
      kind: "city",
      heading: "De bekende plekken",
      blocks: [
        h3("Delhi"),
        p("Oud-Delhi met de Jama Masjid en Chandni Chowk, het Rode Fort, het graf van Humayun en de Qutub Minar. Zie [taxi in Delhi](/cab-service-in-delhi)."),
        h3("Agra"),
        p("Ongeveer 230 km. **De Taj Mahal is op vrijdag gesloten.** Buitenlanders betalen ₹1.100 plus ₹200 voor het hoofdmausoleum. Planning in de [gids voor een dagtrip naar Agra](/delhi-to-agra-one-day-trip-guide)."),
        h3("Varanasi"),
        p("Ongeveer 820 km van Delhi; de meesten vliegen en nemen daar een auto voor de ghats en Sarnath. Zie [taxi in Varanasi](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "other",
      heading: "Voertuig kiezen",
      blocks: [
        ul(
          "**Sedan:** twee personen met rugzakken of twee koffers; het goedkoopst.",
          "**Ertiga of Carens:** tot 6 personen, prettig met trekkingbagage.",
          "**Innova Crysta:** het comfortabelst op lange dagen en in de bergen; zie [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 tot 26 plaatsen voor groepen; zie [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Voor een dag in Delhi gelden uurpakketten:"),
        localRates(NL_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Betalen",
      blocks: [
        p("Alle prijzen in **Indiase roepies**; je bank rekent om naar euro's. Een kleine aanbetaling bevestigt de boeking; de rest betaal je zoals vermeld in de bevestiging. De boekingspagina toont de beschikbare betaalmethoden; wordt je kaart geweigerd, stuur ons een bericht via [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Praktische tips",
      blocks: [
        ul(
          "**Visum:** Nederlanders hebben een visum nodig; vraag het e-Visum alleen aan via indianvisaonline.gov.in.",
          "**Reistijd:** vlakte en [Rajasthan](/nl-nl/rondreis-rajasthan-met-chauffeur) oktober–maart; bergen maart–juni en september–november.",
          "**Water:** alleen flessenwater of gefilterd.",
          "**Fooi:** niet verplicht; na een meerdaagse reis is een fooi voor de chauffeur gebruikelijk als je tevreden bent.",
          "**Kleding:** schouders en knieën bedekt in tempels; schoenen uit bij de ingang.",
          "**'s Nachts rijden:** vermijden we zoveel mogelijk; aankomst bij daglicht."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Zo boek je",
      blocks: [
        ol(
          "Vul vertrekpunt, bestemming en datum in hierboven, of stuur je route via WhatsApp.",
          "Kies het voertuig en controleer de uitsplitsing.",
          "Bevestig met de aanbetaling.",
          "Ontvang naam, telefoonnummer van de chauffeur en kenteken voor vertrek."
        ),
        p("Meer op de [pagina voor internationale reizigers](/international-cab-service). Uit Vlaanderen? Zie de [pagina voor België](/nl-be/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Zo ziet de weg eruit",
      blocks: [
        p("De **Yamuna Expressway** naar [Agra](/nl-nl/taxi-delhi-agra) is breed en snel. De **NH-48** naar Jaipur is druk met vrachtwagens en vaak in onderhoud. Landwegen in Rajasthan gaan door dorpen en zijn trager. Buiten de snelwegen rijd je gemiddeld 50–60 km/u, pauzes inbegrepen."),
        p("Toeteren hoort erbij: het betekent \"let op, ik ben er\", niet dat iemand boos is. We vermijden 's nachts rijden op doorgaande wegen (vrachtverkeer, slechte verlichting, wintermist) en vertrekken liever vroeg uit de grote steden: dat scheelt vaak een uur."),
      ],
    },
    {
      kind: "other",
      heading: "Auto, trein en binnenlandse vluchten combineren",
      blocks: [
        p("Wie op budget reist, combineert vaak: een snelle trein van Delhi naar Agra, een nachttrein of vlucht naar Varanasi, en de auto met chauffeur voor de trajecten waar het openbaar vervoer lastig is, zoals de bergen en Rajasthan. Wij brengen je naar het station of de luchthaven en halen je op bij aankomst. Treinkaartjes en vluchten boek je zelf."),
        ul(
          "Je betaalt alleen voor de dagen dat je de auto gebruikt.",
          "Voor losse trajecten geldt de prijs per km plus de eventuele terugrit van de auto.",
          "Voor de bergen is de auto vaak sneller en comfortabeler dan een nachtbus.",
          "Vraag in de offerte naar beide opties; we rekenen ze voor je uit."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Op de fiets of te voet? Wat de chauffeur wel en niet doet",
      blocks: [
        p("De chauffeur rijdt, helpt met bagage, kent de weg en wacht bij bezienswaardigheden. Hij is geen gids, geen tolk en geen begeleider bij trektochten. Voor een fietstour door Oud-Delhi, een wandeling met een lokale gids of een kookcursus zoek je zelf een aanbieder; de chauffeur brengt je naar het startpunt en wacht of komt later terug."),
      ],
    },
    {
      kind: "other",
      heading: "Varanasi en Rishikesh",
      blocks: [
        p("**Varanasi** ligt ongeveer 820 km van Delhi; de meeste Nederlanders vliegen of nemen de nachttrein en gebruiken daar een auto voor de ghats, een bootje bij zonsopgang en Sarnath. **Rishikesh**, 240 km ten noorden van Delhi, is per auto goed te doen: zes tot zeven uur rijden, met een stop in [Haridwar](/delhi-to-haridwar-cab-service) voor de avondceremonie. Yogalessen en ashrams boek je zelf; in beide heilige steden zijn vlees en alcohol beperkt."),
      ],
    },
    {
      kind: "other",
      heading: "Eten onderweg",
      blocks: [
        p("Op lange ritten stop je bij dhaba's, eenvoudige wegrestaurants. Die bij Murthal, net buiten Delhi richting Chandigarh, zijn bekend om gevulde paratha met boter. In de bergen eet je Tibetaanse momo's en thukpa, in Rishikesh bijna alleen vegetarisch. Vraag om \"less spicy\" als je niet van pittig houdt, drink alleen flessenwater en kies drukke zaken waar het eten vers is."),
      ],
    },
    ...moreSections,
    {
      kind: "book",
      heading: "Vraag je offerte aan",
      blocks: [
        p("Stuur je data en de plekken die je wilt zien. Je krijgt een schriftelijke offerte in roepies met alle kosten apart vermeld."),
      ],
    },
  ],
  faqs: [
    ...moreFaqs,
    { question: "Wat kost een auto met chauffeur in India?", answer: "Buiten de stad: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, plus chauffeursvergoeding, tol en belasting. Een dag Delhi (8 uur, 80 km) vanaf ₹2.000." },
    { question: "Hoe schat ik mijn budget?", answer: "Tel de afstanden op, vermenigvuldig met het km-tarief en tel chauffeursvergoeding, tol en deelstaatbelasting erbij. Je krijgt altijd een volledige uitsplitsing." },
    { question: "Organiseren jullie treks?", answer: "Nee. Wij verzorgen het vervoer naar en van het startpunt; de trek boek je bij een lokale organisatie." },
    { question: "Spreekt de chauffeur Nederlands?", answer: "Nee, de chauffeurs spreken Hindi en wisselend goed Engels." },
    { question: "Is de Taj Mahal op vrijdag open?", answer: "Nee, op vrijdag is hij gesloten." },
    { question: "Waar slaapt de chauffeur?", answer: "De dagelijkse chauffeursvergoeding dekt eten en onderdak; veel hotels hebben chauffeurskamers." },
    { question: "Wat is het tijdsverschil?", answer: "India loopt 4,5 uur voor in de winter en 3,5 uur in de zomer." },
    { question: "Kan ik in euro's betalen?", answer: "De prijzen zijn in roepies; je bank rekent om." },
    { question: "Zijn de bergwegen open in de moesson?", answer: "Meestal wel, maar aardverschuivingen kunnen wegen afsluiten. Plan reservedagen in juli–september." },
    { question: "Kan ik alleen losse trajecten boeken?", answer: "Ja. Je betaalt dan per traject, plus de eventuele terugrit van de auto. Op dagen zonder auto betaal je niets." },
    { question: "Is de chauffeur ook gids?", answer: "Nee. Hij rijdt, helpt met bagage en wacht bij bezienswaardigheden; erkende gidsen vind je bij de monumenten." },
    { question: "Zijn er kinderzitjes?", answer: "Die zijn niet standaard in Indiase taxi's. Neem een zitverhoger mee en meld het bij de boeking." },
    { question: "Hoe lang rijd je van Delhi naar Rishikesh?", answer: "Ongeveer 240 km, zes tot zeven uur afhankelijk van het verkeer." },
    { question: "Hoe ver is Jaipur van Delhi?", answer: "Ongeveer 280 km via de NH-48, vijf tot zes uur afhankelijk van het verkeer." },
    { question: "Kan ik een chauffeur met goed Engels vragen?", answer: "Ja, zeg het bij het boeken; we laten weten welke chauffeur op jouw data beschikbaar is." },
  ],
}
