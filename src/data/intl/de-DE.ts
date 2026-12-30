import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { DE_RATES, DE_UI } from "./de-rates"

export const deDE: InternationalPage = {
  locale: "de-DE",
  code: "de",
  country: "Deutschland",
  short: "Deutschland",
  flag: "🇩🇪",
  lang: "de",
  inlineLinks: true,
  related: ["de-AT", "de-CH", "nl-NL", "pl-PL"],
  h1: "Privatfahrer in Indien für Reisende aus Deutschland",
  h1Tagline: "Rajasthan-Rundreise, Taj Mahal, Varanasi & Rishikesh",
  metaTitle: "Privatfahrer in Indien – Rajasthan-Rundreise mit Fahrer ab Delhi",
  metaDescription:
    "Indien-Rundreise mit eigenem Auto und Fahrer: Abholung am Flughafen Delhi, Taj Mahal, Rajasthan, Rishikesh. Festpreise in Rupien, Limousine ab ₹11/km, Hilfe rund um die Uhr.",
  metaDescriptionShort: "Individuelle Rajasthan- und Nordindien-Rundreise mit Fahrer",
  primaryKeyword: "Privatfahrer Indien",
  secondaryKeywords: ["Indien Rundreise mit Fahrer", "Auto mit Fahrer Indien", "Flughafentransfer Delhi", "Rajasthan Rundreise individuell"],
  intro:
    "Sie fliegen aus Frankfurt, München oder Berlin nach Delhi? Buchen Sie ein Auto mit Fahrer für den [Flughafentransfer in Delhi](/de-de/flughafen-delhi-taxi), den Taj Mahal oder Ihre eigene Rajasthan-Rundreise – mit schriftlichem Festpreis vor der Reise. Preise im Suchfeld oben oder [per WhatsApp anfragen](" + WA + ").",
  ui: DE_UI,
  sections: [
    {
      kind: "intro",
      heading: "Indien individuell: Rundreise mit eigenem Fahrer",
      blocks: [
        p("Deutsche Reisende planen Indien gern selbst: eine [Nordindien-Rundreise](/de-de/nordindien-rundreise) von drei Wochen, eine Route durch [Rajasthan](/de-de/rajasthan-rundreise-mit-fahrer), der [Taj Mahal](/de-de/taxi-delhi-agra), dazu ein paar Tage Yoga in **Rishikesh** oder die Ghats von **Varanasi**. Pauschalreisen mit festem Busprogramm passen nicht zu diesem Stil, ein Mietwagen zum Selbstfahren aber auch nicht: In Indien herrscht Linksverkehr, auf den Straßen teilen sich Lkw, Traktoren, Motorräder, Kühe und Rikschas die Fahrbahn, und Verkehrsregeln werden sehr frei ausgelegt."),
        p("Die bewährte Lösung ist ein **Auto mit Fahrer**. Sie bestimmen Route und Tempo, der Fahrer übernimmt Verkehr, Maut und Wegfindung. **Go India Cab** ist ein Taxiunternehmen mit Sitz in Delhi. Wir stellen Fahrzeug, Fahrer und ein schriftliches Angebot in Rupien. Wir sind kein Reiseveranstalter und buchen keine Hotels oder Eintrittskarten."),
        p("Unser Buchungsteam arbeitet auf Englisch und Hindi; die Fahrer sprechen Hindi und unterschiedlich gutes Englisch, Deutsch in der Regel nicht. Eine Übersetzungs-App auf dem Handy ist hilfreich. Wenn Ihnen gutes Englisch wichtig ist, sagen Sie es bei der Buchung."),
      ],
    },
    {
      kind: "why",
      heading: "Was Sie bekommen",
      blocks: [
        ul(
          "**Ihr eigenes Fahrzeug** – keine Sammeltransfers, Halt für Fotos, Chai oder einen Abstecher jederzeit.",
          "**Transparenter Preis** – Kilometer, Fahrerpauschale, Maut, Parken und Steuern der Bundesstaaten einzeln aufgeführt.",
          "**Flughafenabholung** mit Flugverfolgung.",
          "**Derselbe Fahrer** während der gesamten Rundreise.",
          "**Gepäck bleibt im Auto**, während Sie Forts und Tempel besichtigen.",
          "**Erreichbar rund um die Uhr** per Telefon und WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Ankunft am Flughafen Delhi",
      blocks: [
        p("Flüge aus Deutschland, direkt oder mit Umstieg am Golf, landen am **Terminal 3 des Indira Gandhi International Airport**. Viele Ankünfte liegen nachts oder am frühen Morgen. Nennen Sie uns bei der Buchung Ihre Flugnummer, die Zahl der Reisenden und Gepäckstücke. Preise, Fahrzeiten und Treffpunkt erklärt der Ratgeber [Taxi am Flughafen Delhi](/de-de/flughafen-delhi-taxi)."),
        ol(
          "Einreise mit dem ausgedruckten E-Visum und Gepäck abholen.",
          "Im Flughafen-WLAN dem Fahrer per WhatsApp schreiben; die Nummer steht in der Bestätigung.",
          "Treffpunkt ist der Abholbereich vor der Ankunftshalle.",
          "Bis zu Hotels im Zentrum von Delhi dauert es je nach Verkehr 30 bis 60 Minuten."
        ),
        p("Indien ist Deutschland im Winter **4 Stunden 30 Minuten voraus**, während der Sommerzeit 3 Stunden 30 Minuten. Vor dem Abflug hilft der Ratgeber [Indien-Visum für Deutsche](/de-de/indien-visum-fuer-deutsche). Direkt weiter nach Agra? Siehe [Taxi vom Flughafen Delhi nach Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Klassische Rajasthan-Rundreise in 15 Tagen",
      blocks: [
        table(
          ["Tage", "Route", "Fahrt ca."],
          [
            ["1–2", "Delhi", "nur Stadt"],
            ["3", "Delhi → Agra", "230 km, ~4 Std."],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, ~5–6 Std."],
            ["5–6", "Jaipur", "nur Stadt"],
            ["7", "Jaipur → Pushkar", "145 km, ~3 Std."],
            ["8–9", "Pushkar → Jodhpur", "190 km, ~4 Std."],
            ["10–11", "Jodhpur → Jaisalmer", "~285 km, ~5–6 Std."],
            ["12", "Jaisalmer → Jodhpur", "~285 km, ~5–6 Std."],
            ["13–14", "Jodhpur → Udaipur über Ranakpur", "~250 km, ~6 Std. mit Tempelbesuch"],
            ["15", "Udaipur → Flug nach Delhi", "—"],
          ],
          "Richtwerte; wir passen die Route an Ihre Hotels und Ihr Tempo an."
        ),
        p("Ihr Fahrer begleitet Sie die ganze Rundreise. Die **tägliche Fahrerpauschale** deckt seine Verpflegung und Unterkunft; viele Hotels in Rajasthan haben Fahrerzimmer, Sie müssen nichts für ihn buchen. Endet die Reise in Udaipur, weisen wir die Rückfahrt des Wagens nach Delhi offen im Angebot aus."),
        p("Einzelne Strecken finden Sie auf unseren Seiten [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Udaipur](/delhi-to-udaipur-cab-service), [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service), [Delhi–Jaisalmer](/delhi-to-jaisalmer-cab-service) und [Delhi–Pushkar](/delhi-to-pushkar-cab-service). Routen für 10, 14 und 16 Tage mit Kosten stehen im Ratgeber [Rajasthan-Rundreise mit Fahrer](/de-de/rajasthan-rundreise-mit-fahrer)."),
        outstationRates(DE_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Sehenswürdigkeiten im Überblick",
      blocks: [
        h3("Delhi"),
        p("Alt-Delhi mit Jama Masjid und Chandni Chowk, das Rote Fort, Humayun-Mausoleum, Qutub Minar, India Gate und der Akshardham-Tempel. Für einen ganzen Tag eignet sich ein Stundenpaket; siehe [Taxi in Delhi](/cab-service-in-delhi)."),
        h3("Agra und der Taj Mahal"),
        p("Rund 230 km über den Yamuna Expressway. **Der Taj Mahal ist freitags geschlossen.** Ausländer zahlen ₹1.100 Eintritt plus ₹200 für das Hauptmausoleum. Preise, Zeitplan und Eintritt im Ratgeber [Taxi von Delhi nach Agra](/de-de/taxi-delhi-agra), Tipps zur Tageszeit unter [beste Zeit für den Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Varanasi"),
        p("Die heilige Stadt am Ganges liegt rund 820 km von Delhi entfernt. Die meisten Reisenden fliegen und nutzen vor Ort ein Auto für Ghats und Sarnath; siehe [Taxi in Varanasi](/popular-routes/cab-service-in-varanasi)."),
        h3("Rishikesh und Haridwar"),
        p("Yoga, Ashrams und die abendliche Ganga Aarti, rund 240 km nördlich von Delhi; siehe [Rishikesh-Reise ab Delhi](/de-de/rishikesh-reise-ab-delhi)."),
        h3("Himalaya"),
        p("[Shimla](/delhi-to-shimla-cab), [Manali](/delhi-to-manali-cab) und [McLeod Ganj](/delhi-to-mcleodganj-cab) bei Dharamsala sind lange, aber lohnende Fahrten in die Berge."),
      ],
    },
    {
      kind: "other",
      heading: "Wie die Straßen wirklich sind",
      blocks: [
        p("Der **Yamuna Expressway** nach Agra ist breit und schnell. Die **NH-48** nach Jaipur ist stark von Lkw befahren und oft Baustelle. Die Landstraßen in Rajasthan sind schmaler und führen durch Dörfer. Rechnen Sie außerhalb der Expressways mit 50 bis 60 km/h im Schnitt, Pausen eingeschlossen."),
        p("Am langsamsten ist meist die Ein- und Ausfahrt großer Städte. Wer Delhi vor 7 Uhr verlässt, spart oft eine Stunde. Nachtfahrten auf Fernstraßen vermeiden wir möglichst: viele Lkw, schlechte Beleuchtung und im Dezember und Januar dichter Nebel. Wir planen so, dass Sie Ihr Hotel bei Tageslicht erreichen."),
      ],
    },
    {
      kind: "other",
      heading: "Reisezeit und Feste",
      blocks: [
        ul(
          "**Oktober–März:** beste Reisezeit für Ebene und Rajasthan; Dezember und Januar kühl mit Morgennebel, nachts 5–8 °C.",
          "**April–Juni:** sehr heiß, oft über 40 °C; Zeit für die Berge.",
          "**Juli–September:** Monsun, grüne Landschaft, in den Bergen Erdrutschgefahr.",
          "**Diwali (Oktober/November):** Lichterfest, Hotels voll, viel Verkehr.",
          "**Pushkar-Kamelmarkt (meist November):** sehr fotogen, früh buchen.",
          "**Holi (Februar/März):** Farbenfest; Kleidung tragen, die schmutzig werden darf."
        ),
        p("Wetter und Klima für jeden Monat und jede Region finden Sie im Ratgeber [beste Reisezeit für Indien](/de-de/beste-reisezeit-indien)."),
      ],
    },
    {
      kind: "other",
      heading: "Fahrzeugwahl",
      blocks: [
        ul(
          "**Limousine (Dzire oder Etios):** zwei Reisende mit zwei großen Koffern, am günstigsten.",
          "**Ertiga oder Carens:** bis 6 Personen oder 4 mit viel Gepäck.",
          "**Innova Crysta:** am komfortabelsten für lange Rundreisetage; siehe [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 bis 26 Sitze für Gruppen; siehe [Tempo Traveller mieten](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Kindersitze gehören in indischen Taxis nicht zur Standardausstattung. Bringen Sie bei Bedarf eine Sitzerhöhung mit und geben Sie es bei der Buchung an."),
      ],
    },
    {
      kind: "other",
      heading: "Preise und Bezahlung",
      blocks: [
        p("Alle Preise in **indischen Rupien (₹)**; bei Kartenzahlung rechnet Ihre Bank in Euro um. **Enthalten:** Fahrzeug, Kraftstoff, Fahrer und die vereinbarten Kilometer. **Separat:** Fahrerpauschale bei Mehrtagesreisen, Maut, Parken, Einreisesteuern der Bundesstaaten, Nachtzuschlag und GST, sofern nicht anders angegeben. Ein Beispiel zur Maut: [Maut Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(DE_RATES),
        p("Eine kleine Anzahlung bestätigt die Buchung; der Rest wird wie in der Bestätigung angegeben bezahlt. Die Buchungsseite zeigt die verfügbaren Zahlungsarten. Wird Ihre Karte abgelehnt, melden Sie sich per [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Praktische Hinweise",
      blocks: [
        ul(
          "**Visum:** Deutsche brauchen ein Visum. Kosten, Fristen und Antrag erklärt unser Ratgeber [Indien-Visum für Deutsche](/de-de/indien-visum-fuer-deutsche).",
          "**Trinkgeld:** keine Pflicht; nach einer mehrtägigen Rundreise ist ein Trinkgeld für den Fahrer üblich, wenn Sie zufrieden waren.",
          "**Wasser:** nur abgefülltes oder gefiltertes Wasser trinken.",
          "**Kleidung:** in Tempeln, Moscheen und Gurdwaras Schultern und Knie bedecken, Schuhe ausziehen.",
          "**Bargeld:** in kleineren Orten wenige Geldautomaten; etwas Rupien dabeihaben.",
          "**Führungen:** Der Fahrer ist kein Reiseleiter; lizenzierte Guides gibt es an den Eingängen der Monumente."
        ),
      ],
    },
    {
      kind: "other",
      heading: "So buchen Sie",
      blocks: [
        ol(
          "Abholort, Ziel und Datum im Suchfeld oben eingeben oder die ganze Route per WhatsApp schicken.",
          "Fahrzeug wählen und Preisaufstellung prüfen.",
          "Mit der Anzahlung bestätigen.",
          "Vor der Reise erhalten Sie Name, Telefonnummer des Fahrers und das Kennzeichen."
        ),
        p("Mehr auf der [Seite für internationale Reisende](/international-cab-service). Aus Österreich oder der Schweiz? Siehe [Österreich](/de-at/private-car-with-driver-delhi-india) und [Schweiz](/de-ch/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Yoga, Ayurveda und Varanasi als Verlängerung",
      blocks: [
        p("Viele Reisende aus Deutschland hängen an die Rajasthan-Rundreise eine ruhigere Woche an. **Rishikesh** ist die bekannteste Adresse für Yoga: Ashrams und Schulen rund um Laxman Jhula und Tapovan bieten Kurse von einem Tag bis zu mehreren Wochen. Einige Bereiche sind autofrei; der Fahrer hält am nächsten Parkplatz, das letzte Stück gehen Sie zu Fuß. Kurse und Unterkünfte buchen Sie direkt, wir übernehmen nur den Transfer. Preise und Reisepläne: [Rishikesh ab Delhi](/de-de/rishikesh-reise-ab-delhi)."),
        p("**Varanasi** ist mit rund 820 km Straße zu weit für eine bequeme Autofahrt. Die übliche Lösung: Flug von Delhi nach Varanasi und vor Ort ein Wagen für die Ghats, den Sonnenaufgang auf dem Ganges und Sarnath, wo Buddha seine erste Lehrrede hielt. Wer die Strecke trotzdem fahren möchte, plant zwei Tage mit Übernachtung in Lucknow oder Agra. Wie Varanasi und Rishikesh in einen Reiseplan passen, zeigt der Ratgeber [Nordindien-Rundreise](/de-de/nordindien-rundreise)."),
      ],
    },
    {
      kind: "other",
      heading: "Was deutsche Reisende oft überrascht",
      blocks: [
        ul(
          "**Hupen gehört dazu:** Es bedeutet „Achtung, ich bin hier“ und ist kein Zeichen von Ärger.",
          "**Abstand und Spuren** werden locker gehandhabt; die Fahrer sind daran gewöhnt.",
          "**Pünktlichkeit:** Termine sind im indischen Verkehr schwer planbar; rechnen Sie Puffer ein.",
          "**Shopping-Stopps:** Sie entscheiden selbst, wo angehalten wird. Möchten Sie keine Geschäfte besuchen, sagen Sie es einfach.",
          "**Fotografieren:** an Militäranlagen, in manchen Tempeln und von Personen ohne Erlaubnis nicht gestattet.",
          "**Luftqualität:** im November und Dezember in Delhi zeitweise schlecht; eine Maske ist sinnvoll."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Mit dem Zug kombinieren",
      blocks: [
        p("Manche Reisende kombinieren Auto und Bahn, etwa mit einem Schnellzug von Delhi nach Agra oder einem Nachtzug nach Varanasi. Das geht gut: Wir bringen Sie zum Bahnhof und holen Sie am Zielort ab, oder der Fahrer fährt mit dem Gepäck voraus. Zugtickets buchen Sie selbst über die offiziellen Kanäle der indischen Bahn."),
      ],
    },
    {
      kind: "other",
      heading: "Mit Kindern unterwegs",
      blocks: [
        p("Familien aus Deutschland reisen oft in den Herbst- oder Osterferien. Planen Sie dann höchstens fünf bis sechs Stunden Fahrt pro Tag und eine Pause alle zwei Stunden. Kindersitze sind nicht Standard; bringen Sie eine Sitzerhöhung mit. Kinder unter 15 Jahren haben am Taj Mahal freien Eintritt. Hotels mit Pool machen lange Rundreisetage für Kinder deutlich angenehmer."),
      ],
    },
    {
      kind: "book",
      heading: "Jetzt Auto mit Fahrer anfragen",
      blocks: [
        p("Schicken Sie uns Ihre Reisedaten und die Orte, die Sie sehen möchten. Sie erhalten ein schriftliches Angebot in Rupien und einen Vorschlag für den Tagesablauf, den Sie beliebig anpassen können."),
      ],
    },
  ],
  faqs: [
    { question: "Was kostet ein Privatfahrer in Indien?", answer: "Überlandfahrten: Limousine ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, dazu Fahrerpauschale, Maut und Steuern separat. Ein Tag in Delhi (8 Std., 80 km) ab ₹2.000 mit der Limousine." },
    { question: "Wo übernachtet der Fahrer?", answer: "Die tägliche Fahrerpauschale deckt Essen und Unterkunft; viele Hotels haben Fahrerzimmer." },
    { question: "Spricht der Fahrer Deutsch?", answer: "In der Regel nicht. Die Fahrer sprechen Hindi und unterschiedlich gutes Englisch; unser Team arbeitet auf Englisch und Hindi." },
    { question: "Ist der Taj Mahal freitags geöffnet?", answer: "Nein, freitags ist er für Besucher geschlossen." },
    { question: "Kann ich in Euro bezahlen?", answer: "Die Preise sind in Rupien; bei Kartenzahlung rechnet Ihre Bank um." },
    { question: "Kann ich die Rundreise in Udaipur beenden?", answer: "Ja. Die Rückfahrt des Wagens nach Delhi wird im Angebot offen ausgewiesen." },
    { question: "Wie groß ist die Zeitverschiebung?", answer: "Indien ist Deutschland im Winter 4 Stunden 30 Minuten voraus, im Sommer 3 Stunden 30 Minuten." },
    { question: "Brauche ich einen internationalen Führerschein?", answer: "Nein, Sie fahren nicht selbst. Sie brauchen nur Reisepass und Visum." },
    { question: "Wann ist die beste Reisezeit für Rajasthan?", answer: "Oktober bis März." },
    { question: "Kann ich Zug und Auto kombinieren?", answer: "Ja. Wir bringen Sie zum Bahnhof und holen Sie am Ziel ab; Zugtickets buchen Sie selbst." },
    { question: "Fährt der Fahrer zu Geschäften, in denen er Provision bekommt?", answer: "Sie bestimmen die Stopps. Wenn Sie keine Geschäfte besuchen möchten, sagen Sie es einfach." },
    { question: "Wie viele Tage braucht man für Rajasthan?", answer: "Für eine Runde mit Jaipur, Jodhpur, Jaisalmer und Udaipur sind zwei Wochen ideal; mit Taj Mahal und Delhi eher 15 bis 16 Tage." },
    { question: "Gibt es Kindersitze?", answer: "Sie sind in indischen Taxis nicht Standard. Bringen Sie eine Sitzerhöhung mit und geben Sie es bei der Buchung an." },
    { question: "Kann ich einen Fahrer mit gutem Englisch anfragen?", answer: "Ja, sagen Sie es bei der Buchung. Wir teilen Ihnen mit, welcher Fahrer für Ihre Daten verfügbar ist." },
    { question: "Wie weit ist Jaipur von Delhi entfernt?", answer: "Rund 280 km über die NH-48, je nach Verkehr fünf bis sechs Stunden." },
  ],
}
