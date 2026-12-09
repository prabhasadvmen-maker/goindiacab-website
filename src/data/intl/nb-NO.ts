import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"

const NO_RATES: RateLabels = {
  vehicle: "Kjøretøy",
  seats: "Seter",
  pkg80: "8 timer / 80 km",
  pkg100: "10 timer / 100 km",
  extraKm: "Ekstra km",
  perKm: "Pris per km",
  localCaption: "Timepakker i Delhi og NCR, publiserte priser i indiske rupi. Bompenger, parkering, delstatenes innreiseavgift, nattillegg og GST kommer i tillegg hvis ikke annet står i tilbudet.",
  outCaption: "Turer utenfor byen, pris per kilometer i indiske rupi. Sjåførgodtgjørelse, bompenger, parkering og delstatsavgifter står som egne linjer i tilbudet.",
  tempo: "Tempo Traveller (minibuss)",
  seatsWord: "seter",
}

export const nbNO: InternationalPage = {
  locale: "nb-NO",
  code: "no",
  country: "Norge",
  short: "Norge",
  flag: "🇳🇴",
  lang: "nb",
  inlineLinks: true,
  related: ["sv-SE", "da-DK", "fi-FI", "de-DE"],
  h1: "Bil med sjåfør i India for reisende fra Norge",
  h1Tagline: "Vintersol i Rajasthan: ørkenbyer, palasser og Taj Mahal",
  metaTitle: "Bil med sjåfør i India – rundreise i Rajasthan fra Delhi for nordmenn",
  metaDescription:
    "Reiser du fra Norge til India? Bil med sjåfør fra flyplassen i Delhi til Taj Mahal, Jaipur, Jodhpur, Jaisalmer og Udaipur. Fast pris i rupi, sedan fra ₹11/km, døgnåpen hjelp.",
  metaDescriptionShort: "Rundreise i Rajasthan og Det gylne triangel med egen sjåfør",
  primaryKeyword: "bil med sjåfør i India",
  secondaryKeywords: ["privat sjåfør India", "rundreise Rajasthan", "flyplasstransport Delhi", "Delhi til Agra med bil"],
  intro:
    "Flyr du fra Gardermoen til Delhi for å slippe den mørkeste tiden hjemme? Bestill bil med sjåfør for ankomsten, Taj Mahal eller en hel rundreise i Rajasthan, med skriftlig pris før avreise. Se priser i søkefeltet over eller [skriv til oss på WhatsApp](" + WA + ").",
  ui: {
    hub: "Internasjonale reisende",
    relatedServices: "Relaterte tjenester",
    moreWays: "Flere måter å reise på",
    searchBook: "Søk og bestill",
    otherCountries: "Reiser du fra et annet land?",
    allCountries: "Alle land",
    faqTitle: "Ofte stilte spørsmål",
  },
  sections: [
    {
      kind: "intro",
      heading: "Fra mørketid til ørkensol",
      blocks: [
        p("Når dagene er korte og kalde i Norge, er Nord-India på sitt beste. Fra **oktober til mars** er himmelen klar, dagene varme og kveldene behagelige i **Rajasthan**, delstaten med ørkenbyer, fort og maharajapalasser. Mange nordmenn kombinerer det med **Taj Mahal** i Agra og hovedstaden Delhi, den klassiske ruten som kalles Det gylne triangel."),
        p("Å kjøre selv er ingen god idé. Det er venstrekjøring, trafikken er tett og uforutsigbar, og du deler veien med lastebiler, traktorer, kuer og rickshaws. Den vanlige løsningen er **bil med sjåfør**: du bestemmer ruten og stoppene, sjåføren tar seg av kjøringen, bompenger og veivalg."),
        p("**Go India Cab** er et taxiselskap med base i Delhi. Vi leverer bil, sjåfør og et skriftlig tilbud i rupi. Vi er ikke et reisebyrå og bestiller ikke hoteller eller guider. Teamet vårt snakker engelsk og hindi; sjåførene snakker hindi og varierende engelsk, ikke norsk. En oversettelsesapp på telefonen er nyttig, og vil du ha en sjåfør med godt engelsk, sier du fra ved bestilling."),
      ],
    },
    {
      kind: "why",
      heading: "Dette får du",
      blocks: [
        ul(
          "**Egen bil** – stopp for bilder, chai eller en omvei når du vil.",
          "**Tydelig prisoppstilling** – kilometer, sjåførgodtgjørelse, bompenger og delstatsavgifter hver for seg.",
          "**Henting på flyplassen** med flysporing.",
          "**Samme sjåfør** gjennom hele rundreisen.",
          "**Bagasjen blir i bilen** mens du besøker fort og templer.",
          "**Døgnåpen kontakt** på telefon og WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Ankomst til Delhi",
      blocks: [
        p("Det finnes ingen direktefly mellom Norge og India; de fleste reiser via Midtøsten, Istanbul eller en europeisk hub og lander på **Terminal 3 ved Indira Gandhi International Airport**. India ligger **4 timer og 30 minutter foran Norge om vinteren** og 3 timer og 30 minutter om sommeren."),
        ol(
          "Gå gjennom passkontrollen med e-visumet og hent bagasjen.",
          "Koble til flyplassens wifi og send sjåføren en melding på WhatsApp; nummeret står i bekreftelsen.",
          "Dere møtes i hentesonen utenfor ankomsthallen.",
          "Til hoteller sentralt i Delhi tar det 30–60 minutter, avhengig av trafikken."
        ),
        p("Mange fly lander sent på kvelden eller tidlig om morgenen. Vil du rett videre til Agra, se [taxi fra Delhi flyplass til Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Rundreise i Rajasthan på 15 dager",
      blocks: [
        table(
          ["Dag", "Rute", "Kjøring ca."],
          [
            ["1–2", "Delhi", "i byen"],
            ["3", "Delhi → Agra", "230 km, ~4 t"],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, ~5–6 t"],
            ["5–6", "Jaipur", "i byen"],
            ["7", "Jaipur → Pushkar", "145 km, ~3 t"],
            ["8", "Pushkar → Jodhpur", "190 km, ~4 t"],
            ["9", "Jodhpur", "i byen"],
            ["10–11", "Jodhpur → Jaisalmer", "~285 km, ~5–6 t"],
            ["12", "Jaisalmer → Jodhpur", "~285 km, ~5–6 t"],
            ["13–14", "Jodhpur → Ranakpur → Udaipur", "~250 km, ~6 t med tempelbesøk"],
            ["15", "Fly Udaipur → Delhi", "—"],
          ],
          "Veiledende; vi tilpasser ruten etter hotellene og tempoet ditt."
        ),
        p("Sjåføren følger deg hele turen. Den **daglige sjåførgodtgjørelsen** dekker mat og overnatting for ham; du trenger ikke bestille noe til ham, og mange hoteller i Rajasthan har egne sjåførrom. Slutter turen i Udaipur, viser tilbudet tydelig hva bilens tur tilbake til Delhi koster."),
        p("Enkeltstrekninger: [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service), [Delhi–Jaisalmer](/delhi-to-jaisalmer-cab-service), [Delhi–Udaipur](/delhi-to-udaipur-cab-service), [Delhi–Pushkar](/delhi-to-pushkar-cab-service)."),
        outstationRates(NO_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Ørkenen ved Jaisalmer",
      blocks: [
        p("**Jaisalmer** ligger langt vest i Tharørkenen, nær grensen til Pakistan. Fortet av gul sandstein er fortsatt bebodd, og byen kalles ofte «den gylne byen». Mange nordmenn drømmer om en natt i ørkenen: kamelridning i solnedgang og stjernehimmel uten lysforurensning."),
        ul(
          "Ørkenleirer og kamelturer bestiller du direkte hos lokale tilbydere; sjåføren kjører deg dit og henter deg.",
          "Sanddynene ved Sam ligger omtrent 40 km fra byen.",
          "Nettene i ørkenen er kalde i desember og januar, ofte nær frysepunktet; ta med varme klær.",
          "Inne i fortet er gatene smale; bilen stopper ved porten, resten går du.",
          "Fra april blir det svært varmt, og mange leirer stenger om sommeren."
        ),
      ],
    },
    {
      kind: "city",
      heading: "Høydepunkter underveis",
      blocks: [
        h3("Delhi"),
        p("Gamle Delhi med Jama Masjid og Chandni Chowk, Det røde fort, Humayuns grav, Qutub Minar og India Gate. Til en hel dag passer en timepakke; se [taxi i Delhi](/cab-service-in-delhi)."),
        h3("Agra og Taj Mahal"),
        p("Omtrent 230 km via Yamuna Expressway. **Taj Mahal er stengt på fredager.** Utenlandske besøkende betaler ₹1 100, pluss ₹200 for selve mausoleet. Se [guiden til en dagstur til Agra](/delhi-to-agra-one-day-trip-guide) og [beste tid å besøke Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Jaipur"),
        p("Den rosa byen med Amber Fort, Hawa Mahal, bypalasset og observatoriet Jantar Mantar."),
        h3("Jodhpur og Udaipur"),
        p("Jodhpur har det mektige Mehrangarh-fortet over den blå gamlebyen. Udaipur er innsjøenes by, med palasser ved Pichola-sjøen og rolige kvelder ved vannet. Jain-templet i Ranakpur på veien mellom dem er kjent for sine hundrevis av utskårne marmorsøyler."),
      ],
    },
    {
      kind: "other",
      heading: "Vinter i Nord-India – hva du kan vente deg",
      blocks: [
        table(
          ["Måned", "Dag", "Natt", "Verdt å vite"],
          [
            ["Oktober", "~30–33 °C", "~18–21 °C", "Fortsatt varmt; Diwali kan falle i oktober eller november"],
            ["November", "~25–28 °C", "~12–15 °C", "Svært behagelig; luftkvaliteten i Delhi kan være dårlig enkelte dager"],
            ["Desember", "~20–23 °C", "~7–10 °C", "Morgentåke kan forsinke bil og fly"],
            ["Januar", "~18–21 °C", "~5–8 °C", "Kaldeste måned; kaldt i ørkenen om natten"],
            ["Februar–mars", "~22–32 °C", "~9–18 °C", "Fint vær; Holi faller ofte i mars"],
          ],
          "Omtrentlige verdier for Delhi; Rajasthan er varmere på dagen og kaldere om natten i ørkenen."
        ),
        p("For nordmenn er dette sommervær midt i vinteren, men husk at husene i Nord-India sjelden har god isolasjon eller oppvarming. Ta med en varm genser eller fleece til kveldene i desember og januar."),
      ],
    },
    {
      kind: "other",
      heading: "Høstferie, juleferie og vinterferie",
      blocks: [
        ul(
          "**Høstferien (oktober):** varmt og fint, men Diwali kan gi fulle hoteller og mye trafikk.",
          "**Juleferien:** kjølige morgener og tåke; vi planlegger senere avreise og kortere etapper.",
          "**Vinterferien (februar/mars):** en av de beste periodene, med behagelige dager.",
          "**Påsken:** begynner å bli varmt på slettene; reis tidlig om morgenen.",
          "**Sommerferien:** monsun og høy varme – mindre egnet for Rajasthan."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Slik er veiene",
      blocks: [
        p("**Yamuna Expressway** til Agra er bred og rask. **NH-48** mot Jaipur har mye lastebiltrafikk og ofte veiarbeid. I Rajasthan går mange strekninger på landeveier gjennom landsbyer. Utenfor motorveiene blir snittet 50–60 km/t, pauser inkludert."),
        ul(
          "Tuting betyr «se opp, her er jeg» og er ikke et tegn på irritasjon.",
          "Kuer, hunder og geiter i veien er vanlig, også på større veier nær landsbyer.",
          "Det finnes belter i baksetet; bruk dem på motorveien.",
          "Vi unngår lange strekninger etter mørkets frembrudd og planlegger ankomst i dagslys.",
          "Å forlate storbyene tidlig sparer ofte en time."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Valg av bil",
      blocks: [
        ul(
          "**Sedan (Dzire eller Etios):** to personer med to store kofferter; rimeligst.",
          "**Ertiga eller Carens:** opptil 6 personer, eller 4 med mye bagasje.",
          "**Innova Crysta:** mest komfortabel på lange reisedager; se [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 til 26 seter for grupper og flere familier; se [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Barneseter er ikke standard i indiske drosjer. Ta med en beltepute hvis du reiser med barn, og si fra ved bestilling."),
      ],
    },
    {
      kind: "other",
      heading: "Priser og betaling",
      blocks: [
        p("Alle priser er i **indiske rupi (₹)**; banken din regner om til kroner ved kortbetaling. **Inkludert:** bil, drivstoff, sjåfør og avtalte kilometer. **Kommer i tillegg:** sjåførgodtgjørelse på flerdagersturer, bompenger, parkering, delstatenes innreiseavgift, nattillegg og GST, hvis ikke annet er oppgitt. Eksempel: [bompenger Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(NO_RATES),
        p("Et lite forskudd bekrefter bestillingen, og resten betales slik det står i bekreftelsen. Bestillingssiden viser hvilke betalingsmåter som er tilgjengelige. Blir kortet ditt avvist, send oss en melding på [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Praktiske råd",
      blocks: [
        ul(
          "**Visum:** nordmenn trenger visum; søk om e-visum bare via den offisielle portalen indianvisaonline.gov.in og sjekk gjeldende regler.",
          "**Vann:** drikk bare flaskevann eller filtrert vann.",
          "**Klær:** skuldre og knær skal være dekket i templer, moskeer og gurdwaraer; skoene tas av ved inngangen.",
          "**Tips:** frivillig; etter en rundreise er det vanlig å gi sjåføren tips hvis du er fornøyd.",
          "**Guider:** sjåføren er ikke guide; autoriserte guider finnes ved inngangen til monumentene.",
          "**Kontanter:** kort og mobilbetaling er vanlig i byene, men ha litt rupi for småkjøp."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Mat underveis",
      blocks: [
        p("På lange kjøredager stopper vi ved dhabaer, enkle veirestauranter. I Rajasthan er dal baati churma og laal maas lokale retter, mens vegetarmat finnes overalt. Be om «less spicy» hvis du ikke er vant til sterk mat, og velg steder med mange gjester, der maten er fersk. Sjåføren kan anbefale steder han kjenner, men du bestemmer selv hvor du spiser."),
      ],
    },
    {
      kind: "other",
      heading: "Slik bestiller du",
      blocks: [
        ol(
          "Skriv inn henteadresse, mål og dato i søkefeltet over, eller send hele ruten på WhatsApp.",
          "Velg bil og kontroller prisoppstillingen.",
          "Bekreft med forskuddet.",
          "Før avreise får du sjåførens navn, telefonnummer og registreringsnummer."
        ),
        p("Mer på [siden for internasjonale reisende](/international-cab-service). Reiser du fra Sverige eller Danmark, se også [Sverige](/sv-SE/private-car-with-driver-delhi-india) og [Danmark](/da-DK/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Med barn i India",
      blocks: [
        p("Mange norske familier reiser i høstferien eller vinterferien. Planlegg da høyst fem–seks timer kjøring per dag og pause annenhver time. Barn under 15 år går gratis inn på Taj Mahal. Hoteller med basseng gjør lange reisedager mye enklere for barna, og Amber Fort i Jaipur og kamelridning i Jaisalmer er ofte høydepunktene. Be om mild mat («no spicy») og drikk bare flaskevann, også til tannpuss."),
      ],
    },
    {
      kind: "other",
      heading: "Telefon, internett og kontakt med sjåføren",
      blocks: [
        ul(
          "**Internett:** mange kjøper et lokalt SIM-kort eller eSIM; India er utenfor EØS-roamingen, så sjekk prisene hos operatøren din før avreise.",
          "**WhatsApp** er den mest brukte meldingstjenesten i India; sjåføren sender posisjonen sin der.",
          "**Adresser:** send hotellets posisjon som kartlenke, siden flere hoteller kan ha samme navn."
        ),
      ],
    },
    {
      kind: "book",
      heading: "Be om tilbud på bil med sjåfør",
      blocks: [
        p("Send oss reisedatoene, hvor mange dere er og stedene dere vil se. Du får et skriftlig tilbud i rupi og et forslag til dagsetapper som du kan endre fritt."),
      ],
    },
  ],
  faqs: [
    { question: "Hva koster bil med sjåfør i India?", answer: "Utenfor byen: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, pluss sjåførgodtgjørelse, bompenger og avgifter. En dag i Delhi (8 timer, 80 km) fra ₹2 000 med sedan." },
    { question: "Hvor sover sjåføren?", answer: "Den daglige sjåførgodtgjørelsen dekker mat og overnatting; mange hoteller har egne sjåførrom." },
    { question: "Snakker sjåføren norsk?", answer: "Nei. Sjåførene snakker hindi og varierende engelsk; teamet vårt snakker engelsk og hindi." },
    { question: "Er Taj Mahal åpent på fredager?", answer: "Nei, det er stengt for besøkende på fredager." },
    { question: "Når er beste tid for Rajasthan?", answer: "Oktober til mars. Desember og januar har kalde netter og tåke om morgenen." },
    { question: "Kan jeg betale i norske kroner?", answer: "Prisene er i rupi; banken din regner om ved kortbetaling." },
    { question: "Hva er tidsforskjellen?", answer: "India ligger 4 timer og 30 minutter foran Norge om vinteren og 3 timer og 30 minutter om sommeren." },
    { question: "Trenger jeg internasjonalt førerkort?", answer: "Nei, sjåføren kjører. Du trenger bare pass og visum." },
    { question: "Kan rundreisen slutte i Udaipur?", answer: "Ja. Bilens tur tilbake til Delhi står tydelig i tilbudet." },
    { question: "Bestiller dere ørkenleir i Jaisalmer?", answer: "Nei, det bestiller du direkte hos lokale tilbydere. Vi kjører deg dit og henter deg." },
    { question: "Finnes det barneseter?", answer: "Nei, de er ikke standard. Ta med en beltepute og si fra ved bestilling." },
    { question: "Hvor langt er det fra Delhi til Jaipur?", answer: "Omtrent 280 km via NH-48, fem til seks timer avhengig av trafikken." },
    { question: "Får barn gratis inngang på Taj Mahal?", answer: "Ja, barn under 15 år går gratis inn." },
    { question: "Fungerer det norske mobilabonnementet mitt i India?", answer: "Roaming er mulig, men India er utenfor EØS; sjekk prisene hos operatøren din eller kjøp et lokalt SIM-kort eller eSIM." },
  ],
}
